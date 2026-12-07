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

  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'sust202-5',
    title: 'Inputs, seed and records: running the plan',
    minutes: 13,
    goals: [
      'Check whether a fertilizer or spray may go on organic land',
      'Keep the input, seed, harvest and sales records an inspector asks for',
      'Catch the record mistakes that trip up a first inspection',
    ],
    steps: [
      {
        say: 'Welcome to the practice unit. In lesson 1 you learned the organic rules. Now we use them the way a farm office does, day to day.',
        board: {
          title: 'SUST 202 · Lesson 5: Running the plan',
          lines: [
            'Is this input allowed?',
            'Seed: organic, or proof you searched',
            'The records an inspector reads',
            'Mistakes to catch in your own log',
          ],
        },
      },
      { say: 'Every input is checked before it goes on a field, and every step is written down. That habit is most of what keeps a farm certified.' },
      {
        say: 'Here is the question to ask of any product, in this order.',
        board: {
          title: 'Is this input allowed?',
          lines: [
            'Is it natural or synthetic?',
            'Natural: allowed unless on the banned list (7 CFR 205.602)',
            'Synthetic: banned unless on the allowed list (205.601)',
            'Check the brand: an OMRI or WSDA listing helps',
            'Put it in your plan; get the certifier’s OK first',
          ],
        },
      },
      { say: 'The allowed and banned lists together are called the National List. Arsenic is natural, for example, and it is still banned.' },
      { say: 'A brand name can hide what is inside. OMRI, a nonprofit, reviews brand-name products and lists the ones that fit. Your certifier has the final word.' },
      {
        check: {
          ask: 'A farmer wants a new fish fertilizer. Fish is natural, but the label lists an added preservative. What comes first?',
          replies: ['Use it, since fish is natural', 'Check the whole product and get the certifier’s OK before use', 'Try it on half the field first'],
          right: 1,
          why: 'Every ingredient counts, preservatives too. Only some are allowed. Listing the product in the plan and getting approval first protects the certificate.',
        },
      },
      { say: 'Seed next. Organic seed is the rule. If the variety you need is not sold as organic, you may use untreated conventional seed.' },
      { say: 'But you must show you looked. Many certifiers ask you to check three seed companies and keep the replies. Seed coated in synthetic fungicide is out.' },
      {
        say: 'These are the records an inspector will ask to see. Keep them for five years.',
        board: {
          title: 'Records an inspector reads',
          lines: [
            'Field map and history, 36 months back',
            'Every input: what, where, when, how much',
            'Seed: organic, or your search for it',
            'Harvest: field, date, amount, lot number',
            'Sales: buyer, date, amount, lot number',
          ],
        },
      },
      { say: 'Paper, a notebook or a spreadsheet are all fine. What matters is that each line can be traced: from the field, to the harvest, to the sale.' },
      {
        lab: {
          title: 'Spot the gaps in a farm log',
          at: 0,
          intro: 'Come to the demonstration table. Marisol left a season’s log from a market garden. Find what an inspector would flag.',
          steps: [
            { do: 'Read the input page', see: 'Bed 4, May 3: “fertilizer, 2 bags.” No brand, no product name, no rate. An inspector cannot tell whether it was allowed.' },
            { do: 'Read the compost entry', ask: 'Bought compost went on beds 1 to 3. What should the file hold?', replies: ['Nothing; compost is always allowed', 'The product name and proof it meets the rules', 'A photo of the pile'], right: 1, why: 'Bought compost can hold banned feedstocks, or not be made to the time and heat rule. Keep the label, its listing, or a letter from the supplier.' },
            { do: 'Compare the harvest and sales pages', ask: 'The log shows 300 lb of carrots harvested and 420 lb sold as organic. What does that mean?', replies: ['Nothing; sales are often high', 'More was sold than grown, and it must be explained', 'The farm just sold quickly'], right: 1, why: 'Selling more than you grew is the first sign of fraud or a missing record. The farm must explain it, for example with a receipt and certificate for bought organic carrots.' },
            { do: 'Write the fixes on a sticky note', see: 'You write: brand, product and rate for every input; file every compost label; put a lot number on each harvest so it can be traced to the sale.' },
          ],
          record: 'In your own words: which gap would worry you most as an inspector, and why?',
          after: 'Good eye. Most trouble at inspection is not cheating. It is missing lines. A tidy log saves a farm days of work.',
        },
      },
      { say: 'Now the raw manure clock from lesson 1, on harder dates. Count the days month by month, and write each step down.' },
      {
        solve: {
          title: 'The manure clock',
          prompt: 'Raw manure is spread on a carrot bed on April 1. Carrots grow in the soil, so the 120-day rule applies. The carrots are ready on July 15. How many more days past July 15 must the farm wait to harvest them as organic?',
          answer: 15,
          unit: 'days',
          hints: [
            'Count from April 1: 29 days to April 30, then add May (31) and June (30).',
            'April 1 to June 30 is 90 days. July 15 is 15 more: 105 days.',
            'The rule needs 120 days. Subtract.',
          ],
          solution: 'April 1 to April 30 is 29 days, plus May 31 and June 30, makes 90 by June 30. July 15 is day 105. 120 − 105 = 15 more days, so the earliest organic harvest is July 30.',
          after: 'Right. A farmer who plans the manure date backward from harvest never faces this choice.',
        },
      },
      {
        check: {
          ask: 'The organic variety you want is sold out at every seed company you tried. What may you plant?',
          replies: ['Any seed, treated or not', 'Untreated conventional seed, with a record of your search', 'GMO seed of the same variety'],
          right: 1,
          why: 'When organic seed is not commercially available, untreated conventional seed is allowed. Keep the record of the companies you checked. GMO seed is never allowed.',
        },
      },
      {
        say: 'These mistakes come up at almost every first inspection. Look for them in your own logs.',
        board: {
          title: 'Four mistakes to catch',
          lines: [
            'An input written with no brand or rate',
            'Harvest and sales that do not add up',
            'A seed search never written down',
            'A crop from the buffer strip sold as organic',
          ],
        },
      },
      { say: 'That last one is easy to miss. The crop in the buffer can catch a neighbor’s spray drift, so it is sold as conventional, and the log says so.' },
      {
        note: {
          prompt: 'Write the five kinds of record a farm keeps, and how you would keep them on your own phone or computer.',
          example: 'Field history, inputs, seed, harvest, sales. A spreadsheet with one tab for each, and a lot number that links harvest to sale.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time we plan a cover crop the way a farmer does: the mix, the seeding rate, and the day to end it.' },
    ],
    recap: [
      'Natural inputs are allowed unless banned; synthetic ones are banned unless listed. Get the certifier’s OK before use.',
      'Use organic seed; if none is available, untreated conventional seed with a written search.',
      'Keep five years of field, input, seed, harvest and sales records, linked by lot numbers.',
      'Common gaps: no brand or rate, sales above harvest, no seed search, buffer crops sold as organic.',
    ],
    words: [
      { term: 'National List', means: 'The federal lists of synthetics allowed and natural substances banned in organic farming' },
      { term: 'OMRI', means: 'Organic Materials Review Institute, a nonprofit that reviews and lists brand-name inputs' },
      { term: 'commercially available', means: 'Able to be bought in the form, quality and amount a farm needs' },
      { term: 'lot number', means: 'A code that ties a batch of harvest to its field and its sale' },
      { term: 'audit trail', means: 'Records that let anyone follow a product from field to sale' },
    ],
    homework: {
      deed: 'Make an organic-style record sheet and log a week of your plants',
      how: '1. Make a spreadsheet or notebook page with four sections: Inputs, Seed or plants, Harvest, and Notes. 2. For one week, log everything you do to a garden, a pot of herbs, or even a houseplant: what you added, the brand, the date and the amount. 3. Look up one fertilizer or soil product you own in the OMRI list and write whether it is listed. Keep the sheet.',
      link: 'https://www.omri.org/omri-lists',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'sust202-6',
    title: 'Planning a cover crop: mix, rate and the day to end it',
    minutes: 14,
    goals: [
      'Write a cover crop plan with a goal, a window, a mix and an end',
      'Work out seed for a mix and estimate the nitrogen a legume leaves',
      'Pick the right stage to end a cover without tilling',
    ],
    steps: [
      {
        say: 'In lesson 2 you met cover crops and what each kind does. Today you plan one for a real field, with real numbers.',
        board: {
          title: 'SUST 202 · Lesson 6: A cover crop plan',
          lines: [
            'Goal, window, mix and end',
            'Seed for a mix',
            'Checking the legume is working',
            'How much nitrogen it leaves',
          ],
        },
      },
      {
        say: 'A plan answers five questions, in this order. Skip one and the cover can cost you more than it gives.',
        board: {
          title: 'A cover crop plan',
          lines: [
            'Goal: nitrogen, cover, weeds, or loosen soil?',
            'Window: the dates between cash crops',
            'Mix and seeding rate for that window',
            'Inoculate legumes with the right rhizobia',
            'How and when you will end it',
          ],
        },
      },
      { say: 'Take a vegetable field harvested in early September and planted to sweet corn next May. The farmer wants nitrogen, and soil covered all winter.' },
      { say: 'Cereal rye is the hardiest winter cover. Hairy vetch is a winter legume that fixes nitrogen. Together they cover fast and feed the corn.' },
      {
        say: 'A mix uses part of each crop’s full rate. These rates are typical for drilled seed; check your state extension for yours.',
        board: {
          title: 'Seeding a mix (typical rates, drilled)',
          lines: [
            'Rye alone: about 90 lb per acre',
            'Vetch alone: about 20 lb per acre',
            'Half and half: 45 lb rye + 10 lb vetch',
            'Broadcast instead of drilled? Add 25 to 50%',
          ],
        },
      },
      {
        solve: {
          title: 'Seed for the field',
          prompt: 'A 4-acre field gets a mix of 50 lb rye and 15 lb hairy vetch per acre. The seed will be broadcast, so the farmer adds 30% to each rate. How many pounds of vetch seed should she buy?',
          answer: 78,
          unit: 'lb',
          hints: [
            'Start with the vetch rate times the acres: 15 × 4.',
            'That is 60 lb. Now add 30%: multiply by 1.3.',
          ],
          solution: 'Vetch: 15 lb × 4 acres = 60 lb. Broadcast adds 30%: 60 × 1.3 = 78 lb.',
          after: 'Good. Vetch seed is costly, so the farmer buys what the sum says, not a bag “to be safe.”',
        },
      },
      { say: 'Seed is only the start. A cover sown late in fall barely grows before winter, so plant it as soon as the cash crop is off.' },
      { say: 'A legume only fixes nitrogen if the right bacteria live in its roots. Vetch and peas share one kind of inoculant. Clover needs another.' },
      {
        lab: {
          title: 'Are the nodules working?',
          at: 0,
          intro: 'Come to the demonstration table. Marisol grew hairy vetch in two pots, one with inoculant and one without. Let us look at the roots.',
          steps: [
            { do: 'Wash the roots of the first pot', see: 'Small round bumps the size of a pinhead cling to the roots. These are nodules, where rhizobia bacteria live and fix nitrogen from the air.' },
            { do: 'Cut a nodule open with a knife', ask: 'The inside is pink to red. What does that mean?', replies: ['The nodule is actively fixing nitrogen', 'The plant is diseased', 'The nodule is dead'], right: 0, why: 'Pink or red comes from leghemoglobin, which protects the enzyme that fixes nitrogen. White, green or brown insides mean the nodule is not working.' },
            { do: 'Wash the roots of the second pot', see: 'Almost no nodules, and the two you find are white inside. The leaves are paler too. Without the right rhizobia, the vetch is living on soil nitrogen, not making its own.' },
          ],
          record: 'In your own words: how would you check a farmer’s vetch field in spring to know it is fixing nitrogen?',
          after: 'A pocketknife and five minutes tell you whether the cover is paying its way. Farmers really do this in spring.',
        },
      },
      {
        say: 'How much nitrogen will the corn get? You estimate it from the cover’s dry weight and its nitrogen percent.',
        board: {
          title: 'Estimating the nitrogen credit',
          lines: [
            'Clip and dry a square, or use a stand table',
            'N in cover = dry weight (lb/acre) × % N',
            'Roughly half is ready for the next crop in year one',
            'The rest builds soil organic matter',
          ],
        },
      },
      {
        solve: {
          title: 'The nitrogen credit',
          prompt: 'A hairy vetch cover makes 4,000 lb of dry matter per acre, and it is 3.5% nitrogen. If about half of its nitrogen is ready for the corn in the first year, how many pounds of nitrogen per acre is that?',
          answer: 70,
          unit: 'lb N per acre',
          hints: [
            'Nitrogen in the cover = 4,000 × 0.035.',
            'That is 140 lb. Half of it is available.',
          ],
          solution: 'N in the cover = 4,000 × 0.035 = 140 lb per acre. About half is available the first year: 140 ÷ 2 = 70 lb N per acre.',
          after: 'Right. Seventy pounds is a big share of what sweet corn needs, and it cost no fertilizer bill.',
        },
      },
      { say: 'Now the end. On an organic farm without herbicides, a roller-crimper can kill a cover and leave it lying as mulch. Timing is everything.' },
      {
        say: 'Roll too early and the cover stands back up. These are the stages that work.',
        board: {
          title: 'Ending a cover without tillage',
          lines: [
            'Cereal rye: roller-crimp at flowering, pollen shedding',
            'Hairy vetch: at full flower to early pod',
            'Oats and radish: die in a hard winter frost',
            'Mowing, or tillage as the last resort',
          ],
        },
      },
      {
        check: {
          ask: 'A farmer rolls a rye cover in mid-April, before it has headed out. What will most likely happen?',
          replies: ['The rye dies and lies flat as mulch', 'The rye stands back up and keeps growing', 'The rye turns into compost in a week'],
          right: 1,
          why: 'Before flowering, rye is still growing hard and recovers from the roller. At flowering, when pollen sheds, crimping kills it reliably.',
        },
      },
      {
        check: {
          ask: 'A farmer wants a cover that dies on its own over winter, so she can plant early without rolling or tilling. Which fits in a cold-winter state?',
          replies: ['Cereal rye', 'Oats and tillage radish', 'Hairy vetch'],
          right: 1,
          why: 'Oats and radish winter-kill after hard frosts and leave a thin mulch that dries quickly in spring. Rye and vetch survive winter and must be ended.',
        },
      },
      { say: 'The usual mistakes: planting too late to grow before winter, skipping inoculant, and rolling too early. Each one is on your plan to catch.' },
      {
        explain: {
          ask: 'In your own words: plan a winter cover for a field that grows sweet corn next spring. Name the mix, one check, and how you would end it.',
          look: ['rye', 'vetch', 'inoculate', 'nodules', 'flowering', 'roller-crimp'],
          model: 'I would sow rye and hairy vetch in September, with vetch inoculant. In spring I would check the nodules are pink, then roller-crimp at flowering and plant the corn into the mulch.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time: grazing. We work out how much grass a herd needs and how big each paddock should be.' },
    ],
    recap: [
      'A cover crop plan names the goal, the window, the mix and rate, the inoculant, and how it will end.',
      'Mixes use part of each crop’s full rate; broadcasting needs about 25 to 50 percent more seed.',
      'Pink nodules mean a legume is fixing; N credit ≈ dry weight × %N, with about half ready in year one.',
      'Roller-crimp rye at flowering and vetch at full flower; oats and radish winter-kill.',
    ],
    words: [
      { term: 'seeding rate', means: 'How many pounds of seed go on an acre' },
      { term: 'inoculant', means: 'A powder of rhizobia bacteria put on legume seed so it forms nodules' },
      { term: 'nodule', means: 'A small root swelling where rhizobia fix nitrogen' },
      { term: 'nitrogen credit', means: 'The nitrogen a cover leaves for the next crop, taken off its fertilizer need' },
      { term: 'roller-crimper', means: 'A heavy drum with blunt blades that crushes a cover crop flat to kill it' },
      { term: 'winter-kill', means: 'A cover that dies in hard frost on its own' },
    ],
    homework: {
      deed: 'Write a one-page cover crop plan for a real field or garden bed',
      how: '1. Pick a real spot: a garden bed, a community garden plot, or a field you can see. 2. Find your first and last frost dates. 3. Use the five questions from class to write the plan: goal, window, mix, inoculant, and how you will end it. 4. Look up the seeding rate for your mix in an extension or SARE guide and work out the seed for your area. Keep the page.',
      link: 'https://www.sare.org/resources/managing-cover-crops-profitably-3rd-edition/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'sust202-7',
    title: 'Grazing plans by the numbers',
    minutes: 14,
    goals: [
      'Work out a herd’s daily forage demand in animal units',
      'Estimate the forage in a paddock and leave the right residual',
      'Size a paddock for a day of grazing',
    ],
    steps: [
      {
        say: 'In lesson 2 you counted paddocks from rest days. Today you find how big each one must be, so the herd eats well and the grass recovers.',
        board: {
          title: 'SUST 202 · Lesson 7: Grazing by the numbers',
          lines: [
            'What the herd needs each day',
            'What the paddock holds',
            'How much to leave behind',
            'Acres for one day',
          ],
        },
      },
      { say: 'Graziers count animals in animal units. One animal unit, or AU, is 1,000 pounds of grazing animal. It keeps cows, sheep and goats in one sum.' },
      {
        say: 'Here is the demand side.',
        board: {
          title: 'What the herd needs',
          lines: [
            'AU = number of animals × weight ÷ 1,000 lb',
            'One AU eats about 26 lb of forage dry matter a day',
            'Daily demand = AU × 26 lb',
            'Dry matter: the forage with its water taken out',
          ],
        },
      },
      { say: 'Fresh grass is often 75 to 80 percent water. All grazing sums use dry matter, or the herd will go hungry on paper that looked full.' },
      {
        check: {
          ask: 'A flock has 10 ewes at 150 lb each. How many animal units is that?',
          replies: ['10 AU', '1.5 AU', '15 AU'],
          right: 1,
          why: '10 × 150 = 1,500 lb of animal. Divide by 1,000: 1.5 AU.',
        },
      },
      {
        say: 'Now the supply side. You measure the grass height and leave a residual, so the plants keep leaf to regrow from.',
        board: {
          title: 'What the paddock holds',
          lines: [
            'Grazable inches = height − residual',
            'Leave 3 to 4 inches of cool-season grass',
            'Forage = grazable inches × lb per acre-inch',
            'Herd eats only part: about 70% (trampling)',
          ],
        },
      },
      { say: 'Pounds per acre-inch depend on how thick the stand is: often 200 to 400 for a good pasture. You learn your own by clipping and weighing.' },
      {
        lab: {
          title: 'Clip, dry and weigh a square foot',
          at: 0,
          intro: 'Come to the demonstration table. Marisol cut a tray of pasture sod. We will measure its forage the way graziers do.',
          steps: [
            { do: 'Measure the grass with a ruler', see: 'The grass stands about 10 inches tall. You lay a one-square-foot frame on it.' },
            { do: 'Clip inside the frame down to 4 inches', see: 'You clip everything above 4 inches into a paper bag. That is the grazable part; the 4 inches left is the residual.' },
            { do: 'Dry and weigh the clippings', ask: 'Dried, the clippings weigh 18 g. One gram per square foot is about 96 lb per acre. About how much forage is there?', replies: ['About 170 lb per acre', 'About 1,700 lb per acre', 'About 17,000 lb per acre'], right: 1, why: '18 × 96 = 1,728, so about 1,700 lb of dry matter per acre above the residual.' },
            { do: 'Work out pounds per acre-inch', see: 'You clipped 6 inches of grass: 1,728 ÷ 6 = about 290 lb per acre-inch. Now you can judge this pasture with just a ruler.' },
          ],
          record: 'In your own words: why do graziers dry the clippings before weighing them?',
          after: 'Clip a few squares in different spots, and average them. One square can fool you.',
        },
      },
      {
        say: 'Now put demand and supply together. Here is a worked case.',
        board: {
          title: 'Worked case: one day’s paddock',
          lines: [
            '30 cows × 1,200 lb = 36 AU',
            'Demand: 36 × 26 = 936 lb a day',
            'Grass 8 in, leave 4: 4 in × 250 = 1,000 lb/acre',
            'Eaten at 70%: 700 lb/acre',
            'Acres for one day: 936 ÷ 700 = about 1.3',
          ],
        },
      },
      { say: 'Now you do one. Write the two sides down the page, demand and supply, then divide.' },
      {
        solve: {
          title: 'Size the paddock',
          prompt: 'A herd of 20 cows averages 1,100 lb. The pasture is 9 inches tall; leave 4 inches. It holds 260 lb of dry matter per acre-inch, and the herd eats 70% of what is there. How many acres does the herd need for one day? Give two decimal places.',
          answer: 0.63,
          tolerance: 0.02,
          unit: 'acres',
          hints: [
            'Demand: 20 × 1,100 ÷ 1,000 = 22 AU, times 26 lb.',
            'Demand = 572 lb. Supply: (9 − 4) × 260 × 0.70 lb per acre.',
            'Supply = 910 lb per acre. Divide 572 by 910.',
          ],
          solution: 'AU = 20 × 1,100 ÷ 1,000 = 22. Demand = 22 × 26 = 572 lb. Supply = 5 in × 260 × 0.70 = 910 lb per acre. Acres = 572 ÷ 910 = 0.63.',
          after: 'Right. A bit under two-thirds of an acre. Polywire and step-in posts make a paddock that size in minutes.',
        },
      },
      { say: 'Polywire is a light electric fence on a reel. Graziers move it daily, so a big field becomes many small paddocks.' },
      { say: 'One more on your own. This time the question is how long a paddock lasts.' },
      {
        solve: {
          title: 'How many days?',
          prompt: 'A 5-acre paddock has 1,200 lb of grazable dry matter per acre, and the herd eats 70% of it. A herd of 40 AU grazes it. How many days will it last? Round down to whole days.',
          answer: 4,
          unit: 'days',
          hints: [
            'Supply: 5 × 1,200 × 0.70.',
            'Supply = 4,200 lb. Demand = 40 × 26 = 1,040 lb a day. Divide.',
          ],
          solution: 'Supply = 5 × 1,200 × 0.70 = 4,200 lb. Demand = 40 × 26 = 1,040 lb a day. 4,200 ÷ 1,040 = 4.04, so 4 days.',
          after: 'Good. Round down, never up. A herd left a day too long bites into the residual.',
        },
      },
      {
        check: {
          ask: 'A grazier grazes every paddock down to 1 inch “to use all the grass.” What happens next?',
          replies: ['Regrowth is slow, roots shrink and weeds move in', 'The grass grows back faster', 'Nothing changes'],
          right: 0,
          why: 'Grass regrows from the leaf it keeps. Grazed too short, it draws down its roots to recover, so regrowth is slow and bare spots let weeds in.',
        },
      },
      { say: 'Watch for three mistakes: fresh weight instead of dry matter, no residual left, and the herd’s weight guessed low. Check each before you move fence.' },
      {
        note: {
          prompt: 'Write the four lines you use to size a paddock for one day, in your own words.',
          example: 'Animal units, then demand at 26 lb each. Grazable inches times pounds per acre-inch times 70%. Demand divided by supply.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time: a compost recipe from three ingredients, and how to fix a pile that is misbehaving.' },
    ],
    recap: [
      'An animal unit is 1,000 lb of grazing animal and eats about 26 lb of forage dry matter a day.',
      'Supply = (height − residual) × lb per acre-inch × the share eaten, about 70%.',
      'Acres for a day = daily demand ÷ supply per acre; days a paddock lasts = supply ÷ demand, rounded down.',
      'Always use dry matter, leave 3 to 4 inches of residual, and weigh the herd honestly.',
    ],
    words: [
      { term: 'animal unit', means: '1,000 lb of grazing animal, used to compare herds' },
      { term: 'dry matter', means: 'What is left of a feed when all its water is removed' },
      { term: 'residual', means: 'The height of grass left after grazing, for regrowth' },
      { term: 'acre-inch', means: 'An inch of forage height across an acre; pastures are rated in lb per acre-inch' },
      { term: 'utilization', means: 'The share of the forage the herd actually eats' },
    ],
    homework: {
      deed: 'Clip, dry and weigh a square foot of grass, and size a paddock',
      how: '1. With permission, lay a 1-foot square (four rulers or a bent wire) on a lawn or pasture. 2. Measure the height, then clip everything above 4 inches into a paper bag. 3. Dry it in the sun for a few days until it crumbles, and weigh it on a kitchen scale in grams. 4. Multiply by 96 for lb per acre. 5. Size a one-day paddock for a made-up herd of 10 cows at 1,200 lb. Keep the page and a photo.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'sust202-8',
    title: 'Compost recipes and fixing a pile',
    minutes: 14,
    goals: [
      'Build a three-ingredient compost recipe in the target C:N range',
      'Read a temperature log against the organic compost rule',
      'Name the cause of a pile’s problem from what you see and smell',
    ],
    steps: [
      {
        say: 'In lesson 3 you found the C:N of a two-part mix. Today you build a recipe from three, then judge a real pile from its log and its smell.',
        board: {
          title: 'SUST 202 · Lesson 8: Compost in practice',
          lines: [
            'A three-ingredient recipe',
            'Reading a temperature log',
            'Does it meet the organic rule?',
            'Fixing a pile that misbehaves',
          ],
        },
      },
      { say: 'The method is the same as before, with one more row: carbon in each, nitrogen in each, add them up, divide.' },
      {
        say: 'Here is a worked recipe a small farm might use.',
        board: {
          title: 'Worked recipe (dry weights)',
          lines: [
            'Straw 200 lb: 45% C, 0.5% N → 90 C, 1.0 N',
            'Horse manure 300 lb: 40% C, 1.5% N → 120 C, 4.5 N',
            'Food scraps 100 lb: 45% C, 3% N → 45 C, 3.0 N',
            'Totals: 255 lb C, 8.5 lb N',
            'C:N = 255 ÷ 8.5 = 30 : 1',
          ],
        },
      },
      { say: 'Right on target. Notice the straw alone would be far too high, and the scraps alone far too low. The mix is what works.' },
      {
        solve: {
          title: 'Your recipe',
          prompt: 'You mix 150 lb dry leaves (50% C, 1% N), 200 lb dry cow manure (40% C, 2% N) and 50 lb dry grass clippings (45% C, 4% N). What is the C:N ratio? Give the first number, to one decimal place.',
          answer: 23.7,
          tolerance: 0.3,
          unit: ': 1',
          hints: [
            'Carbon: 150 × 0.50 + 200 × 0.40 + 50 × 0.45.',
            'Carbon = 75 + 80 + 22.5 = 177.5 lb. Nitrogen: 1.5 + 4 + 2 = 7.5 lb.',
            'Divide 177.5 by 7.5.',
          ],
          solution: 'Carbon = 75 + 80 + 22.5 = 177.5 lb. Nitrogen = 1.5 + 4.0 + 2.0 = 7.5 lb. C:N = 177.5 ÷ 7.5 = 23.7 : 1.',
          after: 'Good. A little under 25, so a few extra leaves would nudge it into the middle of the range.',
        },
      },
      { say: 'Real percentages vary with the batch. Big farms send a sample to a lab; a small grower uses a table and adjusts by smell and heat.' },
      { say: 'A recipe is only a start. The pile has to heat. For organic farms, the rule from lesson 3 decides whether it is compost or still raw manure.' },
      {
        lab: {
          title: 'Reading Finn’s windrow log',
          at: 2,
          intro: 'Come over to the mist bed. Finn keeps the log for the farm’s windrow by the hot bin. Let us see whether it passes.',
          steps: [
            { do: 'Read the temperature log', see: 'Daily readings at the core: days 1 to 3 climb from 90°F to 128°F. Days 4 to 20 all read between 135°F and 160°F. Day 21 reads 120°F.' },
            { do: 'Count the qualifying days', ask: 'How many days held 131 to 170°F?', replies: ['15 days', '17 days', '20 days'], right: 1, why: 'Days 4 through 20 is 17 days, all in range. The windrow rule needs at least 15.' },
            { do: 'Read the turning log', ask: 'Finn turned the windrow on days 5, 9 and 14. Does it meet the rule?', replies: ['Yes, the heat was long enough', 'No, a windrow must be turned at least five times', 'Yes, turning does not matter'], right: 1, why: 'The windrow method needs 15 days at 131 to 170°F and at least five turnings, so the outside gets its turn in the hot core. Three is not enough.' },
            { do: 'Ask Finn what happens to this batch', see: 'It still makes good soil, Finn says. But for the organic record, because it holds manure, it is treated like raw manure: 90 or 120 days before harvest.' },
          ],
          record: 'In your own words: why does the rule care how many times a windrow is turned?',
          after: 'The log is as important as the pile. Without it, an inspector has no way to call it compost.',
        },
      },
      {
        say: 'Now troubleshooting. Your nose and a thermometer tell you most of what is wrong.',
        board: {
          title: 'Fixing a pile',
          lines: [
            'Ammonia smell: too much N. Add browns, turn',
            'Rotten-egg smell: too wet, no air. Turn, add browns',
            'Cold and dry: add water to wrung-sponge damp',
            'Cold and damp: too little N, or too small a pile',
            'Aim for at least 3 × 3 × 3 feet',
          ],
        },
      },
      {
        check: {
          ask: 'A pile smells like rotten eggs, and the inside is soggy and matted. What is the cause?',
          replies: ['It is too dry', 'It is too wet and has run out of air', 'It is too hot'],
          right: 1,
          why: 'Rotten-egg smell is hydrogen sulfide, made by microbes that live without oxygen. Turning and mixing in dry browns lets air back in.',
        },
      },
      {
        check: {
          ask: 'A bin of leaves and a little manure is damp but stays at air temperature for weeks. It is 2 feet on a side. What two fixes help most?',
          replies: ['Make it bigger and add nitrogen-rich greens', 'Add sawdust and cover it in plastic', 'Water it heavily every day'],
          right: 0,
          why: 'A small pile loses heat as fast as it makes it, and leaves are carbon-heavy. A pile of about a cubic yard with more greens will heat.',
        },
      },
      {
        say: 'And how do you know it is done? Finished compost passes a few simple checks.',
        board: {
          title: 'Is it finished?',
          lines: [
            'Dark and crumbly; you cannot tell what went in',
            'Smells like a forest floor, not sour',
            'Does not reheat after turning',
            'Seeds sprout well in a jar of it',
          ],
        },
      },
      { say: 'That last check is a germination test. Sow a few radish seeds in a cup of compost and a cup of potting mix. If both sprout alike, it is ready.' },
      { say: 'The mistakes people make here: guessing at the recipe, forgetting to log, and turning too rarely. A five-minute check each day prevents all three.' },
      { say: 'Safety, too. Wear gloves with manure, and wash your hands after. Keep raw manure away from crops near harvest.' },
      {
        explain: {
          ask: 'In your own words: a pile smells of ammonia. Say what is wrong, why, and what you would do.',
          look: ['nitrogen', 'browns', 'carbon', 'turn', 'ratio'],
          model: 'Ammonia means too much nitrogen for the carbon, so the extra escapes as gas. I would mix in dry browns like straw or leaves and turn the pile to bring the C:N back toward 25 to 30.',
        },
      },
      { pause: PAUSE },
      { say: 'That ends practice. Next unit, you go to work: a real farm family asks you how to make the switch to organic.' },
    ],
    recap: [
      'C:N of a recipe = total carbon ÷ total nitrogen from every ingredient’s dry weight; aim for 25 to 30.',
      'An organic windrow needs 15 days at 131–170°F and at least five turnings; a pile that misses is treated as raw manure.',
      'Ammonia means too much N; rotten eggs means too wet and airless; cold means too dry, too small or too little N.',
      'Log the temperature daily, wear gloves with manure, and wash your hands.',
    ],
    words: [
      { term: 'recipe', means: 'The amounts of each ingredient in a compost pile' },
      { term: 'temperature log', means: 'A daily record of the pile’s core temperature' },
      { term: 'anaerobic', means: 'Without oxygen; a soggy pile goes anaerobic and smells' },
      { term: 'turning', means: 'Mixing a pile to bring in air and move the outside to the hot core' },
      { term: 'hydrogen sulfide', means: 'The rotten-egg gas made in an airless pile' },
    ],
    homework: {
      deed: 'Write a compost recipe from your own scraps and check its C:N',
      how: '1. For three days, weigh or estimate your kitchen scraps and any yard browns you could use (leaves, paper, straw). 2. Using a C:N table from an extension site, work out the ratio of a mix of them. 3. Change the amounts until it falls between 25 and 30. 4. Write the recipe on one page with your sums. If you already have a pile, add a smell-and-temperature check to it.',
      link: 'https://compost.css.cornell.edu/calc/cn_ratio.html',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'sust202-9',
    title: 'A client farm wants to go organic',
    minutes: 14,
    goals: [
      'Lay out a transition timeline for a real farm, field by field',
      'List the steps, costs and help available for certification',
      'Write the plan to the client in a short, clear email',
    ],
    steps: [
      {
        say: 'Welcome to the on-the-job unit. For four lessons you work the way an extension agent or farm advisor does: a real case, real documents, real advice.',
        board: {
          title: 'SUST 202 · Lesson 9: A client goes organic',
          lines: [
            'The case: a family farm',
            'Field by field: when can each be organic?',
            'Steps and costs of certification',
            'Telling the client, in writing',
          ],
        },
      },
      { say: 'Your client is the Lindqvist family. They want to sell organic vegetables to their grocer, who pays more for them. They ask you three things.' },
      {
        say: 'Here is their farm, from your first visit and their records.',
        board: {
          title: 'The client’s farm',
          lines: [
            '40 acres hay and pasture: no banned inputs since 2021',
            '20 acres vegetables: synthetic fertilizer, last May 2026',
            'One buyer: a regional grocer',
            'They ask: when, what does it cost, what changes?',
          ],
        },
      },
      {
        check: {
          ask: 'The vegetable fields last got synthetic fertilizer in May 2026. When is their earliest organic harvest?',
          replies: ['Fall 2026', 'After May 2029', 'Spring 2027'],
          right: 1,
          why: 'Land needs 36 months free of banned inputs before harvest. May 2026 plus three years is May 2029, so the first organic harvest comes after that.',
        },
      },
      { say: 'The hay ground is different. If records or signed statements show 36 clean months, a certifier can certify it in the first year.' },
      { say: 'That makes a split operation: some fields organic, some not. It is allowed, but the farm must keep crops, equipment and records clearly apart.' },
      {
        say: 'These are the steps you walk them through, in order.',
        board: {
          title: 'The road to certification',
          lines: [
            'Pick a USDA-accredited certifier (Integrity Database)',
            'Fill in its organic system plan forms',
            'Fix gaps: buffers, storage, seed, records',
            'Apply, pay fees, schedule the inspection',
            'Plan the transition years: rotation, covers, markets',
          ],
        },
      },
      { say: 'Fees vary by certifier and farm size, from a few hundred dollars to a few thousand a year. Ask two or three certifiers for their fee sheets.' },
      {
        say: 'There is help with the cost, and with the learning. Programs change, so check the current terms each year.',
        board: {
          title: 'Help for a farm in transition',
          lines: [
            'Organic Certification Cost Share, through FSA',
            'Has paid back up to 75% of fees, up to $750 a scope',
            'Transition to Organic Partnership Program: mentors',
            'NRCS EQIP: cost share for conservation practices',
          ],
        },
      },
      { say: 'A scope is a kind of operation: crops, livestock, wild crops, or handling. A farm that grows hay and also packs vegetables may hold two.' },
      {
        solve: {
          title: 'What the cost share pays back',
          prompt: 'The certifier charges the Lindqvists $1,400 for the crops scope. The cost share pays back 75% of the fee, up to $750 per scope. How much will they get back?',
          answer: 750,
          unit: 'dollars',
          hints: [
            '75% of $1,400 is 0.75 × 1,400.',
            'That is $1,050, but the payment is capped.',
          ],
          solution: '0.75 × 1,400 = $1,050. The cap is $750 a scope, so they get $750 back and pay $650 themselves.',
          after: 'Right. Always check the cap. A client who expects $1,050 and gets $750 stops trusting your numbers.',
        },
      },
      { say: 'The transition years are the hard ones: organic costs and rules, but conventional prices. Talk to the grocer early about what they will pay, and when.' },
      { say: 'Now the advice goes in writing. A good client email is short: the answer first, then the dates, the costs, and one next step.' },
      {
        code: {
          title: 'Email the client',
          kind: 'write',
          prompt: 'Write a short email to the Lindqvists. Tell them when the vegetable fields can first be harvested as organic, that the hay may go sooner, what help with fees exists, and one next step.',
          starter: 'Hi, you can go organic soon, I guarantee it.',
          tests: [
            { name: 'Between 60 and 160 words', words: [60, 160] },
            { name: 'Gives the vegetable date (2029)', uses: '2029' },
            { name: 'Mentions the hay or pasture', uses: '\\b(hay|pasture)\\b', flags: 'i' },
            { name: 'Mentions the cost share', uses: 'cost[- ]share', flags: 'i' },
            { name: 'Names a certifier as a step', uses: 'certifier', flags: 'i' },
            { name: 'Promises nothing you cannot promise', lacks: 'guarantee|promise', flags: 'i' },
          ],
          hints: [
            'Lead with the answer: the vegetable fields can first be harvested as organic after May 2029.',
            'Then: the hay may be certified sooner if records show 36 clean months; the FSA cost share has paid back up to 75% of fees, up to $750 a scope; and a next step, like calling two certifiers for fee sheets.',
          ],
          solution: 'Hi Karin and Erik,\n\nThank you for the visit. The vegetable fields last got synthetic fertilizer in May 2026, so their first organic harvest can come after May 2029. The hay and pasture may be certified sooner, if your records show 36 months with no banned inputs.\n\nThe FSA cost share has paid back up to 75% of certification fees, up to $750 a scope, and free transition mentors are available.\n\nNext step: I will send you two certifier fee sheets this week, and we can choose one together.\n\nBest,\nSam',
          review: 'The professor looks for the date first, the split between hay and vegetables, the help with fees with its cap, and one concrete next step, in plain short sentences with no promises.',
          after: 'That is an email a farm family can act on. Dates, money and a next step, and nothing they will have to un-learn later.',
        },
      },
      {
        check: {
          ask: 'Erik asks you to leave the May 2026 fertilizer off the field history so the vegetables qualify sooner. What do you do?',
          replies: ['Agree, since it was only one application', 'Refuse: a false record is fraud and can cost fines and certification', 'Leave it off but tell the certifier privately'],
          right: 1,
          why: 'Organic rests on honest records. Selling falsely as organic can bring civil fines and loss of certification, and it would end your work as an advisor too.',
        },
      },
      {
        note: {
          prompt: 'Write the five steps to certification, and one place a farm in transition can get help.',
          example: 'Pick a certifier, write the plan, fix gaps, apply and be inspected, plan the transition years. Help: the FSA cost share, or a TOPP mentor.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time you are on the other side of the table: the inspector arrives, and you follow the records from a sale back to a field.' },
    ],
    recap: [
      'Plan field by field: each field’s 36 months run from its own last banned input; a split operation keeps organic apart.',
      'Steps: choose an accredited certifier, write the plan, fix gaps, apply and be inspected, plan the transition years.',
      'Help exists: the FSA cost share (check the current cap), transition mentors and NRCS EQIP.',
      'Tell the client in writing: the answer first, then dates, costs and one next step. Never falsify a record.',
    ],
    words: [
      { term: 'split operation', means: 'A farm that grows both organic and non-organic crops, kept clearly apart' },
      { term: 'scope', means: 'A kind of organic operation: crops, livestock, wild crops or handling' },
      { term: 'cost share', means: 'A program that pays back part of a farm’s cost' },
      { term: 'extension agent', means: 'A university advisor who brings research to farmers and gardeners' },
      { term: 'FSA', means: 'The USDA Farm Service Agency, which runs the certification cost share' },
    ],
    homework: {
      deed: 'Find two certifiers for your state and compare their fees and forms',
      how: '1. Open the USDA Organic Integrity Database and find two certifiers that work in your state. 2. Visit each one’s website and find its fee sheet and its organic system plan forms. 3. Make a short table: name, base fee, inspection fee, how to apply. 4. Write two sentences on which one you would suggest to a small vegetable farm, and why.',
      link: 'https://organic.ams.usda.gov/integrity',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'sust202-10',
    title: 'Inspection day: the audit from both sides',
    minutes: 14,
    goals: [
      'Follow the parts of an organic inspection in order',
      'Run a mass balance and a traceback from a farm’s records',
      'Know what happens after a noncompliance, and the inspector’s limits',
    ],
    steps: [
      {
        say: 'Today the inspector comes. You will see the day from her side and the farmer’s, because a good advisor prepares a client for both.',
        board: {
          title: 'SUST 202 · Lesson 10: Inspection day',
          lines: [
            'How an inspection runs',
            'Mass balance and traceback',
            'When something is wrong',
            'New rules: Strengthening Organic Enforcement',
          ],
        },
      },
      {
        say: 'Most inspections follow the same shape.',
        board: {
          title: 'How an inspection runs',
          lines: [
            'Opening meeting: scope and changes to the plan',
            'Walk the fields, storage and equipment',
            'Audit records: mass balance and traceback',
            'Exit interview: issues found, signatures',
            'The report goes to the certifier, who decides',
          ],
        },
      },
      { say: 'The inspector observes and reports. She does not decide, and she may not give advice on how to fix a problem. That keeps her independent.' },
      {
        check: {
          ask: 'During the walk, the farmer asks the inspector which brand of fertilizer would solve his problem. What should she do?',
          replies: ['Recommend her favorite brand', 'Decline to advise, and note the question for the report if it matters', 'Phone the brand for a discount'],
          right: 1,
          why: 'Inspectors must avoid conflicts of interest, so they do not consult for the farms they inspect. The farmer can ask an advisor, an extension agent or the certifier’s staff about the rules.',
        },
      },
      { say: 'The heart of the day is the records audit. Two tests do most of the work: the mass balance and the traceback.' },
      {
        say: 'A mass balance asks whether the numbers could be true.',
        board: {
          title: 'Mass balance and traceback',
          lines: [
            'Expected = acres × a normal yield',
            'Compare with the harvest log and the sales',
            'Sales above harvest plus purchases: explain it',
            'Traceback: one sale → lot → field → inputs',
          ],
        },
      },
      {
        lab: {
          title: 'Audit the squash',
          at: 0,
          intro: 'Come to the demonstration table. Marisol laid out a farm’s field map, harvest log and sales invoices. You are the inspector.',
          steps: [
            { do: 'Read the field map', see: 'Field C: 3 acres of winter squash. The county’s normal yield is about 12,000 lb per acre, so the farm might expect around 36,000 lb.' },
            { do: 'Add up the harvest log', see: 'The harvest entries for Field C add to 34,500 lb, close to what the acres should give.' },
            { do: 'Add up the sales invoices', ask: 'Sales of organic squash add to 41,000 lb, with no purchases. What do you write?', replies: ['All is well', 'Sales are 6,500 lb above the harvest; ask for the explanation', 'The farm is cheating; close the file'], right: 1, why: 'The gap needs an answer. It may be a missing harvest page or squash bought from another farm. The inspector records it and asks; the certifier decides.' },
            { do: 'Trace one invoice back', see: 'Invoice 112, lot C-0915, leads to Field C, harvested September 15. The input log shows only compost, with its label on file. That chain holds.' },
          ],
          record: 'In your own words: why does a mass balance catch problems that a field walk would miss?',
          after: 'That is the audit that finds organic fraud. Most farms pass it easily. The ones that do not usually have a hole in their paperwork.',
        },
      },
      {
        solve: {
          title: 'The size of the gap',
          prompt: 'A farm grew 5 acres of organic potatoes. Its harvest log shows 92,000 lb. It bought 8,000 lb of certified organic potatoes from a neighbor, with the certificate on file. Its invoices show 108,000 lb sold as organic. How many pounds are unexplained?',
          answer: 8000,
          unit: 'lb',
          hints: [
            'What the farm could honestly sell = harvest + certified purchases.',
            '92,000 + 8,000 = 100,000 lb. Compare with what it sold.',
          ],
          solution: 'Available = 92,000 + 8,000 = 100,000 lb. Sold = 108,000 lb. Unexplained = 108,000 − 100,000 = 8,000 lb.',
          after: 'Right. Notice the purchase counts only because its certificate is on file. Without that, the gap would be 16,000 lb.',
        },
      },
      {
        say: 'If something is wrong, the process is set out in the rules.',
        board: {
          title: 'When something is wrong',
          lines: [
            'The certifier sends a notice of noncompliance',
            'The farm answers with a corrective action',
            'Fixed: the matter is closed',
            'Not fixed: proposed suspension or revocation',
            'The farm may appeal',
          ],
        },
      },
      { say: 'Suspension means the farm may not sell as organic for a time. Revocation is worse: the farm cannot be certified again for five years.' },
      { say: 'Most notices are small: a missing label, an old map. A clear corrective action, sent on time, closes them. That is where an advisor earns her fee.' },
      {
        say: 'One more thing changed recently. Every advisor should know it.',
        board: {
          title: 'Strengthening Organic Enforcement',
          lines: [
            'In force since March 2024',
            'More traders and brokers must be certified',
            'Each plan includes fraud prevention',
            'Imports need an NOP import certificate',
            'Certifiers do more supply chain audits',
          ],
        },
      },
      { say: 'The rule came after some large frauds, like ship-loads of grain sold as organic that was not. It made the paper trail longer, and stronger.' },
      {
        check: {
          ask: 'A notice says the farm’s buffer along the road is too narrow. What is the best response?',
          replies: ['Ignore it until next year', 'Send a corrective action: a wider buffer on the map, its crop logged as conventional', 'Ask the inspector to change her report'],
          right: 1,
          why: 'A corrective action fixes the problem and shows how it will stay fixed, with dates. Ignoring a notice can lead to suspension.',
        },
      },
      { say: 'Prepare a client with a mock audit a month before: pick three sales and trace each back. If you can, they can.' },
      {
        explain: {
          ask: 'In your own words: explain to a farmer what a mass balance is and how to be ready for one.',
          look: ['harvest', 'sales', 'purchases', 'records', 'lot'],
          model: 'The inspector checks that what you sold as organic is not more than you harvested plus what you bought certified. Keep harvest and sales logs with lot numbers, and file every purchase certificate.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time you leave the paperwork and test the soil itself, for a client who wants proof that her grazing is working.' },
    ],
    recap: [
      'An inspection: opening meeting, field walk, records audit, exit interview; the certifier decides, and inspectors do not advise.',
      'Mass balance: sales must not exceed harvest plus certified purchases. Traceback follows one sale to its field.',
      'A noncompliance is answered with a corrective action; if it is not fixed, suspension or revocation may follow.',
      'Strengthening Organic Enforcement (2024) added fraud prevention plans, import certificates and more audits.',
    ],
    words: [
      { term: 'mass balance', means: 'A check that sales match what was grown and bought' },
      { term: 'traceback', means: 'Following one sale back through its lot to the field and inputs' },
      { term: 'exit interview', means: 'The talk at the end of an inspection where issues are named' },
      { term: 'noncompliance', means: 'A failure to meet a rule, named in writing by the certifier' },
      { term: 'corrective action', means: 'What a farm does, and shows, to fix a noncompliance' },
      { term: 'Strengthening Organic Enforcement', means: 'The 2024 USDA rule that tightened organic fraud controls' },
    ],
    homework: {
      deed: 'Run a mock traceback and mass balance on your own food records',
      how: '1. Choose one food you bought this month, like eggs or apples. 2. Find the receipts and write how much you bought. 3. Write how much you have used and how much is left. Does it add up? 4. Then pick one item with a lot code or a brand, and trace it back as far as the package and the brand website let you. Write the chain on one page.',
      link: 'https://www.ams.usda.gov/rules-regulations/strengthening-organic-enforcement',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'sust202-11',
    title: 'Measuring soil health for a client',
    minutes: 14,
    goals: [
      'Run simple in-field soil health tests the way NRCS staff do',
      'Work out an infiltration rate and compare two fields fairly',
      'Point a client to the NRCS programs that fit the practice',
    ],
    steps: [
      {
        say: 'Your client today is Dana Ruiz. Three years ago she switched her pasture to rotational grazing. A buyer asks her for proof the soil is improving.',
        board: {
          title: 'SUST 202 · Lesson 11: Measuring soil health',
          lines: [
            'The client’s question',
            'Tests you do in the field',
            'Comparing fairly',
            'Programs that can help',
          ],
        },
      },
      { say: 'Soil health is measured two ways. A lab test gives numbers like organic matter and pH. Field tests show how the soil works, today.' },
      {
        say: 'These field tests come from the USDA NRCS soil quality kit. A trowel, a ring and a water bottle are most of what you need.',
        board: {
          title: 'In-field soil health tests',
          lines: [
            'Infiltration: time 1 inch of water to soak in',
            'Slake: does a dry clod hold together in water?',
            'Earthworms: count them in a shovelful',
            'Cover and roots: look, dig and photograph',
          ],
        },
      },
      { say: 'The NRCS ring is 6 inches across. About 444 mL of water fills it 1 inch deep. You time how long that inch takes to disappear.' },
      {
        lab: {
          title: 'Two fields, two rings',
          at: 0,
          intro: 'Come to the demonstration table. Marisol brought soil from Dana’s grazed pasture and from a tilled field next door.',
          steps: [
            { do: 'Pour 1 inch into the pasture ring', see: 'The water soaks in steadily. Your stopwatch reads 12 minutes when the last shine leaves the surface.' },
            { do: 'Pour 1 inch into the tilled-field ring', see: 'The water sits on a sealed crust. It takes 40 minutes to soak in.' },
            { do: 'Drop a dry clod from each into water', ask: 'The pasture clod holds its shape. The tilled one falls apart in seconds. What does that show?', replies: ['The pasture soil has stable aggregates, glued by roots and microbes', 'The tilled soil has more organic matter', 'The water was colder in one jar'], right: 0, why: 'Living roots, fungi and microbes glue soil into aggregates that hold in water. Tillage breaks them, so the clod slakes apart and the surface crusts.' },
            { do: 'Count worms in a shovelful from each', see: 'Eleven earthworms in the pasture sample; two in the tilled one. Worms follow food and cover.' },
          ],
          record: 'In your own words: which of these tests would convince a buyer most, and why?',
          after: 'Simple tests, and they tell a story a buyer can see. Photographs of the two clods are often the strongest page of a report.',
        },
      },
      {
        say: 'Infiltration is usually given as a rate, in inches per hour.',
        board: {
          title: 'Infiltration rate',
          lines: [
            'Rate = inches of water ÷ hours to soak in',
            '1 inch in 30 minutes = 1 ÷ 0.5 = 2 in/hr',
            'Run the second inch: the first wets dry soil',
            'Take three spots a field and average them',
          ],
        },
      },
      {
        solve: {
          title: 'The pasture’s rate',
          prompt: 'In Dana’s pasture, 1 inch of water soaked in after 12 minutes. What is the infiltration rate in inches per hour?',
          answer: 5,
          unit: 'inches per hour',
          hints: [
            '12 minutes is 12 ÷ 60 of an hour.',
            '12 ÷ 60 = 0.2 hours. Divide 1 inch by 0.2.',
          ],
          solution: '12 minutes = 0.2 hours. Rate = 1 ÷ 0.2 = 5 inches per hour.',
          after: 'Right. And the tilled field, at 40 minutes, is only 1.5 inches per hour. Rain runs off it.',
        },
      },
      {
        check: {
          ask: 'Dana tested her pasture in a wet April and the neighbor’s field in a dry August. Is the comparison fair?',
          replies: ['Yes, a test is a test', 'No: compare at the same season and soil moisture', 'Yes, if she averages them'],
          right: 1,
          why: 'Moisture changes infiltration a lot. Fair comparisons use the same season, the same moisture, and several spots per field.',
        },
      },
      {
        say: 'Before you report, check the test was fair.',
        board: {
          title: 'Comparing fairly',
          lines: [
            'Same season and similar soil moisture',
            'Same soil type: check the Web Soil Survey',
            'Several spots per field, averaged',
            'Write down the date, weather and spot',
          ],
        },
      },
      { say: 'A lab soil test adds numbers to the story. Organic matter changes slowly, often a tenth of a percent a year or less, so look across years.' },
      { say: 'Dana’s numbers: 5 inches an hour in her pasture against 1.5 next door. That is over three times faster, and it means less runoff in a storm.' },
      { say: 'Now help for the client. The USDA NRCS gives free planning help, and it pays a share of approved conservation practices.' },
      {
        say: 'NRCS describes each practice in a numbered standard. A client who names the standard is easy to help.',
        board: {
          title: 'NRCS practice standards and programs',
          lines: [
            'Prescribed Grazing (528), Cover Crop (340)',
            'No-Till (329), Nutrient Management (590)',
            'EQIP: cost share for practices',
            'CSP: pays for conservation already in place',
            'Start at the local USDA Service Center',
          ],
        },
      },
      {
        check: {
          ask: 'Which sentence belongs in your report to Dana’s buyer?',
          replies: ['“The soil is totally healed.”', '“Pasture took in water over 3 times faster than tilled ground (3 spots, May 2026).”', '“Grazing always builds soil.”'],
          right: 1,
          why: 'A good report gives the measurement, how it was taken and when. Sweeping claims cannot be checked and will not survive a buyer’s questions.',
        },
      },
      { say: 'A report like this is often two pages: what was measured, how, the results with photos, and what to watch next year.' },
      {
        explain: {
          ask: 'In your own words: tell Dana what two tests you would repeat each year and how to keep the comparison fair.',
          look: ['infiltration', 'slake', 'season', 'moisture', 'same spot', 'average'],
          model: 'I would repeat the infiltration and slake tests every May, at the same marked spots, with similar moisture, and average three spots in each field. Then the change is real, not the weather.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time: you help a farm describe all this to shoppers, honestly, when the word regenerative has no legal definition.' },
    ],
    recap: [
      'Field tests show how soil works: infiltration, slake, earthworms, cover and roots. Lab tests add organic matter and pH.',
      'Infiltration rate = inches ÷ hours; compare at the same season and moisture, several spots, same soil type.',
      'NRCS gives free planning help and cost share (EQIP, CSP) for standards like Prescribed Grazing 528 and Cover Crop 340.',
      'Report measurements with how and when they were taken, and photos; avoid sweeping claims.',
    ],
    words: [
      { term: 'infiltration rate', means: 'How fast water soaks into soil, in inches per hour' },
      { term: 'slake test', means: 'Dropping a dry clod in water to see if its aggregates hold' },
      { term: 'aggregate', means: 'A crumb of soil particles glued together by roots, fungi and microbes' },
      { term: 'NRCS', means: 'The USDA Natural Resources Conservation Service' },
      { term: 'EQIP', means: 'Environmental Quality Incentives Program, NRCS cost share for practices' },
      { term: 'practice standard', means: 'An NRCS document, with a number, defining a conservation practice' },
    ],
    homework: {
      deed: 'Do a can infiltration test in two spots and write a short result',
      how: '1. Cut both ends off a large food can, or use a 6-inch pipe. Wear gloves: cut edges are sharp. 2. With permission, press it 3 inches into the ground in two places: a lawn or bed, and a path or bare spot. 3. Pour in 1 inch of water and time how long it takes to soak in. Repeat with a second inch. 4. Work out each rate in inches per hour, and write three sentences comparing them, with the date and the weather. Look up your soil type in the Web Soil Survey.',
      link: 'https://websoilsurvey.nrcs.usda.gov/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'sust202-12',
    title: 'Honest claims: regenerative labels and marketing',
    minutes: 13,
    goals: [
      'Tell a legal label from a private one and from a word with no rules',
      'Name the main regenerative certifications and what they require',
      'Write product copy that is specific, true and backed by records',
    ],
    steps: [
      {
        say: 'Your last client this unit is a small flour mill. It buys wheat from farms that use cover crops and no-till, and wants to say “regenerative.”',
        board: {
          title: 'SUST 202 · Lesson 12: Honest claims',
          lines: [
            'What “regenerative” means legally',
            'The certifications that exist',
            'Rules for any green claim',
            'Writing copy you can prove',
          ],
        },
      },
      {
        say: 'Start with the law. Organic is defined by federal rule. Regenerative is not.',
        board: {
          title: 'Regenerative: the legal picture',
          lines: [
            'No federal legal definition in the U.S.',
            'Private programs set their own rules',
            'Regenerative Organic Certified: USDA organic first',
            'Certified Regenerative, by A Greener World',
            'Land to Market: measured outcomes (EOV)',
          ],
        },
      },
      { say: 'Regenerative Organic Certified adds soil, animal welfare and fair labor rules on top of organic. It is often called the strictest of the three.' },
      { say: 'Land to Market, from the Savory Institute, works differently. It verifies measured results on the land, such as ground cover, not practices.' },
      {
        check: {
          ask: 'A box says “regenerative” with no logo or program named. What does that tell you for sure?',
          replies: ['The farm follows a federal standard', 'Only that the company chose the word; ask what practices it means', 'The product is also organic'],
          right: 1,
          why: 'With no legal definition, the word alone guarantees nothing. A named certification, or a list of specific practices with proof, tells you something.',
        },
      },
      {
        say: 'Whatever the word, the same rules keep a claim honest.',
        board: {
          title: 'Rules for any green claim',
          lines: [
            'Be specific: say what you do',
            'Have proof on file: records, tests, certificates',
            'No vague “eco-friendly” with nothing behind it',
            'The FTC Green Guides cover environmental claims',
            '“Organic” only if certified, or exempt and true',
          ],
        },
      },
      { say: 'The FTC is the Federal Trade Commission. Its Green Guides warn against broad claims like “eco-friendly” unless the seller says exactly what is meant.' },
      { say: 'States can act too, and buyers sue. A vague claim that cannot be proved is a risk to the client, not just a style problem.' },
      {
        say: 'Here is the difference in practice.',
        board: {
          title: 'Turning practices into words',
          lines: [
            'Weak: “Planet-saving regenerative flour”',
            'Strong: “Wheat grown with no-till and winter cover”',
            'Strong: “Our three farms, named on our website”',
            'Strong: “Soil tests each spring; results online”',
          ],
        },
      },
      { say: 'Specific claims sell better, too. A shopper who reads “no-till and winter cover” learns something. “Planet-saving” teaches nothing.' },
      {
        code: {
          title: 'Write the flour bag',
          kind: 'write',
          prompt: 'Write the short text for the mill’s flour bag. Its wheat comes from three farms that use no-till and winter cover crops. The flour is not certified organic, and no regenerative program certifies it.',
          starter: 'Planet-saving organic regenerative flour that heals the earth!',
          tests: [
            { name: 'Between 30 and 90 words', words: [30, 90] },
            { name: 'Names a real practice (no-till, cover crop)', uses: 'no-till|cover crop', flags: 'i' },
            { name: 'Does not say organic', lacks: '\\borganic\\b', flags: 'i' },
            { name: 'No vague claims (planet, eco-friendly, heals)', lacks: 'planet|eco-friendly|heal|save the earth|green\\b', flags: 'i' },
            { name: 'Points to proof or a place to learn more', uses: 'website|visit|ask|records|test', flags: 'i' },
          ],
          hints: [
            'Start with where the wheat comes from and the two practices.',
            'Then say where a shopper can check: the farms named on the website, or the soil tests posted each spring.',
          ],
          solution: 'Our wheat comes from three family farms in the valley. Each one plants without tilling the soil and keeps a winter cover crop on every field. We are not certified by any program, so we tell you exactly what we do. Meet the farms and see their soil tests on our website.',
          review: 'The professor looks for specific practices, a plain word about certification, no vague environmental promises, and a way for the shopper to check.',
          after: 'That copy would survive a buyer’s question, an inspector’s visit and a lawyer’s reading. That is what honest marketing means.',
        },
      },
      { say: 'One more trap: old words used loosely. “Natural” on produce has no farm-practice rules behind it, and “organic” has strict ones.' },
      { say: 'And a small farm has its own rule for the word organic. Here it is as a question.' },
      {
        check: {
          ask: 'A farm sells $4,000 a year of produce, follows every organic rule, and is not certified. What may its sign say?',
          replies: ['“USDA Organic,” with the seal', '“Organic,” without the USDA seal, since it is exempt', 'Nothing about how it grows'],
          right: 1,
          why: 'Farms selling $5,000 or less of organic products a year are exempt from certification. They must follow the rules and may say organic, but may not use the USDA seal.',
        },
      },
      {
        note: {
          prompt: 'Write one vague green claim you have seen on a product, and rewrite it as a specific claim that could be proved.',
          example: '“Earth-friendly coffee” → “Grown under shade trees; certified by …”',
        },
      },
      { pause: PAUSE },
      { say: 'That ends the on-the-job unit. Next, your own project: four lessons, one patch of ground, and a result you can show.' },
    ],
    recap: [
      'Organic is a federal legal term; regenerative has no legal definition in the U.S.',
      'Programs like Regenerative Organic Certified, Certified Regenerative and Land to Market set their own rules.',
      'Honest claims are specific and backed by records; the FTC Green Guides warn against vague green claims.',
      'Exempt farms selling $5,000 or less may say organic if true, but may not use the USDA seal.',
    ],
    words: [
      { term: 'regenerative', means: 'Farming meant to rebuild soil and ecosystems; no U.S. legal definition' },
      { term: 'Regenerative Organic Certified', means: 'A private label that adds soil, animal and labor rules to USDA organic' },
      { term: 'Ecological Outcome Verification', means: 'Land to Market’s method of measuring results on the land' },
      { term: 'Green Guides', means: 'FTC guidance on environmental marketing claims' },
      { term: 'greenwashing', means: 'Making a product sound greener than it is' },
    ],
    homework: {
      deed: 'Audit three green food claims and rewrite one honestly',
      how: '1. Find three food products, in a store or online, that make an environmental claim (regenerative, sustainable, eco-friendly, climate-smart). 2. For each, write the exact claim and whether a named program or proof stands behind it. 3. Rewrite the vaguest one as a specific claim the company could prove. Keep the page and photos of the labels.',
      link: 'https://www.ftc.gov/news-events/topics/truth-advertising/green-guides',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'sust202-13',
    title: 'Your project: plan a soil-building trial',
    minutes: 13,
    goals: [
      'Choose a real patch of ground and one regenerative practice for it',
      'Set up a fair trial: a treated half and an untouched control',
      'Take baseline measurements you can repeat later',
    ],
    steps: [
      {
        say: 'Welcome to your project. For four lessons you run a real soil-building trial on ground you can use, and finish with a report you can show.',
        board: {
          title: 'SUST 202 · Lesson 13: Plan your trial',
          lines: [
            'One patch, two halves',
            'One practice, picked for the season',
            'Baseline measurements',
            'The one-page plan',
          ],
        },
      },
      {
        say: 'Here is the shape of the project. It is small on purpose, so you can finish it well.',
        board: {
          title: 'Your project',
          lines: [
            'A patch: a garden bed, a plot, or two large pots',
            'Two halves: treated and control',
            'One practice: cover crop, compost, or mulch',
            'Measure before, during and after',
            'Finish with a one-page report and photos',
          ],
        },
      },
      { say: 'Use ground you have the right to use: your yard, a community garden plot, or a friend’s bed with permission. No yard? Two big pots on a balcony work.' },
      { say: 'The control half gets no treatment. Without it, you cannot tell whether a change came from your practice or from the weather.' },
      {
        say: 'Pick the practice that fits the season you are in now.',
        board: {
          title: 'Pick your practice by season',
          lines: [
            'Late summer to fall: sow cereal rye or oats as a cover',
            'Spring: an inch of compost, then 2 to 3 inches of mulch',
            'Summer: buckwheat, a fast cover, flowers in about 6 weeks',
            'Winter: plan and start compost; sow in spring',
          ],
        },
      },
      {
        check: {
          ask: 'It is early December and the ground is cold. Which start fits best?',
          replies: ['Sow buckwheat today', 'Take baseline measurements, start compost, and sow in spring', 'Spread raw manure on a bed of winter greens'],
          right: 1,
          why: 'Buckwheat dies at the first frost, and raw manure near food you will eat soon is unsafe. Measure now and start compost, then sow when the soil warms.',
        },
      },
      {
        say: 'Next, measure the starting point. Use the tests from lesson 11, on both halves.',
        board: {
          title: 'Baseline measurements',
          lines: [
            'A photo from a marked spot, same angle each time',
            'Percent of bare soil you can see',
            'Can infiltration: time 1 inch to soak in',
            'Slake test and an earthworm count',
            'The date, the weather, and soil moisture',
          ],
        },
      },
      { say: 'Mark your photo spot with a stake or a stone. A before-and-after pair from the same angle is the best page of any report.' },
      { say: 'In pots, skip the worm count and use a smaller can for infiltration. Write down what you changed, so a reader understands.' },
      { say: 'Now the seed sum. Garden rates are given per 1,000 square feet. Here is one you will meet.' },
      {
        solve: {
          title: 'Seed for your bed',
          prompt: 'Your treated half is a bed 4 feet by 8 feet. You broadcast cereal rye at 3 lb per 1,000 square feet. How many ounces of seed do you need? Give one decimal place.',
          answer: 1.5,
          tolerance: 0.1,
          unit: 'ounces',
          hints: [
            'Area = 4 × 8 = 32 square feet. That is 32 ÷ 1,000 of the rate.',
            '3 × 0.032 = 0.096 lb. There are 16 ounces in a pound.',
          ],
          solution: 'Area = 32 sq ft. Seed = 3 lb × 32 ÷ 1,000 = 0.096 lb. In ounces: 0.096 × 16 = 1.5 oz, about a small handful.',
          after: 'Right. A one-pound bag of rye covers many beds. Share the rest with a neighbor.',
        },
      },
      {
        say: 'Last, the plan page. It fits on one side of paper.',
        board: {
          title: 'The one-page plan',
          lines: [
            'Question: will this practice improve this soil?',
            'Site, size, and the two halves',
            'Practice, materials and dates',
            'What you will measure, and when',
            'What would count as better',
          ],
        },
      },
      { say: 'Safety: wear gloves with soil and manure and wash your hands. In the U.S., call or click 811 before deep digging, like posts or trees.' },
      {
        check: {
          ask: 'Which question is best for your plan?',
          replies: ['“Is regenerative farming good?”', '“Will a rye cover make water soak into my bed faster by May?”', '“How do I save the soil?”'],
          right: 1,
          why: 'A good project question is small, specific and measurable on your own ground, with a date. The others are too big to answer with one bed.',
        },
      },
      {
        note: {
          prompt: 'Write your project question, your site, and the practice you chose.',
          example: 'Will a rye cover make water soak in faster by May? Bed 2 in my yard, east half treated. Rye sown at 3 lb per 1,000 sq ft.',
        },
      },
      { pause: PAUSE },
      { say: 'Your homework is the real first step: write the plan and take the baseline. Next lesson, you put the practice in the ground.' },
    ],
    recap: [
      'One patch, two halves: a treated half and an untouched control, on ground you have the right to use.',
      'Pick one practice for the season: a cover crop, compost, or mulch.',
      'Baseline: photo from a marked spot, bare soil, infiltration, slake, worms, date and weather.',
      'Write a one-page plan with a small, specific, measurable question.',
    ],
    words: [
      { term: 'trial', means: 'A small test that compares a treatment with a control' },
      { term: 'control', means: 'The half left untreated, for comparison' },
      { term: 'baseline', means: 'The measurements taken before you change anything' },
      { term: 'photo point', means: 'A marked spot where every photo is taken from the same angle' },
      { term: '811', means: 'The U.S. number to call before digging, so buried lines are marked' },
    ],
    homework: {
      deed: 'Write your one-page trial plan and take your baseline measurements',
      how: '1. Choose your patch and get permission if it is not yours. 2. Mark the treated and control halves, and a photo point. 3. Write the one-page plan: question, site, practice, measurements, what counts as better. 4. Take the baseline on both halves: photo, bare soil percent, can infiltration, slake test, worms, date and weather. Keep it all in one file or notebook.',
      link: 'https://www.nrcs.usda.gov/conservation-basics/natural-resource-concerns/soils/soil-health',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'sust202-14',
    title: 'Your project: put the practice in the ground',
    minutes: 13,
    goals: [
      'Sow a cover crop or lay compost and mulch the right way',
      'Work out the materials your patch needs',
      'Keep a project log that would satisfy an inspector',
    ],
    steps: [
      {
        say: 'Today you do the work. The plan is written and the baseline is taken. Now the practice goes in, and the log begins.',
        board: {
          title: 'SUST 202 · Lesson 14: Do the work',
          lines: [
            'Sowing a cover crop well',
            'Compost and mulch: how much, how deep',
            'Your project log',
            'What can go wrong in the first weeks',
          ],
        },
      },
      {
        say: 'If you chose a cover crop, these steps make the difference between a thick stand and a bare bed.',
        board: {
          title: 'Sowing a cover crop',
          lines: [
            'Clear old crop and loosen only the top inch',
            'Scatter seed evenly, half one way, half across',
            'Rake it in, about half an inch deep',
            'Water gently; keep moist until it sprouts',
            'Leave the control half exactly as it was',
          ],
        },
      },
      {
        lab: {
          title: 'Sowing a test strip',
          at: 0,
          intro: 'Come to the demonstration table. Marisol filled two flats with garden soil. You will sow rye in one, the way you will at home.',
          steps: [
            { do: 'Scatter seed in two passes', see: 'Half the seed goes one way, half across. The seed lies about half an inch apart, with no bare patches and no clumps.' },
            { do: 'Choose how to cover it', ask: 'Should you rake the seed in or leave it on top?', replies: ['Leave it on top, where birds and drying get it', 'Rake it in about half an inch, then firm the soil', 'Bury it 3 inches deep'], right: 1, why: 'Rye sprouts best when it touches moist soil, about half an inch down. On top, birds eat it and it dries out; too deep, it runs out of food before reaching light.' },
            { do: 'Water with a fine rose', see: 'The water soaks in without washing seed into piles. You mark the flat with the date and the seeding rate.' },
            { do: 'Check the flat five days later', see: 'Thin green spikes cover the flat evenly. A gap in one corner shows where the seed was scattered too thin.' },
          ],
          record: 'In your own words: what will you do differently when you sow your own bed?',
          after: 'An even stand starts with an even hand. Sow in two passes, and you rarely leave gaps.',
        },
      },
      { say: 'If you chose compost and mulch, the order matters: compost first, on the surface, then mulch on top. No digging needed.' },
      {
        say: 'Here are the amounts that work for a garden bed.',
        board: {
          title: 'Compost and mulch',
          lines: [
            'Compost: about 1 inch over the surface',
            'Mulch: 2 to 3 inches of straw, leaves or chips',
            'Keep mulch an inch away from plant stems',
            'Volume (cu ft) = area (sq ft) × depth (in) ÷ 12',
          ],
        },
      },
      {
        solve: {
          title: 'How many bags?',
          prompt: 'Your treated half is 4 feet by 8 feet. You want 1 inch of compost. Compost is sold in bags of 1.5 cubic feet. How many bags do you need to buy?',
          answer: 2,
          unit: 'bags',
          hints: [
            'Volume = 32 sq ft × 1 inch ÷ 12.',
            'That is about 2.67 cubic feet. Divide by 1.5 and round up.',
          ],
          solution: 'Area = 32 sq ft. Volume = 32 × 1 ÷ 12 = 2.67 cu ft. Bags = 2.67 ÷ 1.5 = 1.78, so buy 2 bags.',
          after: 'Right. Always round up for bags. Or use your own compost, which is free.',
        },
      },
      { say: 'Never bury the mulch. On top, it shades out weeds, holds water, and feeds worms and fungi as it breaks down.' },
      { say: 'If you buy compost, keep the bag label. That is your input record, just as on a certified farm.' },
      {
        say: 'Start your project log today. Keep it as you would for an inspector.',
        board: {
          title: 'Your project log',
          lines: [
            'Date, weather, and what you did',
            'Every input: product, brand, amount',
            'Seed: kind, rate, source',
            'What you see: sprouts, pests, dry spells',
            'A photo from the photo point each week',
          ],
        },
      },
      {
        check: {
          ask: 'A week after sowing, half the bed is bare and birds are busy there. What do you log and do?',
          replies: ['Nothing, it will fill in', 'Log it, re-sow the bare part, rake it in and cover lightly with straw', 'Start the project over in another yard'],
          right: 1,
          why: 'Birds love seed on the surface. Re-sow, rake in and cover lightly. Logging it keeps the record honest, because a re-sown part may lag behind.',
        },
      },
      { say: 'The first weeks bring three common troubles: dry spells, birds, and someone mowing or digging your control by mistake.' },
      { say: 'For dry spells, water deeply once or twice a week. For birds, a light layer of straw over the seed hides it until it sprouts.' },
      { say: 'Tell anyone who shares the space what the stakes mean. A sign saying “soil trial, please do not disturb” helps.' },
      {
        check: {
          ask: 'A dry week hits. Should you water the control half too?',
          replies: ['Yes, water both halves the same way', 'No, only water the treated half', 'Water neither'],
          right: 0,
          why: 'Everything but the practice must stay the same on both halves. If only one half gets water, you cannot tell whether a change came from the practice.',
        },
      },
      { say: 'That last idea is the heart of a fair trial: change one thing only. Everything else, both halves share.' },
      {
        explain: {
          ask: 'In your own words: explain why your log should list every input and every watering, on both halves.',
          look: ['fair', 'control', 'compare', 'record', 'same'],
          model: 'The trial compares one practice against a control. If I do not record every input and watering, I cannot show both halves were treated the same except for the practice.',
        },
      },
      { pause: PAUSE },
      { say: 'Your homework is to do it: sow or spread, and start the log. Next lesson, you check the results and improve what you can.' },
    ],
    recap: [
      'Sow a cover in two passes, rake it about half an inch in, water gently, and leave the control as it was.',
      'Compost about 1 inch on the surface, then 2 to 3 inches of mulch; volume = area × depth ÷ 12.',
      'Keep a log like an inspector’s: date, weather, inputs, seed, what you see, and a weekly photo.',
      'Change one thing only: water and care for both halves the same.',
    ],
    words: [
      { term: 'stand', means: 'How evenly and thickly a sown crop comes up' },
      { term: 'broadcast', means: 'Scattering seed over the surface instead of planting it in rows' },
      { term: 'mulch', means: 'A layer of straw, leaves or chips that covers the soil' },
      { term: 'project log', means: 'A dated record of everything done and seen in the trial' },
      { term: 'fair test', means: 'A comparison where only the thing being tested differs' },
    ],
    homework: {
      deed: 'Sow your cover or spread your compost and mulch, and start your log',
      how: '1. Do the practice on your treated half: sow the cover crop in two passes and rake it in, or lay 1 inch of compost and 2 to 3 inches of mulch. 2. Leave the control half as it was. 3. Start your log with the date, the weather, every input and amount, and a photo from your photo point. 4. Water both halves the same way. Wear gloves, and wash your hands after.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'sust202-15',
    title: 'Your project: check the results and improve',
    minutes: 14,
    goals: [
      'Repeat your measurements the same way and compare both halves',
      'Work out a percent change and judge whether it is real',
      'Make one improvement and get feedback from a grower',
    ],
    steps: [
      {
        say: 'Your practice has been in for some weeks. Today you measure again, compare honestly, and improve what you can.',
        board: {
          title: 'SUST 202 · Lesson 15: Check and improve',
          lines: [
            'Measure again, the same way',
            'Compare treated with control',
            'Is the change real?',
            'One improvement, and feedback',
          ],
        },
      },
      { say: 'Repeat each baseline test exactly as before: same photo point, same can, same amount of water, similar soil moisture.' },
      {
        lab: {
          title: 'Re-testing the trial flats',
          at: 0,
          intro: 'Come to the demonstration table. Marisol’s two flats have grown for six weeks: one with a rye cover, one bare. Let us re-test them.',
          steps: [
            { do: 'Look at both flats from the side', see: 'The rye flat is green and full, roots threading through the soil. The bare flat has a pale crust and a few weeds.' },
            { do: 'Time an inch of water on each', see: 'The rye flat takes the inch in 14 minutes. The bare flat takes 22 minutes, with water pooling at first.' },
            { do: 'Drop a clod from each into water', ask: 'The rye clod mostly holds; the bare clod crumbles. Your baseline clods both crumbled. What do you conclude?', replies: ['The rye roots are starting to build aggregates', 'The water in the jar is different', 'Both flats are the same'], right: 0, why: 'The two started alike, and only the rye flat changed. Living roots and the microbes they feed glue soil together, so its clod now holds.' },
          ],
          record: 'In your own words: what changed in the rye flat, and how sure are you that the rye caused it?',
          after: 'Clear results like these are what a good control makes possible. Without the bare flat, you could only guess.',
        },
      },
      { say: 'Write each new number beside its baseline in your log. Do the sums only after all the tests are done, so you do not lean on the results.' },
      {
        say: 'To compare, work out the percent change from the baseline.',
        board: {
          title: 'Percent change',
          lines: [
            'Change = after − before',
            'Percent change = change ÷ before × 100',
            'Do it for the treated half and the control',
            'The difference between them is your result',
          ],
        },
      },
      {
        solve: {
          title: 'How much faster?',
          prompt: 'At baseline, an inch of water took 20 minutes to soak into your treated half. Now it takes 14 minutes. By what percent did the time drop?',
          answer: 30,
          unit: 'percent',
          hints: [
            'Change = 14 − 20 = −6 minutes.',
            'Percent = 6 ÷ 20 × 100.',
          ],
          solution: 'Change = 20 − 14 = 6 minutes less. 6 ÷ 20 = 0.30, so the time dropped by 30%.',
          after: 'Good. Now do the same for the control. If it dropped 30% too, the weather did it, not your practice.',
        },
      },
      {
        solve: {
          title: 'The control’s change',
          prompt: 'Your control half went from 22 minutes at baseline to 20 minutes now. By what percent did its time drop? Give one decimal place.',
          answer: 9.1,
          tolerance: 0.2,
          unit: 'percent',
          hints: [
            'Change = 22 − 20 = 2 minutes.',
            'Percent = 2 ÷ 22 × 100.',
          ],
          solution: 'Change = 2 minutes. 2 ÷ 22 = 0.091, so 9.1%. The treated half dropped 30%, about 21 points more than the control.',
          after: 'That gap, between treated and control, is your real result.',
        },
      },
      {
        say: 'Before you call it a result, ask these questions.',
        board: {
          title: 'Is the change real?',
          lines: [
            'Did the control change too?',
            'Was soil moisture similar both times?',
            'Did you test more than one spot?',
            'Would you get it again next year?',
          ],
        },
      },
      { say: 'The result is the gap between the two halves: here about 30 against 9 percent. A single number with no control tells you much less.' },
      { say: 'Be honest about time. Organic matter changes over years. A few weeks can show cover, roots, crust and infiltration, not a new soil.' },
      {
        check: {
          ask: 'Both halves soaked water in 30% faster than at baseline. What is the most honest conclusion?',
          replies: ['The practice worked', 'Something else changed both halves, like moisture; no effect shown yet', 'The control was done wrong'],
          right: 1,
          why: 'If treated and control changed the same, the practice made no difference you can see. Moisture or season is the likely cause. That is still a useful, honest result.',
        },
      },
      {
        say: 'Now improve one thing. Pick the weakest part of your trial and fix it.',
        board: {
          title: 'One improvement',
          lines: [
            'Thin or gappy stand: re-sow the gaps',
            'Mulch blown off: pin it, or add more',
            'Only one test spot: add two more',
            'Log has holes: fill them from photos and memory',
          ],
        },
      },
      { say: 'Make only one improvement now, and log the date. If you change three things at once, next season you will not know which one helped.' },
      { say: 'Then get feedback. Show your log and photos to a gardener, a farmer at a market, or a Master Gardener at your county extension office.' },
      { say: 'Ask one question: what would you change? Write down the answer, even if you disagree. Good growers take advice from many people.' },
      {
        check: {
          ask: 'A Master Gardener says your rye was sown too late to grow much before winter. What do you do with that?',
          replies: ['Ignore it; the trial is done', 'Log it as a limit of the trial and plan an earlier date next time', 'Change your numbers to look better'],
          right: 1,
          why: 'Feedback on a limit belongs in the report. Naming limits honestly makes the report more trustworthy, and it tells you how to run it better next time.',
        },
      },
      {
        note: {
          prompt: 'Write your before and after numbers for both halves, and one sentence on what they show.',
          example: 'Treated: 20 → 14 min (30% faster). Control: 22 → 20 min (9%). The cover seems to help, but it is one season and one spot.',
        },
      },
      { pause: PAUSE },
      { say: 'Your homework is this step in real life: re-measure, compare, improve one thing, and get one person’s feedback. Next time, you finish and show it.' },
    ],
    recap: [
      'Re-measure exactly as at baseline: same spot, same method, similar moisture.',
      'Percent change = change ÷ before × 100; your result is the treated change minus the control change.',
      'Ask whether the change is real, and be honest that soil changes slowly.',
      'Make one improvement and get feedback from a grower or a Master Gardener.',
    ],
    words: [
      { term: 'percent change', means: 'How much a number moved, as a share of where it started' },
      { term: 'limitation', means: 'A weakness of a trial that could affect its result' },
      { term: 'replicate', means: 'A repeat of a test in another spot, to make a result more sure' },
      { term: 'Master Gardener', means: 'A trained extension volunteer who helps home gardeners' },
    ],
    homework: {
      deed: 'Re-measure both halves, make one improvement, and get feedback',
      how: '1. Repeat every baseline test on both halves, the same way: photo, bare soil, infiltration, slake, worms, date and weather. 2. Work out the percent change for each half and the difference between them. 3. Make one improvement and log it. 4. Show your log and photos to a gardener, a farmer or your county extension office, ask what they would change, and write down the answer.',
      link: 'https://extension.org/find-cooperative-extension-in-your-state/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'sust202-16',
    title: 'Your project: finish, show it, and what next',
    minutes: 13,
    goals: [
      'Write a one-page report of your trial with honest results',
      'Describe the project on a résumé and in an interview',
      'Choose a next step in organic and regenerative work',
    ],
    steps: [
      {
        say: 'This is the last lesson of the class. Today you finish your trial, show it to someone, and decide what comes next.',
        board: {
          title: 'SUST 202 · Lesson 16: Finish and show',
          lines: [
            'The one-page report',
            'Your résumé line',
            'Telling it in an interview',
            'What to learn next',
          ],
        },
      },
      {
        say: 'A one-page report has five parts. Many farm and extension reports use the same order.',
        board: {
          title: 'The one-page report',
          lines: [
            'Question and site',
            'What you did, with dates',
            'Results: before and after, both halves',
            'Limits: one season, few spots, weather',
            'What you would do next time',
          ],
        },
      },
      { say: 'Put the before-and-after photo pair at the top. Then a small table: each test, baseline and now, for both halves.' },
      { say: 'Keep the words plain. “Water soaked in 30% faster on the treated half and 9% faster on the control” says it all.' },
      {
        check: {
          ask: 'Your treated half improved a little more than the control, in one season, in one spot. What headline is honest?',
          replies: ['“Rye cover rebuilt my soil”', '“Early signs a rye cover helped water soak in, in one bed, one season”', '“Regenerative farming proven”'],
          right: 1,
          why: 'A small trial shows early signs, not proof. Naming its size and season makes the result believable, and it is still worth showing.',
        },
      },
      { say: 'Now show it. Share the report with the person who gave you feedback, a garden club, or your county extension office. Showing it makes it real.' },
      {
        say: 'Next, the résumé. A project line follows a simple pattern.',
        board: {
          title: 'A résumé line',
          lines: [
            'An action verb: designed, ran, measured',
            'What: a soil-building trial with a control',
            'How: infiltration, slake and cover tests',
            'Result: a number, honestly sized',
          ],
        },
      },
      {
        code: {
          title: 'Your résumé line',
          kind: 'write',
          prompt: 'Write one or two résumé bullet sentences describing your soil trial. Start with an action verb, name the practice and the tests, and give a result with a number.',
          starter: 'I did some gardening and it went well.',
          tests: [
            { name: 'Between 20 and 60 words', words: [20, 60] },
            { name: 'One or two sentences', sentences: [1, 2] },
            { name: 'Starts with an action verb', uses: '^\\s*(Designed|Ran|Planned|Led|Conducted|Measured|Tested|Built|Managed)\\b' },
            { name: 'Names a control or comparison', uses: 'control|compar', flags: 'i' },
            { name: 'Gives a number', uses: '\\d' },
            { name: 'Names a practice', uses: 'cover crop|compost|mulch|rye|buckwheat|oats', flags: 'i' },
          ],
          hints: [
            'Begin with “Designed and ran a soil-building trial…” and say what the practice was.',
            'Add the tests and a number: “…measuring infiltration and aggregate stability; water soaked in 30% faster than the untreated control.”',
          ],
          solution: 'Designed and ran a one-season soil-building trial comparing a rye cover crop with an untreated control in a 4 × 8 ft garden bed. Measured infiltration, aggregate stability and ground cover; water soaked in 30% faster on the treated half, against 9% on the control.',
          review: 'The professor looks for an action verb, the practice, the control, the tests, and an honest number, in résumé style.',
          after: 'That line tells an employer you can plan a fair test, measure soil, and report honestly. Farms, nonprofits and agencies all want that.',
        },
      },
      { say: 'In an interview, tell it as a short story: the situation, what you did, the result, and what you learned. Two minutes is plenty.' },
      { say: 'Lead with what you learned, as well as the numbers. “I learned to keep a control and log everything” is what a farm manager wants to hear.' },
      {
        say: 'And what next? Here are real paths that build on this class.',
        board: {
          title: 'What to learn next',
          lines: [
            'ATTRA: free guides and a farm internship directory',
            'SARE: free books and grants for farmer research',
            'Your county extension: Master Gardener training',
            'NRCS Earth Team: volunteer with conservation staff',
            'A season on an organic farm, or the next class here',
          ],
        },
      },
      { say: 'Farm jobs often start with a season of work. Organic farms, market gardens and conservation districts hire seasonal help every spring.' },
      { say: 'SARE even funds farmers to run trials like yours, on a bigger scale. The skills you used here are the same ones in those grants.' },
      {
        check: {
          ask: 'You want hands-on experience on a working organic farm next summer. Where is a good place to look?',
          replies: ['The ATTRA internship and apprenticeship directory', 'The FTC Green Guides', 'The National List'],
          right: 0,
          why: 'ATTRA, the National Center for Appropriate Technology’s program, lists sustainable farm internships and apprenticeships across the U.S.',
        },
      },
      {
        explain: {
          ask: 'In your own words: tell an interviewer about your soil trial in four sentences: situation, action, result, lesson.',
          look: ['control', 'measured', 'infiltration', 'result', 'learned'],
          model: 'I wanted to see if a cover crop would help my garden soil. I split a bed, sowed rye on half and kept a control, and measured infiltration and slake. Water soaked in 30% faster on the rye half. I learned to keep a control and log everything.',
        },
      },
      { pause: PAUSE },
      { say: 'You have learned the organic rules, regenerative practices, compost and honest numbers, and you used them on real ground. Well done.' },
    ],
    recap: [
      'A one-page report: question and site, what you did, results for both halves, limits, and next time.',
      'Headlines and résumé lines are honest about size and season; they start with an action verb and give a number.',
      'Tell the project in an interview as situation, action, result and what you learned.',
      'Next steps: ATTRA, SARE, extension Master Gardener training, NRCS Earth Team, or a season on a farm.',
    ],
    words: [
      { term: 'report', means: 'A short written account of a trial: what, how, results and limits' },
      { term: 'action verb', means: 'A strong verb that starts a résumé line: designed, ran, measured' },
      { term: 'ATTRA', means: 'A free U.S. sustainable farming information service, with an internship directory' },
      { term: 'SARE', means: 'Sustainable Agriculture Research and Education, a USDA-funded program' },
    ],
    homework: {
      deed: 'Finish your one-page trial report, share it, and write your résumé line',
      how: '1. Write your one-page report: question and site, what you did, results for both halves with a before-and-after photo, limits, and next time. 2. Share it with one person: your feedback giver, a garden club, or your county extension office. 3. Add your résumé line to your résumé or portfolio. 4. Pick one next step from class and write down the date you will start it.',
      link: 'https://attra.ncat.org/internships/',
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
  {
    ask: 'A farm’s log shows 300 lb of carrots harvested and 420 lb sold as organic, with no purchases. What does an inspector do?',
    replies: ['Asks the farm to explain the 120 lb gap', 'Ignores it, since sales logs are often high', 'Adds the gap to next year’s harvest', 'Signs the report without comment'],
    right: 0,
    why: 'Sales above harvest plus certified purchases fail the mass balance. The inspector records the gap and asks; the certifier decides what follows.',
  },
  {
    ask: 'A hairy vetch cover makes 3,000 lb of dry matter per acre at 4% nitrogen. About half is available the first year. How much nitrogen is that per acre?',
    replies: ['120 lb', '60 lb', '30 lb', '240 lb'],
    right: 1,
    why: 'N in the cover = 3,000 × 0.04 = 120 lb. About half is ready in year one: 60 lb per acre.',
  },
  {
    ask: 'When does a roller-crimper reliably kill a cereal rye cover crop?',
    replies: ['As soon as it sprouts in fall', 'In early spring, before it heads out', 'At flowering, when it sheds pollen', 'Any time, if the roller is heavy enough'],
    right: 2,
    why: 'Before flowering, rye recovers and stands back up. At flowering, crimping kills it and leaves it lying as mulch.',
  },
  {
    ask: 'A herd of 25 cows averages 1,200 lb. Using 26 lb of dry matter per animal unit a day, what is its daily demand?',
    replies: ['650 lb', '1,200 lb', '30 lb', '780 lb'],
    right: 3,
    why: '25 × 1,200 ÷ 1,000 = 30 AU. 30 × 26 = 780 lb of dry matter a day.',
  },
  {
    ask: 'An organic windrow held 131 to 170°F for 18 days but was turned only three times. How does the organic rule treat it?',
    replies: ['As raw manure, with the 90 or 120 day wait, if it holds manure', 'As finished compost, since it was hot long enough', 'As a banned input that must be removed', 'As compost, if it is used within a week'],
    right: 0,
    why: 'The windrow method needs 15 days at 131–170°F and at least five turnings. Missing either, a manure compost is treated like raw manure.',
  },
  {
    ask: 'A compost pile is soggy, matted and smells of rotten eggs. What is the fix?',
    replies: ['Water it more', 'Turn it and mix in dry browns', 'Add grass clippings', 'Cover it tightly with plastic'],
    right: 1,
    why: 'Rotten-egg smell means the pile is too wet and without air. Turning lets air in, and dry browns soak up water and add carbon.',
  },
  {
    ask: 'The FSA cost share has paid back 75% of certification fees, up to $750 a scope. A farm pays $800 for its crops scope. What does it get back?',
    replies: ['$750', '$800', '$600', '$200'],
    right: 2,
    why: '75% of $800 is $600, which is under the $750 cap, so the farm gets $600. Always check both the percent and the cap.',
  },
  {
    ask: 'In an infiltration test, 1 inch of water soaks in after 15 minutes. What is the rate?',
    replies: ['1 inch per hour', '15 inches per hour', '0.25 inch per hour', '4 inches per hour'],
    right: 3,
    why: '15 minutes is 0.25 hours. Rate = 1 ÷ 0.25 = 4 inches per hour.',
  },
  {
    ask: 'What does the word “regenerative” on a U.S. food label guarantee by law?',
    replies: ['That the food is also organic', 'That the farm uses no-till', 'Nothing by itself; it has no federal legal definition', 'That the farm passed a USDA inspection'],
    right: 2,
    why: 'Regenerative has no legal definition in the U.S. Only a named program, such as Regenerative Organic Certified, or specific practices with proof, give it meaning.',
  },
  {
    ask: 'In your soil trial, both the treated half and the control soaked water in 30% faster than at baseline. What is the honest conclusion?',
    replies: ['The practice clearly worked', 'The control was a mistake', 'Soil organic matter rose 30%', 'No effect of the practice shown; something changed both halves'],
    right: 3,
    why: 'The result is the difference between treated and control. When both change alike, moisture or season is the likely cause, not the practice.',
  },
];
