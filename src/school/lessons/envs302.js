// ENVS 302 — Water & Soil Resources. Professor Bram Haverkamp, the Compass Room
// (the Hall of Natural Sciences). Watersheds and the water budget, water quality
// and treatment, soil structure, erosion and fertility, and contamination and
// cleanup. Stations: 0 the demonstration table (the jar test: alum clears muddy
// water), 1 the stream table (rain on a watershed with pavement; a leak, its
// plume and a pumping well), 2 the sample shelf (Marisol's soil settling jar).
// The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'envs302-1',
    title: 'Watersheds and the water budget',
    minutes: 13,
    goals: [
      'Draw and describe a watershed, its divide and its outlet',
      'Balance a water budget: precipitation, evapotranspiration and runoff',
      'Say why pavement sends a bigger, faster flood down the stream',
    ],
    steps: [
      {
        say: "Welcome back to the Compass Room. Everything in this class starts with one question: where does the water go? Let's learn to follow it.",
        board: {
          title: 'ENVS 302 · Lesson 1: Watersheds and the water budget',
          lines: [
            'A watershed: all the land that drains to one point',
            'Water takes one of a few paths over, in and out',
            'The water budget: what comes in, what goes out',
            'Pavement changes the paths',
          ],
        },
      },
      { say: 'Pour a bucket on any hillside and the water runs downhill to a creek. Every bit of land drains to some creek or lake. That land is its watershed.' },
      {
        say: 'A watershed is ringed by high ground called the divide. Rain just inside the divide drains to your outlet. Rain just outside goes elsewhere.',
        board: {
          title: 'Parts of a watershed',
          lines: [
            'Divide (ridge): the high line around the edge',
            'Outlet: the point where all of it leaves',
            'Tributary: a smaller stream joining a bigger one',
            'Nested: small watersheds sit inside big ones',
            'USGS names them with a HUC (hydrologic unit code)',
          ],
        },
      },
      { say: 'Watersheds nest. Your creek’s sits inside a river’s, inside a basin like the Mississippi’s. Pollution upstream is everyone’s problem downstream.' },
      { say: 'Once rain lands, it has choices. Some soaks in, some runs over the surface, some is taken up by plants and goes back to the air.' },
      {
        say: 'Water that soaks in can reach the water table and become groundwater. It seeps into streams slowly, which is why many keep flowing in dry weeks.',
        board: {
          title: 'Where a raindrop goes',
          lines: [
            'Evapotranspiration (ET): evaporation + plants releasing water',
            'Infiltration: soaking into the soil',
            'Runoff: flowing over the surface into streams',
            'Groundwater: below the water table; feeds streams as baseflow',
          ],
        },
      },
      {
        check: {
          ask: 'It has not rained in three weeks, but the creek still flows. Where does most of that water likely come from?',
          replies: [
            'Groundwater seeping in as baseflow',
            'Surface runoff from last month',
            'Dew on the leaves',
          ],
          right: 0,
          why: 'Soil and aquifers act like a slow tank. They feed the stream between storms. That slow supply is called baseflow. Runoff is brief and ends soon after the rain stops.',
        },
      },
      {
        say: 'Now bookkeeping. Over a year, what falls on a watershed must go somewhere or be stored. That is a water budget, and it works like a bank account.',
        board: {
          title: 'The water budget',
          lines: [
            'P = ET + Q + ΔS',
            'P = precipitation (rain and snow)',
            'ET = evapotranspiration · Q = streamflow out',
            'ΔS = change in storage (soil, groundwater, snowpack)',
            'Over many years ΔS is near 0, so P ≈ ET + Q',
          ],
        },
      },
      { say: 'Depth is the handy unit. Say 1,000 millimeters of rain fell. Plants and evaporation sent 600 back to the air. Whatever is left must have run off.' },
      { say: 'To turn a depth into a volume, multiply by the area. One millimeter over one square kilometer is 1,000 cubic meters. Try a whole watershed.' },
      {
        solve: {
          title: 'How much leaves the watershed?',
          prompt: 'A 250 km² watershed gets 1,000 mm of precipitation a year. Evapotranspiration takes 600 mm, and storage does not change. How many million cubic meters of water leave as streamflow in a year?',
          answer: 100,
          tolerance: 0.5,
          unit: 'million m³',
          hints: [
            'Q = P − ET = 1,000 − 600 = 400 mm. Convert to meters: 0.4 m.',
            'Volume = depth × area = 0.4 m × 250,000,000 m² = 100,000,000 m³.',
          ],
          solution: 'Q = 1,000 − 600 = 400 mm = 0.4 m. Area = 250 km² = 250,000,000 m². Volume = 0.4 × 250,000,000 = 100,000,000 m³, or 100 million m³. That is an average flow of about 3.2 m³/s.',
          after: 'A water manager does this arithmetic first: how much is there, before asking who gets to use it.',
        },
      },
      { say: 'Now what happens in a storm. Pavement and roofs do not let water in. It all runs off, quickly, and the stream rises fast and high.' },
      {
        say: 'Engineers estimate the peak with the rational method. A runoff coefficient C says how much of the rain runs off: low for grass, high for pavement.',
        board: {
          title: 'Rational method: peak flow',
          lines: [
            'Q (cubic feet per second) = C × i × A',
            'i = rain intensity, inches per hour · A = area, acres',
            'C: grass about 0.2 · roofs and pavement 0.9',
            '5 acres of pavement at 2 in/hr: 0.9 × 2 × 5 = 9 cfs',
          ],
        },
      },
      {
        lab: {
          title: 'Rain on a small watershed',
          at: 1,
          intro: 'Come to the stream table. We have built a small basin out of sand, with a channel down the middle. Time for rain.',
          steps: [
            {
              do: 'Look at the sand basin',
              see: 'Two sloping sides of damp sand meet in a narrow channel. A ridge of sand runs all around the rim of the basin. A second, separate channel runs behind the ridge.',
            },
            {
              do: 'Sprinkle rain on the bare sand',
              see: 'The water darkens the sand and mostly soaks in. A thin, steady trickle reaches the channel after a minute, and the flow is gentle.',
            },
            {
              do: 'Lay a plastic sheet over the left slope and sprinkle again',
              see: 'On the plastic, water runs off at once. Within seconds the channel swells to a brown, fast surge, then falls just as fast when the sprinkling stops.',
            },
            {
              do: 'Compare the two responses',
              ask: 'Which slope sends the higher, faster peak into the channel?',
              replies: [
                'The plastic-covered slope, standing in for pavement',
                'The bare sand slope',
                'Both the same; only the amount of rain matters',
              ],
              right: 0,
              why: 'Water cannot soak into plastic or pavement, so nearly all of it runs off at once. Bare soil absorbs and releases water slowly. Paving raises flood peaks and shortens the time between rain and flood.',
            },
            {
              do: 'Sprinkle on the far side of the ridge',
              see: 'That water runs down the back of the ridge into the second channel, never touching yours.',
            },
            {
              do: 'Name the ridge',
              ask: 'Why did the rain on the far side not reach your channel?',
              replies: [
                'It evaporated first',
                'It fell on the other side of the divide and drains to a different outlet',
                'The plastic sheet blocked it',
              ],
              right: 1,
              why: 'The ridge is the divide. A watershed contains only the land that drains to its own outlet. Rain just across the divide belongs to a neighboring watershed.',
            },
          ],
          record: 'In your own words: how would a new parking lot change the creek below it?',
          after: 'Cities spend billions on storm drains, retention ponds and rain gardens to make up for what pavement takes away.',
        },
      },
      {
        check: {
          ask: 'A 5-acre meadow (C = 0.2) is paved over (C = 0.9). With the same storm, the peak flow becomes how many times larger?',
          replies: ['2 times', '4.5 times', '0.2 times', '9 times'],
          right: 1,
          why: 'Q = C × i × A, and only C changed, so the ratio is 0.9 ÷ 0.2 = 4.5. Real paving also speeds up the water, so the true peak is often worse.',
        },
      },
      {
        explain: {
          ask: 'In your own words: what is a watershed, and why does what happens upstream matter to someone downstream?',
          look: ['divide', 'drains', 'outlet', 'upstream', 'downstream'],
          model: 'A watershed is all the land that drains to a single outlet, bounded by high ground called the divide. Everything on that land, including pollution and rain runoff, flows downhill to the same stream, so what happens upstream arrives downstream.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time we ask what the water is carrying, and what it takes to make it safe to drink.' },
    ],
    recap: [
      'A watershed is the land that drains to one outlet, bounded by a divide.',
      'Rain soaks in, runs off, or returns to the air; groundwater keeps streams flowing between storms.',
      'The water budget is P = ET + Q + ΔS; multiply a depth by the area for a volume.',
      'Pavement raises runoff (a higher C), so floods peak higher and faster.',
    ],
    words: [
      { term: 'watershed', means: 'all the land that drains to one stream, lake or outlet' },
      { term: 'divide', means: 'the high ground that separates one watershed from the next' },
      { term: 'evapotranspiration', means: 'water returned to the air by evaporation and by plants' },
      { term: 'baseflow', means: 'the slow groundwater supply that keeps a stream running between storms' },
      { term: 'water budget', means: 'an accounting of water in, water out and water stored' },
      { term: 'runoff coefficient', means: 'C: the share of rain that runs off a surface' },
    ],
    homework: {
      deed: 'Find your watershed and one thing about it',
      how: 'Use the EPA’s How’s My Waterway (or USGS StreamStats) to look up your address. Write down the name of your local stream or river, the larger watershed it belongs to, and whether the site lists the water as impaired for anything. Then walk or look at the nearest storm drain and note where you think it empties.',
      link: 'https://mywaterway.epa.gov/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'envs302-2',
    title: 'Water quality and treatment',
    minutes: 14,
    goals: [
      'Name the main water pollutants and what each does to a stream',
      'Explain how a treatment plant turns muddy water into drinking water',
      'Calculate a pollutant load in pounds per day',
    ],
    steps: [
      {
        say: 'Last time we followed the water. Now we look at what is in it. Clear is not clean, and clean-looking is not always safe.',
        board: {
          title: 'ENVS 302 · Lesson 2: Water quality and treatment',
          lines: [
            'Physical, chemical and biological quality',
            'Nutrients, oxygen and bacteria',
            'Treatment: coagulate, settle, filter, disinfect',
            'Loads: concentration × flow',
          ],
        },
      },
      { say: 'Water quality means whether it suits a use: fishing, swimming or drinking. The same water can be fine for a trout and unsafe for a baby.' },
      { say: 'Scientists sort it three ways: physical, like warmth and clarity; chemical, like acidity and nutrients; and biological, like bacteria and insects.' },
      { say: 'Nutrients are the top problem in many U.S. waters. Nitrogen and phosphorus are fertilizer. In a lake they feed algae, the start of a bad chain.' },
      {
        say: 'Algae bloom, then die. Bacteria feed on the dead algae and use up the oxygen. Fish suffocate. This chain is called eutrophication.',
        board: {
          title: 'Eutrophication',
          lines: [
            '1. Too much nitrogen and phosphorus enters the water',
            '2. Algae bloom',
            '3. Algae die and sink; bacteria decompose them',
            '4. Decomposition uses up dissolved oxygen',
            '5. Low-oxygen "dead zones" and fish kills',
          ],
        },
      },
      {
        check: {
          ask: 'A pond turns green in July, and in August many fish are found dead with the pond smelling foul. What is the most likely link?',
          replies: [
            'Too little sunlight reached the pond',
            'The pond ran out of nutrients',
            'Excess nutrients fed algae, whose decay used up the oxygen',
          ],
          right: 2,
          why: 'Extra nitrogen and phosphorus feed an algal bloom. When the algae die, bacteria use oxygen to decompose them, and fish suffocate. The bloom comes first; the oxygen crash follows.',
        },
      },
      {
        say: 'Germs are hard to test for one by one, so we count an indicator: E. coli, a bacterium from the guts of warm-blooded animals. It signals fecal waste.',
        board: {
          title: 'Some numbers to know',
          lines: [
            'Nitrate in drinking water: limit 10 mg/L as nitrogen',
            'Arsenic in drinking water: limit 10 µg/L',
            'E. coli swimming guidance: about 126 per 100 mL (average)',
            'Check your state: limits differ for lakes and for beaches',
          ],
        },
      },
      { say: 'The nitrate limit protects infants. Too much in a baby’s formula can keep blood from carrying oxygen, a condition called blue baby syndrome.' },
      {
        say: 'How does a plant turn river water into tap water? Four steps in order. Learn them and you can read any treatment plant’s sign.',
        board: {
          title: 'Drinking water treatment',
          lines: [
            '1. Coagulation: add alum so tiny particles clump',
            '2. Flocculation and settling: slow stirring, then rest',
            '3. Filtration: sand and gravel catch what is left',
            '4. Disinfection: chlorine or UV kills germs',
          ],
        },
      },
      { say: 'Mud particles carry a small charge and push each other apart, so they stay afloat. Alum cancels the charge and they clump into flocs that sink.' },
      {
        lab: {
          title: 'The jar test',
          at: 0,
          intro: 'Come to the demonstration table. Four jars of the same muddy river water, and one chemical. This is how plants pick their dose.',
          steps: [
            {
              do: 'Dose the jars with alum: 0, 10, 20 and 30 mg/L',
              see: 'Four identical jars of cloudy tan water. You add a measured squirt of alum solution to each and note the doses on the lids. The raw water reads 38 NTU of turbidity.',
            },
            {
              do: 'Mix fast for one minute, then slowly for twenty',
              see: 'The fast stir spreads the chemical. During the slow stir, tiny flecks join into larger, feathery flocs in the jars with alum. The jar with no alum stays uniformly cloudy.',
            },
            {
              do: 'Let the jars settle for thirty minutes',
              see: 'The 0 jar is still murky. The 10 jar is hazy with fine specks. The 20 jar has big flocs on the bottom and clear water above. The 30 jar is also clear but not clearer.',
            },
            {
              do: 'Read the turbidity of each jar',
              see: 'The 0 jar reads 36 NTU. The 10 jar reads 9. The 20 jar reads 1.1. The 30 jar reads 1.0.',
            },
            {
              do: 'Choose the dose for the plant',
              ask: 'Which dose should the plant use?',
              replies: [
                '30 mg/L, since it is clearest by a hair',
                '20 mg/L, the lowest dose that gives clear water',
                '0 mg/L, since it is cheapest',
              ],
              right: 1,
              why: 'Both 20 and 30 reach about the same clarity, so the extra chemical in 30 is wasted money and uses up more of the water’s alkalinity. Plants pick the lowest dose that does the job.',
            },
          ],
          record: 'In your own words: why do the particles settle only after alum is added?',
          after: 'Real plants run jar tests whenever the river changes, because a storm can change the best dose in a day.',
        },
      },
      { say: 'The last step, disinfection, keeps going after the plant. A small chlorine residual stays in the pipes to guard the water on its way to your tap.' },
      {
        check: {
          ask: 'A plant adds 2.5 mg/L of chlorine. The water uses up 2.0 mg/L killing germs and reacting. What is the chlorine residual?',
          replies: ['0.5 mg/L', '4.5 mg/L', '2.0 mg/L'],
          right: 0,
          why: 'Dose = demand + residual, so residual = 2.5 − 2.0 = 0.5 mg/L. The residual is the chlorine left over to protect the water in the pipes.',
        },
      },
      { say: 'Wastewater is treated too, before it returns to the river. Primary treatment settles out solids. Secondary uses microbes to eat dissolved waste.' },
      { say: 'Advanced steps then remove nutrients like phosphorus and nitrogen, and a final disinfection step protects the river.' },
      { say: 'Regulators track how much of a pollutant a plant releases. That is a load: the concentration times the flow, which tells you how much really went in.' },
      {
        solve: {
          title: 'Phosphorus load from a plant',
          prompt: 'A sewage plant discharges 4 million gallons a day (MGD) with 3 mg/L of phosphorus. Load in pounds per day = concentration (mg/L) × flow (MGD) × 8.34. How many pounds per day is that?',
          answer: 100,
          tolerance: 1,
          unit: 'lb/day',
          hints: [
            'Multiply the three numbers: 3 × 4 × 8.34.',
            '3 × 4 = 12, and 12 × 8.34 is about 100.',
          ],
          solution: 'Load = 3 mg/L × 4 MGD × 8.34 = 100.08 lb/day, so about 100 pounds of phosphorus a day. (8.34 is the pounds in a gallon of water, with the unit conversions folded in.)',
          after: 'Cut the concentration to 1 mg/L and the load drops by two thirds. That is how many cleanup plans for lakes are set.',
        },
      },
      {
        note: {
          prompt: 'Write the four treatment steps in order, with a few words on what each removes.',
          example: 'Coagulate (clump), settle (heavy flocs), filter (small bits), disinfect (germs).',
        },
      },
      { pause: PAUSE },
      { say: 'Your tap water comes with a yearly report on all this. Next time: the soil, and why the field next to the stream matters so much.' },
    ],
    recap: [
      'Quality is judged by use; the main problems are nutrients, low oxygen and bacteria.',
      'Eutrophication: nutrients, an algal bloom, decay that uses up oxygen, and a fish kill.',
      'Treatment: coagulate, flocculate and settle, filter, then disinfect; the jar test picks the dose.',
      'Load in lb/day = concentration (mg/L) × flow (MGD) × 8.34.',
    ],
    words: [
      { term: 'eutrophication', means: 'too many nutrients cause algal blooms and then low oxygen' },
      { term: 'E. coli', means: 'a gut bacterium used as an indicator of fecal contamination' },
      { term: 'coagulation', means: 'adding a chemical so tiny suspended particles clump together' },
      { term: 'turbidity', means: 'cloudiness of water, measured in NTU' },
      { term: 'chlorine residual', means: 'the small amount of chlorine left in treated water to guard the pipes' },
      { term: 'load', means: 'the amount of a pollutant carried: concentration times flow' },
    ],
    homework: {
      deed: 'Read your water utility’s yearly quality report',
      how: 'Search for your water utility’s Consumer Confidence Report; utilities must publish one every year. Find the source of your water, the nitrate value if listed, and any contaminant that was above a limit. Write three plain sentences on what the report says about your water.',
      link: 'https://www.epa.gov/ccr',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'envs302-3',
    title: 'Soil structure, erosion and fertility',
    minutes: 14,
    goals: [
      'Describe soil layers, texture and structure',
      'Say how soil holds nutrients and why pH matters',
      'Estimate soil loss with the universal soil loss equation',
    ],
    steps: [
      {
        say: 'Look at the soil cores on the wall. A soil is not just dirt. It is a living layer that took centuries to build and feeds nearly everything we eat.',
        board: {
          title: 'ENVS 302 · Lesson 3: Soil',
          lines: [
            'Layers (horizons) from topsoil to rock',
            'Texture, structure and organic matter',
            'Nutrients, pH and fertility',
            'Erosion and how to hold soil in place',
          ],
        },
      },
      {
        say: 'Dig a pit and you see layers called horizons. The dark top is rich in organic matter. Under it, subsoil. Under that, broken rock, then bedrock.',
        board: {
          title: 'Soil horizons',
          lines: [
            'O: leaf litter and humus',
            'A: topsoil, dark, mixed minerals and organic matter',
            'B: subsoil, where clay and minerals collect',
            'C: broken parent rock · R: bedrock',
          ],
        },
      },
      { say: 'A healthy soil is about half solid and half pore space. The pores hold air and water. Roots, worms and microbes all live in them.' },
      {
        say: 'The mineral part comes in three particle sizes: sand, silt and clay. The mix is the texture, and it controls how fast water moves.',
        board: {
          title: 'Soil texture',
          lines: [
            'Sand: 0.05–2 mm; drains fast, holds little',
            'Silt: 0.002–0.05 mm; smooth, medium',
            'Clay: under 0.002 mm; holds water and nutrients, drains slowly',
            'Loam: a balanced mix of the three, best for farming',
          ],
        },
      },
      { say: 'Particles clump into aggregates, held by roots, fungi and organic matter. That structure leaves channels for water. Compacted soil loses it.' },
      {
        check: {
          ask: 'After a heavy rain, water pools for days on one field but drains in an hour from the sandy field next door. What is the likely difference?',
          replies: [
            'The pooled field is high in clay or compacted, so water moves slowly through it',
            'The pooled field has more sand',
            'The sandy field has no pores',
          ],
          right: 0,
          why: 'Clay particles are tiny with tiny pores, and compaction squeezes pores shut, so water soaks in slowly. Sand has big pores and drains quickly.',
        },
      },
      { say: 'Fertility is about nutrients. Plants need the big three: nitrogen, phosphorus and potassium, the three numbers on a fertilizer bag.' },
      { say: 'Clay and humus carry a negative charge and grab positive nutrient ions like calcium and potassium. How well they do that is cation exchange capacity.' },
      {
        say: 'Soil pH matters too. Most crops do best near a pH of 6 to 7. In acid soil some nutrients lock up. Farmers add lime to raise the pH.',
        board: {
          title: 'Fertility in short',
          lines: [
            'N, P, K: the big three nutrients',
            'Clay and humus hold nutrients (cation exchange)',
            'pH 6–7 is best for most crops',
            'Lime raises pH; organic matter feeds the soil life',
          ],
        },
      },
      { say: 'Now loss. Raindrops splash soil loose, and sheets of water carry it. Then it cuts small channels, rills, and bigger ones, gullies. Wind does it too.' },
      { say: 'In the 1930s drought and plowing stripped the Great Plains: the Dust Bowl. In 1935 the Soil Conservation Service began to teach farmers to hold soil.' },
      {
        say: 'Conservationists estimate loss with the universal soil loss equation. It multiplies five factors, each one something you can measure or change.',
        board: {
          title: 'USLE: A = R × K × LS × C × P',
          lines: [
            'A = soil lost, tons per acre per year',
            'R = rain erosivity · K = how erodible the soil is',
            'LS = slope length and steepness',
            'C = crop cover (bare 1; good cover near 0.05)',
            'P = support practice (contours, terraces; none = 1)',
          ],
        },
      },
      {
        solve: {
          title: 'How much soil is lost?',
          prompt: 'A field has R = 150, K = 0.30, LS = 1.5, C = 0.20 and P = 1.0. Use A = R × K × LS × C × P. How many tons per acre per year of soil does it lose?',
          answer: 13.5,
          tolerance: 0.05,
          unit: 'tons/acre/yr',
          hints: [
            'Multiply all five numbers. Start with 150 × 0.30.',
            '150 × 0.30 = 45; × 1.5 = 67.5; × 0.20 = 13.5; × 1.0 stays 13.5.',
          ],
          solution: 'A = 150 × 0.30 × 1.5 × 0.20 × 1.0 = 13.5 tons per acre per year. Soils can usually tolerate only about 1 to 5 tons per acre per year, depending on the soil, so this loss is far too high.',
          after: 'Now change one factor: a cover crop that cuts C from 0.20 to 0.05. The loss drops to about 3.4 tons.',
        },
      },
      {
        check: {
          ask: 'The field above loses 13.5 tons per acre per year. Which single change would cut that loss the most?',
          replies: [
            'Walking across the field less often',
            'Planting a cover crop to lower C from 0.20 to 0.05',
            'Painting the fence',
          ],
          right: 1,
          why: 'Cutting C by four times cuts the loss by four times, to about 3.4 tons. Cover keeps raindrops and runoff from tearing soil loose. No-till, contour rows and buffer strips work the same way.',
        },
      },
      {
        lab: {
          title: 'The settling jar',
          at: 2,
          intro: 'Come to the sample shelf. Marisol has a tall jar of soil and water, shaken a minute ago. We will read its texture the old way: by waiting.',
          steps: [
            {
              do: 'Shake the jar for a full minute',
              see: 'Soil, water and a drop of dish soap mix into a thick brown cloud. Everything is suspended, and a few dark flecks of plant matter float on top.',
            },
            {
              do: 'Wait 40 seconds and mark the bottom layer',
              see: 'A gritty layer has dropped out already, 2 cm thick. The water above it is still thick with mud. That is the sand.',
            },
            {
              do: 'Wait two hours and mark again',
              see: 'A smooth, paler layer about 1.5 cm thick sits on the sand. That is the silt. The water above is faintly cloudy.',
            },
            {
              do: 'Check the next day and mark the top layer',
              see: 'The water has cleared, leaving a thin, fine layer of clay about 0.5 cm thick on top. Organic bits ride the surface.',
            },
            {
              do: 'Work out the percent sand',
              ask: 'Layers: sand 2 cm, silt 1.5 cm, clay 0.5 cm. About what percent is sand?',
              replies: ['40%', '50%', '75%'],
              right: 1,
              why: 'The total is 2 + 1.5 + 0.5 = 4 cm, and sand is 2 of 4, or 50%. Large particles settle first, because the bigger the grain, the faster it falls.',
            },
          ],
          record: 'In your own words: why do sand, silt and clay settle at different speeds?',
          after: 'The layers are rough, because organic matter and the swelling of clay blur the line. But the method is simple and it is what many farmers use.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why is bare soil on a slope in a rainstorm at such risk, and what two practices protect it?',
          look: ['cover', 'runoff', 'roots', 'erosion', 'raindrops'],
          model: 'With no cover, raindrops knock soil loose and runoff carries it off, and there are no roots to hold it. Cover crops or no-till keep it covered, and contour rows or buffer strips slow the water so soil stays put.',
        },
      },
      { pause: PAUSE },
      { say: 'Soil that washes into a stream becomes mud and carries fertilizer with it. That is how a field becomes a stream problem.' },
    ],
    recap: [
      'Soil has horizons: O, A, B, C and bedrock; the A horizon is the fertile topsoil.',
      'Texture is the mix of sand, silt and clay; structure is how particles clump and leave pores.',
      'Clay and humus hold nutrients; most crops want pH 6 to 7 and the big three: N, P and K.',
      'USLE: A = R × K × LS × C × P; cover and practices cut loss the most.',
    ],
    words: [
      { term: 'horizon', means: 'a distinct layer in a soil profile, such as the A horizon' },
      { term: 'texture', means: 'the mix of sand, silt and clay in a soil' },
      { term: 'aggregate', means: 'a clump of soil particles held together by roots and organic matter' },
      { term: 'cation exchange capacity', means: 'how well a soil holds positively charged nutrients' },
      { term: 'erosion', means: 'the wearing away and carrying off of soil by water or wind' },
      { term: 'cover crop', means: 'a crop grown to protect and feed the soil rather than for harvest' },
    ],
    homework: {
      deed: 'Look up the soil under your feet in Web Soil Survey',
      how: 'Open the USDA Web Soil Survey, draw a small box on a place you know, and read the soil map unit it names. Write down its texture, drainage class and the slope. Then ask: if this were a field, would erosion or ponding be the bigger worry? Give one reason.',
      link: 'https://websoilsurvey.nrcs.usda.gov/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'envs302-4',
    title: 'Contamination and cleanup',
    minutes: 14,
    goals: [
      'Say how a contaminant moves in groundwater and why it lingers',
      'Calculate how fast a plume travels with Darcy’s law',
      'Compare the main cleanup methods and the law behind them',
    ],
    steps: [
      {
        say: 'Last lesson of the term. Water and soil can be fouled in ways that take decades to undo. Today: how pollution moves, and how we clean it.',
        board: {
          title: 'ENVS 302 · Lesson 4: Contamination and cleanup',
          lines: [
            'Where it comes from',
            'How it moves underground',
            'How fast: Darcy’s law',
            'Cleanup methods and the law behind them',
          ],
        },
      },
      {
        say: 'Sources come in two kinds. Point sources, like a leaking tank, have a spot you can mark. Nonpoint ones, like road salt and fertilizer, are spread out.',
        board: {
          title: 'Common contaminants',
          lines: [
            'Petroleum: gasoline leaks; benzene is the worry',
            'Solvents: degreasers, dry-cleaning fluids',
            'Metals: lead, arsenic; they do not break down',
            'Nitrate, salts and pesticides from the land',
            'PFAS: long-lived chemicals from foams and coatings',
          ],
        },
      },
      { say: 'Gasoline is lighter than water and floats on the water table. Many chlorinated solvents are heavier, and sink to the bottom of the aquifer.' },
      {
        say: 'Once in groundwater, a contaminant moves with the flow, spreads out a bit, sticks to soil grains, and in some cases is eaten by microbes.',
        board: {
          title: 'What happens to a plume',
          lines: [
            'Advection: carried along with the moving groundwater',
            'Dispersion: spreads wider and thinner',
            'Sorption: sticks to soil, slowing it down',
            'Biodegradation: microbes break some chemicals down',
          ],
        },
      },
      { say: 'Metals do not degrade. They can only move or be held in place. Petroleum is food for microbes, so given oxygen, it can disappear on its own over time.' },
      {
        check: {
          ask: 'Two leaks reach groundwater: gasoline, and lead from old paint. Which is more likely to shrink over time by natural processes?',
          replies: [
            'Gasoline, since microbes can break it down',
            'Both equally',
            'Lead, since metals are eaten by microbes',
          ],
          right: 0,
          why: 'Microbes use petroleum hydrocarbons as food, especially with oxygen. A metal is an element and cannot be broken down; it can only move, stick or be removed.',
        },
      },
      { say: 'How fast does groundwater move? Henry Darcy worked it out in 1856. It depends on how easily soil passes water and how steeply the water table slopes.' },
      {
        say: 'K is hydraulic conductivity: how easily water flows through ground. i is the gradient, the slope of the water table. n is porosity, the pore share.',
        board: {
          title: 'Darcy’s law: seepage velocity',
          lines: [
            'v = K × i ÷ n',
            'K = hydraulic conductivity (m/day); sand ~ 1–80, clay near 0',
            'i = hydraulic gradient (drop ÷ distance, no units)',
            'n = porosity (pore share; 0.25 to 0.4 in sand)',
          ],
        },
      },
      {
        solve: {
          title: 'How long to the well?',
          prompt: 'A sand aquifer has K = 20 m/day, gradient i = 0.005 and porosity n = 0.25. A gasoline plume sits 100 m upstream of a well. Use v = K × i ÷ n and treat the plume as moving with the water. How many days until it arrives?',
          answer: 250,
          tolerance: 2,
          unit: 'days',
          hints: [
            'First speed: v = 20 × 0.005 ÷ 0.25 meters per day.',
            'v = 0.1 ÷ 0.25 = 0.4 m/day. Time = distance ÷ speed = 100 ÷ 0.4.',
          ],
          solution: 'v = K × i ÷ n = 20 × 0.005 ÷ 0.25 = 0.4 m/day. Time = 100 m ÷ 0.4 m/day = 250 days, about eight months. (Sorption slows many chemicals, so a real plume is often slower.)',
          after: 'Eight months is not long. That is why a monitoring well is placed between a leak and a drinking-water well.',
        },
      },
      {
        lab: {
          title: 'A leak, a plume and a pump',
          at: 1,
          intro: 'Come to the stream table. We have a sand bed with water seeping through, a pretend leaking tank at one end and a well near the other.',
          steps: [
            {
              do: 'Start a steady seep through the sand',
              see: 'Water moves slowly through the sand from the high end to the low end. A perforated tube, the well, is set in the sand near the low end.',
            },
            {
              do: 'Squirt dye in at the leak',
              see: 'A purple blot appears and begins to creep downhill. It stretches into a long plume, and its edges blur wider as it goes.',
            },
            {
              do: 'Plan where to put a monitoring well',
              ask: 'Where would a monitoring well catch the plume first?',
              replies: [
                'Uphill of the leak',
                'Directly downhill of the leak, in the path of the flow',
                'Far off to one side',
              ],
              right: 1,
              why: 'The plume follows the flow. A well downgradient of the leak, in its path, will see it. Uphill or off to the side may read clean for years.',
            },
            {
              do: 'Pump water out of the well',
              see: 'The pump draws the plume toward it and the dye is caught in the pumped water. The sand beyond the well stays clear. The dye keeps coming as long as it is in the sand.',
            },
            {
              do: 'Plug the leak and keep the water moving',
              see: 'The plume thins but does not vanish. Some purple stays stuck on the sand grains and bleeds slowly back into the water long after the leak is closed.',
            },
            {
              do: 'Explain the slow cleanup',
              ask: 'Why can cleanup take years even after the leak is fixed?',
              replies: [
                'The pump is too weak to move water at all',
                'The water is too cold to carry anything',
                'Contaminant stuck to soil releases slowly, so the water keeps picking it up',
              ],
              right: 2,
              why: 'Sorbed contaminant behaves like a slow leak of its own. Pump-and-treat often runs for years because the soil keeps releasing what it has held.',
            },
          ],
          record: 'In your own words: why do you stop the source first, and then clean the plume?',
          after: 'Stop the source first, then deal with the plume. Cleaning a plume with the leak still open is mopping a floor under a running tap.',
        },
      },
      {
        say: 'Cleanup methods fall into a few families. The right one depends on the chemical, the soil, the depth and the budget.',
        board: {
          title: 'Cleanup methods',
          lines: [
            'Excavation: dig it up and haul it away; fast, costly',
            'Pump and treat: pull water out, clean it at the surface',
            'Soil vapor extraction: pull volatile fumes out of soil',
            'Bioremediation: add oxygen or nutrients so microbes eat it',
            'Containment or monitored natural attenuation: leave and watch',
          ],
        },
      },
      {
        check: {
          ask: 'A shallow, small spill of gasoline in sandy soil, far from any well. Which approach is the best first choice?',
          replies: [
            'Dig out the whole county',
            'Pump and treat for centuries',
            'Boost microbes with oxygen, or dig out the small source, and monitor wells',
          ],
          right: 2,
          why: 'Gasoline is food for microbes, and the soil is permeable and the spill small. Oxygen, a limited excavation and monitoring wells are the cost-effective mix. Cleanup matches the chemical and the site.',
        },
      },
      { say: 'Who pays? In 1980 Congress passed CERCLA, the Superfund law. EPA can clean up a site, then recover the cost from the people responsible.' },
      { say: 'Liability under Superfund can be joint and several, so one party may be held for the whole cost. Worst sites go on the National Priorities List.' },
      { say: 'Leaking underground fuel tanks have their own program. Old industrial lots, called brownfields, can be cleaned and reused.' },
      {
        explain: {
          ask: 'In your own words: why is groundwater contamination so hard to clean up compared with a spill on a parking lot?',
          look: ['underground', 'slow', 'soil', 'plume', 'sorb'],
          model: 'The contamination is hidden underground, spreads as a plume, sticks to soil and releases slowly, and groundwater moves slowly, so it can take years to find, contain and flush out. A surface spill can be seen, scooped up and removed.',
        },
      },
      { pause: PAUSE },
      { say: 'You can now follow water from the ridge to the tap, test it, and explain how its trouble is cleaned. Take your boots with you. Good work.' },
    ],
    recap: [
      'Contaminants move with groundwater (advection), spread (dispersion), stick (sorption) and sometimes break down.',
      'Petroleum can be eaten by microbes; metals cannot, so they must be held or removed.',
      'Darcy’s law: v = K × i ÷ n gives how fast a plume moves; time = distance ÷ speed.',
      'Stop the source, then contain or treat the plume; Superfund makes responsible parties pay.',
    ],
    words: [
      { term: 'plume', means: 'a spreading body of contaminated groundwater downstream from its source' },
      { term: 'sorption', means: 'a contaminant sticking to soil particles, which slows it' },
      { term: 'hydraulic conductivity', means: 'K: how easily water flows through a soil or rock' },
      { term: 'bioremediation', means: 'using microbes to break down a contaminant' },
      { term: 'Superfund', means: 'the 1980 law (CERCLA) for cleaning abandoned hazardous waste sites' },
      { term: 'brownfield', means: 'a former industrial site with possible contamination that can be reused' },
    ],
    homework: {
      deed: 'Find the nearest Superfund site and read its cleanup',
      how: 'Use the EPA’s search for Superfund sites where you live. Pick the closest one, then read its summary: what contaminated it, what method is cleaning it, and whether it is still on the National Priorities List. Write four sentences: what happened, what is being done, who paid, and how you could check that it is working.',
      link: 'https://www.epa.gov/superfund/search-superfund-sites-where-you-live',
    },
  },
];

export const EXAM = [
  {
    ask: 'A raindrop lands just outside a ridge that rings your watershed. Where does it go?',
    replies: [
      'Into your watershed’s stream',
      'To the outlet of the neighboring watershed',
      'Straight into the groundwater of your site only',
      'Back up to the sky without moving',
    ],
    right: 1,
    why: 'The ridge is the divide. Water on the far side drains to a different outlet.',
  },
  {
    ask: 'Over many years, a basin gets 900 mm of precipitation and loses 550 mm to evapotranspiration, with no change in storage. How much leaves as streamflow?',
    replies: ['350 mm', '1,450 mm', '550 mm', '900 mm'],
    right: 0,
    why: 'P = ET + Q + ΔS with ΔS near 0, so Q = 900 − 550 = 350 mm.',
  },
  {
    ask: 'Why do paved parking lots increase flood peaks in a creek?',
    replies: [
      'They add water to the rain',
      'They stop water soaking in, so it runs off faster and in larger amounts',
      'They make the rain heavier',
      'They remove groundwater',
    ],
    right: 1,
    why: 'Pavement has a high runoff coefficient. Less infiltrates and more reaches the stream at once, so peaks are higher and arrive sooner.',
  },
  {
    ask: 'Which is the correct order in a typical drinking-water treatment plant?',
    replies: [
      'Disinfect, filter, coagulate, settle',
      'Filter, coagulate, disinfect, settle',
      'Settle, disinfect, coagulate, filter',
      'Coagulate and flocculate, settle, filter, disinfect',
    ],
    right: 3,
    why: 'Coagulation clumps small particles, which then settle. Filters catch the rest. Disinfection comes last and leaves a residual in the pipes.',
  },
  {
    ask: 'A lake’s fish die in late summer after a green bloom. Which chain explains it?',
    replies: [
      'Nutrients, then algal bloom, then decay using oxygen, then fish kill',
      'Cold water, then low algae, then oxygen surplus',
      'Salt, then cloudiness, then fish growth',
      'Metals, then bubbles, then fish migration',
    ],
    right: 0,
    why: 'Nutrient pollution feeds the bloom, bacteria use oxygen to decompose the dead algae, and fish suffocate. That is eutrophication.',
  },
  {
    ask: 'A plant sends out 2 MGD of water with 5 mg/L of nitrogen. Using lb/day = mg/L × MGD × 8.34, the load is about:',
    replies: ['10 lb/day', '17 lb/day', '83 lb/day', '834 lb/day'],
    right: 2,
    why: '5 × 2 × 8.34 = 83.4 lb/day.',
  },
  {
    ask: 'A soil feels gritty, falls apart when squeezed and drains within minutes after rain. It is probably:',
    replies: [
      'Clay-rich',
      'Compacted loam',
      'Peat',
      'Sandy',
    ],
    right: 3,
    why: 'Sand grains are large with big pores, so it feels gritty, will not hold a ball and drains fast. Clay is sticky and drains slowly.',
  },
  {
    ask: 'A field has R = 100, K = 0.25, LS = 2, C = 0.4 and P = 1. Using A = R × K × LS × C × P, how much soil does it lose per acre per year?',
    replies: ['10 tons', '20 tons', '50 tons', '200 tons'],
    right: 1,
    why: '100 × 0.25 = 25; × 2 = 50; × 0.4 = 20; × 1 = 20 tons per acre per year.',
  },
  {
    ask: 'Which pair of practices most directly reduces water erosion on a farm slope?',
    replies: [
      'Cover crops and contour rows with buffer strips',
      'Leaving the soil bare after harvest and plowing up and down the slope',
      'Removing all crop residue and tilling twice',
      'Watering more heavily',
    ],
    right: 0,
    why: 'Cover protects soil from raindrops and roots hold it. Contour rows and buffers slow runoff so it drops its sediment.',
  },
  {
    ask: 'A plume moves at 0.5 m/day toward a well 150 m away. About how long until it arrives?',
    replies: ['75 days', '150 days', '300 days', '3,000 days'],
    right: 2,
    why: 'Time = distance ÷ speed = 150 ÷ 0.5 = 300 days. Sorption can make the real time longer.',
  },
];
