// SUST 201 — Agroecology & Farm Ecosystems. Professor Lucia Valdivieso, the Potting Gallery
// (the Glasshouse, Greenmantle). Farms as ecosystems: energy and nutrient cycles;
// biodiversity, pollinators and beneficial insects; soil life; designing a diversified farm.
// Its stations: 0 the demonstration table (clover nodules, the insect case, the farm plan),
// 1 the grafting bench (not used), 2 the mist bed (Finn: the leaf jars and the worm bin).
// The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'sust201-1',
    title: 'Farms as ecosystems: energy and nutrient cycles',
    minutes: 13,
    goals: [
      'Follow energy through a farm from sunlight to the plate',
      'Trace nitrogen through a farm and say where it comes in and goes out',
      'Work out a simple nutrient balance for a field',
    ],
    steps: [
      {
        say: "Welcome to agroecology. A farm is a business and a living system. Understand the system and you can run the business with less cost and less harm.",
        board: {
          title: 'SUST 201 · Lesson 1: Energy and nutrient cycles',
          lines: [
            'A farm is an ecosystem with a shipping dock',
            'Energy flows in one direction',
            'Nutrients cycle, and leak',
            'Nutrient balance: inputs minus outputs',
          ],
        },
      },
      { say: "A forest recycles almost everything it grows. A farm is different: we pull the crop off and ship it away." },
      { say: "What leaves has to be replaced, one way or another." },
      {
        say: 'First, energy. It comes from the sun, passes through living things, and ends as heat. It never goes around again.',
        board: {
          title: 'The flow of energy',
          lines: [
            'Sun → plants (photosynthesis) → animals and people',
            'Each step up keeps only about 10% as stored energy',
            'The rest is burned for living and lost as heat',
            'Modern farms add fossil energy: fuel, fertilizer, feed',
          ],
        },
      },
      { say: "The 10 percent figure is a rule of thumb." },
      { say: "The real number runs from a few percent to about 20, but the lesson is the same: eating plants directly keeps more of the energy." },
      {
        check: {
          ask: 'Using the 10% rule of thumb, grass stores 5,000 units of energy. About how much ends up stored in the cattle that eat it?',
          replies: ['About 50 units', 'About 500 units', 'About 4,500 units'],
          right: 1,
          why: 'Each step up keeps roughly a tenth: 10% of 5,000 is 500. A cow burns most of what she eats just living, moving and staying warm.',
        },
      },
      { say: 'Nutrients are different. Matter is not used up, so nitrogen, phosphorus and potassium go around and around. But on a farm, the loop has holes.' },
      {
        say: 'Nitrogen is the one to learn first. Plants need a lot of it, and the air is 78 percent nitrogen, but plants cannot use the gas.',
        board: {
          title: 'Nitrogen on the farm',
          lines: [
            'Fixation: bacteria turn N₂ gas into forms plants can use',
            'Uptake: roots take up ammonium and nitrate',
            'Decay: residue and manure release nutrients again',
            'Loss: nitrate washes down; some escapes as gas',
            'Export: harvested crops carry nitrogen off the farm',
          ],
        },
      },
      { say: "Legumes, like clover, beans and alfalfa, have a partnership. Rhizobia bacteria live in lumps on their roots and fix nitrogen." },
      { say: "The plant pays them in sugar." },
      {
        lab: {
          title: 'Clover roots and their nodules',
          at: 0,
          intro: 'Come to the demonstration table. Marisol dug up two clover plants this morning, and there is a hand lens and a razor blade.',
          steps: [
            { do: 'Rinse the soil off the first plant\'s roots', see: 'Small round lumps, a few millimeters wide, cling to the roots. These are nodules, houses for rhizobia. They rub off with a thumb; the swollen galls from root-knot nematodes do not.' },
            { do: 'Slice one nodule open and look through the lens', see: 'Inside it is pink to red. That color comes from a protein that carries oxygen to the bacteria. Pink means the nodule is actively fixing nitrogen. A white or green center means it is not.' },
            { do: 'Compare the second plant, from heavily fertilized soil', ask: 'This plant has few nodules and they are white inside. What does that tell you?', replies: ['It is fixing a lot of nitrogen', 'It is not fixing much, since nitrogen is easy to get', 'It has a bacterial disease'], right: 1, why: 'Fixation costs the plant sugar. When the soil already has plenty of nitrogen, legumes make few nodules and skip the work.' },
            { do: 'Trace what moves between the plant and the lumps', see: 'Sugars made from sunlight go down to the bacteria. Fixed nitrogen comes back up. Energy flow and the nutrient cycle meet in a single lump on a root.' },
          ],
          record: 'In your own words: what does the clover give the bacteria, and what do the bacteria give the clover?',
          after: 'You just saw free nitrogen being made. Farmers rely on this every time they rotate in clover or beans.',
        },
      },
      {
        check: {
          ask: 'A farmer follows a corn crop with a field of clover and does not add nitrogen fertilizer to the clover. Why does it still grow well?',
          replies: ['Corn leaves unlimited nitrogen behind', 'Clover is a legume that makes its own nitrogen with bacteria', 'Clover does not need nitrogen at all'],
          right: 1,
          why: 'Legumes get nitrogen from rhizobia in their roots, so they can grow in soil low in it. Corn actually removes a lot of nitrogen. Clover needs nitrogen too; it just makes its own.',
        },
      },
      { say: 'To keep track of where a farm stands, farmers and agronomists use a nutrient balance. It is just bookkeeping: what came in, what went out.' },
      {
        say: 'Here is a worked example for one field, in pounds of nitrogen per acre.',
        board: {
          title: 'A nutrient balance, per acre',
          lines: [
            'Balance = inputs − outputs',
            'Inputs: fertilizer 80 + clover 20 = 100 lb N',
            'Outputs: harvested crop 90 + losses 5 = 95 lb N',
            'Balance = 100 − 95 = +5 lb N (a small surplus)',
            'Negative = the soil is being mined; large positive = leaking',
          ],
        },
      },
      {
        solve: {
          title: 'Is this field running a deficit?',
          prompt: 'A field gets 100 lb N/acre of fertilizer and 30 lb from clover. The crop removes 110 lb, and 35 lb is lost to leaching and runoff. By how many pounds per acre do outputs exceed inputs?',
          answer: 15,
          unit: 'lb N per acre',
          hints: [
            'Add up the inputs: fertilizer plus clover.',
            'Inputs = 100 + 30 = 130. Outputs = crop removal plus losses.',
            'Outputs = 110 + 35 = 145. The question asks for the difference.',
          ],
          solution: 'Inputs = 100 + 30 = 130 lb N. Outputs = 110 + 35 = 145 lb N. Outputs exceed inputs by 145 − 130 = 15 lb N per acre, so the soil\'s own nitrogen is being drawn down.',
          after: 'A steady deficit is a slow bank withdrawal. Sooner or later yields fall, unless the soil can supply the difference.',
        },
      },
      { say: "Phosphorus behaves differently. It sticks to soil particles, so it is lost mainly when soil itself washes away." },
      { say: "Nitrate is dissolved, so it moves down with water." },
      {
        check: {
          ask: 'Which practice best reduces phosphorus loss from a field?',
          replies: ['Keeping soil covered and in place, to stop erosion', 'Watering it less', 'Adding more nitrogen'],
          right: 0,
          why: 'Phosphorus rides on soil particles, so it leaves with eroded soil. Cover and roots hold the soil, and the phosphorus with it.',
        },
      },
      {
        explain: {
          ask: 'In your own words, explain why a farm\'s nutrient cycle is more leaky than a forest\'s. Name where nitrogen enters and leaves.',
          look: ['harvest', 'export', 'fertilizer', 'legume', 'fixation', 'leaching', 'runoff'],
          model: 'A forest keeps its plants and returns them to the soil. A farm ships its crop away, so nitrogen leaves in the harvest and by leaching. It comes in as fertilizer, manure or fixation by legumes.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Energy flows one way, sun to plants to animals, and roughly 90% is lost at each step up.',
      'Nutrients cycle, but a farm exports them in its crops, so the loop leaks and must be topped up.',
      'Legumes host rhizobia in root nodules and fix nitrogen from the air; pink nodules are working ones.',
      'A nutrient balance is inputs minus outputs. A long negative balance mines the soil; a large positive one leaks.',
    ],
    words: [
      { term: 'ecosystem', means: 'Living things and their surroundings, linked by flows of energy and nutrients' },
      { term: 'nitrogen fixation', means: 'Turning nitrogen gas from the air into a form plants can use' },
      { term: 'rhizobia', means: 'Bacteria in legume root nodules that fix nitrogen' },
      { term: 'leaching', means: 'Dissolved nutrients, like nitrate, washing down below the roots' },
      { term: 'nutrient balance', means: 'Nutrients in minus nutrients out, for a field or farm' },
    ],
    homework: {
      deed: 'Find nodules on a real legume root',
      how: 'Gently dig up a clover, pea, bean or alfalfa plant (a vacant lot, a lawn full of clover, a garden or a pot). Rinse the roots and look for round lumps. Slice one with a knife and note its color inside. Photograph it and write two sentences about what you found.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'sust201-2',
    title: 'Biodiversity, pollinators and beneficial insects',
    minutes: 13,
    goals: [
      'Name the free services that biodiversity gives a farm',
      'Say what pollinators and beneficial insects need to stay on a farm',
      'Recognize the stages of common helpful insects and take a careful first step on pests',
    ],
    steps: [
      {
        say: "Look at a field of one crop and you see a food factory. Look closer and you see a community. Today is about the helpers that keep it working.",
        board: {
          title: 'SUST 201 · Lesson 2: Biodiversity on the farm',
          lines: [
            'What biodiversity does for a farm',
            'Pollinators and what they need',
            'Predators and parasitoids',
            'First steps with a pest problem',
          ],
        },
      },
      { say: 'Biodiversity is the variety of life. On a farm, some is planned: crops and animals. The rest comes uninvited: insects, spiders, birds, soil life.' },
      {
        say: 'Think of the uninvited guests as workers who do jobs for free, if you give them a place to live.',
        board: {
          title: 'Free services from biodiversity',
          lines: [
            'Pollination: moving pollen so fruit and seed can form',
            'Pest control: predators and parasites eat the pests',
            'Decomposition: soil life recycles residue into nutrients',
            'Soil structure: roots, worms and fungi build crumbs',
          ],
        },
      },
      { say: 'A big field of a single crop is a buffet for a pest. It feeds the pest on every plant, while giving its enemies no flowers and no shelter.' },
      { say: 'Pollination first. Many fruits, nuts and vegetables need animals to carry pollen. Wheat, corn and rice do not: wind moves their pollen.' },
      { say: 'In North America there are about 4,000 native bee species. Most nest alone in bare ground. Honey bees came from Europe and live in managed hives.' },
      {
        say: 'Pollinators are not magic. They are animals with needs. Meet them, and a farm keeps them.',
        board: {
          title: 'What pollinators need',
          lines: [
            'Food: flowers open from early spring to late fall',
            'Nesting: bare soil, dead stems, brush, undisturbed edges',
            'Water: a shallow dish with stones to stand on',
            'Safety: fewer sprays, and none on open blooms',
            'Variety: flowers of different shapes and sizes',
          ],
        },
      },
      {
        check: {
          ask: 'Fruit trees bloom for two weeks, edges are mowed short and bare ground is graveled over. What would help native bees most?',
          replies: ['Flowers that bloom before and after the trees, and some bare soil to nest in', 'More mowing', 'Setting more honey bee hives only'],
          right: 0,
          why: 'Bees need food all season and a place to nest. Short mowing removes flowers, and gravel covers the soil that ground-nesting bees need.',
        },
      },
      { say: "Now pest control. Beneficial insects fall into two groups. Predators eat their prey outright." },
      { say: "Parasitoids lay eggs in or on a host, and the grub eats it from inside." },
      {
        say: 'Learn these five by sight and you will know who is on your side.',
        board: {
          title: 'Who eats what',
          lines: [
            'Ladybug, adult and larva: aphids and mites',
            'Lacewing larva: aphids and small caterpillars',
            'Parasitoid wasp (tiny): lays eggs in aphids and caterpillars',
            'Hoverfly: larva eats aphids, adult pollinates',
            'Ground beetle: slugs, caterpillars and weed seeds on the soil',
          ],
        },
      },
      {
        lab: {
          title: 'The insect case',
          at: 0,
          intro: 'Come to the demonstration table. Marisol keeps a case of pinned insects and a few living plants. Pest or helper? Let us find out.',
          steps: [
            { do: 'Look at the spiky gray-black larva with orange spots', see: 'It looks like a tiny alligator, and many gardeners squash it. It is a ladybug larva. In its few weeks of growth, it eats a great many aphids.' },
            { do: 'Look through the lens at the leaf covered in aphids', see: 'Most are soft and green. A few are swollen, tan and papery, each with a small round hole. They are aphid mummies: a tiny wasp laid an egg inside, grew, and chewed its way out.' },
            { do: 'Decide what to do about the swollen aphids', ask: 'A grower finds swollen tan aphids with round exit holes. What should she do?', replies: ['Spray at once to stop the outbreak', 'Leave them and keep watching; biological control is working', 'Pull up the plant'], right: 1, why: 'Mummies mean the parasitoid is doing its job. A broad-spectrum spray would kill the wasps and let the aphids bounce back.' },
            { do: 'Compare the bee-striped fly with the honey bee', see: 'The fly has only two wings, large eyes, and no sting, and it hovers in place. It mimics a bee. This is a hoverfly.' },
            { do: 'Match insect to job', ask: 'Which one pollinates as an adult and eats aphids as a larva?', replies: ['The ladybug', 'The hoverfly', 'The ground beetle'], right: 1, why: 'Adult hoverflies feed on nectar and pollen and move pollen between flowers. Their maggot-like larvae eat aphids.' },
          ],
          record: 'In your own words: describe one insect you used to think was a pest that you now know is a helper.',
          after: 'Knowing the larvae as well as the adults is half of biological control. Many helpers look nothing like their parents.',
        },
      },
      { say: 'Adult helpers need nectar and pollen to live. They love small, open flowers: dill, fennel, cilantro, alyssum, buckwheat and yarrow.' },
      { say: 'Broad-spectrum insecticides kill helpers and pests alike. Pests often bounce back faster, because they breed faster than predators do.' },
      {
        check: {
          ask: 'Aphids appear on your kale. You also find ladybug larvae and a few mummies. What is the wisest first step?',
          replies: ['Spray a broad-spectrum insecticide today', 'Check again in a few days, and act only if aphids outpace the helpers', 'Remove all the flowers nearby'],
          right: 1,
          why: 'Natural enemies are already at work. Scouting again shows whether they are keeping up. Spraying now would kill them and the aphids would return.',
        },
      },
      {
        say: 'The method that ties this together is integrated pest management, or IPM. It is a ladder, with the gentlest rung first.',
        board: {
          title: 'Integrated pest management',
          lines: [
            '1. Prevent: resistant crops, rotation, healthy soil',
            '2. Scout: look at plants weekly and keep notes',
            '3. Decide: act only past a set threshold',
            '4. Act gently: hand-pick, traps, helpers',
            '5. Spray last, with the narrowest tool that works',
          ],
        },
      },
      {
        note: {
          prompt: 'List three ways a farm or garden you know could give bees and beneficial insects more food or shelter.',
          example: 'A strip of dill and alyssum along the bed, a patch of bare soil in the sun, and fewer sprays when flowers are open.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Biodiversity gives free services: pollination, pest control, decomposition and soil structure.',
      'Pollinators need flowers all season, nesting places such as bare soil, water and fewer sprays.',
      'Beneficial insects are predators and parasitoids, and many look nothing like their parents, such as ladybug larvae.',
      'IPM goes in order: prevent, scout, decide on a threshold, act gently, and spray last.',
    ],
    words: [
      { term: 'biodiversity', means: 'The variety of living things in a place' },
      { term: 'pollinator', means: 'An animal that carries pollen between flowers' },
      { term: 'predator', means: 'An animal that kills and eats other animals' },
      { term: 'parasitoid', means: 'An insect whose young grow inside or on a host and kill it' },
      { term: 'IPM', means: 'Integrated pest management: prevent, scout, act gently, spray last' },
      { term: 'threshold', means: 'The pest level at which action pays for itself' },
    ],
    homework: {
      deed: 'Watch a patch of flowers for 15 minutes and log the visitors',
      how: 'Find a flowering plant or patch, in a yard, park or planter. Sit for 15 minutes and tally every visitor: honey bees, bumble bees, small bees, flies, wasps, butterflies. Sketch two you cannot name and look them up on a free ID site such as iNaturalist. Note the time of day and the weather.',
      link: 'https://www.inaturalist.org',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'sust201-3',
    title: 'Soil life: microbes, fungi and worms',
    minutes: 13,
    goals: [
      'Name the main groups of soil life and what each does',
      'Explain how roots and fungi trade with each other',
      'Calculate how much organic matter a soil holds',
    ],
    steps: [
      {
        say: "Under your feet there is a city. A teaspoon of healthy soil can hold billions of microbes. You never see them, but you feel what they do.",
        board: {
          title: 'SUST 201 · Lesson 3: Soil life',
          lines: [
            'Who lives in the soil',
            'Roots, fungi and the food web',
            'What feeds soil life, and what harms it',
            'Organic matter, by the pound',
          ],
        },
      },
      {
        say: 'The soil food web has many layers. Learn the cast and you can read a field.',
        board: {
          title: 'Who lives in the soil',
          lines: [
            'Bacteria: smallest and most numerous, decay and fix N',
            'Fungi: threads called hyphae, decay and link to roots',
            'Protozoa and nematodes: eat bacteria, release nutrients',
            'Earthworms and arthropods: shred residue, tunnel and mix',
          ],
        },
      },
      { say: 'Roots leak sugar into the soil on purpose. That feeds the microbes right at the root. The plant pays for service.' },
      { say: "Bacteria hold more nitrogen than they need. When a protozoan eats one, it releases the extra as ammonium, right beside the root." },
      { say: "That is a slow-release feeder." },
      { say: 'Now fungi. Mycorrhizae means fungus-root. A mycorrhizal fungus grows into a root and sends out hyphae finer and farther-reaching than root hairs.' },
      {
        say: 'The trade is simple.',
        board: {
          title: 'The mycorrhizal trade',
          lines: [
            'Plant gives: sugars from photosynthesis',
            'Fungus gives: phosphorus, water and other nutrients',
            'Hyphae reach soil that root hairs cannot',
            'Most crops partner with them; the cabbage family does not',
          ],
        },
      },
      {
        check: {
          ask: 'A field is bare fallow for a year and tilled several times. What would you expect for the mycorrhizal fungi?',
          replies: ['They flourish, because the soil is open', 'They decline: no living roots to feed them, and tillage breaks their threads', 'No change; fungi do not need roots'],
          right: 1,
          why: 'Mycorrhizal fungi live on sugar from living roots. Bare ground starves them, and tillage chops up the hyphae. This is one reason cover crops help.',
        },
      },
      {
        lab: {
          title: 'The leaf jars and the worm bin',
          at: 2,
          intro: 'Come to the mist bed. Finn set up two jars three weeks ago, and he keeps a worm bin under the bench. Let us see who has been busy.',
          steps: [
            { do: 'Look at jar A, with the dry leaves', see: 'The leaves look just as they did on day one: crisp, whole and unchanged. Without water, the microbes sit idle.' },
            { do: 'Look at jar B: same leaves, kept damp and a little warm', see: 'The leaves are dark, matted and breaking up. White threads run through them: fungal hyphae. It smells earthy and the glass is fogged with moisture.' },
            { do: 'Compare the two jars', ask: 'Same leaves, same time. Why did only jar B change?', replies: ['Decomposers need moisture and warmth to work', 'Jar B had better leaves', 'Fungi only grow in glass'], right: 0, why: 'Decomposers are alive. Moisture, warmth and air let them work; dry leaves stay as they are for years.' },
            { do: 'Open Finn\'s worm bin and look under the scraps', see: 'Red wigglers, a small worm species, thrive in rotting food and bedding. They do not live in ordinary field soil. A field has its own kinds, like nightcrawlers that pull residue down into deep tunnels.' },
            { do: 'Think about the leaves that went missing', ask: 'Where did most of the leaves\' missing dry mass go?', replies: ['Into the air as carbon dioxide the microbes breathed out', 'It evaporated as water', 'It turned to sand at the bottom'], right: 0, why: 'Decomposers breathe just as we do. Most of the leaf carbon returns to the air as CO₂. Some stays in their bodies and in the dark, stable humus.' },
          ],
          record: 'In your own words: what conditions help the microbes in soil and compost, and what stops them?',
          after: 'This is what a field does all the time, under a surface you rarely look at. Feed the workers and they feed the crop.',
        },
      },
      { say: 'Soil organic matter is all of it: living roots and creatures, dead residue, and humus. Farm soils usually hold between 1 and 6 percent.' },
      { say: 'It is a sponge and a glue. It holds water and nutrients, and it sticks mineral grains into crumbs called aggregates, which let air and water in.' },
      {
        say: 'What harms soil life: heavy tillage, compaction, bare soil. What helps: living roots, residue cover, diverse crops and compost.',
        board: {
          title: 'Organic matter, by the pound',
          lines: [
            'Top 6 inches of an acre: about 2,000,000 lb of soil',
            'Organic matter lb = 2,000,000 × percent (as a decimal)',
            '3% OM → 2,000,000 × 0.03 = 60,000 lb per acre',
            'Raise it one point, 3% to 4%: +20,000 lb per acre',
          ],
        },
      },
      {
        solve: {
          title: 'How much organic matter?',
          prompt: 'The top 6 inches of an acre weighs about 2,000,000 lb. A field has 2% organic matter. How many pounds of organic matter does that top layer hold?',
          answer: 40000,
          unit: 'lb per acre',
          accept: ['40,000'],
          hints: [
            'Change 2% to a decimal: 0.02.',
            'Pounds of organic matter = pounds of soil × the decimal.',
            '2,000,000 × 0.02.',
          ],
          solution: '2% = 0.02. 2,000,000 lb × 0.02 = 40,000 lb of organic matter per acre in the top 6 inches. Raising it to 3% would take it to 60,000 lb, an extra 20,000 lb.',
          after: 'Building that extra 20,000 pounds takes years of residue, roots and compost. It is slow work, and the payoff is worth it.',
        },
      },
      { say: "Be honest about the speed. Raising organic matter is slow, often tenths of a percent a year at best." },
      { say: "It is a long game, which is why protecting what you have matters." },
      {
        check: {
          ask: 'Which pair of practices would most help soil life on a vegetable farm?',
          replies: ['Tilling often and leaving beds bare in winter', 'A winter cover crop and adding compost', 'Planting the same crop every year'],
          right: 1,
          why: 'A cover crop keeps living roots feeding microbes through winter, and compost adds food and organisms. Bare tilled soil and monoculture do the opposite.',
        },
      },
      {
        explain: {
          ask: 'Explain how a plant and a mycorrhizal fungus help each other. What does each give and get?',
          look: ['sugar', 'phosphorus', 'water', 'hyphae', 'roots'],
          model: 'The plant gives the fungus sugar made by photosynthesis. The fungus sends out fine threads, hyphae, that reach more soil and returns phosphorus and water to the plant.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Soil is alive: bacteria, fungi, protozoa, nematodes, worms and insects form a food web that recycles nutrients.',
      'Mycorrhizal fungi trade phosphorus and water for plant sugar. Most crops use them, except the cabbage family.',
      'Decomposers need moisture, warmth and air; most of the carbon they eat goes back to the air as CO₂.',
      'Soil organic matter lb per acre = 2,000,000 × percent as a decimal; raising it takes years.',
    ],
    words: [
      { term: 'soil food web', means: 'The community of soil organisms and who eats whom' },
      { term: 'mycorrhizae', means: 'Fungi that partner with roots, trading nutrients for sugar' },
      { term: 'hyphae', means: 'The thin threads that make up a fungus' },
      { term: 'organic matter', means: 'Living and dead material in soil, plus the stable humus' },
      { term: 'aggregate', means: 'A crumb of soil glued together by organic matter and roots' },
      { term: 'humus', means: 'Dark, stable, well-decayed organic matter' },
    ],
    homework: {
      deed: 'Bury cotton underwear and dig it up in two months',
      how: 'This is a real citizen-science soil test. Bury a pair of 100% cotton briefs about 6 inches deep in garden soil or a vacant bed, with only the waistband showing or a flag marking the spot. Photograph it. Dig it up after about 8 weeks and photograph again. The more it has rotted, the more microbes were active. Dispose of any elastic.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'sust201-4',
    title: 'Designing a diversified farm',
    minutes: 14,
    goals: [
      'Describe diversity in time and in space on a farm',
      'Plan a simple crop rotation and say why it works',
      'Calculate a land equivalent ratio for an intercrop',
    ],
    steps: [
      {
        say: "Now we put it together. You have the energy, the nutrients, the helpers and the soil. Today you design a farm that uses all of them on purpose.",
        board: {
          title: 'SUST 201 · Lesson 4: A diversified farm',
          lines: [
            'Diversity in time: rotation and cover',
            'Diversity in space: intercrops and edges',
            'Land equivalent ratio',
            'Planning it, and its costs',
          ],
        },
      },
      {
        say: 'Diversity can be arranged three ways. A good design uses all of them, a little at a time.',
        board: {
          title: 'Three kinds of diversity',
          lines: [
            'In time: crop rotation and cover crops',
            'In space: intercrops, strips, hedgerows, trees',
            'In kind: crops, livestock and trees on one farm',
          ],
        },
      },
      { say: "Start with time. Rotation means a different crop in the same field each year." },
      { say: "Pests and diseases that built up on one crop have nothing to eat in the next." },
      {
        say: 'Here is a classic three-year rotation. Notice that each crop does a different job.',
        board: {
          title: 'A simple rotation',
          lines: [
            'Year 1: corn (heavy nitrogen user)',
            'Year 2: soybeans (a legume, fixes nitrogen)',
            'Year 3: oats with clover underneath',
            'Then back to corn, which follows the clover',
            'Never repeat a crop family in the same spot too soon',
          ],
        },
      },
      {
        check: {
          ask: 'A grower plants tomatoes where potatoes grew last year. Why is that a poor choice?',
          replies: ['Both are in the nightshade family and share pests and diseases', 'Potatoes use up all the water', 'Tomatoes need a legume before them'],
          right: 0,
          why: 'Potato and tomato share late blight and several pests. Rotating to a different family breaks their cycle.',
        },
      },
      { say: 'Now space. Intercropping means growing two crops in the same field at once. The best-known case is the three sisters: corn, beans and squash.' },
      { say: 'Corn gives the beans a pole. The beans add nitrogen over time. The squash leaves shade the soil and hold back weeds. Each crop helps the others.' },
      {
        say: 'How do you know an intercrop pays? Compare it to growing each crop alone. The measure is the land equivalent ratio, LER.',
        board: {
          title: 'Land equivalent ratio (LER)',
          lines: [
            'LER = (A in mix ÷ A alone) + (B in mix ÷ B alone)',
            'LER over 1: the mix uses land better than separate fields',
            'LER of 1: no gain. Below 1: the mix loses',
            'Example: 70% + 40% = 1.1, so 10% more from the same land',
          ],
        },
      },
      {
        solve: {
          title: 'Is the intercrop worth it?',
          prompt: 'Sole corn yields 160 bu/acre, and corn in the mix yields 120. Sole beans yield 50 bu/acre, and beans in the mix yield 20. What is the LER?',
          answer: 1.15,
          hints: [
            'Work out each crop as a fraction of its sole yield: 120 ÷ 160 and 20 ÷ 50.',
            'Corn is 0.75. Beans are 0.40.',
            'Add them: 0.75 + 0.40.',
          ],
          solution: 'Corn: 120 ÷ 160 = 0.75. Beans: 20 ÷ 50 = 0.40. LER = 0.75 + 0.40 = 1.15. The mix gives 15% more from the same land than separate fields would.',
          after: 'LER only counts yield, not labor, equipment or market price. A real decision weighs all of those.',
        },
      },
      {
        lab: {
          title: 'Re-planning a 20-acre farm',
          at: 0,
          intro: 'Come to the demonstration table. Marisol laid out a map of a 20-acre farm, with cards for crops, hedgerows and rotation blocks.',
          steps: [
            { do: 'Study the base map', see: 'One big field, all corn and soybeans, a bare ditch down one side, no trees. One pest or one bad storm would hit the whole farm in one season.' },
            { do: 'Divide the field into four blocks and lay rotation cards', see: 'Each block gets a different crop: corn, soybeans, oats with clover, and hay. Next year each moves on one block. Risk is spread, and one block always rests under legumes.' },
            { do: 'Lay a hedgerow card along the ditch and field edges', ask: 'Where is a flowering hedgerow most useful for beneficial insects?', replies: ['Along field edges and the ditch, near the crops', 'In the center of the biggest block', 'Only at the farm gate'], right: 0, why: 'Helpers travel limited distances from their shelter. Edges put flowers and cover within reach of every crop and give the field wind protection.' },
            { do: 'Add up the costs of the new design', ask: 'What is the main cost to the farmer of this design?', replies: ['More planning, equipment and labor', 'Nothing; diversity is free', 'Lower soil fertility'], right: 0, why: 'Diversity is not free. Each crop may need its own equipment, timing, storage and market. That is why most farms diversify step by step.' },
          ],
          record: 'In your own words: which one change from this map would you make first on a real farm, and why?',
          after: 'That is a diversified design. It rests on rotation in time and edges in space, and it works with the helpers you met.',
        },
      },
      { say: "Hedgerows, windbreaks and trees do many jobs. They give habitat to helpers, slow wind and hold soil." },
      { say: "They also use land that could grow crops, so plan their width." },
      { say: "Trees and livestock add another layer. Cattle on rotated pasture, or trees in rows between crops, are examples." },
      { say: "Livestock and compost are the next class." },
      { say: "Keep your eyes open to the costs. Diversity means more crops to market, more equipment and more know-how." },
      { say: "Add one piece a year and measure before adding the next." },
      {
        check: {
          ask: 'An intercrop has an LER of 0.9. What does that tell you?',
          replies: ['It beats separate fields by 10%', 'It does worse than growing the two crops separately', 'It is exactly as good as separate fields'],
          right: 1,
          why: 'An LER under 1 means the same land in separate crops would give more total yield. Only a value above 1 is a gain.',
        },
      },
      {
        explain: {
          ask: 'Explain why rotating crops helps a farm. Give two benefits and name one cost.',
          look: ['pests', 'disease', 'legume', 'nitrogen', 'planning', 'equipment', 'market'],
          model: 'Rotation breaks pest and disease cycles and lets a legume leave nitrogen for the next crop. It costs more planning, and each crop may need different equipment and its own market.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Diversify in time (rotation, cover crops), in space (intercrops, hedgerows) and in kind (crops, livestock, trees).',
      'Rotation breaks pest and disease cycles and lets legumes feed the next crop; never repeat a crop family too soon.',
      'LER adds each crop\'s yield in the mix as a fraction of its sole yield; over 1 means the mix wins.',
      'Diversity costs planning, equipment and markets, so add it a piece at a time.',
    ],
    words: [
      { term: 'rotation', means: 'Growing different crops in the same field in a planned order' },
      { term: 'intercropping', means: 'Growing two or more crops together in one field' },
      { term: 'hedgerow', means: 'A line of shrubs and trees along a field edge' },
      { term: 'LER', means: 'Land equivalent ratio: yield of a mix compared with separate fields' },
      { term: 'agroforestry', means: 'Growing trees together with crops or livestock' },
    ],
    homework: {
      deed: 'Draw a diversified redesign of a farm or garden you know',
      how: 'Pick a farm, community garden or even a backyard. On paper, sketch it from above as it is. Then redraw it with at least one addition in each kind of diversity: a rotation in time, a hedgerow or strip in space, and a new crop or animal in kind. Write two sentences on the extra cost and the benefit.',
    },
  },
];

export const EXAM = [
  {
    ask: 'Grass stores 8,000 units of energy. Cattle eat it and people eat the beef. Using the 10% rule of thumb, about how much is stored in the people?',
    replies: ['800 units', '8,000 units', '80 units', '4,000 units'],
    right: 2,
    why: 'Each step up keeps about a tenth: 10% of 8,000 is 800 in the cattle, and 10% of 800 is 80 in the people. Eating plants directly keeps far more.',
  },
  {
    ask: 'You cut open a clover nodule and find it pink inside. What does that mean?',
    replies: ['The nodule is dead', 'The root has a fungal disease', 'The soil is too wet', 'It is actively fixing nitrogen'],
    right: 3,
    why: 'The pink color is a protein that carries oxygen. A pink center means the bacteria are working. A white or green center means they are not.',
  },
  {
    ask: 'A field gets 120 lb N/acre from fertilizer and 20 from clover. The crop removes 100 lb and 25 lb is lost. What is the balance?',
    replies: ['−15 lb N per acre', '+5 lb N per acre', '+15 lb N per acre', '−5 lb N per acre'],
    right: 2,
    why: 'Inputs: 120 + 20 = 140 lb. Outputs: 100 + 25 = 125 lb. Balance = 140 − 125 = +15 lb N per acre, a surplus that could leak.',
  },
  {
    ask: 'Phosphorus is lost from fields mostly by which route?',
    replies: ['Erosion of soil particles that carry it', 'Dissolving and leaching straight down', 'Escaping into the air as gas', 'Being eaten by earthworms'],
    right: 0,
    why: 'Phosphorus sticks tightly to soil particles, so it travels with eroded soil and runoff. Nitrate is the one that dissolves and leaches.',
  },
  {
    ask: 'Which is a true statement about bees and crops?',
    replies: ['Wheat needs honey bees to set grain', 'Many fruit and vegetable crops depend on animal pollinators, and most native bees nest in the ground', 'All native bees live in hives', 'Corn is pollinated by butterflies'],
    right: 1,
    why: 'Fruits, nuts and many vegetables need animal pollination, and most native bees nest alone in bare ground. Wheat and corn are wind pollinated.',
  },
  {
    ask: 'Swollen tan aphids with round holes in their backs are found on a crop. What are they?',
    replies: ['A fungal disease', 'Aphid mummies, left by a parasitoid wasp', 'Ladybug eggs', 'Pest aphids that have just molted'],
    right: 1,
    why: 'A tiny wasp laid an egg in each, its larva ate the aphid from within, and the adult cut the hole to leave. They show biological control is working.',
  },
  {
    ask: 'What is the main way a mycorrhizal fungus helps a plant?',
    replies: ['It extends the root system to bring in phosphorus and water', 'It kills pests', 'It makes sugar from sunlight', 'It fixes nitrogen from the air'],
    right: 0,
    why: 'The fungal threads reach much more soil than root hairs and bring back phosphorus and water, in exchange for sugar from the plant.',
  },
  {
    ask: 'The top 6 inches of an acre weighs about 2,000,000 lb. How many pounds of organic matter are in it at 4%?',
    replies: ['8,000 lb', '40,000 lb', '120,000 lb', '80,000 lb'],
    right: 3,
    why: '4% is 0.04. 2,000,000 × 0.04 = 80,000 lb of organic matter per acre.',
  },
  {
    ask: 'Which rotation order is best for corn, using what you learned about nitrogen?',
    replies: ['Corn after corn after corn', 'Corn after a fallow year of heavy tillage', 'Corn after a crop that took the most nitrogen', 'Corn after a legume such as soybeans or clover'],
    right: 3,
    why: 'A legume leaves nitrogen behind for the heavy-feeding corn. Repeating corn builds up pests and drains nitrogen.',
  },
  {
    ask: 'In an intercrop, each of two crops gives 80% of its sole-crop yield. What is the LER?',
    replies: ['1.6', '0.8', '0.4', '1.0'],
    right: 0,
    why: 'LER adds the fractions: 0.80 + 0.80 = 1.6. Anything above 1 means separate fields would need 60% more land to match the same yields.',
  },
];
