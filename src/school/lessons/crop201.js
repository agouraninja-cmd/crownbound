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
];
