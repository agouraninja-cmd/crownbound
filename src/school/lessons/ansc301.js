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
];
