// CROP 201 — Field Crop Production. Professor Adaeze Obiora, the Soil & Seed Room (the
// Glasshouse, Greenmantle). How corn, soybeans and wheat grow; planting dates, seeding rates
// and depth; rotation and cover crops; and harvest, drying, storage and yield. Its stations:
// 0 the demonstration table, 1 the soil pit (Bram), 2 the seed trays (Zuri, her planting-depth
// trays). Figures are the usual Corn Belt rules of thumb; each lesson says to check the
// state's extension for local numbers. The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'crop201-1',
    title: 'Corn, soybeans and wheat: how each one grows',
    minutes: 13,
    goals: [
      'Name the key growth stages of corn, soybeans and wheat',
      'Say when each crop is most sensitive to stress',
      'Read a corn ear to tell how far along the grain is',
    ],
    steps: [
      {
        say: "Welcome to field crops. I'm Professor Obiora. Corn, soybeans and wheat are three of the biggest U.S. field crops, so we learn how each one lives.",
        board: {
          title: 'CROP 201 · Lesson 1: How each crop grows',
          lines: [
            'Corn: a tall grass with one big ear',
            'Soybean: a bushy legume that makes pods',
            'Wheat: a grass that tillers and makes a head',
            'Each has a stage when stress costs the most',
          ],
        },
      },
      { say: 'A farmer who knows the stages can look at a field and say what it needs this week. Without them, you are guessing.' },
      {
        say: 'Corn first. It is a grass with separate male and female flowers. The tassel at the top sheds pollen. The silks on the ear catch it.',
        board: {
          title: 'Corn stages',
          lines: [
            'VE emergence · V1, V2… count leaves with a visible collar',
            'VT tassel out · R1 silking, pollination',
            'R2 blister · R3 milk · R4 dough',
            'R5 dent · R6 black layer: maturity',
            'V = vegetative stages · R = reproductive stages',
          ],
        },
      },
      { say: 'Corn is built for hot, bright days and makes more grain per acre than any other crop here. It also drinks heavily around silking.' },
      { say: 'Every kernel on the ear has its own silk running out to the tip. A silk must catch a pollen grain, or its kernel never forms.' },
      { say: 'So R1 is the critical stage. Heat or drought at silking dries the silks, ruins pollination and cuts kernels per ear. Nothing repairs it later.' },
      {
        check: {
          ask: 'A week of hot, dry wind hits a cornfield just as the silks emerge. Which part of yield is hurt most?',
          replies: ['The number of kernels set on each ear', 'The height of the plants', 'The color of the leaves'],
          right: 0,
          why: 'Silks must be fresh and moist to catch pollen. If they dry out, some silks are never pollinated and those kernels do not form, leaving ears with bare patches.',
        },
      },
      {
        say: 'Soybeans are a branching legume. They flower by night length, so they are short-day plants, and the variety must match the latitude.',
        board: {
          title: 'Soybean stages',
          lines: [
            'VE emergence · VC unifoliate leaves open · V1, V2… nodes',
            'R1 first flower · R2 full bloom',
            'R3 first pod · R4 full pod',
            'R5 seed starts · R6 full seed',
            'R7 maturity begins · R8 full maturity',
          ],
        },
      },
      { say: 'What you harvest differs too. Corn grain is mostly starch, soybeans are roughly 35% protein and 20% oil, and wheat is starch plus protein.' },
      { say: 'Soybeans forgive a lot early. They branch to fill gaps and can drop flowers and make more. The pinch is pod fill, R3 to R6, when water matters most.' },
      {
        say: 'Wheat is a cool-weather grass. Winter wheat is planted in fall, tillers before winter, rests in the cold, and is harvested the next summer.',
        board: {
          title: 'Winter wheat through the year',
          lines: [
            'Fall: sown, emerges, tillers (makes side shoots)',
            'Winter: dormant. Weeks of cold set it up to head.',
            'Spring: green-up, jointing (the stem stretches)',
            'Late spring: heading, flowering, then grain fill',
            'Early summer: ripens and is harvested',
          ],
        },
      },
      { say: 'That cold requirement is called vernalization. A winter wheat sown in spring with no cold stays leafy and never heads. Spring wheat skips that need.' },
      {
        lab: {
          title: 'Reading a corn ear',
          at: 0,
          intro: 'Come over to the demonstration table. I have four ears from one field, picked on four different dates. We will read where each is in its life.',
          steps: [
            {
              do: 'Look at the first ear: silks just out',
              see: 'Long, moist, pale silks hang from the husk tip. Peeled back, the ear is small, with only tiny pale beads where the kernels will be.',
            },
            {
              do: 'Squeeze a kernel on the milk-stage ear',
              see: 'It is plump and yellow, and a milky white liquid squirts out. The silks are brown and dry now. Pollination is long done.',
            },
            {
              do: 'Break the dent-stage ear in half',
              see: 'The kernels have a small dent in the top, and a line crosses each one like a horizon. Above it is hard starch, below it is still soft and milky.',
            },
            {
              do: 'Scrape the tip of a kernel on the last ear',
              see: 'Scraping the pointed tip where it joined the cob reveals a thin black layer. The kernel is hard through and no milk line is left.',
            },
            {
              do: 'Read the black layer',
              ask: 'The black layer has formed. What does it tell you?',
              replies: ['The kernel has reached its maximum dry weight', 'The kernel is spoiling and should be thrown away', 'The ear is still taking up water and filling'],
              right: 0,
              why: 'The black layer seals off the kernel from the plant. It marks maximum dry weight, so yield cannot grow any more. The grain is still wet, around 30% moisture or more, and must dry.',
            },
          ],
          record: 'In your own words: what are the signs that tell you where a corn ear is, from silking to black layer?',
          after: 'That is a farmer reading the crop. The milk line is how many growers judge corn for silage and grain.',
        },
      },
      {
        check: {
          ask: 'A farmer plants winter wheat in the spring and the plants stay leafy all summer without making heads. What best explains it?',
          replies: ['The soil was too acid', 'It got no cold winter to trigger heading', 'Wheat only makes heads in the fall'],
          right: 1,
          why: 'Winter wheat needs weeks of cold, vernalization, before it will head. Without it the plants stay vegetative. A spring wheat variety would have headed.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why is silking the most important stage for corn, and what does stress then do?',
          look: ['silk', 'pollen', 'kernel', 'drought', 'heat', 'R1'],
          model: 'At silking, each kernel needs its silk to catch pollen. Heat or drought dries the silks and the pollen fails, so fewer kernels form. That loss cannot be fixed later in the season.',
        },
      },
      { pause: PAUSE },
      { say: 'To remember today: corn lives or dies at silking, soybeans at pod fill, and winter wheat needs a cold winter before it heads.' },
    ],
    recap: [
      'Corn: VE, V stages, VT tassel, R1 silking (the critical stage), R2 to R5 filling, R6 black layer at maximum dry weight.',
      'Soybean is a legume that flowers by night length, so the variety must fit the latitude. Water matters most at pod fill, R3 to R6.',
      'Winter wheat is sown in fall, tillers, rests in winter and needs cold (vernalization) to head the next spring.',
      'A farmer reads stage by looking: silks, milk, dent and milk line, black layer.',
    ],
    words: [
      { term: 'silking (R1)', means: 'the corn stage when silks emerge from the ear and catch pollen; the most stress-sensitive stage' },
      { term: 'black layer', means: 'a dark layer at a corn kernel’s base that marks maximum dry weight (R6)' },
      { term: 'tillering', means: 'a grass making side shoots from its base, as wheat does before winter' },
      { term: 'vernalization', means: 'the cold period winter wheat needs before it will head' },
      { term: 'vegetative stage', means: 'a growth stage in which a plant makes leaves and stems, labeled V' },
      { term: 'reproductive stage', means: 'a growth stage in which a crop flowers and fills seed, labeled R' },
    ],
    homework: {
      deed: 'Find out what corn, soybeans and wheat are doing right now',
      how: 'Search your state extension’s crop progress report, or the weekly USDA Crop Progress report (it runs April to November; out of season, use the last one of the year). Find the stage each crop is in this week for your state, or the nearest major farm state. Write one line saying what stress would hurt each crop most right now.',
      link: 'https://www.nass.usda.gov/Publications/National_Crop_Progress/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'crop201-2',
    title: 'Planting dates, seeding rates and depth',
    minutes: 13,
    goals: [
      'Choose a sensible planting window from soil temperature',
      'Work out a seeding rate from a target stand and germination',
      'Give a good planting depth for corn, soybeans and wheat',
    ],
    steps: [
      {
        say: "Planting is the one job you can't redo. The seed goes in once, and the stand you get is the stand you keep. So we go slowly here.",
        board: {
          title: 'CROP 201 · Lesson 2: Planting',
          lines: [
            'When: soil temperature, not the calendar',
            'How many: seeding rate for the stand you want',
            'How deep: a few tenths of an inch matter',
            'Check your state extension for local numbers',
          ],
        },
      },
      { say: 'When to plant is set by warmth and frost. Corn and soybeans want soil of at least 50°F and rising, with no hard frost due after they emerge.' },
      {
        say: 'In much of the central U.S. that means late April to mid-May for corn, and about the same for soybeans. Winter wheat goes in during the fall.',
        board: {
          title: 'Typical windows (central U.S.)',
          lines: [
            'Corn: late April to mid-May, soil 50°F and warming',
            'Soybean: late April to mid-May, soil 50°F or more',
            'Winter wheat: roughly mid-September to mid-October',
            'Wheat goes in after the Hessian fly-free date',
            'Further north or south, shift later or earlier',
          ],
        },
      },
      { say: 'Why not plant earlier? Cold wet soil rots seed, and frost can kill a seedling. Why not later? Each week past the window tends to cost yield.' },
      { say: 'Late planting costs yield because the crop has less season. It silks in the hottest weather and can meet a fall frost before it matures.' },
      { say: 'Wheat has a trap at both ends. Sown too early it grows big and feeds disease and the Hessian fly. Sown too late it cannot tiller before winter.' },
      {
        say: 'Farmers also measure warmth in growing degree days, GDD. A crop does not grow by days, it grows by heat added up.',
        board: {
          title: 'Growing degree days (corn)',
          lines: [
            'GDD = (Tmax + Tmin) ÷ 2 − 50',
            'Cap Tmax at 86°F. Raise any Tmax or Tmin under 50°F to 50°F.',
            'Example: Tmax 80, Tmin 60 → 70 − 50 = 20 GDD',
            'Corn emerges after about 100 to 120 GDD',
            'A hybrid needs roughly 2,200 to 2,800 GDD to black layer',
          ],
        },
      },
      {
        solve: {
          title: 'One day’s growing degree days',
          prompt: 'A day has a high of 92°F and a low of 66°F. For corn, cap the high at 86°F. How many growing degree days does it add?',
          answer: 26,
          unit: 'GDD',
          hints: [
            'Replace the 92°F high with 86°F, because corn does not grow faster above that.',
            '(86 + 66) ÷ 2 = 76. Now subtract 50.',
          ],
          solution: 'Cap the high at 86. Average = (86 + 66) ÷ 2 = 76. GDD = 76 − 50 = 26.',
          after: 'Add up days like that and you can predict when a field will silk or reach black layer.',
        },
      },
      {
        check: {
          ask: 'A day has a high of 78°F and a low of 42°F. For corn, what does the low count as in the GDD formula?',
          replies: ['42, just as measured', '50, because the low is raised to 50', '0, because it is below freezing'],
          right: 1,
          why: 'Corn does not grow below 50°F, so the low is raised to 50. The day then adds (78 + 50) ÷ 2 − 50 = 14 GDD. The formula never gives a negative day.',
        },
      },
      {
        say: 'How many seeds? The target is a final plant stand, and not every seed becomes a plant. You plant a bit over the stand you want.',
        board: {
          title: 'Typical seeding rates',
          lines: [
            'Corn: about 30,000 to 36,000 seeds per acre',
            'Soybean: about 120,000 to 140,000 seeds per acre',
            'Winter wheat: about 1 to 1.5 million seeds per acre',
            'Seeds needed = target stand ÷ germination %',
            'Rows 30 in apart: 17.4 ft of row = 1/1000 acre',
          ],
        },
      },
      {
        check: {
          ask: 'Hail thins two fields to half their stand, one of corn and one of soybeans. Which is likely to recover better, and why?',
          replies: ['Soybeans, since they branch to fill gaps', 'Corn, since it makes many ears per plant', 'Neither; both recover the same'],
          right: 0,
          why: 'Soybeans branch and set more pods where there is room. A corn plant usually makes one ear, so its neighbors can fill only a little of a gap.',
        },
      },
      {
        lab: {
          title: 'Planting depth trays',
          at: 2,
          intro: 'Come over to the seed trays. Zuri planted corn at three depths, with the same soil, water and temperature. It has been a week.',
          steps: [
            {
              do: 'Look at the shallow tray: half an inch deep',
              see: 'The corn is up first. But the roots are close to the surface, where the soil has dried, and some seedlings are weak and tipped over.',
            },
            {
              do: 'Look at the middle tray: 1.5 inches deep',
              see: 'An even, healthy row, all up within a day of each other. The seedlings are standing straight and the roots are well placed in moist soil.',
            },
            {
              do: 'Look at the deep tray: 4 inches deep',
              see: 'Fewer shoots are through, and they are later and thinner. Digging, Zuri finds long, pale stems stretched underground and a few seeds still short of the light.',
            },
            {
              do: 'Choose the best depth',
              ask: 'Which depth would a careful farmer choose for corn in moist soil?',
              replies: ['About 1.5 to 2 inches', 'As shallow as possible, half an inch', 'About 4 inches, to be safe from birds'],
              right: 0,
              why: 'About 1.5 to 2 inches gives moisture and an even start. Shallow seed dries out and roots badly. Deep seed wastes its food reaching the surface and emerges late and weak.',
            },
          ],
          record: 'In your own words: what are the costs of planting too shallow and too deep?',
          after: 'Soybeans and wheat go shallower, about 1 to 1.5 inches. A soybean must lift its seed leaves through the soil, and wheat seed is small.',
        },
      },
      { say: 'After planting, go look. A week or two later, dig up any patchy spots to see whether seed rotted, was too deep, or was never covered.' },
      { say: 'Rows matter too. Corn is usually in 30-inch rows, soybeans in 15 to 30. Narrower rows shade the ground sooner and starve weeds of light.' },
      { say: 'One more hazard: imbibitional chilling. A seed drinks water in its first day or two. If that water is near 40°F, the seed can be injured.' },
      {
        solve: {
          title: 'Seeds to put in the planter',
          prompt: 'You want a final stand of 34,000 corn plants per acre. Your seed germinates 96%. How many seeds per acre should the planter drop? Round to the nearest whole seed.',
          answer: 35417,
          tolerance: 100,
          unit: 'seeds per acre',
          hints: [
            'Seeds needed = target stand ÷ germination as a decimal.',
            '96% is 0.96. Divide 34,000 by 0.96.',
          ],
          solution: '34,000 ÷ 0.96 = 35,416.7, so about 35,400 to 35,500 seeds per acre. Farmers often add a little more for field losses.',
          after: 'And after planting, check it. Count plants in 17.4 feet of a 30-inch row, then multiply by 1,000 for the stand per acre.',
        },
      },
      {
        note: {
          prompt: 'Pick one crop and write its planting depth, its seeding rate, and the soil temperature you would wait for.',
          example: 'Soybeans: 1 to 1.5 inches deep, about 130,000 seeds per acre, wait for soil above 50°F.',
        },
      },
      { pause: PAUSE },
      { say: 'To remember today: plant by soil warmth, drop a few more seeds than the stand you want, and set the depth for the seed.' },
    ],
    recap: [
      'Plant corn and soybeans when soil is at least 50°F and warming, in much of the central U.S. late April to mid-May. Check your state.',
      'GDD = (Tmax + Tmin) ÷ 2 − 50, with the high capped at 86°F and any reading under 50°F raised to 50°F.',
      'Seeds needed = target stand ÷ germination. Corn about 30,000 to 36,000, soybeans 120,000 to 140,000 per acre.',
      'Corn goes about 1.5 to 2 inches deep. Soybeans and wheat about 1 to 1.5 inches.',
    ],
    words: [
      { term: 'growing degree days (GDD)', means: 'a running total of useful heat, used to track crop development' },
      { term: 'seeding rate', means: 'the number of seeds sown per acre' },
      { term: 'stand', means: 'the number of living plants per acre after emergence' },
      { term: 'emergence', means: 'the seedling breaking through the soil surface' },
      { term: 'planting window', means: 'the span of dates in which a crop is best planted' },
      { term: 'imbibitional chilling', means: 'cold injury to a seed that takes up very cold water at the start of germination' },
    ],
    homework: {
      deed: 'Plan a planting for one crop with numbers',
      how: 'Choose corn or soybeans. Find your state extension’s recommended planting window, seeding rate and depth. Then find your area’s last frost date and today’s soil temperature from a local weather or university site. Write a planting plan with one date range, one seeding rate and the soil temperature you would wait for.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'crop201-3',
    title: 'Crop rotation and cover crops',
    minutes: 13,
    goals: [
      'Explain why growing different crops in turn beats the same crop each year',
      'Plan a simple three-year rotation',
      'Name what cover crops do and choose one for a job',
    ],
    steps: [
      {
        say: "A field is not a factory line. It is a living thing with a memory. What you grew last year changes what you can grow this year, and I'll show you how.",
        board: {
          title: 'CROP 201 · Lesson 3: Rotation and cover crops',
          lines: [
            'Rotation: different crops in a planned order',
            'Cover crops: grown to protect, not to sell',
            'Both build soil and break pest cycles',
            'Both are planned, not guessed',
          ],
        },
      },
      { say: 'Many farms in the central U.S. alternate corn and soybeans. Each year the field changes crop, and that one change helps in several ways.' },
      { say: 'A different crop each year also changes which weeds thrive and which weed controls can be used, so no one weed gets a free run.' },
      {
        say: 'Here is why. A different crop has a different root, a different residue and different pests, and a legume brings its own nitrogen.',
        board: {
          title: 'What rotation does',
          lines: [
            'Breaks pest and disease cycles (they need their host)',
            'Soybeans leave nitrogen for the corn that follows',
            'Roots of different crops use different soil depths',
            'Spreads work and risk across crops',
            'Rotated corn often out-yields corn after corn',
          ],
        },
      },
      { say: 'Residue differs too. Corn leaves heavy stalks that protect the soil. Soybean residue breaks down fast and leaves the ground bare to rain.' },
      { say: 'Corn after corn lets corn pests build up: rootworm, for example, lays eggs in cornfields. Rotate to soybeans and the larvae hatch with nothing to eat.' },
      { say: 'Pests adapt, though. In parts of Illinois and Indiana a rootworm strain now lays eggs in soybean fields too. Ask what your area sees.' },
      { say: 'Soybean nodules fix nitrogen and some stays in the residue, so corn after soybeans needs less, often 30 to 40 lb. Your state sets the credit.' },
      {
        check: {
          ask: 'A field grew corn for five years and rootworm damage has risen each year. What is the best change?',
          replies: ['Plant soybeans next, to break the rootworm cycle', 'Plant corn again, but deeper', 'Plant corn again with more nitrogen'],
          right: 0,
          why: 'Rootworm larvae feed on corn roots. In a soybean year there is nothing for them to eat, so their numbers fall. Deeper planting or nitrogen does not touch the pest.',
        },
      },
      {
        lab: {
          title: 'Nodules on a soybean root',
          at: 0,
          intro: 'Come over to the demonstration table. I dug these soybean plants up this morning, roots and all, with a shovel, not a pull. Let us look at the roots.',
          steps: [
            {
              do: 'Rinse the soil off a soybean root',
              see: 'Among the fine roots are round knobs, the size of a pinhead to a pea, clustered near the top of the root.',
            },
            {
              do: 'Slice one nodule open',
              see: 'The inside is pink to reddish, like a tiny cut of ham. The color comes from a protein that carries oxygen to the bacteria inside.',
            },
            {
              do: 'Slice a nodule from a weak, yellow plant',
              see: 'This one is white or gray inside, or green and mushy. The bacteria in it are not working.',
            },
            {
              do: 'Interpret the colors',
              ask: 'What does a pink inside tell you about a nodule?',
              replies: ['It is actively fixing nitrogen', 'It is infected by a disease', 'It is full of stored water'],
              right: 0,
              why: 'Pink or red means the nodule is working, with bacteria turning nitrogen from the air into a form the plant can use. White or green inside means it is idle or dead.',
            },
          ],
          record: 'In your own words: how does a soybean crop leave something useful behind for the next corn crop?',
          after: 'This is real field scouting. Agronomists dig plants and slice nodules in July to check nitrogen fixation.',
        },
      },
      {
        say: 'Rotations can have more than two crops. Adding wheat gives a three-year cycle, and wheat leaves an early harvest window for planting a cover crop.',
        board: {
          title: 'A three-year rotation',
          lines: [
            'Year 1: corn',
            'Year 2: soybeans',
            'Year 3: winter wheat (then a cover crop in the stubble)',
            'Repeat. Run three fields so each crop is grown every year.',
          ],
        },
      },
      { say: 'Cover crops are usually planted after harvest and killed in spring, not sold. Rye, clover, vetch, oats and radishes are common choices.' },
      {
        say: 'The crop you pick follows the job you want done.',
        board: {
          title: 'Choosing a cover crop',
          lines: [
            'Cereal rye: takes up leftover nitrogen, holds soil, curbs weeds',
            'Hairy vetch, crimson clover: legumes that add nitrogen',
            'Oats: fast fall cover that dies over winter',
            'Radish: big roots that open the soil, winterkills',
            'Kill rye early before corn: it can tie up nitrogen',
          ],
        },
      },
      {
        check: {
          ask: 'After soybean harvest, a farmer wants a cover that soaks up leftover nitrogen and survives the winter. Which fits best?',
          replies: ['Cereal rye', 'Soybeans again', 'Oats, which die in winter'],
          right: 0,
          why: 'Cereal rye is hardy and its roots take up nitrate that would otherwise leach away over winter. Oats die with frost, so they are gone by spring.',
        },
      },
      {
        solve: {
          title: 'Nitrogen after soybeans',
          prompt: 'In this example, a field of 80 acres of corn follows soybeans. The corn is advised 150 pounds of nitrogen per acre, minus a 40 pound per acre credit for the soybeans. How many pounds of nitrogen in total does the field need?',
          answer: 8800,
          unit: 'pounds',
          hints: [
            'First subtract the credit from the advised rate to get pounds per acre.',
            '150 − 40 = 110 pounds per acre. Now multiply by 80 acres.',
          ],
          solution: '150 − 40 = 110 lb N per acre. 110 × 80 acres = 8,800 lb of nitrogen in all.',
          after: 'Local credits differ by state, but the logic holds: the legume’s gift lowers the fertilizer bill.',
        },
      },
      { say: 'Cover crops cost seed and labor. They pay back over years in soil, less erosion, and sometimes weed and nitrogen savings.' },
      {
        explain: {
          ask: 'In your own words: why is a corn, soybean, wheat rotation better for a field than corn every year?',
          look: ['pest', 'disease', 'nitrogen', 'residue', 'rotate', 'yield'],
          model: 'A different crop each year breaks the cycles of pests and diseases that need one host, lets soybeans leave nitrogen for the corn, and spreads the soil use across different roots. Rotated fields often out-yield the same crop every year.',
        },
      },
      { pause: PAUSE },
      { say: 'To remember today: rotate to break pest cycles and bank nitrogen, and pick a cover crop for the job you need it to do.' },
    ],
    recap: [
      'Rotation breaks pest and disease cycles, and soybeans leave nitrogen for the next corn crop, often a 30 to 40 pound credit.',
      'A simple three-year rotation is corn, soybeans, wheat, run on three fields so each crop grows every year.',
      'Cover crops are planted to protect and feed the soil, not to harvest.',
      'Match the cover crop to the job: rye to scavenge, legumes to add nitrogen, radish to open soil.',
    ],
    words: [
      { term: 'crop rotation', means: 'growing different crops in a planned order on the same field' },
      { term: 'cover crop', means: 'a crop grown between cash crops to protect and feed the soil' },
      { term: 'nitrogen credit', means: 'the nitrogen a previous legume crop supplies, which lowers the fertilizer needed' },
      { term: 'nodule', means: 'a knob on a legume root where bacteria fix nitrogen from the air' },
      { term: 'continuous corn', means: 'growing corn in the same field year after year' },
      { term: 'winterkill', means: 'a cover crop that dies from winter cold, leaving a mulch' },
    ],
    homework: {
      deed: 'Draw up a three-year rotation for a pretend 240-acre farm',
      how: 'Split 240 acres into three fields of 80 acres. Write down which crop each field gets in years 1, 2 and 3 so every crop is grown every year. Then pick a cover crop for the field coming out of wheat, say why, and look up your state extension’s nitrogen credit (or its nitrogen rate) for corn after soybeans.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'crop201-4',
    title: 'Harvest, drying, storage and yield',
    minutes: 14,
    goals: [
      'Estimate corn yield from a stand count',
      'Explain safe storage moisture and why grain is dried',
      'Work out how much grain a round bin holds',
    ],
    steps: [
      {
        say: "Harvest is the pay day. Everything from the first lesson ends in a number, bushels per acre. Today we learn to guess it, dry the grain, and store it.",
        board: {
          title: 'CROP 201 · Lesson 4: Harvest and yield',
          lines: [
            'Yield: bushels per acre',
            'Moisture decides what you can store',
            'Drying costs money, so field drying helps',
            'Bins hold bushels by volume',
          ],
        },
      },
      { say: 'A bushel is a measure of volume, but grain is sold by weight, so every crop has a standard weight per bushel at a standard moisture.' },
      {
        say: 'Corn is 56 pounds at 15.5% moisture. Soybeans are 60 pounds at 13%. Wheat is 60 pounds at 13.5%. Wetter grain gets docked for the water.',
        board: {
          title: 'Standard bushels',
          lines: [
            'Corn: 56 lb per bushel at 15.5% moisture',
            'Soybeans: 60 lb per bushel at 13%',
            'Wheat: 60 lb per bushel at 13.5%',
            'Buyers dock wetter grain for the water and drying',
          ],
        },
      },
      { say: 'Before the combine, you can guess yield. For corn, count the ears in a stretch of row, the kernel rows on an ear, and the kernels in a row.' },
      {
        say: 'A stretch of 17.4 feet in a 30-inch row is one thousandth of an acre. That is the trick that makes the arithmetic easy.',
        board: {
          title: 'Corn yield estimate',
          lines: [
            'In 1/1000 acre (17.4 ft of 30-in row), count:',
            'ears × kernel rows per ear × kernels per row',
            'Divide the total by 90 for bushels per acre',
            '(90,000 kernels a bushel; some guides use 85,000)',
            'Check several spots and average them',
          ],
        },
      },
      {
        solve: {
          title: 'Corn yield from a stand count',
          prompt: 'In 17.4 feet of a 30-inch row you count 34 ears. A typical ear has 16 kernel rows with 36 kernels per row. Use ears × rows × kernels ÷ 90. What is the estimated yield?',
          answer: 217.6,
          tolerance: 2,
          unit: 'bushels per acre',
          hints: [
            'Multiply 34 ears × 16 rows × 36 kernels per row.',
            '34 × 16 = 544, and 544 × 36 = 19,584. Now divide by 90.',
          ],
          solution: '34 × 16 × 36 = 19,584 kernels in 1/1000 acre. 19,584 ÷ 90 = 217.6 bushels per acre.',
          after: 'It is a rough estimate that tends to run high, but agronomists use it to plan before harvest.',
        },
      },
      { say: 'Wheat is harvested around 13 to 14% moisture in early summer. Rain just before harvest can make the grain sprout in the head and spoil its quality.' },
      { say: 'The combine cuts, threshes, separates and cleans in one pass. A corn head picks ears. A soybean head cuts low, near the bottom pods.' },
      { say: 'Soybean and wheat yields come the same way, from plants, pods or heads per area, seeds per pod and seed weight. The combine gives the real number.' },
      {
        say: 'Now moisture. A kernel at black layer is about 30% water. It needs to be under 15% to store through winter, and lower still to hold into summer.',
        board: {
          title: 'Safe storage moisture',
          lines: [
            'Corn: 15% through winter, 13 to 14% into summer',
            'Soybeans: about 13%',
            'Wheat: about 13 to 14%',
            'Wetter grain heats, molds and spoils in the bin',
          ],
        },
      },
      { say: 'Corn dries in the field at roughly half a point a day in early fall, slower in cold November. A farmer waits, because drying with propane costs money.' },
      {
        lab: {
          title: 'Moisture and test weight',
          at: 0,
          intro: 'Come over to the demonstration table. A grain elevator would test each load. I have a moisture meter and a test-weight scale and three samples.',
          steps: [
            {
              do: 'Test the corn at harvest',
              see: 'The meter reads 24% moisture. The kernels look hard, but a thumbnail still dents one.',
            },
            {
              do: 'Test the soybeans',
              see: 'The meter reads 12%. They rattle in the cup and crack cleanly when you bite one, which is just what dry soybeans do.',
            },
            {
              do: 'Test the weight of a quart of wheat',
              see: 'The test weight comes out at 54 pounds per bushel equivalent, lower than the standard 60, and a few kernels look shriveled.',
            },
            {
              do: 'Decide about the corn',
              ask: 'The corn is 24% moisture. Can it go into a bin for the winter now?',
              replies: ['No. It must be dried to about 15% first', 'Yes. Corn stores fine at any moisture in cold weather', 'Yes, once it is mixed with the dry soybeans'],
              right: 0,
              why: 'At 24% the corn will heat and mold, even in winter. It needs to be dried or field-dried to about 15%. Mixing it with soybeans spoils both.',
            },
          ],
          record: 'In your own words: why does a farmer test every load, and what does a low test weight tell you?',
          after: 'A low test weight means light, thin or damaged grain, and buyers pay less for it.',
        },
      },
      {
        check: {
          ask: '1,000 lb of corn at 25% moisture is dried to 15%. Dry matter, 750 lb, stays, so it ends at 750 ÷ 0.85 = 882 lb. How much water came out?',
          replies: ['About 118 lb', 'About 100 lb', 'About 150 lb', 'About 250 lb'],
          right: 0,
          why: 'Final weight is 882 lb, so 1,000 − 882 = 118 lb of water left the grain. It is not a flat 10% of the weight because the dry matter, not the total, stays the same.',
        },
      },
      {
        check: {
          ask: 'A farmer waits until soybeans test 8% moisture before combining. What is the main trouble with that?',
          replies: ['Pods shatter and seed splits, so beans are lost, and the grain weighs less', 'The beans are too wet to store', 'The beans have not reached black layer'],
          right: 0,
          why: 'Very dry soybeans shatter in the header and crack, so seed is lost. Also, a bushel at 8% weighs less than at 13%. Most farmers aim for about 13%.',
        },
      },
      {
        say: 'Last, space. A bushel takes 1.244 cubic feet, so a bin of known volume holds a known number of bushels. Round bin: π × radius² × grain depth.',
        board: {
          title: 'How much a round bin holds',
          lines: [
            'Volume = π × radius² × grain depth',
            'Bushels = cubic feet ÷ 1.244',
            '(or cubic feet × 0.8036)',
            'Depth is the grain depth, not the wall height',
            'Grain heaped in a cone on top adds a little more',
          ],
        },
      },
      {
        solve: {
          title: 'Grain bin capacity',
          prompt: 'A round bin is 18 feet across and the grain is 12 feet deep. Use π = 3.1416 and 1.244 cubic feet per bushel. About how many bushels does it hold?',
          answer: 2455,
          tolerance: 20,
          unit: 'bushels',
          hints: [
            'The radius is half of 18, so 9 feet. Volume = 3.1416 × 9² × 12.',
            'The volume is about 3,054 cubic feet. Divide by 1.244.',
          ],
          solution: 'Volume = 3.1416 × 9² × 12 = 3,053.6 cubic feet. 3,053.6 ÷ 1.244 = about 2,455 bushels. (Grain also heaps in a cone on top, so a real bin holds a bit more.)',
          after: 'At the corn yield you estimated, 217 bushels per acre, this bin holds the crop of about 11 acres.',
        },
      },
      {
        note: {
          prompt: 'List the steps from black layer to a safe bin of corn, and the number that must be true before storing it.',
          example: 'Black layer, field dry, harvest at 20 to 25%, dry to 15%, check the weight, then bin it.',
        },
      },
      { pause: PAUSE },
      { say: 'To remember today: yield is counted before it is weighed, moisture decides storage, and a bin’s bushels come from its volume.' },
    ],
    recap: [
      'Standard bushels: corn 56 lb at 15.5%, soybeans 60 lb at 13%, wheat 60 lb at 13.5%.',
      'Corn yield estimate: ears × rows × kernels per row in 1/1000 acre (17.4 ft of 30-inch row), divided by 90.',
      'Store corn at about 15% through winter, soybeans at 13%. Wet grain heats and molds.',
      'A bin holds π × radius² × depth ÷ 1.244 bushels.',
    ],
    words: [
      { term: 'bushel', means: 'a volume measure for grain, sold by a standard weight at a standard moisture' },
      { term: 'test weight', means: 'the weight of a bushel of grain; low weight means light or damaged grain' },
      { term: 'grain moisture', means: 'the percent of a grain’s weight that is water' },
      { term: 'field drying', means: 'letting a standing crop lose moisture before the combine runs' },
      { term: 'shrink', means: 'the weight lost as grain is dried to the standard moisture' },
      { term: 'yield', means: 'the amount harvested per acre, in bushels' },
    ],
    homework: {
      deed: 'Work out a bin and a yield for a real or pretend farm',
      how: 'Pick a round bin of any size from a farm supply website or measure one near you. Work out its capacity in bushels using the lesson’s formula. Then take a corn yield from your state’s recent average and find how many acres it would take to fill that bin.',
      link: 'https://www.nass.usda.gov/Statistics_by_State/',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'crop201-5',
    title: 'Tracking growing degree days through a season',
    minutes: 12,
    goals: [
      'Add up growing degree days over several days without slips',
      'Predict roughly when a corn field will silk',
      'Match a hybrid’s heat rating to a season’s length',
    ],
    steps: [
      {
        say: 'In Unit 1 you met growing degree days. Now you use them like a farmer does: keep a running total all season and read the field from it.',
        board: {
          title: 'CROP 201 · Lesson 5: GDD through a season',
          lines: [
            'Start counting on the day the crop is planted',
            'Add each day’s GDD to a running total',
            'Compare the total with the hybrid’s sheet',
            'Predict silking, then black layer',
          ],
        },
      },
      { say: 'The formula is the one you know. Average the high and low, subtract 50. The high is capped at 86°F, and any high or low under 50°F is raised to 50°F.' },
      {
        say: 'Let me work one run of days out loud. Watch the two rules each time. Most mistakes come from forgetting a cap or a floor.',
        board: {
          title: 'Worked example: three days',
          lines: [
            'Day 1: high 80, low 58 → (80+58)÷2 = 69 → 19 GDD',
            'Day 2: high 95, low 70 → cap 86 → (86+70)÷2 = 78 → 28',
            'Day 3: high 62, low 40 → low 50 → (62+50)÷2 = 56 → 6',
            'Total after 3 days: 19 + 28 + 6 = 53 GDD',
          ],
        },
      },
      { say: 'Day 3 was cool, and it still added 6. A cold day can add little, and a day with a high under 50 adds nothing. The formula never goes negative.' },
      { say: 'Why count from planting? Because the seed starts its clock when it is in warm soil. Counting from January 1 would add heat the crop never felt.' },
      {
        say: 'The seed company’s sheet gives each hybrid’s heat needs. Many mid-season hybrids silk at about 1,350 GDD. Your hybrid’s sheet has the real number.',
        board: {
          title: 'Reading a hybrid sheet (example numbers)',
          lines: [
            'Emergence: about 100 to 120 GDD after planting',
            'Silking: about 1,350 GDD for a mid-season hybrid',
            'Black layer: about 2,600 GDD for that same hybrid',
            'A hybrid with a higher number needs a longer season',
          ],
        },
      },
      {
        solve: {
          title: 'Five days of heat',
          prompt: 'Highs and lows in °F for five days: (80, 58), (72, 50), (90, 70), (65, 44), (76, 54). Use the corn method: cap highs at 86, raise any value under 50 to 50. How many GDD in all?',
          answer: 80.5,
          tolerance: 0.5,
          unit: 'GDD',
          hints: [
            'Do each day alone. The day (90, 70) uses 86 as its high. The day (65, 44) uses 50 as its low.',
            'The five days give 19, 11, 28, 7.5 and 15. Add them.',
          ],
          solution: '(80+58)÷2−50 = 19. (72+50)÷2−50 = 11. (86+70)÷2−50 = 28. (65+50)÷2−50 = 7.5. (76+54)÷2−50 = 15. Total = 80.5 GDD.',
          after: 'Do that every day and you have a field’s clock. Weather sites and extension offices will do the adding for you once you know the rules.',
        },
      },
      {
        check: {
          ask: 'A farmer starts adding GDD on January 1 instead of the planting date. What goes wrong?',
          replies: ['Nothing; the total comes out the same', 'Heat from before planting is counted, so silking looks too close', 'The formula gives negative numbers'],
          right: 1,
          why: 'The crop only starts its clock when it is planted. Counting from January 1 adds heat the seed never felt, so the total runs ahead and the prediction comes too early.',
        },
      },
      { say: 'Prediction is the payoff. If silking needs 1,350 and you have 620, you need 730 more. Divide that by the heat you expect per day.' },
      {
        say: 'Midsummer days often add 20 to 25 GDD. Rounding off the estimate is fine, because the plan only needs to be right to within a few days.',
        board: {
          title: 'Predicting a date',
          lines: [
            'GDD still needed = target − total so far',
            'Days to go = GDD needed ÷ expected GDD per day',
            'Example: (1,350 − 620) ÷ 22 = about 33 days',
            'Update it every week as the real weather comes in',
          ],
        },
      },
      {
        solve: {
          title: 'When will it silk?',
          prompt: 'A hybrid silks at 1,350 GDD. Your field has 620 GDD so far. Warm summer days are expected to add about 22 GDD each. About how many days until silking? Round to a whole number.',
          answer: 33,
          tolerance: 1,
          unit: 'days',
          hints: [
            'First work out how many GDD are still needed: 1,350 − 620.',
            '730 GDD more. Divide 730 by 22.',
          ],
          solution: '1,350 − 620 = 730 GDD still needed. 730 ÷ 22 = 33.2, so about 33 days.',
          after: 'That tells you when to scout for silks, and when to worry about water.',
        },
      },
      { say: 'Soybeans are different. They flower by night length, so GDD predicts them poorly. Use the variety’s maturity group and the planting date.' },
      { say: 'So the GDD habit is mostly a corn habit. Other crops have their own clocks, and a good adviser knows which clock a crop keeps.' },
      { say: 'Wheat has a GDD system too, but many guides count from a base of 32°F, not 50°F, because wheat grows in cold. Use the guide that fits your crop.' },
      {
        check: {
          ask: 'A hybrid needs 2,700 GDD to black layer. Your area usually gets 2,600 GDD between planting and the first fall frost. What is the risk?',
          replies: ['It will mature early and be too dry', 'There is no risk; GDD does not matter', 'It may be killed by frost before it matures'],
          right: 2,
          why: 'If the season gives less heat than the hybrid needs, the first frost comes before black layer. The grain is then light and wet. A shorter-season hybrid avoids this.',
        },
      },
      {
        check: {
          ask: 'A farmer’s GDD total keeps running higher than the crop’s real progress. Which slip is the most likely cause?',
          replies: ['Forgetting to cap a hot high at 86°F', 'Subtracting 50 from the high and not the average', 'Using Fahrenheit instead of Celsius'],
          right: 0,
          why: 'A hot day over 86 would otherwise add too much, since corn stops responding to more heat. Forget the cap and your total runs high. Check each hot day.',
        },
      },
      {
        note: {
          prompt: 'Write the four rules of the GDD formula in your own words, and the one you think you would be most likely to forget.',
          example: 'Average high and low, subtract 50, cap the high at 86, raise a low under 50 to 50. I would forget the cap.',
        },
      },
      { pause: PAUSE },
      { say: 'To remember today: count from planting, watch the cap and the floor, and divide what is left by what a day adds.' },
    ],
    recap: [
      'A GDD total starts on the planting date and is kept as a running sum, day by day.',
      'Cap the high at 86°F and raise any value under 50°F to 50°F, or the total is wrong.',
      'Days to a stage = (the stage’s GDD − total so far) ÷ expected GDD per day.',
      'Match the hybrid’s GDD need to your season, so it matures before the first frost.',
    ],
    words: [
      { term: 'running total', means: 'a sum kept up to date by adding each new day to what came before' },
      { term: 'relative maturity', means: 'a hybrid’s rating of how long it needs; a larger number means a longer season' },
      { term: 'hybrid sheet', means: 'the seed company’s page of a hybrid’s traits and GDD needs' },
      { term: 'maturity group', means: 'a soybean variety’s rating for the latitude and season it suits' },
      { term: 'black layer', means: 'the mark of maximum dry weight in a corn kernel, at about R6' },
    ],
    homework: {
      deed: 'Add up a real week of growing degree days for your town',
      how: '1. Find the daily high and low for your town for the last seven days (a weather service site or app keeps these). 2. Work out each day’s corn GDD with a cap of 86 and a floor of 50, in a table on paper or in a spreadsheet. 3. Add them up. 4. Write one sentence saying how long a hybrid that needs 1,350 GDD would take to silk at that pace. Keep the table.',
      link: 'https://www.weather.gov/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'crop201-6',
    title: 'Stand counts and the replant question',
    minutes: 13,
    goals: [
      'Count a stand and turn it into plants per acre',
      'Work out the share of seed that became plants',
      'Weigh a replant by its cost against what it gains',
    ],
    steps: [
      {
        say: 'You chose the date, rate and depth. Now we check what came up. A farmer who counts is a farmer who knows, and a count can save a bad decision.',
        board: {
          title: 'CROP 201 · Lesson 6: Stand counts',
          lines: [
            'Count in a fixed length of row',
            'Plants in 1/1000 acre × 1,000 = plants per acre',
            'Emergence % = stand ÷ seeds planted',
            'Replant only if the gain pays for the work',
          ],
        },
      },
      { say: 'Count a week or two after emergence, once the seedlings are up and the late ones have had a chance. Early counts miss slow plants.' },
      {
        say: 'You know the trick. In a 30-inch row, 17.4 feet is one thousandth of an acre. Count the plants, then multiply by 1,000.',
        board: {
          title: 'The stand count',
          lines: [
            'Measure 17.4 ft in a 30-in row. Count every plant.',
            'Repeat in at least 5 spots across the field',
            'Average the counts, then × 1,000',
            'Other row widths: 15 in = 34.8 ft · 20 in = 26.1 ft',
            'Soybeans: 17,424 row feet per acre in 30-in rows',
          ],
        },
      },
      { say: 'Why five spots? Fields vary. A wet low spot or a hard headland can be thin, and one count in one place can fool you.' },
      { say: 'Spread the spots out, too. Take one near the edge, one in a low place, one on a rise, and two in the middle, so the average means something.' },
      {
        solve: {
          title: 'Plants per acre',
          prompt: 'You count corn plants in 17.4 feet of a 30-inch row at five spots: 31, 33, 29, 35 and 32. What is the stand in plants per acre?',
          answer: 32000,
          tolerance: 200,
          unit: 'plants per acre',
          hints: [
            'First average the five counts: add them, then divide by 5.',
            'The five counts add to 160, so the average is 32. Multiply by 1,000.',
          ],
          solution: '31 + 33 + 29 + 35 + 32 = 160. 160 ÷ 5 = 32 plants in 1/1000 acre. 32 × 1,000 = 32,000 plants per acre.',
          after: 'The count is the average, not any one spot. That is why you take several.',
        },
      },
      { say: 'Next, how well the seed did. Compare the stand with the seed the planter dropped. That share is the emergence percentage.' },
      {
        solve: {
          title: 'How much seed became a plant',
          prompt: 'The planter dropped 35,000 seeds per acre, and the stand is 32,000 plants per acre. What percent of the seeds emerged? Round to the nearest whole percent.',
          answer: 91,
          tolerance: 1,
          unit: 'percent',
          hints: [
            'Emergence = stand ÷ seeds planted.',
            '32,000 ÷ 35,000 = 0.914. Turn that into a percent.',
          ],
          solution: '32,000 ÷ 35,000 = 0.914, or about 91%. A little loss between planting and emergence is normal.',
          after: 'A figure near 90% is common in good conditions. Much lower means something is wrong and worth finding.',
        },
      },
      { say: 'Now the part that matters: a stand can be uneven as well as thin. A plant that comes up days late sits in its neighbors’ shade and yields little.' },
      {
        say: 'Walk the row as you count. Note skips, doubles, and plants clearly smaller than their neighbors. Write those down with the count.',
        board: {
          title: 'What to write on the count sheet',
          lines: [
            'Date, field, row width and the length you measured',
            'Plants in each spot, and the average',
            'Skips (gaps over a foot) and doubles (two seeds, one hole)',
            'Plants far smaller than their neighbors',
            'Soil: wet, crusted or dry? Seed depth in the dug spots',
          ],
        },
      },
      {
        lab: {
          title: 'Digging up a bad stand',
          at: 2,
          intro: 'Come to the seed trays. Zuri left four patches where seedlings failed, and we dig each one up the way an adviser would, to find out why.',
          steps: [
            {
              do: 'Dig the patch with seed that never sprouted',
              see: 'The seed is swollen but pale and soft, and smells sour. The soil is cold and soggy, and some seed has rotted.',
            },
            {
              do: 'Dig the patch with corkscrewed shoots',
              see: 'Shoots curl underground, like a spring, unable to push through a hard, dry crust on the surface.',
            },
            {
              do: 'Dig the patch where seed lay shallow and dry',
              see: 'The kernel sprouted, then stopped. The root is a short stub in dry soil, with seed lying only half an inch deep.',
            },
            {
              do: 'Dig the patch with a clean, empty hole',
              see: 'The seed is gone, and a few husks lie nearby. Small bird tracks cross the surface of the soil.',
            },
            {
              do: 'Name the cause of the corkscrew',
              ask: 'The shoots curled underground below a crust. What is the likely cause of the failure?',
              replies: ['A hard soil crust after a hard rain', 'A seed disease passed in the bag', 'Too much nitrogen fertilizer'],
              right: 0,
              why: 'A crust forms when heavy rain beats on bare soil and then dries hard. The shoot cannot push through, so it curls and dies. Rotary hoeing can break a crust.',
            },
          ],
          record: 'In your own words: how do you tell a seed that rotted from one that never got through a crust?',
          after: 'Digging answers what counting cannot. The count says how many failed, and the shovel says why.',
        },
      },
      { say: 'Say the count is thin. Do you replant? Replanting costs seed, fuel, labor and a later date. It only pays if the gain beats the cost.' },
      { say: 'A later date matters, because a replanted crop silks later in the season and has less time to fill. That is part of why replanting often disappoints.' },
      {
        say: 'Your state extension has a table pairing a stand with a planting date. It tells you the share of full yield to expect, and from that, the gain.',
        board: {
          title: 'The replant decision',
          lines: [
            'Find the stand and date in your state’s replant table',
            'Gain = bushels added × price per bushel',
            'Cost = seed + fuel + labor, per acre',
            'Replant only if gain is more than cost',
            'Never replant a stand you have not dug and counted',
          ],
        },
      },
      {
        solve: {
          title: 'Does replanting pay?',
          prompt: 'An example: replanting a field costs $62 an acre. The extension table says it would add about 9 bushels an acre, and corn sells at $4.50 a bushel. How many dollars an acre would replanting lose?',
          answer: 21.5,
          tolerance: 0.5,
          unit: 'dollars per acre',
          hints: [
            'The gain is the bushels added times the price: 9 × 4.50.',
            'The gain is $40.50. Subtract it from the $62 cost.',
          ],
          solution: 'Gain = 9 × $4.50 = $40.50 an acre. Cost = $62. The loss is $62 − $40.50 = $21.50 an acre.',
          after: 'Often the thin stand you have is the better choice. The numbers decide, not the feeling.',
        },
      },
      {
        check: {
          ask: 'One count of 30 plants in a single spot looks thin. What should you do before you decide to replant?',
          replies: ['Replant at once to save time', 'Wait until harvest to see', 'Count at least five spots across the field and average them'],
          right: 2,
          why: 'A single spot can be a wet hollow or a hard strip. Several counts give the true stand. Decisions made on one spot are often wrong.',
        },
      },
      {
        check: {
          ask: 'A stand is 28,000 plants but half the plants are two weeks behind the rest. Compared with an even 28,000 stand, the yield is likely',
          replies: ['The same, since the number of plants is the same', 'Lower, because late plants are shaded and yield little', 'Higher, because late plants use less water'],
          right: 1,
          why: 'Late plants grow in the shade of earlier ones and make small ears or none. An uneven stand wastes seed and yield, so the count alone does not tell the whole story.',
        },
      },
      {
        note: {
          prompt: 'Write the steps you would take in a field with a patchy stand, in order, from the first count to the decision.',
          example: 'Count five spots, dig the bad patches, find the cause, look up the replant table, work out gain against cost.',
        },
      },
      { pause: PAUSE },
      { say: 'To remember today: count in several places, dig to find the cause, and replant only when the numbers say it pays.' },
    ],
    recap: [
      'Count plants in 17.4 feet of a 30-inch row, in at least five places, average them, and multiply by 1,000.',
      'Emergence percent = plants per acre ÷ seeds planted per acre. Near 90% is typical in good conditions.',
      'Dig up bad patches: rot, crusting, dry shallow seed and birds each leave different signs.',
      'Replant only if the bushels gained times the price beat the cost of replanting.',
    ],
    words: [
      { term: 'stand count', means: 'a count of plants in a measured length of row, used to find plants per acre' },
      { term: 'emergence percentage', means: 'the share of planted seed that came up as plants' },
      { term: 'crusting', means: 'a hard layer on bare soil after rain that seedlings cannot push through' },
      { term: 'replant', means: 'planting a field a second time after a poor stand' },
      { term: 'uneven emergence', means: 'plants coming up on different days, so some are shaded by others' },
    ],
    homework: {
      deed: 'Plant 20 seeds at two depths and count what comes up',
      how: '1. Get a packet of corn or bean seed from a garden store, plus two cups or small pots and potting soil. 2. Plant 10 seeds about half an inch deep in one and 10 about two inches deep in the other. Water both the same and keep them in the same warm window. 3. Each day for 7 to 10 days, write down how many have come up in each. 4. Work out the emergence percentage for each depth, and write one sentence saying which did better and why. Keep the log.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'crop201-7',
    title: 'Rotations that fit real acres and real limits',
    minutes: 12,
    goals: [
      'Lay out a rotation across fields of different sizes',
      'Work out total nitrogen for a mix of crop histories',
      'Spot the limits that stop a rotation from working',
    ],
    steps: [
      {
        say: 'A rotation on paper is easy. A real farm has fields of odd sizes, limits on what can follow what, and a budget. Today we plan one that works.',
        board: {
          title: 'CROP 201 · Lesson 7: Rotations on real acres',
          lines: [
            'Fields differ in size, soil and history',
            'Some crops cannot follow others',
            'Nitrogen need depends on the crop before',
            'A good plan balances acres and workload',
          ],
        },
      },
      { say: 'A farm of 260 acres rarely splits into equal fields. Say the fields are 90, 70, 60 and 40 acres. You want about half in corn and half in soybeans.' },
      { say: 'Start with what each field grew last year. That decides what it can grow now. Write last year’s crop beside each field before you plan anything.' },
      {
        say: 'You cannot get exactly half, but you can get close, and you can keep each field to a strict order, so that every field alternates.',
        board: {
          title: 'A corn–soybean plan, 260 acres',
          lines: [
            'Field A 90 ac: corn this year, soy next',
            'Field B 70 ac: soybeans this year, corn next',
            'Field C 60 ac: corn this year, soy next',
            'Field D 40 ac: soybeans this year, corn next',
            'This year: 150 corn, 110 soy. Next year: 110 corn, 150 soy',
          ],
        },
      },
      {
        solve: {
          title: 'Corn acres next year',
          prompt: 'This year Fields A (90 acres) and C (60 acres) are in corn, and B (70 acres) and D (40 acres) are in soybeans. If every field is rotated, how many acres of corn will there be next year?',
          answer: 110,
          unit: 'acres',
          hints: [
            'Corn follows soybeans in this plan, so next year’s corn goes where soybeans grew this year.',
            'Add the two soybean fields: 70 and 40.',
          ],
          solution: 'Soybeans this year are on B (70) and D (40). Those become corn next year: 70 + 40 = 110 acres.',
          after: 'Acres swing between years, so plan machines, bins and labor for both versions.',
        },
      },
      { say: 'Some farms do not rotate every field. A farm with cattle may keep some corn after corn for silage. That is a choice, and it has a cost.' },
      { say: 'Lay this year’s plan beside next year’s. The goal is not a pretty table. It is a plan the machines, bins and people can actually carry out.' },
      {
        say: 'Corn after corn needs more nitrogen: residue ties some up and there is no legume credit. Your state tool has the numbers; these are examples.',
        board: {
          title: 'Example nitrogen rates (check your state)',
          lines: [
            'Corn after soybeans: 140 lb N per acre',
            'Corn after corn: 190 lb N per acre',
            'The 50 lb gap is the price of skipping rotation',
            'Rates vary by state, soil and yield goal',
          ],
        },
      },
      {
        solve: {
          title: 'Total nitrogen for a mixed farm',
          prompt: 'In one year, 110 acres of corn follow soybeans at 140 lb N per acre, and 60 acres are corn after corn at 190 lb N per acre. How many pounds of nitrogen does the farm need in all?',
          answer: 26800,
          unit: 'pounds',
          hints: [
            'Work the two groups apart: 110 × 140, then 60 × 190.',
            '110 × 140 = 15,400. 60 × 190 = 11,400. Add them.',
          ],
          solution: '110 × 140 = 15,400 lb. 60 × 190 = 11,400 lb. 15,400 + 11,400 = 26,800 lb of nitrogen in all.',
          after: 'Now you can see what the corn-after-corn choice costs: those 60 acres need 3,000 pounds more than if they were rotated.',
        },
      },
      { say: 'Now the limits. Wheat is a good fit after soybeans, because soybeans come off early enough to sow wheat by mid-October. Wheat after corn is riskier.' },
      { say: 'A rotation is also a bet on work. Wheat, corn and soybeans all want attention at different weeks, so a mix spreads the workload through the year.' },
      { say: 'Corn residue can carry head scab, a fungus that hits wheat at flowering. Corn is harvested late, so it also leaves little time to sow wheat.' },
      {
        say: 'Another limit is herbicide. A product used on one crop can carry over and injure the next. The label states a plant-back interval for each crop.',
        board: {
          title: 'Limits on what can follow what',
          lines: [
            'Wheat after soybeans: usually fits the calendar',
            'Wheat after corn: scab risk and a late harvest',
            'Herbicide labels list plant-back intervals',
            'Rye before corn: kill it early (about two weeks or more)',
            'Always read the label before the next crop is chosen',
          ],
        },
      },
      {
        check: {
          ask: 'A farmer used an herbicide on corn and wants soybeans next. Where should the farmer look to see if that is safe?',
          replies: ['The product label’s plant-back section', 'The seed bag of the soybeans', 'The corn’s hybrid sheet'],
          right: 0,
          why: 'The herbicide label says how long to wait before planting each crop. It is the legal and the safest guide. Breaking it can injure the next crop, and break the law.',
        },
      },
      {
        check: {
          ask: 'A field of corn is harvested on October 25. The farmer hopes to plant wheat there the same week. What is the main problem?',
          replies: ['Wheat would go in after its best planting window', 'Wheat will not grow in a field that grew corn', 'Wheat needs a field with no residue at all'],
          right: 0,
          why: 'In much of the central U.S. winter wheat does best sown from mid-September to mid-October. Late-sown wheat cannot tiller before winter, and corn residue adds scab risk.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does corn after corn need more nitrogen than corn after soybeans?',
          look: ['legume', 'credit', 'residue', 'nitrogen', 'soybean', 'rotation'],
          model: 'Soybeans leave a nitrogen credit, and corn residue ties up some nitrogen as it breaks down. Corn after corn gets no credit and meets that residue, so it needs more fertilizer.',
        },
      },
      { pause: PAUSE },
      { say: 'To remember today: balance acres between years, price skipping rotation, and check the calendar and the label before you choose the next crop.' },
    ],
    recap: [
      'Fields of odd sizes can still be rotated by field, and the acres of each crop will swing from year to year.',
      'Total nitrogen = acres × rate for each crop history, added up. Corn after corn costs more than corn after soybeans.',
      'Wheat suits the calendar after soybeans; after corn it brings scab risk and a late harvest.',
      'Herbicide labels give plant-back intervals that limit what may follow.',
    ],
    words: [
      { term: 'plant-back interval', means: 'the waiting time a herbicide label requires before a crop can be planted' },
      { term: 'head scab', means: 'a fungal disease of wheat flowers that can live over on corn residue' },
      { term: 'yield goal', means: 'the yield a farmer plans for, used to set fertilizer rates' },
      { term: 'herbicide carryover', means: 'a chemical left in the soil that can injure the next crop' },
      { term: 'silage', means: 'chopped whole corn plants stored wet as animal feed' },
    ],
    homework: {
      deed: 'Build a rotation and nitrogen table for a 260-acre farm',
      how: '1. In a spreadsheet, list fields of 90, 70, 60 and 40 acres. 2. Plan three years of corn or soybeans on each, with every field alternating. 3. For each year, add up acres of corn and acres of soybeans. 4. Use 140 lb N for corn after soybeans and 190 lb for corn after corn, then work out total nitrogen for each year. 5. Look up your state extension’s real nitrogen guide and note how its numbers differ. Save the sheet.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'crop201-8',
    title: 'Moisture, shrink and drying cost: the harder math',
    minutes: 13,
    goals: [
      'Work out how much grain is left after drying',
      'Estimate the fuel cost of drying a load',
      'Sample a load so the moisture reading is honest',
    ],
    steps: [
      {
        say: 'Last time you met moisture and dried a small weight of corn. Now we do it at the scale a farm and an elevator work at, with real money riding on it.',
        board: {
          title: 'CROP 201 · Lesson 8: Moisture and drying math',
          lines: [
            'Water leaves; dry matter stays',
            'Dry weight = wet weight × (100 − M) ÷ 100',
            'Drying costs fuel per point removed',
            'A sample must stand for the whole load',
          ],
        },
      },
      { say: 'Here is the key idea again. Dry matter does not change when grain is dried. Only water leaves, so the grain gets lighter.' },
      { say: 'That is why a pound of wet corn is not a pound of corn. Part of it is water, and you cannot sell water at the price of grain.' },
      {
        say: 'To compare wet and dry grain, you hold the dry matter equal. Multiply the wet amount by the dry share, and divide by the dry share you want.',
        board: {
          title: 'Drying math',
          lines: [
            'Final amount = wet amount × (100 − wet %) ÷ (100 − final %)',
            'Example: 1,000 lb at 25%, dried to 15%',
            '1,000 × 75 ÷ 85 = 882 lb. 118 lb of water left.',
            'It works for pounds or bushels',
          ],
        },
      },
      {
        solve: {
          title: 'Bushels after drying',
          prompt: 'A farmer harvests 10,000 bushels of corn at 20% moisture, and dries it to 15%. Using bushels × (100 − 20) ÷ (100 − 15), about how many bushels are there after drying? Round to a whole number.',
          answer: 9412,
          tolerance: 5,
          unit: 'bushels',
          hints: [
            'The wet corn is 80% dry matter. The dried corn is 85% dry matter.',
            'Multiply 10,000 by 80, then divide by 85.',
          ],
          solution: '10,000 × 80 ÷ 85 = 9,411.8, so about 9,412 bushels. About 588 bushels’ worth of weight is water that left.',
          after: 'That loss is called shrink. The farmer sells the 9,412 and not the 10,000.',
        },
      },
      { say: 'Elevators use a shrink factor for the same idea. A common one is about 1.2% to 1.4% of weight for each point of moisture removed.' },
      {
        say: 'Put the two ideas next to each other. The formula gives the true water loss. The elevator’s factor is their price list, and you should know both.',
        board: {
          title: 'Formula versus shrink factor',
          lines: [
            'Formula: the real water lost, from dry matter',
            'Shrink factor: a fixed % per point, from the elevator',
            '5 points × 1.2% = 6% off the weight, water only',
            'Elevators often use 1.3% or more, to cover handling',
            'Ask for the schedule before you haul',
          ],
        },
      },
      { say: 'The pure water loss is near 1.2% a point. Elevators often charge a bit more to cover handling and the fuel they burn.' },
      {
        say: 'Drying also costs fuel. A rule of thumb for a typical dryer is about 0.02 to 0.03 gallon of propane per bushel for each point removed.',
        board: {
          title: 'Drying fuel (example numbers)',
          lines: [
            'Assume 0.025 gallon of propane per bushel per point',
            'Assume propane costs $1.50 a gallon',
            'Cost per bushel = points × 0.025 × $1.50',
            '5 points: 5 × 0.025 × 1.50 = $0.19 a bushel',
            'Your dryer and prices will differ',
          ],
        },
      },
      {
        solve: {
          title: 'The cost of a drying run',
          prompt: 'An example: 10,000 bushels of corn are dried from 20% to 15%. Fuel is 0.025 gallon of propane per bushel per point, at $1.50 a gallon. What is the fuel bill? Count all 10,000 bushels.',
          answer: 1875,
          tolerance: 5,
          unit: 'dollars',
          hints: [
            'Five points are removed, since 20 − 15 = 5.',
            'Gallons = 10,000 × 5 × 0.025. Then multiply by $1.50.',
          ],
          solution: 'Gallons = 10,000 × 5 × 0.025 = 1,250. Cost = 1,250 × $1.50 = $1,875.',
          after: 'That is why a farmer waits for the field to dry the corn for free, when the weather allows.',
        },
      },
      { say: 'Now the part people get wrong: the reading itself. A moisture meter only reports the sample you hand it.' },
      { say: 'And grain does not dry evenly in a bin or a truck. The top is drier, the middle holds water, and a cold sample can read differently from a warm one.' },
      {
        lab: {
          title: 'Sampling a load honestly',
          at: 0,
          intro: 'Come to the demonstration table. I have a truckload in a bin, a moisture meter and a probe. Let us see how a sample can fool you.',
          steps: [
            {
              do: 'Test a scoop from the top of the load',
              see: 'The meter reads 17%. The top is sun-warmed and has dried a little more than the rest.',
            },
            {
              do: 'Probe the load in four other places',
              see: 'Readings of 19%, 21%, 22% and 20%. The wetter grain sits lower and near the middle.',
            },
            {
              do: 'Mix the samples and test the mix',
              see: 'The meter reads 20%. This blend reflects the whole load far better than the top did.',
            },
            {
              do: 'Choose the number to use',
              ask: 'Which moisture should be used to decide how long to dry the load?',
              replies: ['17%, the first reading', 'About 20%, from several mixed samples', '22%, the highest reading, always'],
              right: 1,
              why: 'A sample must stand for the whole load. Several spots, mixed, give a fair figure. Using only the top would under-dry the load, and the wet grain would spoil in the bin.',
            },
          ],
          record: 'In your own words: why is one scoop from the top a poor sample, and how would you take a better one?',
          after: 'Bram says the same about soil. One scoop can lie about a field, and fifteen scoops tell the truth.',
        },
      },
      {
        check: {
          ask: '1,000 bushels of soybeans at 15% are dried to 13%. Which calculation gives the bushels left?',
          replies: ['1,000 × 87 ÷ 85', '1,000 × 13 ÷ 15', '1,000 × 85 ÷ 87', '1,000 − 15 − 13'],
          right: 2,
          why: 'The wet beans are 85% dry matter and the dry beans 87%. Multiply by the wet dry share and divide by the final one: 1,000 × 85 ÷ 87 = about 977. Water left, dry matter stayed.',
        },
      },
      {
        check: {
          ask: 'The farmer sells wet corn straight from the field at 22% instead of drying it. What usually happens at the elevator?',
          replies: ['It is docked for the extra moisture and drying charges', 'It is bought at the full price', 'It is refused and cannot be sold'],
          right: 0,
          why: 'Elevators take wet grain but charge for shrink and drying. The farmer pays the drying cost anyway, and sometimes more. The cost moves to a different place.',
        },
      },
      {
        note: {
          prompt: 'Write the drying formula in your own words and one example with numbers. Say what stays the same and what leaves.',
          example: 'Dry matter stays, water leaves. 1,000 lb at 25% becomes 1,000 × 75 ÷ 85 = 882 lb at 15%.',
        },
      },
      { pause: PAUSE },
      { say: 'To remember today: dry matter stays, shrink comes off the sale, drying costs fuel, and the sample decides the number.' },
      { say: 'Next unit, we leave the classroom and ride along on the job. You will see how an adviser and a farmer use all of this on a real day.' },
    ],
    recap: [
      'Final amount = wet amount × (100 − wet %) ÷ (100 − final %). Dry matter stays the same, water leaves.',
      'Elevators charge about 1.2% to 1.4% shrink for each point of moisture removed, plus fuel and handling.',
      'Drying fuel runs about 0.02 to 0.03 gallon of propane per bushel per point, so field drying saves money.',
      'Take several samples from different spots and mix them, or the moisture reading is not honest.',
    ],
    words: [
      { term: 'dry matter', means: 'what is left of grain when the water is removed' },
      { term: 'shrink', means: 'the weight lost when grain is dried to the standard moisture' },
      { term: 'shrink factor', means: 'the percent of weight an elevator takes off for each point of moisture removed' },
      { term: 'moisture meter', means: 'a device that reads the percent of water in a grain sample' },
      { term: 'propane', means: 'a common fuel for grain dryers, bought by the gallon' },
    ],
    homework: {
      deed: 'Build a drying and shrink calculator in a spreadsheet',
      how: '1. Open a spreadsheet and make boxes for bushels, wet moisture, final moisture, gallons of propane per bushel per point (use 0.025) and price per gallon. 2. Write formulas for the bushels after drying and for the fuel bill. 3. Test it on the lesson’s example (10,000 bushels, 20% to 15%) and check you get about 9,412 and $1,875. 4. Test two more cases of your own. 5. Look up one grain elevator’s published moisture discount schedule online and note how it compares. Save the sheet.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'crop201-9',
    title: 'The crop adviser’s field visit',
    minutes: 13,
    goals: [
      'Walk a field in a pattern that gives an honest picture',
      'Compare a problem area with a good area using a soil pit',
      'Write up what you saw without claiming more than you know',
    ],
    steps: [
      {
        say: 'Now we go out on the job. A farmer, Marcus, calls an adviser: patches in his 80-acre cornfield are short and yellow. You are the adviser.',
        board: {
          title: 'CROP 201 · Lesson 9: The field visit',
          lines: [
            'The call: yellow, short corn in patches, 80 acres',
            'Your job: look, count, dig, then report',
            'Question first, answer last',
            'The result is a short written report',
          ],
        },
      },
      { say: 'The worst move is to guess from the truck window. A good adviser learns the field’s story first, then looks, and only then says what she thinks.' },
      {
        say: 'Start with questions. What was in the field last year? What was done, and when? Was it wet at planting? Walk in knowing the history.',
        board: {
          title: 'Ask the farmer first',
          lines: [
            'Last year’s crop and any herbicide used',
            'Tillage, planting date, hybrid and seeding rate',
            'Fertilizer and when it went on',
            'Rain and weather since planting',
            'Where the patches are and when he first saw them',
          ],
        },
      },
      {
        say: 'Then your kit is simple: a notebook or scouting app, a phone to pin locations, a spade, a ruler, and the soil map for the field.',
        board: {
          title: 'The adviser’s kit',
          lines: [
            'Field notebook or scouting app, a pen',
            'Phone with GPS to pin each spot',
            'Spade and a ruler or tape',
            'Soil map from the county soil survey (Web Soil Survey)',
            'Camera: photos with the date and place',
          ],
        },
      },
      { say: 'Walk the field in a W, or a zigzag across it, and stop at five or more places. Never only the edge, since headlands are often odd.' },
      { say: 'At each stop, count plants in 17.4 feet of row, note the growth stage, and take a photo. Pin the spot so you can find it again.' },
      { say: 'Here is the rule that separates a pro from a guesser. Always look at a good area as well as the bad one. You learn from the difference between them.' },
      {
        lab: {
          title: 'The soil pit: bad patch against good',
          at: 1,
          intro: 'Come to the soil pit, where Bram has laid out two spades of ground, one from Marcus’s yellow patch and one from the good corn beside it.',
          steps: [
            {
              do: 'Dig into the yellow patch',
              see: 'The soil is gray and smeared, and wet at 3 inches. Corn roots turn sideways at about 4 inches and run flat, as if along a table.',
            },
            {
              do: 'Dig into the good corn nearby',
              see: 'The soil crumbles. Roots run straight down 8 inches or more, in fine branches. Water drains well here.',
            },
            {
              do: 'Probe both with a wire or a ruler',
              see: 'In the patch the probe stops hard at about 4 inches. In the good area it slides in easily to 10 inches.',
            },
            {
              do: 'Form a first idea of the cause',
              ask: 'Which cause best fits a smeared, wet layer that roots cannot get through?',
              replies: ['Compaction from working or planting when the soil was wet', 'Too little nitrogen fertilizer', 'Seed planted two inches too deep'],
              right: 0,
              why: 'Wet soil smears and packs hard under tires and planter wheels, and roots cannot go through it. Low nitrogen would not stop roots at a hard layer, and deep seed does not cause flat roots.',
            },
          ],
          record: 'In your own words: what did the pit show in the bad patch that the good area did not have?',
          after: 'Notice that I said first idea. A pit gives evidence. It does not prove the cause on its own.',
        },
      },
      {
        solve: {
          title: 'What the patches cost',
          prompt: 'Thin patches cover 12 acres of the 80-acre field. In those patches the yield is about 60% of the 190 bushels per acre the good areas make. How many bushels does Marcus lose?',
          answer: 912,
          tolerance: 5,
          unit: 'bushels',
          hints: [
            'The patches make 60% of normal, so they lose 40%. Find the loss per acre first: 40% of 190.',
            'The loss is 76 bushels per acre. Multiply by 12 acres.',
          ],
          solution: 'Loss per acre = 190 × 0.40 = 76 bushels. 76 × 12 acres = 912 bushels. At $4.50 that is about $4,100.',
          after: 'Putting a number on it tells a farmer how much a fix is worth.',
        },
      },
      {
        say: 'Now the report. Keep it short and plain. The farmer should be able to read it in two minutes, and a stranger should understand it later.',
        board: {
          title: 'A scouting report',
          lines: [
            'Where, when, and the crop stage',
            'What I saw: counts, photos, the pit',
            'What it points to, and how sure I am',
            'What I could not check',
            'Next steps, with who does what',
          ],
        },
      },
      { say: 'Be honest about doubt. Say likely, or consistent with, when you are not sure. A report that claims too much sends a farmer down the wrong road.' },
      { say: 'Be careful on ethics, too. Do not recommend a chemical unless you are licensed to and have read the label. In the U.S. the label is the law.' },
      { say: 'Farm records are private. Do not share a farmer’s yields, maps or problems with anyone else without his say-so. Trust is the whole business.' },
      {
        check: {
          ask: 'You find a hard layer at 4 inches in the bad patch only. Which statement fits the evidence best?',
          replies: ['The cause is certainly a nitrogen shortage', 'The hybrid is defective and the seed company should pay', 'A wet-soil compaction layer is the likely cause, and I will check more spots'],
          right: 2,
          why: 'The pit points to compaction, but one pit is thin proof, so more spots should be checked. Nothing found so far says nitrogen or a bad hybrid. Claims should match evidence.',
        },
      },
      {
        check: {
          ask: 'Marcus asks you to put in your report that the problem was not his fault. The evidence is unclear. What should you do?',
          replies: ['Write what he wants, to keep him happy', 'Report what you found, and say plainly what you cannot tell', 'Leave out the soil pit findings'],
          right: 1,
          why: 'A report is only useful if it is true. A plain account, with the doubt marked, serves the farmer far better than a flattering one, and protects your name.',
        },
      },
      {
        note: {
          prompt: 'Write the first three lines of your report to Marcus: where you looked, what the pit showed, and how sure you are.',
          example: 'Field east of the barn, June 12, corn at V8. The pit showed a hard layer at 4 inches in the patch only. Compaction is likely; I checked two spots.',
        },
      },
      { pause: PAUSE },
      { say: 'To remember today: ask first, walk a pattern, compare bad with good, dig, and write only what the evidence shows.' },
    ],
    recap: [
      'Learn the field’s history before looking, then walk a W and stop at five or more places.',
      'Always compare a problem area with a good area, and dig a pit to see roots and layers.',
      'A scouting report says where, what was seen, how sure you are, what you could not check, and next steps.',
      'Do not recommend a pesticide without the license and the label, and keep a farmer’s records private.',
    ],
    words: [
      { term: 'scouting', means: 'walking a field to look for problems and record what is found' },
      { term: 'soil pit', means: 'a hole dug to see the layers and roots of the soil' },
      { term: 'compaction', means: 'soil pressed so tight that roots and water cannot move through it' },
      { term: 'Web Soil Survey', means: 'the free U.S. government site with soil maps of nearly every county' },
      { term: 'headland', means: 'the strip at the end of a field where machines turn around' },
    ],
    homework: {
      deed: 'Write a one-page scouting report on a real field or garden',
      how: '1. Choose a field, garden or lawn bed you can see from a public place or on your own property. Do not walk into someone’s field without asking. 2. Note the date, the place and what the plants look like. Take two or three photos. 3. Find the soil type for that spot on Web Soil Survey. 4. Write a one-page report using the lesson’s five headings, with at least one thing you could not check. Keep it.',
      link: 'https://websoilsurvey.nrcs.usda.gov/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'crop201-10',
    title: 'The seed order and the season’s planting plan',
    minutes: 13,
    goals: [
      'Choose hybrids and varieties from trial data, not only sales claims',
      'Work out how many bags a field needs and what it costs per acre',
      'Read a seed tag and know what you may and may not do with the seed',
    ],
    steps: [
      {
        say: 'A manager, Priya, runs 400 acres. In winter she must order seed for 240 acres of corn and 160 of soybeans. You are her adviser and build the order.',
        board: {
          title: 'CROP 201 · Lesson 10: The seed order',
          lines: [
            'The job: seed for 240 acres of corn, 160 of soybeans',
            'Choose with data, spread the risk',
            'Count bags and cost per acre',
            'Check the tag when the seed arrives',
          ],
        },
      },
      { say: 'Seed companies describe hybrids on a sheet: relative maturity, standability, how fast the grain dries down, and disease ratings. Read them with care.' },
      { say: 'A company’s sheet is advertising. Independent trials are better. Most state universities publish variety trial results from fields in your area.' },
      {
        say: 'Pick on what your fields need. A wet, late spring wants early maturity and good seedling vigor. A stalk-rot field wants strong standability.',
        board: {
          title: 'What to read on a hybrid sheet',
          lines: [
            'Relative maturity: fits your season (GDD)',
            'Standability: stands through a windy fall',
            'Drydown: how fast it loses moisture',
            'Disease ratings for what your field really has',
            'Yield in trials near you, over several years',
          ],
        },
      },
      { say: 'Do not put all your acres in one hybrid. Choose two or three maturities. That spreads planting, silking and harvest over more days, and spreads risk.' },
      { say: 'Traits cost extra, so buy the ones that fix a problem you have. A rootworm trait pays on corn after corn, and does little in a well-rotated field.' },
      {
        say: 'Now numbers. Corn seed is usually sold in bags of 80,000 kernels. For the target rate, you work out the bags and the cost per acre.',
        board: {
          title: 'Seed order arithmetic',
          lines: [
            'Seeds needed = acres × seeds per acre',
            'Bags = seeds needed ÷ seeds per bag',
            'Corn: bags of 80,000 kernels',
            'Soybeans: often sold per 140,000-seed unit',
            'Cost per acre = rate ÷ seeds per bag × price per bag',
          ],
        },
      },
      {
        solve: {
          title: 'How many bags of corn',
          prompt: 'Priya will plant 240 acres of corn at 34,000 seeds per acre. A bag holds 80,000 kernels. How many bags does she need for the order?',
          answer: 102,
          unit: 'bags',
          hints: [
            'Seeds needed = 240 acres × 34,000 seeds per acre.',
            'That is 8,160,000 seeds. Divide by 80,000.',
          ],
          solution: '240 × 34,000 = 8,160,000 seeds. 8,160,000 ÷ 80,000 = 102 bags exactly. Most advisers add a bag or two for replanting spots and spills.',
          after: 'It came out whole, but yours will not always. Round up, never down.',
        },
      },
      {
        solve: {
          title: 'Seed cost per acre',
          prompt: 'An example price of $330 a bag of 80,000 kernels. At 34,000 seeds per acre, what is the seed cost per acre? Round to the nearest cent.',
          answer: 140.25,
          tolerance: 0.1,
          unit: 'dollars per acre',
          hints: [
            'What share of a bag does one acre use? 34,000 ÷ 80,000.',
            'That is 0.425 of a bag. Multiply by $330.',
          ],
          solution: '34,000 ÷ 80,000 = 0.425 of a bag. 0.425 × $330 = $140.25 per acre.',
          after: 'Seed is one of the larger costs per acre, so a few thousand seeds more or fewer is real money.',
        },
      },
      {
        check: {
          ask: 'Priya plants 160 acres of soybeans at 130,000 seeds an acre. Seed comes in 140,000-seed units. How many units should she order?',
          replies: ['149, rounded up from 148.6', '148, rounded down', '130, one per thousand seeds', '160, one per acre'],
          right: 0,
          why: '160 × 130,000 = 20,800,000, and ÷ 140,000 = 148.6. A unit cannot be split on the order, and rounding down leaves some acres short, so round up to 149.',
        },
      },
      { say: 'When the seed arrives, read the tag. It is a legal label. In the U.S. state and federal seed laws require it to state what is in the bag.' },
      {
        say: 'Look for the germination percent and test date, the lot number, the purity, the weed seed content and any seed treatment. Keep the tags.',
        board: {
          title: 'Reading a seed tag',
          lines: [
            'Variety or hybrid and the lot number',
            'Germination % and the date it was tested',
            'Purity and inert matter',
            'Weed seed and other crop seed, by percent',
            'Treatment: a fungicide or insecticide, and its warning',
          ],
        },
      },
      { say: 'Ethics matter here. Much seed is protected by patent or plant variety law and sold under a technology agreement. Read it before you save any seed.' },
      { say: 'Saving seed from a protected hybrid or variety, and replanting or selling it, may be illegal. Hybrid corn seed also does not breed true anyway.' },
      {
        check: {
          ask: 'A tag shows a germination test date of 14 months ago. Which is the best step before you plant that seed?',
          replies: ['Ask the dealer about a fresh test, or run your own germination test', 'Plant it, since a tag is always right', 'Plant it twice as deep to make up for the age'],
          right: 0,
          why: 'Germination falls with age and poor storage. A fresh test, or a simple rag-doll test of your own, tells you the real rate to plug into the seeding rate calculation.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how should a manager choose hybrids for 240 acres so that one bad week of weather does not ruin the crop?',
          look: ['maturity', 'spread', 'trial', 'risk', 'planting', 'silking'],
          model: 'Choose two or three hybrids of different maturities, picked from independent trial data. They plant, silk and harvest on different days, so one stretch of bad weather cannot hit every acre at the same stage.',
        },
      },
      { pause: PAUSE },
      { say: 'To remember today: choose from data, spread the maturities, round bags up, and read the tag and the agreement.' },
    ],
    recap: [
      'Choose hybrids with independent trial data and the ratings your fields need, and spread maturities.',
      'Bags = acres × seeds per acre ÷ seeds per bag, rounded up. Cost per acre = rate ÷ seeds per bag × price.',
      'The seed tag is a legal label: germination and test date, lot, purity, weed seed, treatment.',
      'Read the technology agreement. Saving protected seed may be illegal.',
    ],
    words: [
      { term: 'relative maturity', means: 'a number rating how long a hybrid needs to mature; larger means longer' },
      { term: 'standability', means: 'how well plants stay upright until harvest' },
      { term: 'drydown', means: 'how fast grain loses moisture in the field after black layer' },
      { term: 'seed tag', means: 'the legal label on a seed bag, giving its germination, purity and more' },
      { term: 'technology agreement', means: 'a contract that limits how a farmer may use protected seed' },
    ],
    homework: {
      deed: 'Draft a seed order for a pretend 400-acre farm',
      how: '1. Find your state university’s most recent corn or soybean variety trial results online. 2. Pick two hybrids or varieties of different maturities and write down why. 3. In a spreadsheet, work out bags or units for 240 acres of corn at 34,000 seeds per acre and 160 acres of soybeans at 130,000, rounded up. 4. Using any example price you find, work out the cost per acre. 5. Write a short email to a pretend manager with the order and one risk. Save it.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'crop201-11',
    title: 'Farm records, acreage reports and honest numbers',
    minutes: 12,
    goals: [
      'List the records a crop farm keeps for each field',
      'Work out a simple average yield and an acre-weighted farm average',
      'Explain why honest reporting protects the farm',
    ],
    steps: [
      {
        say: 'A farm runs on paper as much as on tractors. Today a farmer, Luis, asks you what records he needs to keep and what he must hand to others.',
        board: {
          title: 'CROP 201 · Lesson 11: Farm records',
          lines: [
            'One record for each field, each year',
            'Who needs it: you, the bank, insurance, USDA',
            'Honest numbers, kept on time',
            'Averages need care',
          ],
        },
      },
      { say: 'Who reads a farm’s records? The farmer, to learn what worked. A lender, to give a loan. An insurance agent, and the government for farm programs.' },
      {
        say: 'The core of it is one line per field per year. Keep it in a spreadsheet, a farm app or a bound notebook. What matters is that it is kept every season.',
        board: {
          title: 'A field record, one line per field per year',
          lines: [
            'Field name, acres, crop, hybrid or variety',
            'Planting date and seeding rate',
            'Fertilizer and pesticide: product, rate, date',
            'Harvest date, moisture, bushels, yield per acre',
            'Notes: weather, problems, what you would change',
          ],
        },
      },
      { say: 'Pesticide records are special. In the U.S. certified applicators keep records of restricted-use products, usually two years. States may ask more.' },
      { say: 'The Farm Service Agency, FSA, is part of USDA. Farmers report planted acres of each crop to it, on a form called the acreage report, FSA-578.' },
      {
        say: 'Insurance is separate. A crop insurance agent also takes an acreage report. Both have deadlines by crop and county, so ask your local offices.',
        board: {
          title: 'The acreage report',
          lines: [
            'For each crop: the field, its acres and the planting date',
            'Who is reporting, and the share each person farms',
            'Filed with FSA (the FSA-578) and with the insurance agent',
            'Deadlines differ by crop and county: ask, then write them down',
            'Late or wrong reports can cost benefits',
          ],
        },
      },
      { say: 'An insurance policy also sets planting dates for each crop. Planting after a final date can lower coverage. Ask the agent for your county’s dates.' },
      {
        solve: {
          title: 'A five-year average',
          prompt: 'Luis’s corn yields over five years, in bushels per acre: 180, 165, 195, 120 and 190. What is his simple average yield?',
          answer: 170,
          unit: 'bushels per acre',
          hints: [
            'Add the five yields together.',
            'The total is 850. Divide by 5.',
          ],
          solution: '180 + 165 + 195 + 120 + 190 = 850. 850 ÷ 5 = 170 bushels per acre.',
          after: 'That 120 was a drought year. An average like this blends bad years with good, which is exactly why lenders ask for several years.',
        },
      },
      { say: 'Beware one mistake. When fields differ in size, you cannot average their yields as plain numbers. A 40-acre field must count less than a 90-acre one.' },
      {
        say: 'Weight each yield by its acres. Add up the total bushels first, then divide by total acres. That is the true farm average.',
        board: {
          title: 'Acre-weighted average',
          lines: [
            'Bushels for a field = acres × yield per acre',
            'Add up all the bushels',
            'Divide by all the acres',
            'Do not average the yields themselves',
            'Check: the answer lies between the lowest and highest yield',
          ],
        },
      },
      {
        solve: {
          title: 'The farm’s true average yield',
          prompt: 'Luis has three fields of corn: 90 acres at 210 bushels per acre, 60 acres at 185, and 40 acres at 160. What is the average yield for the whole farm, to the nearest tenth?',
          answer: 191.6,
          tolerance: 0.5,
          unit: 'bushels per acre',
          hints: [
            'Find each field’s total bushels: 90 × 210, 60 × 185 and 40 × 160.',
            'The totals are 18,900, 11,100 and 6,400. Add them, then divide by 190 acres.',
          ],
          solution: '90 × 210 = 18,900. 60 × 185 = 11,100. 40 × 160 = 6,400. The total is 36,400 bushels over 190 acres. 36,400 ÷ 190 = 191.6 bushels per acre.',
          after: 'A plain average of 210, 185 and 160 would give 185, and that would be wrong.',
        },
      },
      { say: 'Now ethics. Acres, yields and dates given to USDA or an insurer must be true. False figures are fraud, with fines, lost benefits and prosecution.' },
      { say: 'Honest records also help the farmer. A record of what you really did is the only way to learn which hybrid, date or field actually paid.' },
      {
        check: {
          ask: 'A farm has two fields: 100 acres at 200 bushels and 20 acres at 100 bushels. Which is the farm average yield?',
          replies: ['Exactly 150 bushels per acre', 'About 183 bushels per acre', 'About 100 bushels per acre'],
          right: 1,
          why: 'Total bushels = 20,000 + 2,000 = 22,000 over 120 acres = 183. Plain averaging gives 150 and counts the small field as much as the large one.',
        },
      },
      {
        check: {
          ask: 'Luis was late planting a field and asks you to write an earlier date on the acreage report so there is no problem. What do you say?',
          replies: ['Write the earlier date, since nobody checks', 'Leave the date blank so nobody can argue', 'Report the true date and ask the agent how late planting is handled'],
          right: 2,
          why: 'A false date is a false statement on a federal or insurance form. The true date, reported on time, keeps the farm out of trouble, and the agent can explain what late planting means for coverage.',
        },
      },
      {
        note: {
          prompt: 'Write the five things you would record on every field in a year, in your own words, and which one you would most easily forget.',
          example: 'Field and crop, planting date and rate, products applied, harvest and yield, notes. I would forget the notes.',
        },
      },
      { pause: PAUSE },
      { say: 'To remember today: one honest line per field per year, weight averages by acres, and report true numbers on time.' },
    ],
    recap: [
      'Keep one record per field per year: crop and variety, planting date and rate, products, harvest and yield, notes.',
      'Certified applicators must keep restricted-use pesticide records, usually two years in the U.S.',
      'Farm average yield = total bushels ÷ total acres, never a plain average of field yields.',
      'False figures on a USDA or insurance form are fraud; true records also teach the farmer.',
    ],
    words: [
      { term: 'acreage report', means: 'a form listing the crops planted and their acres; FSA’s is the FSA-578' },
      { term: 'Farm Service Agency (FSA)', means: 'the USDA agency that runs farm programs and takes acreage reports' },
      { term: 'weighted average', means: 'an average in which larger fields count for more' },
      { term: 'restricted-use pesticide', means: 'a product only certified applicators may buy and apply' },
      { term: 'final planting date', means: 'the last day a crop can be planted and still get full insurance coverage' },
    ],
    homework: {
      deed: 'Set up a field record sheet and fill in a pretend farm',
      how: '1. Open a spreadsheet and make columns for field, acres, crop, variety, planting date, seeding rate, products applied, harvest date, yield per acre and notes. 2. Fill in three pretend fields using the lesson’s example (90, 60 and 40 acres). 3. Add a formula for the acre-weighted farm average and check it gives about 191.6. 4. Find your local FSA office on the USDA site and note its phone number. Save the sheet.',
      link: 'https://www.fsa.usda.gov/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'crop201-12',
    title: 'Harvest delivery, scale tickets and bin safety',
    minutes: 14,
    goals: [
      'Read a scale ticket and work out what a load pays',
      'Explain how basis and discounts change the price',
      'List the rules that keep people alive around grain bins',
    ],
    steps: [
      {
        say: 'It is October. A farmer, Joan, hauls her first corn to the elevator and wants you to check the ticket. We follow one load, from field to pay.',
        board: {
          title: 'CROP 201 · Lesson 12: Delivery and safety',
          lines: [
            'The scale ticket: gross, tare, net',
            'Moisture, shrink and discounts',
            'Price = futures + basis, less discounts',
            'Bin safety comes first',
          ],
        },
      },
      { say: 'At the elevator the truck is weighed full, then empty. The difference is the weight of the grain. That is the heart of the ticket.' },
      {
        say: 'A probe takes a sample, and the grain is tested for moisture, test weight and damage. Those numbers decide shrink and discounts.',
        board: {
          title: 'A scale ticket, step by step',
          lines: [
            'Gross: truck and grain. Tare: empty truck.',
            'Net = gross − tare, in pounds',
            'Moisture, test weight and damage from the sample',
            'Shrink for moisture above 15%',
            'Bushels = net pounds after shrink ÷ 56',
          ],
        },
      },
      { say: 'Say Joan’s truck weighs 78,000 pounds full and 28,000 empty. The net is 50,000 pounds. Her sample reads 17.5% moisture.' },
      { say: 'The elevator’s shrink factor is 1.3% a point over 15%. She is 2.5 points over, so the shrink is 3.25% of the weight.' },
      {
        solve: {
          title: 'Bushels on the ticket',
          prompt: 'Net weight is 50,000 lb at 17.5% moisture. Shrink is 1.3% for each point over 15%. Corn is 56 lb a bushel. How many bushels will the elevator pay for? Round to one decimal.',
          answer: 863.8,
          tolerance: 0.5,
          unit: 'bushels',
          hints: [
            'Shrink = 2.5 points × 1.3% = 3.25%. Take that off the 50,000 pounds.',
            '50,000 × (1 − 0.0325) = 48,375 pounds. Divide by 56.',
          ],
          solution: 'Shrink = 2.5 × 1.3% = 3.25%. 50,000 × 0.9675 = 48,375 lb. 48,375 ÷ 56 = 863.8 bushels.',
          after: 'Notice that she is paid on 863.8 bushels, not the 892.9 that 50,000 pounds would make.',
        },
      },
      {
        say: 'Now the price. Elevators quote a cash price built from the futures price plus the basis, their local adjustment. Discounts come off after.',
        board: {
          title: 'How the price is built',
          lines: [
            'Futures price: set on an exchange, same for everyone',
            'Basis: local adjustment for freight, supply, storage',
            'Cash price = futures + basis (basis is often negative)',
            'Discounts: drying, damage, low test weight',
            'Pay = bushels × (cash price − discounts)',
          ],
        },
      },
      {
        solve: {
          title: 'What the load pays',
          prompt: 'An example: the cash price is $4.20 a bushel. The elevator charges a drying discount of $0.04 per point over 15%, per bushel, and the load is 2.5 points over. Using the 863.8 bushels you found, what does the load pay? Round to the nearest dollar.',
          answer: 3542,
          tolerance: 5,
          unit: 'dollars',
          hints: [
            'The drying discount is 2.5 × $0.04 = $0.10 a bushel. Take it off the price.',
            'The price is now $4.10. Multiply by 863.8 bushels.',
          ],
          solution: 'Drying discount = 2.5 × $0.04 = $0.10. Net price = $4.20 − $0.10 = $4.10. 863.8 × $4.10 = $3,541.6, about $3,542.',
          after: 'Drying at home costs money too. Compare the elevator’s discount with your own fuel cost before you choose.',
        },
      },
      { say: 'Ask for a copy of the ticket every time, and keep it. It is your proof of what was delivered, and it goes in the field record.' },
      { say: 'Check the ticket against your own sense. A load that looks dry but shows 20% moisture is worth a question, and a retest, before you sign.' },
      { say: 'Now the part that is not about money. Every year people die in grain bins. Grain flows like water and can bury a grown man in seconds.' },
      {
        say: 'Never walk on moving grain, and never enter a bin alone. Grain that has crusted over a hollow can give way beneath you.',
        board: {
          title: 'Bin and grain safety',
          lines: [
            'Never enter a bin while grain is moving. Lock out the auger.',
            'Never enter alone: a trained person outside, with a rope',
            'Never walk down grain or break a crust standing on it',
            'Wear a respirator for dust and mold; keep clear of augers',
            'Call for training. OSHA and extension publish the rules.',
          ],
        },
      },
      { say: 'Grain dust can burn and explode, and augers and PTO shafts catch loose sleeves. At harvest people are tired, and tired people take risks. Do not.' },
      {
        check: {
          ask: 'Grain stops flowing out of a bin, and Joan thinks it has a crust. She wants to climb in and break it with a pole. What should you tell her?',
          replies: ['Do not enter; shut off and lock out the unloading gear, and get trained help', 'Go in quickly while the grain is still', 'Go in but tie a rope to your belt'],
          right: 0,
          why: 'A crusted bin hides voids that can swallow a person, and entry is the most dangerous move. Shut off and lock out the auger, stay out, and call someone trained in rescue.',
        },
      },
      {
        check: {
          ask: 'Two elevators quote the same futures price. One shows a basis of −$0.20 and the other −$0.35. All else equal, which pays more?',
          replies: ['The one with −$0.20', 'The one with −$0.35', 'They pay the same'],
          right: 0,
          why: 'Cash price = futures + basis. A basis of −$0.20 takes less off the futures price than −$0.35, so it pays 15 cents a bushel more, before freight to get there.',
        },
      },
      {
        explain: {
          ask: 'In your own words: what are the steps from a full truck to the money in the bank, and why does moisture change the pay?',
          look: ['gross', 'tare', 'net', 'shrink', 'moisture', 'bushels', 'price'],
          model: 'The truck is weighed full and empty, the net comes from the difference, and a sample gives moisture. Shrink takes weight off for the water, the rest is divided into bushels, and the price after discounts is multiplied by the bushels.',
        },
      },
      { pause: PAUSE },
      { say: 'To remember today: read the ticket, price with basis and discounts, keep the paper, and never go into a bin alone.' },
    ],
    recap: [
      'Net weight = gross − tare. Shrink for moisture is taken off, then pounds are divided by 56 for bushels of corn.',
      'Cash price = futures + basis, less discounts for drying, damage and low test weight.',
      'Keep every scale ticket and put the load in the field record.',
      'Never enter a bin alone or with moving grain; lock out the auger and get trained help.',
    ],
    words: [
      { term: 'scale ticket', means: 'the receipt from the elevator showing weights, moisture and price' },
      { term: 'tare', means: 'the weight of the empty truck' },
      { term: 'basis', means: 'the local adjustment added to the futures price to get the cash price' },
      { term: 'futures price', means: 'a price set on an exchange for grain to be delivered later' },
      { term: 'engulfment', means: 'being buried in flowing grain, a leading cause of deaths in bins' },
      { term: 'lockout', means: 'switching off and locking equipment so it cannot start while someone is near' },
    ],
    homework: {
      deed: 'Write a ten-point grain bin safety checklist',
      how: '1. Read the OSHA grain handling page, or your state extension’s grain bin safety guide. 2. Write a checklist of ten points a farm worker should follow before and during work around bins and augers. 3. Add one line for what to do if someone is trapped (call for help, do not go in). 4. Find one real elevator’s moisture discount schedule online and note what it charges for 18% corn. Save both.',
      link: 'https://www.osha.gov/grain-handling',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'crop201-13',
    title: 'Your project: plan a crop plan for a real county',
    minutes: 13,
    goals: [
      'Define a project small enough to finish in four sittings',
      'Find the soils and the numbers for a 160-acre farm from free sources',
      'List your assumptions and what “done” means',
    ],
    steps: [
      {
        say: 'This unit is your own project. You will build a one-page crop plan for a 160-acre farm in your county, and you will keep it. Today you plan the plan.',
        board: {
          title: 'CROP 201 · Lesson 13: Plan the project',
          lines: [
            'The project: a crop plan for 160 acres in your county',
            'Four sittings: plan, build, check, finish',
            'It uses every skill from Units 1 to 3',
            'It works in any month, with free data',
          ],
        },
      },
      { say: 'Why this project? A crop plan is what an adviser or farm manager really makes each winter. It shows you can use the whole course, not just recite it.' },
      { say: 'It is also cheap and safe. All you need is a computer, a spreadsheet and free public data. You never touch a field you do not own.' },
      {
        say: 'Say the pretend farm has four fields of 40 acres each. You choose the county and the land, and you plan every field for the coming season.',
        board: {
          title: 'The plan has six parts',
          lines: [
            '1 Fields and soils · 2 Rotation: three years of crops',
            '3 Planting plan: dates, rates, depth, workload',
            '4 Seed order: bags and cost per acre',
            '5 Season replay: GDD from a real past year',
            '6 Yield, storage and a simple money check',
          ],
        },
      },
      { say: 'One more thing is not a section. It is a list of your assumptions and sources, kept at the foot of the page, so every number can be traced.' },
      {
        say: 'Where do the numbers come from? Free, public places: the USDA for soils and yields, your state extension for advice, a nearby station for weather.',
        board: {
          title: 'Where each number comes from',
          lines: [
            'Soils: Web Soil Survey (USDA)',
            'County yields: NASS Quick Stats (USDA)',
            'Dates, rates, depth: your state extension guide',
            'Hybrids: your state university variety trials',
            'Weather: a nearby station, one full past season',
          ],
        },
      },
      { say: 'In Web Soil Survey you draw a box on a map, called an area of interest. It then shows the soil types inside it, with names, drainage and more.' },
      { say: 'Pick land that you can look at, such as a stretch of farmland seen from a public road. If your county is not farm country, choose the nearest one.' },
      { say: 'Acres matter, so get comfortable with them. An acre is 43,560 square feet. A square 1,320 feet on a side is 40 acres.' },
      {
        solve: {
          title: 'How many acres is the field?',
          prompt: 'A field on the map measures 1,320 feet by 2,640 feet. An acre is 43,560 square feet. How many acres is it?',
          answer: 80,
          unit: 'acres',
          hints: [
            'First multiply the two sides to get square feet.',
            '1,320 × 2,640 = 3,484,800 square feet. Divide by 43,560.',
          ],
          solution: '1,320 × 2,640 = 3,484,800 square feet. 3,484,800 ÷ 43,560 = 80 acres.',
          after: 'So two of your 40-acre squares, side by side, make this field.',
        },
      },
      { say: 'Now assumptions. Every number you cannot look up is an assumption, such as your price or your yield goal. Write each down with a reason.' },
      {
        say: 'Last is the time. Four sittings of about 30 minutes each is plenty, if you stay inside this plan and do not wander.',
        board: {
          title: 'Your four sittings',
          lines: [
            'Lesson 13: choose the land, soils, outline, sources',
            'Lesson 14: rotation, planting plan, seed order, replay',
            'Lesson 15: yield, storage, money, and a reviewer',
            'Lesson 16: one clean page, a talk, a résumé line',
          ],
        },
      },
      {
        say: 'Decide now what done means, so that you know when to stop. Without that, a project drifts on forever.',
        board: {
          title: 'What “done” means',
          lines: [
            'One page, plus a spreadsheet behind it',
            'Every number has a source or a marked assumption',
            'The sums have been checked a second way',
            'One real person has read it and commented',
            'You can explain it in three minutes',
          ],
        },
      },
      {
        check: {
          ask: 'Your plan says “county corn yield is 190 bushels per acre” with no source. What is the best fix?',
          replies: ['Leave it, since it sounds right', 'Raise it to 200 to be safe', 'Look the figure up in NASS Quick Stats and cite it'],
          right: 2,
          why: 'A number with no source cannot be trusted or checked. Quick Stats gives real county yields by year. If you must guess, mark it as an assumption and say why.',
        },
      },
      {
        check: {
          ask: 'A friend wants to plan 2,000 acres of five crops in your first sitting. What is the best advice?',
          replies: ['Go ahead, bigger is more impressive', 'Shrink the project to 160 acres and two crops, and finish it', 'Skip the planning and start building'],
          right: 1,
          why: 'A small finished project beats a large abandoned one. Four 40-acre fields and two crops cover every skill in the course, and can be done properly in four sittings.',
        },
      },
      {
        note: {
          prompt: 'Write one sentence saying what your plan is for, and one saying what will show it is done.',
          example: 'A crop plan for four 40-acre fields in Story County. It is done when it fits one page, every number has a source and a reviewer has read it.',
        },
      },
      { pause: PAUSE },
      { say: 'To remember today: keep it small, use free sources, write assumptions down, and decide what done means before you start.' },
    ],
    recap: [
      'The project is a one-page crop plan for four 40-acre fields in your county, built in four sittings.',
      'It has six parts and a list of assumptions and sources: soils, rotation, planting, seed, season replay and yield with money.',
      'Free sources supply the numbers: Web Soil Survey, NASS Quick Stats, your state extension and a nearby weather station.',
      'Decide at the start what done means: a page, sourced numbers, checked sums, a reviewer and a short talk.',
    ],
    words: [
      { term: 'area of interest', means: 'the box you draw on a Web Soil Survey map to get the soils inside it' },
      { term: 'map unit', means: 'a soil type shown on a soil map, with its own name and traits' },
      { term: 'assumption', means: 'a number you could not look up and chose, with your reason written down' },
      { term: 'Quick Stats', means: 'the USDA’s free database of yields and acres by crop, county and year' },
      { term: 'scope', means: 'how much a project includes, which should be small enough to finish' },
    ],
    homework: {
      deed: 'Choose your county and farm, and write the plan’s outline',
      how: '1. Choose a county near you, and find farmland there you can look at from a public road or on a map. 2. In Web Soil Survey, draw an area of interest of about 160 acres and write down the three biggest soil types and their drainage class. 3. Sketch four 40-acre fields and give each a name. 4. Write the plan’s six headings, your assumptions list so far, and your sentence for what done means. Keep it as a page or a document.',
      link: 'https://websoilsurvey.nrcs.usda.gov/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'crop201-14',
    title: 'Your project: build the rotation, planting plan and replay',
    minutes: 14,
    goals: [
      'Lay out a three-year rotation for four fields',
      'Build a spreadsheet that works out growing degree days',
      'Turn dates, rates and seed counts into a workable calendar',
    ],
    steps: [
      {
        say: 'Now you build. Today you do parts two to five of the plan: rotation, planting plan, seed order and a replay of a real past season.',
        board: {
          title: 'CROP 201 · Lesson 14: Build the plan',
          lines: [
            'Rotation table for four fields, three years',
            'Planting window, rate, depth and workload',
            'Seed order: bags and cost per acre',
            'Season replay: GDD from a real year',
          ],
        },
      },
      { say: 'Start with the rotation, because everything else follows from what each field grows. Use the rules you already know: alternate, and mind the limits.' },
      {
        say: 'With four fields of 40 acres you can split two and two, so the acres of each crop stay level. Write it as a table, one row for each field.',
        board: {
          title: 'A rotation table (example)',
          lines: [
            'Field     Last year   Year 1    Year 2    Year 3',
            'North 40  soybeans    corn      soybeans  corn',
            'East 40   corn        soybeans  corn      soybeans',
            'South 40  soybeans    corn      soybeans  corn',
            'West 40   corn        soybeans  corn      soybeans',
          ],
        },
      },
      { say: 'Beside the table, total the acres of each crop for each year, and the nitrogen that corn needs, using your state’s rate and its soybean credit.' },
      { say: 'Next the planting plan. Take the window, rate and depth from your state extension guide, and write the soil temperature you would wait for.' },
      {
        say: 'Then check the workload. Planting is a race against the calendar, so ask how many days the job takes, and how many days you will really get.',
        board: {
          title: 'Planting workload',
          lines: [
            'Acres per day = acres per hour × hours per day',
            'Days needed = acres ÷ acres per day, rounded up',
            'Not every day is fit: wet days do not count',
            'If good days are 6 in 10, divide days needed by 0.6',
          ],
        },
      },
      {
        solve: {
          title: 'How many planting days?',
          prompt: 'The planter covers 6 acres an hour, and a planting day is 8 hours. How many days does it take to plant all 160 acres? Round up to a whole day.',
          answer: 4,
          unit: 'days',
          hints: [
            'Acres per day = 6 × 8.',
            'That is 48 acres a day. Divide 160 by 48 and round up.',
          ],
          solution: '6 × 8 = 48 acres a day. 160 ÷ 48 = 3.33, so 4 days, since a fraction of a day still takes a day.',
          after: 'And if only 6 days in 10 are fit to plant, those 4 days stretch to about a week on the calendar.',
        },
      },
      { say: 'Now the seed order. You know how: acres times rate, divided by the bag, rounded up, and cost per acre at an example price stated as an assumption.' },
      { say: 'Be honest about the germination figure. If you do not have a tag, say you assumed 95% and divide your target stand by it.' },
      {
        say: 'The season replay is the cleverest part. You take a real past year’s daily highs and lows near your county, and work out the GDD you would have had.',
        board: {
          title: 'GDD in a spreadsheet',
          lines: [
            'Columns: date, high (B), low (C), GDD (D), total (E)',
            'D2: =(MAX(MIN(B2,86),50)+MAX(C2,50))/2-50',
            'E2: =D2        E3: =E2+D3  (copy it down)',
            'Start the rows at the planting date',
            'Find the row where E passes 1,350: that is silking',
          ],
        },
      },
      {
        solve: {
          title: 'Read the formula',
          prompt: 'In your sheet, a day has a high of 91 in cell B2 and a low of 47 in C2. The formula is (MAX(MIN(B2,86),50)+MAX(C2,50))/2−50. What GDD does it give?',
          answer: 18,
          unit: 'GDD',
          hints: [
            'MIN(91,86) is 86, and MAX of that and 50 is 86. MAX(47,50) is 50.',
            'Now (86 + 50) ÷ 2 − 50.',
          ],
          solution: 'The high is capped at 86 and the low raised to 50. (86 + 50) ÷ 2 = 68. 68 − 50 = 18 GDD.',
          after: 'If your sheet gives 19 for that day, you forgot a cap or a floor. That is the bug to look for.',
        },
      },
      { say: 'Replay a year that looked ordinary, then, if you like, a hot one. Note when your hybrid would have silked, and whether it fell in a hot, dry spell.' },
      { say: 'That is a real finding. If silking falls in the hottest week of a normal year, a second, earlier hybrid is a sound way to spread the risk.' },
      {
        check: {
          ask: 'Your replay shows the hybrid reaching 1,350 GDD in the last week of July in a hot year. What does that tell you?',
          replies: ['Silking would fall in a risky hot spell, so an earlier hybrid for some acres may help', 'Nothing; silking date does not matter', 'The sheet must be wrong, so delete it'],
          right: 0,
          why: 'Silking in a heat wave is exactly the stress you learned about. The replay shows when it would happen, so you can spread the risk across hybrids or planting dates.',
        },
      },
      {
        check: {
          ask: 'The planter covers 48 acres a day. Only 6 days in 10 are fit to plant. About how long on the calendar to plant 160 acres?',
          replies: ['About 4 days', 'About 3 days', 'About 10 days', 'About 7 days'],
          right: 3,
          why: 'The work is 160 ÷ 48 = 3.3, so 4 working days. If only 6 in 10 days are fit, 4 ÷ 0.6 = about 6.7, or 7 days on the calendar. Plan for the calendar, not for the work alone.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how do the rotation, the planting plan, the seed order and the replay fit together in one plan?',
          look: ['rotation', 'rate', 'seed', 'GDD', 'silking', 'acres'],
          model: 'The rotation decides which crop goes on each field, which sets acres, nitrogen and seed. The planting plan turns them into dates and workload, the seed order into bags and cost, and the replay tests whether the dates and hybrids suit a real season.',
        },
      },
      { pause: PAUSE },
      { say: 'To remember today: rotation first, then dates and workload, then seed, then test it against a real season.' },
    ],
    recap: [
      'Build the rotation table first: with four 40-acre fields, split two and two so acres stay level each year.',
      'Planting days = acres ÷ (acres per hour × hours per day), rounded up, and stretched by the share of fit days.',
      'Seed order = acres × rate ÷ germination ÷ bag size, rounded up; state your price and germination as assumptions.',
      'A GDD replay from a real year shows when a hybrid would silk and whether that lands in a hot spell.',
    ],
    words: [
      { term: 'rotation table', means: 'a grid showing what each field grows in each year' },
      { term: 'workload', means: 'how many days of work a job takes against the days you really get' },
      { term: 'season replay', means: 'working out a past year’s GDD to test a plan against real weather' },
      { term: 'fit day', means: 'a day dry enough to work the soil or plant' },
      { term: 'spreadsheet formula', means: 'a rule in a cell that works out a value from other cells' },
    ],
    homework: {
      deed: 'Build the rotation, planting plan, seed order and GDD replay',
      how: '1. In a spreadsheet, make the rotation table for your four fields and total the acres and nitrogen for each of three years. 2. Write your planting window, rate and depth from your state extension guide, then work out the planting days for 160 acres at a planter speed you assume. 3. Work out the seed order and cost per acre, marking your price as an assumption. 4. Get one past season of daily highs and lows from a station near your county (the National Weather Service’s climate pages or your state climatologist’s site have them), build the GDD columns with the lesson’s formula, and find the silking date. Save the sheet.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'crop201-15',
    title: 'Your project: check it, stress it and improve it',
    minutes: 13,
    goals: [
      'Find the errors in a plan by checking every sum a second way',
      'Stress-test a plan against a bad year and a storage limit',
      'Get a real person to review it and use the comments',
    ],
    steps: [
      {
        say: 'A plan is not done when it is written. It is done when it is tested. Today you check your numbers, stress them, and ask a real person to read it.',
        board: {
          title: 'CROP 201 · Lesson 15: Check and improve',
          lines: [
            'Check every sum a second way',
            'Stress it: a bad year, a full bin',
            'A real person reads it',
            'Fix, then note what you changed',
          ],
        },
      },
      { say: 'Checking is a skill, not a mood. You do not reread and hope. You redo each calculation by a different route, and see if the answers agree.' },
      { say: 'Pros do this because slips are normal. A typo in a seed count or a missed cap costs real money, so checking is part of the work, not a sign of doubt.' },
      {
        say: 'Estimate roughly in your head, or work it backward. If the exact answer and the rough one are far apart, one of them is wrong.',
        board: {
          title: 'Ways to check a number',
          lines: [
            'Round and estimate: does it land near the answer?',
            'Work it backward from the result',
            'Compare with a source: county yields, extension rates',
            'Ask: is the unit right? acres, bushels, pounds?',
            'Look for the usual slips: caps, floors, rounding',
          ],
        },
      },
      {
        lab: {
          title: 'Auditing a crop plan',
          at: 0,
          intro: 'Come to the demonstration table. I have a student’s plan with four planted errors. Find them as an adviser would, with a second route for each sum.',
          steps: [
            {
              do: 'Check the seed count',
              see: 'The plan says 34,000 seeds an acre of corn, from a 34,000 stand goal, with 90% germination. It never divided by 0.90. The bag count is about 10% short.',
            },
            {
              do: 'Check the GDD total',
              see: 'The sheet’s total starts on January 1, not on the planting date. It reaches 1,350 GDD a week or two too early for silking.',
            },
            {
              do: 'Check the farm average yield',
              see: 'The plan averages three fields’ yields as plain numbers: 210, 185 and 160, giving 185. The fields are 90, 60 and 40 acres.',
            },
            {
              do: 'Check the nitrogen',
              see: 'Corn after corn is given the same rate as corn after soybeans. It needed the higher rate.',
            },
            {
              do: 'Rank the errors',
              ask: 'Which of these four errors most threatens the plan’s main promise, a corn crop that silks on time?',
              replies: ['The unweighted farm average yield', 'The GDD total starting on January 1', 'The germination figure left out', 'The nitrogen rate for corn after corn'],
              right: 1,
              why: 'The GDD total is the one that moves the silking date, and that stage decides yield. The others cost money or bags, but a wrong silking date can send a whole plan the wrong way.',
            },
          ],
          record: 'In your own words: for each of the four errors, what second route would have caught it?',
          after: 'Every one of those slips is in your own course notes. Checking by a second route is how you find them.',
        },
      },
      { say: 'Now stress it. A plan that works only in a good year is a hope. Ask what happens in a bad year, and whether you can still pay for it.' },
      {
        solve: {
          title: 'A bad year at silking',
          prompt: 'Your plan has 80 acres of corn at 190 bushels per acre. Drought at silking cuts yield by 25%. How many bushels does the corn make?',
          answer: 11400,
          unit: 'bushels',
          hints: [
            'The normal crop is 80 × 190.',
            'That is 15,200 bushels. Keep 75% of it.',
          ],
          solution: '80 × 190 = 15,200 bushels. A 25% cut leaves 75%: 15,200 × 0.75 = 11,400 bushels.',
          after: 'Now you know the downside. In a real farm that number tells you how much insurance or cash reserve is wise.',
        },
      },
      { say: 'Then storage. Say the farm has a bin that holds 9,000 bushels. Compare it with the normal crop, and with the bad one.' },
      {
        solve: {
          title: 'Bushels with nowhere to go',
          prompt: 'In a normal year the corn makes 15,200 bushels, and the farm’s bin holds 9,000. How many bushels must be sold at harvest or put in rented storage?',
          answer: 6200,
          unit: 'bushels',
          hints: [
            'Take the bin’s size away from the crop.',
            '15,200 − 9,000.',
          ],
          solution: '15,200 − 9,000 = 6,200 bushels. In a bad year, 11,400 − 9,000 leaves only 2,400.',
          after: 'The same bin is too small in a good year and about right in a bad one. A plan should say which it is planning for.',
        },
      },
      {
        say: 'Add a simple money check. Yield times price, minus costs per acre, gives a margin. Use clear example prices, and mark every one as an assumption.',
        board: {
          title: 'A simple money check',
          lines: [
            'Income per acre = yield × price per bushel',
            'Costs per acre: seed, fertilizer, chemicals, fuel, drying',
            'Margin = income − costs',
            'Rerun it with a yield 20% lower and a price 10% lower',
            'Label every price as an assumption',
          ],
        },
      },
      {
        say: 'The strongest check is a person. Send your plan to your county extension office, a teacher, or someone who farms, and ask two specific questions.',
        board: {
          title: 'Asking a reviewer well',
          lines: [
            'Send the one-page plan, not a pile of files',
            'Ask two specific questions, not “what do you think?”',
            'Say it is a student project and say what you need by when',
            'Thank them, and tell them what you changed',
          ],
        },
      },
      { say: 'Ask specific questions, such as: Are my planting dates right for this county? Is my yield goal reasonable? Specific questions get useful answers.' },
      { say: 'When comments come back, do not argue. Thank them, fix what is wrong, and note on the plan what you changed and why. That is how professionals work.' },
      {
        check: {
          ask: 'A reviewer says your corn yield goal of 260 bushels is far above the county’s recent yields. What is the best response?',
          replies: ['Keep it, since a high goal looks ambitious', 'Delete the yield goal entirely', 'Check the county figures, and either lower the goal or explain why yours is higher'],
          right: 2,
          why: 'A goal far above real county yields needs a reason. Look up the numbers, then adjust or justify. Hiding the figure removes the information a farm plan exists to give.',
        },
      },
      {
        check: {
          ask: 'You estimate 80 acres of corn at 34,000 seeds per acre needs about 34 bags of 80,000. The sheet says 68. What should you do first?',
          replies: ['Recheck the acres: the sheet may have counted all 160 acres as corn, not 80', 'Trust the sheet, since a computer made it', 'Round both to 100 and move on'],
          right: 0,
          why: 'A gap between your estimate and the sheet means an input differs. 160 acres at 34,000 gives 68 bags exactly, so the sheet may use the wrong acres. Find the cause before changing anything.',
        },
      },
      {
        note: {
          prompt: 'Write the two questions you will ask your reviewer, and who you will ask.',
          example: 'To the county extension office: Are my planting dates right for this county? Is a 190-bushel corn goal reasonable?',
        },
      },
      { pause: PAUSE },
      { say: 'To remember today: check by a second route, test the bad year and the bin, and ask a real person two real questions.' },
      { say: 'In the last lesson you finish the plan, show it, and name it on a résumé.' },
    ],
    recap: [
      'Check each sum by a second route: round and estimate, work backward, compare with a source, and check the units.',
      'Stress the plan with a bad year and a storage limit, and write down what each shows.',
      'A simple money check is income − costs per acre, rerun with lower yield and lower price, all prices marked as assumptions.',
      'Ask a real reviewer two specific questions, then fix and record what you changed.',
    ],
    words: [
      { term: 'stress test', means: 'running a plan against a bad case to see if it still holds up' },
      { term: 'margin', means: 'income minus costs, per acre or for the farm' },
      { term: 'second route', means: 'a different way of working a number out, used to check the first' },
      { term: 'reviewer', means: 'a person who reads your work and points out what is wrong or unclear' },
      { term: 'extension office', means: 'a university service in each county that advises farmers for free' },
    ],
    homework: {
      deed: 'Check your plan, stress it, and send it to a real reviewer',
      how: '1. Redo every sum in your plan by a second route and write down each place the two disagreed. 2. Work out the corn crop in a normal year and a year with a 25% cut, and compare each with your bin size, or an assumed one. 3. Do the simple money check with your example prices, then again with 20% less yield. 4. Send the plan to your county extension office, a teacher or someone who farms, with two specific questions. Keep the email.',
      link: 'https://quickstats.nass.usda.gov/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'crop201-16',
    title: 'Your project: finish it, show it and use it',
    minutes: 13,
    goals: [
      'Put the plan on one clean page with its sources',
      'Present it in three minutes to someone who farms or hires',
      'Name the project on a résumé and say what to learn next',
    ],
    steps: [
      {
        say: 'You have built, checked and improved it. Today you finish it, show it, and put it to work for you. A project nobody sees does little good.',
        board: {
          title: 'CROP 201 · Lesson 16: Finish and show it',
          lines: [
            'One clean page, with sources',
            'A three-minute talk',
            'A résumé line and a portfolio folder',
            'What to learn next',
          ],
        },
      },
      { say: 'Start with the page. Readers skim, so put the answer first. A farmer wants to see the plan in ten seconds, and the reasons after that.' },
      {
        say: 'Fit it on one page. Put a title and the farm at the top, the rotation table in the middle, and the key numbers in a short box. Sources go at the foot.',
        board: {
          title: 'The one-page plan',
          lines: [
            'Top: title, county, acres, date, your name',
            'Middle: rotation table and planting dates',
            'Box: seed bags, yield, bushels to store, margin',
            'Side: the replay chart of GDD and silking date',
            'Foot: assumptions, sources and what the reviewer changed',
          ],
        },
      },
      { say: 'A chart helps. A line of GDD rising through the season, with a mark where silking falls, shows in a glance what a paragraph would take to explain.' },
      { say: 'Label the plan clearly as a student project. Do not present it as advice for a real farm, because you have not walked its fields or held a license.' },
      {
        say: 'Now the talk. Three minutes is enough to be clear. Say what the farm is, what you decided, what the replay showed, and what you would do next.',
        board: {
          title: 'A three-minute talk',
          lines: [
            '30 seconds: the farm, its soils and the goal',
            '60 seconds: rotation, planting plan and seed order',
            '60 seconds: the replay, the bad year and the bin',
            '30 seconds: what a reviewer changed, and what is next',
          ],
        },
      },
      { say: 'Practice it out loud once, with a timer. Most people talk too long and read their slides. Look at the person, and use the page as a prompt.' },
      { say: 'Expect questions, and welcome them. “I assumed that, and here is why” is a strong answer. “I do not know, I will find out” is an honest one.' },
      {
        say: 'Next, how the project goes on a résumé. Start with a strong verb, say what you made, give numbers, and be honest that it was a class project.',
        board: {
          title: 'A résumé line, built',
          lines: [
            'Verb: Planned, Built, Analyzed, Calculated',
            'What: a three-year crop plan for 160 acres',
            'Numbers: acres, bags, bushels, years of weather data',
            'Honest label: class project',
            'Not: “learned a lot about crops”',
          ],
        },
      },
      {
        code: {
          title: 'Write the résumé line',
          kind: 'write',
          prompt: 'Write one résumé bullet about your crop plan. Start with an action verb such as Planned or Built, include at least two numbers, say it was a class project, and leave out I, me and my.',
          starter: 'Did a project about crops for school and learned a lot.',
          tests: [
            { name: 'Between 18 and 40 words', words: [18, 40] },
            { name: 'One or two sentences', sentences: [1, 2] },
            { name: 'Starts with an action verb', uses: '^\\s*(Planned|Built|Designed|Developed|Created|Wrote|Analyzed|Calculated|Modeled)\\b' },
            { name: 'Has at least two numbers', count: '\\d+', min: 2 },
            { name: 'Says it was a class project', uses: 'class project', flags: 'i' },
            { name: 'No I, me or my', lacks: '\\b(I|me|my)\\b', flags: 'i' },
          ],
          hints: [
            'Begin with Planned or Built, then say what you made: a crop plan for a 160-acre farm.',
            'Add numbers such as the acres and the years of weather data, and end with “class project”.',
          ],
          solution: 'Planned a 160-acre corn and soybean farm as a class project, using county soil maps and 10 years of weather data, and estimated 15,200 bushels against a 9,000-bushel bin.',
          review: 'A good bullet starts with a strong verb, names the thing made, gives real numbers from the plan, is honest that it was a class project, and says nothing vague like “learned a lot”.',
          after: 'That one line is what a hiring manager reads. The page behind it is what they will ask about.',
        },
      },
      { say: 'Interviews ask, “Tell me about a project.” Give four beats: the situation, your task, what you did, and the result, with one thing you would change.' },
      {
        say: 'Keep a folder with the page, the spreadsheet, the reviewer’s email and your talk notes. A portfolio is just proof, saved where you can find it.',
        board: {
          title: 'What to learn next',
          lines: [
            'CROP 202: soil fertility and nutrient plans',
            'CROP 301: scouting and pest management',
            'Real experience: a farm, co-op, elevator or seed dealer',
            'The Certified Crop Adviser program: check its rules',
            'Your county extension office: free, local and patient',
          ],
        },
      },
      {
        check: {
          ask: 'An interviewer asks about your crop plan. Which opening is strongest?',
          replies: ['“I planned four fields, found silking would hit a hot spell, and added an earlier hybrid.”', '“It was fine, I learned a lot.”', '“The teacher gave me a grade for it.”'],
          right: 0,
          why: 'A strong answer gives the situation, what you did and a result with a finding in it. Vague words and grades tell the interviewer nothing about what you can do.',
        },
      },
      {
        check: {
          ask: 'A friend wants to hand your plan to a real farmer as advice for next spring. What should you say?',
          replies: ['Yes, it is accurate enough to follow exactly', 'Yes, but change the label so it looks professional', 'It is a student plan, so a farmer should use a licensed adviser and his own fields’ data'],
          right: 2,
          why: 'A student plan rests on public data and assumptions, not a real farm’s records and fields. It can start a conversation, but real decisions need a qualified adviser. Honest labels protect everyone.',
        },
      },
      {
        explain: {
          ask: 'In your own words: what did you learn from this project that you could not have learned just by reading the lessons?',
          look: ['checked', 'assumption', 'source', 'replay', 'reviewer', 'plan'],
          model: 'Building the plan showed how the pieces depend on each other, and checking by a second route found slips I would have missed. The replay of a real season and a reviewer’s comments showed the plan’s weak spots.',
        },
      },
      { pause: PAUSE },
      { say: 'You finished a real project. To remember today: put the answer first, label it honestly, say it in three minutes, and keep the proof.' },
    ],
    recap: [
      'Put the plan on one page: the answer first, the rotation and key numbers in the middle, and sources at the foot.',
      'Label it a student project, not advice for a real farm.',
      'A résumé bullet starts with a verb, names what you made, uses real numbers and says it was a class project.',
      'Keep the page, sheet, reviewer’s email and talk notes as a portfolio, and plan what to learn next.',
    ],
    words: [
      { term: 'portfolio', means: 'a folder of your finished work that shows what you can do' },
      { term: 'résumé bullet', means: 'one short line on a résumé describing something you did' },
      { term: 'action verb', means: 'a strong first word such as Planned or Built that says what you did' },
      { term: 'Certified Crop Adviser', means: 'a professional credential for crop advisers, run through a national program with an exam' },
    ],
    homework: {
      deed: 'Finish the plan page, practice the talk and write your résumé line',
      how: '1. Put your plan on one page using the lesson’s layout, with sources at the foot and the words “student project” at the top. 2. Practice the three-minute talk out loud once with a timer, then give it to one person: a family member, a teacher or someone who farms. 3. Write your résumé bullet and save it with the page, the sheet and your reviewer’s email in one folder. 4. Write down two things from the list of next steps that you will do this year.',
    },
  },
];

export const EXAM = [
  {
    ask: 'At which corn stage does heat or drought do the most harm to the number of kernels set?',
    replies: ['VE, when the seedling emerges', 'V6, the sixth leaf', 'R1, when the silks emerge', 'R6, the black layer'],
    right: 2,
    why: 'At R1 each silk must catch pollen to make a kernel. Stress at silking dries the silks and cuts kernels set. By R6 the kernels are already made.',
  },
  {
    ask: 'A farmer plants winter wheat in fall. Why does it need the winter before it can head in spring?',
    replies: ['It needs the snow for water', 'It needs a cold period, vernalization, to trigger heading', 'It needs the dark to make sugar', 'It needs the frost to kill weeds'],
    right: 1,
    why: 'Winter wheat requires weeks of cold to switch from leafy growth to heading. Without vernalization it stays leafy.',
  },
  {
    ask: 'The soil is 44°F and a cold snap is forecast. A neighbor is already planting corn. What is the sensible choice?',
    replies: ['Plant now so as to be first', 'Plant deeper to get below the cold', 'Wait for soil near 50°F and warming', 'Switch to a higher seeding rate'],
    right: 2,
    why: 'Cold wet soil rots seed and chills it as it takes up water. Corn goes in when soil is about 50°F and rising. A deeper seed or more seed does not cure the cold.',
  },
  {
    ask: 'A day has a high of 84°F and a low of 58°F. How many corn growing degree days does it add?',
    replies: ['21', '26', '34', '71'],
    right: 0,
    why: '(84 + 58) ÷ 2 = 71, and 71 − 50 = 21. Neither number needs adjusting, since the high is under 86 and the low is over 50.',
  },
  {
    ask: 'You want 32,000 corn plants per acre and your seed germinates 80%. About how many seeds per acre must the planter drop?',
    replies: ['25,600', '32,000', '36,000', '40,000'],
    right: 3,
    why: 'Seeds needed = 32,000 ÷ 0.80 = 40,000. Multiplying by 0.80 would give 25,600 and leave the stand short.',
  },
  {
    ask: 'A farmer plants soybeans 4 inches deep to be safe, and the stand comes up thin and late. Why?',
    replies: ['The seeds froze', 'Soybeans must be planted on top of the soil', 'The seedlings spent their food reaching the surface and many never got there', 'The soybean seed was too small to germinate'],
    right: 2,
    why: 'A seed carries only a limited store of food. Planted too deep, it exhausts it before reaching light, so emergence is slow and weak. Soybeans go about 1 to 1.5 inches deep.',
  },
  {
    ask: 'After five years of corn after corn, a field has a rootworm problem. Which change gives the best help?',
    replies: ['Plant corn again, but a week later', 'Add more nitrogen to the corn', 'Apply lime to the field', 'Plant soybeans, a crop rootworm cannot feed on'],
    right: 3,
    why: 'Rootworm larvae need corn roots. A soybean year starves them, breaking the cycle. Nitrogen and lime do not affect the pest.',
  },
  {
    ask: 'A farmer wants a cover crop after soybeans that will take up leftover nitrogen and winter over. Which fits best?',
    replies: ['Cereal rye', 'Radishes, which winterkill', 'Soybeans again', 'Sweet corn'],
    right: 0,
    why: 'Cereal rye is winter hardy and takes up nitrate that could be lost over winter. Radish dies with hard frost, and soybeans and sweet corn are not cover crops here.',
  },
  {
    ask: 'In 1/1000 acre you find 30 ears, 14 rows per ear and 30 kernels per row. Using ears × rows × kernels ÷ 90, what is the yield?',
    replies: ['12,600 bu/acre', '90 bu/acre', '233 bu/acre', '140 bu/acre'],
    right: 3,
    why: '30 × 14 × 30 = 12,600, and 12,600 ÷ 90 = 140 bushels per acre. The number 12,600 is kernels, not bushels.',
  },
  {
    ask: 'A bin is 20 feet across, and the grain is 10 feet deep. Volume is about 3,142 cubic feet. About how many bushels at 1.244 cubic feet per bushel?',
    replies: ['About 253', 'About 2,526', 'About 3,909', 'About 31,420'],
    right: 1,
    why: '3,142 ÷ 1.244 = about 2,526 bushels. Always divide cubic feet by 1.244 to get bushels. Multiplying would give about 3,909, which is far too many.',
  },
  {
    ask: 'A day has a high of 91°F and a low of 47°F. Using the corn method, how many growing degree days does it add?',
    replies: ['19', '18', '22', '44'],
    right: 1,
    why: 'Cap the high at 86 and raise the low to 50: (86 + 50) ÷ 2 − 50 = 18. Without the cap and the floor the answer would be 19, which is the common slip.',
  },
  {
    ask: 'A hybrid silks at 1,350 GDD. The field has 700 and about 20 GDD a day are expected. About how long until silking?',
    replies: ['About 65 days', 'About 13 days', 'About 20 days', 'About 33 days'],
    right: 3,
    why: 'GDD still needed is 1,350 − 700 = 650. Divided by 20 a day, that is about 32 to 33 days. The other answers come from dividing the wrong number.',
  },
  {
    ask: 'You count 28, 30, 32 and 30 corn plants in 17.4 feet of 30-inch row at four spots. What is the stand per acre?',
    replies: ['30,000 plants per acre', '120,000 plants per acre', '3,000 plants per acre', '17,400 plants per acre'],
    right: 0,
    why: 'The average count is 30, and 17.4 feet of 30-inch row is 1/1000 acre, so multiply by 1,000. Adding the four counts instead would give 120, not a stand.',
  },
  {
    ask: 'Replanting costs $60 an acre. The extension table says it would add 10 bushels, and corn is $4.50 a bushel. What is the sensible decision?',
    replies: ['Replant at once; any thin stand should be redone', 'Skip it; a lower stand never loses yield', 'Do not replant; the $45 gain is less than the $60 cost', 'Replant, since new seed is cheaper than old'],
    right: 2,
    why: 'The gain is 10 × $4.50 = $45, and the cost is $60, so replanting would lose $15 an acre. A decision should rest on the numbers, not on the look of a thin stand.',
  },
  {
    ask: 'A farmer dries 10,000 bushels of corn from 25% moisture to 15%. About how many bushels are left?',
    replies: ['About 9,000', 'About 8,824', 'About 7,500', 'About 11,330'],
    right: 1,
    why: 'Dry matter stays the same: 10,000 × 75 ÷ 85 = about 8,824. Taking a flat 10% off gives 9,000, which ignores that the dry matter, not the total, is what stays.',
  },
  {
    ask: 'A truck of corn is sampled only from one scoop at the top and reads 17% moisture. Why is that a poor way to decide on drying?',
    replies: ['It will be too high, since the top is always wetter', 'The meter cannot read corn at the top of a load', 'Moisture is the same everywhere in a load', 'The top is often drier, so a few spots mixed give a fairer reading'],
    right: 3,
    why: 'A sample must stand for the whole load. The sun-warmed top often dries more than the middle, so several spots mixed together give a fair figure and keep wet grain from being binned.',
  },
  {
    ask: 'Why is winter wheat riskier after corn than after soybeans?',
    replies: ['Corn residue can carry head scab, and a late corn harvest leaves little time to sow', 'Corn leaves no residue at all', 'Corn uses all the nitrogen', 'Wheat cannot grow in a field that grew corn'],
    right: 0,
    why: 'Corn residue can carry the scab fungus, and corn comes off late. Soybeans come off early enough to sow wheat in its window. Wheat can follow corn, but it needs more care.',
  },
  {
    ask: 'Grain has stopped flowing from a bin, and a worker wants to step in and break up what he thinks is a crust. What is the right move?',
    replies: ['Step in quickly while the grain is still', 'Go in with a rope tied only to his own belt', 'Shut off and lock out the equipment, and call trained help', 'Break the crust with a pole while standing on it'],
    right: 2,
    why: 'A crust can hide a hollow, and grain can bury a person in seconds. Lock out the auger, stay out, and get someone trained in grain rescue. Nothing in the bin is worth a life.',
  },
  {
    ask: 'Two fields: 60 acres at 200 bushels per acre and 20 acres at 120. What is the farm’s average yield?',
    replies: ['160 bushels per acre', '200 bushels per acre', '120 bushels per acre', '180 bushels per acre'],
    right: 3,
    why: 'Total bushels are 12,000 + 2,400 = 14,400 over 80 acres, which is 180. A plain average of 200 and 120 gives 160, which counts the small field as much as the large one.',
  },
  {
    ask: 'A reviewer says your crop plan gives a corn yield of 200 bushels from one great year, with no source. What is the best improvement?',
    replies: ['Raise it to 220 to match the best year', 'Use several years of county yields from Quick Stats and cite them', 'Take the yield out so nobody can question it', 'Keep it, and say the plan is confident'],
    right: 1,
    why: 'One good year is not a typical yield. Several years of real county data, with the source named, gives a number others can check, and it is how a plan earns trust.',
  },
];
