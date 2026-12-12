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
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'crop301-5',
    title: 'Weed ID practice: seedlings and look-alikes',
    minutes: 13,
    goals: [
      'Use a step-by-step key to name a weed seedling',
      'Separate three common look-alike pairs by one feature each',
      'Check your own identification before you act on it',
    ],
    steps: [
      {
        say: 'In Lesson 1 you sorted weeds into groups. Now we get specific. The species decides which herbicide, which timing and how much worry.',
        board: {
          title: 'CROP 301 · Lesson 5: Weed ID practice',
          lines: [
            'A key: group, life cycle, then leaf details',
            'Three look-alike pairs',
            'Seedlings first: that is when control is cheap',
            'Check yourself before you act',
          ],
        },
      },
      { say: 'Good scouts use a key, the same questions in the same order, every time. It keeps you from guessing from the one feature that caught your eye.' },
      {
        say: 'Here is a field key. Each step narrows the list, and by the end you are comparing two or three species, not two hundred.',
        board: {
          title: 'A field key for seedlings',
          lines: [
            '1. Grass, broadleaf or sedge? (Lesson 1)',
            '2. Leaves opposite each other, or alternate?',
            '3. Leaf shape, edges, hairs, any coating',
            '4. Stem: smooth or hairy, round or square',
            '5. Write it down, then check a guide',
          ],
        },
      },
      { say: 'Always look at the youngest true leaves and the stem. Seed leaves are not much help for species, and older plants can look very different.' },
      {
        say: 'First pair, the pigweeds. Waterhemp and redroot pigweed look alike at the seedling stage, but the stem tells them apart.',
        board: {
          title: 'Waterhemp vs. redroot pigweed',
          lines: [
            'Waterhemp: smooth, hairless stem, narrow glossy leaves',
            'Redroot pigweed: hairy stem, wider, duller leaves',
            'Both are broadleaves, alternate leaves, annuals',
            'Why it matters: waterhemp resists more herbicide groups',
          ],
        },
      },
      { say: 'Waterhemp also sprouts over many weeks, so one spray rarely finishes it. Palmer amaranth, a close cousin, has leaf stalks as long as its leaf blades.' },
      {
        check: {
          ask: 'A pigweed seedling has leaf stalks that are short, a smooth hairless stem and narrow, shiny leaves. Which is it most likely?',
          replies: ['Redroot pigweed', 'Waterhemp', 'Velvetleaf', 'Giant foxtail'],
          right: 1,
          why: 'A smooth, hairless stem with narrow glossy leaves points to waterhemp. Redroot pigweed has a hairy stem, and the other two are a different kind of plant altogether.',
        },
      },
      {
        say: 'Second pair, two grasses. Giant foxtail and barnyardgrass are both annual grasses. You separate them by looking at where the leaf meets the stem.',
        board: {
          title: 'Foxtail vs. barnyardgrass',
          lines: [
            'Look at the collar, where blade meets stem',
            'Foxtails: a fringe of short hairs (the ligule)',
            'Barnyardgrass: no ligule and no auricles at all',
            'Both are grasses, so grass herbicides work on both',
          ],
        },
      },
      { say: 'Third pair, two broadleaves. Velvetleaf has big, heart-shaped, velvety leaves. Common lambsquarters has a white, mealy dust on young leaves.' },
      {
        say: 'Last, the two ragweeds. Giant ragweed has large lobed leaves, often in opposite pairs low on the stem. Common ragweed has finely cut, ferny leaves.',
        board: {
          title: 'Quick look-alike cues',
          lines: [
            'Velvetleaf: heart-shaped, soft and velvety',
            'Lambsquarters: white mealy dust on new leaves',
            'Giant ragweed: big lobed leaves, opposite low down',
            'Common ragweed: finely divided, ferny leaves',
          ],
        },
      },
      { say: 'Here is how people go wrong. They name a plant from a distance, or from a photo at the wrong angle, and they never look at the stem.' },
      {
        check: {
          ask: 'A grass seedling has no ligule and no auricles at the collar. Which weed fits best?',
          replies: ['Giant foxtail', 'Barnyardgrass', 'Velvetleaf', 'Yellow nutsedge'],
          right: 1,
          why: 'A grass with no ligule and no auricles is the classic barnyardgrass clue. Foxtails have a fringe of hairs there, velvetleaf is a broadleaf, and nutsedge is a sedge.',
        },
      },
      {
        lab: {
          title: 'Key out five seedlings',
          at: 2,
          intro: 'Come to the seed trays. Zuri has planted five weed seedlings in labeled pots. Use the key, and see if you can name them without peeking.',
          steps: [
            {
              do: 'Run the key on pot 1',
              see: 'Narrow leaves, parallel veins, a fringe of short hairs at the collar. It is a grass, and the fringe says foxtail.',
            },
            {
              do: 'Run the key on pot 2',
              ask: 'Pot 2 is a broadleaf with a smooth, hairless stem and narrow glossy leaves. Which weed?',
              replies: ['Redroot pigweed', 'Waterhemp', 'Velvetleaf'],
              right: 1,
              why: 'Smooth stem, narrow glossy leaves: waterhemp. Redroot pigweed would feel slightly fuzzy on the stem.',
            },
            {
              do: 'Run the key on pot 3',
              ask: 'Pot 3 has heart-shaped leaves that feel soft like velvet. Which weed?',
              replies: ['Common lambsquarters', 'Giant ragweed', 'Velvetleaf'],
              right: 2,
              why: 'Heart-shaped, velvety leaves are velvetleaf. Lambsquarters is mealy rather than velvety, and ragweed leaves are lobed or cut.',
            },
            {
              do: 'Run the key on pot 4',
              ask: 'Pot 4 has finely cut, ferny leaves. Which ragweed is it?',
              replies: ['Common ragweed', 'Giant ragweed'],
              right: 0,
              why: 'Finely divided ferny leaves mean common ragweed. Giant ragweed has big lobed leaves.',
            },
            {
              do: 'Check yourself on pot 5',
              see: 'Pot 5 has a white mealy dust on its newest leaves. That is common lambsquarters. Zuri says to always confirm with a second source before you spray.',
            },
          ],
          record: 'In your own words: which one feature would you check first on a pigweed, and why?',
          after: 'Nicely done. A key beats a hunch every time, and it works on a plant you have never seen.',
        },
      },
      {
        say: 'Checking yourself is part of the skill. Compare your plant to two sources, and write down what does not match. A mismatch means keep looking.',
      },
      {
        check: {
          ask: 'You are 80 percent sure a seedling is waterhemp, but one feature does not match the guide. What should you do?',
          replies: ['Spray as if it is waterhemp', 'Record the mismatch and ask an expert or extension office', 'Ignore the feature that does not match', 'Wait for it to flower, then guess again'],
          right: 1,
          why: 'A feature that does not match is information. Write it down and ask for help, because a wrong ID can mean the wrong herbicide and a wasted spray.',
        },
      },
      {
        note: {
          prompt: 'Write the key in your own words: the questions you will ask, in order, with a weed example for each.',
          example: 'Grass or broadleaf? Opposite or alternate? Stem smooth or hairy? Check a guide.',
        },
      },
      { pause: PAUSE },
      { say: 'Seedlings are where you win. Identify them early, and the cheap tools still work. Next we put numbers on what you find.' },
    ],
    recap: [
      'Use a key in the same order every time: group, leaf arrangement, leaf details, stem.',
      'Waterhemp has a smooth stem and redroot pigweed a hairy one. Barnyardgrass has no ligule, and foxtail has a fringe of hairs.',
      'Look at the youngest true leaves and the stem, not the whole plant from a distance.',
      'Check your ID against two sources, and treat any mismatch as a reason to ask for help.',
    ],
    words: [
      { term: 'key', means: 'a fixed set of questions that narrows an identification step by step' },
      { term: 'ligule', means: 'the small flap or fringe at the base of a grass leaf blade' },
      { term: 'auricle', means: 'a small ear-like lobe at the base of a grass leaf blade' },
      { term: 'opposite leaves', means: 'leaves that grow in pairs directly across from each other' },
      { term: 'alternate leaves', means: 'leaves that grow one at a time, staggered along the stem' },
    ],
    homework: {
      deed: 'Make an ID card for three weeds near you',
      how: '1. On a 20-minute walk, photograph three different weeds close up, showing the stem and a young leaf.\n2. For each, write the group, annual or perennial, leaf arrangement, and stem and leaf details.\n3. Name each with a guide such as UC IPM or your state extension, using two sources.\n4. Pick one look-alike for one weed and write the one feature that separates them.\nSave the photos and notes as one page.',
      link: 'https://ipm.ucanr.edu',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'crop301-6',
    title: 'Scouting math: averages, percents and trends',
    minutes: 13,
    goals: [
      'Average counts across stops and turn them into a percent infested',
      'Project a population forward when it doubles at a steady pace',
      'Catch the common errors that make scouting numbers lie',
    ],
    steps: [
      {
        say: 'Scouting gives you a pile of counts. Today you turn them into the two or three numbers a decision needs.',
        board: {
          title: 'CROP 301 · Lesson 6: Scouting math',
          lines: [
            'Average per plant or per square foot',
            'Percent of plants infested',
            'Trend: is it going up, and how fast?',
            'Catching errors in your own numbers',
          ],
        },
      },
      { say: 'Same units every visit. If last week you counted aphids per plant and today per leaf, the two numbers cannot be compared.' },
      { say: 'Think of three questions. How heavy is it? How widespread is it? Is it getting worse? Each one is a number you can compute from your counts.' },
      {
        say: 'First number: the average. Add the counts from every stop, then divide by the number of stops. Do not average only the places that looked bad.',
        board: {
          title: 'Average count',
          lines: [
            'Average = total of the counts ÷ number of stops',
            'Example stops: 4, 0, 6, 2, 3 weeds per sq ft',
            'Total = 15, stops = 5',
            'Average = 3 weeds per square foot',
          ],
        },
      },
      {
        solve: {
          title: 'Average weeds per square foot',
          prompt: 'You count waterhemp seedlings in one square foot at five stops: 2, 0, 5, 1 and 2. What is the average per square foot?',
          answer: 2,
          unit: 'per sq ft',
          hints: ['Add the five counts first.', '2 + 0 + 5 + 1 + 2 = 10. Now divide by the number of stops, which is 5.'],
          solution: 'Total = 2 + 0 + 5 + 1 + 2 = 10. Five stops, so 10 ÷ 5 = 2 waterhemp per square foot.',
          after: 'Good. The zero counts. Leaving out the empty stops would have made the field look worse than it is.',
        },
      },
      { say: 'More stops make steadier numbers. Five or more spread across a small field is a fair start, and a large field needs more than that.' },
      {
        say: 'Second number: percent infested. Many thresholds ask for a share of plants, not just an average. It is plants with the pest divided by plants checked.',
        board: {
          title: 'Percent of plants infested',
          lines: [
            'Percent = plants with the pest ÷ plants checked × 100',
            'Example: 14 of 20 plants have aphids',
            '14 ÷ 20 = 0.70, so 70 percent',
            'A threshold may need BOTH the average and the percent',
          ],
        },
      },
      {
        solve: {
          title: 'Percent of plants infested',
          prompt: 'At the soybean aphid threshold, you need aphids on 80 percent of plants. You check 20 plants and find aphids on 14. What percent of plants are infested?',
          answer: 70,
          unit: 'percent',
          accept: ['70%', '0.7'],
          hints: ['Divide plants with aphids by plants checked.', '14 ÷ 20 = 0.7. Multiply by 100 to get a percent.'],
          solution: '14 ÷ 20 = 0.70, which is 70 percent. That is under the 80 percent the threshold asks for.',
        },
      },
      {
        check: {
          ask: 'Aphids are on 90 percent of plants, but the average is only 60 per plant, and the threshold is 250 per plant on 80 percent. What does this show?',
          replies: ['The threshold is crossed because of the 90 percent', 'Not crossed: the average is far below 250', 'Spray now, since almost every plant is infested', 'The count is meaningless'],
          right: 1,
          why: 'A threshold needs both numbers to be met. Most plants have aphids, but 60 per plant is far under 250, so you keep scouting and watch the trend.',
        },
      },
      { say: 'Third number: the trend. Many pests grow by doubling. A population can look harmless on Monday and be over the line by Friday.' },
      {
        solve: {
          title: 'Project a doubling population',
          prompt: 'Today the average is 100 aphids per plant, and the population doubles about every 4 days. What is the average expected 8 days from now?',
          answer: 400,
          unit: 'per plant',
          hints: ['Eight days is how many doublings at one every 4 days?', 'Two doublings: 100 → 200 → 400.'],
          solution: 'Eight days at a doubling every 4 days is two doublings. 100 × 2 = 200, then 200 × 2 = 400 aphids per plant.',
          after: 'And the threshold is 250. So you would not wait eight days to look again.',
        },
      },
      { say: 'That is why scouts tighten the schedule as a pest approaches the line. A rule of thumb is to look again every three or four days when close.' },
      {
        check: {
          ask: 'Last Monday the average was 50 per plant. Today, four days later, it is 100. The threshold is 250. When should you scout next?',
          replies: ['In two weeks, since it is far under 250', 'Not until it is sprayed', 'In three or four days, since it is doubling', 'Never, since 100 is under 250'],
          right: 2,
          why: 'It doubled in four days. Another doubling gives 200, and one more crosses 250. When the trend is steep, shorten the time between visits.',
        },
      },
      { say: 'Also keep a record from visit to visit, even when the news is good. A string of low counts is what proves, later, that you were right not to spray.' },
      {
        say: 'Now the errors. Most scouting mistakes are not math mistakes. They are habits that bias the numbers before you add anything.',
        board: {
          title: 'Ways scouting numbers lie',
          lines: [
            'Counting only at the edge or only in a hot spot',
            'Too few stops, or all stops close together',
            'Changing units or method between visits',
            'Skipping zeros, or rounding a count "close enough"',
            'Forgetting the crop stage and the date',
          ],
        },
      },
      {
        lab: {
          title: 'Fix the scouting card',
          at: 0,
          intro: 'Come to the demonstration table. A scout left this card half done, and it has errors. Find them before the grower reads it.',
          steps: [
            {
              do: 'Read the card',
              see: 'Five stops listed: 120, 140, 90, 130 and blank. A note says "Skipped stop 5, looked fine." The date and the crop stage are missing.',
            },
            {
              do: 'Decide about the blank',
              ask: 'Stop 5 was skipped because it "looked fine." What is the right way to handle it?',
              replies: ['Leave it out and average the four', 'Go back and count stop 5, even if it is low', 'Write 0 for it without counting'],
              right: 1,
              why: 'A low count is real information. Skipping it biases the average upward, and writing a made-up zero is worse. Go count it.',
            },
            {
              do: 'Look at the units',
              ask: 'Stops 1 to 3 are aphids per plant, but stop 4 says "130 per leaf". What now?',
              replies: ['Average them anyway', 'Recount stop 4 per plant so all units match', 'Drop stop 4'],
              right: 1,
              why: 'Per leaf and per plant are different units, and they cannot be averaged together. Recount stop 4 per plant.',
            },
            {
              do: 'Finish the card',
              see: 'Add the date, the crop stage, and the weather. A card with no date cannot show a trend, and a trend is the number that matters most.',
            },
          ],
          record: 'In your own words: which scouting habit would most bias your own numbers, and how will you avoid it?',
          after: 'That is what a careful scout does: fix the card before a decision rests on it.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why do you need both an average count and a percent of plants infested?',
          look: ['average', 'percent', 'threshold', 'both'],
          model: 'A threshold often asks for a level and how widespread it is. The average shows how heavy the pest is, and the percent shows how many plants have it. One high plant could skew the average, and many plants with one aphid each could skew the percent. Together they give a fair picture.',
        },
      },
      { pause: PAUSE },
      { say: 'One more habit: write the number you counted, not the number you expected. Honest counts are what make the arithmetic worth doing.' },
      { say: 'Fair counts, honest units, and a date on every card. With those, the arithmetic is the easy part.' },
    ],
    recap: [
      'The average is the total of the counts divided by the number of stops, and the zeros count.',
      'Percent infested is plants with the pest divided by plants checked, times 100. A threshold may need both.',
      'A doubling population grows fast, so scout every three or four days when close to the threshold.',
      'Keep units, method and route the same every visit, and write the date and crop stage on every card.',
    ],
    words: [
      { term: 'average', means: 'the total of the counts divided by the number of stops' },
      { term: 'percent infested', means: 'the share of checked plants that have the pest' },
      { term: 'trend', means: 'the direction and speed a count is changing over visits' },
      { term: 'bias', means: 'a habit that pushes your numbers in one direction' },
    ],
    homework: {
      deed: 'Scout 5 stops of 10 plants and work out the numbers',
      how: '1. Choose a garden bed, lawn or patch of pots, and one thing to count: a weed, an insect or leaf damage.\n2. Pick five stops spread across the area, in a W route. At each stop check 10 plants and count what you find.\n3. Write the five counts on paper with the date and plant stage.\n4. Work out the average per stop and the percent of the 50 plants affected.\n5. Photograph your sheet.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'crop301-7',
    title: 'Building a control program: cost, timing and fit',
    minutes: 13,
    goals: [
      'Explain the critical period for weed control and why timing beats rate',
      'Work out the cost per acre of a product and of a whole program',
      'Check that a control fits the crop, the label and the rotation',
    ],
    steps: [
      {
        say: 'You can name the pest and count it. Now you choose what to do about it, as a program, not a single spray.',
        board: {
          title: 'CROP 301 · Lesson 7: Control programs',
          lines: [
            'Timing: when does a weed cost yield?',
            'Cost per acre, product and program',
            'Fit: crop, label, rotation, labor',
            'Is the extra cost worth it?',
          ],
        },
      },
      { say: 'Start with timing, because timing is the cheapest tool. A weed that comes up with the crop competes much harder than one that comes up late.' },
      {
        say: 'Researchers call the stretch when weeds hurt yield the critical period. Weeds removed early in it cost little. Weeds left through it can cost a lot.',
        board: {
          title: 'The critical period, in plain terms',
          lines: [
            'Weeds up WITH the crop do the most harm',
            'Late weeds under a closed canopy cost less yield',
            'But late weeds still make seed for next year',
            'So keep the early weeks clean, then watch the seed bank',
          ],
        },
      },
      { say: 'The seed bank is all the weed seeds waiting in the soil. One weedy season can feed that bank for years, so a clean field starts last season.' },
      {
        say: 'Size matters at spraying too. Most post-emergence herbicides work best on small weeds. The label gives a maximum size, often only a few inches.',
        board: {
          title: 'Why small weeds are the target',
          lines: [
            'The label lists the biggest weed size to spray',
            'Bigger weeds survive more often, and cost more yield',
            'Weeds grow fast in warm weather',
            'Scout often so you can spray in the window',
          ],
        },
      },
      {
        check: {
          ask: 'One waterhemp flush comes up with the soybeans. Another comes six weeks later under a closed canopy. Which matters more for yield?',
          replies: ['The late flush, since it is bigger', 'The early flush, since it competes while the crop is small', 'Both exactly the same', 'Neither, since weeds never cost yield'],
          right: 1,
          why: 'Weeds that emerge with the crop compete for light, water and nutrients when the crop is tiny. Late weeds under a closed canopy usually cost less yield, though they can still set seed.',
        },
      },
      { say: 'Now the money. Most labels give a rate per acre, and the store sells by the gallon. You need to turn one into the other to compare products.' },
      {
        solve: {
          title: 'Cost per acre of a product',
          prompt: 'A herbicide costs $54 per gallon, and the label rate is 24 fluid ounces per acre. There are 128 fluid ounces in a gallon. What is the product cost per acre?',
          answer: 10.13,
          tolerance: 0.05,
          unit: 'dollars per acre',
          hints: ['First find the price of one fluid ounce: $54 ÷ 128.', '$54 ÷ 128 is about $0.42 per ounce. Multiply by 24 ounces.'],
          solution: '$54 ÷ 128 oz = $0.4219 per ounce. 24 oz × $0.4219 = $10.13 per acre, for the product alone.',
          after: 'And that is only the product. Application costs the same whether the jug is cheap or dear.',
        },
      },
      { say: 'A program adds every pass. Each pass costs product plus the cost of running the sprayer over the field, usually a few dollars an acre.' },
      {
        say: 'A common program layers herbicides. A pre-emergence pass holds weeds back, and a post pass cleans up the rest, with different modes of action.',
        board: {
          title: 'Comparing two programs per acre',
          lines: [
            'A: pre $14.50 + post $11.25, two passes',
            '   application $6.00 a pass',
            'B: one post $19.00, one pass',
            '   application $6.00',
          ],
        },
      },
      {
        solve: {
          title: 'How much more is program A?',
          prompt: 'Program A: pre $14.50 and post $11.25, with application $6.00 for each of two passes. Program B: one post at $19.00 with one $6.00 pass. How much more per acre does A cost than B?',
          answer: 12.75,
          unit: 'dollars per acre',
          hints: ['Find A in full: both products plus two application costs.', 'A = 14.50 + 11.25 + 12.00 = 37.75. B = 19.00 + 6.00 = 25.00. Subtract.'],
          solution: 'A = 14.50 + 11.25 + (2 × 6.00) = $37.75. B = 19.00 + 6.00 = $25.00. A costs 37.75 − 25.00 = $12.75 more per acre.',
        },
      },
      { say: 'Extra cost is not a verdict by itself. Ask how much yield or seed-bank saving it takes to pay for it. Use the break-even idea from Lesson 2.' },
      {
        check: {
          ask: 'Program A costs $12.75 more per acre. Soybeans sell for $10 per bushel. About how many bushels per acre must it protect to break even?',
          replies: ['About 0.13 bushels', 'About 1.3 bushels', 'About 12.8 bushels', 'About 127 bushels'],
          right: 1,
          why: 'Break-even bushels = extra cost ÷ price = 12.75 ÷ 10, about 1.3 bushels per acre. That is a small loss to prevent, which is why layered programs often pay.',
        },
      },
      {
        say: 'Finally, fit. A program has to fit the crop, the label, the rotation and your equipment. The cheapest option can be the wrong one.',
        board: {
          title: 'A fit check before you commit',
          lines: [
            'Is the crop on the label? Any growth-stage limit?',
            'Plant-back: can next year\'s crop follow this?',
            'Does it use a different mode of action than last year?',
            'Do you have the time, labor and equipment?',
          ],
        },
      },
      { say: 'Plant-back is the wait before you may plant a crop after a product. A herbicide fine this year can injure next year\'s crop. The label says.' },
      {
        check: {
          ask: 'A herbicide works well on corn, but the label forbids soybeans for 18 months, and your rotation is corn then soybeans. What should you do?',
          replies: ['Use it anyway and plant soybeans', 'Pick a product that fits the rotation', 'Plant soybeans at a higher rate', 'Spray at half rate to cut the risk'],
          right: 1,
          why: 'The label is law, and a plant-back wait that breaks your rotation can injure the next crop. Choose a product that fits, even if it costs a bit more.',
        },
      },
      {
        note: {
          prompt: 'Write a three-part test you will run on any control before you pick it: timing, cost, and fit.',
          example: 'Is it timed to small weeds? What does it cost per acre? Does the label fit my crop and rotation?',
        },
      },
      { pause: PAUSE },
      { say: 'Time it early, count the cost per acre, and check the fit. That is a program, and it is what advisers actually write down.' },
    ],
    recap: [
      'Weeds that come up with the crop cost the most yield, so keep the early weeks clean and spray small weeds.',
      'Convert a jug price and a label rate into cost per acre, then add every pass to price a whole program.',
      'Compare extra cost to break-even bushels to see whether a layered program is worth it.',
      'Check the label for crop, growth stage and plant-back so the program fits your rotation.',
    ],
    words: [
      { term: 'critical period', means: 'the stretch of crop growth when weeds cut yield most if left alone' },
      { term: 'seed bank', means: 'the weed seeds waiting in the soil for future years' },
      { term: 'residual herbicide', means: 'one that stays active in the soil to hold back new weeds' },
      { term: 'plant-back', means: 'the wait the label requires before planting a given crop' },
      { term: 'mode of action', means: 'the way a pesticide kills, grouped by number on the label' },
    ],
    homework: {
      deed: 'Compare three ways to control weeds in a 10 by 10 ft bed',
      how: '1. Choose a real or imaginary 100 square foot garden bed.\n2. Price a cultural option such as mulch: bags needed and cost from a store site.\n3. Price a mechanical option: hand weeding time each week and what an hour of your time is worth.\n4. Price a chemical option by reading one real home-and-garden herbicide label online: cost per application for 100 square feet. Read only, do not buy.\n5. Write your pick and why, in two sentences.',
      link: 'https://www.epa.gov/pesticide-labels',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'crop301-8',
    title: 'Sprayer and tank math without mistakes',
    minutes: 14,
    goals: [
      'Work out sprayer output, acres per tank and product per tank',
      'Predict what changing speed or nozzles does to the rate',
      'Run a sanity check so a slipped decimal is caught before mixing',
    ],
    steps: [
      {
        say: 'A label rate is only right if the sprayer delivers it. This lesson is the math that connects the label to the nozzle.',
        board: {
          title: 'CROP 301 · Lesson 8: Sprayer and tank math',
          lines: [
            'Gallons per acre (GPA) from the nozzle',
            'Acres per tank and product per tank',
            'What speed and worn nozzles do',
            'A sanity check before you pour',
          ],
        },
      },
      { say: 'From Lesson 4: GPA equals nozzle output times 5,940, divided by speed times nozzle spacing. Let us use it on a new case, and then go further.' },
      {
        say: 'Here is the formula again, with the units that trip people up.',
        board: {
          title: 'Gallons per acre',
          lines: [
            'GPA = (GPM × 5,940) ÷ (MPH × spacing in inches)',
            'GPM = gallons per minute from ONE nozzle',
            'MPH = ground speed, miles per hour',
            'Spacing = inches between nozzles',
          ],
        },
      },
      {
        solve: {
          title: 'Gallons per acre',
          prompt: 'Each nozzle puts out 0.3 gallons per minute. You drive 5 mph with nozzles 20 inches apart. Using GPA = (GPM × 5,940) ÷ (MPH × spacing), what is the output in gallons per acre?',
          answer: 17.82,
          tolerance: 0.05,
          unit: 'gallons per acre',
          hints: ['Multiply the top first: 0.3 × 5,940.', 'Top = 1,782. Bottom = 5 × 20 = 100. Divide.'],
          solution: 'Top: 0.3 × 5,940 = 1,782. Bottom: 5 × 20 = 100. 1,782 ÷ 100 = 17.82 gallons per acre.',
        },
      },
      { say: 'Now a surprise. Speed is in the bottom of the fraction, so going slower puts MORE spray on each acre, and going faster puts less.' },
      {
        check: {
          ask: 'You calibrated at 5 mph, then ran at 6 mph for the whole field, with the same nozzles and pressure. What happened to the amount per acre?',
          replies: ['It went up', 'It stayed the same', 'It went down, so the field was under-dosed', 'It cannot be known'],
          right: 2,
          why: 'Faster speed spreads the same flow over more ground. Output per acre drops to five-sixths, and the label rate is no longer being applied.',
        },
      },
      {
        check: {
          ask: 'A nozzle chart says 0.4 gallons per minute, but a catch test gives 0.46. That is 15 percent high. What should you do?',
          replies: ['Ignore it, since it is only a little over', 'Replace the worn nozzle, then recalibrate', 'Drive faster to make up for it', 'Mix the product weaker'],
          right: 1,
          why: 'A nozzle more than about 10 percent off is worn. Replace it and recalibrate, since one wrong nozzle gives uneven rates across the boom.',
        },
      },
      { say: 'Next, how much to put in the tank. You need the acres a tank covers, and then the product for those acres.' },
      {
        say: 'Two steps: tank size divided by GPA gives acres. Then label rate times acres gives product.',
        board: {
          title: 'Tank math in two steps',
          lines: [
            'Acres per tank = tank gallons ÷ GPA',
            'Product per tank = label rate × acres per tank',
            'Example: 300 gal tank, 15 GPA → 20 acres',
            'Rate 24 fl oz/acre × 20 acres = 480 fl oz',
          ],
        },
      },
      {
        solve: {
          title: 'Acres per tank',
          prompt: 'Your sprayer holds 300 gallons and is set to put out 15 gallons per acre. How many acres does one full tank cover?',
          answer: 20,
          unit: 'acres',
          hints: ['Divide the tank size by gallons per acre.', '300 ÷ 15 is the number of acres.'],
          solution: '300 gallons ÷ 15 gallons per acre = 20 acres per tank.',
        },
      },
      {
        solve: {
          title: 'Product for one tank',
          prompt: 'The label rate is 24 fluid ounces per acre, and a full tank covers 20 acres. There are 128 fluid ounces in a gallon. How many gallons of product go in one full tank?',
          answer: 3.75,
          unit: 'gallons',
          hints: ['First find fluid ounces for 20 acres: 24 × 20.', '480 fluid ounces. Divide by 128 to get gallons.'],
          solution: '24 fl oz × 20 acres = 480 fl oz. 480 ÷ 128 = 3.75 gallons of product per tank.',
          after: 'Notice the units line up at every step. A unit that does not cancel is the clue you are off.',
        },
      },
      { say: 'Nozzles wear, and a worn one puts out more than its chart says. A common rule is to replace nozzles that are over 10 percent off.' },
      { say: 'To check, catch the output of each nozzle for one minute. If one is far from the rest, the whole boom is suspect, not just that nozzle.' },
      { say: 'Also keep a written record of every calibration: date, speed, pressure, nozzle type and the result. It is a habit that auditors and neighbors respect.' },
      { say: 'Mixing is where people get hurt. Measure product with the right tools, wear the PPE the label lists, and never eat or drink while you mix.' },
      {
        say: 'Last, the sanity check: does the answer make sense? Field sprayers often run about 10 to 20 gallons per acre.',
        board: {
          title: 'Sanity checks before you pour',
          lines: [
            'Is GPA in a normal range for this sprayer and label?',
            'Do the units cancel at every step?',
            'Product per acre close to the label rate?',
            'Did I use the same speed I calibrated at?',
            'Does the product volume look reasonable for a tank?',
          ],
        },
      },
      {
        lab: {
          title: 'Check the label before you mix',
          at: 0,
          intro: 'Come to the demonstration table. A mixing sheet sits beside a made-up product label. Check the math before anyone pours.',
          steps: [
            {
              do: 'Read the label rate',
              see: 'The made-up label says 2 pints per acre. The sheet says the tank covers 20 acres and lists 4 pints of product for the tank.',
            },
            {
              do: 'Check the sheet',
              ask: 'Two pints per acre over 20 acres should be how many pints?',
              replies: ['4 pints', '22 pints', '40 pints'],
              right: 2,
              why: '2 pints × 20 acres = 40 pints. The sheet is off by a factor of ten, and a slipped decimal like that is how people under-dose a field.',
            },
            {
              do: 'Sanity-check the result',
              ask: '40 pints is 5 gallons of product in a 300-gallon tank. Does that look reasonable?',
              replies: ['Yes, a few gallons is normal for a full tank', 'No, it is far too much', 'No, it should be a quart'],
              right: 0,
              why: 'Five gallons in 300 is under 2 percent, a normal share. The sheet\'s 4 pints would have been half a gallon, which should have looked too small.',
            },
            {
              do: 'Note the label order',
              see: 'The label has a mixing order and says to add water first. Always follow that order, since the wrong order can make the tank clump or separate.',
            },
          ],
          record: 'In your own words: how will you catch a decimal error before it reaches the tank?',
          after: 'That check takes thirty seconds and has saved many crops.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does going faster than you calibrated at under-dose the field?',
          look: ['speed', 'faster', 'acre', 'less'],
          model: 'The nozzles put out the same amount of spray each minute. When you drive faster, you cover more acres in that minute, so each acre gets less spray than the label rate. That is why you calibrate at your working speed and keep to it.',
        },
      },
      { pause: PAUSE },
      { say: 'Calibrate, check the math, and sanity-check the answer. Three habits, and a wrong rate stops being a surprise.' },
    ],
    recap: [
      'GPA = (GPM × 5,940) ÷ (MPH × spacing). Faster speed means less spray per acre.',
      'Acres per tank is tank size divided by GPA. Product per tank is label rate times acres.',
      'Worn nozzles over-apply. Catch each nozzle\'s output for a minute, and replace those over about 10 percent off.',
      'Sanity-check every answer: normal GPA, units that cancel, a reasonable amount in the tank.',
    ],
    words: [
      { term: 'GPA', means: 'gallons per acre, the amount of spray put on each acre' },
      { term: 'calibration', means: 'measuring what a sprayer really puts out at a set speed and pressure' },
      { term: 'boom', means: 'the long pipe with nozzles along a field sprayer' },
      { term: 'overapplication', means: 'putting on more product than the label allows' },
    ],
    homework: {
      deed: 'Do tank math for a real product label, on paper only',
      how: '1. Find a real home-and-garden herbicide or insecticide label online. Read only, do not buy or use it.\n2. Write down the target pests, the rate per 1,000 square feet, the PPE, and any days-before-harvest or re-entry wait.\n3. Work out how much product you would need for a 400 square foot bed, showing each step and its units.\n4. Do one sanity check and write it down.\nSave the page.',
      link: 'https://www.epa.gov/pesticide-labels',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'crop301-9',
    title: 'On the job: the scouting report for a grower',
    minutes: 13,
    goals: [
      'Lay out a scouting report a grower can act on in one minute',
      'Turn counts and a threshold into a plain recommendation',
      'Keep a report honest: say what you know, what you do not and who gains',
    ],
    steps: [
      {
        say: 'A crop adviser walks fields all week, but the walking is not the product. The product is a short report the grower can use.',
        board: {
          title: 'CROP 301 · Lesson 9: The scouting report',
          lines: [
            'The case: a soybean field, a grower, a decision',
            'What goes in a report, and in what order',
            'The tools: sheet, phone, field map',
            'Honesty and conflict of interest',
          ],
        },
      },
      { say: 'Here is today\'s case. Maria Reyes grows soybeans. She asks you to check her field called East 80, at the R2 stage, full flower, on July 20.' },
      {
        say: 'You scout it: five stops of 10 plants on a W route. Aphids are on 55 percent of plants, averaging 140 per plant, up from 90 five days ago.',
        board: {
          title: 'The case: East 80, July 20',
          lines: [
            'Soybeans, R2 (full flower)',
            'Aphids on 55% of plants, average 140 per plant',
            'Five days ago: average 90 per plant',
            'Lady beetles and aphid mummies present',
            'Threshold: 250 per plant on 80% of plants, rising',
          ],
        },
      },
      { say: 'What would you tell her? Not yet. First think about how a report is built, because the order is what makes it usable in a minute.' },
      {
        say: 'Put the answer first. A busy grower reads the top and maybe nothing else, so the recommendation goes where she will see it.',
        board: {
          title: 'Anatomy of a scouting report',
          lines: [
            '1. Recommendation: spray, wait, or scout again, and when',
            '2. Field, crop, stage, date, who scouted',
            '3. What you found: counts, percent, trend',
            '4. The threshold and where it came from',
            '5. What would change the advice',
          ],
        },
      },
      { say: 'Numbers carry the report, but a plain sentence carries the decision. "Do not spray yet. Scout again Friday" is better than a table alone.' },
      {
        check: {
          ask: 'For East 80, which recommendation fits the numbers and the threshold?',
          replies: ['Spray today, since aphids are rising', 'Do not spray yet; scout again in 3 to 4 days', 'Do nothing and scout in a month', 'Spray only the field edge'],
          right: 1,
          why: 'At 140 per plant on 55 percent of plants, the field is under the 250 and 80 percent threshold. But it is rising and could cross within days, so keep the schedule tight.',
        },
      },
      { say: 'Note what you would add: lady beetles and mummies are present. That is useful news. A spray could wipe out the helpers that are slowing the aphids.' },
      {
        say: 'The tools of the trade are plain. A phone with photos and a map pin for each stop, and a spreadsheet or scouting app where each visit is a row.',
        board: {
          title: 'What advisers actually use',
          lines: [
            'Phone camera, with the date stamped on each photo',
            'GPS pins or a field map for each stop',
            'Google Sheets or Excel: one row a visit',
            'A pest guide and your state extension thresholds',
          ],
        },
      },
      { say: 'Some pest problems need a lab. Land-grant universities run plant diagnostic clinics, where you can send a sample of a diseased plant to be tested.' },
      {
        check: {
          ask: 'Yellow, wilting plants with no insects, and you cannot tell the cause from the field. What is the best step?',
          replies: ['Guess the disease and spray a fungicide', 'Send a sample to a plant diagnostic clinic', 'Tell the grower it is nothing', 'Spray an insecticide to be safe'],
          right: 1,
          why: 'Several diseases and nutrient problems look alike. A diagnostic clinic can name the cause, and that costs far less than treating the wrong thing.',
        },
      },
      {
        say: 'Honesty is the heart of the job. Report what you counted, not what the grower hopes, and say what you could not tell, like an unnamed disease.',
        board: {
          title: 'Honest reporting',
          lines: [
            'Report the counts, even when they are low',
            'Say what you are unsure of, in plain words',
            'Name the source of each threshold',
            'Disclose if you earn money from the product',
          ],
        },
      },
      { say: 'That last one matters. Some advisers work for a company that sells pesticides. Others are independent and are paid only for advice. Say which you are.' },
      {
        check: {
          ask: 'Your employer sells insecticide, and your count is well under threshold. What should your report say?',
          replies: ['Recommend spraying, since the company needs sales', 'Report the real counts, say it is under threshold, and say who you work for', 'Leave out the counts', 'Say the threshold does not matter'],
          right: 1,
          why: 'The grower trusts you because your advice follows the numbers. Report honestly and disclose your employer. A needless spray costs her money and erodes your credibility.',
        },
      },
      {
        code: {
          kind: 'write',
          title: 'Write the report email',
          prompt: 'Write a short email to Maria Reyes about East 80. Put the recommendation first, give the counts (140 per plant now, 90 five days ago), name the 250 threshold, and mention the natural enemies.',
          starter: 'Hi Maria, aphids look bad. Spray ASAP.',
          tests: [
            { name: 'Between 60 and 150 words', words: [60, 150] },
            { name: 'Says the recommendation is to scout again', uses: 'scout again|re-scout|rescout|check again' },
            { name: 'Gives the count of 140', uses: '\\b140\\b' },
            { name: 'Names the 250 threshold', uses: '\\b250\\b' },
            { name: 'Mentions the natural enemies', uses: 'lady beetle|natural enem|beneficial|mummies' },
            { name: 'Does not say to spray today', lacks: '(?<!not )(?<!n.t )(?<!don.t )spray (today|now|asap)', flags: 'i' },
          ],
          hints: [
            'Open with the decision: do not spray yet, scout again in a few days.',
            'Then the evidence: 140 per plant now, up from 90, and 250 is the threshold.',
            'Finish with the good news about lady beetles and what would change your advice.',
          ],
          solution: 'Hi Maria,\n\nMy advice for East 80 is not to spray yet. I will scout again in three to four days.\n\nOn July 20 the soybeans were at R2. Aphids averaged 140 per plant on 55 percent of plants, up from 90 five days ago. The threshold is 250 per plant on 80 percent of plants and rising, so we are close but not there.\n\nLady beetles and aphid mummies are present, and they are helping. If the count passes 250, I will let you know right away.\n\nThanks,\nYour adviser',
          review: 'The recommendation comes first, numbers and the threshold are given with the date, natural enemies are mentioned, and the tone is plain and honest.',
          after: 'That is a report a grower can use in a minute.',
        },
      },
      {
        note: {
          prompt: 'Write the five parts of a scouting report in your own words, in the order a grower should see them.',
          example: 'Recommendation, field and stage, counts, threshold, what would change the advice.',
        },
      },
      { pause: PAUSE },
      { say: 'The walk gathers the facts. The report turns them into a decision, and a good one fits in a short email.' },
    ],
    recap: [
      'Put the recommendation first, then the field, the counts, the threshold and what would change the advice.',
      'Phones, map pins and a spreadsheet are the everyday tools, with a diagnostic clinic for what you cannot name.',
      'Report real counts, say what you do not know, and name the source of each threshold.',
      'Disclose who pays you. Advice that follows the numbers is what keeps a grower\'s trust.',
    ],
    words: [
      { term: 'crop adviser', means: 'a person paid to scout fields and advise growers on pests, nutrients and crops' },
      { term: 'R2', means: 'the soybean growth stage called full flower' },
      { term: 'diagnostic clinic', means: 'a lab, often at a university, that identifies plant diseases and pests from samples' },
      { term: 'conflict of interest', means: 'a situation where your pay could tilt your advice' },
    ],
    homework: {
      deed: 'Summarize one real pest alert as a scouting report',
      how: '1. Find a real crop pest newsletter or pest alert from your state\'s extension, or UC IPM pest notes.\n2. Pick one pest it covers.\n3. Write a short report in the five-part order: recommendation, field and stage, what is found, the threshold and its source, what would change the advice.\n4. Add one sentence on who wrote the alert and whether they sell products.\nSave it as a page or file.',
      link: 'https://ipm.ucanr.edu',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'crop301-10',
    title: 'On the job: spray day, drift and the record',
    minutes: 14,
    goals: [
      'Check the weather and the neighbors before a spray, not after',
      'Write the application record that the law and a good manager expect',
      'Explain the Worker Protection Standard and the safety data sheet',
    ],
    steps: [
      {
        say: 'Suppose the decision is made: the label allows it, the threshold is crossed, the sprayer is calibrated. Spray day still has more to get right.',
        board: {
          title: 'CROP 301 · Lesson 10: Spray day',
          lines: [
            'The case: a field next to a garden and a stream',
            'Weather, drift and who is nearby',
            'The record you keep afterward',
            'Workers: the WPS and the SDS',
          ],
        },
      },
      { say: 'The case: a grower wants to spray soybeans on a calm, cool evening. A neighbor\'s vegetable garden and a small stream lie along the fence.' },
      {
        say: 'Drift is spray that leaves the target. It can injure a neighbor\'s plants, harm pollinators and reach water. Droplet size, wind and nozzles all matter.',
        board: {
          title: 'Reducing drift',
          lines: [
            'Check wind speed and direction, and the label limit',
            'Use nozzles that make coarser droplets',
            'Keep the boom low, and the speed moderate',
            'Leave any buffer the label requires near water',
          ],
        },
      },
      { say: 'Labels often cap wind speed, with 10 miles per hour a common limit. Always read your label, because it is the law and the number can differ.' },
      { say: 'Dead calm is not the safe choice it sounds like. On a cool, clear, still evening, air near the ground can sit in a layer called an inversion.' },
      { say: 'In an inversion, fine droplets hang near the ground and drift sideways on a faint breeze, far from the field. Calm can be worse than a steady wind.' },
      {
        check: {
          ask: 'It is a cool, clear, perfectly still evening. A neighbor\'s garden is 30 feet downwind of the field. What is the best decision?',
          replies: ['Spray now, since there is no wind', 'Wait for steadier, warmer conditions and a safe wind direction', 'Spray at a higher boom for coverage', 'Use finer droplets so it settles'],
          right: 1,
          why: 'Still, cool evening air can form an inversion that holds fine droplets near the ground. Waiting for a steady, safe wind away from the garden protects the neighbor and your own liability.',
        },
      },
      { say: 'Next, the record. In the U.S., certified applicators keep restricted-use pesticide records for two years. Many states ask for more, so check yours.' },
      {
        say: 'Even where it is not required, a good manager keeps a record of every application. It proves what you did, and it helps next year\'s plan.',
        board: {
          title: 'What an application record holds',
          lines: [
            'Date, start and end time, field and crop',
            'Product name and EPA registration number',
            'Rate per acre and total acres treated',
            'Target pest, and the weather: wind, temperature',
            'Who applied it, and any license number',
          ],
        },
      },
      {
        solve: {
          title: 'The total in the record',
          prompt: 'You spray three fields of soybeans of 40, 25 and 15 acres, all at the label rate of 2 pints per acre. How many pints of product should the record show in total?',
          answer: 160,
          unit: 'pints',
          hints: ['Add the acres first: 40 + 25 + 15.', 'That is 80 acres. Multiply by 2 pints per acre.'],
          solution: 'Total acres = 40 + 25 + 15 = 80. At 2 pints per acre, 80 × 2 = 160 pints of product.',
          after: 'A record that matches the invoice is what an inspector, or a worried neighbor, wants to see.',
        },
      },
      {
        say: 'Now the people in the field. In the U.S., the Worker Protection Standard, the WPS, covers farm workers and pesticide handlers on farms.',
        board: {
          title: 'The Worker Protection Standard',
          lines: [
            'Training for workers and pesticide handlers',
            'Notice of applications: posted or told',
            'Do not enter before the REI is over',
            'Clean water and soap on hand for washing',
            'Never spray so that anyone is hit by it',
          ],
        },
      },
      { say: 'Do not mix up the two documents. The label is the law about how to use the product. The safety data sheet, or SDS, covers hazards and first aid.' },
      { say: 'Keep the SDS where it is easy to grab. If someone is exposed, the SDS and the label tell the doctor and poison control what they are dealing with.' },
      {
        check: {
          ask: 'A worker asks what to do if the product splashes in an eye. Where do you look first for hazards and first aid?',
          replies: ['The sales flyer', 'The safety data sheet and the label, then call poison control', 'The invoice', 'Nowhere, it is probably fine'],
          right: 1,
          why: 'The SDS and label give first-aid steps. Call poison control, 1-800-222-1222 in the U.S., or emergency services in an emergency, and keep both documents handy.',
        },
      },
      {
        lab: {
          title: 'Plan the spray day',
          at: 0,
          intro: 'Come to the demonstration table. The made-up label sits beside a weather card and a blank record sheet. Plan the day before anyone starts the sprayer.',
          steps: [
            {
              do: 'Read the weather card',
              ask: 'The card shows a steady 12 mph wind blowing toward the neighbor\'s garden. The label limit is 10 mph. What is the call?',
              replies: ['Spray, since 12 is close enough', 'Do not spray; it is over the label limit and toward the garden', 'Spray from the garden side only'],
              right: 1,
              why: 'The label sets the limit, and the wind is over it and heading toward a sensitive site. The only safe call is to wait for better conditions.',
            },
            {
              do: 'Read the label for water',
              see: 'The made-up label requires a 25-foot buffer from the stream. Mark it on the field map and keep the boom shut off inside it.',
            },
            {
              do: 'Check the record sheet',
              ask: 'The blank sheet has date, field, product and rate. Which key item is missing?',
              replies: ['The weather and the applicator\'s name', 'The color of the sprayer', 'The price paid'],
              right: 0,
              why: 'Wind, temperature and who applied it are the facts needed if a complaint comes later. The sprayer color and price do not matter to a record.',
            },
            {
              do: 'Set the re-entry time',
              see: 'The label says REI 12 hours. Sprayed at 4 PM, workers may not enter the treated field until 4 AM, apart from the narrow early-entry exceptions the rules allow. The WPS says to post it or tell workers.',
            },
          ],
          record: 'In your own words: what are the three things you would check on the day before you spray?',
          after: 'That planning is what separates a careful applicator from a risky one.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why can a perfectly calm evening be a bad time to spray?',
          look: ['inversion', 'cool', 'drift', 'droplets', 'still'],
          model: 'On a clear, cool, still evening, air near the ground can form an inversion, where cool air sits under warmer air. Fine droplets hang in that layer and can drift sideways on a faint breeze for long distances, so calm can actually be riskier than a steady breeze.',
        },
      },
      { pause: PAUSE },
      { say: 'Right conditions, a clean record and safe workers. That is what separates a legal spray from a good one.' },
    ],
    recap: [
      'Check wind speed, direction and the label limit, and use coarse droplets and a low boom to cut drift.',
      'A calm, cool evening can form an inversion, which holds fine droplets near the ground and carries them off.',
      'Keep a record: date, product and EPA registration number, rate, acres, target, weather and who applied it.',
      'The label is the law, the SDS covers hazards and first aid, and the WPS protects workers.',
    ],
    words: [
      { term: 'drift', means: 'spray droplets that move off the target area' },
      { term: 'inversion', means: 'a layer of cool air near the ground under warmer air, which traps fine droplets' },
      { term: 'WPS', means: 'the Worker Protection Standard, the U.S. rules protecting farm workers and handlers' },
      { term: 'SDS', means: 'safety data sheet: hazards, handling and first aid for a product' },
      { term: 'EPA registration number', means: 'the number on a label that identifies the registered product' },
    ],
    homework: {
      deed: 'Make an application record sheet and fill it in on paper',
      how: '1. Design a one-page record sheet with these fields: date and times, field and crop, product and EPA registration number, rate, acres, target, wind and temperature, applicator.\n2. Fill it in once for an imaginary spray, using a real label you read online. Do not buy or apply anything.\n3. Add a line for the REI (hours before anyone may re-enter) and the PHI (days before harvest) from that label, and compute the earliest re-entry time.\nSave the sheet.',
      link: 'https://www.epa.gov/pesticide-worker-safety',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'crop301-11',
    title: 'On the job: why did the spray fail?',
    minutes: 13,
    goals: [
      'Work through a checklist before blaming resistance',
      'Read the pattern of survivors for clues',
      'Work out percent control and decide what to say and do next',
    ],
    steps: [
      {
        say: 'This is a call every adviser gets. "I sprayed, and the weeds are still there." Your job is to work out why, calmly, and not jump to blame.',
        board: {
          title: 'CROP 301 · Lesson 11: A failed spray',
          lines: [
            'The case: survivors in a sprayed field',
            'A checklist, simple causes first',
            'The pattern of survivors',
            'Percent control, and what to say',
          ],
        },
      },
      { say: 'Here is the case. A grower sprayed a post herbicide on waterhemp ten days ago. Today, healthy waterhemp stands in patches through the field.' },
      { say: 'The tempting answer is "resistance." Sometimes it is true. But most failures have plainer causes, so conclude resistance last.' },
      {
        say: 'Work the checklist from the simple end. Each question can be answered with a record, a ruler or a look at the sprayer.',
        board: {
          title: 'The failed-spray checklist',
          lines: [
            'Was the weed small enough on the day it was sprayed?',
            'Right product, rate and growth stage per the label?',
            'Sprayer output, nozzles and coverage okay?',
            'Rain or cold soon after? New weeds since?',
            'Only then: resistance',
          ],
        },
      },
      { say: 'You are not there to blame the grower or the product. You are there to find the cause, so the next spray works.' },
      { say: 'Weed size is the most common cause. A label may say waterhemp up to four inches. A taller plant can survive a rate that would kill it smaller.' },
      {
        check: {
          ask: 'The label says to spray waterhemp up to 4 inches tall. The grower sprayed plants 12 inches tall. What is the likely cause of survivors?',
          replies: ['Certain resistance', 'Spraying too late, when weeds were too big', 'Bad seed', 'The soil pH'],
          right: 1,
          why: 'Weeds that are too big escape a rate meant for small ones. Check size first, since it is cheap to check and common to find.',
        },
      },
      {
        say: 'Next, read the pattern. Where the survivors stand tells you a lot, just as it did in Lesson 1.',
        board: {
          title: 'What the survivors\' pattern says',
          lines: [
            'Straight bands along the driving line: skip or plugged nozzle',
            'Along field edges or headlands: overlap, turns or drift',
            'Scattered everywhere, healthy: resistance, or late timing',
            'A new flush after spraying: no residual, or wet weather',
          ],
        },
      },
      { say: 'A band of weeds one nozzle wide points to a plugged tip. Scattered healthy survivors, where most plants died, point elsewhere.' },
      { say: 'Resistance looks like this: the same species, healthy survivors, standing among dead plants of that species, after a correct, well-timed spray.' },
      {
        check: {
          ask: 'The survivors form three straight stripes, each about as wide as one nozzle\'s spray fan, running the length of the field. What is the likely cause?',
          replies: ['Herbicide resistance in the seed', 'Plugged or missing nozzles, so those strips got no spray', 'Cold weather', 'The wrong crop'],
          right: 1,
          why: 'Straight stripes that match the equipment usually mean a plugged or damaged nozzle. Resistance does not form in tidy bands.',
        },
      },
      { say: 'To check for resistance, many universities test seeds or plants. Collect survivors from your own field, and ask extension how to send them.' },
      {
        say: 'Now put a number on the failure. Percent control tells you whether it was a small miss or a disaster, and lets you compare fields and products.',
        board: {
          title: 'Percent control',
          lines: [
            'Count weeds in a fixed square BEFORE spraying',
            'Count them again some days AFTER',
            'Control = (before − after) ÷ before × 100',
            'Many growers hope for 90 percent or better',
          ],
        },
      },
      {
        solve: {
          title: 'Percent control',
          prompt: 'Before spraying you counted 200 waterhemp in a marked square. Ten days later 12 are still alive. What percent control did the spray give?',
          answer: 94,
          unit: 'percent',
          accept: ['94%', '0.94'],
          hints: ['First find how many died: 200 minus 12.', '188 died. Divide by 200 and multiply by 100.'],
          solution: '(200 − 12) ÷ 200 = 188 ÷ 200 = 0.94, so 94 percent control.',
          after: 'That is good control, yet 12 plants can still seed a lot of waterhemp. Even a small survivor patch deserves a plan.',
        },
      },
      {
        lab: {
          title: 'Diagnose the tray',
          at: 2,
          intro: 'Come to the seed trays. Zuri has a sprayed tray of waterhemp and a card of what was done. Walk through the checklist like an adviser.',
          steps: [
            {
              do: 'Read the card',
              see: 'The card says: sprayed 10 days ago, rate as labeled, weeds about 10 inches tall, light rain two hours after. Survivors are scattered and healthy.',
            },
            {
              do: 'Check the size',
              ask: 'The label allows up to 4 inches. Do the survivors fit a "too big at spraying" cause?',
              replies: ['Yes, the weeds were far too big', 'No, they were too small', 'Size cannot matter'],
              right: 0,
              why: 'At 10 inches, the weeds were more than twice the label size. That alone can explain survivors, so resistance is not yet the first suspect.',
            },
            {
              do: 'Check the weather',
              ask: 'Rain came two hours after spraying. What should you look up on the label?',
              replies: ['The rainfast period', 'The color of the jug', 'The shelf life'],
              right: 0,
              why: 'The rainfast period is how long a product needs to dry on the leaf before rain. Rain inside that window can wash some off.',
            },
            {
              do: 'Decide what to say',
              see: 'Zuri says: do not say "resistance." Say weeds were too big, rain was soon after, and resistance is not ruled out. Send a few survivors for testing.',
            },
          ],
          record: 'In your own words: what two causes would you rule out before suspecting resistance?',
          after: 'That is the habit that keeps an adviser honest: rule out the plain causes first.',
        },
      },
      {
        note: {
          prompt: 'Write your own failed-spray checklist, five questions, simple causes first and resistance last.',
          example: 'Weed size, product and rate, sprayer, weather, then resistance.',
        },
      },
      { pause: PAUSE },
      { say: 'Calm questions, a checklist, a number for the damage. A grower who sees you work that way knows the answer is coming from facts, not blame.' },
    ],
    recap: [
      'Work a checklist from the simple end: weed size, product and rate, sprayer, weather, and resistance last.',
      'The pattern of survivors points to causes: straight bands to nozzles, scattered healthy survivors to timing or resistance.',
      'Percent control = (before − after) ÷ before × 100, from counts in a marked square.',
      'Say what you know and do not know, and send survivors from your own field for a resistance test.',
    ],
    words: [
      { term: 'percent control', means: 'the share of weeds killed, worked out from counts before and after spraying' },
      { term: 'rainfast period', means: 'how long a product must dry on the leaf before rain will not wash it off' },
      { term: 'escape', means: 'a weed that survives a treatment and goes on to seed' },
      { term: 'residual', means: 'the ability of a product to keep new weeds from sprouting for a time' },
    ],
    homework: {
      deed: 'Diagnose why one weed in your own yard came back',
      how: '1. Pick a weed near you that you removed and that came back, such as dandelion in a lawn or grass in a crack.\n2. Write how you removed it and how big it was.\n3. Go through a checklist: was it an annual or perennial, was the root left, did new seeds sprout, was the timing right?\n4. Write the most likely cause and one non-chemical fix.\n5. Photograph the weed and keep the notes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'crop301-12',
    title: 'On the job: next season\'s plan and how to pitch it',
    minutes: 14,
    goals: [
      'Build a one-field IPM plan with rotation, scouting, controls and a budget',
      'Cost the plan and compare it with last year\'s',
      'Present the plan to a grower in a short, honest pitch',
    ],
    steps: [
      {
        say: 'Good advisers do not only react. In winter they sit down with the grower and plan next season\'s pest management, field by field.',
        board: {
          title: 'CROP 301 · Lesson 12: The season\'s plan',
          lines: [
            'The case: a field with waterhemp and rootworm history',
            'Parts of a plan',
            'Costing it against last year',
            'Pitching it honestly',
          ],
        },
      },
      { say: 'Here is the case. Hal Okafor farms 80 acres called Home 80. Last year was corn, with heavy waterhemp, and signs of rootworm in a corner.' },
      {
        say: 'Build the plan from the record. Field history is the starting point, because what happened last year predicts much of what will happen next.',
        board: {
          title: 'Parts of an IPM plan',
          lines: [
            'History: last crops, pests, what was sprayed',
            'Rotation and cultural moves for next year',
            'Scouting calendar: what, when, threshold',
            'Weed program: layers and modes of action',
            'Resistance steps, and a budget',
          ],
        },
      },
      { say: 'Home 80 is going to soybeans. That rotation alone cuts corn rootworm, since rootworm eggs laid in corn have no corn roots to feed on the next spring.' },
      {
        check: {
          ask: 'Home 80 had rootworm signs in corn. What is the best first step for next year\'s soybeans on that field?',
          replies: ['Plant corn again with the same insecticide', 'Rotate to soybeans, then scout for beetles in late summer', 'Spray the soil in spring', 'Do nothing and hope'],
          right: 1,
          why: 'Rotation breaks the cycle for most rootworm. Scouting beetles in late summer shows whether the pest has adapted, so you can plan the crop after soybeans.',
        },
      },
      { say: 'Waterhemp needs a program, not one pass: a pre-emergence herbicide with residual, then a post pass on small weeds, in different modes of action.' },
      { say: 'Different modes of action matter: a weed that survives one group is often killed by another. Overlapping residuals also catch late sprouts.' },
      { say: 'Add the cultural pieces: narrow rows to shade late weeds, clean equipment when moving between fields, and pulling escapes before they set seed.' },
      {
        say: 'The scouting calendar ties it together. List when you will walk the field, what you will count, and the number that triggers a decision.',
        board: {
          title: 'A scouting calendar for Home 80',
          lines: [
            'Two weeks after planting: weed counts, sizes',
            'Every 7 days in June: weeds, then soybean aphids',
            'Weekly in July and August: aphids, disease',
            'Late summer: rootworm beetles in nearby corn',
          ],
        },
      },
      { say: 'Cultural moves cost little. Rotation, narrower rows and clean equipment mostly cost planning, which is why they come before any spray.' },
      { say: 'Now the money. Hal will ask what this costs, and the honest answer is a number compared with last year\'s, not a vague promise.' },
      {
        solve: {
          title: 'Cost the plan per acre',
          prompt: 'The plan: pre-emergence $15.00, post pass $13.00, scouting $2.50, and application $6.00 for each of two passes. What is the total cost per acre?',
          answer: 42.5,
          unit: 'dollars per acre',
          hints: ['Add the two products and the scouting first.', '15.00 + 13.00 + 2.50 = 30.50. Then add two passes at 6.00.'],
          solution: 'Products and scouting: 15.00 + 13.00 + 2.50 = $30.50. Application: 2 × 6.00 = $12.00. Total = $42.50 per acre.',
        },
      },
      {
        solve: {
          title: 'The extra cost on 80 acres',
          prompt: 'Last year\'s weed program cost $31.00 per acre. The new plan costs $42.50 per acre. How many extra dollars is that across all 80 acres?',
          answer: 920,
          unit: 'dollars',
          accept: ['$920', '920.00'],
          hints: ['Find the extra per acre: 42.50 minus 31.00.', 'That is $11.50 per acre. Multiply by 80 acres.'],
          solution: '42.50 − 31.00 = $11.50 more per acre. 11.50 × 80 = $920 across the field.',
          after: 'At $10 a bushel, $11.50 an acre is just over one bushel. That is the break-even Hal should hear.',
        },
      },
      {
        say: 'A pitch is short and honest. Lead with the problem, give the plan in three moves, say the cost and the break-even, and ask for a decision.',
        board: {
          title: 'The pitch, in four beats',
          lines: [
            'Problem: waterhemp and a rootworm corner',
            'Plan: rotate, layered herbicides, weekly scouting',
            'Cost: $11.50 more per acre, about 1 bushel to break even',
            'Ask: do you want me to start the calendar?',
          ],
        },
      },
      {
        check: {
          ask: 'Which sentence belongs in an honest pitch to Hal?',
          replies: ['This will guarantee no weeds next year', 'About $11.50 more per acre; a bushel or so pays it back, though results can vary', 'You do not need to scout anymore', 'Resistance can never happen with this plan'],
          right: 1,
          why: 'A real number and an honest caveat build trust. No plan guarantees zero weeds, and promising it sets the grower up to be disappointed.',
        },
      },
      {
        code: {
          kind: 'write',
          title: 'Write the pitch',
          prompt: 'Write a short pitch to Hal Okafor for Home 80. Name the problem, give the plan in three moves, say the $11.50 per acre extra cost, and end with a question asking for a decision.',
          starter: 'Hal, you should do my plan. It will fix everything.',
          tests: [
            { name: 'Between 70 and 160 words', words: [70, 160] },
            { name: 'Names the waterhemp problem', uses: 'waterhemp' },
            { name: 'Mentions rotating to soybeans', uses: 'rotat' },
            { name: 'Mentions scouting', uses: 'scout' },
            { name: 'Says the extra cost of 11.50', uses: '11\\.50' },
            { name: 'Ends with a question', uses: '\\?\\s*$' },
            { name: 'Does not promise a guarantee', lacks: 'guarantee|fix everything|never fail|no weeds ever', flags: 'i' },
          ],
          hints: [
            'Start with the problem: waterhemp is heavy on Home 80, and there was rootworm in a corner.',
            'Give three moves: rotate to soybeans, layer two herbicides, scout every week.',
            'Say the cost, $11.50 more per acre, and end by asking whether he wants to begin.',
          ],
          solution: 'Hal, Home 80 had heavy waterhemp last year and some rootworm in the corner. Here is my plan. First, rotate to soybeans, which breaks the rootworm cycle. Second, use a pre-emergence herbicide and a post pass with different modes of action to slow resistance. Third, I will scout every week and tell you when a threshold is close. The plan costs about $11.50 more per acre than last year, roughly one bushel of soybeans to break even. Would you like me to start the scouting calendar next week?',
          review: 'Leads with the problem, names three moves, gives the real extra cost with an honest framing, and ends on a clear question. No guarantee is promised.',
          after: 'A grower can say yes or no to that in a minute. That is the goal.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does an IPM plan use several tools and several modes of action rather than one strong spray?',
          look: ['resistance', 'modes', 'different', 'rotation', 'scouting'],
          model: 'One tool used again and again selects for survivors, so resistance grows and the tool stops working. Several tools, like rotation, layered herbicides with different modes of action, scouting and cultural moves, leave fewer survivors and keep each tool useful for longer.',
        },
      },
      { pause: PAUSE },
      { say: 'You have now seen the job from report to plan to pitch. Next you do it yourself, on a real project of your own.' },
    ],
    recap: [
      'A plan starts with the field\'s history, then rotation, a scouting calendar, a layered weed program and resistance steps.',
      'Rotating to soybeans breaks the corn rootworm cycle, and different modes of action slow resistance.',
      'Cost the plan per acre and across the field, and compare it with last year\'s to show the break-even.',
      'A good pitch leads with the problem, gives three moves and the real cost, admits uncertainty and asks for a decision.',
    ],
    words: [
      { term: 'field history', means: 'the record of past crops, pests and sprays on a field' },
      { term: 'scouting calendar', means: 'a schedule of what to check, when, and which number triggers action' },
      { term: 'pitch', means: 'a short, honest case for a plan, ending with a decision to make' },
      { term: 'layered residuals', means: 'two or more residual herbicides applied so their effects overlap' },
    ],
    homework: {
      deed: 'Ask a real person about local pests, and write it up',
      how: '1. Find your county or state extension office, or a local master gardener help line, and send a short message or make a call.\n2. Ask three questions: what are the top three pests or weeds in my area this season, when do they appear, and what do they recommend for monitoring?\n3. Write down the answers. If no reply comes in time, read a published local pest guide and answer the same three questions from it.\n4. Keep the message you sent and your notes.',
      link: 'https://ipm.ucanr.edu',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'crop301-13',
    title: 'Your project: plan a scouting study of a real plot',
    minutes: 13,
    goals: [
      'Choose a safe, real plot and one clear question',
      'Plan a scouting route, a data sheet and a schedule of two visits',
      'Write an action rule before you see the data',
    ],
    steps: [
      {
        say: 'For four lessons you do one real project: scout a real plot of plants, make a decision from your counts, and write a one-page report.',
        board: {
          title: 'CROP 301 · Lesson 13: Plan the project',
          lines: [
            'The project: a scouting study of a real plot',
            'Choosing the plot, and getting permission',
            'A question, a route and a data sheet',
            'An action rule, written first',
          ],
        },
      },
      { say: 'You keep it when it is done. It is real work you can show a grower, a teacher or an employer, and it proves you can do this.' },
      {
        say: 'First, the plot. Small is good, and it has to be yours to scout. Plants you can reach safely, with permission, and a place you can return to twice.',
        board: {
          title: 'Choosing a plot',
          lines: [
            'A garden bed, lawn patch, or a row of pots',
            'About 100 to 400 square feet, or 20 or more plants',
            'Your own, or with the owner\'s permission',
            'Safe to reach, and easy to revisit',
          ],
        },
      },
      { say: 'Never scout a farm, a yard or a school garden without asking first. Permission is part of doing this work properly, in a project and on a job.' },
      { say: 'This project includes no spraying. You scout, count and recommend. Any product would need a real label and a licensed person.' },
      {
        say: 'Next, one clear question. A vague plan makes vague data. Pick one pest or problem to count, and write the question as a sentence you can answer.',
        board: {
          title: 'Examples of a clear question',
          lines: [
            '"How much chewing damage is on my bean leaves?"',
            '"What share of lawn square-feet holds weeds?"',
            '"How many aphids per stem on my roses?"',
            'One pest or problem, one unit',
          ],
        },
      },
      {
        check: {
          ask: 'Which is the clearest question for a first scouting project?',
          replies: ['Is my garden okay?', 'What share of 50 tomato leaves have chewing damage?', 'Are there bugs?', 'What do all the plants look like?'],
          right: 1,
          why: 'It names the plants, the sample size and the thing to count, so you can answer it with numbers. The other questions cannot be answered with a count.',
        },
      },
      { say: 'Then the route. Use the W pattern from Lesson 2, with five stops spread across the plot, and check the same number of plants at every stop, say 10.' },
      {
        say: 'Your data sheet is simple. One row for each stop on each visit, so that two visits make a clean comparison.',
        board: {
          title: 'The data sheet',
          lines: [
            'Columns: date, stop, plants checked, count',
            'Also: plant stage, weather, natural enemies seen',
            'One row per stop, per visit',
            'Draw it before you go, on paper or in a sheet',
          ],
        },
      },
      { say: 'Plan two visits, at least three days apart, so that you can see a trend. One visit gives a snapshot, but two give a direction.' },
      {
        say: 'Now write the action rule before you see any counts. A rule written after the data tends to say what you wanted. Written before, it is honest.',
        board: {
          title: 'The action rule',
          lines: [
            'Use a published threshold if one exists',
            'Home gardens often have none: write your own',
            'Example: act if 30% of plants are damaged',
            'Or: act if damage jumps 10 points between visits',
          ],
        },
      },
      { say: 'Say where the rule comes from. A published extension number is best. If you invent one, say so, and say why that number seems reasonable.' },
      {
        check: {
          ask: 'Why write the action rule before you collect the data?',
          replies: ['To make the project longer', 'So the rule cannot be bent to fit the numbers you hoped for', 'Rules do not matter', 'Because the law requires it'],
          right: 1,
          why: 'A rule fixed in advance keeps your decision honest. If you pick the line after seeing the counts, you can drift toward the answer you wanted.',
        },
      },
      {
        code: {
          kind: 'write',
          title: 'Write your project plan',
          prompt: 'Write your project plan in a paragraph or two: the plot and permission, the one question, the five-stop route, the two visit dates, and your action rule with where it comes from.',
          starter: 'I will look at my garden and see if there are pests.',
          tests: [
            { name: 'Between 70 and 200 words', words: [70, 200] },
            { name: 'Names the plot and who it belongs to', uses: 'garden|lawn|pots|plot|bed|yard' },
            { name: 'Says permission or that it is your own', uses: 'permission|my own|my yard|my garden|belongs to me' },
            { name: 'Gives a route of five stops', uses: 'five|5 stops|\\b5\\b' },
            { name: 'Plans two visits', uses: 'two visits|second visit|visit 2|twice' },
            { name: 'States an action rule', uses: 'rule|threshold|act if|if more than' },
          ],
          hints: [
            'Say what the plot is and whose it is. If it is not yours, say who gave permission.',
            'Say the one question, the five stops with 10 plants each, and the two dates.',
            'End with your action rule and the source, or say that you invented it and why.',
          ],
          solution: 'My plot is my own 8 by 10 foot vegetable garden bed, about 80 square feet, so I need no one\'s permission. My question is what share of 50 bean leaves show chewing damage. I will walk a W route with five stops and check 10 plants at each stop. Visit 1 is Saturday and visit 2 is the next Wednesday, four days later, and I will record the date, stop, plants checked, damaged count, plant stage, weather and any lady beetles. My action rule, from a general extension guide for home gardens, is to act if 30 percent of plants are damaged or if damage rises 10 points between visits. If I invent the number, I will say so.',
          review: 'The plot and permission are clear, the question is countable, the route and visits are specific, and the action rule is fixed in advance with a source.',
          after: 'That is a plan someone else could follow. Go and do the first part of it.',
        },
      },
      {
        note: {
          prompt: 'Write the one question your project will answer, as a single sentence with a number in it.',
          example: 'What share of 50 bean leaves have chewing damage on each of two visits?',
        },
      },
      { pause: PAUSE },
      { say: 'Next lesson you go out with the plan and collect real counts. Bring the data sheet, and keep it honest.' },
    ],
    recap: [
      'Choose a small plot you may scout, with permission, and plan no spraying at all.',
      'Write one clear question, about one pest or problem and one unit, answerable with a count.',
      'Plan a W route of five stops, 10 plants each, a data sheet, and two visits at least three days apart.',
      'Write the action rule first, and say where it comes from.',
    ],
    words: [
      { term: 'scouting study', means: 'a planned set of field visits that counts a pest to answer a question' },
      { term: 'action rule', means: 'a number, chosen in advance, that says when to act' },
      { term: 'sample', means: 'the part of a plot you actually check, standing in for the whole' },
      { term: 'data sheet', means: 'the page where each visit\'s counts are recorded' },
    ],
    homework: {
      deed: 'Project step 1: write the plan and draw the data sheet',
      how: '1. Choose your plot and get permission if it is not your own.\n2. Write your one question with a number in it.\n3. Sketch the plot and mark five stops along a W route.\n4. Draw the data sheet: date, stop, plants checked, count, stage, weather, natural enemies.\n5. Set two visit dates at least three days apart.\n6. Write your action rule and its source.\nSave it as one page.',
      link: 'https://ipm.ucanr.edu',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'crop301-14',
    title: 'Your project: scout, count and record, visit one',
    minutes: 13,
    goals: [
      'Carry out your first scouting visit the way you planned it',
      'Count and record consistently and identify what you find',
      'Turn the visit\'s counts into a percent and an average',
    ],
    steps: [
      {
        say: 'Today is about doing. The plan is made, and the first visit is where careful habits matter more than anything clever.',
        board: {
          title: 'CROP 301 · Lesson 14: Do the first visit',
          lines: [
            'Walk the route you planned',
            'Count the same way at every stop',
            'Identify, photograph and verify',
            'Work out your first numbers',
          ],
        },
      },
      { say: 'Start by checking your kit. A clipboard or phone, your data sheet, a pen, a ruler, a hand lens if you have one, and a guide to the pests you expect.' },
      {
        say: 'Walk the W route exactly as you drew it. Do not skip a stop because it looks fine, and do not add stops where it looks bad.',
        board: {
          title: 'At each stop',
          lines: [
            'Check the same number of plants every time',
            'Look at tops, undersides and stems',
            'Count; do not estimate "a lot"',
            'Photograph one example with a ruler or coin',
          ],
        },
      },
      { say: 'Go at the same time of day, if you can. Insects and dew change with the hour, and a morning count and an evening count can differ.' },
      { say: 'Look under leaves. Many insects, such as aphids and mites, live on the underside, and a scout who only checks tops will miss them.' },
      {
        say: 'Decide in advance what counts. Is a leaf with one hole damaged? Is a leaf with two holes counted once or twice? Write your rule and use it every time.',
        board: {
          title: 'Define "damaged" before you count',
          lines: [
            'Example: a leaf counts if it has any chewed hole',
            'Count each leaf once, however many holes',
            'Count PLANTS with damage, not holes',
            'Use the same definition on every visit',
          ],
        },
      },
      {
        check: {
          ask: 'At a stop you find one plant with five holes in a single leaf. Under your rule, a plant counts once if it has any chewed leaf. How do you record it?',
          replies: ['Five damaged plants', 'One damaged plant', 'Zero, since only one leaf is hurt', 'One plant, but only after you check again'],
          right: 1,
          why: 'Your rule counts plants with damage, so one plant is one, however many holes it has. Counting holes would make a different, noisier number.',
        },
      },
      { say: 'Now identify what you find. Match it to a guide with at least two sources, and photograph it. If you cannot name it, record that honestly.' },
      {
        say: 'Photograph with a purpose. One clear picture beats ten blurry ones, and it lets you check your ID later or ask an expert.',
        board: {
          title: 'Photos that help',
          lines: [
            'Include a coin or ruler for scale',
            'Shoot the damage, the pest and the plant',
            'Name the file with the date and the stop',
            'Take a wide shot of the plot too',
          ],
        },
      },
      {
        check: {
          ask: 'A caterpillar is on a leaf, but you only half match it to a guide. What is the best entry?',
          replies: ['Name it with confidence anyway', 'Write the best match as "probably," add a photo and confirm with a second source later', 'Leave the stop blank', 'Skip the photo since you are unsure'],
          right: 1,
          why: 'An honest "probably" with a photo is useful data you can check later. A confident wrong name could send your recommendation the wrong way.',
        },
      },
      { say: 'An "unknown" in your sheet is good practice. Writing "caterpillar-like, not sure" is better than a confident wrong name.' },
      { say: 'Also write down helpers. Lady beetles, lacewings and parasitized aphids are part of the story, and they change what you would recommend.' },
      {
        lab: {
          title: 'Practice a recording round',
          at: 2,
          intro: 'Come to the seed trays. Zuri has five trays that stand in for your five stops. Practice the counting rule before you go home.',
          steps: [
            {
              do: 'Check tray 1',
              ask: 'Tray 1 has 10 plants. Three have chewed leaves, and one of those has four holes. How many damaged plants?',
              replies: ['6', '3', '10'],
              right: 1,
              why: 'The rule counts plants, not holes. Three plants have damage, so you record 3.',
            },
            {
              do: 'Check tray 2',
              see: 'Tray 2 has one plant with a chewed leaf and aphids clustered on the underside of another leaf, and a lady beetle larva nearby. You record 1 damaged plant for the chewing, note the aphids and 1 helper, and take a photo.',
            },
            {
              do: 'Check tray 3',
              ask: 'A leaf spot on tray 3 looks like a disease, but you are not sure. What do you write?',
              replies: ['A confident name from memory', '"Leaf spot, unknown cause," plus a photo', 'Nothing'],
              right: 1,
              why: 'An honest "unknown" with a photo lets you identify it later. A guessed name can send you down the wrong path.',
            },
            {
              do: 'Total the stops',
              see: 'Zuri adds the five trays: 3, 1, 4, 0 and 2 damaged plants out of 10 each. You have what you need for an average and a percent.',
            },
          ],
          record: 'In your own words: what is the definition of "damaged" you will use in your own plot?',
          after: 'That consistency is what makes two visits comparable.',
        },
      },
      { say: 'Now the numbers. Add the damaged plants from all five stops, divide by the total checked, and multiply by 100 for the percent.' },
      {
        solve: {
          title: 'Percent of plants damaged',
          prompt: 'At five stops of 10 plants each, you count 2, 5, 1, 0 and 4 plants with chewed leaves. What percent of the 50 plants are damaged?',
          answer: 24,
          unit: 'percent',
          accept: ['24%', '0.24'],
          hints: ['Add the five counts to get the damaged plants.', '2 + 5 + 1 + 0 + 4 = 12 damaged of 50. Divide, then multiply by 100.'],
          solution: 'Total damaged = 2 + 5 + 1 + 0 + 4 = 12. Plants checked = 5 × 10 = 50. 12 ÷ 50 = 0.24, which is 24 percent.',
          after: 'Keep that figure on your sheet with the date. It is the number visit two will be compared against.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why do you count plants with damage instead of counting every hole?',
          look: ['plants', 'same', 'rule', 'compare', 'consistent'],
          model: 'Counting plants with damage gives a number that is steady and easy to repeat, so two visits can be compared fairly. Counting holes depends on how closely you look and how you split them, which makes the numbers noisy. A fixed rule, used the same way each time, is what matters.',
        },
      },
      { pause: PAUSE },
      { say: 'Do your first visit in real life this week. Bring back honest counts, even if the plot looks fine, because a boring result is still a result.' },
    ],
    recap: [
      'Walk the planned route, check the same number of plants at every stop, and look at undersides and stems.',
      'Define "damaged" before you count, count plants not holes, and use the same rule on every visit.',
      'Identify with two sources and photos, and write "unknown" honestly when you cannot name something.',
      'Percent damaged = damaged plants ÷ plants checked × 100. Record the date with it.',
    ],
    words: [
      { term: 'underside', means: 'the lower surface of a leaf, where many insects and mites live' },
      { term: 'definition of damage', means: 'the rule you fix in advance for what gets counted' },
      { term: 'natural enemy', means: 'a predator or parasite that attacks a pest' },
      { term: 'unknown', means: 'an honest entry for something you cannot yet identify' },
    ],
    homework: {
      deed: 'Project step 2: do visit 1 and record it',
      how: '1. Walk your W route with your data sheet, five stops, same number of plants at each.\n2. Write your definition of damage at the top and use it every time.\n3. Count and record at each stop. Note the stage, weather and any natural enemies.\n4. Photograph three examples with a coin or ruler, and name each with two sources, or write "unknown".\n5. Work out the total, the average per stop and the percent damaged.\nKeep the sheet and photos.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'crop301-15',
    title: 'Your project: check and improve it, visit two',
    minutes: 13,
    goals: [
      'Compare two visits fairly and read the trend',
      'Apply your action rule and choose a step from the IPM ladder',
      'Find the weak points in your own method and say how to fix them',
    ],
    steps: [
      {
        say: 'You have one visit in hand. Now the second visit turns a snapshot into a trend, and then you check your own work like a critic.',
        board: {
          title: 'CROP 301 · Lesson 15: Check and improve',
          lines: [
            'Visit two, done the same way',
            'Compare, read the trend',
            'Apply the rule, climb the ladder',
            'Find the weak points in your method',
          ],
        },
      },
      { say: 'Write each visit up the same day. Memory fades fast, and a note written a week later is mostly a guess.' },
      { say: 'Do visit two exactly like visit one. Same stops, same number of plants, same definition of damage. Only then can the two numbers be compared.' },
      {
        say: 'A comparison is subtraction and a look at the pace. Percentage points are the honest way to compare two percents.',
        board: {
          title: 'Comparing two visits',
          lines: [
            'Visit 1: 12 of 50 damaged = 24%',
            'Visit 2: 18 of 50 damaged = 36%',
            'Change = 36 − 24 = 12 percentage points',
            'Same days apart? Then you can read a pace',
          ],
        },
      },
      {
        solve: {
          title: 'Percentage points of change',
          prompt: 'Visit 1 found 12 of 50 plants damaged. Visit 2, four days later, found 18 of 50. By how many percentage points did the damage rise?',
          answer: 12,
          unit: 'points',
          hints: ['Find each percent: 12 ÷ 50 and 18 ÷ 50.', '24 percent and 36 percent. Subtract.'],
          solution: 'Visit 1: 12 ÷ 50 = 24 percent. Visit 2: 18 ÷ 50 = 36 percent. The rise is 36 − 24 = 12 percentage points.',
        },
      },
      { say: 'Now ask what it would look like if the trend continued. This is a guess with a stated assumption, not a prediction, and you say so in your report.' },
      {
        solve: {
          title: 'If the pace continues',
          prompt: 'Damage rose from 24 to 36 percent in four days. If it keeps rising by the same number of points every four days, what percent damage would you expect four days after visit 2?',
          answer: 48,
          unit: 'percent',
          accept: ['48%'],
          hints: ['The rise per four days is 12 points.', '36 + 12 is the next value.'],
          solution: 'The rise was 12 points over four days. Four days after visit 2, the damage would be about 36 + 12 = 48 percent, if the pace held.',
          after: 'Say "if the pace held" when you report it. Real pests speed up and slow down with weather.',
        },
      },
      {
        say: 'Next, apply the action rule you wrote before the data. Check each condition honestly, and write down whether the rule fired.',
        board: {
          title: 'Applying your rule',
          lines: [
            'Example rule: act at 30% damaged, or +10 points',
            'Visit 2 damage is 36%: over 30%',
            'The rise is 12 points: over 10',
            'The rule says: act',
          ],
        },
      },
      {
        check: {
          ask: 'Your rule was to act at 30 percent damage or a rise of 10 points. Visit 2 shows 28 percent, up 9 points from 19. What does the rule say?',
          replies: ['Act now', 'Not yet: neither condition is met; scout again soon', 'Ignore the rule', 'Change the rule to 25 percent'],
          right: 1,
          why: 'Neither line is crossed, so the rule says not yet. The trend is up, so you scout again sooner. Do not rewrite the rule to fit the numbers.',
        },
      },
      { say: 'When the rule says act, use the ladder from Lesson 3. Quiet tools first: hand-picking, removing damaged leaves, protecting helpers, adjusting water.' },
      {
        say: 'Chemicals are the top rung and not part of this project. If you reached it, you would name the label, a licensed person and why lower rungs failed.',
        board: {
          title: 'Choosing a rung for your plot',
          lines: [
            '1. Cultural: spacing, water, removing debris',
            '2. Mechanical: hand-pick, rinse, cultivate',
            '3. Biological: protect helpers, add habitat',
            '4. Chemical: last, by the label, by a licensed person',
          ],
        },
      },
      {
        check: {
          ask: 'Your rule fired for chewing damage on bean leaves, and you saw lady beetle larvae. Which is the best first recommendation?',
          replies: ['Spray a broad-spectrum insecticide', 'Hand-pick what you can find, keep the helpers, and rescout in a few days', 'Pull out the whole bed', 'Do nothing and never scout again'],
          right: 1,
          why: 'Hand-picking is a cheap, quiet rung, and sparing the helpers keeps natural control working. Rescouting shows whether it was enough before you climb higher.',
        },
      },
      { say: 'Keep your own rule in view, too. If the numbers are close to the line, say so, and scout again sooner rather than arguing with the rule.' },
      { say: 'Last, the critic\'s look at your own method. Ask where your numbers could be wrong, and write down what you would change next time.' },
      {
        say: 'Almost every beginner project has the same weak points. Name yours before a reader does.',
        board: {
          title: 'Weak points to check',
          lines: [
            'Only five stops: is that enough for the plot?',
            'Did the weather or time of day differ?',
            'Were IDs checked with two sources?',
            'Did I count everything the same way both times?',
          ],
        },
      },
      {
        note: {
          prompt: 'List three weak points in your own method, and one change you would make for the next project.',
          example: 'Few stops; different time of day; one ID source. Next time: eight stops, same hour, two guides.',
        },
      },
      {
        lab: {
          title: 'Review someone else\'s project',
          at: 0,
          intro: 'Come to the demonstration table. A student left their scouting sheet and notes here. Review them the way you will review your own.',
          steps: [
            {
              do: 'Read visit 1 and visit 2',
              see: 'Visit 1 was Saturday morning with 10 plants checked at four stops. Visit 2 was Wednesday evening with 20 plants at six stops. Both show damage, but the methods differ.',
            },
            {
              do: 'Judge the comparison',
              ask: 'Can the two visits be compared fairly?',
              replies: ['Yes, any two visits can', 'Not well: stops, plants and time of day all changed', 'Yes, because damage is up'],
              right: 1,
              why: 'Changing the number of stops, the plants checked and the time of day changes the numbers on its own. Keep the method fixed to see the real trend.',
            },
            {
              do: 'Look at the identification',
              see: 'The student named the pest from one photo on a website, with no second source. A note in the margin says "probably a beetle."',
            },
            {
              do: 'Suggest a fix',
              ask: 'What is the most useful single change for next time?',
              replies: ['Use the same stops, plants and time of day, and verify the ID with two sources', 'Count fewer plants', 'Leave out the weather'],
              right: 0,
              why: 'Consistent method and a verified ID fix the two biggest weaknesses. Fewer plants would make the data noisier and leaving out the weather would hide a cause.',
            },
          ],
          record: 'In your own words: what is the one change that would most improve your own project?',
          after: 'Reviewing is how you get better at doing. You will do the same to your own report next.',
        },
      },
      { pause: PAUSE },
      { say: 'A project is good when you can see its weak points and say them out loud. Next time you finish, with a one-page report and a way to show it.' },
    ],
    recap: [
      'Do visit two with the same stops, plants and definition, then compare with percentage points.',
      'Apply the action rule you wrote first and write down whether it fired. Never rewrite it to fit the data.',
      'Use the ladder: cultural, mechanical and biological first, chemical last and by label with a licensed person.',
      'Check your own weak points: stop count, timing, ID sources and consistent counting.',
    ],
    words: [
      { term: 'percentage points', means: 'the difference between two percents, such as 36% minus 24%' },
      { term: 'trend', means: 'the direction and pace a count changes across visits' },
      { term: 'rung', means: 'one level of the IPM ladder, from cultural up to chemical' },
      { term: 'weak point', means: 'a step in your method that could make your numbers misleading' },
    ],
    homework: {
      deed: 'Project step 3: do visit 2, compare, and judge it',
      how: '1. Do visit 2 at least three days after visit 1: same stops, same plants, same definition, same hour if you can.\n2. Total the counts and work out the percent damaged.\n3. Compare with visit 1 in percentage points, and say whether your action rule fired.\n4. Name the rung of the ladder you would use first, with one reason.\n5. Write three weak points in your own method and one change.\nKeep the sheets and notes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'crop301-16',
    title: 'Your project: finish it, show it and what comes next',
    minutes: 13,
    goals: [
      'Write the one-page report and share it with a real person',
      'Turn the project into résumé lines and a short interview answer',
      'Name three ways to keep learning toward a career in crop protection',
    ],
    steps: [
      {
        say: 'You have counted, compared and judged your own work. Now finish the project and show it, because work no one sees cannot help your career.',
        board: {
          title: 'CROP 301 · Lesson 16: Finish and show it',
          lines: [
            'The one-page report',
            'Résumé lines and a portfolio',
            'Telling it in an interview',
            'What to learn next',
          ],
        },
      },
      { say: 'The report is the same shape as the scouting report in Lesson 9, because that is the shape a reader can use. This time it is yours.' },
      {
        say: 'Put the answer first, then the evidence. One page is plenty, and one page is what people actually read.',
        board: {
          title: 'Your one-page report',
          lines: [
            'Top: recommendation, in one or two sentences',
            'The plot, the question, the method, the dates',
            'The data: a small table, two visits, the percent',
            'The action rule, and whether it fired',
            'Limits: your weak points, and what to do next',
          ],
        },
      },
      { say: 'Include one or two photos with captions. A picture of the damage with a coin beside it shows a reader exactly what you counted.' },
      {
        check: {
          ask: 'Where should the recommendation go in your one-page report?',
          replies: ['At the very end, after all the data', 'At the top, in a sentence or two', 'Nowhere; readers will work it out', 'Only in the photo caption'],
          right: 1,
          why: 'A busy reader may only read the top. Put the recommendation there, and let the data below prove it.',
        },
      },
      { say: 'Next, show it to a real person. A teacher, a gardener, a family member who grows things, or an extension office. Real feedback improves it.' },
      {
        say: 'Now your résumé. A good line has a verb, what you did, a number, and the result. It reads like a fact, not a claim.',
        board: {
          title: 'A strong résumé line',
          lines: [
            'Verb + what you did + a number + the result',
            'Weak: "Responsible for scouting."',
            'Strong: "Scouted 50 plants on 2 visits, tracked damage',
            '  from 24% to 36%, and recommended hand-picking."',
          ],
        },
      },
      { say: 'Be exact and honest. Do not call a backyard study a farm job. Call it a self-directed scouting project, and let the numbers make it impressive.' },
      {
        check: {
          ask: 'Which résumé line is strongest and honest for this project?',
          replies: ['Expert in pest management', 'Responsible for pests in a garden', 'Scouted 50 plants twice, tracked damage from 24% to 36%, recommended hand-picking', 'Worked on a farm as a crop adviser'],
          right: 2,
          why: 'It has a verb, an exact number and a result, and it does not overstate the setting. Vague claims and false job titles are what hiring managers distrust.',
        },
      },
      {
        say: 'In an interview, tell it as a short story. Say what the situation was, what you did, what you found, and what you would change.',
        board: {
          title: 'The 60-second project story',
          lines: [
            'Situation: a plot, a question, a plan',
            'Action: two visits, a fixed method, an action rule',
            'Result: the numbers and the recommendation',
            'Lesson: one weak point and how you would fix it',
          ],
        },
      },
      { say: 'Admitting a weak point is a strength. It shows you can look at your own work critically, and that is what employers want from a scout.' },
      {
        say: 'Finally, what next. This field has real paths, and a project like this is a good first step toward all of them.',
        board: {
          title: 'Ways forward',
          lines: [
            'Extension: Master Gardener or local pest programs',
            'A state pesticide applicator license, by exam',
            'Certified Crop Adviser (CCA): exams plus experience',
            'Internships with co-ops, ag retailers, consultants',
          ],
        },
      },
      { say: 'The CCA is a real professional credential, earned by exams plus experience and education. Check the program\'s own page for current rules.' },
      { say: 'A state applicator license also needs an exam, and the rules vary by state. Your state department of agriculture can tell you exactly how.' },
      {
        code: {
          kind: 'write',
          title: 'Write your résumé lines',
          prompt: 'Write two résumé bullet lines for your scouting project. Start each with a dash. Each needs a verb, what you did, a number and the result.',
          starter: '- Responsible for looking at plants',
          tests: [
            { name: 'Between 25 and 90 words', words: [25, 90] },
            { name: 'Two bullet lines', count: '^\\s*-\\s', flags: 'm', min: 2, max: 3 },
            { name: 'Uses numbers', count: '\\d+', min: 3 },
            { name: 'Uses a strong verb', uses: 'scouted|counted|tracked|recorded|compared|identified|recommended|analyzed', flags: 'i' },
            { name: 'Avoids empty phrases', lacks: 'responsible for|hard.?working|team player|expert', flags: 'i' },
          ],
          hints: [
            'Start each line with a verb like scouted, counted or compared, and include the number of plants or visits.',
            'Put a result at the end, such as the percent change or what you recommended.',
          ],
          solution: '- Scouted a 120 sq ft garden bed on two dates, checking 50 plants per visit with a fixed W route and data sheet.\n- Tracked chewing damage from 24% to 36% of plants and recommended hand-picking, with a rescout in four days.',
          review: 'Each line begins with a verb, has exact numbers and a result, and avoids vague phrases or overclaiming.',
          after: 'Those two lines are honest and specific, which is exactly what makes a reader trust them.',
        },
      },
      {
        explain: {
          ask: 'In your own words: what did your project show you about how IPM works in real life?',
          look: ['scout', 'count', 'threshold', 'rule', 'decision', 'trend'],
          model: 'It showed that IPM runs on counting, not guessing. I scouted on a fixed method, compared two visits to see the trend, applied a rule I wrote beforehand, and chose the quietest tool that would work. The weak points in my method were the same kind a professional would face.',
        },
      },
      { pause: PAUSE },
      { say: 'You can now identify pests, scout, decide, and report like someone who does this for a living. Keep the project, and keep scouting.' },
    ],
    recap: [
      'Write a one-page report with the recommendation first, then the plot, method, data, rule and limits.',
      'Show it to a real person and use their feedback. Photos with captions make the damage clear.',
      'A strong résumé line has a verb, an exact number and a result, without overclaiming.',
      'Next steps: extension programs, a state applicator license by exam, the CCA credential, and internships.',
    ],
    words: [
      { term: 'portfolio', means: 'a collection of your work that you can show an employer or teacher' },
      { term: 'CCA', means: 'Certified Crop Adviser, a professional credential earned by exams plus experience' },
      { term: 'applicator license', means: 'a state license, earned by exam, to apply certain pesticides' },
      { term: 'internship', means: 'a short supervised job that teaches you the work' },
    ],
    homework: {
      deed: 'Project step 4: finish the report and show it to someone',
      how: '1. Write your one-page report: recommendation first, then plot, method, a small table of both visits, the rule and whether it fired, and your limits.\n2. Add one or two photos with captions.\n3. Write two résumé lines in the verb, number and result form.\n4. Show the report to a real person, such as a teacher, a gardener or an extension office, and write down one piece of feedback.\n5. Look up the CCA program and your state\'s applicator license page and note one next step.',
      link: 'https://www.certifiedcropadviser.org',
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
  {
    ask: 'A pigweed seedling has a hairy stem and wide, dull leaves. Which is it more likely to be?',
    replies: ['Waterhemp', 'Velvetleaf', 'Redroot pigweed', 'Giant foxtail'],
    right: 2,
    why: 'A hairy stem points to redroot pigweed. Waterhemp has a smooth, hairless stem and narrow, glossy leaves. The other two are not pigweeds.',
  },
  {
    ask: 'You count waterhemp in a square foot at five stops: 4, 0, 6, 2 and 3. What is the average per square foot?',
    replies: ['2', '3', '4', '5'],
    right: 1,
    why: 'The counts total 15, and 15 ÷ 5 stops is 3. The zero counts, because leaving out empty stops would make the field look worse than it is.',
  },
  {
    ask: 'A soybean threshold is 250 aphids per plant on 80 percent of plants. You find aphids on 16 of 20 plants, averaging 180 per plant. What is the situation?',
    replies: ['Not crossed: the average is under 250, though 80 percent are infested', 'Crossed, since 80 percent of plants have aphids', 'Crossed, since 180 is close to 250', 'The count does not matter'],
    right: 0,
    why: '16 of 20 is 80 percent, but the average of 180 is under 250. A threshold needs both the level and the spread, so keep scouting and watch the trend.',
  },
  {
    ask: 'The average is 150 aphids per plant and it doubles about every 4 days. The threshold is 250. When should you scout next?',
    replies: ['In two weeks', 'After the next rain', 'Only if the grower calls', 'In three or four days, because it is likely to cross by then'],
    right: 3,
    why: 'Another doubling would put it near 300, past the line. When the trend is steep and the count is close, shorten the time between visits.',
  },
  {
    ask: 'A herbicide costs $64 per gallon, and the label rate is 16 fluid ounces per acre (128 fluid ounces in a gallon). What is the product cost per acre?',
    replies: ['$4', '$6', '$8', '$16'],
    right: 2,
    why: '$64 ÷ 128 = $0.50 per ounce, and 16 ounces × $0.50 = $8 per acre. That is the product alone, before the cost of applying it.',
  },
  {
    ask: 'You calibrated a sprayer at 5 mph but then ran the whole field at 6 mph with the same nozzles and pressure. What happened to the amount per acre?',
    replies: ['It went up by one-sixth', 'It stayed the same', 'It doubled', 'It fell to about five-sixths of the label rate'],
    right: 3,
    why: 'Speed is in the bottom of the formula. Faster means the same flow covers more ground, so each acre gets about 5/6 of what you calibrated for.',
  },
  {
    ask: 'A full tank covers 20 acres. The label rate is 1.5 pints per acre. How many pints go in one full tank?',
    replies: ['30 pints', '21.5 pints', '13.3 pints', '3 pints'],
    right: 0,
    why: 'Product per tank is rate times acres: 1.5 × 20 = 30 pints. Checking that the units cancel, pints per acre times acres, catches slipped decimals.',
  },
  {
    ask: 'You are an adviser paid by a company that sells insecticide. A field is well under threshold. What belongs in your report?',
    replies: ['A recommendation to spray, to help sales', 'The real counts, a note that it is under threshold, and who you work for', 'No counts, only a recommendation', 'A note that thresholds are not reliable'],
    right: 1,
    why: 'Advice that follows the numbers is what earns trust. Report honestly and disclose your employer, since a needless spray costs the grower money.',
  },
  {
    ask: 'After a post spray, healthy waterhemp stands in three straight stripes, each as wide as one nozzle fan. What is the likeliest cause?',
    replies: ['A plugged or damaged nozzle gave those strips no spray', 'Herbicide resistance in the seed', 'Cold weather after spraying', 'The wrong crop was planted'],
    right: 0,
    why: 'Straight bands that match the equipment\'s width point to a plugged or missing nozzle. Resistance does not form in tidy stripes, so check the sprayer first.',
  },
  {
    ask: 'In your scouting project, visit 2 shows more damage than visit 1, but you checked different plants at different stops. What is the best next step?',
    replies: ['Report the rise as a real trend', 'Drop visit 1 and keep visit 2', 'Repeat the count with the same stops, plants and definition so the visits compare fairly', 'Raise your action rule so it does not fire'],
    right: 2,
    why: 'Changing the method changes the numbers on its own. Only the same stops, plants and definition make two visits comparable. Never adjust the rule to suit the data.',
  },
];
