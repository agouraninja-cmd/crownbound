// AG 104 — Animal Science. Professor Tobias Brannock, the Calving Stalls (the Great
// Barn, Greenmantle). The main livestock species and what each gives, how a cow, a
// pig and a hen are built to eat, how breeds are chosen for a purpose, and how to
// work around animals safely. Its stations: 0 the demonstration table (the three
// digestive models), 1 the stalls (Dessa: a heifer calf and two ewes), 2 the feed
// bench (Lorne). Genetics and breeding are ANSC 202, feeding ANSC 201, health and
// welfare science ANSC 301, production systems ANSC 302. The shape of a lesson is
// in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'ag104-1',
    title: 'The main livestock species and their products',
    minutes: 12,
    goals: [
      'Name the main livestock species and the products each one gives',
      'Use the right word for an animal by its species, sex and age',
      'Work out dressing percentage from a live weight and a carcass weight',
    ],
    steps: [
      {
        say: "Welcome back to the Calving Stalls. This term is about the animals themselves. Today we meet the cast: who they are and what each one gives us.",
        board: {
          title: 'AG 104 · Lesson 1: Species and products',
          lines: [
            'Cattle · pigs · sheep and goats · poultry · horses',
            'What each one gives: meat, milk, eggs, fiber, work',
            'The right word for each animal',
            'Dressing percentage: how much of the animal is carcass',
          ],
        },
      },
      { say: 'Each species has a few words for sex and age. Learn them once and every farm conversation gets easier.' },
      { say: 'People who work with animals are careful with words. Calling a steer a cow is like calling a nurse a doctor. It marks you as new.' },
      {
        say: 'Start with cattle. They are the biggest cast on any farm, and the words are the easiest to learn.',
        board: {
          title: 'Cattle words',
          lines: [
            'calf: a young animal of either sex',
            'heifer: a young female that has not had a calf',
            'cow: a female that has had a calf',
            'bull: an intact (uncastrated) male',
            'steer: a castrated male, raised for beef',
          ],
        },
      },
      { say: 'Cattle give beef, milk and leather. Beef cattle are raised for meat. Dairy cattle are raised for milk, and a dairy cow only gives milk after a calf.' },
      {
        say: 'Pigs have their own words, and the species gives pork, plus a long list of other products.',
        board: {
          title: 'Pig words',
          lines: [
            'piglet: a baby pig',
            'gilt: a young female that has not farrowed (given birth)',
            'sow: a female that has farrowed',
            'boar: an intact male · barrow: a castrated male',
            'hog: a pig raised for market',
          ],
        },
      },
      { say: 'Pork is the main product. But pigs give gelatin, leather and even heparin, a medicine used to thin blood, which is made from pig intestines.' },
      { say: 'Sheep give lamb, wool and sometimes milk. Goats give meat, milk and fiber.' },
      { say: 'In sheep, a ewe is a female, a ram an intact male, a wether a castrated male, and a lamb a young one. A young female is a ewe lamb.' },
      {
        check: {
          ask: 'A young female sheep, about six months old, has not yet had a lamb. What is the best word for her?',
          replies: ['A ewe lamb', 'A ram', 'A wether'],
          right: 0,
          why: 'A young female sheep is a ewe lamb. A ram is an intact male, and a wether is a castrated male.',
        },
      },
      {
        lab: {
          title: 'Meet the calf and the ewes',
          at: 1,
          intro: 'Come down to the stalls. Dessa has a calf in the end pen and two ewes next to her. Let us put the right words on them.',
          steps: [
            {
              do: 'Look over the calf',
              see: 'She is a few weeks old, nursing hard, with a numbered tag in her ear. Dessa says she is a heifer calf: female, and she has never had a calf of her own.',
            },
            {
              do: 'Name her correctly',
              ask: 'When this heifer grows up and has her first calf, what will she be called?',
              replies: ['A steer', 'A bull', 'A wether', 'A cow'],
              right: 3,
              why: 'A heifer becomes a cow once she has a calf. A steer or a bull is a male, and a wether is a castrated sheep.',
            },
            {
              do: 'Look at the ewes',
              see: 'One ewe is deep in thick, creamy wool and the other has a short, sleek coat. Dessa says sheep with wool are sheared once a year, and each fleece sells by weight and quality.',
            },
            {
              do: 'Ask what a sheep can give',
              ask: 'Which pair of products can the same sheep farm sell?',
              replies: ['Eggs and wool', 'Wool and lamb', 'Milk and feathers'],
              right: 1,
              why: 'Sheep give wool and lamb, and some are milked. Eggs and feathers come from poultry.',
            },
          ],
          record: 'In your own words: for cattle, pigs and sheep, write the word for a baby, a mother and an intact father.',
          after: 'Good. Say those words correctly and farmers will take you seriously.',
        },
      },
      {
        say: 'Now poultry: birds raised for meat and eggs. They are the biggest numbers by far.',
        board: {
          title: 'Poultry',
          lines: [
            'broiler: a chicken raised for meat, about 6 lb at 6–7 weeks',
            'layer: a hen kept for eggs',
            'pullet: a young hen · hen: a mature female',
            'rooster: an adult male · chick: a baby bird',
            'Also turkeys, ducks and geese',
          ],
        },
      },
      { say: 'A modern broiler grows to about six pounds in six or seven weeks. A good laying hen produces close to an egg a day in her best months.' },
      { say: 'And horses? They once did the farm work. Today most carry riders and race, and a few still pull plows and wagons.' },
      {
        say: 'One more number matters for meat animals: how much is carcass. That is what is left after the hide, head, feet and organs come off.',
        board: {
          title: 'Dressing percentage',
          lines: [
            'dressing % = carcass weight ÷ live weight × 100',
            'Hog: live 280 lb, carcass 207 lb',
            '207 ÷ 280 = 0.739, so 73.9%',
            'Pigs dress higher than cattle',
            'Cattle usually run in the low 60s',
          ],
        },
      },
      {
        solve: {
          title: 'Dressing percentage of a steer',
          prompt: 'A steer weighs 1,400 lb live. After slaughter his hot carcass weighs 880 lb. What is his dressing percentage? Round to one decimal.',
          answer: 62.9,
          tolerance: 0.2,
          unit: '%',
          hints: [
            'Divide carcass weight by live weight: 880 ÷ 1,400.',
            '880 ÷ 1,400 = 0.6286. Turn it into a percent by multiplying by 100.',
          ],
          solution: 'Dressing % = carcass ÷ live × 100 = 880 ÷ 1,400 × 100 = 62.86, about 62.9%. The other 37% is hide, head, feet and organs.',
          after: 'Sixty-three percent. The rest is not wasted: hides, tallow and organ products go on to other uses.',
        },
      },
      {
        check: {
          ask: 'A hog weighing 250 lb live yields a 185 lb carcass. About what is the dressing percentage?',
          replies: ['135%', '26%', '74%', '46%'],
          right: 2,
          why: '185 ÷ 250 = 0.74, so 74%. A dressing percentage can never top 100, and carcass is always the top number divided by live weight.',
        },
      },
      {
        note: {
          prompt: 'Write the species, the product and the word for a mother for each of these: cattle, pigs, sheep, poultry.',
          example: 'Cattle: beef and milk, cow. Pigs: pork, sow.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Cattle, pigs, sheep, goats, poultry and horses are the main species, each raised for particular products.',
      'Use the right word: heifer, cow, bull and steer; gilt, sow, boar and barrow; ewe, ram and lamb.',
      'Broilers are raised for meat and layers for eggs; sheep give wool and lamb.',
      'Dressing percentage = carcass weight ÷ live weight × 100.',
    ],
    words: [
      { term: 'heifer', means: 'a young female cow that has not yet had a calf' },
      { term: 'steer', means: 'a castrated male beef animal' },
      { term: 'gilt', means: 'a young female pig that has not yet had piglets' },
      { term: 'broiler', means: 'a chicken raised for meat' },
      { term: 'layer', means: 'a hen kept for her eggs' },
      { term: 'carcass', means: 'the animal after the hide, head, feet and organs are removed' },
      { term: 'dressing percentage', means: 'carcass weight divided by live weight, times 100' },
    ],
    homework: {
      deed: 'Match ten animal products in your kitchen to their species',
      how: 'Walk through your kitchen and find ten items that come from animals: meat, dairy, eggs, honey, gelatin, leather, wool. Write the species behind each one. Then pick one item and find the right word for the female and the young of that species.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'ag104-2',
    title: 'Anatomy: how a cow, a pig and a hen differ',
    minutes: 13,
    goals: [
      'Trace food through a cow, a pig and a hen and name each one\'s stomach parts',
      'Explain why a cow can live on grass and a pig cannot',
      'Say what a hen\'s gizzard does in place of teeth',
    ],
    steps: [
      {
        say: "Look at the three models on the table. Same job, three very different bodies. Today we open all three and follow a bite of food.",
        board: {
          title: 'AG 104 · Lesson 2: Three digestive systems',
          lines: [
            'Cow: a ruminant, four stomach compartments',
            'Pig: a monogastric, one simple stomach',
            'Hen: no teeth, a crop and a gizzard',
            'Why the differences matter on a farm',
          ],
        },
      },
      { say: 'Before we open them up, one rule: ask of any animal, what is this body built to eat? Almost every farm feeding decision comes from that.' },
      { say: 'Every animal has to turn food into fuel and building blocks. How it does that decides what you can feed it and what it can live on.' },
      {
        say: 'Cattle, sheep and goats are ruminants. That means they chew cud and have a stomach in four parts.',
        board: {
          title: 'The cow: four compartments',
          lines: [
            'Rumen: the huge fermenting vat, full of microbes',
            'Reticulum: the honeycomb; catches heavy objects',
            'Omasum: many folds; squeezes out water',
            'Abomasum: the true stomach, with acid and enzymes',
          ],
        },
      },
      { say: 'A cow swallows grass with hardly a chew. It goes into the rumen, where billions of microbes break down the fiber that no animal can digest alone.' },
      { say: 'Later she brings it back up as cud and chews it fine. She does this for hours a day, lying down. That is why a resting cow always seems to be chewing.' },
      { say: 'The cow also lacks upper front teeth. She has a tough pad there and pulls grass against it, which is why a cow tears grass instead of biting it clean.' },
      {
        check: {
          ask: 'Which compartment of a cow\'s stomach works like a simple stomach, with acid and enzymes?',
          replies: ['The abomasum', 'The rumen', 'The reticulum', 'The omasum'],
          right: 0,
          why: 'The abomasum is the true stomach. The rumen is the fermenting vat in front of it, and the other two are in between.',
        },
      },
      {
        say: 'Now the pig. A pig has one simple stomach, so it is a monogastric: mono for one, gastric for stomach.',
        board: {
          title: 'The pig: a simple stomach',
          lines: [
            'One stomach, acid and enzymes, like ours',
            'Omnivore: eats plants and animal foods',
            'Strong at starch, protein and fat',
            'Poor at fiber, with only a little fermentation low down',
            'Teeth for tearing and grinding',
          ],
        },
      },
      { say: 'That is why a pig does well on corn and soybean meal but badly on grass or hay alone. Its body has no vat to ferment all that fiber.' },
      {
        say: 'And the hen. She has no teeth at all, so she does her chewing inside her body.',
        board: {
          title: 'The hen: no teeth, a gizzard',
          lines: [
            'Beak picks up food',
            'Crop: a pouch where food is stored first',
            'Proventriculus: the stomach, with acid and enzymes',
            'Gizzard: a muscle that grinds food, helped by grit',
            'One exit, the cloaca, for waste and for eggs',
          ],
        },
      },
      { say: 'Grit is small stones a hen swallows on purpose. The gizzard uses it like teeth. Birds on whole grain or scraps need it. Ground feed needs little.' },
      {
        lab: {
          title: 'Three bellies on the table',
          at: 0,
          intro: 'Come to the demonstration table. I have a model of each animal, with the stomach opened so you can see the parts.',
          steps: [
            {
              do: 'Look at the cow model',
              see: 'Four chambers of different sizes. The rumen is by far the biggest and fills most of the left side of the model. The last one, the abomasum, is small and looks like a simple stomach.',
            },
            {
              do: 'Find the true stomach',
              ask: 'A bite of grass has gone down and fermented. Which chamber is the true stomach, where acid begins to work?',
              replies: ['The rumen, the biggest', 'The abomasum, the last chamber', 'The reticulum, the honeycomb'],
              right: 1,
              why: 'Fermentation happens in the rumen first. The abomasum then works like a simple stomach with acid and enzymes.',
            },
            {
              do: 'Look at the pig model',
              see: 'One pouch of stomach, then a long intestine. There is no big vat in front of it. A pig digests what it eats in a way much like you do.',
            },
            {
              do: 'Open the hen model',
              ask: 'A hen has no teeth. Where does her food get ground up?',
              replies: ['In the crop', 'In the beak', 'In the gizzard, with grit'],
              right: 2,
              why: 'The crop only stores food. The gizzard is a thick muscle that grinds it, using small stones the hen has swallowed.',
            },
            {
              do: 'Compare the three',
              ask: 'Only one of the three can live well on hay and pasture alone. Which, and why?',
              replies: ['The hen: her gizzard crushes hay', 'The pig: its teeth chew fiber', 'The cow: microbes in her rumen digest fiber'],
              right: 2,
              why: 'Only the cow, a ruminant, has a vat of microbes to ferment fiber. Pigs and hens need feed that is dense in starch and protein.',
            },
          ],
          record: 'In your own words: why can a cow live on grass when a pig or a hen cannot?',
          after: 'Three different bodies for three different jobs. Always ask what an animal is built to eat.',
        },
      },
      {
        check: {
          ask: 'A hobby farmer feeds her pigs nothing but good grass hay. What do you expect?',
          replies: ['The pigs will thrive as cows do', 'The pigs will grow faster', 'The pigs will switch to chewing cud', 'The pigs will not grow well, since fiber is hard for them to use'],
          right: 3,
          why: 'Pigs are monogastrics. They need dense feed with starch and protein, and they cannot get much energy from hay alone.',
        },
      },
      { say: 'One more difference you can see: the feet. Cattle and pigs both walk on two main toes. A pig has two small toes behind that rarely touch down.' },
      {
        explain: {
          ask: 'In your own words: how is a cow\'s way of digesting different from a pig\'s?',
          look: ['rumen', 'microbes', 'fiber', 'simple stomach'],
          model: 'A cow is a ruminant with four stomach compartments and a rumen full of microbes that ferment fiber, so she can live on grass and hay. A pig has one simple stomach and needs feed dense in starch and protein.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'A cow is a ruminant: four stomach compartments, with a rumen full of microbes that ferment fiber.',
      'A pig is a monogastric: one simple stomach, strong on starch and protein, weak on fiber.',
      'A hen has no teeth; her crop stores food and her gizzard grinds it, helped by grit.',
      'What an animal can eat depends on how it is built.',
    ],
    words: [
      { term: 'ruminant', means: 'an animal with a four-part stomach that chews cud, such as a cow or sheep' },
      { term: 'rumen', means: 'the large first stomach compartment of a ruminant, where microbes ferment feed' },
      { term: 'monogastric', means: 'an animal with a single simple stomach, such as a pig or a chicken' },
      { term: 'abomasum', means: 'the ruminant\'s true stomach, with acid and enzymes' },
      { term: 'crop', means: 'a bird\'s pouch for storing food before it moves on' },
      { term: 'gizzard', means: 'a bird\'s muscular stomach that grinds food, aided by grit' },
      { term: 'cud', means: 'food a ruminant brings back up to chew again' },
    ],
    homework: {
      deed: 'Draw the three digestive systems side by side from memory',
      how: 'On one sheet of paper, draw a cow, a pig and a hen and sketch the digestive parts of each: four compartments, one stomach, crop and gizzard. Label each part. Then check your drawing against your notes, and note what you got wrong.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'ag104-3',
    title: 'Breeds and traits: choosing the right animal',
    minutes: 13,
    goals: [
      'Say what a breed is and name well-known breeds for beef, milk, pork, wool and eggs',
      'Match a breed to a purpose and a climate',
      'Work out average daily gain from two weights',
    ],
    steps: [
      {
        say: "There is no best breed, only the best breed for the job. Today you learn to pick one, and I will start with a few of the famous ones.",
        board: {
          title: 'AG 104 · Lesson 3: Breeds and traits',
          lines: [
            'A breed: animals of a species that breed true to a look',
            'Match the breed to the job and the place',
            'Traits: growth, milk, wool, eggs, climate, temperament',
            'Average daily gain',
          ],
        },
      },
      { say: 'A breed is a group within a species, bred so its animals share a look and strengths. All Herefords are cattle; not all cattle are Herefords.' },
      { say: 'Why does it matter? Because the wrong breed costs money for years. A dairy breed fed for beef, or a heavy breed in the heat, loses ground every day.' },
      {
        say: 'Cattle first. Beef breeds are built for meat: muscle, fast growth, and the marbling, the flecks of fat in the meat, that buyers want.',
        board: {
          title: 'Cattle breeds',
          lines: [
            'Angus: black or red; marbling; the most common beef breed',
            'Hereford: red with white face; hardy; good on grass',
            'Charolais: white; big and lean; fast growth',
            'Brahman: humped; handles heat and insects',
            'Holstein: black and white; the top milk producer',
          ],
        },
      },
      { say: 'Dairy breeds are different. A Holstein makes more milk than any other breed. A Jersey is smaller, light brown, and her milk is richer in butterfat.' },
      { say: 'Notice the Brahman. In hot, humid country with biting flies, a heavy-muscled British breed suffers, while a Brahman cross does well. Climate counts.' },
      {
        say: 'Pigs and sheep each have breeds for particular jobs.',
        board: {
          title: 'Pig and sheep breeds',
          lines: [
            'Yorkshire: white; large litters; good mothers',
            'Duroc: red; fast growth; good meat quality',
            'Hampshire: black with a white belt; lean muscle',
            'Merino: very fine wool',
            'Suffolk: black face; meat lambs · Dorper: hair, no shearing',
          ],
        },
      },
      { say: 'Hair sheep, like the Dorper, shed their coat instead of growing a fleece, so there is no shearing. For a small farm, that is a real advantage.' },
      {
        say: 'Chickens split the same way: some are for eggs and some for meat.',
        board: {
          title: 'Chicken breeds',
          lines: [
            'White Leghorn: white eggs; small body; very efficient',
            'Rhode Island Red: brown eggs; hardy; a farm all-rounder',
            'Cornish Cross: the modern meat bird; very fast growth',
            'Dual-purpose: decent eggs and decent meat',
          ],
        },
      },
      {
        check: {
          ask: 'A farm in hot, humid country wants beef cattle that cope with heat and insects. Which breed fits best?',
          replies: ['A Brahman or Brahman cross', 'A Holstein', 'A Merino'],
          right: 0,
          why: 'Brahman cattle are well suited to heat and insects. A Holstein is a dairy breed, and a Merino is a sheep.',
        },
      },
      {
        lab: {
          title: 'Choosing a ewe for the job',
          at: 1,
          intro: 'Back to the stalls. Dessa has two ewes of different breeds, and two buyers who want different things.',
          steps: [
            {
              do: 'Compare the two ewes',
              see: 'Ewe A carries a thick, fine fleece, the kind that is sheared and spun. Ewe B has a short, smooth coat that sheds by itself in spring. Both are healthy.',
            },
            {
              do: 'Help the first buyer',
              ask: 'A farmer in hot, humid country wants meat lambs and dislikes shearing. Which ewe suits her?',
              replies: ['Ewe A, the wool sheep', 'Ewe B, the hair sheep'],
              right: 1,
              why: 'A hair sheep needs no shearing and copes with heat better than a heavy fleece. Ewe A would be hot and would need shearing.',
            },
            {
              do: 'Help the second buyer',
              ask: 'A weaver wants wool to spin into yarn. Which ewe suits her?',
              replies: ['Ewe B, the hair sheep', 'Ewe A, the wool sheep'],
              right: 1,
              why: 'Ewe A grows a fleece that can be sheared, washed and spun. Ewe B sheds a coat that is not made for yarn.',
            },
            {
              do: 'Think about the ewe herself',
              see: 'Dessa runs a hand along each back and checks the legs. She tells you a breed is only a starting point. A weak-legged ewe of the right breed is still the wrong ewe.',
            },
          ],
          record: 'In your own words: why is the best breed different for each farm?',
          after: 'Breed, then the individual. A buyer checks both.',
        },
      },
      { say: 'Farmers often cross two breeds to gain health, fertility and growth. That is called hybrid vigor. The breeding class goes deeper.' },
      { say: 'Looks only go so far. Two animals of the same breed can differ a lot, so good farms keep records of how each one actually performs.' },
      {
        say: 'To compare animals you need numbers. The easiest is average daily gain: how many pounds an animal puts on each day.',
        board: {
          title: 'Average daily gain (ADG)',
          lines: [
            'ADG = (final weight − starting weight) ÷ days',
            'Calf: 500 → 650 lb in 100 days: 150 ÷ 100 = 1.5 lb/day',
            'Pig: 50 → 270 lb in 110 days: 220 ÷ 110 = 2.0 lb/day',
            'A higher ADG means faster growth',
          ],
        },
      },
      {
        solve: {
          title: 'Average daily gain of a steer',
          prompt: 'A steer weighs 700 lb at the start of a growing period and 1,180 lb 160 days later. What is his average daily gain in pounds per day?',
          answer: 3,
          tolerance: 0.05,
          unit: 'lb per day',
          hints: [
            'Find the gain first: final weight minus starting weight.',
            'Gain = 1,180 − 700 = 480 lb. Divide that by the 160 days.',
          ],
          solution: 'Gain = 1,180 − 700 = 480 lb. ADG = 480 ÷ 160 = 3.0 lb per day. Always subtract first, then divide by days.',
          after: 'Three pounds a day is a strong gain. A breeder would want to know which animals do that on the same feed.',
        },
      },
      {
        check: {
          ask: 'Pig A gains 2.1 lb a day and Pig B gains 1.8 lb a day, on the same feed. Over 100 days, how much more does Pig A gain?',
          replies: ['3 lb', '0.3 lb', '300 lb', '30 lb'],
          right: 3,
          why: 'The gap is 0.3 lb a day. Over 100 days that is 0.3 × 100 = 30 lb. Mind the decimal place.',
        },
      },
      {
        note: {
          prompt: 'Pick a purpose, such as eggs on a backyard flock, and write which breed you would choose and why.',
          example: 'Eggs on a backyard flock: Rhode Island Red, since it is hardy and lays brown eggs.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'A breed is a group within a species that shares a look and a set of strengths.',
      'Match the breed to the purpose and the climate: Angus for beef, Holstein for milk, Dorper for hair sheep, Brahman for heat.',
      'No breed is best at everything, and the individual animal matters as much as the breed.',
      'Average daily gain = (final weight − starting weight) ÷ days.',
    ],
    words: [
      { term: 'breed', means: 'a group within a species bred to share a look and set of strengths' },
      { term: 'marbling', means: 'flecks of fat inside beef muscle, which buyers value' },
      { term: 'butterfat', means: 'the fat in milk; Jersey milk is rich in it' },
      { term: 'hair sheep', means: 'sheep that shed their coat instead of growing a fleece to shear' },
      { term: 'dual-purpose', means: 'a breed kept for two products, such as eggs and meat' },
      { term: 'average daily gain', means: 'pounds an animal gains per day: weight gained divided by days' },
      { term: 'hybrid vigor', means: 'the extra health and growth often seen in crosses of two breeds' },
    ],
    homework: {
      deed: 'Look up one breed association and pick a breed for a purpose',
      how: 'Choose one species (cattle, sheep, pigs or chickens). Find the website of a breed association, such as the American Angus Association or the American Jersey Cattle Association. Read what the breed is known for. Write two sentences on what it is best for and one place it would not do well.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'ag104-4',
    title: 'Handling animals safely and humanely',
    minutes: 13,
    goals: [
      'Explain the flight zone and point of balance and use them to move an animal',
      'Name the situations that make each species most dangerous to work around',
      'Describe calm, safe handling and why it protects both you and the animal',
    ],
    steps: [
      {
        say: "A thousand-pound animal does not need to be mean to hurt you. It only needs to be startled. Today is the most practical lesson of the term.",
        board: {
          title: 'AG 104 · Lesson 4: Safe, humane handling',
          lines: [
            'Prey animals: how they see and think',
            'The flight zone and the point of balance',
            'Where each species is dangerous',
            'Calm handling, for you and for them',
          ],
        },
      },
      { say: 'People are hurt by animals every year, often through carelessness, not bad luck. Learn the rules and they will seldom be needed.' },
      {
        say: 'Cattle, sheep and pigs are prey animals. Their first idea about anything strange is that it might eat them, so they watch and they run.',
        board: {
          title: 'How a cow sees the world',
          lines: [
            'Eyes on the sides: nearly a full circle of view',
            'A blind spot directly behind',
            'Poor depth sense: shadows and puddles look like drops',
            'Sudden noise or movement means danger',
          ],
        },
      },
      { say: 'That is why cattle balk at a shadow on the floor or a coat hung on a fence. They are not stubborn. They simply cannot judge what it is.' },
      {
        say: 'Every animal keeps a bubble of personal space called the flight zone. Step into it and it moves away. Stay outside and it relaxes.',
        board: {
          title: 'Flight zone and point of balance',
          lines: [
            'Flight zone: the animal\'s personal space',
            'A tame animal has a small one; a wild one, a big one',
            'Point of balance: about at the shoulder',
            'Behind the shoulder: it moves forward',
            'In front of the shoulder: it stops, turns, or backs up',
          ],
        },
      },
      { say: 'Dr. Temple Grandin, an animal scientist, brought these ideas into modern handling and designed facilities used across the U.S. Calm beats force.' },
      {
        lab: {
          title: 'Move the calf with your feet',
          at: 1,
          intro: 'Come to the stalls. Dessa has drawn a flight-zone ring in the straw around the heifer calf. We are going to move her without touching her.',
          steps: [
            {
              do: 'Stand outside the ring',
              see: 'The calf is calm and chewing. Her head is level and her ears are relaxed. You are outside her flight zone, so she pays you little mind.',
            },
            {
              do: 'Step to the ring\'s edge',
              see: 'Her head comes up and her ears swing toward you. She is watching. You have reached the edge of the flight zone, and she is deciding what to do.',
            },
            {
              do: 'Step in, just behind her shoulder',
              ask: 'You step slowly inside the ring, a bit behind her shoulder. Which way does she move?',
              replies: ['Backward, toward you', 'She does not move', 'Forward, away from you'],
              right: 2,
              why: 'Pressure behind the point of balance sends an animal forward. Pressure in front of it would turn her or make her back up.',
            },
            {
              do: 'Back out and step in near her head',
              see: 'She stops, shakes her head and backs up a step. The pressure is in front of her shoulder, so forward is no longer the way to go.',
            },
            {
              do: 'Choose a safe place to stand',
              ask: 'Where is the safest place for you to stand while you work around her?',
              replies: ['Beside her, near the shoulder, where she can see you', 'Directly behind her', 'Directly in front, face to face'],
              right: 0,
              why: 'Directly behind is her blind spot and kicking range. Beside her shoulder, where she sees you, is the safe place.',
            },
          ],
          record: 'In your own words: where do you stand to move an animal forward, and why not directly behind?',
          after: 'No ropes, no shouting. That is how good handlers work.',
        },
      },
      {
        check: {
          ask: 'A cow stops at the gate and will not walk across a wet patch of concrete. What is the likeliest reason?',
          replies: ['She cannot judge the shiny wet patch and sees it as a drop', 'She is stubborn and wants to defy you', 'She does not like the color gray'],
          right: 0,
          why: 'Cattle have poor depth perception, and shiny puddles and shadows look like drops. Remove the shadow or the water and she will walk.',
        },
      },
      {
        say: 'Now the danger spots. The most dangerous time around any mother is when she has young nearby.',
        board: {
          title: 'Where it goes wrong',
          lines: [
            'Cows and sows: never get between mother and young',
            'Bulls and boars: never turn your back, never trust',
            'Horses: speak, touch the shoulder, never startle',
            'Sheep: never grab the wool; hold under the chin',
            'Poultry and chicks: wash your hands afterward',
          ],
        },
      },
      { say: 'A cow with a newborn calf will charge anything she thinks is a threat. A sow with piglets will, too. Never step between a mother and her baby.' },
      { say: 'Bulls and boars can be gentle for years and then not. Never turn your back on one, and never enter a pen with one alone.' },
      { say: 'A horse should always know where you are. Approach from the side, speak, and touch its shoulder. Never wrap a lead rope around your hand.' },
      { say: 'Backyard poultry can carry Salmonella, a germ that makes people sick. Wash your hands after you handle birds or collect eggs.' },
      {
        say: 'Last, gear and habits. They are plain and they work.',
        board: {
          title: 'Safe habits',
          lines: [
            'Closed-toe boots, long pants, gloves',
            'Keep a clear escape route and know the gate',
            'Use a sorting board or panel, not your body',
            'Tell someone where you are working',
            'Low voice, slow moves, no sudden noise',
          ],
        },
      },
      {
        check: {
          ask: 'You must check on a ewe and her newborn lambs. What is the safest approach?',
          replies: ['Walk straight up and pick up a lamb quickly', 'Stand behind the ewe so she cannot see you', 'Run in so she has no time to react', 'Approach calmly, keep clear of the lambs, and leave yourself an exit'],
          right: 3,
          why: 'A mother protects her young. Move slowly, do not crowd the lambs, and keep an exit. A calm approach is safer for you and for her.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why is calm, quiet handling both safer and kinder than shouting and rushing?',
          look: ['calm', 'stress', 'injury', 'flight'],
          model: 'A rushed or shouted-at animal panics and flees, and a panicking animal can kick, charge or crush a person and hurt itself. Calm handling keeps the animal relaxed, so it moves easily and nobody gets hurt.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Cattle, sheep and pigs are prey animals; they see nearly all around and have a blind spot straight behind.',
      'Every animal has a flight zone. Pressure behind the shoulder moves it forward; pressure in front stops or turns it.',
      'The most dangerous moments are mothers with young, bulls and boars, and startled horses.',
      'Calm, quiet handling is safer for you and kinder to the animal. Use boots, gates and an escape route, and wash up after birds.',
    ],
    words: [
      { term: 'flight zone', means: 'the space around an animal where a person\'s approach makes it move away' },
      { term: 'point of balance', means: 'the spot at an animal\'s shoulder that decides which way it moves when you step near' },
      { term: 'prey animal', means: 'an animal that survives by watching for danger and fleeing' },
      { term: 'blind spot', means: 'the area the animal cannot see, straight behind a cow' },
      { term: 'sorting board', means: 'a light panel used to steer pigs or sheep without touching them' },
      { term: 'Salmonella', means: 'a germ that poultry can carry and that can make people sick' },
    ],
    homework: {
      deed: 'Practice reading an animal\'s body language at a farm, zoo or park',
      how: 'Spend 15 minutes watching a calm animal from a respectful distance: a farm animal, a horse at a stable, or a dog. Note the position of its head, ears and tail. Write down two signs that it was relaxed and two signs, if you saw any, that it was alert or worried.',
    },
  },
];

export const EXAM = [
  {
    ask: 'A young female pig that has never had piglets is called a:',
    replies: ['Gilt', 'Sow', 'Barrow', 'Boar'],
    right: 0,
    why: 'A gilt has not yet farrowed. A sow has had piglets, a boar is an intact male, and a barrow is a castrated male.',
  },
  {
    ask: 'A steer weighs 1,200 lb live and his carcass weighs 756 lb. What is his dressing percentage?',
    replies: ['157%', '63%', '37%', '45%'],
    right: 1,
    why: '756 ÷ 1,200 = 0.63, so 63%. The carcass is the top number, the live weight the bottom, and the answer must be under 100%.',
  },
  {
    ask: 'Which pair is a species and the product it is mainly raised for?',
    replies: ['Sheep and eggs', 'Pigs and wool', 'Chickens and leather', 'Cattle and beef'],
    right: 3,
    why: 'Cattle are raised for beef and milk. Sheep give wool and lamb, pigs give pork, and chickens give meat and eggs.',
  },
  {
    ask: 'Which part of the cow\'s digestive system is home to billions of microbes that break down fiber?',
    replies: ['The abomasum', 'The reticulum', 'The rumen', 'The omasum'],
    right: 2,
    why: 'The rumen is the fermentation vat. Microbes there digest the fiber the cow cannot break down herself.',
  },
  {
    ask: 'A hen lives in a pen with no soil or gravel and is fed whole corn and kitchen scraps. She digests it poorly. Which part needs help?',
    replies: ['Her crop, which needs more water', 'Her rumen, which needs more microbes', 'Her beak, which needs teeth', 'Her gizzard, which needs grit to grind food'],
    right: 3,
    why: 'A hen has no teeth, so the gizzard grinds food with grit. Whole grain needs grinding, and this hen has no stones to do it with. She has no rumen.',
  },
  {
    ask: 'Why will a pig fed only on grass hay grow poorly?',
    replies: ['Pigs dislike green feed', 'Hay has too much protein', 'The pig cannot ferment much fiber with only a simple stomach', 'The pig has no teeth to chew it'],
    right: 2,
    why: 'A pig is a monogastric and has no vat to ferment fiber. It needs dense feed, such as corn and soybean meal.',
  },
  {
    ask: 'A steer weighs 650 lb and gains to 1,010 lb in 120 days. What is his average daily gain?',
    replies: ['3.0 lb per day', '8.4 lb per day', '0.33 lb per day', '360 lb per day'],
    right: 0,
    why: 'Gain = 1,010 − 650 = 360 lb. ADG = 360 ÷ 120 = 3.0 lb per day. Divide the gain, not the final weight.',
  },
  {
    ask: 'A farmer in hot, humid country wants meat sheep and does not want to shear. Which choice fits best?',
    replies: ['A Cornish Cross', 'A fine-wool Merino', 'A Holstein', 'A hair sheep such as a Dorper'],
    right: 3,
    why: 'Hair sheep shed their coat, so there is no shearing, and they do well in heat. A Merino is raised for wool, and the others are not sheep.',
  },
  {
    ask: 'You want a cow to walk forward down an alley. Where should you step, just inside her flight zone?',
    replies: ['In front of her shoulder', 'Behind her shoulder', 'Directly facing her head', 'Right against her side'],
    right: 1,
    why: 'Pressure behind the point of balance, about her shoulder, moves her forward. In front of it she stops, turns or backs up.',
  },
  {
    ask: 'Which is the single most dangerous place to be around a cow?',
    replies: ['Standing between her and her newborn calf', 'Standing well outside her flight zone', 'Standing at her side, where she can see you', 'Standing beside her at her shoulder'],
    right: 0,
    why: 'A protective mother will charge anything between her and her calf. Beside her, where she sees you, is the safe place.',
  },
];
