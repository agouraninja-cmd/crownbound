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
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'crop202-5',
    title: 'Practice: from soil report to lime and fertilizer rates',
    minutes: 13,
    goals: [
      'Fix pH first, and adjust a lime rate for the lime you can actually buy',
      'Split a P or K recommendation into crop removal and build-up',
      'Catch the common slips in reading a report',
    ],
    steps: [
      {
        say: 'Unit one taught you what a soil report says. This unit is practice. We will take real-looking fields and make the decisions a crop adviser makes.',
        board: {
          title: 'CROP 202 · Lesson 5: Report to rates',
          lines: [
            'Step 1: pH and lime, before anything else',
            'Step 2: P and K: removal plus build-up',
            'Step 3: check the work and catch slips',
          ],
        },
      },
      { say: 'Start where the report starts, with pH. A sour soil locks up nutrients and weakens roots, so fertilizer on top of low pH is money half wasted.' },
      {
        say: 'Most field crops want a pH near 6.0 to 7.0. Your lab prints a goal for each crop. If the soil is below it, lime comes first.',
        board: {
          title: 'pH first',
          lines: [
            'Below the goal pH: lime, then judge the P and K plan',
            'Lime works slowly: spread it months ahead if you can',
            'Mix it into the soil, since it barely moves down by itself',
            'The lime rate follows buffer pH, not water pH',
          ],
        },
      },
      { say: 'Here is a detail beginners miss. The lab’s lime rate assumes a standard lime, usually pure calcium carbonate. Dealer lime is weaker than pure.' },
      {
        say: 'Dealers rate lime by its effective neutralizing value, shown as a percent. You divide, just as you divided by a fertilizer grade.',
        board: {
          title: 'Lime at the dealer',
          lines: [
            'Lab rate: 2.0 tons per acre of pure (100%) lime',
            'Dealer lime rates 80% effective',
            '2.0 ÷ 0.80 = 2.5 tons of that lime per acre',
            'Lower rating means more tons to spread',
          ],
        },
      },
      {
        check: {
          ask: 'A field is at pH 5.4 and the goal is 6.5. The owner skips lime and plans to just add extra P and K. What is the likely result?',
          replies: ['Better roots and more yield, since more food is better', 'A weak return, because low pH holds the crop back', 'A higher pH, since fertilizer salts are alkaline', 'No change, since P and K work at any pH'],
          right: 1,
          why: 'At low pH roots and nutrient uptake suffer, and some elements get tied up. Fix the pH first, then the rest of the fertilizer plan pays off.',
        },
      },
      {
        solve: {
          title: 'Lime at the dealer’s strength',
          prompt: 'The lab says 1.8 tons per acre of pure (100%) lime. The dealer’s lime is rated 90% effective. How many tons of that lime per acre?',
          answer: 2,
          unit: 'tons per acre',
          hints: [
            'Divide the lab rate by the rating written as a decimal.',
            '1.8 ÷ 0.90.',
          ],
          solution: 'A 90% lime does only 0.90 of the work of pure lime per ton. Tons needed = 1.8 ÷ 0.90 = 2.0 tons per acre.',
          after: 'Same move as grade math: you divide by the percent when the product is weaker than the standard.',
        },
      },
      { say: 'Farmers spread lime in fall or early spring, then retest in two or three years to see how far it moved the pH. One load never fixes a very sour field.' },
      { say: 'Now P and K. A recommendation has two jobs inside it: feed this year’s crop, and, where the test is low, raise the soil toward optimum.' },
      {
        say: 'Here is a worked field. East 40, corn, goal 190 bushels. P tests Low at 9 ppm, K tests Low at 118 ppm. The lab says 80 lb P₂O₅ and 90 lb K₂O.',
        board: {
          title: 'East 40: removal vs. build-up',
          lines: [
            'Corn removes 0.37 lb P₂O₅ and 0.27 lb K₂O per bushel',
            'P removal: 190 × 0.37 = 70 lb. Rec 80, so build = 10',
            'K removal: 190 × 0.27 = 51 lb. Rec 90, so build = 39',
            'Build is the part above what the crop carries off',
          ],
        },
      },
      { say: 'Build-up is slow. It takes many pounds of fertilizer to nudge a soil test up one ppm, and how many varies by soil. So low fields are built over years.' },
      {
        check: {
          ask: 'A field tests Optimum for P. The lab recommends 70 lb P₂O₅ and the crop will remove about 74 lb. Which strategy is this?',
          replies: ['Build: raise the test sharply', 'Maintain: put back about what the crop removes', 'Draw down: add nothing', 'Skip: the test is too uncertain'],
          right: 1,
          why: 'Adding about what the crop removes keeps an Optimum test where it is. Build adds well above removal, and draw down adds little or none.',
        },
      },
      {
        solve: {
          title: 'The build-up part',
          prompt: 'Soybeans, 55 bu/acre goal. The lab recommends 100 lb K₂O per acre. Soybeans remove 1.2 lb K₂O per bushel. How many pounds of the recommendation are build-up?',
          answer: 34,
          unit: 'lb K₂O per acre',
          hints: [
            'First find removal: yield times 1.2.',
            '55 × 1.2 = 66 lb removed. Build-up is the recommendation minus removal.',
          ],
          solution: 'Removal = 55 × 1.2 = 66 lb K₂O. Build-up = 100 − 66 = 34 lb K₂O per acre.',
          after: 'If money is tight, this is the part to know about: removal feeds the crop, build-up improves next year’s odds.',
        },
      },
      { say: 'Now, the slips. Almost every error in fertility work is one of a few small ones, so it helps to know them by name and check for them every time.' },
      {
        say: 'Run this checklist before you hand any rate to a farmer.',
        board: {
          title: 'Five slips to catch',
          lines: [
            'P versus P₂O₅ (and K versus K₂O): use the units in the rec',
            'Right crop: the report may list several',
            'Different labs and methods: ppm values do not compare',
            'Old tests: a test several years old needs a fresh one',
            'Sampling area: one rate for a mixed field',
          ],
        },
      },
      {
        check: {
          ask: 'One farmer’s report says Bray-1 P of 20 ppm. A neighbor’s, from another lab, says Mehlich-3 P of 20 ppm. Are the two fields equally rich in P?',
          replies: ['Yes, 20 is 20', 'Yes, but only if the pH matches', 'You cannot tell, because the methods use different scales', 'No, the Bray-1 field is always richer'],
          right: 2,
          why: 'Each extraction method pulls a different amount, and the rating ranges differ. Compare a number only against that same lab’s method and ranges.',
        },
      },
      {
        note: {
          prompt: 'Write your own five-line checklist for reading a soil report before giving a rate. Use your own words, in the order you would check.',
          example: '1. Is the pH at goal? 2. Which crop? 3. Units? 4. How old is the test? 5. Removal plus build?',
        },
      },
      { pause: PAUSE },
      { say: 'Good report-reading is slow and boring in the right way. You check the same things every time, and the field pays you back for it.' },
    ],
    recap: [
      'Lime first when pH is below goal. A weaker lime needs more tons: lab rate ÷ the dealer’s rating as a decimal.',
      'A P or K recommendation is removal plus build-up. Removal is yield × lb per bushel; build-up is what is left.',
      'Build slowly where the test is low, maintain at Optimum, and draw down where it is High.',
      'Check units, crop, lab method, test age and sampling area before giving any rate.',
    ],
    words: [
      { term: 'effective neutralizing value', means: 'a lime’s strength as a percent of pure calcium carbonate, adjusted for fineness' },
      { term: 'water pH', means: 'the soil’s acidity measured in a water slurry' },
      { term: 'crop removal', means: 'the nutrients carried off the field in the harvested grain' },
      { term: 'build-up', means: 'the part of a P or K rate added to raise a low soil test' },
      { term: 'maintenance rate', means: 'a rate set to replace about what the crop removes' },
    ],
    homework: {
      deed: 'Turn a sample soil report into a rate sheet',
      how: '1. Find a sample soil test report from your state’s extension or university soil lab (search for the lab’s name and "sample report"). 2. Pick the crop and a yield goal. 3. Calculate removal for P₂O₅ and K₂O from the numbers in your notes. 4. Mark each one as build, maintain or draw down. 5. Save one page showing your math.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'crop202-6',
    title: 'Practice: fertilizer math for blends, liquids, small plots',
    minutes: 13,
    goals: [
      'Meet an N, P and K recommendation with two or three products',
      'Work in gallons of liquid and in pounds per 1,000 square feet',
      'Compare products by cost per pound of nutrient',
    ],
    steps: [
      {
        say: 'Grade math is one step. Real recommendations ask for three nutrients at once, buyers compare prices, and gardeners think in square feet, not acres.',
        board: {
          title: 'CROP 202 · Lesson 6: Fertilizer math',
          lines: [
            'Meeting N, P and K with several products',
            'Liquids: pounds of N in a gallon',
            'Cost per pound of nutrient',
            'Acres to square feet for small plots',
          ],
        },
      },
      { say: 'When a recommendation asks for several nutrients, work in the same order every time. That keeps you from counting anything twice.' },
      {
        say: 'Here is an example. Need 60 lb N, 40 lb P₂O₅ and 60 lb K₂O per acre. Start with the nutrient that only one product can supply.',
        board: {
          title: 'Meet N, P and K with three products',
          lines: [
            'P first: DAP 18-46-0: 40 ÷ 0.46 = 87 lb DAP',
            'N in the DAP: 87 × 0.18 = 16 lb. N left: 44 lb',
            'N next: urea: 44 ÷ 0.46 = 96 lb urea',
            'K last: potash 0-0-60: 60 ÷ 0.60 = 100 lb',
          ],
        },
      },
      { say: 'Order matters. Take the nutrient that comes from the fewest products first, then count what comes along with it, then fill the gap.' },
      {
        check: {
          ask: 'You need 50 lb P₂O₅ and 30 lb N. DAP is 18-46-0. After the DAP covers the P, about how much N is still needed?',
          replies: ['30 lb', '19 lb', '10 lb', '0 lb'],
          right: 2,
          why: 'DAP: 50 ÷ 0.46 ≈ 109 lb, carrying 109 × 0.18 ≈ 20 lb N. So 30 − 20 leaves about 10 lb. Forgetting the N in the DAP gives the full 30.',
        },
      },
      { say: 'Liquid fertilizer is sold by the gallon, so you need pounds of nitrogen in a gallon. UAN is a common liquid, sold as 28 or 32 percent nitrogen.' },
      {
        say: 'A gallon of 28% UAN weighs about 10.7 pounds. Multiply weight by the nitrogen percent to get the nitrogen in one gallon.',
        board: {
          title: 'Liquid N: pounds in a gallon',
          lines: [
            '28% UAN weighs about 10.7 lb per gallon',
            'N per gallon: 10.7 × 0.28 = 3.0 lb',
            'Need 90 lb N per acre: 90 ÷ 3.0 = 30 gal per acre',
            'Check the supplier’s sheet: weight varies by grade',
          ],
        },
      },
      {
        solve: {
          title: 'Gallons of liquid per acre',
          prompt: 'A gallon of 28% UAN carries about 3.0 lb of N. The recommendation is 120 lb N per acre. How many gallons per acre?',
          answer: 40,
          unit: 'gallons per acre',
          hints: [
            'Divide pounds of N needed by pounds of N in a gallon.',
            '120 ÷ 3.0.',
          ],
          solution: 'Gallons = nutrient needed ÷ nutrient per gallon = 120 ÷ 3.0 = 40 gallons per acre.',
          after: 'Same division as always. Only the unit of the product changed, from pounds to gallons.',
        },
      },
      { say: 'The same idea guides a farmer’s choice between a dry and a liquid program: the best one is whichever delivers the needed pounds cheaply and on time.' },
      { say: 'Next, price. A cheap ton is not always cheap nutrient. What counts is dollars per pound of the nutrient you need.' },
      {
        say: 'A ton is 2,000 pounds. Multiply by the grade to get pounds of nutrient in a ton, then divide the price by that.',
        board: {
          title: 'Cost per pound of nutrient',
          lines: [
            'Pounds of nutrient in a ton = 2,000 × grade',
            'Example price: urea 46-0-0 at $644 per ton',
            '2,000 × 0.46 = 920 lb N in a ton',
            '$644 ÷ 920 = $0.70 per lb N',
          ],
        },
      },
      {
        solve: {
          title: 'Dollars per pound of nitrogen',
          prompt: 'Example prices: anhydrous ammonia (82-0-0) costs $780 per ton. What is the cost per pound of N, in dollars?',
          answer: 0.48,
          tolerance: 0.01,
          unit: 'dollars per lb N',
          hints: [
            'Pounds of N in a ton: 2,000 × 0.82.',
            '$780 ÷ 1,640 lb N.',
          ],
          solution: 'A ton holds 2,000 × 0.82 = 1,640 lb N. $780 ÷ 1,640 = about $0.48 per lb N.',
          after: 'Anhydrous is often the cheapest N per pound. It also needs special equipment and training, so price is not the only thing in the decision.',
        },
      },
      { say: 'Small plots use different units. Rates come per acre, but a lawn or garden bed is measured in square feet. An acre has 43,560 square feet.' },
      {
        say: 'To move from pounds per acre to pounds per 1,000 square feet, divide by 43.56. Gardeners often read labels in that unit.',
        board: {
          title: 'Acres to 1,000 square feet',
          lines: [
            '1 acre = 43,560 sq ft = 43.56 thousand sq ft',
            '150 lb N per acre ÷ 43.56 = 3.4 lb N per 1,000 sq ft',
            'Lawn rule: about 1 lb N per 1,000 sq ft per feeding',
            'Product: 1 lb N ÷ 0.10 (10-10-10) = 10 lb product',
          ],
        },
      },
      {
        check: {
          ask: 'A garden bed needs 1 lb of N per 1,000 sq ft. You use 10-10-10 fertilizer. About how many pounds of product per 1,000 sq ft?',
          replies: ['1 lb', '4.6 lb', '10 lb', '100 lb'],
          right: 2,
          why: 'Divide the nutrient by the grade: 1 ÷ 0.10 = 10 lb of 10-10-10. A 10-10-10 product is only 10% N, so most of the bag is something else.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why do you take the nutrient that comes from fewest products first, then count what rides along?',
          look: ['count', 'twice', 'DAP', 'nitrogen'],
          model: 'Some products carry more than one nutrient, like DAP with N and P. If I fill P first and count the N that comes with it, I buy only the extra N I still need, and I do not pay for the same nutrient twice.',
        },
      },
      { pause: PAUSE },
      { say: 'Practice this until you can do it with a pencil on a feed-store counter. That skill is a big part of why growers call people like you.' },
    ],
    recap: [
      'For several nutrients: take the one with the fewest sources first, count what rides along, then fill the gaps.',
      'Liquids work the same way: gallons = nutrient needed ÷ pounds of nutrient in a gallon (28% UAN is about 3.0 lb N per gallon).',
      'Compare products by cost per pound of nutrient: price per ton ÷ (2,000 × grade).',
      'Acres to small plots: lb per acre ÷ 43.56 gives lb per 1,000 sq ft.',
    ],
    words: [
      { term: 'UAN', means: 'urea ammonium nitrate, a liquid nitrogen fertilizer sold as 28, 30 or 32 percent N' },
      { term: 'DAP', means: 'diammonium phosphate, 18-46-0, supplying both N and P' },
      { term: 'potash', means: 'potassium chloride (0-0-60), the usual K fertilizer' },
      { term: 'cost per pound of nutrient', means: 'price per ton divided by pounds of nutrient in a ton' },
      { term: 'anhydrous ammonia', means: 'a pressurized gas fertilizer, 82% N, handled with special training and equipment' },
    ],
    homework: {
      deed: 'Price out one real bag of fertilizer per pound of nutrient',
      how: '1. Find three fertilizer products at a store or online (a lawn fertilizer, a garden fertilizer and urea or similar). 2. Write each one’s grade, bag weight and price. 3. Calculate pounds of N in each bag and the cost per pound of N. 4. Rank the three. 5. Add one sentence on which you would buy for what job, and why.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'crop202-7',
    title: 'Practice: nitrogen credits and setting a corn N rate',
    minutes: 13,
    goals: [
      'Subtract credits from a base nitrogen rate without counting any twice',
      'Work out the nitrogen a manure application supplies',
      'Say when a late-spring nitrate test or split application helps',
    ],
    steps: [
      {
        say: 'Nitrogen is the nutrient farmers spend the most on and lose the most of. Setting the rate well is the best-paid skill in this class.',
        board: {
          title: 'CROP 202 · Lesson 7: N rates and credits',
          lines: [
            'The base rate for the crop and rotation',
            'Credits: legumes, manure, soil tests',
            'Do not count a credit twice',
            'Splitting and checking the plan',
          ],
        },
      },
      { say: 'Old advice set the rate by yield goal: aim for more bushels, add more N. Today many states give a rate based on trials of what really paid off.' },
      { say: 'Corn after soybeans needs less N than corn after corn, because the soybean residue releases some. That difference is built into most state tables.' },
      {
        say: 'So the first step is to find your state’s base rate for your rotation. Then you subtract only the credits the table has not already counted.',
        board: {
          title: 'Net N = base rate − credits',
          lines: [
            'Base rate: from your state’s tables or tool',
            'Credit: manure N available this year',
            'Credit: a good stand of alfalfa or clover before',
            'Credit: nitrate in irrigation water, if tested',
          ],
        },
      },
      {
        check: {
          ask: 'Your state’s table gives 140 lb N for corn after soybeans. The farmer also subtracts a 40 lb soybean credit. What went wrong?',
          replies: ['Nothing; credits always stack', 'The table’s rate already counts the soybean credit', 'Soybean credits only apply to wheat', 'The credit should be added'],
          right: 1,
          why: 'A rate listed for corn after soybeans already has that credit built in. Taking it off again would double-count it and short the crop.',
        },
      },
      { say: 'Manure is the credit people most often get wrong. A lab report gives total N, but only part of it is available to this year’s crop.' },
      {
        say: 'Your state publishes first-year availability for your type of manure and how it was applied. We will use 50 percent as a made-up example.',
        board: {
          title: 'Manure N credit (an example)',
          lines: [
            'Lab: 25 lb total N per 1,000 gallons',
            'First-year availability, example: 50% = 12.5 lb',
            'Applied: 6,000 gal per acre',
            '6 × 12.5 = 75 lb available N per acre',
          ],
        },
      },
      {
        solve: {
          title: 'The manure credit',
          prompt: 'A manure test says 25 lb total N per 1,000 gallons. Assume 50% is available in the first year. Applied at 5,000 gallons per acre, how many pounds of available N per acre?',
          answer: 62.5,
          tolerance: 1,
          unit: 'lb N per acre',
          hints: [
            'First find available N per 1,000 gallons: 25 × 0.50.',
            '12.5 lb per 1,000 gallons × 5 thousand gallons.',
          ],
          solution: 'Available N per 1,000 gal = 25 × 0.50 = 12.5 lb. At 5,000 gal per acre that is 5 × 12.5 = 62.5 lb of available N per acre.',
          after: 'Real availability depends on how the manure was applied, and your state’s table sets the number. Fifty percent is only for this practice.',
        },
      },
      { say: 'Irrigation water counts too. Well water can carry nitrate, and a lab test of it shows how much N each inch of water adds to the crop.' },
      { say: 'Soil tests help too. In the late spring, when corn is 6 to 12 inches tall, a nitrate test of the top foot tells how much N the soil has made so far.' },
      { say: 'Many states treat about 25 ppm nitrate-N as enough, and apply extra only below it. Check your state’s number, because it varies.' },
      { say: 'The test is a tool for the farmer who split the N. A farmer who put it all on in the fall has nothing left to adjust.' },
      {
        say: 'Now put it together. Corn after soybeans, state base 150, manure credit 75, and a farmer wants to know how much urea to spread.',
        board: {
          title: 'Worked example',
          lines: [
            'Base rate (corn after soybeans): 150 lb N',
            'Minus manure credit: 150 − 75 = 75 lb N',
            'Urea 46-0-0: 75 ÷ 0.46 = 163 lb per acre',
            'Split: part at planting, rest in June',
          ],
        },
      },
      {
        solve: {
          title: 'Urea after credits',
          prompt: 'Corn needs a base of 180 lb N per acre. Credits total 90 lb N from manure. How many pounds of urea (46-0-0) per acre to supply the rest?',
          answer: 196,
          tolerance: 2,
          unit: 'lb urea per acre',
          hints: [
            'Subtract the credit first: 180 − 90 lb N.',
            '90 lb N ÷ 0.46.',
          ],
          solution: 'N still needed = 180 − 90 = 90 lb. Urea = 90 ÷ 0.46 = about 196 lb per acre.',
          after: 'Credits first, then divide by the grade. In that order, every time.',
        },
      },
      {
        check: {
          ask: 'A wet June has flooded the field twice. The corn has lost some N, and the late-spring nitrate test reads low. What helps most?',
          replies: ['Do nothing: the rate is set in March', 'Side-dress extra N sized by the test and the crop’s stage', 'Add P and K instead', 'Replant to another variety'],
          right: 1,
          why: 'Splitting N gives you a chance to correct. A low test after losses says to add N near the time the crop takes it up, in an amount the test and stage support.',
        },
      },
      {
        note: {
          prompt: 'Write the four steps you will follow to set an N rate for a field, from base rate to a split plan, in your own words.',
          example: 'Find the base rate. List credits. Subtract. Divide by the grade. Plan the split.',
        },
      },
      { pause: PAUSE },
      { say: 'N decisions take a pencil and three or four numbers. The skill is in not double-counting and in checking your state’s rules.' },
    ],
    recap: [
      'Net N = the state’s base rate for the rotation − credits. A table’s rate may already count the previous crop.',
      'Manure credit = available N per 1,000 gal × thousands of gallons. Availability depends on the manure and how it is applied.',
      'A late-spring nitrate test and split applications help correct the plan after weather losses.',
      'Convert net N to product by dividing by the grade: urea is 46% N.',
    ],
    words: [
      { term: 'base rate', means: 'the starting N rate for a crop and rotation, from state tables or a rate tool' },
      { term: 'N credit', means: 'nitrogen supplied by a previous legume, manure or irrigation water, subtracted from the base' },
      { term: 'available N', means: 'the part of total N a crop can use in the year it is applied' },
      { term: 'late-spring nitrate test', means: 'a nitrate test of the top foot when corn is young, used to adjust N' },
      { term: 'split application', means: 'applying N in two or more passes near when the crop needs it' },
    ],
    homework: {
      deed: 'Write a one-page N plan for a made-up cornfield',
      how: '1. Look up your state’s corn nitrogen guide or a rate tool (search "[your state] corn nitrogen rate guide"). 2. Choose a rotation and yield goal. 3. Write the base rate. 4. Add a made-up manure or legume credit and subtract it. 5. Convert to pounds of urea or gallons of UAN. 6. Write when you would apply it, in one or two passes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'crop202-8',
    title: 'Practice: diagnosing a hungry field, and the look-alikes',
    minutes: 13,
    goals: [
      'Scout a field with five questions before blaming a nutrient',
      'Tell a nutrient shortage from a look-alike cause',
      'Use a tissue test and an area measurement to confirm the guess',
    ],
    steps: [
      {
        say: 'Unit one gave you the deficiency signs. This lesson is about being wrong less often. A yellow plant is a clue, not a verdict.',
        board: {
          title: 'CROP 202 · Lesson 8: Diagnose it',
          lines: [
            'Five scouting questions',
            'Look-alikes that fool people',
            'Confirming with a tissue test',
            'How big is the problem?',
          ],
        },
      },
      { say: 'Farm advisers get called for yellow corn every June. Often it is not a missing nutrient at all, and a bag of fertilizer would be wasted.' },
      {
        say: 'Ask these five questions in order. The answers narrow the cause before you spend any money.',
        board: {
          title: 'Five scouting questions',
          lines: [
            '1. WHERE: pattern in the field (low spots, knolls, strips)',
            '2. WHICH LEAVES: old, new, or all of them',
            '3. HOW MUCH: scattered plants, patches or all',
            '4. WHAT HAPPENED: spray, weather, tillage, planting',
            '5. ROOTS: dig up a plant and look',
          ],
        },
      },
      { say: 'Patterns tell the most. Low wet spots point to water. A sandy knoll points to leaching. Stripes point to a machine.' },
      {
        say: 'Here are the common look-alikes and what gives them away.',
        board: {
          title: 'Look-alikes of a nutrient shortage',
          lines: [
            'Waterlogging: yellow in low spots, poor roots',
            'Compaction: stunted, shallow flat roots, hard layer',
            'Herbicide injury: stripes that follow the sprayer',
            'Cold soil: purple or pale for a week or two, then recovers',
            'Disease or insects: spots, chewing, root damage',
          ],
        },
      },
      {
        check: {
          ask: 'Corn is pale yellow in a low corner where water stood for a week after planting. The rest of the field is green. What is the best first step?',
          replies: ['Spread P and K over the whole field', 'Dig up a plant and check the roots for waterlogging damage', 'Replant the whole field', 'Spray fungicide'],
          right: 1,
          why: 'A pattern tied to a wet spot points to waterlogging, not a missing nutrient. Look at the roots before spending on fertilizer.',
        },
      },
      {
        lab: {
          title: 'Mystery trays: nutrient or not?',
          at: 2,
          intro: 'Come over to the seed trays. Zuri set up four trays, and only one of them is short of a nutrient. Your job is to work out which.',
          steps: [
            {
              do: 'Look at tray A, watered until it stands in water',
              see: 'The seedlings are pale and small, but they were fed a full nutrient solution. Tipped out, the roots are brown and short and the soil smells sour.',
            },
            {
              do: 'Look at tray B, grown on a packed layer',
              see: 'These plants are stunted, with roots that turn sideways at a hard layer 2 inches down. Nutrients are all present. Roots just cannot reach them.',
            },
            {
              do: 'Look at tray C, whose newest leaves are pale',
              ask: 'The oldest leaves are green and the newest are pale and thin, with no purple. What does that point to?',
              replies: ['A mobile nutrient such as nitrogen', 'An immobile nutrient such as sulfur or iron', 'Too much water'],
              right: 1,
              why: 'New-leaf signs point to a nutrient the plant cannot move, such as sulfur or iron. Check pH for iron, and a soil or tissue test for sulfur.',
            },
            {
              do: 'Compare tray C’s roots with tray A’s',
              see: 'Tray C’s roots are white and healthy, with no sour smell. So the problem is in what the plant is getting, not in how it is growing.',
            },
            {
              do: 'Choose the next step for tray C',
              ask: 'What is the best way to confirm your guess before treating?',
              replies: ['Spray every nutrient at once', 'Send a tissue sample of a good and a bad plant to a lab', 'Wait a month and see'],
              right: 1,
              why: 'A tissue test compares the nutrient levels in a healthy plant and a sick one. Sampling both side by side shows what is really short.',
            },
          ],
          record: 'In your own words: which two trays looked like a nutrient shortage but were not, and what gave each away?',
          after: 'That is the whole job of a scout: rule out the cheap look-alikes, then test for the real cause.',
        },
      },
      { say: 'Dig first, then decide. Roots tell the story the leaves cannot: white and branching is healthy, brown, short or flattened is trouble.' },
      { say: 'A tissue test is a leaf sample sent to a lab. The lab tells you which leaf and what stage. Sample the same leaf and stage from a good and a bad area.' },
      {
        say: 'Tissue tests tell you what the plant took up. Soil tests tell you what is available. Together they help show why a plant is short.',
        board: {
          title: 'Soil test vs. tissue test',
          lines: [
            'Soil test: what the soil can supply, before planting',
            'Tissue test: what the plant took up, during the season',
            'Sample the same leaf and stage, good area and bad',
            'Always use the lab’s own instructions for the leaf',
          ],
        },
      },
      { say: 'Treat what you find in the least costly way that fits the cause: a fix for drainage, a tillage change, a nutrient only where it is short.' },
      { say: 'Write down what you saw, with dates and photos. Next season, the notes show whether the problem came back in the same place.' },
      { say: 'Finally, size the problem. A patch worth one acre of a forty-acre field does not call for a whole-field plan.' },
      {
        solve: {
          title: 'How big is the yellow patch?',
          prompt: 'A yellow patch measures about 300 feet by 200 feet. An acre is 43,560 square feet. About how many acres is the patch?',
          answer: 1.4,
          tolerance: 0.05,
          unit: 'acres',
          hints: [
            'First multiply length by width to get square feet.',
            '300 × 200 = 60,000 sq ft. Then divide by 43,560.',
          ],
          solution: 'Area = 300 × 200 = 60,000 sq ft. Acres = 60,000 ÷ 43,560 = about 1.4 acres.',
          after: 'A patch that size might call for spot treatment instead of the whole field. Always count the cost against the area.',
        },
      },
      {
        check: {
          ask: 'A scout finds yellow strips exactly one sprayer width apart across a field of soybeans. Which cause fits best?',
          replies: ['Potassium deficiency', 'Soil pH', 'Herbicide or application overlap', 'Iron deficiency'],
          right: 2,
          why: 'Straight strips that match a machine’s width point to something the machine did, such as spray overlap. Nutrient shortages follow the soil, not the equipment.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why do you ask where in the field the problem is before you choose a fertilizer?',
          look: ['pattern', 'cause', 'water', 'soil'],
          model: 'The pattern points to the cause. Low wet spots mean water, strips mean a machine, knolls mean leaching soils. A nutrient shortage follows the soil. Checking first saves buying fertilizer that cannot fix the real problem.',
        },
      },
      { pause: PAUSE },
      { say: 'A good scout is slow to guess and quick to check. That is how you earn the farmer’s trust in the first season.' },
    ],
    recap: [
      'Ask five questions first: where, which leaves, how much, what happened, and what do the roots look like.',
      'Waterlogging, compaction, herbicide injury, cold soil, disease and insects can all mimic a nutrient shortage.',
      'A tissue test of a good and a bad area, same leaf and stage, shows what the plant took up.',
      'Size the problem in acres before choosing between spot treatment and a whole-field fix.',
    ],
    words: [
      { term: 'scouting', means: 'walking fields on a plan to look for problems and record what you see' },
      { term: 'tissue test', means: 'a lab test of plant leaves to see which nutrients the plant took up' },
      { term: 'waterlogging', means: 'soil so wet that roots lack air, causing yellowing and poor growth' },
      { term: 'compaction', means: 'soil packed so tightly that roots and water cannot move through it' },
      { term: 'look-alike', means: 'a cause other than a nutrient shortage that gives the same symptoms' },
    ],
    homework: {
      deed: 'Scout a garden bed, lawn or houseplant like an adviser',
      how: '1. Pick one thing you can look at: a garden bed, lawn patch or a houseplant. 2. Answer the five scouting questions in writing. 3. Take two photos: the whole area and a close-up. 4. List two possible causes, one nutrient and one look-alike. 5. Say what you would check next to tell them apart. Do not fertilize until you have.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'crop202-9',
    title: 'On the job: the crop adviser’s fertility recommendation',
    minutes: 14,
    goals: [
      'List the documents an adviser gathers before making a recommendation',
      'Build a field-by-field recommendation with its reasons',
      'Write a clear note to a farmer that states rates, timing and limits',
    ],
    steps: [
      {
        say: 'Today you sit in an adviser’s truck. A farm client has three fields and one question: what should I put on, and what will it cost?',
        board: {
          title: 'CROP 202 · Lesson 9: The adviser’s job',
          lines: [
            'The case: Dana’s farm, three fields',
            'Documents to gather before you decide',
            'Building the recommendation',
            'Telling the client in writing',
          ],
        },
      },
      { say: 'Crop advisers work for co-ops, dealers, consulting firms and conservation districts. Some farmers also hire them by the acre, apart from any sale.' },
      {
        say: 'Before any math, gather the paper. The recommendation is only as good as what you put into it.',
        board: {
          title: 'What an adviser collects first',
          lines: [
            'Field map with boundaries, streams and wells',
            'Soil test reports, dated, one per area',
            'Crop history: last crop, yield, manure, lime',
            'Next crop, yield goal and equipment on hand',
            'The state’s recommendation guide for the crop',
          ],
        },
      },
      { say: 'Use your state’s land-grant university guide for the crop. Its numbers come from field trials, so the advice is not just a sales pitch.' },
      {
        say: 'Dana farms three fields. Here are the facts you have gathered. We will turn them into one table the client can read in a minute.',
        board: {
          title: 'Dana’s fields (example data)',
          lines: [
            'North, 60 ac: corn after soy, P Optimum, K Low, pH 6.4',
            'River, 40 ac: soy after corn, P High, K Optimum, pH 6.8',
            'Hill, 25 ac: corn after corn, P Low, K Low, pH 5.5',
            'River field borders a stream: 50-foot buffer in place',
          ],
        },
      },
      {
        check: {
          ask: 'On Dana’s River field P tests High and K Optimum. What does a good recommendation say about P?',
          replies: ['Apply a build-up rate to stay safe', 'Apply none, let the crop draw down the test, and retest later', 'Apply double, because it borders a stream', 'Skip the field this year'],
          right: 1,
          why: 'High P will not respond to more fertilizer, and extra P near a stream is a risk. The adviser says to skip P, note why, and retest in a few years.',
        },
      },
      { say: 'The Hill field has the most problems: low pH, low P, low K, and corn after corn, which needs more N. Lime goes first, and say so plainly.' },
      {
        say: 'Now the table. Give each field its crop, lime, N, P₂O₅ and K₂O, with one line of why. This is the heart of the recommendation.',
        board: {
          title: 'The recommendation, in one table',
          lines: [
            'North: N 150, P₂O₅ 70 (maintain), K₂O 90 (build)',
            'River: N 0, P₂O₅ 0, K₂O 60 · pH fine',
            'Hill: lime first, N 190, P₂O₅ 80, K₂O 100',
            'Each row gets a reason, a timing and a retest date',
          ],
        },
      },
      { say: 'Note that those rates are examples for practice. A real adviser takes them from the state guide and the lab’s own recommendation.' },
      { say: 'Next, the money. A client wants to know the total bill. Multiply rate by acres, then convert pounds to tons for ordering.' },
      {
        solve: {
          title: 'Ordering urea for North field',
          prompt: 'North field is 60 acres. Its 150 lb of N per acre will all come from urea (46-0-0), which is 326 lb of urea per acre. How many tons of urea should be ordered, to one decimal?',
          answer: 9.8,
          tolerance: 0.1,
          unit: 'tons',
          hints: [
            'First find total pounds: 326 × 60.',
            '19,560 lb. A ton is 2,000 pounds.',
          ],
          solution: 'Total = 326 lb × 60 ac = 19,560 lb. Tons = 19,560 ÷ 2,000 = 9.78, about 9.8 tons.',
          after: 'Round up when you order, since a bit left over costs less than a trip to the co-op in the middle of planting.',
        },
      },
      { say: 'Ethics matter in this job. An adviser who also sells fertilizer must say so, and the advice must follow the soil test, not a sales target.' },
      {
        say: 'The Certified Crop Adviser program, run by the American Society of Agronomy, holds members to a code of ethics. Farmers look for it.',
        board: {
          title: 'The honest adviser',
          lines: [
            'Follow the test, not the sales quota',
            'Say what you sell, and what it is worth to the client',
            'Show your sources: the lab report and the state guide',
            'Promise nothing: weather and prices are not yours to guarantee',
          ],
        },
      },
      {
        check: {
          ask: 'A farmer asks, "Can you guarantee 200 bushels if I use your plan?" What is the honest answer?',
          replies: ['Yes, for a small fee', 'No: the plan raises the odds, but weather decides the yield', 'Yes, if he buys all the product from you', 'Only if the soil test is very high'],
          right: 1,
          why: 'Weather, hybrids, pests and timing all affect yield. A fertility plan removes one limit, and an honest adviser says so and promises only the reasoning.',
        },
      },
      {
        code: {
          title: 'Write the note to Dana',
          kind: 'write',
          prompt: 'Write a short email to Dana about her Hill field. Give the lime first, then the N, P₂O₅ and K₂O in pounds per acre, say when to apply and when to retest, and offer to talk.',
          starter: 'Hi Dana,\n\n',
          tests: [
            { name: 'Between 90 and 190 words', words: [90, 190] },
            { name: 'Gives rates in pounds', uses: '\\b(lb|lbs|pound|pounds)\\b', flags: 'i' },
            { name: 'Mentions lime or pH', uses: '\\b(lime|pH)\\b', flags: 'i' },
            { name: 'Says when to retest', uses: 'retest|test again|re-test', flags: 'i' },
            { name: 'Names no yield figure as a promise', lacks: '\\d+\\s*(bu\\b|bushels)', flags: 'i' },
          ],
          hints: [
            'Open with the result in one sentence: lime first, then fertilizer.',
            'Give the numbers on separate lines or in one clear sentence: N 190, P₂O₅ 80, K₂O 100, all per acre.',
            'End with the timing, a retest in two to three years, and an offer to talk by phone.',
          ],
          solution: 'Hi Dana,\n\nFor the Hill field, lime comes first. The pH is 5.5, and the lab’s goal for corn is 6.5, so I recommend the lime rate on the report, spread this fall and worked in. After that, I recommend 190 lb of N per acre, split between planting and June, plus 80 lb of P₂O₅ and 100 lb of K₂O per acre, because both tests are Low. Put the P and K on before planting. Retest in two to three years to see how the lime and the build-up are working. Weather will change the yield, so I can’t put a number on it, but this plan removes the soil as a limit. Call me if you want to talk it through.\n\nSam',
          review: 'Look for the lime first, the three rates with units, timing, a retest, and plain words with no promise of yield.',
          after: 'That is the document an adviser is paid for. Short, specific and honest enough that a farmer can act on it tonight.',
        },
      },
      {
        note: {
          prompt: 'In your own words: what would you check before telling a farmer to skip phosphorus on a field?',
          example: 'That the test is current, that it rates High, and that the crop will not suffer.',
        },
      },
      { pause: PAUSE },
      { say: 'The recommendation is not the end. The adviser visits the field in season, looks at the crop, and updates the plan next year using what was learned.' },
    ],
    recap: [
      'Gather the field map, dated soil tests, crop history, goals and the state guide before making any recommendation.',
      'Give each field its own row: crop, lime, N, P₂O₅, K₂O, timing, reason and retest date.',
      'Convert rates to totals and tons so the client can order; round up.',
      'Follow the test, say what you sell, and promise no yield. A short, clear written note is the product.',
    ],
    words: [
      { term: 'crop adviser', means: 'a professional who recommends crop inputs, such as a Certified Crop Adviser' },
      { term: 'recommendation', means: 'a written plan of what to apply, how much, when and why' },
      { term: 'land-grant university guide', means: 'a state university’s published fertilizer recommendations from field trials' },
      { term: 'retest date', means: 'when the soil should be tested again to see how the plan worked' },
      { term: 'yield goal', means: 'the yield a farmer is aiming for, which sets crop removal' },
    ],
    homework: {
      deed: 'Write a one-page fertility recommendation for a made-up farm',
      how: '1. Invent two fields with crops, tests (use Low, Optimum, High) and pH. 2. Use your state’s extension guide, or last unit’s notes, to pick rates. 3. Make a table: crop, lime, N, P₂O₅, K₂O, timing, reason. 4. Write a 100-word email to the "client" that states the rates, timing and a retest date and promises no yield. 5. Save the page and the email.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'crop202-10',
    title: 'On the job: a manure nutrient plan for a dairy farm',
    minutes: 14,
    goals: [
      'Read a manure test and a field list into a land-application plan',
      'Calibrate a manure spreader with a simple pan test',
      'Name the records, setbacks and limits a written plan must keep',
    ],
    steps: [
      {
        say: 'Today the client is a dairy farm. Manure is both fertilizer and a pile of nutrients that can hurt a stream. A written plan keeps it in check.',
        board: {
          title: 'CROP 202 · Lesson 10: The manure plan',
          lines: [
            'The case: a dairy with a manure lagoon',
            'Manure test and field list',
            'Calibrating the spreader',
            'Setbacks, limits and records',
          ],
        },
      },
      { say: 'In the U.S., many livestock farms must keep a nutrient management plan by law. Rules differ by state and farm size, so check yours.' },
      {
        say: 'The federal conservation standard for nutrient management is Practice 590, from the USDA’s Natural Resources Conservation Service. States adapt it.',
        board: {
          title: 'What a plan contains',
          lines: [
            'Farm map with fields, streams, wells, slopes',
            'Soil tests and manure tests, dated',
            'Crop, yield goal, rate, source, time, place per field',
            'Setbacks, spreader calibration, application records',
          ],
        },
      },
      { say: 'Why test? Feed, bedding and storage change what comes out of the barn. A dairy lagoon after a dry summer is much stronger than after a wet spring.' },
      { say: 'The first input is the manure test. Never use a book value if you can send a sample. Manure from two farms can differ by a factor of two.' },
      {
        say: 'The lab reports nutrients per 1,000 gallons for liquid, or per ton for solid. Here is an example for a dairy lagoon.',
        board: {
          title: 'Lagoon test (example)',
          lines: [
            'Per 1,000 gallons: total N 25 lb, P₂O₅ 12 lb, K₂O 20 lb',
            'Corn needs 150 lb N, 70 lb P₂O₅',
            'At 6,000 gal per acre: P₂O₅ 72, total N 150',
            'Only part of that N is available (lesson 7)',
            'Check P first: it sets the limit',
          ],
        },
      },
      {
        check: {
          ask: 'A field tests Very High in P. The farmer wants to spread manure to meet the corn’s N need. What should a good plan do?',
          replies: ['Spread it anyway, since the crop needs N', 'Limit or skip manure there and use another N source; P would build further', 'Spread double, to dilute the P', 'Leave the field out of the plan entirely'],
          right: 1,
          why: 'On a Very High P field the manure’s P adds to the risk, so the plan limits P. N can come from a purchased source, and the manure goes where P is needed.',
        },
      },
      { say: 'Next, land. Count how many acres the manure can use, and compare with how much the farm makes. That number can be a surprise.' },
      {
        solve: {
          title: 'Does the farm have enough land?',
          prompt: 'The lagoon holds 900,000 gallons to empty each year. Each acre can take 6,000 gallons. How many acres are needed?',
          answer: 150,
          unit: 'acres',
          hints: [
            'Divide total gallons by gallons per acre.',
            '900,000 ÷ 6,000.',
          ],
          solution: 'Acres needed = 900,000 gal ÷ 6,000 gal per acre = 150 acres, assuming every acre can take that rate.',
          after: 'If the farm has only 100 acres that can take it, the plan must find the rest a home: neighbors, other farms or a treatment system.',
        },
      },
      { say: 'Then comes the spreader. A farmer sets a speed and a gate, but the real rate on the ground is what counts. The plan needs a measured number.' },
      {
        lab: {
          title: 'The spreader pan test',
          at: 0,
          intro: 'Come to the demonstration table. Bram has a small spreader model, four pans on a strip and a scale. We will measure the real rate.',
          steps: [
            {
              do: 'Lay four pans across the spreader’s path',
              see: 'Each pan is a flat tray of known area, 4 square feet. Bram spaces them evenly across the width the spreader covers.',
            },
            {
              do: 'Drive the spreader across the strip',
              see: 'Manure falls on and around the pans. Bram notes the speed and the gate setting. The pass is over in seconds.',
            },
            {
              do: 'Weigh what each pan caught',
              ask: 'The four pans caught 1.4, 1.7, 1.6 and 1.9 pounds. What is the average?',
              replies: ['1.2 lb', '1.65 lb', '2.4 lb'],
              right: 1,
              why: 'Add the four, 6.6, and divide by four: 1.65 lb a pan. Averaging pans across the width shows how even the spread is.',
            },
            {
              do: 'Turn it into a rate per acre',
              see: 'Each pan is 4 sq ft, so 1.65 lb a pan is about 0.41 lb per sq ft. Times 43,560 sq ft gives about 17,900 lb, or about 9 tons per acre.',
            },
            {
              do: 'Decide what to do about an uneven spread',
              ask: 'One pan caught twice as much as another. What does that say?',
              replies: ['The spreader pattern is uneven and needs adjusting', 'The pans were different colors', 'The rate is right anyway'],
              right: 0,
              why: 'A big spread between pans means some strips get too much and others too little. The fix is a repair or a change in overlap before the plan can trust the rate.',
            },
          ],
          record: 'In your own words: why measure the rate on the ground instead of trusting the spreader’s chart?',
          after: 'Calibration is one afternoon of work. Without it, a plan is a guess printed on paper.',
        },
      },
      {
        solve: {
          title: 'From a pan to tons per acre',
          prompt: 'Pans of 4 sq ft each caught an average of 1.6 pounds of dry manure. An acre is 43,560 sq ft. About how many tons per acre is being spread?',
          answer: 8.7,
          tolerance: 0.2,
          unit: 'tons per acre',
          hints: [
            'Pounds per sq ft: 1.6 ÷ 4 = 0.4.',
            '0.4 × 43,560 = 17,424 lb per acre. Divide by 2,000 for tons.',
          ],
          solution: 'Per sq ft: 1.6 ÷ 4 = 0.4 lb. Per acre: 0.4 × 43,560 = 17,424 lb. Tons: 17,424 ÷ 2,000 = about 8.7 tons per acre.',
          after: 'Compare that to the rate in the plan. If it is far off, change the speed or the gate and test again.',
        },
      },
      { say: 'Keep the actual spread rate in the plan’s own units, so that the farmer, the adviser and an inspector are all reading the same figure.' },
      { say: 'Next, the limits. Plans set setbacks, which are distances from streams, wells, ditches and homes where manure must not be spread.' },
      {
        say: 'Setback distances differ by state and by whether the manure is injected or left on top. Look up your state’s own numbers.',
        board: {
          title: 'Rules a plan follows',
          lines: [
            'Setbacks from streams, wells, sinkholes and homes',
            'No spreading on frozen, snow-covered or saturated ground',
            'No spreading just before heavy rain in the forecast',
            'Records: date, field, rate, method, weather, who',
          ],
        },
      },
      {
        check: {
          ask: 'A manure plan lists a setback of 100 feet from a stream. The farmer spreads 60 feet from the bank because the field is small. What is wrong?',
          replies: ['Nothing, if the rate is correct', 'The spreading broke the setback, so the plan was not followed', 'Setbacks only apply to dry manure', 'The stream should be moved'],
          right: 1,
          why: 'A setback is a limit, not a suggestion. If a strip is too small to use within the rules, the plan leaves it out or uses another method.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does the manure plan start from the field’s phosphorus level and not from the crop’s nitrogen need?',
          look: ['phosphorus', 'build', 'runoff', 'nitrogen'],
          model: 'Manure has more P compared with N than a crop needs. If I spread to meet the N, P builds up and can wash into streams. So I check P first, set the rate by what the field can take, and fill any N gap from another source.',
        },
      },
      { pause: PAUSE },
      { say: 'A plan is a living document. You update it each year with new soil tests, new manure tests and the records of what was actually spread.' },
    ],
    recap: [
      'A written plan maps the farm and uses dated soil and manure tests to set a rate, source, time and place for each field.',
      'Check P first: manure carries more P than a crop removes, so the P test often limits the rate.',
      'Compare the manure made each year with the acres that can take it: gallons ÷ gallons per acre.',
      'Calibrate the spreader with pans, respect setbacks and weather rules, and keep application records.',
    ],
    words: [
      { term: 'nutrient management plan', means: 'a written plan setting rates, timing and placement of nutrients field by field' },
      { term: 'Practice 590', means: 'the USDA conservation standard that guides nutrient management plans' },
      { term: 'calibration', means: 'measuring what a spreader really applies, so the rate is known' },
      { term: 'setback', means: 'a required distance from a stream, well or home where spreading is not allowed' },
      { term: 'lagoon', means: 'a lined earthen basin where liquid manure is stored until it is spread' },
      { term: 'application record', means: 'a written log of what was spread, where, when, how much and under what weather' },
    ],
    homework: {
      deed: 'Do a pan test on any spreader, or work one from a given set of numbers',
      how: '1. Either work the numbers: 4 sq ft pans catching 1.2, 1.5, 1.3 and 1.6 lb. Or, if you have a lawn or garden spreader of your own (or a family member’s, with a yes), spread dry sand, not fertilizer, over three baking trays or a tarp of known area, and weigh what landed on a kitchen scale. 2. Find the average catch and the pounds per sq ft. 3. Convert: per acre in tons (× 43,560 ÷ 2,000), or for your own trays, pounds per 1,000 sq ft (× 1,000). 4. Write one sentence on whether the spread was even. 5. Sweep the sand back up and keep it out of drains.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'crop202-11',
    title: 'On the job: at the farm co-op, quotes, labels and safety',
    minutes: 13,
    goals: [
      'Read a fertilizer label and compare two quotes fairly',
      'Say what a safety data sheet tells a worker',
      'Name the main safety, storage and record rules around fertilizer',
    ],
    steps: [
      {
        say: 'This lesson takes you behind a farm co-op counter. A grower calls with a recommendation and wants a price. Quote it honestly and safely.',
        board: {
          title: 'CROP 202 · Lesson 11: At the co-op',
          lines: [
            'Reading a fertilizer label',
            'Comparing quotes by cost per nutrient',
            'Safety data sheets and handling',
            'Storage, spills and records',
          ],
        },
      },
      { say: 'Retail fertilizer staff do more than load trucks. They match products to a recommendation, explain choices, schedule applications and keep records.' },
      {
        say: 'Every bag and every bulk delivery comes with a label or a bill of lading. States require the grade and a guaranteed analysis.',
        board: {
          title: 'What a fertilizer label shows',
          lines: [
            'Brand and product name',
            'Grade: N-P₂O₅-K₂O, as percents by weight',
            'Guaranteed analysis: the minimum of each nutrient',
            'Net weight, and the maker or distributor',
          ],
        },
      },
      { say: 'State fertilizer regulators take samples and test them. A product below its guarantee can be penalized, which is why the label is a promise.' },
      {
        check: {
          ask: 'A 50 lb bag is labeled 18-46-0. How many pounds of P₂O₅ are in the bag?',
          replies: ['9 lb', '46 lb', '23 lb', '18 lb'],
          right: 2,
          why: '50 lb × 0.46 = 23 lb of P₂O₅. The 18 percent is the N, which gives 9 lb of N in the bag. Always match the number to its position in the grade.',
        },
      },
      { say: 'Now the quote. Two products can look alike. The honest comparison is cost per pound of the nutrient the client actually needs.' },
      {
        say: 'Here is a case where a product carries two nutrients. DAP gives P and some N, and the N has value. A fair quote counts it.',
        board: {
          title: 'Cost per lb of P₂O₅ from DAP (example prices)',
          lines: [
            'DAP 18-46-0 at $820 per ton',
            'N in a ton: 2,000 × 0.18 = 360 lb. Value at $0.50 = $180',
            'Left to pay for P: $820 − $180 = $640',
            'P₂O₅ in a ton: 920 lb. $640 ÷ 920 = $0.70 per lb',
          ],
        },
      },
      {
        solve: {
          title: 'Fair price of the phosphate',
          prompt: 'Example prices: DAP (18-46-0) is $820 a ton and the N in it is worth $0.50 per lb. What is the price per pound of P₂O₅ after crediting the N?',
          answer: 0.7,
          tolerance: 0.01,
          unit: 'dollars per lb P₂O₅',
          hints: [
            'Pounds of N in a ton: 2,000 × 0.18, times $0.50 gives the N value.',
            '360 lb × $0.50 = $180. Subtract from $820, then divide by 920 lb of P₂O₅.',
          ],
          solution: 'N in a ton = 360 lb, worth $180. P cost = $820 − $180 = $640. P₂O₅ per ton = 920 lb. $640 ÷ 920 = about $0.70 per lb.',
          after: 'Crediting the N is how you make the comparison with a straight phosphate product fair.',
        },
      },
      { say: 'Price is only part of it. Timing, equipment, who can spread it and whether it can be delivered when the field is ready all matter to the grower.' },
      {
        say: 'Safety next. Every product at a co-op has a safety data sheet, the SDS. It tells a worker what the product can do to them.',
        board: {
          title: 'The safety data sheet (SDS)',
          lines: [
            'Sixteen standard sections, same order for every product',
            'Hazards, first aid, fire, spills, handling, storage',
            'Kept where workers can reach it at any time',
            'Read it before handling a product for the first time',
          ],
        },
      },
      { say: 'Fertilizers are not harmless. Dry products make irritating dust, ammonia gas is dangerous, and some nitrate products need careful storage.' },
      { say: 'Anhydrous ammonia is a pressurized liquid, very cold when it escapes. Only trained workers handle it, with goggles, gloves and water at hand.' },
      {
        check: {
          ask: 'A new co-op worker is asked to move a product he has never handled. What is the first thing he should do?',
          replies: ['Move it quickly so the truck can leave', 'Read its safety data sheet and ask his supervisor about training', 'Ask the driver, who has seen it before', 'Check only the price on the invoice'],
          right: 1,
          why: 'The SDS lists hazards and protective gear. A worker reads it first and gets trained for anything he has not handled before.',
        },
      },
      { say: 'Storage rules keep a spill from becoming a stream problem. Products go on sealed floors, under cover, away from drains, fuel and other chemicals.' },
      { say: 'Records matter too. A co-op logs what was sold and to whom; an applicator logs date, field, product and rate. States may require specifics.' },
      {
        check: {
          ask: 'A fertilizer spill reaches a storm drain next to the co-op yard. What is the right response?',
          replies: ['Hose it down the drain to dilute it', 'Stop the source, contain the spill, and report as the plan and the law require', 'Wait until after lunch to see if it dries', 'Cover it with soil and say nothing'],
          right: 1,
          why: 'Washing it away spreads it into water. The plan names who contains, who calls the authorities, and who cleans up, and the law often sets a reporting time.',
        },
      },
      {
        note: {
          prompt: 'Write the three things you would say to a grower on the phone when quoting him a fertilizer: the price comparison, a safety point, and a timing point.',
          example: 'Cost per lb N for each product. Dry urea needs a spreader and calm weather. Delivery by April 20.',
        },
      },
      { pause: PAUSE },
      { say: 'A trusted counter person is worth more to a farm than a cheap price. Honest comparison, safe handling and good records build that trust.' },
    ],
    recap: [
      'A fertilizer label gives the grade, a guaranteed analysis, net weight and the maker. Pounds of nutrient = weight × grade.',
      'Compare quotes by cost per pound of the needed nutrient, crediting any N that comes with the P.',
      'Read the safety data sheet before handling any product; ammonia and dust need trained, protected workers.',
      'Store on sealed floors away from drains, contain spills, report as required, and keep records.',
    ],
    words: [
      { term: 'guaranteed analysis', means: 'the minimum percent of each nutrient a fertilizer label promises' },
      { term: 'safety data sheet', means: 'the standard sixteen-section document on a product’s hazards and safe handling (SDS)' },
      { term: 'retail', means: 'the co-op or dealer that sells fertilizer to farmers and often spreads it' },
      { term: 'containment', means: 'a sealed floor or wall that holds a spill so it cannot reach drains or soil' },
      { term: 'applicator record', means: 'a log of the date, field, product and rate of each application' },
    ],
    homework: {
      deed: 'Compare two real products with a label or a safety data sheet',
      how: '1. Find the label or online listing of two fertilizers (a lawn product and a garden product work well). 2. Write the grade, bag weight, price and the maker. 3. Calculate pounds of N and the price per pound of N. 4. Search "[product name] safety data sheet", open one, and write down three hazards and one first-aid step. 5. Save the page.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'crop202-12',
    title: 'On the job: does it pay? An on-farm strip trial',
    minutes: 13,
    goals: [
      'Design a fair strip trial of one fertilizer change',
      'Work out the average difference and the partial budget',
      'Report the result honestly to a farmer, noise and all',
    ],
    steps: [
      {
        say: 'A farmer asks, "Should I put 30 more pounds of N on all my corn?" The best answer is not an opinion. It is a test in his own field.',
        board: {
          title: 'CROP 202 · Lesson 12: Does it pay?',
          lines: [
            'Designing a strip trial',
            'Reading the yields',
            'The partial budget',
            'Reporting it honestly',
          ],
        },
      },
      { say: 'On-farm trials are how advisers settle questions that a university plot in another county cannot. The farmer’s own soil, hybrid and weather decide.' },
      {
        say: 'A fair trial changes one thing and keeps everything else the same. Here is a simple layout that advisers use.',
        board: {
          title: 'A fair strip trial',
          lines: [
            'One change only: base rate vs. base + 30 lb N',
            'Long strips, harvester-wide, side by side',
            'Repeat each treatment at least three times',
            'Same hybrid, planting date, soil, harvest weighing',
          ],
        },
      },
      { say: 'Replication matters because fields vary. One pair of strips might differ because one sits on better soil, not because of the fertilizer.' },
      { say: 'Alternate the strips: base, extra, base, extra, base, extra. That way no treatment always gets the best corner.' },
      {
        check: {
          ask: 'A farmer puts the extra-N strip on the good end of a field and the base strip on the poor end. Why is the result weak?',
          replies: ['Corn does not respond to N', 'The soil difference is mixed up with the N difference', 'Strips must always be short', 'The base strip is too large'],
          right: 1,
          why: 'If treatments sit on different soils, you cannot tell which caused the gap. Alternating and repeating the strips spreads the soil’s effect evenly.',
        },
      },
      { say: 'Keep the farmer’s normal practice everywhere else. The trial answers one question, so keep hybrid, herbicide and planting date the same.' },
      { say: 'At harvest, weigh each strip with a scale or yield monitor. Use the same method for each strip, and adjust all to the same moisture.' },
      {
        say: 'Here are three pairs. Subtract, then average the differences. Do not average everything at once and hide the pairs.',
        board: {
          title: 'Yields, bu/acre (example)',
          lines: [
            'Base:  201, 198, 205',
            'Extra: 209, 204, 210',
            'Differences: +8, +6, +5',
            'Average gain: (8 + 6 + 5) ÷ 3 = 6.3 bu/acre',
          ],
        },
      },
      {
        solve: {
          title: 'Average gain from a trial',
          prompt: 'Three pairs of strips: base 190, 188, 195 and extra 199, 193, 197 bu/acre. What is the average gain per acre from the extra N?',
          answer: 5.3,
          tolerance: 0.1,
          unit: 'bu per acre',
          hints: [
            'Subtract base from extra in each pair: 9, 5, 2.',
            '(9 + 5 + 2) ÷ 3.',
          ],
          solution: 'Differences: 199 − 190 = 9, 193 − 188 = 5, 197 − 195 = 2. Average = (9 + 5 + 2) ÷ 3 = 5.33, about 5.3 bu/acre.',
          after: 'Notice that the pairs ranged from 2 to 9. That spread is the field’s noise, and it matters when you report a result.',
        },
      },
      { say: 'A gain is not a profit. The extra bushels have to pay for the extra fertilizer. A partial budget counts only what changed.' },
      {
        say: 'Here is the whole calculation. Value of the extra bushels, minus the cost of the extra N, and nothing else.',
        board: {
          title: 'Partial budget (example prices)',
          lines: [
            'Extra N cost: 30 lb × $0.55 = $16.50 per acre',
            'Extra yield: 6 bu × $4.40 = $26.40 per acre',
            'Net: $26.40 − $16.50 = +$9.90 per acre',
            'Break-even: $16.50 ÷ $4.40 = 3.75 bu',
          ],
        },
      },
      {
        solve: {
          title: 'Net return of the extra N',
          prompt: 'Extra N costs $0.55 per lb and you added 30 lb. Corn sells for $4.40 per bushel and the extra N gained 6 bu/acre. What is the net return per acre, in dollars?',
          answer: 9.9,
          tolerance: 0.1,
          unit: 'dollars per acre',
          hints: [
            'Cost of the extra N: 30 × 0.55. Value of the gain: 6 × 4.40.',
            '$26.40 − $16.50.',
          ],
          solution: 'Cost = 30 × $0.55 = $16.50. Gain = 6 × $4.40 = $26.40. Net = $26.40 − $16.50 = $9.90 per acre.',
          after: 'At $2.50 corn, six bushels bring $15.00, less than the $16.50 N cost. Prices move the answer, so say which prices you used.',
        },
      },
      {
        check: {
          ask: 'Three pairs show gains of +2, +14 and −4 bu/acre. How should an honest adviser describe the result?',
          replies: ['Extra N added 6 bu: proven', 'The average is positive, but the pairs vary so much that the result is not clear', 'The extra N always loses yield', 'The strips were weighed wrongly'],
          right: 1,
          why: 'The average is +4, but the pairs run from −4 to +14. When the spread is bigger than the gain, the honest word is "unclear": say so and repeat the trial next year.',
        },
      },
      { say: 'Report the result in a page the farmer can read. Say what was tested, how, what happened, what it cost and what you are unsure about.' },
      {
        explain: {
          ask: 'In your own words: why do we repeat each treatment in several strips instead of using one pair?',
          look: ['field', 'varies', 'noise', 'repeat'],
          model: 'Fields vary from one spot to another, so one pair of strips could differ because of the soil and not the treatment. Several repeats spread that variation out, and the pairs show how much noise there is before I trust an average.',
        },
      },
      { pause: PAUSE },
      { say: 'A farmer who learns his own best N rate from a trial will use that number for years. That is the kind of result an adviser is proud of.' },
    ],
    recap: [
      'A fair strip trial changes one thing, uses long strips side by side, alternates and repeats them, and weighs yield the same way.',
      'Find each pair’s difference, then average the differences. The spread among pairs shows the field’s noise.',
      'A partial budget counts only what changed: value of extra bushels minus the extra input cost.',
      'Report plainly, name the prices used, and call an unclear result unclear.',
    ],
    words: [
      { term: 'strip trial', means: 'a side-by-side test of two treatments in long field-width strips' },
      { term: 'replication', means: 'repeating each treatment in several strips so field variation averages out' },
      { term: 'partial budget', means: 'a comparison counting only the income and costs that a change causes' },
      { term: 'break-even', means: 'the gain in yield that just pays for the extra cost' },
      { term: 'noise', means: 'random variation between strips that has nothing to do with the treatment' },
    ],
    homework: {
      deed: 'Design a trial, and do the budget math for it',
      how: '1. Pick a question about a crop, garden or lawn (for example, one fertilizer rate against another on two matching beds). 2. Draw a layout with at least three alternating pairs. 3. Write the one thing you change and everything you will keep the same. 4. Using made-up prices and gains, do a partial budget and the break-even. 5. Write a three-sentence report that names the prices and one thing you are unsure about.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'crop202-13',
    title: 'Your project: plan a fertility plan for real ground',
    minutes: 12,
    goals: [
      'Choose a patch of ground you may really work on, and measure it',
      'Plan where, how deep and how many soil samples to take',
      'Write the goal and timeline of your fertility project',
    ],
    steps: [
      {
        say: 'For the last four lessons you will do one real project. You will write a fertility plan for a patch of ground that is yours to work, and keep it.',
        board: {
          title: 'CROP 202 · Lesson 13: Plan your project',
          lines: [
            'The project: a one-page fertility plan for real ground',
            'Lesson 13: choose, measure, plan the sampling',
            'Lesson 14: take the sample and keep a log',
            'Lessons 15 and 16: work the numbers, finish, show it',
          ],
        },
      },
      { say: 'It is a real soil test and a real plan, scaled to something small. An adviser would do the same steps for a farm, only with more acres.' },
      {
        say: 'First, pick the patch. It should be a place where you will actually see what the plan does over a season.',
        board: {
          title: 'Pick your patch',
          lines: [
            'A garden bed, a lawn, a yard patch or a community plot',
            'Yours, or a place where someone has said yes',
            'Between about 100 and 1,000 square feet is plenty',
            'Somewhere you can go back to and look at all year',
          ],
        },
      },
      { say: 'Ask permission if the ground is not yours. A parent, landlord or garden coordinator should hear what you are doing, and a quick yes is easy to get.' },
      {
        check: {
          ask: 'Which patch is the best choice for your project?',
          replies: ['A neighbor’s yard you have not asked about', 'A strip of a school field you walk past', 'Your family’s vegetable bed, with your parents’ OK', 'A park flower bed owned by the city'],
          right: 2,
          why: 'A bed you may work on and can return to lets you test, plan and watch it over time. Digging in ground nobody agreed to is not a good start.',
        },
      },
      { say: 'Old city lots, ground by an old painted building, or soil near a busy road can hold lead. If that fits, ask the lab about a lead test.' },
      {
        say: 'Next, measure. Area in square feet is the number every later step uses, so write it down and sketch the patch with its sides.',
        board: {
          title: 'Measure and map',
          lines: [
            'Pace it or use a tape: length × width in feet',
            'Split odd shapes into rectangles and add them up',
            'Sketch it: sun, slope, a drain or hose, what grows now',
            'Mark any spot that looks different, wetter or poorer',
          ],
        },
      },
      {
        solve: {
          title: 'Measure an L-shaped bed',
          prompt: 'A garden is an L. One part is 20 feet by 12 feet. The other part is 8 feet by 6 feet. What is the total area in square feet?',
          answer: 288,
          unit: 'square feet',
          hints: [
            'Find the area of each rectangle: length × width.',
            '20 × 12 = 240 and 8 × 6 = 48. Add them.',
          ],
          solution: 'First part: 20 × 12 = 240 sq ft. Second part: 8 × 6 = 48 sq ft. Total = 240 + 48 = 288 sq ft.',
          after: 'Keep that number. The lime, compost and fertilizer amounts all scale from it.',
        },
      },
      { say: 'Make one small promise to yourself: you will not buy or spread anything until the test is back. The report decides, not the garden center shelf.' },
      { say: 'Then the history. A soil test says what is in the ground, but the story behind it helps you read it: what grew there, what was added, what went wrong.' },
      {
        say: 'Write the history on one page. Even short answers like "never fertilized" or "tomatoes every year" change how you read the report.',
        board: {
          title: 'History questions',
          lines: [
            'What has grown here in the last two or three years?',
            'Was anything added: lime, compost, manure, fertilizer?',
            'Any problem plants, bare spots or standing water?',
            'What do you want to grow next, and in what quantity?',
          ],
        },
      },
      { say: 'Now plan the sample. State and university labs take mail-in soil tests for a modest fee. A routine test gives pH, lime need, P, K and organic matter.' },
      { say: 'Sample gardens 6 to 8 inches deep and lawns 3 to 4. Take six or more cores across the area, mix them in a clean bucket, and send about a cup.' },
      {
        check: {
          ask: 'Your project patch has a vegetable bed and a lawn strip beside it. How many samples should you send?',
          replies: ['One mixed sample of both, to save the fee', 'Two: one for the bed and one for the lawn, each mixed from its own cores', 'One from the best-looking spot', 'None; a test is not needed for a small patch'],
          right: 1,
          why: 'The bed and the lawn have different crops, depths and histories. As with a farm field, each uniform area gets its own composite sample.',
        },
      },
      {
        note: {
          prompt: 'Write the goal of your project in two sentences: which patch, what you want to grow, and what you hope the plan will tell you.',
          example: 'Our 288 sq ft vegetable bed grows weak tomatoes. I want a soil test and a plan that says what to add and when.',
        },
      },
      { pause: PAUSE },
      { say: 'Today’s plan is the hardest part to skip. A sample taken without a plan wastes the lab fee, and a plan without a sample is just a guess.' },
    ],
    recap: [
      'Choose a patch you may work on and can return to, and get a yes if it is not yours.',
      'Measure the area in square feet by splitting odd shapes into rectangles, and sketch it with its history.',
      'Plan one composite sample per uniform area: six or more cores, 6 to 8 inches for a bed and 3 to 4 for a lawn.',
      'Write a two-sentence goal now. Take the sample next lesson, then work the numbers.',
    ],
    words: [
      { term: 'patch', means: 'the piece of ground your project will plan for' },
      { term: 'composite sample', means: 'many cores mixed into one sample that stands for an area' },
      { term: 'site history', means: 'what grew on the ground and what was added before the test' },
      { term: 'routine soil test', means: 'the standard lab package: pH, lime need, P, K and organic matter' },
    ],
    homework: {
      deed: 'Choose, measure and map your project patch',
      how: '1. Choose a garden bed, lawn or yard patch you may work on and get a yes if it is not yours. 2. Measure its sides and find the area in square feet. 3. Sketch it and write its history. You may also look up its address on Web Soil Survey to see the mapped soil type. 4. Find your state’s extension or university soil lab, and write down what it costs and how it wants a sample sent. 5. Write your two-sentence goal. Keep it all on one page.',
      link: 'https://websoilsurvey.nrcs.usda.gov',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'crop202-14',
    title: 'Your project: take the soil sample and keep a log',
    minutes: 13,
    goals: [
      'Take and label a soil sample the way a lab asks',
      'Do the feel test for texture and record what you see',
      'Write a site log entry a stranger could follow',
    ],
    steps: [
      {
        say: 'Today you do it. Your plan from last time says where and how many. This lesson is about doing the sampling well, and writing down what you saw.',
        board: {
          title: 'CROP 202 · Lesson 14: Take the sample',
          lines: [
            'Tools and timing',
            'Taking the cores',
            'The feel test for texture',
            'Bagging, labeling and the site log',
          ],
        },
      },
      { say: 'Sampling takes about twenty minutes. The test only ever tells the truth about what you send, so it pays to be careful and slow here.' },
      {
        say: 'Gather a few simple things. You can do all of this with a trowel or a spade, a clean plastic bucket and a lab bag or a clean plastic bag.',
        board: {
          title: 'What you need',
          lines: [
            'A trowel, spade or soil probe',
            'A clean plastic bucket (metal can add zinc)',
            'The lab’s bag or box, a marker, your site sketch',
            'Dry-ish soil: not frozen and not soaking wet',
          ],
        },
      },
      { say: 'Wash your tools and bucket with water first and do not touch the cores with a fertilizer-stained glove. Small contamination can skew a small sample.' },
      { say: 'Timing matters. Wait a few weeks after lime or fertilizer before sampling, or the test reads that product and not the soil.' },
      {
        lab: {
          title: 'Sampling a garden bed',
          at: 1,
          intro: 'Come over to the soil pit. Bram has a small bed set out like your project patch. Watch him take the sample, then try it yourself.',
          steps: [
            {
              do: 'Scrape away mulch and surface litter',
              see: 'Bram clears a spot with his hand so that only soil goes into the sample, without leaves, mulch or sod on top.',
            },
            {
              do: 'Push the trowel in 6 inches and lift a slice',
              see: 'He cuts a straight-sided slice, then trims it to a strip of even thickness top to bottom, and drops it in the bucket.',
            },
            {
              do: 'Choose where the six cores should come from',
              ask: 'Where should the cores be taken?',
              replies: ['Six spots in one corner, to save walking', 'Spots spread across the bed, skipping a spot where fertilizer spilled', 'Only the spots where plants look poor'],
              right: 1,
              why: 'Spread the cores across the whole bed so the mix stands for all of it. Skip odd spots like a spill, a compost pile or a dead patch, which are not typical.',
            },
            {
              do: 'Mix the cores and break up the lumps',
              see: 'Bram stirs the bucket with the trowel, crumbles clods, picks out stones and roots, and fills the lab’s bag to the line.',
            },
            {
              do: 'Do the feel test on a pinch of moist soil',
              ask: 'The soil forms a ribbon about 2 inches long before breaking. What does it say?',
              replies: ['It is mostly sandy', 'It has a lot of clay in it', 'It has too much organic matter'],
              right: 1,
              why: 'A long ribbon means clay. Sandy soil falls apart and will not ribbon at all. Texture explains how fast a bed drains and how it holds nutrients.',
            },
          ],
          record: 'In your own words: how will you choose your own six spots, and which one will you skip?',
          after: 'That is the whole method. A spoonful of well-taken soil tells you more than a bucket of guesses.',
        },
      },
      {
        say: 'Before you leave the patch, note what you cannot sample for. A soil test does not measure compaction, drainage or disease, so observe those too.',
        board: {
          title: 'What the test does not show',
          lines: [
            'Compaction: push a screwdriver in; where does it stop?',
            'Drainage: does water stand an hour after rain?',
            'Roots: dig one plant; are they white and branching?',
            'Pests and disease: leaf spots, chewing, wilting',
          ],
        },
      },
      { say: 'Label the bag at once: your name, the patch name, the date, and the crop you plan. A bag without a label is a mystery that wastes the fee.' },
      {
        check: {
          ask: 'Your patch got a dose of lawn fertilizer three days ago. When is the best time to sample?',
          replies: ['Today, since the soil is dry', 'Right after the next rain', 'A few weeks later, so the test reads the soil and not the fertilizer', 'Never; a test cannot work after fertilizer'],
          right: 2,
          why: 'Fresh fertilizer or lime sits in the top inch and can make the test read high. Waiting a few weeks lets it mix and gives a truer picture of the soil.',
        },
      },
      { say: 'Walk the patch once before you take any core. Notice where it is wetter, where it is poorer, and where something odd was done.' },
      { say: 'Next, the log. A site log is a short, dated note of what the ground looks like today. It lets you compare the plan with what really happened.' },
      {
        say: 'Write it so a stranger could follow it a year from now. Date, weather, what is planted, what you saw, and the cores you took.',
        board: {
          title: 'A site log entry',
          lines: [
            'Date, time, weather this week',
            'Patch name and size, what is planted or bare',
            'What you see: color, vigor, weeds, wet or dry spots',
            'What you did: how many cores, how deep, where from',
          ],
        },
      },
      { say: 'Add two photos: the whole patch, and a close-up of your sampled soil in your hand. Photos make a log far more convincing, and they help you remember.' },
      {
        check: {
          ask: 'Which log line is the most useful a year from now?',
          replies: ['Looked fine', 'Sampled the bed', 'Sampled 6 cores, 6 in. deep, across a 288 sq ft bed on May 3; leaves pale, low corner wet', 'Dirt is brown'],
          right: 2,
          why: 'It says when, how, how deep and where, and describes what was seen. A vague note cannot be compared with anything next season.',
        },
      },
      {
        code: {
          title: 'Write today’s site log',
          kind: 'write',
          prompt: 'Write a site log entry for your patch, real or imagined. Give the date, the patch and its size, what you saw, and how you took the sample.',
          starter: 'Site log\n\n',
          tests: [
            { name: 'Between 60 and 140 words', words: [60, 140] },
            { name: 'Gives a date', uses: '\\b(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*\\.? \\d{1,2}|\\d{1,2}/\\d{1,2}', flags: 'i' },
            { name: 'States the area or size', uses: '(sq\\.? ?ft|square feet|square foot|feet by|ft by|\\d+ ?x ?\\d+)', flags: 'i' },
            { name: 'Says how many cores or samples', uses: '\\b(core|cores|sample|samples|scoops)\\b', flags: 'i' },
            { name: 'Describes what you saw', uses: '\\b(color|colour|leaves|weeds|wet|dry|dark|pale|green|yellow|crumbly|hard)\\b', flags: 'i' },
          ],
          hints: [
            'Start with the date and the patch name and size.',
            'Describe what you see in plain words: color of leaves, wet or dry spots, weeds.',
            'End with what you did: how many cores, how deep, where from, and where you sent it.',
          ],
          solution: 'Site log, May 3. Back bed, 288 sq ft, with tomatoes planted last week. It rained twice this week. The leaves on the left side are a little pale and the low corner stays wet, with a few weeds. The soil is dark and crumbly and makes a short ribbon between my fingers. I took 8 cores, each 6 inches deep, spread across the bed and skipping the low corner. I mixed them in a plastic bucket, bagged about a cup and will mail it to the state lab.',
          review: 'Look for a date, size, specific observations and a clear account of how the sample was taken.',
          after: 'Good. That entry is the start of a record you can still use next year.',
        },
      },
      {
        note: {
          prompt: 'Write what you saw on your patch that the soil test cannot tell you, in your own words.',
          example: 'Water stands in the low corner and the soil is hard under the top inch.',
        },
      },
      { pause: PAUSE },
      { say: 'Air-dry a wet sample on clean paper, with no oven, then mail it. Results take a week or two, so start your log.' },
    ],
    recap: [
      'Use a clean plastic bucket and a trowel or probe. Sample soil that is neither frozen nor soaking, and not right after fertilizer or lime.',
      'Take at least six cores spread across the area, skip odd spots, mix, crumble, and fill the bag to the line.',
      'A pinch of moist soil forming a long ribbon means clay; sandy soil will not ribbon.',
      'Label the bag, then write a dated log with size, observations and exactly what you did, with photos.',
    ],
    words: [
      { term: 'core', means: 'one small slice or plug of soil taken for a sample' },
      { term: 'feel test', means: 'squeezing moist soil to judge its texture by the ribbon it makes' },
      { term: 'site log', means: 'a dated written record of what a patch looks like and what was done to it' },
      { term: 'mulch', means: 'a layer of straw, leaves or wood chips over the soil, cleared before sampling' },
    ],
    homework: {
      deed: 'Take your soil sample, mail it and write the log',
      how: '1. Check your lab’s instructions and fee first. 2. Take at least six cores from your patch, spread out, skipping odd spots, and mix them in a clean plastic bucket. 3. Fill the lab bag, label it and mail it. 4. Do the feel test and write what the ribbon tells you. 5. Write a dated site log and take two photos. Keep the lab’s order number or receipt.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'crop202-15',
    title: 'Your project: read the report and build the plan',
    minutes: 14,
    goals: [
      'Turn a lab report into amounts for your own square footage',
      'Check the plan against the 4Rs and against a second source',
      'Find your own mistakes before someone else does',
    ],
    steps: [
      {
        say: 'Your report is in, or use the sample report from lesson five. Now the math: the lab’s numbers become amounts you can really measure out.',
        board: {
          title: 'CROP 202 · Lesson 15: Build the plan',
          lines: [
            'Read the report and its goals',
            'Per acre to per 1,000 square feet',
            'Check against the 4Rs',
            'Get a second pair of eyes',
          ],
        },
      },
      { say: 'Start with the report’s own words. Read the pH, its goal for your crop, the lime note, and the P and K ratings, in that order, before doing any math.' },
      { say: 'Lab recommendations for gardens are often given per 1,000 square feet or per 100. Some are per acre. Check the unit before you do anything else.' },
      {
        say: 'If the unit is per acre, convert it. One ton per acre is about 46 pounds per 1,000 square feet.',
        board: {
          title: 'Convert to your patch',
          lines: [
            '1 acre = 43,560 sq ft',
            'lb per acre ÷ 43.56 = lb per 1,000 sq ft',
            '1 ton per acre = 2,000 ÷ 43.56 ≈ 46 lb per 1,000 sq ft',
            'Then × (your sq ft ÷ 1,000) for your patch',
          ],
        },
      },
      {
        solve: {
          title: 'Lime for a lawn',
          prompt: 'A report says to apply 2 tons of lime per acre. How many pounds is that per 1,000 square feet? Use 43,560 sq ft per acre, and round to the nearest pound.',
          answer: 92,
          tolerance: 1,
          unit: 'lb per 1,000 sq ft',
          hints: [
            '2 tons is 4,000 pounds per acre.',
            '4,000 ÷ 43.56.',
          ],
          solution: '2 tons = 4,000 lb per acre. 4,000 ÷ 43.56 = about 91.8, so about 92 lb of lime per 1,000 square feet.',
          after: 'Many extension services cap one lime pass near 50 lb per 1,000 sq ft, so split a big rate over seasons. Follow your lab.',
        },
      },
      {
        say: 'Now a fertilizer example. The lab asks for 1 pound of N per 1,000 square feet. You have 10-10-10 and a bed that is 4 feet by 8 feet.',
        board: {
          title: 'Worked example: a 4 × 8 bed',
          lines: [
            'Bed area: 4 × 8 = 32 sq ft',
            '1 lb N ÷ 0.10 = 10 lb of 10-10-10 per 1,000 sq ft',
            'For 32 sq ft: 10 × (32 ÷ 1,000) = 0.32 lb',
            '0.32 lb × 16 oz = about 5 oz of fertilizer',
          ],
        },
      },
      {
        solve: {
          title: 'Fertilizer for a bed, in ounces',
          prompt: 'A bed is 5 feet by 8 feet and needs 1 lb of N per 1,000 sq ft. Using 10-10-10, about how many ounces of fertilizer does the bed need?',
          answer: 6.4,
          tolerance: 0.2,
          unit: 'ounces',
          hints: [
            'Area is 40 sq ft. Product per 1,000 sq ft is 1 ÷ 0.10 = 10 lb.',
            '10 lb × (40 ÷ 1,000) = 0.4 lb. Multiply by 16 ounces.',
          ],
          solution: 'Area = 5 × 8 = 40 sq ft. Product = 10 lb × 40 ÷ 1,000 = 0.4 lb = 6.4 oz of 10-10-10.',
          after: 'Use a kitchen scale and a marked cup. A guess by the handful can be off by half.',
        },
      },
      { say: 'Get the amounts onto a measuring tool you own: a kitchen scale for dry products, or a labeled scoop that you have weighed once.' },
      { say: 'Compost needs care, too. It is a fine soil builder, but it carries P and salts. Heavy yearly compost on a high-P bed can push P still higher.' },
      {
        check: {
          ask: 'Your report rates P Very High. The plan adds a thick layer of compost every spring. What is the best change?',
          replies: ['Add more compost, since compost is natural', 'Use P-free N sources and limit compost, since P is already high', 'Add fertilizer P to balance the compost', 'Skip the soil test next year'],
          right: 1,
          why: 'Compost carries P, and extra P on a Very High bed brings no gain and risks runoff. Feed N from a P-free source and go lighter on compost.',
        },
      },
      {
        say: 'Run your plan through the 4Rs, the same as a farm plan. A small bed can still send fertilizer down the street and into a storm drain.',
        board: {
          title: 'The 4Rs for a small patch',
          lines: [
            'SOURCE: the nutrient your test says is short',
            'RATE: measured by scale or cup, not by handful',
            'TIME: when plants grow, never before heavy rain',
            'PLACE: on the soil; sweep spills off paving',
          ],
        },
      },
      {
        check: {
          ask: 'A gardener spills fertilizer on the driveway after spreading. What is the right move?',
          replies: ['Hose it toward the street drain', 'Sweep it up and put it on the garden bed', 'Leave it for the rain to dissolve', 'Cover it with mulch'],
          right: 1,
          why: 'Fertilizer on a hard surface washes straight to a storm drain and then to a stream. Sweeping it back onto the soil keeps it with the plants that can use it.',
        },
      },
      { say: 'Now check your own work. Look up your state’s extension advice for your crop and lawn, and compare its numbers with the plan you just made.' },
      { say: 'Write the plan in the order you would do it: lime first and well ahead, then the nutrient the test says is short, then the retest.' },
      { say: 'If your numbers differ, find out why. Maybe the unit differs, or the crop does. A difference you cannot explain is the one to chase.' },
      {
        explain: {
          ask: 'In your own words: how will you check that your plan’s amounts are correct before you spread anything?',
          look: ['unit', 'extension', 'scale', 'person'],
          model: 'I will check the units on the report, redo the math in a different order, compare it with my state’s extension advice for my crop, and ask someone like a master gardener or my county extension office to look it over before I spread any product.',
        },
      },
      { pause: PAUSE },
      { say: 'Offer your plan to a real person, such as a master gardener, an extension office or a teacher. A fresh reader will catch something you cannot see.' },
    ],
    recap: [
      'Read the pH, goal, lime note and P and K ratings first, and check whether the recommendation is per acre or per 1,000 sq ft.',
      'Per acre ÷ 43.56 gives per 1,000 sq ft; one ton per acre is about 46 lb per 1,000 sq ft. Scale to your own square feet.',
      'A product’s pounds = nutrient ÷ grade; weigh amounts and keep P-heavy compost light on high-P beds.',
      'Check the plan against the 4Rs, against your state’s extension advice, and with another person.',
    ],
    words: [
      { term: 'per 1,000 square feet', means: 'the common unit for lawn and garden rates, found by dividing a per-acre rate by 43.56' },
      { term: 'amendment', means: 'anything added to soil to improve it, such as lime, sulfur or compost' },
      { term: 'second source', means: 'an independent reference, such as extension advice, used to check a plan' },
      { term: 'storm drain', means: 'a street drain that carries rainwater, and anything in it, to a stream' },
    ],
    homework: {
      deed: 'Build your rate sheet from your lab report and have it checked',
      how: '1. Open your lab report, or use a sample one if yours has not come. 2. Write the pH, its goal, the lime note, and P and K ratings. 3. Convert every rate to your patch’s square feet and to ounces or cups. 4. Compare with your state’s extension advice for your crop and note any difference. 5. Show the page to one person with experience, such as a master gardener or your county extension office, and write down what they say.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'crop202-16',
    title: 'Your project: finish it, show it and name the skill',
    minutes: 13,
    goals: [
      'Assemble a one-page fertility plan with its log and next steps',
      'Describe the project on a résumé and in a portfolio in honest words',
      'Tell it in one minute and know what to learn next',
    ],
    steps: [
      {
        say: 'This is the last lesson of the project. You have a sample, a log, a report and a rate sheet. Now you put it together and learn how to show it.',
        board: {
          title: 'CROP 202 · Lesson 16: Finish and show',
          lines: [
            'Assemble the one-page plan',
            'Put it on a résumé and in a portfolio',
            'Say it in a minute at an interview',
            'What to learn next',
          ],
        },
      },
      { say: 'Farms, landscapers, conservation districts and garden centers hire people who can read a soil test and explain a plan. This project shows you can.' },
      {
        say: 'Build a single page that someone could pick up and follow. Keep it short. One clear page beats five confusing ones.',
        board: {
          title: 'The one-page plan',
          lines: [
            'Patch: name, size, crop, date sampled, lab used',
            'Results: pH, P and K ratings, organic matter',
            'Plan: lime, nutrient amounts, timing, for your sq ft',
            'Water care: the 4Rs, and when to retest',
          ],
        },
      },
      { say: 'Attach the log and your photos on a second sheet, and keep the lab report itself. A plan with its evidence stapled behind is much more convincing.' },
      {
        check: {
          ask: 'Which item belongs on the one-page plan, not buried in an attachment?',
          replies: ['Every photo you took', 'The amounts, timing and retest date for the patch', 'The lab’s billing address', 'A list of every nutrient in the periodic table'],
          right: 1,
          why: 'The reader wants to know what to add, how much, when, and when to check again. Supporting details go behind the page, where they can be found if needed.',
        },
      },
      { say: 'Now name the skill. A résumé line should say what you did, what you used, and what came of it, in about one line, with no big claims.' },
      {
        say: 'Compare these two lines. The second is the one an employer can believe, because every part of it can be checked.',
        board: {
          title: 'Weak and strong résumé lines',
          lines: [
            'Weak: Expert in soil fertility and crop nutrition',
            'Strong: Sampled a 288 sq ft garden, read the lab report,',
            'and wrote a rate plan using the 4Rs, checked by an',
            'extension adviser',
          ],
        },
      },
      {
        code: {
          title: 'Write your résumé or portfolio summary',
          kind: 'write',
          prompt: 'Write two or three sentences that describe your project for a résumé or portfolio. Say what you did, the size of the patch or a number from the plan, and what you learned.',
          starter: '',
          tests: [
            { name: 'Between 35 and 90 words', words: [35, 90] },
            { name: 'Between 2 and 4 sentences', sentences: [2, 4] },
            { name: 'Includes a number', uses: '\\d' },
            { name: 'Names the soil test or plan', uses: 'soil test|lab report|fertility plan|nutrient plan|soil sample', flags: 'i' },
            { name: 'Makes no inflated claims', lacks: '\\b(expert|guru|world-class|perfect|best in)\\b', flags: 'i' },
          ],
          hints: [
            'Start with a verb: sampled, measured, planned, tested.',
            'Put in one real number, such as the patch’s square feet or the lime rate.',
            'Finish with one honest sentence about what you learned or would do differently.',
          ],
          solution: 'Sampled a 288 sq ft garden bed and sent the soil to a state lab for a routine test. Read the report and wrote a one-page fertility plan with lime and nutrient amounts converted to my own square footage, using the 4Rs. I had the plan checked by a county extension adviser and learned to confirm units before doing any math.',
          review: 'Look for plain action verbs, a real number, the soil test or plan named and no inflated claims.',
          after: 'That is a line an employer can check, and one you can truthfully say aloud.',
        },
      },
      { say: 'Put the plan, the log and your summary in a folder on your computer or in a binder. Add to it each season, and it grows into a real portfolio.' },
      { say: 'An interviewer often says, "Tell me about a project." Use a short story: the problem, what you did, the result, and what you would change.' },
      {
        say: 'Practice it out loud. A one-minute version is about 150 words, and it should end on something you learned.',
        board: {
          title: 'The one-minute story',
          lines: [
            'Problem: what I wanted to know about the soil',
            'Action: how I sampled and read the report',
            'Result: the plan and what a second reader said',
            'Lesson: what I would do differently next time',
          ],
        },
      },
      {
        check: {
          ask: 'An interviewer asks, "What would you change about your project?" Which answer is best?',
          replies: ['Nothing, it was perfect', 'I would sample two areas separately and retest next spring to see what changed', 'I would have skipped the soil test', 'I do not remember'],
          right: 1,
          why: 'A specific improvement shows that you learned from the project. Claiming perfection sounds unreal, and a vague answer shows nothing.',
        },
      },
      { say: 'Finally, what next. Retest in a year or two and keep the log, since the second test shows whether your plan worked. That is the real result.' },
      { say: 'To go further, take CROP 301 on pests, look up the Certified Crop Adviser path, and ask your county extension office about master gardener programs.' },
      {
        explain: {
          ask: 'In your own words: what is the single most important thing your project taught you about fertilizer decisions?',
          look: ['test', 'measure', 'plan', 'water'],
          model: 'A fertilizer decision should start with a soil test and a measured area, not a guess. The numbers turn into amounts you can weigh out, the 4Rs keep nutrients out of the water, and a retest shows whether the plan worked.',
        },
      },
      { pause: PAUSE },
      { say: 'You started this class not knowing what N, P and K did. You can now take a field from sample to plan. Show it to someone, and keep it.' },
    ],
    recap: [
      'Finish with one page: patch, results, amounts and timing for your square feet, the 4Rs and a retest date. Keep the log, photos and report behind it.',
      'A résumé line states what you did, what you used and a real number, with no inflated claims.',
      'Tell the project as a one-minute story: problem, action, result and what you would change.',
      'Retest in a year or two. The second test is how you learn whether the plan worked.',
    ],
    words: [
      { term: 'portfolio', means: 'a folder of your finished work that you can show to an employer or a teacher' },
      { term: 'résumé line', means: 'one short sentence describing something you did, what you used and a result' },
      { term: 'retest', means: 'a second soil test, taken later, to see what the plan changed' },
      { term: 'Certified Crop Adviser', means: 'a credential for crop advisers, earned by an exam and experience' },
    ],
    homework: {
      deed: 'Finish your one-page plan and show it to one person',
      how: '1. Put your plan on one page: patch, results, amounts and timing, the 4Rs and a retest date. 2. Staple the log, photos and lab report behind it. 3. Write your two or three sentence résumé summary. 4. Practice the one-minute story out loud, then tell it to one real person and ask what was unclear. 5. Save everything in a folder named for the project and set a calendar reminder to retest.',
      link: 'https://www.certifiedcropadviser.org',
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
  {
    ask: 'The lab recommends 2.5 tons per acre of pure (100%) lime. The dealer’s lime is rated 80% effective. About how many tons per acre of the dealer’s lime?',
    replies: ['3.1 tons', '2.0 tons', '2.5 tons', '5.0 tons'],
    right: 0,
    why: 'A weaker lime does less work per ton, so divide the lab rate by the rating: 2.5 ÷ 0.80 ≈ 3.1 tons. Multiplying by 0.80 would give 2.0, and too little lime.',
  },
  {
    ask: 'Soybeans are expected to yield 50 bu/acre and remove 1.2 lb K₂O per bushel. The lab recommends 90 lb K₂O per acre. How much of that is build-up?',
    replies: ['60 lb', '90 lb', '30 lb', '0 lb'],
    right: 2,
    why: 'Removal is 50 × 1.2 = 60 lb. Build-up is the recommendation minus removal: 90 − 60 = 30 lb K₂O per acre, the part meant to raise a low test.',
  },
  {
    ask: 'Why does an adviser sample a good area and a bad area of a field side by side for a tissue test?',
    replies: ['The lab charges less for two samples', 'The difference between them shows which nutrient is short', 'Healthy plants cannot be tested alone', 'Bad areas always have disease'],
    right: 1,
    why: 'Comparing a healthy plant with a sick one, same leaf and same stage, shows which nutrient levels differ. A single sample has nothing to compare against.',
  },
  {
    ask: 'Corn after soybeans: base rate 160 lb N, manure credit 60 lb N. How many pounds of urea (46-0-0) per acre cover the rest?',
    replies: ['100 lb', '60 lb', '348 lb', '217 lb'],
    right: 3,
    why: 'Credits first: 160 − 60 = 100 lb N still needed. Then divide by the grade: 100 ÷ 0.46 ≈ 217 lb of urea. Skipping the credit gives 348 lb.',
  },
  {
    ask: 'Pans of 4 sq ft each caught an average of 1.0 lb of dry manure. About how many tons per acre is the spreader applying? (An acre is 43,560 sq ft.)',
    replies: ['2.7 tons', '10.9 tons', '5.4 tons', '21.8 tons'],
    right: 2,
    why: '1.0 ÷ 4 = 0.25 lb per sq ft. Times 43,560 is 10,890 lb per acre, and dividing by 2,000 gives about 5.4 tons. Skipping the pan area gives 21.8.',
  },
  {
    ask: 'Why does a manure plan check a field’s phosphorus test before it sets the manure rate?',
    replies: ['Manure carries more P compared with N than crops use, so P builds up and can wash off', 'Manure has no nitrogen in it', 'Phosphorus makes manure smell', 'Crops cannot use manure N'],
    right: 0,
    why: 'Spreading to meet the crop’s N need over-applies P. Checking P first sets the limit, with any N shortfall filled from another source.',
  },
  {
    ask: 'A new co-op worker must move a product he has never handled. What should he do first?',
    replies: ['Ask the driver whether it is safe', 'Move it fast so the truck can leave', 'Check the price on the invoice', 'Read its safety data sheet and get trained for it'],
    right: 3,
    why: 'The SDS lists the hazards, protective gear and first aid for the product. A worker reads it first and gets trained before handling anything new.',
  },
  {
    ask: 'Extra N costs $16.50 per acre and corn sells for $4.40 per bushel. About how many extra bushels per acre does it take just to break even?',
    replies: ['16.5 bu', '3.75 bu', '7.5 bu', '26.4 bu'],
    right: 1,
    why: 'Break-even is cost ÷ price: 16.50 ÷ 4.40 = 3.75 bu. Any yield gain above that pays for the extra N, which is why a partial budget counts only what changed.',
  },
  {
    ask: 'A garden bed is 200 sq ft and needs 1 lb of N per 1,000 sq ft. You use 10-10-10. About how many pounds of fertilizer for the bed?',
    replies: ['0.2 lb', '1 lb', '2 lb', '10 lb'],
    right: 2,
    why: '10-10-10 is 10% N, so 1 lb of N needs 10 lb of product per 1,000 sq ft. For 200 sq ft that is 10 × 0.2 = 2 lb.',
  },
  {
    ask: 'Your project patch has a vegetable bed and a lawn strip beside it. How many soil samples should you send?',
    replies: ['Two: one mixed from each area’s own cores', 'One mixed sample of both', 'One from the best-looking spot', 'None, because the patch is small'],
    right: 0,
    why: 'The bed and the lawn differ in crop, depth and history, so each uniform area gets its own composite sample, as with separate areas of a farm field.',
  },
];
