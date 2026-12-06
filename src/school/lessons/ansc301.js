// ANSC 301 — Animal Health & Welfare. Professor Tobias Brannock, the Calving Stalls
// (the Great Barn, Greenmantle). Signs of a healthy animal and a sick one (vital signs,
// body condition), vaccines, parasites and herd health programs, biosecurity and
// outbreaks, and welfare science and ethics. Its stations: 0 the demonstration table
// (the FAMACHA card and the egg count, the farm model), 1 the stalls (Dessa: a calf and
// two ewes, vitals and the welfare walk), 2 the feed bench (Lorne). Anatomy and handling
// are AG 104, breeding and the newborn ANSC 202, feeding ANSC 201, production systems
// ANSC 302. The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'ansc301-1',
    title: 'Signs of a healthy animal and a sick one',
    minutes: 13,
    goals: [
      'Tell a healthy animal from a sick one by looking before touching',
      'Take and read temperature, pulse and breathing rate',
      'Score body condition and check for dehydration',
    ],
    steps: [
      {
        say: 'Welcome to the advanced half of animal science. Here the question is not how to treat an animal. It is how to notice early enough.',
        board: {
          title: 'ANSC 301 · Lesson 1: Healthy and sick',
          lines: [
            'Look first, from a distance',
            'Vital signs: temperature, pulse, breathing',
            'Body condition score',
            'Dehydration and what to write down',
          ],
        },
      },
      { say: 'Dessa checks that calf every few hours. By the time an animal looks very sick, you are late. Prey animals hide illness, so small signs count.' },
      {
        say: 'Always look before you touch. Watch from the gate for a minute. The animal acts naturally until you step in and she knows you are there.',
        board: {
          title: 'A healthy animal',
          lines: [
            'Bright, alert, ears and eyes responsive',
            'Eats eagerly; cattle and sheep chew cud when resting',
            'Clean, moist nose; clear eyes; no cough',
            'Normal manure, moves with the herd',
          ],
        },
      },
      { say: 'Early signs of trouble: dull eyes, head low, drooping ears, a hunched back, standing apart, and a drop in feed or milk.' },
      {
        check: {
          ask: 'Morning feeding. A cow that is usually first at the bunk stands at the back and only sniffs the feed. What is that?',
          replies: [
            'A good reason to check her right away',
            'Nothing, she is probably full',
            'A sign she is dominant',
            'Only a problem if she coughs',
          ],
          right: 0,
          why: 'A change from her usual behavior is the earliest sign. Appetite is a reliable thermometer for cattle: off feed means look closer today, not tomorrow.',
        },
      },
      {
        say: 'Next, numbers. Vital signs are temperature, pulse and breathing rate. Know the normal range, because a number only means something against it.',
        board: {
          title: 'Normal vital signs, resting adults',
          lines: [
            'Cattle: 100.4 to 102.8°F · pulse 40 to 80 · breaths 10 to 30',
            'Sheep: 102 to 104°F · pulse 70 to 80 · breaths 12 to 20',
            'Rumen movements: at least about one a minute',
            'Heat, excitement and a fast walk raise all three',
          ],
        },
      },
      { say: 'Take the temperature with a digital thermometer in the rectum, held against the wall, for about a minute.' },
      { say: 'Clean it after each animal. Stand to the side, not behind.' },
      { say: 'Pulse in cattle is felt at the underside of the tail near its base.' },
      { say: 'Count beats for 15 seconds and multiply by four. For breathing, watch the flank and count in and out as one.' },
      {
        lab: {
          title: 'Vital signs at the stalls',
          at: 1,
          intro: 'Come to the stalls. Dessa is going to check the calf and the two ewes while you watch. Before she touches anything, she looks.',
          steps: [
            {
              do: 'Watch the ewes from the gate',
              see: 'One ewe eats with her head up, ears forward, and chews. The other stands apart by the wall, head low, and does not touch the hay.',
            },
            {
              do: 'Take the calf’s temperature',
              see: 'The digital thermometer beeps at 101.6°F, about 38.7°C. Dessa writes it down with the time. The calf is bright, so this is normal for her.',
            },
            {
              do: 'Take the standing-apart ewe’s temperature',
              ask: 'The ewe standing apart reads 106.0°F. Normal for sheep is about 102 to 104. What does that mean?',
              replies: ['A fever, so she needs attention now', 'Normal, because wool makes sheep hot', 'The thermometer must be broken'],
              right: 0,
              why: 'That is two degrees over the top of normal. Heat can raise it a little, but she is also dull and off feed, so treat it as a fever and call the vet.',
            },
            {
              do: 'Feel the other ewe’s pulse for 15 seconds',
              ask: 'Dessa counts 18 beats in 15 seconds. What is the pulse per minute?',
              replies: ['4.5 beats', '18 beats', '72 beats'],
              right: 2,
              why: '18 beats × 4 = 72 per minute. For a sheep, the normal range is about 70 to 80, so this ewe is within it.',
            },
            {
              do: 'Write it all on the chart',
              see: 'Dessa writes date, time, animal, temperature, pulse and her notes on the chart. One reading says little. A week of readings shows which way an animal is going.',
            },
          ],
          record: 'In your own words: why does Dessa look at the animals before touching them?',
          after: 'Calm numbers, taken the same way every time, are what a vet will ask you for first on the phone.',
        },
      },
      {
        check: {
          ask: 'A beef cow rests in the shade on a hot afternoon. Her temperature is 103.4°F, and she is chewing her cud and bright. What do you do?',
          replies: ['Treat for fever at once', 'Cool her, recheck in an hour, and watch her', 'Ignore it, as heat never matters', 'Call the vet for surgery'],
          right: 1,
          why: 'It is a little over her range, but heat raises temperature and she acts well. Shade, water and a recheck sort it out. A reading over about 104°F, or a dull cow, changes the answer.',
        },
      },
      {
        say: 'Body condition shows fat reserves, which feed and illness both change. Beef cattle score 1 to 9. Dairy cattle and sheep use 1 to 5.',
        board: {
          title: 'Beef body condition score (1 to 9)',
          lines: [
            '1 to 3: thin; ribs and backbone easy to see',
            '4 to 6: moderate; 5 is the goal for a cow at calving',
            '7 to 9: fat; ribs and bones covered, fat at the tailhead',
            'Score by eye and by hand: ribs, spine, hips, tailhead',
          ],
        },
      },
      { say: 'A cow too thin at calving takes longer to return to heat. A cow too fat has more calving trouble. So the score is a number you can act on, early.' },
      { say: 'Check for dehydration too. Pinch the skin on the neck and let go.' },
      { say: 'It should snap flat in a second or so. If the fold stays up, or the eyes look sunken, she needs fluids.' },
      {
        solve: {
          title: 'Breaths a minute',
          prompt: 'You watch a cow’s flank for 30 seconds and count 11 breaths (in and out as one). What is her breathing rate per minute?',
          answer: 22,
          unit: 'breaths a minute',
          hints: [
            'You counted for half a minute.',
            'Double it to get a full minute: 11 × 2.',
          ],
          solution: '30 seconds is half a minute, so 11 × 2 = 22 breaths a minute. Normal for resting cattle is about 10 to 30, so 22 is within range.',
          after: 'Count again after she calms down if she was startled. Excitement raises the number.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why is it better to watch an animal from a distance and compare it to its normal than to rely on one number?',
          look: ['normal', 'behavior', 'early', 'compare'],
          model: 'Animals hide illness and act differently once they notice you. A change from her usual behavior and a trend in her numbers show trouble early. A single reading means little unless you know her normal range.',
        },
      },
      { pause: PAUSE },
      { say: 'So, in short: look first, know the normal ranges, take the same readings the same way every time, and write them down.' },
      { say: 'Next: stopping illness before it starts.' },
    ],
    recap: [
      'Watch from a distance first. Early signs are dull eyes, a low head, standing apart, and falling feed or milk.',
      'Know the normal range. Adult cattle: 100.4 to 102.8°F, pulse 40 to 80, breaths 10 to 30. Sheep run a bit warmer.',
      'Pulse: count for 15 seconds and multiply by four. Breaths: count the flank for 30 seconds and double it.',
      'Body condition is scored 1 to 9 in beef cattle, and 5 is the goal at calving. A skin pinch that stays up means dehydration.',
    ],
    words: [
      { term: 'vital signs', means: 'temperature, pulse and breathing rate, the basic measures of health' },
      { term: 'body condition score', means: 'a number for how fat or thin an animal is, judged by sight and touch' },
      { term: 'fever', means: 'a body temperature above the normal range' },
      { term: 'dehydration', means: 'a loss of body water, shown by skin that stays pinched up and sunken eyes' },
      { term: 'rumen movement', means: 'the regular contractions of the rumen, at least about one a minute in a healthy cow' },
    ],
    homework: {
      deed: 'Practice vitals on a pet or a farm animal with permission',
      how: 'With permission from the owner, count the resting breathing rate of a dog, cat or farm animal for 30 seconds and double it, then write it down with the time. Do it three times over a few days. Then look up the normal range for that species in a veterinary extension fact sheet and compare.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'ansc301-2',
    title: 'Vaccines, parasites and herd health programs',
    minutes: 14,
    goals: [
      'Explain how a vaccine works and handle one correctly',
      'Recognize worm infections and use selective treatment',
      'Sketch a herd health calendar with your vet',
    ],
    steps: [
      {
        say: 'Last time we spotted sick animals. Now we keep them from getting sick. The cheapest treatment is the one you never need.',
        board: {
          title: 'ANSC 301 · Lesson 2: Vaccines and parasites',
          lines: [
            'Vaccines: teaching the body in advance',
            'Handling them: cold, clean, on time',
            'Parasites: worms inside, pests outside',
            'The herd health calendar',
          ],
        },
      },
      { say: 'A vaccine shows the immune system a harmless version of a germ. When the real germ shows up later, the body already knows it and fights fast.' },
      {
        say: 'There are two main kinds. Killed vaccines are very safe but weaker, so they need a booster. Modified-live vaccines are stronger but need care.',
        board: {
          title: 'Two kinds of vaccine',
          lines: [
            'Killed: safe; first dose, then a booster in 2 to 4 weeks',
            'Modified-live: strong, fewer doses; read the label first',
            'Pregnant animals: use only vaccines the label allows',
            'Protection builds about 2 weeks after the last dose',
          ],
        },
      },
      { say: 'A sick, thin or stressed animal builds weaker protection.' },
      { say: 'Vaccinate healthy animals, and that is part of why calves are vaccinated before weaning stress.' },
      {
        say: 'Vaccines are delicate. Keep them in a refrigerator, about 35 to 45°F, never frozen, out of sun. Use modified-live vaccine within an hour of mixing.',
        board: {
          title: 'Vaccine handling',
          lines: [
            'Refrigerate at 35 to 45°F (2 to 7°C); never freeze',
            'Keep the bottle in a cooler in the barn, out of the sun',
            'Mix modified-live; use within an hour',
            'Inject in the neck, not the rump; clean needle, often changed',
          ],
        },
      },
      {
        check: {
          ask: 'A box of vaccine sat in a truck cab all afternoon in July and also froze overnight in winter. What should you do with it?',
          replies: ['Use it, as vaccine is tough', 'Discard it and buy new', 'Double the dose', 'Mix it with a fresh bottle'],
          right: 1,
          why: 'Heat or freezing can kill the vaccine, so the shot does nothing while you think the herd is protected. Replace it. A wasted bottle costs less than an outbreak.',
        },
      },
      {
        say: 'A herd health program is a calendar made with your vet: who gets which vaccine, and when. It differs by region. A beef calendar often looks like this.',
        board: {
          title: 'A sample beef calendar (ask your vet)',
          lines: [
            'Cows, 3 to 6 weeks before calving: scours vaccine',
            'Calves, at 2 to 4 months: clostridial and respiratory shots',
            'Before breeding: reproductive vaccines for cows and heifers',
            'Weaning: boosters 2 to 4 weeks before, if planned',
          ],
        },
      },
      {
        say: 'Now parasites. Internal: roundworms in the gut, coccidia in young animals, flukes in the liver. External: lice, flies, ticks and mites.',
        board: {
          title: 'Parasites to know',
          lines: [
            'Roundworms: poor gain, rough coat, scours; barber pole in sheep',
            'Coccidia: loose or bloody manure in young animals',
            'Flies, lice, ticks: itching, lost gain, spread disease',
            'Pale eyelids or a swollen jaw can mean worm anemia',
          ],
        },
      },
      { say: 'Worms are not killed once. Every dose of dewormer lets the toughest worms survive, and their offspring are tougher.' },
      { say: 'That is resistance, and it is growing.' },
      {
        say: 'So treat the animals that need it, not the whole herd. Use the eyelid color card, called FAMACHA, in sheep, and egg counts from manure for everyone.',
        board: {
          title: 'Selective treatment',
          lines: [
            'FAMACHA: lower eyelid color, scored 1 (red) to 5 (white)',
            'Treat scores 4 and 5; 3 is a judgment call',
            'Fecal egg count (FEC): eggs per gram (epg) of manure',
            'Rest pastures; do not graze them down short',
          ],
        },
      },
      {
        lab: {
          title: 'Eyelids and egg counts',
          at: 0,
          intro: 'Come to the demonstration table. I have a FAMACHA card and a slide of manure from one of the ewes. We will use both.',
          steps: [
            {
              do: 'Study the FAMACHA card',
              see: 'It shows five swatches. Number 1 is a deep red; 2 and 3 are lighter pink; 4 is pale pink; 5 is almost white. Pale means the worms are feeding on her blood.',
            },
            {
              do: 'Look under the ewe’s lower eyelid',
              ask: 'The ewe standing apart has an eyelid matching the pale swatch number 4. What does Dessa do?',
              replies: ['Treat her and note it', 'Ignore it, since 4 is fine', 'Vaccinate her'],
              right: 0,
              why: 'Scores 4 and 5 mean serious anemia, usually from barber pole worms. She is treated and recorded, and the others keep their own scores.',
            },
            {
              do: 'Count eggs on the McMaster slide',
              see: 'Under the microscope the counting chambers show 6 oval worm eggs in all. In this lab every egg counted stands for 50 eggs per gram.',
            },
            {
              do: 'Work out the egg count',
              ask: 'Six eggs counted, each standing for 50 eggs per gram. What is the egg count?',
              replies: ['300 eggs per gram', '6 eggs per gram', '56 eggs per gram'],
              right: 0,
              why: '6 × 50 = 300 eggs per gram. A single count is a snapshot. Vets read it with the animal’s color score and condition.',
            },
          ],
          record: 'In your own words: why is deworming only the animals that need it better than deworming the whole flock?',
          after: 'This is how flocks keep their dewormers working. Selective treatment slows resistance.',
        },
      },
      {
        say: 'Two rules for any drug. Follow the label for dose and route. And respect the withdrawal time: days after treatment when milk or meat cannot be sold.',
      },
      { say: 'In the U.S., since 2023, medically important antibiotics need a vet’s prescription. Record animal, drug, dose, date and withdrawal time each time.' },
      {
        solve: {
          title: 'Dose by weight',
          prompt: 'A made-up label says: give 1 mL per 110 lb of body weight. A heifer weighs 660 lb. How many mL is her dose? (Always follow the real label for a real drug.)',
          answer: 6,
          unit: 'mL',
          hints: [
            'How many 110 lb units are in her weight? Divide 660 by 110.',
            '660 ÷ 110 = 6. Each unit gets 1 mL.',
          ],
          solution: '660 lb ÷ 110 lb = 6 units. 6 × 1 mL = 6 mL. Weigh or tape the animal and dose by her real weight, not a guess.',
          after: 'Underdosing breeds resistance and overdosing can hurt. Weight is what makes the dose right.',
        },
      },
      {
        check: {
          ask: 'A steer got an antibiotic with a 28-day withdrawal. He is booked for the sale barn in 20 days. What is the right call?',
          replies: ['Sell him; the sale barn will not test', 'Hold him until at least day 28', 'Sell half of him', 'Give him water to flush the drug'],
          right: 1,
          why: 'Meat and milk are tested, and drug residues are illegal and unsafe. Count from the last dose and hold the animal until the withdrawal is over.',
        },
      },
      {
        note: {
          prompt: 'Write a short health calendar for a herd you imagine: two vaccine dates and one parasite check, each with its reason.',
          example: 'Cows: scours vaccine 4 weeks before calving, so colostrum carries antibodies. Calves: first shots at 8 weeks. Check eyelids in summer.',
        },
      },
      { pause: PAUSE },
      { say: 'To close: vaccines teach, parasites drain, and a calendar made with your vet keeps both in order.' },
      { say: 'Handle vaccine cold, treat only animals that need it.' },
    ],
    recap: [
      'A vaccine teaches the immune system ahead of time. Killed ones need a booster; modified-live ones need care, and a label check for pregnant animals.',
      'Keep vaccines at 35 to 45°F, never frozen or hot. A vaccine that got too warm or too cold is wasted.',
      'Overusing dewormers breeds resistant worms. Treat by FAMACHA score and egg counts, not the whole herd.',
      'Dose by weight, follow the label, keep records and respect withdrawal times. A herd calendar is made with your vet.',
    ],
    words: [
      { term: 'vaccine', means: 'a preparation that trains the immune system to fight a germ in advance' },
      { term: 'booster', means: 'a later dose that strengthens protection from the first' },
      { term: 'FAMACHA', means: 'a card that scores a sheep’s lower eyelid color to spot worm anemia' },
      { term: 'fecal egg count', means: 'a lab count of worm eggs per gram of manure' },
      { term: 'resistance', means: 'worms that survive a dewormer, passing the toughness to their offspring' },
      { term: 'withdrawal time', means: 'the days after a drug when meat or milk cannot be sold' },
    ],
    homework: {
      deed: 'Find a state vet or extension herd health calendar',
      how: 'Search for your state university extension’s beef or sheep herd health calendar. Write down three items that surprised you and what each one prevents. Then write the withdrawal time listed for any one common antibiotic or dewormer label you can find online, with the source.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'ansc301-3',
    title: 'Biosecurity and disease outbreaks',
    minutes: 13,
    goals: [
      'Name the ways disease reaches and spreads in a herd',
      'Set up simple biosecurity for animals, people and vehicles',
      'Respond to an outbreak and work out how many animals were affected',
    ],
    steps: [
      {
        say: 'Biosecurity is a big word for a small idea: keep germs out of the farm, and keep them from moving around inside it.',
        board: {
          title: 'ANSC 301 · Lesson 3: Biosecurity and outbreaks',
          lines: [
            'How germs travel',
            'Quarantine, people, boots and trucks',
            'Cleaning, then disinfecting',
            'What to do when sickness spreads',
          ],
        },
      },
      { say: 'Most outbreaks begin with something that came in. A new animal, a visitor’s boots, a borrowed trailer, a rodent in the feed. Count the doors.' },
      {
        say: 'Germs spread by contact, nose to nose. They spread on boots, hands, trucks and tools. They spread by air, by flies, and in water and feed.',
        board: {
          title: 'How disease spreads',
          lines: [
            'Direct: animal to animal, nose to nose',
            'Indirect: boots, tools, trucks, clothing (“fomites”)',
            'Air: coughs and dust inside a barn',
            'Vectors: flies, ticks, rodents and wild birds',
            'Feed and water; the dam to her calf',
          ],
        },
      },
      { say: 'The biggest door is new animals. Even a healthy-looking one can carry a germ.' },
      { say: 'So newcomers go to a separate pen, away from the herd, for about 30 days.' },
      {
        check: {
          ask: 'You buy a bred heifer from a sale barn, and she looks fine. What is the best plan?',
          replies: [
            'Put her in with the herd to settle in',
            'Quarantine her apart for about 30 days and watch her',
            'Keep her with the youngest calves to be safe',
            'Give her a vaccine and she can join the herd',
          ],
          right: 1,
          why: 'Looking fine does not mean being free of germs. A separate pen and 30 days of watching, with your vet’s advice, lets any illness show before it spreads.',
        },
      },
      { say: 'People move germs too. Visitors should park outside, sign in and wear clean boots or covers.' },
      { say: 'Clean your own boots going from the sick pen to anywhere else.' },
      {
        say: 'To disinfect, clean first. Disinfectants do not work through dirt and manure. Scrub, wash, rinse, then apply it for the time on the label.',
        board: {
          title: 'Clean, then disinfect',
          lines: [
            '1. Remove manure, bedding and dirt',
            '2. Scrub with detergent and water',
            '3. Rinse',
            '4. Apply disinfectant; keep wet for its label time',
            '5. Let it dry before animals return',
          ],
        },
      },
      {
        lab: {
          title: 'Walking the farm model',
          at: 0,
          intro: 'Come to the demonstration table. Dessa built a small model of a farm: barns, pens, a drive and little tokens. Let us run a day on it.',
          steps: [
            {
              do: 'Unload the new heifer token',
              ask: 'The trailer is at the drive. Where should the new heifer go?',
              replies: ['In with the main herd', 'To the quarantine pen, away from the herd', 'Into the calving barn'],
              right: 1,
              why: 'Quarantine keeps any germ she carries from the herd, and from the calves in particular. She waits there about 30 days and is watched.',
            },
            {
              do: 'Bring in the feed truck token',
              see: 'The model’s feed truck parks next to the calf pens. Dessa moves it to the edge of the farm and runs a line to the bunks. A truck that has been on many farms can carry dirt from all of them.',
            },
            {
              do: 'Send in the visitor token',
              ask: 'A salesman wants to see the herd. What should he have first?',
              replies: ['A handshake and a tour', 'Clean boots or boot covers, and he stays out of the pens', 'Nothing, he is only visiting'],
              right: 1,
              why: 'A visitor’s boots can carry manure from other farms. Clean boots or covers, and keeping him out of the pens, closes that door.',
            },
            {
              do: 'Order the chores',
              ask: 'There is a healthy calf pen and a sick calf pen. Which should be done first?',
              replies: ['The sick calf pen, so they get fed first', 'The healthy calf pen first, the sick pen last', 'Either order, as long as you wash up'],
              right: 1,
              why: 'Work from the youngest and healthiest to the sickest and finish with the sick. Then you do not carry germs from sick calves to well ones.',
            },
          ],
          record: 'In your own words: list three doors germs use to enter a farm and the fix for each.',
          after: 'Biosecurity is mostly the habit of thinking about where things have been before they go somewhere new.',
        },
      },
      {
        say: 'Measure an outbreak. Morbidity is the share that got sick. Mortality is the share that died. Case fatality is the share of the sick that died.',
        board: {
          title: 'Measuring an outbreak',
          lines: [
            'morbidity = sick ÷ all animals at risk × 100',
            'mortality = dead ÷ all animals at risk × 100',
            'case fatality = dead ÷ sick × 100',
            'Example: 200 hens, 30 sick, 6 dead',
            'morbidity 15% · mortality 3% · case fatality 20%',
          ],
        },
      },
      {
        solve: {
          title: 'How many got sick?',
          prompt: 'A pen holds 120 calves. Over two weeks 24 get sick with pneumonia and 3 of those die. What is the morbidity, as a percent of the pen?',
          answer: 20,
          unit: '%',
          hints: [
            'Morbidity counts the sick calves, out of all 120 in the pen.',
            '24 ÷ 120 = 0.20. Turn that into a percent.',
          ],
          solution: 'Morbidity = sick ÷ all at risk × 100 = 24 ÷ 120 × 100 = 20%. (Mortality was 3 ÷ 120 = 2.5%, and case fatality 3 ÷ 24, about 12.5%.)',
          after: 'Three numbers, three different stories: how common, how deadly overall, and how deadly once sick.',
        },
      },
      {
        check: {
          ask: 'In that pen, 3 of the 24 sick calves died. Which number tells you how deadly the disease was among calves that got sick?',
          replies: ['Morbidity, 20%', 'Mortality, 2.5%', 'Case fatality, 12.5%', 'The pen size, 120'],
          right: 2,
          why: 'Case fatality divides deaths by the sick animals, not by the whole pen: 3 ÷ 24 = 12.5%. Mortality uses everyone at risk, so it is smaller.',
        },
      },
      {
        say: 'If an outbreak starts, act in order. Separate the sick, stop moving animals, call your vet before treating, and write down who got sick and when.',
        board: {
          title: 'When sickness spreads',
          lines: [
            '1. Separate sick animals; stop all movement',
            '2. Call the vet; save samples if asked',
            '3. Work from healthy to sick; clean boots and tools',
            '4. Record who, when and what you see',
            '5. Some diseases must be reported to the state veterinarian',
          ],
        },
      },
      { say: 'Some diseases are reportable by law, such as highly pathogenic avian influenza in poultry.' },
      { say: 'Your vet knows which. Reporting early protects your neighbors too.' },
      { say: 'Dead animals need a plan as well. Remove them promptly, by rendering, burial, composting or the method your state allows.' },
      { say: 'Left out, they draw wildlife and spread disease.' },
      {
        explain: {
          ask: 'In your own words: why is quarantining a new animal for about a month worth the trouble, even if she looks healthy?',
          look: ['quarantine', 'germs', 'herd', 'look healthy'],
          model: 'An animal can carry or be incubating a germ without showing signs. A month apart lets illness appear before she meets the herd. If she is sick, the loss is one animal, not many.',
        },
      },
      { pause: PAUSE },
      { say: 'In short: guard the doors, quarantine newcomers, clean before you disinfect, and measure an outbreak so you can say how bad it was.' },
    ],
    recap: [
      'Disease travels by contact, on boots and equipment, through the air, by vectors, and in feed and water. New animals are the biggest door.',
      'Quarantine newcomers about 30 days. Visitors need clean boots. Work from young and healthy to old and sick.',
      'Clean first, then disinfect. Disinfectant does not work through manure.',
      'Morbidity is the percent sick, mortality the percent dead, case fatality the percent of sick animals that died.',
    ],
    words: [
      { term: 'biosecurity', means: 'practices that keep germs out of a farm and stop them from spreading inside it' },
      { term: 'quarantine', means: 'keeping new or sick animals apart until they are known to be well' },
      { term: 'fomite', means: 'an object such as a boot or tool that carries germs' },
      { term: 'morbidity', means: 'the share of animals at risk that got sick' },
      { term: 'case fatality', means: 'the share of sick animals that died' },
      { term: 'reportable disease', means: 'a disease that the law says must be reported to the state veterinarian' },
    ],
    homework: {
      deed: 'Draw a biosecurity map of a farm and mark the doors',
      how: 'On paper, draw a simple farm: house, barn, pens, a drive, a feed area and a quarantine pen. Mark five ways germs could enter and write the fix beside each. Then write a one-line rule for visitors, a one-line rule for new animals and which pen you would work in last.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'ansc301-4',
    title: 'Welfare science and animal ethics',
    minutes: 14,
    goals: [
      'Define animal welfare and name the Five Freedoms and Five Domains',
      'Choose animal-based measures to assess welfare',
      'Separate facts from values in a welfare question',
    ],
    steps: [
      {
        say: 'Last of all, a hard subject: how do you know whether an animal is doing well? Opinions are loud. Evidence is quieter, and it is what we use here.',
        board: {
          title: 'ANSC 301 · Lesson 4: Welfare and ethics',
          lines: [
            'What welfare means',
            'Five Freedoms and Five Domains',
            'Measuring welfare: what the animal shows',
            'Facts and values',
          ],
        },
      },
      { say: 'Animal welfare is how an animal is coping with the conditions it lives in. Good welfare means health, comfort, safety and being able to act normally.' },
      {
        say: 'In 1979 a British farm animal welfare council set out five freedoms. They are still the plain starting point for farms, vets and many welfare rules.',
        board: {
          title: 'The Five Freedoms',
          lines: [
            'Freedom from hunger and thirst',
            'Freedom from discomfort',
            'Freedom from pain, injury and disease',
            'Freedom to express normal behavior',
            'Freedom from fear and distress',
          ],
        },
      },
      { say: 'Scientists have since gone further.' },
      { say: 'The Five Domains model asks about nutrition, environment, health and behavior, and then how the animal feels as a result.' },
      {
        check: {
          ask: 'Hens in a barn have plenty of feed, clean air and no disease, but a floor with nothing to scratch or perch on. Which freedom is at risk?',
          replies: ['Freedom from hunger and thirst', 'Freedom to express normal behavior', 'Freedom from pain', 'None, since feed is enough'],
          right: 1,
          why: 'Hens are driven to scratch, dust-bathe and perch. A barn that blocks all three may keep them fed and healthy but still cost them their normal behavior.',
        },
      },
      {
        say: 'Welfare has three kinds of measure. Resource ones count space and feeders. Management ones check routines. Animal ones look at the animals.',
        board: {
          title: 'Three kinds of measure',
          lines: [
            'Resource: space per animal, feeders, bedding',
            'Management: written plans, training, vet visits',
            'Animal-based: body condition, lameness, injuries, behavior',
            'Animal-based tells you the outcome',
          ],
        },
      },
      {
        lab: {
          title: 'The welfare walk',
          at: 1,
          intro: 'Come to the stalls. Dessa walks this pen every week with a checklist. Let us do the same, resource measures first, then the animals.',
          steps: [
            {
              do: 'Check the resources',
              see: 'Straw is deep and dry. There is clean water and a feeder at the right height. Space is generous. A resource checklist like this would give the pen a perfect score.',
            },
            {
              do: 'Watch the ewes walk',
              see: 'One ewe walks evenly. The other puts her left front foot down gently and nods her head as she steps. That is a limp, and the checklist would not have caught it.',
            },
            {
              do: 'Check body condition',
              see: 'Dessa runs her hand over the ewe’s backbone and ribs and scores her 2 on a 1 to 5 scale. A little thin. The calf’s coat is clean and her eyes are bright.',
            },
            {
              do: 'Compare the two kinds of measure',
              ask: 'The resources look perfect, but one ewe limps and is thin. What does this say about measuring welfare?',
              replies: [
                'Resources are enough; the limp is just bad luck',
                'Animal-based measures show how animals are actually doing',
                'A thin ewe is always a feed problem',
              ],
              right: 1,
              why: 'Good resources do not guarantee good welfare. Looking at the animals, with a walk and a body score, shows what the checklist can miss.',
            },
            {
              do: 'Write down what to do',
              see: 'Dessa notes: “Ewe 2: lame, BCS 2. Check hoof, trim, call the vet if no better in two days.” A finding with no action does nothing for the ewe.',
            },
          ],
          record: 'In your own words: why is it not enough to count resources like space and feeders?',
          after: 'The best welfare checks combine all three kinds. But when they disagree, trust what the animal shows.',
        },
      },
      { say: 'Lameness is a good animal-based measure. Dairy cows are walked and scored from 1, sound, to 5, severely lame. Herds count how many score 3 or worse.' },
      {
        solve: {
          title: 'Lameness in the herd',
          prompt: 'You walk a pen of 60 dairy cows and score 9 of them 3 or worse on the lameness scale. What percent of the pen is lame by this measure?',
          answer: 15,
          unit: '%',
          hints: [
            'Divide the lame cows by all the cows in the pen.',
            '9 ÷ 60 = 0.15. Multiply by 100.',
          ],
          solution: '9 ÷ 60 = 0.15, which is 15%. That share is the lameness prevalence. Tracking it every month shows whether changes to floors or hoof care are working.',
          after: 'A number you can repeat is worth more than an impression you cannot.',
        },
      },
      { say: 'Stress and pain show up in the body and in behavior.' },
      { say: 'Hormones like cortisol rise, but one number can mislead, so scientists also watch how animals act and what they choose.' },
      { say: 'Choice tests ask animals what they prefer, and how hard they will work for it.' },
      { say: 'Hens will push through weighted doors to reach a nest. That tells us the nest matters to them.' },
      { say: 'Pain deserves its own line.' },
      { say: 'Veterinary groups recommend pain relief for procedures such as castration and dehorning, where it is available. Practice is changing.' },
      {
        say: 'Ethics is where welfare science stops and values begin. Science shows what an animal feels and does. It cannot say what people should do about it.',
        board: {
          title: 'Facts and values',
          lines: [
            'Fact: “9 of 60 cows are lame”',
            'Fact: “hens prefer to nest in enclosed spaces”',
            'Value: “how much cost is worth better welfare?”',
            'Value: “is it right to use animals for food?”',
          ],
        },
      },
      { say: 'People hold different views. Some accept animal farming if it is humane.' },
      { say: 'Others say it is wrong to use animals at all. You can respect both and still know the facts.' },
      {
        check: {
          ask: 'Which of these is a question science can answer, not a question of values?',
          replies: [
            'Is it right to eat meat?',
            'Should farmers pay more for bigger pens?',
            'Do calves in group pens show more play than calves in single pens?',
            'Is a farm’s size too large?',
          ],
          right: 2,
          why: 'Counting play behavior in two housing types is a measurable fact. The other three weigh costs, rights or fairness, which depend on what people value.',
        },
      },
      {
        code: {
          title: 'Judge a welfare claim',
          kind: 'write',
          prompt: 'A farmer says his hens must be fine because the barn is roomy. In three to five sentences, say what animal-based measure you would use to check, and what you would do if it showed a problem.',
          starter: 'The hens look fine.',
          tests: [
            { name: 'Three to five sentences', sentences: [3, 5] },
            { name: 'Names a measure you can count or score', uses: 'score|count|measure|percent|check' },
            { name: 'Mentions the animals, not just the barn', uses: 'hens?|birds?|feathers?|injur|behavior' },
            { name: 'Says what you would do', uses: 'would|then|so|if' },
            { name: 'Long enough to be useful (35 words)', words: [35, 140] },
          ],
          hints: [
            'Name something you could count or score on the hens themselves, like feather loss, injuries or how many are limping.',
            'Then say what you would do if the number was high, and one more check afterward.',
          ],
          solution: 'A roomy barn is a resource measure, and it does not tell me how the hens are doing. I would score feather loss and injuries on a sample of the hens and count how many show them. If many do, I would look at stocking, feed and the way the hens are handled. Then I would repeat the count a month later to see whether it improved.',
          review: 'Look for an animal-based measure named, a way to count or score it, and an action if it shows a problem.',
          after: 'That is how welfare science works: measure the animals, then act on what you see.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why can good resources like space and feeders still leave an animal with poor welfare?',
          look: ['resource', 'animal', 'lame', 'outcome'],
          model: 'Resources describe the setting, not how the animal is doing. A barn can have space and feed and still have lame, thin or injured animals. Animal-based measures show the actual outcome.',
        },
      },
      { pause: PAUSE },
      { say: 'To close the class: look early, prevent first, guard the doors, and judge welfare by what the animals show.' },
      { say: 'The values are yours. The evidence is the same for everyone.' },
    ],
    recap: [
      'Welfare is how an animal is coping. The Five Freedoms and Five Domains give a framework for judging it.',
      'Resource and management measures describe the setting. Animal-based measures, like body score and lameness, show the outcome.',
      'Measure with numbers you can repeat, such as the percent of cows lame, and act on what the numbers show.',
      'Science answers questions of fact. Questions of what is right depend on values, where thoughtful people differ.',
    ],
    words: [
      { term: 'animal welfare', means: 'how an animal is coping with the conditions it lives in' },
      { term: 'Five Freedoms', means: 'freedom from hunger, discomfort, pain, and fear, and freedom to act normally' },
      { term: 'animal-based measure', means: 'a welfare check made on the animals themselves, such as lameness or injuries' },
      { term: 'prevalence', means: 'the share of a group that has a condition at one time' },
      { term: 'locomotion score', means: 'a number for how sound an animal walks, from sound to severely lame' },
      { term: 'choice test', means: 'an experiment in which animals show what they prefer' },
    ],
    homework: {
      deed: 'Write a one-page welfare check for an animal you know',
      how: 'Pick an animal you can watch: a pet, a neighbor’s livestock with permission, or a video of a farm. List two resource measures and three animal-based measures you could check. Write what each would tell you. Then write one question about it that science can answer and one that is a matter of values.',
    },
  },

  // ═════════════════════════════════════════════ Unit 2 · Practice
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'ansc301-5',
    title: 'A full exam, nose to tail',
    minutes: 14,
    goals: [
      'Run a whole exam in the same order every time',
      'Estimate how dehydrated a scouring calf is',
      'Work out how much fluid a dehydrated calf has lost',
    ],
    steps: [
      {
        say: 'Unit 1 gave you the pieces: looking first, vitals, body condition, the skin pinch. Now you join them into one exam, done the same way each time.',
        board: {
          title: 'ANSC 301 · Lesson 5: A full exam',
          lines: [
            'One order, every time',
            'Worked case: a calf with scours',
            'How dehydrated is she?',
            'How much fluid has she lost?',
          ],
        },
      },
      { say: 'Why an order? Because a tired person at six in the morning skips things. A fixed order means you never forget to check the navel or the feet.' },
      {
        say: 'Here is the order most vets and herd techs use. History first, then the distance exam, then vitals, then hands on from the head back.',
        board: {
          title: 'The exam, in order',
          lines: [
            '1. History: age, when it started, eating, treatments',
            '2. From a distance: posture, breathing, manure',
            '3. Vitals: temperature, pulse, breaths',
            '4. Head: eyes, nose, gums, suckle in a calf',
            '5. Body: chest, belly, navel, joints, feet, udder',
          ],
        },
      },
      { say: 'Look at the gums. Healthy ones are moist and pink. Press with a finger and the color should come back in under two seconds.' },
      { say: 'Pale gums can mean blood loss or worms. Dry, sticky gums mean she is low on water.' },
      {
        check: {
          ask: 'A tech takes a heifer’s temperature right after chasing her into the chute. It reads 103.6°F. What is the mistake?',
          replies: [
            'None, a reading is a reading',
            'Exercise and excitement raise the temperature, so she should rest first',
            'She should have been checked from the front',
            'Heifers are always that warm',
          ],
          right: 1,
          why: 'Running, heat and fear all push the numbers up. Let her settle, or note that she was chased, and recheck. That is why the distance exam comes first.',
        },
      },
      {
        say: 'Now the worked case. Scours is diarrhea in young calves, and it kills more dairy calves than anything else in their first weeks.',
        board: {
          title: 'Estimating dehydration in a calf',
          lines: [
            'Under 5%: scours only; bright, suckles well',
            '6 to 8%: eyes sunk 2 to 4 mm; skin tents 2 to 4 s',
            '8 to 10%: eyes sunk more; weak, cold mouth',
            'Over 10%: cannot stand; vet now, fluids into a vein',
          ],
        },
      },
      { say: 'It is the water and salt the calf loses that kill her, more than the germ itself. So the first question is always: how dry is she?' },
      { say: 'Check the eye by looking at the gap between the eyeball and the lower lid. Check the skin tent on the neck or upper eyelid, and count the seconds.' },
      {
        lab: {
          title: 'Examining the scouring calf',
          at: 1,
          intro: 'Come to the stalls. Dessa’s calf has loose, watery manure this morning. We will run the full exam, in order, and you will judge her.',
          steps: [
            {
              do: 'Ask Dessa for the history',
              see: 'Ten days old. Loose manure since last night. She drank only half her morning milk. No treatments yet. Her pen mate is fine.',
            },
            {
              do: 'Watch her from the gate',
              see: 'She is standing but her head is a little low and her tail is wet. Her breathing is even. The manure on the straw is yellow and watery, with no blood.',
            },
            {
              do: 'Take her temperature',
              see: 'The thermometer reads 102.9°F. A young calf runs a little warmer than a cow, so this is high normal, not a clear fever.',
            },
            {
              do: 'Check her eyes, skin and suckle',
              ask: 'Her eyes are sunk about 3 mm, a neck skin tent takes about 3 seconds to flatten, and she still suckles a finger. About how dehydrated is she?',
              replies: ['Under 5 percent', 'About 6 to 8 percent', 'Over 10 percent'],
              right: 1,
              why: 'A 2 to 4 mm gap and a 2 to 4 second tent fit 6 to 8 percent. She stands and suckles, so oral electrolytes, on the vet’s protocol, are usually enough.',
            },
            {
              do: 'Write it on her chart',
              see: 'Dessa writes the time, the findings and “about 7% dehydrated, standing, suckling” on the chart, then calls the vet to confirm the farm’s scours plan.',
            },
          ],
          record: 'In your own words: which two signs told you how dehydrated the calf was?',
          after: 'That is the whole exam in four minutes. The order is what keeps it fast and complete.',
        },
      },
      { say: 'A useful fact: a liter of water weighs about a kilogram. So the fluid a calf has lost is her weight times her dehydration, in liters.' },
      {
        solve: {
          title: 'How much fluid has she lost?',
          prompt: 'A calf weighs 40 kg and you judge her 7% dehydrated. Using 1 kg of body weight lost as 1 liter of fluid, how many liters has she lost?',
          answer: 2.8,
          tolerance: 0.05,
          unit: 'liters',
          hints: [
            'Fluid lost = body weight × the share dehydrated.',
            '40 × 0.07 = ?',
          ],
          solution: '40 kg × 0.07 = 2.8 kg of water lost, which is about 2.8 liters. That deficit is made up over the next day, on top of her normal milk.',
          after: 'That is the number a vet’s fluid plan starts from. The plan itself is the vet’s to set.',
        },
      },
      { say: 'Today’s advice is to keep feeding a scouring calf her milk and give the electrolytes as extra feedings in between. Starving her of milk slows healing.' },
      {
        solve: {
          title: 'A heavier calf, in pounds',
          prompt: 'A Holstein calf weighs 90 lb and is 8% dehydrated. A gallon of water weighs about 8.3 lb. About how many gallons of fluid has she lost? (Round to one decimal place.)',
          answer: 0.9,
          tolerance: 0.05,
          unit: 'gallons',
          hints: [
            'First the pounds of water lost: 90 × 0.08.',
            '7.2 lb ÷ 8.3 lb per gallon = ?',
          ],
          solution: '90 × 0.08 = 7.2 lb of water. 7.2 ÷ 8.3 = about 0.87, so about 0.9 gallons, a little under four quarts.',
        },
      },
      {
        check: {
          ask: 'A scouring calf is lying flat, cannot stand, and her mouth is cold. What is the right step?',
          replies: [
            'Bottle-feed her electrolytes and check back tonight',
            'Call the vet now: she likely needs fluids into a vein',
            'Stop all milk for two days',
            'Give her a dewormer',
          ],
          right: 1,
          why: 'A calf that cannot stand is over about 10% dehydrated and often acidotic. Fluids by mouth are too slow and she may choke. This is a vet call now.',
        },
      },
      {
        say: 'The commonest mistakes in an exam: skipping the history, reading numbers on an excited animal, and forgetting to write it down.',
        board: {
          title: 'Check your own exam',
          lines: [
            'Did I get the history first?',
            'Did I look before I touched?',
            'Was she calm when I took her vitals?',
            'Did I check every part, in order?',
            'Did I write the time and what I found?',
          ],
        },
      },
      {
        explain: {
          ask: 'In your own words: how do you decide whether a scouring calf can be helped with fluids by mouth or needs the vet now?',
          look: ['stand', 'suckle', 'dehydrated', 'vet'],
          model: 'I check how sunk her eyes are, how long a skin tent lasts, and whether she stands and suckles. If she stands and suckles and is about 8% dehydrated or less, oral fluids on the farm’s plan usually work. If she is down or cold, call the vet.',
        },
      },
      { pause: PAUSE },
      { say: 'In short: history, distance, vitals, then head to tail. Estimate dehydration with the eyes and the skin tent, and do the arithmetic.' },
    ],
    recap: [
      'Use one exam order every time: history, distance, vitals, head, then body from front to back.',
      'Healthy gums are moist and pink and refill in under 2 seconds. Let an excited animal settle before vitals.',
      'In calves, sunken eyes and a slow skin tent estimate dehydration. A calf that cannot stand needs the vet now.',
      'Fluid lost in liters is about body weight in kg × the share dehydrated: 40 kg × 7% = 2.8 L.',
    ],
    words: [
      { term: 'history', means: 'what the owner or caretaker knows: age, when signs began, eating, past treatments' },
      { term: 'scours', means: 'diarrhea in young animals, especially calves' },
      { term: 'skin tent', means: 'a pinched fold of skin; the longer it stays up, the more dehydrated the animal' },
      { term: 'capillary refill time', means: 'how long pressed gums take to turn pink again; under 2 seconds is normal' },
      { term: 'oral electrolytes', means: 'a drink of water, salts and energy given by mouth to replace what scours took' },
      { term: 'fluid deficit', means: 'the water an animal has lost, worked out from weight and dehydration' },
    ],
    homework: {
      deed: 'Make a pocket exam card for one species',
      how: '1. Choose a species you may work with: cattle, sheep, goats, horses or dogs. 2. On an index card or a phone note, write the exam order from this lesson. 3. Look up that species’ normal temperature, pulse and breathing rate in a university extension or Merck Veterinary Manual page and add them. 4. Add the dehydration signs. Keep the card; take a photo of it as your proof.',
      link: 'https://www.merckvetmanual.com',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'ansc301-6',
    title: 'Scoring a group: condition and lameness',
    minutes: 13,
    goals: [
      'Score a group of animals the same way twice',
      'Turn a group’s scores into numbers you can act on',
      'Plan how much a thin cow must gain before calving',
    ],
    steps: [
      {
        say: 'In unit 1 you scored one animal. Real herds are scored as groups, and the group’s numbers are what change the feed plan.',
        board: {
          title: 'ANSC 301 · Lesson 6: Scoring a group',
          lines: [
            'Score with your hands, not just your eyes',
            'One scorer, one method, the same times each year',
            'The share below target',
            'How much a thin cow must gain',
          ],
        },
      },
      { say: 'Score at the same points each year. For beef cows: at weaning, about 90 days before calving, and at calving.' },
      { say: 'Each of those gives you time to act before the next. A score taken too late is only a record of what went wrong.' },
      { say: 'Thin first-calf heifers are the group that slips most. They are still growing, raising a calf, and pushed away from the feed by older cows.' },
      { say: 'Use your hands. A thick winter coat or a full fleece hides bone, so a cow can look a whole score fatter than she is.' },
      {
        say: 'Sheep are scored 1 to 5 by feeling the backbone and the short bones that stick out sideways from it, behind the last rib.',
        board: {
          title: 'Sheep body condition (1 to 5)',
          lines: [
            '1: spine sharp; fingers pass easily under the side bones',
            '2: spine smooth but prominent; fingers pass with pressure',
            '3: spine smooth and rounded; firm pressure to feel it',
            '4 and 5: spine hard to feel; fat over the loin',
            'Most ewes: aim for about 3 at breeding and lambing',
          ],
        },
      },
      {
        lab: {
          title: 'Scoring the ewes',
          at: 1,
          intro: 'Come to the stalls. Dessa will hold each ewe gently. You feel the loin behind the last rib and give a score from 1 to 5.',
          steps: [
            {
              do: 'Feel the first ewe’s loin',
              see: 'Her wool is thick, so she looks round. Under your fingers the spine stands up, smooth but easy to feel, and with some pressure your fingers slip under the side bones.',
            },
            {
              do: 'Score the first ewe',
              ask: 'A prominent but smooth spine, and fingers pass under the side bones with some pressure. What is her score?',
              replies: ['About 2', 'About 3', 'About 4'],
              right: 0,
              why: 'Prominent but smooth, with a little cover, fits 2. A 1 is sharp, with fingers passing under easily. She looked a 3 by eye, which is why the hands score.',
            },
            {
              do: 'Score the second ewe',
              see: 'Her spine feels smooth and rounded, and you need firm pressure to find the side bones. Dessa agrees: a 3.',
            },
            {
              do: 'Check against Dessa’s scores',
              see: 'You and Dessa match on both ewes. On a big flock two scorers compare on the same ten animals first, so they score alike.',
            },
          ],
          record: 'In your own words: why did the first ewe look fatter than she was?',
          after: 'Hands under the wool, every time. That one habit fixes most scoring mistakes.',
        },
      },
      {
        check: {
          ask: 'Two herd techs score the same 20 cows and often differ by a full score. What is the best fix?',
          replies: [
            'Average their two scores forever',
            'Have them score the same animals together and agree on the method first',
            'Score only by photo',
            'Stop scoring',
          ],
          right: 1,
          why: 'Scoring is a skill that drifts. Calibrating on the same animals, with the same chart, makes the numbers comparable month to month.',
        },
      },
      {
        say: 'A group score is read two ways: the average, and the share below target. The share matters more. An average of 5 can hide a dozen thin cows.',
        board: {
          title: 'Reading a group',
          lines: [
            'Average score: the herd in one number',
            'Share below target: who needs help',
            'Sort the thin ones out and feed them apart',
            'Thin first-calf heifers are the commonest group',
          ],
        },
      },
      {
        solve: {
          title: 'How many are too thin?',
          prompt: 'Ninety days before calving you score 48 beef cows. Twelve are below a score of 5. What percent of the herd is below target?',
          answer: 25,
          unit: '%',
          hints: [
            'Divide the thin cows by all the cows scored.',
            '12 ÷ 48 = 0.25. Turn it into a percent.',
          ],
          solution: '12 ÷ 48 = 0.25, or 25%. A quarter of the herd needs more feed before calving, and they can be sorted into their own group.',
        },
      },
      { say: 'How much must a thin cow gain? A common rule of thumb: one beef condition score is about 75 to 80 pounds on a mature cow.' },
      { say: 'And that gain is on top of the calf growing inside her, which adds weight of its own in late pregnancy.' },
      { say: 'So a scale alone can fool you. The score is the check on what the scale says.' },
      {
        solve: {
          title: 'From a 4 to a 5',
          prompt: 'A cow scores 4 with 90 days to calving. Using 80 lb per condition score, how many pounds a day must she gain in body condition to reach a 5 by calving? (Two decimal places.)',
          answer: 0.89,
          tolerance: 0.01,
          unit: 'lb a day',
          hints: [
            'She must gain one score, which is 80 lb.',
            '80 lb ÷ 90 days = ?',
          ],
          solution: '80 ÷ 90 = 0.89 lb a day of body condition, on top of the calf’s growth. It is far easier to put on before calving than after, when milk takes it.',
          after: 'That is why the 90-day score matters. After calving it is much harder to add.',
        },
      },
      {
        say: 'Lameness is scored the same way, as a group. Watch cows walk on a flat, firm surface, score each, and count the share that score 3 or worse.',
        board: {
          title: 'Lameness scoring that works',
          lines: [
            'Flat, non-slip ground; cows walking at their own pace',
            'Score from the side: back, head bob, stride',
            'Count the share scoring 3 or worse',
            'Rescore monthly; trim or treat the ones you find',
          ],
        },
      },
      {
        check: {
          ask: 'A herd’s lame share went from 22% to 14% in three months after new rubber mats. What does that tell the manager?',
          replies: [
            'The change probably helped, and she should keep scoring',
            'The mats must be removed',
            'Lameness cannot be measured',
            'The first score was wrong',
          ],
          right: 0,
          why: 'Scoring the same way each month turns a change into evidence. Other things may have changed too, so she keeps scoring and notes them.',
        },
      },
      {
        note: {
          prompt: 'Write a scoring routine for a herd: when you would score, who scores, what target you use, and what you do with the thin ones.',
          example: 'Score cows at weaning, 90 days pre-calving and calving. One scorer. Target 5. Sort cows under 5 and feed them apart.',
        },
      },
      { pause: PAUSE },
      { say: 'In short: score with your hands, at set times, the same way. Read the share below target, and act early enough to matter.' },
    ],
    recap: [
      'Score with your hands. Hair and wool hide bone, so a thin animal can look a score fatter.',
      'Score at set times. For beef cows: weaning, about 90 days before calving, and calving.',
      'Read the share below target, not just the average. Sort the thin ones out and feed them apart.',
      'One beef condition score is roughly 75 to 80 lb, on top of the calf she carries.',
    ],
    words: [
      { term: 'calibration', means: 'scorers checking the same animals together so they score alike' },
      { term: 'target score', means: 'the condition score a group should reach by a given time' },
      { term: 'transverse processes', means: 'the short bones that stick out sideways from the backbone at the loin' },
      { term: 'lameness prevalence', means: 'the share of a group that is lame at one scoring' },
    ],
    homework: {
      deed: 'Score ten animals from a photo guide and check yourself',
      how: '1. Find a free body condition scoring guide with photos from a university extension service (beef, dairy, sheep, goats or horses). 2. Cover the answers and score ten of its pictured animals on your own. 3. Check against the guide and count how many you matched within half a score. 4. Write one sentence on what you misjudged. Save the sheet as your proof.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'ansc301-7',
    title: 'Vaccine day: labels, doses and dates',
    minutes: 14,
    goals: [
      'Read a vaccine label for dose, route, booster and withdrawal',
      'Work out how many doses and bottles a working day needs',
      'Give shots the Beef Quality Assurance way',
    ],
    steps: [
      {
        say: 'Lesson 2 explained what a vaccine does. Today you run a vaccine day: read the label, count the doses, and give them right.',
        board: {
          title: 'ANSC 301 · Lesson 7: Vaccine day',
          lines: [
            'Reading the label',
            'Counting doses and bottles',
            'Where and how to inject',
            'Booster and withdrawal dates',
          ],
        },
      },
      { say: 'The label is a legal document. In the U.S. the dose, route and withdrawal on it were approved for that product, and you follow it exactly.' },
      {
        say: 'Read five things on every label before the first shot. If one is missing from your plan, stop and ask your vet.',
        board: {
          title: 'Five things on the label',
          lines: [
            'Species and age it is approved for',
            'Dose (often 2 or 5 mL) and route: SC or IM',
            'Booster: when the second dose is due',
            'Withdrawal: days before slaughter',
            'Storage, and use-within time once mixed',
          ],
        },
      },
      { say: 'SC means subcutaneous, under the skin. IM means intramuscular, into the muscle. They are not the same, and the label says which.' },
      {
        lab: {
          title: 'Reading a vaccine label',
          at: 0,
          intro: 'Come to the demonstration table. Here is a practice label for a calf vaccine, made up for class. Read it with me before anything is mixed.',
          steps: [
            {
              do: 'Read the dose and route',
              see: 'The label says: “2 mL subcutaneously in the neck. Healthy cattle. Repeat in 3 to 4 weeks. Do not vaccinate within 21 days before slaughter.”',
            },
            {
              do: 'Read the bottle size',
              ask: 'The bottle holds 100 mL. At 2 mL a dose, how many doses is that?',
              replies: ['20 doses', '50 doses', '200 doses'],
              right: 1,
              why: '100 mL ÷ 2 mL = 50 doses. Labels also print it, as “50 doses,” so you can check your math against the box.',
            },
            {
              do: 'Read the storage line',
              see: '“Store at 2 to 7°C (35 to 45°F). Do not freeze. Use entire contents within 1 hour once mixed.” Lorne sets the unopened bottles in a cooler with an ice pack.',
            },
            {
              do: 'Plan how much to mix',
              ask: 'You will work 25 calves in the next hour. How many 50-dose bottles do you mix now?',
              replies: ['One, and mix the next only when you need it', 'All of them at once to save time', 'None; mix in the afternoon'],
              right: 0,
              why: 'Mixed modified-live vaccine dies within about an hour. Mix only what you will use in that time, or the late calves get a shot that does nothing.',
            },
          ],
          record: 'In your own words: write the label’s dose, route, booster and withdrawal in one line each.',
          after: 'Two minutes with the label saves you from the costliest mistakes of the day.',
        },
      },
      { say: 'Now count. You need doses for every animal, plus the booster round, plus a little spare for a dropped syringe. Bottles come whole, so round up.' },
      {
        solve: {
          title: 'Bottles for the day and the booster',
          prompt: 'You will vaccinate 85 calves today and give each a booster in 3 weeks. The dose is 2 mL and a bottle holds 50 doses. How many bottles do you need for both rounds, with no spare?',
          answer: 4,
          unit: 'bottles',
          hints: [
            'Two rounds: 85 × 2 = 170 doses.',
            '170 ÷ 50 = 3.4. You cannot buy part of a bottle.',
          ],
          solution: '85 calves × 2 rounds = 170 doses. 170 ÷ 50 = 3.4 bottles, so buy 4. The booster’s bottles should be bought fresh, nearer the date, and kept cold.',
          after: 'Always round up, and check the expiry date on bottles bought ahead.',
        },
      },
      {
        say: 'Beef Quality Assurance, or BQA, is the U.S. industry’s training for handling and shots. Its rules protect the animal and the meat.',
        board: {
          title: 'Giving shots the BQA way',
          lines: [
            'In the neck, in front of the shoulder; never the rump',
            'Under the skin when the label allows it',
            'No more than 10 mL in one IM spot',
            'Change needles every 10 to 15 head, or if bent',
            'Shots of different products at least 4 inches apart',
          ],
        },
      },
      { say: 'Why the neck? A shot in the hip leaves a scar in the muscle. That scar ends up inside the most valuable cuts, and it is tough meat for years.' },
      {
        check: {
          ask: 'A tech cleans his modified-live vaccine syringe with disinfectant between uses. What is wrong?',
          replies: [
            'Nothing, clean is always better',
            'Leftover disinfectant can kill the next dose of live vaccine',
            'Disinfectant makes the shot hurt',
            'The syringe must be thrown out daily',
          ],
          right: 1,
          why: 'A modified-live vaccine is living. Rinse its syringes with very hot water only, and keep them apart from the syringes used for killed products or drugs.',
        },
      },
      { say: 'A bent or burred needle must come out at once.' },
      { say: 'If a needle breaks off in an animal, mark her and tell the owner. A broken needle must never reach the meat.' },
      { say: 'Last, the dates. Write the booster date on the chart before you put the bottles away. A booster given late can leave calves unprotected.' },
      {
        solve: {
          title: 'The earliest sale date',
          prompt: 'A steer gets a vaccine with a 21-day slaughter withdrawal on April 10. Counting 21 days from that date, what is the first day of May he may be sold for slaughter? (Type the day of the month.)',
          answer: 1,
          unit: 'May',
          accept: ['May 1', '1 May'],
          hints: [
            'April has 30 days. April 10 plus 20 days is April 30.',
            'One more day takes you into May.',
          ],
          solution: 'April 10 + 21 days: 20 days take you to April 30, and the 21st day is May 1. The withdrawal ends on May 1, at the hour of the shot. Many farms simply wait until May 2.',
          after: 'When in doubt, hold an extra day. A residue is never worth the risk.',
        },
      },
      {
        say: 'At the end of the day, write it down: date, group, product, lot number, dose, route, who gave it, and when the booster is due.',
        board: {
          title: 'The vaccine day record',
          lines: [
            'Date, group or animal IDs',
            'Product, lot number, expiry',
            'Dose, route and site',
            'Who gave it',
            'Booster due and withdrawal date',
          ],
        },
      },
      { say: 'The lot number matters. If a batch is ever recalled, it tells you exactly which animals had it.' },
      {
        check: {
          ask: 'Why record the vaccine’s lot number?',
          replies: [
            'To find the animals that got a batch if it is recalled',
            'To pay less tax',
            'To know the animal’s weight',
            'It is only for the vet’s bill',
          ],
          right: 0,
          why: 'A lot number ties a batch to the animals that received it. Recalls and adverse reactions are traced that way.',
        },
      },
      {
        note: {
          prompt: 'Write your own vaccine-day checklist: what you read, what you count, how you give the shots, and what you write down.',
          example: 'Read: species, dose, route, booster, withdrawal. Count doses × 2 rounds, round up. Neck only, change needles. Record lot and booster date.',
        },
      },
      { pause: PAUSE },
      { say: 'In short: read the label, count and round up, mix only what you will use, inject in the neck, and write the dates before you leave.' },
    ],
    recap: [
      'Read species, dose and route, booster, withdrawal and storage on the label, and follow it exactly.',
      'Doses = animals × rounds; round bottles up. Mix modified-live vaccine only for what you use within an hour.',
      'BQA: neck injections, under the skin when allowed, at most 10 mL per IM site, fresh needles every 10 to 15 head.',
      'Record date, animals, product, lot, dose, route, who gave it, the booster date and the withdrawal date.',
    ],
    words: [
      { term: 'subcutaneous (SC)', means: 'given under the skin' },
      { term: 'intramuscular (IM)', means: 'given into a muscle' },
      { term: 'BQA', means: 'Beef Quality Assurance, the U.S. cattle industry’s training on handling, shots and records' },
      { term: 'lot number', means: 'the code for one batch of a product, used to trace recalls' },
      { term: 'injection-site lesion', means: 'a scar in the muscle left by a shot, which damages the meat' },
    ],
    homework: {
      deed: 'Plan a vaccine day from a real product label',
      how: '1. Find a real cattle or sheep vaccine label online (manufacturers post them, or search the product name plus “label”). 2. Write down its species, dose, route, booster, withdrawal and storage. 3. Plan a day for 60 animals: doses, bottles, how many to mix at a time, and the booster date. 4. Make the record sheet you would fill in. Do not buy or give any vaccine; this is a paper plan. Save it as your proof.',
      link: 'https://www.bqa.org',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'ansc301-8',
    title: 'Parasite control that keeps working',
    minutes: 14,
    goals: [
      'Decide which animals in a flock to deworm',
      'Run the numbers of a fecal egg count reduction test',
      'Use refugia to slow dewormer resistance',
    ],
    steps: [
      {
        say: 'In lesson 2 you met FAMACHA scores and egg counts. Now you use them on a whole flock, and test whether a dewormer still works.',
        board: {
          title: 'ANSC 301 · Lesson 8: Parasites that stay beaten',
          lines: [
            'Who gets treated: a flock decision',
            'Does the dewormer still work? The FECRT',
            'Refugia: leaving some worms unexposed',
            'Mistakes that breed resistance',
          ],
        },
      },
      { say: 'Many goat and sheep farms in warm, wet areas now have barber pole worms that survive at least one dewormer class.' },
      { say: 'So this is a daily problem on real farms, not a theory. Every dose you give either slows resistance or speeds it.' },
      {
        say: 'Worked case. Fifty ewes are scored with the FAMACHA card in July. Here are the scores.',
        board: {
          title: 'Worked case: 50 ewes in July',
          lines: [
            'Score 1: 10 · Score 2: 18 · Score 3: 12',
            'Score 4: 7 · Score 5: 3',
            'Treat 4s and 5s: 10 ewes',
            'Treat 3s only if thin, nursing twins or young',
          ],
        },
      },
      { say: 'So ten of the fifty are dewormed, by weight. The other forty are left alone and rechecked in two weeks, when the worm season is at its worst.' },
      {
        solve: {
          title: 'What share gets treated?',
          prompt: 'Of 50 ewes, 7 score 4 and 3 score 5 on FAMACHA. If only the 4s and 5s are treated, what percent of the flock is dewormed?',
          answer: 20,
          unit: '%',
          hints: [
            '7 + 3 = 10 ewes are treated.',
            '10 ÷ 50 = 0.20. Turn it into a percent.',
          ],
          solution: '7 + 3 = 10 treated. 10 ÷ 50 = 20%. The other 80% keep worms that were never exposed to the drug, and that slows resistance.',
        },
      },
      {
        say: 'Those untreated worms are called refugia, a refuge from the drug. They breed with the survivors and keep the population easy to kill.',
        board: {
          title: 'Refugia',
          lines: [
            'Worms not exposed to the dewormer',
            'They dilute the resistant ones',
            'Selective treatment keeps refugia',
            'Treating all, then moving to clean pasture, removes it',
          ],
        },
      },
      { say: 'That last line surprises people. Dose every sheep and move them to a clean field, and the only worms that go along are the resistant survivors.' },
      { say: 'They have the new field to themselves, and in a season or two the pasture is full of their offspring.' },
      {
        check: {
          ask: 'A shepherd guesses weights and gives every ewe the dose for a 120 lb sheep, though many weigh 160. What is the problem?',
          replies: [
            'Nothing; dewormers are dosed by the head',
            'Heavier ewes are underdosed, and that breeds resistance',
            'The light ewes will be poisoned',
            'He should double every dose to be safe',
          ],
          right: 1,
          why: 'An underdose kills only the weakest worms and leaves the tougher ones. Weigh the animals or tape them, and dose by the heaviest in a group or by each one.',
        },
      },
      {
        say: 'Now the test. A fecal egg count reduction test compares egg counts before treatment and about 10 to 14 days after. Your vet picks the timing by drug.',
        board: {
          title: 'The fecal egg count reduction test',
          lines: [
            'Count eggs (epg) the day you treat',
            'Count the same animals 10 to 14 days later',
            'Reduction % = (before − after) ÷ before × 100',
            'Under about 95%: resistance is suspected',
          ],
        },
      },
      {
        lab: {
          title: 'The after count',
          at: 0,
          intro: 'Come to the demonstration table. Two weeks ago these ewes averaged 1,200 eggs per gram. Here is today’s slide from the same ewes.',
          steps: [
            {
              do: 'Count the eggs on the McMaster slide',
              see: 'You count 4 oval eggs in the two chambers. As before, each egg counted stands for 50 eggs per gram.',
            },
            {
              do: 'Work out today’s count',
              ask: 'Four eggs at 50 eggs per gram each. What is the after count?',
              replies: ['54 epg', '200 epg', '400 epg'],
              right: 1,
              why: '4 × 50 = 200 eggs per gram. Now compare it with the 1,200 before treatment.',
            },
            {
              do: 'Compare before and after',
              ask: 'Before 1,200 epg, after 200 epg. Did the dewormer clear at least 95% of the eggs?',
              replies: ['Yes, it worked fully', 'No; it cut eggs by only about 83%', 'The test cannot tell'],
              right: 1,
              why: '(1,200 − 200) ÷ 1,200 = 83%. That is well under 95%, so the worms are likely resistant to this drug, and the vet should know.',
            },
          ],
          record: 'In your own words: what would you tell the farm manager about this dewormer, and what would you ask the vet?',
          after: 'Without this test the farm would keep paying for a drug that half works, and worms would keep winning.',
        },
      },
      {
        solve: {
          title: 'Your own reduction test',
          prompt: 'A goat herd averages 900 eggs per gram before deworming and 45 eggs per gram 14 days later. What is the percent reduction?',
          answer: 95,
          unit: '%',
          hints: [
            'Reduction = (before − after) ÷ before × 100.',
            '(900 − 45) ÷ 900 = 855 ÷ 900 = ?',
          ],
          solution: '(900 − 45) ÷ 900 = 0.95, which is 95%. That is right at the line, so the drug still works here, but the vet will want to watch it.',
        },
      },
      { say: 'When one class fails, vets now often advise giving two classes together, so each kills worms the other misses. That is a vet’s call, not a guess.' },
      { say: 'Pasture helps too: taller grass, rest between grazings, and mixing in cattle, whose worms mostly do not infect sheep and goats.' },
      {
        check: {
          ask: 'Which plan best slows dewormer resistance in a goat herd?',
          replies: [
            'Deworm all goats every month',
            'Deworm all goats and move them to clean pasture',
            'Treat only by FAMACHA and condition, dose by weight, and test with egg counts',
            'Switch to a new drug each week',
          ],
          right: 2,
          why: 'Treating only those that need it keeps refugia, dosing by weight avoids underdosing, and egg counts show whether a drug still works.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does leaving most of a flock untreated help keep a dewormer working?',
          look: ['refugia', 'resistant', 'untreated', 'breed'],
          model: 'The worms in untreated animals were never exposed to the drug, so most are still easy to kill. They breed with the few resistant survivors and dilute them, so resistance builds much more slowly.',
        },
      },
      { pause: PAUSE },
      { say: 'In short: treat who needs it, dose by weight, keep refugia, and test with egg counts so you know a drug still works before you trust it.' },
    ],
    recap: [
      'Treat by FAMACHA score and condition: usually 4s and 5s, and 3s that are thin, young or nursing twins.',
      'Refugia, worms never exposed to the drug, slow resistance. Treating all then moving to clean pasture removes them.',
      'Egg count reduction = (before − after) ÷ before × 100, about 10 to 14 days apart. Under about 95% suggests resistance.',
      'Dose by weight, never by guess. Combinations and pasture changes are planned with the vet.',
    ],
    words: [
      { term: 'refugia', means: 'parasites not exposed to a treatment, which keep the population easy to kill' },
      { term: 'FECRT', means: 'fecal egg count reduction test: egg counts before and after deworming, to see if a drug works' },
      { term: 'eggs per gram (epg)', means: 'worm eggs in one gram of manure' },
      { term: 'dewormer class', means: 'a family of drugs that kill worms the same way; resistance to one often covers the whole class' },
      { term: 'selective treatment', means: 'treating only the animals that need it' },
    ],
    homework: {
      deed: 'Work a reduction test from published numbers',
      how: '1. Find a free extension fact sheet on the fecal egg count reduction test or on FAMACHA (the American Consortium for Small Ruminant Parasite Control has several). 2. Write its steps in your own words. 3. Make up or copy before-and-after egg counts for three animals and work out the reduction for each and for the group. 4. Write two sentences on what you would tell the farmer. Save the page as your proof.',
      link: 'https://www.wormx.info',
    },
  },

  // ═════════════════════════════════════════════ Unit 3 · On the Job
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'ansc301-9',
    title: 'On the job: treatment records and drug rules',
    minutes: 14,
    goals: [
      'Follow the U.S. rules for animal drugs on a farm',
      'Keep treated animals’ milk and meat out of the food supply',
      'Write a treatment record a vet or inspector can trust',
    ],
    steps: [
      {
        say: 'Here is a real kind of job. A dairy had a load of milk test positive for an antibiotic. The manager hires you to make sure it never happens again.',
        board: {
          title: 'ANSC 301 · Lesson 9: Records and drug rules',
          lines: [
            'The case: a milk residue',
            'The rules: vet, prescription, label',
            'Marking treated animals',
            'The treatment record',
          ],
        },
      },
      { say: 'In the U.S. every tanker of milk is tested for common antibiotics before the plant takes it.' },
      { say: 'A positive load is dumped, and the farm whose milk caused it pays for all of it.' },
      { say: 'That can cost the price of a whole tanker of other farms’ milk too. So one cow’s treatment, if it slips, can cost thousands of dollars.' },
      {
        say: 'Start with the rules. They exist to keep drug residues out of food and to keep antibiotics working, for animals and for people.',
        board: {
          title: 'U.S. drug rules on the farm',
          lines: [
            'A vet-client-patient relationship (VCPR) comes first',
            'Medically important antibiotics: prescription only (2023)',
            'In feed: a Veterinary Feed Directive (VFD) from the vet',
            'Off-label use: only on a vet’s written order',
            'Follow the label: dose, route, withdrawal',
          ],
        },
      },
      { say: 'You met the prescription rule in lesson 2. Here is the whole set, as a farm lives with it.' },
      { say: 'A VCPR means your vet knows the farm and the animals well enough to make the call. It is why the vet visits, and why you call before treating.' },
      {
        check: {
          ask: 'A worker wants to give a cow twice the label dose of an antibiotic “because she is big and very sick.” What is the rule?',
          replies: [
            'Fine, if he writes it down',
            'Only on the vet’s written order, with a new withdrawal time from the vet',
            'Fine for dairy cows, not beef',
            'Allowed once a year',
          ],
          right: 1,
          why: 'Any use off the label, a higher dose included, is legal only on the vet’s order. It also changes the withdrawal time, which the vet must set.',
        },
      },
      {
        say: 'Next, mark every treated animal so nobody forgets. Farms use bright leg bands or tail paint. Treated cows are milked last, into a separate bucket.',
        board: {
          title: 'Keeping residues out',
          lines: [
            'Mark treated animals: leg bands, tail paint',
            'Milk them last, into a separate bucket',
            'A board in the parlor: cow, drug, milk OK date',
            'Check the board before every milking',
            'Test her milk before it goes back in the tank, if advised',
          ],
        },
      },
      { say: 'Milk withholding is usually given in hours. Count from the last dose, and count the milkings you will throw away.' },
      {
        solve: {
          title: 'How many milkings are discarded?',
          prompt: 'A cow is milked at 5 AM and 5 PM. Her last dose is given at 7 AM, right after the morning milking, and the milk withholding time is 96 hours. How many milkings must be kept out of the tank?',
          answer: 8,
          unit: 'milkings',
          hints: [
            '96 hours after 7 AM on day 0 is 7 AM on day 4. List the milkings before then.',
            'The first is 5 PM on day 0, the last is 5 AM on day 4: two a day for four days.',
          ],
          solution: 'Withholding ends at 7 AM on day 4. Milkings before then: 5 PM day 0, then 5 AM and 5 PM on days 1 to 3, then 5 AM day 4. That is 8. The 5 PM milking on day 4 may go to the tank.',
          after: 'Write the exact date and time milk may go back on the board, not just “4 days.”',
        },
      },
      {
        lab: {
          title: 'The treatment board',
          at: 2,
          intro: 'Come to the feed bench. Lorne keeps the farm’s treatment board here, and the feed. Help him check both.',
          steps: [
            {
              do: 'Read the treatment board',
              see: 'Cow 418: mastitis, treated 3/14 at 6:30 AM, milk OK 3/18 at 6:30 AM, meat OK 4/11. Cow 502: lame, treated 3/15, no withdrawal for the hoof wrap.',
            },
            {
              do: 'Check the evening of 3/17',
              ask: 'It is the evening milking on 3/17. Where does cow 418’s milk go?',
              replies: ['Into the tank', 'Into the separate bucket, to be discarded', 'Half and half'],
              right: 1,
              why: 'Her milk is not OK until 3/18 at 6:30 AM. Until then every milking goes to the discard bucket, however clean the milk looks.',
            },
            {
              do: 'Read a medicated feed bag',
              see: 'The tag says: “Caution: Federal law restricts medicated feed containing this veterinary feed directive (VFD) drug to use by or on the order of a licensed veterinarian.”',
            },
            {
              do: 'Decide about the bag',
              ask: 'There is no VFD from the vet on file for this feed. Can Lorne feed it?',
              replies: ['Yes, it was already bought', 'No, not without a current VFD from the vet', 'Yes, but only to calves'],
              right: 1,
              why: 'A VFD drug in feed needs the vet’s directive for those animals, and it must be kept on file. Without it, the feed is set aside and the vet is called.',
            },
          ],
          record: 'In your own words: what are the two checks Lorne makes before any milking?',
          after: 'Ten seconds at the board before milking is what keeps a farm out of the residue report.',
        },
      },
      { say: 'The manager’s farm had all of this on paper. What failed was the habit: one night milker never looked at the board.' },
      { say: 'Now the record itself. A good entry answers what an inspector, a vet or a buyer will ask months later. It needs eight things.' },
      {
        say: 'Keep these records for as long as your buyer, your program or your state requires; many programs ask for at least a year, often more.',
        board: {
          title: 'A treatment record holds',
          lines: [
            'Date and time · animal ID',
            'What was wrong (and her temperature)',
            'Drug, lot number, who prescribed it',
            'Dose, route, site · who gave it',
            'Milk and meat withdrawal: the dates they end',
          ],
        },
      },
      {
        code: {
          title: 'Write the treatment record',
          kind: 'write',
          prompt: 'Write the record for this: on 3/14 at 6:30 AM, J. Ruiz gave cow 418 (mastitis, 103.9°F) 10 mL of a drug IM in the neck, as Dr. Lee prescribed. Milk withhold 96 hours; meat withdrawal 28 days.',
          starter: 'Gave the cow some medicine.',
          tests: [
            { name: 'Has a date written as month/day', uses: '\\d{1,2}/\\d{1,2}' },
            { name: 'Names the animal by her number', uses: '(cow|id|tag)\\s*#?\\s*\\d+', flags: 'i' },
            { name: 'Gives the dose in mL', uses: '\\d+\\s*mL', flags: 'i' },
            { name: 'Gives the route', uses: '\\b(IM|SC|intramuscular|subcutaneous)\\b' },
            { name: 'Says when the withdrawal or withholding ends', uses: 'withdraw|withhold', flags: 'i' },
            { name: 'Says who gave it or prescribed it', uses: 'Ruiz|Lee|given by|prescribed', flags: 'i' },
            { name: 'Complete but short (25 to 120 words)', words: [25, 120] },
          ],
          hints: [
            'Go down the board’s list: date and time, animal, problem, drug, dose, route, who, withdrawal.',
            'Work out the end dates: 96 hours after 3/14 6:30 AM is 3/18 6:30 AM; 28 days after 3/14 is 4/11.',
          ],
          solution: 'Date: 3/14, 6:30 AM. Cow 418. Problem: mastitis, temperature 103.9°F. Drug as prescribed by Dr. Lee, lot number from the bottle. Dose: 10 mL, IM in the neck. Given by J. Ruiz. Milk withhold 96 hours, until 3/18 at 6:30 AM. Meat withdrawal 28 days, until 4/11. Leg band on.',
          review: 'Look for every part of a treatment record, and end dates worked out rather than just the number of days.',
          after: 'That entry would satisfy a vet, a milk inspector and a buyer. That is the standard.',
        },
      },
      {
        check: {
          ask: 'Why write the date the withdrawal ENDS, not just “28 days”?',
          replies: [
            'It looks neater',
            'Anyone reading it later sees at once whether the animal is clear',
            'The law forbids writing numbers',
            'Days are counted differently on each farm',
          ],
          right: 1,
          why: 'A night worker or a cattle buyer should not have to do arithmetic. A clear end date prevents the commonest slip.',
        },
      },
      {
        explain: {
          ask: 'In your own words: explain to a new milker why the treatment board matters and what he must do with a banded cow.',
          look: ['residue', 'tank', 'withhold', 'band'],
          model: 'A banded cow has had a drug, and her milk can carry a residue until the withholding time ends. Check the board before milking, milk her last into the separate bucket, and never put her milk in the tank before the date on the board.',
        },
      },
      { pause: PAUSE },
      { say: 'To sum up: vet first, label always, mark the animal, count the withdrawal to a date and time, and write it so anyone can read it.' },
    ],
    recap: [
      'In the U.S., a VCPR comes first; medically important antibiotics need a prescription, and in feed a VFD.',
      'Any off-label use needs the vet’s written order and a withdrawal time from the vet.',
      'Mark treated animals and milk them last into a separate bucket. Count withholding to an exact date and time.',
      'A record holds date, animal, problem, drug and lot, prescriber, dose, route, who gave it, and withdrawal end dates.',
    ],
    words: [
      { term: 'VCPR', means: 'veterinarian-client-patient relationship: a vet who knows the farm well enough to prescribe' },
      { term: 'VFD', means: 'Veterinary Feed Directive: the vet’s order needed to feed certain antibiotics' },
      { term: 'residue', means: 'a drug left in milk or meat above the legal limit' },
      { term: 'extra-label use', means: 'using a drug in a way its label does not say; legal only on a vet’s order' },
      { term: 'milk withholding time', means: 'the hours after a drug when milk must be kept out of the tank' },
    ],
    homework: {
      deed: 'Build a treatment log template in a spreadsheet',
      how: '1. In Google Sheets or Excel, make columns for date and time, animal ID, problem, temperature, drug, lot, prescribed by, dose, route and site, given by, milk OK date, and meat OK date. 2. Add a formula that works out the meat OK date from the treatment date and a withdrawal in days (date + days). 3. Fill in two made-up entries to test it. Save the file as your proof.',
      link: 'https://www.fda.gov/animal-veterinary/development-approval-process/veterinary-feed-directive-vfd',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'ansc301-10',
    title: 'On the job: calling the vet',
    minutes: 13,
    goals: [
      'Know which problems are emergencies and which can wait',
      'Give a vet a clear report in under a minute',
      'Have the animal, the facts and the place ready when the vet arrives',
    ],
    steps: [
      {
        say: 'The case today: six in the morning, a dairy cow that calved last night is down and cannot get up. You are the one who finds her. What now?',
        board: {
          title: 'ANSC 301 · Lesson 10: Calling the vet',
          lines: [
            'What cannot wait',
            'The report, in order',
            'The worked case: a down fresh cow',
            'Ready for the vet',
          ],
        },
      },
      { say: 'Farm workers do not diagnose or treat on their own judgment. Your job is to notice, report well, and do what the vet and the farm’s protocol say.' },
      {
        say: 'Some problems cannot wait for office hours. Call the vet at once for any of these.',
        board: {
          title: 'Call now',
          lines: [
            'Down and cannot rise, or a cow down soon after calving',
            'Calving: about 30 minutes of hard straining, no progress',
            'Bloat: left side swollen high, distress',
            'Heavy bleeding, choking, or trouble breathing',
            'Sudden deaths, or several sick at once',
          ],
        },
      },
      { say: 'Several sudden deaths matter twice. They may be a poison or a fast disease, and a few such diseases must be reported to the state veterinarian.' },
      {
        check: {
          ask: 'Which of these can usually wait for a routine call later today?',
          replies: [
            'A heifer straining hard for 40 minutes with no calf showing',
            'A steer with a swollen left side, kicking at his belly',
            'A cow off her feed a little, bright, normal temperature',
            'Three ewes found dead overnight',
          ],
          right: 2,
          why: 'A bright cow with a normal temperature can be watched and reported in a routine call. Calving trouble, bloat and sudden deaths cannot wait.',
        },
      },
      { say: 'Before you call, take thirty seconds to gather facts. A vet on the phone decides how fast to come, and what to bring, from what you say.' },
      {
        say: 'Give the report in the same order every time. Vets hear dozens of calls. A clear order lets them decide fast.',
        board: {
          title: 'The report, in order',
          lines: [
            '1. Who you are, which farm, a callback number',
            '2. The animal: species, age, sex, stage (fresh, pregnant)',
            '3. The problem and when it started',
            '4. Vitals and what you see',
            '5. What has been done, and what you need',
          ],
        },
      },
      { say: 'Take her pulse while you wait for a callback. Count 10 seconds and multiply by six if she is restless and you cannot hold the count longer.' },
      {
        solve: {
          title: 'A quick pulse',
          prompt: 'You count 14 beats in 10 seconds at the down cow’s tail. What is her pulse per minute? (Adult cattle run about 40 to 80.)',
          answer: 84,
          unit: 'beats a minute',
          hints: [
            'A minute has six 10-second spans.',
            '14 × 6 = ?',
          ],
          solution: '14 × 6 = 84 beats a minute, a little above the normal 40 to 80. Put it in the report with her temperature.',
        },
      },
      { say: 'Now the case. She calved last night. She lies on her chest with her head turned into her flank.' },
      { say: 'Her ears are cold. Her temperature is 100.0°F, a little low for a cow.' },
      { say: 'A cow down within a day or two of calving, cold ears, a low temperature: the classic picture of milk fever, low blood calcium. It is an emergency.' },
      { say: 'The vet, or a worker the vet has trained under the farm’s protocol, gives calcium.' },
      { say: 'Never pour a drench into a cow that cannot swallow well. It can go down into her lungs.' },
      {
        code: {
          title: 'The call, written',
          kind: 'write',
          prompt: 'Write what you would say to the vet, as a text or a phone script, about the down cow. Use the report order: who, the animal, the problem and when, what you see and her vitals, and what you need.',
          starter: 'Hi, a cow is down, please come.',
          tests: [
            { name: 'Says who you are or which farm', uses: 'farm|this is|I am|I’m|I\'m', flags: 'i' },
            { name: 'Describes the animal: fresh, calved, age or number', uses: 'calved|fresh|cow\\s*#?\\d+|years? old', flags: 'i' },
            { name: 'Says when it started', uses: 'last night|this morning|since|hours?|at \\d', flags: 'i' },
            { name: 'Gives a vital sign with its number', uses: '\\d+(\\.\\d)?\\s*(°|degrees|F|beats|bpm)', flags: 'i' },
            { name: 'Says what you need', uses: 'come|need|please|can you', flags: 'i' },
            { name: 'Four to eight sentences', sentences: [4, 8] },
          ],
          hints: [
            'Follow the board: who, the animal, the problem and when, vitals and signs, what you need.',
            'Put her temperature and pulse in with their numbers: 100.0°F and 84 beats a minute.',
          ],
          solution: 'This is Sam at Hill Farm, callback 555-0142. Cow 231, a five-year-old Holstein, calved last night around 10 PM. I found her down at 6 this morning, on her chest with her head in her flank, and she cannot rise. Her ears are cold, her temperature is 100.0°F and her pulse is 84. We have not given anything. Can you come now, or tell us what to do until you get here?',
          review: 'Look for the report order, real numbers for the vitals, the time it started, and a clear request.',
          after: 'A vet can act on that in ten seconds. That is what a good report is for.',
        },
      },
      {
        say: 'While the vet drives, get ready. Keep her calm and propped on her chest, out of the sun or cold, with water near. Clear a path for the truck.',
        board: {
          title: 'Ready for the vet',
          lines: [
            'Keep her on her chest, calm and sheltered',
            'Water close; keep other cows away',
            'Clear a path; warm water and a light ready',
            'Her records at hand: calving date, treatments',
            'Write down what the vet does and says',
          ],
        },
      },
      {
        check: {
          ask: 'The down cow rolls onto her side and starts to bloat. What should you do while you wait?',
          replies: [
            'Leave her; the vet is coming',
            'Help her back onto her chest and prop her there, safely',
            'Drench her with water',
            'Walk her round the yard',
          ],
          right: 1,
          why: 'A cow flat on her side cannot belch gas and may bloat or inhale fluid. Rolling her onto her chest and propping her, with help and keeping clear of her legs, can save her.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does the order of a phone report matter so much to the vet?',
          look: ['order', 'decide', 'vitals', 'quickly'],
          model: 'The vet must decide from my words how urgent it is and what to bring. Giving who and where, the animal, the problem and when, then the vitals, lets the vet decide quickly and not miss anything.',
        },
      },
      { pause: PAUSE },
      { say: 'To sum up: know what cannot wait, gather the facts in thirty seconds, report in order with numbers, and have everything ready.' },
    ],
    recap: [
      'Call at once for a down animal, calving with no progress, bloat, heavy bleeding, breathing trouble or sudden deaths.',
      'Report in order: who and where, the animal, the problem and when, vitals and signs, what was done, what you need.',
      'A cow down soon after calving with cold ears and a low temperature may have milk fever: an emergency.',
      'Keep the animal on her chest, calm and sheltered, and have her records and a clear path ready.',
    ],
    words: [
      { term: 'fresh cow', means: 'a dairy cow that has just calved and begun her milking' },
      { term: 'milk fever', means: 'low blood calcium around calving, which can leave a cow down and cold' },
      { term: 'bloat', means: 'gas trapped in the rumen, swelling the left side; can kill fast' },
      { term: 'signalment', means: 'the basic facts of an animal: species, breed, age, sex and stage' },
      { term: 'protocol', means: 'a written plan from the vet saying what workers do for a given problem' },
    ],
    homework: {
      deed: 'Make a vet-call card for an animal you know',
      how: '1. Pick an animal you live with or care for, with the owner’s say-so. 2. On one card or phone note, write the vet’s number and the nearest emergency clinic’s, the animal’s age, weight and normal resting breaths, and the five-part report order. 3. Look up and write the “call now” signs for that species from a vet or extension page. 4. Keep it by the door or in your phone; a photo of it is your proof.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'ansc301-11',
    title: 'On the job: biosecurity in an outbreak season',
    minutes: 14,
    goals: [
      'Apply a line of separation and an enhanced biosecurity plan',
      'Protect yourself from diseases animals give to people',
      'Audit a farm’s biosecurity and report the score and fixes',
    ],
    steps: [
      {
        say: 'Lesson 3 covered biosecurity in calm times. Today the case is a bad season: bird flu has been found on farms in your county.',
        board: {
          title: 'ANSC 301 · Lesson 11: An outbreak season',
          lines: [
            'The case: H5N1 bird flu nearby',
            'The line of separation',
            'Protecting the people',
            'Auditing a farm and reporting it',
          ],
        },
      },
      { say: 'This is real. Highly pathogenic H5N1 has killed millions of U.S. poultry since 2022, and in March 2024 it was first found in dairy cattle.' },
      { say: 'In cows it spreads mostly through milk and milking equipment, and with cattle moved between herds. Federal and state rules on testing followed.' },
      {
        say: 'Industry and USDA plans, such as the Secure Poultry Supply and Secure Milk Supply plans, ask each farm for an enhanced biosecurity plan.',
        board: {
          title: 'An enhanced biosecurity plan',
          lines: [
            'A map with a line of separation around the animals',
            'One controlled way in, with a log of who crosses',
            'Change boots and clothes at the line',
            'Feed, milk and dead-animal trucks stay outside it',
            'Wild birds and rodents kept out; water and feed covered',
          ],
        },
      },
      { say: 'The line of separation is a real line, often marked on the ground, around where the animals live. Nothing crosses it without being cleaned or changed.' },
      {
        lab: {
          title: 'Drawing the line on the farm model',
          at: 0,
          intro: 'Come to the demonstration table. Dessa has set the farm model for an outbreak season. You will draw the line and route the trucks.',
          steps: [
            {
              do: 'Draw the line of separation',
              see: 'You run a string around the barns and pens, with one gap by the changing room. Dessa marks it “animal area: clean boots and clothes only.”',
            },
            {
              do: 'Route the milk truck',
              ask: 'The milk truck visits many farms each day. Where should it load?',
              replies: ['At the parlor door, inside the line', 'At a pad on the line, with the hose passed out to it', 'Anywhere it can turn'],
              right: 1,
              why: 'The truck stays outside, at a pickup point on the edge. Only the hose crosses, and the driver never walks into the animal area.',
            },
            {
              do: 'Place the dead-animal pickup',
              ask: 'Where should the rendering truck collect dead animals?',
              replies: ['At the farm’s edge, far from the barns', 'Beside the calf pens', 'Inside the main barn'],
              right: 0,
              why: 'Rendering trucks visit farms with sick animals. Carcasses are moved to a spot at the edge so the truck never comes near the herd.',
            },
            {
              do: 'Check the water troughs',
              see: 'One trough sits in the open by a pond where ducks land. Dessa moves the token under cover. Wild birds carry the flu, and their droppings in water bring it in.',
            },
          ],
          record: 'In your own words: list what crosses the line on this farm, and how each one is made safe.',
          after: 'In a bad season, the line is the whole plan. Everything else is a way of guarding it.',
        },
      },
      { say: 'Now the people. Some animal diseases infect humans; they are called zoonoses. A farm worker meets more of them than almost anyone.' },
      {
        say: 'Know the common ones and how they reach you.',
        board: {
          title: 'Zoonoses on the farm',
          lines: [
            'Ringworm: a skin fungus, from calves’ coats',
            'Salmonella, E. coli, Cryptosporidium: from manure',
            'Orf: sores from sheep and goats’ mouths',
            'H5N1 flu: from sick birds and raw milk of sick cows',
            'Pregnant? Stay away from lambing and kidding',
          ],
        },
      },
      { say: 'Lambing and kidding are a special risk in pregnancy. Germs that make ewes abort, like Chlamydia and Toxoplasma, can harm a human pregnancy too.' },
      { say: 'The defenses are plain: wash your hands, glove up for births and sick animals, cover cuts, never drink raw milk. Pasteurizing kills the flu virus.' },
      { say: 'Where H5N1 is near, health agencies advise eye protection, gloves and a fitted respirator around sick animals or raw milk. Follow your state’s advice.' },
      {
        check: {
          ask: 'A worker in the calf barn gets a round, scaly, itchy patch on her arm. What is the likely cause, and what should she do?',
          replies: [
            'Ringworm from the calves; see her doctor and wear sleeves and gloves',
            'Nothing animal-related; ignore it',
            'Milk fever; drink more milk',
            'Bloat; she should rest',
          ],
          right: 0,
          why: 'Ringworm is a fungus calves often carry, and it spreads easily to people. A doctor can treat it, and gloves and sleeves keep it from coming back.',
        },
      },
      {
        say: 'Last, the audit. Farms check their own biosecurity against a checklist, score it, and fix the misses. Your job is often to run it and write it up.',
        board: {
          title: 'The biosecurity audit',
          lines: [
            'Walk the farm with the checklist, item by item',
            'Score = items met ÷ all items × 100',
            'List the misses, riskiest first',
            'Each fix gets a person and a date',
            'Report the score and the top fix in the first two lines',
          ],
        },
      },
      {
        solve: {
          title: 'The audit score',
          prompt: 'A biosecurity checklist has 40 items. The farm meets 34 of them. What is its score as a percent?',
          answer: 85,
          unit: '%',
          hints: [
            'Score = items met ÷ all items × 100.',
            '34 ÷ 40 = 0.85.',
          ],
          solution: '34 ÷ 40 = 0.85, which is 85%. The six misses become the fix list, the riskiest first, each with a person and a date.',
          after: 'The number is for tracking. The fix list is what protects the herd.',
        },
      },
      {
        check: {
          ask: 'Of the six misses, which should be fixed first in a bird flu season?',
          replies: [
            'The office has no visitor coffee',
            'The feed truck drives right up to the barns',
            'A sign is faded',
            'The barn needs painting',
          ],
          right: 1,
          why: 'A truck that visits many farms, inside the line, is a direct door for disease. Fix the risk to the animals first; tidy-ups come last.',
        },
      },
      {
        explain: {
          ask: 'In your own words: write the two sentences you would open your audit report with, giving the score and the most urgent fix.',
          look: ['score', 'percent', 'fix', 'risk'],
          model: 'The farm met 34 of 40 biosecurity items, a score of 85%. The most urgent fix is to stop the feed truck at the line of separation, because it visits many farms and comes right up to the barns.',
        },
      },
      { pause: PAUSE },
      { say: 'To sum up: guard one line, keep trucks and birds outside it, protect the people as well as the animals, and audit, score and fix.' },
    ],
    recap: [
      'H5N1 bird flu has hit U.S. poultry since 2022 and dairy cattle since 2024; enhanced biosecurity plans are the answer.',
      'A line of separation surrounds the animals. Boots and clothes change there; trucks load from outside it.',
      'Zoonoses such as ringworm, Salmonella and orf reach people. Wash, glove up, never drink raw milk, and avoid lambing if pregnant.',
      'Audit with a checklist, score it as a percent, and fix the riskiest misses first, each with a name and a date.',
    ],
    words: [
      { term: 'line of separation', means: 'a marked boundary around the animal area that nothing crosses without cleaning or changing' },
      { term: 'enhanced biosecurity plan', means: 'a farm’s written plan for keeping out a specific dangerous disease' },
      { term: 'zoonosis', means: 'a disease that passes between animals and people' },
      { term: 'H5N1', means: 'a highly pathogenic avian influenza virus, found in U.S. poultry and, since 2024, dairy cattle' },
      { term: 'pasteurization', means: 'heating milk to kill germs, including the flu virus' },
      { term: 'rendering', means: 'the collection and processing of dead animals' },
    ],
    homework: {
      deed: 'Run a biosecurity audit and write the top three fixes',
      how: '1. Download a free biosecurity self-assessment checklist from your state extension service or the Secure Milk Supply or Secure Poultry Supply site. 2. Use it on a farm you may visit with the owner’s permission, a 4-H barn, or a farm model you draw. 3. Score it as a percent. 4. Write the three riskiest misses, each with its fix. Stay outside any animal area you are not invited into. Save the sheet as your proof.',
      link: 'https://securemilksupply.org',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'ansc301-12',
    title: 'On the job: welfare audits and hard decisions',
    minutes: 14,
    goals: [
      'Prepare a farm for a welfare audit and read its findings',
      'Explain why a farm needs a timely euthanasia plan',
      'Know how to speak up when you see an animal abused',
    ],
    steps: [
      {
        say: 'The last case of this unit: a dairy has a welfare evaluation next month, and the manager wants you to help get ready and fix what it finds.',
        board: {
          title: 'ANSC 301 · Lesson 12: Welfare on the job',
          lines: [
            'Welfare programs and audits',
            'What evaluators measure',
            'Timely euthanasia',
            'Speaking up',
          ],
        },
      },
      { say: 'Most milk and meat buyers in the U.S. now require a welfare program on the farms they buy from. Audits are how buyers know it is followed.' },
      {
        say: 'The big programs you will meet: FARM for dairy, the Common Swine Industry Audit for pork, BQA for beef, and labels like Certified Humane.',
        board: {
          title: 'Programs you will meet',
          lines: [
            'National Dairy FARM Program: Animal Care',
            'Common Swine Industry Audit (pork)',
            'Beef Quality Assurance (beef)',
            'Third-party labels: Certified Humane, Global Animal Partnership',
            'Auditors may be certified by PAACO',
          ],
        },
      },
      { say: 'Unit 1 taught the three kinds of measure. Audits use all three: records and training, the barn and its resources, and the animals themselves.' },
      {
        say: 'An evaluator walks the barn and scores a sample of cows. The animal measures carry the most weight.',
        board: {
          title: 'What a dairy evaluator scores',
          lines: [
            'Body condition: the share too thin',
            'Lameness: the share scoring lame',
            'Hock and knee lesions: hair loss, swelling',
            'Hygiene: how dirty legs and udders are',
            'Handling, written protocols, staff training',
          ],
        },
      },
      {
        solve: {
          title: 'Hock lesions in the sample',
          prompt: 'The evaluator scores a sample of 120 cows and finds 18 with swollen or raw hocks. What percent of the sample has hock lesions?',
          answer: 15,
          unit: '%',
          hints: [
            'Divide the cows with lesions by all cows scored.',
            '18 ÷ 120 = 0.15.',
          ],
          solution: '18 ÷ 120 = 0.15, or 15%. If the program’s target is lower, the farm gets a corrective action: a plan to bring the number down by a date.',
        },
      },
      { say: 'Hock lesions usually come from hard or wet stalls, too little bedding, or stalls the wrong size. The fix is in the barn, not in the cow.' },
      {
        check: {
          ask: 'The day before the audit, a worker suggests moving the lame cows to a back barn so the evaluator will not see them. What do you say?',
          replies: [
            'Good idea; it raises the score',
            'No: hiding animals is dishonest, and the farm needs the real numbers to fix them',
            'Only if the lame cows are dry cows',
            'Move half of them',
          ],
          right: 1,
          why: 'An audit only helps if it is honest. Hiding animals can lose the farm its buyer and leaves the cows lame. Show the real herd, then fix it.',
        },
      },
      { say: 'Some findings are not points but lines that cannot be crossed. Willful abuse, like beating, dragging a conscious animal, or poking eyes, is one.' },
      { say: 'In FARM such a finding triggers a mandatory corrective action plan right away, and buyers may stop taking milk until it is fixed.' },
      {
        say: 'Now a hard part of the job: euthanasia, ending an animal’s life humanely when it cannot recover or is suffering. Delay is itself a welfare failure.',
        board: {
          title: 'A timely euthanasia plan',
          lines: [
            'Written criteria: when an animal will not recover',
            'Who decides, and who is trained to do it',
            'Approved methods, from the AVMA guidelines',
            'Confirm death; record it; plan the carcass',
          ],
        },
      },
      { say: 'In the U.S., cattle that cannot walk may not be slaughtered for food. So a down cow that will not recover needs a decision on the farm, not a trip.' },
      { say: 'Only people trained by the vet carry out euthanasia, by methods in the American Veterinary Medical Association’s guidelines. It is never improvised.' },
      {
        say: 'And if you ever see an animal abused, speak up. Most programs require every worker to sign that they will report it.',
        board: {
          title: 'If you see abuse',
          lines: [
            'Stop it if you safely can',
            'Report it at once to your supervisor or the owner',
            'Write down what, when, where and who',
            'If nothing changes: the buyer’s hotline or local authorities',
          ],
        },
      },
      {
        check: {
          ask: 'Why does a farm need a written euthanasia plan rather than deciding case by case?',
          replies: [
            'To save money on feed',
            'So suffering animals are not left waiting while people hesitate',
            'Because vets refuse to come out',
            'It is only for show',
          ],
          right: 1,
          why: 'Hard decisions get put off. Written criteria and trained people mean an animal that cannot recover is not left to suffer for days.',
        },
      },
      {
        code: {
          title: 'A corrective action plan',
          kind: 'write',
          prompt: 'Write a short corrective action plan to the farm manager about the hock lesions (15% of 120 cows). Say the finding, the likely cause, two fixes, who will do them, and when you will rescore.',
          starter: 'Some cows have sore legs. We should do something.',
          tests: [
            { name: 'Gives the finding with its number', uses: '15\\s*%|18 of 120|18 cows', flags: 'i' },
            { name: 'Names a likely cause', uses: 'bedding|stall|wet|hard|mat', flags: 'i' },
            { name: 'Says who will do it', uses: 'will|responsible|assigned', flags: 'i' },
            { name: 'Says when you will check again', uses: 'rescore|re-score|again|by \\w+|weeks?|days?|month', flags: 'i' },
            { name: 'Four to eight sentences', sentences: [4, 8] },
            { name: 'Clear but short (50 to 160 words)', words: [50, 160] },
          ],
          hints: [
            'Lead with the finding and its number, then the cause, then the fixes.',
            'Give each fix a person and a date, and end with when you will score the hocks again.',
          ],
          solution: 'The evaluation found hock lesions on 18 of 120 cows scored, or 15%. The likely cause is thin, wet bedding in the stalls of pens 2 and 3. First, we will add bedding to a depth of at least four inches and top it up daily; Luis will be responsible, starting Monday. Second, Maria will measure the stalls in both pens this week and report any that are too short. I will rescore the same pens in eight weeks and report the new share to you.',
          review: 'Look for the finding with its number, a cause tied to the barn, fixes with a person and a date, and a rescore.',
          after: 'That is a plan an auditor can verify. It names the problem, the fix, the person and the date.',
        },
      },
      {
        note: {
          prompt: 'Write what you would do, step by step, if you saw a coworker kick a down cow, and who you would tell.',
          example: 'Tell him to stop if it is safe. Report to the manager right away. Write down the time, place and what happened. If nothing changes, call the buyer’s hotline.',
        },
      },
      { pause: PAUSE },
      { say: 'To sum up: audits use the animals’ own measures, honesty makes them useful, timely euthanasia is part of welfare, and speaking up is part of the job.' },
    ],
    recap: [
      'Buyers require welfare programs such as FARM, the Common Swine Industry Audit and BQA; audits check them.',
      'Evaluators score animals: thin, lame, hock lesions, hygiene. A high share leads to a corrective action with a person and a date.',
      'Hiding animals defeats the audit. Willful abuse is a line that triggers immediate action.',
      'A written euthanasia plan prevents suffering by delay. Report abuse to a supervisor, and beyond if nothing changes.',
    ],
    words: [
      { term: 'welfare audit', means: 'a check by a trained evaluator that a farm follows a welfare program' },
      { term: 'corrective action plan', means: 'a written plan to fix an audit finding, with who does what and by when' },
      { term: 'hock lesion', means: 'hair loss, a sore or swelling on the hock, usually from hard or wet stalls' },
      { term: 'euthanasia', means: 'ending an animal’s life humanely, by an approved method' },
      { term: 'non-ambulatory', means: 'unable to stand or walk' },
      { term: 'willful abuse', means: 'deliberately harming an animal; a line no program allows' },
    ],
    homework: {
      deed: 'Read a real welfare standard and summarize one measure',
      how: '1. Open the free public standards of one program: the National Dairy FARM Program’s Animal Care reference manual, the Common Swine Industry Audit, or BQA’s guidelines. 2. Pick one animal-based measure it scores. 3. Write half a page: what is measured, how it is scored, what target is set, and what happens when a farm misses it. Save the page as your proof.',
      link: 'https://nationaldairyfarm.com',
    },
  },

  // ═════════════════════════════════════════════ Unit 4 · Your Project
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'ansc301-13',
    title: 'Project: plan a health and welfare plan',
    minutes: 13,
    goals: [
      'Choose real animals you may watch, with the owner’s permission',
      'Write a project brief with clear limits',
      'Set the measures and the schedule for the next two weeks',
    ],
    steps: [
      {
        say: 'For the last four lessons you build one real thing: a written health and welfare plan for animals you can actually see. It is yours to keep.',
        board: {
          title: 'ANSC 301 · Lesson 13: Plan the project',
          lines: [
            'The product: a health and welfare plan',
            'Which animals, and whose',
            'The brief and its limits',
            'Measures and a two-week schedule',
          ],
        },
      },
      { say: 'The plan pulls the whole class together: the daily look, vital signs, body condition, prevention, biosecurity, welfare and the vet call.' },
      {
        say: 'First, the animals. Pick ones you can watch for a few minutes most days for two weeks. Smaller is fine; one dog counts.',
        board: {
          title: 'Good choices',
          lines: [
            'Your own pet, or the family’s',
            'A backyard flock of hens',
            'A 4-H or FFA project animal',
            'A friend’s or neighbor’s animals, with permission',
            'A school or teaching farm that welcomes you',
          ],
        },
      },
      { say: 'If they are not yours, ask the owner first and tell them what you will do: watch, count breaths, keep notes. Nothing more without their say-so.' },
      {
        say: 'Now the limits, and they matter. You are building a plan, not practicing veterinary medicine.',
        board: {
          title: 'The limits of the project',
          lines: [
            'Observe and record; do not diagnose or treat',
            'Vaccines and drugs: questions for the vet, not your orders',
            'Touch only as the owner allows; be safe around animals',
            'A sick animal: tell the owner, who calls the vet',
          ],
        },
      },
      {
        check: {
          ask: 'While watching a neighbor’s goats for your project, you see one with pale eyelids. What do you do?',
          replies: [
            'Deworm her from your own supply',
            'Tell the owner what you saw, and let the owner call the vet',
            'Say nothing; it is not your goat',
            'Post a photo online and ask for a diagnosis',
          ],
          right: 1,
          why: 'You noticed, which is the skill. Treating someone else’s animal is not yours to do. Tell the owner plainly, with what you saw and when.',
        },
      },
      { say: 'Write down too who you will tell, and how, if you see something worrying. Usually that is the owner, by a text the same day.' },
      { say: 'Next, the brief: one page that says what the plan is for. It keeps the project small enough to finish.' },
      {
        say: 'A brief has five parts. Write them in plain words; you will hand this to the owner.',
        board: {
          title: 'The project brief',
          lines: [
            'The animals: species, how many, ages, the owner',
            'The goal: one sentence',
            'What I will measure, and how often',
            'What the plan will contain when finished',
            'The limits: what I will not do',
          ],
        },
      },
      { say: 'Choose measures you can repeat without stressing the animal: a distance check, resting breaths counted from afar, appetite and manure.' },
      { say: 'Add a condition score by eye, or by hand if the owner allows. Skip the thermometer unless the owner does it; it is not needed for a baseline.' },
      {
        check: {
          ask: 'Which of these is the best measure for a two-week baseline on a friend’s dog?',
          replies: [
            'A blood test every day',
            'Resting breaths counted from across the room each evening',
            'A rectal temperature you take three times a day',
            'Weighing him at the vet every morning',
          ],
          right: 1,
          why: 'It is calm, free, repeatable and needs no handling. A good project measure can be taken the same way every day without upsetting the animal.',
        },
      },
      { say: 'Two weeks of daily checks gives a baseline: what normal looks like for these animals. That is worth more than any single number.' },
      {
        solve: {
          title: 'Your time budget',
          prompt: 'You will check 6 hens for 2 minutes each, every day for 14 days. How many minutes is that in all?',
          answer: 168,
          unit: 'minutes',
          hints: [
            'One day: 6 hens × 2 minutes.',
            '12 minutes a day × 14 days = ?',
          ],
          solution: '6 × 2 = 12 minutes a day. 12 × 14 = 168 minutes, under three hours over two weeks. Put it in your calendar now so it happens.',
          after: 'A plan you have time for is a plan you will finish.',
        },
      },
      {
        code: {
          title: 'Write your project brief',
          kind: 'write',
          prompt: 'Write the brief for your project, using the five parts: the animals and owner, the goal, what you will measure and how often, what the finished plan will contain, and your limits.',
          starter: 'I will look at some animals.',
          tests: [
            { name: 'Names the animals and how many', uses: '\\b(one|two|three|four|five|six|\\d+)\\b.*\\b(dog|cat|hen|chicken|goat|sheep|cow|horse|pig|rabbit|animal)s?', flags: 'i' },
            { name: 'States a goal', uses: 'goal|aim|purpose', flags: 'i' },
            { name: 'Says how often you will check', uses: 'daily|every day|each day|times a week|twice', flags: 'i' },
            { name: 'Names a measure', uses: 'breath|condition|appetite|manure|weight|temperature|lame', flags: 'i' },
            { name: 'States a limit', uses: 'not|won’t|will not|only', flags: 'i' },
            { name: 'A full brief (60 to 200 words)', words: [60, 200] },
          ],
          hints: [
            'Go part by part down the board: animals and owner, goal, measures, contents, limits.',
            'Be specific: “six laying hens owned by my aunt,” “daily for 14 days,” “resting breaths counted from the fence.”',
          ],
          solution: 'Animals: six laying hens, about two years old, owned by my aunt, in her backyard coop. Goal: write a health and welfare plan she can use every day. Measures: each day for 14 days I will watch from the fence for two minutes, then note each hen’s activity, appetite, droppings, comb color and resting breaths, and score condition by eye once a week. The finished plan will hold a daily check sheet, a baseline, a prevention calendar to confirm with her vet, biosecurity rules and an emergency card. Limits: I will only observe and record. I will not treat or medicate any hen, and anything worrying goes to my aunt.',
          review: 'Look for real animals and an owner, a one-sentence goal, repeatable measures with a schedule, the plan’s contents, and clear limits.',
          after: 'That brief is your contract with yourself and the owner. Next lesson, you start the checks.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does the project stop at observing and planning, and leave treatment to the owner and the vet?',
          look: ['vet', 'owner', 'license', 'safe'],
          model: 'Diagnosing and treating animals is the vet’s licensed work, and the animals belong to the owner. My job is to notice early and record well, so the owner and the vet can decide. That keeps the animals and me safe.',
        },
      },
      { pause: PAUSE },
      { say: 'For next time: get the owner’s yes, finish the brief, set up your check sheet, and do your first daily check.' },
    ],
    recap: [
      'The project is a written health and welfare plan for real animals you can watch for two weeks.',
      'Get the owner’s permission. Observe and record only; vaccines and drugs are questions for the vet.',
      'The brief has five parts: animals and owner, goal, measures and schedule, the plan’s contents, and limits.',
      'Choose calm, repeatable measures, and budget the time before you start.',
    ],
    words: [
      { term: 'project brief', means: 'a one-page statement of what a project will do, for whom, and within what limits' },
      { term: 'baseline', means: 'what normal looks like for these animals, measured before anything changes' },
      { term: 'scope', means: 'what a project includes and what it leaves out' },
      { term: 'health plan', means: 'a written plan for keeping animals well: checks, prevention, biosecurity and emergencies' },
    ],
    homework: {
      deed: 'Get permission and write your project brief',
      how: '1. Choose your animals and, if they are not yours, ask the owner for permission, telling them you will only watch and record. 2. Write the five-part brief from this lesson. 3. Make a check sheet with a row for each day and columns for your measures. 4. Do your first two-minute check and fill in day 1. Keep the brief and the sheet as your proof.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'ansc301-14',
    title: 'Project: take the baseline and draft the plan',
    minutes: 14,
    goals: [
      'Run a daily check the same way every day',
      'Turn a week of notes into a baseline',
      'Draft the five sections of the plan',
    ],
    steps: [
      {
        say: 'Last time you planned. Now you do the work: the daily check, the baseline, and a first draft of the plan itself.',
        board: {
          title: 'ANSC 301 · Lesson 14: Do the work',
          lines: [
            'The daily check, the same way each day',
            'From notes to a baseline',
            'Drafting the five sections',
          ],
        },
      },
      { say: 'Consistency is the whole trick. Same time of day, same place to stand, same order. Then a change in the animal is not a change in you.' },
      {
        say: 'A daily check takes two minutes an animal. Look first, then count, then write.',
        board: {
          title: 'The daily check',
          lines: [
            '1. From a distance: alert? moving normally? with the group?',
            '2. Eating and drinking; droppings or manure',
            '3. Resting breaths: count 30 seconds, double it',
            '4. Anything new: limp, cough, discharge, wound',
            '5. Write it: date, time, each animal, each measure',
          ],
        },
      },
      {
        lab: {
          title: 'Dessa’s daily sheet',
          at: 1,
          intro: 'Come to the stalls. Dessa will run her morning sheet on the two ewes and the calf. You fill in the sheet as she calls it out.',
          steps: [
            {
              do: 'Stand at the gate for a minute',
              see: 'All three are up. Both ewes eat. The calf drinks from her bucket. Dessa calls: “All bright, all eating.” You tick three boxes.',
            },
            {
              do: 'Count the calf’s resting breaths',
              ask: 'The calf lies down, and you count 17 breaths in 30 seconds. What do you write?',
              replies: ['17 a minute', '34 a minute', '8.5 a minute'],
              right: 1,
              why: '17 × 2 = 34 a minute. A young calf breathes faster than a cow, so the number means most against her own earlier days.',
            },
            {
              do: 'Look at the manure',
              see: 'The calf’s manure is firm and yellow-brown, much better than in lesson 5. Dessa writes “firm” and draws a small arrow up: improving.',
            },
            {
              do: 'Note anything new',
              see: 'One ewe has a small scratch on her ear from the feeder. Dessa notes it with the time, and adds “check feeder edge” to the fix list.',
            },
          ],
          record: 'In your own words: why does Dessa stand at the gate before writing anything down?',
          after: 'Three animals, four minutes, a full row on the sheet. That is what you will do every day for your project.',
        },
      },
      { say: 'After a week, add the numbers up. The average of your resting counts is that animal’s baseline. Note the highest and lowest too.' },
      {
        solve: {
          title: 'A week’s baseline',
          prompt: 'Your dog’s resting breaths on five days were 22, 26, 24, 20 and 28 breaths a minute. What is the average?',
          answer: 24,
          unit: 'breaths a minute',
          hints: [
            'Add the five counts.',
            '22 + 26 + 24 + 20 + 28 = 120. Divide by 5.',
          ],
          solution: 'The total is 120. 120 ÷ 5 = 24 breaths a minute, ranging from 20 to 28. A resting count well above that range on a calm day is worth telling the owner.',
          after: 'Vets often ask owners for exactly this kind of number. You now have one.',
        },
      },
      {
        check: {
          ask: 'One day the count was taken just after the dog chased a ball, and reads 60. What do you do with it?',
          replies: [
            'Average it in like the others',
            'Mark it “after play,” leave it out of the resting baseline, and recount at rest',
            'Panic and call the vet',
            'Delete the whole week',
          ],
          right: 1,
          why: 'A resting baseline needs resting counts. Keep the note, since it is honest, but do not mix it into the average.',
        },
      },
      { say: 'Now draft the plan. It has five sections. Write each one short; you will improve it next lesson.' },
      {
        say: 'Here are the sections, and what goes in each.',
        board: {
          title: 'The plan’s five sections',
          lines: [
            '1. Daily check: your sheet and the baseline',
            '2. Prevention: vaccines, parasites, feet, teeth — for the vet',
            '3. Biosecurity: new animals, visitors, hands, feed and water',
            '4. Welfare: two animal-based measures, checked monthly',
            '5. Emergencies: call-now signs and the vet card',
          ],
        },
      },
      { say: 'Section 2 is written as questions for the vet: “Which vaccines does she need, and when?” “Should we do an egg count?”' },
      { say: 'The owner takes those questions to the next visit, and the vet’s answers go into the plan.' },
      { say: 'Section 3 uses lesson 3 and lesson 11, made small. For hens: new birds kept apart for 30 days, coop boots, feed covered from wild birds.' },
      { say: 'Section 4 uses lesson 4. Pick two measures you can repeat, like a condition score and a lameness or feather check, and how often.' },
      {
        say: 'Section 5 is your vet-call card from lesson 10, with this animal’s own baseline written on it.',
        board: {
          title: 'The emergency card',
          lines: [
            'Vet’s number and the nearest emergency clinic',
            'The animal: species, age, weight',
            'Its baseline: resting breaths, usual appetite',
            'The call-now signs for its species',
            'The five-part report order',
          ],
        },
      },
      {
        check: {
          ask: 'Which line belongs in the plan’s prevention section?',
          replies: [
            'Give the hens an antibiotic every month',
            'Ask the vet which vaccines and parasite checks these hens need, and when',
            'Vaccinate the dog myself next week',
            'Skip prevention; wait for illness',
          ],
          right: 1,
          why: 'Prevention is planned with the vet. Written as questions, it is safe, legal and useful: the owner brings them to the next visit.',
        },
      },
      {
        note: {
          prompt: 'Write one line for each of the plan’s five sections for your own animals: what goes in each.',
          example: 'Daily: 2-minute check, resting breaths, baseline 24. Prevention: ask vet re vaccines, egg count. Biosecurity: new hens apart 30 days. Welfare: monthly feather score. Emergency: card on the coop door.',
        },
      },
      { pause: PAUSE },
      { say: 'For next time: keep the daily checks going, work out your baseline, and write a rough draft of all five sections.' },
    ],
    recap: [
      'Check at the same time, from the same place, in the same order: look, count, write.',
      'A week of resting counts gives a baseline: the average, and the highest and lowest. Leave non-resting counts out.',
      'The plan has five sections: daily check, prevention, biosecurity, welfare and emergencies.',
      'Prevention is written as questions for the vet, never as your own orders for drugs or vaccines.',
    ],
    words: [
      { term: 'daily check sheet', means: 'a table with a row for each day and a column for each measure' },
      { term: 'average', means: 'the total of the readings divided by how many there are' },
      { term: 'range', means: 'the lowest and highest readings' },
      { term: 'draft', means: 'a first version, written to be improved' },
    ],
    homework: {
      deed: 'Log a week of daily checks and draft the five sections',
      how: '1. Do your two-minute check on each animal every day this week, at the same time, and fill in your sheet. 2. Work out each animal’s average resting breaths and its range. 3. Write a rough draft of the five sections: daily check, prevention questions for the vet, biosecurity, welfare and emergencies. Observe only; tell the owner of anything worrying. Keep the sheet and the draft as your proof.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'ansc301-15',
    title: 'Project: check the plan and improve it',
    minutes: 13,
    goals: [
      'Read your two weeks of checks for trends and gaps',
      'Score your plan against a checklist',
      'Ask for a review and use what you hear',
    ],
    steps: [
      {
        say: 'You have a draft and nearly two weeks of checks. Today you test both, the way a herd manager tests a protocol before trusting it.',
        board: {
          title: 'ANSC 301 · Lesson 15: Check and improve',
          lines: [
            'Read the log: trends, outliers, gaps',
            'Score the plan against a checklist',
            'Ask a real person to review it',
            'Revise and keep a change note',
          ],
        },
      },
      { say: 'Start with the log. Lay the days side by side and look for three things: a trend, an outlier, and a gap.' },
      {
        say: 'Each one tells you something different.',
        board: {
          title: 'Reading the log',
          lines: [
            'Trend: a number creeping one way day after day',
            'Outlier: one reading far from the rest; find out why',
            'Gap: days with no entry; why were they missed?',
            'Compare with the species’ normal range too',
          ],
        },
      },
      { say: 'A slow trend is the most useful. Appetite falling a little each day, or resting breaths rising, is often the first sign of trouble. Tell the owner.' },
      { say: 'Gaps are about you, not the animal. If you missed the weekend checks, the plan needs a time that works on weekends, or a second person.' },
      {
        check: {
          ask: 'A hen’s log shows her eating less on each of the last four days, though she looks bright. What is the right step?',
          replies: [
            'Nothing until she looks sick',
            'Tell the owner about the trend today, with the log',
            'Give her a vitamin you bought',
            'Remove her from the flock for good',
          ],
          right: 1,
          why: 'A steady fall in appetite is an early sign, and the log is the evidence. The owner decides whether to call the vet. Your part is to notice and report.',
        },
      },
      { say: 'Next, score the plan itself. A plan can look full and still miss something important. A checklist catches what you overlooked.' },
      {
        say: 'Use these ten items. Score one point for each the plan truly covers.',
        board: {
          title: 'The plan checklist (10 items)',
          lines: [
            'Daily check · baseline and normal range · weekend cover',
            'Vet questions: vaccines, parasites · feet, teeth or beak',
            'New animals apart 30 days · visitors and hand washing',
            'Two welfare measures and how often',
            'Call-now signs · vet and emergency numbers on the card',
          ],
        },
      },
      {
        solve: {
          title: 'Scoring your own plan',
          prompt: 'Your plan covers 7 of the 10 checklist items. What is its score as a percent?',
          answer: 70,
          unit: '%',
          hints: [
            'Items covered ÷ all items × 100.',
            '7 ÷ 10 = 0.7.',
          ],
          solution: '7 ÷ 10 = 0.70, or 70%. The three missing items are your revision list for this week. Aim for all ten before you hand the plan over.',
          after: 'Scoring yourself honestly is exactly what the auditors in lesson 12 do. Now you have done it to your own work.',
        },
      },
      { say: 'Then get a review from a real person. The owner first: is it clear? Could they use it on a busy morning? What would they change?' },
      { say: 'If you can, show it to someone who knows animals: a vet tech, a 4-H leader, an extension agent or a farmer.' },
      { say: 'Ask them for feedback on the plan, not a diagnosis of the animals. That keeps the request fair to them and to the owner.' },
      {
        say: 'Ask good review questions. Open ones get useful answers; “Is it good?” gets “Yes.”',
        board: {
          title: 'Questions that get real feedback',
          lines: [
            'What is missing that you would want?',
            'Which part is hard to follow?',
            'What would you do differently on your farm?',
            'Is anything here unsafe or wrong?',
          ],
        },
      },
      {
        code: {
          title: 'Ask for a review',
          kind: 'write',
          prompt: 'Write a short message to the owner or to someone who knows animals, asking them to review your plan. Say what it is, what you want them to look at, two open questions, and thank them.',
          starter: 'Is my plan good?',
          tests: [
            { name: 'Says what the plan is', uses: 'health|welfare|plan', flags: 'i' },
            { name: 'Asks at least two questions', count: '\\?', min: 2 },
            { name: 'Asks open questions, not just yes or no', uses: '\\b(what|which|how)\\b', flags: 'i' },
            { name: 'Thanks them', uses: 'thank', flags: 'i' },
            { name: 'Four to eight sentences', sentences: [4, 8] },
          ],
          hints: [
            'Start with what the plan is and who it is for, then ask your two questions.',
            'Use the board: “What is missing that you would want?” and “Which part is hard to follow?”',
          ],
          solution: 'Hi Aunt Rose, I have finished a draft of the health and welfare plan for your hens. It has a daily check sheet, questions for your vet, biosecurity rules, two welfare checks and an emergency card. Could you read it this week? What is missing that you would want on a busy morning? Which part is hard to follow? Thank you for letting me watch the flock.',
          review: 'Look for a clear description of the plan, open questions, a specific request, and thanks.',
          after: 'A specific ask with open questions gets real answers. That is a skill you will use in every job.',
        },
      },
      {
        check: {
          ask: 'The owner says the daily sheet has too many columns to use before work. What is the best response?',
          replies: [
            'Explain why every column is needed and keep it',
            'Cut it to the measures that matter most and test it for a few days',
            'Give up on the daily check',
            'Ask a different owner',
          ],
          right: 1,
          why: 'A plan is only useful if it is used. Keep the measures that catch trouble early, drop the rest, and try the shorter sheet before deciding.',
        },
      },
      {
        explain: {
          ask: 'In your own words: what did your log or your review show you, and what will you change in the plan because of it?',
          look: ['log', 'review', 'change', 'because'],
          model: 'The log showed I missed both weekend checks, and the owner said the sheet was too long. I will cut it to five columns and ask her son to do the weekend checks, then try it for a week.',
        },
      },
      { pause: PAUSE },
      { say: 'For next time: fix the misses, make the changes the review asked for, and keep a short change note of what you changed and why.' },
    ],
    recap: [
      'Read the log for trends, outliers and gaps. A slow trend is often the first sign; report it to the owner.',
      'Score the plan against a ten-item checklist, and make the missing items your revision list.',
      'Ask the owner and someone who knows animals for a review, with open questions.',
      'Revise, test the change, and keep a note of what changed and why.',
    ],
    words: [
      { term: 'trend', means: 'a steady change in one direction over several readings' },
      { term: 'outlier', means: 'a reading far from the rest, which needs a reason' },
      { term: 'review', means: 'another person reading your work to find what to improve' },
      { term: 'change note', means: 'a short record of what was changed in a document, and why' },
    ],
    homework: {
      deed: 'Score your plan, get one review, and revise it',
      how: '1. Read your daily log for trends, outliers and gaps, and write two sentences on what you found. 2. Score your plan on the ten-item checklist. 3. Send the review message to the owner or someone who knows animals, and write down their answers. 4. Revise the plan and write a three-line change note. Keep the score, the reply and the change note as your proof.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'ansc301-16',
    title: 'Project: finish the plan, show it, and go on',
    minutes: 12,
    goals: [
      'Finish the plan and hand it to the owner',
      'Describe the project on a résumé and in an interview',
      'Choose your next step in animal health',
    ],
    steps: [
      {
        say: 'This is the last lesson of the class. You finish the plan, hand it over, and learn to talk about it so it helps you get the next job or place.',
        board: {
          title: 'ANSC 301 · Lesson 16: Finish and show',
          lines: [
            'The final plan and its one-page summary',
            'Handing it over',
            'On a résumé and in an interview',
            'What to learn next',
          ],
        },
      },
      { say: 'A finished plan is short enough to use. Put the daily sheet and the emergency card first. They are what the owner will reach for.' },
      {
        say: 'Add a one-page summary on top. Someone who reads only that page should know what the plan does.',
        board: {
          title: 'The one-page summary',
          lines: [
            'The animals and the owner',
            'The baseline: what normal looks like for them',
            'The five sections, a line each',
            'What the review changed',
            'Questions waiting for the vet',
          ],
        },
      },
      { say: 'How much of the daily check did you actually do? Be honest about it. A record kept 13 days of 14 is good work, and saying so builds trust.' },
      {
        solve: {
          title: 'How complete was your log?',
          prompt: 'You planned one daily check for 14 days and did 13 of them. What percent of the planned checks did you complete? (One decimal place.)',
          answer: 92.9,
          tolerance: 0.1,
          unit: '%',
          hints: [
            'Done ÷ planned: 13 ÷ 14.',
            '13 ÷ 14 = 0.9286. Turn it into a percent.',
          ],
          solution: '13 ÷ 14 = 0.929, or 92.9%. Put that number in your summary; it shows the plan is based on real, steady work.',
        },
      },
      { say: 'Hand the plan to the owner in person if you can. Walk through the daily check together once, and show where the emergency card lives.' },
      { say: 'Offer to update it in six months, or when an animal is added. A plan that is never revisited slowly stops matching the animals.' },
      {
        say: 'Now put it to work for you. On a résumé, one line that says what you did, how, and the result, with a number if you have one.',
        board: {
          title: 'On a résumé',
          lines: [
            'Wrote a health and welfare plan for a flock of six hens',
            'Logged 13 of 14 daily checks to set a baseline',
            'Revised it from owner feedback; plan now in daily use',
            'Verbs first: wrote, logged, measured, revised',
          ],
        },
      },
      { say: 'In an interview, tell it as a story: the situation, the task, what you did, and the result. Interviewers call that the STAR method.' },
      {
        check: {
          ask: 'Which résumé line is strongest?',
          replies: [
            'Interested in animals and their health',
            'Responsible and hard-working',
            'Wrote a daily health check for 6 hens; logged 13 of 14 checks; adopted by the owner',
            'Took ANSC 301',
          ],
          right: 2,
          why: 'It says what you did, shows a number, and ends with a result. The others are claims anyone can make.',
        },
      },
      {
        say: 'And what next? Animal health has many doors, and this class is a step toward each of them.',
        board: {
          title: 'Next steps in animal health',
          lines: [
            'BQA certification: free or low-cost, online',
            'Vet assistant work, or a vet tech degree and the VTNE exam',
            'Pre-vet: the science classes for veterinary school',
            'Herd technician, auditor or extension work',
            '4-H, FFA and farm volunteering for hands-on hours',
          ],
        },
      },
      { say: 'In the U.S., a veterinary technician usually studies in an AVMA-accredited program and passes the Veterinary Technician National Exam, the VTNE.' },
      { say: 'Veterinary school asks for strong science grades and many hours with animals and vets.' },
      { say: 'A project like this one is good evidence of both interest and follow-through.' },
      {
        code: {
          title: 'Your résumé line and your story',
          kind: 'write',
          prompt: 'Write one résumé line for your project, then a short interview answer in the STAR order: the situation, your task, what you did, and the result.',
          starter: 'I like animals.',
          tests: [
            { name: 'Uses an action verb', uses: '\\b(wrote|built|logged|measured|designed|created|revised|tracked)\\b', flags: 'i' },
            { name: 'Includes a number', uses: '\\d' },
            { name: 'Gives a result', uses: 'result|now|uses?d?|adopted|changed|helped', flags: 'i' },
            { name: 'Mentions the owner or the animals', uses: 'owner|hens?|dogs?|goats?|sheep|cows?|horses?|animals?', flags: 'i' },
            { name: 'Four to eight sentences', sentences: [4, 8] },
            { name: 'Full but short (50 to 160 words)', words: [50, 160] },
          ],
          hints: [
            'Résumé line first: a verb, what you made, a number, and the result.',
            'Then the story: “My aunt keeps six hens (situation). I wanted a daily health plan she could use (task). I logged … (action). Now she … (result).”',
          ],
          solution: 'Wrote and tested a health and welfare plan for 6 backyard hens, logging 13 of 14 daily checks to set a baseline. In an interview I would say this. My aunt keeps six hens and had no routine for spotting illness early. My task was to build a plan she could use every day. I watched the flock every day for two weeks, set a baseline, wrote vet questions and biosecurity rules, and revised the plan after her review. As a result she now uses the daily sheet each morning.',
          review: 'Look for an action verb, a number, a clear result, and the STAR order in the story.',
          after: 'That is a real story with real numbers. Practice saying it aloud until it takes under a minute.',
        },
      },
      {
        check: {
          ask: 'Six months after you hand over the plan, two goats are added to the hens. What should happen to the plan?',
          replies: [
            'Nothing; it was finished',
            'Update it: the goats need their own checks, vet questions and a quarantine first',
            'Throw it away and start over from nothing',
            'Use the hen rules for the goats',
          ],
          right: 1,
          why: 'New animals bring new risks and needs. The plan is updated: quarantine first, then goat measures, goat vet questions and a new emergency card.',
        },
      },
      {
        note: {
          prompt: 'Write which next step in animal health you want to take, and the first thing you will do toward it this month.',
          example: 'I want to work as a vet assistant. This month I will finish BQA online and ask the local clinic about volunteering on Saturdays.',
        },
      },
      { pause: PAUSE },
      { say: 'That is the class. Look early, prevent first, guard the doors, measure welfare by the animals, and write it down. Well done.' },
    ],
    recap: [
      'A finished plan puts the daily sheet and emergency card first, with a one-page summary on top.',
      'Hand it over in person, walk through it once, and offer to update it when animals change.',
      'On a résumé: an action verb, what you made, a number, and the result. In an interview, tell it in STAR order.',
      'Next steps: BQA certification, vet assistant or vet tech training and the VTNE, pre-vet, and hands-on hours.',
    ],
    words: [
      { term: 'one-page summary', means: 'a single page that tells what a longer document says and does' },
      { term: 'STAR method', means: 'telling a work story as situation, task, action and result' },
      { term: 'VTNE', means: 'the Veterinary Technician National Exam, taken to become a credentialed vet tech in the U.S.' },
      { term: 'AVMA', means: 'the American Veterinary Medical Association, which accredits vet tech programs and writes veterinary guidelines' },
      { term: 'portfolio', means: 'a collection of your finished work to show employers or schools' },
    ],
    homework: {
      deed: 'Finish the plan, hand it over, and write your résumé line',
      how: '1. Put the final plan together: one-page summary, daily sheet, prevention questions for the vet, biosecurity, welfare checks and the emergency card. 2. Hand it to the owner and walk through the daily check once. 3. Add your résumé line to your résumé and practice the STAR story aloud, under a minute. 4. Write down your next step and its first action. Keep the plan, a photo of the handover or the owner’s reply, and your résumé line as your proof.',
      link: 'https://www.avma.org/education/center-for-veterinary-accreditation-cva',
    },
  },
];

export const EXAM = [
  {
    ask: 'Which of these is usually the earliest sign that a cow is getting sick?',
    replies: ['She is off her feed or standing apart', 'She lies down at night', 'She chews her cud when resting', 'She drinks after eating'],
    right: 0,
    why: 'A change from her usual behavior, especially appetite, shows trouble early. The other three are normal.',
  },
  {
    ask: 'You count 13 flank breaths in 30 seconds on a resting cow. What is her breathing rate, and is it normal (10 to 30)?',
    replies: ['13 a minute, normal', '26 a minute, too fast', '26 a minute, normal', '6.5 a minute, too slow'],
    right: 2,
    why: 'Double a 30-second count: 13 × 2 = 26 breaths a minute, which lies within the normal 10 to 30 for resting cattle.',
  },
  {
    ask: 'A cow’s pulse is counted at 20 beats in 15 seconds. What is it per minute?',
    replies: ['20', '60', '35', '80'],
    right: 3,
    why: '20 × 4 = 80 beats per minute, at the top of the usual range for cattle.',
  },
  {
    ask: 'A beef cow is thin, with ribs and backbone easy to see. Which body condition score fits best, and why does it matter at calving?',
    replies: [
      'About 3; she may be slow to return to heat',
      'About 5; she is ideal',
      'About 8; she is fat',
      'About 9; she is at risk of calving trouble',
    ],
    right: 0,
    why: 'Thin cows score 1 to 3. A cow that calves thin takes longer to rebreed, so a score of 5 or more at calving is the goal.',
  },
  {
    ask: 'Why is a vaccine bottle that froze overnight discarded rather than used?',
    replies: [
      'Frozen vaccine gets too strong',
      'Freezing can destroy the vaccine, so the shot may protect nothing',
      'Cold vaccine hurts the animal',
      'It has to be diluted',
    ],
    right: 1,
    why: 'Freezing or overheating can kill the vaccine’s effect. You would think the herd was protected and it would not be.',
  },
  {
    ask: 'A flock manager dewormed every sheep every month for years, and now the dewormer barely works. What explains it?',
    replies: ['The sheep became immune to the drug', 'The drug expired', 'The worms that survived each dose passed on resistance', 'The pasture got wetter'],
    right: 2,
    why: 'Each treatment lets the toughest worms survive, and they breed. Treating only the animals that need it slows resistance.',
  },
  {
    ask: 'A calf pen has 80 calves. 8 get scours and 2 die. What is the morbidity?',
    replies: ['2.5%', '10%', '25%', '90%'],
    right: 1,
    why: 'Morbidity is sick ÷ all at risk: 8 ÷ 80 = 10%. Mortality here is 2 ÷ 80 = 2.5%, and case fatality is 2 ÷ 8 = 25%.',
  },
  {
    ask: 'A farm wants to keep disease out. Which step addresses the biggest risk door?',
    replies: ['Quarantining new animals for about 30 days', 'Spraying the barn roof', 'Adding more feed bunks', 'Buying a bigger truck'],
    right: 0,
    why: 'New animals are the commonest way disease arrives, and they can carry germs while looking healthy. Quarantine is the key step.',
  },
  {
    ask: 'Why do you scrub a pen before using disinfectant on it?',
    replies: [
      'Scrubbing alone kills every germ, so disinfectant is optional',
      'Scrubbing makes the pen dry faster',
      'The label requires a brush',
      'Disinfectants do not work through manure and dirt',
    ],
    right: 3,
    why: 'Organic matter shields germs and uses up the disinfectant. Cleaning first lets it reach the surface.',
  },
  {
    ask: 'A barn meets every resource target (space, feeders, bedding) but half the cows are lame. What should a welfare assessor conclude?',
    replies: ['Welfare is good, since the resources are right', 'The cows are faking it', 'Welfare is poor, and the animal-based measures should guide action', 'Lameness is not a welfare issue'],
    right: 2,
    why: 'Animal-based measures show outcomes. Good resources do not guarantee good welfare, so half the herd lame calls for action.',
  },
  {
    ask: 'A 50 kg calf with scours is judged 8% dehydrated. About how much fluid has she lost?',
    replies: ['0.4 liters', '4 liters', '8 liters', '40 liters'],
    right: 1,
    why: 'Fluid lost ≈ body weight × share dehydrated: 50 × 0.08 = 4 kg, about 4 liters, on top of her normal milk.',
  },
  {
    ask: 'Why should body condition be scored with the hands, not only by eye?',
    replies: [
      'Hands are faster',
      'The eye sees fat better than the hand',
      'Scores by eye are not allowed',
      'A thick coat or fleece can hide the bones and make a thin animal look fatter',
    ],
    right: 3,
    why: 'Hair and wool hide the spine and ribs. Feeling the loin and ribs gives the true score, often a whole score lower than it looked.',
  },
  {
    ask: 'Under Beef Quality Assurance, where should most cattle injections be given, and why?',
    replies: [
      'In the neck, so scars do not damage the valuable cuts of meat',
      'In the rump, where the muscle is biggest',
      'In the tail, where it hurts least',
      'Anywhere, as long as the needle is clean',
    ],
    right: 0,
    why: 'Shots leave scars in muscle. Giving them in the neck keeps those scars out of the high-value cuts in the hip and loin.',
  },
  {
    ask: 'Egg counts fall from 1,000 to 300 eggs per gram two weeks after deworming. What does the reduction test suggest?',
    replies: [
      'The drug worked fully',
      'The test was done too late',
      'A 70% reduction, well under about 95%, so resistance is suspected',
      'The animals need a double dose every week',
    ],
    right: 2,
    why: '(1,000 − 300) ÷ 1,000 = 70%. Under about 95% suggests the worms are resistant, so the vet should review the drug choice.',
  },
  {
    ask: 'Why do flocks leave most animals untreated when they deworm by FAMACHA score?',
    replies: [
      'To save the cost of the drug and nothing else',
      'To keep refugia: worms never exposed to the drug, which slow resistance',
      'Because untreated sheep grow faster',
      'Because the card only works on some sheep',
    ],
    right: 1,
    why: 'Untreated animals keep worms that are still easy to kill. They breed with the resistant survivors and slow the spread of resistance.',
  },
  {
    ask: 'A cow gets her last dose at 7 AM, after the morning milking. She is milked at 5 AM and 5 PM, and the milk withholding is 72 hours. How many milkings must be kept out of the tank?',
    replies: ['3', '12', '72', '6'],
    right: 3,
    why: 'Withholding ends at 7 AM three days later. Before that: 5 PM, two full days of 5 AM and 5 PM, then 5 AM, which is 6 milkings. Write the time her milk is OK on the board.',
  },
  {
    ask: 'In the U.S., a farm wants to give an antibiotic at a higher dose than the label says. What is required?',
    replies: [
      'A written order from the vet within a vet-client-patient relationship',
      'Nothing, if the animal is very sick',
      'Permission from the feed store',
      'Only a note in the treatment log',
    ],
    right: 0,
    why: 'Any use off the label, a higher dose included, is legal only on a vet’s order, and the vet sets the new withdrawal time.',
  },
  {
    ask: 'A dairy cow that calved last night is down, with cold ears and a low temperature. What does this most likely point to, and what do you do?',
    replies: [
      'Bloat; walk her round the yard',
      'Ringworm; wash your hands',
      'Milk fever; call the vet now and keep her on her chest',
      'Normal tiredness; check her tomorrow',
    ],
    right: 2,
    why: 'A cow down soon after calving with cold ears and a low temperature fits milk fever, low blood calcium. It is an emergency; prop her on her chest and call.',
  },
  {
    ask: 'During a bird flu season, where should the milk truck load on a farm with a line of separation?',
    replies: [
      'At the parlor door, inside the line',
      'Beside the calf barn',
      'Inside the main barn, out of the weather',
      'At a pickup point on the line, with only the hose crossing',
    ],
    right: 3,
    why: 'Trucks visit many farms. They stay outside the line at a pickup point, the driver never enters the animal area, and only the hose crosses.',
  },
  {
    ask: 'A welfare evaluator finds 24 of 160 cows lame. A worker proposes hiding the lame cows next time. What is the right response?',
    replies: [
      'Hide them; the score will improve',
      'Show the real herd: 15% are lame, so write a corrective action plan with people and dates',
      'Sell the lame cows before the audit',
      'Ask the evaluator to skip lameness',
    ],
    right: 1,
    why: '24 ÷ 160 = 15%. An audit helps only if it is honest; the fix is a plan with who does what by when, and a rescore.',
  },
];
