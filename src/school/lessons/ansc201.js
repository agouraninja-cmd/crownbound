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
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'ansc201-5',
    title: 'Dry matter math on real feeds',
    minutes: 12,
    goals: [
      'Convert between as-fed weight and dry matter weight in both directions',
      'Compare two feeds by the cost of a pound of dry matter',
      'Catch the common mistakes before they cost money',
    ],
    steps: [
      {
        say: 'Welcome to the practice unit. In the first four lessons you learned the ideas. Now we use them on numbers like the ones on a real farm invoice.',
        board: {
          title: 'ANSC 201 · Lesson 5: Dry matter math',
          lines: [
            'As fed to dry matter, and back',
            'Cost per pound of dry matter',
            'Cost per pound of protein',
            'The mistakes people really make',
          ],
        },
      },
      { say: 'Remember dry matter from lesson 1: what is left when the water is gone. Animals eat to a dry matter target, so every ration starts there.' },
      {
        say: 'There are two directions. Going from as fed to dry matter, you multiply. Going from dry matter back to as fed, you divide.',
        board: {
          title: 'Two directions',
          lines: [
            'As fed → dry matter: multiply by the DM fraction',
            'Dry matter → as fed: divide by the DM fraction',
            'Silage 35% DM: 100 lb as fed × 0.35 = 35 lb DM',
            '35 lb DM ÷ 0.35 = 100 lb as fed',
          ],
        },
      },
      { say: 'Here is a worked case. A cow needs 18 pounds of dry matter from corn silage, and the silage is 35 percent DM. How much do you load in the mixer?' },
      { say: '18 divided by 0.35 is 51.4. So 51 pounds and a bit of silage as fed. Notice the answer is bigger than 18, because silage carries water.' },
      {
        say: 'That is your sanity check. Wet feed always weighs more as fed than as dry matter. A smaller answer means you multiplied instead of dividing.',
        board: {
          title: 'Sanity check',
          lines: [
            'Feed as fed is always heavier than its dry matter',
            'Dry hay (90%): the two weights are close',
            'Wet silage (35%): as fed is nearly three times heavier',
            'Smaller than your DM? You flipped the math',
          ],
        },
      },
      {
        check: {
          ask: 'A feed is 25% dry matter. A pig needs 10 lb of dry matter from it. How many pounds as fed?',
          replies: ['2.5 lb', '10 lb', '40 lb', '35 lb'],
          right: 2,
          why: '10 ÷ 0.25 = 40 lb. As fed must be bigger than the dry matter, because a wet feed is mostly water. Multiplying would give 2.5, which fails the sanity check.',
        },
      },
      { say: 'Now money. Feed is sold as fed, by the ton or the bag. But the animal is paid in dry matter, so compare feeds by the cost of a pound of dry matter.' },
      {
        say: 'Take hay at $200 a ton, 90 percent DM. A pound as fed costs 10 cents. Divide by 0.90 and a pound of dry matter costs 11.1 cents.',
        board: {
          title: 'Cost per pound of dry matter',
          lines: [
            'Price per lb as fed = price per ton ÷ 2,000',
            'Hay $200/ton: $200 ÷ 2,000 = $0.10 per lb',
            'Cost per lb DM = price per lb ÷ DM fraction',
            '$0.10 ÷ 0.90 = $0.111 per lb of DM',
          ],
        },
      },
      {
        check: {
          ask: 'Hay X costs $160 a ton at 85% DM. Hay Y costs $150 a ton at 75% DM. Which is cheaper per pound of dry matter?',
          replies: ['Hay Y, since the ton costs less', 'Hay X, about 9.4 cents against 10 cents', 'They are the same', 'Hay Y, since it is wetter'],
          right: 1,
          why: 'X: $0.08 ÷ 0.85 = 9.4 cents. Y: $0.075 ÷ 0.75 = 10 cents. The cheaper ton is not always the cheaper feed once you take out the water.',
        },
      },
      { say: 'Dry matter is the first filter. The second is the nutrient you buy the feed for, usually protein, so compare cost per pound of protein.' },
      {
        say: 'A supplement at 25 cents a pound as fed with 36 percent protein costs about 69 cents per pound of protein. Divide price by the protein fraction.',
        board: {
          title: 'Cost per pound of protein',
          lines: [
            'Cost per lb protein = price per lb ÷ protein fraction',
            'Supplement A: $0.25 ÷ 0.36 = $0.694',
            'Supplement B: $0.20 ÷ 0.28 = $0.714',
            'A costs more per pound of feed, but less per pound of protein',
          ],
        },
      },
      {
        solve: {
          title: 'Silage in the mixer',
          prompt: 'A cow needs 24 lb of dry matter a day. Corn silage supplies 40% of that dry matter, and the silage is 32% DM. How many pounds of silage as fed go in her ration?',
          answer: 30,
          tolerance: 0.2,
          unit: 'lb as fed',
          hints: [
            'First find the dry matter that silage must supply: 40% of 24 lb.',
            'That is 9.6 lb of DM. Divide by 0.32 to get it as fed.',
          ],
          solution: 'Silage DM = 24 × 0.40 = 9.6 lb. As fed = 9.6 ÷ 0.32 = 30 lb. The answer is bigger than 9.6, as the sanity check says it should be.',
          after: 'Thirty pounds. Do this in the cab of a feed truck and you will never short a cow.',
        },
      },
      {
        solve: {
          title: 'The price of dry matter',
          prompt: 'Hay is $200 a ton as fed and 90% dry matter. What does one pound of dry matter cost, in cents? Round to one decimal.',
          answer: 11.1,
          tolerance: 0.2,
          unit: 'cents per lb DM',
          hints: [
            'A ton is 2,000 lb, so a pound as fed costs 200 ÷ 2,000 dollars, or 10 cents.',
            'Now divide the 10 cents by 0.90.',
          ],
          solution: '$200 ÷ 2,000 = $0.10 per lb as fed. $0.10 ÷ 0.90 = $0.111, which is 11.1 cents per pound of dry matter.',
          after: '11.1 cents. Now you can put any hay beside any silage and see which one is really cheaper.',
        },
      },
      { say: 'One more habit: feed is lost between the pile and the animal. Hay stored outside can lose a tenth or more, so buy a little extra.' },
      {
        say: 'Before you trust an answer, run three checks: units, direction and size. Pounds or tons? Divide or multiply? Does it make sense?',
        board: {
          title: 'Check your own work',
          lines: [
            'Units: lb or ton, as fed or dry matter?',
            'Direction: wetter feed, bigger as-fed weight',
            'Size: does the answer make sense for one cow?',
            'Redo it the other way: multiply back',
          ],
        },
      },
      {
        note: {
          prompt: 'Write the three-question check you will run on every feed calculation, in your own words.',
          example: 'Units? Direction? Does the size make sense?',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'As fed to dry matter: multiply by the DM fraction. Dry matter to as fed: divide.',
      'A wet feed always weighs more as fed than as dry matter, which is your sanity check.',
      'Compare feeds by cost per pound of dry matter, and supplements by cost per pound of protein.',
      'Check units, direction and size, and plan for some feed lost along the way.',
    ],
    words: [
      { term: 'as fed', means: 'the weight of a feed with its water in, as it is bought or delivered' },
      { term: 'DM fraction', means: 'the dry matter share of a feed written as a decimal, such as 0.35' },
      { term: 'sanity check', means: 'asking whether an answer is the right size and direction before you use it' },
      { term: 'feed loss', means: 'feed that is wasted or spoiled between storage and the animal' },
    ],
    homework: {
      deed: 'Find the real cost of dry matter for three feeds',
      how: '1. Find the price and dry matter percent of three feeds. Use a farm store website or tag, a feed dealer, or an extension feed price page. 2. Write each price per pound as fed. 3. Divide by the DM fraction to get cost per pound of dry matter. 4. Make a small table and circle the cheapest. 5. Write one sentence on whether the cheapest bag was also the cheapest dry matter.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'ansc201-6',
    title: 'Ruminant rations: intake and forage first',
    minutes: 13,
    goals: [
      'Work out a steer’s daily dry matter and how much hay that is as fed',
      'Check the protein of a forage and grain ration',
      'Change a ration gradually to protect the rumen',
    ],
    steps: [
      {
        say: 'Last lesson was the arithmetic. Today we use it to build a real cattle ration, the way a herd technician does it for a pen of growing steers.',
        board: {
          title: 'ANSC 201 · Lesson 6: Ruminant rations',
          lines: [
            'Step 1: how much dry matter will she eat?',
            'Step 2: fill it with forage first',
            'Step 3: add grain or supplement for what is short',
            'Step 4: check protein, then change slowly',
          ],
        },
      },
      { say: 'Start with intake. From lesson 2, cattle eat a share of their body weight in dry matter each day. A growing steer eats around two and a half percent.' },
      {
        say: 'An 800 pound steer at 2.5 percent eats 20 pounds of dry matter a day. That 20 pounds is the box we have to fill. Everything else is arithmetic.',
        board: {
          title: 'Fill the box',
          lines: [
            'Steer 800 lb × 0.025 = 20 lb DM a day',
            'Forage first: it is cheapest and keeps the rumen working',
            'Grain fills the energy gap',
            'Total DM must equal the target',
          ],
        },
      },
      { say: 'Why forage first? Hay and pasture are the cheapest energy, and the fiber keeps the rumen chewing and buffered. Grain is added, not the reverse.' },
      { say: 'Say we give 5 pounds of corn as dry matter. That leaves 15 pounds of dry matter to come from hay. The hay is 90 percent DM, so we divide.' },
      { say: '15 divided by 0.90 is 16.7 pounds of hay as fed. Lorne weighs out about 16 and three-quarters pounds a head for the feeding sheet.' },
      { say: 'Write both numbers on the feeding sheet: pounds as fed for the feeder who scoops, and pounds of dry matter for you, who checks.' },
      { say: 'Sheep and goats work the same way. Only the intake share and the animal change. The arithmetic and the order of steps are identical.' },
      {
        check: {
          ask: 'The same steer gains weight and reaches 900 lb. At 2.5% of body weight, how much dry matter does he now eat a day?',
          replies: ['20 lb, since his ration is set', '22.5 lb', '25 lb', '2.25 lb'],
          right: 1,
          why: '900 × 0.025 = 22.5 lb. Intake follows body weight, so the ration has to be recalculated as the animals grow, or they fall behind.',
        },
      },
      {
        lab: {
          title: 'Weigh a steer’s day of feed',
          at: 2,
          intro: 'Come to the feed bench. Lorne has hay, corn and a scale. We will fill an 800 pound steer’s 20 pounds of dry matter.',
          steps: [
            {
              do: 'Read the hay tag: 90% dry matter',
              ask: 'The steer needs 15 lb of DM from this hay. How much do you weigh out as fed?',
              replies: ['13.5 lb', '15 lb', '16.7 lb'],
              right: 2,
              why: '15 ÷ 0.90 = 16.7 lb. Divide for as fed, since the hay has water in it.',
            },
            {
              do: 'Weigh out 5 lb of corn as dry matter',
              see: 'Corn is about 88 percent DM, so Lorne weighs 5.7 pounds as fed to supply 5 pounds of dry matter. He writes both numbers on the sheet.',
            },
            {
              do: 'Switch to wet hay at 80% dry matter',
              ask: 'After rain the hay tests 80% DM. For the same 15 lb of dry matter, what changes?',
              replies: ['Nothing, the animal eats the same weight', 'Weigh out more, about 18.8 lb as fed', 'Weigh out less, about 12 lb as fed'],
              right: 1,
              why: '15 ÷ 0.80 = 18.75 lb. Wetter hay means more pounds as fed for the same dry matter. This is why you test hay and do not guess.',
            },
            {
              do: 'Look at the steer’s manure and fill',
              see: 'Firm pats and a full left flank tell Lorne the rumen is working. Loose manure and a hollow flank would tell him to check the ration, the water, or the animal.',
            },
          ],
          record: 'In your own words: why does the weight of hay as fed change when its dry matter changes?',
          after: 'Same dry matter, different weight as fed. That is the whole trick of feeding by dry matter.',
        },
      },
      {
        say: 'Next, protein. Add the pounds of protein from each feed, then divide by the total dry matter.',
        board: {
          title: 'Protein of the ration',
          lines: [
            'Hay: 15 lb DM × 0.10 = 1.50 lb protein',
            'Corn: 5 lb DM × 0.09 = 0.45 lb protein',
            'Total 1.95 lb protein ÷ 20 lb DM',
            '= 0.0975, or 9.75% crude protein',
          ],
        },
      },
      { say: 'Hay at 10 percent gives 1.5 pounds of protein from 15 pounds of dry matter. Corn at 9 percent gives about half a pound from 5.' },
      {
        solve: {
          title: 'Hay amount for a steer',
          prompt: 'An 800 lb steer eats 2.5% of his weight in dry matter. Corn supplies 5 lb of that, and the rest is hay at 90% DM. How many pounds of hay as fed does he get? Round to one decimal.',
          answer: 16.7,
          tolerance: 0.1,
          unit: 'lb of hay as fed',
          hints: [
            'Total DM is 800 × 0.025. Subtract the 5 lb from corn.',
            '20 − 5 = 15 lb DM from hay. Divide by 0.90.',
          ],
          solution: 'Intake = 800 × 0.025 = 20 lb DM. Hay DM = 20 − 5 = 15 lb. As fed = 15 ÷ 0.90 = 16.7 lb.',
          after: 'Sixteen point seven pounds. Round it to something a feeder can scoop, and the sheet is done.',
        },
      },
      {
        solve: {
          title: 'Protein of that ration',
          prompt: 'The steer eats 15 lb DM of hay at 10% crude protein and 5 lb DM of corn at 9%. What is the crude protein of the whole ration, in percent? Give two decimals.',
          answer: 9.75,
          tolerance: 0.1,
          unit: '% crude protein',
          hints: [
            'Pounds of protein: 15 × 0.10 and 5 × 0.09.',
            '1.50 + 0.45 = 1.95 lb. Divide by 20 lb of DM.',
          ],
          solution: 'Hay: 15 × 0.10 = 1.50 lb. Corn: 5 × 0.09 = 0.45 lb. Total 1.95 ÷ 20 = 0.0975, or 9.75%.',
          after: 'About 9.75 percent. If his table says 10, the ration is within a hair, and you check the animal next.',
        },
      },
      { say: 'Now the part that kills animals when skipped: change slowly. The rumen microbes adapt to the diet, and a sudden jump to grain overwhelms them.' },
      { say: 'Pasture is feed too. Estimate what the animals take from grass first, and fill only the gap from the feed bench.' },
      {
        say: 'Raise grain in small steps over a couple of weeks or more. Watch for animals off feed, scouring, or standing with heads low.',
        board: {
          title: 'Changing a ration',
          lines: [
            'Add grain a little at a time, over weeks, not days',
            'Keep forage in the ration all the way',
            'Give clean, plentiful water',
            'Watch for off-feed, loose manure, a low head',
          ],
        },
      },
      {
        check: {
          ask: 'You want to add grain to a pen that has only eaten hay. What is the safe way?',
          replies: ['Give the full amount tomorrow so they learn fast', 'Add a small amount and raise it gradually over a couple of weeks or more', 'Take the hay away when grain starts', 'Wait until they are very hungry'],
          right: 1,
          why: 'Rumen microbes need time to adjust to starch. A slow step-up lets them keep pace and avoids acid buildup, the acidosis we met in lesson 2.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why do you fill a ruminant’s dry matter with forage first, and why do you change the grain slowly?',
          look: ['forage', 'rumen', 'cheapest', 'gradually'],
          model: 'Forage is the cheapest energy and its fiber keeps the rumen working and buffered. Grain is added to fill the gap. The rumen microbes need time to adapt to starch, so grain goes up slowly to avoid acidosis.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Intake is a share of body weight in dry matter, so recalculate as animals grow.',
      'Fill dry matter with forage first, then add grain, and divide by the DM fraction to get pounds as fed.',
      'Find the ration protein by adding pounds of protein and dividing by total dry matter.',
      'Change the diet gradually, and watch the animals as well as the numbers.',
    ],
    words: [
      { term: 'dry matter intake', means: 'the pounds of dry matter an animal eats in a day' },
      { term: 'forage', means: 'hay, silage or pasture; plant feed high in fiber' },
      { term: 'concentrate', means: 'a feed rich in energy or protein and low in fiber, such as grain' },
      { term: 'step-up', means: 'raising grain a little at a time so the rumen can adapt' },
      { term: 'scours', means: 'loose, watery manure, often a sign of a feed or health problem' },
    ],
    homework: {
      deed: 'Work out one steer’s daily ration on paper',
      how: '1. Pick a steer weight, such as 700 or 900 lb, and multiply by 0.025 for daily dry matter. 2. Choose 25 percent of it as corn and the rest as hay at 90 percent DM. 3. Divide each by its DM fraction to get pounds as fed. 4. Find the crude protein using protein percents from a feed tag or extension page. 5. Write a half-page ration sheet like Lorne’s.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'ansc201-7',
    title: 'Pigs and poultry: efficiency math',
    minutes: 12,
    goals: [
      'Find feed conversion ratio and cost of gain from a batch record',
      'Show why the cheaper bag is not always the cheaper gain',
      'Spot the errors that make efficiency figures wrong',
    ],
    steps: [
      {
        say: 'In lesson 3 you met feed conversion ratio and cost of gain. Today you use both to make the buying decision a feed buyer makes every month.',
        board: {
          title: 'ANSC 201 · Lesson 7: Efficiency math',
          lines: [
            'Feed conversion ratio = feed ÷ gain',
            'Cost of gain = feed cost ÷ gain',
            'Compare feeds by the gain, not the bag',
            'Check the record before you trust it',
          ],
        },
      },
      { say: 'Start with a record. A pen of pigs ate 3,240 pounds of feed and gained 1,200. Feed on top, gain below: 2.7 pounds of feed per pound of gain.' },
      {
        say: 'Now price it. At 14 cents a pound, 3,240 pounds of feed cost $453.60. Divide by 1,200 pounds of gain: 37.8 cents a pound of gain.',
        board: {
          title: 'One batch, start to finish',
          lines: [
            'Feed eaten: 3,240 lb · Gain: 1,200 lb',
            'FCR = 3,240 ÷ 1,200 = 2.7',
            'Feed cost = 3,240 × $0.14 = $453.60',
            'Cost of gain = $453.60 ÷ 1,200 = $0.378 per lb',
          ],
        },
      },
      { say: 'Now the buying decision. Feed A costs 14 cents a pound, and pigs on it convert at 3.0. Feed B costs 16 cents a pound, and pigs on it convert at 2.6.' },
      {
        say: 'For feed A, cost of gain is 14 times 3.0, or 42 cents. For feed B it is 16 times 2.6, or 41.6 cents. The expensive bag wins by a hair.',
        board: {
          title: 'Which feed is cheaper per pound of gain?',
          lines: [
            'Cost of gain = price per lb × FCR',
            'Feed A: $0.14 × 3.0 = $0.420',
            'Feed B: $0.16 × 2.6 = $0.416',
            'B costs more per bag and slightly less per pound of gain',
          ],
        },
      },
      { say: 'It is close, and that is the point. The price tag alone told you nothing. Price times conversion tells you what a pound of gain costs.' },
      {
        check: {
          ask: 'Feed C costs $0.20 a pound with an FCR of 1.8 in broilers. Feed D costs $0.23 with an FCR of 1.5. Which gives the cheaper pound of gain?',
          replies: ['Feed C, since it costs less per pound', 'Feed D, 34.5 cents against 36 cents', 'They cost the same per pound of gain', 'Neither; you cannot tell without weights'],
          right: 1,
          why: 'C: 0.20 × 1.8 = 36 cents. D: 0.23 × 1.5 = 34.5 cents. Price times FCR gives the cost of gain, and D wins even with the higher bag price.',
        },
      },
      {
        check: {
          ask: 'A pen starts at 1,500 lb total and ends at 4,200 lb after eating 8,100 lb of feed. What is its FCR?',
          replies: ['3.0', '1.9', '5.4', '0.33'],
          right: 0,
          why: 'Gain = 4,200 − 1,500 = 2,700 lb. FCR = 8,100 ÷ 2,700 = 3.0. Using end weight alone would give 1.9, which forgets the start weight.',
        },
      },
      {
        lab: {
          title: 'Compare two bags',
          at: 2,
          intro: 'Come to the feed bench. Lorne has two bags of finishing feed and a record from each barn. Which one should he reorder?',
          steps: [
            {
              do: 'Read bag one: $0.14 a pound, barn FCR 3.0',
              see: 'Lorne multiplies on the sheet: 0.14 × 3.0 = 0.42. The barn’s pigs cost 42 cents per pound of gain on this feed.',
            },
            {
              do: 'Read bag two: $0.16 a pound, barn FCR 2.6',
              ask: 'What is the cost of gain on bag two?',
              replies: ['$0.416 per lb', '$0.16 per lb', '$0.616 per lb'],
              right: 0,
              why: '0.16 × 2.6 = 0.416. Multiply price per pound by pounds of feed per pound of gain.',
            },
            {
              do: 'Ask whether the barns are alike',
              ask: 'Barn one was warm and barn two was cold in winter. What does that do to the comparison?',
              replies: ['Nothing; only feed matters', 'The cold barn’s animals burn more feed, so the figures are not a fair test', 'It makes both FCRs identical'],
              right: 1,
              why: 'Cold stress, health and genetics all change FCR. A fair comparison runs both feeds under the same conditions, or at least notes the difference.',
            },
            {
              do: 'Write the reorder decision',
              see: 'Lorne notes: the difference is under half a cent per pound of gain, so choose by supply and reliability unless a fair trial shows more. A short note beats a guess.',
            },
          ],
          record: 'In your own words: why is the bag price alone a poor way to choose between two feeds?',
          after: 'Price times conversion, and a fair test. That is how feed buyers decide.',
        },
      },
      { say: 'Layers are judged another way: eggs per hen and feed per dozen eggs. It is the same idea: what goes in divided by what comes out.' },
      { say: 'Records can lie by accident. Count feed delivered and not feed eaten, and you count waste as eaten, so the FCR looks worse than it is.' },
      { say: 'The same goes for gain. Gain is end weight minus start weight, not end weight alone. Forget the start and your cost of gain looks far too low.' },
      {
        solve: {
          title: 'Feed conversion of a batch',
          prompt: 'A pen of pigs ate 3,240 lb of feed and gained 1,200 lb. What is the feed conversion ratio? Round to one decimal.',
          answer: 2.7,
          tolerance: 0.05,
          unit: 'lb feed per lb gain',
          hints: [
            'Feed goes on top and gain goes below.',
            '3,240 ÷ 1,200.',
          ],
          solution: 'FCR = feed ÷ gain = 3,240 ÷ 1,200 = 2.7. The pigs ate 2.7 pounds of feed for each pound of gain.',
          after: '2.7. A good number for pigs raised to market weight, and now you can calculate it from any record.',
        },
      },
      {
        solve: {
          title: 'Cost of gain, feed B',
          prompt: 'Feed B costs $0.16 a pound and pigs on it convert at 2.6. What does one pound of gain cost, in cents? Round to one decimal.',
          answer: 41.6,
          tolerance: 0.3,
          unit: 'cents per lb of gain',
          hints: [
            'Cost of gain = price per pound × feed conversion ratio.',
            '0.16 × 2.6 gives dollars.',
          ],
          solution: 'Cost of gain = $0.16 × 2.6 = $0.416, which is 41.6 cents for each pound of gain.',
          after: '41.6 cents. Feed A on the sheet was 42, so B wins slightly, but only on a fair trial.',
        },
      },
      {
        say: 'Chickens work the same way. Broilers are fed to market weight and judged on FCR, so a hundredth of a point on a million birds is real money.',
        board: {
          title: 'Mistakes in efficiency math',
          lines: [
            'Feed delivered is not feed eaten: count what was eaten',
            'Gain is end weight minus start weight',
            'Feed on top, gain below, never the other way',
            'Fair test: same barn, same season, same animals',
          ],
        },
      },
      { say: 'Pigs and birds are fed in phases, so keep a record for each phase as well as for the whole batch. The phases tell you where the feed went.' },
      { say: 'Write down the dates, the weights and who weighed. A record nobody can trace is a guess, and nobody should buy feed on a guess.' },
      {
        explain: {
          ask: 'In your own words: explain how a feed that costs more per pound can still give a cheaper pound of gain.',
          look: ['conversion', 'gain', 'price', 'cost'],
          model: 'Cost of gain is the price per pound times the feed conversion ratio. A pricier feed that animals convert into gain with less feed per pound can cost less for each pound gained, so you compare the cost of gain and not the bag price.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'FCR is feed eaten divided by gain, and cost of gain is price per pound times FCR.',
      'A pricier feed can give a cheaper pound of gain, so compare cost of gain.',
      'Use feed eaten, not delivered, and gain as end weight minus start weight.',
      'A fair comparison keeps barn, season and animals the same.',
    ],
    words: [
      { term: 'batch record', means: 'the written feed, weight and date figures for one group of animals' },
      { term: 'cost of gain', means: 'the feed cost of each pound an animal gains' },
      { term: 'fair test', means: 'a comparison where only the thing being tested differs' },
      { term: 'cold stress', means: 'extra feed burned to stay warm when it is too cold' },
    ],
    homework: {
      deed: 'Compare two feeds by their cost of gain',
      how: '1. Look up two published trial results or extension examples of feed conversion for pigs or chickens. 2. Write each feed’s price per pound and FCR. 3. Multiply to get cost of gain for each. 4. Decide which is cheaper per pound of gain and say whether the test was fair. 5. Save a one-page comparison with the numbers shown.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'ansc201-8',
    title: 'Balancing a ration, harder cases',
    minutes: 14,
    goals: [
      'Use the Pearson square on a new target and a batch size',
      'Choose a supplement by cost per pound of protein',
      'Find a mistake in someone else’s ration sheet',
    ],
    steps: [
      {
        say: 'Lesson 4 gave you the steps. Now we make it harder: new targets, bigger batches, a mineral gap and a ration sheet with a mistake in it.',
        board: {
          title: 'ANSC 201 · Lesson 8: Balancing, harder cases',
          lines: [
            'Pearson square with a batch size',
            'Is the target even possible?',
            'Choose a supplement by cost per pound of protein',
            'Fill a mineral gap · find the error',
          ],
        },
      },
      { say: 'A real batch is not 100 pounds. A mill mixes 200 pounds or a ton, so the square gives the percent and you multiply by the batch.' },
      {
        say: 'Target 14 percent protein, from corn at 9 and soybean meal at 44. Corn parts are 44 minus 14, or 30. Meal parts are 14 minus 9, or 5.',
        board: {
          title: 'Pearson square, 14% target',
          lines: [
            'Corn 9% · Soybean meal 44% · Target 14%',
            'Corn parts = 44 − 14 = 30',
            'Soybean meal parts = 14 − 9 = 5',
            'Total 35: corn 85.7% · soybean meal 14.3%',
          ],
        },
      },
      { say: 'In 200 pounds of mix, soybean meal is 14.3 percent, or 28.6 pounds. Corn is the other 171.4 pounds. Always add the two to confirm they make the batch.' },
      { say: 'Check by multiplying back: 171.4 lb of corn at 9% plus 28.6 lb of meal at 44% is 15.4 plus 12.6, or 28 lb in 200. That is 14 percent.' },
      {
        check: {
          ask: 'You try to mix corn (9% protein) and soybean meal (44%) to make a 50% protein feed. What is wrong?',
          replies: ['Nothing; use mostly soybean meal', 'The target is above both feeds, so no mix can reach it', 'You need more corn', 'The square only works for 16%'],
          right: 1,
          why: 'A mix always lands between its parts. 50 is higher than 44, so no blend of these two can get there. You need a feed richer in protein.',
        },
      },
      {
        check: {
          ask: 'A sheet mixes 2 lb DM of a 12% feed with 8 lb DM of an 8% feed and calls it 10% protein. Is that right?',
          replies: ['Yes, the average of 12 and 8 is 10', 'No, by weight it is 8.8%', 'No, it is 11.2%', 'Yes, it rounds to 10'],
          right: 1,
          why: 'Protein: 2 × 0.12 = 0.24 lb and 8 × 0.08 = 0.64 lb, so 0.88 lb in 10 lb is 8.8%. Average by weight, not by the percents.',
        },
      },
      { say: 'The target must sit between the two feeds. That is the first thing to check, before any arithmetic. If it does not, change a feed, not the math.' },
      {
        say: 'Now choosing a supplement. The cheapest bag is not the cheapest protein: divide price per pound by the protein fraction, as in lesson 5.',
        board: {
          title: 'Choosing a protein supplement',
          lines: [
            'Supplement A: $0.25/lb, 36% protein',
            'A: $0.25 ÷ 0.36 = $0.694 per lb of protein',
            'Supplement B: $0.20/lb, 28% protein',
            'B: $0.20 ÷ 0.28 = $0.714 per lb of protein',
          ],
        },
      },
      { say: 'So A is cheaper per pound of protein despite its dearer bag. When two are close, weigh handling, what the animal eats, and supply.' },
      {
        solve: {
          title: 'Soybean meal in a batch',
          prompt: 'Corn is 9% protein and soybean meal is 44%. You mix 200 lb to be 14% protein. How many pounds of soybean meal go in? Round to one decimal.',
          answer: 28.6,
          tolerance: 0.3,
          unit: 'lb of soybean meal',
          hints: [
            'Soybean meal parts = target − corn = 14 − 9. Corn parts = 44 − 14. Total is the sum.',
            'Soybean meal is 5 of 35 parts, so 5/35 of 200 lb.',
          ],
          solution: 'Corn parts = 44 − 14 = 30. Soybean meal parts = 14 − 9 = 5. Total 35. Meal = 5 ÷ 35 × 200 = 28.6 lb. Corn = 171.4 lb.',
          after: '28.6 pounds. Weigh it, mix it, and the batch sheet is done.',
        },
      },
      {
        solve: {
          title: 'The cheaper protein',
          prompt: 'Supplement A is $0.25 a pound with 36% protein. What does one pound of protein cost from A, in dollars? Round to three decimals.',
          answer: 0.694,
          tolerance: 0.005,
          unit: 'dollars per lb of protein',
          hints: [
            'Divide the price per pound by the protein fraction.',
            '0.25 ÷ 0.36.',
          ],
          solution: '$0.25 ÷ 0.36 = $0.694. Each pound of protein from A costs about 69 cents.',
          after: '69 cents. Beside B at 71 cents, A is the better buy.',
        },
      },
      { say: 'Minerals are the gap grain leaves. Corn has plenty of phosphorus and very little calcium, so grain-heavy rations need limestone.' },
      {
        say: 'Limestone is about 38 percent calcium. Short 0.04 lb of calcium? Divide by 0.38: about a tenth of a pound of limestone a head.',
        board: {
          title: 'Filling a mineral gap',
          lines: [
            'Grain: lots of phosphorus, little calcium',
            'Ground limestone is about 38% calcium',
            'Short 0.04 lb calcium: 0.04 ÷ 0.38 = 0.105 lb',
            'Keep calcium at least equal to phosphorus',
          ],
        },
      },
      {
        lab: {
          title: 'Find the error on the sheet',
          at: 0,
          intro: 'Come to the demonstration table. A new hand wrote up a ration sheet and Lorne thinks it is wrong. Let us check it together.',
          steps: [
            {
              do: 'Read the sheet: 10 lb hay at 8% protein, 5 lb corn at 9%',
              see: 'The new hand wrote that the ration is 8.5 percent protein. He added the two percents and divided by two, as if the feeds were equal parts.',
            },
            {
              do: 'Work the true figure on the sheet',
              ask: 'Both feeds are in dry matter: 10 × 0.08 = 0.80 lb and 5 × 0.09 = 0.45 lb of protein in 15 lb. What is the ration protein?',
              replies: ['8.3%', '8.5%', '9.0%'],
              right: 0,
              why: '1.25 lb of protein ÷ 15 lb = 8.33%. You average by weight. Averaging the percents ignores how much of each feed there is.',
            },
            {
              do: 'Check the other lines of the sheet',
              see: 'The hay weight is listed as fed in one line and dry matter in another. Lorne circles it in red. Mixing the two bases is the most common error of all.',
            },
            {
              do: 'Write the correction on the sheet',
              ask: 'What is the best note for the new hand?',
              replies: ['Redo it by weight on one basis and show the multiplication', 'Round everything to a whole number', 'Use the larger percent'],
              right: 0,
              why: 'Show each pound of protein and keep the basis the same. A sheet that shows its work can be checked by anyone.',
            },
          ],
          record: 'In your own words: name the two mistakes on the sheet and how you would catch each.',
          after: 'Weight, not an average of percents, and one basis. Catch those two and most sheets are right.',
        },
      },
      { say: 'Cost comes last. Among rations that meet every need, choose the cheapest, and never cut a nutrient to save a few cents.' },
      {
        say: 'Five checks catch most mistakes: target between the feeds, one basis, multiply back, minerals covered, and cost.',
        board: {
          title: 'Five checks for a ration',
          lines: [
            'Target between the two feeds?',
            'One basis: all dry matter or all as fed',
            'Multiply back to prove the percent',
            'Calcium and phosphorus covered?',
            'Cheapest ration that still meets every need',
          ],
        },
      },
      {
        note: {
          prompt: 'Write the five checks in your own words, as a card you could tape above a feed scale.',
          example: 'Target between feeds. One basis. Multiply back. Minerals. Cost.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'The Pearson square gives percents, so multiply by the batch size and check the parts add to it.',
      'A mix lands between its parts, so a target outside both feeds is impossible.',
      'Choose supplements by cost per pound of protein, and fill mineral gaps with limestone and the like.',
      'Average by weight on one basis, never the percents, and always multiply back.',
    ],
    words: [
      { term: 'batch', means: 'one mixed load of feed, such as 200 lb or a ton' },
      { term: 'target', means: 'the nutrient level a mix is meant to reach' },
      { term: 'limestone', means: 'ground rock fed as a source of calcium' },
      { term: 'basis', means: 'the weight you count on, such as as fed or dry matter' },
    ],
    homework: {
      deed: 'Mix a batch on paper and write the sheet',
      how: '1. Choose two feeds with protein percents from tags, such as corn and a supplement. 2. Pick a target between them and a batch of 200 or 500 lb. 3. Use the Pearson square to find pounds of each. 4. Multiply back to prove the protein. 5. Write a one-page batch sheet with the numbers and one line on the cost per pound of protein of each feed.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'ansc201-9',
    title: 'Reading a forage test and a feed tag',
    minutes: 13,
    goals: [
      'Take a hay sample and read the lab report that comes back',
      'Compare two hays on a dry matter basis',
      'Write a short buying recommendation a client can act on',
    ],
    steps: [
      {
        say: 'This unit is about the job. People are paid to do what you practiced, so each lesson follows one real case. Today: a client about to buy hay.',
        board: {
          title: 'ANSC 201 · Lesson 9: Forage test and feed tag',
          lines: [
            'The case: Ruth is buying 40 bales of hay',
            'Sample it, send it, read the report',
            'Compare on a dry matter basis',
            'Tell her what to do, in writing',
          ],
        },
      },
      { say: 'Ruth keeps thirty beef cows. A neighbor is selling hay at a fair price and says it is good. Ruth asks you, as the herd technician, whether it is.' },
      { say: 'You cannot tell by looking. Color and smell help, but protein and digestibility are invisible. Only a lab test shows them, so you sample.' },
      {
        say: 'Use a hay probe, a hollow steel tube. Push it into the end of a bale and pull out a core. Take cores from many bales in the lot.',
        board: {
          title: 'Sampling hay',
          lines: [
            'Use a hay probe, pushed into the end of a bale',
            'Take cores from 10 or more bales of one lot',
            'Mix the cores in a clean bucket, fill one bag',
            'Label it: lot, cutting, date, your name',
          ],
        },
      },
      { say: 'Why many bales? One bale can be unusual. Mixed cores from the lot give a fair picture. Send them to a certified forage lab; extension can name one.' },
      {
        say: 'Back comes a report. Learn the five numbers that matter: dry matter, crude protein, ADF, NDF and TDN. Labs often add a dry matter column.',
        board: {
          title: 'Reading the report',
          lines: [
            'Dry matter %: how much is not water',
            'Crude protein %: the protein you are buying',
            'ADF: lower is more digestible',
            'NDF: higher means the animal eats less',
            'TDN %: the energy estimate; higher is better',
          ],
        },
      },
      { say: 'ADF and NDF are fiber measures. Plants get stemmier and tougher as they mature, so late-cut hay has higher fiber and lower energy than early-cut hay.' },
      { say: 'Two columns confuse people: as received and dry matter basis. As received has the water in. Compare hays on dry matter or you compare water.' },
      {
        check: {
          ask: 'Hay A tests 52% NDF and Hay B tests 60% NDF, other things equal. Which will a cow likely eat more of?',
          replies: ['Hay B, since more fiber fills her up', 'Hay A, since lower NDF means higher intake', 'Neither; NDF does not affect intake', 'Hay B, since it has more nutrients'],
          right: 1,
          why: 'High NDF fills the rumen and slows intake. Lower NDF hay is usually eaten in larger amounts, so it supports more production.',
        },
      },
      { say: 'Look at the hay too. Green color, leaves still on the stems, and no mold or dust are good signs, but they never replace a test.' },
      { say: 'Price it fairly: divide the price by the dry matter, then compare the reports, as you did in lesson 5. A cheap bale can be dear protein.' },
      {
        check: {
          ask: 'Ruth is buying a lot of 200 bales. Which sample gives the fairest picture of it?',
          replies: ['One core from the nearest bale', 'A handful from the top of the best-looking bale', 'The bale the seller picks out', 'Cores from ten or more bales, mixed into one bag'],
          right: 3,
          why: 'Bales vary, so one bale can mislead. A mix of cores from many bales of one lot gives a sample that stands for the lot.',
        },
      },
      {
        lab: {
          title: 'Read Ruth’s hay report',
          at: 2,
          intro: 'Come to the feed bench. Lorne has the lab report for the hay Ruth is considering. Read it with me.',
          steps: [
            {
              do: 'Read the as-received column',
              see: 'It shows 10% moisture and 8.1% crude protein as received. The hay is 90% dry matter, so the protein is figured with the water still in.',
            },
            {
              do: 'Move to the dry matter column',
              ask: 'The lab shows 8.1% protein as received at 90% DM. What is it on a dry matter basis?',
              replies: ['7.3%', '9.0%', '8.1%'],
              right: 1,
              why: '8.1 ÷ 0.90 = 9.0%. Dividing by the DM fraction removes the water from the comparison.',
            },
            {
              do: 'Read the ADF and NDF',
              see: 'ADF is 36% and NDF is 60%. Lorne frowns. Those are the numbers of mature, stemmy grass hay: fine for dry cows, thin for a cow nursing a calf.',
            },
            {
              do: 'Match the hay to the cow',
              ask: 'This 9% protein hay is offered to cows with young calves. What is the best advice?',
              replies: ['Feed it alone; it is fine for any cow', 'Buy it only if a protein supplement is added to the plan', 'Refuse it; all grass hay is useless'],
              right: 1,
              why: 'Cows nursing calves need more protein than 9% hay gives. The hay may still be a good buy if the shortfall is filled with a supplement.',
            },
          ],
          record: 'In your own words: which columns of a forage report do you read first, and why?',
          after: 'Dry matter basis first, then protein and fiber. The report tells you what the bale will do.',
        },
      },
      { say: 'Feed tags work the same way for bagged feed. The guaranteed analysis lists minimum protein and fat and maximum fiber. Read directions too.' },
      {
        say: 'Always read the cautions on a tag. Some feeds carry warnings like “do not feed to sheep” or “do not feed to horses.” Those are not decoration.',
        board: {
          title: 'Reading a feed tag',
          lines: [
            'Guaranteed analysis: min protein, min fat, max fiber',
            'Ingredients: what is in it, by weight order',
            'Directions: species, amount and age',
            'Cautions: “do not feed to …” is a hard rule',
          ],
        },
      },
      {
        solve: {
          title: 'Protein on a dry matter basis',
          prompt: 'A hay report shows 8.1% crude protein as received and 10% moisture. What is the crude protein on a dry matter basis, in percent?',
          answer: 9,
          tolerance: 0.1,
          unit: '% crude protein, DM basis',
          hints: [
            'The hay is 90% dry matter, since 10% is moisture.',
            'Divide 8.1 by 0.90.',
          ],
          solution: 'DM = 100 − 10 = 90%, or 0.90. Protein on a DM basis = 8.1 ÷ 0.90 = 9.0%.',
          after: 'Nine percent on a dry matter basis. That is the number you compare with her requirement.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why do you sample many bales and compare reports on a dry matter basis?',
          look: ['sample', 'bales', 'dry matter', 'water'],
          model: 'One bale can be unusual, so cores from many bales of one lot give a fair picture. Reports include water in the as-received column, so you compare on a dry matter basis to compare the feed itself.',
        },
      },
      {
        code: {
          title: 'Tell Ruth what to do',
          kind: 'write',
          prompt: 'Write Ruth a short email recommending whether to buy the hay. Use the report: 9% protein, 60% NDF, 36% ADF on a dry matter basis. Say what the hay suits and one thing she must do.',
          starter: 'Ruth, the hay is okay.',
          tests: [
            { name: 'Between 45 and 110 words', words: [45, 110] },
            { name: 'Gives the protein figure', uses: '9\\s?(%|percent)' },
            { name: 'Says what the hay is good for', uses: 'dry cows|dry cow|maintenance|nursing|calves' },
            { name: 'Names a supplement or next step', uses: 'supplement|protein|test|sample|mineral' },
            { name: 'At least three sentences', sentences: [3, null] },
          ],
          hints: [
            'Open with the answer: buy it, or buy it only with a plan.',
            'Give the protein figure and say which cows the hay suits.',
          ],
          solution: 'Ruth, the hay is worth buying for your dry cows. It tests 9% protein with 60% NDF on a dry matter basis, which is enough for cows that are not nursing. For cows with young calves it is thin, so add a protein supplement. Please ask for a sample from each lot you buy, and I will read the report with you.',
          review: 'A clear recommendation, the numbers from the report, which animals it suits and one action.',
          after: 'That is a note an employer would be glad to see: the answer, the number, the reason, the next step.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Sample many bales of a lot with a probe, and send the mix to a certified lab.',
      'Read dry matter, crude protein, ADF, NDF and TDN, and compare hays on a dry matter basis.',
      'Divide as-received protein by the DM fraction to get it on a dry matter basis.',
      'On a feed tag, read the guaranteed analysis, directions and cautions, then tell the client what to do.',
    ],
    words: [
      { term: 'hay probe', means: 'a hollow steel tube used to take a core sample from a bale' },
      { term: 'ADF', means: 'acid detergent fiber; the hardest fiber, so lower is more digestible' },
      { term: 'NDF', means: 'neutral detergent fiber; total fiber, so higher means lower intake' },
      { term: 'TDN', means: 'total digestible nutrients; an estimate of the energy in a feed' },
      { term: 'guaranteed analysis', means: 'the minimum or maximum nutrient levels promised on a feed tag' },
    ],
    homework: {
      deed: 'Read a real forage report or feed tag and summarize it',
      how: '1. Find a real hay report or feed tag. Ask a farm store, a neighbor, an extension office, or search for a sample forage report online. 2. Write down dry matter, crude protein, ADF, NDF and TDN, or the tag’s guaranteed analysis. 3. Put protein on a dry matter basis. 4. Write a five-sentence recommendation to an imaginary client: what animals it suits and what it lacks.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'ansc201-10',
    title: 'A winter feed budget in a spreadsheet',
    minutes: 13,
    goals: [
      'Build a winter feed budget in a spreadsheet with clear formulas',
      'Work out tons of hay and the daily cost per cow',
      'Test the budget against a price rise and a wasteful feeder',
    ],
    steps: [
      {
        say: 'Ruth bought the hay. Now her bank asks the question every farmer gets asked: how much will winter feed cost? The tool for that is a spreadsheet.',
        board: {
          title: 'ANSC 201 · Lesson 10: A winter feed budget',
          lines: [
            'The case: 30 cows, 120 days of winter',
            'Inputs in cells, math in formulas',
            'Tons of hay, cost per cow per day',
            'Test it: price up, waste up',
          ],
        },
      },
      { say: 'Use Excel or Google Sheets, either works. Put every number you might change in its own labeled cell, and never type it into a formula.' },
      {
        say: 'Here are Ruth’s inputs: thirty cows of 1,200 pounds, eating 2.5 percent of weight in dry matter. Hay is 90 percent DM. Winter is 120 days.',
        board: {
          title: 'Inputs, each in its own cell',
          lines: [
            'B1 Cows: 30 · B2 Weight (lb): 1,200',
            'B3 Intake (fraction of weight): 0.025',
            'B4 Hay DM fraction: 0.90 · B5 Days: 120',
            'B6 Waste: 0.10 · B7 Price per ton: $200',
          ],
        },
      },
      { say: 'Now formulas. Dry matter per cow per day is weight times intake: 1,200 times 0.025 is 30 pounds. In a sheet that is the formula equals B2 times B3.' },
      {
        say: 'Hay as fed per cow is that dry matter divided by the DM fraction, then lifted for waste. A chain of formulas shows your reasoning.',
        board: {
          title: 'Formulas, one step per row',
          lines: [
            'DM per cow = B2 × B3 → 30 lb',
            'As fed per cow = DM ÷ B4 → 33.3 lb',
            'With waste = as fed × (1 + B6) → 36.7 lb',
            'Herd total = with waste × B1 × B5',
          ],
        },
      },
      { say: 'The herd total is 36.7 pounds times 30 cows times 120 days. That is about 132,000 pounds, or 66 tons. At $200 a ton the hay costs about $13,200.' },
      {
        check: {
          ask: 'In the sheet, the waste factor is in cell B6. A friend types 0.10 straight into the formula instead. What is the problem?',
          replies: ['None; the answer is the same', 'The sheet cannot calculate it', 'The waste cannot be changed in one place or seen by a reader', 'It makes the answer wrong by 10%'],
          right: 2,
          why: 'Hiding numbers in formulas makes a budget hard to test or check. Put each input in a labeled cell so you can change it once and everyone can see it.',
        },
      },
      { say: 'Keep the sheet tidy: inputs together at the top, formulas below, and a short note beside each unit so the next reader never has to guess.' },
      { say: 'Round only at the end. If you round at every step, small errors pile up, and the bill drifts away from the truth.' },
      {
        check: {
          ask: 'The herd needs 132,000 lb of hay as fed. How many tons is that?',
          replies: ['66 tons', '264 tons', '6.6 tons', '132 tons'],
          right: 0,
          why: 'A ton is 2,000 lb, so 132,000 ÷ 2,000 = 66 tons. Dividing by 1,000 is the common slip and doubles the answer.',
        },
      },
      {
        lab: {
          title: 'Read Lorne’s budget sheet',
          at: 0,
          intro: 'Come to the demonstration table. Lorne has printed his winter budget sheet. Let us read it and find what breaks it.',
          steps: [
            {
              do: 'Read the formula for dry matter per cow',
              ask: 'Weight is in B2 and intake is 0.025 in B3. Which formula gives dry matter per cow?',
              replies: ['=B2*B3', '=B2+B3', '=B2/B3'],
              right: 0,
              why: 'Dry matter is weight times the intake fraction. Adding or dividing gives nonsense, so read what each formula does before trusting it.',
            },
            {
              do: 'Change the price per ton to $240',
              see: 'Lorne changes one cell. The herd total jumps from about $13,200 to about $15,840 at once. That is the point of putting inputs in cells.',
            },
            {
              do: 'Change the waste from 10% to 20%',
              ask: 'Waste doubles because the feeder drops hay in the mud. What happens to hay needed?',
              replies: ['It stays the same', 'It rises by about 9%, about 72 tons instead of 66', 'It doubles to 132 tons'],
              right: 1,
              why: 'The factor goes from 1.10 to 1.20, so tons rise by 1.20 ÷ 1.10, or about 9%. Waste moves the whole bill, so it is worth a ring feeder or a tarp.',
            },
            {
              do: 'Check the units on the last row',
              see: 'The sheet multiplies pounds by cows and days, then divides by 2,000 to get tons. Lorne writes “÷ 2,000” in a note beside it. A missing unit note is the most common sheet error.',
            },
          ],
          record: 'In your own words: why should a budget sheet put every input in its own cell?',
          after: 'One input, one cell, every formula pointing at it. That is a sheet anyone can check.',
        },
      },
      { say: 'Real winters are not average. Cows need more energy in a hard cold snap, so a careful budget keeps a margin for extra hay.' },
      { say: 'Three mistakes ruin budgets. Mixing pounds and tons. Forgetting waste. And forgetting that cows eat more as they grow or the weather turns cold.' },
      { say: 'A bank or a boss wants a worst case beside the plan. Set price and waste to bad values and see the bill. A budget that holds is a safe one.' },
      {
        solve: {
          title: 'Tons of hay for the winter',
          prompt: '30 cows eat 36.7 lb of hay as fed each per day, waste included. Winter lasts 120 days. How many tons of hay does Ruth need? Round to the nearest ton.',
          answer: 66,
          tolerance: 1,
          unit: 'tons',
          hints: [
            'Total pounds = 36.7 × 30 × 120.',
            'Divide by 2,000 pounds a ton.',
          ],
          solution: '36.7 × 30 × 120 = 132,120 lb. Divide by 2,000: 66.06, which is 66 tons.',
          after: 'Sixty-six tons. She can order with a number, not a guess.',
        },
      },
      {
        solve: {
          title: 'Hay cost per cow per day',
          prompt: 'Each cow eats 36.7 lb of hay as fed a day, waste included, and hay costs $200 a ton. What does hay cost per cow per day, in dollars? Round to two decimals.',
          answer: 3.67,
          tolerance: 0.02,
          unit: 'dollars per cow per day',
          hints: [
            'A pound of hay costs $200 ÷ 2,000.',
            '36.7 × $0.10.',
          ],
          solution: 'A pound costs 200 ÷ 2,000 = $0.10. A cow eats 36.7 lb, so 36.7 × 0.10 = $3.67 a day.',
          after: '$3.67 a day. Every cow, every day, and now Ruth can see it.',
        },
      },
      {
        say: 'Finish with the message. Send totals first, assumptions second and the worst case last, with the sheet attached.',
        board: {
          title: 'Telling the bank',
          lines: [
            'Total first: 66 tons, about $13,200',
            'Assumptions: waste 10%, price $200, 120 days',
            'Worst case: price $240, waste 20%',
            'Attach the sheet; name who to call with questions',
          ],
        },
      },
      {
        note: {
          prompt: 'Write the order of a good budget message, in your own words, and why the totals come first.',
          example: 'Totals, assumptions, worst case. The reader wants the answer first.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Put every input in its own labeled cell, and build the math from formulas that point at them.',
      'Hay per cow per day is dry matter divided by the DM fraction, lifted for waste, times cows and days.',
      'Test the budget with a higher price and more waste, and keep pounds and tons straight.',
      'Tell the reader the total first, then the assumptions and the worst case.',
    ],
    words: [
      { term: 'input', means: 'a number you may change, kept in its own cell' },
      { term: 'formula', means: 'a cell that calculates from other cells' },
      { term: 'assumption', means: 'a number you chose rather than measured, such as waste' },
      { term: 'worst case', means: 'the result if price and waste turn out badly' },
    ],
    homework: {
      deed: 'Build a small feed budget in a spreadsheet',
      how: '1. Open Google Sheets or Excel. 2. Put inputs in labeled cells: animals, weight, intake fraction, hay DM, days, waste, price per ton. 3. Write formulas for dry matter, pounds as fed, tons and total cost. 4. Change the price and waste and note what happens. 5. Save the sheet and write a three-line message with the total, the assumptions and the worst case.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'ansc201-11',
    title: 'Feed safety, rules and honest records',
    minutes: 13,
    goals: [
      'Name the common feed hazards for each species',
      'Explain why medicated feed needs a label, a record and a vet',
      'Write a feed record someone else can trust',
    ],
    steps: [
      {
        say: 'Feeding is not only arithmetic. A bag that is right for one species can sicken another. These are the rules and habits that keep animals safe.',
        board: {
          title: 'ANSC 201 · Lesson 11: Feed safety and records',
          lines: [
            'The case: a neighbor with sheep and a horse',
            'Species hazards: copper, urea, monensin',
            'Medicated feed, labels, withdrawal',
            'Records you can trust',
          ],
        },
      },
      { say: 'Dana boards a few sheep and a horse beside Ruth. She bought cheap cattle feed and asks if it is fine for all of them. Let us look.' },
      {
        say: 'First, copper. Sheep are very sensitive to it, and cattle feed can carry enough to poison them over weeks. Match the species on the tag.',
        board: {
          title: 'Species hazards',
          lines: [
            'Sheep: too much copper can poison them',
            'Horses: monensin, an additive in some cattle feed, is toxic',
            'Non-ruminants: no urea; it is a nitrogen source for ruminants',
            'Rule: feed the species the tag names',
          ],
        },
      },
      { say: 'Monensin is a feed additive that helps cattle use feed. It is safe at the label dose for cattle and deadly to horses.' },
      { say: 'Urea is a cheap nitrogen source that rumen microbes turn into protein. Use small amounts, introduced slowly. It is not safe for pigs or horses.' },
      {
        check: {
          ask: 'Dana’s cattle feed tag says “contains monensin, do not feed to horses.” She keeps a horse. What is the right move?',
          replies: ['Feed a small amount to the horse', 'Feed it only in the morning', 'Mix it half and half with horse feed', 'Never feed it to the horse; buy feed made for horses'],
          right: 3,
          why: 'Monensin is toxic to horses even in small amounts. A tag caution is a hard rule, so use a feed made for the species.',
        },
      },
      { say: 'Mold is the next hazard. Moldy hay or grain can carry toxins that sicken or abort animals. Never feed visible mold or hide it in a mix.' },
      {
        say: 'Now medicated feed. Some feeds carry drugs to treat or prevent disease. In the U.S., certain antibiotic feeds need a vet’s written directive.',
        board: {
          title: 'Medicated feed',
          lines: [
            'Follow the label: dose, species, days',
            'In the U.S., some antibiotic feeds need a vet’s VFD',
            'Withdrawal time: days before an animal can go to market',
            'Keep the tag, the lot number and the dates',
          ],
        },
      },
      { say: 'A withdrawal time is the days after the last dose before meat or milk can be sold. Selling early can leave residues in food. It is the law.' },
      { say: 'Mixers carry drugs over. Clean or flush a mixer after medicated feed, or the next unmedicated batch gives animals a dose by accident.' },
      {
        say: 'Run five quick checks before you open any bag, every time. They take a minute, and they have saved many animals.',
        board: {
          title: 'Before you feed a bag',
          lines: [
            'Tag: is this feed made for this species?',
            'Cautions: any “do not feed to …” line?',
            'Condition: damp, moldy, dusty or off-smelling?',
            'Medicated? Check the dose, the days and the vet’s order',
            'Record: lot number, date, who it went to',
          ],
        },
      },
      {
        check: {
          ask: 'Pigs ate medicated feed with a 14-day withdrawal. Their last feeding was March 10. Can they be sold on March 15?',
          replies: ['No, not before March 24', 'Yes, five days is enough', 'Yes, if they look healthy', 'Only if the feed was not mixed'],
          right: 0,
          why: 'Withdrawal counts from the last dose: March 10 plus 14 days is March 24 at the earliest. Looking healthy does not clear a residue, and if you are unsure how the label counts the days, ask the vet.',
        },
      },
      { say: 'Keep feed records as long as your buyer, your vet or your state asks. Ask which, because some programs need them for years.' },
      {
        lab: {
          title: 'Check the feed before it is fed',
          at: 1,
          intro: 'Come to the stalls. Dessa has a bag of feed for the sheep pen and wants a second pair of eyes on the tag before she fills the trough.',
          steps: [
            {
              do: 'Read the species line on the tag',
              ask: 'The tag says “for beef and dairy cattle only. Contains added copper.” The pen holds sheep. What do you do?',
              replies: ['Feed it; all feed is basically the same', 'Do not feed it; get a sheep feed', 'Feed half the usual amount'],
              right: 1,
              why: 'Copper is added at a level that suits cattle, and sheep are far more sensitive. Cutting the amount does not make the wrong feed right.',
            },
            {
              do: 'Check the bag for mold or damp',
              see: 'The corner is damp and a few kernels have a gray fuzz. Dessa sets the bag aside for the farm manager. She will not feed it, and she will not mix it into the rest.',
            },
            {
              do: 'Look at the medicated feed record',
              ask: 'Dessa wrote the lot number and start date. Why does she keep that?',
              replies: ['It looks neat', 'It lets anyone trace what was fed, when, and the withdrawal date', 'The vet charges less for it'],
              right: 1,
              why: 'With a lot number and dates, anyone can work out the withdrawal date and trace a problem to one bag. A record is only useful if it says who, what and when.',
            },
            {
              do: 'Flush the mixer before the next batch',
              see: 'Lorne runs a few pounds of plain grain through the mixer and bins them as waste, so the unmedicated batch carries nothing over.',
            },
          ],
          record: 'In your own words: name two things to check on a bag of feed before you feed it.',
          after: 'Tag, species, condition, record. Four quick checks keep a farm out of trouble.',
        },
      },
      { say: 'A word on ethics. Never cut feed or water to hit a number. A feed plan that saves money by leaving animals hungry is not a good plan, it is neglect.' },
      { say: 'If a rule is unclear, ask a vet or the extension office. You do not have to know every rule. You have to know when to stop and ask.' },
      {
        solve: {
          title: 'Mineral for the pen',
          prompt: 'The mineral tag says feed 4 oz per head per day. For 30 head over 30 days, how many pounds of mineral are needed? There are 16 oz in a pound.',
          answer: 225,
          unit: 'lb of mineral',
          hints: [
            'Ounces needed = 4 × 30 head × 30 days.',
            '3,600 ounces. Divide by 16 to get pounds.',
          ],
          solution: '4 oz × 30 head × 30 days = 3,600 oz. 3,600 ÷ 16 = 225 lb.',
          after: '225 pounds. Always convert ounces to pounds before you order.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why is a feed tag’s caution a hard rule, and what should a feed record always show?',
          look: ['species', 'toxic', 'lot', 'date'],
          model: 'Some additives or minerals are safe for one species and poisonous to another, so a caution like “do not feed to sheep” or “horses” is a hard rule. A good record shows what was fed, to whom, the lot number and the dates, so it can be traced.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Match the feed to the species: copper hurts sheep, monensin and urea hurt others.',
      'Never feed visibly moldy feed, and read every caution on a tag as a hard rule.',
      'Medicated feed needs a label, a lot number and dates, and some need a vet’s directive.',
      'Never cut feed or water to hit a number, and ask a vet or extension when a rule is unclear.',
    ],
    words: [
      { term: 'monensin', means: 'a feed additive for cattle that is toxic to horses' },
      { term: 'urea', means: 'a cheap nitrogen source safe only for ruminants and only in small, slowly introduced amounts' },
      { term: 'withdrawal time', means: 'days required after the last dose before meat or milk can be sold' },
      { term: 'VFD', means: 'veterinary feed directive; a vet’s written order for certain medicated feeds in the U.S.' },
      { term: 'lot number', means: 'a code on a bag that traces it to one batch' },
    ],
    homework: {
      deed: 'Make a feed safety checklist from real tags',
      how: '1. Read the tags on two real feeds or minerals at a farm store, or look up examples online. 2. Write the species each is for and any “do not feed to” caution. 3. Note one hazard for each of sheep, horses and cattle. 4. Make a six-line checklist you would tape inside a feed room, covering tag, species, mold, record, medicated feed and who to ask.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'ansc201-12',
    title: 'Handing off a feeding plan',
    minutes: 13,
    goals: [
      'Write a feeding plan another person can follow without you',
      'Score body condition and tell what it says about the ration',
      'Name the signs that mean call the manager or the vet',
    ],
    steps: [
      {
        say: 'Good feeding is only as good as the person who does it tomorrow. A plan that lives in your head fails the day you are sick.',
        board: {
          title: 'ANSC 201 · Lesson 12: The handoff',
          lines: [
            'The case: Lorne is away; a new hand covers',
            'What the plan must say',
            'Body condition: how the animal reports back',
            'When to call for help',
          ],
        },
      },
      { say: 'Lorne is on vacation for a week, and a new hand will feed the barn. You write the plan so nothing goes wrong. You write for a stranger.' },
      { say: 'A stranger does not know the cows’ names or why. They need numbers, in order, in plain words, on one page they can read at the feed room door.' },
      {
        say: 'Put five things in every plan: who, what, how much, when, and what to watch for. Write amounts as pounds as fed, as the scale reads.',
        board: {
          title: 'A plan another person can follow',
          lines: [
            'Who: pen and animals; what: each feed',
            'How much: pounds as fed per head per feeding',
            'When: times, and the order of the pens',
            'Watch for: signs to report; who to call',
          ],
        },
      },
      { say: 'Say how feed is measured. A “scoop” means nothing until you say a full scoop of corn is 2.5 pounds. Put a weight on every unit.' },
      { say: 'Water goes in the plan too. Write when troughs are checked and what to do if they freeze. Animals last days without feed, not without water.' },
      {
        check: {
          ask: 'Which line in a feeding plan is clearest for a new hand?',
          replies: ['Give the cows a good scoop of corn', 'Feed corn as usual', 'Give each cow in pen 2 one scoop of corn (2.5 lb) at 7 AM and 4 PM', 'Feed corn as needed'],
          right: 2,
          why: 'Only the third line says who, what, how much and when, with a weight for the scoop. The others depend on knowing the farm already.',
        },
      },
      { say: 'Now the animal’s report card: body condition. Beef cows are scored 1, very thin, to 9, very fat, by sight and touch. Dairy cows use 1 to 5.' },
      {
        say: 'A beef cow at 5 or 6 is in good shape before calving. Under 5 is thin and needs feed. 7 or more is fat. Score the same way each time.',
        board: {
          title: 'Body condition score (beef, 1 to 9)',
          lines: [
            '1–3: thin; ribs and spine easy to see',
            '4: a little thin; add feed',
            '5–6: good; ribs felt with some pressure',
            '7–9: fat; fat pads over ribs and tailhead',
          ],
        },
      },
      {
        say: 'List the signs that mean call for help, and give the number. A new hand should never have to guess when to bother someone.',
        board: {
          title: 'Call the manager or the vet if',
          lines: [
            'An animal off feed or standing apart, head low',
            'Loose, watery manure or blood in it',
            'Limping, or trouble breathing',
            'A swollen left side on a cow (bloat)',
          ],
        },
      },
      { say: 'Re-score the herd every few weeks and write the score down. One score is a snapshot. A row of scores shows whether the ration is working.' },
      {
        check: {
          ask: 'A beef cow scores 3 a month before calving, and the goal is 5 or 6. What should the plan do?',
          replies: ['Cut her feed', 'Raise her feed and re-score in a few weeks', 'Nothing; 3 is ideal', 'Move her to a smaller pen'],
          right: 1,
          why: 'A 3 is thin. She needs more energy now, because calving and nursing will draw on her body. Re-scoring shows whether the change worked.',
        },
      },
      {
        lab: {
          title: 'Score a cow and read the pen',
          at: 1,
          intro: 'Come to the stalls. Dessa has a cow in the stall and the pen is waiting on the day’s feed. Let us score her and read what she tells us.',
          steps: [
            {
              do: 'Look at the cow from behind and the side',
              see: 'Her ribs are not visible and her hips are rounded but not padded. Dessa presses along the ribs: she can feel them with firm pressure. That is a score of about 5.',
            },
            {
              do: 'Compare with the plan’s goal',
              ask: 'The plan says the cows should be 5 to 6 before calving. She is a 5. What does that say?',
              replies: ['She needs more grain right away', 'She is on target; keep the ration the same', 'She is too fat; cut the hay'],
              right: 1,
              why: 'A score of 5 is inside the goal range. Changing a ration that works would only cost money and upset the rumen.',
            },
            {
              do: 'Check the trough and the water',
              see: 'The trough is clean, with a little feed left over: the right amount. The water is open and fresh. Dessa writes “trough clean, water ok” on the clipboard.',
            },
            {
              do: 'Spot the animal to report',
              ask: 'One cow stands apart with her head low and has not touched her feed. What should the new hand do?',
              replies: ['Ignore it; she will eat later', 'Give her extra grain', 'Note her ear tag and call the manager or the vet'],
              right: 2,
              why: 'Going off feed is often the first sign of illness. A quick call early costs little. Waiting costs more.',
            },
          ],
          record: 'In your own words: what are the signs on a clipboard that tell a new hand the feeding is going right?',
          after: 'Score, trough, water, and a call for the odd one. That is a handoff that works.',
        },
      },
      { say: 'Write those signs into the plan with a phone number beside them, so the new hand can reach someone at once.' },
      { say: 'End the plan with what changed lately. If a pen just moved to new hay, the new hand must know why the cows may eat differently.' },
      {
        code: {
          title: 'Write the handoff note',
          kind: 'write',
          prompt: 'Write a short handoff note for a new hand feeding pen 2: 12 cows, 2.5 lb scoops of corn. Include the amount, the times, water, and when to call.',
          starter: 'Feed pen 2 as usual.',
          tests: [
            { name: 'Between 50 and 130 words', words: [50, 130] },
            { name: 'Gives an amount in pounds', uses: '(lb|pound)' },
            { name: 'Says when to feed', uses: '(AM|PM|morning|evening|a\\.m\\.|p\\.m\\.)' },
            { name: 'Covers water', uses: 'water' },
            { name: 'Says when to call someone', uses: 'call' },
          ],
          hints: [
            'Open with who gets what: pen 2, how much corn, how it is measured.',
            'Add the times, the water check, and one sign that means call the manager.',
          ],
          solution: 'Pen 2 has 12 cows. Give each cow one scoop of corn, 2.5 lb, at 7 AM and at 4 PM, and fill the hay feeder after each feeding. Check that the trough water is open and clean at both visits, and break the ice if it has frozen. Write down any cow that leaves her feed. If one stands apart with her head low, call the manager right away.',
          review: 'Amount with a weight, times, water, and a clear sign to call; plain words a stranger can follow.',
          after: 'A new hand could follow that without you. That is the whole job of a handoff.',
        },
      },
      {
        note: {
          prompt: 'Write the five things every feeding plan must say, in your own words.',
          example: 'Who, what, how much, when, and what to watch for.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Write a plan for a stranger: who, what, how much, when, and what to watch for.',
      'Put amounts in pounds as fed, give a weight for every scoop, and write water into the plan.',
      'Body condition scores tell you if the ration is working, so score the same way each time.',
      'Put the signs that mean call for help in the plan, with a number.',
    ],
    words: [
      { term: 'handoff', means: 'passing a job to another person with the information they need' },
      { term: 'body condition score', means: 'a 1 to 9 score of beef cow fatness (1 to 5 for dairy), judged by sight and touch' },
      { term: 'trough', means: 'the long open box animals eat or drink from' },
      { term: 'ear tag', means: 'a numbered tag in an animal’s ear used to name it in records' },
    ],
    homework: {
      deed: 'Write a one-page feeding handoff for any animal',
      how: '1. Choose an animal you can learn about: a pet, a friend’s animal, or a farm animal from an extension page. 2. Write who, what, how much (with weights), when, water, and what to watch for. 3. Add the signs that mean call a vet or manager. 4. Have a friend read it and tell you any line they would have to guess. 5. Fix those lines and save the page.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'ansc201-13',
    title: 'Project: plan a feeding plan',
    minutes: 13,
    goals: [
      'Choose one animal and a question your project will answer',
      'List what to collect and get permission to collect it',
      'Set a safe, simple plan for four sittings of homework',
    ],
    steps: [
      {
        say: 'Now the last unit. For four lessons you build one real thing: a feeding plan and a four-week feed log. It is yours to keep and to show.',
        board: {
          title: 'ANSC 201 · Lesson 13: Plan the project',
          lines: [
            'The project: a feeding plan and feed log',
            'Lesson 13: plan · 14: do · 15: improve · 16: show',
            'One real animal, one clear question',
            'Safe: you study and propose, you do not change feed',
          ],
        },
      },
      { say: 'The animal can be your own pet, a friend’s or neighbor’s, or one at a stable or farm you can visit. You must be able to weigh its feed.' },
      { say: 'No animal nearby? Pick a paper animal, like a 1,000 pound steer, and use extension pages for the numbers. The skills are the same.' },
      { say: 'Start by asking permission. Tell the owner you want to record what the animal eats, check it against published needs, and share what you find.' },
      {
        say: 'Next, decide what to collect. Write the list before you start, so each sitting has a job and nothing is missed.',
        board: {
          title: 'What to collect',
          lines: [
            'Species, age, weight (or a fair estimate) and job',
            'Every feed given: type, amount per feeding, times',
            'Water, pasture and treats; who does the feeding',
            'Body condition and anything the owner worries about',
          ],
        },
      },
      { say: 'The job means the stage: growing, maintenance, working, pregnant or milking. A pony at rest and one in training need different feed.' },
      {
        say: 'Now a question. A project without a question is just a pile of notes. Pick one sentence the finished project will answer, and keep it small.',
        board: {
          title: 'A good project question',
          lines: [
            'Small: one animal, four weeks',
            'Answerable with your numbers',
            'Example: does Maple’s feed meet her protein need?',
            'Example: what does Maple’s feed cost per day?',
          ],
        },
      },
      {
        check: {
          ask: 'Which is the best question for a four-week feeding project?',
          replies: ['What is the best feed in the world?', 'Does this pony’s ration meet her protein need, and what does it cost a day?', 'Why do animals eat?', 'How can the whole farm save money?'],
          right: 1,
          why: 'It is about one animal, can be answered with your own numbers, and fits four weeks. The others are too big to finish.',
        },
      },
      { say: 'Find the requirements early. An extension page on your species lists dry matter intake and protein need for the animal’s stage. Note both.' },
      {
        say: 'Set the safety rules now. You are a student studying a feeding plan. You do not change what anyone feeds, and you never treat an animal.',
        board: {
          title: 'Safety rules for the project',
          lines: [
            'Ask the owner first, and work with them present',
            'Record what is fed; do not change it yourself',
            'Share ideas as suggestions to the owner or the vet',
            'If an animal looks sick or very thin, tell the owner',
          ],
        },
      },
      {
        check: {
          ask: 'While recording, you think the neighbor’s horse looks thin. What should you do?',
          replies: ['Quietly start feeding her extra grain', 'Tell the owner what you noticed, kindly, and suggest asking a vet', 'Say nothing and keep logging', 'Post a photo online'],
          right: 1,
          why: 'The owner decides and a vet advises. Your job is to record and to raise the concern kindly, never to change the feed on your own.',
        },
      },
      { say: 'Be ready to show your numbers. Keep your notes where you can find them, because the owner may ask how you got a figure.' },
      { say: 'Plan the four sittings. This lesson: choose and plan. Next: collect the numbers and the log. Then: check and improve. Last: finish and show.' },
      { say: 'Sample plan: Maple, a 500 pound pony at a friend’s stable, kept at maintenance. Question: does her feed meet her protein need, and what does it cost?' },
      {
        solve: {
          title: 'Maple’s hay target',
          prompt: 'A 500 lb pony eats about 2% of her body weight in dry matter a day. Her hay is 90% dry matter. How many pounds of hay as fed is that if hay were her only feed? Round to one decimal.',
          answer: 11.1,
          tolerance: 0.1,
          unit: 'lb of hay as fed',
          hints: [
            'Dry matter per day is 500 × 0.02.',
            '10 lb of DM. Divide by 0.90 to get it as fed.',
          ],
          solution: 'DM = 500 × 0.02 = 10 lb. As fed = 10 ÷ 0.90 = 11.1 lb of hay.',
          after: 'About eleven pounds. That is the target your log will be checked against.',
        },
      },
      {
        explain: {
          ask: 'In your own words: describe your project’s animal, your question, and the one safety rule you will follow.',
          look: ['animal', 'question', 'owner', 'feed'],
          model: 'I will study a pony kept at maintenance. The question is whether her feed meets her protein need and what it costs a day. I will ask the owner first and I will record only; I will not change the feed myself.',
        },
      },
      {
        code: {
          title: 'Write your project plan',
          kind: 'write',
          prompt: 'Write your project plan in a short paragraph: the animal, your question, what you will record for four weeks, and who gave permission.',
          starter: 'I will look at feed.',
          tests: [
            { name: 'Between 50 and 140 words', words: [50, 140] },
            { name: 'Names the animal or group', uses: 'pony|horse|cow|steer|goat|sheep|dog|cat|hens|chickens|pigs|rabbit|animal' },
            { name: 'States a question', uses: 'question|whether|does|how much|what does' },
            { name: 'Mentions permission or the owner', uses: 'permission|owner|asked|agreed' },
            { name: 'Mentions four weeks or the log', uses: 'four weeks|4 weeks|log|record' },
          ],
          hints: [
            'Name the animal, its weight and its job.',
            'State your question, then what you will record and who agreed.',
          ],
          solution: 'I will study Maple, a 500 lb pony at maintenance at my friend’s stable. My question is whether her feed meets her protein need and what it costs per day. For four weeks I will log what she is fed at each feeding, weighing the scoops. Her owner has given permission and will be present, and I will only record and suggest, not change her feed.',
          review: 'A named animal, one clear question, what is recorded, permission from the owner, and that the student only records.',
          after: 'That is a plan a teacher or an owner could sign off on.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Choose one animal you can watch, or a paper animal, and ask the owner’s permission.',
      'List what to collect before you start, and name the animal’s stage.',
      'Write one small question your numbers can answer in four weeks.',
      'You record and suggest; the owner and the vet decide what the animal is fed.',
    ],
    words: [
      { term: 'project question', means: 'one small question your project’s numbers will answer' },
      { term: 'stage', means: 'the animal’s job: growing, maintenance, working, pregnant or milking' },
      { term: 'requirement', means: 'the amount of a nutrient the animal needs, from a published table' },
      { term: 'permission', means: 'the owner’s agreement that you may watch and record' },
    ],
    homework: {
      deed: 'Choose your animal and write your project plan',
      how: '1. Pick one animal or flock, or a paper animal. 2. Ask the owner’s permission and say what you will and will not do. 3. Write what you will collect: weight, stage, every feed, times, water and body condition. 4. Find the animal’s dry matter intake and protein need on an extension page and write them down. 5. Write your one-paragraph plan with its question.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'ansc201-14',
    title: 'Project: collect the numbers',
    minutes: 13,
    goals: [
      'Weigh and log what the animal is really fed',
      'Turn a feed log into dry matter, protein and cost per day',
      'Avoid the habits that spoil the numbers',
    ],
    steps: [
      {
        say: 'Your plan is written. Today you collect the numbers. Good data makes everything after it easy, and clever math cannot save bad data.',
        board: {
          title: 'ANSC 201 · Lesson 14: Collect the numbers',
          lines: [
            'Weigh what is really fed',
            'Log every feeding, the same way each time',
            'Convert: as fed to dry matter, protein, cost',
            'Keep the log honest',
          ],
        },
      },
      { say: 'The first rule is to weigh, not guess. A scoop is not a pound. Put a scoop on a kitchen or hanging scale three times and take the average.' },
      {
        say: 'Feeds differ in weight per scoop. A scoop of corn is heavier than a scoop of oats, and hay flakes vary. Weigh each feed on its own.',
        board: {
          title: 'The daily log',
          lines: [
            'Date, time, feed, pounds as fed',
            'Water checked? Pasture? Treats?',
            'Body condition or behavior notes',
            'Initials of who fed',
          ],
        },
      },
      { say: 'Write it down at feeding time, not from memory at night. A log written later drifts toward what you meant to happen, not what did.' },
      { say: 'Log the bad days too. A missed feeding or a new bale explains a change later. A log with only good days is a diary of hopes.' },
      {
        say: 'At week’s end, convert. Pounds as fed times DM fraction gives dry matter, and that times the protein fraction gives pounds of protein.',
        board: {
          title: 'From log to numbers',
          lines: [
            'Pounds as fed × DM fraction = pounds of DM',
            'Pounds of DM × protein fraction = pounds of protein',
            'Protein ÷ total DM = ration crude protein %',
            'Pounds as fed × price per lb = cost',
          ],
        },
      },
      {
        check: {
          ask: 'A steer gets 4 scoops of corn a day. One scoop weighs 2.5 lb as fed and corn is 88% DM. How many pounds of dry matter is that?',
          replies: ['10 lb', '8.8 lb', '11.4 lb', '2.2 lb'],
          right: 1,
          why: '4 × 2.5 = 10 lb as fed. Multiply by 0.88 to get dry matter: 8.8 lb. Going from as fed to dry matter always multiplies.',
        },
      },
      {
        lab: {
          title: 'Weigh a scoop, three times',
          at: 2,
          intro: 'Come to the feed bench. Lorne has a scale and a scoop. We will see why a scoop is not a pound.',
          steps: [
            {
              do: 'Fill the scoop with corn and weigh it',
              see: 'The scale reads 2.5 pounds. Lorne writes the number down and empties the scoop back into the bin.',
            },
            {
              do: 'Fill it again, heaped this time',
              ask: 'The heaped scoop weighs 2.9 lb. What does this show?',
              replies: ['Nothing; one reading is enough', 'A scoop varies, so weigh several times and average', 'The scale is broken'],
              right: 1,
              why: 'A heaped scoop weighs more than a level one. Weighing several fills and averaging, and filling the same way each time, makes your numbers fair.',
            },
            {
              do: 'Weigh a scoop of oats',
              see: 'The oats weigh less than the corn for the same scoop: 1.4 pounds. Lorne writes “scoop of oats ≠ scoop of corn” in the margin of the sheet.',
            },
            {
              do: 'Write the log line',
              ask: 'Which log line is best?',
              replies: ['Fed corn', 'Fed 4 scoops corn at 7 AM', '7 AM: 2 scoops corn, 2.5 lb each, 5.0 lb, level scoops'],
              right: 2,
              why: 'The last line gives time, units, weight and how the scoop was filled. Anyone can reproduce it, and it converts straight to dry matter.',
            },
          ],
          record: 'In your own words: why should you weigh a scoop several times rather than once?',
          after: 'Weigh it, average it, fill it the same way. That is what keeps a log honest.',
        },
      },
      { say: 'Hay is the trickiest feed to weigh. Weigh a few real flakes or a full armload on the scale, and note the bale’s dry matter from its report or tag.' },
      { say: 'If you do not know a feed’s dry matter or protein, read its tag or look up the feed on an extension page. Write down where each number came from.' },
      {
        check: {
          ask: 'You weighed one scoop of grain once and use it for the whole month. What could go wrong?',
          replies: ['Nothing; scoops are always the same', 'Level and heaped scoops differ, so the log could be off by a lot', 'The scale will break', 'The animal will eat less'],
          right: 1,
          why: 'A scoop varies with how it is filled. Weighing several fills and filling the same way each day keeps the log close to the truth.',
        },
      },
      { say: 'Be consistent in how you measure: the same scale, the same scoop, the same fill. Small inconsistencies hide real changes.' },
      { say: 'Weigh feed with the owner there, lift sacks with care, and wash your hands after handling feed or animals. Safety is part of the project.' },
      { say: 'Do not change the ration while you log, even if you think you know better. A project that changes the animal mid-way cannot answer its own question.' },
      {
        solve: {
          title: 'Dry matter from a log',
          prompt: 'A steer is fed 4 scoops of corn a day. One scoop weighs 2.5 lb as fed and corn is 88% DM. How many pounds of dry matter of corn does he eat a day?',
          answer: 8.8,
          tolerance: 0.1,
          unit: 'lb of dry matter',
          hints: [
            'Pounds as fed: 4 scoops × 2.5 lb.',
            'Multiply 10 lb by 0.88.',
          ],
          solution: 'As fed = 4 × 2.5 = 10 lb. Dry matter = 10 × 0.88 = 8.8 lb.',
          after: '8.8 pounds. The log has become a number you can compare with his need.',
        },
      },
      {
        solve: {
          title: 'Cost per day',
          prompt: 'A pony eats 11 lb of hay as fed at $0.10 a pound and 1 lb of grain at $0.20 a pound each day. What does her feed cost per day, in dollars? Give two decimals.',
          answer: 1.3,
          tolerance: 0.02,
          unit: 'dollars per day',
          hints: [
            'Hay: 11 × 0.10. Grain: 1 × 0.20.',
            '1.10 + 0.20.',
          ],
          solution: 'Hay = 11 × $0.10 = $1.10. Grain = 1 × $0.20 = $0.20. Total = $1.30 a day.',
          after: '$1.30 a day. Over a month that is about $39, and the owner can plan with it.',
        },
      },
      {
        say: 'Keep your log where you can find it: a notebook, a sheet or a phone note. A photo of each page is a good backup if you ever lose it.',
        board: {
          title: 'Habits that spoil data',
          lines: [
            'Guessing a scoop instead of weighing it',
            'Writing the log from memory at night',
            'Leaving out the bad days',
            'Changing the ration mid-project',
          ],
        },
      },
      {
        note: {
          prompt: 'Write the one habit you are most likely to slip on in your log, and how you will avoid it.',
          example: 'I might log from memory. I will keep the notebook by the feed bin.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Weigh each feed’s scoop several times and average it, because a scoop is not a pound.',
      'Log at feeding time, include bad days, and measure the same way every time.',
      'Convert the log: as fed times DM fraction for dry matter, times protein fraction for protein, times price for cost.',
      'Do not change the ration while you collect, or the project cannot answer its question.',
    ],
    words: [
      { term: 'feed log', means: 'a written record of what is fed, how much and when' },
      { term: 'average', means: 'the sum of several readings divided by how many there are' },
      { term: 'consistent', means: 'done the same way every time so results can be compared' },
      { term: 'conversion', means: 'turning one measure into another, such as as fed into dry matter' },
    ],
    homework: {
      deed: 'Start the feed log and weigh each feed’s scoop',
      how: '1. With the owner’s agreement, weigh each feed’s scoop three times and average it. 2. Log each feeding for at least four days: date, time, feed, pounds as fed. 3. Look up each feed’s dry matter and protein from its tag or an extension page. 4. Convert one day to pounds of dry matter, pounds of protein, and cost. 5. Keep logging for the rest of the four weeks.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'ansc201-15',
    title: 'Project: check and improve it',
    minutes: 13,
    goals: [
      'Compare your numbers with the animal’s requirement',
      'Find the biggest gap and propose one change on paper',
      'Test your proposal’s math and share it with care',
    ],
    steps: [
      {
        say: 'You have two or three weeks of log. Now the thinking part: does the feed meet the need? This is where your numbers turn into something useful.',
        board: {
          title: 'ANSC 201 · Lesson 15: Check and improve',
          lines: [
            'Compare the log with the requirement',
            'Check protein, intake, cost and body condition',
            'Find the one biggest gap',
            'Propose one change, on paper, and check its math',
          ],
        },
      },
      { say: 'First check your data. Are there gaps in the log, odd days, or numbers that look wrong? Fix or flag them before you build a conclusion on them.' },
      { say: 'Then average the good days. Find the average dry matter intake, the average protein and the average cost per day over the whole log, not just one day.' },
      {
        say: 'Now lay your numbers beside the requirement, one line at a time. A table with two columns, what she gets and what she needs, shows gaps at a glance.',
        board: {
          title: 'Two columns: gets and needs',
          lines: [
            'Dry matter intake: gets 10.5 lb · needs about 10 lb',
            'Crude protein: gets 8% · needs 10% (sample table)',
            'Cost: $1.30 a day',
            'Body condition: steady at 5 of 9',
          ],
        },
      },
      { say: 'In this sample intake and cost are fair, but protein is under the need. That is the one biggest gap, so the proposal goes there.' },
      {
        say: 'Run four checks on your data before you trust it. Each takes a minute and each catches a different kind of slip.',
        board: {
          title: 'Four checks on a log',
          lines: [
            'Gaps: any days with no entry?',
            'Spikes: any day far from the others, and why?',
            'Units: pounds as fed or dry matter, all the way down?',
            'Source: where did each number come from?',
          ],
        },
      },
      { say: 'Do not fix everything at once. One change at a time is how you learn whether the change worked. A list of ten fixes teaches you nothing.' },
      {
        check: {
          ask: 'Your log shows intake and body condition fine, but protein is 8% against a need of 10%. What is the best proposal?',
          replies: ['Cut the hay in half', 'Replace the water with feed', 'Add a protein feed to close the gap, and check it on paper first', 'Do nothing, since she looks fine'],
          right: 2,
          why: 'The gap is protein, so the change should add protein. Checking the math first tells you how much, and how much it costs, before anyone buys a bag.',
        },
      },
      {
        lab: {
          title: 'Review a project log with Dessa',
          at: 1,
          intro: 'Come to the stalls. Dessa has kept a feed log for the ewes for three weeks and wants a check on her conclusions.',
          steps: [
            {
              do: 'Look for the spike in the log',
              see: 'One day shows triple the grain. Dessa remembers: a gate was left open. She marks it “not typical” and leaves it out of the average.',
            },
            {
              do: 'Read her average protein',
              ask: 'Her ewes’ ration averages 9% protein and the table says 11% for ewes nursing lambs. What is the gap?',
              replies: ['2 percentage points short', 'They are 2 points over the need', 'There is no gap'],
              right: 0,
              why: '11 minus 9 is 2 points short. Ewes with lambs need more protein, and the gap shows up first in milk and body condition.',
            },
            {
              do: 'Check the ewes’ body condition',
              see: 'Dessa feels along the backbone. The ewes are holding their condition so far, but one is thinning. The gap is small, and the ration is worth fixing before it shows.',
            },
            {
              do: 'Read her proposal',
              ask: 'She wrote “feed more corn.” Why would that be a weak fix for a protein gap?',
              replies: ['Corn is cheap', 'Corn is low in protein, so it fills energy and not the gap', 'Sheep do not eat corn'],
              right: 1,
              why: 'Corn is about 9% protein, so more of it does little for a protein gap. A feed rich in protein, such as soybean meal, closes it with less.',
            },
          ],
          record: 'In your own words: name two checks you would run on someone else’s feed log before trusting its conclusion.',
          after: 'Spikes, gaps, the right comparison and the right fix. That is how a log gets checked.',
        },
      },
      { say: 'Say what the change costs per day, not only per bag. An owner decides on a daily cost, and you already know how to work it out.' },
      {
        check: {
          ask: 'A supplement closes the protein gap but adds 40 cents a day for one pony. What should your proposal include?',
          replies: ['Only the protein it adds', 'The 40 cents a day, the amount to feed, and the benefit', 'Nothing about cost', 'Only the price per bag'],
          right: 1,
          why: 'An owner needs the amount, the daily cost and what it buys. A proposal without cost cannot be weighed, and one with only a bag price hides the daily bill.',
        },
      },
      { say: 'Check a proposal’s math before you suggest it. Work out how much of the new feed closes the gap, what it costs, and whether it changes anything else.' },
      {
        say: 'A 1,000 pound horse eats 20 pounds of dry matter and needs 10 percent protein, or 2.0 pounds. Her ration gives 1.6: 0.4 short.',
        board: {
          title: 'Closing a protein gap',
          lines: [
            'Needs: 20 lb DM × 0.10 = 2.0 lb protein',
            'Gets: 1.6 lb protein, so short 0.4 lb',
            'Supplement is 40% protein',
            'Supplement needed = 0.4 ÷ 0.40 = 1.0 lb DM',
          ],
        },
      },
      {
        solve: {
          title: 'How much supplement?',
          prompt: 'An animal eats 20 lb of dry matter and needs 10% crude protein. Her ration gives 1.6 lb of protein. A supplement is 40% protein. How many pounds of supplement dry matter close the gap? Ignore the feed it replaces.',
          answer: 1,
          tolerance: 0.05,
          unit: 'lb of supplement DM',
          hints: [
            'Protein needed: 20 × 0.10. Subtract the 1.6 she gets.',
            '0.4 lb short. Divide by 0.40.',
          ],
          solution: 'Needed = 20 × 0.10 = 2.0 lb protein. Short = 2.0 − 1.6 = 0.4 lb. Supplement = 0.4 ÷ 0.40 = 1.0 lb of dry matter.',
          after: 'One pound. Now you can put a quantity and a cost on the proposal.',
        },
      },
      { say: 'Be modest. Tables are averages, your log is a few weeks and the animal is one animal. Say “my numbers suggest,” not “the owner is wrong.”' },
      { say: 'Share the proposal as a question or a suggestion. Show the owner the numbers, offer to check with their vet, and let them decide.' },
      {
        explain: {
          ask: 'In your own words: how do you find the biggest gap in a feed log, and why change only one thing at a time?',
          look: ['requirement', 'gap', 'protein', 'one'],
          model: 'Average the log and set it beside the requirement for each nutrient, intake and cost. The biggest gap is where the proposal goes. Changing one thing at a time shows whether the change worked, and ten changes at once teach you nothing.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Clean the log first, then average the good days and set them beside the requirement.',
      'Find the one biggest gap and propose one change on paper, with its amount and cost.',
      'Check the math of a proposal before suggesting it, and be modest in what you claim.',
      'Share it as a suggestion with the numbers, and let the owner and the vet decide.',
    ],
    words: [
      { term: 'gap', means: 'the difference between what an animal gets and what it needs' },
      { term: 'proposal', means: 'a suggested change, with its amount and cost, offered for others to decide' },
      { term: 'outlier', means: 'a day or reading far from the others, often with a known cause' },
      { term: 'supplement', means: 'a feed added to fill a shortage of one nutrient' },
    ],
    homework: {
      deed: 'Compare your log to the requirement and write a proposal',
      how: '1. Mark any odd days in your log and say why. 2. Average dry matter intake, protein and cost per day. 3. Make a two-column table: what she gets, what she needs. 4. Find the biggest gap and work out on paper how much of a named feed would close it and what it would cost. 5. Write a half-page proposal worded as a suggestion to the owner.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'ansc201-16',
    title: 'Project: finish and show it',
    minutes: 13,
    goals: [
      'Finish your project as a one-page feeding plan',
      'Describe the project on a résumé and in an interview',
      'Name what to learn next in animal science',
    ],
    steps: [
      {
        say: 'The last step is to finish and show. A project left in a notebook helps no one, and it will not help you at a job fair. Let us make it presentable.',
        board: {
          title: 'ANSC 201 · Lesson 16: Finish and show',
          lines: [
            'Assemble the one-page feeding plan',
            'Show it to the owner and listen',
            'Name it on a résumé and in an interview',
            'Choose what to learn next',
          ],
        },
      },
      { say: 'Make the one-page plan. A reader should see the animal, the question, the answer, the numbers and the next step without turning the page.' },
      {
        say: 'Put the answer near the top. Busy readers decide in seconds whether to keep reading, so say what you found first, then how you know.',
        board: {
          title: 'The one-page feeding plan',
          lines: [
            'Title: the animal and the question',
            'Answer: one or two sentences',
            'Table: gets and needs; cost per day',
            'Proposal: one change, its amount and cost',
            'Notes: how long you logged, what could be off',
          ],
        },
      },
      { say: 'Say what could be off. Four weeks is short, scoops vary and tables are averages. Naming limits honestly makes your work more believable, not less.' },
      { say: 'Show the owner and listen. Walk them through the page and ask what you missed. They know the animal, and their answer may change your conclusion.' },
      {
        check: {
          ask: 'Where should the main finding go on a one-page plan?',
          replies: ['At the very bottom, as a surprise', 'Near the top, in one or two sentences', 'Nowhere; the table speaks for itself', 'Only in the notes'],
          right: 1,
          why: 'Readers decide quickly whether to continue. The answer first, then the evidence, respects their time and makes the page useful.',
        },
      },
      {
        say: 'Now name it for work. A résumé bullet starts with a verb, says what you did, and gives one number. Compare the two examples on the board.',
        board: {
          title: 'A résumé bullet',
          lines: [
            'Weak: Helped with a horse’s feed',
            'Strong: Logged four weeks of feed for a 500 lb pony',
            'Found protein 2 points under need; proposed a $0.20/day fix',
            'Verb · what · a number · the result',
          ],
        },
      },
      { say: 'Use plain words and short sentences. The owner may not know what NDF or dry matter means, so explain each term once the first time you use it.' },
      { say: 'Keep it honest. Say what you did and found. Do not claim you managed a diet if you recorded and proposed. Specific beats grand.' },
      {
        say: 'In an interview, tell it as a short story: the situation, what you did, what you found, and what you would do next. About a minute is plenty.',
        board: {
          title: 'Saying it in an interview',
          lines: [
            'Situation: a pony’s feed, and a question about protein',
            'Action: weighed and logged four weeks of feed',
            'Result: found a 2-point protein gap and its cost to fix',
            'Next: would test the hay and ask the vet',
          ],
        },
      },
      {
        check: {
          ask: 'Which sentence best describes the project in an interview?',
          replies: ['I know a lot about animal feed', 'I logged four weeks of a pony’s feed, found a protein gap, and costed a fix', 'I was in charge of a barn', 'I like animals'],
          right: 1,
          why: 'It names what you did, what you found and what you worked out, in one sentence. The others are claims with nothing behind them.',
        },
      },
      { say: 'Keep the project. Save the page, the log and the sheet in one folder and photograph the log. Next year it is a sample of your work.' },
      {
        say: 'What next? Breeding is ANSC 202, health and welfare ANSC 301, production systems ANSC 302. Feed sets what an animal can do.',
        board: {
          title: 'What to learn next',
          lines: [
            'ANSC 202: breeding and reproduction',
            'ANSC 301: animal health and welfare',
            'ANSC 302: livestock production systems',
            'Outside class: your extension office, 4-H or FFA, a barn',
          ],
        },
      },
      { say: 'A real nutritionist adds energy tables, amino acids and years of practice. A plain check like yours is the start; a vet or nutritionist is next.' },
      {
        explain: {
          ask: 'In your own words: tell your project as a short story, covering the animal, what you did, what you found and what you would do next.',
          look: ['animal', 'logged', 'found', 'next'],
          model: 'I recorded four weeks of a pony’s feed with the owner’s permission, converted it to dry matter, protein and cost, and compared it with her need. I found protein was two points under need and worked out the cost of a supplement. Next I would test the hay and ask a vet.',
        },
      },
      {
        code: {
          title: 'Write your résumé bullets',
          kind: 'write',
          prompt: 'Write two résumé bullets for your project. Each starts with a verb, says what you did and includes a number.',
          starter: 'Helped with animal feed.',
          tests: [
            { name: 'Between 20 and 80 words', words: [20, 80] },
            { name: 'Uses numbers', count: '\\d+', min: 2 },
            { name: 'Uses action verbs', uses: 'logged|analyzed|compared|calculated|tracked|weighed|proposed|wrote|built' },
            { name: 'Mentions feed, ration or protein', uses: 'feed|ration|protein|dry matter' },
            { name: 'Avoids empty praise', lacks: 'passionate|hard.?working|team player|detail.oriented' },
          ],
          hints: [
            'Start each bullet with a verb such as logged, compared or calculated.',
            'Put a number in each: weeks, pounds, percent or dollars.',
          ],
          solution: 'Logged four weeks of feed for a 500 lb pony, weighing every scoop and converting it to dry matter, protein and cost. Compared the ration with published needs, found protein 2 points short, and proposed a supplement costing about $0.20 a day.',
          review: 'Each bullet should start with a verb, say what was done, include a number, and make no claim the project does not back.',
          after: 'Two honest bullets with numbers. That is what a recruiter looks for.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Finish as a one-page plan with the answer near the top, the table, one proposal, and the limits stated.',
      'Show the owner and listen; they know the animal.',
      'A résumé bullet is a verb, what you did, a number and the result, and it stays honest.',
      'Tell it in an interview as situation, action, result and next, and keep the folder.',
    ],
    words: [
      { term: 'résumé bullet', means: 'one line of a résumé that states what you did and its result' },
      { term: 'portfolio', means: 'a folder of your work that shows what you can do' },
      { term: 'limits', means: 'honest notes on what your results cannot show' },
      { term: 'next step', means: 'what you would do or learn after the project' },
    ],
    homework: {
      deed: 'Finish the one-page plan and write two résumé bullets',
      how: '1. Put your project on one page: title, answer, a gets-and-needs table, cost per day, one proposal and the limits. 2. Show it to the owner and note what they say. 3. Write two résumé bullets, each with a verb and a number. 4. Practice the one-minute interview story out loud. 5. Save the page, the log and the sheet in one folder.',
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
  {
    ask: 'A cow needs 12 lb of dry matter from haylage that is 40% dry matter. How many pounds of haylage as fed go in her ration?',
    replies: ['4.8 lb', '30 lb', '12 lb', '52 lb'],
    right: 1,
    why: '12 ÷ 0.40 = 30 lb. Going from dry matter to as fed means dividing, and the as-fed weight must be larger than the dry matter.',
  },
  {
    ask: 'Hay costs $180 a ton as fed and is 90% dry matter. What does a pound of dry matter cost?',
    replies: ['9 cents', '8.1 cents', '10 cents', '11.1 cents'],
    right: 2,
    why: '$180 ÷ 2,000 = 9 cents a pound as fed. Divide by 0.90 to get 10 cents per pound of dry matter. Forgetting the dry matter gives 9.',
  },
  {
    ask: 'A ration is 8 lb dry matter of hay at 10% protein and 2 lb dry matter of a supplement at 30% protein. What is its crude protein?',
    replies: ['14%', '20%', '16%', '12%'],
    right: 0,
    why: 'Protein: 8 × 0.10 = 0.8 lb and 2 × 0.30 = 0.6 lb, so 1.4 lb in 10 lb of dry matter is 14%. Average by weight, not by the percents.',
  },
  {
    ask: 'Pigs on a feed costing $0.12 a pound convert at 3.2 lb of feed per pound of gain. What is the cost of a pound of gain?',
    replies: ['26.7 cents', '12 cents', '3.8 cents', '38.4 cents'],
    right: 3,
    why: 'Cost of gain = price per pound × FCR = 0.12 × 3.2 = $0.384. Divide and you get nonsense numbers like 3.8 or 26.7.',
  },
  {
    ask: 'A hay report shows NDF of 62% for one hay and 54% for another. What does the higher NDF usually mean for how much animals eat?',
    replies: ['They eat more of it', 'Nothing; NDF is only a label', 'They tend to eat less of it', 'They eat the same but gain more'],
    right: 2,
    why: 'NDF measures total fiber, which fills the rumen and slows intake. The lower-NDF hay is usually eaten in larger amounts.',
  },
  {
    ask: 'A cattle feed tag says it contains monensin and warns against feeding horses. A horse owner has a bag. What is correct?',
    replies: ['Feed horses a small amount', 'Mix it half and half with oats', 'Never feed it to the horse; use a horse feed', 'Feed it only once a week'],
    right: 2,
    why: 'Monensin is safe for cattle at the label dose and toxic to horses. A caution on a tag is a hard rule, and the right fix is a feed made for the species.',
  },
  {
    ask: '40 cows eat 30 lb of dry matter each for 100 days. Hay is 90% dry matter. About how many tons of hay as fed are needed, with no waste?',
    replies: ['60 tons', '66.7 tons', '120 tons', '133 tons'],
    right: 1,
    why: '40 × 30 × 100 = 120,000 lb of dry matter. ÷ 0.90 = 133,333 lb as fed. ÷ 2,000 = 66.7 tons. Skip the DM step and you get 60.',
  },
  {
    ask: 'Which line would be clearest in a feeding plan for a new hand?',
    replies: ['Feed the cows as usual', 'Give a good scoop of grain', 'Feed grain as needed', 'Pen 2: one scoop of corn (2.5 lb) per cow at 7 AM and 4 PM'],
    right: 3,
    why: 'Only this line says who, what, how much and when, and it gives a weight for the scoop. A stranger can follow it without knowing the farm.',
  },
  {
    ask: 'In your project log, the animal’s protein is 8% against a need of 10%. What is the best next step?',
    replies: ['Change the feed yourself tonight', 'Hide the result', 'Work out a supplement on paper and suggest it to the owner and a vet', 'Stop the project'],
    right: 2,
    why: 'You record and propose; the owner and a vet decide. Working out the amount and cost first lets them judge the suggestion fairly.',
  },
  {
    ask: 'Which résumé bullet is strongest for a feeding project?',
    replies: ['Logged four weeks of a pony’s feed, found protein 2 points short, and costed a fix at $0.20 a day', 'Good with animals', 'Hard-working and passionate about feed', 'Managed all feeding on a farm'],
    right: 0,
    why: 'It starts with a verb, says what was done, gives numbers and stays honest. The others are vague claims or claim more than a student project did.',
  },
];
