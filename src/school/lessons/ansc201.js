// ANSC 201 — Animal Nutrition & Feeding. Professor Tobias Brannock, the Calving Stalls
// (the Great Barn, Greenmantle). The six classes of nutrients and dry matter, the
// rumen and how to feed cattle and sheep, pigs and poultry and feed efficiency, and
// balancing a ration step by step. Its stations: 0 the demonstration table (a rumen
// sample, a ration to mix), 1 the stalls (Dessa), 2 the feed bench (Lorne: hay, grain,
// soybean meal, minerals, a feed tag). Anatomy is AG 104, breeding ANSC 202, health
// ANSC 301, production systems ANSC 302. The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'ansc201-1',
    title: 'Nutrients and what animals need',
    minutes: 13,
    goals: [
      'Name the six classes of nutrients and say what each one does',
      'Explain dry matter and why feeds are compared on it',
      'Find the crude protein of a feed from its nitrogen',
    ],
    steps: [
      {
        say: "Welcome back to the Calving Stalls. Feed is the biggest bill on any livestock farm, so this term we learn to spend it well. First: what is in feed?",
        board: {
          title: 'ANSC 201 · Lesson 1: Nutrients',
          lines: [
            'Six classes of nutrients',
            'Water · carbohydrates · fats · proteins',
            'Vitamins · minerals',
            'Dry matter, and crude protein',
          ],
        },
      },
      { say: 'Every animal on a farm needs the same six things. What changes between a cow, a pig and a hen is how much, and from what.' },
      {
        say: 'Water is the first and most important. An animal can live weeks without food but only days without water.',
        board: {
          title: 'The six classes of nutrients',
          lines: [
            '1. Water: most of the body, needed for everything',
            '2. Carbohydrates: sugar, starch and fiber; main energy',
            '3. Fats: concentrated energy',
            '4. Proteins: amino acids; build muscle, milk, eggs',
            '5. Vitamins   6. Minerals: small amounts, big jobs',
          ],
        },
      },
      { say: 'A lactating dairy cow can drink 30 gallons of water a day or more. If her water is dirty or frozen, her milk falls off long before her feed does.' },
      { say: 'Carbohydrates are the main energy source. Sugar and starch are quick fuel. Fiber, the tough walls of plants, is slow fuel few animals can use.' },
      { say: 'Fat carries about two and a quarter times the energy of the same weight of starch. A little fat in feed raises its energy fast.' },
      { say: 'Protein is built from amino acids. Animals need it to grow muscle, make milk and lay eggs. Pigs and hens need certain amino acids in the feed.' },
      {
        check: {
          ask: 'A calf gets plenty of corn but too little protein. What will you most likely see?',
          replies: ['Slow growth, even with plenty of energy', 'Fast growth, since corn is enough', 'No change at all'],
          right: 0,
          why: 'Muscle and bone are built from protein. Energy keeps the animal going, but without enough protein it cannot grow well.',
        },
      },
      { say: 'Vitamins are the small helpers. A, D, E and K dissolve in fat. The B vitamins and C dissolve in water. Rumen microbes make the B vitamins for a cow.' },
      {
        say: 'Minerals fall in two groups. Macro minerals are needed in larger amounts, trace minerals in tiny ones, but both are essential.',
        board: {
          title: 'Minerals',
          lines: [
            'Macro: calcium, phosphorus, magnesium, potassium, sodium, sulfur',
            'Trace: zinc, copper, selenium, iodine, cobalt, iron',
            'Calcium and phosphorus: bones, milk, eggshell',
            'Salt: sodium and chloride; keeps animals eating and drinking',
          ],
        },
      },
      { say: 'More is not always better. Sheep are very sensitive to copper, and cattle feed can poison them. Feed the right mix to the right species.' },
      {
        lab: {
          title: 'Reading the feed bench',
          at: 2,
          intro: 'Come over to the feed bench. Lorne has hay, corn, soybean meal and a mineral tub. We will sort what each one is for.',
          steps: [
            {
              do: 'Pinch some of the hay',
              see: 'It is dry, stemmy and tough. This is mostly fiber, a carbohydrate. A cow can turn it into energy only with the help of rumen microbes.',
            },
            {
              do: 'Scoop up the corn',
              see: 'Yellow kernels, heavy in the hand. Most of the kernel is starch, a quick energy source, with some fat. Lorne calls corn the farm\'s energy feed.',
            },
            {
              do: 'Open the soybean meal',
              ask: 'This pale meal has about 44 percent protein by weight. What is it mainly for?',
              replies: ['Adding water', 'Adding fiber', 'Adding protein to a ration'],
              right: 2,
              why: 'Soybean meal is a protein supplement. Corn is low in protein, so the two are often mixed to make a feed with enough of both.',
            },
            {
              do: 'Look at the mineral tub',
              ask: 'Animals eat only a little of this each day. Why is it still needed?',
              replies: ['It makes the feed taste worse', 'Tiny amounts of minerals do big jobs in bones, blood and milk', 'It replaces the need for water'],
              right: 1,
              why: 'Minerals are needed in small amounts, but without them animals get sick or grow poorly. Pasture and grain are often short in some.',
            },
          ],
          record: 'In your own words: name the feed at the bench that mainly supplies energy, protein, fiber and minerals.',
          after: 'Hay for fiber, corn for energy, soybean meal for protein, tub for minerals. Four feeds, four jobs.',
        },
      },
      {
        say: 'Feeds are mixtures of water and everything else. The part left after you dry out the water is called dry matter, and that is where the nutrients are.',
        board: {
          title: 'Dry matter (DM)',
          lines: [
            'Dry matter = what is left after the water is removed',
            'Hay: about 90% DM · corn silage: about 35% DM',
            '100 lb of silage as fed holds 35 lb of DM',
            'Compare feeds on a dry matter basis',
          ],
        },
      },
      { say: 'Why does it matter? A wet feed like silage looks like a lot, but much of the weight is water. You compare feeds by what is in the dry matter.' },
      {
        say: 'Now a number a feed lab reports: crude protein. Labs measure nitrogen, because protein is about 16 percent nitrogen, and then multiply by 6.25.',
        board: {
          title: 'Crude protein from nitrogen',
          lines: [
            'Protein is about 16% nitrogen',
            '100 ÷ 16 = 6.25',
            'crude protein = % nitrogen × 6.25',
            'Example: 2.4% N × 6.25 = 15% crude protein',
          ],
        },
      },
      {
        solve: {
          title: 'Crude protein of a feed',
          prompt: 'A feed lab finds 3.2% nitrogen in a sample of alfalfa hay. Crude protein is the percent nitrogen times 6.25. What is the crude protein, in percent?',
          answer: 20,
          tolerance: 0.1,
          unit: '% crude protein',
          hints: [
            'Use the rule from the board: multiply the percent nitrogen by 6.25.',
            '3.2 × 6.25 = ? Think of 3 × 6.25 = 18.75, and add 0.2 × 6.25.',
          ],
          solution: 'Crude protein = 3.2 × 6.25 = 20.0%. Alfalfa is a protein-rich legume hay, and 20 percent is on the rich side for hay.',
          after: 'Twenty percent. That is why alfalfa is called a protein hay.',
        },
      },
      {
        check: {
          ask: '200 lb of corn silage is 35% dry matter. How many pounds of dry matter is that?',
          replies: ['35 lb', '130 lb', '165 lb', '70 lb'],
          right: 3,
          why: '200 × 0.35 = 70 lb of dry matter. The other 130 lb is water. Always multiply by the DM fraction to get dry matter.',
        },
      },
      {
        note: {
          prompt: 'Write the six nutrient classes from memory, with one feed or food example for each.',
          example: 'Energy: corn. Protein: soybean meal. Minerals: a salt block.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Six classes of nutrients: water, carbohydrates, fats, proteins, vitamins and minerals.',
      'Carbohydrates and fats supply energy; protein builds muscle, milk and eggs; minerals and vitamins do small but essential jobs.',
      'Dry matter is what is left after the water. Compare feeds on a dry matter basis.',
      'Crude protein = % nitrogen × 6.25.',
    ],
    words: [
      { term: 'nutrient', means: 'a substance in feed that an animal needs for life, growth or production' },
      { term: 'amino acid', means: 'a building block of protein' },
      { term: 'macro mineral', means: 'a mineral needed in larger amounts, such as calcium or phosphorus' },
      { term: 'trace mineral', means: 'a mineral needed in tiny amounts, such as zinc or selenium' },
      { term: 'dry matter', means: 'what remains of a feed after its water is removed' },
      { term: 'crude protein', means: 'percent nitrogen in a feed times 6.25' },
    ],
    homework: {
      deed: 'Read a feed tag and list its guaranteed analysis',
      how: 'Find a feed tag from a farm store: a bag of horse, chicken, dog or livestock feed, in the store or on a company website. Write down the species, the crude protein, fat, fiber and any minerals. Note which are "min" and which "max".',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'ansc201-2',
    title: 'Ruminant digestion: feeding cattle and sheep',
    minutes: 13,
    goals: [
      'Explain what rumen microbes do and what they give the cow',
      'Describe how to avoid acidosis and bloat when feeding cattle',
      'Work out how much feed as fed supplies a given dry matter intake',
    ],
    steps: [
      {
        say: "The cow doesn't really digest grass. Billions of microbes in her rumen do, and she eats the results. Feeding a cow means feeding the microbes first.",
        board: {
          title: 'ANSC 201 · Lesson 2: Feeding ruminants',
          lines: [
            'The rumen: a fermenting vat of microbes',
            'What the microbes make: energy, protein, vitamins',
            'What upsets them: too much grain, sudden change',
            'Dry matter intake',
          ],
        },
      },
      { say: 'You met the four compartments last time. Today is about what actually happens in the biggest one, and how feeding changes it.' },
      {
        say: 'Rumen microbes ferment fiber and starch and release acids called volatile fatty acids. The cow absorbs them through the rumen wall as her main energy.',
        board: {
          title: 'Microbes feed the cow',
          lines: [
            'Feed: fiber and starch',
            'Microbes ferment it into volatile fatty acids (VFAs)',
            'Acetate · propionate · butyrate',
            'VFAs: most of a ruminant\'s energy',
            'Microbes also make protein and B vitamins',
          ],
        },
      },
      { say: 'The microbes grow and pass down the gut, where the cow digests them. So the cow gets protein from the microbes as well as from her feed.' },
      { say: 'Ruminants can even use non-protein nitrogen, like urea, because microbes turn it into protein. Too much is poisonous, so it is mixed with care.' },
      {
        say: 'To keep microbes happy, the rumen needs fiber. Chewing makes saliva, which buffers the acid the microbes make.',
        board: {
          title: 'A healthy rumen',
          lines: [
            'Normal rumen pH: about 6.0 to 6.8',
            'Fiber makes the cow chew; chewing makes saliva',
            'Saliva buffers the acid',
            'Little fiber, much grain: acid builds up',
            'Low pH: acidosis, off feed, sore feet, sick cows',
          ],
        },
      },
      {
        lab: {
          title: 'A look inside the rumen',
          at: 0,
          intro: 'Come to the demonstration table. A teaching-herd cow has a rumen port, and Dessa drew a small sample for us. Handle it with gloves.',
          steps: [
            {
              do: 'Look and smell the sample',
              see: 'It is greenish brown, with bits of chewed hay floating in it, and has a strong, sour-grassy smell. It looks messy, but it is what a healthy rumen looks like.',
            },
            {
              do: 'Dip a pH strip',
              ask: 'The strip reads about 6.5. What does that tell you?',
              replies: ['The rumen is dangerously acidic', 'The rumen is too basic', 'A normal, healthy rumen'],
              right: 2,
              why: 'Healthy rumen pH runs about 6.0 to 6.8. Below about 5.5 means trouble, and cows start to go off feed.',
            },
            {
              do: 'Look at a drop under the microscope',
              see: 'The drop is swarming. Tiny bacteria by the million and larger protozoa swim through the field. Every one of them is working on the cow\'s feed.',
            },
            {
              do: 'Add a spoon of ground corn',
              see: 'Dessa keeps it warm for an hour. The strip drifts down toward 5.5, then lower. Starch ferments fast, and with no saliva here nothing buffers the acid.',
            },
            {
              do: 'Think about a barn accident',
              ask: 'A cow breaks into the grain bin and eats all she can. What is the danger?',
              replies: ['None, since grain is good for her', 'Acidosis, because acid builds up faster than she can buffer it', 'She will not be able to digest anything for a year'],
              right: 1,
              why: 'A sudden large dose of starch drops rumen pH. Severe acidosis can kill a cow, and mild cases still hurt her feed intake and health.',
            },
          ],
          record: 'In your own words: why do you change a cow\'s feed slowly, over about two weeks?',
          after: 'The microbes take days to adjust. Feed changes should go slowly.',
        },
      },
      { say: 'That is the rule: change feeds gradually, over about two to three weeks. It gives the microbes time to shift to the new diet.' },
      {
        check: {
          ask: 'A rancher moves cattle from hay to a high-grain finishing diet in one day. What is the main risk?',
          replies: ['Acidosis', 'Dehydration only', 'Too much protein'],
          right: 0,
          why: 'A sudden jump in starch lowers rumen pH. Feedlots step cattle up over several weeks, adding grain a little at a time.',
        },
      },
      { say: 'Bloat is the other danger. Fresh, wet legumes like alfalfa and clover can trap gas in a foam in the rumen. The cow swells on her left side.' },
      { say: 'Bloat can kill within hours. Prevention is simple: do not turn hungry cattle out on lush legume pasture, and introduce them gradually.' },
      {
        check: {
          ask: 'Which pasture is most likely to cause bloat in hungry cattle?',
          replies: ['Dry, mature grass', 'Short winter stubble', 'Lush, wet clover or alfalfa'],
          right: 2,
          why: 'Fresh legumes ferment into a stable foam that traps gas in the rumen. Dry grass and stubble are low risk, and cattle used to legumes are safer.',
        },
      },
      {
        say: 'Now how much does a cow eat? It is counted in dry matter, as a share of her body weight.',
        board: {
          title: 'Dry matter intake (DMI)',
          lines: [
            'A beef cow eats about 2 to 3% of body weight in DM',
            'We will use 2.5%',
            'Steer 1,000 lb: 1,000 × 0.025 = 25 lb DM',
            'Hay is 90% DM: 25 ÷ 0.90 = 27.8 lb as fed',
            'Divide by DM to go from DM to as fed',
          ],
        },
      },
      {
        solve: {
          title: 'How much hay?',
          prompt: 'A 1,200 lb beef cow eats 2.5% of her body weight in dry matter. Her hay is 90% dry matter. How many pounds of hay as fed does she need a day? Round to one decimal.',
          answer: 33.3,
          tolerance: 0.2,
          unit: 'lb of hay as fed',
          hints: [
            'First find her dry matter: 1,200 × 0.025.',
            'That is 30 lb of DM. Hay is only 90% DM, so divide 30 by 0.90.',
          ],
          solution: '1,200 × 0.025 = 30 lb of dry matter. Hay is 90% DM, so 30 ÷ 0.90 = 33.3 lb of hay as fed per day.',
          after: 'About 33 pounds of hay a day, so a month of it is half a ton for one cow.',
        },
      },
      { say: 'Hay is not all alike. Labs report crude protein and two fibers: NDF, which limits how much she can eat, and ADF, which shows digestibility.' },
      { say: 'Higher ADF means lower digestibility. Young, leafy hay cut early has less fiber and more protein than old, stemmy hay cut late.' },
      { say: 'Calves start differently. A newborn drinks milk, which bypasses the rumen. Dry grain and clean hay make the rumen grow, and then she can wean.' },
      {
        explain: {
          ask: 'In your own words: why does a ruminant need fiber, and what goes wrong if she gets too little?',
          look: ['fiber', 'saliva', 'pH', 'acidosis'],
          model: 'Fiber makes a cow chew, and chewing makes saliva that buffers the acid the microbes produce. With too little fiber and too much grain, rumen pH drops, which is acidosis, and the cow goes off feed and gets sick.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Rumen microbes ferment feed into volatile fatty acids, her main energy, and make protein and B vitamins.',
      'A healthy rumen pH is about 6.0 to 6.8; too much grain too fast causes acidosis.',
      'Change diets slowly over two to three weeks, and watch for bloat on lush legume pasture.',
      'Dry matter intake is a percent of body weight; divide by the feed\'s DM to find pounds as fed.',
    ],
    words: [
      { term: 'volatile fatty acids', means: 'acids made when rumen microbes ferment feed; the ruminant\'s main energy' },
      { term: 'acidosis', means: 'a drop in rumen pH from too much starch, making cows sick' },
      { term: 'bloat', means: 'swelling of the rumen from trapped gas, often from lush legumes' },
      { term: 'dry matter intake', means: 'pounds of dry matter an animal eats per day' },
      { term: 'as fed', means: 'the weight of a feed with its water included' },
      { term: 'NDF', means: 'neutral detergent fiber: the measure of fiber that limits how much a cow can eat' },
      { term: 'ADF', means: 'acid detergent fiber: higher numbers mean less digestible forage' },
    ],
    homework: {
      deed: 'Calculate a day of hay for one animal',
      how: 'Pick an animal, such as a horse, a cow or a goat, and find its weight. Multiply by 2% for a horse, 2.5% for a cow or 3% for a goat to get daily dry matter. Divide by 0.90 for hay as fed. Write the answer in pounds a day and pounds a month.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'ansc201-3',
    title: 'Pigs and poultry: feed and efficiency',
    minutes: 13,
    goals: [
      'Explain why pigs and poultry need dense feed with the right amino acids',
      'Read a feed tag, including what min and max promise',
      'Calculate feed conversion ratio and the feed cost of a pound of gain',
    ],
    steps: [
      {
        say: "A pig or a hen has no rumen to lean on. Whatever you pour in the trough is what she gets. That makes feed more exact, and more expensive.",
        board: {
          title: 'ANSC 201 · Lesson 3: Pigs and poultry',
          lines: [
            'Simple stomachs: dense feed, balanced amino acids',
            'Stages of life, stages of feed',
            'Reading a feed tag',
            'Feed conversion ratio: pounds of feed per pound of gain',
          ],
        },
      },
      { say: 'Feed is the biggest cost of raising pigs and chickens, often well over half the whole cost. Small changes in feed efficiency decide the profit.' },
      {
        say: 'Both are fed mostly corn and soybean meal. The corn gives energy, the soybean meal gives protein, and a mineral and vitamin mix finishes the job.',
        board: {
          title: 'The basic mixed feed',
          lines: [
            'Corn: energy, from starch',
            'Soybean meal: protein, rich in amino acids',
            'Limestone, salt, phosphorus: minerals',
            'Vitamin and trace mineral premix',
            'Added amino acids: lysine, methionine',
          ],
        },
      },
      { say: 'Corn is weak in two amino acids. Lysine is the first one pigs run short of, and methionine the first for poultry. Feed mills add them as supplements.' },
      { say: 'A young animal needs much more protein for its size than an old one. So the feed is changed in stages as the animal grows.' },
      {
        say: 'A chick gets a starter, then a grower and a finisher. A pig gets nursery, grower and finisher feeds, each lower in protein than the last.',
        board: {
          title: 'Phase feeding',
          lines: [
            'Starter: highest protein, for fast early growth',
            'Grower: protein steps down',
            'Finisher: lowest protein, cheapest',
            'Layer feed: extra calcium for eggshells',
            'Right feed, right age, right species',
          ],
        },
      },
      {
        check: {
          ask: 'Why not feed finisher feed to newly hatched chicks?',
          replies: ['It is too high in protein', 'It is too low in protein for their fast early growth', 'It contains too much water'],
          right: 1,
          why: 'Young animals need dense, high-protein feed. Finisher diets are cut back on protein to save money, which is right only for older animals.',
        },
      },
      {
        lab: {
          title: 'Reading a feed tag',
          at: 2,
          intro: 'Come to the feed bench. Lorne is holding a feed bag and its tag. A tag is a legal label, and it says exactly what you are buying.',
          steps: [
            {
              do: 'Read the name and species',
              see: 'It says "Layer Pellets, complete feed for laying hens, 18 weeks and older." The species and the stage are the first thing to check.',
            },
            {
              do: 'Find the guaranteed analysis',
              see: 'Crude protein min 16%. Crude fat min 3%. Crude fiber max 7%. Calcium min 3.5%, max 4.5%. Phosphorus min 0.5%. Every number is a promise from the maker.',
            },
            {
              do: 'Read the fiber line',
              ask: 'The tag says "Crude fiber, max 7%." What does that promise?',
              replies: ['The feed has no more than 7% fiber', 'The feed has at least 7% fiber', 'The feed has exactly 7% fiber'],
              right: 0,
              why: 'Max is the most. A feed can have less, never more. Min is the least, so crude protein 16% min means at least 16%.',
            },
            {
              do: 'Read the calcium line',
              ask: 'Why does this feed carry so much calcium?',
              replies: ['Calcium is a cheap filler', 'Calcium makes hens grow faster', 'A laying hen needs calcium to make eggshells'],
              right: 2,
              why: 'An eggshell is mostly calcium carbonate. A laying hen has a high calcium need, and layer feed is made to meet it.',
            },
            {
              do: 'Imagine the wrong bag',
              ask: 'A farmer feeds this layer feed to three-week-old chicks. Why is that a mistake?',
              replies: ['The pellets are too small', 'Too much calcium for growing chicks, and too little protein', 'The bag is the wrong color'],
              right: 1,
              why: 'Chicks need a high-protein starter. The calcium in layer feed is far more than a growing chick needs, and it can harm its kidneys.',
            },
          ],
          record: 'In your own words: what are the first three things you check on a feed tag?',
          after: 'Species, stage, then the guaranteed analysis. Never skip the tag.',
        },
      },
      { say: 'Water matters here too. A hen drinks roughly twice as much water as the weight of feed she eats. A drinker that fails shows up in the egg count fast.' },
      { say: 'Fiber is mostly dead weight to a pig or a hen. A little keeps the gut healthy, but a lot dilutes the energy, and she cannot eat enough to catch up.' },
      {
        say: 'Now efficiency. Feed conversion ratio, FCR, is pounds of feed eaten for each pound of weight gained. A lower number is better.',
        board: {
          title: 'Feed conversion ratio (FCR)',
          lines: [
            'FCR = pounds of feed ÷ pounds of gain',
            'Broiler: 11 lb feed for 6 lb gain → 1.8',
            'Pig: 756 lb feed for 270 lb gain → 2.8',
            'Beef cattle: about 6 lb dry feed per lb of gain',
            'Lower FCR = more efficient',
          ],
        },
      },
      { say: 'Poultry are the most efficient meat animals on the farm, at under two pounds of feed per pound of gain. Pigs are next, and cattle are lowest.' },
      { say: 'Why? A bird reaches market in weeks, so little feed goes to upkeep. A steer takes many months and keeps a huge body alive the whole time.' },
      {
        say: 'FCR turns into dollars when you add the price of feed. Cost of gain is the money spent on feed for each pound the animal gains.',
        board: {
          title: 'Cost of gain',
          lines: [
            'cost of gain = FCR × feed price per pound',
            'Pig: FCR 2.8 × $0.15 per lb = $0.42 per lb of gain',
            'Or: total feed cost ÷ pounds of gain',
            'Cut FCR or cut feed price to cut cost',
          ],
        },
      },
      {
        solve: {
          title: 'Cost of a pound of gain',
          prompt: 'A pig ate 600 lb of feed while gaining 220 lb. The feed costs $0.14 per pound. What did the feed cost for each pound of gain, in dollars? Round to the nearest cent.',
          answer: 0.38,
          tolerance: 0.005,
          unit: 'dollars per lb of gain',
          hints: [
            'Total feed cost first: 600 lb × $0.14.',
            'That is $84. Divide it by the 220 lb of gain.',
          ],
          solution: 'Feed cost = 600 × 0.14 = $84. Cost of gain = 84 ÷ 220 = $0.38 per pound. Check: FCR 600 ÷ 220 = 2.73, and 2.73 × 0.14 = $0.38.',
          after: 'Thirty-eight cents of feed for every pound of pig. A farm checks this number every batch.',
        },
      },
      {
        check: {
          ask: 'Flock A needs 1.7 lb of feed per lb of gain. Flock B needs 2.0 lb. At the same feed price, which is cheaper to raise?',
          replies: ['Flock B', 'Both are the same', 'It depends on the breed', 'Flock A'],
          right: 3,
          why: 'A lower FCR uses less feed for each pound of gain. At the same feed price, Flock A has the lower feed cost.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why do pigs and hens need a more exact feed than a cow does?',
          look: ['simple stomach', 'amino acids', 'protein', 'fiber'],
          model: 'Pigs and hens have simple stomachs and no rumen microbes to make protein or digest fiber. They need the right amino acids and dense energy in the feed itself, so the feed has to be mixed with care for each stage.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Pigs and poultry have simple stomachs, so feed must carry dense energy and the right amino acids.',
      'Feed changes in stages as the animal grows, and each species and stage has its own feed.',
      'On a feed tag, min promises at least and max promises no more than.',
      'FCR = pounds of feed ÷ pounds of gain; cost of gain = total feed cost ÷ pounds of gain.',
    ],
    words: [
      { term: 'lysine', means: 'an amino acid that is the first one corn-and-soybean feed runs short of for pigs' },
      { term: 'phase feeding', means: 'changing the feed in stages to match an animal\'s age and needs' },
      { term: 'guaranteed analysis', means: 'the list of minimum and maximum nutrient levels on a feed tag' },
      { term: 'feed conversion ratio', means: 'pounds of feed eaten per pound of weight gained' },
      { term: 'cost of gain', means: 'the feed money spent for each pound of weight gained' },
      { term: 'premix', means: 'a small blend of vitamins and trace minerals added to feed' },
    ],
    homework: {
      deed: 'Compare two feed tags and work out a feed cost',
      how: 'Find two feed bags for the same species at different stages (starter vs grower, or layer vs chick) in a store or online. Compare their protein and calcium. Then pick a price per bag and weight, work out the cost per pound, and the feed cost of one pound of gain if the FCR is 2.0.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'ansc201-4',
    title: 'Balancing a ration step by step',
    minutes: 14,
    goals: [
      'Follow the steps of balancing a ration from requirements to a check',
      'Use the Pearson square to mix two feeds to a protein target',
      'Check the protein of a ration and judge whether it meets a requirement',
    ],
    steps: [
      {
        say: "Today the pieces come together. A ration is the feed an animal gets in a day. Balancing it means meeting what she needs, at the lowest cost.",
        board: {
          title: 'ANSC 201 · Lesson 4: Balancing a ration',
          lines: [
            'Know the animal and her job',
            'Look up her needs',
            'Know what your feeds hold',
            'Mix to meet needs, check, then check the animal',
          ],
        },
      },
      { say: 'Balancing is not guesswork. It is arithmetic on a clipboard, and Lorne does it at the feed bench every week.' },
      {
        say: 'The steps are the same for a cow, a pig or a goat. Learn the order and you can balance any ration.',
        board: {
          title: 'Balancing a ration',
          lines: [
            '1. The animal: species, weight, stage, goal',
            '2. Her needs: dry matter, energy, protein, minerals',
            '3. Your feeds and what they hold',
            '4. Fill her intake with feeds that meet energy',
            '5. Check protein and minerals, adjust, check cost',
          ],
        },
      },
      { say: 'Step 2 comes from tables. The National Academies publish requirements for beef cattle, dairy cattle, pigs and poultry, based on research.' },
      { say: 'A growing steer, a pregnant cow and a milking cow are three different animals at three different needs. The stage matters as much as the species.' },
      { say: 'Step 3 comes from a feed analysis. For hay, send a sample to a lab. For grain and supplements, use the tag. Never judge hay by its look alone.' },
      { say: 'Energy is balanced the same way, in a unit called TDN. Today we practice with protein, because the arithmetic is the same and quick to do on paper.' },
      {
        say: 'Start with the forage. Fill her dry matter intake with hay or pasture first, since it is cheapest and the rumen needs it. Then see what is short.',
        board: {
          title: 'Check the protein of a ration',
          lines: [
            'Cow eats 32 lb DM: 28 lb hay (9% CP) + 4 lb supplement (36% CP)',
            'Hay protein: 28 × 0.09 = 2.52 lb',
            'Supplement protein: 4 × 0.36 = 1.44 lb',
            'Total protein 3.96 lb ÷ 32 lb DM = 12.4%',
            'Compare to the requirement',
          ],
        },
      },
      {
        solve: {
          title: 'Does the ration meet the need?',
          prompt: 'A cow eats 30 lb of dry matter: 26 lb of hay at 8% crude protein and 4 lb of a supplement at 40% crude protein. What is the crude protein of the whole ration, in percent? Round to one decimal.',
          answer: 12.3,
          tolerance: 0.1,
          unit: '% crude protein',
          hints: [
            'Pounds of protein from the hay: 26 × 0.08. From the supplement: 4 × 0.40.',
            '2.08 lb + 1.6 lb = 3.68 lb of protein. Divide by 30 lb of dry matter and multiply by 100.',
          ],
          solution: 'Hay: 26 × 0.08 = 2.08 lb protein. Supplement: 4 × 0.40 = 1.60 lb. Total 3.68 lb ÷ 30 lb = 0.1227, so 12.3%. Both feeds are dry matter, so the weights add straight.',
          after: 'Twelve point three percent. If the table says 11 percent, she is covered.',
        },
      },
      {
        check: {
          ask: 'The table says a cow needs 11% crude protein. Her ration tests at 8%. What is the best move?',
          replies: ['Add more of the same hay', 'Cut her water', 'Do nothing; 8% is enough', 'Add a protein supplement'],
          right: 3,
          why: 'She is below her protein need, so the fix is a feed richer in protein, such as a supplement or a legume hay. More of the same hay keeps her short.',
        },
      },
      {
        say: 'Now a trick for pigs and poultry, where you mix two feeds to reach a protein target. It is called the Pearson square, and it takes about one minute.',
        board: {
          title: 'The Pearson square',
          lines: [
            'Target: 16% protein. Corn 9% · Soybean meal 44%',
            'Corn parts = 44 − 16 = 28',
            'Soybean meal parts = 16 − 9 = 7',
            'Total parts = 35',
            'Corn 28/35 = 80% · Soybean meal 7/35 = 20%',
          ],
        },
      },
      { say: 'You subtract diagonally. Each feed\'s share is the distance of the other feed from the target. Then the parts add up to the whole.' },
      { say: 'Check it: 80 lb corn and 20 lb soybean meal. Protein is 80 × 0.09 plus 20 × 0.44: 7.2 plus 8.8, or 16 pounds in 100. That is 16 percent.' },
      {
        check: {
          ask: 'You mix corn (9% protein) and soybean meal (44%). To raise the protein of the mix, what should you do?',
          replies: ['Use a bigger share of corn', 'Add more of both equally', 'Add only salt', 'Use a bigger share of soybean meal'],
          right: 3,
          why: 'The soybean meal carries the protein. The more of it in the mix, the higher the protein; the Pearson square gives the exact share for any target.',
        },
      },
      {
        solve: {
          title: 'Mixing a pig feed',
          prompt: 'Corn is 9% crude protein and soybean meal is 44%. You want a mix that is 18% crude protein. How many pounds of corn go into 100 lb of mix? Use the Pearson square.',
          answer: 74.3,
          tolerance: 0.3,
          unit: 'lb of corn',
          hints: [
            'Corn parts = 44 − 18. Soybean meal parts = 18 − 9.',
            'Corn 26 parts, soybean meal 9 parts, 35 in all. Corn is 26/35 of 100 lb.',
          ],
          solution: 'Corn parts = 44 − 18 = 26. Soybean meal parts = 18 − 9 = 9. Total 35. Corn = 26 ÷ 35 × 100 = 74.3 lb, and soybean meal = 25.7 lb.',
          after: 'Seventy-four pounds of corn. The higher the target, the more soybean meal the mix needs.',
        },
      },
      {
        lab: {
          title: 'Mix a grower ration',
          at: 0,
          intro: 'Come to the demonstration table. Lorne has set out bins of corn and soybean meal and a sheet for a grower pig. Let us mix a batch.',
          steps: [
            {
              do: 'Read the target on the sheet',
              see: 'It says: grower pig, 16% crude protein. Corn alone tests at 9%. Soybean meal tests at 44%. You need a mix between the two.',
            },
            {
              do: 'Weigh 100 lb of corn alone',
              ask: 'Corn alone is 9% protein. The pig needs 16%. What do you add?',
              replies: ['Soybean meal, to raise protein', 'More corn', 'Salt, to raise protein'],
              right: 0,
              why: 'Soybean meal is the high-protein feed. More corn changes nothing, and salt has no protein at all.',
            },
            {
              do: 'Weigh out 80 lb corn and 20 lb soybean meal',
              see: 'Lorne works it on the sheet: 80 × 9% = 7.2 lb protein, 20 × 44% = 8.8 lb. That is 16.0 lb of protein in 100 lb of feed: exactly 16%.',
            },
            {
              do: 'Look at what is missing',
              ask: 'Corn and soybean meal hit the protein target. What else must go into the feed?',
              replies: ['Nothing; protein is all a pig needs', 'More water in the mix', 'Calcium, phosphorus, salt, vitamins and trace minerals'],
              right: 2,
              why: 'Protein is only one nutrient. Corn and soybean meal are short in calcium, salt and trace minerals, so a mineral and vitamin premix is added.',
            },
          ],
          record: 'In your own words: describe the Pearson square steps in order for mixing two feeds to a protein target.',
          after: 'That sheet is a real ration. Protein, energy, minerals, then cost: the order never changes.',
        },
      },
      { say: 'Do not forget minerals. Grain has far more phosphorus than calcium, so a grain-heavy ration usually needs added limestone for calcium.' },
      { say: 'Cost is the last step. Among rations that meet needs, pick the cheapest. Never cut a nutrient to save money; the animal pays for it later.' },
      { say: 'Last, look at the animal. Tables are averages. Her body condition, her coat, her manure and her milk tell you whether the ration is truly working.' },
      {
        explain: {
          ask: 'In your own words: list the steps of balancing a ration in order and say why the last step is looking at the animal.',
          look: ['requirements', 'feeds', 'protein', 'check'],
          model: 'Know the animal and its stage, look up its needs, learn what your feeds hold, fill its intake and check energy, protein and minerals, then watch the animal. Tables are averages, so the animal itself shows whether the ration works.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'A ration is a day\'s feed. Balance it by knowing the animal, her needs, your feeds, then mixing and checking.',
      'Fill dry matter intake with forage first, then check protein and minerals, then cost.',
      'The Pearson square mixes two feeds to a protein target: subtract diagonally, then divide each share by the total.',
      'Tables are averages, so always check the animal itself.',
    ],
    words: [
      { term: 'ration', means: 'the total feed an animal gets in a day' },
      { term: 'requirement', means: 'the amount of a nutrient an animal needs, from research tables' },
      { term: 'balanced ration', means: 'a ration that meets an animal\'s needs for all nutrients' },
      { term: 'supplement', means: 'a feed added to a ration to fill a shortage, such as protein' },
      { term: 'Pearson square', means: 'a quick way to mix two feeds to a target protein level' },
      { term: 'body condition', means: 'how fat or thin an animal is, scored by sight and touch' },
    ],
    homework: {
      deed: 'Balance protein for a real animal on paper',
      how: 'Pick an animal: a dog, a horse, a goat, or a pig. Find its daily protein need from a university extension page, then pick two feeds and their protein percent from tags. Use the Pearson square to find the mix that meets the need, and check it by multiplying back.',
    },
  },
];

export const EXAM = [
  {
    ask: 'A lab finds 2.4% nitrogen in a sample of grass hay. What is its crude protein?',
    replies: ['0.4%', '15.0%', '24%', '2.6%'],
    right: 1,
    why: 'Crude protein = % nitrogen × 6.25, since protein is about 16% nitrogen. 2.4 × 6.25 = 15%.',
  },
  {
    ask: 'Of the six nutrient classes, which two mainly supply an animal\'s energy?',
    replies: ['Minerals and vitamins', 'Proteins and water', 'Carbohydrates and fats', 'Vitamins and water'],
    right: 2,
    why: 'Carbohydrates, such as starch, and fats supply most energy. Protein builds tissue and is used for energy only when other supplies run short.',
  },
  {
    ask: '120 lb of corn silage at 35% dry matter holds how many pounds of dry matter?',
    replies: ['42 lb', '78 lb', '35 lb', '342 lb'],
    right: 0,
    why: '120 × 0.35 = 42 lb. The other 78 lb is water. To find dry matter, multiply as-fed weight by the DM fraction.',
  },
  {
    ask: 'What do rumen microbes give the cow?',
    replies: ['Salt and minerals only', 'Volatile fatty acids for energy, plus protein and B vitamins', 'Water for the rumen', 'Nothing, since the cow digests fiber herself'],
    right: 1,
    why: 'Microbes ferment fiber and starch into volatile fatty acids, her main energy. The microbes themselves are digested later and supply protein, and they make B vitamins.',
  },
  {
    ask: 'A cow suddenly eats a large pile of grain. What is the most serious danger?',
    replies: ['Too much water in the rumen', 'Bloat from fiber', 'Vitamin loss', 'Acidosis, from rumen pH dropping too far'],
    right: 3,
    why: 'Starch ferments quickly and makes acid faster than saliva can buffer it. Severe acidosis can kill a cow, which is why diets change gradually.',
  },
  {
    ask: 'A 1,000 lb steer eats 2.5% of his body weight in dry matter. His hay is 90% DM. About how much hay as fed does he eat a day?',
    replies: ['22.5 lb', '25.0 lb', '27.8 lb', '2.8 lb'],
    right: 2,
    why: 'DM = 1,000 × 0.025 = 25 lb. Hay is 90% DM, so as fed = 25 ÷ 0.90 = 27.8 lb. Divide, since a feed with water weighs more than its dry matter.',
  },
  {
    ask: 'A feed tag says "Crude protein, min 14%." What does that promise?',
    replies: ['At least 14% protein', 'Exactly 14% protein', 'At most 14% protein', 'No promise about protein'],
    right: 0,
    why: 'Min promises at least that much; max promises no more than. A feed with min 14% protein may have more, never less.',
  },
  {
    ask: 'A broiler eats 10.8 lb of feed to gain 6 lb. What is its feed conversion ratio?',
    replies: ['0.56', '4.8', '16.8', '1.8'],
    right: 3,
    why: 'FCR = feed ÷ gain = 10.8 ÷ 6 = 1.8. Lower is better, and a broiler near 1.8 is efficient. Feed goes on top, gain below.',
  },
  {
    ask: 'A pig ate 500 lb of feed at $0.16 per pound and gained 200 lb. What was the feed cost of each pound of gain?',
    replies: ['$0.32', '$0.40', '$80.00', '$0.064'],
    right: 1,
    why: 'Feed cost = 500 × 0.16 = $80. Cost of gain = 80 ÷ 200 = $0.40 per pound. Divide by pounds of gain, not by pounds of feed.',
  },
  {
    ask: 'You mix corn (9% protein) and soybean meal (44% protein) to make 100 lb of a 16% protein feed. Using the Pearson square, how much soybean meal goes in?',
    replies: ['7 lb', '28 lb', '20 lb', '16 lb'],
    right: 2,
    why: 'Soybean meal parts = 16 − 9 = 7 and corn parts = 44 − 16 = 28, total 35. Soybean meal is 7/35, or 20%, so 20 lb in 100 lb.',
  },
];
