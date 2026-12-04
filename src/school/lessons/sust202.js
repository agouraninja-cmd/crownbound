// SUST 202 — Organic & Regenerative Production. Professor Lucia Valdivieso, the Potting
// Gallery (the Glasshouse, Greenmantle). What organic certification requires; regenerative
// practices (no-till, cover crops, grazing); composting and building fertility; yields, costs
// and trade-offs compared. Its stations: 0 the demonstration table (the mock inspection, the
// rainfall trays), 1 the grafting bench (not used), 2 the mist bed (Finn: the hot compost
// bin). The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'sust202-1',
    title: 'What organic certification requires',
    minutes: 13,
    goals: [
      'List the main rules a farm follows to be certified organic in the U.S.',
      'Explain how certification works: plan, records, inspection',
      'Read an organic label and tell which wording it earns',
    ],
    steps: [
      {
        say: "Welcome back. 'Organic' on a label is not a feeling. In the U.S. it is a legal term, and a farm has to earn it. Let us look at what that takes.",
        board: {
          title: 'SUST 202 · Lesson 1: Organic certification',
          lines: [
            'What the word legally means',
            'The core rules for crops and animals',
            'Plans, records and inspection',
            'Reading a label',
          ],
        },
      },
      { say: 'The USDA National Organic Program sets the rules, under a 1990 law. Certification judges how food was grown, not how it tastes or how healthy it is.' },
      {
        say: 'These are the core rules for a crop farm. A certifier checks every one.',
        board: {
          title: 'Core rules for organic crops',
          lines: [
            'No synthetic pesticides or fertilizers, except listed ones',
            'No GMO seed, no sewage sludge, no irradiation',
            'Land free of banned inputs for 36 months before harvest',
            'Build fertility with rotation, cover crops, compost',
            'Keep a buffer from neighbors\' sprays',
          ],
        },
      },
      { say: "Organic does not mean no pesticides. Natural ones like spinosad and pyrethrin are allowed, and a few listed synthetics, like copper sprays." },
      { say: "They are a last resort, after prevention and gentle controls." },
      {
        check: {
          ask: 'A farmer stops all banned inputs on a field on June 1, 2026. When is the earliest harvest from it that can be sold as organic?',
          replies: ['June 2027', 'June 2029', 'The next season'],
          right: 1,
          why: 'The land must be free of prohibited substances for 36 months before harvest. June 2026 plus three years is June 2029. This is called the transition period.',
        },
      },
      { say: "Animals have rules too." },
      { say: "Organic livestock get organic feed and outdoor access, and no hormones or antibiotics. A sick animal treated with them loses organic status." },
      {
        say: 'How does anyone know a farm follows the rules? It is paperwork and inspection.',
        board: {
          title: 'How a farm is certified',
          lines: [
            'Write an organic system plan: fields, inputs, practices',
            'Apply to a USDA-accredited certifier and pay its fees',
            'Keep records: seed, inputs, harvests, sales',
            'Annual on-site inspection, sometimes unannounced',
            '$5,000 or less a year in organic sales: exempt, but no seal',
          ],
        },
      },
      {
        lab: {
          title: 'A mock inspection',
          at: 0,
          intro: 'Come to the demonstration table. Marisol set up a model farm file and a clipboard. You are the inspector today.',
          steps: [
            { do: 'Walk the model barn with the checklist', see: 'On a shelf sits a half-empty bag of urea, 46-0-0. Urea is a synthetic nitrogen fertilizer, and it is not permitted on certified organic land.' },
            { do: 'Decide what to write on the report', ask: 'What do you note about the urea bag?', replies: ['Nothing; bags on shelves are not a rule', 'Flag it and ask for proof it was never put on organic fields', 'Cancel the certificate on the spot'], right: 1, why: 'A bag alone is not a violation, but it must be explained. The farmer has to show it is kept away from organic fields, and the records should back that up.' },
            { do: 'Read the manure record for a lettuce bed', ask: 'Raw manure went on the bed Sept 1 and lettuce was cut Oct 15. Is that allowed?', replies: ['Yes, any time before harvest', 'No: lettuce touches soil, so raw manure needs 120 days', 'No: raw manure is banned outright'], right: 1, why: 'Raw manure is allowed, but needs 90 days before harvest when the edible part does not touch soil and 120 days when it does. Sept 1 to Oct 15 is only 44 days.' },
            { do: 'Check the field map along the road fence', see: 'A conventional neighbor\'s field shares the fence, and there is no buffer strip. Certifiers require a buffer or other barrier so spray drift does not land on organic crops.' },
          ],
          record: 'In your own words: why does the organic label rest on records and inspections instead of on testing the food at the store?',
          after: 'Organic is a process claim. That is why the paper trail matters as much as the field.',
        },
      },
      {
        say: 'Now labels. Wording on a package is controlled, and each phrase has a minimum, measured by weight with water and salt left out.',
        board: {
          title: 'Organic labels (by weight, water and salt excluded)',
          lines: [
            '100% organic: every ingredient organic. USDA seal allowed',
            'Organic: at least 95% organic. USDA seal allowed',
            'Made with organic [ingredient]: at least 70%. No seal',
            'Under 70%: organic ingredients only in the list',
          ],
        },
      },
      {
        solve: {
          title: 'What percent organic?',
          prompt: 'A cereal weighs 400 g, not counting water and salt. Of that, 372 g is organic ingredients. What percent organic is it? The rule rounds down to a whole number.',
          answer: 93,
          unit: 'percent',
          hints: [
            'Percent organic = organic weight ÷ total weight × 100.',
            '372 ÷ 400 = 0.93.',
            'Now compare it to the 95% and 70% cutoffs on the board.',
          ],
          solution: '372 ÷ 400 = 0.93, so 93%. That is under 95, so it cannot say "organic" or carry the seal, but it is over 70, so it may say "made with organic" and name the ingredients.',
          after: 'Two points short of the seal. The line is hard: the rule rounds down, so 94.9 percent counts as 94.',
        },
      },
      {
        check: {
          ask: 'A granola bar is 85% organic by weight. How may it describe itself?',
          replies: ['"Organic" with the USDA seal', '"Made with organic oats," with no USDA seal', 'It may not mention organic at all'],
          right: 1,
          why: 'At least 70% but under 95% earns "made with organic" wording. The seal is only for 95% and above.',
        },
      },
      { say: "And what organic is not. It is not a promise of pesticide-free food. It is not a nutrition claim, and it does not mean local or small." },
      { say: "It is a promise about how the farm worked." },
      { say: "Small sellers can skip certification at $5,000 or less a year in organic sales. They must still follow the rules, but cannot use the seal." },
      { say: "Ask them about their methods." },
      {
        explain: {
          ask: 'A shopper asks you what the word organic really guarantees. Answer in your own words: name two rules and one thing it does not promise.',
          look: ['synthetic', 'GMO', 'inspection', 'records', 'pesticide', 'nutrition', '36 months'],
          model: 'It guarantees the farm followed a set of rules: no synthetic fertilizers or GMO seed, and an annual inspection. It does not promise zero pesticides, because some natural ones are allowed.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Organic is a legal U.S. term under the National Organic Program, judging how food was grown, not its taste or nutrition.',
      'Core rules: no synthetic pesticides or fertilizers (except listed ones), no GMOs, 36 months free of banned inputs, and buffers.',
      'Certification means a system plan, records, a certifier and an annual inspection; very small sellers are exempt but cannot use the seal.',
      'Labels: 100% organic and organic (95%+) may use the seal; made with organic needs 70%.',
    ],
    words: [
      { term: 'National Organic Program', means: 'The USDA program that sets and enforces the U.S. organic rules' },
      { term: 'certifier', means: 'A USDA-accredited agency that inspects farms and approves them' },
      { term: 'organic system plan', means: 'The written plan of a farm\'s fields, inputs and practices' },
      { term: 'transition period', means: 'The 36 months land must be free of banned inputs before the harvest' },
      { term: 'buffer zone', means: 'A strip that keeps neighbors\' sprays off organic crops' },
    ],
    homework: {
      deed: 'Sort five products by their organic label wording',
      how: 'In a store or on a website, find five food products that say organic in some way. For each one, write the exact wording (100% organic, organic, made with organic…, or only in the ingredient list) and whether the USDA seal is shown. Then look up one certified farm near you in the USDA Organic Integrity Database.',
      link: 'https://organic.ams.usda.gov/integrity',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'sust202-2',
    title: 'Regenerative practices: no-till, cover crops, grazing',
    minutes: 14,
    goals: [
      'Explain what no-till, cover crops and rotational grazing each do for the soil',
      'Choose a cover crop for a goal',
      'Work out how many paddocks a grazing plan needs',
    ],
    steps: [
      {
        say: "Organic is about what you leave out. Regenerative farming is about what you build. The aim is to leave the soil in better shape than you found it.",
        board: {
          title: 'SUST 202 · Lesson 2: Regenerative practices',
          lines: [
            'The soil health principles',
            'No-till and cover crops',
            'Rotational grazing',
            'Paddock math',
          ],
        },
      },
      { say: 'One honest note. In the U.S. there is no single legal definition of regenerative. Private labels exist, so always ask which practices the farm uses.' },
      {
        say: 'Most regenerative farmers follow the same short list of principles. Each one protects the soil or feeds it.',
        board: {
          title: 'Soil health principles',
          lines: [
            'Disturb the soil as little as you can',
            'Keep the soil covered',
            'Keep living roots in the ground as long as possible',
            'Grow many kinds of plants',
            'Bring livestock back into the system',
          ],
        },
      },
      { say: 'No-till is the first. A special planter or drill cuts a slot through last year\'s residue and drops the seed in. The soil is not plowed or turned.' },
      { say: 'The gains: less erosion, more moisture kept, less fuel, and organic matter left in place. The catch: weeds. They need another plan.' },
      {
        check: {
          ask: 'A farm switches to no-till. Which is a real trade-off?',
          replies: ['Less erosion, but weeds need another plan such as cover-crop mulch or herbicide', 'More erosion and more fuel use', 'Seeds can no longer be planted'],
          right: 0,
          why: 'Not turning the soil protects it, but tillage was also a weed control. Without it, farmers use mulches, rolled cover crops, or herbicides, depending on whether they are organic.',
        },
      },
      {
        lab: {
          title: 'Rain on two trays',
          at: 0,
          intro: 'Come to the demonstration table. Marisol has two soil trays on the same slope and a rain sprayer. Let us see what rain does.',
          steps: [
            { do: 'Compare the two trays before the rain', see: 'Tray A is bare, freshly tilled soil. Tray B holds the same soil, left untilled, with straw residue covering the top. Both sit at the same tilt.' },
            { do: 'Run the rain sprayer for two minutes', see: 'On tray A, drops splash and crust the surface, and brown, muddy water runs off the low end. On tray B, the straw breaks the drops and the water runs off clearer, and there is less of it.' },
            { do: 'Think about the brown runoff', ask: 'What is the muddy water carrying off the bare tray?', replies: ['Soil and the nutrients attached to it, such as phosphorus', 'Only plain water', 'Only weed seeds'], right: 0, why: 'Sediment is soil. Nutrients like phosphorus ride on soil particles, so erosion takes both and pollutes the water downstream.' },
            { do: 'Look at the two collection jars', ask: 'The covered tray soaked up more water. Why?', replies: ['Residue shields the surface and the pores stay open', 'Straw drinks the water', 'Tray B is flatter'], right: 0, why: 'Raindrops on bare soil seal the surface into a crust. Cover absorbs the blows, so the pores stay open and water soaks in.' },
          ],
          record: 'In your own words: how would a farm\'s fields look different after a heavy rain with cover versus without?',
          after: 'Cover is cheap insurance. A bare field in a storm loses the very soil it needs to grow the next crop.',
        },
      },
      { say: "Cover crops are the second practice. They are grown for the soil, not for sale." },
      { say: "They hold the ground, feed the microbes and keep roots alive between cash crops." },
      {
        say: 'Pick a cover crop by its job. Each family does something different.',
        board: {
          title: 'Cover crops by job',
          lines: [
            'Legumes (clover, hairy vetch, peas): add nitrogen',
            'Grasses (cereal rye, oats): catch nitrate, smother weeds',
            'Brassicas (radish, mustard): deep roots, fast cover',
            'Mixes: combine jobs, at a higher seed cost',
          ],
        },
      },
      { say: 'The crop has to be ended before planting. Some, like oats, die in a cold winter. Others are mowed, roller-crimped flat, tilled in, or sprayed.' },
      { say: 'Timing matters. A mature rye cover is mostly carbon, and the microbes that break it down can tie up soil nitrogen for a while. Next lesson shows why.' },
      {
        check: {
          ask: 'A grower wants to follow the cover crop with corn and cut the nitrogen fertilizer bill. Which cover crop should she plant?',
          replies: ['Cereal rye', 'Hairy vetch or crimson clover', 'Daikon radish'],
          right: 1,
          why: 'Legumes fix nitrogen and leave some for the next crop. Rye catches nitrogen and holds it, but it does not add any.',
        },
      },
      { say: "The third practice is grazing. In rotational grazing, animals graze one paddock for a short stay, then move on." },
      { say: "Then the grass gets weeks to regrow and root deep." },
      { say: "In continuous grazing, animals stay and eat their favorite plants again and again. Those plants weaken and the soil gets bare." },
      { say: "The rest period is the whole point." },
      {
        say: 'The paddock count follows from the rest period. Each paddock needs to rest while the herd works its way around the others.',
        board: {
          title: 'Paddock math',
          lines: [
            'Paddocks = (rest days ÷ days grazed per paddock) + 1',
            'Example: rest 30 days, graze 3 days a paddock',
            '30 ÷ 3 = 10, plus 1 → 11 paddocks',
            'The "+ 1" is the paddock being grazed now',
          ],
        },
      },
      {
        solve: {
          title: 'How many paddocks?',
          prompt: 'Your grass needs 40 days of rest between grazings. The herd stays 2 days in each paddock. How many paddocks do you need?',
          answer: 21,
          hints: [
            'Rest days divided by days grazed per paddock: 40 ÷ 2.',
            'That gives 20 paddocks resting while one is being grazed.',
            'Add the paddock the herd is in right now.',
          ],
          solution: '40 ÷ 2 = 20 paddocks resting. Add 1 for the paddock being grazed: 21 paddocks. Real farms often use temporary electric fence to cut one pasture into many.',
          after: 'More, smaller paddocks and shorter stays are why the system works. Rest is where the grass recovers.',
        },
      },
      {
        check: {
          ask: 'A herd is moved so fast that each paddock returns after only 10 days of rest, but the grass needs 30. What is likely to happen?',
          replies: ['The grass recovers faster', 'The grass is grazed again before it recovers, so it thins out', 'Nothing; rest time does not matter'],
          right: 1,
          why: 'Returning too soon takes the new growth before the plants rebuild their roots and reserves. Plants weaken and the pasture thins. The rest must match the regrowth.',
        },
      },
      {
        note: {
          prompt: 'Choose one practice (no-till, a cover crop, or rotational grazing). Write what it does for the soil and one cost or trade-off it brings.',
          example: 'A winter rye cover crop holds soil and catches nitrate, but costs seed and has to be ended carefully before planting.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Regenerative has no single legal definition in the U.S., so ask which practices a farm actually uses.',
      'No-till, cover crops and rotational grazing disturb the soil less, keep it covered and keep living roots.',
      'Pick a cover crop by its job: legumes add nitrogen, grasses catch nitrate and smother weeds, brassicas open compacted soil.',
      'Paddocks = (rest days ÷ days grazed per paddock) + 1; the rest period is what matters.',
    ],
    words: [
      { term: 'regenerative', means: 'Farming that aims to build soil and ecosystem health; no single legal definition' },
      { term: 'no-till', means: 'Planting through the old residue without plowing' },
      { term: 'cover crop', means: 'A crop grown for the soil, not for sale' },
      { term: 'rotational grazing', means: 'Moving animals between paddocks, with long rest for the grass' },
      { term: 'paddock', means: 'A fenced section of pasture' },
      { term: 'roller-crimper', means: 'A heavy roller that flattens a cover crop into a mulch' },
    ],
    homework: {
      deed: 'Do a soil cover walk of a field or garden and write what you see',
      how: 'Walk a field, garden, park or farm edge. At 10 spots, drop a hoop or a square made of a coat hanger and estimate the share covered by plants or residue versus bare soil. Average the 10 estimates. Look for crusting, runoff marks or gullies, and write three sentences on what you would change.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'sust202-3',
    title: 'Composting and building fertility',
    minutes: 13,
    goals: [
      'Say what a compost pile needs and why',
      'Calculate the carbon to nitrogen ratio of a mix',
      'Say when compost is finished and how to use it',
    ],
    steps: [
      {
        say: "Compost is controlled rot. You build a heap that feeds microbes, they work, and out comes dark, crumbly material that makes soil better. Here is how.",
        board: {
          title: 'SUST 202 · Lesson 3: Composting',
          lines: [
            'What microbes need: carbon, nitrogen, water, air',
            'The carbon to nitrogen ratio',
            'Heat, turning and the organic rule',
            'Finished compost and its use',
          ],
        },
      },
      { say: 'Why bother? Compost adds organic matter, recycles manure and scraps, and, when it gets hot, kills many weed seeds and disease organisms.' },
      {
        say: 'Four things make a pile work. Miss one and it stalls or stinks.',
        board: {
          title: 'What a compost pile needs',
          lines: [
            'Carbon, the browns: leaves, straw, wood chips, cardboard',
            'Nitrogen, the greens: manure, clippings, food scraps',
            'Water: damp like a wrung-out sponge, 50–60%',
            'Air: turning, or air pushed through the pile',
          ],
        },
      },
      { say: 'Microbes eat about 25 to 30 parts carbon for every 1 part nitrogen, by weight. That is the carbon to nitrogen ratio, or C:N.' },
      {
        say: 'Materials differ a lot. These are rough figures, and real ones vary with age and moisture.',
        board: {
          title: 'Approximate C:N ratios',
          lines: [
            'Sawdust: 200 to 500 : 1',
            'Straw: about 80 : 1',
            'Dry leaves: about 40 to 80 : 1',
            'Grass clippings and food scraps: about 15 to 20 : 1',
            'Cow manure: about 20 : 1',
          ],
        },
      },
      { say: 'Too much carbon and the pile sits, cold and slow. Too much nitrogen and the pile turns wet and smelly, and the extra escapes as ammonia gas.' },
      {
        check: {
          ask: 'A pile of grass clippings and kitchen scraps is wet, slimy and smells like ammonia. What should you do?',
          replies: ['Mix in dry browns like straw or leaves, and turn it', 'Add more grass clippings', 'Pour in water to cool it'],
          right: 0,
          why: 'Ammonia and slime mean too much nitrogen and too little air. Dry carbon soaks up moisture, opens the pile and brings the ratio back toward 25 to 30.',
        },
      },
      {
        say: 'To find a mix\'s ratio, add up the carbon, add up the nitrogen, then divide. Work from each ingredient\'s dry weight and its percentages.',
        board: {
          title: 'Mix C:N: a worked example',
          lines: [
            '100 lb dry straw: 45% C, 0.5% N → 45 lb C, 0.5 lb N',
            '50 lb dry poultry manure: 35% C, 3% N → 17.5 lb C, 1.5 lb N',
            'Total C = 62.5 lb · Total N = 2.0 lb',
            'C:N = 62.5 ÷ 2.0 = about 31 : 1',
          ],
        },
      },
      { say: 'That is in range. The percentages here are for practice. On a real farm, use a lab test or a table for your own materials.' },
      {
        lab: {
          title: 'The hot bin',
          at: 2,
          intro: 'Come over to the mist bed. Finn keeps a cubic-yard compost bin here, with a lid and a long probe thermometer. Let us follow it.',
          steps: [
            { do: 'Read the probe on day 1', see: 'The thermometer reads 68°F. The mix of straw, cow manure and scraps is damp, loose and smells fresh. It has only just begun.' },
            { do: 'Read it on day 3, and lift the lid', see: 'The probe reads 125°F, and steam rises when the lid comes off. Microbes are breathing hard on the easy food, and breathing gives off heat.' },
            { do: 'Read it on day 5', ask: 'The probe reads 145°F. What does that tell you?', replies: ['Heat-loving microbes are active; the pile is working', 'Something is on fire', 'The compost is finished'], right: 0, why: 'A hot pile means thermophilic microbes are busy. Above 131°F kills many weed seeds and disease organisms. It is not a sign of fire or of being done.' },
            { do: 'Read it on day 14, then turn the pile with a fork', see: 'It has cooled to 95°F, since the easy food is used up and oxygen is low. After turning, steam rises and the temperature climbs again, as the cooler outer layers move to the hot center.' },
            { do: 'Think about the turning', ask: 'Why did Finn turn the pile?', replies: ['To add oxygen and bring outer material into the hot core', 'To cool it permanently', 'To kill the worms'], right: 0, why: 'Microbes use up the oxygen. Turning brings in fresh air, and it moves cooler edges into the middle so all of it heats and breaks down.' },
          ],
          record: 'In your own words: what would you check first if a pile of yours stayed cold for a month?',
          after: 'A thermometer tells you what your pile is doing. Heat and smell are your two best gauges.',
        },
      },
      {
        say: 'For certified organic farms, compost has a legal meaning. It lets you skip the raw manure waiting period.',
        board: {
          title: 'Organic rule for compost',
          lines: [
            'Start with a C:N between 25:1 and 40:1',
            'Hold 131–170°F for 3 days in-vessel or in a static aerated pile',
            'Or 131–170°F for 15 days in a windrow, turned 5 times',
            'Made this way, it counts as compost, not raw manure',
          ],
        },
      },
      {
        solve: {
          title: 'The ratio of a mix',
          prompt: 'You mix 100 lb dry straw (45% carbon, 0.5% nitrogen) with 50 lb dry cow manure (40% carbon, 2% nitrogen). What is the C:N ratio? Give the first number, to one decimal place.',
          answer: 43.3,
          tolerance: 0.3,
          unit: ': 1',
          hints: [
            'Carbon: straw 100 × 0.45 plus manure 50 × 0.40. Nitrogen: 100 × 0.005 plus 50 × 0.02.',
            'Carbon = 45 + 20 = 65 lb. Nitrogen = 0.5 + 1.0 = 1.5 lb.',
            'Divide: 65 ÷ 1.5.',
          ],
          solution: 'Carbon = 45 + 20 = 65 lb. Nitrogen = 0.5 + 1.0 = 1.5 lb. C:N = 65 ÷ 1.5 = 43.3 : 1. That is above the ideal 25 to 30, and above the 40 allowed for an organic start.',
          after: 'Too carbon-heavy. A pile like this would heat slowly, so you need more nitrogen.',
        },
      },
      {
        check: {
          ask: 'The mix came out at 43:1. What is the best fix?',
          replies: ['Add more straw', 'Add more nitrogen-rich material, like manure or fresh clippings', 'Add sawdust'],
          right: 1,
          why: 'A high ratio means too much carbon. Adding nitrogen-rich greens lowers it toward 25 to 30. Straw or sawdust would push it higher.',
        },
      },
      { say: "Finished compost is dark, crumbly and smells like a forest floor. You cannot tell what went in." },
      { say: "It has cooled, and it does not reheat when you turn it." },
      { say: "Use it as a soil builder, not a fast fertilizer. Its N-P-K is low, and only a little of its nitrogen is available the first year." },
      { say: "The rest releases slowly over the years. Let a soil test guide how much you use." },
      {
        explain: {
          ask: 'In your own words, explain why a compost pile needs both browns and greens, and what you would see if the balance is wrong.',
          look: ['carbon', 'nitrogen', 'ratio', 'ammonia', 'slow', 'cold', 'wet'],
          model: 'Microbes need about 25 to 30 parts carbon to one part nitrogen. Too much carbon, and the pile stays cold and slow. Too much nitrogen, and it gets wet and smells of ammonia.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'A pile needs carbon (browns), nitrogen (greens), moisture like a wrung-out sponge, and air.',
      'The target is about 25 to 30 parts carbon to 1 part nitrogen; C:N = total carbon ÷ total nitrogen.',
      'Hot piles, above 131°F, kill many weed seeds and pathogens; turning restores oxygen.',
      'Finished compost is dark, crumbly and earthy; it builds soil more than it feeds crops fast.',
    ],
    words: [
      { term: 'compost', means: 'Organic material broken down under managed, aerobic conditions' },
      { term: 'C:N ratio', means: 'Parts of carbon to parts of nitrogen, by weight' },
      { term: 'thermophilic', means: 'Heat-loving; the microbes that run a hot pile, above about 113°F' },
      { term: 'windrow', means: 'A long row of compost, turned often, usually by machine' },
      { term: 'browns and greens', means: 'Carbon-rich and nitrogen-rich materials' },
      { term: 'humus', means: 'Dark, stable, well-decayed organic matter' },
    ],
    homework: {
      deed: 'Start a small compost heap and log its temperature',
      how: 'Build a pile or bin about a cubic yard if you have space, or a smaller bucket system if not. Layer dry browns and kitchen or yard greens roughly 2 to 3 parts browns to 1 part greens by volume, and keep it damp. Use a compost thermometer if you can get one, or a long kitchen probe. Log the temperature and smell for 10 days.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'sust202-4',
    title: 'Yields, costs and trade-offs compared',
    minutes: 13,
    goals: [
      'Say what studies broadly find about organic yields',
      'Compare the net return of two systems from yield, price and cost',
      'Weigh the trade-offs of a switch without hype',
    ],
    steps: [
      {
        say: "People argue about organic and regenerative farming as if it were a team sport. Our job today is to be fair: count the real gains and the real costs.",
        board: {
          title: 'SUST 202 · Lesson 4: Honest comparison',
          lines: [
            'What studies find about yield',
            'The cost side',
            'Net return and break-even',
            'The trade-offs that are not in a spreadsheet',
          ],
        },
      },
      { say: "Yield first. Across many studies, organic farms average lower yields than conventional ones, about 20 to 25 percent lower." },
      { say: "But the gap varies a lot: small for some crops, much wider for others." },
      {
        say: 'The gap depends on the crop and the management. It is not a single number.',
        board: {
          title: 'What the yield studies find',
          lines: [
            'Average organic yield is lower: about 20–25% less',
            'Smaller gap: legumes, many fruits, good soils',
            'Larger gap: cereals and many vegetables',
            'Rotation and diverse plantings narrow the gap',
          ],
        },
      },
      { say: "On costs, the picture shifts." },
      { say: "Organic farms often spend more on labor, because weeding is by hand or machine, and more per unit on approved fertilizers and organic seed." },
      { say: 'There are certification fees and paperwork too. And there are three transition years, paying organic costs while still selling at conventional prices.' },
      { say: "Conventional farms spend more on synthetic fertilizer and pesticides. Nitrogen fertilizer's price swings with natural gas." },
      { say: "Regenerative practices often cut those, but add cover crop seed and new equipment." },
      {
        say: 'Price is where organic tries to pay for the lower yield. Organic crops usually sell at a premium, and the premium varies by crop, year and buyer.',
        board: {
          title: 'Net return per acre',
          lines: [
            'Revenue = yield × price',
            'Net return = revenue − costs',
            'Price needed = (costs + net you want) ÷ yield',
            'Example (practice numbers): 40 bu × $22 = $880',
            '$880 − $560 costs = $320 per acre',
          ],
        },
      },
      { say: 'The numbers in today\'s problems are invented for practice, not market data. For real prices, look up a current market report before deciding anything.' },
      {
        solve: {
          title: 'How big is the yield gap?',
          prompt: 'Conventional corn on a farm yields 180 bu/acre. The organic corn on the same soil yields 144 bu/acre. How many percent lower is the organic yield?',
          answer: 20,
          unit: 'percent',
          hints: [
            'Find the difference: 180 − 144.',
            'The gap is 36 bu. Divide by the conventional yield.',
            '36 ÷ 180 = 0.20.',
          ],
          solution: '180 − 144 = 36 bu/acre. 36 ÷ 180 = 0.20, so the organic yield is 20% lower. Divide by the starting number, the conventional yield.',
          after: 'Always divide by the system you are comparing against. Dividing by 144 would give 25%, a different and wrong answer.',
        },
      },
      {
        check: {
          ask: 'Organic yields 144 bu and conventional 180 bu. You compute the gap as 36 ÷ 144 = 25%. What went wrong?',
          replies: ['Nothing; 25% is correct', 'You should divide by the conventional 180, which gives 20%', 'You should add the two yields first'],
          right: 1,
          why: 'A percent lower is measured from the reference, here the conventional yield. 36 ÷ 180 = 20%. Using the smaller number overstates the gap.',
        },
      },
      {
        solve: {
          title: 'What price matches conventional?',
          prompt: 'Conventional corn: 180 bu × $4.50 = $810, minus $420 costs, nets $390 per acre. Organic costs $650 per acre and yields 144 bu. What organic price per bushel nets the same $390?',
          answer: 7.22,
          tolerance: 0.02,
          unit: 'dollars per bushel',
          hints: [
            'Revenue needed = costs + the net you want: 650 + 390.',
            'That is $1,040 per acre. Divide by the bushels sold.',
            '1,040 ÷ 144.',
          ],
          solution: 'Revenue needed = 650 + 390 = $1,040 per acre. Price = 1,040 ÷ 144 = $7.22 per bushel. Any organic price above that beats the conventional $390 net, if the yield holds.',
          after: 'That is the break-even price against conventional. Compare it to what organic buyers really pay, and to how reliably you can reach that yield.',
        },
      },
      { say: "Do not forget the transition. For three years you carry organic costs and lower yields without the premium." },
      { say: "Many farms phase fields in, or begin with hay and pasture." },
      {
        check: {
          ask: 'On paper, an organic field nets more per acre than the conventional one. Which risk is easiest to forget?',
          replies: ['The cash squeeze of the three transition years, before the premium', 'That organic crops never sell', 'That the soil has no nutrients'],
          right: 0,
          why: 'The premium arrives only once the land is certified. The transition years carry the costs without it, so the cash flow has to be planned.',
        },
      },
      { say: "Then there is land. Lower yields can mean more land for the same food." },
      { say: "On the other hand, less synthetic input and more cover can mean cleaner water and richer soil. Both are true." },
      {
        say: 'A fair decision weighs more than one acre\'s net return.',
        board: {
          title: 'Weighing a switch',
          lines: [
            'Money: net return, cash flow, price risk',
            'Work: labor, skills, equipment you will need',
            'Risk: weather, pests, a single buyer',
            'Soil and water: benefits that arrive slowly',
            'Values and market: what you want, and who will pay',
          ],
        },
      },
      {
        check: {
          ask: 'A package says "regeneratively farmed" and nothing else. What is the best question to ask?',
          replies: ['What is the price per pound?', 'Which specific practices were used, and did a third party check them?', 'Is it organic? That is the same thing'],
          right: 1,
          why: 'Regenerative is not a federally defined term. Specific practices and an outside check are what turn the word into information. It is also not the same as organic.',
        },
      },
      {
        note: {
          prompt: 'Write three fair sentences comparing conventional, organic and regenerative farming for a friend who thinks one is simply best.',
          example: 'Organic usually yields less but sells for more and avoids most synthetic inputs. Regenerative focuses on soil practices and has no legal standard. Conventional usually yields the most and costs the least per bushel, with higher input and runoff concerns.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Organic yields average about 20 to 25 percent lower than conventional, and the gap varies by crop and management.',
      'Costs shift: organic spends more on labor, certification and transition; conventional spends more on synthetic inputs.',
      'Net return = yield × price − costs; price needed = (costs + wanted net) ÷ yield, and with no net that is break-even.',
      'Weigh money, work, risk, soil and water, and values; and ask which practices lie behind any label.',
    ],
    words: [
      { term: 'yield gap', means: 'The percent by which one system\'s yield falls below another\'s' },
      { term: 'premium', means: 'The extra price a certified crop earns over a conventional one' },
      { term: 'net return', means: 'Revenue minus costs, here per acre' },
      { term: 'break-even price', means: 'The price at which revenue just covers costs; add a net to match another system' },
      { term: 'transition', means: 'The 36 months before a field can sell as organic' },
    ],
    homework: {
      deed: 'Compare two farms or two food prices with real numbers',
      how: 'Pick one crop, such as eggs, apples or carrots. Find one conventional and one organic price at a store or a farmers market. Compute the percent difference, dividing by the conventional price. Then ask or look up why the organic costs more or less, and write two sentences on whether the difference seems fair.',
    },
  },
];

export const EXAM = [
  {
    ask: 'What does the U.S. organic label guarantee?',
    replies: ['The food is free of every pesticide', 'The food is more nutritious', 'The farm followed the organic rules, checked by a certifier', 'The farm is small and local'],
    right: 2,
    why: 'Certification is about the process: banned inputs, records and inspection. Some natural pesticides are allowed, and the label makes no claim about nutrition or size.',
  },
  {
    ask: 'A farmer stops using banned inputs on a field in spring 2025. When is the earliest organic harvest?',
    replies: ['Spring 2028', 'Spring 2026', 'Spring 2027', 'The same season, if the farmer applies for certification'],
    right: 0,
    why: 'The land must be free of banned inputs for 36 months before harvest. Spring 2025 plus 3 years is spring 2028.',
  },
  {
    ask: 'A bread is 80% organic by weight, not counting water and salt. How can it be labeled?',
    replies: ['"Organic" with the USDA seal', '"100% organic"', 'It may not mention organic anywhere', '"Made with organic wheat," with no seal'],
    right: 3,
    why: 'From 70% to under 95% earns the "made with organic" wording. The seal is only for 95% or more.',
  },
  {
    ask: 'Which cover crop would best add nitrogen for the next corn crop?',
    replies: ['Hairy vetch', 'Cereal rye', 'Daikon radish', 'Oats'],
    right: 0,
    why: 'Vetch is a legume and fixes nitrogen with its root bacteria. Rye, oats and radish catch nitrogen but do not add it.',
  },
  {
    ask: 'Why does the soil covered by residue lose less soil in a heavy rain than bare soil?',
    replies: ['The residue makes it flatter', 'Cover absorbs the drops, so the surface stays open and water soaks in', 'Bare soil has more nutrients', 'Residue is heavier than soil'],
    right: 1,
    why: 'Drops on bare soil seal the surface into a crust and the water runs off with the soil. Cover shields the surface and keeps the pores open.',
  },
  {
    ask: 'A herd needs a 30-day rest for the grass and stays 2 days in each paddock. How many paddocks?',
    replies: ['15', '16', '30', '32'],
    right: 1,
    why: 'Paddocks = rest days ÷ days grazed + 1 = 30 ÷ 2 + 1 = 16.',
  },
  {
    ask: 'A compost pile is cold, damp and slow, and it is made mostly of dry leaves and sawdust. What does it lack?',
    replies: ['Carbon', 'Oxygen only', 'Heat from a burner', 'Nitrogen-rich material'],
    right: 3,
    why: 'Leaves and sawdust are carbon-rich with little nitrogen, so the ratio is far too high. Add greens like manure, clippings or food scraps.',
  },
  {
    ask: 'A mix holds 60 lb of carbon and 2 lb of nitrogen. What is its C:N ratio?',
    replies: ['120 : 1', '62 : 1', '30 : 1', '58 : 1'],
    right: 2,
    why: 'C:N = 60 ÷ 2 = 30:1, right in the 25 to 30 target.',
  },
  {
    ask: 'Conventional corn yields 200 bu/acre and organic corn yields 160. By what percent is the organic yield lower?',
    replies: ['25%', '20%', '40%', '10%'],
    right: 1,
    why: 'The gap is 40 bu. Divide by the conventional yield: 40 ÷ 200 = 0.20, so 20%.',
  },
  {
    ask: 'Organic costs $600 per acre and yields 100 bu. What price per bushel nets $300 per acre?',
    replies: ['$9.00', '$6.00', '$3.00', '$12.00'],
    right: 0,
    why: 'Revenue needed = 600 + 300 = $900. Divide by 100 bushels: $9.00 per bushel.',
  },
];
