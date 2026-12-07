// HORT 201 — Greenhouse & Nursery Production. Professor Lucia Valdivieso, the Potting Gallery
// (the Glasshouse, Greenmantle). Greenhouse structures and their light, heat and air; growing
// media, water and fertilizer; bedding plants, pots and the nursery calendar; planning and
// selling a crop. Its stations: 0 the demonstration table (a model glasshouse, the pour-through
// pots, the seedling trays, the calendar cards), 1 the grafting bench, 2 the mist bed.
// The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'hort201-1',
    title: 'Greenhouse structures: light, heat and ventilation',
    minutes: 13,
    goals: [
      'Compare the main greenhouse types and coverings',
      'Estimate how much heat a greenhouse loses on a cold night',
      'Explain how vents, fans and shade keep a house from cooking',
    ],
    steps: [
      {
        say: "Welcome to the Potting Gallery. I'm Professor Valdivieso. Mind the benches. Everything up here is growing, and it all has opinions.",
        board: {
          title: 'HORT 201 · Lesson 1: Greenhouse structures',
          lines: [
            'A greenhouse traps light and holds heat',
            'Types and coverings: what each costs and saves',
            'Heat loss: how many BTU an hour leave',
            'Ventilation: getting the heat out again',
          ],
        },
      },
      { say: 'I ran a nursery for twenty years. A greenhouse has one job: make a small patch of weather that suits a plant, whatever the real weather does.' },
      {
        say: 'Four shapes cover most of what you will see. Which one fits depends on money, climate and what you grow.',
        board: {
          title: 'Four common structures',
          lines: [
            'Hoop house (high tunnel): film over bent pipe, cheapest',
            'Gable (A-frame): straight walls, peaked roof, one house',
            'Gutter-connected: many bays joined, share heat and staff',
            'Venlo: glass in narrow panels, tall, for big growers',
          ],
        },
      },
      { say: 'A hoop house is often unheated or barely heated. It stretches the season by weeks, and one is where many small growers start.' },
      {
        say: 'Then the covering. It sets how much light gets in and how fast heat leaks out. The leak rate is the U-value.',
        board: {
          title: 'Coverings and U-values',
          lines: [
            'U = BTU lost per hour, per ft² of cover, per °F of difference',
            'Single polyethylene film: U about 1.2',
            'Single glass: U about 1.1',
            'Double poly (air-inflated): U about 0.7',
            'Twin-wall polycarbonate: U about 0.6',
          ],
        },
      },
      { say: 'Double poly is two sheets with a little blower keeping air between them. That air layer is the insulation. Cheap, and it saves a lot of fuel.' },
      {
        check: {
          ask: 'A new grower has little money and wants to start tomatoes in March in a cold climate. What is the sensible first structure?',
          replies: ['A Venlo glasshouse with computer control', 'A hoop house with double-layer poly', 'A single-layer poly shed, never heated'],
          right: 1,
          why: 'Double poly in a hoop house is cheap to build and cheap to heat. A Venlo costs far more than a start-up can carry, and single poly leaks heat badly.',
        },
      },
      {
        say: 'Now the number that decides your fuel bill. Heat loss equals U, times covered surface area, times the temperature difference.',
        board: {
          title: 'Heat loss on a cold night',
          lines: [
            'Q = U × A × ΔT   (BTU per hour)',
            'A = area of the cover, in ft²',
            'ΔT = inside temperature − outside temperature',
            'Glass, A 1,000 ft², U 1.1, 70°F in and 40°F out:',
            'Q = 1.1 × 1,000 × 30 = 33,000 BTU/hr',
          ],
        },
      },
      { say: 'Change any one number and the loss follows it. Colder night, bigger house, thinner cover: more heat gone. A heater must at least match that loss.' },
      {
        solve: {
          title: 'Heating a double-poly house',
          prompt: 'A double-poly house has 2,400 ft² of cover (U 0.7). You want 65°F inside on a night when it is 15°F outside. How many BTU an hour does it lose?',
          answer: 84000,
          unit: 'BTU/hr',
          accept: ['84,000', '84000 BTU'],
          hints: [
            'ΔT is inside minus outside: 65 − 15 = 50°F.',
            'Q = 0.7 × 2,400 × 50. Do 0.7 × 2,400 = 1,680 first, then multiply by 50.',
          ],
          solution: 'ΔT = 65 − 15 = 50°F. Q = U × A × ΔT = 0.7 × 2,400 × 50 = 84,000 BTU per hour. A heater must put out at least that, plus a margin.',
          after: 'Swap in single poly, U 1.2, and the loss jumps to 144,000. That is why double poly pays for its blower.',
        },
      },
      { say: 'Light matters as much as heat. In the northern U.S. a single house usually runs east to west, so its long south side catches the low winter sun.' },
      { say: 'Cooling is the other half. Hot air rises, so growers vent at the ridge and let cooler air in low. Air then moves through without any power.' },
      {
        say: "When wind alone can't cope, fans pull air through, and shade cloth turns part of the sun away. Both cost light or power, so use only what you need.",
        board: {
          title: 'Keeping a house from cooking',
          lines: [
            'Ridge vent + side vents: hot out high, cool in low',
            'Exhaust fans: about one full air change a minute in summer',
            'Shade cloth: blocks a share of the sun',
            'Evaporative pad: water evaporating cools incoming air',
            'Finn checks vents every single morning',
          ],
        },
      },
      {
        check: {
          ask: 'On a hot sunny day the ridge vent is open but the side vents are shut, and the house is still cooking. What is the best next move?',
          replies: ['Close the ridge vent to hold in cool air', 'Open the side vents so cool air can come in low', 'Water the floor and shut everything'],
          right: 1,
          why: 'Air that leaves at the ridge must be replaced from somewhere. Opening the low vents lets cool air flow in, and the hot air rises out.',
        },
      },
      {
        lab: {
          title: 'Model glasshouse: heat, vents and dew',
          at: 0,
          intro: 'Come to the demonstration table. Finn built a little glasshouse with one thermometer low and one at the ridge. We will see what a house does.',
          steps: [
            {
              do: 'Set it in the sun, all vents shut',
              see: 'Ten minutes later both thermometers are well above the room. The one at the ridge reads several degrees higher than the one near the bench.',
            },
            {
              do: 'Open only the ridge vent',
              see: 'The ridge reading eases down a little. Air can leave, but it has little way to come in, so the model is still warm.',
            },
            {
              do: 'Open the side vents too',
              ask: 'Both thermometers fall fast. Why does opening the side vents as well help so much?',
              replies: ['Cool air enters low while hot air leaves high, so air keeps flowing', 'The side vents add more glass to hold the cold', 'Side vents make the sunlight weaker inside'],
              right: 0,
              why: 'Hot air rises out of the ridge and cool air is drawn in low. That steady flow carries heat away with no fan. It is called natural ventilation.',
            },
            {
              do: 'Slide the shade cloth over the roof',
              see: 'Both readings drop another few degrees. The cloth turns back part of the sun, and the plants below get less light too, so growers use no more than they must.',
            },
            {
              do: 'Shut it all and let it cool overnight',
              ask: 'By morning the covering is beaded with water. What should Finn do at dusk to cut this?',
              replies: ['Heat a little and vent a little to push out the moist air', 'Water the benches heavily', 'Close everything as tightly as possible'],
              right: 0,
              why: 'Warm air holds moisture that condenses on cold covers, and drips on leaves start gray mold. A little heat plus a vent opening swaps moist air for drier air.',
            },
          ],
          record: 'In your own words: what are the three jobs a greenhouse has to do, and which one worries you most on a sunny day?',
          after: 'That is the daily rhythm of a glasshouse: heat on cold nights, air on bright days, and dry leaves at night.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does double-layer poly save fuel compared with a single layer?',
          look: ['air', 'insulation', 'U-value', 'heat'],
          model: 'The trapped layer of air between the two sheets slows heat leaving, so the U-value is lower, about 0.7 instead of 1.2. Less heat is lost per hour at the same temperature difference, so less fuel is burned.',
        },
      },
      { pause: PAUSE },
      { say: 'So a greenhouse comes down to three numbers and a rhythm: light in, heat held, air moved. Next time we fill these benches.' },
    ],
    recap: [
      'Hoop houses are cheapest; gable and gutter-connected houses cost more and are easier to run at scale.',
      'Heat loss in BTU an hour is U × area × the temperature difference. Double poly (U about 0.7) beats single poly (about 1.2).',
      'Ridge and side vents move air by natural ventilation. Fans and shade cloth help when that is not enough.',
      'Moist air condensing at night lets mold start. Warm and vent a little at dusk to keep leaves dry.',
    ],
    words: [
      { term: 'hoop house', means: 'a cheap greenhouse of plastic film stretched over bent pipe; also called a high tunnel' },
      { term: 'U-value', means: 'how fast a covering leaks heat: BTU per hour, per square foot, per degree of difference' },
      { term: 'BTU', means: 'British thermal unit; a measure of heat. A heater is rated in BTU per hour' },
      { term: 'natural ventilation', means: 'cooling by opening vents so hot air rises out and cool air flows in' },
      { term: 'shade cloth', means: 'woven fabric over a house that blocks a share of the sun' },
      { term: 'condensation', means: 'water that forms when moist air touches a cold surface, such as a cold roof at night' },
    ],
    homework: {
      deed: 'Estimate the heat loss of a real structure',
      how: 'Pick a greenhouse, cold frame or shed you could imagine growing in (a photo online works). Estimate its covered area in square feet, choose a U-value from today\'s board, pick a cold night where you live, and work out Q = U × A × ΔT. Write the number and what size heater it would need.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'hort201-2',
    title: 'Growing media, water and fertilizer',
    minutes: 13,
    goals: [
      'Explain why potted plants grow in a soilless mix and not in garden soil',
      'Name what each part of a mix does',
      'Work out fertilizer parts per million from ounces and percent nitrogen',
    ],
    steps: [
      {
        say: "Look in the bin by my bench: peat, perlite, bark. Last time we made a house. Today we feed what grows in it.",
        board: {
          title: 'HORT 201 · Lesson 2: Media, water, fertilizer',
          lines: [
            'A pot is a tiny world with no help from below',
            'What goes in a mix, and what each part does',
            'pH and EC: two numbers to keep in range',
            'Fertilizer: percent, ounces, parts per million',
          ],
        },
      },
      { say: 'Roots need oxygen as well as water. That is the whole story of growing media: hold water, but never drown the roots.' },
      { say: 'Fill a pot with garden soil and it works for a week. Then it packs down, water pools, and the roots suffocate. A pot needs a different recipe.' },
      {
        say: 'Here is why. In a pot, water gathers at the bottom and stays, however well it drains. A shallow pot has proportionally more of that soggy layer.',
        board: {
          title: 'The soggy layer at the bottom',
          lines: [
            'Water sits at the bottom of every pot: a perched water table',
            'Its height depends on the mix, not the pot',
            'So a short pot is wetter overall than a tall one',
            'The fix is a mix with big pores: air even after watering',
          ],
        },
      },
      {
        say: 'A soilless mix is built from parts, each with a job. You choose the parts and blend them by volume.',
        board: {
          title: 'What goes in a mix',
          lines: [
            'Peat moss or coir: holds water and nutrients, light',
            'Perlite: popped volcanic glass, white, adds air',
            'Vermiculite: expanded mineral, holds water and nutrients',
            'Pine bark: coarse, adds air, lasts longer',
            'Example: 2 parts peat : 1 perlite : 1 vermiculite',
          ],
        },
      },
      { say: 'A good mix holds water for the roots and still keeps air in its pores. Think roughly 10 to 30 percent of its volume as air, even right after watering.' },
      {
        check: {
          ask: 'A grower mixes pure peat, and in the pot it stays soggy and the plants yellow. What should she change?',
          replies: ['Add more peat to hold more water', 'Add perlite or bark to open the pores', 'Water twice as often to flush it'],
          right: 1,
          why: 'Fine peat alone keeps too much water and too little air. Perlite or bark adds big pores for air. More water makes soggy worse.',
        },
      },
      { say: 'Two numbers come next. pH tells how acidic the mix is. For most soilless mixes the target is roughly 5.5 to 6.2, where nutrients are most available.' },
      { say: 'EC, electrical conductivity, measures dissolved salts. Too high burns roots; too low and plants starve. Growers test water that drains from the pot.' },
      { say: 'Peat is quite acidic, so mix makers add ground limestone to bring a mix into the right pH range.' },
      { say: 'Water is a hidden ingredient. Well water high in bicarbonate slowly raises a mix\'s pH, so growers test their water and sometimes inject acid.' },
      {
        say: 'Fertilizer labels give three numbers: N-P-K, the percent by weight of nitrogen, phosphate and potash. A 20-10-20 is 20 percent nitrogen.',
        board: {
          title: 'Fertilizer in parts per million (ppm)',
          lines: [
            '20-10-20 means 20% N, 10% P₂O₅, 20% K₂O',
            '1 oz in 100 gal gives about 75 ppm of a 100% nutrient',
            'ppm of N = oz per 100 gal × %N × 75',
            'Example: 5 oz × 0.20 × 75 = 75 ppm N',
            'Bedding plants: often 100 to 200 ppm N each watering',
          ],
        },
      },
      { say: 'The 75 is only unit conversion: 28.35 grams in 378.5 liters is about 75 milligrams per liter. Check the arithmetic yourself.' },
      {
        solve: {
          title: 'How much fertilizer for 200 ppm?',
          prompt: 'You feed a bedding crop 200 ppm nitrogen from a 20-10-20 fertilizer. How many ounces go in each 100 gallons of water?',
          answer: 13.3,
          tolerance: 0.3,
          unit: 'oz',
          accept: ['13.33', '13 1/3'],
          hints: [
            'Rearrange the formula: oz = ppm ÷ (%N as a decimal × 75).',
            '0.20 × 75 = 15. Now 200 ÷ 15.',
          ],
          solution: 'ppm = oz × %N × 75, so oz = 200 ÷ (0.20 × 75) = 200 ÷ 15 = 13.3 ounces per 100 gallons.',
          after: 'Half that, 6.7 oz, gives 100 ppm. Growers adjust the dose to the crop and the stage.',
        },
      },
      {
        check: {
          ask: 'You mix 10 oz of 20-10-20 into 100 gallons. What ppm of nitrogen is that?',
          replies: ['75 ppm', '150 ppm', '200 ppm', '750 ppm'],
          right: 1,
          why: '10 × 0.20 × 75 = 150 ppm N. If you forgot the percent and got 750, check: 20 percent is 0.20, not 20.',
        },
      },
      {
        lab: {
          title: 'Pour-through: what is in the pot?',
          at: 0,
          intro: 'Come to the demonstration table. Two pots, one liter of water, and two meters. Watch the pots, then read the numbers.',
          steps: [
            {
              do: 'Pour a liter into the garden-soil pot',
              see: 'The water pools on top and drains slowly, minutes later. The soil beneath the surface is dense and still wet.',
            },
            {
              do: 'Pour a liter into the soilless-mix pot',
              see: 'The water sinks in at once and runs out the bottom within seconds. Squeezed, the mix holds a little water and springs back.',
            },
            {
              do: 'Catch the leachate and read pH',
              ask: 'The meter reads pH 7.4. The target is about 5.5 to 6.2. What is the likely cause?',
              replies: ['Alkaline irrigation water raised the pH over time', 'The perlite is too white', 'The pot is too deep'],
              right: 0,
              why: 'Bicarbonate in the water slowly pushes pH up. The fix is to test the water\'s alkalinity and acidify it or change the fertilizer.',
            },
            {
              do: 'Read the EC of the leachate',
              ask: 'The EC reads far above Finn\'s chart. What do you do?',
              replies: ['Leach with clear water and cut back the fertilizer', 'Add more fertilizer to balance it', 'Do nothing; salt is harmless'],
              right: 0,
              why: 'High EC means salts have built up and can burn roots. Flush with clean water until some drains, then feed at a lower rate.',
            },
          ],
          record: 'In your own words: what did the soilless mix do better than garden soil, and which meter would you check first on a new crop?',
          after: 'That pour-through is how nurseries check a crop without pulling plants out of the pots.',
        },
      },
      {
        note: {
          prompt: 'Write the recipe for a mix you would use for 4-inch pots, with the parts and one sentence on why each is there.',
          example: 'Two parts peat for water, one perlite for air, one vermiculite for nutrients.',
        },
      },
      { pause: PAUSE },
      { say: 'Remember: water thoroughly, let a little drain through, then wait. Little sips every day keep the top wet and the roots shallow.' },
    ],
    recap: [
      'A pot holds a soggy layer at the bottom, so a mix needs big pores: peat or coir for water, perlite or bark for air.',
      'Keep soilless mix near pH 5.5 to 6.2 and watch EC (dissolved salts) with a pour-through test.',
      'N-P-K are percents by weight. ppm of N = oz per 100 gal × %N × 75.',
      'Water well until a little leaches out, then wait, rather than sipping daily.',
    ],
    words: [
      { term: 'soilless mix', means: 'a potting blend of peat or coir, perlite, vermiculite and bark, with no field soil' },
      { term: 'perched water table', means: 'the saturated layer that sits at the bottom of every pot' },
      { term: 'perlite', means: 'popped volcanic glass that adds air to a mix' },
      { term: 'pH', means: 'how acid or alkaline something is; soilless mix wants about 5.5 to 6.2' },
      { term: 'EC', means: 'electrical conductivity; a reading of how much dissolved salt is in the water or the mix' },
      { term: 'ppm', means: 'parts per million; how strong a fertilizer solution is, in milligrams per liter' },
      { term: 'N-P-K', means: 'the three numbers on a fertilizer: percent nitrogen, phosphate and potash' },
    ],
    homework: {
      deed: 'Test drainage in two pots with different mixes',
      how: 'Fill one pot with garden soil and one with a bagged potting mix (any houseplant pot with a drain hole). Pour a cup of water into each and time how long until water runs out the bottom. Write down both times and which one looks soggy after an hour.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'hort201-3',
    title: 'Bedding plants, pots and the nursery calendar',
    minutes: 13,
    goals: [
      'Read a crop schedule backward from the sale date',
      'Diagnose three common seedling problems',
      'Explain why some crops are timed by the length of the night',
    ],
    steps: [
      {
        say: "Spring is the nursery's one big day: everyone wants flowers at the same moment. So today is about timing.",
        board: {
          title: 'HORT 201 · Lesson 3: Bedding plants and the calendar',
          lines: [
            'Pots and plugs: what the crop grows in',
            'The four stages of a plug crop',
            'Work backward from the sale date',
            'A year: spring, summer, fall, Christmas',
          ],
        },
      },
      { say: 'Everything in a nursery runs on a deadline. A flat of petunias in June is worth a fraction of the same flat in May.' },
      { say: 'Bedding plants are annuals bought in spring and set out: petunias, marigolds, impatiens, pansies, tomatoes. Most come in a pot or a cell pack.' },
      {
        say: 'Growers rarely sow straight into the final pot. They start seed in a plug tray, a tray of tiny cells, then transplant when roots fill the cell.',
        board: {
          title: 'Containers you will see',
          lines: [
            'Plug tray: many small cells (72, 128, 288 …), the start',
            'Cell pack: 4 or 6 plants, quick to finish',
            '4-inch pot: a stronger single plant',
            'Hanging basket: slow, high price',
          ],
        },
      },
      {
        say: 'A plug crop moves through four stages. Seed sowing is its own class, Plant Propagation. Here we care about the schedule.',
        board: {
          title: 'The four plug stages',
          lines: [
            'Stage 1: seed to root and stem; warm and constantly moist',
            'Stage 2: first leaves out; less water, light feed starts',
            'Stage 3: true leaves grow; steady feed, good light',
            'Stage 4: toning; cooler, drier, ready to move',
          ],
        },
      },
      {
        check: {
          ask: 'Plug seedlings in the tray are leaning, thin and pale. The tray sits in a warm, dim room. What is the likely cause?',
          replies: ['Too little light and too much warmth', 'Too much light and cold', 'Not enough peat in the mix'],
          right: 0,
          why: 'Stretched, pale seedlings are classic low light plus warm nights. Give more light, cooler nights, and more room between trays.',
        },
      },
      {
        say: 'Now the trick every grower uses: start at the sale date and count backward. Add up how long each stage takes.',
        board: {
          title: 'Backward from the sale date',
          lines: [
            'Example crop sheet (yours will differ):',
            'Plug 6 weeks · finish in a 4.5-inch pot 5 weeks',
            'Sell in week 19. Transplant: 19 − 5 = week 14',
            'Sow: 14 − 6 = week 8',
            'Add a few days of cushion for slow batches',
          ],
        },
      },
      { say: 'Each cultivar has its own sheet from the seed company. The method never changes: start at the sale, subtract finishing, subtract the plug stage.' },
      {
        lab: {
          title: 'Reading the seedling trays',
          at: 0,
          intro: 'Come over to the demonstration table. Three trays are laid out under the lamp. Finn says each one is trying to tell you something.',
          steps: [
            {
              do: 'Look at tray A',
              see: 'The stems are tall and thin and all lean toward the window. Leaves are small and pale. The tray sat in a warm room away from the light.',
            },
            {
              do: 'Choose the cure for tray A',
              ask: 'Which change helps tray A?',
              replies: ['More light, closer and longer, and cooler nights', 'More fertilizer, twice as strong', 'More water, every day'],
              right: 0,
              why: 'Leggy growth is a search for light. More light and cooler nights give short, sturdy plants. Extra fertilizer only makes them lankier.',
            },
            {
              do: 'Look at tray B',
              see: 'Several seedlings have fallen over at the soil line. The stems are pinched, thin and brown there. The mix is soggy and cold.',
            },
            {
              do: 'Name the problem',
              ask: 'What is tray B suffering?',
              replies: ['Damping-off, a disease of wet, cold seedlings', 'Too much sun', 'Too little fertilizer'],
              right: 0,
              why: 'Damping-off is caused by soil fungi and water molds that thrive in wet, cold, crowded conditions. Use clean trays, fresh mix, less water, and air movement.',
            },
            {
              do: 'Harden off tray C',
              see: 'You set the healthy tray outside in shade for two hours the first day. Each day it stays longer and gets a little more sun. A tray skipped that and its leaf edges bleached white.',
            },
          ],
          record: 'In your own words: what are two things you would check first when a flat of seedlings looks wrong?',
          after: 'Reading a tray is half of nursery work. Most problems show up in how the plants stand.',
        },
      },
      {
        say: 'Spring is only one season. A year-round nursery overlaps crops so benches keep earning.',
        board: {
          title: 'A nursery year',
          lines: [
            'Winter: sow plugs, start spring crops in the heated house',
            'Spring: finish and sell bedding plants, hanging baskets',
            'Summer: start fall crops, mums and poinsettia cuttings',
            'Fall: sell mums and pansies; poinsettias color up',
            'Winter: sell poinsettias, then begin again',
          ],
        },
      },
      { say: 'Some plants flower by the length of the night. Chrysanthemums and poinsettias are short-day plants: they bloom when nights get long enough.' },
      { say: 'In summer growers hold them in long days, then cover them with blackout cloth to fake long nights. That is how a mum blooms right on the sale date.' },
      {
        check: {
          ask: 'A grower wants chrysanthemums in bloom for a September sale, but the plants keep growing leaves. What does she do?',
          replies: ['Give them 12 more hours of light', 'Cover them with blackout cloth at night to make the nights long', 'Feed them double nitrogen'],
          right: 1,
          why: 'Short-day plants set flowers when nights are long enough. Blackout cloth shortens the day and starts flowering when the grower wants it.',
        },
      },
      { say: 'Poinsettias work the same way. Left alone they flower as autumn nights lengthen, which is why they are ready for December.' },
      { say: 'Count your losses before you start. If 5 percent of plugs die, you must sow extra. The math follows.' },
      {
        solve: {
          title: 'How many plugs to sow?',
          prompt: 'You want to sell 1,200 finished pots. You expect to lose 5 percent along the way. How many plugs must you start? Round up.',
          answer: 1264,
          tolerance: 2,
          unit: 'plugs',
          accept: ['1,264', '1263', '1265'],
          hints: [
            'You need 95 percent of the plugs to survive. 1,200 is 95 percent of what number?',
            'Divide 1,200 by 0.95, then round up to a whole plug.',
          ],
          solution: 'Survivors = starts × 0.95. So starts = 1,200 ÷ 0.95 = 1,263.2. Round up to 1,264 plugs.',
          after: 'Multiplying 1,200 by 1.05 gives 1,260, close but short. Divide by the survival rate.',
        },
      },
      {
        note: {
          prompt: 'Pick a plant you would sell. Write its sale week, then count backward to when you would sow it. Use the example crop sheet if you want.',
          example: 'Marigolds in a cell pack, sale week 19, finishing 4 weeks, plug 5 weeks: sow week 10.',
        },
      },
      { pause: PAUSE },
      { say: 'Backward from the sale date, with room for loss. If you remember one habit from today, make it that one.' },
    ],
    recap: [
      'Plugs start the crop; cell packs, pots and baskets finish it. Plug stages 1 to 4 move from warm and wet to cooler and drier.',
      'Schedule backward: sale week, minus finishing time, minus plug time, equals the sowing week.',
      'Tall pale seedlings need light; seedlings fallen at the soil line have damping-off; harden off before selling or planting out.',
      'Mums and poinsettias are short-day plants. Blackout cloth makes the nights long when the grower wants them.',
    ],
    words: [
      { term: 'plug', means: 'a small seedling grown in a tiny cell of a tray, ready to transplant' },
      { term: 'damping-off', means: 'a disease that kills seedlings at the soil line in wet, cold conditions' },
      { term: 'harden off', means: 'to expose seedlings to outdoor conditions gradually before planting out' },
      { term: 'photoperiod', means: 'the length of day and night as plants sense it' },
      { term: 'short-day plant', means: 'a plant that flowers when nights are long, such as chrysanthemum or poinsettia' },
      { term: 'finishing', means: 'growing a plant on in its final container until it is ready to sell' },
    ],
    homework: {
      deed: 'Plan a crop backward from a sale date',
      how: 'Choose a plant you could grow and a sale date (say, Mother\'s Day). Look up its days to flower on a seed company\'s page. Subtract that from the sale date to find your sowing date, add a week of cushion, and put the date on your calendar.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'hort201-4',
    title: 'Production planning and plant sales',
    minutes: 13,
    goals: [
      'Fit crops into bench space and count how many pots fit',
      'Price a pot from its cost and a target margin',
      'Explain why shrink and records decide whether a nursery makes money',
    ],
    steps: [
      {
        say: "Last lesson was timing. Today it is space and money. A bench is like an apartment: every week it sits empty, it still costs rent.",
        board: {
          title: 'HORT 201 · Lesson 4: Planning and sales',
          lines: [
            'Know who will buy, then plan what to grow',
            'Bench space: how many pots fit',
            'Cost, price, margin and markup',
            'Shrink, records and next year',
          ],
        },
      },
      { say: 'Start with the customer. Do they walk in, buy wholesale for a garden center, shop a farmers market? Each wants different plants and different sizes.' },
      { say: 'A small nursery does better with three to five crops grown well than twenty grown badly. Pick what sells and what shares the same climate.' },
      {
        say: 'Now space. Count the pots a bench holds from how far apart they sit. Pots start tight and are moved wider as plants grow.',
        board: {
          title: 'Pots per bench',
          lines: [
            'Pots per ft² = 144 ÷ (spacing in inches)²',
            '4-inch pots pot-tight: 144 ÷ 16 = 9 per ft²',
            '6-inch spacing on center: 144 ÷ 36 = 4 per ft²',
            'Bench 4 ft × 20 ft = 80 ft²; 80 × 4 = 320 pots',
          ],
        },
      },
      {
        check: {
          ask: 'A bench is 4 ft by 20 ft. Pots will sit 8 inches apart, center to center. How many pots fit?',
          replies: ['120', '180', '320', '480'],
          right: 1,
          why: 'Each pot takes 8 × 8 = 64 square inches. 144 ÷ 64 = 2.25 pots per ft². 80 ft² × 2.25 = 180. Forgetting to square the spacing gives far too many pots.',
        },
      },
      {
        say: 'Next, costs. Direct costs go into each pot. Overhead is everything that keeps the nursery running but is not in one pot.',
        board: {
          title: 'What a pot costs',
          lines: [
            'Direct: plug or seed, pot, mix, fertilizer, tag, labor',
            'Overhead: heat, water, power, building, insurance',
            'Spread overhead over every pot you expect to sell',
            'Add direct and overhead: that is the cost per pot',
          ],
        },
      },
      {
        say: 'Then price. Two words get mixed up all the time: margin and markup. They are not the same.',
        board: {
          title: 'Margin vs markup',
          lines: [
            'Margin = (price − cost) ÷ price',
            'Markup = (price − cost) ÷ cost',
            'Price from margin: price = cost ÷ (1 − margin)',
            'Cost $1.20, 50% margin: price = 1.20 ÷ 0.50 = $2.40',
            'Cost $1.20, 50% markup: price = 1.20 × 1.5 = $1.80',
          ],
        },
      },
      {
        solve: {
          title: 'Price a pot for a 40 percent margin',
          prompt: 'One finished pot costs you $1.10 in all. You want a 40 percent margin. What price do you charge, to the nearest cent?',
          answer: 1.83,
          tolerance: 0.02,
          unit: 'dollars',
          accept: ['$1.83', '1.83', '1.84'],
          hints: [
            'Price = cost ÷ (1 − margin). What is 1 − 0.40?',
            '1.10 ÷ 0.60. Round to the nearest cent.',
          ],
          solution: 'Price = 1.10 ÷ (1 − 0.40) = 1.10 ÷ 0.60 = $1.83. A 40 percent markup would give $1.54, a lower price and a thinner margin.',
          after: 'Many beginners underprice by using markup when they meant margin.',
        },
      },
      { say: 'Hidden costs are the usual trap. Heat in a cold March is real money, and a grower who forgets it will charge too little for the whole year.' },
      { say: 'Shrink is the plants you grew and did not sell. They cost the same as the winners, but bring nothing.' },
      {
        check: {
          ask: 'You grow 1,000 pots at $1.20 each and sell 850 at $2.40. What is your profit before overhead?',
          replies: ['$840', '$1,020', '$1,200', '$2,040'],
          right: 0,
          why: 'Revenue 850 × $2.40 = $2,040. Cost is for all 1,000 pots: $1,200. Profit = $840. $1,020 forgets that you paid for the 150 you did not sell.',
        },
      },
      { say: 'Selling is part of growing. A tidy bench, clear signs and a plant in its first flush of color sell faster than a better plant that looks tired.' },
      { say: 'A good price on the last week beats a compost pile. Mark down unsold plants, move them, and write down what happened for next year.' },
      { say: 'Plants sell on color and condition. Put them out when the first flowers open, with a clean label: name, light needs, mature size and hardiness zone.' },
      {
        lab: {
          title: 'Laying out the spring benches',
          at: 0,
          intro: 'Come to the demonstration table. Marisol has cards for four crops and a chalk grid for the benches. Plan the weeks.',
          steps: [
            {
              do: 'Sort the cards by lead time',
              see: 'Hanging baskets take the longest, then 4-inch pots, then cell packs. The slowest crop goes in first, because it has the most weeks to fill.',
            },
            {
              do: 'Place the baskets first',
              ask: 'Why do you give the baskets space before the quick crops?',
              replies: ['They need the longest and earliest start', 'They are the cheapest', 'They never need water'],
              right: 0,
              why: 'The longest crop sets the calendar. Schedule it first, then fit the faster crops around it.',
            },
            {
              do: 'Count week 20 on the chalk grid',
              see: 'By week 20 the spring bedding is nearly gone and half the benches are empty. Rent keeps running.',
            },
            {
              do: 'Choose what fills the empty bench',
              ask: 'The spring crop sells out in week 21. What keeps the benches earning?',
              replies: ['Start the fall crop, such as chrysanthemums', 'Leave them empty until next spring', 'Sow more petunias for the same buyers'],
              right: 0,
              why: 'Overlapping a fall crop uses the same benches again. Petunias will not sell after the spring rush, and an empty bench still costs money.',
            },
          ],
          record: 'In your own words: how does a bench earn money twice a year, and what could go wrong with that plan?',
          after: 'Growers call that a turn: a bench that grows two crops a year. Planning is what makes the second one possible.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does a nursery keep a record of every crop, with sowing dates, losses and sales?',
          look: ['next year', 'schedule', 'losses', 'price'],
          model: 'Records show what grew well, how many plants were lost, and what sold at what price. Next year you plan from your own numbers instead of guessing, so you sow the right amount and price correctly.',
        },
      },
      { pause: PAUSE },
      { say: 'Finn will tell you: write it down. A nursery run from memory runs out of memory the first busy April.' },
    ],
    recap: [
      'Pick a few crops that sell and fit your structure; grow them well.',
      'Pots per square foot = 144 ÷ (spacing in inches)². Count bench space before you sow.',
      'Price from margin: price = cost ÷ (1 − margin). Markup gives a lower price for the same percent.',
      'Shrink costs the same as winners. Plan the calendar so benches earn twice, and keep records.',
    ],
    words: [
      { term: 'margin', means: 'the share of the price that is profit: (price − cost) ÷ price' },
      { term: 'markup', means: 'profit as a share of cost: (price − cost) ÷ cost' },
      { term: 'shrink', means: 'plants grown but never sold, whose cost is lost' },
      { term: 'overhead', means: 'costs of running the nursery that are not in one pot, such as heat and the building' },
      { term: 'turn', means: 'one full crop on a bench; two turns a year means the bench is used twice' },
      { term: 'pot-tight', means: 'pots set edge to edge, the closest spacing, used early in a crop' },
    ],
    homework: {
      deed: 'Price one plant with a real cost list',
      how: 'Pick any plant you could sell. List what one finished pot costs: plug or seed, pot, mix, fertilizer, label and an honest guess at labor. Add them up, choose a 40 percent margin, work out the price with cost ÷ 0.60, and compare it with a local garden center price.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'hort201-5',
    title: 'Sizing a heater and costing a cold night',
    minutes: 13,
    goals: [
      'Add up the cover of a real house, surface by surface',
      'Size a heater from its output, with a margin for leaks',
      'Turn a night of heating into gallons of fuel',
    ],
    steps: [
      {
        say: "Welcome back. In unit one you met Q = U × A × ΔT on tidy numbers. Today the house is real, and the numbers are messy.",
        board: {
          title: 'HORT 201 · Lesson 5: Sizing a heater',
          lines: [
            'Add up every surface of the cover',
            'Pick a design night and a safety margin',
            'Size the heater by what it delivers',
            'Turn BTU into gallons of fuel',
            'Check your work before you trust it',
          ],
        },
      },
      { say: 'A real house has sidewalls, end walls and a roof. Forget one surface and your heater comes up short on the coldest night.' },
      {
        say: 'Here is a gable house, 20 feet wide and 48 long, with sidewalls 6 feet high. Each side of the roof slopes 11.7 feet from eave to ridge.',
        board: {
          title: 'Adding up the cover',
          lines: [
            'Sidewalls: 2 × 48 × 6 = 576 ft²',
            'Each end: 20 × 6 box + 60 triangle = 180; two = 360 ft²',
            'Roof: 2 sides × 11.7 × 48 = 1,123 ft²',
            'Total cover: 576 + 360 + 1,123 = 2,059 ft²',
          ],
        },
      },
      { say: 'Now the temperature. You do not size a heater for the coldest night in history. Growers pick a design night, one that comes in most winters.' },
      { say: 'Your state extension service or the National Weather Service can tell you typical winter lows. Choose that, then decide what the plants need inside.' },
      { say: 'Add a margin. Doors leak, vents wear, and wind pulls heat out through every gap. A common rule of thumb adds about ten to twenty percent.' },
      {
        say: 'Put it together for the gable house: double poly, U 0.7, 62°F wanted inside on a 10°F night.',
        board: {
          title: 'Worked case: the gable house',
          lines: [
            'ΔT = 62 − 10 = 52°F',
            'Q = 0.7 × 2,059 × 52 = about 74,900 BTU/hr',
            'Add 15% for leaks: 74,900 × 1.15 = about 86,200',
            'Heater OUTPUT must be at least 86,200 BTU/hr',
          ],
        },
      },
      { say: 'Heater labels list two numbers. Input is the fuel the burner uses. Output is the heat that actually reaches the house. You size by output.' },
      {
        check: {
          ask: 'A heater label says 100,000 BTU input and 80 percent efficient. How much heat does it deliver?',
          replies: ['80,000 BTU/hr', '100,000 BTU/hr', '125,000 BTU/hr'],
          right: 0,
          why: 'Output is input times efficiency: 100,000 × 0.80 = 80,000 BTU an hour. Dividing by 0.80 gives 125,000, which is a different question.',
        },
      },
      { say: 'The usual slips are small ones. People subtract in the wrong order, leave out the end walls, or size for an average night instead of a cold one.' },
      {
        solve: {
          title: 'Cover of a bigger gable house',
          prompt: 'A gable house is 24 ft wide and 60 ft long. Sidewalls are 6 ft high, the ridge stands 5.5 ft above the sidewall tops, and each roof side slopes 13.2 ft from eave to ridge. What is the total cover area, counting sides, ends and roof?',
          answer: 2724,
          tolerance: 15,
          unit: 'ft²',
          accept: ['2,724', '2724 ft2'],
          hints: [
            'Sidewalls: 2 × 60 × 6. Roof: 2 × 13.2 × 60.',
            'Each end is a 24 × 6 box plus a triangle: ½ × 24 × 5.5. Count two ends.',
          ],
          solution: 'Sidewalls 2 × 60 × 6 = 720. Ends: box 144 + triangle 66 = 210 each, 420 in all. Roof 2 × 13.2 × 60 = 1,584. Total = 720 + 420 + 1,584 = 2,724 ft².',
        },
      },
      {
        solve: {
          title: 'Heater output for that house',
          prompt: 'Use the 2,724 ft² house in double poly (U 0.7). You want 60°F inside on a 20°F night, plus a 15 percent margin. What heater output do you need, in BTU an hour? Round to the nearest hundred.',
          answer: 87700,
          tolerance: 400,
          unit: 'BTU/hr',
          accept: ['87,700', '87700 BTU'],
          hints: [
            'ΔT = 60 − 20 = 40°F. Q = 0.7 × 2,724 × 40.',
            'That is about 76,270. Multiply by 1.15 for the margin.',
          ],
          solution: 'Q = 0.7 × 2,724 × 40 = 76,272 BTU/hr. With 15 percent for leaks: 76,272 × 1.15 = 87,713, about 87,700 BTU an hour of output.',
        },
      },
      {
        say: 'Now what it costs. Propane carries about 91,500 BTU a gallon. A heater wastes some of that up the vent, so divide by its efficiency first.',
        board: {
          title: 'From heat to fuel',
          lines: [
            'Fuel BTU = heat delivered ÷ efficiency',
            'Gallons = fuel BTU ÷ 91,500 (propane)',
            '600,000 BTU delivered, 80% efficient:',
            '600,000 ÷ 0.80 = 750,000 fuel BTU',
            '750,000 ÷ 91,500 = about 8.2 gallons',
          ],
        },
      },
      {
        say: 'A safety word. Burning fuel needs fresh air and a vent. A poor burn makes carbon monoxide, which hurts people, and ethylene, which hurts plants.',
      },
      { say: 'Only a licensed gas fitter installs or services a gas heater, and a carbon monoxide detector belongs wherever people work near one.' },
      {
        solve: {
          title: 'A cold night of propane',
          prompt: 'That house needs 87,700 BTU an hour of heat for a 10-hour cold stretch. The heater is 80 percent efficient and propane carries 91,500 BTU a gallon. About how many gallons does the night take?',
          answer: 12,
          tolerance: 0.3,
          unit: 'gallons',
          accept: ['12.0', '11.98'],
          hints: [
            'Heat delivered over the night: 87,700 × 10 = 877,000 BTU.',
            'Divide by 0.80 for the fuel BTU, then by 91,500.',
          ],
          solution: 'Delivered: 87,700 × 10 = 877,000 BTU. Fuel: 877,000 ÷ 0.80 = 1,096,250 BTU. Gallons: 1,096,250 ÷ 91,500 = about 12.0.',
          after: 'Real nights are rarely that cold for ten hours, so this is a ceiling. Still, it shows why insulation matters.',
        },
      },
      {
        check: {
          ask: 'Most winters bottom out near 5°F, but one night in forty years hit −25°F. How should a small grower size the heater?',
          replies: ['For −25°F, always', 'For about 5°F plus a margin, with a backup plan for the rare night', 'For the average winter temperature'],
          right: 1,
          why: 'A design night is one that comes most winters. Sizing for the freak night wastes money every year; sizing for the average leaves you short in January. Keep a plan for the rare night.',
        },
      },
      {
        lab: {
          title: 'Model glasshouse: layers and gaps',
          at: 0,
          intro: 'Come to the demonstration table. Finn warmed the model house with a small lamp. We will see what each fix saves.',
          steps: [
            {
              do: 'Time the single-layer model cooling',
              see: 'With the lamp off, the inside temperature falls 12°F in twenty minutes in a cool room.',
            },
            {
              do: 'Add the second layer with an air gap',
              ask: 'Now it falls 8°F in twenty minutes. By about what share did the loss shrink?',
              replies: ['About 33 percent', 'About 67 percent', 'About 4 percent'],
              right: 0,
              why: 'The drop went from 12 to 8, so it fell by 4. Four out of twelve is one third, about 33 percent. That is why double poly pays.',
            },
            {
              do: 'Tape the door gap shut',
              see: 'The drop shrinks again, to 7°F. A thin gap you can slide a card through leaks like a small open vent.',
            },
            {
              do: 'Pull the night curtain across',
              ask: 'Now only 5°F. A grower asks the curtain maker for one more number. Which?',
              replies: ['The energy saving the maker rates for the curtain', 'The curtain\'s color', 'The weight of the curtain'],
              right: 0,
              why: 'Makers rate energy curtains by the share of night heat loss they cut, often a quarter or more depending on the material. Ask for the figure and the test behind it.',
            },
          ],
          record: 'In your own words: which fix would you do first in a real house, and why?',
          after: 'Layers, tight gaps and a night curtain: the cheapest BTU is the one you never burn.',
        },
      },
      {
        note: {
          prompt: 'Write a four-line heat sheet for one house: its surfaces, U, the temperature difference and the margin you chose.',
          example: 'Cover 2,059 ft², U 0.7, ΔT 52, margin 15 percent: 86,200 BTU/hr.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Next time we do the same for the benches: mixes by the cubic foot and fertilizer you can make and check.' },
    ],
    recap: [
      'Add every surface (sidewalls, ends, roof) before you multiply. A missed wall means a heater that is too small.',
      'Size a heater by its output, for a design night, with about ten to twenty percent extra for leaks.',
      'Gallons of propane = heat delivered ÷ efficiency ÷ 91,500. Layers, tight gaps and curtains cut the bill.',
      'Fuel burners need fresh air and a vent. Only a licensed fitter works on gas lines.',
    ],
    words: [
      { term: 'design night', means: 'a cold night that comes most winters, used to size a heater instead of the worst night ever' },
      { term: 'output', means: 'the heat a heater actually delivers, its input times its efficiency' },
      { term: 'infiltration', means: 'cold air leaking in through gaps, which adds to heat loss' },
      { term: 'energy curtain', means: 'a fabric drawn across a house at night to hold heat in' },
      { term: 'safety margin', means: 'extra capacity added on purpose for leaks and surprises' },
    ],
    homework: {
      deed: 'Size a heater for a greenhouse kit you find online',
      how: '1. Find a hobby greenhouse kit online with its dimensions and cover type. 2. Add up its walls, ends and roof in square feet. 3. Look up your area\'s typical winter low at weather.gov and pick a target inside temperature. 4. Work out Q = U × A × ΔT and add 15 percent. 5. Compare your number with the heater the seller suggests and write one line on whether it matches.',
      link: 'https://www.weather.gov',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'hort201-6',
    title: 'Batch mixes, stock solutions and injectors',
    minutes: 13,
    goals: [
      'Work out how much mix a job needs and the parts to buy',
      'Make a stock solution that an injector dilutes to the ppm you want',
      'Catch the usual mixing mistakes before they reach the crop',
    ],
    steps: [
      {
        say: "Unit one told you what goes in a mix and what ppm means. Today you buy and mix for a whole bench, and you check that you got it right.",
        board: {
          title: 'HORT 201 · Lesson 6: Batches and injectors',
          lines: [
            'Pots to cubic feet, with a little extra',
            'Recipes by volume, in parts',
            'Stock solution and the injector ratio',
            'Check the output before the crop drinks it',
          ],
        },
      },
      {
        say: 'Mix is sold by the cubic foot and the cubic yard. Pots are measured in quarts or gallons. You need to move between them without guessing.',
        board: {
          title: 'Units to keep straight',
          lines: [
            '1 cubic foot = 7.48 US gallons = about 30 quarts',
            '1 cubic yard = 27 cubic feet',
            'Mix needed = pots × pot volume',
            'Add about 10% for settling and spills',
          ],
        },
      },
      { say: 'Pot volume is on the pot maker\'s sheet, or you can measure it by filling the pot with water from a measuring jug.' },
      { say: 'Keep your units in one family. Quarts with quarts, cubic feet with cubic feet. Most mixing mistakes are a unit that quietly changed.' },
      {
        solve: {
          title: 'How much mix for 600 pots?',
          prompt: 'You will fill 600 pots that each hold 1 quart. One cubic foot is about 29.9 quarts. Add 10 percent for settling and spills. How many cubic feet of mix do you need?',
          answer: 22.1,
          tolerance: 0.4,
          unit: 'cubic feet',
          accept: ['22', '22.05'],
          hints: [
            '600 quarts ÷ 29.9 quarts per cubic foot is about 20.1 cubic feet.',
            'Multiply that by 1.10 for the extra.',
          ],
          solution: '600 ÷ 29.9 = 20.07 cubic feet. Add 10 percent: 20.07 × 1.10 = 22.1 cubic feet.',
          after: 'Round up when you order. Running out halfway through potting is worse than one extra bag.',
        },
      },
      { say: 'Recipes are written by volume, because peat is feathery light and perlite is lighter still. A weighed scoop of each would be meaningless.' },
      {
        say: 'A part is any container, as long as you use the same one for every ingredient. Here is a three-to-one-to-one recipe for a 20 cubic foot batch.',
        board: {
          title: 'A recipe in parts',
          lines: [
            '3 peat : 1 perlite : 1 bark = 5 parts',
            'Peat share: 3 ÷ 5 × 20 = 12 cubic feet',
            'Perlite: 1 ÷ 5 × 20 = 4 cubic feet',
            'Bark: 1 ÷ 5 × 20 = 4 cubic feet',
          ],
        },
      },
      { say: 'Dry peat sheds water like a duck. Wet it and let it soak in before you blend it, and wear a dust mask. Peat and perlite dust are not for lungs.' },
      {
        check: {
          ask: 'Dry peat from the bale beads up and water runs off it when you pour. What do you do?',
          replies: ['Wet it and let it soak in before mixing', 'Add more perlite', 'Water the pots daily after potting'],
          right: 0,
          why: 'Dry peat repels water until it is fully wet. Wetting it first (or using a wetting agent) avoids dry pockets in the pot. Perlite does not fix it.',
        },
      },
      {
        say: 'Now feed. Most nurseries do not mix a bucket per watering. A fertilizer injector draws from a strong stock tank into the water line, in a fixed ratio.',
        board: {
          title: 'Stock solutions and injectors',
          lines: [
            'Injector 1:100 = 1 part stock to 100 parts water',
            'Final ppm = stock ppm ÷ 100',
            'ppm of N = oz per gal × %N × 7,500',
            'Want 100 ppm N from 20% N: stock must be 10,000 ppm',
            'oz per gal = 10,000 ÷ (0.20 × 7,500) = 6.7',
          ],
        },
      },
      { say: 'The 7,500 is unit one\'s 75 times 100: an ounce in one gallon is a hundred times stronger than an ounce in 100 gallons.' },
      {
        solve: {
          title: 'Stock for a 1:100 injector',
          prompt: 'You want 150 ppm nitrogen from a 15-5-15 fertilizer (15 percent N) through a 1:100 injector. How many ounces per gallon of stock solution do you mix?',
          answer: 13.3,
          tolerance: 0.3,
          unit: 'oz per gallon',
          accept: ['13.33', '13 1/3'],
          hints: [
            'Stock ppm = final ppm × 100 = 15,000.',
            'oz per gal = 15,000 ÷ (0.15 × 7,500). Do 0.15 × 7,500 = 1,125 first.',
          ],
          solution: 'Stock ppm = 150 × 100 = 15,000. oz per gallon = 15,000 ÷ (0.15 × 7,500) = 15,000 ÷ 1,125 = 13.3 ounces per gallon.',
          after: 'Check the label: some fertilizers cannot dissolve that strongly. Real stock tanks follow the maker\'s limit.',
        },
      },
      {
        check: {
          ask: 'You want 150 ppm N from a 15 percent N fertilizer through a 1:200 injector. What stock strength do you need?',
          replies: ['15,000 ppm N', '30,000 ppm N', '150 ppm N', '3,000 ppm N'],
          right: 1,
          why: 'The injector dilutes 200 times, so the stock must be 200 × 150 = 30,000 ppm N. A 1:100 injector would have used 15,000. Know your injector\'s ratio.',
        },
      },
      { say: 'Two traps are worth knowing. People type 20 in a formula when they mean 0.20. And a few fertilizers cannot share a strong tank.' },
      { say: 'Calcium nitrate and fertilizers with sulfates or phosphates form a solid when mixed concentrated. That is why growers use two stock tanks, A and B.' },
      {
        lab: {
          title: 'Checking an injector at the hose',
          at: 0,
          intro: 'Come to the demonstration table. Finn set up a stock bottle, a small injector and a meter. Trust the meter, not the label.',
          steps: [
            {
              do: 'Mix 6.7 oz of 20-10-20 into one gallon',
              see: 'The powder clouds the warm water, then clears as you stir. This is the 10,000 ppm stock from today\'s board for a 1:100 injector.',
            },
            {
              do: 'Run the injector and catch a gallon',
              see: 'Water runs into a clean jug. The crop sheet on the wall says to aim for an EC of about 1.0 in the final solution.',
            },
            {
              do: 'Read the EC meter',
              ask: 'The meter reads 2.0, double the target. What is the likely cause?',
              replies: ['The stock is too strong, or the injector is set to a stronger ratio', 'The water is too cold', 'EC readings mean nothing'],
              right: 0,
              why: 'EC tracks how much dissolved fertilizer is in the water. Double the target means double the concentration: recheck the stock recipe and the injector setting before any water touches the crop.',
            },
            {
              do: 'Fix it and read the meter again',
              ask: 'It now reads 1.0. What do you write on the log?',
              replies: ['Injector set wrong; fixed; EC 1.0 at the hose', 'Everything fine', 'Nothing; the meter will be remembered'],
              right: 0,
              why: 'A log note with the problem, the fix and the new reading helps tomorrow\'s shift and proves you checked.',
            },
          ],
          record: 'In your own words: why check the water at the hose rather than trusting the stock recipe?',
          after: 'Spot checks at the hose catch what a recipe cannot: a wrong dial, a clogged line, a bad batch.',
        },
      },
      {
        note: {
          prompt: 'Write a batch card for one job: pots, pot volume, mix needed, and the parts of each ingredient.',
          example: '600 pots × 1 quart = 22 cubic feet; 3 peat : 1 perlite : 1 bark = 13.2, 4.4, 4.4 cubic feet.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Measure twice, mix once, and check the water at the hose. Next we read crops, not mixes.' },
    ],
    recap: [
      'Mix needed = pots × pot volume ÷ 29.9 quarts per cubic foot, plus about 10 percent. Wet dry peat before blending.',
      'Recipes are in parts by volume. A part is any container, used the same way for every ingredient.',
      'Final ppm = stock ppm ÷ injector ratio. ppm of N = oz per gallon × %N × 7,500 for stock.',
      'Catch a wrong dial with a meter at the hose. Keep calcium and sulfate or phosphate fertilizers in separate tanks.',
    ],
    words: [
      { term: 'part', means: 'any container used as a unit to measure a recipe, the same one for every ingredient' },
      { term: 'stock solution', means: 'a strong fertilizer solution that an injector dilutes into the water line' },
      { term: 'injector', means: 'a device that draws a set ratio of stock into irrigation water, such as 1:100' },
      { term: 'A/B tanks', means: 'two stock tanks that keep fertilizers that would clump together apart until they are diluted' },
      { term: 'wetting agent', means: 'a soap-like additive that helps dry peat take up water' },
    ],
    homework: {
      deed: 'Mix a three-part batch by volume and fill four pots',
      how: '1. Buy or borrow peat moss or coir, perlite and fine bark (small bags from a garden shop are fine). 2. Choose a scoop and make 3 parts peat, 1 perlite and 1 bark in a bucket, wetting the mix first and wearing a dust mask. 3. Fill four small pots and water each with one cup. 4. Time how long water takes to drain through and write it with the recipe.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'hort201-7',
    title: 'Crop schedules, scouting and reading leaves',
    minutes: 13,
    goals: [
      'Build a backward schedule for two crops and count plugs and seeds',
      'Run a weekly scouting round and write the counts down',
      'Match leaf symptoms to likely causes and test before treating',
    ],
    steps: [
      {
        say: "Last unit you scheduled one crop backward. A real bench holds several, and plants never read the schedule. So we build it, and then we watch.",
        board: {
          title: 'HORT 201 · Lesson 7: Schedules and scouting',
          lines: [
            'The backward habit, on two crops at once',
            'Plugs, trays and spare seed',
            'Scouting: look weekly, write it down',
            'Reading leaves, then testing before treating',
          ],
        },
      },
      {
        say: 'Growers talk in week numbers, 1 to 52. Here are two crops from sample crop sheets, with a week of cushion for slow batches.',
        board: {
          title: 'Two crops, backward',
          lines: [
            'Marigold packs: sell wk 18, finish 4, plug 3, cushion 1',
            'Sow: 18 − 4 − 3 − 1 = week 10',
            'Petunia 4-inch: sell wk 19, finish 6, plug 5, cushion 1',
            'Sow: 19 − 6 − 5 − 1 = week 7',
          ],
        },
      },
      { say: 'Notice the later sale gets the earlier sowing. Slow crops start first. Always check each crop against its own sheet.' },
      { say: 'A schedule is a promise to the bench. Write each crop on a calendar with its sowing, transplant and sale weeks so no one has to remember.' },
      {
        solve: {
          title: 'When do pansies go in?',
          prompt: 'A pansy crop sells in week 15. It needs 5 weeks to finish, 4 weeks as a plug and 1 week of cushion. In which week do you sow?',
          answer: 5,
          unit: 'week',
          accept: ['week 5', 'wk 5'],
          hints: [
            'Subtract from the sale week: finishing, then plug, then cushion.',
            '15 − 5 − 4 − 1.',
          ],
          solution: '15 − 5 (finishing) − 4 (plug) − 1 (cushion) = week 5.',
        },
      },
      {
        say: 'Plugs and seed come next. Some plants die, and not every seed sprouts, so you start more than you sell.',
        board: {
          title: 'Counting plugs, trays and seed',
          lines: [
            'Need 900 finished; expect 8% loss',
            'Plugs: 900 ÷ 0.92 = 978.3, so 979',
            '128-cell trays: 979 ÷ 128 = 7.6, so 8 trays',
            'Seed: 979 ÷ 0.90 germination = 1,088',
          ],
        },
      },
      {
        solve: {
          title: 'How many seeds to sow?',
          prompt: 'You need 600 finished plants. You expect 5 percent to die along the way and 85 percent of the seed to germinate. How many seeds do you sow? Round up at each step.',
          answer: 744,
          tolerance: 2,
          unit: 'seeds',
          accept: ['744 seeds', '743', '745'],
          hints: [
            'Plugs first: 600 ÷ 0.95 = 631.6, so 632 plugs.',
            'Then seed: 632 ÷ 0.85 = 743.5, so round up.',
          ],
          solution: 'Plugs: 600 ÷ 0.95 = 631.6, round up to 632. Seeds: 632 ÷ 0.85 = 743.5, round up to 744 seeds.',
          after: 'Divide by the survival and germination rates. Adding the percents to 600 would leave you short.',
        },
      },
      {
        say: 'Scouting is how you find trouble early. Same plants, same spots, every week: ten plants a bench, leaf undersides, growing tips, and the sticky cards.',
        board: {
          title: 'A weekly scouting round',
          lines: [
            'Yellow sticky cards just above the plant tops',
            'Blue cards catch thrips; yellow catch most flying pests',
            'Check ten plants a bench, undersides and tips',
            'Write counts on the same sheet every week',
            'A jump, like 5 to 25, is the signal',
          ],
        },
      },
      {
        check: {
          ask: 'Yellow cards show many tiny dark flies and the mix stays wet. What is the best first move?',
          replies: ['Let the mix surface dry between waterings and keep scouting', 'Add more fertilizer', 'Shade the whole house'],
          right: 0,
          why: 'Those are likely fungus gnats, whose larvae live in wet mix. Drying the surface breaks their cycle. Fertilizer or shade does nothing for them.',
        },
      },
      {
        say: 'Leaves talk if you know the language. Where a symptom starts tells you a lot, because some nutrients move within the plant and some do not.',
        board: {
          title: 'Where it shows, what it may mean',
          lines: [
            'Older leaves yellow first: low nitrogen',
            'New leaves yellow, veins green: iron, often high pH',
            'Purple on older leaves: low phosphorus, often cold roots',
            'Brown leaf edges, crust on the mix: salts, high EC',
          ],
        },
      },
      { say: 'A leaf alone can mislead you. Root rot also yellows leaves. So test the mix pH and EC before you reach for fertilizer.' },
      { say: 'Change one thing at a time and recheck in a few days. If you change three things, you will never know which one worked.' },
      {
        check: {
          ask: 'New leaves on petunias are yellow with green veins, and the mix pH reads 7.3. What is the likeliest cause?',
          replies: ['Too much light', 'Nitrogen shortage', 'Iron that the plant cannot take up at high pH', 'Too little water'],
          right: 2,
          why: 'Iron deficiency shows on new growth with green veins, and high pH locks iron up. Fix the pH rather than adding more nitrogen.',
        },
      },
      {
        lab: {
          title: 'Reading three trays',
          at: 0,
          intro: 'Come to the demonstration table. Marisol laid out three trays and a clipboard. Tell me what you see and what you do first.',
          steps: [
            {
              do: 'Look at tray A',
              see: 'The older leaves are pale yellow, plants are small, and the leachate EC is low. The sheet shows no feeding for two weeks.',
            },
            {
              do: 'Decide the move for tray A',
              ask: 'What do you do?',
              replies: ['Feed at the sheet\'s rate and recheck in a few days', 'Cut the water', 'Add shade cloth'],
              right: 0,
              why: 'Low EC and yellow older leaves point to hunger. Feeding at the sheet\'s rate fixes it. Recheck and write down the result.',
            },
            {
              do: 'Look at tray B',
              see: 'Tiny white insects fly up when you shake the plants, and leaf undersides are sticky. A card nearby is crowded.',
            },
            {
              do: 'Choose your first step',
              ask: 'What comes first?',
              replies: ['Look closely, count them and tell the grower before any spray', 'Spray the strongest product on hand', 'Throw out the bench'],
              right: 0,
              why: 'Identify the pest and count it, then choose the gentlest option that works and the label allows. Treating blind wastes money and harms workers.',
            },
            {
              do: 'Look at tray C',
              see: 'Leaf edges are brown and a white crust lies on the mix. Leachate EC reads far above the sheet.',
            },
            {
              do: 'Choose the cure for tray C',
              ask: 'What is the cure?',
              replies: ['Leach with clean water, then feed at a lower rate', 'Feed more to help recover', 'Water less and wait'],
              right: 0,
              why: 'Salt buildup burns roots. Leaching with plain water carries salts out the drain. Then feed lower and recheck EC.',
            },
          ],
          record: 'In your own words: what three things would you check before treating any sick plant?',
          after: 'Look, count, test, then treat. Most mistakes come from skipping straight to treat.',
        },
      },
      { say: 'Write it down. A log that says "week 9, tray A hungry, fed, EC 1.7" beats memory every time.' },
      { say: 'Scouting also tells you what is working. If counts fall after a change, write that down too; it is how a nursery learns.' },
      {
        note: {
          prompt: 'Write a one-week scouting note for one imaginary bench: what you checked, what you counted and one thing you would do.',
          example: 'Bench 3: yellow card 12 flies, up from 3; surface wet; let it dry, recheck Friday.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Schedule backward, count the losses, scout weekly and test first. Next we find what a crop really costs.' },
    ],
    recap: [
      'Sale week minus finishing, plug and cushion weeks gives the sowing week. Slow crops start first.',
      'Plugs = finished ÷ survival rate. Seed = plugs ÷ germination rate. Round up at each step.',
      'Scout the same way every week and write counts down. A jump matters more than a single number.',
      'Where a leaf symptom starts hints at the cause. Test pH and EC before treating.',
    ],
    words: [
      { term: 'cushion', means: 'extra weeks added to a schedule so slow batches still make the sale date' },
      { term: 'germination rate', means: 'the share of seed that sprouts, shown on the seed packet or lot sheet' },
      { term: 'scouting', means: 'a regular, written check of plants and traps for pests and problems' },
      { term: 'sticky card', means: 'a coated yellow or blue card that traps flying insects so you can count them' },
      { term: 'leaching', means: 'watering with clean water until some drains out, to carry salts away' },
    ],
    homework: {
      deed: 'Scout ten plants and keep a one-week log',
      how: '1. Choose ten houseplants or garden plants. 2. Buy a yellow sticky card (a few dollars) and a cheap hand lens, or use a phone camera zoom. 3. Each day for a week check leaf undersides and the card, writing counts on a sheet. 4. Photograph anything odd and look up what it could be on a university extension site. 5. Do not spray anything; just record and decide what you would do.',
      link: 'https://ipm.ucanr.edu',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'hort201-8',
    title: 'Costing a season and choosing what to grow',
    minutes: 13,
    goals: [
      'Spread overhead over the pots you expect to sell',
      'Find a break-even number of pots',
      'Compare crops by profit per square foot per week',
    ],
    steps: [
      {
        say: "Unit one gave you price from cost and margin. Today we find the cost honestly, then decide which crop deserves the bench.",
        board: {
          title: 'HORT 201 · Lesson 8: Costing a season',
          lines: [
            'Overhead per pot: divide by pots SOLD',
            'Break-even: how many pots before profit',
            'Profit per square foot per week',
            'Choosing crops, and marking down leftovers',
          ],
        },
      },
      { say: 'Direct costs go into each pot, like the plug and the mix. Overhead is heat, water, insurance and fees. It runs all season, whatever you grow.' },
      {
        say: 'To put overhead in a pot you divide it by pots. The question is which pots. Count the pots you expect to sell, not the ones you grow.',
        board: {
          title: 'Overhead per pot',
          lines: [
            'Spring heat $4,200 + water and power $1,300',
            '+ insurance and fees $500 = $6,000',
            'Expect to sell 10,000 pots',
            '$6,000 ÷ 10,000 = $0.60 overhead per pot',
          ],
        },
      },
      { say: 'Divide by pots grown and you understate the cost of every sale. The pots that never sell still ate the heat.' },
      { say: 'Write the overhead down by season, because heat in March is not heat in June. A spring crop carries spring overhead.' },
      {
        solve: {
          title: 'Overhead on each pot',
          prompt: 'Spring overhead is $7,200. You grow 10,000 pots but expect to sell 9,000. What overhead goes on each pot sold, in dollars?',
          answer: 0.8,
          tolerance: 0.01,
          unit: 'dollars',
          accept: ['$0.80', '0.80', '80 cents'],
          hints: [
            'Divide by the pots you expect to SELL, not the pots grown.',
            '7,200 ÷ 9,000.',
          ],
          solution: '7,200 ÷ 9,000 = $0.80 per pot sold. Dividing by 10,000 gives $0.72 and leaves a hole in your price.',
        },
      },
      {
        say: 'Break-even is how many pots you must sell before the season earns a cent. Each pot adds its price minus its direct cost toward overhead.',
        board: {
          title: 'Break-even pots',
          lines: [
            'Contribution = price − direct cost per pot',
            'Break-even = overhead ÷ contribution',
            'Overhead $6,000; price $2.40; direct $1.10',
            'Contribution = $1.30',
            '$6,000 ÷ 1.30 = 4,615.4, so 4,616 pots',
          ],
        },
      },
      {
        solve: {
          title: 'Break-even for a new crop',
          prompt: 'Overhead is $7,200. A pot sells for $2.50 and its direct cost is $1.00. How many pots must you sell to break even?',
          answer: 4800,
          tolerance: 5,
          unit: 'pots',
          accept: ['4,800', '4800 pots'],
          hints: [
            'Contribution per pot is price minus direct cost: 2.50 − 1.00.',
            'Divide the overhead by that contribution.',
          ],
          solution: 'Contribution = 2.50 − 1.00 = $1.50. Break-even = 7,200 ÷ 1.50 = 4,800 pots.',
        },
      },
      {
        check: {
          ask: 'Break-even is 4,800 pots sold. You grew 5,000 and sold 4,500. What happened?',
          replies: ['A small profit, because you grew more than break-even', 'A loss, because you sold fewer than break-even', 'Exactly break-even'],
          right: 1,
          why: 'Break-even counts pots SOLD. Growing 5,000 does not matter if 4,500 left the benches. Sales short of 4,800 mean a loss.',
        },
      },
      {
        say: 'Space is the other scarce thing. A bench is rented by the square foot and the week, so compare crops by what they earn per square foot per week.',
        board: {
          title: 'Profit per ft² per week',
          lines: [
            'A: 4-inch pots, 4 per ft², profit $1.20, 8 weeks',
            'A: 4 × 1.20 = 4.80; ÷ 8 = $0.60 per ft² per week',
            'B: cell packs, 3 per ft², profit $0.90, 6 weeks',
            'B: 3 × 0.90 = 2.70; ÷ 6 = $0.45 per ft² per week',
          ],
        },
      },
      {
        solve: {
          title: 'A third crop on the bench',
          prompt: 'Mums in 6-inch pots sit 2 per square foot, make $3.50 profit each, and need 10 weeks on the bench. What do they earn per square foot per week, in dollars?',
          answer: 0.7,
          tolerance: 0.01,
          unit: 'dollars',
          accept: ['$0.70', '0.70', '70 cents'],
          hints: [
            'Profit per square foot is pots per ft² times profit per pot.',
            '2 × 3.50 = 7.00. Then divide by 10 weeks.',
          ],
          solution: '2 × 3.50 = $7.00 per ft². Over 10 weeks that is 7.00 ÷ 10 = $0.70 per ft² per week. Better than A at $0.60 and B at $0.45.',
          after: 'Real numbers change with spacing as plants grow, so treat this as a comparison, not a promise.',
        },
      },
      { say: 'The best number does not always win. You need buyers, labor to handle it and a crop you can grow well. Use the number to ask the right questions.' },
      { say: 'Marisol keeps a card for every crop with these numbers on it. When a buyer asks for a price, she answers in a minute and does not guess.' },
      { say: 'Leftovers happen. A pot already grown has spent its direct cost, and nothing brings that back. Selling it at some price beats composting it.' },
      { say: 'Mark down in steps: a little off first, more later. That keeps regular buyers from learning to wait for the sale.' },
      {
        check: {
          ask: 'Your 200 leftover pots cost $1.10 each and are already paid for. A buyer offers $0.90 each. What is the sound view?',
          replies: ['Sell: the cost is already spent, and $0.90 is cash you would otherwise lose', 'Never sell below cost under any condition', 'Hold them a year at full price', 'Sell half and compost the rest'],
          right: 0,
          why: 'The $1.10 is spent either way. Selling recovers some. Mark down in steps, though, so regular customers do not learn to wait for sales.',
        },
      },
      {
        lab: {
          title: 'Pricing board: cost card to price',
          at: 0,
          intro: 'Come to the demonstration table. Marisol made a cost card for a 4-inch pot and a price tag to fill. Use today\'s numbers.',
          steps: [
            {
              do: 'Add the direct costs on the card',
              see: 'Plug, pot, mix, fertilizer, tag and labor add to $1.15 a pot. Overhead per pot sold is $0.60.',
            },
            {
              do: 'Add overhead to find the total cost',
              ask: 'What is the full cost of one pot?',
              replies: ['$1.75', '$0.55', '$1.15'],
              right: 0,
              why: 'Full cost is direct plus overhead: 1.15 + 0.60 = $1.75. Leaving out overhead is the classic underpricing mistake.',
            },
            {
              do: 'Price it for a 40 percent margin',
              ask: 'What price gives a 40 percent margin on $1.75?',
              replies: ['$2.45', '$2.92', '$1.75'],
              right: 1,
              why: 'Price = cost ÷ (1 − margin) = 1.75 ÷ 0.60 = $2.92. A 40 percent markup gives $2.45, a thinner margin.',
            },
            {
              do: 'Compare with the garden center card',
              ask: 'A nearby garden center sells similar pots at $2.49. At that price your margin on $1.75 is about?',
              replies: ['70 percent', '40 percent', '30 percent'],
              right: 2,
              why: '(2.49 − 1.75) ÷ 2.49 = 0.74 ÷ 2.49 = 0.297, about 30 percent. Positive, but thinner than the 40 percent you wanted.',
            },
          ],
          record: 'In your own words: what could you do if the market price is lower than the price you wanted?',
          after: 'Cut cost, sell to a better buyer, grow something else, or accept a thinner margin on purpose. Never by accident.',
        },
      },
      {
        note: {
          prompt: 'Pick one crop. Write its direct cost, overhead per pot, full cost, and a price at a margin you choose.',
          example: 'Direct 1.15 + overhead 0.60 = 1.75; 40 percent margin: price $2.92.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'That closes practice. Unit three takes these tools to the working world: logs, labels, orders and spreadsheets.' },
    ],
    recap: [
      'Overhead per pot = overhead ÷ pots you expect to SELL. Forgetting overhead underprices every pot.',
      'Break-even pots = overhead ÷ (price − direct cost). Only pots sold count.',
      'Compare crops by profit per square foot per week, and then ask about buyers, labor and skill.',
      'A pot already grown has its cost spent. Marking leftovers down in steps beats composting them.',
    ],
    words: [
      { term: 'direct cost', means: 'a cost that goes into each pot, such as the plug, pot, mix and labor' },
      { term: 'contribution', means: 'a pot\'s price minus its direct cost, the part that pays toward overhead' },
      { term: 'break-even', means: 'the number of pots to sell before the season makes any profit' },
      { term: 'markdown', means: 'a planned price cut to move plants that did not sell at full price' },
    ],
    homework: {
      deed: 'Cost and price one real crop, then find its break-even',
      how: '1. Pick a plant you could grow and look up the price of its seed or plugs, a pot and mix. 2. Estimate overhead for a small spring (say a shop light, a heat mat and a share of your power) and the pots you would expect to sell. 3. Work out overhead per pot, full cost, and a price at a 40 percent margin. 4. Work out the break-even number of pots. 5. Write the five numbers on one page.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'hort201-9',
    title: 'The morning round: controls, logs and the handoff',
    minutes: 13,
    goals: [
      'Read a climate controller and a min–max thermometer together',
      'Work through a cold-house surprise in a safe order',
      'Write a handoff message a manager can act on',
    ],
    steps: [
      {
        say: "This unit is how people paid to grow plants do it today. Your first case: you open the greenhouses at six, and house 3 reads 41 degrees.",
        board: {
          title: 'HORT 201 · Lesson 9: The morning round',
          lines: [
            'The controller: setpoints and the dead band',
            'The min–max thermometer: what really happened',
            'A cold house: what to check, in order',
            'The daily log and the handoff message',
          ],
        },
      },
      { say: 'You work at a nursery with a dozen houses. The owner is asleep, the manager arrives at eight, and you are the one standing in house 3.' },
      {
        say: 'Most houses run on a climate controller. It reads a sensor, then heats or vents to keep the air between two settings.',
        board: {
          title: 'What the controller does',
          lines: [
            'Heat setpoint 58°F: heaters on below this',
            'Cool setpoint 78°F: vents open above this',
            'Between them nothing runs: the dead band saves fuel',
            'The sensor sits shaded, at plant height',
            'A sensor in direct sun reads too high',
          ],
        },
      },
      { say: 'Never trust one number. The controller shows what its sensor says. A min–max thermometer hung at plant height records the night the plants had.' },
      { say: 'House 3 says 58 now, matching the setpoint. The thermometer says the low was 41 at 4:20. Both can be true. Only one describes the plants.' },
      {
        say: 'When a house runs cold, walk it in order. Look and listen first. Touch nothing electrical or gas until you know what is wrong.',
        board: {
          title: 'A cold house: checks in order',
          lines: [
            'Smell gas? Leave, keep sparks away, call for help',
            'Is the heater running? Are doors or vents open?',
            'Compare controller reading with the thermometer',
            'Look at the plants for chilling damage',
            'Write the times and readings as you go',
          ],
        },
      },
      {
        check: {
          ask: 'Walking into house 3 you smell gas near the heater. What do you do?',
          replies: ['Relight the pilot to be safe', 'Open the vents and carry on', 'Leave, keep sparks away, and call the gas company or emergency number'],
          right: 2,
          why: 'Gas can build up and ignite. Leave at once, avoid anything that could spark, and call for help from outside. Never try to relight it yourself.',
        },
      },
      {
        check: {
          ask: 'The controller reads 82°F at noon, but a shaded thermometer at plant height reads 76. Its sensor sits in direct sun. What does that mean?',
          replies: ['The plants are at 82', 'The sensor reads high, so the vents open earlier than needed', 'The thermometer is broken'],
          right: 1,
          why: 'A sensor in direct sun reads hotter than the air the plants sit in, so it opens vents and runs fans too soon. Shade and ventilate the sensor, and compare it with a second reading.',
        },
      },
      { say: 'Chilling shows up a day or two later. Tender plants like basil and impatiens go dark and water-soaked after nights under about 50 degrees.' },
      { say: 'The dead band matters too. Set heat and cool too close together and the heaters and vents fight each other, wasting fuel all day.' },
      { say: 'So you note which benches were in that house and flag them. The manager decides what to do. Your job is to make sure the facts reach her.' },
      {
        say: 'Every nursery keeps a daily log. Yours might be a clipboard or a shared spreadsheet. The columns stay the same every day, so trends show up.',
        board: {
          title: 'The daily log',
          lines: [
            'Date, house, min and max temperature, setpoints',
            'Water given; feed strength in ppm; EC and pH readings',
            'Pests seen and sticky-card counts',
            'Problems found and who was told, with the time',
            'Write what you saw, not what should have happened',
          ],
        },
      },
      {
        solve: {
          title: 'A week of lows',
          prompt: 'The thermometer in house 3 showed these nightly lows this week: 54, 52, 41, 55, 57, 56, 55 degrees. What was the average low, to one decimal place?',
          answer: 52.9,
          tolerance: 0.1,
          unit: '°F',
          accept: ['52.86', '52.9°F'],
          hints: [
            'Add the seven lows: 54 + 52 + 41 + 55 + 57 + 56 + 55.',
            'The sum is 370. Divide by 7.',
          ],
          solution: 'Sum = 54 + 52 + 41 + 55 + 57 + 56 + 55 = 370. Average = 370 ÷ 7 = 52.9°F. The 41 pulled the week well below the setpoint.',
          after: 'An average hides the night that matters. Always read the lowest number too.',
        },
      },
      {
        solve: {
          title: 'What the heater burned',
          prompt: 'The controller log says an 80,000 BTU/hr (output) heater ran 5.5 hours last night. It is 80 percent efficient and propane carries 91,500 BTU a gallon. About how many gallons did it burn?',
          answer: 6,
          tolerance: 0.1,
          unit: 'gallons',
          accept: ['6.0', '6.01'],
          hints: [
            'Heat delivered: 80,000 × 5.5 = 440,000 BTU.',
            'Divide by 0.80 for the fuel BTU, then by 91,500.',
          ],
          solution: 'Delivered 80,000 × 5.5 = 440,000 BTU. Fuel BTU = 440,000 ÷ 0.80 = 550,000. Gallons = 550,000 ÷ 91,500 = about 6.0.',
          after: 'That is lesson 5 at work. Fuel logs and heater run times let a manager catch a fault early.',
        },
      },
      {
        say: 'Now the handoff. The manager will read this on her phone before she gets out of the car. Make it short and make it complete.',
        board: {
          title: 'The handoff message',
          lines: [
            'What happened, in one line',
            'What you found: facts and numbers, with times',
            'What you did, and what you did not touch',
            'What you need, and by when',
            'Where the log and photos are',
          ],
        },
      },
      {
        code: {
          title: 'Handoff to the manager',
          kind: 'write',
          prompt: 'Write the text you send the manager about house 3: the 41°F low at 4:20, what you checked, what you did not touch, and what you need from her. Keep it calm and factual.',
          starter: 'House 3 was cold.',
          tests: [
            { name: 'Between 35 and 100 words', words: [35, 100] },
            { name: 'Three to seven sentences', sentences: [3, 7] },
            { name: 'Gives the 41 degree low', uses: '41' },
            { name: 'Names the heater', uses: 'heater', flags: 'i' },
            { name: 'Says what you need from her', uses: '\\b(please|need|can you|request)\\b', flags: 'i' },
            { name: 'No exclamation marks', lacks: '!' },
          ],
          hints: [
            'Open with the fact and the time: "House 3 hit 41°F at 4:20 this morning."',
            'Then say what you checked and what you left alone, then ask for what you need.',
          ],
          solution: 'House 3 hit 41°F at 4:20 this morning, though the controller now reads 58. I found the heater off and the east vent open. I closed the vent and did not touch the heater or the gas line. I moved no plants. Please send a technician before noon, and let me know if I should flag the basil benches. The log and photos are in the shared folder.',
          review: 'A good handoff gives the fact with a time, what was checked, what was left alone and one clear request. It stays calm and keeps blame out.',
          after: 'That message can be read in thirty seconds and acted on. Keep that standard.',
        },
      },
      {
        lab: {
          title: 'House 3: controller against thermometer',
          at: 0,
          intro: 'Come to the demonstration table. Finn rigged the model house with a controller panel and a min–max thermometer to replay the night.',
          steps: [
            {
              do: 'Read the min–max thermometer',
              see: 'The low is 41°F, set at 4:20. The current reading is 49°F and climbing as the sun comes up.',
            },
            {
              do: 'Read the controller screen',
              see: 'The controller shows 58°F and says "heating off." Its sensor sits inside the ceiling duct near the heater.',
            },
            {
              do: 'Decide which reading describes the plants',
              ask: 'Which reading is the better guide to what the plants felt?',
              replies: ['The thermometer at plant height', 'The controller in the duct', 'Neither; one reading cannot say'],
              right: 0,
              why: 'Plants live at bench height. A sensor in a warm duct can read well above the air they sit in. The plant-height thermometer shows what they felt.',
            },
            {
              do: 'Check the heater\'s log for the night',
              see: 'The panel shows the burner locked out at 2:05 with a fault and never restarted. Nobody has reset it, and no technician has been.',
            },
            {
              do: 'Choose your next move',
              ask: 'The heater shows a fault and the house is warming in the sun. What do you do?',
              replies: ['Tell the manager now and leave the heater for a technician', 'Pull the burner apart yourself', 'Reset it again and again until it lights'],
              right: 0,
              why: 'A burner that locks out is protecting you. Repeated resets or opening it up can cause a gas leak or fire. Report it and let a qualified technician work on it.',
            },
          ],
          record: 'In your own words: why is a second thermometer worth having if the controller already shows the temperature?',
          after: 'Two independent readings and a written log: that is how a quiet fault becomes a repair order.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does a nursery keep a min–max thermometer at plant height as well as a controller?',
          look: ['sensor', 'plants', 'night', 'independent'],
          model: 'The controller only reports what its own sensor sees, which may sit somewhere warmer or sunnier than the plants. A min–max thermometer at plant height records the real lowest and highest temperature, so a fault or a bad sensor shows up.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Facts with times, a safe order of checks and a short message. Next case: the sticky cards show trouble on Tuesday.' },
    ],
    recap: [
      'A controller heats below its heat setpoint and vents above its cool setpoint. Its sensor can mislead, so keep a thermometer at plant height.',
      'In a cold house: smell for gas first, then check the heater, doors and vents, compare readings and look at the plants.',
      'Keep a daily log with the same columns each day, and write what you saw, not what should have happened.',
      'A handoff states the fact with a time, what you checked, what you left alone and what you need.',
    ],
    words: [
      { term: 'setpoint', means: 'the temperature at which a controller turns heat on or opens the vents' },
      { term: 'dead band', means: 'the gap between the heat and cool setpoints where nothing runs' },
      { term: 'min–max thermometer', means: 'a thermometer that remembers the lowest and highest temperature since it was reset' },
      { term: 'chilling injury', means: 'damage to tender plants from cool nights above freezing, often showing a day or two later' },
      { term: 'handoff', means: 'a short report that passes what you know to the next person' },
    ],
    homework: {
      deed: 'Keep a three-day min–max temperature log and report one oddity',
      how: '1. Put a thermometer (or a phone weather app that shows lows and highs) in a spot such as a window, porch or garage. 2. For three days, write the low and high each morning in a small table with the date. 3. Pick one oddity, such as a cold night or a sudden jump. 4. Write a five-sentence handoff to an imaginary manager: what happened, what you found, what you did, what you need. 5. Keep the table and message to show.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'hort201-10',
    title: 'Pests, thresholds and the pesticide label',
    minutes: 13,
    goals: [
      'Walk an outbreak through integrated pest management, step by step',
      'Read the parts of a pesticide label that matter before anyone sprays',
      'Report a finding with counts, a percent and a recommendation',
    ],
    steps: [
      {
        say: "Tuesday's scouting round finds aphids on the hanging baskets. This case is about doing the right thing in the right order.",
        board: {
          title: 'HORT 201 · Lesson 10: Pests and the label',
          lines: [
            'Integrated pest management, step by step',
            'Biological and gentle options come first',
            'Reading a label: rate, REI, protective gear',
            'Record it, report it, and tell the manager',
          ],
        },
      },
      { say: 'You count six of forty baskets with aphids, small soft insects clustered on new growth that leave sticky honeydew behind.' },
      {
        say: 'Professionals follow integrated pest management, or IPM. It is a ladder: prevent, look, identify, decide, then treat gently first.',
        board: {
          title: 'IPM: the ladder',
          lines: [
            '1 Prevent: clean plugs, screens, check new arrivals',
            '2 Scout: weekly, same method, written down',
            '3 Identify: hand lens; ask extension if unsure',
            '4 Decide: is the count over the action level?',
            '5 Treat the gentlest option first, then recheck',
          ],
        },
      },
      { say: 'An action level is the count at which you act. For plants sold to customers it is low, because buyers do not want bugs. Your manager sets it.' },
      {
        say: 'There is a range of tools between doing nothing and spraying. Many are gentle on workers and on the beneficial insects you want.',
        board: {
          title: 'Options for aphids, gentlest first',
          lines: [
            'Prune and wash off small hot spots',
            'Parasitic wasps (Aphidius) released on the crop',
            'Insecticidal soap or horticultural oil, by the label',
            'Other registered products, only as the label allows',
          ],
        },
      },
      { say: 'The wasps lay an egg inside each aphid. It swells into a tan, papery mummy. Tan mummies on the leaves mean the wasps are winning.' },
      {
        check: {
          ask: 'You find a few puffy tan aphids stuck to the leaves among live ones. What does that most likely show?',
          replies: ['Spray damage', 'Parasitic wasps have been working', 'A fungus killed all the aphids', 'The aphids are molting'],
          right: 1,
          why: 'Tan, papery aphid mummies hold a developing wasp. They show biological control is under way, so protect them from broad-spectrum sprays.',
        },
      },
      { say: 'If a product is needed, read the label first. In the United States the label is the law: using a product against the label is a violation.' },
      {
        say: 'Here are the parts of a label that matter before anyone sprays. Find each one on the actual container, not from memory.',
        board: {
          title: 'Reading a pesticide label',
          lines: [
            'Active ingredient, and the signal word: Caution, Warning, Danger',
            'Crops and pests it is registered for',
            'Rate and how to mix it, per 100 gallons',
            'REI: restricted-entry hours before anyone goes back in',
            'Protective gear: gloves, goggles, long sleeves, respirator',
          ],
        },
      },
      { say: 'Staff are told, the house is posted, and mixers wear what the label says. Keep the safety data sheet, with first aid and spills, in reach.' },
      {
        check: {
          ask: 'A label gives a 12-hour REI. You finish spraying at 6 PM. When can staff go back in without protective gear?',
          replies: ['7 PM, after the leaves dry', '12 hours later, at 6 AM', 'At midnight', 'Right away if they hold their breath'],
          right: 1,
          why: 'The REI counts the hours from the end of the application. Twelve hours after 6 PM is 6 AM. The label sets it, not how the leaves look.',
        },
      },
      {
        solve: {
          title: 'Mixing a small tank',
          prompt: 'A practice label says: 4 fluid ounces per 100 gallons of water. You will mix a 30-gallon tank. How many fluid ounces of product do you measure?',
          answer: 1.2,
          tolerance: 0.02,
          unit: 'fl oz',
          accept: ['1.20', '1.2 oz'],
          hints: [
            'Scale the rate: 30 gallons is 0.30 of 100 gallons.',
            '4 × 0.30.',
          ],
          solution: '30 ÷ 100 = 0.30 of a 100-gallon batch. 4 fl oz × 0.30 = 1.2 fl oz.',
          after: 'Measure with a marked cup made for it, never a kitchen one, and never mix by eye.',
        },
      },
      {
        solve: {
          title: 'How widespread is it?',
          prompt: 'You checked 40 baskets and found aphids on 6 of them. What percent of baskets are infested?',
          answer: 15,
          tolerance: 0.5,
          unit: 'percent',
          accept: ['15%', '15 percent'],
          hints: [
            'Divide the infested baskets by the baskets checked.',
            '6 ÷ 40, then multiply by 100.',
          ],
          solution: '6 ÷ 40 = 0.15, so 15 percent of the baskets are infested.',
          after: 'If your manager\'s action level is 10 percent, 15 is over it. Report the number, not just "some."',
        },
      },
      { say: 'Record every application: date, product and its registration number, rate, area treated, who applied it, and the REI. Keep it even for a mild product.' },
      { say: 'In the U.S., restricted-use products need a certified applicator, and workers who handle pesticides need training. Check your state; rules differ.' },
      {
        lab: {
          title: 'Scouting under the lens',
          at: 0,
          intro: 'Come to the demonstration table. Marisol set out a basket, a hand lens, a white tray and a practice label.',
          steps: [
            {
              do: 'Shake a basket plant over the white tray',
              see: 'Tiny pale green insects drop onto the white tray, a few of them tan and puffed. A sticky shine coats the leaf below.',
            },
            {
              do: 'Count infested plants and report the percent',
              ask: 'Six of forty plants are infested and the action level is 10 percent. What do you report?',
              replies: ['15 percent, above the action level, so recommend treatment', '15 percent, below the action level, so ignore it', 'There is no way to decide'],
              right: 0,
              why: 'Six of forty is 15 percent, which is over 10. Report that, then recommend the gentlest option that works.',
            },
            {
              do: 'Choose your first step',
              ask: 'What do you recommend first?',
              replies: ['Tell the manager, confirm the pest, and start with the gentlest option on the label', 'Spray the strongest product tonight with no sign posted', 'Wait until the whole bench is covered'],
              right: 0,
              why: 'Confirm what the pest is, then pick the gentlest effective option and follow the label. Spraying blind, or waiting too long, both cost more later.',
            },
            {
              do: 'Read the practice label',
              see: 'It lists a 4-hour REI and calls for gloves, goggles and long sleeves. A sign for the greenhouse door sits in the folder.',
            },
          ],
          record: 'In your own words: what are the first three things you do when scouting finds a pest?',
          after: 'Identify, count, report. The gentlest working option, applied by the label, is the professional choice.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does a grower scout every week even when the plants look healthy?',
          look: ['early', 'count', 'trend', 'before'],
          model: 'Weekly scouting catches a pest while it is a few insects on a few plants, when gentle controls still work. Written counts show whether numbers are rising or falling, so you act before customers see damage.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Next case: a garden center buyer sends an email, and you decide whether you can fill it.' },
    ],
    recap: [
      'IPM is a ladder: prevent, scout, identify, decide against an action level, then treat the gentlest option first.',
      'Aphid mummies (tan, papery) show parasitic wasps at work. Protect them from broad sprays.',
      'The label is the law: rate, REI, protective gear and the crops it is registered for. Know them before anyone sprays.',
      'Report counts as a percent against the action level. Record every application, even a mild one.',
    ],
    words: [
      { term: 'IPM', means: 'integrated pest management: preventing, scouting, identifying and treating the gentlest way that works' },
      { term: 'action level', means: 'the pest count at which you decide to act' },
      { term: 'REI', means: 'restricted-entry interval: the hours after spraying before anyone may re-enter without protective gear' },
      { term: 'biological control', means: 'using living helpers such as parasitic wasps or predatory mites against pests' },
      { term: 'safety data sheet', means: 'a document that gives a product\'s hazards, first aid and spill steps' },
    ],
    homework: {
      deed: 'Scout your own plants and write a pest report',
      how: '1. Check five plants at home or a garden, or the same ten from lesson 7, under a hand lens or phone zoom. 2. Count plants with any insect or damage and work out the percent. 3. Photograph what you find and look it up on a university extension page. 4. Write a six-line report: where, what, how many (the percent), likely identification, what you recommend, and what you would not do. 5. Do not spray anything.',
      link: 'https://ipm.ucanr.edu',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'hort201-11',
    title: 'A wholesale order, from email to delivery',
    minutes: 13,
    goals: [
      'Check whether you can fill an order before saying yes',
      'Name the documents that carry an order: quote, PO, packing list, invoice',
      'Reply to a buyer in a clear, professional email',
    ],
    steps: [
      {
        say: "An email arrives from Dana, the buyer for a garden center. She wants 300 six-packs of marigolds and 240 four-inch petunias, ready in week 18.",
        board: {
          title: 'HORT 201 · Lesson 11: A wholesale order',
          lines: [
            'Can you fill it? Schedule, space, price',
            'Quote, purchase order, packing list, invoice',
            'Licenses, tags and what a buyer checks',
            'Delivery, counts and the reply email',
          ],
        },
      },
      {
        say: 'Your quote should hold a few things, so the buyer never has to guess. Keep it to one page.',
        board: {
          title: 'What a good quote says',
          lines: [
            'Crop, container size and quantity for each line',
            'Price each, and the total',
            'Ready week and where she picks up or you deliver',
            'Payment terms and the date the offer ends',
          ],
        },
      },
      { say: 'Do not answer yes in the first five minutes. A rushed yes becomes a short order, a late truck and a buyer who does not come back.' },
      { say: 'Check three things. Can it be grown by the date, is there room on the benches, and does the price make money. You have tools for all three.' },
      {
        say: 'An order moves through four documents. Each one says something different and gets saved.',
        board: {
          title: 'The order documents',
          lines: [
            'Quote: what you offer, at what price, until what date',
            'Purchase order (PO): the buyer\'s written order and number',
            'Packing list: what is on the truck, counted',
            'Invoice: the bill, with terms such as net 30',
          ],
        },
      },
      { say: 'Net 30 means pay within thirty days of the invoice date. Late payment is a risk, so a new buyer may be asked to pay on delivery.' },
      { say: 'Quantities matter here. A six-pack is one sale unit, so 300 packs is 1,800 plants. Check you and the buyer count the same thing.' },
      {
        solve: {
          title: 'Plugs for the petunia pots',
          prompt: 'To deliver 240 finished petunia pots you expect to lose 6 percent in growing. How many plugs must you start? Round up.',
          answer: 256,
          tolerance: 1,
          unit: 'plugs',
          accept: ['256 plugs', '255', '257'],
          hints: [
            'Survivors are 94 percent of what you start.',
            '240 ÷ 0.94, then round up.',
          ],
          solution: '240 ÷ 0.94 = 255.3, round up to 256 plugs.',
        },
      },
      {
        solve: {
          title: 'The invoice total',
          prompt: 'Dana is charged $2.10 for each of 300 six-packs and $2.75 for each of 240 pots, with a 5 percent volume discount on the whole order. What is the invoice total, in dollars?',
          answer: 1225.5,
          tolerance: 0.5,
          unit: 'dollars',
          accept: ['$1,225.50', '1225.50'],
          hints: [
            'Packs: 300 × 2.10 = 630. Pots: 240 × 2.75 = 660.',
            'Add them, then multiply by 0.95.',
          ],
          solution: 'Packs 300 × 2.10 = $630. Pots 240 × 2.75 = $660. Total $1,290. Less 5 percent: 1,290 × 0.95 = $1,225.50.',
          after: 'Sales tax on a wholesale sale to a retailer is usually not charged when the buyer gives a resale certificate. Check your state.',
        },
      },
      { say: 'Buyers often ask for a discount. Before you say yes, work out what it does to your margin. It does more than you expect.' },
      {
        check: {
          ask: 'Your 4-inch pot costs $1.65 and sells at $2.75 (a 40 percent margin). Dana asks for 10 percent off, so $2.475. What is your margin then?',
          replies: ['About 33 percent', 'About 30 percent', 'About 36 percent', 'About 40 percent'],
          right: 0,
          why: 'Profit is 2.475 − 1.65 = 0.825. Divided by the new price, 0.825 ÷ 2.475 = 0.333. A 10 percent price cut took more than 6 points off your margin; subtracting 10 from 40 is the usual wrong guess.',
        },
      },
      {
        say: 'When the truck arrives the buyer checks the load. She looks at what she can see in a minute, and so does her team in the store.',
        board: {
          title: 'What a buyer checks',
          lines: [
            'Count matches the packing list',
            'Plants in bud or bloom, healthy, no pests',
            'Trimmed, watered, clean trays',
            'Tags: name, light, size, hardiness zone',
          ],
        },
      },
      { say: 'In the U.S. most states want a nursery license or inspection to sell plants, and some are banned as invasive. Ask the state.' },
      { say: 'Write down who ordered, who confirmed and when. If a dispute comes, a dated email and a signed receipt settle it.' },
      { say: 'Plants travel in a covered truck. On a cold day tender plants chill on the dock, so you load last and keep the truck warm.' },
      {
        check: {
          ask: 'At delivery the buyer counts 296 six-packs but the packing list says 300. What is the best move?',
          replies: ['Argue that the count must be wrong', 'Say nothing and drive away', 'Write the real count on the receipt, both sign it, and fix the invoice or ship the rest'],
          right: 2,
          why: 'A signed receipt with the real count protects both sides and lets you fix the invoice or send the missing four. Hiding or arguing damages trust.',
        },
      },
      {
        code: {
          title: 'Reply to Dana',
          kind: 'write',
          prompt: 'Write the email reply to Dana: confirm 300 six-packs of marigolds and 240 four-inch petunias for week 18, give the price, say when you will send the invoice, and thank her.',
          starter: 'Hi Dana, ok.',
          tests: [
            { name: 'Between 50 and 130 words', words: [50, 130] },
            { name: 'Addresses Dana by name', uses: 'Dana' },
            { name: 'Gives 300 six-packs', uses: '300' },
            { name: 'Gives 240 pots', uses: '240' },
            { name: 'Names week 18', uses: 'week 18', flags: 'i' },
            { name: 'Mentions the invoice', uses: 'invoice', flags: 'i' },
            { name: 'Thanks her', uses: 'thank', flags: 'i' },
          ],
          hints: [
            'Start with her name and a clear yes: "Hi Dana, we can fill your order."',
            'List the quantities, the week, the price and when the invoice follows. Close with thanks.',
          ],
          solution: 'Hi Dana, thank you for the order. We can fill it: 300 six-packs of marigolds at $2.10 and 240 four-inch petunias at $2.75, ready for pickup in week 18. With the 5 percent volume discount the total is $1,225.50. I will email the invoice, net 30, once you send the purchase order number. Please let me know if the delivery day changes. We appreciate your business.',
          review: 'A good reply says yes clearly, repeats quantities, price and week, states the next step (the PO and the invoice) and is polite without padding.',
          after: 'She can now check every number in thirty seconds. That is a good reply.',
        },
      },
      {
        note: {
          prompt: 'List the four order documents in the order they appear, with one phrase on what each one does.',
          example: 'Quote: my offer and price. PO: her order. Packing list: what is on the truck. Invoice: the bill.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Next case: the owner wants a plan for next spring on one sheet, and you build it in a spreadsheet.' },
    ],
    recap: [
      'Before saying yes to an order, check the schedule, the bench space and the margin.',
      'A quote offers, a purchase order orders, a packing list counts the load and an invoice bills it, often net 30.',
      'A 10 percent discount cuts a 40 percent margin to about 33 percent. Work it out before agreeing.',
      'Check your state\'s nursery license rules, and settle counts on a signed delivery receipt.',
    ],
    words: [
      { term: 'quote', means: 'a written offer of what you will supply and at what price' },
      { term: 'purchase order', means: 'the buyer\'s written order with a number, often called a PO' },
      { term: 'packing list', means: 'a counted list of what is on the truck' },
      { term: 'invoice', means: 'the bill for an order, with payment terms such as net 30' },
      { term: 'net 30', means: 'payment is due within 30 days of the invoice date' },
      { term: 'resale certificate', means: 'a form a retailer gives so a wholesale sale is not charged sales tax; rules differ by state' },
    ],
    homework: {
      deed: 'Write a mock quote and invoice for an imaginary plant order',
      how: '1. Choose two plants and look up a local garden center\'s retail prices to guess wholesale (about half). 2. Invent a buyer and a small order. 3. In a spreadsheet or document write a quote with prices and a valid-until date. 4. Make an invoice with the same lines, a total and terms of net 30. 5. Add a two-sentence cover email. Keep all three pages.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'hort201-12',
    title: 'A crop plan in a spreadsheet',
    minutes: 13,
    goals: [
      'Set up a crop plan with inputs and formulas, not typed totals',
      'Check a sheet by hand before trusting it',
      'Summarize a plan for an owner in three sentences',
    ],
    steps: [
      {
        say: "The owner has 600 square feet of bench for spring. She asks which crops, how many, and what they earn. She wants one sheet and three sentences.",
        board: {
          title: 'HORT 201 · Lesson 12: A crop plan sheet',
          lines: [
            'Columns: crop, pots, spacing, space, costs, profit',
            'Formulas in cells; prices typed once, in inputs',
            'Check one row by hand before trusting any',
            'Three sentences for the owner',
          ],
        },
      },
      { say: 'Nurseries work in Excel or Google Sheets. The tool matters less than the habit: numbers in one place, formulas doing the arithmetic.' },
      {
        say: 'Here are the columns for three crops. Each row is a crop, and the formulas in the right columns do the work.',
        board: {
          title: 'The sheet, column by column',
          lines: [
            'A crop, B pots, C spacing, D ft², E cost, F price, G profit',
            'D2: =B2*C2^2/144   (square feet of bench)',
            'G2: =B2*(F2-E2)   (profit on the crop)',
            'Totals row: =SUM(D2:D4) and =SUM(G2:G4)',
          ],
        },
      },
      { say: 'The square feet come from lesson four: each pot takes spacing squared in square inches, and 144 square inches make a foot.' },
      { say: 'Name the sheet and its tabs plainly, such as "Spring plan" and "Inputs." You will open it again in a year and need to know what it is.' },
      {
        solve: {
          title: 'Bench space for one row',
          prompt: 'Row 2 of the sheet has 400 pots at 8-inch spacing. By hand, how many square feet of bench is that, to one decimal place?',
          answer: 177.8,
          tolerance: 0.3,
          unit: 'ft²',
          accept: ['177.78', '177.8 sq ft'],
          hints: [
            'Each pot takes 8 × 8 = 64 square inches.',
            '400 × 64 ÷ 144.',
          ],
          solution: '8² = 64 square inches a pot. 400 × 64 = 25,600 square inches. ÷ 144 = 177.8 ft².',
          after: 'That hand number is your check. If the sheet says anything else, one of them is wrong.',
        },
      },
      {
        say: 'A few rules keep a sheet honest. They are boring, and they are what separate a plan from a guess.',
        board: {
          title: 'Habits of a good sheet',
          lines: [
            'Prices, costs and loss rates in labeled input cells',
            'Formulas refer to inputs; no numbers typed inside',
            'One idea per cell, units in the header',
            'Check one row by hand with a calculator',
            'Save a copy before big changes',
          ],
        },
      },
      {
        check: {
          ask: 'After you add a fourth crop in a new row, the total space cell still shows the old number. What is the likely cause?',
          replies: ['The SUM range was not extended to include the new row', 'The pots are too small', 'The spacing is wrong', 'The prices are too high'],
          right: 0,
          why: 'A SUM covers only the cells you gave it. A new row below the range is left out. Extend the range, then check against a hand total.',
        },
      },
      {
        say: 'A few formulas will carry you through most nursery sheets. Learn these and you can build almost any plan.',
        board: {
          title: 'Formulas you will use',
          lines: [
            '=SUM(D2:D4)   add a column',
            '=ROUNDUP(B2/(1-H2),0)   plugs with loss rate in H2',
            '=(F2-E2)/F2   margin',
            '=IF(D5>600,"Over","OK")   warns if space runs out',
          ],
        },
      },
      {
        solve: {
          title: 'Total profit for the plan',
          prompt: 'Three crops: 400 pots (price $2.50, cost $1.35), 300 six-packs (price $2.10, cost $1.05) and 120 baskets (price $14.00, cost $8.50). What is the total profit, in dollars?',
          answer: 1435,
          tolerance: 5,
          unit: 'dollars',
          accept: ['$1,435', '1,435'],
          hints: [
            'Profit per crop is quantity × (price − cost). The first is 400 × 1.15.',
            'The three are 460, 315 and 660. Add them.',
          ],
          solution: '400 × (2.50 − 1.35) = 460. 300 × (2.10 − 1.05) = 315. 120 × (14.00 − 8.50) = 660. Total 460 + 315 + 660 = $1,435.',
        },
      },
      { say: 'Round money to cents and plant counts up to whole plants. A sheet that shows 255.3 plugs is not telling anyone how many trays to fill.' },
      { say: 'The power of a sheet is the what-if. Change one input, such as the price down 10 percent, and every total moves. Show the owner a low case too.' },
      {
        check: {
          ask: 'The owner asks what profit looks like if only 80 percent of the plants sell. What is the best way to answer?',
          replies: ['Retype every price by hand', 'Say it cannot be known', 'Add a "percent sold" input cell and make the revenue formulas use it'],
          right: 2,
          why: 'One input that every formula reads turns a hard question into a changed cell. Retyping invites mistakes, and "cannot be known" is not an answer.',
        },
      },
      {
        lab: {
          title: 'Auditing a sheet that looks wrong',
          at: 0,
          intro: 'Come to the demonstration table. Marisol printed the crop sheet a new hire made, with a sticky note: "something is off."',
          steps: [
            {
              do: 'Read the first row and its formula',
              see: 'Row 2 holds 400 pots at 8-inch spacing, and its space cell shows 22.2. The formula is =B2*C2/144.',
            },
            {
              do: 'Compare with your hand check',
              ask: 'By hand you found about 178 ft². What is wrong with the formula?',
              replies: ['It does not square the spacing, so C2 should be C2^2', 'It divides by the wrong number', 'It adds instead of multiplying'],
              right: 0,
              why: 'Spacing is a length. Each pot takes spacing times spacing of bench. 400 × 8 ÷ 144 is 22.2; squaring the 8 gives 177.8.',
            },
            {
              do: 'Fix it and read the cell again',
              see: 'With =B2*C2^2/144 the cell shows 177.8 ft², matching your hand check.',
            },
            {
              do: 'Add a warning for the bench limit',
              ask: 'The bench is 600 ft² and the total sits in D5. Which formula warns you if you are over?',
              replies: ['=SUM(D2:D4)', '=D5*600', '=IF(D5>600,"Over","OK")'],
              right: 2,
              why: 'IF tests a condition and shows a word, so a quick glance tells you whether you fit. The others just add or multiply.',
            },
          ],
          record: 'In your own words: how do you check a sheet you did not build?',
          after: 'A calculator and one row by hand will catch most of what a sheet hides.',
        },
      },
      {
        say: 'The owner will not read the sheet. She will read three sentences. Say what to grow, what it earns, and what could go wrong.',
        board: {
          title: 'The owner\'s three sentences',
          lines: [
            '1 What to grow and how much, on how much bench',
            '2 What it should earn, and the low case',
            '3 The main risk and what you will watch',
            'Offer the sheet; do not make her open it',
          ],
        },
      },
      {
        explain: {
          ask: 'In your own words: why keep prices and costs in input cells instead of typing them into each formula?',
          look: ['change', 'one place', 'formulas', 'mistakes'],
          model: 'If a price lives in one input cell, changing it updates every formula that reads it. Typed numbers hide inside formulas, so one gets missed. Inputs make what-if questions and checking easy.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Keep a note of any number you guessed, with the word "estimate." An owner trusts a plan that says what it does not know.' },
      { say: 'That closes the job unit. Next it is your turn: unit four is a real project of your own, start to finish.' },
    ],
    recap: [
      'Put prices, costs and loss rates in labeled input cells. Formulas should refer to them, not hold typed numbers.',
      'Space in a crop row = pots × spacing² ÷ 144. SUM, ROUND, IF and a margin formula cover most nursery sheets.',
      'Check one row by hand. A formula that does not square the spacing, or a SUM that skips a row, is the usual slip.',
      'Give the owner three sentences: what to grow, what it earns with a low case, and the main risk.',
    ],
    words: [
      { term: 'input cell', means: 'a labeled spreadsheet cell that holds a number others read, such as a price' },
      { term: 'formula', means: 'a calculation in a cell that starts with = and refers to other cells' },
      { term: 'what-if', means: 'changing one input to see how the results move' },
      { term: 'audit', means: 'checking someone\'s numbers against a hand calculation' },
    ],
    homework: {
      deed: 'Build a three-crop spreadsheet plan with formulas',
      how: '1. Open a free spreadsheet (Google Sheets or LibreOffice Calc). 2. Make columns for crop, pots, spacing, square feet, cost, price and profit, with three crops. 3. Use formulas for space and profit, and a SUM total. 4. Check one row by hand with a calculator. 5. Add a "percent sold" input and see how profit changes at 80 percent. 6. Write three sentences for an imaginary owner and keep the sheet.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'hort201-13',
    title: 'Your project: plan a small crop from seed to sale',
    minutes: 13,
    goals: [
      'Choose a crop and a count, and plan backward from a date',
      'Work out cost per plant from a real shopping list',
      'Set a success target you can measure',
    ],
    steps: [
      {
        say: "Unit four is yours. Over four sittings you will grow a small crop from seed, at home, and give it to someone or sell it. Today you plan it.",
        board: {
          title: 'HORT 201 · Lesson 13: Plan your crop',
          lines: [
            'The project: seed to sale-size plants, at home',
            'Choose the crop and the count',
            'Plan backward from your date',
            'Cost per plant, and a target you can measure',
          ],
        },
      },
      { say: 'It takes weeks, so the four lessons are four sittings spread across them: plan, sow, check and improve, then finish and show.' },
      {
        say: 'Here is the shape of the whole project. Each homework is that step, done in real life, and the work you keep is a log, photos and a one-page summary.',
        board: {
          title: 'The project in four sittings',
          lines: [
            '13 Plan: crop, count, dates, budget, target',
            '14 Sow: set up the tray and start the log',
            '15 Check: count, fix, improve',
            '16 Finish: harden off, price, show, name it',
          ],
        },
      },
      { say: 'Choose marigolds or basil. Both grow well from seed indoors, take about six to eight weeks to reach sale size and tell you quickly when you slip.' },
      { say: 'The seed packet is your crop sheet. It gives days to germinate, days to maturity, the sowing depth and the temperature. Read all of it.' },
      { say: 'Pick a number. Twenty-four plants fits a windowsill or a plain shop light and a tray, and is plenty for a first crop.' },
      {
        say: 'Some seeds will not sprout and some seedlings will die. A beginner can expect roughly four out of five seeds to become good plants.',
        board: {
          title: 'How many seeds?',
          lines: [
            'Want 24 good plants; expect about 80% of seeds to make one',
            'Seeds = 24 ÷ 0.80 = 30',
            'Sow 30 cells, with two seeds a cell if you like',
            'Plan one tray with room for the spare',
          ],
        },
      },
      {
        say: 'Now the date. Pick the day you want plants to hand over, count back the packet\'s days, and add a week of cushion.',
        board: {
          title: 'Backward to a sowing date',
          lines: [
            'Sale or hand-over date: May 12',
            'Packet: 56 days to sale size',
            'Add 7 days of cushion: 63 days in all',
            'May 12 − 63 days = March 10',
          ],
        },
      },
      {
        solve: {
          title: 'Your sowing date',
          prompt: 'A packet says 49 days to sale size. You add 7 days of cushion, and you want plants ready on May 20. On which date do you sow? Write the month and day, such as April 3.',
          answer: 'March 25',
          accept: ['Mar 25', '3/25', 'March 25th', '25 March'],
          hints: [
            '49 + 7 = 56 days before May 20.',
            'May 20 back to April 30 is 20 days; April 30 back to March 31 is 30 more; then 6 more.',
          ],
          solution: '49 + 7 = 56 days. May 20 minus 20 days is April 30, minus 30 more is March 31, minus 6 more is March 25.',
          after: 'Put that date on your calendar with a reminder. A project dies when the sowing day slides.',
        },
      },
      { say: 'Space and light come next. You need a spot that stays about room temperature and a lot of light. A bright south window is often not enough.' },
      { say: 'A cheap plug-in shop light hung a few inches above the plants works well, raised as they grow. Follow the instructions that come with it.' },
      {
        say: 'Count the costs of your supplies and divide by what you finish. Reused items like a light count only as the share this crop uses.',
        board: {
          title: 'Cost per plant',
          lines: [
            'Add what you bought: seed, mix, tray, labels, pots',
            'Count reused items (a light) only as your share',
            'Divide by plants you FINISH, not seeds you sow',
            'Price later: cost ÷ (1 − margin)',
          ],
        },
      },
      {
        solve: {
          title: 'Cost per plant',
          prompt: 'You spend $9 on seed, mix and labels and $6 on pots, and count $5 as this crop\'s share of the light and tray. You finish 24 plants. What did each plant cost, to the nearest cent?',
          answer: 0.83,
          tolerance: 0.01,
          unit: 'dollars',
          accept: ['$0.83', '0.83', '83 cents'],
          hints: [
            'Total spent is 9 + 6 + 5.',
            'Divide by 24 plants finished.',
          ],
          solution: 'Total = 9 + 6 + 5 = $20. Cost per plant = 20 ÷ 24 = $0.83.',
        },
      },
      {
        check: {
          ask: 'You sow 30 cells and expect 24 good plants. Which number do you divide your total cost by to get cost per plant?',
          replies: ['30, the cells you sowed', '24, the plants you expect to finish', '12, half the plants', '60, the seeds'],
          right: 1,
          why: 'Cost per plant is what each finished plant cost you. Dividing by the sowing count hides the cost of plants that died. Use the number you expect to finish.',
        },
      },
      {
        say: 'Last, decide how you will know it worked. Write it before you start, so the project cannot move the goalposts afterward.',
        board: {
          title: 'Your one-page plan',
          lines: [
            'Crop and count; sowing date and hand-over date',
            'Where it grows, and the light you will use',
            'Budget and cost per plant',
            'Success target you can count',
            'What you will record each sitting',
          ],
        },
      },
      {
        check: {
          ask: 'Which of these is a good, measurable success target for your project?',
          replies: ['Grow some nice plants', 'Try my best', 'At least 20 of 24 plants at sale size by May 12', 'Spend as little as possible'],
          right: 2,
          why: 'A good target has a count and a date, so at the end you can say yes or no. "Nice" and "my best" cannot be checked afterward.',
        },
      },
      {
        note: {
          prompt: 'Write your success target in one sentence, with a number and a date, and one reason it matters to you.',
          example: 'At least 20 of 24 marigolds at sale size by May 12, so I can give a flat to my aunt.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Next sitting is sowing day. Your plan page and your supplies are all you need.' },
    ],
    recap: [
      'Choose marigolds or basil, a count such as 24, and read the seed packet like a crop sheet.',
      'Seeds = good plants wanted ÷ about 0.80. Sowing date = hand-over date minus packet days minus a week of cushion.',
      'Cost per plant = total cost (a reused item at your share) ÷ plants finished.',
      'Write a success target with a count and a date before you start.',
    ],
    words: [
      { term: 'days to maturity', means: 'the days from sowing to a plant at the size on the seed packet' },
      { term: 'cushion', means: 'extra days built into a plan so slow batches still make the date' },
      { term: 'success target', means: 'a measurable goal written before the project starts' },
      { term: 'cost per plant', means: 'total cost divided by the number of finished plants' },
    ],
    homework: {
      deed: 'Write your one-page crop plan and buy supplies',
      how: '1. Choose marigolds or basil and read the whole seed packet. 2. Choose your count (24 is a good start), your hand-over date and your sowing date by counting backward from the packet\'s days plus 7. 3. Pick a spot and a light. 4. Make a shopping list with real prices, buy it (seed, a tray with a drain, bagged seed-starting mix, labels, a spray bottle) and work out cost per plant. 5. Write your success target and put your sowing date on a calendar.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'hort201-14',
    title: 'Your project: sow the tray and start the log',
    minutes: 13,
    goals: [
      'Prepare a clean tray and properly damp mix',
      'Sow, label and cover a tray the way a nursery does',
      'Start a project log you will keep until the end',
    ],
    steps: [
      {
        say: "Today is sowing day. It is quiet work, and almost everything that goes wrong later is decided in these twenty minutes.",
        board: {
          title: 'HORT 201 · Lesson 14: Sow your tray',
          lines: [
            'A clean tray and damp mix',
            'Depth, spacing and labels',
            'Warmth, light and the dome',
            'The project log, started today',
          ],
        },
      },
      {
        say: 'Start clean. Old dirt in a tray carries the fungi that cause damping-off, so wash the tray in hot soapy water and rinse it well.',
        board: {
          title: 'Setting up',
          lines: [
            'Wash tray and cells in hot soapy water; rinse',
            'Pour mix in a bucket and add water a little at a time',
            'It should feel like a wrung-out sponge',
            'Fill cells, tap them level, do not pack',
          ],
        },
      },
      { say: 'Squeeze a handful. A few drops of water, and the ball holds its shape and crumbles when you poke it. Streams of water mean too wet.' },
      {
        say: 'Now sow. The packet tells you how deep. Many seeds go about twice their own thickness, and tiny ones lie on the surface under a pinch of mix.',
        board: {
          title: 'Sowing',
          lines: [
            'Depth: what the packet says, about 1/4 inch for these',
            'Two seeds a cell; thin to the stronger later',
            'Label the tray: crop, date, how many',
            'Mist gently, then put the dome on',
            'Warm spot; the packet gives the temperature',
          ],
        },
      },
      {
        check: {
          ask: 'Why do many growers put two seeds in each cell?',
          replies: ['Insurance: not every seed sprouts, and you thin to the stronger seedling later', 'Two plants always grow better together', 'It uses less mix', 'It cuts the cost of seed in half'],
          right: 0,
          why: 'A cell with no plant wastes a place on the bench. Two seeds make an empty cell unlikely, and you snip the weaker seedling when both come up.',
        },
      },
      { say: 'The dome holds humidity so the mix does not dry out before the seeds sprout. Check it once a day and lift it for a minute to let air in.' },
      { say: 'Check the mix by touch each day. The top should dry slightly between waterings, and the tray should feel light when it needs water.' },
      { say: 'Once most cells show green, take the dome off. Damp, still air under it is exactly what damping-off wants.' },
      {
        solve: {
          title: 'Germination at day 7',
          prompt: 'You sowed 60 seeds in 30 cells. On day 7, 26 of the 30 cells show at least one sprout. What percent of cells have sprouted, to one decimal place?',
          answer: 86.7,
          tolerance: 0.2,
          unit: 'percent',
          accept: ['86.67', '86.7%'],
          hints: [
            'Divide the cells with a sprout by the cells sown.',
            '26 ÷ 30, then multiply by 100.',
          ],
          solution: '26 ÷ 30 = 0.8667, so 86.7 percent of the cells have a sprout.',
          after: 'Write it in your log along with the date. Next sitting you will compare it with your plan.',
        },
      },
      { say: 'Once sprouts show green they need strong light. Plan on a shop light for fourteen to sixteen hours a day, a few inches above the leaves.' },
      { say: 'Cool seedlings stay stocky and warm ones stretch. If the room is hot, keep the tray away from the heater and the sunniest glass.' },
      { say: 'A plug-in timer does the switching. Keep its plug and the light\'s cord off the wet tray, and set the tray on a waterproof saucer.' },
      {
        say: 'Now the log. It is the proof that you did the work and the tool that lets you improve it. Keep the columns the same at every sitting.',
        board: {
          title: 'Your project log',
          lines: [
            'Date and day number since sowing',
            'Temperature low and high; light hours',
            'What you did: watered, thinned, moved',
            'Counts: sprouted, thinned, lost',
            'A photo with the label in it',
          ],
        },
      },
      {
        lab: {
          title: 'Sowing a tray at the table',
          at: 0,
          intro: 'Come to the demonstration table. Marisol set out a clean tray, a bucket of dry mix, a cup of seed and a jug.',
          steps: [
            {
              do: 'Dampen the mix and squeeze a handful',
              see: 'Water streams out of your fist when you squeeze, and the mix looks soupy.',
            },
            {
              do: 'Decide what to do',
              ask: 'The mix is too wet. What do you do?',
              replies: ['Stir in dry mix until a squeeze gives only a few drops', 'Fill the cells anyway', 'Add more water to even it out'],
              right: 0,
              why: 'Soupy mix has no air, and seed and roots suffocate. Add dry mix until a squeeze gives a few drops.',
            },
            {
              do: 'Sow two seeds a cell, cover lightly, label and dome',
              see: 'You mist the tray, write the crop and date on a label and fit the dome. Beads of water gather on the underside of the lid.',
            },
            {
              do: 'Check the tray on day 4',
              ask: 'Cell 17 has white fuzz on the surface and no sprout. What do you do?',
              replies: ['Lift off the moldy top layer, vent the dome and water a little less', 'Pour water over it to wash it off', 'Add a second tray on top'],
              right: 0,
              why: 'Surface mold means too wet and still. Removing it, venting the dome and watering less addresses the cause. More water makes it worse.',
            },
          ],
          record: 'In your own words: what three signs tell you a sown tray is set up well?',
          after: 'Damp but not soupy, shallow and labeled, warm and covered. That is a good start.',
        },
      },
      {
        check: {
          ask: 'On day 3 nothing has come up. What do you do first?',
          replies: ['Dig up a few seeds to look', 'Pour on extra water', 'Check the packet\'s days to germinate and the room temperature', 'Throw the tray out and start again'],
          right: 2,
          why: 'Seeds may simply need more days or more warmth. The packet gives both, so compare it with your room before changing anything.',
        },
      },
      {
        note: {
          prompt: 'Write your sowing date and what you will check on day 4 and day 7.',
          example: 'Sown March 25. Day 4: lift the dome, look for mold. Day 7: count sprouted cells.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Take a photo of the tray with its label in the frame, and enter the first line in your log. That is day zero.' },
    ],
    recap: [
      'Wash the tray, damp the mix to a wrung-out sponge, fill without packing.',
      'Sow at the packet\'s depth, two seeds a cell, label crop and date, mist and dome. Lift the dome once most are up.',
      'Sprouts need light for about 14 to 16 hours a day, a few inches away. Keep plugs and cords off the wet tray.',
      'Keep a log with the same columns every sitting: date, temperature, what you did, counts and a photo.',
    ],
    words: [
      { term: 'germination', means: 'a seed sprouting; germination rate is the share of seeds that do' },
      { term: 'thinning', means: 'removing the weaker seedlings so the strongest one has room' },
      { term: 'humidity dome', means: 'a clear lid that holds moist air over a seed tray' },
      { term: 'project log', means: 'dated notes with the same columns each time, showing what you did and saw' },
    ],
    homework: {
      deed: 'Sow your tray and write the first log entry',
      how: '1. Wash the tray in hot soapy water. 2. Dampen the mix until a squeezed handful gives a few drops and holds its shape. 3. Fill the cells, sow two seeds in each at the depth on the packet, cover lightly, label the tray with crop and date, mist and add the dome. 4. Put it somewhere warm, and set the light on a timer once sprouts show. 5. Take a photo with the label in it and write day 0 in your log, with temperature and what you did.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'hort201-15',
    title: 'Your project: check the crop and improve it',
    minutes: 13,
    goals: [
      'Measure your crop against the plan with real counts',
      'Thin, feed and pot up at the right moments',
      'Change one thing at a time and record what happened',
    ],
    steps: [
      {
        say: "A week or two on, your tray looks different every day. Today you stop and compare it with your plan, then fix what needs fixing.",
        board: {
          title: 'HORT 201 · Lesson 15: Check and improve',
          lines: [
            'Count what you have against what you planned',
            'Thin, water, light and a first feed',
            'Change one thing at a time',
            'Pot up, scout and write it down',
          ],
        },
      },
      { say: 'Start by counting, because feelings mislead. How many cells sprouted, how many seedlings are healthy, how tall are they, and what does the log say?' },
      {
        say: 'Then the routine care that nurseries do. Each item protects the crop from a different failure.',
        board: {
          title: 'Care in the first weeks',
          lines: [
            'Thin to the strongest seedling; snip, do not pull',
            'Dome off once most are up',
            'Water from below; let the top dry between waterings',
            'Light a few inches above; raise it as they grow',
            'A small fan or a daily brush of the tops builds stout stems',
          ],
        },
      },
      { say: 'Be honest in the count. A seedling that looks half dead on Monday and recovers is still a plant; one that is gone is gone. Write what is true.' },
      { say: 'Growers brush seedlings gently, or give them a little moving air. The stems respond by growing short and thick instead of tall and weak.' },
      {
        say: 'When the first true leaves open, the seed\'s own food runs low. Begin a light feed. Weak and often is safer than strong.',
        board: {
          title: 'Feeding seedlings',
          lines: [
            'First true leaves open: start feeding',
            'Use the label, at a quarter of full strength to begin',
            'Plain water between feedings',
            'White crust on the mix means salts: flush it',
            'More fertilizer is not better',
          ],
        },
      },
      {
        solve: {
          title: 'Quarter strength',
          prompt: 'The fertilizer label says full strength is 1 tablespoon per gallon. One tablespoon is 3 teaspoons. How many teaspoons per gallon is a quarter-strength mix?',
          answer: 0.75,
          tolerance: 0.02,
          unit: 'teaspoons per gallon',
          accept: ['3/4', '3/4 tsp', '0.75 tsp'],
          hints: [
            'Convert full strength to teaspoons first: 1 tablespoon is 3 teaspoons.',
            'A quarter of 3.',
          ],
          solution: '1 tablespoon = 3 teaspoons. A quarter of 3 is 0.75 teaspoon per gallon.',
          after: 'Mix only what you will use. Always read the label on your own product; this is only an example.',
        },
      },
      {
        check: {
          ask: 'Your seedlings are tall, pale and leaning toward the window. What helps most?',
          replies: ['Water them more', 'Move the light closer, run it longer and keep them cooler', 'Double the fertilizer', 'Put the dome back on'],
          right: 1,
          why: 'Stretched, pale seedlings are reaching for light. More light, kept close, with cooler nights, gives short, sturdy plants. Water or fertilizer will not fix it.',
        },
      },
      {
        solve: {
          title: 'How well is it going?',
          prompt: 'You sowed 30 cells. At week 3, 24 cells hold a healthy seedling. What percent of the cells gave a healthy plant?',
          answer: 80,
          tolerance: 0.5,
          unit: 'percent',
          accept: ['80%', '80 percent'],
          hints: [
            'Divide healthy cells by cells sown.',
            '24 ÷ 30, then multiply by 100.',
          ],
          solution: '24 ÷ 30 = 0.80, so 80 percent of the cells have a healthy plant.',
          after: 'Compare with your plan: 20 of 24 is 83 percent. You are close. Write the gap in your log.',
        },
      },
      {
        say: 'When something is wrong, resist the urge to change everything. A simple loop works for a nursery and for you.',
        board: {
          title: 'Improving, one step at a time',
          lines: [
            'Write the problem you saw, with a count or a photo',
            'Guess the likeliest cause',
            'Change ONE thing',
            'Check again in three days',
            'Record what happened',
          ],
        },
      },
      {
        check: {
          ask: 'You moved the light closer, changed the fertilizer and changed your watering in one week, and the plants looked better. What did you learn?',
          replies: ['It was the light', 'It was the fertilizer', 'It was the watering', 'You cannot tell which change helped, because you changed three things at once'],
          right: 3,
          why: 'With three changes together you cannot know which one worked, or whether one hurt. Change one thing, wait, then change the next.',
        },
      },
      { say: 'Do not rush the feed. Seedlings that grow slowly at first are building roots, and strong fertilizer on small roots only burns them.' },
      { say: 'If roots circle the bottom of a cell or leaves crowd, move a seedling to a small pot with fresh mix. Hold it by a leaf, never the stem.' },
      { say: 'Scout weekly like lesson seven: a sticky card and a hand lens. Fungus gnats are the common indoor pest of seedlings in wet mix.' },
      {
        lab: {
          title: 'Reading your own tray at week three',
          at: 0,
          intro: 'Come to the demonstration table. Finn set out three trays like the ones you will have. Tell me what you would change.',
          steps: [
            {
              do: 'Look at tray A',
              see: 'Seedlings are tall and thin with small, pale leaves, and all lean the same way. The lamp sits two feet above them.',
            },
            {
              do: 'Choose the one change for tray A',
              ask: 'What single change do you make first?',
              replies: ['Lower the light to a few inches above the plants', 'Add fertilizer', 'Water more often'],
              right: 0,
              why: 'The plants are reaching for light that is too far away. Move the lamp close and check in three days.',
            },
            {
              do: 'Look at tray B',
              see: 'A few seedlings are lying down at the soil line with thin, brown stems. The mix is wet, and the dome is still on.',
            },
            {
              do: 'Choose the response for tray B',
              ask: 'What do you do?',
              replies: ['Remove the dome, remove the fallen seedlings, and water less', 'Water more to help them stand', 'Add more seeds on top'],
              right: 0,
              why: 'That is damping-off. Take away the wet, still conditions and the sick plants. Healthy ones can carry on if the air moves and the mix dries a little.',
            },
            {
              do: 'Look at tray C',
              see: 'A white crust lies on the mix and leaf edges are brown. You have fed at full strength every watering.',
            },
            {
              do: 'Choose the response for tray C',
              ask: 'What do you do?',
              replies: ['Water with plain water until it drains freely, then feed at quarter strength', 'Add more fertilizer', 'Let it dry out completely'],
              right: 0,
              why: 'The crust and brown edges point to salts. Flush with clean water, then feed weaker.',
            },
          ],
          record: 'In your own words: which of these three problems might be yours, and what single change would you make?',
          after: 'One change, three days, a note in the log. That loop is all of crop care.',
        },
      },
      {
        note: {
          prompt: 'Write your three numbers (cells sprouted, healthy seedlings, percent) and the one thing you will change.',
          example: '27 cells sprouted, 24 healthy, 80 percent. I will lower the lamp to 3 inches.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Plan the next sitting before you stop: a date for the recheck, and the one number you will count. Put it in the log.' },
      { say: 'A tray left alone drifts. A tray you measure and adjust gets better every week. That is the real skill.' },
    ],
    recap: [
      'Count first: cells sprouted, healthy seedlings, percent of cells with a healthy plant, and compare with your plan.',
      'Thin by snipping, take the dome off once most are up, water from below, keep light close, and feed weak once true leaves open.',
      'Tall and pale means more light; fallen at the soil line means damping-off; crust and brown edges mean salts.',
      'Change one thing at a time, check in three days and record the result.',
    ],
    words: [
      { term: 'true leaves', means: 'the first leaves that look like the adult plant, after the seed leaves' },
      { term: 'quarter strength', means: 'a fertilizer solution mixed at one fourth of the label\'s full rate' },
      { term: 'potting up', means: 'moving a seedling into a larger pot with fresh mix' },
      { term: 'leggy', means: 'tall, thin and pale, usually from too little light' },
    ],
    homework: {
      deed: 'Check your tray against your plan and fix one thing',
      how: '1. Count the cells sprouted, the healthy seedlings, and work out the percent of cells with a healthy plant. 2. Compare with your success target and write the gap. 3. Thin to one seedling a cell by snipping the weaker. 4. Choose ONE problem (too tall, too wet, too pale) and make ONE change. 5. Photograph the tray and write a log entry with the counts and the change, then plan to recheck in three days.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'hort201-16',
    title: 'Your project: finish it, show it and name it',
    minutes: 13,
    goals: [
      'Harden off, label and price your plants',
      'Write a one-page summary with real numbers',
      'Describe the project honestly on a résumé and in an interview',
    ],
    steps: [
      {
        say: "Weeks have passed and your plants are close to the size on your plan. Today we finish well, and learn how to show what you did.",
        board: {
          title: 'HORT 201 · Lesson 16: Finish and show it',
          lines: [
            'Harden off, label, price',
            'A one-page summary with numbers',
            'A résumé line and a 60-second story',
            'What to learn next',
          ],
        },
      },
      { say: 'Plants raised under a lamp are soft. Before they go outdoors they need a week or so of hardening off, so wind and sun do not shock them.' },
      {
        say: 'This is the same routine Marisol uses on the seedling rack. Go slowly, and bring plants in whenever the weather turns.',
        board: {
          title: 'Hardening off',
          lines: [
            'Day 1: shade outdoors for an hour or two',
            'Add an hour and a little more sun each day',
            'Bring them in on cold or windy nights',
            'Basil dislikes nights under about 50°F',
            'By day 7 to 10: full sun, if the weather allows',
          ],
        },
      },
      { say: 'Then label them. A plant with a clear tag looks cared for, and a tag answers the questions a buyer or a friend will ask.' },
      {
        say: 'Put the price on a card as well, even if you are giving the plants away. It shows what the plant is worth and what the project cost.',
        board: {
          title: 'The tag and price card',
          lines: [
            'Plant name and whether it likes sun or shade',
            'Height and spacing when grown',
            'Water and care in one line',
            'Price: cost ÷ (1 − margin)',
            'Your name or project name',
          ],
        },
      },
      {
        solve: {
          title: 'Price one plant',
          prompt: 'Your cost per plant is $0.83. You want a 40 percent margin. What price do you put on the card, to the nearest cent?',
          answer: 1.38,
          tolerance: 0.02,
          unit: 'dollars',
          accept: ['$1.38', '1.38', '1.39'],
          hints: [
            'Price = cost ÷ (1 − margin).',
            '0.83 ÷ 0.60.',
          ],
          solution: 'Price = 0.83 ÷ (1 − 0.40) = 0.83 ÷ 0.60 = $1.38.',
          after: 'Check it against a local garden center. If yours is far higher, your cost or your margin needs a look.',
        },
      },
      {
        check: {
          ask: 'You would like to sell your extra plants at a weekend market. What do you do first?',
          replies: ['Set up a table and start', 'Ship plants to a friend in another state', 'Check city, county and state rules for selling plants, including any permit', 'Raise the price to cover the risk'],
          right: 2,
          why: 'A few plants given to friends is simple, but selling can need a permit or license, and shipping plants between states has its own rules. Check yours first.',
        },
      },
      {
        say: 'Now put it on one page. A person who reads it for a minute should know what you planned, what happened and what you would do again.',
        board: {
          title: 'Your one-page summary',
          lines: [
            'The goal and plan, in two lines',
            'What you did, with the key dates',
            'The numbers: sown, sprouted, finished, percent',
            'Cost per plant and price',
            'What you changed and what you would do next time',
          ],
        },
      },
      {
        solve: {
          title: 'Result against target',
          prompt: 'You sowed 60 seeds in 30 cells, and in the end you have 23 finished plants against a target of 24. What percent of your target did you reach, to one decimal place?',
          answer: 95.8,
          tolerance: 0.2,
          unit: 'percent',
          accept: ['95.83', '95.8%'],
          hints: [
            'Divide what you finished by the target.',
            '23 ÷ 24, then multiply by 100.',
          ],
          solution: '23 ÷ 24 = 0.9583, so you reached 95.8 percent of your target.',
        },
      },
      {
        say: 'Now to name it. A résumé line starts with a strong verb, gives a number, and says what you did, not what a team did.',
        board: {
          title: 'Naming it honestly',
          lines: [
            'Start with a verb: grew, planned, tracked, priced',
            'Add numbers: how many, what percent, how long',
            'Say what YOU did, and no more',
            'Example: Grew 23 marigolds from seed in 10 weeks',
            'Kept a daily log; costed each plant at $0.83',
          ],
        },
      },
      {
        check: {
          ask: 'Which line is the strongest honest résumé entry for this project?',
          replies: ['Expert greenhouse grower', 'Helped with plants', 'Grew 23 marigolds from seed to sale size in 10 weeks; logged temperature and watering', 'Passionate about plants'],
          right: 2,
          why: 'It names what you did, gives numbers and shows habits an employer values. The others claim a title or a feeling and prove nothing.',
        },
      },
      { say: 'An interviewer may ask about it. Use a sixty-second story: the situation, what you did, the result, and what you learned.' },
      {
        code: {
          title: 'Your sixty-second story',
          kind: 'write',
          prompt: 'Write your project story in four to six sentences: what you set out to do, what you did, the result with numbers, and what you would change.',
          starter: 'I grew some plants.',
          tests: [
            { name: 'Between 45 and 130 words', words: [45, 130] },
            { name: 'Four to six sentences', sentences: [4, 6] },
            { name: 'Uses at least two numbers', count: '\\d+', min: 2 },
            { name: 'Says what you learned or would change', uses: '\\b(learned|next time|changed|would change|would do)\\b', flags: 'i' },
          ],
          hints: [
            'Open with the goal: what you set out to grow and by when.',
            'Give the result with numbers, then end with one thing you would change next time.',
          ],
          solution: 'I wanted to grow 24 marigolds from seed and have them ready by May 12. I sowed 60 seeds in 30 cells, kept a daily log and fixed one problem at a time. By the date I had 23 healthy plants, about 96 percent of my target, at a cost of 83 cents each. The biggest fix was lowering the lamp when the seedlings stretched. Next time I would start thinning a week earlier and hang the light closer from day one.',
          review: 'A good story is short and specific: goal, action, result with numbers, and one honest lesson. It does not boast or hide a setback.',
          after: 'You can say that out loud in a minute. Practice it once before any interview.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why did keeping a log and a plan make this project better than just growing some seedlings?',
          look: ['log', 'plan', 'compare', 'improve'],
          model: 'The plan set a target and dates, and the log recorded what really happened. Comparing them showed what to fix, one change at a time. Without them I would only have a feeling about how it went, and nothing to show anyone.',
        },
      },
      { say: 'Where next? HORT 202, Plant Propagation, teaches cuttings and grafting, so you can make plants without seed. HORT 301 grows vegetables and fruit.' },
      { say: 'Beyond the game, state extension offices run Master Gardener programs, and a nursery owner may let a keen student help in spring. Bring your page.' },
      { say: 'Keep the log, the photos and the summary in one folder. In a year you will be glad you can show exactly what you did.' },
      { pause: 'Any questions about the project, or about anything else in this class? Ask me anything.' },
      { say: 'You planned it, grew it, measured it and told the story. That is a whole piece of real horticulture, and it is yours to keep.' },
    ],
    recap: [
      'Harden off over 7 to 10 days, label with name, light, size and care, and price with cost ÷ (1 − margin).',
      'Check local rules before selling plants, and shipping across state lines.',
      'A one-page summary holds the goal, dates, numbers, cost, price, what you changed and what you would do next time.',
      'A résumé line has a verb, numbers and your own part. A sixty-second story has the situation, action, result and lesson.',
    ],
    words: [
      { term: 'hardening off', means: 'getting indoor-grown plants used to outdoor sun and wind over a week or so' },
      { term: 'margin', means: 'the share of the price that is profit: (price − cost) ÷ price' },
      { term: 'résumé line', means: 'one short entry that says what you did with a number to show it' },
      { term: 'extension', means: 'a state university service that gives free, research-based gardening and farming advice' },
    ],
    homework: {
      deed: 'Finish your plants and write the one-page summary and résumé line',
      how: '1. Harden off your plants over 7 to 10 days, bringing them in on cold nights. 2. Make a tag and price card for each. 3. Give or sell a few, after checking your local rules. 4. Take a photo of the finished tray. 5. Write a one-page summary with the goal, dates, numbers, cost and price, what you changed and what you would do next time. 6. Write one honest résumé line and practice your sixty-second story aloud once.',
    },
  },
];

export const EXAM = [
  {
    ask: 'A grower is comparing coverings for a heated house. Which has the lowest heat loss per square foot?',
    replies: ['Single polyethylene, U about 1.2', 'Single glass, U about 1.1', 'Double-layer poly, U about 0.7', 'A thicker single layer of poly, no air gap'],
    right: 2,
    why: 'Lower U means less heat lost. Double poly traps an insulating air layer, so 0.7 beats single glass or single poly.',
  },
  {
    ask: 'A house covers 1,000 ft² (U 1.0). Inside is 60°F and outside is 20°F. About how many BTU an hour does it lose?',
    replies: ['4,000', '40,000', '60,000', '1,000'],
    right: 1,
    why: 'Q = U × A × ΔT = 1.0 × 1,000 × 40 = 40,000 BTU per hour.',
  },
  {
    ask: 'On a sunny afternoon the ridge vent is open and the house is still too hot. What most directly helps?',
    replies: ['Opening the low side vents so cooler air enters', 'Closing the ridge vent', 'Raising the temperature setting', 'Watering the walkways at night'],
    right: 0,
    why: 'Hot air leaving at the ridge needs replacing. Low vents let cool air in so air keeps flowing through.',
  },
  {
    ask: 'Why do potted plants grow in a soilless mix rather than in garden soil?',
    replies: ['Garden soil is too rich in nutrients', 'Soilless mix keeps big pores for air even after watering', 'Soilless mix never needs fertilizer', 'Perlite feeds the plant'],
    right: 1,
    why: 'Garden soil packs down in a pot and holds water in tiny pores. A soilless mix with perlite or bark keeps roots supplied with air.',
  },
  {
    ask: 'You add 10 oz of a 20-10-20 fertilizer to 100 gallons of water. About how much nitrogen is that?',
    replies: ['50 ppm', '100 ppm', '200 ppm', '150 ppm'],
    right: 3,
    why: '10 oz × 0.20 × 75 = 150 ppm nitrogen.',
  },
  {
    ask: 'A pour-through test shows leachate EC far above range and pH 7.5 in a mix that should be near 6. What is the best response?',
    replies: ['Flush with clear water, then test the water\'s alkalinity', 'Add more fertilizer', 'Stop watering for a week', 'Move the plants to a smaller pot'],
    right: 0,
    why: 'High EC means salt buildup, which flushing fixes. The high pH points to alkaline water, so test and correct it.',
  },
  {
    ask: 'A crop takes 6 weeks as a plug and 5 weeks to finish in a pot. You want it for sale in week 19. When do you sow?',
    replies: ['Week 8', 'Week 13', 'Week 14', 'Week 24'],
    right: 0,
    why: 'Work backward: 19 − 5 = week 14 to transplant, 14 − 6 = week 8 to sow.',
  },
  {
    ask: 'Seedlings have fallen over at the soil line, with thin brown stems, in a cold, soggy flat. What is the likely problem?',
    replies: ['Low light', 'Too much sun', 'Too little fertilizer', 'Damping-off'],
    right: 3,
    why: 'Damping-off pinches stems at the soil line in wet, cold, crowded seedlings.',
  },
  {
    ask: 'A pot costs you $2.00 in all and you want a 60 percent margin. What price do you charge?',
    replies: ['$3.20', '$4.00', '$5.00', '$12.00'],
    right: 2,
    why: 'Price = cost ÷ (1 − margin) = 2.00 ÷ 0.40 = $5.00. A 60 percent markup would be $3.20.',
  },
  {
    ask: 'Chrysanthemums are short-day plants and a grower wants them in bloom in September. In summer she covers them with blackout cloth at night. Why?',
    replies: ['To keep them cool', 'To lengthen the night so they set flowers', 'To stop pests', 'To speed up root growth'],
    right: 1,
    why: 'Short-day plants flower when nights are long enough. Blackout cloth makes the night long on demand.',
  },
  {
    ask: 'A gable house has 1,800 square feet of double-poly cover (U 0.7). You want 60°F inside on a 10°F night. About how much heat does it lose, before any margin?',
    replies: ['63,000 BTU/hr', '45,000 BTU/hr', '126,000 BTU/hr', '12,600 BTU/hr'],
    right: 0,
    why: 'ΔT = 50. Q = 0.7 × 1,800 × 50 = 63,000 BTU an hour. Forgetting U gives 90,000; using ΔT of 10 gives 12,600.',
  },
  {
    ask: 'A house loses 120,000 BTU an hour on its design night. A heater label says 140,000 BTU input and 80 percent efficient. What is the verdict?',
    replies: ['Big enough, because 140,000 is more than 120,000', 'Too small: it delivers 112,000, less than the 120,000 lost', 'Big enough, because 80 percent of 120,000 is 96,000', 'Too big: it is more than the house needs'],
    right: 1,
    why: 'Output is input times efficiency: 140,000 × 0.80 = 112,000. That is below the 120,000 lost, and leaves no margin either. Size by output, never by input.',
  },
  {
    ask: 'You want 100 ppm nitrogen in the final water through a 1:200 injector. What strength of stock solution do you need?',
    replies: ['500 ppm N', '10,000 ppm N', '20,000 ppm N', '200 ppm N'],
    right: 2,
    why: 'The injector dilutes the stock 200 times, so the stock must be 200 × 100 = 20,000 ppm N. A 1:100 injector would need 10,000.',
  },
  {
    ask: 'You need 300 finished plants and expect to lose 10 percent in growing. How many plugs must you start? Round up.',
    replies: ['330', '333', '270', '334'],
    right: 3,
    why: 'Survivors are 90 percent of starts, so starts = 300 ÷ 0.90 = 333.3, rounded up to 334. Adding 10 percent gives 330, which falls short.',
  },
  {
    ask: 'Yellow sticky cards climb from 4 to 28 tiny flies in a week, and the mix surface stays wet. What is the best first step?',
    replies: ['Let the mix surface dry between waterings and keep scouting', 'Raise the fertilizer rate', 'Spray the strongest product available tonight', 'Move the cards to another bench'],
    right: 0,
    why: 'Those are probably fungus gnats, which breed in wet mix. Drying the surface breaks their cycle. Spraying blind skips identifying and the label.',
  },
  {
    ask: 'A spray application on the label has a 24-hour restricted-entry interval. You finish at 2 PM. When can staff re-enter without protective gear?',
    replies: ['Tomorrow at 2 AM', '2 PM the next day', '4 PM today, when leaves are dry', 'At 2 PM the day after tomorrow'],
    right: 1,
    why: 'The REI counts hours from the end of the application, so 24 hours after 2 PM is 2 PM the next day. How the leaves look does not change it.',
  },
  {
    ask: 'A pot costs you $1.40 and sells for $2.50. A buyer asks for 10 percent off. What is your margin at the new price?',
    replies: ['44 percent', '38 percent', '34 percent', '42 percent'],
    right: 1,
    why: 'New price is $2.25. Profit is 2.25 − 1.40 = 0.85, and 0.85 ÷ 2.25 = 38 percent. The old margin was 44 percent; subtracting 10 points is the common wrong guess.',
  },
  {
    ask: 'A crop sheet cell holds =B2*C2/144 for 200 pots at 6-inch spacing and shows 8.3 square feet, but by hand you get 50. What is wrong?',
    replies: ['It should divide by 12', 'The pots should be divided by the spacing', 'The formula is fine and the hand check is wrong', 'It does not square the spacing; it should be C2^2'],
    right: 3,
    why: 'Each pot takes spacing × spacing square inches. 200 × 36 ÷ 144 = 50 ft². Without the square, the formula gives 200 × 6 ÷ 144 = 8.3.',
  },
  {
    ask: 'Your project plan says to hand plants over on May 15. The packet says 42 days to sale size, and you add 7 days of cushion. When do you sow?',
    replies: ['April 3', 'March 27', 'March 20', 'April 10'],
    right: 1,
    why: '42 + 7 = 49 days before May 15 is March 27. April 3 is 42 days before, which leaves out the cushion; March 20 is 56 days.',
  },
  {
    ask: 'Overhead for the season is $5,000. A pot sells for $3.00 and its direct cost is $1.50. How many pots must you sell to break even?',
    replies: ['1,667', '2,500', '3,334', '5,000'],
    right: 2,
    why: 'Contribution is 3.00 − 1.50 = 1.50 a pot. 5,000 ÷ 1.50 = 3,333.3, so 3,334 pots. Dividing by the price instead gives 1,667.',
  },
];
