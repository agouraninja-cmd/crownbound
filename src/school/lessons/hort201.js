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
];
