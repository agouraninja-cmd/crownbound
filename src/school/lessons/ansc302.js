// ANSC 302 — Livestock Production Systems. Professor Tobias Brannock, the Calving
// Stalls (the Great Barn, Greenmantle). Beef (cow-calf, stocker, feedlot), dairy
// (housing, milking, milk quality), pork, poultry and eggs, and pasture, manure and
// sustainability. Its stations: 0 the demonstration table (the steer's three stops,
// the milk-test paddle, eggs to candle and weigh), 1 the stalls (Dessa), 2 the feed
// bench (Lorne: the square-foot pasture clip). Species and anatomy are AG 104, feeding
// ANSC 201 (feed conversion and cost of gain are taught there), breeding ANSC 202,
// health and biosecurity ANSC 301. The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'ansc302-1',
    title: 'Beef: cow-calf, stocker and feedlot',
    minutes: 13,
    goals: [
      'Describe the three stages that bring a beef animal to market',
      'Work out calf crop, pounds weaned and daily gain',
      'Explain why each stage is a separate business with its own risks',
    ],
    steps: [
      {
        say: 'Welcome to the last of the animal science sequence. Today we follow one steer from birth to the plate.',
        board: {
          title: 'ANSC 302 · Lesson 1: Beef systems',
          lines: [
            'Cow-calf: the herd that makes the calves',
            'Stocker: growing on grass',
            'Feedlot: finishing on grain',
            'Each stage is its own business',
          ],
        },
      },
      { say: 'Most beef takes about a year and a half to two years and passes through three kinds of farms. Few animals stay on one farm start to finish.' },
      {
        say: 'First, cow-calf. A herd of cows calves each year, usually in spring. The calves nurse and graze beside their mothers for about seven months.',
        board: {
          title: 'Cow-calf',
          lines: [
            'Cows calve once a year; spring or fall calving',
            'Calves nurse until weaning, about 205 days',
            'Weaned calves: roughly 500 to 600 lb',
            'The product sold: a weaned calf',
          ],
        },
      },
      { say: 'The key number is the calf crop: calves weaned for every hundred cows exposed to the bull. A cow that misses a year still ate all year.' },
      {
        check: {
          ask: 'A rancher exposes 100 cows. 88 calves are weaned. What is the calf crop, and what does it say?',
          replies: [
            '12%, since 12 cows failed',
            '88%, the share of cows that weaned a calf',
            '88 pounds per cow',
            '100%, since all cows were exposed',
          ],
          right: 1,
          why: 'Calf crop = calves weaned ÷ cows exposed × 100. Here 88%. Every open cow or lost calf lowers it, and the cow’s keep is the same either way.',
        },
      },
      {
        solve: {
          title: 'Pounds weaned per cow exposed',
          prompt: '100 cows were exposed to the bull. 92 calves were weaned, averaging 540 lb. How many pounds of calf were weaned per cow exposed?',
          answer: 496.8,
          tolerance: 1,
          unit: 'lb',
          hints: [
            'Total pounds weaned = 92 calves × 540 lb.',
            '92 × 540 = 49,680 lb. Divide by the 100 cows exposed.',
          ],
          solution: '92 × 540 = 49,680 lb weaned. Divide by 100 cows exposed: 496.8 lb per cow. This is the number a cow-calf business sells, so it is a core measure of the herd.',
          after: 'Notice it counts every cow exposed, not just the ones that weaned a calf.',
        },
      },
      {
        say: 'Next, the stocker. A stocker buys weaned calves and grows them on grass or wheat pasture for months, so they put on frame cheaply before grain.',
        board: {
          title: 'Stocker',
          lines: [
            'Buys weaned calves, about 450 to 600 lb',
            'Grazes pasture for 4 to 8 months',
            'Gains roughly 1.5 to 2.5 lb a day on grass',
            'Sells at about 700 to 850 lb to a feedlot',
          ],
        },
      },
      { say: 'Stockers make money on gain: the weight they add times the price, minus what they paid and spent.' },
      { say: 'They carry risk from drought, disease and a market that moves.' },
      {
        say: 'Last, the feedlot. Cattle are finished for four to six months on a ration of grain, forage and byproducts, gaining fast. Then they go to harvest.',
        board: {
          title: 'Feedlot',
          lines: [
            'Starts at about 700 to 850 lb',
            'Fed 4 to 6 months on a high-energy ration',
            'Gains about 3 to 3.5 lb a day',
            'Finishes near 1,300 to 1,450 lb',
          ],
        },
      },
      { say: 'In the feedlot the cost is mostly feed, and the number that matters is cost of gain, which you learned to compute in nutrition.' },
      { say: 'Fast gains spread the other costs thin.' },
      {
        lab: {
          title: 'One steer, three stops',
          at: 0,
          intro: 'Come to the demonstration table. We have a tag for one steer and a ledger. We follow him through the three stages and write down what he weighs.',
          steps: [
            {
              do: 'Read the tag at the cow-calf farm',
              see: 'The tag reads: “Steer 204: born April, weaned at 205 days, 540 lb.” He is the product of the cow-calf farm, ready to be sold.',
            },
            {
              do: 'Send him to the next stop',
              ask: 'He weighs 540 lb, still growing frame. Where does he go next in the usual chain?',
              replies: ['Straight to the packing plant', 'To a stocker to grow on pasture', 'Back to the cow herd'],
              right: 1,
              why: 'At 540 lb he is far from market weight. Stockers grow him cheaply on grass, then a feedlot finishes him.',
            },
            {
              do: 'Graze him 120 days at 2.0 lb a day',
              ask: 'The stocker’s scale shows daily gain of 2.0 lb for 120 days. What does he weigh leaving pasture?',
              replies: ['240 lb', '780 lb', '660 lb'],
              right: 1,
              why: '2.0 lb × 120 days = 240 lb gained. 540 + 240 = 780 lb. Add the gain to the starting weight, since 240 is only what he added.',
            },
            {
              do: 'Finish him at 3.5 lb a day for 160 days',
              see: 'In the feedlot: 3.5 × 160 = 560 lb of gain. He leaves at 780 + 560 = 1,340 lb, right in the usual finishing range.',
            },
            {
              do: 'Compare the three stages',
              ask: 'Which stage adds the most pounds per day?',
              replies: ['Feedlot, on a high-energy ration', 'Stocker, on cheap grass', 'Cow-calf, on his mother’s milk'],
              right: 0,
              why: 'The feedlot ration is dense in energy, so gains run highest. Grass gains are slower but cheaper, and that is why the stages are kept separate.',
            },
          ],
          record: 'In your own words: why is the steer not simply kept on one farm from birth to market?',
          after: 'Each stage uses what its land and feed do best. That division of labor is how beef is made at scale.',
        },
      },
      {
        solve: {
          title: 'The stocker’s daily gain',
          prompt: 'A stocker buys a steer at 480 lb and sells him 130 days later at 740 lb. What was his average daily gain?',
          answer: 2,
          unit: 'lb a day',
          hints: [
            'First find the pounds he gained: 740 minus 480.',
            'He gained 260 lb in 130 days. Divide.',
          ],
          solution: '740 − 480 = 260 lb gained. 260 ÷ 130 days = 2.0 lb a day. That is a good gain on pasture.',
          after: 'Average daily gain, or ADG, is the standard way to compare growing cattle.',
        },
      },
      { say: 'One quirk: lighter cattle sell for more per pound than heavy ones. So the stocker’s gain is worth less per pound than the calf he bought.' },
      {
        check: {
          ask: 'A stocker buys a 500 lb calf at $2.60 a pound and sells him at 800 lb for $2.20 a pound. How much value did the animal gain, before costs?',
          replies: ['$460', '$300', '$1,760', '$120'],
          right: 0,
          why: 'Bought: 500 × 2.60 = $1,300. Sold: 800 × 2.20 = $1,760. The gain in value is $460, which must cover feed, labor, death loss and interest.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how do the cow-calf farm, the stocker and the feedlot each make money, and what does each one risk?',
          look: ['calf', 'gain', 'feed', 'price'],
          model: 'The cow-calf farm sells weaned calves and lives or dies by calf crop. The stocker earns on cheap gain from grass but risks drought and price changes. The feedlot earns by finishing cattle on feed, and its biggest risk is feed cost and cattle prices.',
        },
      },
      { pause: PAUSE },
      { say: 'To sum up: three stages, three businesses, one animal. Learn each stage’s key number, and you can read any beef operation.' },
    ],
    recap: [
      'Beef passes through cow-calf, stocker and feedlot stages. Calves are weaned at about 205 days and 500 to 600 lb.',
      'Calf crop is calves weaned ÷ cows exposed. Pounds weaned per cow exposed also counts the calves’ weight.',
      'Stockers grow cattle on forage at about 1.5 to 2.5 lb a day. Feedlots finish them at about 3 to 3.5 lb a day.',
      'Average daily gain is pounds gained ÷ days. Each stage’s risks are its own: drought, disease, prices and feed costs.',
    ],
    words: [
      { term: 'cow-calf', means: 'a farm that keeps cows and sells their weaned calves' },
      { term: 'stocker', means: 'a grower who puts weaned calves on pasture before the feedlot' },
      { term: 'feedlot', means: 'a farm where cattle are finished on a high-energy ration' },
      { term: 'calf crop', means: 'the percent of cows exposed that weaned a calf' },
      { term: 'average daily gain', means: 'pounds gained per day, written ADG' },
      { term: 'finishing', means: 'the last stage of feeding before harvest' },
    ],
    homework: {
      deed: 'Find the price of calves, stockers and fed cattle',
      how: 'Look up this week’s market report for feeder calves and for fed cattle from USDA Agricultural Marketing Service or a state extension site. Write down the price per hundredweight for a 500 lb calf, an 800 lb feeder and finished cattle. Then write a sentence on why the lighter animal sells for more per pound.',
      link: 'https://www.ams.usda.gov/market-news',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'ansc302-2',
    title: 'Dairy: housing, milking and milk quality',
    minutes: 14,
    goals: [
      'Describe a dairy cow’s cycle and compare dairy housing systems',
      'Follow a milking routine and its reasons',
      'Read milk quality numbers and estimate milk income',
    ],
    steps: [
      {
        say: 'You saw the milking stand when you walked in. Today is what happens at it, twice a day, every day of the year.',
        board: {
          title: 'ANSC 302 · Lesson 2: Dairy',
          lines: [
            'The cow’s year: calving, milking, dry period',
            'Housing: tie-stall, freestall, pasture',
            'Milking and the parlor routine',
            'Milk quality: cells, bacteria, cooling',
          ],
        },
      },
      { say: 'A cow gives milk only after a calf. So a dairy herd is a herd of mothers, and her year is a cycle of calving, milking and rest.' },
      {
        say: 'A cow milks about 305 days, peaks about two months after calving, then is dried off for roughly 60 days to rest before calving again.',
        board: {
          title: 'The lactation',
          lines: [
            'Lactation: about 305 days',
            'Peak: six to eight weeks after calving',
            'A good cow peaks near 80 to 100 lb a day',
            'Dry period: about 60 days, then calving again',
          ],
        },
      },
      { say: 'Milk is weighed in pounds. A gallon weighs about 8.6 lb, so a cow giving seven gallons gives about 60 lb a day. At peak, the best give much more.' },
      {
        say: 'Housing comes next. In a tie-stall barn each cow is fastened in her own stall. In a freestall barn she walks free to feed, water and a bedded stall.',
        board: {
          title: 'Dairy housing',
          lines: [
            'Tie-stall: one cow per stall; much hand labor',
            'Freestall: free movement, bedded stalls, milked in a parlor',
            'Bedded pack or dry lot: open space, more bedding to manage',
            'Pasture-based: grazing in season, milking at the barn',
          ],
        },
      },
      {
        check: {
          ask: 'A herd manager adds soft bedding and more stalls so every cow can lie down. Why does that pay?',
          replies: [
            'Cows that rest 12 to 14 hours a day make more milk',
            'Cows give milk only while lying down',
            'Beds are cheaper than feed',
            'It lowers the milk price',
          ],
          right: 0,
          why: 'Dairy cows spend 12 to 14 hours a day lying down. Rest sends more blood flow to the udder and keeps hooves healthy, so comfort shows up in the bulk tank.',
        },
      },
      {
        say: 'Milking follows a routine that is the same every time. Each step has a reason, and skipping one can show up in the milk or in the udder.',
        board: {
          title: 'The milking routine',
          lines: [
            '1. Strip a few squirts, pre-dip the teats, wait 30 seconds',
            '2. Wipe each teat dry with a clean towel',
            '3. Attach the unit within 60 to 90 seconds of first touch',
            '4. Take the unit off when flow slows',
            '5. Post-dip every teat',
          ],
        },
      },
      { say: 'Touching the teat releases a hormone, oxytocin, that lets the milk down.' },
      { say: 'That is why the unit goes on within about 90 seconds: milk comes fast and clean.' },
      {
        lab: {
          title: 'Testing a quarter for mastitis',
          at: 0,
          intro: 'Come to the demonstration table. Dessa has milk from each of the four quarters of one cow, and a paddle for the California Mastitis Test.',
          steps: [
            {
              do: 'Strip a few squirts from each quarter',
              see: 'Three quarters give smooth white milk. The rear left gives thin milk with small flakes. Flakes are a sign of clinical mastitis, an inflamed udder.',
            },
            {
              do: 'Pour milk from each quarter into the paddle',
              see: 'The paddle has four cups, one per quarter. Dessa puts the same small amount of milk in each and adds an equal amount of the reagent.',
            },
            {
              do: 'Swirl the paddle gently',
              ask: 'Three cups stay liquid. The rear left turns into a thick gel. What does that mean?',
              replies: [
                'That quarter has many white blood cells: infection',
                'That quarter makes extra rich milk',
                'The reagent was too old',
              ],
              right: 0,
              why: 'The reagent makes a gel from the cells in the milk. Lots of gel means lots of white blood cells, which the udder sends to fight infection. The cow has mastitis there.',
            },
            {
              do: 'Decide what happens to the milk',
              ask: 'This quarter’s milk is treated as abnormal. What is the right plan?',
              replies: [
                'Milk her last, keep her milk out of the tank, call the vet',
                'Mix it into the tank, since it is only one quarter',
                'Stop milking that quarter forever',
              ],
              right: 0,
              why: 'Infected milk is kept out of the tank, and the cow is milked last so she does not pass the germs to others. The vet decides on treatment and the withdrawal time.',
            },
          ],
          record: 'In your own words: how does the paddle test show an udder infection?',
          after: 'Catching mastitis early saves milk, and often the quarter. Farms test often.',
        },
      },
      {
        say: 'Milk quality has two counts and a temperature. Somatic cells, mostly white blood cells, show udder health. Bacteria count shows cleanliness.',
        board: {
          title: 'Milk quality numbers',
          lines: [
            'Somatic cell count: U.S. Grade A limit 750,000 per mL',
            'Healthy herds run well below 200,000 per mL',
            'Bacteria count: limit 100,000 per mL for farm milk',
            'Cool to 45°F within 2 hours; farms run near 38°F',
          ],
        },
      },
      {
        check: {
          ask: 'A farm’s bulk tank shows 900,000 somatic cells per mL. The U.S. limit for Grade A milk is 750,000. What does that mean?',
          replies: ['It is fine, since the milk looks normal', 'It is over the limit, and mastitis is likely in the herd', 'The milk is too cold', 'The cows need more feed'],
          right: 1,
          why: 'Cell counts above 750,000 break the legal limit and usually mean a lot of udder infection. The farm must find and fix the source or lose its market.',
        },
      },
      {
        solve: {
          title: 'Milk income per cow per day',
          prompt: 'A cow gives 75 lb of milk a day. Milk sells by the hundredweight, 100 lb, at $22 per hundredweight. What does her milk earn in a day?',
          answer: 16.5,
          tolerance: 0.05,
          unit: 'dollars',
          hints: [
            'Turn her milk into hundredweight: 75 ÷ 100.',
            '0.75 hundredweight × $22.',
          ],
          solution: '75 lb ÷ 100 = 0.75 cwt. 0.75 × $22 = $16.50 a day. Feed, labor and everything else comes out of that. Milk prices vary a lot, and $22 is only an example.',
          after: 'Divide by what she eats and you have income over feed cost, the number dairy farmers watch daily.',
        },
      },
      { say: 'Mastitis is the most costly dairy disease. It is fought with dry bedding, teat dip, a milking machine that is tested often, and a treated dry period.' },
      { say: 'One last rule. Milk from a treated cow is dumped until the withdrawal time ends.' },
      { say: 'Tankers are tested, and one bad load can mean the whole tanker is lost.' },
      {
        explain: {
          ask: 'In your own words: how do comfort, a clean milking routine and quick cooling each protect the quality or the amount of milk?',
          look: ['rest', 'bacteria', 'cooling', 'cells'],
          model: 'Comfort lets cows lie 12 to 14 hours, which raises milk yield and keeps feet healthy. A clean routine with pre-dip, drying and post-dip lowers bacteria and mastitis. Fast cooling stops bacteria from growing in the milk.',
        },
      },
      { pause: PAUSE },
      { say: 'In short: a dairy is a system of rest, routine and records. If you control those, the milk follows.' },
    ],
    recap: [
      'A dairy cow milks about 305 days, peaks six to eight weeks after calving, and rests about 60 dry days before calving again.',
      'Housing choices trade labor, comfort and cost. Cows need 12 to 14 hours of lying time a day.',
      'The milking routine: strip, pre-dip, wipe, unit on within 60 to 90 seconds, off when flow slows, post-dip.',
      'The U.S. limit for Grade A bulk tank somatic cells is 750,000 per mL. Milk is cooled to 45°F or lower within 2 hours.',
    ],
    words: [
      { term: 'lactation', means: 'the period a cow gives milk after calving, about 305 days' },
      { term: 'dry period', means: 'the rest of about 60 days before a cow calves again' },
      { term: 'freestall', means: 'a barn where cows walk free to feed and rest in individual bedded stalls' },
      { term: 'mastitis', means: 'inflammation of the udder, usually caused by infection' },
      { term: 'somatic cell count', means: 'the number of cells per mL of milk, mostly white blood cells; high means udder infection' },
      { term: 'hundredweight', means: 'cwt; 100 pounds, the unit milk is priced in' },
    ],
    homework: {
      deed: 'Compare two dairy housing systems on one page',
      how: 'Search for an extension article on freestall barns and one on pasture-based dairying. On one page, list two advantages and two costs of each. Then work out a day’s milk income for a cow giving 65 lb at $20 per hundredweight and write the steps (it should be $13.00).',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'ansc302-3',
    title: 'Pork, poultry and egg production',
    minutes: 14,
    goals: [
      'Describe the stages of pork and broiler production',
      'Explain how eggs are produced, graded and sized',
      'Work out pigs weaned per sow and the feed cost of a dozen eggs',
    ],
    steps: [
      {
        say: 'Cattle take years. Pigs and chickens are quick, so their systems run like production lines, with careful timing at every step.',
        board: {
          title: 'ANSC 302 · Lesson 3: Pork, poultry and eggs',
          lines: [
            'Pork: sow farm, nursery, finisher',
            'Broilers: chicks to market in weeks',
            'Layers: from pullet to egg carton',
            'Grading, sizes and housing choices',
          ],
        },
      },
      { say: 'Start with pork. A sow carries her litter for 114 days: three months, three weeks and three days.' },
      { say: 'She nurses for about three weeks, and then is bred again.' },
      {
        say: 'A well-run sow has about two and a half litters a year. The piglets go from the farrowing room to a nursery and then to a finisher, a pen at a time.',
        board: {
          title: 'The pig’s path',
          lines: [
            'Farrowing: birth to weaning at about 3 weeks',
            'Nursery: to about 10 weeks and 50 lb',
            'Finishing: about 16 more weeks',
            'Market: about 6 months old, near 280 lb',
          ],
        },
      },
      { say: 'Many farms run all-in, all-out: a whole room of pigs moves together, and the room is washed and rested before the next group.' },
      { say: 'That breaks the chain of disease.' },
      { say: 'A farrowing crate gives the sow less room to roll onto her piglets.' },
      { say: 'Pregnant sows are now often in group pens, and some states ban individual stalls. Rules differ by state.' },
      {
        solve: {
          title: 'Pigs weaned per sow per year',
          prompt: 'A sow herd averages 2.4 litters per sow per year and weans 11 pigs per litter. How many pigs are weaned per sow per year?',
          answer: 26.4,
          tolerance: 0.1,
          unit: 'pigs',
          hints: [
            'Pigs per sow a year = litters per year × pigs weaned per litter.',
            '2.4 × 11.',
          ],
          solution: '2.4 litters × 11 pigs = 26.4 pigs weaned per sow per year. This number, called PSY, is a main measure of a sow farm’s performance.',
          after: 'One more pig weaned per litter adds 2.4 pigs per sow per year, across every sow on the farm.',
        },
      },
      {
        say: 'Now broilers. Chicks go into a house of 20,000 or more, on shavings, with fans and heaters on sensors. They reach about 6 lb in 6 to 7 weeks.',
        board: {
          title: 'Broiler production',
          lines: [
            'A house holds tens of thousands of chicks on litter',
            'Market weight about 6 lb in 6 to 7 weeks',
            'Feed runs under 2 lb per lb of gain',
            'Often raised by contract for an integrator',
          ],
        },
      },
      { say: 'Most broilers are raised under contract. The integrator owns the birds and supplies chicks, feed and service.' },
      { say: 'The grower owns the house and does the daily work.' },
      {
        check: {
          ask: 'Under a broiler contract, who usually provides the chicks and feed, and who provides the house and daily labor?',
          replies: [
            'The integrator provides the house; the grower provides the chicks',
            'The integrator provides chicks and feed; the grower provides the house and labor',
            'The grower buys everything, and the integrator buys the birds back',
            'The state provides the feed',
          ],
          right: 1,
          why: 'In a typical contract the integrator owns the birds and supplies chicks, feed and a technician. The grower supplies the house, utilities and daily care and is paid for the flock’s results.',
        },
      },
      {
        say: 'Layers are hens kept for eggs. A pullet starts laying at 18 to 20 weeks, peaks near 90 percent by six months, and is replaced after a year or so.',
        board: {
          title: 'Layer housing in the U.S.',
          lines: [
            'Conventional cage: cleaner eggs, less disease, little room',
            'Enriched colony: larger cage with nest and perch',
            'Cage-free barn: open floor, more behavior, more pecking',
            'Free-range or pasture: outdoor access, weather and predators',
          ],
        },
      },
      { say: 'No system is best on every measure. Cages cut disease and feather pecking but limit behavior.' },
      { say: 'Cage-free allows behavior but needs sharper management. Some states require it.' },
      {
        lab: {
          title: 'Candling and weighing eggs',
          at: 0,
          intro: 'Come to the demonstration table. We have a candling lamp, a scale and two cartons of eggs, one fresh and one old.',
          steps: [
            {
              do: 'Candle a fresh egg',
              see: 'The lamp lights the egg from below. You see a faint yolk shadow and a small air cell at the large end, about an eighth of an inch deep. That is a Grade AA egg.',
            },
            {
              do: 'Candle an older egg',
              see: 'The air cell here is larger, about a quarter inch. The yolk shadow moves more freely. The egg is still good, but it is Grade B by the air cell.',
            },
            {
              do: 'Think about the air cell',
              ask: 'Why does the air cell grow as an egg ages?',
              replies: [
                'Moisture slowly escapes through the shell and air takes its place',
                'The hen laid it that way',
                'Cold air leaks in through a crack',
              ],
              right: 0,
              why: 'The shell has tiny pores. Over time water and gas leave the egg, and air fills the space. A bigger air cell marks an older egg.',
            },
            {
              do: 'Weigh a dozen eggs on the scale',
              ask: 'The dozen weighs 25.5 oz. Minimums per dozen: medium 21, large 24, extra large 27, jumbo 30. What size?',
              replies: ['Medium', 'Extra large', 'Large', 'Jumbo'],
              right: 2,
              why: 'A dozen must weigh at least 24 oz to be large, and 27 for extra large. 25.5 is over the large minimum and under the next one, so these are large.',
            },
          ],
          record: 'In your own words: how do the air cell and the weight of a dozen each decide an egg’s grade or size?',
          after: 'Quality (the grade) and size are separate: a small egg can still be Grade AA.',
        },
      },
      {
        say: 'Grade tells quality: AA, A or B, from the shell, white, yolk and air cell. Size tells weight per dozen. Eggs are washed and kept cool.',
      },
      {
        solve: {
          title: 'Feed cost of a dozen eggs',
          prompt: 'A hen eats 0.25 lb of feed a day and lays 0.90 eggs a day. Feed costs $0.20 per pound. What is the feed cost of one dozen eggs, to the nearest cent?',
          answer: 0.67,
          tolerance: 0.01,
          unit: 'dollars',
          hints: [
            'Feed per egg = 0.25 ÷ 0.90 lb. Multiply by 12 for a dozen.',
            'A dozen takes about 3.33 lb of feed. Multiply by $0.20.',
          ],
          solution: 'Feed per egg = 0.25 ÷ 0.90 = 0.278 lb. A dozen: 12 × 0.278 = 3.33 lb. At $0.20 a pound: 3.33 × 0.20 = $0.67 of feed per dozen. Labor, housing and hens cost extra.',
          after: 'Feed is the biggest cost of eggs, so feed price swings move egg costs fast.',
        },
      },
      {
        check: {
          ask: 'A flock of 10,000 hens lays 8,700 eggs today. What is its hen-day production?',
          replies: ['8.7%', '1,300 eggs', '87%', '100%'],
          right: 2,
          why: 'Hen-day production = eggs ÷ hens × 100 = 8,700 ÷ 10,000 × 100 = 87%. Peak flocks run above 90%, and a fall below the usual means something is wrong.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why are pigs and chickens raised in systems like all-in all-out and contracts, while beef cattle move through separate farms?',
          look: ['fast', 'disease', 'weeks', 'stages'],
          model: 'Pigs and chickens grow fast and are kept in large groups, so timing and disease control matter most. All-in all-out breaks the disease cycle, and contracts spread the cost of a tightly managed line. Cattle grow slowly on land, so stages are divided among farms.',
        },
      },
      { pause: PAUSE },
      { say: 'To close: pork is measured in pigs per sow, broilers in weeks and weight, eggs in hen-day production and grade. Know the key number for each.' },
    ],
    recap: [
      'A sow’s gestation is 114 days and she weans about 2.4 litters a year. Pigs weaned per sow per year = litters × pigs weaned.',
      'Broilers reach about 6 lb in 6 to 7 weeks in houses of tens of thousands, often raised by contract.',
      'A layer starts at 18 to 20 weeks and peaks near 90 percent. Housing choices trade disease, behavior and cost.',
      'Egg grade is quality, from the air cell and shell. Size is the minimum weight per dozen: large is 24 oz.',
    ],
    words: [
      { term: 'farrowing', means: 'a sow giving birth' },
      { term: 'all-in, all-out', means: 'moving a whole group in and out of a room together, then cleaning it' },
      { term: 'integrator', means: 'a company that owns the birds and contracts growers to raise them' },
      { term: 'hen-day production', means: 'eggs laid per hen per day, as a percent' },
      { term: 'candling', means: 'shining a light through an egg to see the air cell and yolk' },
      { term: 'pigs weaned per sow per year', means: 'litters per year times pigs weaned per litter; a sow farm’s main measure' },
    ],
    homework: {
      deed: 'Read an egg carton and a pork or chicken label',
      how: 'At a store or at home, read an egg carton: grade, size, date, and any housing words like cage-free or pasture-raised. Look up what one of those housing words means on a USDA page. Write down what it does and does not promise. Then work out the price per egg for a dozen.',
      link: 'https://www.ams.usda.gov/grades-standards/egg-grades',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'ansc302-4',
    title: 'Pasture, manure and livestock sustainability',
    minutes: 14,
    goals: [
      'Estimate how many animals a pasture can carry',
      'Plan manure use so it feeds a crop without polluting',
      'Weigh the environmental costs and benefits of livestock fairly',
    ],
    steps: [
      {
        say: 'Last lesson. Every system we studied makes manure and eats from land. Today we look at both, and at what they cost the world around the farm.',
        board: {
          title: 'ANSC 302 · Lesson 4: Pasture, manure, sustainability',
          lines: [
            'Grazing: how many animals, how long',
            'Measuring forage',
            'Manure as fertilizer, and as pollution',
            'The honest trade-offs',
          ],
        },
      },
      { say: 'Grass is a crop that renews itself.' },
      { say: 'But eat it too short and it regrows slowly, because the leaves are what feed the plant. Overgrazing is the classic mistake.' },
      {
        say: 'Rotational grazing divides a pasture into paddocks. Cattle graze one for a few days, then move on, and each paddock rests while the grass recovers.',
        board: {
          title: 'Rotational grazing',
          lines: [
            'Paddocks grazed a few days, then rested for weeks',
            'Rule of thumb: take half, leave half',
            'Often start near 8 inches, stop near 3 to 4 inches',
            'Rest longer in dry weather; heights vary by forage',
          ],
        },
      },
      { say: 'To plan a pasture, balance supply and demand. Supply is forage on the field. Demand is what the animals eat. Stocking too heavily means feeding hay.' },
      {
        say: 'A 1,000 lb cow eats about 2.5 percent of her body weight in dry matter, 25 lb a day. Divide the usable forage by that and you get cow-days.',
        board: {
          title: 'Carrying capacity',
          lines: [
            'Demand: 1,000 lb cow × 2.5% = 25 lb dry matter a day',
            'Supply: acres × usable lb dry matter per acre',
            'cow-days = supply ÷ demand',
            'cows = cow-days ÷ days in the grazing season',
          ],
        },
      },
      {
        solve: {
          title: 'How many cows can this pasture carry?',
          prompt: 'A 20-acre pasture has 2,000 lb of usable dry matter per acre for the season. Cows eat 25 lb a day and the grazing season is 120 days. How many cows can it carry?',
          answer: 13.3,
          tolerance: 0.4,
          unit: 'cows',
          hints: [
            'Supply = 20 acres × 2,000 lb. Demand is 25 lb per cow per day.',
            '40,000 ÷ 25 = 1,600 cow-days. Divide by 120 days.',
          ],
          solution: 'Supply = 20 × 2,000 = 40,000 lb. Cow-days = 40,000 ÷ 25 = 1,600. Cows = 1,600 ÷ 120 = 13.3, so 13 cows. Stocking 14 would run out before the season ends.',
          after: 'Round down. Running out of grass is worse than leaving a little behind.',
        },
      },
      {
        lab: {
          title: 'Clipping a square foot of pasture',
          at: 2,
          intro: 'Come to the feed bench. Lorne cut a square foot of pasture at grazing height. We will turn a handful of grass into pounds per acre.',
          steps: [
            {
              do: 'Weigh the fresh clipping',
              see: 'Lorne’s clipping is damp. The scale reads 62 g. It is mostly water, so this is not yet the forage weight.',
            },
            {
              do: 'Dry it in the oven and weigh again',
              see: 'After drying, the same grass weighs 14 g. That is the dry matter, the part the animal can use for feed.',
            },
            {
              do: 'Work out the dry matter percent',
              ask: 'It was 62 g fresh and 14 g dry. About what percent is dry matter?',
              replies: ['23%', '77%', '14%'],
              right: 0,
              why: '14 ÷ 62 = 0.23, or 23%. The other 77% is water, which is why fresh grass weighs far more than the dry matter a cow gets from it.',
            },
            {
              do: 'Scale up to an acre',
              ask: 'One gram per square foot is about 96 lb an acre (43,560 sq ft ÷ 453.6 g per lb). What does 14 g show?',
              replies: ['About 1,344 lb of dry matter per acre', 'About 14 lb per acre', 'About 6,000 lb per acre'],
              right: 0,
              why: '14 × 96 = 1,344 lb of dry matter per acre at the clipped height. A single square is only a sample, so take several and average them.',
            },
          ],
          record: 'In your own words: why do you weigh the grass after drying it, not fresh?',
          after: 'This is how a rancher measures forage, a small sample scaled to the whole field.',
        },
      },
      { say: 'Now manure. A dairy cow makes well over a hundred pounds a day. It holds nitrogen, phosphorus and potassium, the same nutrients crops need.' },
      {
        say: 'Used well, manure feeds the next crop and saves fertilizer. Used badly, nutrients wash into streams, feed algae, or leach into wells.',
        board: {
          title: 'A manure plan',
          lines: [
            'Test the manure and test the soil',
            'Apply to match the crop’s need, not more',
            'Skip frozen, saturated or steep ground',
            'Keep away from streams, ponds and wells',
            'Keep records of where, when and how much',
          ],
        },
      },
      {
        solve: {
          title: 'How much manure per acre?',
          prompt: 'A manure test shows 9 lb of first-year available nitrogen per ton. A corn field needs 135 lb of nitrogen per acre from manure. How many tons per acre should be spread?',
          answer: 15,
          unit: 'tons per acre',
          hints: [
            'You need 135 lb of nitrogen. Each ton supplies 9 lb.',
            '135 ÷ 9.',
          ],
          solution: '135 lb needed ÷ 9 lb per ton = 15 tons per acre. A real plan also checks phosphorus, which can build up in the soil and become the limit.',
          after: 'The test result is what turns manure from waste into a measured fertilizer.',
        },
      },
      { say: 'Farms store manure in lagoons, pits or piles, or compost it.' },
      { say: 'Each loses a little nitrogen to the air and makes methane. Covered and well-kept storage loses less.' },
      {
        say: 'Sustainability is about trade-offs. Ruminants turn grass from land that cannot grow crops into food. But they release methane, and manure can pollute.',
        board: {
          title: 'Weighing it fairly',
          lines: [
            'Benefits: food and income from land unfit for crops',
            'Costs: methane, nutrient runoff, land and water use',
            'More output per animal means less impact per pound',
            'Scientists still debate how big some of the effects are',
          ],
        },
      },
      {
        check: {
          ask: 'A dairy raises output per cow 10% with the same herd. Most feed only keeps a cow alive, so feed rises far less. What happens to impact per pound?',
          replies: ['It goes up', 'It goes down, since the same inputs make more product', 'It stays the same', 'It cannot be measured'],
          right: 1,
          why: 'Maintenance costs of a cow, such as feed and methane, are mostly fixed. More product from the same animal spreads that cost over more pounds, so impact per pound falls.',
        },
      },
      {
        check: {
          ask: 'A neighbor spreads manure on frozen, sloping ground just before a heavy rain. What is the main risk?',
          replies: ['The manure will not smell', 'Nutrients will run off into streams', 'The grass will grow too slowly', 'The soil will lose its color'],
          right: 1,
          why: 'Frozen or saturated ground cannot absorb manure, so rain carries nitrogen and phosphorus downhill into water, where they cause algae and other pollution.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how can a farm both use livestock and protect its water and land? Name two practices.',
          look: ['rotation', 'manure', 'plan', 'test'],
          model: 'Rotational grazing keeps grass healthy and soil covered. A manure plan uses soil and manure tests to apply only what the crop needs, away from water. Both keep livestock productive and nutrients on the field.',
        },
      },
      { pause: PAUSE },
      { say: 'That ends the sequence. You can follow an animal from birth to market, read its numbers, and weigh what it costs the land. Use all three.' },
    ],
    recap: [
      'Rotational grazing rests paddocks so grass regrows. Take half, leave half; start near 8 inches and stop near 3 to 4.',
      'Carrying capacity = usable forage ÷ daily demand ÷ days. A 1,000 lb cow eats about 25 lb of dry matter a day.',
      'Test manure and soil. Apply manure to match the crop’s need, away from water, and never on frozen or saturated ground.',
      'Livestock has real benefits and real costs, from methane to runoff. Higher output per animal lowers impact per pound.',
    ],
    words: [
      { term: 'rotational grazing', means: 'moving animals through paddocks so each rests and regrows' },
      { term: 'carrying capacity', means: 'how many animals a pasture can feed for a season' },
      { term: 'dry matter', means: 'what is left of forage after the water is removed' },
      { term: 'nutrient management plan', means: 'a written plan for applying manure and fertilizer to crop need' },
      { term: 'runoff', means: 'rain or meltwater carrying soil and nutrients off a field' },
      { term: 'methane', means: 'a greenhouse gas released from the rumen and from stored manure' },
    ],
    homework: {
      deed: 'Estimate the carrying capacity of an imaginary pasture',
      how: 'Pick a pasture of 10 acres and a usable forage yield from an extension forage guide for your region. Use a 1,000 lb cow eating 25 lb dry matter a day over a grazing season you choose, and work out how many cows it can carry. Show the steps. Then write one practice that would raise the yield.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'ansc302-5',
    title: 'Beef numbers: breakeven and margins',
    minutes: 14,
    goals: [
      'Work out a cow-calf breakeven price per hundredweight',
      'Figure a stocker’s margin after death loss and other costs',
      'Catch the mistakes that make a budget look better than it is',
    ],
    steps: [
      {
        say: 'Unit 1 showed you how beef is made. Now you do the arithmetic that decides whether a ranch stays in business.',
        board: {
          title: 'ANSC 302 · Lesson 5: Beef numbers',
          lines: [
            'Cost per cow exposed',
            'Breakeven price per hundredweight',
            'Stocker margin: gain in value minus costs',
            'Mistakes that flatter a budget',
          ],
        },
      },
      { say: 'Every example today uses made-up round numbers. Real prices change every month, so the method is what you keep.' },
      {
        say: 'Start with the cow. Add up what she costs for a year, then divide by the pounds of calf she produced. That is the price you need just to break even.',
        board: {
          title: 'Worked case: cow-calf breakeven',
          lines: [
            'Cost per cow exposed: $850 a year',
            'Calf crop 90%, weaning weight 560 lb',
            'Pounds per cow exposed: 0.90 × 560 = 504 lb',
            'Breakeven: $850 ÷ 5.04 cwt = $168.65 per cwt',
          ],
        },
      },
      { say: 'Notice the 90 percent. The cost covers every cow exposed, but only 90 of 100 produce a calf to sell. The open cows are paid for by the others.' },
      { say: 'Calves are quoted per pound or per hundredweight. $2.40 a pound is $240 per cwt. Mixing the two up is the most common slip in this work.' },
      {
        check: {
          ask: 'A buyer offers $2.10 a pound. The rancher’s breakeven is $168.65 per cwt. Where does the offer stand?',
          replies: [
            'Below breakeven, since 2.10 is less than 168.65',
            'Above breakeven: $210 per cwt beats $168.65',
            'Equal, since both are about two dollars',
            'They cannot be compared',
          ],
          right: 1,
          why: '$2.10 a pound is $210 per cwt, about $41 above breakeven. Multiply a per-pound price by 100 and the two compare.',
        },
      },
      {
        solve: {
          title: 'Your cow-calf breakeven',
          prompt: 'A ranch spends $860 per cow exposed in a year. The calf crop is 90% and calves weigh 550 lb at weaning. What is the breakeven price per hundredweight?',
          answer: 173.7,
          tolerance: 0.5,
          unit: 'dollars per cwt',
          hints: [
            'Pounds per cow exposed = 0.90 × 550.',
            '495 lb is 4.95 cwt. Divide 860 by 4.95.',
          ],
          solution: '0.90 × 550 = 495 lb per cow exposed, or 4.95 cwt. $860 ÷ 4.95 = $173.74 per cwt. Any calf price above that earns something.',
          after: 'Now you know the number to beat before the sale barn opens.',
        },
      },
      { say: 'The cost of keeping a cow barely changes whether she raises a calf or not. So every extra calf weaned is close to pure gain. Watch what that does.' },
      {
        solve: {
          title: 'What a better calf crop is worth',
          prompt: 'Costs stay at $850 per cow exposed and calves weigh 540 lb. The calf crop rises from 88% to 93%. By how much does the breakeven fall, in dollars per cwt?',
          answer: 9.6,
          tolerance: 0.3,
          unit: 'dollars per cwt',
          hints: [
            'Work out the breakeven twice. Pounds per cow exposed = calf crop × 540.',
            'At 88%: 475.2 lb. At 93%: 502.2 lb. Divide 850 by each in cwt and subtract.',
          ],
          solution: 'At 88%: 475.2 lb = 4.752 cwt; $850 ÷ 4.752 = $178.87. At 93%: 502.2 lb = 5.022 cwt; $850 ÷ 5.022 = $169.25. The difference is about $9.62 per cwt.',
          after: 'Five more calves per hundred cows lowers the price you need by about nine dollars a hundredweight.',
        },
      },
      {
        say: 'The stocker’s math is a margin: what the animal sells for, minus what he cost and everything spent on him along the way.',
        board: {
          title: 'Worked case: stocker margin',
          lines: [
            'Bought: 550 lb × $2.50 = $1,375',
            'Sold: 800 lb × $2.15 = $1,720',
            'Gain in value: $345',
            'Costs: pasture, health, death loss, interest, hauling: $165',
            'Margin: $345 − $165 = $180 a head',
          ],
        },
      },
      { say: 'Death loss is a real cost. If 2 of every 100 calves die, the other 98 must pay for them, so it goes in the budget as a line of its own.' },
      {
        check: {
          ask: 'A stocker leaves out death loss because “most of mine live.” What does that do to his budget?',
          replies: [
            'Makes the margin look larger than it is',
            'Makes the margin look smaller than it is',
            'Nothing, since dead calves cost no feed',
            'Raises the price per pound',
          ],
          right: 0,
          why: 'A calf that dies still cost what was paid for him. Leaving that out inflates the margin, and the first bad year corrects it.',
        },
      },
      {
        solve: {
          title: 'A stocker’s margin',
          prompt: 'A stocker buys a steer at 500 lb for $2.80 a pound and sells him at 760 lb for $2.30 a pound. Costs (pasture, health, death loss, interest, hauling) total $190. What is the margin per head?',
          answer: 158,
          tolerance: 1,
          unit: 'dollars',
          hints: [
            'Bought: 500 × $2.80. Sold: 760 × $2.30.',
            'Bought $1,400, sold $1,748. Subtract the buying price, then the $190.',
          ],
          solution: 'Bought: 500 × 2.80 = $1,400. Sold: 760 × 2.30 = $1,748. Gain in value $348. Margin = 348 − 190 = $158 a head.',
          after: 'Notice the margin is under half the gain in value. Costs take the rest.',
        },
      },
      {
        say: 'Four mistakes make a budget look better than it is. Check for every one of them before you trust a number, yours or anyone’s.',
        board: {
          title: 'Mistakes that flatter a budget',
          lines: [
            'Dividing by calves sold, not cows exposed',
            'Leaving out death loss and open cows',
            'Valuing your own hay and labor at zero',
            'Mixing per-pound and per-cwt prices',
          ],
        },
      },
      { say: 'Then check your work three ways. Do the units match? Is the answer near what a regional extension budget shows?' },
      { say: 'And did you count every cow and every cost? A budget that is too good to be true usually is.' },
      {
        check: {
          ask: 'A budget charges feed for the 90 cows that weaned calves, though 100 were exposed. What is wrong?',
          replies: [
            'Open cows eat no feed',
            'The calves weigh too little',
            'All 100 cows ate all year, so feed must cover 100',
            'Feed is charged per calf only',
          ],
          right: 2,
          why: 'A cow that misses a year still eats all year. Cost belongs to every cow exposed, which is why a low calf crop raises breakeven.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does a herd with a lower calf crop need a higher calf price to break even?',
          look: ['calf crop', 'cost', 'pounds', 'breakeven'],
          model: 'The cost of keeping each cow stays about the same, but a lower calf crop means fewer pounds of calf to sell. The same cost is spread over fewer pounds, so each pound must sell for more to break even.',
        },
      },
      { pause: PAUSE },
      { say: 'Remember this: the cost belongs to the cow, the income to the calf, and breakeven ties them together.' },
    ],
    recap: [
      'Breakeven per cwt = cost per cow exposed ÷ (calf crop × weaning weight in cwt). The cost covers every cow, not just the ones that weaned.',
      'A per-pound price times 100 is the price per cwt. Always check which one you are reading.',
      'A stocker’s margin = sale value − purchase cost − all other costs, death loss included.',
      'Check a budget for missing open cows, death loss, free hay and labor, and mixed units.',
    ],
    words: [
      { term: 'breakeven', means: 'the price at which income exactly covers cost' },
      { term: 'cow exposed', means: 'a cow put with the bull, whether or not she weans a calf' },
      { term: 'death loss', means: 'animals that die, counted as a cost' },
      { term: 'margin', means: 'income minus costs, per head or per enterprise' },
      { term: 'hundredweight', means: 'cwt, 100 pounds; prices are often quoted per cwt' },
    ],
    homework: {
      deed: 'Build a cow-calf breakeven in a spreadsheet',
      how: '1. Find a current cow-calf enterprise budget from your state’s extension service or a land-grant university. 2. In Excel or Google Sheets, copy its cost per cow, calf crop and weaning weight into cells. 3. Write formulas for pounds per cow exposed and for breakeven per cwt. 4. Change the calf crop by 5 points and note how breakeven moves. Save the file; it is your proof.',
      link: 'https://www.ams.usda.gov/market-news',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'ansc302-6',
    title: 'Dairy numbers: feed, cells and calves',
    minutes: 14,
    goals: [
      'Calculate income over feed cost for a dairy cow',
      'Estimate what mastitis costs a herd in a year',
      'Check a calf’s colostrum quality, amount and timing',
    ],
    steps: [
      {
        say: 'A dairy runs on thin margins and daily numbers. Today you learn the three that herd managers read first.',
        board: {
          title: 'ANSC 302 · Lesson 6: Dairy numbers',
          lines: [
            'Income over feed cost, per cow per day',
            'What one case of mastitis costs',
            'Colostrum: quality, amount and timing',
          ],
        },
      },
      { say: 'Start with money. Feed is the biggest bill on a dairy, so the first check is what a cow earns above what she eats.' },
      {
        say: 'That figure is income over feed cost, or IOFC. Milk income minus feed cost, per cow, per day.',
        board: {
          title: 'Worked case: income over feed cost',
          lines: [
            'Milk: 75 lb a day at $22 per cwt',
            'Income: 0.75 × $22 = $16.50',
            'Feed: $7.20 per cow per day',
            'IOFC: $16.50 − $7.20 = $9.30 per cow per day',
          ],
        },
      },
      { say: 'That $9.30 has to pay for labor, vet bills, bedding, loan payments and profit. When it slips for a week, a good manager looks at feed or at milk.' },
      {
        check: {
          ask: 'Milk price rises $1 per cwt and feed cost stays the same. Cows give 70 lb a day. About how much does IOFC rise per cow per day?',
          replies: ['$0.70', '$7.00', '$1.00', '$70.00'],
          right: 0,
          why: '70 lb is 0.70 cwt, so $1 more per cwt adds $0.70 per cow per day. In a 300-cow herd that is $210 a day.',
        },
      },
      {
        solve: {
          title: 'Income over feed cost',
          prompt: 'A cow gives 80 lb of milk a day. Milk is $21 per cwt. Her feed costs $7.60 a day. What is her income over feed cost?',
          answer: 9.2,
          tolerance: 0.05,
          unit: 'dollars a day',
          hints: [
            'Milk income = 0.80 cwt × $21.',
            '0.80 × 21 = $16.80. Subtract the feed.',
          ],
          solution: '80 lb = 0.80 cwt. 0.80 × $21 = $16.80. Feed $7.60. IOFC = 16.80 − 7.60 = $9.20 per cow per day.',
          after: 'Herds track this every week, often every day, and watch the trend more than the number.',
        },
      },
      { say: 'Now a cost that hides in the tank: mastitis. Unit 1 showed you the paddle test. Here is what a case costs.' },
      { say: 'Herds count cases per 100 cows, so a small farm and a large one can be compared on the same footing.' },
      {
        say: 'A case costs more than the drug. Costs differ by farm, so we use $200 a case as an example figure.',
        board: {
          title: 'What one clinical case costs',
          lines: [
            'Milk thrown out during treatment and withdrawal',
            'Drugs and the vet’s time',
            'Lower milk for the rest of the lactation',
            'Sometimes a cow sold early',
          ],
        },
      },
      {
        solve: {
          title: 'The yearly cost of mastitis',
          prompt: 'A herd of 300 cows has 25 clinical cases of mastitis per 100 cows per year. Each case costs about $200 (an example figure). What does mastitis cost the herd in a year?',
          answer: 15000,
          unit: 'dollars',
          hints: [
            'Cases per year = 25 per 100 cows × 300 cows ÷ 100.',
            '75 cases. Multiply by $200.',
          ],
          solution: '25 per 100 cows × 3 groups of 100 = 75 cases. 75 × $200 = $15,000 a year. And that counts only the cases someone saw.',
          after: 'Fewer cases means money back, which is why dairies spend on dry bedding and a clean routine.',
        },
      },
      {
        check: {
          ask: 'A bulk tank’s somatic cell count climbs from 180,000 to 450,000 per mL in a month. What does it most likely signal?',
          replies: [
            'Cows are eating too much',
            'More cows have udder infection; test quarters and review the routine',
            'The milk is too cold',
            'The tanker’s scale is off',
          ],
          right: 1,
          why: 'Somatic cells are mostly white blood cells sent to fight infection. A climbing count points to more mastitis, so find the cows and check the milking routine.',
        },
      },
      { say: 'Last, the calf. A calf is born with almost no antibodies and takes them in through colostrum, her mother’s first milk.' },
      { say: 'A heifer calf is a future cow, and a dairy replaces about a third of its cows each year, so calf raising is a business inside the business.' },
      { say: 'Dessa has a fresh calf and a sample of colostrum at the stalls. Go and test it with her.' },
      {
        lab: {
          title: 'Colostrum: test it, time it, record it',
          at: 1,
          intro: 'Come over to the stalls. Dessa has a newborn calf, a sample of her mother’s first milk, and a refractometer.',
          steps: [
            {
              do: 'Read the first cow’s colostrum',
              see: 'A drop on the glass reads 26 percent Brix. Good colostrum reads about 22 percent or higher. Lower means too few antibodies.',
            },
            {
              do: 'Test a second cow’s colostrum',
              ask: 'The second cow’s first milk reads 17 percent Brix. What should Dessa do?',
              replies: [
                'Feed it, since it is the calf’s own mother’s milk',
                'Use colostrum that tested well, or a quality replacer, instead',
                'Add water to stretch it',
                'Wait a day to feed the calf',
              ],
              right: 1,
              why: 'At 17 percent it holds too few antibodies. Farms keep frozen high-quality colostrum or a good replacer for this. Never water it down, and never wait.',
            },
            {
              do: 'Work out the feeding',
              ask: 'The calf weighs 90 lb. A common target is about 10 percent of body weight in colostrum. About how much?',
              replies: ['About 1 pound', 'About 9 pounds, a little over 4 quarts', 'About 20 pounds'],
              right: 1,
              why: '10 percent of 90 lb is 9 lb. A quart of milk weighs a little over 2 lb, so 9 lb is a little over 4 quarts.',
            },
            {
              do: 'Choose when to feed',
              ask: 'When does a calf’s gut take in antibodies best?',
              replies: [
                'In the first hours of life, so feed quickly',
                'At one week old',
                'Only after she starts eating grain',
              ],
              right: 0,
              why: 'The gut lets antibodies through best in the first hours, and that ability fades fast. Feeding within the first hour or two is the goal.',
            },
            {
              do: 'Write it on the calf card',
              see: 'Dessa writes the tag, the time of birth, the time fed, the amount and the Brix reading. Later, anyone can see whether a sick calf got a good start.',
            },
          ],
          record: 'In your own words: what three things decide whether colostrum protects a calf?',
          after: 'Quality, amount and speed. Good calf raising is won in the first hours.',
        },
      },
      {
        say: 'Three slips to watch for in dairy numbers. Each one makes a herd look healthier than it is.',
        board: {
          title: 'Dairy slips to catch',
          lines: [
            'Reading milk income and ignoring feed cost',
            'Counting only cases you saw, not the milk lost',
            'Feeding colostrum without testing or timing it',
          ],
        },
      },
      {
        explain: {
          ask: 'In your own words: how do IOFC, the cost of mastitis and colostrum each connect to the money a dairy makes?',
          look: ['feed', 'milk', 'calf', 'cost'],
          model: 'IOFC shows what is left after the biggest bill, feed. Mastitis wastes milk and money, so preventing it raises income. Good colostrum keeps calves alive and growing, and those calves become the next herd.',
        },
      },
      { pause: PAUSE },
      { say: 'Short version: watch what a cow earns over feed, watch the cells in the tank, and give every calf a strong start.' },
    ],
    recap: [
      'IOFC = milk income − feed cost per cow per day. Milk is priced by the hundredweight, so divide pounds by 100 first.',
      'A clinical case of mastitis costs far more than its treatment: discarded milk, lost production and sometimes a culled cow.',
      'A climbing bulk tank cell count points to more udder infection.',
      'Colostrum should read about 22 percent Brix or more and be fed at about 10 percent of body weight within the first hours.',
    ],
    words: [
      { term: 'IOFC', means: 'income over feed cost: milk income minus feed cost, per cow per day' },
      { term: 'colostrum', means: 'the mother’s first milk, rich in antibodies' },
      { term: 'Brix', means: 'a refractometer scale; for colostrum, about 22% or more is good quality' },
      { term: 'refractometer', means: 'a small handheld tool that reads a drop of liquid' },
      { term: 'clinical case', means: 'mastitis with visible signs, like flakes or a swollen quarter' },
    ],
    homework: {
      deed: 'Work out income over feed cost for a real herd’s numbers',
      how: '1. Look up a recent dairy report from your state’s extension service or USDA, with milk price per cwt and a typical feed cost per cow per day. 2. Pick a milk yield from the report. 3. In a spreadsheet or on paper, compute IOFC for that cow. 4. Then change milk price by $1 and feed by 10 percent and write what happens to IOFC. Keep the page.',
      link: 'https://www.ams.usda.gov/market-news',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'ansc302-7',
    title: 'Pigs and poultry: reading the flock report',
    minutes: 14,
    goals: [
      'Calculate pounds sold and feed conversion for a broiler flock',
      'Measure pre-weaning loss in a sow herd',
      'Sample a flock’s weight in a way that is fair',
    ],
    steps: [
      {
        say: 'Growers get a report at the end of every flock, and farms check herd numbers all year. These numbers decide the paycheck, so learn to read them.',
        board: {
          title: 'ANSC 302 · Lesson 7: Flock and herd reports',
          lines: [
            'Broiler flock: pounds sold and feed conversion',
            'Sow herd: pigs lost before weaning',
            'Sampling: weigh many birds, not one',
            'Reading a drop in egg production',
          ],
        },
      },
      {
        say: 'We start with a broiler flock. Follow the numbers from chicks placed to pounds sold.',
        board: {
          title: 'Worked case: a broiler flock',
          lines: [
            'Placed: 20,000 chicks',
            'Lost: 4%, so 19,200 sold',
            'Average weight 6.2 lb: 119,040 lb sold',
            'Feed used: 200,000 lb',
            'Feed conversion: 200,000 ÷ 119,040 = 1.68',
          ],
        },
      },
      { say: 'Feed conversion is pounds of feed per pound of live weight sold. You met the idea in nutrition.' },
      { say: 'Here it comes from a real feed ticket and a real scale ticket, the two papers a grower gets at the end of a flock.' },
      { say: 'Birds that die lower the pounds sold, but the feed they ate is still on the bill. That is why losses matter twice.' },
      { say: 'Under most contracts a grower is ranked against other growers on conversion, weight and losses, so small gaps become real pay differences.' },
      {
        check: {
          ask: 'Two flocks ate the same amount of feed. Flock A sold 150,000 lb of birds and Flock B sold 140,000 lb. Which converted feed better?',
          replies: [
            'Flock A, since it made more pounds from the same feed',
            'Flock B, since its birds weighed less',
            'They are equal',
            'It cannot be told without prices',
          ],
          right: 0,
          why: 'Conversion is feed divided by pounds sold. The same feed over more pounds gives a lower number, and lower is better.',
        },
      },
      {
        solve: {
          title: 'Feed conversion of a flock',
          prompt: 'A grower placed 25,000 chicks. 4% were lost, and the rest averaged 6.0 lb. The flock ate 245,000 lb of feed. What was the feed conversion?',
          answer: 1.7,
          tolerance: 0.01,
          unit: 'lb of feed per lb sold',
          hints: [
            'Birds sold = 25,000 × 0.96. Pounds sold = birds × 6.0.',
            '24,000 birds × 6.0 = 144,000 lb. Divide 245,000 by it.',
          ],
          solution: '25,000 × 0.96 = 24,000 birds. 24,000 × 6.0 = 144,000 lb sold. 245,000 ÷ 144,000 = 1.70.',
          after: 'Under contract the grower is often paid against other growers’ conversions, so a tenth of a point is money.',
        },
      },
      { say: 'Now pigs. A big loss is before weaning: piglets crushed, chilled or born weak. Count it from pigs born alive, not total born.' },
      { say: 'Lesson 3 gave you pigs weaned per sow per year. Pre-weaning loss is one of the biggest reasons that number falls short.' },
      {
        say: 'The loss rate is the pigs lost divided by the pigs born alive.',
        board: {
          title: 'Worked case: pre-weaning loss',
          lines: [
            'Born alive per litter: 13.5',
            'Weaned per litter: 11.5',
            'Lost: 2.0 pigs',
            'Loss rate: 2.0 ÷ 13.5 = 14.8%',
          ],
        },
      },
      {
        solve: {
          title: 'Pre-weaning loss',
          prompt: 'A sow herd averages 14 pigs born alive per litter and weans 12 per litter. What percent are lost before weaning?',
          answer: 14.3,
          tolerance: 0.2,
          unit: 'percent',
          hints: [
            'First find how many pigs are lost per litter.',
            '14 − 12 = 2 lost. Divide by the 14 born alive.',
          ],
          solution: '14 − 12 = 2 pigs lost. 2 ÷ 14 = 0.143, or 14.3 percent. Better barns get this lower with warm creep areas and close watching at farrowing.',
          after: 'Every pig saved here is a pig that was already paid for in the sow’s feed.',
        },
      },
      {
        check: {
          ask: 'A herd’s pre-weaning loss climbs from 12% to 18% in a month. What is a sensible first step?',
          replies: [
            'Raise the price of pigs',
            'Look at the farrowing room (heat, crushing, sow condition) and ask the vet',
            'Wean pigs a week earlier',
            'Change nothing until next year',
          ],
          right: 1,
          why: 'A jump has a cause you can find: a cold room, a new crew, sick sows. Look at the barn, check the records and call the vet before guessing.',
        },
      },
      {
        say: 'Back to broilers. The scale tells you how a flock is growing, but only if you weigh it fairly. One bird, or one corner of the house, can mislead you.',
        board: {
          title: 'Sampling rules',
          lines: [
            'Weigh birds from several places in the house',
            'Catch at random, not the biggest or the easiest',
            'A real check weighs a hundred birds or more',
            'Average = total weight ÷ number of birds',
          ],
        },
      },
      {
        lab: {
          title: 'Sampling a flock’s weight',
          at: 0,
          intro: 'Come to the demonstration table. We have a scale and a pen of broilers at day 28. You will take a fair sample, small for the lab.',
          steps: [
            {
              do: 'Weigh five birds caught near the door',
              see: 'The scale reads 2.8, 3.2, 3.0, 3.1 and 2.9 lb.',
            },
            {
              do: 'Work out their average',
              ask: 'What is the average of those five weights?',
              replies: ['15.0 lb', '3.0 lb', '3.2 lb'],
              right: 1,
              why: '2.8 + 3.2 + 3.0 + 3.1 + 2.9 = 15.0 lb. Divide by 5 birds: 3.0 lb. The 15 is the total, not the average.',
            },
            {
              do: 'Weigh five birds near the heater end',
              see: 'These read 3.4, 3.5, 3.3, 3.6 and 3.2 lb, a total of 17.0 lb. Birds near the heaters run heavier than birds by the door.',
            },
            {
              do: 'Combine both samples',
              ask: 'Ten birds weighed in all, 15.0 lb and 17.0 lb. What is the sample average? The grower’s chart says 3.2 lb for day 28.',
              replies: ['3.4 lb', '3.0 lb', '3.2 lb'],
              right: 2,
              why: '15.0 + 17.0 = 32.0 lb. Divide by 10 birds: 3.2 lb, right on the chart. Either spot alone would have misled you, in opposite directions.',
            },
            {
              do: 'Decide how to sample next time',
              ask: 'Why weigh birds from several places in the house?',
              replies: [
                'Birds differ by spot, so one place misleads',
                'It is faster',
                'The scale needs ten birds',
                'It lowers the average',
              ],
              right: 0,
              why: 'Heat, light, feeders and crowding differ across a house. A fair sample comes from all of it, and the average of the spots is the flock.',
            },
          ],
          record: 'In your own words: why is one bird, or one corner of the house, not a fair sample?',
          after: 'Weigh from several spots and you are reading the flock, not a corner of the barn.',
        },
      },
      { say: 'Layers have a number of their own, hen-day production from lesson 3. A fall in it is a signal to go and look, never a diagnosis by itself.' },
      {
        check: {
          ask: 'A layer flock’s hen-day production falls from 91% to 83% in three days. What do you do first?',
          replies: [
            'Sell the flock at once',
            'Ignore it for a week',
            'Add more hens',
            'Check feed, water, temperature and lights, and call the vet if birds look sick',
          ],
          right: 3,
          why: 'A drop usually has a plain cause: a feeder line, a water problem, heat or a lighting change. Check those first, and get the vet in if birds look sick.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why do farms track feed conversion, pre-weaning loss and hen-day production so closely?',
          look: ['feed', 'loss', 'early', 'problem'],
          model: 'Each number shows a problem before it gets big. Conversion shows wasted feed, pre-weaning loss shows trouble in the farrowing room, and a drop in hen-day production shows a flock under stress. Small changes cost real money.',
        },
      },
      { pause: PAUSE },
      { say: 'In short: count from the right starting number, include the losses, and sample fairly. Then the report tells the truth.' },
    ],
    recap: [
      'Pounds sold = birds sold × average weight. Feed conversion = feed used ÷ pounds sold, and lower is better.',
      'Pre-weaning loss = (born alive − weaned) ÷ born alive. A sudden rise has a cause in the barn that can be found.',
      'A fair weight check samples several places and averages; one bird or one corner misleads.',
      'A drop in hen-day production calls for a walk through the house: feed, water, heat and light, then the vet.',
    ],
    words: [
      { term: 'feed conversion', means: 'pounds of feed used per pound of weight gained or sold' },
      { term: 'pre-weaning loss', means: 'pigs that die between birth and weaning' },
      { term: 'born alive', means: 'the pigs in a litter that were alive at birth' },
      { term: 'sample', means: 'a small, fair part used to judge the whole' },
      { term: 'hen-day production', means: 'eggs laid per hen per day, as a percent' },
    ],
    homework: {
      deed: 'Do a feed-conversion check on a flock report you build',
      how: '1. Invent a broiler flock: chicks placed (between 10,000 and 30,000), percent lost (3 to 6), average weight (5.5 to 6.5 lb) and feed used (a number you pick near 1.6 to 1.9 times the pounds sold). 2. In a spreadsheet, compute birds sold, pounds sold and feed conversion. 3. Change the loss by 2 points and see what happens. Save the sheet and write two sentences on what you learned.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'ansc302-8',
    title: 'Pasture plans: paddocks, rest and storage',
    minutes: 14,
    goals: [
      'Work out how many paddocks a rotation needs',
      'Estimate usable forage and how many days a herd can stay in a paddock',
      'Check how many days of manure a storage holds',
    ],
    steps: [
      {
        say: 'Unit 1 gave you rotational grazing and carrying capacity. Now you make the schedule a rancher would actually pin up in the barn.',
        board: {
          title: 'ANSC 302 · Lesson 8: Pasture and manure plans',
          lines: [
            'Paddocks = rest days ÷ grazing days + 1',
            'Take half, leave half',
            'Sample the grass in several spots',
            'Days of manure storage',
          ],
        },
      },
      {
        say: 'First, how many paddocks you need. It comes from how long the grass must rest and how long the herd stays.',
        board: {
          title: 'Worked case: how many paddocks',
          lines: [
            'Grass needs about 28 days to recover',
            'The herd stays 4 days in each paddock',
            '28 ÷ 4 = 7 paddocks resting',
            'Plus 1 being grazed = 8 paddocks',
          ],
        },
      },
      { say: 'The plus one is the paddock the cows are in right now. Forget it and the rotation has no spare ground, so the grass never gets its full rest.' },
      {
        check: {
          ask: 'Grass needs 21 days of rest and the herd stays 3 days in each paddock. How many paddocks does the rotation need?',
          replies: ['7', '8', '21', '6'],
          right: 1,
          why: '21 ÷ 3 = 7 paddocks resting, plus the 1 being grazed makes 8. Seven is the common slip: it forgets the paddock in use.',
        },
      },
      {
        solve: {
          title: 'Paddocks for a rotation',
          prompt: 'Grass needs 30 days of rest and the herd stays 3 days in each paddock. How many paddocks does the rotation need?',
          answer: 11,
          unit: 'paddocks',
          hints: [
            'Resting paddocks = rest days ÷ days grazed.',
            '30 ÷ 3 = 10. Do not forget the paddock being grazed.',
          ],
          solution: '30 ÷ 3 = 10 paddocks resting, plus 1 being grazed = 11 paddocks. Fencing can be temporary wire, so a big paddock can be split to make the number.',
          after: 'Real ranchers stretch the rest in a dry spell, so they keep a few extra paddocks or some hay in reserve.',
        },
      },
      { say: 'Fencing is cheaper than it sounds. Many ranchers split a field with a single strand of temporary electric wire and move it as they go.' },
      { say: 'Rest is not fixed. Grass recovers fast in a wet spring and slowly in a dry summer, so a good plan stretches the rest when growth slows.' },
      { say: 'Next, how long a herd can stay. The rule of thumb is take half, leave half.' },
      { say: 'Cows graze about half of what stands. The rest keeps feeding the plant and shades the soil.' },
      {
        say: 'Here it is worked: forage in the paddock, half of it usable, the herd’s daily need, and the days between.',
        board: {
          title: 'Worked case: days in a paddock',
          lines: [
            '5 acres × 2,400 lb dry matter per acre = 12,000 lb',
            'Take half: 6,000 lb usable',
            '30 cows × 25 lb a day = 750 lb a day',
            '6,000 ÷ 750 = 8 days in this paddock',
          ],
        },
      },
      {
        solve: {
          title: 'Days a herd can stay',
          prompt: 'A 6-acre paddock has 2,000 lb of dry matter per acre. The herd takes half of it. 20 cows eat 25 lb each a day. How many days can the herd stay?',
          answer: 12,
          unit: 'days',
          hints: [
            'Total forage = 6 × 2,000. Usable is half of that.',
            '12,000 lb total, 6,000 lb usable. The herd needs 20 × 25 lb a day.',
          ],
          solution: '6 × 2,000 = 12,000 lb. Half is 6,000 lb. 20 cows × 25 lb = 500 lb a day. 6,000 ÷ 500 = 12 days.',
          after: 'If the rest period is 30 days, 12 days here would need many more paddocks. That is how the two calculations meet.',
        },
      },
      {
        check: {
          ask: 'A herd is moved only after grass is grazed to one inch, “to use it all.” What does that likely do?',
          replies: [
            'Grass grows back faster',
            'Cows gain more weight',
            'Plants are weakened and recover slowly, so paddocks need more rest',
            'Nothing changes',
          ],
          right: 2,
          why: 'Leaves feed the plant. Grazed to the ground, grass has little to regrow from, so recovery slows and the rest period stretches.',
        },
      },
      {
        lab: {
          title: 'Three spots, one pasture',
          at: 2,
          intro: 'Come to the feed bench. Lorne clipped a square foot from three spots in one paddock and dried each. Let us turn them into an average.',
          steps: [
            {
              do: 'Weigh the three dried clippings',
              see: 'The dry weights are 12 g, 20 g and 16 g. The grass is thicker where the soil is richer and thinner by the gate.',
            },
            {
              do: 'Average the three',
              ask: 'What is the average dry weight?',
              replies: ['48 g', '16 g', '12 g'],
              right: 1,
              why: '12 + 20 + 16 = 48 g. Divide by 3: 16 g. The 48 is the total, not the average.',
            },
            {
              do: 'Scale it to an acre',
              ask: 'One gram per square foot is about 96 lb an acre. About how many pounds of dry matter per acre is 16 g?',
              replies: ['About 1,536 lb', 'About 16 lb', 'About 4,600 lb'],
              right: 0,
              why: '16 × 96 = 1,536 lb of dry matter per acre.',
            },
            {
              do: 'Apply take half, leave half',
              ask: 'About how much of that can the herd use?',
              replies: ['1,536 lb, all of it', '768 lb', '384 lb'],
              right: 1,
              why: 'Half of 1,536 is 768 lb. The rest stays standing for the plant.',
            },
            {
              do: 'Match it to the herd',
              ask: '10 cows eat 250 lb a day. About how many acres feed them for one day from this grass?',
              replies: ['About 3 acres', 'About 10 acres', 'About a third of an acre'],
              right: 2,
              why: '250 ÷ 768 = 0.33 acre. So 10 cows need about a third of an acre a day from this paddock.',
            },
          ],
          record: 'In your own words: why take clippings from several spots instead of one?',
          after: 'Spread the samples and your pasture numbers will be fair.',
        },
      },
      {
        say: 'Manure storage is the other half. A lagoon or tank must hold what the farm makes until weather and crops let you spread. Check your state’s minimum.',
        board: {
          title: 'Days of storage',
          lines: [
            'Days = usable storage ÷ manure made per day',
            'Count wash water and rain that gets in',
            'Many farms plan for months, not weeks',
            'Avoid spreading on frozen, snowy or soaked ground',
          ],
        },
      },
      {
        solve: {
          title: 'Days of manure storage',
          prompt: 'A dairy makes 6,000 gallons of manure and wash water a day. Its storage holds 540,000 usable gallons. How many days until it is full?',
          answer: 90,
          unit: 'days',
          hints: [
            'Days = storage ÷ gallons per day.',
            '540,000 ÷ 6,000.',
          ],
          solution: '540,000 ÷ 6,000 = 90 days. If your state wants 120 days, the farm needs more storage or less water going in.',
          after: 'Cutting wash water is often cheaper than building a bigger tank.',
        },
      },
      { say: 'One clipping is a snapshot. A real plan samples again every few weeks, because grass grows and the numbers move.' },
      { say: 'Three mistakes to avoid: forgetting the paddock in use, sampling one spot, and counting storage in days of weather you hope for.' },
      {
        explain: {
          ask: 'In your own words: how do the extra paddock, “take half” and days of storage each protect something on the farm?',
          look: ['rest', 'half', 'plant', 'storage'],
          model: 'The extra paddock gives grass its full rest so it keeps producing. Taking half leaves leaves to feed the plant and cover the soil. Enough days of storage keeps manure out of the water until the ground can use it.',
        },
      },
      { pause: PAUSE },
      { say: 'Good grazing and good storage are both scheduling jobs. Do the arithmetic early and the weather surprises you less.' },
    ],
    recap: [
      'Paddocks = rest days ÷ days grazed + 1, where the 1 is the paddock in use.',
      'Take half, leave half: only about half the standing forage is usable. Days in a paddock = usable forage ÷ herd’s daily need.',
      'Sample several spots, average them, and scale at about 96 lb per acre for each gram per square foot.',
      'Days of storage = usable storage ÷ manure made per day. Check your state’s minimum.',
    ],
    words: [
      { term: 'paddock', means: 'one fenced section of a pasture grazed in turn' },
      { term: 'rest period', means: 'days a paddock is left ungrazed so grass can regrow' },
      { term: 'dry matter', means: 'what is left of a feed or forage once the water is gone' },
      { term: 'take half, leave half', means: 'a grazing rule: use about half the standing forage' },
      { term: 'lagoon', means: 'a lined pond that stores liquid manure until it can be spread' },
    ],
    homework: {
      deed: 'Clip a patch of grass and work out what it could feed',
      how: '1. With the owner’s permission, pick a patch of grass you can reach safely: a yard, a field edge or a park meadow. 2. Clip all the grass in a square foot at about 3 inches high, in three spots. 3. Weigh each in grams on a kitchen scale (fresh weight). 4. Assume 25 percent dry matter, multiply by 96 for pounds of dry matter per acre, then halve it. 5. Write the number and one sentence on what it could feed. Take a photo of your three clippings on the scale.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'ansc302-9',
    title: 'Herd records and treatment logs',
    minutes: 13,
    goals: [
      'Keep a treatment record that someone else could act on',
      'Work out a withdrawal date from a drug label',
      'Explain why records and a vet’s orders protect animals, food and the farm',
    ],
    steps: [
      {
        say: 'Meet Mara. She runs 60 beef cows. This morning her new hired hand treated a sick calf and said, “I gave it the shot.” That is not a record.',
        board: {
          title: 'ANSC 302 · Lesson 9: Herd records',
          lines: [
            'A record that anyone could act on',
            'Tags, dates, drugs, doses and withdrawal',
            'The vet’s orders and the label',
            'Beef Quality Assurance',
          ],
        },
      },
      { say: 'Records let a herd be managed by more than one memory. They protect the animal, the food that comes from her, and the farm’s market.' },
      {
        say: 'A good treatment record answers six questions: which animal, when, what was wrong, what was given, who gave it, and when she may go to market.',
        board: {
          title: 'A treatment record',
          lines: [
            'Animal: the ear tag number',
            'Date and time, and who treated',
            'Problem seen: what, where, how bad',
            'Product, dose and how it was given',
            'Withdrawal: earliest date for meat or milk',
          ],
        },
      },
      { say: 'Every animal needs a number. An ear tag or brand ties a record to one animal. A record with no tag is a story about no one.' },
      { say: 'Keep the record where everyone can reach it. Farms use a barn notebook, a sheet in Excel or Google Sheets, or herd software with a phone app.' },
      { say: 'Drugs and treatment plans come from a veterinarian, and the product label is the law on how it is used.' },
      { say: 'In the U.S. since June 2023, antibiotics that matter to human medicine need a vet’s order, whether given as shots, in water or in feed.' },
      {
        check: {
          ask: 'A hired hand writes “Treated a calf, should be fine.” What is missing that matters most later?',
          replies: [
            'The tag number, drug, dose and withdrawal date',
            'A photo of the calf',
            'The weather that day',
            'The calf’s name',
          ],
          right: 0,
          why: 'Without a tag, nobody knows which animal. Without the drug, dose and withdrawal date, nobody can say when she is safe to sell.',
        },
      },
      {
        say: 'Every label gives a withdrawal time: the days after the last treatment before meat can be sold, or before a dairy cow’s milk can go in the tank.',
        board: {
          title: 'Withdrawal times',
          lines: [
            'Read the label: days for meat, hours or days for milk',
            'Counted from the last treatment',
            'Treated Mar 3, 28-day meat withdrawal: ship Mar 31',
            'Ship early and the animal can fail a residue test',
          ],
        },
      },
      { say: 'Residue is drug still left in meat or milk. Packing plants test animals, and milk tankers are tested for drug residue before they are unloaded.' },
      {
        solve: {
          title: 'Count the withdrawal',
          prompt: 'A cow’s last treatment was on the 4th of the month. The label’s meat withdrawal is 21 days, counted from the last treatment. On what date of that month is the earliest she can be sold for slaughter?',
          answer: 25,
          unit: 'the date',
          hints: [
            'Add the withdrawal days to the date of the last treatment.',
            '4 + 21.',
          ],
          solution: '4 + 21 = 25, so the 25th at the earliest. Use a drug only as its label or the vet directs. Use it any other way and the vet, not you, sets the withdrawal time.',
          after: 'Put that date on the record the same day, and nobody has to remember it.',
        },
      },
      {
        check: {
          ask: 'On day 10 of a 14-day meat withdrawal, a hired hand says the cow “looks fine” and wants to ship her. What is the right answer?',
          replies: [
            'Ship her, since she looks fine',
            'Ship her if the buyer does not ask',
            'Hold her until day 14 or later; looks say nothing about residue',
            'Ship her at a lower weight',
          ],
          right: 2,
          why: 'Residue cannot be seen. The withdrawal time is the only safe measure, and the date on the record means no one has to guess.',
        },
      },
      {
        say: 'Beef Quality Assurance, BQA, is a national training program: records, low-stress handling, correct injections. Many buyers prefer BQA producers.',
        board: {
          title: 'Beef Quality Assurance',
          lines: [
            'A record of every treatment',
            'Injections under the skin in the neck where the label allows',
            'Calm, low-stress handling',
            'Training, often online, and a certificate',
          ],
        },
      },
      { say: 'Honest records are the ethic under all of it. You can tell a buyer, a vet or an inspector the truth without hunting for it.' },
      {
        code: {
          title: 'Write the treatment entry',
          kind: 'write',
          prompt: 'Write Mara’s record for this morning, so anyone could act on it. Facts: heifer calf, tag 417, off her milk and dull, March 3, treated by Sam as prescribed by the vet, label meat withdrawal 28 days. Say the earliest ship date.',
          starter: 'Treated a calf today. Should be fine.',
          tests: [
            { name: 'At least 25 words, no more than 90', words: [25, 90] },
            { name: 'Names the calf by tag 417', uses: 'tag\\W*(number|no\\.?)?\\W*417', flags: 'i' },
            { name: 'Gives the date, March 3', uses: 'March\\s+3\\b|Mar\\.?\\s+3\\b|\\b3/3\\b', flags: 'i' },
            { name: 'Mentions the withdrawal', uses: 'withdrawal', flags: 'i' },
            { name: 'Gives the ship date, March 31', uses: 'March\\s+31\\b|Mar\\.?\\s+31\\b|\\b3/31\\b', flags: 'i' },
          ],
          hints: [
            'Start with the date and the tag: March 3, heifer calf, tag 417.',
            'Say what was wrong, who treated and on whose orders, then the withdrawal.',
            'Add 28 days to March 3. Give that date as the earliest she can ship.',
          ],
          solution: 'March 3. Heifer calf, tag 417, dull and off her milk. Treated by Sam at 8 a.m. as prescribed by the vet, product and dose as written on the vet’s order. Meat withdrawal is 28 days from this treatment, so the earliest ship date is March 31.',
          review: 'The professor looks for the tag, date, problem, who treated and on whose orders, the withdrawal and a correct ship date, in plain words.',
          after: 'A year from now the vet, a buyer or an inspector could read that and know exactly what happened.',
        },
      },
      {
        note: {
          prompt: 'Write the six things a treatment record must say, in your own words.',
          example: 'Which animal (tag), when, what was wrong, what was given and how much, who gave it, and the earliest date she can be sold.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time someone says “I gave the shot,” you will ask for the tag, the product, the dose and the date.' },
    ],
    recap: [
      'A treatment record gives the tag, date, problem, product, dose, who treated and the withdrawal date.',
      'Withdrawal time comes from the label and is counted from the last treatment. Looks never replace it.',
      'In the U.S., antibiotics important to human medicine need a vet’s order. Residue is tested at packing plants and in milk tankers.',
      'BQA training and honest records protect animals, buyers and the farm’s market.',
    ],
    words: [
      { term: 'treatment record', means: 'a written note of which animal got which drug, when, how much and by whom' },
      { term: 'withdrawal time', means: 'days after treatment before meat or milk may be sold' },
      { term: 'residue', means: 'drug still left in meat or milk' },
      { term: 'ear tag', means: 'a numbered tag that identifies one animal' },
      { term: 'BQA', means: 'Beef Quality Assurance, a training program for cattle producers' },
    ],
    homework: {
      deed: 'Build a herd record sheet with a treatment log',
      how: '1. Open Excel or Google Sheets. 2. On a tab called Herd, list 10 made-up animals with tag, sex, birth date and notes. 3. On a tab called Treatments, make columns for date, tag, problem, product, dose, how given, treated by, withdrawal days and earliest ship date. 4. Write a formula for the ship date: the date plus the withdrawal days. 5. Enter two pretend treatments and check the dates by hand. Save the file.',
      link: 'https://www.bqa.org',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'ansc302-10',
    title: 'The enterprise budget and the loan officer',
    minutes: 14,
    goals: [
      'Build a one-page enterprise budget a lender can read',
      'Test it with a price drop',
      'Write a short, honest summary for a loan officer',
    ],
    steps: [
      {
        say: 'Priya wants to start a herd of 30 beef cows on rented pasture. She needs a loan, and the loan officer will ask one thing first: show me the numbers.',
        board: {
          title: 'ANSC 302 · Lesson 10: The budget and the lender',
          lines: [
            'Enterprise budget: income, costs, what is left',
            'Debt payments come after costs',
            'The stress test: what if prices fall?',
            'A short summary a lender can read',
          ],
        },
      },
      { say: 'An enterprise budget is a one-page forecast for one activity, here a cow herd. It is the breakeven method from unit 2, laid out as a table.' },
      {
        say: 'Here is Priya’s herd, in the table a lender expects to see.',
        board: {
          title: 'Worked case: Priya’s herd',
          lines: [
            '30 cows, 90% calf crop: 27 calves at 540 lb',
            'Income: 14,580 lb × $2.30 = $33,534',
            'Costs: 30 cows × $850 = $25,500',
            'Left before debt: $8,034',
            'Loan payment $6,200 a year; left over: $1,834',
          ],
        },
      },
      { say: 'Lenders look at three things: can the herd cover its costs, can it pay the loan, and what happens in a bad year. The third decides many loans.' },
      {
        say: 'Loans for a start-up come from a few places. In the U.S. the Farm Service Agency, part of USDA, has loans for beginning farmers.',
        board: {
          title: 'Where farm loans come from',
          lines: [
            'FSA (USDA): direct and guaranteed loans, beginner programs',
            'Commercial banks',
            'Farm Credit System lenders',
            'Family or a partner: put the terms in writing',
          ],
        },
      },
      { say: 'Say where your numbers came from: an extension budget, a market report or a quote, with the date. A lender trusts a number with a source.' },
      { say: 'A beginner’s plan is stronger with help in it: an experienced rancher as a mentor, a vet on call and the county extension agent’s advice.' },
      {
        check: {
          ask: 'Priya’s herd has $1,834 left after costs and the loan payment. The loan officer asks if that is a comfortable cushion. What is the honest answer?',
          replies: [
            'Yes, since it is a positive number',
            'It is thin: a small drop in price or calf crop could wipe it out',
            'It is large, since it is over $1,000',
            'It does not matter, since the loan is secured',
          ],
          right: 1,
          why: '$1,834 is about 5 percent of the herd’s income. A small slip in price, calf crop or feed cost erases it, which is why lenders ask for the bad year.',
        },
      },
      {
        solve: {
          title: 'Build a small budget',
          prompt: 'A herd of 20 cows has a 90% calf crop and sells its calves at 540 lb for $2.30 a pound. Costs are $850 per cow. The loan payment is $4,000 a year. What is left after costs and the loan payment?',
          answer: 1356,
          tolerance: 3,
          unit: 'dollars',
          hints: [
            'Calves sold = 20 × 0.90. Pounds = calves × 540. Income = pounds × $2.30.',
            '18 calves, 9,720 lb, $22,356 income. Subtract $17,000 costs, then the $4,000 payment.',
          ],
          solution: '20 × 0.90 = 18 calves. 18 × 540 = 9,720 lb. 9,720 × 2.30 = $22,356. Costs 20 × 850 = $17,000. 22,356 − 17,000 − 4,000 = $1,356 left.',
          after: 'Again a thin cushion. Small herds often are.',
        },
      },
      { say: 'Now the stress test. Run the same table with a lower price. A lender who sees you did it trusts the rest of your numbers more.' },
      {
        solve: {
          title: 'The bad-year test',
          prompt: 'Priya’s income is $33,534, her costs $25,500 and her loan payment $6,200. If calf prices fall 10%, how much is she short for the year?',
          answer: 1519.4,
          tolerance: 5,
          unit: 'dollars',
          hints: [
            'A 10% drop leaves 90% of the income.',
            '0.90 × 33,534 = $30,180.60. Subtract costs and the payment.',
          ],
          solution: '0.90 × 33,534 = $30,180.60. Costs plus payment = 25,500 + 6,200 = $31,700. 30,180.60 − 31,700 = −$1,519.40, so she is short about $1,519.',
          after: 'Short $1,519 is not the end. It tells her what to fix.',
        },
      },
      {
        say: 'A budget that fails the stress test is useful, because you find out now. Then you change the plan, not the numbers.',
        board: {
          title: 'What to do with a thin budget',
          lines: [
            'Lower the cost per cow: cheaper hay, fewer purchases',
            'Raise the calf crop with better breeding and health',
            'Borrow less, or start with fewer cows',
            'Keep a cash reserve for a bad year',
          ],
        },
      },
      {
        check: {
          ask: 'Priya’s budget is short in a bad year. What is the best step before she meets the lender?',
          replies: [
            'Raise the price in her sheet until it works',
            'Leave the stress test out of the packet',
            'Plan around it: fewer cows, lower costs or a cash reserve',
            'Show only the best year',
          ],
          right: 2,
          why: 'A lender respects a plan that faces the risk. Hiding it, or bending the price until it works, only delays the problem to a day the loan is due.',
        },
      },
      { say: 'Honesty is the ethic here. Never inflate a price or leave out a cost to win a loan. Lenders check records.' },
      { say: 'And a loan you cannot repay hurts more than the farmer. The animals depend on feed bought with that money too.' },
      {
        code: {
          title: 'Write the lender summary',
          kind: 'write',
          prompt: 'Write a short paragraph Priya could send the loan officer. Use these facts: 30 cows; $1,834 left in a normal year after costs and the loan; $1,519 short if calf prices fall 10 percent. Say what she will do about the risk.',
          starter: 'Please lend me money for cows. It will be fine.',
          tests: [
            { name: 'Between 50 and 130 words', words: [50, 130] },
            { name: 'States the normal-year figure, $1,834', uses: '\\$\\s?1,?834' },
            { name: 'States the bad-year shortfall, $1,519', uses: '1,?519' },
            { name: 'Says what she will do about the risk', uses: 'reserve|fewer cows|lower (the )?costs?|cut costs|plan', flags: 'i' },
            { name: 'Makes no promise it cannot keep', lacks: 'trust me|guarantee|no risk|cannot fail', flags: 'i' },
          ],
          hints: [
            'Open with what you are asking for, one clear sentence.',
            'Give both numbers: the normal year and the 10 percent drop.',
            'End with your plan for the bad year, such as a cash reserve or fewer cows.',
          ],
          solution: 'Dear Mr. Alvarez, I am asking for a loan to start a herd of 30 beef cows on rented pasture. In a normal year my budget leaves $1,834 after costs and the loan payment. If calf prices fall 10 percent, I would be short $1,519. To cover that risk I will keep a cash reserve and hold feed costs down, and I am ready to start with fewer cows if you prefer. My numbers come from an extension budget and this month’s USDA market report.',
          review: 'The professor looks for a clear ask, both figures stated correctly, a concrete plan for the bad year, and no overselling.',
          after: 'That is a summary a lender can read in a minute, and the honesty in it is what earns trust.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does a lender care about a bad year, not just a normal one?',
          look: ['bad year', 'payment', 'cushion', 'risk'],
          model: 'Loan payments are due whether prices are good or bad. A budget that only works in a normal year can fail the first time prices fall, so lenders want to see that the herd can still cover costs and the payment, or that there is a cushion.',
        },
      },
      { pause: PAUSE },
      { say: 'The budget is a tool for deciding, not for winning an argument. Build it honestly, and it will keep you out of trouble.' },
    ],
    recap: [
      'An enterprise budget lists income, costs, debt payment and what is left. Lenders add one question: what if prices fall?',
      'Say where each number came from, with the date: an extension budget, a market report or a quote.',
      'A stress test runs the same table with a lower price. A thin result means change the plan: fewer cows, lower costs or a reserve.',
      'Be honest. Inflating a number to win a loan only moves the problem to the day the payment is due.',
    ],
    words: [
      { term: 'enterprise budget', means: 'a one-page forecast of income and costs for one farm activity' },
      { term: 'stress test', means: 'running a budget again with a bad price or a bad yield' },
      { term: 'cash reserve', means: 'money kept aside to cover a bad year' },
      { term: 'FSA', means: 'Farm Service Agency, the USDA agency that lends to farmers, including beginners' },
      { term: 'loan payment', means: 'the yearly amount paid to a lender, no matter how the year goes' },
    ],
    homework: {
      deed: 'Make a 20-cow budget and a pretend lender note',
      how: '1. Find an extension cow-calf budget for your state. 2. In a sheet, build a budget for 20 cows: calves sold, income, costs, a loan payment you choose, and what is left. 3. Run it again with prices 10 percent lower. 4. Write four sentences to a pretend loan officer giving both results and your plan for the risk. 5. Save the sheet and the note. This is practice; no real loan is involved.',
      link: 'https://www.fsa.usda.gov',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'ansc302-11',
    title: 'Manure rules and nutrient plans',
    minutes: 14,
    goals: [
      'Explain what a nutrient management plan holds and when the rules apply',
      'Pick the spreading rate that phosphorus allows',
      'Write clear spreading instructions for a crew',
    ],
    steps: [
      {
        say: 'Meet Hector. He milks 250 cows and wants to grow to 750. Before he adds one cow, he has to know where the extra manure will go.',
        board: {
          title: 'ANSC 302 · Lesson 11: Manure rules and plans',
          lines: [
            'Size decides which rules apply',
            'The nutrient management plan',
            'Soil test + manure test = the rate',
            'The record, and the handoff to the crew',
          ],
        },
      },
      { say: 'Rules differ by state, so this lesson teaches the pattern. Your state’s agriculture or environment agency has the details.' },
      {
        say: 'At the federal level, farms above certain sizes are called large CAFOs. The lines are by animal count.',
        board: {
          title: 'Large CAFO: the federal size lines',
          lines: [
            'Dairy: 700 or more mature cows',
            'Beef: 1,000 or more cattle',
            'Swine: 2,500 or more pigs over 55 lb',
            'Smaller farms can be covered by state rules',
          ],
        },
      },
      { say: 'CAFO means concentrated animal feeding operation. Large ones face closer rules and often need a permit. At 750 cows, Hector crosses the dairy line.' },
      { say: 'A nutrient management plan, an NMP, says how much manure goes on which field, when and how, so crops get what they need and water stays clean.' },
      {
        say: 'USDA’s NRCS has a standard for nutrient management, and many state plans follow it. Here is what such a plan holds.',
        board: {
          title: 'What a nutrient plan holds',
          lines: [
            'A map of fields, streams, wells and slopes',
            'Soil tests: nitrogen, phosphorus and pH',
            'A lab analysis of the manure, not a guess',
            'Rates, timing and setbacks',
            'Records of what was actually spread',
          ],
        },
      },
      {
        check: {
          ask: 'Why does a plan use a lab test of the manure instead of a book average?',
          replies: [
            'Manure differs from farm to farm with feed, water and storage',
            'Books are always wrong',
            'Lab tests are free',
            'It makes the pile smaller',
          ],
          right: 0,
          why: 'Rations, bedding and added water change what is in manure. A test of your own manure sets a rate that fits your own fields.',
        },
      },
      { say: 'Two nutrients set the rate. Nitrogen tells you what the crop can use. Phosphorus tells you what the soil can hold before it starts to wash away.' },
      { say: 'Work out the rate each one allows. The lower rate wins, because going past either one is where the trouble starts.' },
      {
        solve: {
          title: 'Which nutrient limits the rate',
          prompt: 'A field needs 120 lb of nitrogen from manure. The manure has 8 lb of available nitrogen per ton. The soil test caps phosphate (P2O5) at 60 lb per acre, and the manure has 5 lb per ton. How many tons per acre can be spread?',
          answer: 12,
          unit: 'tons per acre',
          hints: [
            'Find the rate nitrogen allows, then the rate phosphorus allows.',
            'Nitrogen: 120 ÷ 8 = 15 tons. Phosphorus: 60 ÷ 5 = 12 tons. Use the lower.',
          ],
          solution: 'Nitrogen allows 120 ÷ 8 = 15 tons per acre. Phosphorus allows 60 ÷ 5 = 12 tons per acre. The lower is 12, so phosphorus is the limit.',
          after: 'On fields that have had manure for years, phosphorus is usually what limits the rate.',
        },
      },
      { say: 'Then the logistics. A spreader carries a known weight, so the plan turns tons per acre into trips and hours.' },
      {
        check: {
          ask: 'A 40-acre field gets 12 tons per acre. A spreader carries 6 tons a load. How many loads?',
          replies: ['80 loads', '8 loads', '480 loads', '72 loads'],
          right: 0,
          why: '40 × 12 = 480 tons. 480 ÷ 6 = 80 loads. Loads times the trip time tells the crew how many days the job is.',
        },
      },
      {
        say: 'Last, where and when not to spread. These are the parts that end up in a regulator’s report when they go wrong.',
        board: {
          title: 'Where and when not to spread',
          lines: [
            'Stay back from streams, ditches and wells',
            'Check the forecast before you start',
            'Avoid frozen, snowy or saturated ground',
            'Work it in or inject it where you can',
            'Follow your state’s rule for each',
          ],
        },
      },
      {
        check: {
          ask: 'It is Friday, and a storm is forecast for Saturday night. The plan says to spread Field 7 on Saturday. What is the best call?',
          replies: [
            'Spread anyway, since the plan says so',
            'Wait for dry weather, and note the change in the record',
            'Spread double now to finish early',
            'Spread near the stream so it soaks in',
          ],
          right: 1,
          why: 'A plan is a guide for good conditions. Rain right after spreading carries nitrogen and phosphorus into water. Move the job and write down why.',
        },
      },
      { say: 'The record closes the loop. For each field: date, rate, method, who did it and the weather. Inspectors ask for it, and so will you next year.' },
      { say: 'The plan only works if the crew knows it. The last job is a clear handoff: field, rate, no-go zones and what to do if conditions change.' },
      {
        code: {
          title: 'Write the crew handoff',
          kind: 'write',
          prompt: 'Write a short message to the spreader crew for Field 7. Facts: spread 12 tons per acre, keep back from the ditch on the north side, wait if rain is forecast or the ground is frozen, and say who to call with questions.',
          starter: 'Spread the manure on Field 7.',
          tests: [
            { name: 'Between 30 and 90 words', words: [30, 90] },
            { name: 'Names Field 7', uses: 'Field 7', flags: 'i' },
            { name: 'Gives the rate, 12 tons per acre', uses: '\\b12\\b' },
            { name: 'Names the ditch or water to stay back from', uses: 'ditch|stream|well', flags: 'i' },
            { name: 'Says when to stop: rain, forecast or frozen ground', uses: 'rain|forecast|frozen', flags: 'i' },
            { name: 'Says whom to call', uses: 'call|text|phone', flags: 'i' },
          ],
          hints: [
            'Lead with the field and the rate so the crew sees it first.',
            'Then the no-go zone: the ditch on the north side.',
            'End with when to stop and who to call. Keep it short enough to read on a phone.',
          ],
          solution: 'Crew: Field 7 today. Spread 12 tons per acre, no more, since phosphorus is the limit. Stay back from the ditch on the north side, and keep away from the well. If rain is forecast or the ground is frozen, stop and call me before you start. I will be on my phone all day, so call with any questions. Log each load.',
          review: 'The professor looks for the field, the rate, a clear no-go zone, the weather rule and a contact, in short plain sentences a crew can follow.',
          after: 'A handoff like that keeps the plan from living only in the office.',
        },
      },
      {
        note: {
          prompt: 'List the five things a nutrient plan holds, in your own words.',
          example: 'A map, soil tests, a manure lab test, rates with timing and setbacks, and records of what was spread.',
        },
      },
      { pause: PAUSE },
      { say: 'Good manure management is dull and careful on purpose. Done well, nobody ever hears about it.' },
    ],
    recap: [
      'Size sets the rules. Large CAFO lines include 700 mature dairy cows, 1,000 beef cattle and 2,500 pigs over 55 lb. States may cover smaller farms.',
      'A nutrient plan has a map, soil tests, a manure analysis, rates with timing and setbacks, and records.',
      'Work out the rate nitrogen allows and the rate phosphorus allows. Use the lower one.',
      'Stay back from water, watch the forecast, avoid frozen or soaked ground, and hand the crew a clear written plan.',
    ],
    words: [
      { term: 'CAFO', means: 'concentrated animal feeding operation, a large confined livestock farm' },
      { term: 'nutrient management plan', means: 'a written plan for how much manure goes on which field, and when' },
      { term: 'phosphorus', means: 'a nutrient that builds up in soil and washes into water' },
      { term: 'setback', means: 'a distance to stay back from a stream, ditch or well' },
      { term: 'manure analysis', means: 'a lab test of the nutrients in manure' },
      { term: 'application record', means: 'a log of what was spread, where, when and how' },
    ],
    homework: {
      deed: 'Find the manure rules that apply in your state',
      how: '1. Search for your state’s department of agriculture or environment together with the words manure or nutrient management. 2. Write down: what size of farm needs a plan, whether there is a storage requirement, and one setback distance from water. 3. Find your nearest NRCS service center on the NRCS site. 4. Write half a page on what you found and one question you would ask the NRCS office. Keep it.',
      link: 'https://www.nrcs.usda.gov',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'ansc302-12',
    title: 'Selling: market reports, shrink and the milk check',
    minutes: 14,
    goals: [
      'Read a market report and price a pen of cattle after shrink',
      'Read a milk check line by line',
      'Describe a lot of animals honestly to a buyer',
    ],
    steps: [
      {
        say: 'Dale has 40 steer calves to sell this fall. A buyer calls and says, “Give me a price.” Dale has to know his number before he answers.',
        board: {
          title: 'ANSC 302 · Lesson 12: Selling',
          lines: [
            'Market reports: price by weight and grade',
            'Shrink and the price slide',
            'The milk check and its deductions',
            'Selling eggs: the rules',
          ],
        },
      },
      { say: 'Animals sell three main ways: at an auction barn, by private deal with a buyer, or by video or internet sale, where cattle are sold before delivery.' },
      { say: 'To know what is fair, read the market report. USDA’s Agricultural Marketing Service publishes market news for livestock, poultry, eggs and dairy.' },
      {
        say: 'A cattle report looks like a table. Learn its columns and you can measure any offer.',
        board: {
          title: 'Reading a cattle market report',
          lines: [
            'Class: steers, heifers or bulls',
            'Weight range, such as 500 to 549 lb',
            'Frame and muscle grade; Medium and Large 1 is common',
            'Price per cwt, with a range and an average',
            'Head count and the date',
          ],
        },
      },
      { say: 'Lighter calves bring a higher price per pound, so a report gives each weight range its own line. Match your calves to the right line.' },
      {
        check: {
          ask: 'A report lists steers 500–549 lb at $265 per cwt and 600–649 lb at $245. A buyer offers $240 for Dale’s 580 lb steers. What should Dale do?',
          replies: [
            'Accept, since $240 is close',
            'Use $265, the highest line',
            'Price them between the two lines, and push back on $240',
            'Skip the report and ask the buyer',
          ],
          right: 2,
          why: '580 lb falls between the two lines, so a fair price lies between $245 and $265. $240 is under both. The report gives Dale a range to argue from.',
        },
      },
      { say: 'Now shrink. Cattle lose weight from the stress of moving and from emptying out.' },
      { say: 'Buyers often deduct a share of the scale weight for it, called pencil shrink, commonly 2 to 4 percent.' },
      {
        lab: {
          title: 'Pricing a pen of calves',
          at: 0,
          intro: 'Come to the demonstration table. Dale’s pen has just come off the scale. The ticket and a market report are in front of you.',
          steps: [
            {
              do: 'Read the scale ticket',
              see: 'The ticket: 40 steers, 22,500 lb in all, an average of 562.5 lb. The buyer has agreed to a 2 percent pencil shrink.',
            },
            {
              do: 'Apply the shrink',
              ask: 'What weight does the buyer pay for?',
              replies: ['22,050 lb', '22,500 lb', '22,950 lb'],
              right: 0,
              why: '2 percent of 22,500 is 450 lb. 22,500 − 450 = 22,050 lb. Shrink comes off the weight, it is never added.',
            },
            {
              do: 'Price the pen',
              ask: 'At $250 per cwt, what is the pen worth?',
              replies: ['$56,250', '$55,125', '$5,512'],
              right: 1,
              why: '22,050 lb is 220.5 cwt. 220.5 × $250 = $55,125. Without shrink it would be $56,250, so the shrink cost Dale $1,125.',
            },
            {
              do: 'Compare calf weights',
              ask: 'Other things equal, which brings more per pound?',
              replies: [
                'They bring the same',
                'The 650 lb steer, since he is bigger',
                'The 500 lb steer; lighter cattle bring more per pound',
              ],
              right: 2,
              why: 'Price per pound falls as weight rises, the price slide. The heavier steer still brings more money in total, because he weighs more.',
            },
            {
              do: 'Write the lot description',
              see: 'Dale lists what a buyer wants: head count, sex, weights, weaning date, shots given, castrated, and how they were fed. A clear description earns trust and price.',
            },
          ],
          record: 'In your own words: what do shrink and the price slide each do to what the seller is paid?',
          after: 'Know the report, the shrink and your breakeven, and you can answer a buyer calmly.',
        },
      },
      {
        say: 'That description is the message that closes the sale. It should read like this, short and plain.',
        board: {
          title: 'The message to the buyer',
          lines: [
            'Who you are and what you have',
            'Head, sex and average weight',
            'Weaning date and shots given',
            'Pickup date, and your price or ask',
          ],
        },
      },
      {
        check: {
          ask: 'A buyer asks about a calf’s vaccine history, and Dale does not remember. What is best?',
          replies: [
            'Make up something that sounds good',
            'Say he is not sure, check his records, and give the buyer the facts',
            'Say none were given',
            'Refuse to answer',
          ],
          right: 1,
          why: 'A guess can turn into a claim. Dale’s treatment records, from last lesson, answer it. Buyers return to sellers whose word holds up.',
        },
      },
      {
        say: 'Dairy farms are paid by a milk check. It starts at a base price and then adds and subtracts.',
        board: {
          title: 'Reading a milk check',
          lines: [
            'Pounds shipped, divided by 100 for cwt',
            'Base price per cwt, set by the milk market',
            'Premiums: butterfat, protein, low cell count',
            'Deductions: hauling, co-op fees, promotion',
            'Net price × cwt shipped = the check',
          ],
        },
      },
      {
        solve: {
          title: 'Read a milk check',
          prompt: 'A farm ships 120,000 lb of milk in a period. The base price is $22.00 per cwt. A low-cell-count premium adds $0.30 per cwt and hauling subtracts $0.85 per cwt. What is the check?',
          answer: 25740,
          unit: 'dollars',
          hints: [
            'Turn pounds into cwt. Then find the net price per cwt.',
            '1,200 cwt. Net price = 22.00 + 0.30 − 0.85.',
          ],
          solution: '120,000 lb ÷ 100 = 1,200 cwt. Net price = 22.00 + 0.30 − 0.85 = $21.45. 1,200 × 21.45 = $25,740. Real checks also adjust for butterfat and protein.',
          after: 'A low cell count paid 30 cents a cwt here, which is why mastitis control pays twice.',
        },
      },
      { say: 'Eggs sold direct are different. Rules vary by state, and many require a license or registration, labeled cartons and cool storage.' },
      { say: 'Keep eggs at 45°F or colder, from the henhouse to the buyer, and check your state’s rules for licenses and labels before the first sale.' },
      {
        check: {
          ask: 'A neighbor sells eggs from a cooler with no ice in a hot truck at a market. What is wrong?',
          replies: [
            'Eggs must stay at 45°F or colder, and a warm cooler fails that',
            'Eggs need sunlight to stay fresh',
            'Nothing, since eggs have shells',
            'Eggs must be frozen',
          ],
          right: 0,
          why: 'Eggs can carry bacteria, and warmth lets them grow. Cold storage is a basic rule of selling eggs, and many states inspect for it.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how do market reports, shrink and a clear lot description each help a seller get a fair price?',
          look: ['report', 'shrink', 'fair', 'records'],
          model: 'The market report shows what similar animals are bringing, so the seller can judge an offer. Knowing the shrink shows what the buyer will actually pay for. A clear, honest description with records builds trust, and trust holds the price.',
        },
      },
      { pause: PAUSE },
      { say: 'Selling is the last step of production. Know your breakeven, read the report, and tell the truth about what you are selling.' },
    ],
    recap: [
      'A market report lists price per cwt by class, weight range and grade. Match your animals to the right line.',
      'Pencil shrink, often 2 to 4 percent, comes off the scale weight. Lighter cattle bring more per pound, the price slide.',
      'A milk check = cwt shipped × (base price + premiums − deductions).',
      'Describe a lot honestly with records behind it. Keep eggs at 45°F or colder, and check your state’s rules for selling them.',
    ],
    words: [
      { term: 'market report', means: 'a published list of recent prices by class, weight and grade' },
      { term: 'pencil shrink', means: 'a percent a buyer subtracts from scale weight' },
      { term: 'price slide', means: 'the drop in price per pound as animals get heavier' },
      { term: 'milk check', means: 'the payment a dairy receives, after premiums and deductions' },
      { term: 'premium', means: 'extra money paid for better quality, like a low cell count' },
    ],
    homework: {
      deed: 'Read a USDA cattle report and write a sale plan',
      how: '1. Open the USDA AMS Market News site and find a recent report for feeder cattle or a livestock auction in your region. 2. Pick one weight range for steers and write its price per cwt. 3. For 20 steers averaging 575 lb with a 3 percent pencil shrink, work out the weight paid for and the value at that price. 4. Write a four-line message to a pretend buyer describing the lot. Save it.',
      link: 'https://www.ams.usda.gov/market-news',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'ansc302-13',
    title: 'Project: choose the enterprise and the question',
    minutes: 14,
    goals: [
      'Choose a real site and three livestock candidates to compare',
      'Write a one-sentence question and a list of limits',
      'Size an enterprise to the land with a carrying-capacity check',
    ],
    steps: [
      {
        say: 'For the next four lessons you build one thing: a plan for a small livestock enterprise you could really start. It is a paper plan, and you keep it.',
        board: {
          title: 'ANSC 302 · Lesson 13: Project, step 1',
          lines: [
            'The project: a small livestock enterprise plan',
            'Lesson 13: choose the site and the question',
            'Lesson 14: build the budget, measure the land',
            'Lesson 15: stress-test it and get a review',
            'Lesson 16: finish it, show it, use it',
          ],
        },
      },
      { say: 'Nothing here needs animals or money. The plan is the product: honest numbers, one clear recommendation, and a page to show an employer or lender.' },
      { say: 'Start with a place. It can be family land, a friend’s farm that welcomes you, or a real parcel in your county that you look up.' },
      { say: 'Then three candidates. Think small: beef cows, laying hens, feeder pigs, meat chickens or a small stocker group.' },
      {
        say: 'The first page of your project is a brief. It holds five things.',
        board: {
          title: 'The project brief',
          lines: [
            'Place: where, usable acres, water, fences',
            'Candidates: three enterprises to compare',
            'Question: one sentence you will answer',
            'Limits: money, hours a week, rules, experience',
            'Data: what you need and where it comes from',
          ],
        },
      },
      { say: 'The question must be answerable with numbers. “Which of these three earns the most per hour of my time on six acres?” works. “What is best?” does not.' },
      {
        check: {
          ask: 'Which is the best project question?',
          replies: [
            'What is the best animal?',
            'Which of these three could earn the most per hour on my six acres without a loan?',
            'How do I get rich in farming?',
            'Is farming hard?',
          ],
          right: 1,
          why: 'A good question names the choices, the measure (earnings per hour) and the limits (six acres, no loan), so numbers can answer it.',
        },
      },
      { say: 'Limits come next. Zoning decides whether livestock are allowed on a lot at all. Call the county planning office, and check lease rules too.' },
      { say: 'Write down your hours. A few hens need minutes a day, but a cow herd needs daily checks, calving, hauling and fencing. Your time is a cost.' },
      {
        say: 'You will build the numbers from real sources, so line them up now.',
        board: {
          title: 'Where your data comes from',
          lines: [
            'County extension: enterprise budgets',
            'USDA AMS market news: current prices',
            'Feed store: today’s price for feed and supplies',
            'County planning office: zoning and permits',
            'A farmer or the extension agent: a reality check',
          ],
        },
      },
      {
        say: 'One check protects the whole project: does the land fit the animals? Sizing starts with grass, and you already know the method.',
        board: {
          title: 'Size the enterprise to the land',
          lines: [
            'Usable acres × dry matter per acre × 0.5 (take half)',
            'Divide by 25 lb a day for a 1,000 lb cow',
            'Divide by days grazed to get cows',
            'Round down, not up',
          ],
        },
      },
      {
        solve: {
          title: 'How many cows does the site carry?',
          prompt: 'Your site has 8 usable acres with about 2,200 lb of dry matter per acre. Cows take half and eat 25 lb a day. The grazing season is 150 days. How many cows can the site carry? Give it to two decimals; the plan will round down.',
          answer: 2.35,
          tolerance: 0.1,
          unit: 'cows',
          hints: [
            'Total dry matter = 8 × 2,200. Cows can use half of it.',
            '17,600 lb total, 8,800 lb usable. Divide by 25 lb a day for cow-days, then by 150.',
          ],
          solution: '8 × 2,200 = 17,600 lb. Half is 8,800 lb. 8,800 ÷ 25 = 352 cow-days. 352 ÷ 150 = 2.35. Plan for two cows, not three.',
          after: 'Two cows is a small herd, and that is a finding, not a failure.',
        },
      },
      { say: 'It may point you to hens, pigs or meat chickens instead, which eat bought feed and need less land. The numbers choose, not your first idea.' },
      {
        check: {
          ask: 'The land check says the site carries two cows. A student plans five cows and says hay is cheap. What should the plan show?',
          replies: [
            'Five cows, since hay is cheap',
            'Ten cows, to be safe',
            'Leave hay out of the cost',
            'The cost of buying that hay, counted honestly, and whether it still pays',
          ],
          right: 3,
          why: 'Hay can be bought, but it is a cost. Counting it honestly shows whether the extra cows earn their keep, and often they do not.',
        },
      },
      { say: 'Stay safe and legal. This is a paper plan. Buy no animals, borrow no money, and go on no land without the owner’s permission.' },
      {
        code: {
          title: 'Write the project brief',
          kind: 'write',
          prompt: 'Write your brief in a short paragraph or list: the place, three candidates, one question and two limits. Use a real place with permission, or imagine one in your county.',
          starter: 'I want to farm.',
          tests: [
            { name: 'Between 50 and 160 words', words: [50, 160] },
            { name: 'Says how many acres', uses: 'acres?', flags: 'i' },
            { name: 'Names three candidate animals or flocks', count: 'beef|cows?|hens?|laying|pigs?|chickens?|stockers?|steers?', min: 3, flags: 'i' },
            { name: 'Asks one question', uses: '\\?' },
            { name: 'Names a limit: hours, budget, zoning or rules', uses: 'hours|budget|zoning|rules|\\$\\d', flags: 'i' },
          ],
          hints: [
            'Start with the place: how many usable acres, and what is there.',
            'List three candidates, then write your question as a real question that ends in a question mark.',
            'Finish with two limits, such as hours a week and a budget or the zoning rule.',
          ],
          solution: 'Place: six usable acres of my uncle’s pasture, with a well and woven wire fence. Candidates: beef cows, laying hens and feeder pigs. Question: which of these three could earn the most per hour of my time on those six acres, without a loan? Limits: I have about ten hours a week and $2,000 to start, and the county zoning office must say livestock are allowed. Data: extension budgets and current USDA prices.',
          review: 'The professor looks for a specific place, three real candidates, a question that numbers can answer and limits that are written down, not hoped for.',
          after: 'Now you have a brief. Everything that follows is built on it.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why check that the land fits the animals before building a budget?',
          look: ['land', 'grass', 'cost', 'hay'],
          model: 'If the land cannot feed the animals, the plan has to buy feed, and that changes the whole budget. Checking the grass first shows which animals fit the site, so the budget compares real choices.',
        },
      },
      { pause: PAUSE },
      { say: 'Next lesson you turn the brief into numbers. Bring your brief and your best guess at the site’s grass.' },
    ],
    recap: [
      'A project brief names the place, three candidates, one question, the limits and where the data will come from.',
      'A good question can be answered with numbers: it names the choices, the measure and the limits.',
      'Size the enterprise to the land: usable acres × dry matter per acre × 0.5 ÷ daily need ÷ days, rounded down.',
      'Keep the project on paper: buy no animals, borrow no money, and enter no land without permission.',
    ],
    words: [
      { term: 'project brief', means: 'a one-page description of the place, choices, question and limits' },
      { term: 'usable acres', means: 'acres that can really be grazed or used, not buildings or steep or wet ground' },
      { term: 'zoning', means: 'local rules about what may be done on a lot, including keeping livestock' },
      { term: 'carrying capacity', means: 'how many animals a piece of land can feed' },
      { term: 'assumption', means: 'a number you did not measure, such as a price or a yield' },
    ],
    homework: {
      deed: 'Write your project brief and size the site',
      how: '1. Choose your place: a real one with the owner’s permission, or a real parcel you look up in your county. 2. List three candidate enterprises. 3. Write your one-sentence question. 4. Look up or call your county’s zoning rules for livestock and write what they say. 5. Estimate usable acres and the carrying capacity for beef cows with the lesson’s method. 6. Put it all on one page and save it.',
      link: 'https://websoilsurvey.nrcs.usda.gov/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'ansc302-14',
    title: 'Project: build the budget and measure the land',
    minutes: 14,
    goals: [
      'Build a simple enterprise budget in a spreadsheet',
      'Measure forage on the site and check it against the herd',
      'Label every assumption with its source',
    ],
    steps: [
      {
        say: 'Last lesson you chose the question. Today you build the answer: a budget for each candidate and a measurement of the land.',
        board: {
          title: 'ANSC 302 · Lesson 14: Project, step 2',
          lines: [
            'One sheet, three candidates side by side',
            'Sales, costs, left over, breakeven',
            'Hours of work a year',
            'Measure the grass; label every assumption',
          ],
        },
      },
      { say: 'Use a spreadsheet, Excel or Google Sheets. A sheet recalculates when you change one number, and that makes the next lesson possible.' },
      {
        say: 'Lay it out the same way for every candidate, so they can be compared at a glance.',
        board: {
          title: 'Layout of your sheet',
          lines: [
            'Column A: the item. Columns B, C, D: the candidates',
            'Rows: sales, then each cost, then total cost',
            'Left over = sales − total cost',
            'Breakeven price = total cost ÷ units sold',
            'Last row: hours of work a year',
          ],
        },
      },
      { say: 'Use formulas, not typed totals. A cell that says =B2-B9 stays right when B2 changes. A typed number goes stale and misleads you.' },
      { say: 'Start from an extension budget for each animal, then change its prices to today’s local ones. Write the source and the date beside every number.' },
      {
        check: {
          ask: 'In your sheet, “left over” is typed in as 2,400 though sales and costs sit in other cells. What is the risk?',
          replies: [
            'It will not update when you change an input, so it can mislead you',
            'Nothing, since 2,400 is a good number',
            'The sheet will not save',
            'It adds hours to the work',
          ],
          right: 0,
          why: 'A typed total does not follow the inputs. Change the price and the number stays the same, so your stress test would silently be wrong.',
        },
      },
      { say: 'Small flocks show why scale matters. A large farm buys feed by the ton, but you buy bags. Use your own feed store price, not a farm-scale one.' },
      {
        solve: {
          title: 'Feed cost of a small flock’s eggs',
          prompt: 'A flock of 20 hens eats 5 lb of feed a day and lays 15 eggs a day. Feed costs $0.30 a pound. What is the feed cost of one dozen eggs?',
          answer: 1.2,
          tolerance: 0.01,
          unit: 'dollars',
          hints: [
            'Feed per day = 5 lb × $0.30. Dozens laid per day = 15 ÷ 12.',
            '$1.50 of feed a day for 1.25 dozen. Divide.',
          ],
          solution: 'Feed per day = 5 × 0.30 = $1.50. Dozens per day = 15 ÷ 12 = 1.25. $1.50 ÷ 1.25 = $1.20 of feed per dozen. A big flock on bulk feed costs well under that.',
          after: 'Small flocks cost more per dozen, which is why price matters in your plan.',
        },
      },
      { say: 'Now measure the land. You will do this on the real site, with the owner’s permission. The method is the clipping you did at the feed bench.' },
      {
        say: 'Here is the method for the site, step by step.',
        board: {
          title: 'Clipping the site',
          lines: [
            'Clip three or more spots, one square foot each',
            'Cut at about 3 inches, where cows graze',
            'Weigh each clipping fresh, in grams',
            'Growing grass is about 25% dry matter; use that if undried',
            'Average, then × 96 = lb of dry matter per acre',
          ],
        },
      },
      {
        lab: {
          title: 'Clip, convert and compare',
          at: 2,
          intro: 'Come to the feed bench. Lorne clipped three squares from Dana’s six-acre site for her plan. Turn them into what the land can feed.',
          steps: [
            {
              do: 'Weigh the three fresh clippings',
              see: 'The fresh weights are 48 g, 62 g and 55 g.',
            },
            {
              do: 'Average them',
              ask: 'What is the average fresh weight?',
              replies: ['165 g', '62 g', '55 g'],
              right: 2,
              why: '48 + 62 + 55 = 165 g. Divide by 3: 55 g. The 165 is the total.',
            },
            {
              do: 'Apply the dry matter assumption',
              ask: 'At 25 percent dry matter, how much of the 55 g is dry matter?',
              replies: ['13.75 g', '55 g', '2.2 g'],
              right: 0,
              why: '25 percent of 55 g is 13.75 g. The rest of the clipping is water.',
            },
            {
              do: 'Scale up and take half',
              ask: 'At 96 lb per acre for each gram, then taking half, about how many usable pounds per acre?',
              replies: ['About 1,320 lb', 'About 660 lb', 'About 13 lb'],
              right: 1,
              why: '13.75 × 96 = 1,320 lb of dry matter per acre. Half of that is 660 lb usable.',
            },
            {
              do: 'Compare with a cow herd',
              ask: 'Dana’s site is 6 acres and the season is 120 days. At 25 lb a day, about how many 1,000 lb cows can it feed?',
              replies: ['About 6 cows', 'About 13 cows', 'About 1 cow'],
              right: 2,
              why: '6 × 660 = 3,960 lb. ÷ 25 = 158 cow-days. ÷ 120 days = 1.3 cows. The land is too small for a cow herd, so Dana should price hens or pigs, which eat bought feed.',
            },
          ],
          record: 'In your own words: what did the clipping tell Dana about which animals to price?',
          after: 'Measure first and the land helps pick the animals.',
        },
      },
      { say: 'That is the point of measuring. A plan that ignores the grass finds out the hard way, in hay bills.' },
      {
        say: 'Keep an assumption log in the sheet. Every number that is a guess or a quote gets a line.',
        board: {
          title: 'The assumption log',
          lines: [
            'The number and what it is for',
            'The source: extension, report, quote or your clipping',
            'The date you found it',
            'How sure: high, medium or low',
          ],
        },
      },
      {
        check: {
          ask: 'A reviewer asks where your 2,200 lb per acre came from. Which answer helps you most?',
          replies: [
            'It sounded right',
            'Everyone says so',
            'I clipped three spots on April 8 and averaged them',
            'I forgot',
          ],
          right: 2,
          why: 'A source and a date let someone else check, repeat or correct the number. That is what makes a plan believable.',
        },
      },
      { say: 'One more number matters as much as money: hours. Add a row for hours a year, and later you can say what each plan pays per hour.' },
      {
        note: {
          prompt: 'Write the three things you will record for each assumption.',
          example: 'The number, its source and date, and how sure I am of it.',
        },
      },
      { pause: PAUSE },
      { say: 'You now have the numbers. Next lesson you try to break them.' },
    ],
    recap: [
      'Build one sheet with a column for each candidate: sales, costs, left over, breakeven and hours of work.',
      'Use formulas, not typed totals, so the sheet follows every change you make.',
      'Clip several spots, weigh them fresh, assume about 25 percent dry matter, and scale at 96 lb per acre for each gram.',
      'Keep an assumption log: the number, its source, its date and how sure you are.',
    ],
    words: [
      { term: 'formula', means: 'a spreadsheet cell that calculates from other cells' },
      { term: 'assumption log', means: 'a list of each guessed or quoted number with its source and date' },
      { term: 'breakeven price', means: 'total cost divided by units sold' },
      { term: 'fresh weight', means: 'weight of a clipping before it is dried' },
    ],
    homework: {
      deed: 'Build your three-column budget sheet',
      how: '1. In Excel or Google Sheets, make one column for each of your three candidates. 2. List sales and every cost from an extension budget, changed to today’s local prices, with the source and date beside each. 3. Write formulas for left over and breakeven. 4. Add a row for hours of work a year. 5. If you can, with permission clip three squares of grass on your site, weigh them fresh in grams and work out usable pounds per acre. 6. Save the sheet.',
      link: 'https://www.ams.usda.gov/market-news',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'ansc302-15',
    title: 'Project: stress-test it and get a review',
    minutes: 14,
    goals: [
      'Run a stress test on your sheet',
      'Find which assumption matters most',
      'Ask a real person to review the plan and use the answer',
    ],
    steps: [
      {
        say: 'Your sheet gives a number. Today you try to break it. A plan that survives that is one you can trust.',
        board: {
          title: 'ANSC 302 · Lesson 15: Project, step 3',
          lines: [
            'Stress test: change one input at a time',
            'Find the input that moves the answer most',
            'Check units and sanity',
            'Ask a real person to review it',
          ],
        },
      },
      { say: 'Pick the inputs that are guesses or that swing a lot: sale price, feed cost, death loss, egg production, hours of work. Move each by 10 to 20 percent.' },
      { say: 'Change one input at a time. If you change three at once, you will not know which one moved the answer.' },
      {
        say: 'Here is a small plan put through it.',
        board: {
          title: 'Worked case: a stress test',
          lines: [
            'Base: sales $9,000, feed $4,000, other costs $2,600',
            'Left over: $2,400',
            'Feed up 20%: feed $4,800, left over $1,600',
            'Price down 10%: sales $8,100, left over $1,500',
            'Both: $8,100 − $4,800 − $2,600 = $700',
          ],
        },
      },
      { say: 'Read what it says. Price matters a little more than feed here, and the two together leave $700. The plan lives, but thin.' },
      {
        check: {
          ask: 'What does a stress test mainly tell you?',
          replies: [
            'The exact price next year',
            'Whether the plan will succeed',
            'Which inputs the plan depends on most, so you can check those first',
            'How many animals to buy',
          ],
          right: 2,
          why: 'No test predicts the future. It shows which guesses carry the result, so you can check those hardest and plan for a bad year.',
        },
      },
      {
        solve: {
          title: 'Feed goes up',
          prompt: 'A plan has sales of $12,000, feed costs of $5,500 and other costs of $4,500. Feed rises 20%. What is left over?',
          answer: 900,
          tolerance: 1,
          unit: 'dollars',
          hints: [
            'New feed cost = 5,500 × 1.20.',
            'Feed becomes $6,600. Subtract it and the other costs from the sales.',
          ],
          solution: '5,500 × 1.20 = $6,600. 12,000 − 6,600 − 4,500 = $900 left over. Before the increase it was $2,000.',
          after: 'A 20 percent feed increase took away more than half of what was left.',
        },
      },
      {
        solve: {
          title: 'Price and feed both move',
          prompt: 'Same plan: sales $12,000, feed $5,500, other costs $4,500. Now prices fall 10% and feed rises 20% together. By how much is the plan short? Give a positive number.',
          answer: 300,
          tolerance: 1,
          unit: 'dollars',
          hints: [
            'Sales become 12,000 × 0.90. Feed becomes 5,500 × 1.20.',
            'Sales $10,800, feed $6,600, other costs $4,500. Compare 10,800 with the costs.',
          ],
          solution: '12,000 × 0.90 = $10,800. Feed = $6,600. Costs = 6,600 + 4,500 = $11,100. 10,800 − 11,100 = −$300, so the plan is short $300.',
          after: 'Two modest bad moves turned a $2,000 plan into a loss. That is worth knowing before you start.',
        },
      },
      { say: 'Then check the sheet itself. Do units match: pounds with pounds, dozens with dozens, per head with per head? Is each result near a published budget?' },
      { say: 'Compare with the extension budget you started from. If your left-over is double theirs, find out why. Usually a cost has been left out.' },
      {
        say: 'Run through these before anyone else sees the sheet.',
        board: {
          title: 'Sanity checks',
          lines: [
            'Units: lb, cwt, dozen, head, acre',
            'Compare with an extension budget for the same animal',
            'Counted labor, death loss, fencing and interest?',
            'Does any one input carry the whole result?',
            'Redo one number by hand',
          ],
        },
      },
      {
        check: {
          ask: 'Your sheet says six laying hens will net $4,000 a year in a backyard. What is the best next step?',
          replies: [
            'Quit your job',
            'Recheck against an extension budget; a cost was likely left out or sales overstated',
            'Buy 600 hens',
            'Trust it, since the sheet is neatly formatted',
          ],
          right: 1,
          why: 'Six hens lay roughly four to five eggs a day at best. A result that far above any published budget is a signal to look for a mistake, not to celebrate.',
        },
      },
      { say: 'Now get another pair of eyes. Ask someone with experience: the county extension agent, a farmer, a vet or a 4-H or FFA leader. Most are glad to look.' },
      { say: 'Make it easy to say yes. Send one page, ask two or three specific questions, give a date, and say thank you.' },
      {
        say: 'Good questions get good answers. Pick from these.',
        board: {
          title: 'Questions for a reviewer',
          lines: [
            'Which number looks wrong to you?',
            'What cost have I missed?',
            'What would you do in my place?',
            'Who else should I ask?',
          ],
        },
      },
      {
        code: {
          title: 'Write the review request',
          kind: 'write',
          prompt: 'Write a short message to a real or pretend reviewer, such as a county extension agent. Introduce yourself in a sentence, say what you attach, ask two specific questions, give a date for a reply and say thanks.',
          starter: 'Please check my plan.',
          tests: [
            { name: 'Between 50 and 130 words', words: [50, 130] },
            { name: 'Asks at least two questions', count: '\\?', min: 2 },
            { name: 'Says what is attached or enclosed', uses: 'attach|enclosed|one page|one-page', flags: 'i' },
            { name: 'Gives a date or deadline for a reply', uses: '\\bby\\b|before|deadline|next week|this week|\\b(Mon|Tues|Wednes|Thurs|Fri|Satur|Sun)day\\b', flags: 'i' },
            { name: 'Says thank you', uses: 'thank', flags: 'i' },
          ],
          hints: [
            'Open with who you are and what the plan is, in one sentence.',
            'Say what you attached, then ask two real questions that each end in a question mark.',
            'Close with the date you hope to hear by, and thank them.',
          ],
          solution: 'Hello Ms. Ortiz, I am a student in an animal science class, working on a plan for a small livestock enterprise on six acres. I have attached a one-page sheet comparing beef cows, laying hens and feeder pigs. Which number looks least realistic to you? And what cost do you think I have missed? If you can reply by Friday, I will revise before my class meets again. Thank you for your time.',
          review: 'The professor looks for a short polite note: who you are, what is attached, two specific questions, a date, and thanks.',
          after: 'A message like that is easy to answer, and busy people answer easy messages.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why stress-test a plan and then ask someone else to read it?',
          look: ['guess', 'test', 'reviewer', 'mistake'],
          model: 'A stress test shows which guesses the plan depends on. A reviewer sees mistakes and missing costs that you stopped noticing. Together they find the weak spots while a fix is still cheap.',
        },
      },
      { pause: PAUSE },
      { say: 'When the answer comes back, thank them and change what is right to change. Then you have a plan worth showing.' },
    ],
    recap: [
      'A stress test changes one input at a time by 10 to 20 percent and records the result, then tries the bad moves together.',
      'It shows which assumptions the plan depends on. It does not predict the future.',
      'Check units, compare with an extension budget, and look for missing costs before anyone else sees the sheet.',
      'Ask a real person for a review: one page, specific questions, a date and thanks.',
    ],
    words: [
      { term: 'stress test', means: 'changing inputs to bad values to see if a plan still works' },
      { term: 'sanity check', means: 'a quick look to see if a result is reasonable' },
      { term: 'reviewer', means: 'a person with experience who reads your work and says what is wrong' },
      { term: 'extension agent', means: 'a county expert from the land-grant university who helps farmers and the public' },
    ],
    homework: {
      deed: 'Stress-test your sheet and send it for review',
      how: '1. Copy your left-over rows to a new tab. 2. Raise feed or your biggest cost by 20 percent, then lower the sale price by 10 percent, then both, and write each result. 3. Note which input matters most. 4. Fix any unit mix-ups or missing costs you find. 5. Send your one-page sheet and two specific questions to a real person, such as your county extension office, a farmer you know or a teacher, with a date for a reply. Save a copy of what you sent.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'ansc302-16',
    title: 'Project: finish it, show it and put it to use',
    minutes: 12,
    goals: [
      'Finish a one-page plan with a clear recommendation',
      'Put the project on a résumé and in an interview answer',
      'Choose what to learn next',
    ],
    steps: [
      {
        say: 'Your plan has been tested and revised. Today you finish it, learn to say it in sixty seconds, and put it where it counts.',
        board: {
          title: 'ANSC 302 · Lesson 16: Project, step 4',
          lines: [
            'One page: recommendation first',
            'A sixty-second pitch',
            'A résumé line and an interview answer',
            'What to learn next',
          ],
        },
      },
      { say: 'People read the first lines of a page and skim the rest. So the recommendation goes on top, in one sentence, with the number that backs it.' },
      {
        say: 'Here is the order of the one-page plan.',
        board: {
          title: 'The one-page plan',
          lines: [
            'Recommendation: what to do and the number behind it',
            'The site, and the choices compared',
            'Budget summary: sales, costs, left over, breakeven',
            'Risks from your stress test, and your answer to them',
            'Next step, and what you still do not know',
          ],
        },
      },
      { say: 'Notice the last line. Saying what you do not know builds trust. A plan that claims to be certain is rarely believed.' },
      { say: 'If the best choice is to wait, or not to start, that is a good result. A business you did not start at a loss is money kept.' },
      {
        check: {
          ask: 'Your analysis shows none of the three beats breakeven on your site. What should the recommendation say?',
          replies: [
            'Start the best one anyway',
            'Do not start yet, and say what would have to change, such as price or cost',
            'Hide the result',
            'Buy more land without checking the numbers',
          ],
          right: 1,
          why: 'An honest “not yet” with the conditions that would change it is a useful result. It saves money and shows good judgment.',
        },
      },
      { say: 'Now the pitch. Sixty seconds is about 150 words: what you studied, what you found, what you recommend and what you would do next.' },
      {
        say: 'Next, the résumé. Employers skim, so each line has to carry something.',
        board: {
          title: 'A résumé bullet',
          lines: [
            'Start with a verb: compared, built, tested',
            'Add a number: acres, enterprises, percent',
            'Say the tool or the result: a sheet, a review',
            'Skip “responsible for” and “helped with”',
          ],
        },
      },
      {
        code: {
          title: 'Write the résumé bullets',
          kind: 'write',
          prompt: 'Write two résumé bullets for the project, each on its own line starting with a dash. Each starts with a strong verb and has a number. Facts: compared three livestock enterprises on six acres, built a Google Sheets budget, stress-tested prices, revised after a county extension agent’s review.',
          starter: 'Responsible for a farm project.',
          tests: [
            { name: 'Between 25 and 80 words', words: [25, 80] },
            { name: 'Two bullets, each starting with a dash', count: '(^|\\n)\\s*[-•*]\\s*[A-Z]', min: 2 },
            { name: 'Uses at least two numbers', count: '\\d+', min: 2 },
            { name: 'Starts a bullet with a strong verb', uses: '(^|\\n)\\s*[-•*]\\s*(Compared|Built|Analyzed|Calculated|Developed|Evaluated|Created|Designed|Planned|Tested|Modeled|Stress-tested)', flags: 'i' },
            { name: 'Avoids “responsible for” and “helped with”', lacks: 'responsible for|helped with|duties included', flags: 'i' },
          ],
          hints: [
            'Each bullet is one line: a dash, a verb, then what you did with its number.',
            'Try “Compared three …” for the first and “Built a …” for the second.',
            'Put in the 3 enterprises, the 6 acres and the 10 to 20 percent stress test.',
          ],
          solution: '- Compared three livestock enterprises (beef cows, laying hens, feeder pigs) on a 6-acre site using extension budgets and current USDA prices\n- Built a Google Sheets budget with breakeven and a 10 to 20 percent stress test, then revised it after review by a county extension agent',
          review: 'The professor looks for strong opening verbs, concrete numbers, the tools named, and nothing vague.',
          after: 'Those two lines tell an employer what you can actually do.',
        },
      },
      { say: 'In an interview you will hear, “Tell me about a project.” Answer in four beats: the problem, what you did, what you found and what you learned.' },
      {
        check: {
          ask: 'An interviewer asks about your project. Which answer is strongest?',
          replies: [
            'It was just an assignment',
            'I think it went fine',
            'I compared three options on six acres; the grass fed one cow, so hens won',
            'I do not remember the numbers',
          ],
          right: 2,
          why: 'It names the problem, the method, a finding with a number and a conclusion. Specifics are what an interviewer remembers.',
        },
      },
      { say: 'Keep the file. A portfolio is just your best pages in one folder you can share: the plan, the sheet and a photo of your clippings. Add as you go.' },
      {
        say: 'There is plenty more to learn. Here are good next steps.',
        board: {
          title: 'What to learn next',
          lines: [
            'ANSC 301: animal health and welfare for any herd',
            'BQA or Pork Quality Assurance Plus, often online',
            '4-H, FFA or a county extension program near you',
            'FSA and NRCS: loans and conservation help',
            'A part-time or summer job on a real farm or dairy',
          ],
        },
      },
      { say: 'This work shows up in jobs like herd technician, ranch manager, extension assistant, feed-company representative and farm lender’s assistant.' },
      { say: 'Thank the people who helped, and tell them what you changed. That is how a reference is made.' },
      {
        explain: {
          ask: 'In your own words: what would you say in sixty seconds about your project to an employer?',
          look: ['compared', 'found', 'recommend', 'learned'],
          model: 'I compared three small livestock enterprises for a six-acre site, found that the land could carry only about a cow, so hens or pigs on bought feed looked better, and recommended starting small. Reviewing it taught me to measure the land first.',
        },
      },
      { pause: PAUSE },
      { say: 'You started this class learning how beef, milk, pork and eggs are made. You are finishing it able to plan one. That is real work.' },
    ],
    recap: [
      'Put the recommendation and its number on top of a one-page plan, then the site, the budget, the risks and what you still do not know.',
      'A résumé bullet starts with a verb, carries a number and names the tool or result.',
      'In an interview, tell the project in four beats: the problem, what you did, what you found and what you learned.',
      'Keep a portfolio folder, thank your reviewers, and keep learning: ANSC 301, BQA or PQA Plus, 4-H, FFA, extension, or a farm job.',
    ],
    words: [
      { term: 'recommendation', means: 'the one thing a plan says to do, with its reason' },
      { term: 'pitch', means: 'a short talk, about sixty seconds, that explains your work' },
      { term: 'portfolio', means: 'a folder of your best work that you can share' },
      { term: 'reference', means: 'a person who can say good things about your work' },
    ],
    homework: {
      deed: 'Finish your plan and show it to one person',
      how: '1. Revise your sheet and write the one-page plan with the recommendation on top. 2. Write a 150-word pitch and say it aloud once, timing it. 3. Add two résumé bullets about the project to your résumé or notes. 4. Show the page and say the pitch to one real person: a family member, a teacher or last lesson’s reviewer. 5. Save the plan, the sheet and a photo of your clippings in one folder named for the project, and write down one thing you would do differently.',
    },
  },
];

export const EXAM = [
  {
    ask: 'A rancher exposes 150 cows and weans 129 calves. What is the calf crop?',
    replies: ['129%', '14%', '86%', '21 calves'],
    right: 2,
    why: 'Calf crop = calves weaned ÷ cows exposed × 100 = 129 ÷ 150 = 86%. It is the share of cows that weaned a calf.',
  },
  {
    ask: 'A stocker steer goes from 500 lb to 740 lb in 120 days. What is his average daily gain?',
    replies: ['2.0 lb a day', '1.5 lb a day', '3.1 lb a day', '240 lb a day'],
    right: 0,
    why: 'Gain = 740 − 500 = 240 lb. Divide by 120 days: 2.0 lb a day. The 240 is total gain, not daily gain.',
  },
  {
    ask: 'Which beef stage finishes cattle on a high-energy ration and gains fastest, about 3 to 3.5 lb a day?',
    replies: ['Cow-calf', 'Stocker', 'Dry lot for cows', 'Feedlot'],
    right: 3,
    why: 'The feedlot feeds a dense ration for four to six months. Cow-calf farms sell calves, and stockers grow cattle on forage at lower daily gains.',
  },
  {
    ask: 'In a freestall dairy, cows lie down 12 to 14 hours a day in bedded stalls. Why does a manager care about that?',
    replies: [
      'Resting cows eat less, which saves feed',
      'Resting cows make more milk and keep healthier feet',
      'Lying cows are easier to milk by hand',
      'Beds replace the need for water',
    ],
    right: 1,
    why: 'Time lying down raises blood flow to the udder and rests the feet. Cows that rest enough give more milk and go lame less.',
  },
  {
    ask: 'On the paddle test, one quarter’s milk forms a thick gel with the reagent. What does that suggest?',
    replies: ['A rich-milk quarter', 'A clean, healthy quarter', 'A high cell count and likely infection', 'The milk is too warm'],
    right: 2,
    why: 'The reagent gels the cells in milk. A thick gel means many white blood cells, which signals mastitis in that quarter.',
  },
  {
    ask: 'A cow gives 80 lb of milk a day. Milk is $20 per hundredweight. What is a day’s milk worth?',
    replies: ['$16.00', '$1,600', '$8.00', '$100.00'],
    right: 0,
    why: '80 lb ÷ 100 = 0.8 cwt. 0.8 × $20 = $16.00. Milk is priced per hundredweight, which is 100 pounds.',
  },
  {
    ask: 'A sow herd has 2.3 litters per sow per year and weans 10.5 pigs per litter. How many pigs are weaned per sow per year?',
    replies: ['12.8', '24.15', '22.8', '21.0'],
    right: 1,
    why: '2.3 × 10.5 = 24.15 pigs weaned per sow per year. Multiply litters per year by pigs weaned per litter.',
  },
  {
    ask: 'A dozen eggs weighs 27.5 oz. Minimum weights per dozen: large 24 oz, extra large 27 oz, jumbo 30 oz. What size is it?',
    replies: ['Large', 'Jumbo', 'Medium', 'Extra large'],
    right: 3,
    why: 'It clears the extra large minimum of 27 oz and falls short of jumbo at 30 oz, so it is extra large.',
  },
  {
    ask: 'A 30-acre pasture has 1,500 lb of usable dry matter per acre. Cows eat 25 lb a day and graze 90 days. How many cows fit?',
    replies: ['15', '20', '30', '50'],
    right: 1,
    why: 'Supply = 30 × 1,500 = 45,000 lb. Cow-days = 45,000 ÷ 25 = 1,800. Cows = 1,800 ÷ 90 = 20.',
  },
  {
    ask: 'Manure tests 8 lb of available nitrogen per ton. A field needs 160 lb of nitrogen from manure. How much is spread per acre, and what else should the plan check?',
    replies: [
      '1,280 tons per acre; just nitrogen',
      '8 tons per acre; only the weather',
      '20 tons per acre; phosphorus and distance from water',
      '40 tons per acre; only the cost',
    ],
    right: 2,
    why: '160 ÷ 8 = 20 tons per acre. A good plan also checks phosphorus, which can build up, and keeps manure away from streams and wells.',
  },
  {
    ask: 'A ranch spends $900 per cow exposed. The calf crop is 90% and calves weigh 500 lb at weaning. What is the breakeven price per cwt?',
    replies: ['$180 per cwt', '$222 per cwt', '$200 per cwt', '$450 per cwt'],
    right: 2,
    why: '0.90 × 500 = 450 lb, or 4.5 cwt. $900 ÷ 4.5 = $200 per cwt. $180 comes from forgetting the calf crop.',
  },
  {
    ask: 'A dairy cow gives 70 lb of milk a day at $20 per cwt. Her feed costs $6.50 a day. What is her income over feed cost?',
    replies: ['$7.50 a day', '$14.00 a day', '$6.50 a day', '$20.50 a day'],
    right: 0,
    why: '70 lb is 0.70 cwt. 0.70 × $20 = $14.00. Subtract $6.50 of feed: $7.50 a day.',
  },
  {
    ask: 'A cow’s first milk reads 18 percent Brix. Good colostrum reads about 22 percent or more. What should the calf feeder do?',
    replies: [
      'Feed it as it is, since it is her own mother’s',
      'Add water so there is more of it',
      'Wait until tomorrow to feed the calf',
      'Use colostrum that tested well, or a quality replacer, instead',
    ],
    right: 3,
    why: 'At 18 percent it holds too few antibodies. Calves need quality colostrum quickly, so use a tested batch or replacer. Never water it down or wait.',
  },
  {
    ask: 'A broiler house sold 150,000 lb of birds and used 255,000 lb of feed. What was the feed conversion?',
    replies: ['0.59', '1.70', '2.55', '105,000'],
    right: 1,
    why: 'Feed ÷ pounds sold = 255,000 ÷ 150,000 = 1.70. The 0.59 turns the division upside down.',
  },
  {
    ask: 'Grass needs 24 days of rest. The herd stays 3 days in each paddock. How many paddocks does the rotation need?',
    replies: ['8', '27', '9', '7'],
    right: 2,
    why: '24 ÷ 3 = 8 paddocks resting, plus the 1 being grazed makes 9. Eight forgets the paddock in use.',
  },
  {
    ask: 'A cow’s last treatment was on the 6th. The label’s meat withdrawal is 14 days from the last treatment. What is the earliest date she can ship?',
    replies: ['The 19th', 'The 20th', 'The 14th', 'The 21st'],
    right: 1,
    why: 'Add the withdrawal to the date of the last treatment: 6 + 14 = 20. Read the label and write the date on the record.',
  },
  {
    ask: 'A herd’s income is $30,000, its costs are $25,500 and its loan payment is $6,200. What is the result for the year?',
    replies: ['Short by $1,700', 'Ahead by $4,500', 'Ahead by $1,700', 'Short by $4,500'],
    right: 0,
    why: 'Costs plus the loan payment are $31,700. Income of $30,000 is $1,700 less, so the herd is short. $4,500 forgets the loan payment.',
  },
  {
    ask: 'Manure has 6 lb of phosphate and 9 lb of available nitrogen per ton. A field allows 48 lb of phosphate and needs 126 lb of nitrogen per acre. What is the most manure per acre?',
    replies: ['14 tons', '11 tons', '48 tons', '8 tons'],
    right: 3,
    why: 'Nitrogen allows 126 ÷ 9 = 14 tons. Phosphorus allows 48 ÷ 6 = 8 tons. The lower one is the limit.',
  },
  {
    ask: 'Dale sells 30 steers weighing 16,000 lb in all, with a 3 percent pencil shrink, at $240 per cwt. What does he receive?',
    replies: ['$38,400', '$37,248', '$39,552', '$37,000'],
    right: 1,
    why: 'Shrink takes off 480 lb, leaving 15,520 lb, or 155.2 cwt. 155.2 × $240 = $37,248. $38,400 forgets the shrink.',
  },
  {
    ask: 'In a stress test, feed up 20% cuts a plan’s left-over from $2,400 to $1,600, and price down 10% cuts it to $1,500. What should the planner conclude?',
    replies: [
      'Feed is the only risk',
      'Neither matters, since both leave a positive number',
      'Both matter, price slightly more, and together they leave only $700',
      'The plan is perfectly safe',
    ],
    right: 2,
    why: 'Each hit is real, and price hurts a little more. Together: $8,100 − $4,800 − $2,600 = $700. A plan can survive and still be thin.',
  },
];
