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
  // ───────────────────────────────────────────── Lesson 5
  {
    id: 'ag104-5',
    title: 'Gain, Feed and Cost: The Numbers Behind an Animal',
    minutes: 13,
    goals: [
      'Work out average daily gain, feed conversion and cost of gain from real numbers',
      'Spot the common mistakes in a rate calculation',
      'Check an answer against what is sensible for the species',
    ],
    steps: [
      {
        say: 'Welcome back. Unit one gave you the words. Now you put numbers on animals, the way a herd technician does every week.',
        board: {
          title: 'AG 104 · Lesson 5: Gain, feed and cost',
          lines: [
            'Average daily gain (ADG)',
            'Feed conversion: feed eaten per pound gained',
            'Cost of gain: dollars per pound gained',
            'Catching mistakes before they cost money',
          ],
        },
      },
      { say: 'You met average daily gain in lesson three. Today you use it on messier numbers, and you add two more rates that farms live by.' },
      {
        say: 'Here are the three rates side by side. Each one answers a different question about the same animals.',
        board: {
          title: 'Three rates',
          lines: [
            'ADG = (end weight − start weight) ÷ days',
            'Feed conversion = feed eaten ÷ weight gained',
            'Cost of gain = feed cost ÷ weight gained',
            'Gain is always end minus start',
            'Same units top and bottom: pounds with pounds',
          ],
        },
      },
      { say: 'ADG asks how fast. Feed conversion asks how efficiently. Cost of gain asks what it cost. A farm needs all three to know if it is making money.' },
      {
        say: 'Let me work one case, a pig, start to finish. Watch where each number comes from.',
        board: {
          title: 'Worked case: one pig',
          lines: [
            'Start 60 lb, end 250 lb, 100 days: gain 190 lb',
            'ADG = 190 ÷ 100 = 1.9 lb a day',
            'Ate 570 lb of feed: 570 ÷ 190 = 3.0 lb feed per lb gain',
            'Feed at $0.20 a pound: 570 × 0.20 = $114',
            'Cost of gain = 114 ÷ 190 = $0.60 per lb',
          ],
        },
      },
      { say: 'Notice the last step. Cost of gain is just feed conversion times the price of feed: 3.0 times twenty cents is sixty cents.' },
      {
        solve: {
          title: 'Average daily gain of a lamb',
          prompt: 'A lamb weighs 62 lb when she is weaned and 98 lb ninety days later. What is her average daily gain in pounds per day?',
          answer: 0.4,
          tolerance: 0.01,
          unit: 'lb per day',
          hints: ['Find the gain first: end weight minus start weight.', 'The gain is 98 − 62 = 36 lb. Now divide by the number of days.'],
          solution: 'Gain = 98 − 62 = 36 lb. ADG = 36 ÷ 90 = 0.4 lb per day.',
          after: 'Right. About four-tenths of a pound a day is a normal pace for a lamb on good pasture.',
        },
      },
      { say: 'Now the mistakes. People get these wrong in the same few ways, so learn to look for them in your own work.' },
      {
        say: 'Check each of these before you trust a number.',
        board: {
          title: 'Where rates go wrong',
          lines: [
            'Dividing by the end weight instead of the gain',
            'Using the wrong number of days',
            'Mixing pounds and kilograms',
            'Dividing feed for one animal by gain for the pen',
            'Forgetting to ask: does this make sense?',
          ],
        },
      },
      {
        check: {
          ask: 'A student says a pig went from 80 to 200 lb in 60 days, so ADG = 200 ÷ 60 = 3.3. What went wrong?',
          replies: ['She divided the end weight, not the gain', 'She should have multiplied by 60', 'She should have counted weeks', 'Nothing, 3.3 is right'],
          right: 0,
          why: 'The gain is 200 − 80 = 120 lb, and 120 ÷ 60 = 2.0 lb a day. Her 3.3 is too high for a pig, which is a clue.',
        },
      },
      {
        lab: {
          title: 'Weigh the scoop at the feed bench',
          at: 2,
          intro: 'Come over to the feed bench. Lorne weighs every scoop, and today you will do it his way.',
          steps: [
            { do: 'Weigh one scoop of grain', see: 'The scale reads 3.5 lb. Lorne says a scoop is only a cup until you weigh it, and different feeds weigh different amounts.' },
            { do: 'Read the feeding sheet', see: 'Each of the five heifers gets 4 scoops of this grain a day. Lorne writes the day total on the sheet every morning.' },
            {
              do: 'Work out the day\'s grain',
              ask: 'How many pounds of grain does the whole group get in a day?',
              replies: ['14 lb', '17.5 lb', '70 lb', '20 lb'],
              right: 2,
              why: '3.5 lb × 4 scoops = 14 lb for one heifer. Times 5 heifers is 70 lb. Scale up one animal, then the group.',
            },
            {
              do: 'Price the grain',
              ask: 'The grain costs $0.25 a pound. What does the group\'s grain cost in a day?',
              replies: ['$14.00', '$17.50', '$3.50', '$70.00'],
              right: 1,
              why: '70 lb × $0.25 = $17.50 a day. Costs multiply through the same way the weights did.',
            },
          ],
          record: 'In your own words: why weigh a scoop instead of just counting scoops?',
          after: 'That is how a herd is fed on numbers. A weighed scoop makes every later calculation honest.',
        },
      },
      { say: 'Now feed conversion on a group. Poultry keepers watch it more closely than anyone, because feed is most of their cost.' },
      {
        solve: {
          title: 'Feed conversion of a broiler pen',
          prompt: 'A pen of 40 broilers gains a total of 200 lb while eating 380 lb of feed. What is the feed conversion, in pounds of feed per pound of gain?',
          answer: 1.9,
          tolerance: 0.02,
          unit: 'lb feed per lb gain',
          hints: ['Feed conversion is feed eaten divided by weight gained.', 'Use the pen totals: 380 lb of feed and 200 lb of gain.'],
          solution: 'Feed conversion = feed ÷ gain = 380 ÷ 200 = 1.9 lb of feed for every pound gained. Lower is better.',
          after: 'Good. Around two pounds of feed per pound of gain is what modern broilers do.',
        },
      },
      {
        say: 'Last rate. Cost of gain tells you whether an animal pays its way. Use the feed price, not the sale price.',
        board: {
          title: 'Cost of gain, step by step',
          lines: [
            'Feed cost = pounds of feed × price per pound',
            'Cost of gain = feed cost ÷ pounds gained',
            'Lower conversion means a lower cost of gain',
            'This counts feed only, not labor or housing',
          ],
        },
      },
      {
        solve: {
          title: 'Cost of gain on a pen of hogs',
          prompt: 'A pen eats 1,200 lb of feed costing $0.25 a pound and gains 400 lb. What is the feed cost of each pound gained, in dollars?',
          answer: 0.75,
          tolerance: 0.01,
          unit: 'dollars per lb gain',
          hints: ['First the feed cost: pounds of feed times the price per pound.', '1,200 × 0.25 = $300. Now divide by the 400 lb gained.'],
          solution: 'Feed cost = 1,200 × $0.25 = $300. Cost of gain = 300 ÷ 400 = $0.75 per pound gained.',
          after: 'Yes. If the animal sells for less than that per pound added, the feed alone is losing money.',
        },
      },
      {
        check: {
          ask: 'Two pens of the same animals eat the same feed. Pen A converts at 1.9 and Pen B at 2.4. Which pen is more efficient?',
          replies: ['Pen A, it needs less feed per pound gained', 'Pen B, it ate more so it grew more', 'They are the same', 'Neither, you cannot tell'],
          right: 0,
          why: 'Lower feed conversion means less feed for each pound of gain. Pen A turns feed into weight better, so its cost of gain is lower too.',
        },
      },
      { say: 'Always finish with a sense check. A steer gaining 30 lb a day or a hen eating 5 lb of feed is not a result, it is a mistake.' },
      {
        note: {
          prompt: 'Write the three formulas in your own words, then a one-line sense check for a pig or lamb.',
          example: 'ADG = gain ÷ days. Feed conversion = feed ÷ gain. Cost of gain = feed cost ÷ gain. A pig gaining 20 lb a day is wrong.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Next lesson we move from the scale to the eye: how to read an animal\'s condition before it shows you a problem.' },
    ],
    recap: [
      'ADG is gain divided by days. Gain is always end weight minus start weight.',
      'Feed conversion is feed eaten divided by weight gained. Lower is better.',
      'Cost of gain is feed cost divided by weight gained, and it counts feed only.',
      'Always check units and ask whether the answer is sensible for the species.',
    ],
    words: [
      { term: 'feed conversion', means: 'pounds of feed eaten for each pound of weight gained' },
      { term: 'cost of gain', means: 'the feed cost of each pound of weight an animal adds' },
      { term: 'gain', means: 'end weight minus start weight' },
      { term: 'sense check', means: 'asking whether a result is believable before trusting it' },
      { term: 'ration', means: 'the feed an animal is given in a day' },
    ],
    homework: {
      deed: 'Work out the daily and monthly feed cost of one animal',
      how: '1) Pick an animal you can feed or ask about: a pet, a neighbor\'s animal, or a farm animal. 2) Weigh one day\'s portion on a kitchen scale. 3) Read the bag for its price and weight and work out the price per pound. 4) Multiply to get the cost per day and per 30 days. 5) Write the three numbers on a page and keep it.',
    },
  },

  // ───────────────────────────────────────────── Lesson 6
  {
    id: 'ag104-6',
    title: 'Reading an Animal: Body Condition and Daily Checks',
    minutes: 13,
    goals: [
      'Score body condition by feel and not by looks',
      'Use a head-to-tail checklist and write down what you see',
      'Explain why a herd average can hide the animals that need help',
    ],
    steps: [
      {
        say: 'A scale tells you weight. Your eyes and hands tell you condition: how much fat and muscle an animal is carrying. Today you learn to read it.',
        board: {
          title: 'AG 104 · Lesson 6: Reading an animal',
          lines: [
            'Body condition score (BCS)',
            'A head-to-tail daily check',
            'Write facts, not guesses',
            'Averages can hide thin animals',
          ],
        },
      },
      { say: 'Two animals can weigh the same and be in very different shape. Condition is what decides if a cow breeds on time or a ewe has enough milk.' },
      {
        say: 'A body condition score is a number on a scale. Different species use different scales, so always say which one you mean.',
        board: {
          title: 'Condition scales',
          lines: [
            'Beef cattle: 1 to 9. 1 is emaciated, 5 moderate, 9 obese',
            'Dairy cattle and sheep: 1 to 5. 3 is about right',
            'Low means too thin. High means too fat',
            'Both extremes cause problems',
          ],
        },
      },
      { say: 'The key rule: you score by feel. Wool, long winter hair and a full belly can hide a thin animal. Hands do not get fooled.' },
      { say: 'On a sheep you feel the loin, just behind the last rib. A thin ewe has sharp bones under your fingers. A fat ewe has a smooth, padded cover.' },
      {
        lab: {
          title: 'Feel the condition of a ewe',
          at: 1,
          intro: 'Come down to the stalls. Dessa will show you what two ewes feel like under their wool.',
          steps: [
            { do: 'Look at the woolly ewe', see: 'She looks round and healthy under thick, creamy wool. Dessa says the wool is hiding her shape completely.' },
            { do: 'Press along her loin', see: 'Your fingers find the backbone easily, the bones are sharp, and there is little padding at the sides. Dessa nods: she is thinner than she looks.' },
            {
              do: 'Score her',
              ask: 'On the 1 to 5 sheep scale, where does this ewe sit?',
              replies: ['A 1 or 2, she is thin', 'A 3, just right', 'A 4, a bit fat', 'A 5, very fat'],
              right: 0,
              why: 'Sharp bones and little cover mean she is thin, around 2. Looks alone would have said she was fine. Feel is the truth.',
            },
            {
              do: 'Check the short-coated ewe',
              ask: 'Her loin feels smooth and rounded, bones felt with light pressure only. What score fits?',
              replies: ['A 1', 'A 2', 'A 3', 'A 5'],
              right: 2,
              why: 'Bones felt with light pressure under smooth, firm cover is the mid score, a 3. That is the target for most ewes.',
            },
          ],
          record: 'In your own words: why can\'t you score a woolly sheep by looking?',
          after: 'Good hands. Dessa scores every ewe this way at breeding, and so should anyone who works with sheep.',
        },
      },
      { say: 'Condition is one measure. The daily check is the others. Work from the head back to the tail, the same order every day.' },
      {
        say: 'This is a daily check you can run on any animal. Doing it in order is what keeps you from skipping a step.',
        board: {
          title: 'Head-to-tail check',
          lines: [
            'Head: bright eyes, ears up, nose clean and moist',
            'Appetite and water: eating, drinking, chewing cud',
            'Breathing: calm and quiet, no cough',
            'Body: condition, belly fill, coat, legs and feet',
            'Manure and urine: normal amount and color',
          ],
        },
      },
      {
        say: 'Manure is the easiest clue to read. What matters is a change from that animal\'s own normal, not one look at one pile.',
        board: {
          title: 'What manure can tell you',
          lines: [
            'A cow\'s normal is soft and piled, like thick pudding',
            'Watery or bloody: tell your supervisor today',
            'Hard and dry: she may not be drinking enough',
            'Much less than usual: she may not be eating',
            'Amount, color and smell, noted with the time',
          ],
        },
      },
      { say: 'Always compare an animal to herself and to the group. A calm cow lying down is normal. The same cow lying alone with her head turned is not.' },
      {
        check: {
          ask: 'You write "heifer looks sick" in the log. Which note is more useful to the next person?',
          replies: ['She seems off today', 'Did not finish grain, ears low, loose manure since 7 AM', 'Bad day for her', 'I am a bit worried about her'],
          right: 1,
          why: 'Notes should be facts someone can check and compare: what, when, how much. "Looks sick" is a guess that tells a vet nothing.',
        },
      },
      { say: 'Write each score with the date and the animal\'s tag. One score is a snapshot. Three scores over a month tell a story about feed and health.' },
      { say: 'Now the trap with averages. A herd can score a healthy average while a few animals are in trouble.' },
      {
        solve: {
          title: 'Average condition of a herd',
          prompt: 'Of 40 cows, 4 score a 3, 20 score a 5, 12 score a 6 and 4 score a 7 on the beef scale. What is the herd\'s average score? Round to one decimal.',
          answer: 5.3,
          tolerance: 0.05,
          hints: ['Add up all the scores: multiply each score by how many cows have it.', '4×3 = 12, 20×5 = 100, 12×6 = 72, 4×7 = 28. The sum is 212. Divide by 40.'],
          solution: '(4×3) + (20×5) + (12×6) + (4×7) = 12 + 100 + 72 + 28 = 212. 212 ÷ 40 = 5.3.',
          after: 'Right. A 5.3 sounds fine, but four cows at a 3 are thin and need help. Always look at the low end.',
        },
      },
      {
        check: {
          ask: 'The herd average is 5.3 but four cows score 3. What is the best next step?',
          replies: ['Do nothing, the average is good', 'Sort out the four thin cows and look into why', 'Feed the whole herd twice as much', 'Sell the four cows'],
          right: 1,
          why: 'An average hides problems. The four thin cows may be sick, old, bullied at the feed bunk or short of feed, so find out why and help them.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why do you score body condition with your hands and not just your eyes?',
          look: ['feel', 'wool', 'hair', 'hide', 'bones', 'fat'],
          model: 'Wool, hair and a full belly can hide how thin an animal is. Pressing on the backbone and ribs tells you how much fat and muscle cover the bones, so you get the real condition, not the look.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Practice makes your hands reliable. Score the same animal twice a week for a month and your scores will start to agree with each other.' },
      { say: 'Next you will use what you can read in an animal to choose the right one for a job in the first place.' },
    ],
    recap: [
      'Body condition is scored by feel. Wool, hair and belly fill can fool the eye.',
      'Scales differ by species, so always say which scale you mean.',
      'A head-to-tail check done in the same order every day catches problems early.',
      'Write facts you can check, and look at the low end of an average.',
    ],
    words: [
      { term: 'body condition score', means: 'a number that rates how much fat and muscle an animal carries' },
      { term: 'loin', means: 'the back just behind the last rib, where condition is felt on a sheep' },
      { term: 'emaciated', means: 'extremely thin, with bones plainly showing' },
      { term: 'baseline', means: 'what is normal for that animal, to compare with today' },
    ],
    homework: {
      deed: 'Watch an animal and write a head-to-tail observation',
      how: '1) Choose an animal you can watch safely: a pet, a neighbor\'s animal with permission, a farm or fair animal from outside the pen. 2) Spend 10 minutes. 3) Using the head-to-tail list, write one fact for each: eyes and ears, appetite, breathing, body shape, manure. 4) Add the time and date. 5) Mark which notes are facts and which are guesses, and rewrite the guesses as facts.',
    },
  },

  // ───────────────────────────────────────────── Lesson 7
  {
    id: 'ag104-7',
    title: 'Choosing Animals for a Job: A Decision Matrix',
    minutes: 13,
    goals: [
      'Turn a farm\'s needs into a list of what to look for in a breed',
      'Score two choices with a weighted matrix and read the result',
      'Write a short recommendation that names a trade-off',
    ],
    steps: [
      {
        say: 'In unit one you learned that breeds are built for purposes. Now a farmer asks you which one to buy. Today you learn to answer with reasons.',
        board: {
          title: 'AG 104 · Lesson 7: Choosing animals',
          lines: [
            'Start from the farm, not the breed',
            'List needs and give each a weight',
            'Score the choices and add them up',
            'Give a recommendation with a trade-off',
          ],
        },
      },
      { say: 'The beginner\'s mistake is to pick a favorite breed first and then argue for it. A professional starts with the farm\'s needs.' },
      {
        say: 'Here are the questions to ask before you recommend anything.',
        board: {
          title: 'Start with the farm',
          lines: [
            'What product: meat, milk, eggs, wool, work?',
            'What land, climate and buildings are there?',
            'How much labor and money does the owner have?',
            'What is the market, and who will buy?',
            'What can the owner handle safely?',
          ],
        },
      },
      { say: 'Ask the owner what matters most. The weights come from the owner\'s goals and limits, not from your own taste.' },
      { say: 'A heat-tolerant breed is wasted in a cold barn, and a high-producing breed starves on poor pasture. The match is what matters.' },
      {
        check: {
          ask: 'A farmer has poor pasture and little time. Which fits best?',
          replies: ['The highest-producing breed, whatever it needs', 'A hardy, easy-care breed that does well on little', 'Whichever breed looks nicest', 'The most expensive breed'],
          right: 1,
          why: 'High producers need top feed and close care. With poor pasture and little time, a hardy, easy-care breed will thrive and a high producer will fail.',
        },
      },
      {
        say: 'Now the matrix. Give every need a weight for how much it matters, score each breed from 1 to 5 on it, and multiply.',
        board: {
          title: 'A weighted decision matrix',
          lines: [
            'Weights: cost 2, hardiness 3, product 1',
            'Breed X scores: cost 4, hardiness 2, product 5',
            'X total = 4×2 + 2×3 + 5×1 = 8 + 6 + 5 = 19',
            'Highest total is the best fit on paper',
          ],
        },
      },
      {
        solve: {
          title: 'Score Breed Y',
          prompt: 'Using the same weights (cost 2, hardiness 3, product 1), Breed Y scores cost 3, hardiness 5 and product 3. What is Breed Y\'s total? (Breed X was 19.)',
          answer: 24,
          hints: ['Multiply each score by its weight, then add the three results.', '3×2 = 6, 5×3 = 15 and 3×1 = 3. Add them.'],
          solution: 'Cost 3×2 = 6. Hardiness 5×3 = 15. Product 3×1 = 3. Total = 6 + 15 + 3 = 24, which beats X at 19.',
          after: 'Yes. Y wins because hardiness mattered most to this farm. Change the weights and the winner can change.',
        },
      },
      { say: 'Real breeds trade off like this. A Holstein gives the most milk. A smaller Jersey gives less, but richer in butterfat, which cheesemakers like.' },
      { say: 'A matrix is a thinking tool, not an answer machine. If a choice has a deal-breaker, drop it no matter how high it scores.' },
      {
        check: {
          ask: 'A breed scores the highest total but cannot stand your hot, humid summers. What do you do?',
          replies: ['Choose it anyway, the total is highest', 'Drop it, a deal-breaker outranks a total', 'Halve its score', 'Ignore the heat'],
          right: 1,
          why: 'A score total cannot rescue a deal-breaker. If the animal cannot live well in your climate, it is out, and you pick from the others.',
        },
      },
      {
        say: 'A recommendation has a shape: what you suggest, the reasons tied to the farm, and the trade-off you accept.',
        board: {
          title: 'Shape of a recommendation',
          lines: [
            'I recommend X for this farm',
            'Reason 1 and reason 2, from the farm\'s needs',
            'The trade-off: what the owner gives up',
            'A small first step to try it',
          ],
        },
      },
      {
        code: {
          title: 'Recommend an animal',
          kind: 'write',
          prompt: 'A farm of 20 acres has hot, humid summers. The owner wants meat sheep and low labor, and does not want to shear. Write four to six sentences recommending a type of sheep. Give a reason and name one trade-off.',
          starter: 'Get Dorpers.',
          tests: [
            { name: 'Between 50 and 130 words', words: [50, 130] },
            { name: 'Four to eight sentences', sentences: [4, 8] },
            { name: 'Gives a reason with "because"', uses: '\\bbecause\\b', flags: 'i' },
            { name: 'Names a trade-off (trade-off, but, however)', uses: '\\b(trade-?off|but|however)\\b', flags: 'i' },
            { name: 'Mentions the heat or humid climate', uses: '\\b(heat|hot|humid|climate)\\b', flags: 'i' },
          ],
          hints: [
            'Open with the animal you recommend, then give one reason from the farm: heat, labor, no shearing.',
            'Use the word because in a sentence about heat or shearing, then name one thing the owner gives up.',
          ],
          solution: 'I recommend a hair sheep such as a Dorper for this farm. The summers are hot and humid, and hair sheep handle heat well because they shed their coat. That also means no shearing, which suits an owner who wants low labor. The trade-off is that there is no wool income, so the farm depends on selling lambs. I would start with ten ewes to learn their needs before buying more.',
          review: 'Looks for a clear recommendation, reasons tied to heat and labor, and an honest trade-off, in plain sentences.',
          after: 'Clear and honest. That is a recommendation a farmer can act on and a boss can respect.',
        },
      },
      { say: 'Before you send a recommendation, check that each reason ties back to something the owner told you. Reasons from nowhere do not persuade.' },
      { say: 'Notice you named the downside yourself. A recommendation with no cost in it is a sales pitch, and people stop trusting it.' },
      {
        note: {
          prompt: 'List three needs a farm might have and what each would make you look for in an animal.',
          example: 'Hot climate: a heat-tolerant breed. Little labor: an easy-care, easy-lambing breed. Small space: a small species such as hens.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Next we practice working with the animals you chose, starting with pens, chutes and the close calls that teach the most.' },
    ],
    recap: [
      'Start from the farm\'s needs, climate, labor and market, not from a favorite breed.',
      'A weighted matrix scores each choice on each need, multiplied by its weight.',
      'A deal-breaker outranks a score. The matrix helps you think; it does not decide.',
      'A good recommendation gives reasons from the farm and names a trade-off.',
    ],
    words: [
      { term: 'decision matrix', means: 'a table that scores choices against weighted needs' },
      { term: 'weight', means: 'a number showing how much one need matters compared to the others' },
      { term: 'trade-off', means: 'what you give up to get something else' },
      { term: 'deal-breaker', means: 'a fact that rules a choice out whatever its score' },
      { term: 'hardy', means: 'able to stay healthy on little feed or in rough conditions' },
    ],
    homework: {
      deed: 'Build a decision matrix for choosing an animal for a pretend farm',
      how: '1) Invent a small farm: its land, climate and what the owner wants. 2) List four needs and give each a weight from 1 to 3. 3) Pick two species or breeds and score each from 1 to 5 on every need. 4) Multiply, add, and name the winner. 5) Write a three-sentence recommendation with one trade-off. Keep the page.',
    },
  },

  // ───────────────────────────────────────────── Lesson 8
  {
    id: 'ag104-8',
    title: 'Handling Practice: Pens, Chutes and Close Calls',
    minutes: 13,
    goals: [
      'Describe a pen or alley that helps animals move calmly',
      'Plan a move step by step and choose where to stand',
      'Write a near-miss note that finds the cause and a fix',
    ],
    steps: [
      {
        say: 'You know the flight zone and the point of balance. Today we put them to work: how a layout helps you, and how you learn from a close call.',
        board: {
          title: 'AG 104 · Lesson 8: Handling practice',
          lines: [
            'Layouts that help animals move',
            'Planning a move before you start',
            'Mistakes that make animals balk',
            'Writing up a near miss',
          ],
        },
      },
      { say: 'Most handling trouble is not the animal being difficult. It is a layout or a plan that works against how the animal sees and thinks.' },
      {
        say: 'Animals move best through a layout that fits their eyes. These are the features that help.',
        board: {
          title: 'A good working layout',
          lines: [
            'Solid sides so they cannot see people or things outside',
            'Gentle curves, so they seem to head back where they came from',
            'No dead ends and no sharp corners',
            'Even light, with no dark spot or shiny puddle to balk at',
            'Non-slip footing and gates that swing smoothly',
          ],
        },
      },
      { say: 'A cow will often stop dead at a shadow, a dangling chain or a bright patch on the floor. To her it looks like a hole or a threat.' },
      {
        check: {
          ask: 'Cattle keep balking at the same spot in the alley. What should you check first?',
          replies: ['Whether the animal is stubborn', 'Whether something there startles her: a shadow, glare, flapping object or puddle', 'Whether the alley is too wide for her', 'Whether she needs more shouting'],
          right: 1,
          why: 'Animals balk at what they see, not at orders. Look from her eye height for a shadow, a glare, a loose chain or a change in the floor, and fix that.',
        },
      },
      { say: 'A flag or a sorting board is a tool for steering, not for hitting. It lets you apply pressure from a little farther away.' },
      { say: 'Before you move any group, make a plan. Know where the animals are, where they are going, and which gates are open.' },
      {
        lab: {
          title: 'Plan the move of two ewes',
          at: 1,
          intro: 'Come back to the stalls. Dessa needs two ewes moved to the end pen, and she wants your plan before anyone steps in.',
          steps: [
            { do: 'Look at the layout', see: 'The ewes stand in the front stall. The end pen is down a short alley. The pen gate is closed, and a feed bucket hangs in the alley.' },
            {
              do: 'Pick your first job',
              ask: 'What do you do before you move the ewes?',
              replies: ['Open the end pen gate and clear the alley', 'Chase them toward the alley', 'Pick one up and carry her', 'Shout so they hurry'],
              right: 0,
              why: 'Set the path first: gate open, bucket moved, nothing in the way. Then the ewes have a clear route and you do not scramble after them.',
            },
            { do: 'Step in at the edge of the zone', see: 'The ewes lift their heads and drift away from you toward the alley. Dessa says you are working at the edge of their flight zone, which is just right.' },
            {
              do: 'Choose where to stand',
              ask: 'The ewes stop at the alley mouth. Where do you move to keep them going forward?',
              replies: ['Straight in front of them', 'Behind their shoulders, off to one side', 'Right up against them', 'Out of the pen entirely'],
              right: 1,
              why: 'Pressure behind the point of balance sends them forward. Stand behind the shoulders and a little to the side, so they see you and keep walking.',
            },
          ],
          record: 'In your own words: what are the three things you checked before you moved the ewes?',
          after: 'That is a plan: path, position, pressure. It beats chasing every time.',
        },
      },
      { say: 'Notice you used pressure and release. When they move the right way, you ease off. The release is the reward, and it teaches them what you want.' },
      {
        say: 'These are the mistakes that turn a quiet job into a scramble.',
        board: {
          title: 'What makes animals balk',
          lines: [
            'Rushing or shouting',
            'Too many people, all pushing at once',
            'Entering the flight zone from the front',
            'Pushing animals toward a closed gate',
            'Hitting or using electric prods as the first resort',
          ],
        },
      },
      {
        check: {
          ask: 'Three helpers crowd behind a pig and all push at once. What is the likely result?',
          replies: ['She walks calmly forward', 'She panics, squeals and may turn on someone', 'She lies down and waits', 'She learns to trust people'],
          right: 1,
          why: 'Too many pushers add up to too much pressure. The animal panics, and a panicking pig is dangerous. One calm person with a sorting board does better.',
        },
      },
      { say: 'Poultry need handling too. Approach a hen slowly, gather her wings against her body, and support her chest. Do not chase her or swing her by the legs.' },
      { say: 'Even careful people have close calls: a stumble, a kick that just missed. A close call is free information, if you write it down.' },
      {
        say: 'A near-miss note has three parts. Keep it short and keep blame out of it.',
        board: {
          title: 'A near-miss note',
          lines: [
            'What happened, in order, in plain words',
            'The cause: what made it possible',
            'What will change next time',
            'No blame. Find the cause, not the culprit',
          ],
        },
      },
      {
        code: {
          title: 'Write a near-miss note',
          kind: 'write',
          prompt: 'At feeding time a ewe with new lambs stamped at you when you reached over the rail with a bucket. Nobody was hurt. Write a short near-miss note: what happened, the cause and what you will do next time.',
          starter: 'Nothing happened.',
          tests: [
            { name: 'Between 40 and 110 words', words: [40, 110] },
            { name: 'Names a cause (because, since, cause)', uses: '\\b(because|since|cause|caused)\\b', flags: 'i' },
            { name: 'Says what changes: "next time"', uses: 'next time', flags: 'i' },
            { name: 'Does not blame a person (no "stupid", "idiot", "careless")', lacks: '\\b(stupid|idiot|careless|lazy)\\b', flags: 'i' },
          ],
          hints: [
            'Start with what happened: where you were, what you were doing, what the ewe did.',
            'Name the cause, such as reaching into her space fast, then write what you will do next time.',
          ],
          solution: 'At feeding time I reached over the rail with the bucket and the ewe with new lambs stamped at me. Nobody was hurt. I came in quickly from the front, inside her flight zone, because she felt she had to protect her lambs. Next time I will talk quietly as I approach, come in where she can see me, and fill the feeder from outside the pen.',
          review: 'Looks for events in order, a cause tied to the animal\'s behavior, a concrete change, and no blame.',
          after: 'Good note. Near-miss notes like that stop the next injury before it happens.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why is writing up a near miss better than just being glad nobody got hurt?',
          look: ['cause', 'next time', 'learn', 'prevent', 'again'],
          model: 'A near miss shows what could hurt someone next time. Writing it down finds the cause and a fix, so the same thing does not happen again, and others can learn from it without being injured.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'That finishes the practice unit. Next you step into real jobs, starting with the records a herd technician keeps.' },
    ],
    recap: [
      'A good layout has solid sides, gentle curves, even light and no dead ends.',
      'Plan the path, your position and your pressure before you move animals.',
      'Release pressure when they go the right way. Crowding and rushing make them balk.',
      'A near-miss note finds the cause and a fix, and it never blames a person.',
    ],
    words: [
      { term: 'alley', means: 'a narrow lane that moves animals one or two at a time toward a chute or pen' },
      { term: 'balk', means: 'to stop and refuse to go forward' },
      { term: 'pressure and release', means: 'stepping in to move an animal and easing off when it moves right' },
      { term: 'near miss', means: 'an event that could have caused harm but did not' },
      { term: 'sorting board', means: 'a light panel used to steer pigs or sheep without touching them' },
    ],
    homework: {
      deed: 'Plan an animal move and write a near-miss or safety note',
      how: '1) At a farm, stable, shelter or fair, or on a farm video, watch animals being moved. 2) Sketch the layout and mark the flight zone, where a person stands and the path. 3) Write what helped or hindered the move. 4) Write a near-miss note about something you saw or any slip in your own day. 5) Use the three-part format and no blame. Keep both pages.',
    },
  },
  // ───────────────────────────────────────────── Lesson 9
  {
    id: 'ag104-9',
    title: 'On the Job: The Herd Technician and the Records',
    minutes: 14,
    goals: [
      'Read a day sheet and find the animal that needs attention first',
      'Compare an animal to her own past and to the herd before reporting',
      'Write a short, factual report to a manager',
    ],
    steps: [
      {
        say: 'Now we leave practice and go to work. Lorne is a herd technician, and today you do part of his job: turning records into a report.',
        board: {
          title: 'AG 104 · Lesson 9: The herd technician',
          lines: [
            'Reading the day sheet',
            'Comparing an animal to herself and the herd',
            'Honest records',
            'A report a manager can act on',
          ],
        },
      },
      { say: 'Here is a real kind of morning. The manager, Marta, stops Lorne at the barn door: "Cow 214\'s milk looks down. What is going on?"' },
      {
        say: 'Lorne does not guess. He opens his records. Herds run on a few kinds of numbers, all tied to an animal\'s ear tag.',
        board: {
          title: 'What a herd keeps on every animal',
          lines: [
            'Tag number: the animal\'s name on paper',
            'Milk weights, each milking, in pounds',
            'Feed given and feed left over',
            'Treatments and the dates of calving and breeding',
            'Notes: who, when, what was seen',
          ],
        },
      },
      { say: 'Small farms keep this in a spreadsheet, such as Excel or Google Sheets, a row per animal per day. Big herds use herd software, same ideas.' },
      {
        lab: {
          title: 'Read Lorne\'s day sheet',
          at: 2,
          intro: 'Come to the feed bench. Lorne keeps the day sheet here, and he wants you to find what Marta asked about.',
          steps: [
            { do: 'Open the day sheet', see: 'Columns: tag, milk in pounds, grain given, grain left, notes. Lorne says one day tells you little, but three days in a row show a direction.' },
            { do: 'Read three cows', see: 'Cow 212 gave 75, 74, 76 lb. Cow 214 gave 78, 70, 62 lb. Cow 217 gave 80, 81, 80 lb. Grain was left in 214\'s bunk the last two days.' },
            {
              do: 'Pick the first cow to look at',
              ask: 'Which cow needs attention first?',
              replies: ['Cow 212', 'Cow 214', 'Cow 217', 'None, they all vary'],
              right: 1,
              why: 'Cow 214 is falling fast, 78 to 62 pounds, and she is leaving grain. 212 and 217 move up and down a little, which is normal.',
            },
            {
              do: 'Check the grain-left column',
              ask: 'Why does Lorne write down the grain left over?',
              replies: ['It shows whether she is eating, a clue to why milk fell', 'It makes the sheet look full', 'It tells him the milk price', 'It is only for the feed bill'],
              right: 0,
              why: 'A cow that stops finishing her grain is telling you something. Feed left is one of the earliest signs that she is off.',
            },
          ],
          record: 'In your own words: why did Cow 214 stand out from the other two?',
          after: 'Good eye. Spotting the animal that is changing is the first skill of herd work.',
        },
      },
      { say: 'A spreadsheet earns its keep three ways: sort by tag, average a stretch of days, and compare one cow to the others. You will do all three.' },
      { say: 'Now put a number on it. "Down" is not a report. Marta needs to know how far, and compared to what.' },
      {
        solve: {
          title: 'How far did Cow 214 fall?',
          prompt: 'Cow 214 gave 78, 80, 79, 77, 70, 64 and 62 lb over seven days. Her average on the first four days was 78.5 lb. What was her average on the last three days, to one decimal?',
          answer: 65.3,
          tolerance: 0.1,
          unit: 'lb per day',
          hints: ['Add the last three days: 70, 64 and 62.', '70 + 64 + 62 = 196. Divide by 3.'],
          solution: '(70 + 64 + 62) ÷ 3 = 196 ÷ 3 = 65.3 lb. That is about 13 lb less a day than the 78.5 before, a drop of roughly 17 percent.',
          after: 'That is the number Marta needs: from about 78 down to about 65 in three days.',
        },
      },
      {
        say: 'Before you report, ask three questions. They tell you whether it is the cow, the feed or the day.',
        board: {
          title: 'Three questions before you report',
          lines: [
            'Is she lower than her own usual?',
            'Is the rest of the herd steady?',
            'Did anything change: feed, weather, milking, move?',
            'If only she changed, it is about her, so tell someone',
          ],
        },
      },
      {
        check: {
          ask: 'Milk is down on Cow 214 only, and every other cow is steady. What does that suggest?',
          replies: ['The feed is bad for the whole herd', 'The problem is with her, not the herd, so report it', 'The scale is broken', 'It is just a bad week for everyone'],
          right: 1,
          why: 'When one animal moves and the rest hold steady, the cause is likely hers: an illness, an injury or a problem with her feed. Flag it.',
        },
      },
      { say: 'A word about honesty. Records are only useful if they are true, so there are a few rules every technician keeps.' },
      { say: 'A vet, a buyer or an auditor may read these pages years later. Treat every line as something a stranger will rely on.' },
      {
        say: 'These are the rules that make a record something a boss and a vet can trust.',
        board: {
          title: 'Rules for honest records',
          lines: [
            'Write it when it happens, not from memory',
            'Same units every time: pounds with pounds',
            'Never erase a wrong number: cross it out and initial',
            'Put the date and who wrote it on every entry',
            'Record what you saw, not what you hoped',
          ],
        },
      },
      {
        check: {
          ask: 'You notice a milk weight you wrote yesterday was a typo. What do you do?',
          replies: ['Erase it and put the right number', 'Leave it, nobody will notice', 'Cross it out, write the right number and initial it', 'Delete the whole row'],
          right: 2,
          why: 'A crossed-out, initialed correction keeps the record honest and shows what changed. Erased numbers make people wonder what else was changed.',
        },
      },
      {
        say: 'Finally, tell Marta in a way she can use. Put the headline first, then the numbers, then what you did and what you need.',
        board: {
          title: 'A report a manager can use',
          lines: [
            'Headline: what happened, in one sentence',
            'The numbers, with the dates',
            'What you already checked or did',
            'What you need: a decision, the vet, more time',
          ],
        },
      },
      {
        code: {
          title: 'Report to the manager',
          kind: 'write',
          prompt: 'Write a short message to Marta about Cow 214. Use the numbers (about 78 lb down to 62), say the rest of the herd is steady and that grain was left in her bunk, and ask for the vet to look at her.',
          starter: 'Her milk is down.',
          tests: [
            { name: 'Between 40 and 110 words', words: [40, 110] },
            { name: 'Names the cow: 214', uses: '214' },
            { name: 'Gives at least two numbers', count: '\\d+', min: 2 },
            { name: 'Asks for the vet', uses: '\\bvet\\b', flags: 'i' },
            { name: 'Mentions the rest of the herd is steady', uses: '\\b(steady|herd|others|rest)\\b', flags: 'i' },
          ],
          hints: [
            'Begin with the headline: Cow 214\'s milk has fallen. Put the numbers right after.',
            'Then say what you checked, and end with what you want: ask Marta to have the vet look at her.',
          ],
          solution: 'Marta, Cow 214\'s milk fell from about 78 pounds a day early in the week to 62 yesterday. The rest of the herd is steady, so this looks like her and not the feed. She also left grain in her bunk the last two days. I suggest the vet look at her today. I will keep recording her milk and appetite at every milking and send you the numbers tonight.',
          review: 'Looks for a headline first, specific numbers, what was checked, and one clear request.',
          after: 'That is a message a manager can act on in thirty seconds. That is the whole point of a record.',
        },
      },
      {
        note: {
          prompt: 'Write the three questions you ask before reporting an animal that looks off.',
          example: 'Is she below her own usual? Is the herd steady? Did anything change in feed, weather or routine?',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Next you move to the stalls and a stable hand\'s morning, where a calf has stopped nursing.' },
    ],
    recap: [
      'Herds run on records tied to an animal\'s tag: milk, feed, treatments and notes.',
      'Compare an animal to her own past and to the herd before you report.',
      'Honest records are written at the time, with correction by cross-out and initials.',
      'A good report leads with the headline, gives the numbers, and ends with what you need.',
    ],
    words: [
      { term: 'herd technician', means: 'a farm worker who keeps records, feeds by the numbers and watches the herd\'s health' },
      { term: 'ear tag', means: 'a numbered tag that identifies one animal in the records' },
      { term: 'day sheet', means: 'the record of one day\'s feed, milk and notes' },
      { term: 'headline', means: 'the one-sentence main point, put first in a report' },
    ],
    homework: {
      deed: 'Turn a week of real numbers into a one-paragraph report',
      how: '1) Pick a set of numbers you can collect for a week: your pet\'s daily food and weight, your own daily steps, or hours of sleep. 2) Put them in a spreadsheet, one row per day with the date. 3) Work out the average of the first half and the second half. 4) Write a four-sentence report with a headline first, the two averages, and one thing you will do. 5) Keep the sheet and the paragraph.',
    },
  },

  // ───────────────────────────────────────────── Lesson 10
  {
    id: 'ag104-10',
    title: 'On the Job: The Stable Hand\'s Rounds and the Vet Call',
    minutes: 14,
    goals: [
      'Do a safe look-first check on a sick calf and note what you see',
      'Count breaths the way a technician does',
      'Make a clear call that gives a vet what is needed',
    ],
    steps: [
      {
        say: 'Dessa is the stable hand. At six this morning the calf did not finish her bottle. Today you do what Dessa did, and you learn where her job ends.',
        board: {
          title: 'AG 104 · Lesson 10: The morning rounds',
          lines: [
            'Look before you touch',
            'Counting breaths and noting what you see',
            'When to call, and who',
            'What to tell the vet',
          ],
        },
      },
      { say: 'Remember the calf hutch: a calf is born with almost no antibodies and can go downhill in hours. A calf that stops nursing is an early alarm.' },
      {
        say: 'Dessa looks first and touches second. From the gate, in one quiet minute, she can learn a lot.',
        board: {
          title: 'Look first, from the gate',
          lines: [
            'Standing or lying? Does she get up when you come?',
            'Ears up and eyes bright, or ears low and eyes dull',
            'Breathing: easy and even, or fast and heavy',
            'Belly, navel and back end: swollen, wet, dirty',
            'The bottle: how much is left, and how did she suck',
          ],
        },
      },
      { say: 'The gate is also a safety line. An unwell calf may be quiet, but her mother is not far away, and you do not want to be between them.' },
      {
        lab: {
          title: 'Dessa\'s morning check on the calf',
          at: 1,
          intro: 'Come down to the stalls. Dessa is at the gate of the calf pen, and she will talk you through the check.',
          steps: [
            { do: 'Watch the calf from the gate', see: 'For a full minute she lies curled in the straw, ears low. She lifts her head once and lets it drop. The bottle beside her is half full.' },
            {
              do: 'Count her breaths',
              ask: 'Dessa counts 8 breaths in 15 seconds. How many a minute?',
              replies: ['8', '120', '32', '23'],
              right: 2,
              why: 'Breaths in 15 seconds times 4 gives breaths a minute: 8 × 4 = 32. That is at the upper end of normal for a resting calf.',
            },
            { do: 'Watch the skin pinch', see: 'Dessa lifts a fold of skin on the neck. It stays up in a ridge for a couple of seconds before it slowly flattens. She says that slow return can mean dehydration.' },
            {
              do: 'Decide what happens next',
              ask: 'What should happen next?',
              replies: ['Give her any medicine in the cabinet', 'Tell the supervisor now and write down what was seen', 'Wait until tomorrow to see if she improves', 'Pull her to her feet and leave her'],
              right: 1,
              why: 'A stable hand reports and records. Medicine is the vet\'s decision, and waiting a day can cost a calf. Speed in telling is the job.',
            },
          ],
          record: 'In your own words: which two signs told Dessa this calf needed more than waiting?',
          after: 'Right. Dessa did not treat her. She noticed, noted and called, and that is what saves calves.',
        },
      },
      { say: 'Dessa does not hurry. A calm stable hand has quiet hands, and a calm calf is easier to read than a frightened one.' },
      { say: 'Let me teach the counting trick properly, because you will use it on every species. Count for 15 seconds and multiply by four.' },
      {
        solve: {
          title: 'Breaths a minute',
          prompt: 'A calf at rest breathes 11 times in 15 seconds. How many breaths a minute is that?',
          answer: 44,
          unit: 'breaths per minute',
          hints: ['You counted for 15 seconds, which is a quarter of a minute.', 'Multiply the count by 4.'],
          solution: '11 breaths in 15 seconds × 4 = 44 breaths a minute. A resting calf is roughly 20 to 40, so 44 is high and worth reporting.',
          after: 'Yes. The number goes in your report, with the time you counted.',
        },
      },
      {
        say: 'Here are rough numbers to hold in your head. Your vet will give you the exact ones for your herd.',
        board: {
          title: 'Rough normals for a calf',
          lines: [
            'Breathing at rest: roughly 20 to 40 a minute',
            'Temperature: about 101.5 to 102.5 °F',
            'Fever is above about 103 °F',
            'Skin pinch that stays up: dehydration',
            'Your vet\'s numbers beat any chart',
          ],
        },
      },
      {
        check: {
          ask: 'You pinch the skin on a calf\'s neck and it stays up in a ridge for several seconds. What does this suggest?',
          replies: ['She is well hydrated', 'She may be dehydrated, so report it', 'She is cold', 'She is fat'],
          right: 1,
          why: 'Healthy skin snaps back quickly. Slow return means the body is short of fluid, which is serious in a calf, so tell the supervisor or vet at once.',
        },
      },
      { say: 'Now, who do you tell, and how fast? Some things can wait for the next round. Others cannot.' },
      {
        say: 'Your farm\'s written plan and your vet decide the exact list. These are the kinds of things that mean call now.',
        board: {
          title: 'Call right away',
          lines: [
            'Not nursing or eating, or down and cannot rise',
            'Struggling to breathe, or blowing out the sides',
            'A swollen belly, bleeding, or an injured leg',
            'Dull and weak with a fever',
            'Any sudden death, or several sick at once',
          ],
        },
      },
      {
        check: {
          ask: 'A calf is down, will not nurse and breathes fast. Who do you tell first?',
          replies: ['Nobody, she is probably tired', 'A friend, to ask what they think', 'Your supervisor right now, so the vet can be called', 'Wait and tell the manager tonight'],
          right: 2,
          why: 'Down, not nursing and fast breathing are call-now signs. Telling the person who can call the vet quickly matters more than anything else you do.',
        },
      },
      {
        say: 'When the vet answers, be ready. A vet can only help with what you tell her, and she will be listening for a short list of things.',
        board: {
          title: 'What to tell the vet',
          lines: [
            'Who you are and where, with a number to call back',
            'Which animal: tag, age and sex',
            'What you see, and since when',
            'The numbers: breaths, temperature if you took it',
            'What has been done already, and by whom',
          ],
        },
      },
      { say: 'A word on medicine. In the U.S., a stable hand treats only by the farm\'s written plan or the vet\'s word. Strong antibiotics need a vet\'s order.' },
      { say: 'The breath count and skin pinch are for trained staff, on the farm\'s own animals. Never examine a sick animal that is not yours.' },
      {
        explain: {
          ask: 'In your own words: why does the stable hand report and record instead of treating the calf?',
          look: ['vet', 'report', 'record', 'medicine', 'plan', 'diagnose'],
          model: 'A stable hand\'s job is to notice, note and call. Choosing a medicine takes a vet, and strong drugs need a vet\'s order. Waiting or guessing can cost the calf, so quick, clear reporting is the way to help.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Next you will see how a farm proves its animals are cared for, and how it keeps medicine out of food.' },
    ],
    recap: [
      'Look first from the gate: standing, ears, eyes, breathing, belly and the bottle.',
      'Count breaths for 15 seconds and multiply by four to get breaths a minute.',
      'Call right away for a down animal, a calf that will not nurse, hard breathing or sudden death.',
      'Tell the vet who, which animal, what you see and since when, the numbers, and what has been done.',
    ],
    words: [
      { term: 'skin pinch', means: 'lifting a fold of neck skin to see how fast it flattens, a quick check for dehydration' },
      { term: 'dehydration', means: 'a body short of fluid' },
      { term: 'scours', means: 'diarrhea in a young animal, a leading cause of calf death' },
      { term: 'protocol', means: 'a farm\'s written steps for what to do in a given situation' },
      { term: 'fever', means: 'a temperature above normal' },
    ],
    homework: {
      deed: 'Write and rehearse a vet-call script for an animal in trouble',
      how: '1) Pick a made-up case: a calf that will not nurse, a hen that is lethargic, or your own pet that is off its food. 2) Write the call using the five parts: who and where, which animal, what you see since when, the numbers, what has been done. 3) Read it aloud to a friend or family member. 4) Ask them to circle anything unclear and fix it. Keep the final script.',
    },
  },

  // ───────────────────────────────────────────── Lesson 11
  {
    id: 'ag104-11',
    title: 'On the Job: Quality Assurance, Withdrawals and Welfare',
    minutes: 14,
    goals: [
      'Fill in a treatment record that a buyer or auditor would accept',
      'Work out the earliest date an animal may ship after treatment',
      'Describe a farm\'s duty of care to its animals',
    ],
    steps: [
      {
        say: 'Today the buyer comes to the farm. Marta has an auditor visiting, and he wants proof that the animals are cared for and the food is safe.',
        board: {
          title: 'AG 104 · Lesson 11: Quality and care',
          lines: [
            'Quality assurance programs',
            'Treatment records and withdrawal times',
            'Moving and identifying animals',
            'A farm\'s duty of care',
          ],
        },
      },
      { say: 'Buyers cannot see every farm, so most rely on programs where farms are trained, keep records and are checked. Marta\'s farm takes part.' },
      {
        say: 'Each industry has its own program in the U.S. They differ in detail but share the same ideas.',
        board: {
          title: 'Common quality programs',
          lines: [
            'Beef: Beef Quality Assurance (BQA)',
            'Pork: Pork Quality Assurance Plus (PQA Plus)',
            'Dairy: the FARM program',
            'Training for the people who handle the animals',
            'Written records, and a check by an outside person',
          ],
        },
      },
      { say: 'The auditor will not ask Marta to say she is careful. He will ask to see the records, and to see that people can explain them.' },
      {
        say: 'The one record that matters most is the treatment record. Every medicine given to an animal goes in it, the same way each time.',
        board: {
          title: 'A treatment record has',
          lines: [
            'Date and the animal\'s tag number',
            'Why: the problem seen',
            'Product, dose and how it was given',
            'Who gave it',
            'The withdrawal time and the first safe shipping date',
          ],
        },
      },
      { say: 'The withdrawal time is the key. A medicine can stay in the body, so meat or milk must stay out of food until the label\'s waiting period ends.' },
      {
        solve: {
          title: 'The first safe date',
          prompt: 'A steer is given a medicine on April 10. The label gives a 14-day meat withdrawal. Count 14 full days after the day of the dose. Which day of April is that?',
          answer: 24,
          unit: 'day of April',
          hints: ['Count forward from April 10. The day of the dose is day 0.', '14 days after April 10 is April 10 + 14.'],
          solution: 'April 10 + 14 days = April 24. Read the label for how the days are counted, ask your vet if unsure, and when in doubt wait one more day.',
          after: 'Right. And if the label counts the days a different way, the label wins.',
        },
      },
      {
        check: {
          ask: 'Why is the withdrawal date written in the treatment record at the time of treatment?',
          replies: ['It makes the page look complete', 'So nobody ships the animal too early and a residue never reaches food', 'Because the buyer pays by the date', 'So the animal can be sold twice'],
          right: 1,
          why: 'The date protects the food supply and the farm\'s name. Writing it at once means nobody has to remember it later, which is how mistakes get made.',
        },
      },
      {
        code: {
          title: 'Write a treatment record',
          kind: 'write',
          prompt: 'On April 10 the vet prescribes a medicine for a calf with ear tag 0412, who has scours and a fever. Dessa gives one injection at the label dose. The meat withdrawal is 14 days. Write the treatment record entry.',
          starter: 'Treated the calf.',
          tests: [
            { name: 'Between 25 and 80 words', words: [25, 80] },
            { name: 'Gives the date: April 10', uses: 'April 10|Apr\\.? 10|4/10', flags: 'i' },
            { name: 'Gives the tag: 0412', uses: '0412' },
            { name: 'States the withdrawal', uses: 'withdrawal', flags: 'i' },
            { name: 'Gives the first safe shipping date', uses: 'April 24|Apr\\.? 24|4/24', flags: 'i' },
            { name: 'Says who gave it', uses: '\\bDessa\\b' },
          ],
          hints: [
            'Include the date, the tag number, why, what was given and by whom.',
            'Finish with the 14-day withdrawal and the date it ends, April 24.',
          ],
          solution: 'April 10, calf tag 0412, scours and fever. Medicine prescribed by the vet, one injection at the label dose, given by Dessa. Meat withdrawal 14 days, so earliest ship date April 24.',
          review: 'Looks for the date, tag, problem, product and dose, who gave it, and the withdrawal with its end date.',
          after: 'An auditor would accept that line. It answers every question he would ask.',
        },
      },
      { say: 'Milk works the same way. Milk from a treated cow is kept out of the tank until her withdrawal ends, and the record is how everyone knows.' },
      { say: 'Records also have to say which animal. That is what ear tags are for, and they matter when animals move.' },
      {
        say: 'Animals that cross state lines usually need paperwork. The rules differ by state and species, so you always check first.',
        board: {
          title: 'Moving animals between states',
          lines: [
            'Many need a health certificate from an accredited vet',
            'Some need official ear tags or a test',
            'Rules differ by state and species. Ask first',
            'The state veterinarian\'s office is the place to ask',
          ],
        },
      },
      {
        say: 'Quality programs also rest on a plain idea: animals in your care have a right to be looked after, and you carry a duty to do it.',
        board: {
          title: 'A farm\'s duty of care',
          lines: [
            'Feed and clean water, every day',
            'Shelter, and room to lie down and move',
            'Health care when it is needed, quickly',
            'Handling that is calm, not rough',
            'A way to speak up if something is wrong',
          ],
        },
      },
      {
        check: {
          ask: 'You see a coworker hit an animal hard out of anger. What should you do?',
          replies: ['Say nothing, it is not your business', 'Join in, so you fit in', 'Report it to a supervisor, as the farm\'s program expects', 'Post about it before telling anyone'],
          right: 2,
          why: 'Programs expect people to speak up. Reporting to a supervisor protects the animal and the farm, and doing nothing leaves the animal to suffer.',
        },
      },
      { say: 'If the auditor asks something you do not know, say so and find out. Making up an answer does far more harm than not knowing.' },
      {
        note: {
          prompt: 'In your own words: write the parts of a treatment record, then why the withdrawal date goes in it.',
          example: 'Date, tag, problem, product, dose, who, withdrawal, ship date. It keeps drug residue out of food.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Next we step outside the barn. A neighbor wants to keep a few hens, and you get to help her start.' },
    ],
    recap: [
      'Quality programs rely on training, records and an outside check.',
      'A treatment record names the date, animal, problem, product, dose, who and the withdrawal date.',
      'The withdrawal time keeps drug residues out of meat and milk. Read the label and ask your vet.',
      'A farm owes animals food, water, shelter, health care and gentle handling. Speak up about abuse.',
    ],
    words: [
      { term: 'withdrawal time', means: 'the days that must pass after a drug before the animal\'s meat or milk may be sold' },
      { term: 'residue', means: 'traces of a drug left in an animal\'s meat or milk' },
      { term: 'audit', means: 'a check by an outsider that records and practices match the rules' },
      { term: 'duty of care', means: 'the farm\'s responsibility to look after the animals it keeps' },
      { term: 'treatment record', means: 'the written log of every medicine given to an animal' },
    ],
    homework: {
      deed: 'Make a treatment-record template and fill in one practice entry',
      how: '1) In a spreadsheet or on paper, make columns for date, animal tag, problem, product, dose and route, given by, withdrawal days, and first safe ship date. 2) Make up one entry that follows the vet\'s order, and work out the ship date with a calendar. 3) Write one line saying who checks the log and how often. 4) Keep the template. Only practice entries, never real medicine for a real animal unless the vet has directed it.',
      link: 'https://www.bqa.org',
    },
  },

  // ───────────────────────────────────────────── Lesson 12
  {
    id: 'ag104-12',
    title: 'On the Job: Helping a Neighbor Start a Small Flock',
    minutes: 14,
    goals: [
      'List the rules and the space a small flock needs before any chicks are bought',
      'Work out what six hens cost to feed',
      'Give advice that is honest about costs and risks',
    ],
    steps: [
      {
        say: 'A neighbor stops you at the feed store: "I want a few hens. Where do I even start?" Plenty of people ask that, and this is a job you can do.',
        board: {
          title: 'AG 104 · Lesson 12: A small flock',
          lines: [
            'Rules first, then the birds',
            'Space, shelter and safety from predators',
            'From chick to laying hen',
            'What it really costs',
          ],
        },
      },
      { say: 'Good advice starts with the boring part. A flock that breaks a town rule has to go, and that is hard on both the hens and the family.' },
      {
        say: 'Before any chick is bought, here is what to check.',
        board: {
          title: 'Check before you buy chicks',
          lines: [
            'The town or county rules on backyard hens',
            'The homeowners\' association, if there is one',
            'Whether roosters are allowed, and how many hens',
            'How close to the neighbors\' houses a coop may be',
            'Who will feed and clean every day, even on holiday',
          ],
        },
      },
      { say: 'The rules differ everywhere. In your town, the way to find them is to search the town or county code, or ask the city clerk.' },
      {
        say: 'Now space. These are common guidelines from poultry extension offices, and a coop that meets them stays healthier.',
        board: {
          title: 'Space and shelter (common guidance)',
          lines: [
            'Inside the coop: about 3 to 4 sq ft per hen',
            'Outside run: about 10 sq ft per hen',
            'Roost: about 8 to 12 inches of bar per hen, off the floor',
            'One nest box for every four or five hens',
            'Dry floor, fresh air, but no drafts on the birds',
          ],
        },
      },
      { say: 'Predators are the biggest danger: raccoons, foxes, hawks and dogs. Use hardware cloth, not thin chicken wire, and a latch a raccoon cannot open.' },
      { say: 'Lock the hens in at dusk every night. Most losses happen after dark, when a coop is left open.' },
      {
        check: {
          ask: 'Your neighbor plans a coop for 6 hens with 3 square feet each inside. How much floor space is that?',
          replies: ['9 sq ft', '18 sq ft', '30 sq ft', '60 sq ft'],
          right: 1,
          why: '6 hens × 3 sq ft = 18 sq ft inside. The outside run at 10 sq ft a hen would add another 60. Multiply the per-bird number by the number of birds.',
        },
      },
      {
        say: 'Chicks need a brooder first. This is the usual schedule, and the heat is what keeps them alive.',
        board: {
          title: 'From chick to layer',
          lines: [
            'Brooder at about 95 °F the first week',
            'Lower it about 5 °F each week until they are feathered',
            'Chick starter feed, with clean water always',
            'Layer feed from around 18 weeks',
            'First eggs at about five months',
          ],
        },
      },
      { say: 'Buy chicks from a hatchery in the National Poultry Improvement Plan, NPIP. Those flocks are tested for certain diseases, so chicks start out safer.' },
      { say: 'Wash your hands after touching birds, eggs or the coop, since poultry can carry Salmonella. Report sudden, unexplained deaths to your state vet.' },
      { say: 'Avian influenza spreads through wild birds. Keep the feed covered, keep wild birds out of the run, and do not handle dead wild birds with bare hands.' },
      {
        solve: {
          title: 'Feed for six hens, one month',
          prompt: 'Each hen eats about 0.25 lb of feed a day. A 50 lb bag of layer feed costs $20. What do six hens cost to feed for 30 days?',
          answer: 18,
          unit: 'dollars',
          hints: ['Pounds first: 6 hens × 0.25 lb × 30 days.', '6 × 0.25 × 30 = 45 lb. The feed costs $20 ÷ 50 = $0.40 a pound.'],
          solution: '6 × 0.25 × 30 = 45 lb of feed. $20 ÷ 50 lb = $0.40 a pound. 45 × $0.40 = $18 for the month.',
          after: 'Right. $18 a month is feed only: no coop, bedding, birds or vet.',
        },
      },
      {
        solve: {
          title: 'Feed cost per dozen eggs',
          prompt: 'Suppose the six hens lay 135 eggs in that month. Using the $18 of feed, what is the feed cost of each dozen eggs? Round to the nearest cent.',
          answer: 1.6,
          tolerance: 0.02,
          unit: 'dollars per dozen',
          hints: ['Turn eggs into dozens: 135 ÷ 12.', '135 ÷ 12 = 11.25 dozen. Now divide $18 by 11.25.'],
          solution: '135 eggs ÷ 12 = 11.25 dozen. $18 ÷ 11.25 = $1.60 per dozen, for feed alone.',
          after: 'Good. That is the honest number. Add the coop and the birds and home eggs are rarely cheaper than the store.',
        },
      },
      {
        check: {
          ask: 'Your neighbor asks: "Do hens need a rooster to lay eggs?" What is the right answer?',
          replies: ['Yes, no hen lays without one', 'No, hens lay without a rooster, but the eggs will not hatch', 'Only if the weather is warm', 'Only in the first month'],
          right: 1,
          why: 'Hens lay eggs on their own. A rooster is only needed for fertile eggs that can hatch, and many towns ban roosters because of the noise.',
        },
      },
      { say: 'Be straight with her about money and work. Hens are rewarding, but they are daily work for years, and the savings on eggs are small.' },
      {
        note: {
          prompt: 'Write what you would tell your neighbor in four short points: rules, space, safety, cost.',
          example: 'Check the town rules first. Give each hen space. Lock up at dusk. Feed alone is about $1.60 a dozen.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'That completes the work unit. Next is your own project: a starter flock on paper, built in four steps.' },
    ],
    recap: [
      'Check town and association rules before buying chicks. They differ everywhere.',
      'Common guidance is 3 to 4 sq ft per hen inside and about 10 outside, with hardware cloth and a latch at dusk.',
      'Chicks need a warm brooder, starter feed, and layer feed from about 18 weeks.',
      'Be honest about cost: feed alone can run $1.60 a dozen or more, and hens are daily work.',
    ],
    words: [
      { term: 'brooder', means: 'a warm, safe box or pen where chicks live for their first weeks' },
      { term: 'NPIP', means: 'the National Poultry Improvement Plan, which tests hatcheries for certain diseases' },
      { term: 'hardware cloth', means: 'sturdy welded wire mesh used to keep predators out of a coop' },
      { term: 'roost', means: 'a bar off the floor where hens sleep at night' },
      { term: 'layer feed', means: 'feed made for laying hens, with extra calcium for eggshells' },
      { term: 'extension office', means: 'a university-run service that gives free practical advice on farming and gardening' },
    ],
    homework: {
      deed: 'Look up the real rules on backyard hens where you live',
      how: '1) Search for your city or county name plus "code backyard chickens", or ask the clerk\'s office. 2) Write down the answers to four questions: are hens allowed, how many, are roosters allowed, how far from neighbors. 3) Note where you found each answer and its date. 4) If there is a homeowners\' association, find its rule too. 5) Keep the page. Do not buy any animals for this lesson.',
      link: 'https://www.aphis.usda.gov',
    },
  },
  // ───────────────────────────────────────────── Lesson 13
  {
    id: 'ag104-13',
    title: 'Your Project: Plan a Starter Flock on Paper',
    minutes: 13,
    goals: [
      'Turn a vague idea into a question you can answer with numbers',
      'Build a start-up and monthly budget for six hens',
      'Write a one-paragraph project brief',
    ],
    steps: [
      {
        say: 'Now it is your turn. Over the next four lessons you build one real project, step by step, and at the end you will have something to show and keep.',
        board: {
          title: 'AG 104 · Lesson 13: Plan it',
          lines: [
            'The project: a starter flock, planned and tested',
            'A good question',
            'The budget',
            'The one-paragraph brief',
          ],
        },
      },
      {
        say: 'The project has four steps, one a lesson. Each lesson\'s homework is that step, done in real life.',
        board: {
          title: 'The four steps',
          lines: [
            '13 Plan it: question, budget, brief',
            '14 Do it: record book and observation log',
            '15 Check it: test the plan, get a reviewer',
            '16 Finish it: one-page plan, pitch, résumé line',
          ],
        },
      },
      { say: 'What you will make: a one-page plan for keeping six laying hens, a spreadsheet record book, and a log of real observations of an animal you can watch.' },
      { say: 'You do not need to own hens. The plan is on paper. The animal you observe can be a pet, a neighbor\'s with permission, or one at a stable or fair.' },
      {
        say: 'Every real project starts with a question. A weak question is a wish. A strong one can be answered with numbers.',
        board: {
          title: 'A good project question',
          lines: [
            'Specific: names the animal, the number and the place',
            'Answerable with numbers and facts you can find',
            'Small enough to finish in four sittings',
            'Weak: "Are chickens good?"',
            'Strong: "Can my household keep six hens for under $25 a month?"',
          ],
        },
      },
      {
        check: {
          ask: 'Which is the strongest project question?',
          replies: ['Are hens fun?', 'What is the best animal?', 'What would six hens cost to start and feed for a month at my house?', 'Should everyone keep chickens?'],
          right: 2,
          why: 'It names the animal and number, can be answered with prices and local rules, and is small enough to finish. The others are opinions.',
        },
      },
      { say: 'Write down today how you will know you are done. A project with no finish line tends to drift until you lose interest.' },
      { say: 'Keep your project small. A finished small project beats an ambitious unfinished one, and you can always add to it later.' },
      {
        say: 'The heart of your plan is the budget. Split it in two: what you pay once, and what you pay every month.',
        board: {
          title: 'A budget skeleton',
          lines: [
            'One-time: coop, run, feeder, waterer, brooder, chicks',
            'Monthly: feed, bedding, supplements',
            'Each line has a price, where it came from and the date',
            'Add a cushion for what you forgot',
          ],
        },
      },
      {
        solve: {
          title: 'Start-up cost, add it up',
          prompt: 'Example prices: a coop kit $180, feeder $15, waterer $15, brooder supplies $40, six chicks at $4 each, starter feed $20 and bedding $12. What is the total start-up cost?',
          answer: 306,
          unit: 'dollars',
          hints: ['Work out the chicks first: 6 × $4.', 'The chicks are $24. Add all seven lines: 180 + 15 + 15 + 40 + 24 + 20 + 12.'],
          solution: 'Chicks: 6 × 4 = $24. Total = 180 + 15 + 15 + 40 + 24 + 20 + 12 = $306.',
          after: 'Right. These are example prices. In your own plan, use real local prices.',
        },
      },
      { say: 'Prices go stale and differ by town. For each price, write where you found it and the date, so a reviewer can check it.' },
      {
        check: {
          ask: 'Which of these belongs on the monthly side of the budget?',
          replies: ['The coop kit', 'The chicks', 'Layer feed and bedding', 'The brooder lamp'],
          right: 2,
          why: 'Feed and bedding are used up and bought again. The coop, chicks and brooder gear are bought once.',
        },
      },
      {
        say: 'Last piece of planning: the rules. Your plan is worthless if your town does not allow hens, so look up the ordinance first.',
        board: {
          title: 'The one-paragraph brief',
          lines: [
            'The question, in one sentence',
            'The rules you will check: town code, association',
            'A rough budget: one-time and monthly',
            'How you will observe a real animal and record it',
            'How you will know it worked',
          ],
        },
      },
      {
        code: {
          title: 'Write your project brief',
          kind: 'write',
          prompt: 'Write your brief in one paragraph: your question, the rules you will check, a rough budget, and how you will observe and record a real animal. Use your own numbers or the ones from this lesson.',
          starter: 'My project is hens.',
          tests: [
            { name: 'Between 50 and 130 words', words: [50, 130] },
            { name: 'Four to ten sentences', sentences: [4, 10] },
            { name: 'States a question', uses: '\\bquestion\\b', flags: 'i' },
            { name: 'Mentions a cost or budget', uses: '\\$|\\b(budget|cost)\\b', flags: 'i' },
            { name: 'Mentions the rules (code, ordinance, permit, zoning)', uses: '\\b(rule|rules|ordinance|permit|zoning|code)\\b', flags: 'i' },
            { name: 'Says how you will observe or record', uses: '\\b(observe|observation|log|record)\\b', flags: 'i' },
          ],
          hints: [
            'Start with "My question is…" and name the animal, the number and the budget.',
            'Add the rules you will look up, the cost estimate and how you will observe and record.',
          ],
          solution: 'My question is whether my household could keep six laying hens for under $25 a month. I will check my town code and my homeowners\' rules before planning anything. I estimate $306 to start and about $18 a month for feed, and I will confirm both with local prices. To practice reading animals, I will observe a neighbor\'s hens or my own dog for ten minutes, three times, and record what I see. The project works if my numbers hold up when a reviewer checks them.',
          review: 'Looks for a specific question, rules to check, rough numbers and a plan to observe and record.',
          after: 'That is a plan you can test. Step two is to start gathering real facts.',
        },
      },
      { say: 'Your brief will be wrong in places, and that is fine. Steps 14 and 15 exist to find those places and fix them.' },
      {
        note: {
          prompt: 'Write how you will know your project worked: one measurable test.',
          example: 'A reviewer checks my numbers and finds none more than 15 percent off, and I logged three real observation sessions.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Next lesson you build the record book and make your first observations.' },
    ],
    recap: [
      'A strong project question names the animal, the number and the place, and can be answered with numbers.',
      'Split a budget into one-time and monthly costs, and note the source and date of every price.',
      'Look up the town rules before planning, since a plan the law forbids is no plan.',
      'A brief states the question, the rules, the budget, how you will observe, and how you will know it worked.',
    ],
    words: [
      { term: 'project brief', means: 'a short paragraph that says what you will do and how you will know it worked' },
      { term: 'one-time cost', means: 'money spent once, such as a coop' },
      { term: 'monthly cost', means: 'money spent again and again, such as feed' },
      { term: 'ordinance', means: 'a local law passed by a city or county' },
    ],
    homework: {
      deed: 'Write your project brief and a first budget with sources',
      how: '1) Write your one-sentence question. 2) Make a two-column budget, one-time and monthly, with a price for each line. 3) Next to each price write where you found it (a store site or the feed store) and the date. 4) Write your brief paragraph using the five parts. 5) Choose which animal you will observe in step 14. Keep the page; you will build on it next lesson.',
    },
  },

  // ───────────────────────────────────────────── Lesson 14
  {
    id: 'ag104-14',
    title: 'Your Project: Build the Record Book and Observe',
    minutes: 14,
    goals: [
      'Build a spreadsheet record book with sensible columns',
      'Run an observation session and write facts, not guesses',
      'Compare real numbers with the numbers in your plan',
    ],
    steps: [
      {
        say: 'Step two is to do the work. Today you build the record book your plan needs and start filling it with real observations.',
        board: {
          title: 'AG 104 · Lesson 14: Do it',
          lines: [
            'The record book',
            'Observation sessions',
            'A costs tab',
            'Comparing real numbers with the plan',
          ],
        },
      },
      { say: 'Remember the rules from unit three: write it at the time, same units, correct with a cross-out, date and initial every entry.' },
      {
        say: 'Your record book is a spreadsheet with one row per observation. These are the columns most animals need.',
        board: {
          title: 'Record book columns',
          lines: [
            'Date and time',
            'Animal or group',
            'Feed given and feed left, in pounds',
            'Water, appetite and behavior',
            'Manure, condition, other notes, your initials',
          ],
        },
      },
      { say: 'Name the file clearly, with your name and the project, and keep a copy somewhere else. A lost sheet means lost work.' },
      { say: 'Freeze the header row, format the date column as dates, and put units in the column names. These tiny steps prevent big mistakes later.' },
      {
        lab: {
          title: 'Weigh the daily feed for six hens',
          at: 2,
          intro: 'Come over to the feed bench. Lorne will help you weigh a day\'s feed and log it the way your record book will.',
          steps: [
            { do: 'Weigh one level scoop', see: 'The scale reads 1 lb for one level scoop of layer feed. Lorne says to level it off every time or the numbers drift.' },
            {
              do: 'Set the day\'s feed',
              ask: 'Six hens need about 0.25 lb each a day. How many level 1-lb scoops is that?',
              replies: ['1.5 scoops', '6 scoops', '0.25 scoop', '3 scoops'],
              right: 0,
              why: '6 hens × 0.25 lb = 1.5 lb, so one and a half scoops. Always work from per-animal numbers up to the group.',
            },
            { do: 'Write it in the log', see: 'Lorne writes the date, 1.5 lb given, the evening leftover, and his initials. He says the leftover matters as much as the amount given.' },
            {
              do: 'Read the next day',
              ask: 'The next evening, 0.6 lb is left over. What do you do?',
              replies: ['Nothing, leftovers are normal', 'Write down 0.6 lb left, then look at why they ate less', 'Leave that cell blank', 'Add more feed to the bin'],
              right: 1,
              why: 'Leftovers are data. Either you gave too much or the birds ate less, which can mean trouble. Record it and look into why.',
            },
          ],
          record: 'In your own words: why do you record feed left as well as feed given?',
          after: 'Good. The difference between given and left is what the animals actually ate.',
        },
      },
      {
        say: 'Now the observation sessions. Ten minutes, the same time of day if you can, from outside the pen, with the owner\'s permission.',
        board: {
          title: 'An observation session',
          lines: [
            'Before: date, time, weather, how long',
            'During: head to tail, quietly, from a safe distance',
            'Write facts: what, how many, how long',
            'After: mark guesses and turn them into facts',
          ],
        },
      },
      { say: 'Stay on your side of the fence, never feed another person\'s animal, and never wake or startle one. Watching is enough.' },
      {
        check: {
          ask: 'Which of these is a fact for your log?',
          replies: ['The dog seems happy', 'The dog ate her full bowl in about 3 minutes and then lay down', 'She is probably bored', 'She is the best dog ever'],
          right: 1,
          why: 'A fact says what happened and can be checked: what she did and for how long. The others are feelings or guesses.',
        },
      },
      { say: 'Put a reminder in your phone for your sessions. A habit of ten quiet minutes is easier to keep than a plan to find the time.' },
      { say: 'Do three sessions on three different days, ten minutes each, and fill a row each time. Three rows let you see what is normal for that animal.' },
      {
        solve: {
          title: 'Average feed eaten in a week',
          prompt: 'A flock\'s log shows feed eaten each day in pounds: 1.5, 1.4, 1.6, 1.5, 1.5, 1.7 and 1.4. What is the average a day, to one decimal?',
          answer: 1.5,
          tolerance: 0.05,
          unit: 'lb per day',
          hints: ['Add the seven days, then divide by 7.', '1.5 + 1.4 + 1.6 + 1.5 + 1.5 + 1.7 + 1.4 = 10.6. Divide by 7.'],
          solution: 'Sum = 10.6 lb. 10.6 ÷ 7 = 1.51, or about 1.5 lb a day.',
          after: 'And that matches the plan: six hens at 0.25 lb is 1.5 lb. Real numbers agreed with the estimate.',
        },
      },
      {
        say: 'Keep a second tab for costs. Every dollar you spend or plan to spend goes in with its source and its date.',
        board: {
          title: 'The costs tab',
          lines: [
            'Item, price, where, date',
            'Mark each: one-time or monthly',
            'Totals by formula, not by hand',
            'Note anything you could not price yet',
          ],
        },
      },
      { say: 'Use a formula for totals, such as =SUM, so changing one price fixes the total on its own. Hand-typed totals go stale.' },
      {
        check: {
          ask: 'You change the coop price in your costs tab. What should the total do?',
          replies: ['Stay the same until you retype it', 'Update on its own, because it is a formula', 'Disappear', 'Double'],
          right: 1,
          why: 'A formula such as =SUM recalculates whenever a number changes. A typed total can be wrong without anyone knowing.',
        },
      },
      {
        note: {
          prompt: 'List the columns of your record book and one thing you will watch for in your animal.',
          example: 'Date, time, animal, feed given, feed left, appetite, manure, notes, initials. I will watch whether she finishes her food.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Next lesson you test what you built, and ask someone who knows animals to check it.' },
    ],
    recap: [
      'A record book is a spreadsheet with a row per observation and units in the column names.',
      'Observe for ten minutes from a safe distance with permission, and write facts, not guesses.',
      'Record feed left as well as feed given, and use formulas for totals.',
      'Compare your real numbers with your plan to see where the plan was right.',
    ],
    words: [
      { term: 'observation', means: 'careful watching that you write down as facts' },
      { term: 'formula', means: 'a spreadsheet instruction, such as =SUM, that calculates a result' },
      { term: 'header row', means: 'the top row of a sheet that names each column' },
      { term: 'leftover', means: 'feed that remains after the animals have eaten' },
    ],
    homework: {
      deed: 'Build your record book and log three observation sessions',
      how: '1) In Google Sheets or Excel make a record tab with the columns from the lesson, and a costs tab with a SUM formula. 2) Choose an animal you can watch safely (a pet, a neighbor\'s, a stable, a farm). Get permission if it is not yours. 3) Do three ten-minute sessions on three days. 4) Fill a row after each, facts only. 5) Save the file and note the three dates.',
    },
  },

  // ───────────────────────────────────────────── Lesson 15
  {
    id: 'ag104-15',
    title: 'Your Project: Check It and Improve It',
    minutes: 13,
    goals: [
      'Test your plan\'s numbers against real numbers and find the error',
      'Ask a knowledgeable person to review your work',
      'Record each change and the reason for it',
    ],
    steps: [
      {
        say: 'Step three. A plan nobody has checked is a guess. Today you test yours, find what is wrong, and fix it in the open.',
        board: {
          title: 'AG 104 · Lesson 15: Check it',
          lines: [
            'Checking your own numbers',
            'Finding a reviewer',
            'Taking feedback well',
            'A change log',
          ],
        },
      },
      {
        say: 'Start with your own review. These checks catch most mistakes before anyone else sees them.',
        board: {
          title: 'Checks on your own work',
          lines: [
            'Units: pounds with pounds, dollars with dollars',
            'Redo each calculation a second way',
            'List every assumption, such as 0.25 lb a hen a day',
            'Is each price sourced and dated?',
            'Does each result pass a sense check?',
          ],
        },
      },
      { say: 'Redoing a calculation a second way is powerful. If you got 45 pounds by multiplying, try adding up the days and see if it matches.' },
      { say: 'Next, compare plan with reality. Your log gives you real numbers, and the gap between plan and real is where you learn.' },
      {
        solve: {
          title: 'How far off was the plan?',
          prompt: 'Your plan said six hens would eat 45 lb of feed in a month. Your log showed 52 lb. By what percent was the plan low, measured against the plan? Round to one decimal.',
          answer: 15.6,
          tolerance: 0.1,
          unit: 'percent',
          hints: ['Find the difference first: actual minus plan.', '52 − 45 = 7 lb. Divide 7 by the plan, 45, and multiply by 100.'],
          solution: 'Difference = 52 − 45 = 7 lb. 7 ÷ 45 = 0.156, so the plan was 15.6 percent low.',
          after: 'Good. A 15.6 percent miss is useful. It tells you which assumption to change.',
        },
      },
      { say: 'Do not hide a miss. Change the assumption, such as feed in cold weather, and write down why. A corrected plan beats a perfect-looking one.' },
      {
        say: 'Now find a reviewer. Pick someone who knows animals and will give you five honest minutes.',
        board: {
          title: 'Finding a reviewer',
          lines: [
            'A 4-H or FFA leader, a feed store worker',
            'The county extension office, a vet clinic receptionist',
            'A neighbor or farmer who keeps animals',
            'A teacher or a friend who keeps pets',
            'Ask by message with two or three specific questions',
          ],
        },
      },
      { say: 'Extension offices belong to land-grant universities and help the public with farm and garden questions. They are free, and many will look at a plan.' },
      {
        check: {
          ask: 'Which request to a reviewer is most likely to get a useful answer?',
          replies: ['Can you look at my project?', 'What do you think?', 'Could you check these three numbers: feed per hen, coop space, and monthly cost?', 'Please tell me it is good.'],
          right: 2,
          why: 'Specific questions are easy to answer in five minutes. A vague request gets a vague reply or none.',
        },
      },
      { say: 'If two reviewers disagree, ask each why, then test the question against your own numbers. Disagreement is information, not a verdict.' },
      { say: 'When feedback comes, write it down and say thank you before you decide anything. Do not argue. You can choose later which advice to take.' },
      {
        say: 'Keep a change log. Each change gets a line: what changed, why, and what effect it had.',
        board: {
          title: 'A change log',
          lines: [
            'Change: what is different now',
            'Reason: the log, a reviewer or a price check',
            'Effect: how the numbers or plan move',
            'Save the old version before you change it',
          ],
        },
      },
      {
        check: {
          ask: 'A reviewer says a simple hook latch can be opened by a raccoon. What do you do?',
          replies: ['Ignore it, hooks are cheap', 'Add a raccoon-proof latch to the plan and the budget, and log the change', 'Delete the coop from the plan', 'Argue that raccoons are rare'],
          right: 1,
          why: 'Good feedback changes the plan and the budget. Writing the change in your log shows what you learned and why.',
        },
      },
      {
        code: {
          title: 'Write a change note',
          kind: 'write',
          prompt: 'Your log showed 52 lb of feed a month and not 45. A reviewer said a raccoon can open a simple hook latch. Write a short change note with two numbered changes, each with its reason.',
          starter: 'Updated.',
          tests: [
            { name: 'Between 35 and 110 words', words: [35, 110] },
            { name: 'Has a "Change 1"', uses: 'change 1', flags: 'i' },
            { name: 'Has a "Change 2"', uses: 'change 2', flags: 'i' },
            { name: 'Gives a reason for each (because or since, twice)', count: '\\b(because|since)\\b', min: 2, flags: 'i' },
            { name: 'Mentions feed and the latch', uses: '(?=[\\s\\S]*\\bfeed\\b)(?=[\\s\\S]*\\blatch\\b)', flags: 'i' },
          ],
          hints: [
            'Write "Change 1:" and say what you changed about feed, then why.',
            'Write "Change 2:" about the latch, with a reason such as raccoons.',
          ],
          solution: 'Change 1: I raised the feed estimate from 45 to 52 pounds a month because my log showed the hens ate more in cold weather. Change 2: I replaced the simple hook latch with one a raccoon cannot open, and added about $10 to the budget, because my reviewer said raccoons can lift a hook.',
          review: 'Looks for two clearly numbered changes, each with its reason and its effect.',
          after: 'That is a real change note. It shows exactly what a reviewer improved.',
        },
      },
      { say: 'Save the old version of your plan as version one and call the new one version two. You may want to see what changed.' },
      {
        explain: {
          ask: 'In your own words: why is finding your plan was 15 percent off a good thing, not a failure?',
          look: ['learn', 'assumption', 'fix', 'better', 'real', 'change'],
          model: 'A gap between plan and real numbers shows which assumption was wrong. Finding it early lets you change the plan and budget before money is spent, so the corrected plan is stronger.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Last step next: finish the plan, present it, and learn how to put it on a résumé.' },
    ],
    recap: [
      'Check units, redo calculations a second way, and list every assumption.',
      'Compare plan with real numbers and use the gap to change the assumption, not to hide it.',
      'Ask a reviewer specific questions, listen, write it down and thank them.',
      'Keep a change log with the change, the reason and the effect, and save the old version.',
    ],
    words: [
      { term: 'assumption', means: 'a number or fact you take as true when planning, such as 0.25 lb a hen a day' },
      { term: 'reviewer', means: 'a person who checks your work and tells you what to improve' },
      { term: 'change log', means: 'a list of what you changed, why, and with what effect' },
      { term: 'version', means: 'a saved copy of your work at one point in time' },
    ],
    homework: {
      deed: 'Get your plan reviewed and record the changes you make',
      how: '1) Save your plan as version 1. 2) Compare your log\'s real numbers with the plan and compute the percent difference for at least one number. 3) Send your plan to a reviewer (extension office, 4-H or FFA leader, feed store, farmer, teacher) with two or three specific questions. 4) When you get an answer, write a change log with at least two changes and their reasons. 5) Save as version 2.',
    },
  },

  // ───────────────────────────────────────────── Lesson 16
  {
    id: 'ag104-16',
    title: 'Your Project: Finish It, Show It and Name It',
    minutes: 14,
    goals: [
      'Finish a one-page plan that stands on its own',
      'Give a two-minute pitch with numbers',
      'Write résumé lines for the project and plan what to learn next',
    ],
    steps: [
      {
        say: 'Step four. You have a plan that has been tested and improved. Now you finish it, show it, and learn to describe it so it counts for something.',
        board: {
          title: 'AG 104 · Lesson 16: Finish it',
          lines: [
            'The one-page plan',
            'The two-minute pitch',
            'Résumé lines and a portfolio',
            'What to learn next',
          ],
        },
      },
      {
        say: 'A one-page plan should stand on its own. Someone who never heard you explain it should understand it in two minutes.',
        board: {
          title: 'The one-page plan',
          lines: [
            'Title and the question, then the answer in one sentence',
            'Key numbers: start-up, monthly, space',
            'Rules checked and where you found them',
            'What your log showed',
            'Changes made, and next steps',
          ],
        },
      },
      { say: 'Lead with the answer. Readers decide in the first sentence whether to keep going, so do not make them wait for it.' },
      {
        check: {
          ask: 'Which opening line of a plan is best?',
          replies: ['I did a project about chickens.', 'Chickens are one of the world\'s most common animals.', 'Six hens would cost me about $306 to start and $25 a month, and my town allows them.', 'Here is some background.'],
          right: 2,
          why: 'It gives the answer and the key numbers at once. The others make the reader wait or say nothing.',
        },
      },
      {
        say: 'Now the pitch: two minutes, said aloud. Plan the time so you do not run long or rush.',
        board: {
          title: 'A two-minute pitch',
          lines: [
            'The question and why it matters: 15 seconds',
            'What you did: 30 seconds',
            'The numbers and what the log showed: 30 seconds',
            'What you changed after review: 20 seconds',
            'What you learned and what is next: 25 seconds',
          ],
        },
      },
      {
        solve: {
          title: 'How many words in two minutes?',
          prompt: 'People speak at about 130 words a minute. About how many words is a two-minute pitch?',
          answer: 260,
          tolerance: 10,
          unit: 'words',
          hints: ['A two-minute talk is two times the per-minute number.', '2 × 130.'],
          solution: '2 minutes × 130 words a minute = 260 words. Write your pitch near that length and time it aloud.',
          after: 'About 260 words, then. A page and a half of text, said at a calm pace.',
        },
      },
      { say: 'Cut anything that is not needed for the point. A short pitch that lands is better than a long one that wanders.' },
      { say: 'Practice aloud with a timer. Stand up, look at the listener, and pause on the numbers. Reading silently never shows you where you stumble.' },
      {
        say: 'Now put it on paper for a résumé. Each line is a short sentence with a strong verb, what you did, a number and a result.',
        board: {
          title: 'A résumé line',
          lines: [
            'Start with a verb: planned, built, tracked, tested',
            'Say what: the plan, the sheet, the log',
            'Add a number: $306, three sessions, 15 percent',
            'End with the result or what it showed',
            'Avoid "responsible for" and "helped with"',
          ],
        },
      },
      {
        code: {
          title: 'Write two résumé lines',
          kind: 'write',
          prompt: 'Write two résumé lines about your starter-flock project. Each should start with a strong verb and contain at least one number. Put each on its own line.',
          starter: 'Responsible for hens.',
          tests: [
            { name: 'Between 20 and 75 words', words: [20, 75] },
            { name: 'At least three numbers in all', count: '\\d+', min: 3 },
            { name: 'Starts with a strong verb', uses: '^\\W*(planned|built|designed|costed|tracked|created|kept|reviewed|wrote|measured|compared|logged|tested|calculated|analyzed|researched|developed|organized|budgeted|recorded|observed|presented|drafted|checked|estimated|documented)\\b', flags: 'im' },
            { name: 'Avoids weak openings', lacks: '(responsible for|helped with|worked on)', flags: 'i' },
          ],
          hints: [
            'Begin each line with a verb such as Planned, Built, Tracked or Tested.',
            'Add numbers from your project: dollars, sessions, percent.',
          ],
          solution: 'Planned and costed a six-hen starter flock: $306 to start and about $18 a month in feed, checked against local rules.\nBuilt a spreadsheet record book and logged 3 observation sessions, then raised the feed estimate from 45 to 52 lb a month after review.',
          review: 'Looks for action verbs, specific numbers and results rather than vague duties.',
          after: 'Those lines tell an employer what you did and prove it with numbers.',
        },
      },
      {
        check: {
          ask: 'Which résumé line is stronger?',
          replies: ['Tracked feed use for 3 observation sessions and adjusted a plan by 15 percent', 'Helped with animal stuff', 'Responsible for chickens', 'Worked on a project about birds'],
          right: 0,
          why: 'It begins with a verb, has numbers and shows a result. The others are vague and prove nothing.',
        },
      },
      {
        say: 'Keep a portfolio: a folder with your one-page plan, the log, the costs tab and the reviewer\'s message. Leave out private details like your address.',
        board: {
          title: 'Your portfolio folder',
          lines: [
            'The one-page plan, version 2',
            'The record book and costs tab',
            'Your change log and the reviewer\'s message',
            'A photo of the setup or the animal you watched',
            'No home address or private details',
          ],
        },
      },
      { say: 'Be honest on every line. If a number came from a plan and not from a real animal, say so. Honest small claims are respected.' },
      { say: 'In an interview, tell it as a story: the situation, what you were trying to do, what you did, and what happened. Numbers make it believable.' },
      {
        say: 'And where does this lead? The animal science courses in this hall take each part you touched much further.',
        board: {
          title: 'What to learn next',
          lines: [
            'ANSC 201: feeding and rations',
            'ANSC 202: breeding and reproduction',
            'ANSC 301: health and welfare',
            'ANSC 302: production systems',
            'Try: 4-H, FFA, a vet clinic, a shelter, a farm',
          ],
        },
      },
      {
        explain: {
          ask: 'In your own words: what did this project show you that reading alone would not?',
          look: ['plan', 'real', 'numbers', 'check', 'learn', 'record'],
          model: 'Doing the project showed me that estimates differ from real numbers, that records make problems visible, and that a reviewer finds mistakes I could not see myself. I learned by planning, testing and fixing.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Show it to a real person this week. A project that no one sees is half finished, and the person who reads it may open a door for you.' },
    ],
    recap: [
      'A one-page plan leads with its answer and key numbers, and stands on its own.',
      'A two-minute pitch is about 260 words, practiced aloud with a timer.',
      'Résumé lines start with a strong verb, name what you did, and carry a number.',
      'Keep a portfolio folder, and keep learning: feeding, breeding, health and production come next.',
    ],
    words: [
      { term: 'pitch', means: 'a short spoken summary of a project, meant to persuade or inform' },
      { term: 'portfolio', means: 'a folder of your best work that you can show to others' },
      { term: 'résumé line', means: 'a short bullet describing one thing you did, with a number and a result' },
      { term: 'action verb', means: 'a strong first word such as planned, built or tested' },
    ],
    homework: {
      deed: 'Finish your plan, give your pitch to a real person and add a résumé line',
      how: '1) Write your one-page plan from version 2, with the answer and key numbers first. 2) Write a pitch of about 260 words and practice it aloud twice with a timer. 3) Give the pitch to a real person (a family member, teacher or friend) and ask for one improvement. 4) Write two résumé lines using the verb, what, number and result pattern. 5) Save everything in a portfolio folder with no private details.',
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
  {
    ask: 'A pen of 50 pigs eats 6,000 lb of feed and gains 2,400 lb. What is the feed conversion?',
    replies: ['0.4 lb feed per lb gain', '3.6 lb feed per lb gain', '2.5 lb feed per lb gain', '8,400 lb'],
    right: 2,
    why: 'Feed conversion is feed eaten divided by weight gained: 6,000 ÷ 2,400 = 2.5. Divide feed by gain, never the other way round.',
  },
  {
    ask: 'A herd of cows averages a body condition score of 5.3, but six cows score 3. What is the right response?',
    replies: ['Look at why the six are thin and help them', 'Do nothing, since the average is fine', 'Feed the whole herd double', 'Sell the thin cows'],
    right: 0,
    why: 'An average can hide the animals in trouble. Find out whether the thin cows are sick, bullied at the bunk or short of feed, and help them.',
  },
  {
    ask: 'How do you tell whether a ewe in thick wool is thin or fat?',
    replies: ['Look at her from across the pen', 'Weigh her once', 'Check the color of her wool', 'Feel along her loin and backbone'],
    right: 3,
    why: 'Wool hides her shape completely. Pressing on the loin tells you how much fat and muscle cover the bones, which is her real condition.',
  },
  {
    ask: 'A breed scores the highest total in your matrix but cannot stand your hot, humid summers. What do you do?',
    replies: ['Choose it, since the total is highest', 'Drop it, because a deal-breaker outranks a score', 'Give it a lower weight on heat', 'Pick it and cool the barn'],
    right: 1,
    why: 'A matrix helps you think, but a deal-breaker rules a choice out whatever its score. Choose from the animals that can live well on your farm.',
  },
  {
    ask: 'A ewe with new lambs stamps at you when you reach into her pen. What belongs in your near-miss note?',
    replies: ['Who was careless, so they can be warned', 'Nothing, since nobody was hurt', 'What happened, the cause and what you will change next time', 'Only the time of day'],
    right: 2,
    why: 'A near-miss note records events, finds the cause and names a fix, without blame. That is how the next injury is prevented.',
  },
  {
    ask: 'Cow 214\'s milk fell from 78 to 62 lb in three days while the rest of the herd stayed steady. What is the best first step?',
    replies: ['Report it, with the numbers and what you checked, to your supervisor', 'Wait a week for it to pass', 'Change the whole herd\'s feed', 'Erase the low numbers'],
    right: 0,
    why: 'A change in one animal while the herd holds steady points to her. Report it with numbers, dates and what you checked so someone can act.',
  },
  {
    ask: 'A calf is down, will not nurse and is breathing hard. What do you tell the vet first?',
    replies: ['Your opinion of the farm', 'The calf\'s name only', 'The feed bill for the month', 'Where you are, which calf, what you see since when, the numbers and what has been done'],
    right: 3,
    why: 'A vet can help only with facts. Give the location, the tag, the signs and how long, any numbers such as breaths, and what has already been done.',
  },
  {
    ask: 'A heifer is treated on May 3 with a medicine that has a 10-day meat withdrawal. Counting 10 full days after the dose, what is the first safe date?',
    replies: ['May 10', 'May 13', 'May 14', 'May 23'],
    right: 1,
    why: 'May 3 plus 10 days is May 13. Read the label for how days are counted and, when unsure, ask the vet or wait one more day.',
  },
  {
    ask: 'A neighbor wants to buy six chicks tomorrow. What should you tell her to do first?',
    replies: ['Buy the cheapest chicks she can find', 'Build the coop before anything else', 'Check the town and association rules on keeping hens', 'Get a rooster so they can lay'],
    right: 2,
    why: 'If the town forbids hens, the plan fails whatever she builds. Rules come first. Hens also lay eggs without a rooster.',
  },
  {
    ask: 'Which résumé line is strongest for a small project?',
    replies: ['Planned and costed a six-hen flock: $306 to start and $18 a month in feed', 'Helped with chickens', 'Responsible for a farm project', 'Worked on a bird thing'],
    right: 0,
    why: 'It opens with a verb, says what was done and carries numbers. The others are vague and prove nothing to an employer.',
  },
];
