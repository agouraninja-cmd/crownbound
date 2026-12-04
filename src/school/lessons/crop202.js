// CROP 202 — Soil Fertility & Plant Nutrition. Professor Adaeze Obiora, the Soil & Seed Room
// (the Glasshouse, Greenmantle). The essential nutrients and their deficiency signs; soil
// tests and the lab report; fertilizer, manure and compost, rates and timing; and nutrient
// plans that protect water. Its stations: 0 the demonstration table (compost pots, the rain
// tray), 1 the soil pit (Bram: taking a soil sample), 2 the seed trays (Zuri: the
// missing-nutrient trays). Where a number depends on the state (test ranges, credits,
// recommendations) the lesson says it is an example and sends him to his state's extension.
// The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'crop202-1',
    title: 'The essential plant nutrients and deficiency signs',
    minutes: 13,
    goals: [
      'Name the 17 essential nutrients and sort them into groups',
      'Say what nitrogen, phosphorus and potassium do for a plant',
      'Tell a mobile from an immobile nutrient and read a deficiency sign',
    ],
    steps: [
      {
        say: "Welcome back to the Soil & Seed Room. A plant is picky about its meals, and today we learn its menu and how to read a plant that is going hungry.",
        board: {
          title: 'CROP 202 · Lesson 1: Plant nutrients',
          lines: [
            'Which elements does a plant really need?',
            'What the big three do: N, P and K',
            'Mobile and immobile nutrients',
            'Reading a deficiency sign on a leaf',
          ],
        },
      },
      { say: 'You and I eat food. A plant makes its own sugar from air and water. What it takes from the soil is minerals, a short list of them.' },
      {
        say: 'A nutrient is essential if the plant cannot finish its life without it and nothing else can stand in. Scientists count 17.',
        board: {
          title: 'The 17 essential nutrients',
          lines: [
            'From air and water: carbon, hydrogen, oxygen',
            'Primary: nitrogen (N), phosphorus (P), potassium (K)',
            'Secondary: calcium (Ca), magnesium (Mg), sulfur (S)',
            'Micro: iron, manganese, zinc, copper, boron,',
            'molybdenum, chlorine, nickel',
          ],
        },
      },
      { say: 'Carbon, hydrogen and oxygen come free from air and water. The other 14 come from the soil, and those are the ones a farmer manages.' },
      { say: 'The big six are needed by the tens of pounds per acre. Micronutrients are needed in tiny amounts. A missing pinch stops a plant as hard as a pound.' },
      {
        say: 'The big three first. Each does a different job, so each shortage looks different.',
        board: {
          title: 'What N, P and K do',
          lines: [
            'N: leaves, protein, chlorophyll (the green)',
            'P: energy transfer, roots, early growth, seed',
            'K: water control, strong stalks, disease defense',
            'Also: Mg is the center of chlorophyll',
            'Ca builds cell walls · S builds protein',
          ],
        },
      },
      {
        check: {
          ask: 'Which nutrient is a building block of chlorophyll and protein, so that a shortage leaves the whole plant pale green to yellow?',
          replies: ['Potassium', 'Nitrogen', 'Calcium', 'Boron'],
          right: 1,
          why: 'Nitrogen is in chlorophyll and in every protein. Without enough, the plant cannot make green tissue, so leaves fade. Potassium acts more like a water and stalk manager.',
        },
      },
      { say: 'Plants drink nutrients as ions dissolved in soil water: nitrate and ammonium for nitrogen, phosphate for phosphorus, K⁺ for potassium.' },
      {
        say: 'Now the key to reading deficiencies. When a plant runs short of some nutrients, it pulls them out of old leaves and sends them to new growth.',
        board: {
          title: 'Mobile or immobile?',
          lines: [
            'Mobile: the plant moves it to new growth',
            '  N, P, K, Mg: signs show on OLDER, lower leaves',
            'Immobile or slow to move: it stays in the leaf',
            '  Ca, S, Fe, Zn, Mn, B: signs show on NEW, upper leaves',
          ],
        },
      },
      {
        say: 'So the location of the symptom is half the diagnosis. Next, the color and pattern are the other half.',
        board: {
          title: 'Signs to know (corn and soybeans)',
          lines: [
            'N: yellow V from the tip, along the midrib, old leaves',
            'P: stunted, purple-red leaves, esp. cold wet soil',
            'K: yellow then brown, scorched leaf edges, old leaves',
            'Mg: yellow stripes between green veins, old leaves',
            'Fe: new leaves yellow, veins green, often high-pH soil',
          ],
        },
      },
      {
        check: {
          ask: 'A soybean field has pale yellow new leaves with green veins. The lower leaves look fine. Soil pH is 8.1. The best first guess is...',
          replies: ['Nitrogen deficiency', 'Potassium deficiency', 'Phosphorus deficiency', 'Iron deficiency'],
          right: 3,
          why: 'New leaves means an immobile nutrient. Yellow between green veins on new growth, in high-pH soil, points to iron. Nitrogen or potassium would show on the lower, older leaves first.',
        },
      },
      {
        say: 'One more idea. In the 1800s Justus von Liebig pictured a barrel whose staves are the nutrients. The barrel only holds water up to its shortest stave.',
        board: {
          title: "Liebig's law of the minimum",
          lines: [
            'Growth is set by the scarcest needed resource',
            'Water and light can be limiting too, not only nutrients',
            'Adding more of a plentiful nutrient adds nothing',
            'Find the shortest stave, fix that one',
          ],
        },
      },
      {
        check: {
          ask: 'A field tests high in N and P but very low in K. The farmer adds more N. What do you expect?',
          replies: ['Little or no gain, because K is still the shortest stave', 'A big gain, since N drives yield', 'A gain, but only on the old leaves', 'The extra N will fix the potassium shortage'],
          right: 0,
          why: 'Yield is limited by the scarcest nutrient. More of one that is already plentiful cannot make up for the missing one. It only costs money and may wash away.',
        },
      },
      { say: 'A warning. Drought, herbicide injury, disease, compaction and cold soil can all mimic a deficiency. Confirm with a soil test and a tissue test.' },
      {
        lab: {
          title: 'The missing-nutrient trays',
          at: 2,
          intro: 'Come over to the seed trays. Zuri grew corn seedlings in clean sand, each tray fed a full nutrient solution with one nutrient left out.',
          steps: [
            {
              do: 'Look at the complete-solution tray',
              see: 'Deep green, evenly tall, no spotting. This is the control. Every other tray is judged against what a plant looks like when nothing is missing.',
            },
            {
              do: 'Look at the tray with no nitrogen',
              ask: 'The seedlings are pale and thin. Which leaves yellow first?',
              replies: ['The oldest, lowest leaves', 'The newest leaves at the top', 'All leaves at exactly the same time'],
              right: 0,
              why: 'Nitrogen is mobile. The plant strips it from old leaves to feed new growth, so the lower leaves fade first, often in a V from the tip.',
            },
            {
              do: 'Look at the tray with no phosphorus',
              see: 'The seedlings are small and stunted, and the older leaves are turning purple-red, most at the tips and edges. Phosphorus runs the plant energy system.',
            },
            {
              do: 'Look at the tray with no iron',
              ask: 'The newest leaves are yellow, veins still green. What does that tell you about iron?',
              replies: ['It is mobile, because old leaves are fine', 'It is immobile, so new leaves show it first', 'It must be a disease, not a nutrient'],
              right: 1,
              why: 'Iron stays where it is placed in a leaf. When none is left to send up, the newest leaves go without chlorophyll while the old ones stay green.',
            },
            {
              do: 'Uncover the mystery tray',
              ask: 'Lower leaves have yellow tips and brown, scorched edges. Which nutrient did Zuri leave out?',
              replies: ['Nitrogen', 'Potassium', 'Iron', 'Calcium'],
              right: 1,
              why: 'Scorched edges on older leaves are the classic potassium sign. Potassium is mobile, so it shows low, and it works the water and edge tissue.',
            },
          ],
          record: 'In your own words: how would you tell a nitrogen shortage from an iron shortage on the same plant?',
          after: 'That is how agronomists scout fields: where on the plant, and what pattern. Then the soil test confirms it.',
        },
      },
      {
        note: {
          prompt: 'Make a small table in your notebook: three nutrients, what each does, and where on the plant its shortage shows first.',
          example: 'Nitrogen: makes chlorophyll and protein. Shows on the older, lower leaves first.',
        },
      },
      { pause: PAUSE },
      { say: 'Remember it this way: the leaf tells you which nutrient, and its position tells you whether the plant could move it.' },
    ],
    recap: [
      'Plants need 17 essential nutrients. Carbon, hydrogen and oxygen come from air and water; the rest come from soil.',
      'N builds leaves and protein, P drives energy and roots, K manages water and stalk strength.',
      'Mobile nutrients (N, P, K, Mg) show deficiency on old leaves; immobile ones (Ca, S, Fe, Zn, Mn, B) on new leaves.',
      'The scarcest nutrient limits yield. Look-alike causes mean a soil or tissue test confirms the guess.',
    ],
    words: [
      { term: 'essential nutrient', means: 'an element a plant cannot complete its life without; 17 in all' },
      { term: 'macronutrient', means: 'a nutrient needed in large amounts: N, P, K, Ca, Mg, S' },
      { term: 'micronutrient', means: 'a nutrient needed in tiny amounts, such as iron, zinc, boron' },
      { term: 'mobile nutrient', means: 'one a plant can move from old leaves to new growth' },
      { term: 'chlorosis', means: 'yellowing of leaf tissue from too little chlorophyll' },
      { term: "law of the minimum", means: "growth is limited by the scarcest needed resource, not the total supply" },
    ],
    homework: {
      deed: 'Match four deficiency photos to their nutrients',
      how: 'Search for a land-grant university extension guide to nutrient deficiency symptoms in corn or soybeans. Pick four photos and write a table: the nutrient, which leaves show it, the color pattern. Then spend ten minutes looking at a garden, lawn or houseplant and note anything that resembles one of them.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'crop202-2',
    title: 'Soil tests and reading a lab report',
    minutes: 13,
    goals: [
      'Take a soil sample that represents a field',
      'Read pH, organic matter, P and K on a lab report',
      'Turn ppm into pounds per acre and sort a test into build, maintain or draw down',
    ],
    steps: [
      {
        say: 'Last time you could guess at a hungry plant. A soil test lets you know before the plant shows it, and a good one costs less than a tank of gas.',
        board: {
          title: 'CROP 202 · Lesson 2: Soil tests',
          lines: [
            'How to sample so the result is true',
            'What the report measures',
            'Ratings and what they mean for yield',
            'ppm to pounds per acre',
          ],
        },
      },
      { say: 'A test is only as good as the sample. A single scoop from one spot tells you about that spot. Bram, our technician, will show you why.' },
      {
        lab: {
          title: 'Taking a soil sample',
          at: 1,
          intro: 'Come over to the soil pit. Bram has a field map and a probe. We are going to sample it the way a lab needs it done.',
          steps: [
            {
              do: 'Study the field map',
              see: 'The 40 acres hold a sandy knoll, a wet low corner and a long clay-loam slope. Bram points out that three different soils have three different needs.',
            },
            {
              do: 'Decide how many samples to send',
              ask: 'How should the field be sampled?',
              replies: ['One composite from the whole field, to save the fee', 'One composite for each area that differs: knoll, low corner, slope', 'One scoop from the best-looking spot'],
              right: 1,
              why: 'Sample each uniform area on its own. Mixing a sandy knoll with a clay slope gives an average that fits neither, and you would fertilize both wrongly.',
            },
            {
              do: 'Push the probe down 6 to 8 inches',
              see: 'Follow your lab and state guidance. Often it is the top 6 to 8 inches, the depth tillage and roots work in. Bram pulls a core about as thick as your thumb.',
            },
            {
              do: 'Zigzag the slope and take 15 to 20 cores',
              see: 'A zigzag path covers the area fairly. Each core goes into one clean plastic bucket. A galvanized bucket would add zinc to the sample.',
            },
            {
              do: 'Choose which spots to skip',
              ask: 'Which spot do you leave out of the sample?',
              replies: ['The middle of an ordinary stretch of the field', 'Where a manure pile sat last winter', 'A spot halfway down the slope'],
              right: 1,
              why: 'A manure pile, old fence line, dead furrow or spilled fertilizer is not typical of the field. It would make the whole sample read richer than the field really is.',
            },
            {
              do: 'Mix, bag and label the sample',
              see: 'Break up the cores, mix, and fill the lab bag to the line. Label field name, date and the crop you plan. Bram says it is the cheapest bit of farm information there is.',
            },
          ],
          record: 'In your own words: why do we mix 15 or more cores into one sample?',
          after: 'Fifteen scoops tell the truth. One scoop can lie about the field. Now we can read what the lab sends back.',
        },
      },
      {
        say: 'The lab dries and grinds the soil and runs it. The report is a table of numbers with a rating beside each one. Here is a typical report.',
        board: {
          title: 'A sample report: North Field',
          lines: [
            'pH (water) 6.1 · organic matter 3.2% · CEC 18',
            'P (Bray-1): 12 ppm → Low',
            'K: 145 ppm → Optimum',
            'Recommendation for corn: 70 lb P₂O₅, 0 lb K₂O',
          ],
        },
      },
      { say: 'The ranges and extraction methods are examples. Every state and lab sets its own, so read your own lab’s table and never compare methods side by side.' },
      { say: 'Soil pH sets how available the nutrients are. Too acidic and aluminum rises and P locks up. Too alkaline and iron and zinc lock up.' },
      {
        say: 'Here is how to read those numbers.',
        board: {
          title: 'Reading the report',
          lines: [
            'pH: acidity. Most crops like about 6.0 to 7.0',
            'Organic matter: more means more stored N and water',
            'CEC: how many nutrients the soil can hold',
            'P and K in ppm, rated very low to very high',
            'Buffer pH is used for the lime rate, not water pH',
          ],
        },
      },
      { say: 'CEC is cation exchange capacity. Think of it as the number of parking spaces on clay and humus for positive ions like potassium and calcium.' },
      { say: 'Organic matter matters for more than color. Each percent holds a store of nitrogen that microbes release slowly, and it helps soil hold water.' },
      { say: 'The ratings show how likely a crop is to answer fertilizer. A very low or low test means a big payback. An optimum test means a small one.' },
      {
        say: 'That gives three strategies. Where you sit on the scale tells you which one you are playing.',
        board: {
          title: 'Build, maintain, draw down',
          lines: [
            'Low or very low: BUILD, add more than the crop removes',
            'Optimum: MAINTAIN, add about what the crop removes',
            'High or very high: DRAW DOWN, add none, crop uses soil P, K',
          ],
        },
      },
      {
        check: {
          ask: "North Field's P test is Low. Your neighbor's field tests Very High. Where is a P fertilizer dollar worth more?",
          replies: ['Equal in both fields', "North Field, where the crop will likely respond", "The neighbor's field, because there is more P to work with", 'Neither: P never changes yield'],
          right: 1,
          why: 'Low tests have a high chance of a yield response, so fertilizer pays. On a Very High test, extra P almost never raises yield. It only costs money and risks runoff.',
        },
      },
      {
        check: {
          ask: 'Both fields have water pH 5.8. One is sandy loam, low in organic matter. One is clay loam, high in it. Which needs more lime to reach 6.5?',
          replies: ['The sandy loam', 'The clay loam', 'Both the same, since pH is the same', 'Neither needs lime'],
          right: 1,
          why: 'A clay soil with lots of organic matter holds much more reserve acidity. It resists pH change, so it needs more lime. The buffer pH test measures that reserve.',
        },
      },
      {
        say: 'Reports give P and K in ppm. For a field, we want pounds per acre. The top six or seven inches of an acre weigh about two million pounds.',
        board: {
          title: 'ppm to pounds per acre',
          lines: [
            '1 ppm = 1 lb per million lb of soil',
            'Plow layer ≈ 2,000,000 lb per acre',
            'So: lb per acre ≈ ppm × 2',
            'Example: P 12 ppm → about 24 lb P per acre',
          ],
        },
      },
      {
        solve: {
          title: 'Potassium in the plow layer',
          prompt: 'A report shows potassium at 130 ppm. Using lb per acre = ppm × 2, about how many pounds of K does the top 6 to 7 inches hold per acre?',
          answer: 260,
          unit: 'lb of K per acre',
          accept: ['260 lb'],
          hints: [
            'An acre of plow layer weighs about 2,000,000 pounds, so each ppm is 2 pounds.',
            '130 ppm × 2 lb per ppm. Write the number only.',
          ],
          solution: 'Each ppm is 1 lb in a million pounds of soil, and the plow layer is about two million pounds. So 130 ppm × 2 = 260 lb of K per acre.',
          after: 'Most of that is not available to this year’s crop, which is why the test rates it and does not just give pounds.',
        },
      },
      {
        explain: {
          ask: 'Explain in your own words why a farmer on a Very High P field may skip P fertilizer for several years.',
          look: ['response', 'removal', 'soil', 'runoff'],
          model: 'When the soil already holds plenty of P, the crop will not yield more with extra, so the money is wasted and extra P can wash into streams. The crop slowly draws the test down by removing P, and the farmer retests every few years.',
        },
      },
      { pause: PAUSE },
      { say: 'To sum up: sample honestly, read the rating, and let the test, not the habit, decide the rate.' },
    ],
    recap: [
      'Sample each uniform area separately, 15 or more cores to 6 to 8 inches, mixed in a clean plastic bucket.',
      'A report gives pH, organic matter, CEC and P and K in ppm, each rated. Ranges differ by state and lab method.',
      'Low tests are built up, optimum tests are maintained, high tests are drawn down with no fertilizer.',
      'Lb per acre ≈ ppm × 2 for the plow layer. Lime need follows buffer pH, not water pH.',
    ],
    words: [
      { term: 'composite sample', means: 'many cores from one uniform area, mixed into one sample' },
      { term: 'ppm', means: 'parts per million; 1 ppm is 1 lb in a million lb of soil' },
      { term: 'CEC', means: 'cation exchange capacity: how many nutrient ions the soil can hold' },
      { term: 'buffer pH', means: 'a test of reserve acidity, used to find how much lime a soil needs' },
      { term: 'build / maintain / draw down', means: 'three P and K strategies matched to a low, optimum or high test' },
      { term: 'extraction method', means: "the lab's recipe for pulling nutrients from soil, such as Bray-1; ranges depend on it" },
    ],
    homework: {
      deed: "Read a sample soil test report from your state's extension lab",
      how: "Search for your state's extension or university soil testing lab and find a sample report or its interpretation page (many post both). Write down the lab's rating ranges for P and K and its pH goal. Then make up numbers for one field and say whether you would build, maintain or draw down each nutrient.",
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'crop202-3',
    title: 'Fertilizer, manure and compost: rates and timing',
    minutes: 14,
    goals: [
      'Read a fertilizer grade and find the pounds of nutrient in a bag',
      'Calculate how much product supplies a recommended rate',
      'Say how manure and compost differ from fertilizer and time applications to the crop',
    ],
    steps: [
      {
        say: 'The soil test told you what to add. Today we turn pounds of nutrient into pounds of product, and learn when and how to put it on.',
        board: {
          title: 'CROP 202 · Lesson 3: Fertilizer, manure, compost',
          lines: [
            'Reading a fertilizer grade',
            'Pounds of product for a pounds-of-nutrient rate',
            'Manure and compost: slower and messier',
            'Timing and placement',
          ],
        },
      },
      {
        say: 'Every bag of fertilizer shows three numbers. They are the percent by weight of nitrogen, phosphate and potash, in that order.',
        board: {
          title: 'Fertilizer grade: N-P₂O₅-K₂O',
          lines: [
            '10-20-10 = 10% N, 20% P₂O₅, 10% K₂O',
            '100 lb of it holds 10 lb N, 20 lb P₂O₅, 10 lb K₂O',
            'Urea 46-0-0 · anhydrous ammonia 82-0-0',
            'DAP 18-46-0 · potash (KCl) 0-0-60',
          ],
        },
      },
      { say: 'The labels say P₂O₅ and K₂O for historical reasons, not because the soil holds oxides. Recommendations use the same units, so you can match them.' },
      { say: 'Grade is a share of the whole bag. Urea at 46% N means a 50-pound bag has 23 pounds of N and 27 pounds of the rest of the compound and filler.' },
      {
        say: 'To get a rate in product, divide the pounds of nutrient you need by the grade written as a decimal. Here is a worked example.',
        board: {
          title: 'Pounds of product = nutrient ÷ grade',
          lines: [
            'Need 150 lb N per acre. Product: urea, 46-0-0',
            '150 ÷ 0.46 = 326 lb of urea per acre',
            'With anhydrous ammonia, 82-0-0:',
            '150 ÷ 0.82 = 183 lb of anhydrous per acre',
          ],
        },
      },
      {
        check: {
          ask: 'A recommendation says 90 lb P₂O₅ per acre. You are using triple superphosphate, 0-46-0. About how many pounds of product per acre?',
          replies: ['41 lb', '90 lb', '196 lb', '414 lb'],
          right: 2,
          why: 'Divide the nutrient by the grade: 90 ÷ 0.46 ≈ 196 lb. Multiplying by 0.46 gives 41, which is how much P₂O₅ is in 90 lb of product, the opposite question.',
        },
      },
      {
        say: 'Nitrogen is special because it moves. Corn takes up most of its nitrogen from about knee-high to tasseling, so put it near the time of use.',
        board: {
          title: 'Timing and placement',
          lines: [
            'N: apply near uptake. Split or side-dress in spring',
            'Fall N only in cold soil (below ~50°F) and with care',
            'P and K hold in soil: flexible timing',
            'Work in or band it; surface on frozen ground runs off',
          ],
        },
      },
      { say: 'Several Corn Belt states publish a maximum return to nitrogen tool. It gives the rate where the last pound of N just pays for itself.' },
      { say: 'Now manure. It is a complete fertilizer that varies a lot with the animal, the feed, the bedding and how it was stored. So test it.' },
      { say: 'Its ammonium N works fast but escapes as gas from the surface, so work it in within a day. Its organic N releases slowly, over years.' },
      { say: 'Manure has a trap: its N to P ratio is lower than corn needs. Apply to meet the N and you pile up more P than the crop removes.' },
      {
        check: {
          ask: 'A dairy farmer spreads manure to meet the corn N need, year after year. The field’s P test climbs to Very High. Why?',
          replies: ['Manure has more N than P', 'Manure has more P relative to N than the crop needs, so P piles up', 'Corn gives back P to the soil', 'Manure P is not plant available'],
          right: 1,
          why: 'Manure carries less N compared with its P than corn removes. Meeting the N need therefore over-applies P, and the surplus builds up in the soil.',
        },
      },
      {
        say: 'Compost is different again. It is made of material already decomposed, so it is stable. It adds organic matter, but not much fast N.',
        board: {
          title: 'Carbon to nitrogen ratio (C:N)',
          lines: [
            'Microbes eat carbon and need nitrogen to do it',
            'Finished compost: roughly 10 to 20 parts C per 1 N',
            'Straw: very high, near 80:1. Sawdust: hundreds to 1',
            'Above about 30:1, microbes borrow soil N: tied up',
          ],
        },
      },
      {
        lab: {
          title: 'Straw, compost and the hungry microbes',
          at: 0,
          intro: 'Come to the demonstration table. Bram planted corn in three pots of the same low-N soil three weeks ago, with no fertilizer in any of them.',
          steps: [
            {
              do: 'Look at the untreated pot',
              see: 'The seedlings are small and light green. The soil is low in nitrogen, so this is the baseline for the other two pots.',
            },
            {
              do: 'Look at the pot mixed with chopped straw',
              see: 'These seedlings are smaller and paler than the untreated pot, with yellow older leaves. Straw is organic matter, but the pot looks worse than nothing at all.',
            },
            {
              do: 'Explain the straw pot',
              ask: 'Why are the straw pot seedlings worse off than the untreated pot?',
              replies: ['Microbes breaking down the straw used up the soil N', 'Straw is poisonous to corn', 'The straw blocked light from the seedlings'],
              right: 0,
              why: 'Straw is high in carbon and low in nitrogen. Microbes decomposing it take soil nitrogen for their own bodies, so the corn goes short for a while. That is immobilization.',
            },
            {
              do: 'Look at the pot with finished compost',
              see: 'These seedlings are darker and taller. Finished compost has a low C:N ratio and releases a little N steadily. It smells earthy, like the forest floor.',
            },
            {
              do: 'Choose a fix for the straw pot',
              ask: 'Which is the best fix for the straw pot?',
              replies: ['Add more straw to feed the soil', 'Water it twice as often', 'Add a nitrogen source, or wait for the straw to break down'],
              right: 2,
              why: 'A little N lets the microbes finish the straw without robbing the corn, and once it is broken down the N is released again. More straw would make the shortage worse.',
            },
          ],
          record: 'In your own words: why can adding organic matter sometimes hurt a crop for a few weeks?',
          after: 'Farmers see this when they plant corn right after a heavy straw or stalk residue. A starter dose of N is the usual fix.',
        },
      },
      {
        say: 'One more worked example, a two-step one. Suppose a field needs 60 lb of P₂O₅ and 100 lb of N. DAP, 18-46-0, will supply the P.',
        board: {
          title: 'Two nutrients, two products',
          lines: [
            '60 lb P₂O₅ ÷ 0.46 = 130 lb DAP',
            'N in that DAP: 130 × 0.18 = 23 lb N',
            'N still needed: 100 − 23 = 77 lb',
            'Urea for it: 77 ÷ 0.46 = 167 lb',
          ],
        },
      },
      {
        solve: {
          title: 'Fill the whole recommendation',
          prompt: 'A field needs 60 lb P₂O₅ and 150 lb N per acre. DAP (18-46-0) supplies the P, and urea (46-0-0) supplies the rest of the N. How many pounds of urea per acre?',
          answer: 275,
          tolerance: 3,
          unit: 'lb of urea per acre',
          hints: [
            'Start with the DAP: 60 ÷ 0.46 gives its pounds. Then find how much N that DAP carries, at 18%.',
            'DAP is about 130 lb and carries about 23.5 lb N. That leaves about 126.5 lb N. Divide by 0.46 for the urea.',
          ],
          solution: 'DAP: 60 ÷ 0.46 = 130.4 lb. Its N: 130.4 × 0.18 = 23.5 lb. N still needed: 150 − 23.5 = 126.5 lb. Urea: 126.5 ÷ 0.46 = about 275 lb per acre.',
          after: 'Counting the N that rides along in the phosphate is what separates a careful plan from a sloppy one.',
        },
      },
      {
        note: {
          prompt: 'Write the three steps for turning a nutrient recommendation into pounds of product, in your own words.',
          example: 'Find pounds of nutrient needed. Write the grade as a decimal. Divide.',
        },
      },
      { pause: PAUSE },
      { say: 'So: the grade is a percent, the rate is a division, and the best timing puts nutrients close to when the crop wants them.' },
    ],
    recap: [
      'A grade such as 18-46-0 is the percent by weight of N, P₂O₅ and K₂O. Pounds of product = nutrient needed ÷ grade as a decimal.',
      'Count the nutrients that ride along, such as the N in DAP, before you buy more of another product.',
      'Manure varies, so test it. Work it in to hold N, and watch that meeting the N need can overload P.',
      'Compost is slow and builds organic matter. High C:N residue like straw can tie up soil N for a while. Time N near the crop’s uptake.',
    ],
    words: [
      { term: 'grade', means: 'the three numbers on a fertilizer bag: percent N, P₂O₅ and K₂O' },
      { term: 'side-dress', means: 'apply fertilizer, usually N, beside the growing crop row' },
      { term: 'C:N ratio', means: 'parts of carbon to nitrogen in organic material; high ratios tie up soil N' },
      { term: 'immobilization', means: 'microbes taking up soil N so it is briefly unavailable to the crop' },
      { term: 'volatilization', means: 'loss of nitrogen as ammonia gas, esp. from manure or urea left on the surface' },
      { term: 'mineralization', means: 'release of plant-available nutrients as organic matter decomposes' },
    ],
    homework: {
      deed: 'Work out the cost per pound of N for a bag of fertilizer',
      how: 'Find the label or online listing of two fertilizer products, such as a lawn fertilizer and urea. Write the grade and bag weight and price. Calculate pounds of N per bag (weight × percent N) and dollars per pound of N. Which is the cheaper source of N?',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'crop202-4',
    title: 'Nutrient plans that protect water',
    minutes: 13,
    goals: [
      'Say how nitrogen and phosphorus leave a field and what they do in water',
      'Apply the 4Rs: right source, rate, time and place',
      'Work out the nutrients a crop removes and sketch the parts of a nutrient plan',
    ],
    steps: [
      {
        say: 'A fertilizer pound that leaves the field feeds no crop, and it can harm water downstream. Today is about keeping nutrients where they belong.',
        board: {
          title: 'CROP 202 · Lesson 4: Nutrients and water',
          lines: [
            'How N and P leave a field',
            'What they do in streams and lakes',
            'The 4Rs of nutrient stewardship',
            'Removal and the parts of a nutrient plan',
          ],
        },
      },
      {
        say: 'Nitrogen and phosphorus leave in different ways, and that difference drives the whole plan.',
        board: {
          title: 'How nutrients leave a field',
          lines: [
            'Nitrate (N): dissolves, drains down to tile and groundwater',
            'Phosphorus: rides on eroded soil, plus some dissolved',
            'Ammonia gas: lost from surface manure and urea',
            'Wet soil can turn nitrate into N gases (denitrification)',
          ],
        },
      },
      { say: 'Nitrate has a negative charge, so soil does not hold it. Water carries it down. Phosphorus sticks to soil particles, so it leaves when soil does.' },
      { say: 'In drinking water, the U.S. limit for nitrate is 10 milligrams per liter, measured as nitrogen. Above it, infants are at risk of blue baby syndrome.' },
      {
        say: 'In lakes, extra phosphorus feeds algae; in salt water, nitrogen does too. A bloom grows, dies and rots, and the rot uses up the oxygen.',
        board: {
          title: 'From fertilizer to dead zone',
          lines: [
            'Excess N and P wash into a stream',
            'Algae bloom; some blooms release toxins',
            'The bloom dies, bacteria use up the oxygen',
            'Fish and bottom life leave or die: hypoxia',
          ],
        },
      },
      { say: 'That is how the Gulf of Mexico gets a summer dead zone. The Mississippi drains much of the farm country you have studied.' },
      {
        check: {
          ask: 'A hard storm hits a bare, tilled slope with fresh manure on top. Which nutrient is most likely to leave with the muddy runoff?',
          replies: ['Phosphorus, attached to the eroding soil', 'Nitrate, which stays dissolved deep in the soil', 'Potassium, since it is a gas', 'None, since manure is organic'],
          right: 0,
          why: 'Phosphorus sticks to soil particles, so runoff and erosion carry it. Nitrate leaves mainly by draining down through the soil. Organic or not, the manure’s P moves with the mud.',
        },
      },
      {
        lab: {
          title: 'The rainfall tray',
          at: 0,
          intro: 'Come to the demonstration table. Two sloped trays of the same soil, a sprinkler for a storm, and a jar under each to catch what runs off.',
          steps: [
            {
              do: 'Compare the two trays',
              see: 'One tray is bare soil. The other has a mat of crop residue and a thin cover crop. Both have the same slope and the same fertilizer pellets scattered on top.',
            },
            {
              do: 'Run the storm over both trays',
              see: 'On the bare tray the water runs off fast and brown, carrying soil and pellets. On the residue tray it runs off slowly and much of the water soaks in.',
            },
            {
              do: 'Compare the two jars',
              ask: 'Which jar carries more phosphorus, and why?',
              replies: ['The bare tray jar: P rides on the soil it carries', 'The residue tray jar: cover crops add P', 'Both the same, because the fertilizer was equal'],
              right: 0,
              why: 'The muddy jar holds eroded soil, and phosphorus is bound to soil particles. Cover and residue slow water and keep soil in place, so far less P gets away.',
            },
            {
              do: 'Repeat with the fertilizer worked into the soil',
              see: 'This time the pellets are mixed into the top inch instead of lying on top. The runoff, even from the bare tray, is clearer and holds fewer pellet fragments.',
            },
            {
              do: 'Pick the safest way to apply',
              ask: 'Which choice protects water best?',
              replies: ['Broadcast on the surface the day before a forecast storm', 'Work it in or band it, in smaller splits, near crop need', 'Apply the whole year’s N in the fall on frozen ground'],
              right: 1,
              why: 'Nutrients placed in or below the soil surface, in amounts the crop can use soon, are not sitting where rain can wash them away. Surface applications ahead of storms are the worst.',
            },
          ],
          record: 'In your own words: how did soil cover and placement change what ran off the tray?',
          after: 'That is the rainfall simulator the conservation districts take to field days. Farmers watch it and change their minds.',
        },
      },
      {
        say: 'The industry’s plain-language rule for all of this is the 4Rs. Each R is a question you ask before every application.',
        board: {
          title: 'The 4Rs of nutrient stewardship',
          lines: [
            'Right SOURCE: match the nutrient to the crop',
            'Right RATE: soil test, credits, yield goal',
            'Right TIME: when the crop can use it',
            'Right PLACE: in or below the soil, not on top of it',
          ],
        },
      },
      { say: 'Other practices keep nutrients put: cover crops that scavenge N, grass buffers by streams, and no spreading on frozen or saturated ground.' },
      { say: 'Soil test P says whether to add P at all. Many states also score runoff risk with a phosphorus index: slope, distance to water, soil P.' },
      {
        say: 'Next, balance. A crop carries nutrients off in the grain, and you can count them. These are typical removal values per bushel.',
        board: {
          title: 'Removal in the grain, per bushel',
          lines: [
            'Corn: 0.37 lb P₂O₅ and 0.27 lb K₂O',
            'Soybeans: 0.8 lb P₂O₅ and 1.2 lb K₂O',
            'Example: 200 bu corn × 0.37 = 74 lb P₂O₅ removed',
            'Put on 60 lb P₂O₅? You are 14 lb short of break-even',
          ],
        },
      },
      {
        solve: {
          title: 'Potassium removed by soybeans',
          prompt: 'A soybean field yields 60 bu/acre. Soybeans remove about 1.2 lb of K₂O per bushel. How many pounds of K₂O per acre did the grain carry off?',
          answer: 72,
          unit: 'lb of K₂O per acre',
          hints: [
            'Removal is yield times the per-bushel amount.',
            '60 bushels × 1.2 lb per bushel.',
          ],
          solution: 'Removal = yield × lb per bushel. 60 bu × 1.2 lb K₂O per bu = 72 lb of K₂O per acre removed in the grain.',
          after: 'If you put back 72 lb, you maintain the test. On a high test, you can let the crop draw the soil down instead.',
        },
      },
      {
        say: 'Now put it together. A nutrient management plan is a written, field-by-field plan, and many livestock farms are required to keep one.',
        board: {
          title: 'Parts of a nutrient plan',
          lines: [
            'Field map, with streams, wells, slopes marked',
            'Current soil tests and the crop and yield goal',
            'Credits: last crop, manure, and what the test says',
            'Rate, source, time and place for each field',
            'Setbacks, calibrated equipment and records kept',
          ],
        },
      },
      {
        check: {
          ask: 'A field tests Very High in P, and the farmer also has a pile of manure to spread. What does the plan most likely say?',
          replies: ['Spread it all there, because it is close to the barn', 'Haul the manure to a field testing Low or Optimum in P', 'Skip the soil test and use book values', 'Apply it in the fall on frozen ground'],
          right: 1,
          why: 'A Very High P field will not use more P, so the surplus is just runoff risk. A good plan moves manure to fields that need its P, even if that means hauling farther.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why is phosphorus managed with erosion control while nitrogen is managed with timing and rate?',
          look: ['erosion', 'soil', 'leaches', 'timing'],
          model: 'Phosphorus sticks to soil particles, so keeping the soil in place keeps the P. Nitrate dissolves and moves with water through the soil, so the best defense is to apply it close to when the crop uses it and in amounts the crop needs.',
        },
      },
      { pause: PAUSE },
      { say: 'Good fertility work is not about the most fertilizer. It is about the right fertilizer, right where it will be used.' },
    ],
    recap: [
      'Nitrate leaches with drainage water; phosphorus mostly leaves with eroded soil. Excess of either can feed algae and drain oxygen from water.',
      'The 4Rs: right source, right rate, right time, right place. Placing nutrients in or below the soil beats broadcast ahead of rain.',
      'Crop removal is yield × lb per bushel. On a very high P or K test, draw down instead of adding.',
      'A nutrient plan maps each field and lists tests, credits, rates, timing, placement, setbacks and records.',
    ],
    words: [
      { term: 'leaching', means: 'dissolved nutrients, mainly nitrate, moving down through the soil with water' },
      { term: 'eutrophication', means: 'water overfed with nutrients, causing algae blooms and low oxygen' },
      { term: 'hypoxia', means: 'too little dissolved oxygen in water to support fish and other life' },
      { term: '4Rs', means: 'right source, right rate, right time, right place' },
      { term: 'nutrient removal', means: 'the nutrients carried off the field in the harvested crop' },
      { term: 'buffer strip', means: 'a band of grass or trees between a field and a stream that traps runoff' },
      { term: 'tile drainage', means: 'buried perforated pipes that carry extra water out of a wet field' },
    ],
    homework: {
      deed: 'Look up the health of a stream or lake near you',
      how: 'Open the EPA site How’s My Waterway, type your zip code and find the nearest stream or lake. Write down whether it is listed as impaired and for what. If nutrients or algae are mentioned, name two farm or yard practices that would help.',
      link: 'https://mywaterway.epa.gov',
    },
  },
];

export const EXAM = [
  {
    ask: 'A corn plant has older, lower leaves that are yellow in a V shape from the tip. The newest leaves are green. What is the most likely cause?',
    replies: ['Iron shortage', 'Nitrogen shortage', 'Calcium shortage', 'Boron shortage'],
    right: 1,
    why: 'Nitrogen is mobile, so its shortage shows on older leaves, often as a V from the tip. Iron, calcium and boron are immobile, and their shortages would show on the new leaves.',
  },
  {
    ask: 'A farm field has plenty of N, P and K but very little zinc, and the yield is poor. Adding more N will probably...',
    replies: ['Raise yield, since N is the main nutrient', 'Help only if applied as urea', 'Not fix the shortage, because zinc still limits growth', 'Make the zinc available'],
    right: 2,
    why: 'Liebig’s law of the minimum: the scarcest needed nutrient limits growth. More of a plentiful one does nothing until the limiting one, zinc, is supplied.',
  },
  {
    ask: 'A farmer has a sandy knoll and a clay-loam slope in one field and sends a single mixed sample to save money. What is the main problem?',
    replies: ['The lab will refuse mixed samples', 'There is no problem if enough cores are taken', 'Sandy soils cannot be tested', 'The average fits neither soil, so rates will be wrong for both'],
    right: 3,
    why: 'Different soils have different needs. A single composite of two very different areas gives a number that describes neither, so sample each area on its own.',
  },
  {
    ask: 'A report shows a P test rated Very High. What is the best P plan for the next few years?',
    replies: ['Apply more than the crop removes to be safe', 'Apply P only in the fall', 'Apply no P and let the crop draw the test down', 'Switch to a different extraction method'],
    right: 2,
    why: 'A very high test means yield will not respond to more P. Skipping it saves money and avoids runoff risk, and the crop slowly lowers the test. Retest every few years.',
  },
  {
    ask: 'The recommendation is 120 lb N per acre. You use anhydrous ammonia, 82-0-0. About how many pounds of product per acre?',
    replies: ['98 lb', '120 lb', '260 lb', '146 lb'],
    right: 3,
    why: 'Pounds of product = nutrient ÷ grade as a decimal: 120 ÷ 0.82 ≈ 146 lb. Multiplying by 0.82 would give 98, the N in 120 lb of product.',
  },
  {
    ask: 'Chopped straw is mixed into the soil just before planting corn, and the seedlings turn pale. What happened?',
    replies: ['Straw released too much nitrogen', 'Microbes decomposing the straw tied up soil nitrogen', 'The straw blocked soil air completely', 'Straw made the soil too acidic overnight'],
    right: 1,
    why: 'Straw has a very high C:N ratio. Microbes decomposing it take nitrogen from the soil for their own growth, so the corn goes short until the straw breaks down.',
  },
  {
    ask: 'Why is surface-applied liquid manure usually worked into the soil within about a day?',
    replies: ['To keep ammonium N from being lost as ammonia gas', 'To kill the weeds in the field', 'To raise the soil pH quickly', 'To make the manure less organic'],
    right: 0,
    why: 'Much of manure N is ammonium, which escapes as ammonia gas from the surface. Working it in holds the N for the crop and keeps odor and loss down.',
  },
  {
    ask: 'Which nutrient is most likely to move down through the soil into a drainage tile after heavy rain?',
    replies: ['Nitrate nitrogen', 'Phosphorus bound to clay', 'Potassium on exchange sites', 'Iron in the subsoil'],
    right: 0,
    why: 'Nitrate carries a negative charge, so soil does not hold it and drainage water takes it along. Phosphorus is bound to soil particles and mostly leaves with eroded soil.',
  },
  {
    ask: 'A field yields 180 bu/acre of corn, which removes 0.37 lb P₂O₅ per bushel. About how much P₂O₅ left in the grain?',
    replies: ['49 lb per acre', '180 lb per acre', '67 lb per acre', '486 lb per acre'],
    right: 2,
    why: 'Removal = yield × lb per bushel: 180 × 0.37 = 66.6, about 67 lb of P₂O₅ per acre. Dividing instead of multiplying gives the wrong answer of about 486.',
  },
  {
    ask: 'Which application plan best follows the 4Rs for nitrogen on corn?',
    replies: ['All of it broadcast in November on frozen ground', 'A rate set by test and credits, split with part side-dressed in June', 'The highest rate possible for insurance', 'Whatever is cheapest at the dealer that week'],
    right: 1,
    why: 'Right rate (test and credits) and right time (split, side-dressed near uptake) put the N where the crop can use it and keep it out of the water. The other plans waste N or risk loss.',
  },
];
