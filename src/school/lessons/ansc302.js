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
];
