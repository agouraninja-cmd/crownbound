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
];
