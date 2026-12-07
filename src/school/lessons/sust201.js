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
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'sust201-5',
    title: 'Practice: nitrogen balances with manure and clover',
    minutes: 13,
    goals: [
      'Count only the nitrogen a plant can use from manure and fertilizer',
      'Work out how much fertilizer a field needs to break even',
      'Compare two fields by how well they use nitrogen',
    ],
    steps: [
      {
        say: "Welcome back. In unit 1 you learned the nitrogen balance. Today you do real ones, with manure, fertilizer and a crop, until it feels routine.",
        board: {
          title: 'SUST 201 · Lesson 5: Nitrogen balances',
          lines: [
            'Step 1: list every input, in lb N per acre',
            'Step 2: count only nitrogen the plants can use',
            'Step 3: list every output, losses included',
            'Step 4: subtract, then ask what to change',
          ],
        },
      },
      { say: "Real fields have messy inputs. Manure carries nitrogen in two forms." },
      { say: "Some is ready this year. The rest is locked in organic matter and frees up slowly over several years." },
      { say: "A lab test on the manure gives its total nitrogen. Your state's extension service gives the share available in year one." },
      { say: "Use both numbers. Never guess." },
      {
        say: "Here is how to count manure. This is an example. Always use your own manure's test.",
        board: {
          title: 'Counting manure nitrogen',
          lines: [
            'Total N = tons × lb of N per ton (from the lab test)',
            '8 tons × 10 lb per ton = 80 lb total N',
            'Say 50% is available in year one: 80 × 0.5 = 40 lb',
            'The other 40 lb feeds later years, slowly',
          ],
        },
      },
      {
        check: {
          ask: 'A field gets 6 tons of manure per acre. The test says 12 lb total N per ton, and 40% is available in year one. How much is available?',
          replies: ['72 lb N per acre', 'About 29 lb N per acre', 'About 48 lb N per acre'],
          right: 1,
          why: 'Total N is 6 × 12 = 72 lb. Only 40% is available this year: 72 × 0.4 = 28.8, about 29 lb. Counting all 72 would overstate what the crop can use.',
        },
      },
      { say: "Outputs next. The crop carries nitrogen away in the grain." },
      { say: "Extension tables list pounds of nitrogen per bushel or ton harvested. In this lesson I will give you the figure." },
      { say: "Then there are losses. You cannot weigh them, so agronomists estimate them from soil, rain and timing." },
      { say: "A sandy soil in a wet spring leaks far more than a clay soil in a dry one." },
      {
        say: "Let us do one start to finish.",
        board: {
          title: 'Worked field: corn at 160 bu/acre',
          lines: [
            'Inputs: manure 40 + fertilizer 60 = 100 lb N',
            'Crop removal: 160 bu × 0.7 lb N per bu = 112 lb N',
            'Estimated losses: 25 lb N',
            'Outputs: 112 + 25 = 137 lb N',
            'Balance: 100 − 137 = −37 lb N',
          ],
        },
      },
      { say: "Minus 37 means the crop and the weather took more than the farmer put in." },
      { say: "The soil's own organic matter probably covered some of it. Still, that is a withdrawal." },
      {
        solve: {
          title: 'Fertilizer to break even',
          prompt: 'Same field: manure gives 40 lb of available N, the crop removes 112 lb and losses are 25 lb. How many pounds of fertilizer N per acre make the balance zero?',
          answer: 97,
          unit: 'lb N per acre',
          hints: [
            'Break even means inputs equal outputs.',
            'Outputs are 112 + 25 = 137 lb N.',
            'Inputs must reach 137. Manure gives 40, so fertilizer covers the rest.',
          ],
          solution: 'Outputs = 112 + 25 = 137 lb N. Manure supplies 40. Fertilizer needed = 137 − 40 = 97 lb N per acre.',
          after: 'You worked backward from the outputs. That is how every fertilizer recommendation starts.',
        },
      },
      { say: "Now efficiency. Nitrogen use efficiency, NUE, is the nitrogen in the crop divided by the nitrogen applied, times 100." },
      { say: "It says how much of what you spent ended up in the harvest." },
      {
        say: 'Compare two fields that grew the same crop.',
        board: {
          title: 'Nitrogen use efficiency',
          lines: [
            'NUE = N removed by crop ÷ N applied × 100',
            'Field A: 112 lb removed ÷ 140 lb applied = 80%',
            'Field B: 112 lb removed ÷ 200 lb applied = 56%',
            'Field B put on 60 lb more and wasted most of it',
            'Far below 100%: leaking. Over 100%: mining the soil',
          ],
        },
      },
      {
        check: {
          ask: 'Field C gets 120 lb N applied and its crop removes 90 lb N. What is its NUE?',
          replies: ['75%', '133%', '30%'],
          right: 0,
          why: 'NUE = 90 ÷ 120 = 0.75, or 75%. A result of 133% would mean you divided the wrong way round.',
        },
      },
      { say: "Clover changes the picture. A clover cover crop fixes nitrogen you would otherwise buy." },
      { say: "So a farmer can often cut fertilizer. Count the clover as an input, a credit." },
      {
        solve: {
          title: 'Does the clover credit change NUE?',
          prompt: 'A farmer used 150 lb of fertilizer N. After a clover cover crop she uses 110 lb plus a 40 lb clover credit, and the crop still removes 120 lb. What is the NUE, counting fertilizer and clover as applied?',
          answer: 80,
          unit: '%',
          hints: [
            'Applied N now includes fertilizer and the clover credit.',
            '110 + 40 = 150 lb applied.',
            'NUE = 120 ÷ 150 × 100.',
          ],
          solution: 'Applied = 110 + 40 = 150 lb N. NUE = 120 ÷ 150 = 0.80, or 80%. The farmer buys 40 lb less fertilizer and the soil gets the same total, so money is saved without a drop in efficiency.',
          after: 'The savings come from fertilizer she did not buy. The efficiency figure stays honest because the clover counts too.',
        },
      },
      {
        note: {
          prompt: 'Write the four steps of a nitrogen balance in your own words, and name the one number you would most want a lab to measure.',
          example: 'List inputs, count only usable N, list outputs with losses, subtract. I would want the manure test.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Count only available nitrogen. Manure total N times the first-year share is what the crop can use now.',
      'Break-even fertilizer is outputs (crop removal plus losses) minus the other inputs.',
      'NUE is nitrogen removed by the crop divided by nitrogen applied, times 100. Low means leaking, over 100 means mining.',
      'Clover and manure are inputs too. Count them, and you can often buy less fertilizer.',
    ],
    words: [
      { term: 'available nitrogen', means: 'The part of an input that plants can take up this season' },
      { term: 'break-even', means: 'Inputs equal outputs, so the balance is zero' },
      { term: 'nitrogen use efficiency', means: 'Nitrogen removed by the crop divided by nitrogen applied, times 100' },
      { term: 'crop removal', means: 'Nutrients carried off the field in the harvested crop' },
      { term: 'credit', means: 'Nitrogen counted as an input from a source like clover or manure' },
    ],
    homework: {
      deed: 'Do a nitrogen balance for a real garden bed',
      how: '1. Pick a bed or pot of yours (or a published extension example). 2. List what you added: compost, fertilizer, a legume. 3. On a fertilizer bag, the first number of the N-P-K is the percent nitrogen by weight; pounds of product times that percent is pounds of N. 4. Search "nutrient removal vegetables" with your state extension for what your crop takes away. 5. Subtract and write three sentences: is the bed gaining, losing or even? Keep the page.',
      link: 'https://attra.ncat.org',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'sust201-6',
    title: 'Practice: scouting counts and the action threshold',
    minutes: 13,
    goals: [
      'Take a fair sample of plants and average the counts',
      'Compare an average to a threshold and decide what to do',
      'Check whether helpers are keeping up with pests',
    ],
    steps: [
      {
        say: "In unit 1 you met the IPM ladder. Today we climb its middle rungs with real numbers: scout, then decide.",
        board: {
          title: 'SUST 201 · Lesson 6: Scout and decide',
          lines: [
            'A fair sample, not the worst patch',
            'Average the counts',
            'Compare to the action threshold',
            'Check the helpers and keep a record',
          ],
        },
      },
      { say: "Scouting is sampling. You cannot count every plant, so you count some, fairly." },
      { say: "Unfair means walking straight to the worst patch, or only checking the edge." },
      {
        say: 'A fair sample follows a plan.',
        board: {
          title: 'A fair sample',
          lines: [
            'Walk a zigzag or W through the whole field',
            'Stop at 10 or more spots, spread evenly',
            'Check the same number of plants at each stop',
            'Look at leaf undersides and new growth',
            'Write each count down at once',
          ],
        },
      },
      { say: "The edge and the worst patch tell you something, so note them separately. But the decision comes from the whole-field average." },
      {
        check: {
          ask: 'A scout checks only the plants beside a weedy ditch and finds 40 aphids per plant. In the middle of the field there are 4. What went wrong?',
          replies: ['Nothing, the ditch is the true count', 'The sample was not spread across the field', 'Aphids avoid the middle on purpose'],
          right: 1,
          why: 'One spot is not the field. The edge often has more pests. A fair sample spreads its stops across the whole field, and the average drives the decision.',
        },
      },
      { say: "Now the threshold. An action threshold is the pest level where the damage you expect costs more than the control. Below it, treating loses money." },
      { say: "Real thresholds come from your state's extension service and differ by crop, pest and growth stage. I will give you a made-up number to practice with." },
      {
        say: 'A worked count, with a practice threshold of 10 aphids per leaf.',
        board: {
          title: 'Averaging ten stops',
          lines: [
            'Counts per leaf: 4, 6, 3, 12, 5, 8, 2, 9, 7, 4',
            'Sum = 60. Average = 60 ÷ 10 = 6 per leaf',
            '6 is under the threshold of 10: do not spray',
            'Scout again in 3 to 5 days',
            'Count helpers too, and write both down',
          ],
        },
      },
      {
        solve: {
          title: 'Average the aphid counts',
          prompt: 'Aphids per leaf at ten stops: 14, 9, 12, 11, 8, 13, 10, 15, 9, 9. What is the average per leaf?',
          answer: 11,
          unit: 'aphids per leaf',
          hints: [
            'Add all ten counts first.',
            'The sum is 110.',
            'Divide the sum by the number of stops, 10.',
          ],
          solution: 'Sum = 14 + 9 + 12 + 11 + 8 + 13 + 10 + 15 + 9 + 9 = 110. Average = 110 ÷ 10 = 11 per leaf.',
          after: 'Eleven is just over the practice threshold of 10. Now comes the judgment.',
        },
      },
      {
        check: {
          ask: 'The average is 11 against a threshold of 10. A third of the aphids are mummies, and ladybug larvae are on half the plants. Best next step?',
          replies: ['Spray a broad-spectrum insecticide today', 'Scout again in 2 to 3 days to see if helpers are catching up', 'Ignore it and stop scouting'],
          right: 1,
          why: 'The count is barely over and the helpers are clearly at work. A quick recount shows the trend. Spraying now would also kill the helpers.',
        },
      },
      { say: "Here is a way to check the helpers. Count the aphids on a sample of leaves and note how many are mummies." },
      { say: "Mummies divided by all aphids, times 100, is the percent parasitized." },
      {
        lab: {
          title: 'Scouting the kale bed',
          at: 0,
          intro: 'Come to the demonstration table. Marisol has a bed of kale in a tray, a hand lens, a clipboard and a threshold card.',
          steps: [
            { do: 'Pick ten stops in a zigzag, not by how the plants look', see: 'Marisol points out that you pass a few ugly plants and a few clean ones. Both get counted. The rule is the pattern, not your eye.' },
            { do: 'Count one marked leaf under the lens', see: 'You find 8 live green aphids, 3 tan mummies and 1 ladybug larva. You write all three down: pests, mummies and helpers.' },
            { do: 'Add up the ten stops', ask: 'The ten stops total 70 live aphids. What is the average per leaf?', replies: ['7 per leaf', '70 per leaf', '10 per leaf'], right: 0, why: 'Average = total ÷ number of stops = 70 ÷ 10 = 7 per leaf.' },
            { do: 'Read the threshold card against your average', ask: 'The card says act at 10 per leaf. Your average is 7, and a quarter of aphids are mummies. What do you write?', replies: ['Under threshold: scout again in 3 to 5 days', 'Spray today', 'Pull the kale'], right: 0, why: 'Seven is under 10, and a quarter of the aphids are already parasitized. Record it and look again soon.' },
            { do: 'Fill in the date, weather and field name on the sheet', see: 'A record only helps if next week\'s can be compared to it: same field, same walk, same number of stops.' },
          ],
          record: 'In your own words: why do you count the helpers as well as the pests?',
          after: 'That is a complete scouting visit in miniature. Real scouts do this on every field, every week.',
        },
      },
      { say: "A single count is a snapshot. A series shows a trend. Averages of 6, then 9, then 14 tell you far more than one 14." },
      {
        say: 'Keep the record simple enough that you will really fill it in.',
        board: {
          title: 'The scouting record',
          lines: [
            'Date, field, crop stage, weather',
            'Pests per leaf: the average of 10 stops',
            'Helpers seen: larvae, mummies, adults',
            'Decision, and why',
            'Next scouting date',
          ],
        },
      },
      {
        solve: {
          title: 'How much is parasitized?',
          prompt: 'You count 80 aphids on a sample of leaves and 20 of them are mummies. What percent of the aphids are mummified?',
          answer: 25,
          unit: '%',
          hints: [
            'Divide the mummies by all the aphids you counted.',
            '20 ÷ 80.',
            'Multiply by 100 for a percent.',
          ],
          solution: '20 ÷ 80 = 0.25, so 25% are mummified. The wasps are already controlling a quarter of the colony.',
          after: 'A rising share of mummies is a good sign. It tells you to wait before you spray.',
        },
      },
      {
        note: {
          prompt: 'Write a scouting rule for a plot you know: how many stops, what you count, and what number would make you act.',
          example: 'Ten stops in a zigzag, five plants each, count aphids per leaf. Act at 10 per leaf and no helpers.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'A fair sample spreads its stops across the whole field and checks the same number of plants at each.',
      'Average the counts, then compare the average to your extension service\'s action threshold.',
      'Count the helpers too: mummies and larvae mean control is already under way.',
      'Write each visit down. A series of counts shows the trend that one count cannot.',
    ],
    words: [
      { term: 'scouting', means: 'Walking a field on a plan to count pests, helpers and damage' },
      { term: 'sample', means: 'A fair, spread-out set of plants you count in place of all of them' },
      { term: 'action threshold', means: 'The pest level where treating costs less than the damage' },
      { term: 'mummy', means: 'An aphid swollen and tan because a parasitoid wasp grew inside it' },
      { term: 'trend', means: 'The direction counts move across visits: up, down or flat' },
    ],
    homework: {
      deed: 'Scout ten plants twice and compare the counts',
      how: '1. Pick a plant or crop you can reach: houseplants, garden, a street tree\'s lower leaves, a park bed. 2. Choose ten plants or leaves by a pattern (every third one). 3. Count one thing at each (insects, holes, aphids) and write the total and average on a sheet with the date and weather. 4. Count helpers too: ladybugs, spiders, lacewings. 5. Do it again 3 to 4 days later and write two sentences on the trend.',
      link: 'https://ipm.ucanr.edu',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'sust201-7',
    title: 'Practice: reading your soil, from slake test to pounds',
    minutes: 13,
    goals: [
      'Run a slake test and read what it says about soil structure',
      'Turn soil organic matter percent into pounds and a nitrogen estimate',
      'Set a realistic goal for raising organic matter',
    ],
    steps: [
      {
        say: "No single number says a soil is healthy. A good grower looks at several things and compares them year after year. Today you learn the checks.",
        board: {
          title: 'SUST 201 · Lesson 7: Reading your soil',
          lines: [
            'Look: color, smell, worms, structure',
            'Test: the slake test for crumbs',
            'Count: organic matter in pounds',
            'Goal: slow and realistic',
          ],
        },
      },
      { say: "Start with eyes and nose. Dark, crumbly soil that smells earthy and has worms is usually in good shape." },
      { say: "Pale, hard soil that smells sour, with no worms, is usually not." },
      {
        say: 'This is a five-minute check. You need only a spade.',
        board: {
          title: 'A five-minute soil check',
          lines: [
            'Dig a spade-deep hole and lift out a slice',
            'Does it crumble, or come out in slabs?',
            'Count the earthworms in the hole',
            'Smell: earthy is good, rotten eggs are not',
            'Do roots go deep, or turn sideways at a hard layer?',
          ],
        },
      },
      {
        check: {
          ask: 'You dig a hole and the roots of a bean all turn sideways at 4 inches, at a hard, packed layer. What is the likeliest cause?',
          replies: ['A compacted layer the roots cannot push through', 'Too much organic matter', 'Too many earthworms'],
          right: 0,
          why: 'Roots turn sideways when they hit something too dense to enter. That layer is usually compaction from traffic, wet tillage or a plow pan.',
        },
      },
      { say: "Next, the slake test. Drop a dry crumb of soil into water and watch." },
      { say: "A crumb glued by organic matter and fungal threads holds its shape. A weak one melts." },
      {
        lab: {
          title: 'The slake test',
          at: 0,
          intro: 'Come to the demonstration table. Marisol has two clear jars of water and two dry crumbs: one from a no-till bed, one from a bare, tilled plot.',
          steps: [
            { do: 'Lower the dry crumb from the no-till bed into the first jar', see: 'It sits and holds. A few tiny bubbles rise as water pushes air out of the pores. After a minute it is still a crumb.' },
            { do: 'Lower the crumb from the tilled plot into the second jar', see: 'Within seconds it sags, clouds the water and collapses into a pile of fine silt. The glue is weak.' },
            { do: 'Think about heavy rain on that bare plot', ask: 'What happens to the surface when its crumbs fall apart in a downpour?', replies: ['Fine particles seal the surface, so runoff and erosion rise', 'Water soaks in faster', 'Nothing changes'], right: 0, why: 'Collapsed crumbs release fine particles that clog the pores and form a crust. Water then runs off instead of soaking in, and takes soil with it.' },
            { do: 'Ask what built the strong crumb', ask: 'What holds the strong crumb together?', replies: ['Extra salt', 'Roots, fungal threads and organic matter', 'Fertilizer alone'], right: 1, why: 'Roots, fungal hyphae and the sticky products of microbes glue grains into aggregates. Fertilizer alone does not build them.' },
          ],
          record: 'In your own words: what did the two crumbs show about the two soils?',
          after: 'You can do this at home with two jars and a crumb from two places. It costs nothing.',
        },
      },
      { say: "Now numbers. A lab report gives soil organic matter as a percent. To see what that means, turn it into pounds." },
      {
        say: 'You already know the pounds formula. Here is one more trick on top of it.',
        board: {
          title: 'From percent to pounds',
          lines: [
            'Top 6 inches of an acre ≈ 2,000,000 lb of soil',
            'OM lb = 2,000,000 × percent as a decimal',
            'Rule of thumb: each 1% OM releases about 20 lb N a year',
            'It swings with warmth, wetness and crop',
          ],
        },
      },
      {
        solve: {
          title: 'Nitrogen from organic matter',
          prompt: 'A field has 3.5% organic matter. Using the rule of thumb of 20 lb N per acre a year for each 1%, how much nitrogen might the soil release in a year?',
          answer: 70,
          unit: 'lb N per acre',
          hints: [
            'The rule is 20 lb for each percent.',
            'Multiply 3.5 by 20.',
            '3.5 × 20 is the answer.',
          ],
          solution: '3.5 × 20 = 70 lb of nitrogen per acre per year. It is only a rule of thumb. The real figure depends on weather and the crop.',
          after: 'That nitrogen is free, but it comes on the soil\'s timing, not yours.',
        },
      },
      { say: "That release comes in warm, moist weather. It often matches a crop's needs in summer, but not always." },
      { say: "A cold, wet spring can leave a crop short while the soil waits to warm up." },
      { say: "Now a goal. Raising organic matter is slow. Even good management often gains a tenth of a point a year or less." },
      { say: "Tillage can burn it off faster than you build it." },
      {
        check: {
          ask: 'How many extra pounds of organic matter per acre, in the top 6 inches, does it take to go from 2.5% to 3.0%?',
          replies: ['1,000 lb', '10,000 lb', '100,000 lb'],
          right: 1,
          why: 'The rise is 0.5 points, or 0.005 as a decimal. 2,000,000 × 0.005 = 10,000 lb of organic matter per acre.',
        },
      },
      {
        solve: {
          title: 'How long to raise organic matter?',
          prompt: 'A field is at 2.5% organic matter and the grower wants 3.0%. If good practices raise it by 0.1 of a point a year, how many years will it take?',
          answer: 5,
          unit: 'years',
          hints: [
            'Find the total rise needed in points.',
            'The rise is 3.0 − 2.5 = 0.5 points.',
            'Divide 0.5 by 0.1 point a year.',
          ],
          solution: 'The rise is 0.5 points. At 0.1 point a year it takes 0.5 ÷ 0.1 = 5 years.',
          after: 'Five years with no slips. That is why protecting what you have comes first.',
        },
      },
      {
        say: 'A good goal is modest and measured the same way every time.',
        board: {
          title: 'A realistic goal',
          lines: [
            'Measure a baseline: same depth, same season',
            'Retest every 2 to 3 years, not every month',
            'Cover, roots and compost raise it; tillage lowers it',
            'Judge by the trend, not one number',
          ],
        },
      },
      {
        explain: {
          ask: 'Explain in your own words why a grower should not expect organic matter to jump in one year, and what she should do instead.',
          look: ['slow', 'years', 'baseline', 'retest', 'trend', 'tillage'],
          model: 'Organic matter builds slowly, often tenths of a percent a year, and tillage can burn it off. So she measures a baseline, keeps roots, cover and compost going, and retests every few years to see the trend.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'A five-minute spade check, with eyes and nose, finds structure, worms, smell and hard layers.',
      'A slake test shows if crumbs are strong. Weak crumbs collapse, seal the surface and raise runoff.',
      'Organic matter lb per acre = 2,000,000 × percent as a decimal. Each 1% might release about 20 lb N a year.',
      'Raising organic matter takes years. Set a baseline, retest every 2 to 3 years and judge the trend.',
    ],
    words: [
      { term: 'slake test', means: 'Dropping a dry crumb in water to see whether it holds together' },
      { term: 'compaction', means: 'Soil pressed so dense that roots, air and water cannot get through' },
      { term: 'baseline', means: 'A measurement taken at the start, to compare later ones against' },
      { term: 'soil health', means: 'How well a soil does its jobs: holding water, feeding plants, resisting erosion' },
    ],
    homework: {
      deed: 'Run a slake test on two soils and record it',
      how: '1. Get two clear jars or glasses of water. 2. Take a dry crumb of soil about the size of a marble from two places: for example a lawn and a bare path, or a garden bed and a bare patch. Let them dry a day if damp. 3. Lower each crumb into its jar and watch for one minute. 4. Take a photo and write what happened to each. 5. Write two sentences on why you think they differ. Do not dig where you are not allowed.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'sust201-8',
    title: 'Practice: checking a rotation and an intercrop mix',
    minutes: 13,
    goals: [
      'Check a crop rotation for repeated families and missing jobs',
      'Calculate a land equivalent ratio and judge it fairly',
      'Plan a small farm layout under real limits',
    ],
    steps: [
      {
        say: "Rotations fail in one common way: someone repeats a family without noticing. Today you check rotations and mixes the way a planner does.",
        board: {
          title: 'SUST 201 · Lesson 8: Rotations and mixes',
          lines: [
            'Know the crop families',
            'Check a rotation year by year',
            'Calculate and judge an LER',
            'Design inside your limits',
          ],
        },
      },
      { say: "Tomato after potato looks like two different crops. They are cousins, with the same diseases. You have to know the families, not just the names." },
      {
        say: 'Learn the families you will meet most.',
        board: {
          title: 'Crop families to know',
          lines: [
            'Nightshade: tomato, potato, pepper, eggplant',
            'Brassica: cabbage, kale, broccoli, radish, turnip',
            'Legume: bean, pea, clover, alfalfa, soybean',
            'Cucurbit: squash, cucumber, melon, pumpkin',
            'Allium: onion, garlic, leek. Grass: corn, wheat, oats',
          ],
        },
      },
      {
        check: {
          ask: 'Which four-year sequence in one bed repeats a family too soon?',
          replies: ['Beans, tomato, kale, onion', 'Corn, soybean, oats, squash', 'Potato, kale, tomato, beans', 'Peas, squash, onion, kale'],
          right: 2,
          why: 'Potato in year 1 and tomato in year 3 are both nightshades. They share blight and other problems, so two years apart is too soon. The other sequences all change family every year.',
        },
      },
      { say: "A rotation also has to fill jobs. For each year, ask three questions: what fixes nitrogen, what feeds on it, and what covers the soil in winter." },
      {
        say: 'Run this check on every year of a plan.',
        board: {
          title: 'Checking a rotation, year by year',
          lines: [
            'Is the family new to this bed?',
            'Heavy feeder (corn, brassica, tomato) or legume?',
            'A heavy feeder after a legume is a good pairing',
            'Is the soil covered through the winter?',
            'Does any family return in under 3 years?',
          ],
        },
      },
      {
        solve: {
          title: 'Acres of hay each year',
          prompt: 'A 60-acre farm is split into five equal fields on a five-year rotation. Two of the five years in each field are alfalfa hay. How many acres of alfalfa are growing in a typical year?',
          answer: 24,
          unit: 'acres',
          hints: [
            'First find the size of each field.',
            'Each field is 60 ÷ 5 = 12 acres.',
            'Two of the five fields are in hay at any time.',
          ],
          solution: 'Each field is 12 acres. In any year, 2 of the 5 fields are in alfalfa: 2 × 12 = 24 acres.',
          after: 'A rotation spreads every crop across the farm every year. Planners like that, because the workload and income stay level.',
        },
      },
      { say: "Back to mixes. You learned the land equivalent ratio in unit 1: each crop's yield in the mix, divided by its yield alone, added together." },
      {
        say: 'Here is a full example, side by side.',
        board: {
          title: 'Worked LER: corn and beans',
          lines: [
            'Sole corn: 150 bu. Sole beans: 40 bu per acre',
            'The mix gives corn 105 bu and beans 16 bu',
            'Corn: 105 ÷ 150 = 0.70',
            'Beans: 16 ÷ 40 = 0.40',
            'LER = 0.70 + 0.40 = 1.10',
          ],
        },
      },
      {
        solve: {
          title: 'Sunflower and cowpea',
          prompt: 'Sole sunflower yields 1,800 lb/acre and sole cowpea 900 lb/acre. The mix yields 1,440 lb of sunflower and 405 lb of cowpea per acre. What is the LER?',
          answer: 1.25,
          tolerance: 0.01,
          hints: [
            'Work out each crop\'s ratio on its own.',
            'Sunflower: 1,440 ÷ 1,800 = 0.80.',
            'Cowpea: 405 ÷ 900 = 0.45. Add the two.',
          ],
          solution: 'Sunflower: 1,440 ÷ 1,800 = 0.80. Cowpea: 405 ÷ 900 = 0.45. LER = 0.80 + 0.45 = 1.25, so the mix uses land 25% better than separate fields.',
          after: 'An LER of 1.25 is a real gain. Now ask whether the work behind it is worth it.',
        },
      },
      { say: "An LER over 1 is not the whole answer. A mix can raise the yield per acre and still cost more labor." },
      { say: "Two crops that ripen at different times may not share one harvest." },
      {
        check: {
          ask: 'A mix has an LER of 1.25, but harvesting the two crops by hand takes twice the labor. What should the grower do?',
          replies: ['Plant it, since 1.25 settles it', 'Compare the extra yield with the extra labor and equipment', 'Look only at the seed price'],
          right: 1,
          why: 'LER measures land use only. A real decision also counts labor, equipment, timing and the price of each crop. The extra 25% may or may not pay for the extra work.',
        },
      },
      { say: "Last, put it on paper. Start with the limits: acres, soil, water, labor and what you can sell." },
      { say: "A design that cannot be harvested or sold is only a drawing." },
      {
        say: 'Keep your first design small and see how it works.',
        board: {
          title: 'Design under limits',
          lines: [
            'List acres, soil types, water and labor',
            'List what you can sell, and to whom',
            'Pick a rotation and one mix to try small',
            'Put a strip of flowers along an edge',
            'Try the new idea on about 10% of the land first',
          ],
        },
      },
      {
        note: {
          prompt: 'Sketch a four-field rotation for a small farm in words: which crop is in each field in year 1 and which family follows it in year 2.',
          example: 'Field 1 corn then soybean; field 2 soybean then oats with clover; field 3 oats then corn; field 4 hay then corn.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Know the crop families. A rotation fails when a family returns in under three years.',
      'Check each year: new family? heavy feeder or legume? Is the soil covered?',
      'LER = each crop\'s mix yield ÷ its sole yield, added. Over 1 means better land use, but labor and timing matter too.',
      'Design inside your limits, and try a new mix on a small share of the land first.',
    ],
    words: [
      { term: 'crop family', means: 'A group of related crops that share pests and diseases' },
      { term: 'rotation', means: 'Planting a different crop in the same field each season or year' },
      { term: 'heavy feeder', means: 'A crop that takes a lot of nutrients, especially nitrogen' },
      { term: 'LER', means: 'Land equivalent ratio: how much more land separate crops would need' },
    ],
    homework: {
      deed: 'Draw a four-year rotation map for a real bed',
      how: '1. Pick a bed, even a window box, or use a bed you imagine for a friend. 2. Draw a top-view map on paper and divide it into four parts. 3. Write the crop for each part in year 1, then rotate each part one step for years 2, 3 and 4. 4. Mark each crop\'s family, and check that no family returns within three years. 5. Mark which years have a legume and which have a winter cover. Photograph the page.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'sust201-9',
    title: 'On the job: a scouting visit and report for a grower',
    minutes: 14,
    goals: [
      'Ask the right questions and scout a client\'s field with a plan',
      'Say what a pesticide label requires before anything is sprayed',
      'Write a short report the grower can act on',
    ],
    steps: [
      {
        say: "From here on, you work like a professional. This unit is how people paid to do this job do it. First case: a scouting visit.",
        board: {
          title: 'On the Job · Lesson 9: A scouting visit',
          lines: [
            'The case: Dana\'s kale has holes and aphids',
            'Ask first, then walk',
            'Scout with a plan and a record',
            'Report: findings, advice, next date',
          ],
        },
      },
      { say: "Meet Dana. She farms three acres of vegetables and sells at a market and through a weekly box program." },
      { say: "Her kale has ragged holes and clusters of aphids." },
      { say: "She calls in a crop adviser. Today, that is you." },
      {
        say: 'An adviser asks before walking. Dana\'s answers will save you an hour.',
        board: {
          title: 'Questions before the walk',
          lines: [
            'Crop, variety, stage and planting date',
            'What has been sprayed or added, and when?',
            'Where did she first notice the problem?',
            'Weather, irrigation, any new field edges',
            'Who buys it? Any contract or organic rules?',
          ],
        },
      },
      { say: "Then you walk, using the fair sample from last unit. You take a hand lens, a clipboard or a phone with the field's name on every photo." },
      { say: "Holes in kale leaves usually mean caterpillars. In the cabbage family the usual ones are imported cabbageworm and diamondback moth larvae." },
      {
        check: {
          ask: 'Dana\'s kale has ragged holes and small dark green droppings on the leaves. What does that most likely mean?',
          replies: ['Caterpillars are feeding', 'A fungal leaf spot', 'A nutrient shortage'],
          right: 0,
          why: 'Chewed holes with small dark droppings, called frass, point to caterpillars. Leaf spots show as marks, not missing leaf, and nutrient shortages change color.',
        },
      },
      {
        lab: {
          title: 'A scouting visit at the kale bed',
          at: 0,
          intro: 'Come to the demonstration table. Marisol has set out a bed of kale with a clipboard, a hand lens and a card with Dana\'s notes.',
          steps: [
            { do: 'Read Dana\'s notes on the card', see: 'Stage: big leaves, three weeks to harvest. Sold at market and in boxes. No sprays this season. Aphids first seen along the south edge.' },
            { do: 'Walk ten stops and count aphids, caterpillars and helpers', see: 'Average 7 aphids per leaf. One small green caterpillar on ten plants. Ladybug larvae at three of the ten stops. Several tan mummies.' },
            { do: 'Decide which problem needs attention', ask: 'Aphids average 7 per leaf, helpers are present, and caterpillars are rare. What is the first advice?', replies: ['Spray all of the kale today', 'Keep scouting, and protect the helpers while watching the caterpillars', 'Cut the kale down'], right: 1, why: 'Neither pest is high, and helpers are working. The wise advice is to rescout soon and avoid anything that kills the helpers.' },
            { do: 'Check the card for what is legal if a spray is ever needed', see: 'Marisol reminds you that the product label is the law. Only labeled products, at the labeled rate, on the labeled crop, with the labeled wait before harvest.' },
          ],
          record: 'In your own words: what three numbers did you record, and what did they tell you?',
          after: 'That is a real visit. Now the thing the grower actually gets from you is the report.',
        },
      },
      { say: "If a spray is ever the answer, the product label is the law in the U.S. Using a product against its label is illegal, not just risky." },
      {
        say: 'Know what every pesticide label tells you.',
        board: {
          title: 'On every pesticide label',
          lines: [
            'The crops and pests the product may be used on',
            'The rate, and how often it may be applied',
            'PHI: days between the last spray and harvest',
            'REI: hours before anyone may re-enter the field',
            'Protective gear (PPE), storage and disposal',
          ],
        },
      },
      { say: "In many states only a licensed adviser or applicator may recommend or apply certain products. Check your state." },
      { say: "A scout who is not licensed sticks to what they saw." },
      {
        check: {
          ask: 'A product\'s label gives a PHI of 7 days. Dana will harvest on a Saturday. What is the latest she may spray?',
          replies: ['The Saturday a week before', 'The Friday before harvest', 'Any day, if she washes the kale'],
          right: 0,
          why: 'PHI is the minimum gap between the last application and harvest. A 7-day PHI means spraying no later than 7 days before the harvest. Washing does not change the law.',
        },
      },
      { say: "Now the report. Dana will not read four pages. She wants what you found, what you recommend, and when you will look again." },
      {
        say: 'A report that gets used has a shape.',
        board: {
          title: 'A scouting report that gets used',
          lines: [
            'Line 1: the bottom line, in plain words',
            'What you found, with numbers',
            'What to do now, and what not to do',
            'When you will scout again',
            'Photos attached',
          ],
        },
      },
      {
        code: {
          title: 'Write Dana\'s report',
          kind: 'write',
          prompt: 'Write a short email to Dana. Start with the bottom line, then give what you found (aphids averaging 7 per leaf, one caterpillar per ten plants, ladybug larvae and mummies present), what to do now, and when you will scout again.',
          starter: 'Hi Dana,',
          tests: [
            { name: 'Between 60 and 170 words', words: [60, 170] },
            { name: 'Gives the aphid count of 7', uses: '\\b7\\b' },
            { name: 'Mentions the helpers (ladybugs, mummies or beneficials)', uses: 'ladybug|mumm|helper|beneficial', flags: 'i' },
            { name: 'Says when you will scout again', uses: '(scout|check|look|visit)[^.]*(again|next)|(again|next)[^.]*(scout|check|look|visit)', flags: 'i' },
          ],
          hints: [
            'Open with one plain sentence: the pests are present but below the point of acting.',
            'Give the numbers: 7 aphids per leaf, one caterpillar per ten plants, ladybug larvae and mummies present.',
            'Close with what to do now (nothing sprayed, keep helpers) and a date to scout again.',
          ],
          solution: 'Hi Dana,\n\nThe bottom line: your kale has pests, but not enough to spray, and helpers are already at work.\n\nOn my walk I found aphids averaging 7 per leaf, one small caterpillar on ten plants, and ladybug larvae and aphid mummies at several stops. Because helpers are present, a broad spray would likely do more harm than good.\n\nFor now, please do not spray. I will scout again on Thursday and send new counts. If caterpillars rise, we will talk about the gentlest option the label allows.\n\nBest,\nAlex',
          review: 'Look for a plain bottom line first, the real numbers, a clear action or non-action, and a date for the next visit. A report should be short enough that the grower acts on it.',
          after: 'That is something a grower can act on. Short, specific, with a date.',
        },
      },
      {
        note: {
          prompt: 'List five questions you would ask a grower before you walk their field.',
          example: 'What crop and stage? What was sprayed and when? Where did you first see it? What has the weather been? Who buys it?',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Ask first: crop and stage, what was sprayed, where it started, the weather and who buys it. Then scout with a plan.',
      'The pesticide label is the law in the U.S.: crops, rate, PHI, REI and protective gear. Check your state for licensing.',
      'Chewed holes with dark droppings mean caterpillars. Helpers present is a reason to wait and recount.',
      'A good report has the bottom line first, the numbers, what to do, and when you will look again.',
    ],
    words: [
      { term: 'crop adviser', means: 'A professional who scouts fields and advises growers on pests and plant health' },
      { term: 'PHI', means: 'Pre-harvest interval: the minimum days between a spray and harvest' },
      { term: 'REI', means: 'Restricted-entry interval: hours no one may re-enter a sprayed field' },
      { term: 'frass', means: 'Insect droppings, often a clue to what is chewing a leaf' },
    ],
    homework: {
      deed: 'Do a scouting visit on a real plot and write the report',
      how: '1. Choose a garden, school plot, community garden or a friend\'s yard, and ask permission. 2. Ask the owner three questions from today\'s board and write the answers. 3. Scout ten plants by a pattern and record pests, helpers and damage. 4. Write a one-page report: bottom line, numbers, what to do, next visit. Do not recommend a pesticide; suggest only looking again, hand removal or improving habitat. 5. Give or email it to the owner, or keep it.',
      link: 'https://ipm.ucanr.edu',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'sust201-10',
    title: 'On the job: reading a soil test and pricing a fertility plan',
    minutes: 14,
    goals: [
      'Read the main lines of a soil test report',
      'Turn a recommendation in pounds of nutrient into pounds of product',
      'Compare products by cost per pound of nitrogen and hand over a plan',
    ],
    steps: [
      {
        say: "Second case. A customer hands you a soil test report and asks what to buy. Reading it and pricing the answer is a core job in agriculture.",
        board: {
          title: 'On the Job · Lesson 10: A soil test and a plan',
          lines: [
            'The case: Marcus and his half acre',
            'Read: pH, organic matter, P and K',
            'Convert: lb of nutrient to lb of product',
            'Hand over a plan with a price',
          ],
        },
      },
      { say: "Marcus is a first-year market gardener. He rents half an acre." },
      { say: "He sent a soil sample to a university or state lab, the usual route, and now holds the report." },
      { say: "Sampling matters. Follow your lab's directions: many cores from across one uniform area, mixed in a clean bucket, then a cup sent off." },
      {
        say: 'Here is what Marcus\'s report says, in the lines that matter most.',
        board: {
          title: 'Reading the report',
          lines: [
            'pH: 6.2 (most vegetables like about 6.0 to 7.0)',
            'Organic matter: 3.1%',
            'Phosphorus: low. Potassium: medium',
            'Lab suggests per acre: 90 lb N, 40 lb P₂O₅, 0 lb K₂O',
            'Compare to the same lab\'s ratings, not another lab\'s',
          ],
        },
      },
      { say: "Labs rate phosphorus and potassium low, medium or high, using ranges for your state." },
      { say: "Different labs use different methods, so compare a lab against itself over time." },
      {
        check: {
          ask: 'A soil test shows pH 5.2 and the crop does best near 6.5. What will the report most likely recommend?',
          replies: ['Add lime to raise the pH', 'Add more nitrogen', 'Do nothing'],
          right: 0,
          why: 'Lime raises soil pH. Acid soil locks up some nutrients and stunts many crops. The report will give a lime rate based on how much acidity the soil can hold.',
        },
      },
      { say: "Now the arithmetic people trip on. The lab gives pounds of nutrient. You buy pounds of product. The bag tells you the percent." },
      {
        say: 'Fertilizer labels give nitrogen as N, phosphate as P₂O₅ and potash as K₂O, as percents by weight.',
        board: {
          title: 'From nutrient to product',
          lines: [
            'A 46-0-0 bag is 46% nitrogen by weight',
            'Product lb = nutrient lb needed ÷ percent',
            '90 lb N ÷ 0.46 = about 196 lb of that product per acre',
            'A 5-3-3 mix is 5% N: 90 lb N ÷ 0.05 = 1,800 lb',
            'Scale by field size: half an acre needs half',
          ],
        },
      },
      {
        solve: {
          title: 'How much for the half acre?',
          prompt: 'The lab asks for 90 lb N per acre. Marcus will use an organic 5-3-3 mix that is 5% nitrogen. How many pounds of mix does his half acre need?',
          answer: 900,
          unit: 'lb',
          hints: [
            'First find the pounds of mix for one whole acre.',
            '90 lb N ÷ 0.05 = 1,800 lb for an acre.',
            'His field is half an acre, so halve it.',
          ],
          solution: 'One acre needs 90 ÷ 0.05 = 1,800 lb of mix. Half an acre needs 1,800 × 0.5 = 900 lb.',
          after: 'Nine hundred pounds is a real pile of bags. Plan the hauling and the money before you promise it.',
        },
      },
      { say: "Organic sources release nitrogen slowly, not all in year one, so the adviser tells Marcus what share to count." },
      { say: "Compost and cover crops can carry part of the load." },
      { say: "To compare products, work out cost per pound of nitrogen. It puts a bag of one size and strength next to a bag of another." },
      {
        solve: {
          title: 'Cost per pound of nitrogen',
          prompt: 'A 50-lb bag of urea (46-0-0) costs $30. How many dollars does each pound of nitrogen cost?',
          answer: 1.3,
          tolerance: 0.02,
          unit: 'dollars per lb N',
          hints: [
            'How much nitrogen is in the bag? 46% of 50 lb.',
            '0.46 × 50 = 23 lb of N.',
            'Divide the price by the pounds of N: 30 ÷ 23.',
          ],
          solution: 'N in the bag = 50 × 0.46 = 23 lb. Cost per lb N = $30 ÷ 23 = about $1.30.',
          after: 'Now you can compare any bag on the shelf, whatever its size.',
        },
      },
      {
        check: {
          ask: 'Bag A is 50 lb of 10-0-0 for $24. Bag B is urea at $1.30 per lb of N. Which costs less per pound of N, and what else matters?',
          replies: ['A: $4.80 per lb N; price is everything', 'B is cheaper; A may add organic matter, so weigh both', 'They cost the same'],
          right: 1,
          why: 'Bag A has 5 lb of N, so $24 ÷ 5 = $4.80 per lb. B is cheaper per pound of N. But organic sources add organic matter and slow-release nutrients, and rules like organic certification limit choices.',
        },
      },
      {
        say: 'Now the handoff. Marcus needs a page, not a lecture.',
        board: {
          title: 'The handoff page for Marcus',
          lines: [
            'The goal: what he wants to grow',
            'The soil test in three plain lines',
            'Products, amounts and cost',
            'When and how to apply them',
            'When to retest',
          ],
        },
      },
      {
        code: {
          title: 'Write Marcus\'s plan summary',
          kind: 'write',
          prompt: 'Write a short plan for Marcus. Summarize the soil test (pH 6.2, organic matter 3.1%, low phosphorus), say how much 5-3-3 mix his half acre needs (900 lb at $0.80 a pound), the cost, and when to retest.',
          starter: 'Marcus,',
          tests: [
            { name: 'Between 70 and 170 words', words: [70, 170] },
            { name: 'Mentions the pH', uses: 'pH' },
            { name: 'Gives the 900 pounds', uses: '900' },
            { name: 'Gives a dollar cost', uses: '\\$\\s?\\d' },
            { name: 'Says when to retest', uses: 'retest|test again|re-test', flags: 'i' },
          ],
          hints: [
            'Start with the soil in three short facts: pH 6.2, organic matter 3.1%, low phosphorus.',
            'Then the plan: 900 lb of 5-3-3 mix for the half acre. At $0.80 a pound, that is $720.',
            'End with when you will retest, such as in two or three years.',
          ],
          solution: 'Marcus,\n\nYour soil is in fair shape: pH 6.2 suits most vegetables and organic matter is 3.1%, but phosphorus is low.\n\nTo cover the 90 lb of nitrogen per acre that the lab suggests, your half acre needs about 900 lb of the 5-3-3 mix. At $0.80 a pound, that comes to $720. Spread it before planting and work it in lightly. The mix also carries about 27 lb of P₂O₅ per acre, most of the 40 lb the lab suggests. Compost can replace part of it.\n\nPlease retest in two to three years, taking the sample the same way and at the same time of year, so we can see the trend.\n\nBest regards',
          review: 'Look for plain words, real numbers from the case, a total cost, and a clear time to retest. A reader should be able to act without calling.',
          after: 'He has the soil, the amount, the price and the next date. That is a handoff.',
        },
      },
      {
        explain: {
          ask: 'Explain why you should not compare phosphorus numbers from two different labs, and what you should compare instead.',
          look: ['method', 'same lab', 'trend', 'rating', 'over time'],
          model: 'Labs use different test methods, so their numbers do not line up. Compare a lab against itself over time, taking the sample the same way, and use that lab\'s own low, medium or high rating.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'A soil test gives pH, organic matter, phosphorus and potassium. Compare a lab against itself, not against other labs.',
      'Fertilizer labels are percents by weight. Product lb = nutrient lb needed ÷ percent, then scale to the field.',
      'Cost per pound of nutrient compares bags fairly, but organic matter and certification rules matter too.',
      'A good handoff has the goal, the test in plain words, products, amounts, cost, timing and a retest date.',
    ],
    words: [
      { term: 'soil test', means: 'A lab analysis of a soil sample: pH, organic matter and nutrient levels' },
      { term: 'pH', means: 'A scale of acidity: below 7 acid, 7 neutral, above 7 alkaline' },
      { term: 'P₂O₅ and K₂O', means: 'How fertilizer labels state phosphorus and potassium' },
      { term: 'lime', means: 'A material spread to raise soil pH' },
      { term: 'N-P-K', means: 'The three numbers on a fertilizer bag: percent N, P₂O₅ and K₂O' },
    ],
    homework: {
      deed: 'Fill in a fertility table from a real soil test report',
      how: '1. Search for your state\'s extension soil testing lab. Many offer a sample report and a low-cost test (often $10 to $30). If you cannot test, use their sample report. 2. If testing your own soil, follow their sampling directions. 3. Make a table: pH, organic matter, P, K, and the lab\'s recommendation in pounds per acre. 4. Pick a fertilizer bag in a store or online and compute product pounds for a 100-square-foot bed (43,560 sq ft is an acre). 5. Add cost per pound of N and one sentence of advice.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'sust201-11',
    title: 'On the job: a cover crop budget and cost-share',
    minutes: 14,
    goals: [
      'Build a per-acre and total budget for a cover crop',
      'Say what cost-share programs exist and where to ask',
      'Present benefits and risks to a farmer honestly',
    ],
    steps: [
      {
        say: "Third case. A farm family asks whether a cover crop would pay. The honest answer involves a budget, some risks and a phone call.",
        board: {
          title: 'On the Job · Lesson 11: The cover crop budget',
          lines: [
            'The case: the Okafors\' 40 acres of corn silage',
            'Pick a cover crop for the job',
            'Budget it per acre and for the farm',
            'Tell them the benefits and the risks',
          ],
        },
      },
      { say: "The Okafors grow corn silage on 40 acres. Silage comes off in early fall and leaves fields bare. Soil and leftover nitrogen sit exposed all winter." },
      { say: "Cover crops are grown for the soil, not for sale. Each kind does a different job, so the first question is what job is needed." },
      {
        say: 'Here are the common ones and what each does.',
        board: {
          title: 'Cover crop jobs',
          lines: [
            'Cereal rye: holds soil, scavenges leftover nitrate',
            'Crimson clover and vetch: legumes that fix nitrogen',
            'Oats: fast fall cover, winterkills in cold climates',
            'Radish: breaks up tight soil, winterkills',
            'Mixes combine the jobs',
          ],
        },
      },
      {
        check: {
          ask: 'After silage in a wet fall there is leftover nitrate and the soil is bare. Which cover crop best holds it?',
          replies: ['A radish that dies in winter', 'Cereal rye', 'Nothing, since it will wash away anyway'],
          right: 1,
          why: 'Cereal rye grows in cold weather, takes up leftover nitrate and holds soil with its roots. A radish winterkills and releases nitrate again.',
        },
      },
      { say: "Now money. Costs are seed, planting and, for some, ending the cover in spring. Benefits are real but slow, and hard to count in the first year." },
      {
        say: 'Here is a budget, per acre and for the farm. Prices are examples. Get local quotes.',
        board: {
          title: 'Budget per acre: cereal rye',
          lines: [
            'Seed: 60 lb × $0.35 per lb = $21',
            'Planting by drill (custom): $18',
            'Ending it in spring: $12',
            'Total: $51 per acre',
            'Farm: $51 × 40 acres = $2,040',
          ],
        },
      },
      {
        solve: {
          title: 'Budget for oats',
          prompt: 'Oats as a cover: 80 lb of seed at $0.30 per lb, $18 an acre to plant, and no ending cost because it winterkills. What is the total cost per acre?',
          answer: 42,
          unit: 'dollars per acre',
          hints: [
            'Seed cost is pounds times price.',
            '80 × 0.30 = $24.',
            'Add the planting cost of $18.',
          ],
          solution: 'Seed = 80 × $0.30 = $24. Planting = $18. Ending = $0. Total = $42 per acre.',
          after: 'Cheaper than rye here, but it will not hold soil through a hard winter.',
        },
      },
      {
        solve: {
          title: 'Budget for crimson clover on 25 acres',
          prompt: 'Crimson clover: 15 lb of seed at $2.20 per lb, $18 an acre to plant and $12 to end it in spring. What is the cost for 25 acres?',
          answer: 1575,
          unit: 'dollars',
          hints: [
            'Find the cost for one acre first.',
            'Seed = 15 × 2.20 = $33. Add 18 and 12: $63 an acre.',
            'Multiply by the 25 acres.',
          ],
          solution: 'Seed = 15 × $2.20 = $33. Per acre = 33 + 18 + 12 = $63. For 25 acres = 63 × 25 = $1,575.',
          after: 'Always show the per-acre figure and the total. Farmers think in both.',
        },
      },
      { say: "In the U.S., the Natural Resources Conservation Service, or NRCS, can help pay part of the cost of conservation practices." },
      { say: "Its programs include EQIP and CSP." },
      { say: "Rules, rates and deadlines vary by state and year. Your job is to tell the farmer who to call: the local NRCS office or conservation district." },
      {
        check: {
          ask: 'A neighbor planted a cover crop in September and in October asks about cost-share. What is usually true?',
          replies: ['It is always paid back later', 'Cost-share ended many years ago', 'Programs usually need an application and approval before the work starts', 'Cost-share is only for crops that are sold'],
          right: 2,
          why: 'Most cost-share programs require the farmer to apply and be approved before starting the practice. Check with the local NRCS office or conservation district for current rules.',
        },
      },
      { say: "Be honest about benefits. Cover crops help, but they carry risks." },
      { say: "A rye cover can tie up nitrogen for the next crop, and a wet spring can delay ending it." },
      {
        say: 'Say both columns out loud, to the farmer.',
        board: {
          title: 'Benefits and risks, honestly',
          lines: [
            'Sure: soil stays covered, less nitrate lost',
            'Likely over years: more organic matter, better infiltration',
            'Risk: rye can tie up nitrogen for the next crop',
            'Risk: a wet spring can delay planting',
            'Start on one field and compare it with another',
          ],
        },
      },
      {
        code: {
          title: 'Write the Okafors\' proposal',
          kind: 'write',
          prompt: 'Write a short note to the Okafors proposing cereal rye on one field first. Give the cost per acre ($51) and for the 40 acres ($2,040), one benefit, one risk, and tell them to call NRCS or the conservation district about cost-share before planting.',
          starter: 'Hi Okafors,',
          tests: [
            { name: 'Between 70 and 170 words', words: [70, 170] },
            { name: 'Gives the $51 per acre cost', uses: '\\$?51\\b' },
            { name: 'Gives the $2,040 total', uses: '2,?040' },
            { name: 'Names a risk or a catch', uses: 'risk|however|but|tie up|delay|catch', flags: 'i' },
            { name: 'Sends them to NRCS or the conservation district', uses: 'NRCS|conservation district', flags: 'i' },
          ],
          hints: [
            'Open with the plan: rye on one field first, to compare.',
            'Give both costs, $51 an acre and $2,040 for 40 acres, and one benefit and one risk.',
            'Close by telling them to ask NRCS or the conservation district about cost-share before they plant.',
          ],
          solution: 'Hi Okafors,\n\nI suggest we try cereal rye on one field first, so you can compare it with a field that has none.\n\nThe cost is about $51 per acre for seed, drilling and ending it in spring. For all 40 acres that is $2,040. The benefit is that the rye holds soil and takes up leftover nitrate over winter. The risk is that it can tie up nitrogen for next year\'s crop, so we will watch that.\n\nBefore you plant, please call the local NRCS office or your conservation district. Cost-share may be available, and it usually must be approved first.',
          review: 'Look for both costs, one honest benefit and one honest risk, and the instruction to ask about cost-share before planting.',
          after: 'Clear, honest and with a next step. That is how advisers build trust.',
        },
      },
      {
        explain: {
          ask: 'Explain in your own words why you would suggest a cover crop on one field first instead of all 40 acres.',
          look: ['compare', 'risk', 'test', 'one field', 'cost', 'learn'],
          model: 'Trying it on one field costs less and lets the farm compare it with a field that has none. If it ties up nitrogen or is hard to end, the mistake is small, and the family learns before committing all 40 acres.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Pick the cover crop for the job: rye holds soil and scavenges nitrate, clovers fix nitrogen, oats and radish winterkill.',
      'Budget the seed, the planting and the ending cost per acre, then multiply by acres.',
      'NRCS programs may help pay, but most need approval before the work starts. Send the farmer to the local office.',
      'Tell the farmer the risks as well as the benefits, and try the practice on one field first.',
    ],
    words: [
      { term: 'cover crop', means: 'A crop grown to protect and feed the soil rather than to sell' },
      { term: 'cost-share', means: 'A program that pays part of the cost of a conservation practice' },
      { term: 'NRCS', means: 'Natural Resources Conservation Service, a U.S. agency that helps farmers conserve land' },
      { term: 'winterkill', means: 'When a plant dies in the cold and no longer needs to be ended by hand' },
      { term: 'termination', means: 'Ending a cover crop in spring, by mowing, rolling or tillage' },
    ],
    homework: {
      deed: 'Build a cover crop budget in a spreadsheet',
      how: '1. Open a free spreadsheet (Google Sheets or similar). 2. Choose a cover crop and an area: a real field, garden, or 1 acre as a pretend. 3. Find a seed price per pound and the seeding rate per acre from a seed seller\'s website or an extension guide. 4. Make rows for seed, planting, ending it and total, per acre and for your area, using formulas. 5. Add one benefit and one risk in plain words. Save and screenshot it.',
      link: 'https://www.nrcs.usda.gov',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'sust201-12',
    title: 'On the job: a pollinator planting plan and handoff',
    minutes: 14,
    goals: [
      'Check a site and plan a pollinator planting from the ground up',
      'Work out area and seed from a site measurement',
      'Hand over a plan with maintenance steps and a timeline',
    ],
    steps: [
      {
        say: "Fourth case. A town wants its mowed lawn to feed bees and butterflies. Planning a planting is paid work for land managers, nonprofits and parks crews.",
        board: {
          title: 'On the Job · Lesson 12: A pollinator planting',
          lines: [
            'The case: a strip beside a ball field',
            'Check the site before the seeds',
            'Measure the area and the seed',
            'Hand over a plan with upkeep',
          ],
        },
      },
      { say: "The parks department has a mowed strip 300 feet long and 40 feet wide along a ball field. Mowing it costs time. They ask for a pollinator planting." },
      {
        say: 'Start with the site, not the seeds.',
        board: {
          title: 'Site check',
          lines: [
            'Sun: six or more hours suits most prairie flowers',
            'Soil: sandy, loam or clay; wet or dry?',
            'What grows there now: turf, weeds, trees?',
            'Who uses it: paths, mowing, sightlines',
            'Rules and utilities: call 811 before digging (U.S.)',
          ],
        },
      },
      { say: "Native plants are the usual choice, because native bees and butterflies evolved with them." },
      { say: "A mix from a supplier in your region beats a generic wildflower can." },
      {
        check: {
          ask: 'Why do planners usually choose native plants for a pollinator planting?',
          replies: ['Local insects evolved with them and use them for food', 'Natives never need any weeding', 'Natives bloom only once, which is easier'],
          right: 0,
          why: 'Native bees and butterflies are adapted to native flowers, which give them the right pollen, nectar and host plants. Natives still need weeding while they establish.',
        },
      },
      { say: "The hardest step is getting rid of the turf. Grass outcompetes seedlings and will win if you just scatter seed on it." },
      { say: "Common ways: smother it with cardboard or a tarp for months, cultivate it repeatedly, or have a licensed person apply a labeled herbicide." },
      {
        say: 'Here is how a planting grows over three years.',
        board: {
          title: 'Making the planting',
          lines: [
            'Clear the turf: smother, cultivate or licensed herbicide',
            'Sow in your supplier\'s season for your region',
            'Year 1: roots grow more than flowers; mow high to stop weeds',
            'Year 2: flowers begin; keep hand weeding',
            'Year 3: full bloom; mow once a year after that',
          ],
        },
      },
      {
        solve: {
          title: 'How big is the strip?',
          prompt: 'The strip is 300 ft long and 40 ft wide. One acre is 43,560 square feet. How many acres is the strip, to two decimal places?',
          answer: 0.28,
          tolerance: 0.01,
          unit: 'acres',
          hints: [
            'Area in square feet is length times width.',
            '300 × 40 = 12,000 square feet.',
            'Divide by 43,560 to get acres.',
          ],
          solution: 'Area = 300 × 40 = 12,000 sq ft. Acres = 12,000 ÷ 43,560 = 0.2755, about 0.28 acres.',
          after: 'A quarter acre and a bit. Small enough for a crew and big enough to matter.',
        },
      },
      {
        solve: {
          title: 'How much seed?',
          prompt: 'The supplier says to sow the native mix at 10 lb of seed per acre. How many pounds does the strip of 0.2755 acres need?',
          answer: 2.8,
          tolerance: 0.1,
          unit: 'lb',
          hints: [
            'Seed needed is the rate times the acres.',
            '10 lb per acre × 0.2755 acres.',
            'That is about 2.76 lb.',
          ],
          solution: '10 lb per acre × 0.2755 acres = 2.755 lb, so about 2.8 lb of seed.',
          after: 'Real native seed is sold by the pound and costs a lot, so get a quote before you promise a price.',
        },
      },
      {
        check: {
          ask: 'In its second summer the planting is mostly green, with few flowers. The parks director asks if it failed. What do you say?',
          replies: ['Yes, replant it all this fall', 'Not yet; perennials build roots first, so keep weeding', 'Mow it to the ground every month'],
          right: 1,
          why: 'Perennial natives spend the first years growing deep roots. Slow bloom in year 2 is normal. The job is weeding, and patience, not replanting.',
        },
      },
      { say: "Add places to nest. Leave some bare, sunny soil, a few stems standing through winter and a small log pile. Many native bees nest in just those spots." },
      {
        say: 'A plan the crew can follow has upkeep written into it.',
        board: {
          title: 'Maintenance plan',
          lines: [
            'Year 1: mow high a few times to stop weeds',
            'Spot-weed by hand; leave the flowers',
            'From year 3: mow once in late winter, a third at a time',
            'Keep a log with photos each month',
            'Put up a small sign so neighbors know it is on purpose',
          ],
        },
      },
      { say: "That sign matters. A sign that says pollinator habitat tells people it is deliberate." },
      { say: "Without it, someone will complain that the strip looks untidy." },
      {
        code: {
          title: 'Write the parks handoff',
          kind: 'write',
          prompt: 'Write a handoff for the parks director in at least two short paragraphs. Give the size (12,000 square feet, about 0.28 acre), say the plantings should be native, give the first-year care and say there will be a sign.',
          starter: 'Dear director,',
          tests: [
            { name: 'Between 80 and 180 words', words: [80, 180] },
            { name: 'At least two paragraphs', paragraphs: [2, 5] },
            { name: 'Gives the size', uses: '12,000|0\\.2[78]' },
            { name: 'Mentions native plants', uses: 'native', flags: 'i' },
            { name: 'Covers year 1 care', uses: 'first year|year 1|year one', flags: 'i' },
            { name: 'Mentions the sign', uses: 'sign', flags: 'i' },
          ],
          hints: [
            'Open with what and how big: 12,000 square feet, about 0.28 acre of native planting.',
            'Second paragraph: first-year care, such as mowing high and weeding by hand.',
            'Finish with the sign and when full bloom is expected.',
          ],
          solution: 'Dear director,\n\nHere is the plan for the strip beside the ball field. It measures 12,000 square feet, about 0.28 acre, and we will plant a mix of native flowers and grasses that local bees and butterflies already use.\n\nIn the first year the plants mostly grow roots. Please mow high a few times to stop weeds and weed by hand around the seedlings. Expect flowers in year 2 and full bloom by year 3. After that, mow once in late winter, a third at a time.\n\nI recommend a small sign explaining the planting is on purpose. I will check it monthly and send photos.',
          review: 'Look for the size, native plants, first-year care, the sign and a clear tone for a non-expert reader.',
          after: 'That is the kind of page a parks crew can pin up and follow.',
        },
      },
      {
        note: {
          prompt: 'Name two things you would look at on a site visit, and what each would change in your plan.',
          example: 'Sun hours, since shade needs different plants. The current turf, since it decides how I clear the ground.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Check the site first: sun, soil, current cover, use, rules, and call 811 before digging in the U.S.',
      'Use native plants from a regional supplier. Clearing the turf is the hardest step.',
      'Area = length × width ÷ 43,560 for acres. Seed needed = rate per acre × acres.',
      'A plan carries upkeep, a timeline and a sign. Year 2 slow bloom is normal for perennials.',
    ],
    words: [
      { term: 'native plant', means: 'A plant that grew in a region before people moved it around' },
      { term: 'turf', means: 'Mowed grass that covers a lawn or field edge' },
      { term: 'site check', means: 'Looking at sun, soil, uses and rules before planning a planting' },
      { term: 'establishment', means: 'The first years while a planting grows roots and fills in' },
    ],
    homework: {
      deed: 'Measure a lawn edge and write a one-page planting plan',
      how: '1. Pick a mowed strip near you (a yard edge, school ground, library lawn) and, if it is not yours, ask permission. 2. Measure length and width by pacing (a pace is about 2.5 feet) or with a tape. 3. Work out square feet and acres. 4. Fill in a site check: sun hours, soil, what grows now, who uses it. 5. Write a one-page plan: native plants, how to clear the turf, year 1 to 3 care, and a sign. Optionally email it to the owner.',
      link: 'https://www.xerces.org',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'sust201-13',
    title: 'Your project, step 1: plan the Living Plot',
    minutes: 13,
    goals: [
      'Choose a plot and write goals you can check',
      'Draw a map with sun, crops, flowers and room to rotate',
      'Set a small budget and the dates for the project',
    ],
    steps: [
      {
        say: "Now it is your turn. For four lessons you build one real thing: a Living Plot. Today is step one, the plan.",
        board: {
          title: 'Your Project · Lesson 13: Plan the plot',
          lines: [
            'The project: the Living Plot',
            'Step 1 (today): plan it',
            'Step 2: plant it. Step 3: scout and fix it',
            'Step 4: finish it and show it',
          ],
        },
      },
      { say: "A Living Plot is a small piece of ground, or a few pots, that you design and run as an ecosystem." },
      { say: "Then you write it up so someone else could repeat it." },
      { say: "It can be a garden bed, containers on a balcony, a community garden plot, a sunny window or a friend's yard with permission." },
      { say: "Bigger is not better. A small plot you finish beats a big one you abandon." },
      {
        say: 'Whatever its size, your plot must have these five things. They come straight from this class.',
        board: {
          title: 'What your plot must include',
          lines: [
            'One legume: beans, peas or clover',
            'One flower strip or pots for helpers: alyssum, dill',
            'Compost or mulch to feed the soil life',
            'A water dish with stones for pollinators',
            'A log to count pests, helpers and visitors',
          ],
        },
      },
      {
        check: {
          ask: 'Which plot is the best choice for a first Living Plot?',
          replies: ['Four pots on a sunny balcony you can water daily', 'A half acre you have never visited', 'A neighbor\'s yard, without asking'],
          right: 0,
          why: 'Choose a place you can reach often and have the right to use. A small, sunny, close plot gets finished. Never plant on land without permission.',
        },
      },
      { say: "Survey the site with the check from lesson 12: hours of sun, a water source, soil or potting mix, and what already lives there." },
      { say: "Write goals you can check. 'Make it healthy' cannot be checked. 'See at least five kinds of visitors on my flowers' can." },
      {
        say: 'Here is the difference.',
        board: {
          title: 'A goal you can check',
          lines: [
            'Weak: "have a nice eco garden"',
            'Strong: "grow three crops and one flower strip"',
            'Strong: "log visitors for 15 minutes each week"',
            'Strong: "finish with a one-page report"',
          ],
        },
      },
      { say: "Draw a map next. A rough top view on paper is enough: an arrow for north, the edges, the sunny and shady parts and what goes where." },
      {
        say: 'Use this checklist for the map.',
        board: {
          title: 'Map checklist',
          lines: [
            'A scale: one square equals one foot',
            'Tall crops on the north side (northern hemisphere)',
            'A legume next to a hungry crop',
            'Flowers within reach of every crop',
            'Space left for next year\'s rotation',
          ],
        },
      },
      {
        check: {
          ask: 'In the northern hemisphere, where should you put tall plants like pole beans or corn?',
          replies: ['On the south side, where they catch the sun', 'In the middle, shading everything', 'Along the north edge, so they do not shade the short plants'],
          right: 2,
          why: 'The sun sits in the south, so tall plants on the north side cast their shade away from the short ones. Check your own site, since buildings and trees can change this.',
        },
      },
      {
        solve: {
          title: 'How much of the bed is flowers?',
          prompt: 'Your bed is 4 ft by 8 ft. You plan a flower strip 1 ft wide along the 8 ft side. What percent of the bed is the strip?',
          answer: 25,
          unit: '%',
          hints: [
            'Find the whole bed first: 4 × 8.',
            'The bed is 32 sq ft and the strip is 1 × 8 = 8 sq ft.',
            'Divide 8 by 32 and multiply by 100.',
          ],
          solution: 'Bed = 4 × 8 = 32 sq ft. Strip = 1 × 8 = 8 sq ft. 8 ÷ 32 = 0.25, so the strip is 25% of the bed.',
          after: 'A quarter is generous. Choose a share you can manage and still have room for crops.',
        },
      },
      {
        solve: {
          title: 'The whole project budget',
          prompt: 'Seeds cost $12, three bags of compost cost $5 each, and one bag of mulch costs $6. The stones and dish are free. What is the total?',
          answer: 33,
          unit: 'dollars',
          hints: [
            'Compost is 3 bags times $5.',
            'Compost = $15.',
            'Add seeds, compost and mulch: 12 + 15 + 6.',
          ],
          solution: 'Compost = 3 × $5 = $15. Total = 12 + 15 + 6 = $33.',
          after: 'Under forty dollars. A project like this does not need big money.',
        },
      },
      { say: "Last, set dates. Find your last frost date from your local extension office and plant after it." },
      { say: "If the season is wrong, use a sunny window, or plan now and plant in spring." },
      {
        say: 'Put every date in your calendar today.',
        board: {
          title: 'Dates to set',
          lines: [
            'Plant day, after your last frost date',
            'One scouting day a week, same time of day',
            'Check-ins two and four weeks after planting',
            'A finish day for the report',
          ],
        },
      },
      {
        note: {
          prompt: 'Write your plot\'s goals in two or three sentences, each one something you can check later.',
          example: 'Grow bush beans, lettuce and a strip of alyssum in four pots. See five kinds of visitors. Keep a log for six weeks.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'A Living Plot is a small piece of ground or a few pots run as an ecosystem. Small and finished beats big and abandoned.',
      'It needs a legume, a flower strip for helpers, compost or mulch, a water dish and a log.',
      'Write goals you can check, draw a map with tall plants north, and leave room to rotate.',
      'Set a small budget and put the dates in your calendar, starting from your last frost date.',
    ],
    words: [
      { term: 'Living Plot', means: 'A small plot you design and run as an ecosystem for this project' },
      { term: 'last frost date', means: 'The average date of the final spring frost where you live' },
      { term: 'flower strip', means: 'A band of flowering plants that feeds pollinators and helpers' },
      { term: 'log', means: 'A dated record of what you did and what you saw' },
    ],
    homework: {
      deed: 'Choose your plot and write the plan: goals, map, budget, dates',
      how: '1. Choose a plot you can reach often and have the right to use. 2. Check sun hours, water source and soil or potting mix. 3. Write two or three goals you can check. 4. Draw a scaled top-view map with north, crops, legume, flower strip and the water dish. 5. Write a budget under $50 and your plant, scouting and finish dates. 6. Look up your last frost date from your local extension office (search for your state extension service). Keep the page; it is step 1 of your project.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'sust201-14',
    title: 'Your project, step 2: prepare and plant the plot',
    minutes: 14,
    goals: [
      'Prepare the soil gently and work out how much compost it needs',
      'Plant a legume, a crop and a flower strip at the right spacing',
      'Record a baseline before anything changes',
    ],
    steps: [
      {
        say: "Today you build it. Start with the soil, because soil life is the foundation of everything you learned in this class.",
        board: {
          title: 'Your Project · Lesson 14: Plant it',
          lines: [
            'Prepare the soil gently',
            'Plant to the seed packet',
            'Add the flower strip and the water dish',
            'Record the baseline',
          ],
        },
      },
      { say: "Do not dig when the soil is wet. Squeeze a handful. If it crumbles, it is ready. If it stays in a sticky ball, wait a few days." },
      { say: "Digging wet soil crushes the crumbs you learned to value, and it dries into hard clods." },
      {
        say: 'Here is the order of work.',
        board: {
          title: 'Preparing the plot',
          lines: [
            'Squeeze test: crumbles = ready, ball = too wet',
            'Pull weeds, or smother them with cardboard first',
            'Spread 1 to 2 inches of finished compost',
            'Loosen only as much as needed, keep layers in place',
            'Mulch after planting to hold water',
          ],
        },
      },
      {
        check: {
          ask: 'You squeeze a handful of soil and it stays in a sticky ball. What should you do?',
          replies: ['Dig it anyway, to dry it out', 'Wait a few days and test again', 'Add water, so it crumbles'],
          right: 1,
          why: 'A ball means the soil is too wet to work. Digging it destroys structure and leaves clods. A few dry days and the squeeze test again will tell you when to go.',
        },
      },
      { say: "Compost is sold by the cubic foot or the cubic yard. So you need the volume of the layer: area times depth." },
      {
        solve: {
          title: 'How much compost?',
          prompt: 'Your bed is 4 ft by 8 ft and you spread compost 2 inches deep. How many cubic feet of compost do you need? (Change inches to feet first.)',
          answer: 5.33,
          tolerance: 0.05,
          unit: 'cubic feet',
          hints: [
            'Area is 4 × 8 = 32 square feet.',
            '2 inches is 2 ÷ 12 of a foot.',
            '32 × 2 ÷ 12.',
          ],
          solution: 'Area = 32 sq ft. Depth = 2 ÷ 12 ft = 0.167 ft. Volume = 32 × 0.167 = 5.33 cubic feet, so you would buy six 1-cubic-foot bags.',
          after: 'Always round up when you buy bags. A little extra is easy to use.',
        },
      },
      { say: "If you grew seedlings indoors, harden them off. Put them outside a little longer each day for a week, so wind and sun do not shock them." },
      { say: "Plant to the seed packet. Depth is about twice the width of the seed, and spacing is printed on the back. Crowding invites disease." },
      {
        check: {
          ask: 'A bean seed is about half an inch wide. Using "twice the width of the seed," how deep do you plant it?',
          replies: ['About 1 inch', 'About half an inch', 'About 3 inches'],
          right: 0,
          why: 'Twice a half inch is 1 inch. Too shallow and the seed dries out or washes away. Too deep and the sprout runs out of energy before it reaches the light.',
        },
      },
      {
        say: 'This is the layout from your own map, in the ground.',
        board: {
          title: 'The plan in the ground',
          lines: [
            'Legume: bush beans, or peas in cool weather',
            'A hungry crop: lettuce, kale, tomato or basil',
            'Flowers: alyssum, dill, cilantro, calendula',
            'Flowers at the edges and between crops',
            'Water in, then mulch 2 inches deep',
          ],
        },
      },
      {
        solve: {
          title: 'How many plants in the row?',
          prompt: 'Your row is 8 ft long and the packet says to space the plants 12 inches apart. How many plants fit? (Count one plant for every 12 inches of row.)',
          answer: 8,
          unit: 'plants',
          hints: [
            'Change the row to inches: 8 × 12.',
            'The row is 96 inches.',
            'Divide by the spacing of 12 inches.',
          ],
          solution: '8 ft = 96 inches. 96 ÷ 12 = 8 plants.',
          after: 'Following the packet spacing gives each plant room and keeps air moving.',
        },
      },
      {
        lab: {
          title: 'Setting up a plot at the glasshouse',
          at: 2,
          intro: 'Come to the mist bed. Finn has a raised bed ready beside the seedling racks. Plant it as you will plant yours.',
          steps: [
            { do: 'Squeeze a handful of the bed\'s soil', see: 'It crumbles apart when poked, so it is ready to work. Finn says that if it had stayed in a ball, he would have waited a few days.' },
            { do: 'Spread compost with a rake', ask: 'Finn spreads it 2 inches deep and does not dig it in deeply. Why?', replies: ['To leave the soil\'s layers and life mostly in place', 'To keep birds from finding it', 'Because compost only works on top'], right: 0, why: 'Deep digging buries surface life and breaks the soil\'s layers. A light top layer feeds the soil life, and worms pull it down.' },
            { do: 'Plant seedlings 12 inches apart and flowers at the edge', see: 'Alyssum goes along the edge and dill between the lettuces. Finn says the helpers will find food before the pests arrive.' },
            { do: 'Water in, mulch and set the dish with stones', see: 'The mulch holds moisture. The dish has stones above the water so bees can drink without drowning. Finn adds that you refill it with fresh water every couple of days, so it never breeds mosquitoes.' },
            { do: 'Write the day\'s baseline in the log', ask: 'What belongs in the baseline?', replies: ['Only the planting date', 'Photos, a soil check and an insect count before anything changes', 'Nothing until it grows'], right: 1, why: 'A baseline is your starting point. Without it you cannot tell later whether the plot improved.' },
          ],
          record: 'In your own words: why did Finn leave the compost on top, and what would you do the same way?',
          after: 'That is your plan, set into the ground. Now do it in real life.',
        },
      },
      { say: "Water at the base of the plants in the morning, not on the leaves at night. Wet leaves overnight invite mold." },
      { say: "Last, take a baseline. Before you change anything else, record what is there." },
      { say: "That means photos from four sides, a soil check, and a fifteen-minute count of visitors and bugs." },
      {
        say: 'This is Day 0 of your log.',
        board: {
          title: 'Baseline: Day 0',
          lines: [
            'Photos from four sides, with the date',
            'Soil: crumbly or hard, worms or none',
            'A 15-minute count of visitors and bugs',
            'Weather and what you planted',
            'Next scouting day in your calendar',
          ],
        },
      },
      {
        explain: {
          ask: 'Explain in your own words why you record a baseline before you change the plot.',
          look: ['compare', 'start', 'before', 'improve', 'change', 'evidence'],
          model: 'A baseline is the starting point. Without it you cannot tell whether the plot got better, since you would not know what it was like before. It lets you compare later counts against the beginning.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Test with a squeeze before you dig. Wet soil crumbles into clods when worked.',
      'Compost volume = area × depth, with depth in feet. Round up when you buy bags.',
      'Plant to the packet: depth about twice the seed\'s width, spacing as printed, flowers at the edges, mulch after watering.',
      'Take a baseline on Day 0: photos, a soil check and a 15-minute count, before you change anything.',
    ],
    words: [
      { term: 'compost', means: 'Decayed plant and food waste that feeds soil life and builds organic matter' },
      { term: 'mulch', means: 'A covering on the soil that holds water, blocks weeds and feeds soil life' },
      { term: 'baseline', means: 'The record of how things are at the start, for later comparison' },
      { term: 'harden off', means: 'Getting indoor seedlings used to outdoor sun and wind over about a week' },
      { term: 'spacing', means: 'The distance between plants, as printed on the seed packet' },
    ],
    homework: {
      deed: 'Plant your Living Plot and record the Day 0 baseline',
      how: '1. Do the squeeze test; wait if it balls up. 2. Spread 1 to 2 inches of compost on the bed or fill your pots with potting mix. 3. Plant a legume, a crop and a flower strip, using your map and the seed packet spacing. If it is the wrong season, plant on a sunny windowsill (peas, basil, lettuce). 4. Water in, mulch, and set a shallow dish with stones, refilled with fresh water every couple of days. 5. Photograph from four sides, check the soil, count visitors and bugs for 15 minutes, and write all of it in your log with the date. Call 811 before any deep digging (U.S.).',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'sust201-15',
    title: 'Your project, step 3: scout, compare and improve',
    minutes: 13,
    goals: [
      'Scout your plot on a schedule and record the numbers',
      'Compare the numbers with your baseline and find the weak link',
      'Make one change and say how you will test it',
    ],
    steps: [
      {
        say: "Two or more weeks have passed since you planted. A log lets you fix what needs fixing, instead of guessing.",
        board: {
          title: 'Your Project · Lesson 15: Check and improve',
          lines: [
            'Scout the same way every time',
            'Compare with your Day 0 baseline',
            'Find the weak link',
            'Change one thing and write what you expect',
          ],
        },
      },
      { say: "Scout the same way each time: same day, same time of day, same walk." },
      { say: "Insects are more active in warm hours, so counts taken at noon and at dusk will not match." },
      {
        say: 'Here is the weekly record. It is the scouting sheet from unit 2, with the plot\'s own parts added.',
        board: {
          title: 'Weekly scouting record',
          lines: [
            'Date, time of day and weather',
            'Pests: count per plant on five plants',
            'Helpers and visitors in 15 minutes',
            'Leaf damage: the share of leaf eaten, by eye',
            'Photos from the same four sides',
          ],
        },
      },
      {
        check: {
          ask: 'Why scout at the same time of day each week?',
          replies: ['It makes the counts easier to compare, since insect activity changes through the day', 'Insects only live in the morning', 'It does not matter at all'],
          right: 0,
          why: 'Insects are more active when it is warm and sunny. If you count at different hours your numbers will jump for reasons that have nothing to do with the plot.',
        },
      },
      { say: "Plants can lose some leaf and still crop well, especially fruiting crops like beans. Judge damage against your threshold and what you plan to harvest." },
      {
        solve: {
          title: 'This week\'s average',
          prompt: 'In week 3 you counted aphids on five plants: 6, 8, 5, 9 and 7. What is the average aphids per plant?',
          answer: 7,
          unit: 'aphids per plant',
          hints: [
            'Add the five counts.',
            '6 + 8 + 5 + 9 + 7 = 35.',
            'Divide by 5 plants.',
          ],
          solution: 'Sum = 6 + 8 + 5 + 9 + 7 = 35. Average = 35 ÷ 5 = 7 aphids per plant.',
          after: 'Now compare it with week 1.',
        },
      },
      {
        solve: {
          title: 'How much did it rise?',
          prompt: 'In week 1 the average was 3 aphids per plant. In week 3 it was 7. By what percent did it increase? (Round to the nearest whole percent.)',
          answer: 133,
          tolerance: 1,
          unit: '%',
          hints: [
            'Find the change first: 7 − 3.',
            'The rise is 4 aphids.',
            'Divide the rise by the starting figure of 3 and multiply by 100.',
          ],
          solution: 'Change = 7 − 3 = 4. Percent increase = 4 ÷ 3 × 100 = 133%.',
          after: 'A big percent from a small start. Context matters, so look at what the helpers are doing.',
        },
      },
      { say: "A rise is a signal, not a verdict. Look for helpers. If ladybug larvae and mummies are rising too, wait. If helpers are absent, ask why." },
      {
        say: 'Use this table to find the weak link.',
        board: {
          title: 'Finding the weak link',
          lines: [
            'Pests up, helpers few: add flowers and shelter',
            'Plants small and pale: check water first, then fertility',
            'Soil crusts or floods: more mulch and compost',
            'Few visitors on the flowers: add bloom and water',
            'Change one thing at a time',
          ],
        },
      },
      {
        check: {
          ask: 'Your bean plants are small and pale. What do you check first?',
          replies: ['Spray for insects', 'Whether the soil is too dry or too wet, before anything else', 'Dig the plants up'],
          right: 1,
          why: 'Water is a common cause of small, pale plants and the easiest to fix. Check moisture first, then fertility and then pests, before changing anything big.',
        },
      },
      { say: "Change one thing at a time. If you add flowers, water and compost all at once, you will never know what worked." },
      { say: "Pick the likeliest weak link and make one change." },
      { say: "If you miss a week, write the gap in the log. An honest gap is better than a number you guessed." },
      { say: "Also redo the soil check. Squeeze, count worms, and if you like, slake a crumb from the plot against one from outside it." },
      {
        say: 'Write the change down before you make it. This is how real trials are run.',
        board: {
          title: 'An improvement note',
          lines: [
            'Problem: what the record shows, with numbers',
            'Likely cause, in your best guess',
            'One change, with the date',
            'What I expect to see in two weeks',
            'How I will count it',
          ],
        },
      },
      {
        code: {
          title: 'Write an improvement note',
          kind: 'write',
          prompt: 'Write an improvement note for your plot or the example: aphids rose from 3 to 7 per plant with no ladybugs. Say the problem with numbers, the likely cause, one change, what you expect to see, and when you will count again.',
          starter: 'Problem:',
          tests: [
            { name: 'Between 50 and 140 words', words: [50, 140] },
            { name: 'Uses a number from the record', uses: '\\d' },
            { name: 'Gives a likely cause', uses: 'because|likely|cause|probably|maybe', flags: 'i' },
            { name: 'Says what you expect to see', uses: 'expect|should|hope to see|predict', flags: 'i' },
            { name: 'Names a time to count again', uses: 'week|days', flags: 'i' },
          ],
          hints: [
            'State the problem with the numbers: aphids from 3 to 7 per plant, no helpers seen.',
            'Give one likely cause, such as too few flowers for helpers, and one change, such as adding alyssum.',
            'Say what you expect in two weeks and how you will count it.',
          ],
          solution: 'Problem: aphids rose from 3 to 7 per plant in two weeks, and I saw no ladybugs or mummies.\n\nLikely cause: there are too few flowers near the beans for helpers to feed on.\n\nOne change: on Saturday I will add a pot of alyssum beside the bed and change nothing else.\n\nI expect to see ladybug larvae or mummies within two weeks, and aphids at or below 7 per plant. I will count the same five plants again on the same day.',
          review: 'Look for numbers, one likely cause, exactly one change, an expectation and a time to count again.',
          after: 'Now you can learn from it, whichever way it goes.',
        },
      },
      {
        explain: {
          ask: 'Explain in your own words why you change only one thing at a time in your plot.',
          look: ['know', 'worked', 'one', 'cause', 'test', 'compare'],
          model: 'If I change several things at once, I cannot tell which one made the difference. Changing one thing, and writing down what I expect, lets me test it and learn what actually worked.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Scout the same way each time: same day, time of day and walk, with five plants counted and the same four photos.',
      'Compare each week with your baseline. A rise is a signal, not a verdict: check the helpers.',
      'Use the weak-link table: water first, then fertility, then habitat, then pests.',
      'Change one thing at a time and write down what you expect before you see the result.',
    ],
    words: [
      { term: 'weak link', means: 'The part of a system that is limiting the whole' },
      { term: 'percent change', means: 'The change divided by the starting figure, times 100' },
      { term: 'trial', means: 'A test of one change, with a record of the result' },
      { term: 'leaf damage', means: 'The share of a leaf that has been eaten, estimated by eye' },
    ],
    homework: {
      deed: 'Scout your plot, compare with Day 0 and make one change',
      how: '1. At least two weeks after planting, scout at the same time of day as your Day 0 count. 2. Count pests on five plants, helpers and visitors for 15 minutes, estimate leaf damage and take the same four photos. 3. Do a soil check: squeeze, worms, smell. 4. Compare with your Day 0 numbers in a small table. 5. Write an improvement note (problem, cause, one change, expectation, when to count) and make the change. If the plot is doing well, change nothing and write why.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'sust201-16',
    title: 'Your project, step 4: finish it and show it',
    minutes: 13,
    goals: [
      'Write a one-page report with your own numbers',
      'Turn the project into a résumé line and a one-minute interview story',
      'Choose what to learn next',
    ],
    steps: [
      {
        say: "You have a plot, a baseline, a record and one change tested. Today you turn it into something that a person who was not there can read in two minutes.",
        board: {
          title: 'Your Project · Lesson 16: Finish and show it',
          lines: [
            'A one-page report',
            'A résumé line with a real number',
            'A one-minute interview story',
            'What to learn next',
          ],
        },
      },
      {
        say: 'The report follows the shape of the project.',
        board: {
          title: 'The one-page report',
          lines: [
            'Title, place and dates',
            'Goal in one sentence',
            'Design: the map photo, what you planted and why',
            'Results: your counts, before and after',
            'What I would change next time',
          ],
        },
      },
      { say: "Use your numbers. 'Visitors rose from 4 to 11 in fifteen minutes' beats 'lots of bees came.'" },
      { say: "If a number did not improve, say so, and say what you think happened." },
      {
        check: {
          ask: 'Which sentence is strongest in a project report?',
          replies: ['It went great and everything grew', 'Nature did its thing', 'Aphids fell from 7 to 2 per plant after I added alyssum, and ladybug larvae appeared'],
          right: 2,
          why: 'It gives numbers, a change and what followed. The others are claims with nothing to check. Keep your claim modest: say what you saw, not that it proves a cause.',
        },
      },
      { say: "Be careful with claims. One small plot over a few weeks cannot prove that the flowers caused the change." },
      { say: "Say what you saw, and call your explanation a guess." },
      {
        solve: {
          title: 'Percent drop',
          prompt: 'Aphids fell from 7 per plant to 2 per plant. By what percent did they drop? (Round to one decimal place.)',
          answer: 71.4,
          tolerance: 0.5,
          unit: '%',
          hints: [
            'Find the drop first: 7 − 2.',
            'The drop is 5.',
            'Divide 5 by the starting 7 and multiply by 100.',
          ],
          solution: 'Drop = 7 − 2 = 5. Percent drop = 5 ÷ 7 × 100 = 71.4%.',
          after: 'Report it with the raw numbers too, so a reader can check you.',
        },
      },
      { say: "Now the résumé. Employers in farming, landscaping, parks, nurseries and nonprofits like hands-on work with real numbers. Start each line with a verb." },
      {
        say: 'Here are examples. Use your own numbers, never invented ones.',
        board: {
          title: 'Résumé lines',
          lines: [
            'Designed and planted a 32 sq ft pollinator vegetable plot',
            'Logged weekly pest and helper counts for six weeks',
            'Logged aphids falling from 7 to 2 after adding flowers',
            'Wrote a one-page report with a map and results',
          ],
        },
      },
      {
        check: {
          ask: 'Which is the best résumé line for the project?',
          replies: ['Interested in gardens', 'Logged weekly pest and helper counts on a 32 sq ft plot for six weeks', 'Responsible for nature', 'Gardening expert'],
          right: 1,
          why: 'It starts with a verb, says what you did, how big and how long. Claims like expert or responsible for nature cannot be checked, so they carry no weight.',
        },
      },
      { say: "In an interview, tell the story in four beats: the problem, what you did, what happened, what you learned. About a minute." },
      {
        say: 'Practice it out loud once or twice.',
        board: {
          title: 'A 60-second story',
          lines: [
            'Problem: why I started',
            'Action: what I designed and did',
            'Result: one number',
            'Lesson: what I would change',
          ],
        },
      },
      {
        code: {
          title: 'Write your project summary',
          kind: 'write',
          prompt: 'Write four to six sentences about your plot, or the example plot: the problem, what you did, a result with a number and what you learned or would change.',
          starter: 'I',
          tests: [
            { name: 'Between 50 and 130 words', words: [50, 130] },
            { name: 'Four to seven sentences', sentences: [4, 7] },
            { name: 'Includes a number', uses: '\\d' },
            { name: 'Says what you learned or would change', uses: 'learn|next time|would change|would do', flags: 'i' },
          ],
          hints: [
            'Start with the problem: aphids, or too few visitors, in a small plot.',
            'Say what you did, such as a flower strip and a water dish, and give a number from your log.',
            'End with what you learned or what you would change next time.',
          ],
          solution: 'I wanted to see whether a small garden bed could support helpful insects. I planted a 4 by 8 foot plot with beans, lettuce and a strip of alyssum and dill, and set out a water dish with stones. I counted pests and visitors each week for six weeks. Aphids fell from 7 per plant to 2, and visitors on the flowers rose from 4 to 11 in fifteen minutes. I cannot prove the flowers caused it, but it fits what we learned. Next time I would add a second flower strip earlier.',
          review: 'Look for a clear problem, an action, a number from the log, a modest claim and one thing learned.',
          after: 'That is your story. Say it out loud until it takes about a minute.',
        },
      },
      { say: "Keep it all. Put the report, the map and the photos in one folder, or in a simple online portfolio, and print a copy." },
      { say: "A second season with a rotation is an even better story." },
      {
        say: 'Where to go next, all of it free.',
        board: {
          title: 'Where next',
          lines: [
            'Local extension office: classes, Master Gardener programs',
            'SARE: free guides on soil and cover crops',
            'Xerces Society: pollinator and helper habitat guides',
            'ATTRA: free sustainable farming guides',
            'A volunteer day at a local farm or community garden',
          ],
        },
      },
      {
        note: {
          prompt: 'Name one thing you would change in your plot next season, and one thing you would keep exactly as it is.',
          example: 'Change: plant the flowers two weeks earlier. Keep: the same five-plant counting walk each week.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'A one-page report has the goal, the design, the results with your counts, and what you would change.',
      'Use real numbers, and keep claims modest: one small plot shows what happened, not what caused it.',
      'A résumé line starts with a verb and states what you did, how big and how long.',
      'Tell the story in four beats: problem, action, result, lesson. Then keep everything and plan a second season.',
    ],
    words: [
      { term: 'portfolio', means: 'A folder or page of your work that you can show to others' },
      { term: 'résumé', means: 'A one-page summary of your work, skills and experience' },
      { term: 'percent drop', means: 'The decrease divided by the starting figure, times 100' },
      { term: 'extension office', means: 'A local university-linked office that gives free farming and gardening help' },
    ],
    homework: {
      deed: 'Finish your Living Plot report, résumé line and one-minute story',
      how: '1. Write a one-page report: title, dates, goal, map photo, what you planted, your before and after counts, what you would change. 2. Write one résumé bullet that starts with a verb and has a real number. 3. Write your four-beat story and say it aloud once, timing it. 4. Put the report, map and photos in one folder (and online if you like). 5. Show it to one person and ask what was unclear. 6. Write down your next step from the Where next board.',
      link: 'https://www.sare.org',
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
  {
    ask: 'A field gets 5 tons of manure per acre. The test says 14 lb total N per ton, and 40% is available in year one. How much N is available per acre?',
    replies: ['70 lb', '28 lb', '35 lb', '14 lb'],
    right: 1,
    why: 'Total N is 5 × 14 = 70 lb. Only 40% is available this year: 70 × 0.4 = 28 lb. Counting all 70 would overstate what the crop can use.',
  },
  {
    ask: 'A crop removes 105 lb of N per acre and 150 lb of N was applied. What is the nitrogen use efficiency?',
    replies: ['143%', '45%', '70%', '105%'],
    right: 2,
    why: 'NUE = removed ÷ applied × 100 = 105 ÷ 150 × 100 = 70%. A figure over 100% would mean you divided the wrong way round.',
  },
  {
    ask: 'Ten fair stops average 6 aphids per leaf against a threshold of 10, and ladybug larvae are present. What is the best step?',
    replies: ['Spray today', 'Pull the plants', 'Stop scouting', 'Record it and scout again in a few days'],
    right: 3,
    why: 'Six is under the threshold and helpers are working. Writing it down and scouting again shows the trend, and avoids killing the helpers with a spray.',
  },
  {
    ask: 'A soil has 4% organic matter. Using the rule of thumb of about 20 lb N per acre a year for each 1%, how much N might it release a year?',
    replies: ['20 lb', '40 lb', '80 lb', '160 lb'],
    right: 2,
    why: '4 × 20 = 80 lb of N per acre per year. It is only a rule of thumb, and depends on warmth, moisture and the crop.',
  },
  {
    ask: 'A dry crumb of soil dropped in water collapses into silt within seconds. What does this suggest?',
    replies: ['Its aggregates are weak, so crusting and runoff are likely', 'The soil is full of fungal threads', 'It has plenty of nitrogen', 'It is well protected from erosion'],
    right: 0,
    why: 'Strong crumbs, glued by roots, fungi and organic matter, hold in water. A crumb that melts has weak glue and will seal the surface in heavy rain.',
  },
  {
    ask: 'Sole crop A yields 80 bu and sole crop B yields 30 bu. In a mix, A yields 60 bu and B yields 18 bu. What is the LER?',
    replies: ['1.35', '1.05', '0.78', '1.50'],
    right: 0,
    why: 'A: 60 ÷ 80 = 0.75. B: 18 ÷ 30 = 0.60. LER = 0.75 + 0.60 = 1.35, so the mix uses land 35% better, before counting labor.',
  },
  {
    ask: 'A pesticide label gives an REI of 12 hours. It is sprayed at 6 PM on Monday. When may workers normally re-enter the field?',
    replies: ['6 PM Monday', '6 AM Tuesday', '6 PM Tuesday', 'As soon as it looks dry'],
    right: 1,
    why: 'The restricted-entry interval is the time no one may re-enter after a spray. Twelve hours after 6 PM Monday is 6 AM Tuesday. The label is the law.',
  },
  {
    ask: 'A bed needs 69 lb of N and the fertilizer is 46-0-0. How many pounds of fertilizer is that?',
    replies: ['150 lb', '32 lb', '69 lb', '300 lb'],
    right: 0,
    why: 'Product lb = nutrient lb ÷ percent = 69 ÷ 0.46 = 150 lb. Dividing by the percent, not multiplying, is the step people most often get wrong.',
  },
  {
    ask: 'A farmer wants NRCS cost-share for a cover crop. What should she do first?',
    replies: ['Plant first and apply afterward', 'Wait for a letter in the mail', 'Ask the seed company to apply for her', 'Contact the local NRCS office or conservation district before planting'],
    right: 3,
    why: 'Most programs need an application and approval before the work starts. The local NRCS office or conservation district gives current rules and deadlines.',
  },
  {
    ask: 'You add a flower strip, a water dish and compost in one week, and aphids fall. What can you honestly say?',
    replies: ['The flowers worked best', 'The compost did it', 'You cannot tell which change helped, so change one thing at a time', 'The water dish did it'],
    right: 2,
    why: 'With three changes at once, any of them, or none, may have caused the drop. Changing one thing at a time, and writing down what you expect, is how you learn what works.',
  },
];
