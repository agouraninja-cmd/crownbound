// BIO 304 — Ecology & Field Biology. Professor Bram Haverkamp, the Compass Room
// (the Hall of Natural Sciences). Populations: growth and sampling (exponential
// and logistic growth, quadrats, mark-recapture), species interactions and
// communities (competition, niches, predation, keystones, diversity),
// succession and ecosystem change (primary and secondary, energy flow), and
// designing a field study (hypotheses, controls, replication, sampling, the
// mean and its standard error). Its stations: 0 the demonstration table (the
// bean jar; the meadow quadrats), 2 the sample shelf (Marisol's pitfall trays;
// the soil cores). The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'bio304-1',
    title: 'Populations: growth and sampling',
    minutes: 14,
    goals: [
      'Describe how a population changes and how it can grow',
      'Use the logistic equation to find a population’s growth rate',
      'Estimate a population size with quadrats or mark-recapture',
    ],
    steps: [
      {
        say: 'Welcome back to the Compass Room. Today we count living things. Ecology starts with a simple question: how many are there, and which way is it going?',
        board: {
          title: 'BIO 304 · Lesson 1: Populations',
          lines: [
            'What a population is, and how it is arranged',
            'Growth: exponential, then logistic',
            'Sampling: quadrats',
            'Sampling: mark and recapture',
          ],
        },
      },
      { say: 'I counted salmon for years. A river does not hand you a number. You walk, you sample, and you estimate. How you estimate is what we learn today.' },
      {
        say: 'A population is all the individuals of one species in one area. Three things describe it: how many, how crowded, and how spread out.',
        board: {
          title: 'Describing a population',
          lines: [
            'Size N: how many individuals',
            'Density: individuals per unit area (or volume)',
            'Dispersion: clumped, uniform or random',
            '  clumped: near food or shelter. uniform: territories',
          ],
        },
      },
      {
        check: {
          ask: 'Nesting penguins each defend a patch around their nest, so each nest sits about the same distance from the next. That dispersion is…',
          replies: ['Clumped', 'Random', 'Uniform'],
          right: 2,
          why: 'Even spacing from competition for space is uniform. Clumped would be groups close together, like mussels on one good rock. Random is rare in nature.',
        },
      },
      {
        say: 'Four things change a population. Individuals arrive by birth or immigration and leave by death or emigration. That is the whole budget.',
        board: {
          title: 'The population budget',
          lines: [
            'ΔN = (births + immigrants) − (deaths + emigrants)',
            'Per-capita growth: r = (b − d) per individual per year',
            'Exponential growth: N grows by a factor λ each year',
            'N(t) = N₀ × λᵗ     e.g. 100 deer, λ = 1.1: 110, 121, 133',
          ],
        },
      },
      { say: 'If births beat deaths, growth compounds, just like interest. Deer at 10% growth a year add 10, then 11, then 12. That is exponential growth.' },
      { say: 'But it never lasts. Food runs short, space fills, disease spreads. Every real population meets limits.' },
      { say: 'The number of individuals an environment can support is its carrying capacity, K. Growth slows as a population nears it.' },
      {
        say: 'The logistic equation builds that in. Growth slows as N nears K, and stops at K. Watch the (1 − N/K) factor.',
        board: {
          title: 'Logistic growth',
          lines: [
            'dN/dt = r · N · (1 − N/K)',
            'r = per-capita growth rate when the population is tiny',
            'K = carrying capacity',
            'Example: N = 100, r = 0.5 per year, K = 1000',
            'dN/dt = 0.5 × 100 × (1 − 0.1) = 45 per year',
          ],
        },
      },
      { say: 'Growth is fastest at half of K: many breeders, plenty of room. At K, growth stops. Above K, it turns negative.' },
      {
        check: {
          ask: 'In the logistic model, what is the growth rate when N equals K?',
          replies: ['As fast as it can be', 'Zero', 'Equal to r', 'Negative'],
          right: 1,
          why: 'When N = K, the factor (1 − N/K) is zero, so growth is zero. The population has filled what its environment can support.',
        },
      },
      {
        solve: {
          title: 'Growth rate of a deer herd',
          prompt: 'A herd has N = 200 deer on a range with K = 1,000 and r = 0.5 per year. Use `dN/dt = r·N·(1 − N/K)`. How many deer does the herd add per year?',
          answer: 80,
          unit: 'deer per year',
          hints: [
            'First find 1 − N/K = 1 − 200/1000.',
            '(1 − 0.2) = 0.8. Then 0.5 × 200 × 0.8 = ?',
          ],
          solution: '1 − N/K = 1 − 200/1,000 = 0.8. dN/dt = 0.5 × 200 × 0.8 = 80 deer per year. At N = 100 the herd added 45, so it is growing faster now.',
          after: 'Eighty a year. Managers use this to set how many deer hunters may take without shrinking the herd.',
        },
      },
      { say: 'To use any of that you need N, and you rarely count everything. You sample: quadrats for things that stay put, mark-recapture for things that move.' },
      {
        say: 'A quadrat is a square of known area. Count what is inside several, average, and scale up. Plants, barnacles and mussels are good quadrat subjects.',
        board: {
          title: 'Quadrat sampling',
          lines: [
            'Count individuals in several 1 m² quadrats',
            'Mean count = density per m²',
            'Estimate N = density × total area',
            'Example: mean 5 per m², field of 400 m² → 2,000',
          ],
        },
      },
      {
        say: 'For moving animals, mark some, release them, then catch again. The share marked in the second catch tells you how big the whole population is.',
        board: {
          title: 'Mark and recapture (Lincoln-Petersen)',
          lines: [
            'M = marked first time   C = caught second time',
            'R = marked ones among those C',
            'Marked share: R / C  ≈  M / N',
            'N = M × C / R   e.g. 40 × 50 / 10 = 200',
          ],
        },
      },
      {
        lab: {
          title: 'Estimating a jar of beans',
          at: 0,
          intro: 'Come to the demonstration table. This jar holds a few hundred dried beans, and nobody has counted them. We will estimate it like a wildlife biologist.',
          steps: [
            {
              do: 'Scoop 40 beans and mark each with a dot of paint',
              see: 'You take a first scoop of 40 beans and dab each with a bit of paint. Then you pour them back into the jar and mix well.',
            },
            {
              do: 'Scoop 50 beans for the second catch',
              see: 'Your second scoop holds 50 beans. You count the painted ones among them: 8 marked.',
            },
            {
              do: 'Work out the estimate',
              ask: 'Use N = M × C / R, with M = 40, C = 50 and R = 8. What is the estimate?',
              replies: ['250 beans', '160 beans', '400 beans', '2,000 beans'],
              right: 0,
              why: '40 × 50 = 2,000, and 2,000 ÷ 8 = 250 beans. One in six or so of any scoop is marked, so the jar holds about 250 beans, and 40 marked beans are about 16% of it.',
            },
            {
              do: 'Empty the jar and count every bean',
              see: 'You count 238 beans. The estimate of 250 is off by 12, about 5%. A different scoop would give a different estimate. A sample always carries some chance error.',
            },
            {
              do: 'Think about the paint washing off',
              ask: 'Suppose half the paint dots rubbed off between scoops. How would the estimate change?',
              replies: ['It would be too low', 'It would be too high', 'No change'],
              right: 1,
              why: 'Fewer marks show up in the second catch, so R falls. With R smaller in the denominator, N comes out too big. Lost tags make you overestimate.',
            },
          ],
          record: 'In your own words: what must be true of a population for mark-recapture to work?',
          after: 'The population must stay about the same size, marks must last, and marked animals must be as easy to catch as unmarked ones.',
        },
      },
      {
        check: {
          ask: 'A wary old fish learns to avoid your net after being caught once. How does that bias a mark-recapture estimate?',
          replies: ['The estimate comes out too high', 'The estimate comes out too low', 'It does not matter'],
          right: 0,
          why: 'Marked fish are harder to recapture, so R is too small and N is overestimated. Equal catchability is one of the method’s assumptions.',
        },
      },
      {
        note: {
          prompt: 'In your own words: the difference between exponential and logistic growth, and what K is.',
          example: 'Exponential growth compounds with no limit. Logistic growth slows as the population nears carrying capacity K, the number the environment can support, and stops at K.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'A population is described by its size, density and dispersion. It changes by births, deaths, immigration and emigration.',
      'Growth is exponential without limits. The logistic equation dN/dt = rN(1 − N/K) slows it toward carrying capacity.',
      'Quadrats estimate N by density × area. Mark-recapture estimates N = M × C / R.',
      'Every sampling method has assumptions. When they fail, the estimate is biased, not just noisy.',
    ],
    words: [
      { term: 'population', means: 'all the individuals of one species living in one area' },
      { term: 'density', means: 'the number of individuals per unit of area or volume' },
      { term: 'carrying capacity', means: 'the number of individuals an environment can support over time; written K' },
      { term: 'exponential growth', means: 'growth that compounds, with a fixed percent added each time period' },
      { term: 'logistic growth', means: 'growth that slows as a population approaches its carrying capacity' },
      { term: 'quadrat', means: 'a square of known area used to count organisms and estimate density' },
      { term: 'mark-recapture', means: 'a method that estimates population size from the share of marked animals in a second catch' },
    ],
    homework: {
      deed: 'Estimate a population with mark and recapture',
      how: 'Fill a jar with dried beans, rice or buttons without counting them. Scoop some, mark them with a marker, return and mix. Scoop again and use N = M × C / R. Then count them all. Write down your estimate, the true count, and how far off you were.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'bio304-2',
    title: 'Species interactions and communities',
    minutes: 14,
    goals: [
      'Classify an interaction as competition, predation, mutualism, commensalism or parasitism',
      'Explain competitive exclusion, niches and keystone species',
      'Measure the diversity of a community with richness and Simpson’s index',
    ],
    steps: [
      {
        say: 'No species lives alone. Today it is who eats whom, who competes, who helps. Then we zoom out to the whole community living in one place.',
        board: {
          title: 'BIO 304 · Lesson 2: Interactions and communities',
          lines: [
            'Competition, predation, mutualism, and more',
            'Niches and competitive exclusion',
            'Keystone species',
            'Measuring diversity',
          ],
        },
      },
      { say: 'Bears haul salmon from the river into the forest. Nitrogen from the ocean ends up in the trees. One interaction links ocean, river and forest.' },
      {
        say: 'Ecologists sort interactions by who gains or loses. A plus means the species benefits, a minus means it is harmed, a zero means no effect.',
        board: {
          title: 'Types of interaction',
          lines: [
            'Competition (−, −): both lose from sharing a resource',
            'Predation, herbivory, parasitism (+, −): one gains, one loses',
            'Mutualism (+, +): both gain',
            'Commensalism (+, 0): one gains, the other is unaffected',
          ],
        },
      },
      { say: 'A parasite lives on or in a host and takes from it, rarely killing it fast. A predator kills and eats. A tick is a parasite. A hawk is a predator.' },
      { say: 'Start with competition. In the 1930s Georgii Gause grew two kinds of Paramecium, a single-celled organism, in one tube with a fixed food supply.' },
      { say: 'Grown alone, both thrived. Grown together, one species drove the other to extinction. That result is called competitive exclusion.' },
      {
        say: 'To see how species avoid exclusion, we need the niche: the conditions and resources a species uses. Joseph Connell tested it on barnacles.',
        board: {
          title: 'Niche: fundamental and realized',
          lines: [
            'Fundamental niche: where it could live with no rivals',
            'Realized niche: where it does live with rivals',
            'Barnacle Chthamalus: upper shore. Balanus: lower shore',
            'Remove Balanus, and Chthamalus spreads to the lower shore',
          ],
        },
      },
      { say: 'Chthamalus could live lower on the shore, but Balanus crowded it out there. Rivals shrank its realized niche below what it could use.' },
      { say: 'Species that live together often divide resources: resource partitioning. Birds feed in different parts of a tree, each in its own niche.' },
      {
        check: {
          ask: 'Two seed-eating finches live on one island. One eats big seeds and the other eats small ones. This pattern is an example of…',
          replies: ['Mutualism', 'Parasitism', 'Resource partitioning, which lets them coexist'],
          right: 2,
          why: 'Using different foods reduces competition, so both can persist. Neither helps the other, so it is not mutualism.',
        },
      },
      { say: 'Predators matter too. Hudson’s Bay Company fur records show lynx and snowshoe hares rising and falling together in cycles of about ten years.' },
      { say: 'Some species matter far more than their numbers. A keystone species has a large effect on its community relative to how common it is.' },
      { say: 'Robert Paine removed a sea star, Pisaster, from rocky shore plots in the 1960s. Mussels took over, and the shore’s variety of species dropped.' },
      { say: 'Sea otters are a similar case. Otters eat sea urchins, and urchins eat kelp. Without otters, urchins can graze a kelp forest down to bare rock.' },
      {
        say: 'Now the community: all the species living together in one place. We count how many kinds there are, and how evenly individuals are shared.',
        board: {
          title: 'Measuring diversity',
          lines: [
            'Richness: the number of species',
            'Evenness: how equal their abundances are',
            'Simpson’s diversity 1 − D, with D = Σ pᵢ²',
            '  pᵢ = share of individuals in species i',
            'Example 50, 30, 20: D = .25 + .09 + .04 = .38, 1 − D = 0.62',
          ],
        },
      },
      {
        lab: {
          title: 'Two trays of pitfall-trap insects',
          at: 2,
          intro: 'Come to the sample shelf. Marisol has two trays of pitfall-trap insects, a woodlot and a cornfield edge. Treat each kind as one species.',          steps: [
            {
              do: 'Count the woodlot tray',
              see: 'Marisol’s labels read: ants 20, ground beetles 15, earwigs 10, crickets 5. That is 50 insects of 4 kinds.',
            },
            {
              do: 'Count the cornfield tray',
              see: 'This tray reads: ants 46, ground beetles 2, earwigs 1, crickets 1. Also 50 insects of 4 kinds.',
            },
            {
              do: 'Compare the richness',
              ask: 'How do the two trays compare in richness, the number of kinds?',
              replies: ['The woodlot is richer', 'The cornfield is richer', 'They are equal, with 4 kinds each'],
              right: 2,
              why: 'Both hold 4 kinds, so richness is the same. But richness alone hides a big difference in how the individuals are shared out.',
            },
            {
              do: 'Work out Simpson’s 1 − D for each tray',
              see: 'Woodlot: .16 + .09 + .04 + .01 = .30, so 1 − D = 0.70. Cornfield: .8464 + .0016 + .0004 + .0004 = .8488, so 1 − D = 0.15.',
            },
            {
              do: 'Interpret the numbers',
              ask: 'Which tray is more diverse, and why?',
              replies: [
                'The cornfield, since ants are so abundant',
                'The woodlot, since its individuals are spread more evenly',
                'They are equal, since richness is equal',
              ],
              right: 1,
              why: 'The cornfield is dominated by one kind. The woodlot spreads its individuals more evenly, so two random insects are much more likely to be different kinds.',
            },
          ],
          record: 'In your own words: why can two communities with the same number of species differ in diversity?',
          after: 'Pitfall traps catch ground walkers and miss fliers. Even good numbers describe only the insects your method can catch.',
        },
      },
      {
        solve: {
          title: 'Diversity of a pond sample',
          prompt: 'A pond sample holds 5 kinds of insect. Shares of the individuals: 30%, 30%, 20%, 10%, 10%. Compute Simpson’s 1 − D, with D = Σ pᵢ². Give it as a decimal.',
          answer: 0.76,
          tolerance: 0.005,
          hints: [
            'Square each share as a decimal: 0.3² = 0.09, and so on.',
            'D = 0.09 + 0.09 + 0.04 + 0.01 + 0.01 = 0.24. Then 1 − D.',
          ],
          solution: 'D = 0.3² + 0.3² + 0.2² + 0.1² + 0.1² = 0.09 + 0.09 + 0.04 + 0.01 + 0.01 = 0.24. 1 − D = 0.76. It means two insects picked at random are different kinds 76% of the time.',
          after: 'A higher 1 − D means a more diverse community. Environmental consultants report numbers like this.',
        },
      },
      {
        check: {
          ask: 'A mycorrhizal fungus gets sugars from a tree’s roots. The tree gets more water and minerals through the fungus. That interaction is…',
          replies: ['Mutualism', 'Commensalism', 'Parasitism', 'Competition'],
          right: 0,
          why: 'Both gain, so it is mutualism (+, +). Most land plants depend on such fungi.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how does a keystone species differ from the most abundant species in a community?',
          look: ['keystone', 'effect', 'abundant', 'removed', 'community'],
          model: 'A keystone species has a much larger effect on the community than its numbers suggest. Remove it and the community changes a lot, as when taking away a sea star lets mussels take over. The most abundant species may matter far less.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Interactions are sorted by effect on each partner: competition (−, −), predation or parasitism (+, −), mutualism (+, +), commensalism (+, 0).',
      'Competitive exclusion removes the weaker competitor unless the species use different resources. Rivals shrink the realized niche.',
      'A keystone species affects its community far more than its numbers suggest.',
      'Diversity combines richness with evenness. Simpson’s 1 − D is the chance two random individuals are different species.',
    ],
    words: [
      { term: 'niche', means: 'the range of conditions and resources a species uses' },
      { term: 'competitive exclusion', means: 'the loss of a species from a place because a rival uses the same resource better' },
      { term: 'keystone species', means: 'a species with an outsized effect on its community compared to its abundance' },
      { term: 'mutualism', means: 'an interaction in which both species benefit' },
      { term: 'parasitism', means: 'an interaction in which one species lives on or in another and harms it' },
      { term: 'species richness', means: 'the number of species in a community' },
      { term: 'Simpson’s index', means: '1 − Σpᵢ², the chance that two randomly chosen individuals belong to different species' },
    ],
    homework: {
      deed: 'Survey the insects or plants of one small patch',
      how: 'Mark off a 1 m² patch of lawn or garden with string. For 15 minutes, count every kind of plant or insect you can tell apart and how many of each. Calculate richness and Simpson’s 1 − D with the formula from class. Say which kind dominates.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'bio304-3',
    title: 'Succession and ecosystem change',
    minutes: 14,
    goals: [
      'Distinguish primary from secondary succession and describe each',
      'Explain how disturbance shapes communities',
      'Calculate how much energy reaches higher trophic levels',
    ],
    steps: [
      {
        say: 'Communities are not fixed. Fire, flood and plow wipe the slate, and life comes back in a set order. Today: that order, and how ecosystems shift.',
        board: {
          title: 'BIO 304 · Lesson 3: Succession and change',
          lines: [
            'Disturbance, and succession after it',
            'Primary vs secondary succession',
            'Why one community replaces another',
            'Energy through the ecosystem',
          ],
        },
      },
      { say: 'I have walked burned forest the first spring after a fire. It looks dead, then it greens with fireweed. The recovery has a sequence.' },
      {
        say: 'A disturbance removes organisms or changes resources: fire, flood, storm, a plow. Succession is the change in the community that follows.',
        board: {
          title: 'Two kinds of succession',
          lines: [
            'Primary: starts on bare rock, sand or new land, with no soil',
            '  e.g. a glacier retreats, lava cools, a new island',
            'Secondary: starts where soil and seeds remain',
            '  e.g. an abandoned field, a burned forest',
          ],
        },
      },
      { say: 'Primary succession is slow, because there is no soil at first. Lichens and mosses colonize rock, die, and add organic matter. Soil builds up.' },
      { say: 'In Glacier Bay, Alaska, ice has retreated for about 250 years. Moss and small flowers came first, then alder, then spruce.' },
      {
        say: 'Secondary succession is faster, because soil and seeds remain. Here is the classic order on an abandoned farm field in the North Carolina Piedmont.',
        board: {
          title: 'An old field in the Piedmont',
          lines: [
            'Year 1: crabgrass and other weedy annuals',
            'Years 2–3: horseweed, then asters',
            'Years 5–10: broomsedge grass',
            'Years 10–30: pine seedlings, then a pine forest',
            'After 70+ years: oak and hickory under the pines',
          ],
        },
      },
      { say: 'Why does one group replace another? In 1977 Connell and Slatyer gave three ideas. Early species can help later ones, block them or be outlasted.' },
      { say: 'Facilitation: early species improve conditions, as alder adds nitrogen. Inhibition: they block newcomers. Tolerance: later species outlast them.' },
      {
        check: {
          ask: 'Pines cast shade, and pine seedlings cannot grow in it. Oak seedlings do fine in low light and slowly replace the pines. Which idea fits?',
          replies: ['Facilitation, since pines help oaks', 'Tolerance, since oaks do well in the conditions pines leave', 'Primary succession'],
          right: 1,
          why: 'Nothing here says pines make life easier for oaks. Oaks simply tolerate the shade that stops pine seedlings, so they take over. Old fields are secondary succession.',
        },
      },
      {
        lab: {
          title: 'Soil cores from sites of different ages',
          at: 2,
          intro: 'Come to the sample shelf. Marisol pulled three soil cores: bare ground, a field and an old forest. Soil tells the story of succession.',
          steps: [
            {
              do: 'Read the core from freshly bare ground',
              see: 'A thin crust of dark crumbs sits on pale gravel and sand. The dark layer is only about a centimeter deep. Marisol’s tag says: cleared 5 years ago.',
            },
            {
              do: 'Read the core from the old field',
              see: 'A dark brown layer about 5 cm deep sits over paler soil, with fine roots through it. The tag says: abandoned 30 years ago.',
            },
            {
              do: 'Read the core from the forest',
              see: 'Leaf litter, then 15 cm of dark crumbly soil rich in fine roots, over a reddish lower layer. The tag says: forest, 100+ years.',
            },
            {
              do: 'Explain the dark layer',
              ask: 'What mainly builds up the dark top layer as the site ages?',
              replies: ['Dissolved rock', 'Decaying plant and animal matter', 'Sand blown in by wind'],
              right: 1,
              why: 'The dark color comes from organic matter: dead roots, leaves and animals broken down by microbes. More years of life mean a thicker layer.',
            },
            {
              do: 'Predict what grows on the youngest core',
              ask: 'What kind of plants are best suited to the thin young soil?',
              replies: ['Large shade-tolerant trees', 'Small fast-growing weedy plants', 'None, since there is no soil'],
              right: 1,
              why: 'Young, thin soil suits small, fast, sun-loving plants. They make the first organic matter that later species build on.',
            },
          ],
          record: 'In your own words: how do plants change the soil that later plants will grow in?',
          after: 'Soil takes hundreds of years to build an inch, which is why losing topsoil is a loss that lasts.',
        },
      },
      { say: 'Early ecologists talked of a stable end point, a climax. Today we know disturbance keeps resetting patches, so a landscape is a shifting mosaic.' },
      { say: 'Disturbance can even raise diversity. The intermediate disturbance idea says it peaks when disturbance is neither too rare nor too frequent.' },
      {
        say: 'Now energy. Producers capture sunlight. Each step up the food chain passes on only about a tenth. Most is lost as heat in living.',
        board: {
          title: 'Energy up the food chain',
          lines: [
            'Producers → herbivores → predators → top predators',
            'About 10% passes to the next level (varies 5–20%)',
            'The rest is used for living and lost as heat',
            'Example: 10,000 kJ in grass → 1,000 kJ in mice',
            '  → 100 kJ in snakes',
          ],
        },
      },
      {
        solve: {
          title: 'Energy reaching a hawk',
          prompt: 'A meadow’s grass captures 20,000 kJ in a year. The food chain is grass → mouse → snake → hawk. About 10% passes up each step. How many kJ reach the hawk?',
          answer: 20,
          unit: 'kJ',
          hints: [
            'Each step multiplies by 0.1. How many steps are there?',
            'Three steps: grass → mouse, mouse → snake, snake → hawk. 20,000 × 0.1 × 0.1 × 0.1.',
          ],
          solution: 'Grass to mouse: 20,000 × 0.1 = 2,000 kJ. Mouse to snake: 200 kJ. Snake to hawk: 20 kJ. That is 20,000 × 0.1³ = 20 kJ.',
          after: 'One-thousandth of the energy. That is why food chains are short and top predators are rare.',
        },
      },
      { say: 'In the mid-1960s, scientists at Hubbard Brook, New Hampshire, cut every tree in one small watershed. Nitrate in its stream rose sharply.' },
      { say: 'Living roots and microbes had held nutrients in the forest. Remove the trees and the nutrients wash out. Ecosystems are tied together by cycles.' },
      { say: 'Fire suppression is another case. Ponderosa pine forests once burned in frequent light fires. A century of putting them out built fuel for huge fires.' },
      {
        check: {
          ask: 'Cheatgrass, an invader in western rangelands, dries early and burns easily. Burning favors more cheatgrass, so fires become more frequent. This is…',
          replies: ['A negative feedback that restores the native community', 'A positive feedback that shifts the ecosystem to a new state', 'Primary succession on bare rock'],
          right: 1,
          why: 'The invader makes fire more frequent, and fire favors the invader, which locks in the change. Native shrubs lose out. A feedback that amplifies a change is positive.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why is secondary succession faster than primary succession?',
          look: ['soil', 'seeds', 'organic', 'primary', 'secondary'],
          model: 'Secondary succession starts with soil, seeds and roots left behind. Primary succession starts with bare rock or sand, so soil must first be built by lichens, mosses and decay, which takes decades to centuries.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Succession is the sequence of communities after a disturbance. Primary starts without soil, secondary with soil and seeds in place.',
      'Early species can facilitate, inhibit or be tolerated by later ones. Disturbance keeps landscapes in a shifting mosaic.',
      'About 10% of energy passes up each trophic level, so food chains are short and top predators are rare.',
      'Ecosystems can shift when something changes: cut forests lose nutrients, and invaders can change fire and soil.',
    ],
    words: [
      { term: 'succession', means: 'the orderly change of a community over time after a disturbance' },
      { term: 'primary succession', means: 'succession that begins on bare ground with no soil' },
      { term: 'secondary succession', means: 'succession that begins where soil and seeds remain after a disturbance' },
      { term: 'pioneer species', means: 'the first species to colonize bare or disturbed ground' },
      { term: 'trophic level', means: 'a feeding level in a food chain: producers, herbivores, predators and so on' },
      { term: 'disturbance', means: 'an event, like a fire or flood, that removes organisms or changes resources' },
    ],
    homework: {
      deed: 'Find succession in a vacant lot or a cracked sidewalk',
      how: 'Find a spot where something has been disturbed: a vacant lot, a crack in pavement, or a trail edge. Photograph it and list the plants you see. Say which are the pioneers and guess whether it is primary or secondary succession. Return in two weeks and note what changed.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'bio304-4',
    title: 'Designing a field study',
    minutes: 14,
    goals: [
      'Turn a question into a testable hypothesis and prediction',
      'Design a study with controls, replication and random sampling',
      'Compute a mean and its standard error and read the result honestly',
    ],
    steps: [
      {
        say: 'Last lesson of the term, and the most useful one. How do you learn something true about nature? You plan the study before you walk outside.',
        board: {
          title: 'BIO 304 · Lesson 4: Designing a field study',
          lines: [
            'Question → hypothesis → prediction',
            'Controls, replication and random sampling',
            'Choosing a method',
            'Mean, standard error and honest conclusions',
          ],
        },
      },
      { say: 'Early in my career I counted fish for a whole season with no clear question. I had a pile of numbers and no idea what they meant. Do not do that.' },
      {
        say: 'Start with a narrow question. Then a hypothesis, a possible explanation. Then a prediction, what you would see if the hypothesis is right.',
        board: {
          title: 'From question to prediction',
          lines: [
            'Question: do bees visit flowers more in sun than in shade?',
            'Hypothesis: bees prefer warm, sunlit flowers',
            'Prediction: more bee visits per flower in sun',
            'A hypothesis must be able to be wrong',
          ],
        },
      },
      {
        say: 'Next, the type of study. Observational: measure what is already there. Experimental: change one thing and keep the rest the same.',
        board: {
          title: 'Observational vs experimental',
          lines: [
            'Observational: compare sunny and shady flowers as they are',
            '  can show a pattern, rarely a cause',
            'Experiment: shade some flowers, leave the rest',
            '  you set the factor, so a difference points to a cause',
          ],
        },
      },
      {
        say: 'A good design has four habits. Keep them in your notebook and run every study you read against them.',
        board: {
          title: 'Four habits of a sound design',
          lines: [
            'Control: a comparison group, treated the same but for one factor',
            'Replication: several independent units per treatment',
            'Randomization: chance decides which units get which treatment',
            'Same method everywhere: same time, tool and observer',
          ],
        },
      },
      { say: 'Replication trips people up most. Fifty plants in one plot are not fifty replicates. They are one plot, and anything odd about it is baked in.' },
      {
        check: {
          ask: 'To test fertilizer, you fertilize one field and leave another, then measure 50 plants in each. How many true replicates per treatment do you have?',
          replies: ['50', '100', 'One field each, so one'],
          right: 2,
          why: 'The treatment was applied to a field, so the field is the unit. Plants in one field share soil and weather. Using them as replicates is pseudoreplication. Use several fields per treatment.',
        },
      },
      {
        say: 'Choose a method that suits the organism. Match what you study to how it can be counted.',
        board: {
          title: 'Matching method to organism',
          lines: [
            'Quadrat: plants, barnacles, things that stay put',
            'Transect (a line you walk): changes along a gradient',
            'Point count: birds, listening and looking from a spot',
            'Pitfall trap: ground insects. Mark-recapture: mobile animals',
          ],
        },
      },
      { say: 'Before you go out, write a plan: where, when, how many samples. Marisol’s rule: record place, date, time and weather, every time.' },
      {
        lab: {
          title: 'Random quadrats in a meadow',
          at: 0,
          intro: 'Come to the demonstration table. This is a scale model of a 20 m by 20 m meadow with clover. We will sample it the right way, with random squares.',
          steps: [
            {
              do: 'Pick five quadrat spots with random numbers',
              see: 'You draw coordinates from a random number table, with no regard for where the clover looks thick. Five 1 m² squares are marked on the meadow.',
            },
            {
              do: 'Count the clover in each square',
              see: 'You count 4, 7, 5, 6 and 3 clover plants. The mean is 5 plants per square meter.',
            },
            {
              do: 'Scale up to the whole meadow',
              ask: 'The meadow is 400 m². About how many clover plants does it hold?',
              replies: ['About 2,000', 'About 20', 'About 400'],
              right: 0,
              why: 'Density × area = 5 per m² × 400 m² = 2,000. Always scale by the area the samples came from.',
            },
            {
              do: 'Now throw the square at the thickest patches',
              see: 'You choose five squares on the lushest clover. You count 12, 14, 11, 13 and 15. The mean is 13 per square meter.',
            },
            {
              do: 'Compare the two samples',
              ask: 'Why is the second estimate, about 5,200, wrong?',
              replies: [
                'The random spots were wrong',
                'Choosing good-looking spots biased it upward',
                'Counting twice is always worse',
              ],
              right: 1,
              why: 'Picking patches by eye favors the thick ones. Random placement gives every spot a fair chance, so the mean represents the whole meadow.',
            },
          ],
          record: 'In your own words: why must the spots for a quadrat be chosen by chance and not by eye?',
          after: 'Observers are human and drawn to the interesting spots. Randomization protects the study from our own habits.',
        },
      },
      {
        say: 'Now numbers. Standard deviation measures the spread of your data. Standard error measures how uncertain the sample mean is.',
        board: {
          title: 'Mean, SD and standard error',
          lines: [
            'Mean = sum ÷ n',
            'SD = √( Σ(x − mean)² ÷ (n − 1) )',
            'SE = SD ÷ √n',
            'Example: 20, 24, 22 → mean 22, SD 2, SE = 2/√3 = 1.15',
          ],
        },
      },
      { say: 'More samples shrink the standard error, but slowly. To halve the SE, you need four times as many samples. That is the price of precision.' },
      {
        solve: {
          title: 'Standard error of a sample',
          prompt: 'You count beetles in 5 pitfall traps: 12, 15, 11, 14 and 13. Find the mean, the sample SD (divide by n − 1), and then the standard error SE = SD ÷ √n. Give the SE to two decimals.',
          answer: 0.71,
          tolerance: 0.02,
          hints: [
            'Mean = 65 ÷ 5 = 13. The deviations are −1, 2, −2, 1 and 0. Square them and add.',
            'The squares sum to 10. Divide by n − 1 = 4 to get 2.5. SD = √2.5 = 1.58. Now divide by √5.',
          ],
          solution: 'Mean = 13. Squared deviations: 1 + 4 + 4 + 1 + 0 = 10. Variance = 10 ÷ 4 = 2.5, SD = 1.58. SE = 1.58 ÷ √5 = 1.58 ÷ 2.24 = 0.71.',
          after: 'Report it as 13 ± 0.7 beetles per trap (mean ± SE). Without the plus-minus, a number is just a guess.',
        },
      },
      { say: 'Comparing two groups? If the means differ by far more than their standard errors, chance alone is unlikely. A statistical test puts a number on it.' },
      { say: 'A p-value asks: if only chance were at work, how often would I see a gap this big? Small p: rarely. It never says how big or important the gap is.' },
      {
        check: {
          ask: 'Birds are more common in shady plots. A friend says shade causes more birds. Your study only compared existing plots. What is the fair statement?',
          replies: [
            'Shade attracts birds, since the pattern is clear',
            'Shade and bird numbers go together, but the study cannot say shade is the cause',
            'The pattern must be chance',
          ],
          right: 1,
          why: 'An observational comparison shows a pattern. Shaded plots may differ in moisture, insects or cover. To test the cause, you would shade some plots and leave others alone.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why is an experiment with replicated treatments stronger than a one-time comparison of two sites?',
          look: ['replicate', 'control', 'random', 'cause', 'chance'],
          model: 'With several replicated, randomly assigned units, a difference between treatments is unlikely to be chance or a quirk of one site. A single comparison of two sites cannot separate the factor from everything else that differs.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'A study begins with a narrow question, a hypothesis that could be wrong, and a prediction.',
      'A sound design has a control, true replicates, random placement and one consistent method.',
      'Mean ± standard error says how well a sample pins down the population mean. SE = SD ÷ √n.',
      'Observation finds patterns. Experiments find causes. Say only what the design supports.',
    ],
    words: [
      { term: 'hypothesis', means: 'a possible explanation that can be tested and could turn out wrong' },
      { term: 'control', means: 'a comparison group treated the same as the others except for the factor under test' },
      { term: 'replication', means: 'using several independent units of each treatment' },
      { term: 'pseudoreplication', means: 'treating samples that are not independent as if they were true replicates' },
      { term: 'randomization', means: 'using chance to decide where to sample or which units get a treatment' },
      { term: 'standard error', means: 'the standard deviation divided by √n: how uncertain a sample mean is' },
      { term: 'transect', means: 'a line along which samples or observations are taken' },
    ],
    homework: {
      deed: 'Plan and run a tiny field study in your yard or park',
      how: 'Pick a question, like "Are there more ants on sunny or shady pavement?" Write a hypothesis and a prediction. Choose five random spots in each condition, count what you find for two minutes each, and record place, date, time and weather. Compute each mean and standard error and write a two-sentence conclusion.',
    },
  },
  // ───────────────────────── 5 ─────────────────────────
  {
    id: 'bio304-5',
    title: 'Counting a patchy field',
    minutes: 14,
    goals: [
      'Estimate a plant total from random quadrats and report it with its uncertainty',
      'Apply an edge rule and stratify a field that is not uniform',
      'Plan how many quadrats a target precision needs',
    ],
    steps: [
      {
        say: 'Welcome back. Unit one gave you the tools. This unit is practice on messier ground, until you trust your numbers. We begin with an uneven field.',
        board: {
          title: 'BIO 304 · Practice: a patchy field',
          lines: [
            'Unit one taught the tools. Now we use them on mess',
            'Patchy plants and the quadrat count',
            'Scaling up, with its uncertainty',
            'Edge rules, strata, and how many quadrats',
          ],
        },
      },
      {
        say: 'A roadside strip, 100 m long and 5 m wide, holds milkweed. You cannot count every stem, so you lay ten 1 m² quadrats at random and count each.',
        board: {
          title: 'Milkweed strip: 500 m²',
          lines: [
            'Counts in ten 1 m² quadrats:',
            '3   0   7   1   12   2   0   5   4   6',
            'Sum = 40, so the mean is 4 stems per m²',
            'Estimated total = 4 × 500 = 2,000 stems',
          ],
        },
      },
      { say: 'Notice the zeros and the 12. That is a patchy plant: clumps and gaps. A mean hides that, so the spread matters as much as the mean.' },
      {
        say: 'Find the spread as in unit one: add the squared gaps from the mean, divide by n − 1, take the root, then divide by the square root of n.',
        board: {
          title: 'How sure are we?',
          lines: [
            'Squared gaps add to 124. Variance = 124 ÷ 9 = 13.8',
            'SD = 3.7 stems per m²',
            'SE = 3.7 ÷ √10 = 1.17 per m²',
            'Total: 2,000 ± 590 stems (SE × 500 = 587)',
          ],
        },
      },
      { say: 'Scale the SE the way you scale the mean: multiply by the area. So the honest report is about 2,000 stems, give or take 590, not just “2,000”.' },
      {
        check: {
          ask: 'A 200 m² lawn gives a mean of 3 plants per m² with an SE of 0.5. What is the estimated total, with its SE?',
          replies: ['600 plants ± 100', '600 plants ± 0.5', '3 plants ± 100', '200 plants ± 3'],
          right: 0,
          why: 'Multiply both the mean and its SE by the area: 3 × 200 = 600 and 0.5 × 200 = 100. Leaving the SE unscaled would make the total look far more certain than it is.',
        },
      },
      {
        say: 'Now a trap. A stem lies right on the frame. Do you count it? Without a rule you will count them all, and every count runs a little high.',
        board: {
          title: 'The edge rule',
          lines: [
            'Count a plant if its stem base is inside the frame',
            'Or on the top edge or the left edge',
            'Skip it if the base is on the bottom or right edge',
            'Same rule for every quadrat and every observer',
          ],
        },
      },
      { say: 'The rule is arbitrary; any consistent rule works. What matters is that you pick once, write it in your protocol, and never bend it when tired.' },
      { say: 'Next problem. The strip has a shady stretch under oaks and a sunny stretch. If milkweed loves sun, one pooled mean for the whole strip misleads you.' },
      {
        say: 'The fix is stratified sampling. Sample each stretch on its own, estimate each, then add the totals. Put more quadrats where the counts vary most.',
        board: {
          title: 'Stratified estimate',
          lines: [
            'Sunny 300 m²: mean 5.0 per m² → 1,500',
            'Shady 200 m²: mean 1.0 per m² → 200',
            'Total = 1,500 + 200 = 1,700 stems',
            'Pooling five and five equally: mean 3.0 → 1,500 (wrong)',
          ],
        },
      },
      { say: 'The pooled answer is wrong because the sample did not match the field: half the quadrats came from a stretch that is only 40% of the area.' },
      {
        say: 'How many quadrats? Run a small pilot of five or ten, find the SD, decide how small an SE you need, then compute n.',
        board: {
          title: 'How many quadrats?',
          lines: [
            'n = (SD ÷ target SE)², rounded up',
            'Pilot SD = 4, target SE = 1 → n = 16',
            'Half the SE needs four times the quadrats',
            'A pilot is a first guess. Recheck with the real SD',
          ],
        },
      },
      {
        check: {
          ask: 'A pilot gives an SD of 4 plants per m². You want an SE of 1. Using n = (SD ÷ SE)², how many quadrats?',
          replies: ['4', '8', '16', '64'],
          right: 2,
          why: '(4 ÷ 1)² = 16. Precision is expensive: to cut the SE in half you would need 4 times as many, here 64.',
        },
      },
      {
        lab: {
          title: 'Quadrats on the meadow model',
          at: 0,
          intro: 'Come to the demonstration table. The meadow model is 200 m² of clover. Let’s count it properly, rule by rule.',
          steps: [
            {
              do: 'Lay the frame on the meadow model',
              see: 'Inside the frame there are 6 clover plants rooted. Two more are on the top and left edges. Three are on the bottom and right edges.',
            },
            {
              do: 'Apply the edge rule',
              ask: 'How many clover plants do you record in this quadrat?',
              replies: ['6', '8', '11'],
              right: 1,
              why: '6 inside plus the 2 on the top and left edges is 8. The 3 on the bottom and right edges are skipped. They belong to the neighboring quadrat.',
            },
            {
              do: 'Lay eight quadrats at random points',
              see: 'The counts come in: 2, 5, 0, 9, 3, 4, 1, 4. Their sum is 28, so the mean is 3.5 per m².',
            },
            {
              do: 'Scale up to the whole meadow',
              ask: 'The meadow is 200 m². What is the estimated number of clover plants?',
              replies: ['700', '28', '1,400'],
              right: 0,
              why: '3.5 per m² × 200 m² = 700 plants. The 28 is only what you counted, in 8 m².',
            },
            {
              do: 'Place three frames by eye on the thickest clumps',
              ask: 'You count 11, 12 and 10. That mean of 11 would predict 2,200 plants. What went wrong?',
              replies: [
                'The frames went where plants were thickest, so the sample is biased high',
                'Three frames is too many',
                'Clover cannot be counted in frames',
              ],
              right: 0,
              why: 'Choosing spots by eye favors the interesting ones. Only random placement gives every part of the meadow a fair chance to be counted.',
            },
          ],
          record: 'In your own words: why do the zeros matter as much as the big counts?',
          after: 'The zeros and the thick patches together are the meadow. Drop either and your estimate is a story, not a measurement.',
        },
      },
      { say: 'Two mistakes cost field biologists the most: no edge rule, and spots chosen by eye. Both are fixed by deciding the rules before you leave the truck.' },
      {
        solve: {
          title: 'Estimate a lawn’s clover',
          prompt: 'Five 1 m² quadrats on a 300 m² lawn hold 6, 9, 3, 8 and 4 clover plants. Estimate the total number of clover plants on the lawn.',
          answer: 1800,
          tolerance: 0,
          unit: 'plants',
          hints: [
            'First find the mean count per m²: add the five counts, then divide by 5.',
            'The mean is 30 ÷ 5 = 6 per m². Multiply by the lawn’s area.',
          ],
          solution: 'Sum = 6 + 9 + 3 + 8 + 4 = 30. Mean = 30 ÷ 5 = 6 per m². Total = 6 × 300 = 1,800 plants.',
          after: 'That is the estimate. Next, how far off it might be.',
        },
      },
      {
        solve: {
          title: 'How uncertain is that total?',
          prompt: 'For the same counts (6, 9, 3, 8, 4) the mean is 6 and the SD is 2.55. Find the SE of the mean, then multiply by 300 to get the SE of the total.',
          answer: 342,
          tolerance: 3,
          unit: 'plants',
          hints: [
            'SE = SD ÷ √n, with n = 5 quadrats. √5 is about 2.236.',
            '2.55 ÷ 2.236 = 1.14 per m². Now multiply by 300 m².',
          ],
          solution: 'SE of the mean = 2.55 ÷ √5 = 1.14 per m². SE of the total = 1.14 × 300 ≈ 342. Report it as about 1,800 ± 340 plants.',
          after: '1,800 ± 340. A manager can plan with that.',
        },
      },
      {
        check: {
          ask: 'Observer A counts plants on the frame’s edge. Observer B skips them. What does that do to the combined data?',
          replies: [
            'It is fine, because the errors cancel out',
            'Counts then differ by observer, not by place, which makes comparisons unfair',
            'Only observer A’s data can be used',
          ],
          right: 1,
          why: 'The rule is part of the measurement. If observers apply different rules, you cannot tell a real difference between places from a difference between people.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why do you report 2,000 ± 590 stems rather than just 2,000?',
          look: ['sample', 'uncertain', 'SE', 'spread', 'estimate'],
          model: 'A sample gives an estimate, not the true count. The plus-or-minus shows how uncertain it is, from the spread of the counts and the number of quadrats. A bare number sounds like a fact.',
        },
      },
      { pause: 'Any questions about the edge rule, strata or how many quadrats? Ask now, before you try this on your own.' },
    ],
    recap: [
      'Total = mean per m² × area, and its SE is scaled by the same area: report an estimate with its plus-or-minus.',
      'Pick an edge rule once and use it for every quadrat and observer. Place quadrats at random, never by eye.',
      'If a field has distinct parts, sample each separately and add the totals instead of pooling one mean.',
      'n = (SD ÷ target SE)² says how many quadrats you need, from a pilot. Halving the SE takes four times the work.',
    ],
    words: [
      { term: 'edge rule', means: 'a fixed rule for counting plants that lie on the border of a quadrat' },
      { term: 'stratified sampling', means: 'sampling each distinct part of an area separately, then combining the results by area' },
      { term: 'pilot sample', means: 'a small first sample used to estimate spread and plan the real study' },
      { term: 'sampling error', means: 'the chance difference between a sample’s result and the true value' },
      { term: 'patchy', means: 'unevenly spread, with clumps and gaps' },
    ],
    homework: {
      deed: 'Estimate a lawn plant with ten random quadrats',
      how: '1. On a lawn or vacant lot you may use, mark a rough 10 m × 10 m square with sticks or by pacing.\n2. Write an edge rule on paper first.\n3. Make a 1 m × 1 m frame from string, sticks or a folding ruler.\n4. Get ten random spots: in a spreadsheet use =RANDBETWEEN(0,9) twice for each, so the frame stays inside the square.\n5. Count one common plant, such as dandelions or clover, in each frame.\n6. Work out the mean, SD and SE, then scale to 100 m².\n7. Write one line: “About N ± SE plants in 100 m².”',
    },
  },

  // ───────────────────────── 6 ─────────────────────────
  {
    id: 'bio304-6',
    title: 'Mark-recapture, growth rates and honest error',
    minutes: 14,
    goals: [
      'Use the Chapman estimate and say which way a broken assumption pushes it',
      'Find a growth rate λ from a census and convert it to r',
      'Work out a doubling time from a growth rate',
    ],
    steps: [
      {
        say: 'Welcome back. Today we sharpen two tools from unit one: mark-recapture and the growth rate. One counts well, the other reads a trend.',
        board: {
          title: 'BIO 304 · Practice: mark-recapture and growth',
          lines: [
            'A steadier formula for small recaptures',
            'When assumptions break, and which way the error goes',
            'Growth rates from a census: λ and r',
            'Doubling time',
          ],
        },
      },
      { say: 'In unit one you used N = M × C ÷ R. It works, but with few recaptures it runs high and swings wildly. And if R is zero you cannot divide at all.' },
      {
        say: 'Biologists often use the Chapman version. It adds one to three of the numbers, which steadies small samples and never divides by zero.',
        board: {
          title: 'The Chapman estimate',
          lines: [
            'N = (M + 1)(C + 1) ÷ (R + 1) − 1',
            'Bean jar: M = 40, C = 50, R = 8',
            '(41)(51) ÷ 9 − 1 = 2,091 ÷ 9 − 1 = 231.3',
            'Plain M × C ÷ R gave 250. The true count was 238',
          ],
        },
      },
      { say: 'Both land near 238. With many recaptures they nearly agree. Chapman matters most when you recaptured only a handful, which is common in the field.' },
      {
        say: 'Every estimate rests on assumptions. Know which way each one fails, and you can tell whether your number is too high or too low.',
        board: {
          title: 'Assumptions and what breaks them',
          lines: [
            'Closed: no births, deaths or moves between catches',
            'Marks last: lost marks make R too small, N too high',
            'Equal catchability: trap-happy animals make N too low',
            'Trap-shy animals make N too high',
          ],
        },
      },
      { say: 'Closed means the population stays the same between catches. Do both catches within days, not months, or births, deaths and moves will blur the answer.' },
      {
        check: {
          ask: 'Squirrels learn that your traps hold peanuts, so marked ones keep coming back. Your estimate will be…',
          replies: ['Too low', 'Too high', 'Unbiased, because marks are visible'],
          right: 0,
          why: 'Marked squirrels are over-represented in the second catch, so R is too large and N = M × C ÷ R comes out too small. Trap-happy animals bias you low.',
        },
      },
      { say: 'If animals leave the study area or marks fall off, the share marked drops and you overestimate. So marks must be durable: bands, tags, lasting paint.' },
      { say: 'Handling wild animals is licensed work. In the U.S. it takes state permits and training, so here you learn the method and practice it on beans.' },
      {
        solve: {
          title: 'A Chapman estimate',
          prompt: 'A biologist marks 60 fish, releases them, then nets 45 fish and finds 9 marked. Use Chapman, N = (M + 1)(C + 1) ÷ (R + 1) − 1, to estimate the population.',
          answer: 279.6,
          tolerance: 1,
          unit: 'fish',
          hints: [
            'M + 1 = 61, C + 1 = 46, R + 1 = 10.',
            '61 × 46 = 2,806. Divide by 10, then subtract 1.',
          ],
          solution: '(61)(46) = 2,806. 2,806 ÷ 10 = 280.6. Subtract 1: 279.6, about 280 fish. Plain M × C ÷ R would give 300.',
          after: 'About 280. Notice the plain formula would have said 300, a little high.',
        },
      },
      {
        check: {
          ask: 'Two catches give R = 0: not one marked animal was recaptured. What does that tell you?',
          replies: [
            'The population is zero',
            'The population is infinite',
            'The plain formula fails, but Chapman gives a rough number with big uncertainty',
            'Mark more animals and the recaptures will appear on their own',
          ],
          right: 2,
          why: 'Dividing by zero breaks the plain formula. Chapman still returns a number, but with so few recaptures it is a rough guess. A larger second catch is the real fix.',
        },
      },
      { say: 'Now growth from a census, a count every year. Say a lake holds 400 fish one year, and 576 two years later. How fast is it growing each year?' },
      {
        say: 'Growth compounds, so use the end counts and the number of years. λ is the yearly multiplier. r is the same growth written as a continuous rate.',
        board: {
          title: 'Growth from counts',
          lines: [
            'λ per year = (N_end ÷ N_start)^(1 ÷ years)',
            '400 → 576 in 2 years: λ = 1.44^(1/2) = 1.2',
            'r = ln λ = ln 1.2 = 0.182 per year',
            'Doubling time = ln 2 ÷ r = 0.693 ÷ 0.182 ≈ 3.8 years',
          ],
        },
      },
      { say: 'λ = 1.2 means 20% more each year. r = 0.182 tells the same story another way. Use λ for “times as many next year” and r for doubling time.' },
      { say: 'Do not average yearly percent changes. Growth compounds, so the end counts and the number of years already hold the whole story.' },
      {
        solve: {
          title: 'A growth rate from a census',
          prompt: 'A population is 100 in year 0 and 169 in year 2. Find the yearly multiplier λ = (N_end ÷ N_start)^(1 ÷ years).',
          answer: 1.3,
          tolerance: 0.01,
          hints: [
            'Divide the end count by the start count: 169 ÷ 100.',
            'Two years, so take the square root of 1.69.',
          ],
          solution: '169 ÷ 100 = 1.69. The square root of 1.69 is 1.3, so λ = 1.3: the population grows 30% a year.',
          after: 'A 30% yearly growth rate. Fast, which usually means a young or recovering population.',
        },
      },
      {
        check: {
          ask: 'A population grows with r = 0.07 per year. About how long does it take to double? Use doubling time = 0.693 ÷ r.',
          replies: ['5 years', '7 years', 'About 10 years', '14 years'],
          right: 2,
          why: '0.693 ÷ 0.07 is about 9.9 years, so roughly 10. A quick rule: divide 70 by the percent growth, here 70 ÷ 7.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how can a broken mark-recapture assumption make an estimate too high, or too low?',
          look: ['marks', 'recapture', 'trap', 'too high', 'too low'],
          model: 'Lost marks or trap-shy animals shrink R, so N comes out too high. Trap-happy animals inflate R, so N comes out too low. Check which way each assumption pushes before you trust the number.',
        },
      },
      { pause: 'Any questions about Chapman, the assumptions or the growth rate? Ask now. Next we use these on real jobs.' },
    ],
    recap: [
      'The Chapman estimate N = (M + 1)(C + 1) ÷ (R + 1) − 1 is steadier than the plain formula when few animals are recaptured.',
      'Know which way each assumption fails: lost marks and trap-shy animals push N high, trap-happy animals push it low.',
      'A census gives λ = (N_end ÷ N_start)^(1 ÷ years) and r = ln λ. Compounding means you use end counts, not averaged percents.',
      'Doubling time is 0.693 ÷ r. Say what you estimated, with its uncertainty and its assumptions.',
    ],
    words: [
      { term: 'Chapman estimate', means: 'a mark-recapture formula that adds one to counts to reduce bias in small samples' },
      { term: 'closed population', means: 'one with no births, deaths or movement in or out during the study' },
      { term: 'catchability', means: 'how easy an animal is to catch; it should be equal for marked and unmarked animals' },
      { term: 'growth multiplier λ', means: 'the factor a population is multiplied by each year' },
      { term: 'doubling time', means: 'the time a growing population takes to double, about 0.693 ÷ r' },
    ],
    homework: {
      deed: 'Run three bean estimates and compare them with the true count',
      how: '1. Fill a bowl with 300 to 500 dried beans, rice grains or buttons without counting.\n2. Take 30 out, mark them with a marker, return them and mix well.\n3. Take a second scoop of 40, count the marked ones, and compute the plain and the Chapman estimates.\n4. Repeat twice more with new scoops, once with a very small scoop of 10. If you recapture none, the plain formula cannot be worked out, which is the point.\n5. Count the whole bowl.\n6. Write down all your estimates next to the true count and one sentence on which scoop size was steadiest.',
    },
  },

  // ───────────────────────── 7 ─────────────────────────
  {
    id: 'bio304-7',
    title: 'Comparing communities with indexes',
    minutes: 14,
    goals: [
      'Compute Shannon’s H′ and evenness J for a community',
      'Compare the species lists of two sites with a Sørensen index',
      'Compare richness fairly when sampling effort differs',
    ],
    steps: [
      {
        say: 'Welcome back. You met Simpson’s index in unit one. Today you add three more tools and learn which to reach for. First, another way to score diversity.',
        board: {
          title: 'BIO 304 · Practice: comparing communities',
          lines: [
            'Shannon’s H′: diversity as surprise',
            'Evenness J',
            'Sørensen: how alike are two species lists?',
            'Effort: comparing fairly',
          ],
        },
      },
      { say: 'A forest and a cornfield can both hold fifty species. They are not alike. Counting species is a start, and today’s indexes are how we say the rest.' },
      { say: 'Real reports use several indexes together, because each one hides something. The skill is knowing what each one shows and what it leaves out.' },
      {
        say: 'Shannon’s index asks how hard it is to guess the species of a random individual. The more even and varied the community, the harder the guess.',
        board: {
          title: 'Shannon’s H′',
          lines: [
            'H′ = − Σ pᵢ × ln pᵢ    (natural log)',
            'Shares 50%, 30%, 20%:',
            '0.5 ln 0.5 = −0.347    0.3 ln 0.3 = −0.361',
            '0.2 ln 0.2 = −0.322.  Sum = −1.030, so H′ = 1.03',
          ],
        },
      },
      { say: 'Use the ln button on a calculator, or =LN() in a spreadsheet. Each species gets one term, and the shares pᵢ add up to 1.' },
      { say: 'A rare species adds a small term, but not a tiny one. That is why Shannon is more sensitive to rare species than Simpson’s index is.' },
      {
        say: 'H′ goes up with both richness and evenness. To isolate evenness, divide by the largest H′ could be for that many species: ln S.',
        board: {
          title: 'Evenness J',
          lines: [
            'J = H′ ÷ ln S    (1 means perfectly even)',
            'Three species, H′ = 1.03; ln 3 = 1.10',
            'J = 1.03 ÷ 1.10 = 0.94',
            'Near 1: the three are close to equal in number',
          ],
        },
      },
      {
        check: {
          ask: 'Two ponds each hold 5 species. Pond A is dominated by one species. In pond B the individuals are shared nearly equally. Which has the higher J?',
          replies: ['Pond A', 'Pond B', 'They are equal, since richness is equal'],
          right: 1,
          why: 'J measures evenness. Equal richness does not mean equal evenness. Pond B’s even shares put its J near 1.',
        },
      },
      {
        say: 'Now two sites. How alike are their species lists? Sørensen counts the species they share and ignores how many individuals there are.',
        board: {
          title: 'Sørensen similarity',
          lines: [
            'S = 2c ÷ (a + b)',
            'a, b = species at each site; c = species in both',
            'Site A 12 species, site B 8, shared 6',
            'S = 12 ÷ 20 = 0.60   (0 none shared, 1 identical)',
          ],
        },
      },
      { say: 'It is a quick check on whether a restored site is growing toward a healthy reference site. The nearer to 1, the more of the same species.' },
      { say: 'Sørensen ignores abundance, so one stray individual of a species counts as much as a thousand. Pair it with an abundance index like Simpson’s.' },
      {
        say: 'The big trap is effort. Sample more individuals and you find more species, even in the very same place. Compare at equal effort, or say you did not.',
        board: {
          title: 'A fair comparison',
          lines: [
            'Site A: 200 insects, 30 species',
            'Site B: 50 insects, 18 species',
            'More effort at A, so A is not proved richer',
            'Match trap-nights, quadrats and time first',
          ],
        },
      },
      {
        check: {
          ask: 'Site A: 200 insects, 30 species. Site B: 50 insects, 18 species. What is the fair statement?',
          replies: [
            'A is richer, since 30 is more than 18',
            'B is richer, since it found 18 species in only 50 insects',
            'The effort differs, so you cannot yet say which is richer',
          ],
          right: 2,
          why: 'A larger sample finds more species by itself. Without matched effort, or a method such as rarefaction, the two counts cannot be compared directly.',
        },
      },
      { say: 'Statisticians fix unequal effort with rarefaction, which shrinks the larger sample to the smaller one’s size. In the field, equal effort is the fix.' },
      {
        lab: {
          title: 'Wet meadow against mowed lawn',
          at: 2,
          intro: 'Come to the sample shelf. Marisol has two new trays, a wet meadow and a mowed lawn, 40 insects each. Treat each kind as one species.',
          steps: [
            {
              do: 'Read the wet meadow tray',
              see: 'The label reads: beetles 12, ants 10, crickets 8, bees 6, flies 4. That is 40 insects of 5 kinds.',
            },
            {
              do: 'Read the mowed lawn tray',
              see: 'The label reads: ants 30, beetles 6, flies 4. That is 40 insects of 3 kinds.',
            },
            {
              do: 'Find the kinds the trays share',
              ask: 'Both trays hold ants, beetles and flies, so c = 3. What is the Sørensen similarity?',
              replies: ['0.60', '0.75', '0.38'],
              right: 1,
              why: 'S = 2c ÷ (a + b) = 6 ÷ (5 + 3) = 0.75. The lawn’s three kinds are all found in the meadow.',
            },
            {
              do: 'Work out Simpson’s 1 − D for the wet meadow',
              ask: 'The shares are 0.30, 0.25, 0.20, 0.15 and 0.10. What is 1 − D?',
              replies: ['0.23', '0.50', '0.78'],
              right: 2,
              why: 'D = 0.09 + 0.0625 + 0.04 + 0.0225 + 0.01 = 0.225. So 1 − D = 0.775, about 0.78.',
            },
            {
              do: 'Compare with the lawn',
              ask: 'The lawn’s 1 − D works out to 0.41. What does that say beside the meadow’s 0.78?',
              replies: [
                'The lawn is much less diverse: ants dominate it',
                'The lawn is more diverse because it has fewer kinds',
                'They are about the same',
              ],
              right: 0,
              why: 'Ants make up 75% of the lawn tray, so two random insects are often the same kind. A high Sørensen with a low 1 − D shows a simplified copy of the community.',
            },
          ],
          record: 'In your own words: what does Sørensen tell you that Simpson’s does not?',
          after: 'Sørensen compares lists between places. Simpson’s scores one place. A land manager often needs both.',
        },
      },
      {
        solve: {
          title: 'Shannon’s H′ for three species',
          prompt: 'A sample has three species with shares 40%, 40% and 20%. Compute Shannon’s H′ = −Σ pᵢ ln pᵢ. Give it to two decimals.',
          answer: 1.05,
          tolerance: 0.01,
          hints: [
            'Compute 0.4 × ln 0.4. ln 0.4 is about −0.916, so the term is −0.367.',
            'Two species at 0.4 give −0.367 each. The 0.2 species gives 0.2 × ln 0.2 = −0.322. Add and flip the sign.',
          ],
          solution: '0.4 ln 0.4 = −0.3665, twice makes −0.7330. 0.2 ln 0.2 = −0.3219. The sum is −1.0549. H′ = 1.05.',
          after: 'H′ is 1.05. For three species the maximum would be ln 3 = 1.10, so this is close to even.',
        },
      },
      {
        solve: {
          title: 'How much like the reference prairie?',
          prompt: 'A reference prairie has 20 plant species. A restored plot has 14. They share 12 species. Find the Sørensen similarity S = 2c ÷ (a + b), to two decimals.',
          answer: 0.71,
          tolerance: 0.01,
          hints: [
            'c = 12, a = 20, b = 14. The top of the fraction is 2 × 12.',
            'The bottom is 20 + 14 = 34. Divide 24 by 34.',
          ],
          solution: 'S = 2 × 12 ÷ (20 + 14) = 24 ÷ 34 = 0.706, about 0.71. About 71% overlap by this measure.',
          after: '0.71. Track it each year. A restoration should climb toward the reference.',
        },
      },
      {
        note: {
          prompt: 'In your own words: when would you pick Sørensen, and when Simpson’s or Shannon’s?',
          example: 'Sørensen compares the species lists of two sites. Simpson’s and Shannon’s score one community, using how many species and how evenly individuals are shared.',
        },
      },
      { pause: 'Any questions on H′, J, Sørensen or the effort problem? Ask now. Unit three uses all of them on real cases.' },
    ],
    recap: [
      'Shannon’s H′ = −Σ pᵢ ln pᵢ rises with richness and evenness. Evenness J = H′ ÷ ln S isolates how equal the shares are.',
      'Sørensen S = 2c ÷ (a + b) compares two species lists, from 0 (none shared) to 1 (identical).',
      'Richness grows with effort. Compare at matched effort, or say plainly that you did not.',
      'Pick the index for the question: one place, or two places; and report which index you used.',
    ],
    words: [
      { term: 'Shannon index', means: 'a diversity score H′ = −Σ pᵢ ln pᵢ that rises with richness and evenness' },
      { term: 'evenness', means: 'how equal the numbers of individuals are among species' },
      { term: 'Sørensen similarity', means: 'a score from 0 to 1 for how many species two sites share' },
      { term: 'sampling effort', means: 'how much sampling was done: traps, quadrats, hours or individuals' },
      { term: 'rarefaction', means: 'shrinking a bigger sample down to a smaller size so richness can be compared fairly' },
    ],
    homework: {
      deed: 'Compare two spots in your area with richness and similarity',
      how: '1. Pick two spots you may use, such as a lawn and a garden bed, or a path edge and a mowed area.\n2. At each, spend exactly 10 minutes listing every kind of plant you see, counting stems. Call unknowns Plant A, B and so on.\n3. Enter the lists in a spreadsheet.\n4. Compute richness, Simpson’s 1 − D and Sørensen similarity between the two spots.\n5. Write two sentences on what the numbers say and what the equal 10 minutes protected you from.',
      link: 'https://www.inaturalist.org',
    },
  },

  // ───────────────────────── 8 ─────────────────────────
  {
    id: 'bio304-8',
    title: 'Is the difference real?',
    minutes: 14,
    goals: [
      'Compute t from two means and their standard errors',
      'Read a result as evidence, and not as proof either way',
      'Write a results sentence with means, SE, n and an honest limit',
    ],
    steps: [
      {
        say: 'Welcome back. Most field questions end up as two groups: burned and unburned, mowed and left alone. Is the gap more than chance? That is your job.',
        board: {
          title: 'BIO 304 · Practice: is the difference real?',
          lines: [
            'Two means: how big a gap is a real gap?',
            'The SE of a difference, and t',
            'A spreadsheet does the arithmetic',
            'Three ways the answer misleads',
          ],
        },
      },
      {
        say: 'Say six burned plots and six unburned plots give grass cover in percent. Burned: 62, 70, 58, 66, 74, 60. Unburned: 50, 54, 48, 56, 52, 52.',
        board: {
          title: 'Grass cover, 6 plots each',
          lines: [
            'Burned: mean 65, SD 6.2, SE 2.5',
            'Unburned: mean 52, SD 2.8, SE 1.2',
            'Gap in means = 65 − 52 = 13 points',
            'Is 13 more than chance would give?',
          ],
        },
      },
      { say: 'Each mean has its own uncertainty, and the gap has both. Combine the two standard errors the way the sides of a right triangle combine.' },
      {
        say: 'Square each SE, add, take the root. Then ask how many of those standard errors wide the gap is. That count is t.',
        board: {
          title: 'The SE of a gap, and t',
          lines: [
            'SE of gap = √(SE₁² + SE₂²) = √(2.5² + 1.2²) = 2.77',
            't = gap ÷ SE of gap = 13 ÷ 2.77 = 4.7',
            'Rule of thumb for samples this small: t beyond 2.4',
            'Large samples: the bar falls toward 2',
          ],
        },
      },
      { say: 'The bar comes from the t distribution and depends on sample size. With very few plots it is higher. With many it falls toward 2.' },
      { say: 'Before any test, look at the raw numbers and plot them. A test cannot rescue a bad design, and a plot shows an outlier that a mean would hide.' },
      { say: 'A p-value tells it as a probability: if only chance were at work, how often would a gap this big appear? A t of 4.7 here gives p well under 0.01.' },
      {
        say: 'You do not do this by hand every time. A spreadsheet does it in a line, but you still need to know what the line means.',
        board: {
          title: 'In Excel or Google Sheets',
          lines: [
            'Data in A2:A7 and B2:B7',
            'Mean:  =AVERAGE(A2:A7)',
            'SE:    =STDEV.S(A2:A7)/SQRT(COUNT(A2:A7))',
            'p:     =T.TEST(A2:A7, B2:B7, 2, 3)',
            '2 = two-tailed, 3 = unequal variances (Welch)',
          ],
        },
      },
      {
        check: {
          ask: 'The gap is 13 points and its SE is 2.8, so t is about 4.6. For six plots a side the usual bar is about 2.4. What is the fair reading?',
          replies: [
            'The gap is larger than chance usually gives, so there is evidence of a real difference',
            'The gap is too small to matter',
            'Chance alone explains it',
          ],
          right: 0,
          why: 'A t well beyond the bar means chance alone rarely produces a gap this big. It is evidence, not proof, and it says nothing about why the gap exists.',
        },
      },
      { say: 'Now the weak case. Suppose t is only 1.2. That does not prove there is no difference. It says this sample is too noisy to show one.' },
      { say: 'Three ways the answer misleads. First, pseudoreplication: your n is plots, not the squares inside them. Count the squares and the SE shrinks falsely.' },
      { say: 'Second, significant is not important. With huge samples a half-point gap can be significant yet mean nothing for the grass. Report the gap itself.' },
      { say: 'Third, deciding after you look. Test ten measures, report the one that worked, and a lucky result is almost certain. Decide the test first.' },
      {
        check: {
          ask: 'You compare burned and unburned plots on ten different plant measures and report only the one with p = 0.03. What is the problem?',
          replies: [
            'Ten tests is too few',
            'With ten tries, a p of 0.03 turns up by luck fairly often, so it is not reliable',
            'P-values below 0.05 are never reliable',
          ],
          right: 1,
          why: 'Each test has a small chance of a false alarm, and ten tries add up. Choose the measure first, or correct for the number of tests and say how many you ran.',
        },
      },
      {
        solve: {
          title: 'Computing t from summaries',
          prompt: 'Burned plots: mean cover 65, SE 2.5. Unburned: mean 52, SE 1.2. Find t = gap ÷ √(SE₁² + SE₂²), to one decimal.',
          answer: 4.7,
          tolerance: 0.1,
          hints: [
            'The gap is 65 − 52 = 13. Square the SEs: 6.25 and 1.44.',
            'Add them for 7.69 and take the square root, 2.77. Then 13 ÷ 2.77.',
          ],
          solution: 'SE of gap = √(6.25 + 1.44) = √7.69 = 2.77. t = 13 ÷ 2.77 = 4.69, about 4.7.',
          after: '4.7: well past the bar for six plots a side.',
        },
      },
      {
        solve: {
          title: 'A weaker result',
          prompt: 'Mowed meadow plots average 40 insects per trap, SE 3. Unmowed plots average 34, SE 4. Find t = gap ÷ √(SE₁² + SE₂²).',
          answer: 1.2,
          tolerance: 0.05,
          hints: [
            'The gap is 40 − 34 = 6. The squared SEs are 9 and 16.',
            '9 + 16 = 25, and the square root is 5. So t = 6 ÷ 5.',
          ],
          solution: 'SE of gap = √(9 + 16) = 5. t = 6 ÷ 5 = 1.2. That is well below the bar, so the data do not clearly show a difference.',
          after: '1.2. Neither a win nor a loss. More plots would tell you more.',
        },
      },
      {
        code: {
          title: 'Write a results sentence',
          kind: 'write',
          prompt: 'Write two or three sentences for a report on the burned and unburned plots. Give both means with SE and n, say which is higher, and add one honest limit.',
          starter: 'Burned plots were way better and the difference is proven.',
          tests: [
            { name: 'Between 35 and 90 words', words: [35, 90] },
            { name: 'Two to four sentences', sentences: [2, 4] },
            { name: 'Names both treatments', uses: '\\bburned\\b[\\s\\S]*\\bunburned\\b', flags: 'i' },
            { name: 'Gives an SE or ±', uses: '±|\\bSE\\b|standard error', flags: 'i' },
            { name: 'States n', uses: '\\b(n ?= ?6|six (burned |unburned )?plots)\\b', flags: 'i' },
            { name: 'Does not say proven or obvious', lacks: '\\b(proven|proves?|obviously|way better)\\b', flags: 'i' },
            { name: 'Names a limit', uses: '\\b(limit|limitation|one season|one site|a single (site|season|year))\\b', flags: 'i' },
          ],
          hints: [
            'Start with the numbers: “Grass cover averaged 65% ± 2.5 (SE) in six burned plots…”.',
            'Add the unburned mean with its SE and n, then the gap. Finish with one limit, such as one season at one site.',
          ],
          solution: 'Grass cover averaged 65% ± 2.5 (SE) in six burned plots and 52% ± 1.2 (SE) in six unburned plots, a gap of 13 points that is well beyond what chance usually gives (t = 4.7). The result comes from one season at one site, so we cannot say it holds in other years or places.',
          review: 'Look for both means with SE and n, the gap, a direction, no claim of proof, and one honest limit.',
          after: 'That sentence says what you did, what you found and how far to trust it. A reader can check it.',
        },
      },
      {
        note: {
          prompt: 'In your own words: why is a small p-value not the same as an important result?',
          example: 'A small p says chance alone rarely gives a gap this big. It does not say the gap is large or matters. With huge samples a tiny gap can have a small p.',
        },
      },
      { pause: 'Any questions about t, p-values or the three traps? Ask now. Unit three puts all this to work on real jobs.' },
    ],
    recap: [
      'SE of a gap = √(SE₁² + SE₂²), and t = gap ÷ that. For small samples a t beyond about 2.4 is rarely chance alone.',
      'A big t is evidence, not proof. A small t means too noisy to tell, not “no difference”.',
      'Watch for pseudoreplication, for significant-but-trivial gaps, and for choosing the test after seeing the data.',
      'A results sentence gives both means with SE and n, the gap, the direction, and one honest limit.',
    ],
    words: [
      { term: 't statistic', means: 'the gap between two means divided by the standard error of that gap' },
      { term: 'p-value', means: 'how often chance alone would give a gap this big or bigger' },
      { term: 'significant', means: 'a gap larger than chance alone readily explains; not the same as important' },
      { term: 'Welch test', means: 'a t test that does not assume the two groups have equal spread' },
      { term: 'multiple testing', means: 'running many tests, which makes a lucky false alarm more likely' },
    ],
    homework: {
      deed: 'Compare two groups of your own measurements and write the result',
      how: '1. Choose something you can measure with a ruler: leaf lengths from the sunny side and the shady side of one shrub or tree in your yard or a place you may use.\n2. Measure 10 leaves on each side and write down every length.\n3. Enter them in a spreadsheet and compute each mean, SE and the p-value with =T.TEST(range1, range2, 2, 3).\n4. Write a results sentence with means, SE, n and one limit.\n5. Remember that leaves from one plant are not independent plants: say so in your limit.',
    },
  },
  // ───────────────────────── 9 ─────────────────────────
  {
    id: 'bio304-9',
    title: 'The survey for a client: protocol and data',
    minutes: 14,
    goals: [
      'Turn a client’s question into a one-page survey protocol',
      'Build a data sheet and a tidy spreadsheet a stranger can use',
      'Plan permission, safety and the number of quadrats before field day',
    ],
    steps: [
      {
        say: 'Welcome to the on-the-job unit. Here you work as paid people do. A land trust calls: how much garlic mustard is in our woods? The pull is in April.',
        board: {
          title: 'BIO 304 · On the job: a survey for a client',
          lines: [
            'A land trust asks a question you must turn into a survey',
            'The protocol: one page anyone can follow',
            'The data sheet and the spreadsheet',
            'Permission, safety and handing over the data',
          ],
        },
      },
      { say: 'Garlic mustard is an invasive plant of eastern and midwestern U.S. woods. Volunteers pull it each spring. The trust wants to know where to send them.' },
      { say: 'You do not walk in and start counting. You turn the question into a plan the client can read and a stranger could repeat: a protocol.' },
      {
        say: 'A protocol fits on one page: what, where, when, how and who. If two technicians would do it differently, the page is not finished.',
        board: {
          title: 'Survey protocol (one page)',
          lines: [
            'Goal: estimate garlic mustard plants per m², preserve-wide',
            'Where: random points; the number set from a pilot',
            'When: April 10–20, before the plants set seed',
            'How: 1 m² frame, edge rule, count rosettes and stems',
            'Who: two staff; one counts, one records',
          ],
        },
      },
      { say: 'How many points? Run a pilot. Say eight quadrats gave an SD of 6 plants per m², and the client wants the mean pinned to an SE of 1.5.' },
      {
        say: 'Next, the data sheet. Print it before you leave. Every row is one quadrat, and nothing is left to memory.',
        board: {
          title: 'Data sheet columns',
          lines: [
            'Date (YYYY-MM-DD)   Plot ID   Quadrat ID',
            'Latitude, longitude (decimal degrees, WGS 84)',
            'Count of plants    Observer    Time',
            'Notes: weather, disturbance, anything odd',
            'An estimated count is flagged “est” in Notes',
          ],
        },
      },
      { say: 'WGS 84 is the coordinate system a phone’s GPS uses. Naming it means a stranger can put your points on the same map you did.' },
      { say: 'Write what you saw, not what you expected. A count of “about 10” is a real count with a flag in the notes. Never round it, and never leave a blank.' },
      {
        check: {
          ask: 'A technician types “about 10” in the Count column of the spreadsheet. What is the best fix?',
          replies: [
            'Delete the row',
            'Type 10, and put “estimated” in the Notes column',
            'Leave the text, since the spreadsheet will skip it',
            'Type 0 so the row is not lost',
          ],
          right: 1,
          why: 'A number column should hold numbers only, or the math breaks or skips rows. The count is still real data, so keep it and flag it in the notes.',
        },
      },
      {
        say: 'Back at the office the sheet becomes a spreadsheet. Tidy data has one row per observation and one column per variable. No merged cells.',
        board: {
          title: 'Tidy data in a spreadsheet',
          lines: [
            'One row = one quadrat. One column = one variable',
            'Dates as 2026-04-12, never “last Sat”',
            'Numbers only in number columns',
            'Keep scans of the raw sheets. Never overwrite raw data',
            'Add a README tab: who, when, what each column means',
          ],
        },
      },
      { say: 'Then check the data. Sort each column to spot a count of 900 where the rest are under 20. Compare against the paper sheet. Log every change you make.' },
      { say: 'Permission comes first. Get the landowner’s written permission. On public land, check the agency’s rules: surveys and collecting often need a permit.' },
      { say: 'Safety is part of the job. Check for ticks each day, carry water, and tell someone your route and return time. Do not work alone in remote places.' },
      {
        check: {
          ask: 'You will be in woods for four hours, alone. What is the best safety step?',
          replies: [
            'Leave your phone behind to avoid distraction',
            'Take a shortcut to finish sooner',
            'Tell someone your route and when you will check in',
            'Skip water so you need no breaks',
          ],
          right: 2,
          why: 'If something goes wrong, someone has to know where to look and when to start. A route and a check-in time are the cheapest safety tools there are.',
        },
      },
      {
        lab: {
          title: 'Marisol’s bag and the new hire’s sheet',
          at: 2,
          intro: 'Come to the sample shelf. Marisol has a sloppy sample bag and a field sheet from a new hire. Find what would make the data useless.',
          steps: [
            {
              do: 'Read the first bag’s label',
              see: 'The label says “soil, north slope.” There is no date, no plot number and no collector’s name.',
            },
            {
              do: 'Decide what matters most',
              ask: 'Which gap makes the sample hardest to use at all?',
              replies: [
                'The bag’s brand',
                'Where and when it was taken: without them it can be neither compared nor repeated',
                'How heavy the bag is',
              ],
              right: 1,
              why: 'Place and date tie a sample to the real world. Without them it cannot be compared with another sample or collected again.',
            },
            {
              do: 'Read the field sheet’s count column',
              see: 'Counts read: 4, 7, 0, 9, “lots”, 5, 1400, 6. One row has no plot ID.',
            },
            {
              do: 'Spot the suspicious number',
              ask: 'Which entry looks most like a typing slip?',
              replies: [
                '0, since a zero count is impossible',
                '9, the largest ordinary count',
                '1400, far from every other count: check the paper sheet',
              ],
              right: 2,
              why: 'A zero is a legitimate count. 1400 among single digits is probably 14 with extra zeros, but only the paper sheet can say.',
            },
            {
              do: 'Plan the fix for “lots”',
              ask: 'What should the analyst do about “lots”?',
              replies: [
                'Replace it with the mean of the other counts',
                'Ask the technician and check the paper sheet, and never invent a number',
                'Replace it with 100',
              ],
              right: 1,
              why: 'Filling in a guess makes the data look better than it is. Go to the source, and if it is gone, mark the cell missing and say so.',
            },
          ],
          record: 'In your own words: list three things every sample label and data row needs.',
          after: 'Date, place, who and how. A sample without them is just dirt, as Marisol says.',
        },
      },
      {
        solve: {
          title: 'How many quadrats for the client?',
          prompt: 'A pilot of eight quadrats gives an SD of 6 plants per m². The client wants the mean within an SE of 1.5. How many quadrats? Use n = (SD ÷ SE)².',
          answer: 16,
          tolerance: 0,
          unit: 'quadrats',
          hints: [
            'Divide the SD by the target SE: 6 ÷ 1.5.',
            '6 ÷ 1.5 = 4. Now square it.',
          ],
          solution: '(6 ÷ 1.5)² = 4² = 16 quadrats.',
          after: 'Sixteen. A fine plan. Now see what the client’s next request does to it.',
        },
      },
      {
        solve: {
          title: 'The client wants more precision',
          prompt: 'The client changes the target to an SE of 1.0 plant per m². The pilot SD is still 6. How many quadrats now?',
          answer: 36,
          tolerance: 0,
          unit: 'quadrats',
          hints: [
            'Same formula: n = (SD ÷ SE)².',
            '6 ÷ 1.0 = 6. Square it.',
          ],
          solution: '(6 ÷ 1.0)² = 36 quadrats. Cutting the target SE from 1.5 to 1.0 more than doubles the work, from 16 to 36.',
          after: 'More than double. Showing the client this number is part of your job.',
        },
      },
      {
        note: {
          prompt: 'In your own words: what goes in a one-page protocol, and why should a stranger be able to repeat it?',
          example: 'Goal, where, when, how and who. A stranger who can repeat it proves the method is clear, and repeatable results are what clients can trust.',
        },
      },
      { pause: 'Any questions about protocols, data sheets or how to plan the quadrat count? Ask now.' },
    ],
    recap: [
      'A protocol turns a question into one page: goal, where, when, how and who. A stranger should be able to follow it.',
      'A data sheet and a tidy spreadsheet have one row per observation, numbers in number columns, and raw data never overwritten.',
      'Get permission, plan safety and a check-in, and compute the quadrat count from a pilot with n = (SD ÷ SE)².',
      'Every unit of precision the client asks for has a price. Say it in numbers.',
    ],
    words: [
      { term: 'protocol', means: 'a written, repeatable method: what to measure, where, when, how and by whom' },
      { term: 'tidy data', means: 'a table with one row per observation and one column per variable' },
      { term: 'raw data', means: 'the original records as collected, kept unchanged' },
      { term: 'WGS 84', means: 'the global coordinate system used by GPS and most phone maps' },
      { term: 'invasive species', means: 'a non-native species that spreads and harms native communities' },
    ],
    homework: {
      deed: 'Draft a one-page protocol and a data sheet for a small survey',
      how: '1. Pick something countable on land you may use: dandelions on a lawn, ants on a sidewalk in 5 minutes, or birds at a feeder in 10 minutes.\n2. Write a one-page protocol: goal, where, when, how, who, and an edge rule if you use a frame.\n3. Make a spreadsheet with columns Date, Plot, Observer, Count, Notes, plus a README tab.\n4. Collect five counts and enter them as one row each.\n5. Save the protocol and the spreadsheet in one folder.',
    },
  },

  // ───────────────────────── 10 ─────────────────────────
  {
    id: 'bio304-10',
    title: 'The site assessment and its report',
    minutes: 14,
    goals: [
      'Plan a desk review and a field visit for a site assessment',
      'Compute the chance of missing a species across repeat visits',
      'Write a report’s findings honestly, with its limits',
    ],
    steps: [
      {
        say: 'Today you are the consultant. A developer wants to build a warehouse on twelve acres with a creek and a wet corner. Someone must ask what lives there.',
        board: {
          title: 'BIO 304 · On the job: the site assessment',
          lines: [
            'A client needs to know what the law and the land say',
            'Desk review first, then the field visit',
            'Missing a species: detection and repeat visits',
            'The report, and honesty under pressure',
          ],
        },
      },
      { say: 'You start at your desk, not in the field. Look up what is already known about the parcel: species lists, mapped wetlands, soils, aerial photos.' },
      {
        say: 'In the U.S. the desk review uses free public tools. They tell you what could be there. They do not tell you what is there.',
        board: {
          title: 'Desk review (U.S.)',
          lines: [
            'Federal species list: USFWS IPaC for the parcel',
            'State natural heritage program: rare species, habitats',
            'National Wetlands Inventory map: possible wetlands',
            'Aerial photos and soil maps: what the land is like',
            'Lists are a start, never proof of absence',
          ],
        },
      },
      { say: 'Rules matter. In the U.S. the Endangered Species Act forbids harming listed species, and wetlands and streams are regulated, so permits may be needed.' },
      { say: 'You, the biologist, do not decide if the project goes ahead. Regulators do. You report what is there so they and the client decide well.' },
      {
        say: 'Then the visit. Map the habitats, note wetland plants and water, record every species you can name, and photograph with dates. Log weather and hours.',
        board: {
          title: 'Field visit record',
          lines: [
            'Habitats: forest, field, wetland edge, creek',
            'Species seen or heard, and how you found them',
            'Time on site, weather, season, who was there',
            'Photos with date and location',
          ],
        },
      },
      { say: 'Now the hard idea. You visit once in July and do not see a rare spring wildflower. Did you show it is absent? No. It may simply be invisible in July.' },
      {
        say: 'Ecologists call the chance of finding a species that is truly there the detection probability, p. Missing it again and again gets less likely.',
        board: {
          title: 'Detection and repeat visits',
          lines: [
            'p = chance to detect it on one visit, if present',
            'Chance of missing it every time = (1 − p)^k',
            'p = 0.4, k = 3 visits: 0.6³ = 0.216',
            'So one clean visit proves very little',
          ],
        },
      },
      {
        check: {
          ask: 'A species is present and you detect it with p = 0.5 on any visit. After two visits that found nothing, what is the chance you missed it both times?',
          replies: ['0.50', '0.25', '0.75', '0.10'],
          right: 1,
          why: 'Each visit misses with probability 1 − 0.5 = 0.5. Missing twice is 0.5 × 0.5 = 0.25. A quarter of the time you would wrongly conclude it is absent.',
        },
      },
      { say: 'So a report says what was and was not found, the effort, and when. “No listed species were observed on a one-day July visit” is true and honest.' },
      { say: 'It is not honest to write “no listed species are present” or “the project will have no impact.” You cannot know that from one visit.' },
      { say: 'Pressure will come. A client may ask you to soften a finding or leave out the wetland. Your reputation and the law say no. Report what you found.' },
      {
        say: 'The report has a fixed order, so anyone from the client to a regulator finds each answer in the same place.',
        board: {
          title: 'The site report',
          lines: [
            'Summary: what you found, in three sentences',
            'Site and methods: dates, effort, who, how',
            'Results: habitats, species, wetland and stream notes',
            'Limits: season, effort, what you could not see',
            'Recommendations: next steps, such as a wetland delineation',
          ],
        },
      },
      {
        check: {
          ask: 'Which sentence is most honest for a report after one July visit?',
          replies: [
            'Rare species are absent, since none were seen.',
            'The project will have no impact on wildlife.',
            'The site is probably empty of rare life.',
            'No listed plants were seen on one July visit, outside their blooming season.',
          ],
          right: 3,
          why: 'It states what was seen, what effort was spent, and the limit of that effort. The others claim more than one visit can show.',
        },
      },
      {
        lab: {
          title: 'Stream table: why a streamside buffer matters',
          at: 1,
          intro: 'Come to the stream table. The creek on your parcel runs beside the planned parking area. Let’s see what bare banks do against a planted buffer.',
          steps: [
            {
              do: 'Run water over the bare sand bank',
              see: 'The water cuts into the sand and carries a brown stream of sediment downstream. The bank steepens and slumps in two places.',
            },
            {
              do: 'Plant a row of stiff grass stalks along the bank',
              see: 'You push a row of stalks into the sand at the edge, then run the same water again. The bank holds, and far less sand moves.',
            },
            {
              do: 'Name what the plants did',
              ask: 'What did the planted strip mainly do?',
              replies: [
                'Its roots and stems held the bank and slowed the water',
                'It added water to the stream',
                'It made the sand heavier',
              ],
              right: 0,
              why: 'Roots bind soil and stems slow flowing water. That is why plants along a creek are called a buffer.',
            },
            {
              do: 'Pour muddy runoff from a paved patch',
              see: 'Without the strip, muddy water pours straight into the channel. With it, much of the mud settles out in the stalks before it reaches the water.',
            },
            {
              do: 'Choose your recommendation',
              ask: 'Which recommendation fits what you saw?',
              replies: [
                'Leave a wide vegetated buffer between the pavement and the creek',
                'Pave right to the creek edge for a clean line',
                'Remove all plants near the creek',
              ],
              right: 0,
              why: 'A planted buffer protects the creek and the property. Your report names the problem, and local rules set the width, so say to check them.',
            },
          ],
          record: 'In your own words: how would you explain the buffer to a client who sees it as wasted land?',
          after: 'A buffer protects the creek, and often the client from erosion, flooding and fines. Put it to the client that way.',
        },
      },
      {
        solve: {
          title: 'Three visits, nothing found',
          prompt: 'A plant is present on a site but you detect it with p = 0.3 on any visit. Three visits find nothing. What is the chance that you missed it all three times? Give a decimal.',
          answer: 0.343,
          tolerance: 0.005,
          hints: [
            'Each visit misses it with probability 1 − 0.3.',
            'Multiply 0.7 by itself three times.',
          ],
          solution: '(1 − 0.3)³ = 0.7 × 0.7 × 0.7 = 0.343. About a 34% chance you missed a plant that was there.',
          after: 'About one in three. That is why you cannot call a site empty after a few visits.',
        },
      },
      {
        solve: {
          title: 'Visits needed',
          prompt: 'The same kind of plant is detected with p = 0.5 per visit. What is the smallest number of visits that gives at least a 95% chance of finding it if it is present?',
          answer: 5,
          tolerance: 0,
          unit: 'visits',
          hints: [
            'You need (0.5)^k to be 0.05 or less.',
            'Try k = 4: 0.0625, still too big. Then try k = 5.',
          ],
          solution: '0.5⁴ = 0.0625, a 6.25% chance of missing it: not enough. 0.5⁵ = 0.03125, a 3.1% chance of missing it. That is under 5%, so 5 visits.',
          after: 'Five visits for a fairly easy plant. A client should hear this before the contract is signed.',
        },
      },
      {
        code: {
          title: 'Write the honest summary',
          kind: 'write',
          prompt: 'Write the summary for the report: what you did, what you found and what you could not conclude. Three to five sentences, with the limit stated plainly.',
          starter: 'No endangered species are on the site. The site is safe to build on.',
          tests: [
            { name: 'Between 40 and 90 words', words: [40, 90] },
            { name: 'Three to five sentences', sentences: [3, 5] },
            { name: 'Says how much effort was spent', uses: '\\b(one|single|two|three|four|five|\\d+)[ -](day|days|visit|visits)\\b', flags: 'i' },
            { name: 'Names the season or time of year', uses: '\\b(spring|summer|fall|autumn|winter|July|June|May|April|August|season)\\b', flags: 'i' },
            { name: 'States what was or was not seen', uses: '\\b(no|none|not) [a-z -]*(were|was) (observed|seen|found|detected)\\b', flags: 'i' },
            { name: 'Does not claim absence or no impact', lacks: '\\b(proves?|guarantee[sd]?|no impact|safe to build|certain(ly)?|absent)\\b', flags: 'i' },
          ],
          hints: [
            'Say what you did first: how many visits, in which month, and how long.',
            'Then say what you saw or did not see, and end with the limit: what one visit in one season cannot tell you.',
          ],
          solution: 'We assessed the 12-acre parcel with a desk review and one day-long visit in July. We mapped four habitats, including a creek and a wet corner, and recorded 38 plant and 21 bird species. No federally listed species were observed. This was a single visit outside the spring season, so we cannot rule out species that are hard to see in July, and we recommend a spring survey.',
          review: 'Look for the effort and season stated, what was and was not observed, a plain limit, and no claim of absence, safety or no impact.',
          after: 'Honest, specific and useful. A regulator can trust a report that says what it did not see.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why can one visit not prove a species is absent from a site?',
          look: ['detect', 'visit', 'season', 'absent', 'chance'],
          model: 'A species can be present yet missed: it may be hidden, out of season or hard to detect, so each visit finds it only with some probability p. One clean visit leaves a big chance of a miss.',
        },
      },
      { pause: 'Any questions about the desk review, detection or how to write limits? Ask now.' },
    ],
    recap: [
      'A site assessment starts with a desk review using public lists and maps, then a field visit timed to the species and the season.',
      'The chance of missing a present species on k visits is (1 − p)^k. One clean visit proves very little.',
      'A report states what was found, the effort and season, and the limits, in a fixed order. It never claims absence or “no impact”.',
      'The biologist reports the facts. Regulators and clients decide. Honesty under pressure is the job.',
    ],
    words: [
      { term: 'desk review', means: 'checking maps, databases and past records for a site before going into the field' },
      { term: 'detection probability', means: 'the chance that a species is found on one visit when it is truly there' },
      { term: 'Endangered Species Act', means: 'the U.S. law that protects species listed as endangered or threatened' },
      { term: 'buffer', means: 'a strip of vegetation left along a stream or wetland to protect it' },
      { term: 'site assessment', means: 'a study of a parcel’s habitats and species to inform what may be built there' },
    ],
    homework: {
      deed: 'Do a desk review of a local park and write a five-sentence summary',
      how: '1. Choose a park, trail or open area near you.\n2. Open IPaC (link below), choose to get started, and enter that location. Look at the list of federally listed species it shows. You do not need to request an official letter.\n3. Search the website of your state’s wildlife agency or natural heritage program for rare species in your county.\n4. Write five sentences: what the lists say could be there, what they cannot tell you, and one visit you would plan.\n5. Save the page.',
      link: 'https://ipac.fws.gov',
    },
  },

  // ───────────────────────── 11 ─────────────────────────
  {
    id: 'bio304-11',
    title: 'Managing a population: the manager’s memo',
    minutes: 14,
    goals: [
      'Compute a sustainable yield from the logistic model',
      'Project a harvested population year by year and see the risk',
      'Write a one-page memo with the bottom line first and its uncertainty',
    ],
    steps: [
      {
        say: 'A state commission meets Thursday. Anglers want a higher limit on a lake’s fish. They ask: how many can be taken a year without shrinking the stock?',
        board: {
          title: 'BIO 304 · On the job: the manager’s memo',
          lines: [
            'A commission asks how many animals can be taken',
            'Sustainable yield from the logistic model',
            'Projecting a harvested population in a spreadsheet',
            'The one-page memo, and the limits of the model',
          ],
        },
      },
      { say: 'You already own the tool. The logistic model says how many a population adds in a year. Harvest within that is sustainable. Take more and it shrinks.' },
      {
        say: 'The growth you worked out in unit one is the surplus. If hunters or anglers take exactly the surplus each year, the population holds steady.',
        board: {
          title: 'Sustainable yield',
          lines: [
            'Population adds: dN/dt = r N (1 − N/K)',
            'Take that many each year and N holds steady',
            'Largest at N = K/2, where it equals r K ÷ 4',
            'Lake: r = 0.4, K = 1,000 → at most 100 a year',
          ],
        },
      },
      { say: 'That top number is the maximum sustainable yield, MSY. You can reach it only at half of carrying capacity, and managers rarely aim right at it.' },
      { say: 'Why not? Your r and K are estimates, and nature is noisy. If you overestimate K, taking the full MSY could shrink the stock year after year.' },
      {
        check: {
          ask: 'A fish population has r = 0.6 and K = 2,000. Using MSY = rK ÷ 4, what is the maximum sustainable yield per year?',
          replies: ['150', '300', '600', '1,200'],
          right: 1,
          why: '0.6 × 2,000 ÷ 4 = 300. It occurs when the population is at half of K, 1,000 fish.',
        },
      },
      {
        say: 'To see where a harvest leads, project the population year by year. A spreadsheet does it with one formula, filled down.',
        board: {
          title: 'Projection in a spreadsheet',
          lines: [
            'Year 0: N = 800 in B2. r = 0.4, K = 1,000, take = 100',
            'Next year: =B2 + 0.4*B2*(1 − B2/1000) − 100',
            'Year 1: 800 + 0.4·800·0.2 − 100 = 764',
            'Fill down and watch: does N settle, climb or crash?',
          ],
        },
      },
      { say: 'Fill it down. N slides toward 500, where the take just equals the surplus. One bad year dips below that, and the stock collapses.' },
      { say: 'So the advice is usually a bit under MSY, with monitoring. That is adaptive management: set a goal, act, measure, adjust. Never set it once.' },
      { say: 'Now the people. Anglers, farmers, neighbors and conservation groups all care. Science says what the numbers show. The commission weighs the tradeoffs.' },
      {
        say: 'The memo goes to a busy commissioner. Bottom line at the top, then the evidence, the options, and what could be wrong.',
        board: {
          title: 'One-page memo',
          lines: [
            'Bottom line: raise the limit to X, no higher',
            'Evidence: N ≈ 520 ± 70 fish (mark-recapture, May)',
            'Options: keep, raise a little, raise a lot',
            'Risks: r and K are estimates; we will recount in spring',
            'Ask: approve X and a spring recount',
          ],
        },
      },
      { say: 'Notice the plus-or-minus. “520 fish” sounds like a fact. “520 ± 70” sounds like an estimate. The second is honest, and it protects you.' },
      { say: 'Use plain words. “Population” is fine. “Carrying capacity” needs half a sentence: the number the lake can support. Equations go in an appendix.' },
      {
        check: {
          ask: 'Which opening line suits the top of the memo best?',
          replies: [
            'The logistic model, derived from Verhulst’s equation, assumes density dependence…',
            'Fish are an important public resource with many values to many people.',
            'Recommendation: raise the limit from 2 to 3 fish a day, no higher, and recount in spring.',
            'Population dynamics are complex, and more study may be needed.',
          ],
          right: 2,
          why: 'A busy reader needs the answer first, in plain words, with a number and a next step. Background belongs below it.',
        },
      },
      {
        solve: {
          title: 'What the lake adds at 1,500',
          prompt: 'A lake’s fish have r = 0.6 and K = 2,000. At N = 1,500, how many fish does the population add in a year? Use dN/dt = r·N·(1 − N/K).',
          answer: 225,
          tolerance: 0,
          unit: 'fish per year',
          hints: [
            'First 1 − N/K = 1 − 1,500/2,000.',
            '1 − 0.75 = 0.25. Then 0.6 × 1,500 × 0.25.',
          ],
          solution: '1 − 1,500/2,000 = 0.25. dN/dt = 0.6 × 1,500 × 0.25 = 225 fish per year.',
          after: '225. That is the surplus, the most that can be taken from 1,500 without shrinking it.',
        },
      },
      {
        solve: {
          title: 'If anglers take 300',
          prompt: 'Anglers take 300 fish a year from that lake while N = 1,500 and the surplus is 225. By how many fish does the population change in a year? Use a minus sign if it falls.',
          answer: -75,
          tolerance: 0,
          unit: 'fish',
          hints: [
            'Change = what the population adds, minus what is taken.',
            '225 − 300.',
          ],
          solution: 'Change = 225 − 300 = −75. The population falls by about 75 fish that year, and the lower N gives a smaller surplus next year.',
          after: 'It shrinks. A harvest above the surplus eats into the stock, and the stock produces less each year.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why do managers set a harvest a bit below the maximum sustainable yield?',
          look: ['estimate', 'uncertain', 'K', 'risk', 'collapse'],
          model: 'The growth rate and carrying capacity are estimates, and years vary. At the full MSY a small error or a bad year makes the take larger than the surplus, so the population declines. A margin gives safety.',
        },
      },
      { pause: 'Any questions on yield, projection or the memo? Ask now.' },
    ],
    recap: [
      'A population can sustainably yield its surplus, r·N·(1 − N/K) a year, at most r·K ÷ 4, reached at half of carrying capacity.',
      'Project the harvested population in a spreadsheet. Taking the full MSY leaves no margin, so managers aim lower.',
      'Adaptive management means set a goal, act, monitor and adjust, never set and forget.',
      'A memo puts the bottom line first, in plain words, with the estimate’s plus-or-minus and its risks.',
    ],
    words: [
      { term: 'maximum sustainable yield', means: 'the largest harvest a population can supply year after year; r·K ÷ 4 in the logistic model' },
      { term: 'surplus', means: 'the number a population adds in a year, which can be harvested without shrinking it' },
      { term: 'adaptive management', means: 'managing by acting, monitoring the result and adjusting' },
      { term: 'stakeholder', means: 'a person or group affected by a decision, such as anglers or landowners' },
    ],
    homework: {
      deed: 'Summarize a real wildlife or fisheries report on one page',
      how: '1. Go to your state wildlife or natural resources agency’s website and find a published report: a deer harvest summary, a fish survey, or a species status report.\n2. Read its summary.\n3. Write one page in memo style: bottom line first, then the estimate and how sure it is, the options, and the risks.\n4. Note the name and date of the report you used.',
    },
  },

  // ───────────────────────── 12 ─────────────────────────
  {
    id: 'bio304-12',
    title: 'Monitoring a restoration: did it work?',
    minutes: 14,
    goals: [
      'Set measurable targets for a restoration',
      'Use a control to judge whether the restoration caused a change',
      'Record cover with classes and photo points, and plan a handoff',
    ],
    steps: [
      {
        say: 'The city mowed a field by a creek for decades, then planted native wet meadow three years ago. Did it work? The council asks, and you came after.',
        board: {
          title: 'BIO 304 · On the job: monitoring a restoration',
          lines: [
            'Targets you can measure, set before planting',
            'The comparison that shows it worked: BACI',
            'Cover classes, photo points and volunteer data',
            'Handing the results over in plain words',
          ],
        },
      },
      {
        say: 'Good restorations write the test first. “Improve habitat” cannot be checked. “Native cover at least 60% and invasives under 10% by year three” can.',
        board: {
          title: 'Measurable targets',
          lines: [
            'Native plant cover ≥ 60% by year 3',
            'Invasive plant cover ≤ 10% by year 3',
            'Native species per plot at least double the start',
            'Same plots, season and method every year',
          ],
        },
      },
      { say: 'Next, how to know the planting caused the change. Maybe it was a wet year. So you also measure a similar unrestored site, the control.' },
      {
        say: 'The design is called BACI: before, after, control, impact. You compare how much the restored site changed with how much the control changed.',
        board: {
          title: 'The BACI effect',
          lines: [
            'Native species per plot (mean)',
            'Restored: 3.5 before → 7.0 after (change +3.5)',
            'Control: 4.0 → 4.5 (change +0.5)',
            'Effect ≈ +3.5 − 0.5 = +3.0 species per plot',
          ],
        },
      },
      { say: 'The control’s change of 0.5 is what the weather and the year did to everyone. Subtract it, and what is left is much more likely to be the restoration.' },
      { say: 'Real BACI uses several plots a site and a statistical model, as in unit two. Carry away the idea: judge change against a control, not against nothing.' },
      {
        say: 'You cannot measure cover to the percent in the field, so botanists use cover classes. The Daubenmire scale has six; you record one per species.',
        board: {
          title: 'Cover classes',
          lines: [
            'Classes: 0–5%, 5–25%, 25–50%, 50–75%, 75–95%, 95–100%',
            'Midpoints: 2.5, 15, 37.5, 62.5, 85, 97.5',
            'Use the midpoint of each quadrat’s class',
            'Average the midpoints for a plot’s mean cover',
          ],
        },
      },
      { say: 'Also set permanent plots with a stake or flag, and photo points: the same spot and direction each year. Photos beat memory.' },
      {
        check: {
          ask: 'The council asks whether the planting caused the gain. Which extra measurement best answers it?',
          replies: [
            'More plants measured at the restored site only',
            'The same measurements at a similar unrestored control site',
            'A longer list of wildlife the site could have',
            'Photographs taken only after planting',
          ],
          right: 1,
          why: 'Only a comparison with a site that was not restored separates the restoration’s effect from weather and year-to-year change.',
        },
      },
      {
        check: {
          ask: 'A target says “native cover at least 60% by year 3.” Why is that a better goal than “improve the habitat”?',
          replies: [
            'It sounds more scientific',
            'It can be measured and checked against the result',
            'It guarantees the planting will work',
            'It avoids needing a control site',
          ],
          right: 1,
          why: 'A goal with a number, a date and a method can be tested honestly at year three. A vague goal can be declared met whatever happens.',
        },
      },
      { say: 'Many monitoring programs rely on volunteers. It works with training, a short protocol and checked data. iNaturalist lets neighbors add photos.' },
      { say: 'Two cautions. Volunteer data is uneven, so say who collected it and how. Do not post exact places of rare species or nests; iNaturalist hides many.' },
      { say: 'The handoff matters most. A plan someone else can run beats a brilliant one only you understand. Write who, what, where, when, how, and the fallback.' },
      {
        say: 'If a target is missed, the plan says what to try, such as more mowing of invaders or reseeding. That loop is adaptive management again.',
        board: {
          title: 'If a target is missed',
          lines: [
            'Check: is it the method, the weather, or the plants?',
            'Try one change at a time',
            'Keep the control and the plots the same',
            'Write the change and its date in the record',
          ],
        },
      },
      {
        lab: {
          title: 'Reading the restoration plots',
          at: 0,
          intro: 'Come to the demonstration table. I have laid out the plot records for the restored meadow and the control, year zero and year three.',
          steps: [
            {
              do: 'Read the restored site’s records',
              see: 'Restored: native cover 20% at year 0 and 55% at year 3. Invasive cover 45%, then 12%.',
            },
            {
              do: 'Read the control site’s records',
              see: 'Control: native cover 18%, then 20%. Invasive cover 48%, then 50%. Nothing was planted there.',
            },
            {
              do: 'Compare the changes',
              ask: 'What is the best evidence the restoration worked?',
              replies: [
                'Native cover is 55% at the restored site',
                'The control has invasives',
                'Native cover rose at the restored site and barely moved at the control',
              ],
              right: 2,
              why: 'The control shows what happens without the project. The restored site changed far more than that, which is the evidence.',
            },
            {
              do: 'Check the targets on the board',
              ask: 'Targets: native cover at least 60%, invasive cover at most 10% by year 3. Are they met?',
              replies: [
                'Both met',
                'Not yet: native is 55% and invasive 12%, close on both',
                'Neither is close',
              ],
              right: 1,
              why: 'Both targets are narrowly missed. Say so plainly, and say the trend is strongly toward them.',
            },
            {
              do: 'Choose the memo’s opening line',
              ask: 'Which line is honest and useful for the council?',
              replies: [
                'The project is on track but has missed both targets narrowly; here is the next step',
                'The restoration failed',
                'The restoration was a complete success',
              ],
              right: 0,
              why: 'It reports the gain against the control and the near-miss on targets, and it gives a next step. Neither “failed” nor “complete success” is true.',
            },
          ],
          record: 'In your own words: why did we look at the control and not only at the restored site?',
          after: 'Without the control you cannot tell the restoration from the weather. The control is cheap and honest.',
        },
      },
      {
        solve: {
          title: 'A BACI effect',
          prompt: 'Restored plots average 5 native species before and 9 after. Control plots average 5 before and 6.5 after. What is the BACI effect: the change at the restored site minus the change at the control?',
          answer: 2.5,
          tolerance: 0.05,
          unit: 'species per plot',
          hints: [
            'The restored site changed by 9 − 5.',
            'The control changed by 6.5 − 5. Subtract the control’s change from the restored site’s.',
          ],
          solution: 'Restored change = 9 − 5 = 4. Control change = 6.5 − 5 = 1.5. Effect = 4 − 1.5 = 2.5 native species per plot.',
          after: '2.5. Not 4: part of the gain happened anywhere, and the control caught it.',
        },
      },
      {
        solve: {
          title: 'Mean cover from classes',
          prompt: 'Five quadrats are recorded in cover classes 4, 3, 3, 2 and 5. The class midpoints are 1: 2.5, 2: 15, 3: 37.5, 4: 62.5, 5: 85 and 6: 97.5 (percent). What is the mean cover?',
          answer: 47.5,
          tolerance: 0.1,
          unit: 'percent',
          hints: [
            'Swap each class for its midpoint: 62.5, 37.5, 37.5, 15, 85.',
            'Add them and divide by 5.',
          ],
          solution: '62.5 + 37.5 + 37.5 + 15 + 85 = 237.5. 237.5 ÷ 5 = 47.5 percent mean cover.',
          after: '47.5%. Cover classes are quick, and good enough to track change from year to year.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why compare the restored site with a control, instead of just before and after?',
          look: ['control', 'weather', 'year', 'change', 'cause'],
          model: 'Conditions change anyway: wet years, dry years, new invaders. A control shows the change that happens without the project, so the extra change at the restored site is much more likely to be caused by it.',
        },
      },
      { pause: 'Any questions about targets, BACI, cover classes or the handoff? Ask now. Next unit is your own project.' },
    ],
    recap: [
      'Set measurable targets before planting, and keep the same plots, season and method every year.',
      'The BACI effect is the change at the restored site minus the change at the control. It separates the project from the weather.',
      'Cover classes, permanent plots and photo points make field monitoring fast and repeatable. Volunteer data needs training and a stated method.',
      'A good handoff says who, what, where, when, how and what to do if a target is missed.',
    ],
    words: [
      { term: 'control site', means: 'a similar site left alone, measured at the same times to show what happens without the project' },
      { term: 'BACI design', means: 'Before-After-Control-Impact: compare change at a treated site with change at a control' },
      { term: 'cover class', means: 'a range of percent cover, such as 25–50%, recorded instead of an exact figure' },
      { term: 'photo point', means: 'a marked spot and direction photographed again and again to show change' },
      { term: 'permanent plot', means: 'a marked plot measured in the same place every year' },
    ],
    homework: {
      deed: 'Set two photo points and write three measurable targets for a patch',
      how: '1. Choose a patch you can visit again and are allowed to use: your yard, a school garden, or a park edge.\n2. Mark two photo points with a stake, or a landmark you note in writing.\n3. Take a photo from each toward a compass direction, and note the date and time.\n4. Write three measurable targets for what “healthier” would mean in a year (for example, “at least 10 kinds of plants in 20 quadrats”).\n5. Write a one-page plan: who, what, where, when, how.\n6. Set a reminder to retake the photos in four weeks.',
    },
  },
  // ───────────────────────── 13 ─────────────────────────
  {
    id: 'bio304-13',
    title: 'Your project: plan your patch survey',
    minutes: 14,
    goals: [
      'Choose a patch and write a question, hypothesis and prediction',
      'Pick random quadrat points and plan how many you need',
      'Write a one-page protocol, a data sheet and a safety plan',
    ],
    steps: [
      {
        say: 'This is your project unit: four lessons, one project, yours to keep. You will survey a patch of ground and put it on a résumé. Today you plan it.',
        board: {
          title: 'BIO 304 · Your project: plan the survey',
          lines: [
            'The project: a two-condition survey of one patch of ground',
            'Question, hypothesis and prediction',
            'Method, sample size and random points',
            'Protocol, data sheet and safety',
          ],
        },
      },
      {
        say: 'Pick a patch you may use: your yard, a school field, a community garden. Compare two conditions in it, such as the sunny half against the shady half.',
        board: {
          title: 'Your Patch survey',
          lines: [
            'Patch: a place you may use, about 8 m × 12 m',
            'Two conditions: the sunny half and the shady half',
            'Measure: plant kinds and stems per m²',
            '10 random 1 m² quadrats in each half',
            'One or two visits, a spreadsheet, a one-page report',
          ],
        },
      },
      { say: 'Permission first. Use your own yard, or ask the owner or garden manager. On public land check the rules. You will look and count, not dig or collect.' },
      { say: 'A question you can answer: “Are there more plant kinds per square meter in the sunny half of my patch than the shady half?” It has a number.' },
      {
        say: 'Now the three sentences every study needs, the same ones you practiced in unit one: a question, a hypothesis that could be wrong, and a prediction.',
        board: {
          title: 'Question, hypothesis, prediction',
          lines: [
            'Question: more plant kinds per m² in sun than in shade?',
            'Hypothesis: sun lets more kinds grow',
            'Prediction: sunny mean kinds > shady mean kinds',
            'It could be wrong: shade may suit ferns and mosses',
          ],
        },
      },
      { say: 'Define each half before you look. The sunny half gets direct sun at noon; the shady half does not. Check on a clear day and sketch the line.' },
      {
        say: 'Pick quadrat spots by chance. Lay a grid in meters over your sketch, and let a spreadsheet pick the coordinates.',
        board: {
          title: 'Random points',
          lines: [
            'Sketch the patch with x from 0–12 m and y from 0–8 m',
            'In a sheet: =RANDBETWEEN(0,11) for x, 0–7 for y',
            'Keep points that fall in the sunny half until you have 10',
            'Repeat for the shady half. Re-roll duplicates or overlaps',
            'Mark each point with a peg or a flagged stick',
          ],
        },
      },
      {
        check: {
          ask: 'Your yard’s shady half is under a tree. What is the best way to choose where each quadrat goes?',
          replies: [
            'Where the plants look most interesting',
            'Along a path where you can walk easily',
            'Random coordinates, re-rolled if they fall outside the half',
            'Wherever the plants grow thickest',
          ],
          right: 2,
          why: 'Random points give every spot a fair chance. Choosing by eye or by convenience biases the counts, as with the meadow frames in unit two.',
        },
      },
      { say: 'Why ten a half? A pilot tells you. If your first visit shows wide variation, you will add quadrats. Lesson nine’s sample-size rule is your guide.' },
      { say: 'Now the protocol, one page: what you count, the quadrat size, the edge rule, when you visit, and what to do if a quadrat lands on a path or a rock.' },
      { say: 'Count two things per quadrat: the number of plant kinds, and the stems of the commonest kind. Call an unnamed plant A, B or C, and photograph it.' },
      {
        say: 'Print the data sheet before you go. One row is one quadrat.',
        board: {
          title: 'Data sheet',
          lines: [
            'Date, Visit, Half (sun/shade), Quadrat ID, x, y',
            'Kinds (count)   Commonest kind   Stems of it',
            'Unknown plants: label A, B, C + photo number',
            'Observer, start time, weather, notes',
          ],
        },
      },
      { say: 'Safety: long pants and closed shoes in tall grass, a tick check afterward, know poison ivy where you live, and never taste unfamiliar plants or fungi.' },
      {
        check: {
          ask: 'You want a testable prediction for your question. Which one is it?',
          replies: [
            'Sun is good for plants',
            'Sunny quadrats will average more plant kinds than shady quadrats',
            'Plants like my yard',
          ],
          right: 1,
          why: 'A prediction names what you will measure and which way you expect it to go, so the data can show it wrong. The other two cannot be checked.',
        },
      },
      {
        solve: {
          title: 'How much of the half do you cover?',
          prompt: 'Your patch is 8 m × 12 m, so each half is 48 m². Ten 1 m² quadrats in one half cover what percent of that half? Give one decimal.',
          answer: 20.8,
          tolerance: 0.1,
          unit: 'percent',
          hints: [
            'Ten quadrats of 1 m² cover 10 m².',
            'Divide 10 by 48, then multiply by 100.',
          ],
          solution: '10 ÷ 48 = 0.2083, so about 20.8% of the half. A fifth is a decent sample for a small patch.',
          after: 'About a fifth. Good coverage for a small patch.',
        },
      },
      {
        solve: {
          title: 'Is ten enough?',
          prompt: 'A pilot of six quadrats gives an SD of 1.5 plant kinds per quadrat. You want an SE of 0.5. How many quadrats per half? Use n = (SD ÷ SE)².',
          answer: 9,
          tolerance: 0,
          unit: 'quadrats',
          hints: [
            'Divide the SD by the target SE: 1.5 ÷ 0.5.',
            '1.5 ÷ 0.5 = 3. Now square it.',
          ],
          solution: '(1.5 ÷ 0.5)² = 3² = 9 quadrats per half. So ten is enough for this target.',
          after: 'Nine. Ten gives you a small margin.',
        },
      },
      {
        note: {
          prompt: 'Write your project’s question, hypothesis and prediction, one line each, in your own words.',
          example: 'Question: more plant kinds per m² in the sunny half of my yard than the shady half? Hypothesis: sun lets more kinds grow. Prediction: sunny quadrats average more kinds.',
        },
      },
      { pause: 'Any questions about your patch, your question or the random points? Ask now. This plan is the one you will follow next.' },
    ],
    recap: [
      'Your project: one patch, two conditions, 10 random 1 m² quadrats in each, counting plant kinds and stems.',
      'Write a question, a hypothesis that could be wrong, and a prediction that names what you will measure.',
      'Choose quadrat points by random numbers, check the sample size with n = (SD ÷ SE)², and re-roll points that fall outside the patch.',
      'Write a one-page protocol and a data sheet before you start, and plan permission and safety.',
    ],
    words: [
      { term: 'prediction', means: 'a specific result you expect if your hypothesis is right, stated before you measure' },
      { term: 'condition', means: 'one of the situations compared in a study, such as sun and shade' },
      { term: 'random points', means: 'locations chosen by chance, so no spot is favored' },
      { term: 'sketch map', means: 'a simple drawing of the study area with the points and conditions marked' },
    ],
    homework: {
      deed: 'Plan your patch survey: patch, question, random points, protocol',
      how: '1. Choose a patch you may use, about 8 m × 12 m, and get permission if it is not yours.\n2. Sketch it, with a grid in meters, and mark where the sun reaches at noon.\n3. Write your question, hypothesis and prediction.\n4. In a spreadsheet use =RANDBETWEEN to make 10 random points for each half. Mark them on the sketch.\n5. Write a one-page protocol and make a data sheet with the columns from today’s board.\n6. Save the sketch, protocol and sheet in one folder.',
    },
  },

  // ───────────────────────── 14 ─────────────────────────
  {
    id: 'bio304-14',
    title: 'Your project: collect the data',
    minutes: 14,
    goals: [
      'Run your protocol exactly as written, edge rule included',
      'Handle unknown plants, zeros and surprises in the field',
      'Record conditions and enter the data the same day',
    ],
    steps: [
      {
        say: 'Today is about doing. Your plan is written. The job now is to follow it, record what is there, and resist improving the method halfway through.',
        board: {
          title: 'BIO 304 · Your project: collect the data',
          lines: [
            'Run the protocol exactly as written',
            'The edge rule, odd plants and surprises',
            'Notes that make the data usable later',
            'Photos, safety and same-day entry',
          ],
        },
      },
      { say: 'Before you leave, pack: protocol, printed data sheet, pencil, quadrat frame, tape measure, phone camera, water, and the list of random points.' },
      {
        say: 'Make a 1 m² frame from four 1 m sticks, or pegged string, or a folding rule. Use the same one for the whole study.',
        board: {
          title: 'Your quadrat',
          lines: [
            'A 1 m × 1 m square: sticks, string or a folding rule',
            'The same frame, the same size, every quadrat',
            'Corner on the marked point, the same corner each time',
            'Photograph from above with a label card in view',
          ],
        },
      },
      { say: 'The edge rule from unit two holds. Count a plant if its stem base is inside or on the top or left edge. Write it on your sheet; never change it.' },
      { say: 'Count kinds first, then stems of the commonest kind. Count what is rooted in the frame, not what hangs over it. Two minutes each, every time.' },
      {
        say: 'Unknown plants: do not pull them. Photograph the whole plant, a leaf and any flower. Name it later with Seek or iNaturalist, and fix every row.',
        board: {
          title: 'An unknown plant',
          lines: [
            'Do not pull it, pick it or taste it',
            'Photograph: the whole plant, a leaf, any flower',
            'Label it Plant A, B or C on the sheet',
            'Name it later; update every row that used the label',
          ],
        },
      },
      { say: 'A quadrat that lands on bare soil, a rock or a path inside your half is a real zero. Record it. Moving it to a better spot is how data gets biased.' },
      {
        check: {
          ask: 'A quadrat lands on bare soil inside the sunny half. What do you do?',
          replies: [
            'Move it a meter to find plants',
            'Skip it and roll again',
            'Record 0 kinds and 0 stems',
            'Count the plants beside it instead',
          ],
          right: 2,
          why: 'Bare soil inside the half is part of the habitat, so zero is the honest count. Moving the frame favors plants, and that is bias.',
        },
      },
      { say: 'A point that falls outside your patch, or on something unusable like a locked shed, is different. Re-roll it, and note in the sheet that you did.' },
      { say: 'Write the conditions every visit: date, start time, weather, and whether the lawn was mowed lately. Two visits compare only if you know what changed.' },
      { say: 'Enter the data the same day. Memory fades and handwriting looks strange tomorrow. Type it into your spreadsheet and keep a photo of the paper.' },
      { say: 'If something goes wrong, write it down. Rain stopped you at quadrat 14. A dog trampled a corner. A note beats a hole. Then carry on or come back.' },
      {
        say: 'Do not change the method partway. Finish the visit as planned, write down the problem, and decide before the next visit. Say so in your report.',
        board: {
          title: 'Field-day rules',
          lines: [
            'Same frame, same edge rule, same time per quadrat',
            'Unknown plant: photo, label A, B, C. Never pull it',
            'Bare ground in the half is a zero. Outside it: re-roll',
            'Write every surprise in the notes',
            'Enter the data the same day',
          ],
        },
      },
      {
        check: {
          ask: 'Halfway through visit 1 you decide a 0.5 m frame would have been better. What is the best move?',
          replies: [
            'Switch frames and keep going',
            'Finish with the same 1 m frame, note the idea and decide before visit 2',
            'Throw away the first half and start over',
          ],
          right: 1,
          why: 'Mixed frames make the data impossible to compare. Finish consistently, write the idea down, and change the method only between visits, saying so in the report.',
        },
      },
      {
        lab: {
          title: 'A practice quadrat',
          at: 0,
          intro: 'Come to the demonstration table. A meadow quadrat is laid out here. Do a dry run of your count before you do it in your own patch.',
          steps: [
            {
              do: 'Lay the frame on the model meadow',
              see: 'Inside the frame: clover, plantain and grass. You see 6 clover plants rooted inside. Two more are on the top and left edges. Two are on the bottom and right edges.',
            },
            {
              do: 'Apply your edge rule',
              ask: 'How many clover plants do you record?',
              replies: ['6', '8', '10'],
              right: 1,
              why: '6 inside plus the 2 on the top and left edges is 8. The two on the bottom and right edges belong to the next quadrat.',
            },
            {
              do: 'Look for plant kinds',
              see: 'You find clover, plantain and a grass, plus one tiny seedling you cannot name. It has two round leaves.',
            },
            {
              do: 'Record the seedling',
              ask: 'What goes on the sheet for the seedling?',
              replies: [
                'Plant A, with a photo and a note about its leaves',
                'Clover, the nearest match',
                'Nothing, since it is too small',
              ],
              right: 0,
              why: 'A temporary label with a photo keeps the plant in the data and lets you name it later. Guessing a name risks a false record, and skipping it loses a kind.',
            },
            {
              do: 'Fill in the sheet',
              ask: 'How many kinds do you record in this quadrat?',
              replies: ['5', '3', '4'],
              right: 2,
              why: 'Clover, plantain, grass and Plant A make four kinds.',
            },
          ],
          record: 'In your own words: write the three rules you will use for edges, unknown plants and zeros.',
          after: 'Rules written before you start keep your data honest, even on a cold, tired morning.',
        },
      },
      {
        solve: {
          title: 'Check your own sheet',
          prompt: 'You recorded the number of plant kinds in ten sunny quadrats: 6, 8, 7, 5, 9, 7, 6, 8, 7, 7. What is the mean number of kinds per quadrat?',
          answer: 7,
          tolerance: 0,
          unit: 'kinds',
          hints: [
            'Add the ten numbers.',
            'The sum is 70. Divide by 10.',
          ],
          solution: '6 + 8 + 7 + 5 + 9 + 7 + 6 + 8 + 7 + 7 = 70. 70 ÷ 10 = 7 kinds per quadrat.',
          after: 'Seven. Do this check on your own sheet before you leave the site.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why do you record a zero, rather than moving a quadrat that lands on bare soil?',
          look: ['bias', 'zero', 'random', 'habitat', 'plants'],
          model: 'Bare soil inside the half is part of the habitat. Moving the frame to find plants would bias the counts upward and spoil the random placement. A zero is a real, honest measurement.',
        },
      },
      { pause: 'Any questions before field day? Ask now. Next lesson you analyze what you collect.' },
    ],
    recap: [
      'Follow the protocol exactly: the same frame, edge rule and time per quadrat. Change nothing partway.',
      'Photograph and label unknown plants as Plant A, B, C. Do not pull or collect them.',
      'Bare ground inside your half is a real zero. A point outside the patch is re-rolled, with a note.',
      'Record conditions and surprises, and enter the data the same day.',
    ],
    words: [
      { term: 'morphospecies', means: 'a kind you can tell apart by its looks but have not yet named' },
      { term: 'field notes', means: 'written records of conditions, problems and observations made during the work' },
      { term: 'observer bias', means: 'a systematic error from what the person doing the counting tends to notice or miss' },
      { term: 'deviation', means: 'something done differently from the written protocol, which must be recorded' },
    ],
    homework: {
      deed: 'Do visit 1: ten random quadrats in each half, entered the same day',
      how: '1. Pack your protocol, data sheet, frame, phone and water. Tell someone where you will be.\n2. Place your frame at your random points, ten in the sunny half and ten in the shady half.\n3. In each, record the number of plant kinds, the commonest kind and its stems, using your edge rule.\n4. Photograph each quadrat from above, and photograph any unknown plant.\n5. Note the weather, time and any surprises.\n6. Check yourself for ticks afterward.\n7. Type the data into your spreadsheet the same day.',
    },
  },

  // ───────────────────────── 15 ─────────────────────────
  {
    id: 'bio304-15',
    title: 'Your project: check, analyze and improve',
    minutes: 14,
    goals: [
      'Clean your data and compute mean, SE and t for each half',
      'State what your design can and cannot claim',
      'Choose the cheapest improvement for the next visit',
    ],
    steps: [
      {
        say: 'You have a spreadsheet of numbers. Do not start with the answer. Start with the data’s health, then find the mean, the SE and the gap.',
        board: {
          title: 'BIO 304 · Your project: check and analyze',
          lines: [
            'Clean the data before you look at results',
            'Mean, SE and the gap for each half',
            'Is the gap real, and what does it cover?',
            'What to improve on the next visit',
          ],
        },
      },
      { say: 'Common slips: a decimal in the wrong place, “Plant A” renamed on one row, dates in two styles, or “sun” on one row and “Sun ” with a space on another.' },
      {
        say: 'Sort and filter to find them. Fix each against the paper sheet, and log every fix. Never overwrite the raw copy.',
        board: {
          title: 'Cleaning checks',
          lines: [
            'Sort each column: is any value far from the rest?',
            'Filter “Half”: are there only two labels?',
            'Count rows: 10 sun and 10 shade?',
            'Compare three rows with the paper sheet',
            'Log every fix in a Changes tab',
          ],
        },
      },
      { say: 'Then summarize. For each half you need n, the mean kinds per quadrat, the SD and the SE: COUNT, AVERAGE, STDEV.S, and SD ÷ √n, as in unit two.' },
      {
        say: 'Here is a worked example with six quadrats a half. Sunny kinds: 6, 8, 7, 5, 9, 7. Shady: 4, 5, 3, 6, 4, 4.',
        board: {
          title: 'Worked example (6 per half)',
          lines: [
            'Sunny: mean 7.00, SD 1.41, SE 0.58',
            'Shady: mean 4.33, SD 1.03, SE 0.42',
            'Gap = 2.67 kinds per quadrat',
            'SE of gap = √(0.58² + 0.42²) = 0.72, so t = 3.7',
          ],
        },
      },
      {
        say: 'With six a side the bar is about 2.4, as in unit two, so 3.7 is beyond what chance usually gives. Your ten a side puts the bar near 2.1.',
        board: {
          title: 'What your t means',
          lines: [
            'Small samples: the bar is about 2.4 (6 a side)',
            'Ten a side: the bar is about 2.1',
            'Beyond the bar: chance alone rarely gives this gap',
            'Under the bar: too noisy to tell, not “no difference”',
          ],
        },
      },
      { say: 'Ask whether the gap matters too. Two more kinds per square meter is easy to see. A gap of 0.1 kinds may be significant yet not worth a sentence.' },
      { say: 'Now the limit that matters. Your quadrats are replicates in ONE patch, so the result is about this patch. Other places need several patches.' },
      { say: 'That is still a good result: a real finding about your yard, honestly stated. A claim about all yards would be pseudoreplication, from unit one.' },
      {
        check: {
          ask: 'You found more plant kinds in the sunny half of your yard. Which claim does your design support?',
          replies: [
            'In this yard, sunny quadrats had more plant kinds than shady ones',
            'Sunny yards have more plant kinds than shady yards',
            'Shade reduces plant diversity everywhere',
          ],
          right: 0,
          why: 'Your replicates are quadrats in one patch, so the claim is about that patch. To speak about yards in general you would need many patches as replicates.',
        },
      },
      { say: 'Write the claim before you write the graph. A clear sentence about what your design shows keeps the picture from claiming more than the numbers do.' },
      { say: 'Look for bias, too. Did you search longer in the open? Are plants easier to spot in sun? Were visits at different hours? Say which way each pushes.' },
      { say: 'Then decide what to improve, and take the cheapest option: another season, more quadrats in the noisier half, or one more patch.' },
      {
        check: {
          ask: 'The SE for the shady half is much larger than for the sunny half. What is a sensible fix?',
          replies: [
            'Drop the shady data',
            'Add more quadrats in the shady half',
            'Keep only the best quadrats',
            'Average the two SEs',
          ],
          right: 1,
          why: 'More quadrats shrink the SE of the noisier half. Dropping data or keeping the best quadrats is cherry-picking.',
        },
      },
      {
        solve: {
          title: 'The SE of the sunny half',
          prompt: 'The sunny kinds per quadrat are 6, 8, 7, 5, 9 and 7, with a mean of 7 and an SD of 1.41. Find the SE of the mean to two decimals.',
          answer: 0.58,
          tolerance: 0.01,
          hints: [
            'SE = SD ÷ √n, with n = 6 quadrats. √6 is about 2.449.',
            '1.41 ÷ 2.449.',
          ],
          solution: 'SE = 1.41 ÷ √6 = 1.41 ÷ 2.449 = 0.576, about 0.58.',
          after: '0.58. That goes on the graph as the error bar.',
        },
      },
      {
        solve: {
          title: 'How big is the gap in SEs?',
          prompt: 'Sunny: mean 7.00, SE 0.58. Shady: mean 4.33, SE 0.42. Find t = gap ÷ √(SE₁² + SE₂²), to one decimal.',
          answer: 3.7,
          tolerance: 0.1,
          hints: [
            'The gap is 7.00 − 4.33 = 2.67. Square the SEs: 0.3364 and 0.1764.',
            'Add them for 0.5128, take the root, 0.716. Then 2.67 ÷ 0.716.',
          ],
          solution: 'SE of gap = √(0.3364 + 0.1764) = √0.5128 = 0.716. t = 2.67 ÷ 0.716 = 3.73, about 3.7.',
          after: '3.7. Run your own numbers the same way.',
        },
      },
      {
        note: {
          prompt: 'In your own words, in two sentences: what your design can claim, and what it cannot.',
          example: 'In my yard, sunny quadrats had more plant kinds than shady ones. Because all quadrats are from one patch, I cannot say the same holds for other yards.',
        },
      },
      { pause: 'Any questions about cleaning, the numbers or the limits? Ask now. Next lesson you finish and show your project.' },
    ],
    recap: [
      'Clean before you analyze: sort, filter, compare with the paper sheet, and log every fix. Keep the raw copy.',
      'Summarize each half with n, mean, SD and SE, then compute the gap and t as in unit two.',
      'Quadrats in one patch are replicates of that patch only. State the claim your design supports, and no wider one.',
      'Choose the cheapest improvement: more quadrats where it is noisy, another season, or another patch.',
    ],
    words: [
      { term: 'data cleaning', means: 'finding and fixing typos, inconsistent labels and other errors in a data set, with a record of each fix' },
      { term: 'change log', means: 'a list of every correction made to the data, with the date and reason' },
      { term: 'inference', means: 'the conclusion a study’s design allows you to draw, and how far it reaches' },
      { term: 'bias', means: 'a systematic push in one direction in the data or the method' },
    ],
    homework: {
      deed: 'Clean your data, compute mean, SE and t, and write your claim',
      how: '1. Copy your raw data to a new tab, then clean the copy: check labels, sort for outliers, compare a few rows with the paper sheet.\n2. List every fix on a Changes tab.\n3. For each half, compute n, mean, SD and SE. Compute the gap and t.\n4. Write two sentences: what your design can claim, and what it cannot.\n5. Write down any bias you can see and which way it pushes.\n6. Choose one improvement, and do it if you have time, such as five more quadrats in the noisier half.',
    },
  },

  // ───────────────────────── 16 ─────────────────────────
  {
    id: 'bio304-16',
    title: 'Your project: finish and show it',
    minutes: 14,
    goals: [
      'Make a one-page report with a graph and honest limits',
      'Share the work and keep it in a portfolio',
      'Describe the project on a résumé and in an interview, and choose what to learn next',
    ],
    steps: [
      {
        say: 'You are at the end. Your work matters only if someone can read it in two minutes. Today you turn a spreadsheet into one page and decide who sees it.',
        board: {
          title: 'BIO 304 · Your project: finish and show it',
          lines: [
            'The one-page report: graph, results, honest limits',
            'Showing it: sharing and a portfolio',
            'Your résumé line and your interview story',
            'What to learn next',
          ],
        },
      },
      {
        say: 'The report mirrors the site report from unit three. One page: question, methods in three lines, a graph, results, limits, and what next.',
        board: {
          title: 'One-page report',
          lines: [
            'A title that states the question or the finding',
            'Methods: patch, dates, 10 random 1 m² per half',
            'Graph: mean ± SE for each half',
            'Results sentence: means, SE, n and the gap',
            'Limits and a next step',
          ],
        },
      },
      { say: 'The graph: two bars of mean kinds per quadrat, with error bars of one SE. Label both axes with units. No error bars hides how sure you are.' },
      { say: 'Select the two means, insert a column chart, add error bars of one SE. Excel can point to two SE cells; Sheets takes one value a series.' },
      { say: 'The results sentence is from unit two: “Sunny quadrats averaged 7.0 ± 0.6 kinds (SE, n = 6), shady 4.3 ± 0.4 (n = 6), a gap of 2.7.” Then one limit.' },
      { say: 'Be honest about what you did not do: one patch, one or two visits, and a kind count that depends on your plant identification. Say it plainly.' },
      {
        check: {
          ask: 'Which sentence best belongs in the results of your report?',
          replies: [
            'Sun is better for plants.',
            'Sunny quadrats averaged 7.0 ± 0.6 kinds (SE, n = 6) and shady 4.3 ± 0.4 (n = 6).',
            'I found lots of plants in the sun.',
          ],
          right: 1,
          why: 'Results state what you measured, with means, SE and n, so a reader can judge it. The others are opinion or vague.',
        },
      },
      { say: 'Now showing it. Send the page to a real person: a teacher, the land trust, a garden club, family. Ask for one question. It is practice for employers.' },
      { say: 'If you photographed plants with a date and place, you can post observations on iNaturalist, where others may confirm names. Hide any rare place.' },
      { say: 'For a portfolio, keep the report, the spreadsheet with README and change log, a photo of the patch, and the protocol in one folder shared by link.' },
      {
        say: 'On a résumé a project is a strong verb, what you did, a number and the result. Not “responsible for looking at plants.” Name method and numbers.',
        board: {
          title: 'A résumé line',
          lines: [
            'Verb: Designed, Surveyed, Measured, Analyzed',
            'What: a two-habitat plant survey, 20 random 1 m² quadrats',
            'Number: 7.0 against 4.3 kinds per quadrat',
            'Result: about 60% more kinds in sun, in one yard',
            'Keep it to one or two lines',
          ],
        },
      },
      { say: 'In an interview you will hear, “Tell me about a project.” Use four beats: the question, what you did, what you found, what next. Say it aloud once.' },
      { say: 'The “what next” is where you shine. Say what the limits taught you: more patches, other seasons, a better identification guide, a statistics course.' },
      {
        say: 'Where do you go from here? Field ecology is learned by doing it again, a little bigger each time.',
        board: {
          title: 'Where to go from here',
          lines: [
            'ENVS 202 Field Methods & GIS; ENVS 302 for water and soil',
            'Learn R or a spreadsheet’s analysis tools for your data',
            'Volunteer: land trust, park, bird count or BioBlitz',
            'Entry jobs: seasonal field technician; federal on USAJOBS.gov',
            'Repeat your project in a new season',
          ],
        },
      },
      {
        check: {
          ask: 'Which résumé line is strongest?',
          replies: [
            'Responsible for surveying plants',
            'Helped with an ecology project',
            'Designed and ran a 20-quadrat plant survey; found about 60% more plant kinds in sun',
            'Interested in ecology and plants',
          ],
          right: 2,
          why: 'It starts with a strong verb and gives the method, the size of the work and a result with a number. The others say little a reader can check.',
        },
      },
      {
        code: {
          title: 'Write your résumé line',
          kind: 'write',
          prompt: 'Write a résumé line for the patch survey in one or two sentences: a strong verb, what you did, a number, and a result.',
          starter: 'Responsible for looking at plants in a yard and doing some research on it.',
          tests: [
            { name: 'Between 18 and 45 words', words: [18, 45] },
            { name: 'One or two sentences', sentences: [1, 2] },
            { name: 'Includes a number', uses: '\\d' },
            { name: 'Names the method or the work', uses: '\\b(quadrats?|plots?|samples?|surveys?|transects?)\\b', flags: 'i' },
            { name: 'Does not start with a weak opener', lacks: '^\\s*(responsible|helped|worked on|assisted|involved)\\b', flags: 'i' },
          ],
          hints: [
            'Start with a verb like Designed, Surveyed or Measured.',
            'Include how many quadrats you used, and what you found, with a number.',
          ],
          solution: 'Designed and ran a two-habitat plant survey with 20 random 1 m² quadrats, and found about 60% more plant kinds in the sunny half than in the shady half of one yard.',
          review: 'Look for a strong opening verb, the method and its size, a number, and a result stated at the right strength.',
          after: 'That line tells an employer what you did, how much, and what you found. Keep it in your résumé.',
        },
      },
      {
        explain: {
          ask: 'In your own words, in three sentences: your project’s question, what you did, and what you found.',
          look: ['quadrat', 'random', 'kinds', 'sun', 'shade'],
          model: 'I asked whether sunny or shady parts of my patch hold more plant kinds. I counted kinds in 10 random 1 m² quadrats in each half. The sunny half averaged more kinds, though my result holds for this one patch.',
        },
      },
      { pause: 'Any questions about your report, your résumé line or what comes next? Ask now. Then finish the project.' },
    ],
    recap: [
      'A one-page report has the question, methods, a graph with error bars, a results sentence with numbers, limits and a next step.',
      'Share the work and keep it in a portfolio folder: report, spreadsheet with README and change log, photos, protocol.',
      'A résumé line is a strong verb, what you did, a number and a result. An interview answer has four beats: question, method, finding, next step.',
      'Keep learning by repeating the project bigger: more patches, other seasons, better tools, a stats course, a volunteer role.',
    ],
    words: [
      { term: 'error bar', means: 'a line on a graph showing how uncertain a mean is, often one standard error' },
      { term: 'portfolio', means: 'a collection of your finished work that you can show to others' },
      { term: 'limitation', means: 'something about the design that restricts what the results can show' },
      { term: 'BioBlitz', means: 'a short event where volunteers and scientists record as many species as they can in one place' },
    ],
    homework: {
      deed: 'Finish your one-page report and share it with one person',
      how: '1. Build a bar graph of the two means with error bars of one SE, with labeled axes.\n2. Write the one-page report: title, methods, graph, a results sentence with means, SE and n, limits and next step.\n3. Write a résumé line for the project.\n4. Put the report, spreadsheet, README, protocol and photos in one folder.\n5. Send the report to one real person and ask for one question about it.\n6. If you have dated photos, post a few observations on iNaturalist.',
      link: 'https://www.inaturalist.org',
    },
  },
];

export const EXAM = [
  {
    ask: 'A population of 200 mice grows by a factor λ = 1.5 each year, with no limits. About how many mice are there after 2 years?',
    replies: ['300', '450', '600', '500'],
    right: 1,
    why: '200 × 1.5 = 300 after year 1, then 300 × 1.5 = 450 after year 2. That is 200 × 1.5². Growth compounds on each year’s new total, so it is not a fixed number added each year.',
  },
  {
    ask: 'A population has N = 500, r = 0.4 per year and carrying capacity K = 1,000. Using dN/dt = rN(1 − N/K), how many individuals does it add per year?',
    replies: ['200', '20', '100', '400'],
    right: 2,
    why: '(1 − 500/1,000) = 0.5, so dN/dt = 0.4 × 500 × 0.5 = 100. At K/2, growth is at its fastest.',
  },
  {
    ask: 'You mark 50 fish, release them, then catch 60 fish and find 12 marked. What is the estimated population?',
    replies: ['250 fish', '600 fish', '120 fish', '3,000 fish'],
    right: 0,
    why: 'N = M × C / R = 50 × 60 / 12 = 250. About one in five fish is marked, and 50 is one fifth of 250.',
  },
  {
    ask: 'Mussels cluster on the best rocks of a shore, and the rest of the shore has very few. This pattern of dispersion is…',
    replies: ['Uniform', 'Random', 'Logistic', 'Clumped'],
    right: 3,
    why: 'Groups packed together near a resource are clumped. Uniform means even spacing, as from territories.',
  },
  {
    ask: 'Two barnacle species compete for space on a shore. When you remove the stronger competitor, the other spreads into more of the shore. This shows that its…',
    replies: [
      'Fundamental niche is smaller than its realized niche',
      'Realized niche was smaller than its fundamental niche',
      'Niche never changes',
      'Realized niche was larger than it could use',
    ],
    right: 1,
    why: 'Competition shrank where it actually lived, its realized niche, below what it could use without rivals, its fundamental niche.',
  },
  {
    ask: 'Removing one sea star species from a rocky shore lets mussels take over and the number of species falls sharply. The sea star is a…',
    replies: ['Keystone species', 'Pioneer species', 'Parasite of mussels', 'Competitor of the mussels'],
    right: 0,
    why: 'A keystone species affects its community far more than its numbers suggest. Here the sea star eats mussels that would otherwise crowd out other species.',
  },
  {
    ask: 'Community 1 has four species with 25 individuals each. Community 2 has four species with 97, 1, 1 and 1. Which is more diverse by Simpson’s 1 − D?',
    replies: [
      'Community 2, because ties are weaker',
      'They are equal, since both have four species',
      'It depends on the area sampled',
      'Community 1, because its individuals are spread evenly',
    ],
    right: 3,
    why: 'Richness is equal, but community 1 has 1 − D = 0.75 and community 2 about 0.06. Evenness is what separates them.',
  },
  {
    ask: 'A wildfire burns a forest, but the soil and many roots and seeds survive. What follows?',
    replies: [
      'Primary succession, from lichens on bare rock',
      'No succession, since fire ends the community',
      'Secondary succession, because soil and seeds remain',
      'A stable climax in one year',
    ],
    right: 2,
    why: 'Where soil and seeds remain, succession begins at a later stage and moves much faster than primary succession.',
  },
  {
    ask: 'A food chain starts with 5,000 kJ in plants and passes about 10% up each step: plants → insects → frogs. How much energy reaches the frogs?',
    replies: ['50 kJ', '500 kJ', '5 kJ', '1,000 kJ'],
    right: 0,
    why: '5,000 × 0.1 = 500 kJ in insects, and 500 × 0.1 = 50 kJ in frogs. Most energy is lost as heat at each step.',
  },
  {
    ask: 'To test whether burning helps native grass, a team burns one big plot and leaves another unburned, then counts grass in 40 squares in each. What is the main flaw?',
    replies: [
      'Forty squares is too many',
      'They should not have a control',
      'The units are squares, not plots, so there is no real replication',
      'Fire cannot be studied',
    ],
    right: 2,
    why: 'The treatment was applied to one plot per condition, so there is one replicate each. Squares in the same plot are pseudoreplicates. The study needs several burned and several unburned plots.',
  },
  {
    ask: 'Eight 1 m² quadrats in a 120 m² plot average 3.5 plants each. What is the estimated number of plants in the plot?',
    replies: ['35', '240', '420', '3,500'],
    right: 2,
    why: 'Mean per m² times area: 3.5 × 120 = 420 plants. Report it with its SE, since it is an estimate from a sample.',
  },
  {
    ask: 'A pilot shows an SD of 6 plants per m². You want an SE of 2. Using n = (SD ÷ SE)², how many quadrats do you need?',
    replies: ['9', '3', '36', '18'],
    right: 0,
    why: '(6 ÷ 2)² = 3² = 9 quadrats. Halving the target SE to 1 would take (6 ÷ 1)² = 36.',
  },
  {
    ask: 'You mark 30 animals, then catch 40 and find 5 marked. By the Chapman estimate (M + 1)(C + 1) ÷ (R + 1) − 1, what is N?',
    replies: ['240', 'About 211', '150', '1,200'],
    right: 1,
    why: '(31)(41) ÷ 6 − 1 = 1,271 ÷ 6 − 1 ≈ 210.8. The plain M × C ÷ R gives 240, which runs high when so few are recaptured.',
  },
  {
    ask: 'A population grows continuously at r = 0.07 per year. About how long does it take to double? (ln 2 = 0.693)',
    replies: ['5 years', '7 years', '14 years', 'About 10 years'],
    right: 3,
    why: '0.693 ÷ 0.07 ≈ 9.9, so about 10 years. The quick rule of 70 gives the same: 70 ÷ 7.',
  },
  {
    ask: 'Site A has 10 plant species and site B has 14. They share 6. What is the Sørensen similarity, S = 2c ÷ (a + b)?',
    replies: ['0.43', '0.60', '0.50', '0.25'],
    right: 2,
    why: 'S = 2 × 6 ÷ (10 + 14) = 12 ÷ 24 = 0.50. Half of the combined species list is shared.',
  },
  {
    ask: 'Two groups of six differ by 4 units, and each mean has an SE of 2, so t is about 1.4 (the bar is near 2.4). What is the fair reading?',
    replies: [
      'This proves the groups are the same',
      'The gap is not clearly beyond chance; more data would help',
      'The gap is certainly real',
      'The test must be wrong with small samples',
    ],
    right: 1,
    why: 'A t below the bar means the data are too noisy to show a difference. It does not prove no difference, so collect more data before concluding.',
  },
  {
    ask: 'A plant is present but is detected with p = 0.5 per visit. After three visits that find nothing, what is the chance it was missed all three times?',
    replies: ['12.5%', '50%', '87.5%', '25%'],
    right: 0,
    why: '(1 − 0.5)³ = 0.125. That is why a report states how many visits were made, and never says “absent”.',
  },
  {
    ask: 'A fish population has r = 0.2 and K = 1,500. Using MSY = rK ÷ 4, what is the maximum sustainable yield per year?',
    replies: ['300', '150', '30', '75'],
    right: 3,
    why: '0.2 × 1,500 ÷ 4 = 75. Managers usually set the harvest a bit lower, because r and K are only estimates.',
  },
  {
    ask: 'Native species per plot at a restored site rose from 2 to 6. At a control site they rose from 3 to 4. What is the BACI effect?',
    replies: ['4', '3', '1', '2'],
    right: 1,
    why: 'Change at the restored site minus change at the control: (6 − 2) − (4 − 3) = 4 − 1 = 3 species per plot. The control caught the change that happened anyway.',
  },
  {
    ask: 'You count plants in 10 quadrats in the sunny half and 10 in the shady half of ONE yard, and sunny is higher. What can you fairly claim?',
    replies: [
      'Sunny yards have more plant kinds than shady yards',
      'Shade reduces plant diversity everywhere',
      'In this yard, sunny quadrats had more plant kinds than shady ones',
      'Nothing at all, since the quadrats are random',
    ],
    right: 2,
    why: 'The quadrats are replicates within one patch, so the result is about that patch. Claims about yards in general would need many patches as replicates.',
  },
];
