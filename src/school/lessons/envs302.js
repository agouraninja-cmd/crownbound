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
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'envs302-5',
    title: 'Water budgets with real-world units',
    minutes: 14,
    goals: [
      'Balance a monthly budget where storage changes',
      'Convert a stream gauge reading into inches of runoff',
      'Find a peak flow for a site of mixed pavement and lawn',
    ],
    steps: [
      {
        say: 'Welcome to Unit 2. You know P = ET + Q + ΔS. Now we use it the way an analyst does, with messy units and a storage term that is not zero.',
        board: {
          title: 'ENVS 302 · Lesson 5: Budgets in real units',
          lines: [
            'Real data comes in mixed units',
            'Monthly budgets: ΔS is the answer, not zero',
            'Gauge flow (cfs) to depth of runoff',
            'Peak flow for mixed land cover',
          ],
        },
      },
      { say: 'Rain is reported in inches, a stream gauge in cubic feet per second, a basin in square miles. Your first job is always to put everything in one unit.' },
      {
        say: 'Keep a short list of conversions on your desk. These few cover most budget work in the U.S.',
        board: {
          title: 'Conversions to keep handy',
          lines: [
            '1 inch = 25.4 mm · 1 acre = 43,560 ft²',
            '1 square mile = 640 acres = 27,878,400 ft²',
            '1 cfs for a year = 31,536,000 ft³',
            '1 acre-foot = 43,560 ft³ (about 326,000 gallons)',
            '1 cfs is about 0.65 million gallons a day (MGD)',
          ],
        },
      },
      { say: 'Over a year, storage change is near zero. Over one month it is not: soil dries in summer, snow melts in spring, aquifers drop in a drought.' },
      {
        say: 'So for a month, solve for storage. A negative ΔS means the basin gave up water from storage. A positive one means it filled.',
        board: {
          title: 'A monthly budget (millimeters)',
          lines: [
            'ΔS = P − ET − Q',
            'July: P = 80, ET = 110, Q = 5',
            'ΔS = 80 − 110 − 5 = −35 mm',
            'Storage fell: soil and groundwater were drawn down',
          ],
        },
      },
      {
        check: {
          ask: 'In April a basin gets P = 120 mm, loses ET = 40 mm and sends Q = 30 mm down the stream. What is ΔS?',
          replies: ['−50 mm', '+90 mm', '+50 mm', '−110 mm'],
          right: 2,
          why: 'ΔS = P − ET − Q = 120 − 40 − 30 = +50 mm. The basin stored water, as soil and groundwater refill in a wet spring.',
        },
      },
      { say: 'Evapotranspiration is the hardest term to measure. So analysts often find it last, as the leftover: ET = P − Q − ΔS. A gauge gives you Q directly.' },
      { say: 'A gauge gives flow in cfs. To compare it with rain you need depth. One cfs for a year, spread over one square mile, is 13.57 inches of water.' },
      {
        solve: {
          title: 'Gauge flow to inches of runoff',
          prompt: 'A gauge on a creek shows a mean flow of 20 cfs over a year. The basin is 40 square miles. Using 1 cfs per square mile for a year = 13.57 inches, how many inches of runoff came off the basin?',
          answer: 6.8,
          tolerance: 0.1,
          unit: 'inches',
          hints: [
            'First find the flow per square mile: 20 cfs ÷ 40 mi² = 0.5 cfs per mi².',
            'Then 0.5 × 13.57 = 6.785 inches.',
          ],
          solution: '20 cfs ÷ 40 mi² = 0.5 cfs per square mile. 0.5 × 13.57 in = 6.785 in, about 6.8 inches of runoff for the year. With P = 36 in and no storage change, ET would be about 29 in.',
          after: 'That is how ET is often found in practice: rain and flow are measured, and the leftover is what plants and air took.',
        },
      },
      { say: 'Next, a quick word on why this matters. Water managers use these budgets to decide how much can safely be pumped, stored or released.' },
      { say: 'The mistake to watch for is mixing area units. Square miles against acres against square feet is where budgets quietly go wrong by a factor of 640.' },
      { say: 'Now peak flow. A real site is rarely all pavement or all lawn. You weight the runoff coefficient by area before using the rational method.' },
      {
        say: 'Multiply each surface’s area by its C, add them, and divide by the total area. That gives one composite C for the whole site.',
        board: {
          title: 'Composite C, then peak flow',
          lines: [
            'Site: 2 acres roofs and pavement (C = 0.9)',
            '      3 acres lawn (C = 0.2)',
            'C = (2 × 0.9 + 3 × 0.2) ÷ 5 = 0.48',
            'Q = C × i × A = 0.48 × 3 in/hr × 5 acres = 7.2 cfs',
          ],
        },
      },
      {
        solve: {
          title: 'Peak flow from a new lot',
          prompt: 'A lot has 1 acre of roof and pavement (C = 0.9) and 4 acres of grass (C = 0.2). Design rain is 2 inches an hour. Use Q = C × i × A with a composite C. What is the peak flow in cfs?',
          answer: 3.4,
          tolerance: 0.1,
          unit: 'cfs',
          hints: [
            'Composite C = (1 × 0.9 + 4 × 0.2) ÷ 5 = 1.7 ÷ 5 = 0.34.',
            'Q = C × i × A = 0.34 × 2 × 5 acres. The total area is 5 acres, not 4.',
          ],
          solution: 'Composite C = (0.9 + 0.8) ÷ 5 = 0.34. Q = 0.34 × 2 in/hr × 5 acres = 3.4 cfs.',
        },
      },
      {
        lab: {
          title: 'A pond that flattens the peak',
          at: 1,
          intro: 'Come to the stream table. Same paved slope as before, but now we add a small pond with a narrow outlet at the bottom.',
          steps: [
            {
              do: 'Sprinkle rain on the paved slope with no pond',
              see: 'A brown surge rushes down the channel. It peaks within seconds and is gone almost as fast. A cup at the end catches 300 mL.',
            },
            {
              do: 'Dig a pond across the channel with a small notch outlet',
              see: 'A shallow basin of sand sits across the channel. Its lip has a narrow notch cut in it, no wider than a finger.',
            },
            {
              do: 'Sprinkle the same rain again',
              see: 'The pond fills first, then trickles out the notch. The flow is lower and lasts longer. The cup at the end still catches about 300 mL.',
            },
            {
              do: 'Compare the two runs',
              ask: 'What did the pond change about the water leaving the site?',
              replies: [
                'It lowered the peak and spread the same water over more time',
                'It destroyed about half the water',
                'It made the peak higher but shorter',
              ],
              right: 0,
              why: 'A detention pond holds water and lets it out slowly. The total is the same, but the peak is lower, so the creek downstream floods less.',
            },
            {
              do: 'Widen the outlet notch and sprinkle once more',
              see: 'The pond empties faster. The peak is higher than with the narrow notch, though still below the no-pond run.',
            },
          ],
          record: 'In your own words: what two things set how much a pond lowers a peak?',
          after: 'Local rules often say a new site may not send out a higher peak than the land did before. A detention pond is how builders meet that rule.',
        },
      },
      {
        check: {
          ask: 'A basin’s budget will not close: P − ET − Q is +10 mm every year for five years, with no change in storage. What is the likeliest cause?',
          replies: [
            'A measurement is off, or water leaves another way, such as pumping',
            'Storage must grow forever, so ΔS is always +10',
            'Evapotranspiration is negative in some months',
          ],
          right: 0,
          why: 'Over years with no storage change, the books must balance. A steady gap points to a gauge or estimate that is off, or to water leaving unmeasured, like a well or groundwater flowing out of the basin.',
        },
      },
      {
        note: {
          prompt: 'Write the three unit checks you will do before you trust any water budget.',
          example: 'Same unit for every term; area unit matches the depth unit; does ΔS make sense for the season?',
        },
      },
      { pause: PAUSE },
      { say: 'Good. Next time we do the same for water tests: reading a lab report so the numbers cannot fool you.' },
    ],
    recap: [
      'Put every term in one unit first; area units are the classic slip.',
      'For a month, solve for storage: ΔS = P − ET − Q, and read its sign.',
      'A gauge in cfs becomes inches of runoff by dividing by the basin area in square miles and using 13.57 inches per cfs per mi².',
      'Weight C by area for mixed land; a pond lowers a peak without changing the total.',
    ],
    words: [
      { term: 'cfs', means: 'cubic feet per second, the usual unit for stream flow in the U.S.' },
      { term: 'storage change', means: 'ΔS: water added to or taken from soil, groundwater and snow' },
      { term: 'composite C', means: 'a runoff coefficient averaged by area across several surfaces' },
      { term: 'acre-foot', means: 'the volume of one acre covered one foot deep: 43,560 cubic feet' },
      { term: 'detention pond', means: 'a basin that holds storm runoff and releases it slowly' },
    ],
    homework: {
      deed: 'Work out how many gallons of rain your roof caught last storm',
      how: '1. Find your roof’s footprint, the outline seen from above: pace it out on the ground or measure it on a satellite map. Never climb on a roof. 2. Look up how much rain fell at the last storm (a local weather station or your own straight-sided can). 3. Gallons = footprint in ft² × rain in inches ÷ 12 × 7.48. 4. Write the answer and your steps on one page.',
      link: 'https://www.weather.gov/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'envs302-6',
    title: 'Reading water test results',
    minutes: 14,
    goals: [
      'Convert units to compare a result with its limit',
      'Read "not detected" and reporting limits correctly',
      'Average bacteria counts and find where a pollutant is added',
    ],
    steps: [
      {
        say: 'A lab report is a table of numbers with units. Today you learn to read one so it cannot fool you: units, limits, "not detected," and averages.',
        board: {
          title: 'ENVS 302 · Lesson 6: Reading test results',
          lines: [
            'Units: mg/L, µg/L and "as N"',
            'Reporting limits and "not detected"',
            'Averaging bacteria: the geometric mean',
            'Blanks, duplicates and loads',
          ],
        },
      },
      { say: 'The same number can be safe or dangerous depending on its unit. A milligram per liter is a thousand micrograms per liter. Always read the unit first.' },
      {
        say: 'Milligrams per liter is the same as parts per million in water. Micrograms per liter is parts per billion.',
        board: {
          title: 'Units to know',
          lines: [
            '1 mg/L = 1 ppm (in water)',
            '1 µg/L = 1 ppb · 1 mg/L = 1,000 µg/L',
            'NTU: turbidity, the cloudiness of water',
            '"as N" means the nitrogen part of the nitrate only',
            '10 mg/L nitrate as N = about 44 mg/L as nitrate',
          ],
        },
      },
      { say: 'That last line is a real trap. In nitrate, nitrogen is only part of the weight. The U.S. limit of 10 is "as nitrogen." Check the footnote.' },
      {
        check: {
          ask: 'The arsenic limit is 10 µg/L. A report lists arsenic at 0.015 mg/L. How does it compare?',
          replies: [
            'Over the limit, since 0.015 mg/L is 15 µg/L',
            'Under the limit, since 0.015 is less than 10',
            'They cannot be compared because the units differ',
          ],
          right: 0,
          why: 'Convert first: 0.015 mg/L × 1,000 = 15 µg/L, which is above 10. Comparing the raw numbers in different units is the classic mistake.',
        },
      },
      { say: 'Next, "not detected," written ND or with a less-than sign. It does not mean zero. It means the lab could not see it above its reporting limit.' },
      {
        say: 'A reporting limit is the smallest amount the lab will report. A result of ND only helps you if that limit is below the standard.',
        board: {
          title: 'One line of a lab report',
          lines: [
            'Analyte: Nitrate as N · Result: 7.2 mg/L',
            'Reporting limit: 0.1 mg/L · Limit: 10 mg/L',
            '7.2 is 72% of the limit: it passes, with little room',
            'Arsenic: ND, reporting limit 20 µg/L, limit 10 µg/L',
            'That ND proves nothing: the lab’s limit is too high',
          ],
        },
      },
      {
        check: {
          ask: 'A report says lead was "ND" with a reporting limit of 20 µg/L, but the limit you care about is 10 µg/L. What can you conclude?',
          replies: [
            'The water is safe, since lead was not detected',
            'Nothing yet; ask for a method with a lower reporting limit',
            'Lead is exactly 20 µg/L',
          ],
          right: 1,
          why: 'The lab could only see lead above 20, so a hidden 15 would still be reported ND. That is above the limit of 10. Ask for a lower reporting limit.',
        },
      },
      { say: 'Bacteria counts jump by factors of ten from day to day. A plain average is pulled up by one big number, so we use the geometric mean.' },
      {
        say: 'Multiply the values, then take the root: square root for two samples, cube root for three. It gives the typical size on a multiplying scale.',
        board: {
          title: 'Geometric mean',
          lines: [
            'Counts: 10, 100, 1,000 per 100 mL',
            'Arithmetic mean = 1,110 ÷ 3 = 370',
            'Geometric mean = cube root of (10 × 100 × 1,000)',
            '= cube root of 1,000,000 = 100',
          ],
        },
      },
      {
        solve: {
          title: 'Geometric mean of E. coli',
          prompt: 'Three creek samples gave E. coli counts of 2, 20 and 200 per 100 mL. Find the geometric mean: multiply the three, then take the cube root.',
          answer: 20,
          unit: 'per 100 mL',
          hints: [
            'Multiply: 2 × 20 × 200 = 8,000.',
            'The cube root of 8,000 is 20, because 20 × 20 × 20 = 8,000.',
          ],
          solution: '2 × 20 × 200 = 8,000. The cube root of 8,000 is 20. The plain average would be 74, pulled up by the 200.',
        },
      },
      { say: 'Before you compare anything with a standard, check the lab’s own notes. Methods, flags and footnotes tell you what the number really means.' },
      { say: 'Quality control matters. A field blank is clean water carried to the site and bottled there. It should read clean. If not, your handling is dirty.' },
      { say: 'A duplicate is a second sample from the same spot. The two results should be close. If they are far apart, the sampling or the lab is off.' },
      {
        solve: {
          title: 'Phosphorus added by a stretch of creek',
          prompt: 'Upstream a creek has 0.4 mg/L phosphorus. Downstream it has 0.9 mg/L at about 15 cfs. Using lb/day = mg/L × cfs × 5.39, how many pounds a day of phosphorus are added between the two sites?',
          answer: 40,
          tolerance: 1,
          unit: 'lb/day',
          hints: [
            'The added concentration is 0.9 − 0.4 = 0.5 mg/L.',
            '0.5 × 15 × 5.39 = 40.4 lb/day.',
          ],
          solution: 'Added concentration = 0.9 − 0.4 = 0.5 mg/L. Load = 0.5 × 15 cfs × 5.39 = 40.4 lb/day. (5.39 is 8.34 times 0.646, the MGD in one cfs.)',
          after: 'Now a manager has somewhere to look: something between those two sites adds about forty pounds a day.',
        },
      },
      {
        lab: {
          title: 'Reading the field kit',
          at: 0,
          intro: 'Come to the demonstration table. We have a field meter, a bottle of clean water and a creek sample. Read them in order.',
          steps: [
            {
              do: 'Read the field blank',
              see: 'You rinse the probe and read the blank. It shows pH 6.9 and turbidity 0.2 NTU. Clean water stays clean.',
            },
            {
              do: 'Read the creek sample',
              see: 'The creek sample reads pH 7.6, turbidity 14 NTU and dissolved oxygen 8.1 mg/L.',
            },
            {
              do: 'Read the duplicate from the same spot',
              ask: 'The duplicate reads 15 NTU. What do you conclude?',
              replies: [
                'The two agree, so the reading can be trusted',
                'Something is badly wrong with the meter',
                'Average them and call it 29',
              ],
              right: 0,
              why: 'Duplicates should be close, and 14 and 15 are. That gives you confidence in the number, so you record both, not just one.',
            },
            {
              do: 'Read turbidity above and below a pipe outfall',
              see: 'Above the outfall: 5 NTU. Below it: 14 NTU. The creek is clearly muddier after the pipe.',
            },
            {
              do: 'Decide what the data say',
              ask: 'What is the sound conclusion?',
              replies: [
                'Something between the two sites adds sediment; look at the pipe',
                'The creek is always 14 NTU',
                'The pipe is the cause, and no more data is needed',
              ],
              right: 0,
              why: 'The data point to a stretch of creek, not yet to a proven cause. The next step is to look at the pipe and sample it, so the claim rests on evidence.',
            },
          ],
          record: 'In your own words: what do a blank and a duplicate each tell you?',
          after: 'Good habit. Data you can defend is data that comes with its checks.',
        },
      },
      {
        note: {
          prompt: 'Write four questions to ask of any number in a lab report before you use it.',
          example: 'What unit? What is the reporting limit? Is there a standard to compare to? Did the blanks and duplicates pass?',
        },
      },
      { pause: PAUSE },
      { say: 'Next, we go to the ground: soil texture by feel, by jar and by water, so you can name a soil on your own.' },
    ],
    recap: [
      'Convert to the same unit before you compare; 1 mg/L is 1,000 µg/L, and "as N" counts only the nitrogen.',
      'ND is not zero; it only helps if the reporting limit is below the standard.',
      'Use the geometric mean for bacteria counts, and read blanks and duplicates first.',
      'Compare upstream with downstream to find where a pollutant is added.',
    ],
    words: [
      { term: 'reporting limit', means: 'the smallest amount a lab will report as a number' },
      { term: 'ND', means: 'not detected: below the reporting limit, which is not the same as zero' },
      { term: 'geometric mean', means: 'a typical value found by multiplying then taking a root; used for bacteria' },
      { term: 'field blank', means: 'clean water carried to the site and handled like a sample, to catch contamination' },
      { term: 'duplicate', means: 'a second sample from the same place, to check that results agree' },
      { term: 'as N', means: 'a way of reporting nitrate by the weight of the nitrogen in it' },
    ],
    homework: {
      deed: 'Turn three lines of your water report into percent of limit',
      how: '1. Get your water utility’s latest Consumer Confidence Report (search its name plus "water quality report"). 2. Pick three substances that were detected. 3. For each, write the result, its unit and the limit, converting units if they differ. 4. Compute the percent of the limit and write one sentence on which has the least room.',
      link: 'https://www.epa.gov/ccr',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'envs302-7',
    title: 'Soil texture and infiltration tests',
    minutes: 14,
    goals: [
      'Name a soil’s texture by feel and by a settling jar',
      'Compute percent sand, silt and clay',
      'Run and read a simple infiltration test',
    ],
    steps: [
      {
        say: 'Marisol’s rule: a sample with no place and date is just dirt. Today you name a soil three ways: by feel, by jar and by how fast water goes in.',
        board: {
          title: 'ENVS 302 · Lesson 7: Texture and infiltration',
          lines: [
            'The ribbon test, by feel',
            'The settling jar, in percent',
            'What texture means for water and erosion',
            'The ring test for infiltration',
          ],
        },
      },
      { say: 'Start with your hands. Wet a handful of soil until it feels like putty. Squeeze it between thumb and finger to push out a ribbon.' },
      {
        say: 'Sand is gritty and will not ribbon. Silt feels smooth like flour. Clay is sticky and makes a long ribbon.',
        board: {
          title: 'The ribbon test',
          lines: [
            'No ribbon, gritty: sand',
            'Ribbon under about 1 inch: a loam (sandy, silt or plain)',
            'Ribbon 1 to 2 inches: clay loam',
            'Ribbon 2 inches or more, sticky: clay',
          ],
        },
      },
      {
        check: {
          ask: 'A wet soil ribbons about 3 inches, feels sticky, and dries into hard clods. Which texture is it most likely?',
          replies: ['Sand', 'Loam', 'Clay', 'Silt'],
          right: 2,
          why: 'A long ribbon, stickiness and hard dry clods are the signs of a high clay content. Sand cannot hold a ribbon at all.',
        },
      },
      { say: 'The jar method gives numbers. Shake soil in a jar of water. Sand settles in about a minute, silt over a couple of hours, and clay takes a day or more.' },
      { say: 'After each layer settles, mark its top and measure its thickness. Divide each layer by the total to get percent sand, silt and clay.' },
      {
        solve: {
          title: 'Percent clay from the jar',
          prompt: 'A settled jar shows a sand layer 4.0 cm thick, silt 3.0 cm and clay 1.0 cm, 8.0 cm in all. What percent of the soil is clay?',
          answer: 12.5,
          tolerance: 0.5,
          unit: '%',
          hints: [
            'Total height is 4.0 + 3.0 + 1.0 = 8.0 cm.',
            'Clay is 1.0 ÷ 8.0 = 0.125, which is 12.5%.',
          ],
          solution: 'Clay = 1.0 ÷ 8.0 = 0.125 = 12.5%. Sand = 4 ÷ 8 = 50%, silt = 3 ÷ 8 = 37.5%. That mix, about half sand, is a loam.',
        },
      },
      {
        say: 'A texture chart turns the percents into a name. These are rough ranges from the USDA texture triangle. A soil lab uses the full chart.',
        board: {
          title: 'Texture from the percents (rough)',
          lines: [
            'Sand 65, silt 25, clay 10: sandy loam',
            'Sand 40, silt 40, clay 20: loam',
            'Sand 15, silt 65, clay 20: silt loam',
            'Sand 20, silt 30, clay 50: clay',
            'Clay 40% or more usually means a clay',
          ],
        },
      },
      {
        check: {
          ask: 'A jar test shows sand 15%, silt 65% and clay 20%. Using the chart, what texture is it?',
          replies: ['Sandy loam', 'Clay', 'Loam', 'Silt loam'],
          right: 3,
          why: 'With silt at 65% and clay at 20%, it falls in silt loam. Silt loams hold water well, but they are the easiest to erode.',
        },
      },
      { say: 'Texture predicts behavior. Sand drains fast and leaches nutrients. Clay holds water and nutrients but ponds and compacts. Silt loams erode readily.' },
      { say: 'Now the water. The ring test measures infiltration, how fast water soaks in. Push a ring into the soil, fill it, and time how fast the level falls.' },
      {
        say: 'Use a coffee can with both ends cut out. Push it 2 or 3 inches into the soil and fill it to a line. The first fill wets the soil. Time the second.',
        board: {
          title: 'The ring test',
          lines: [
            '1. Push the ring 2–3 inches into the soil',
            '2. Fill, let it soak, then fill again to a line',
            '3. Time how far the level drops',
            '4. Rate (in/hr) = drop in inches ÷ hours',
            '5. Repeat in three spots and write all three',
          ],
        },
      },
      {
        solve: {
          title: 'Infiltration rate',
          prompt: 'On the second fill, the water level in a ring dropped 1.5 inches in 20 minutes. What is the infiltration rate in inches per hour?',
          answer: 4.5,
          tolerance: 0.1,
          unit: 'in/hr',
          hints: [
            '20 minutes is one third of an hour.',
            '1.5 inches in 1/3 hour is 1.5 × 3 = 4.5 inches per hour.',
          ],
          solution: '20 minutes = 1/3 hour. Rate = 1.5 in ÷ (1/3 hr) = 4.5 in/hr. That is a fast, sandy soil. Heavy clay can take well under an inch an hour.',
          after: 'If a storm rains harder than that, the extra runs off. Compare your rate with the rain intensity.',
        },
      },
      { say: 'Name the layers as you go and write the date and place on the jar. A jar with no label is the same as the unlabeled dirt Marisol warned about.' },
      { say: 'The mistakes are predictable: testing right after a storm, when the soil is full; testing on a packed path; and water leaking out under the ring.' },
      {
        check: {
          ask: 'You ran one ring test right after a week of rain and got 0.2 in/hr. What is the best next step?',
          replies: [
            'Test again in three spots on a dry day, and record all three',
            'Report that the soil is clay',
            'Throw out the result and report 4 in/hr',
          ],
          right: 0,
          why: 'Soil that is already full drains slowly, so the test can read low whatever the texture. Repeat when it is not freshly wet and use several spots.',
        },
      },
      {
        lab: {
          title: 'Marisol’s settling jar',
          at: 2,
          intro: 'Come to the sample shelf. Marisol shook this jar of north-slope soil in water yesterday. Let us read what settled.',
          steps: [
            {
              do: 'Shake the jar and set it down',
              see: 'The water turns solid brown. Within a minute, coarse grains rain to the bottom, and a tan band begins to form.',
            },
            {
              do: 'Look after one minute',
              ask: 'Which layer has settled first, and why?',
              replies: [
                'Sand, because its grains are the biggest and heaviest',
                'Clay, because it is the stickiest',
                'Organic matter, because it floats',
              ],
              right: 0,
              why: 'Settling speed depends on particle size. Sand grains are largest and drop first. Clay is so fine it can stay in the water for a day or more.',
            },
            {
              do: 'Look at the jar after two hours',
              see: 'A pale, smooth silt layer sits on the sand. The water above it is still cloudy tan.',
            },
            {
              do: 'Look at the jar the next morning',
              see: 'The water is nearly clear. A thin, fine clay layer sits on top of the silt, and a few flecks of organic matter float at the surface.',
            },
            {
              do: 'Measure the three layers',
              see: 'Sand is 3.0 cm, silt 3.0 cm and clay 1.0 cm, so 7.0 cm in all. Marisol writes the date, site and depth on the lid.',
            },
          ],
          record: 'In your own words: why do the layers form in this order?',
          after: 'Jars are cheap and honest. A lab gives better numbers, but this tells you what you are standing on.',
        },
      },
      {
        note: {
          prompt: 'Describe the soil in a place you know by feel: grit, ribbon length, color, how it holds together.',
          example: 'My garden bed: dark, crumbly, a short ribbon under an inch, a little gritty. Probably a loam.',
        },
      },
      { pause: PAUSE },
      { say: 'Next we return to groundwater with three pieces of arithmetic that cleanup crews use every day.' },
    ],
    recap: [
      'The ribbon test names texture by feel: no ribbon is sand, a long sticky ribbon is clay.',
      'Percent from a settling jar is each layer ÷ the total height; a chart names the texture.',
      'Texture predicts drainage, nutrient holding and erosion risk.',
      'The ring test gives infiltration in inches per hour; retest on a dry day in several spots.',
    ],
    words: [
      { term: 'ribbon test', means: 'squeezing wet soil into a ribbon to judge how much clay it holds' },
      { term: 'texture class', means: 'the name for a soil’s mix of sand, silt and clay, like loam' },
      { term: 'loam', means: 'a balanced soil of sand, silt and clay, usually good for crops' },
      { term: 'infiltration rate', means: 'how fast water soaks into soil, in inches per hour' },
      { term: 'compaction', means: 'soil packed so tight that water and roots cannot get in' },
    ],
    homework: {
      deed: 'Settle a jar of your own soil and name its texture',
      how: '1. With permission, take a cup of soil from a yard or garden, from below the surface mulch. 2. Put it in a clear jar with water, add a squirt of dish soap and shake hard. 3. Mark the layers after 1 minute, 2 hours and the next day, and photograph the jar. 4. Measure the layers, compute the percents and name the texture. Write the place and date on the photo.',
      link: 'https://websoilsurvey.nrcs.usda.gov/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'envs302-8',
    title: 'Plumes, travel times and mixing',
    minutes: 14,
    goals: [
      'Tell Darcy flux from the speed the water really moves',
      'Estimate a plume’s travel time when a chemical sticks to soil',
      'Compute the mix when a discharge joins a stream',
    ],
    steps: [
      {
        say: 'You know Darcy gave us a speed. Today we use three pieces of arithmetic cleanup crews do every day: Darcy flow, travel times, and mixing.',
        board: {
          title: 'ENVS 302 · Lesson 8: Plumes and mixing',
          lines: [
            'Darcy flux versus seepage speed',
            'Sorption slows a chemical: retardation',
            'Unit traps for K',
            'Mixing a discharge into a stream',
          ],
        },
      },
      { say: 'Darcy’s law has two outputs, and people mix them up. The flux is how much water crosses a patch of ground. The speed is how fast a drop moves.' },
      {
        say: 'Water only moves through the pores, a fraction of the soil. So it must move faster than the flux. You divide by porosity to get the real speed.',
        board: {
          title: 'Two speeds',
          lines: [
            'Flux: q = K × i (volume per area per day)',
            'Speed: v = q ÷ n (how fast a drop moves)',
            'Plume travel time = distance ÷ v',
            'v is always faster than q, since n is less than 1',
          ],
        },
      },
      {
        check: {
          ask: 'An aquifer has K = 5 m/day, gradient 0.02 and porosity 0.2. What is the seepage speed?',
          replies: ['0.1 m/day', '0.02 m/day', '2.5 m/day', '0.5 m/day'],
          right: 3,
          why: 'q = 5 × 0.02 = 0.1 m/day. Then v = 0.1 ÷ 0.2 = 0.5 m/day. The 0.1 is the flux, and 0.02 comes from multiplying by n instead of dividing.',
        },
      },
      {
        solve: {
          title: 'Time to a well',
          prompt: 'A well field sits 120 m downgradient of a leak. The aquifer has K = 8 m/day, gradient 0.004 and porosity 0.32. Treat the plume as moving with the water. How many days until it arrives?',
          answer: 1200,
          tolerance: 10,
          unit: 'days',
          hints: [
            'v = 8 × 0.004 ÷ 0.32. First 8 × 0.004 = 0.032.',
            'v = 0.032 ÷ 0.32 = 0.1 m/day. Time = 120 ÷ 0.1 days.',
          ],
          solution: 'v = K × i ÷ n = 8 × 0.004 ÷ 0.32 = 0.1 m/day. Time = 120 m ÷ 0.1 m/day = 1,200 days, a bit over three years.',
        },
      },
      { say: 'Many chemicals stick to soil grains and lag behind the water. The slowing is the retardation factor, R: the chemical moves at the water’s speed ÷ R.' },
      {
        solve: {
          title: 'A chemical that sticks',
          prompt: 'A plume must travel 90 m to a well. The water’s seepage speed is 0.3 m/day, and this chemical has a retardation factor R = 3. How many days until it arrives?',
          answer: 900,
          tolerance: 5,
          unit: 'days',
          hints: [
            'The chemical’s speed is 0.3 ÷ 3 = 0.1 m/day.',
            'Time = 90 ÷ 0.1 = 900 days.',
          ],
          solution: 'Chemical speed = 0.3 m/day ÷ 3 = 0.1 m/day. Time = 90 m ÷ 0.1 m/day = 900 days. Without retardation it would arrive in 300 days.',
          after: 'Retardation buys time, but it also means the contamination sits in the soil for longer. Both facts matter to a cleanup plan.',
        },
      },
      { say: 'Real sites mix all three of these ideas. A leak, a well and a creek meet in one budget, and a manager wants one clear answer for each.' },
      { say: 'Unit traps are the other thing. Labs often report K in centimeters per second. Darcy’s law in our examples uses meters per day.' },
      {
        say: 'The conversion is large. A centimeter per second is 864 meters per day. Misplacing a decimal here moves your plume by years.',
        board: {
          title: 'Unit traps for K',
          lines: [
            '1 cm/s = 864 m/day',
            '1 ft/day = 0.3048 m/day',
            'i has no unit: drop ÷ distance',
            'n is a fraction, such as 0.3',
          ],
        },
      },
      {
        check: {
          ask: 'A lab reports K = 0.001 cm/s for a silty sand. What is that in meters per day?',
          replies: ['0.0086 m/day', '8.64 m/day', '0.864 m/day', '86.4 m/day'],
          right: 2,
          why: '0.001 × 864 = 0.864 m/day. Write the conversion down every time; it is easy to be off by a factor of ten.',
        },
      },
      { say: 'Cleanup crews also keep a notebook of every reading and every unit, so the next person can check the arithmetic they did.' },
      { say: 'Now surface water. When a plant discharge joins a stream, the concentration after mixing is a flow-weighted average of the two.' },
      {
        say: 'Multiply each concentration by its flow, add the products, and divide by the total flow. Regulators use this to set discharge limits.',
        board: {
          title: 'Mixing a discharge into a stream',
          lines: [
            'C = (C₁ × Q₁ + C₂ × Q₂) ÷ (Q₁ + Q₂)',
            'Stream: Q₁ = 10 cfs at C₁ = 1 mg/L',
            'Plant: Q₂ = 2 cfs at C₂ = 8 mg/L',
            'C = (10 + 16) ÷ 12 = 2.2 mg/L',
          ],
        },
      },
      {
        check: {
          ask: 'A stream of 20 cfs at 2 mg/L receives 5 cfs at 10 mg/L. What is the concentration after mixing?',
          replies: ['6.0 mg/L', '3.6 mg/L', '4.0 mg/L', '8.0 mg/L'],
          right: 1,
          why: '(20 × 2 + 5 × 10) ÷ 25 = 90 ÷ 25 = 3.6 mg/L. The plain average, 6, ignores that the stream carries four times more water.',
        },
      },
      {
        lab: {
          title: 'Pumping to protect a downstream well',
          at: 1,
          intro: 'Back to the stream table. The sand bed has a leak at one end, a pumping well in the middle and a monitoring well at the far end.',
          steps: [
            {
              do: 'Read both wells before pumping',
              see: 'The near monitoring well is stained purple. The far monitoring well, past the pump, is still clear.',
            },
            {
              do: 'Run the pump slowly',
              see: 'The plume bends toward the pump, and the dye turns up in the pumped water. The far well stays clear.',
            },
            {
              do: 'Switch the pump off for a minute',
              see: 'The plume drifts straight on past where the pump was, toward the far well.',
            },
            {
              do: 'Plug the leak and keep pumping for ten minutes',
              see: 'The purple in the near well slowly fades, but it does not go clear. Dye held on the sand keeps seeping out.',
            },
            {
              do: 'Judge the pump',
              ask: 'The near well still shows some dye after the leak is plugged. Did the pump fail?',
              replies: [
                'Not necessarily; contaminant held on soil releases slowly',
                'Yes, a working pump would clear it at once',
                'No, and the pump can be switched off now',
              ],
              right: 0,
              why: 'Slow release from the soil keeps the water dirty for a long time, so cleanup is judged by a falling trend over months, not a single reading. Turning the pump off lets the plume move again.',
            },
          ],
          record: 'In your own words: what should the monitoring wells tell you before you stop pumping?',
          after: 'Crews keep pumping until the monitoring wells stay under the standard for a long, agreed period.',
        },
      },
      {
        note: {
          prompt: 'Write the checklist you will run before you trust any travel-time answer.',
          example: 'K in the right unit? i without units? Divided by n? Used v, not q? Did I allow for sticking?',
        },
      },
      { pause: PAUSE },
      { say: 'Before we go, notice what Unit 2 asked of you: do the arithmetic, check the units, and say what the answer means in plain words.' },
      { say: 'That finishes Practice. In Unit 3 you step into real jobs, starting with a muddy construction site and an inspector’s clipboard.' },
    ],
    recap: [
      'Darcy flux is q = K × i; the speed a drop really moves is v = q ÷ n, always faster.',
      'Sticking to soil slows a chemical by its retardation factor R; travel time = distance ÷ (v ÷ R).',
      'Watch K units: 1 cm/s is 864 m/day, and i has no unit.',
      'After mixing, concentration is the flow-weighted average of the stream and the discharge.',
    ],
    words: [
      { term: 'seepage velocity', means: 'the speed groundwater really moves through pores: v = K × i ÷ n' },
      { term: 'Darcy flux', means: 'q = K × i, the volume of water crossing an area of ground per day' },
      { term: 'retardation factor', means: 'R: how many times slower a sticking chemical moves than the water' },
      { term: 'hydraulic gradient', means: 'the slope of the water table: the drop divided by the distance' },
      { term: 'monitoring well', means: 'a well used only to sample groundwater and measure its level' },
    ],
    homework: {
      deed: 'Find one real cleanup site near you and describe it',
      how: '1. Open EPA’s Cleanups in My Community and search your zip code. 2. Pick one site and read its page. 3. Write down what was spilled or used, which cleanup method it uses (from the five families in Lesson 4) and its status. 4. Write two sentences on which Darcy numbers (K, gradient, porosity) the project would need to know.',
      link: 'https://www.epa.gov/cleanups/cleanups-my-community',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'envs302-9',
    title: 'On the job: the construction site inspection',
    minutes: 14,
    goals: [
      'Say what a stormwater permit and its plan require of a site',
      'Spot failed erosion controls and write the finding clearly',
      'Estimate the runoff a controls system must handle',
    ],
    steps: [
      {
        say: 'Welcome to Unit 3, On the Job. Our case: a six-acre housing site. It rained 0.6 inch last night, and you are the inspector walking it this morning.',
        board: {
          title: 'ENVS 302 · Lesson 9: The site inspection',
          lines: [
            'The permit and the plan behind a site',
            'The controls an inspector looks at',
            'Writing a finding the crew can act on',
            'Honesty in the log',
          ],
        },
      },
      { say: 'Bare, graded soil can lose many times more sediment in a storm than the same ground in grass. Mud in a creek buries fish eggs and carries phosphorus.' },
      { say: 'So the Clean Water Act regulates it. In the U.S., sites that disturb an acre or more usually need a stormwater permit. Check local rules too.' },
      {
        say: 'The permit requires a plan, called a SWPPP, a stormwater pollution prevention plan. It lives on site, and it is the inspector’s checklist.',
        board: {
          title: 'The paperwork',
          lines: [
            'Permit: filed before work starts (a Notice of Intent)',
            'SWPPP: site map, controls, who is responsible',
            'Inspection log: dated, signed, kept on file',
            'Corrective actions: what was fixed, and when',
          ],
        },
      },
      {
        say: 'Know the controls by sight. Each does one job: keep soil in place, slow the water, or catch sediment before it leaves the site.',
        board: {
          title: 'Common controls',
          lines: [
            'Silt fence: trenched in, staked, along a contour',
            'Rock entrance: shakes mud off truck tires',
            'Inlet protection: keeps sediment out of storm drains',
            'Sediment basin: holds runoff so mud settles',
            'Seed and mulch on bare slopes: the best control of all',
          ],
        },
      },
      { say: 'Permits say how often to inspect. Many require every seven or fourteen days, and again after a rain of about a quarter inch or more. Read your permit.' },
      {
        check: {
          ask: 'After the storm you find mud has washed under the bottom of the silt fence in two places. What is the likeliest cause?',
          replies: [
            'The fence was not trenched in at the bottom',
            'Silt fence cannot hold any water at all',
            'The rain was too light to matter',
          ],
          right: 0,
          why: 'Silt fence works only if its bottom edge is buried in a trench and packed with soil. Without that, runoff slips right under it.',
        },
      },
      { say: 'Walk the whole site, perimeter first. Look downhill of every bare area and wherever water leaves the site: a drain, a ditch, the road.' },
      { say: 'For every problem, write four things: where it is, what you saw, what must be done, and by when. Take a dated photo. Facts only, never blame.' },
      {
        solve: {
          title: 'Is the basin big enough?',
          prompt: 'Four acres of the site are bare. The storm dropped 0.6 inch, and about half of it ran off (C = 0.5). Runoff volume = C × rain depth × area. Rain depth is 0.6 ÷ 12 = 0.05 ft; 1 acre = 43,560 ft². How many cubic feet ran off?',
          answer: 4356,
          tolerance: 20,
          unit: 'ft³',
          hints: [
            'Area: 4 × 43,560 = 174,240 ft². Rain over it: 174,240 × 0.05 = 8,712 ft³.',
            'Half of that runs off: 8,712 × 0.5 = 4,356 ft³.',
          ],
          solution: 'Area = 4 × 43,560 = 174,240 ft². Rain volume = 174,240 × 0.05 ft = 8,712 ft³. Runoff = 0.5 × 8,712 = 4,356 ft³. For sites of ten acres or more, EPA’s construction permit points to about 3,600 ft³ of basin per acre drained; smaller sites follow local rules. By that yardstick a 4-acre drainage area would get a basin near 14,400 ft³, which holds this storm easily.',
          after: 'Now you can tell the crew whether the basin is the problem, or whether the trouble is somewhere else.',
        },
      },
      {
        lab: {
          title: 'Does the silt fence hold?',
          at: 1,
          intro: 'Back at the stream table. We have a bare sand slope with a strip of fabric across it. Let us test how it is installed.',
          steps: [
            {
              do: 'Lay the fabric loose on the sand and sprinkle rain',
              see: 'Muddy water reaches the fabric and slips under it. A brown fan of sand spreads out on the far side.',
            },
            {
              do: 'Reset: trench the bottom edge in and press sand against it',
              see: 'You cut a narrow trench, tuck the fabric in and pack it. The fabric stands upright across the slope.',
            },
            {
              do: 'Sprinkle the same rain again',
              ask: 'What happens at the buried fence?',
              replies: [
                'Water ponds behind it and sand settles out; little passes',
                'The fence acts as a dam and stops all the water',
                'It makes no difference compared with the first run',
              ],
              right: 0,
              why: 'A trenched fence slows runoff so sediment settles on its uphill side. It is a filter, not a dam. It only works when runoff reaches it slowly and spread out.',
            },
            {
              do: 'Mulch the slope above the fence and rain again',
              see: 'Very little sand moves at all. The water above the fence runs clear.',
            },
            {
              do: 'Compare the three runs',
              ask: 'Which step did the most to keep the creek clean?',
              replies: [
                'Cover on the slope, which kept the soil from moving at all',
                'The fence, since it stops everything',
                'They are all equal',
              ],
              right: 0,
              why: 'Keeping soil in place beats catching it afterward. That is why inspectors push crews to seed and mulch bare ground quickly, often within about two weeks.',
            },
          ],
          record: 'In your own words: why is cover better than a fence?',
          after: 'Crews often hear this from inspectors: prevent first, catch second.',
        },
      },
      { say: 'When you reach a bare slope, check when it was last disturbed. The permit starts a clock on seeding it, so that date is part of your record.' },
      {
        say: 'Honesty matters most. An inspection log is a legal record. Never fix it after the fact or leave out a problem. A false report can be a crime.',
        board: {
          title: 'Rules of the log',
          lines: [
            'Write what you saw, when you saw it',
            'Never edit an old entry; add a dated correction',
            'Report problems even when they are awkward',
            'Date, sign and keep every report',
          ],
        },
      },
      {
        check: {
          ask: 'Which is the best way to write a finding?',
          replies: [
            'Silt fence is a mess and the crew is lazy',
            'Silt fence at the north edge has mud under it for 30 feet; re-trench by Friday',
            'North edge needs some work at some point',
          ],
          right: 1,
          why: 'A good finding says where, what, and by when, with no blame. The crew knows exactly what to do, and the log would stand up if anyone checked it.',
        },
      },
      {
        say: 'Here is your job now: email the superintendent after the walk. Short, specific, polite, with the fix and the deadline. Write it at your desk.',
      },
      {
        code: {
          title: 'Email the superintendent',
          kind: 'write',
          prompt: 'Write a short email to the site superintendent, Mr. Alvarez, about the mud under the silt fence at the north edge. Give where, what you saw, what must be done, and a deadline. Keep it polite and free of blame.',
          starter: 'Your silt fence is bad and somebody needs to fix it.',
          tests: [
            { name: '55 to 140 words', words: [55, 140] },
            { name: 'Four to eight sentences', sentences: [4, 8] },
            { name: 'Names the silt fence', uses: 'silt fence', flags: 'i' },
            { name: 'Gives a deadline using "by"', uses: '\\bby\\b', flags: 'i' },
            { name: 'Says where (north edge)', uses: 'north', flags: 'i' },
            { name: 'No blame words', lacks: '\\b(lazy|stupid|careless|your fault|sloppy)\\b', flags: 'i' },
          ],
          hints: [
            'Start with a short subject-style opening that says what the email is about.',
            'Then give where (the north edge), what you saw (mud under the fence), the fix and a day to finish.',
          ],
          solution: 'Hello Mr. Alvarez,\n\nThis morning, after last night’s 0.6 inch of rain, I inspected the site. At the north edge, mud has washed under the silt fence for about 30 feet. The bottom of the fence was not buried in a trench. Please re-trench and stake that stretch of fence, and put mulch on the bare slope above it, by Friday. I will recheck it on Monday and add the photos to the log. Thank you for the quick help.\n\nDana',
          review: 'Look for where, what, the fix and a deadline, in a polite, plain tone with no blame.',
          after: 'That is a real finding: short enough to read in a truck, and specific enough to act on.',
        },
      },
      {
        note: {
          prompt: 'Write the four things every inspection finding needs.',
          example: 'Where it is, what I saw, what to do, and by when.',
        },
      },
      { pause: PAUSE },
      { say: 'Next, a different kind of case: the water sample, the lab and a report to the city.' },
    ],
    recap: [
      'Sites that disturb an acre or more usually need a stormwater permit and a SWPPP plan.',
      'Inspect the whole site, perimeter first, and after rain; know silt fence, rock entrances, inlet protection and basins.',
      'Write each finding as where, what, fix and deadline, with a dated photo and no blame.',
      'The log is a legal record: never alter it, and report problems as you see them.',
    ],
    words: [
      { term: 'SWPPP', means: 'stormwater pollution prevention plan: the site’s written plan to keep sediment out of waters' },
      { term: 'NPDES permit', means: 'the Clean Water Act permit that covers stormwater from construction sites' },
      { term: 'silt fence', means: 'fabric staked across a slope, trenched in at the bottom, to slow runoff and catch sediment' },
      { term: 'stabilization', means: 'covering bare soil with seed, mulch or similar so it stops moving' },
      { term: 'corrective action', means: 'the fix for a problem found in an inspection, and the date it was done' },
    ],
    homework: {
      deed: 'Do a 20-minute stormwater walk and write up three findings',
      how: '1. After a rain or in dry weather, walk a street or park from the public sidewalk. Never enter a construction site or private property. 2. Look for bare soil, mud on the road, storm drains with debris or sediment, and where water goes. 3. Write three findings in the form: where, what I saw, what should be done. 4. Take a dated photo of each from the sidewalk.',
      link: 'https://www.epa.gov/npdes/stormwater-discharges-construction-activities',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'envs302-10',
    title: 'On the job: from creek sample to lab report',
    minutes: 14,
    goals: [
      'Plan and collect a sample so the result can be trusted',
      'Keep a chain of custody and read the lab report that comes back',
      'Report a result to a manager in plain words',
    ],
    steps: [
      {
        say: 'Our case: the city wants to know whether a creek is safe for a summer swim day. You collect the samples, send them to a lab and report the results.',
        board: {
          title: 'ENVS 302 · Lesson 10: Sample to report',
          lines: [
            'The sampling plan',
            'Collecting and labeling a sample',
            'Chain of custody',
            'Reading the report and telling the manager',
          ],
        },
      },
      { say: 'Before you pick up a bottle, there is a plan: where to sample, how often, what to test for, and who does what. Without one, numbers mean little.' },
      { say: 'The lab gives you the bottles. For bacteria they are sterile. Never rinse them, touch the inside of the cap, or set the cap on the ground.' },
      {
        say: 'Collect from the middle of the flow, not a stagnant edge. Dip the bottle mouth down, turn it up below the surface and leave a little air at the top.',
        board: {
          title: 'In the field',
          lines: [
            'Lab bottles, labels, cooler with ice, waterproof pen',
            'Gloves, a notebook, a phone for photos and location',
            'Face upstream; do not stir up the bottom',
            'Fill, cap, label at once, and put on ice',
          ],
        },
      },
      {
        say: 'Label at once, and keep field notes. A sample without notes is hard to interpret later.',
        board: {
          title: 'The label and the notes',
          lines: [
            'Label: site ID, date, time, your initials, test',
            'Notes: weather and rain in the last 48 hours',
            'Flow, color, odor, litter, anything unusual',
            'A photo of the site, with the date',
          ],
        },
      },
      {
        check: {
          ask: 'While capping a bacteria bottle, you drop the cap on the ground. What do you do?',
          replies: [
            'Wipe the cap on your shirt and use it',
            'Rinse the cap in the creek',
            'Use a spare bottle and note what happened',
          ],
          right: 2,
          why: 'A cap that touched the ground can carry bacteria that were not in the creek. Use a spare, and write it in your notes. Sampling is mostly about not adding anything.',
        },
      },
      { say: 'Next, how you hold yourself in the field. Stand downstream of your own bottle, so your boots do not stir the mud into the sample.' },
      { say: 'Chain of custody is a form. Everyone who handles the samples signs it with the date and time. It shows nobody could have swapped them.' },
      { say: 'Bacteria die or grow in the bottle, so samples go on ice, not frozen, and reach the lab within the holding time, which the lab gives you.' },
      {
        lab: {
          title: 'Check the cooler before it goes',
          at: 2,
          intro: 'Come to the sample shelf. A cooler of four creek samples is ready to ship. Check it against the form before you seal it.',
          steps: [
            {
              do: 'Open the cooler and find the form',
              see: 'Four bottles sit in ice, and a chain-of-custody form lists four lines: site, date, time, test and your initials.',
            },
            {
              do: 'Read each label against the form',
              see: 'Three match. The fourth bottle reads SC-3 at 9:40, but the form says SC-4 at 9:45.',
            },
            {
              do: 'Decide how to fix the form',
              ask: 'What is the right way to correct the mismatch?',
              replies: [
                'Erase the form and rewrite it to match the bottle',
                'Draw one line through the error, write the correction, then initial and date it',
                'Leave it and hope the lab sorts it out',
              ],
              right: 1,
              why: 'Records are never erased. A single line leaves the old entry readable, and your initials and date show who changed it and when. Check which entry is true from your field notes first.',
            },
            {
              do: 'Read the thermometer in the cooler',
              see: 'It reads 4 °C. That is cold, not frozen, as bacteria samples need.',
            },
            {
              do: 'Sign and hand off',
              see: 'You sign, date and time the form. The courier signs below you. You keep a copy in your field notebook.',
            },
          ],
          record: 'In your own words: why does a chain of custody matter if the result might be used by a regulator?',
          after: 'Careful paperwork is half of environmental science. A great result with no record is just a number.',
        },
      },
      {
        say: 'Now the lab report comes back. Read it in the order you learned: units, reporting limit, flags, then the QC samples, and then your standard.',
        board: {
          title: 'Reading the report',
          lines: [
            'Units and the standard for that use',
            'Reporting limit versus the standard',
            'Flags: read the footnotes for what each means',
            'Blanks and duplicates: did they pass?',
            'Then your sites against each other and the standard',
          ],
        },
      },
      {
        solve: {
          title: 'Is the swim beach over the guidance?',
          prompt: 'Three E. coli results at the beach came back as 80, 160 and 320 per 100 mL. Find the geometric mean (multiply, then take the cube root). The guidance for swimming is about 126 per 100 mL on average.',
          answer: 160,
          tolerance: 2,
          unit: 'per 100 mL',
          hints: [
            '80 × 160 × 320 = 4,096,000.',
            'The cube root of 4,096,000 is 160, because 160 × 160 × 160 = 4,096,000.',
          ],
          solution: '80 × 160 × 320 = 4,096,000. The cube root is 160 per 100 mL. That is above the guidance of about 126, so the beach is over. (Real programs set the number of samples and the period; check the state’s rule.)',
          after: 'The plain average is 187, so it would not change the answer. The geometric mean is the number a regulator would use.',
        },
      },
      {
        check: {
          ask: 'A field blank for the beach comes back with E. coli at 40 per 100 mL, yet the lab says the blank should read zero. What does that mean for your data?',
          replies: [
            'The blank proves the creek is clean',
            'Handling or bottles may have added bacteria, so the results are in doubt',
            'You should subtract 40 from every result and move on',
          ],
          right: 1,
          why: 'A blank that is not clean means something added bacteria in the field or the lab. Report it, flag the results, and resample rather than adjusting the numbers yourself.',
        },
      },
      { say: 'When you write to the manager, lead with the answer. Then say how sure you are and what to do next. People decide in the first two lines.' },
      {
        say: 'Keep it short. A busy manager wants four things: the result, what it means, how confident you are and the next step.',
        board: {
          title: 'A report to the manager',
          lines: [
            'Result: the number, its unit and the standard',
            'Meaning: over or under, in plain words',
            'Confidence: what the blanks and duplicates showed',
            'Next step: resample, post a notice, or call the lab',
          ],
        },
      },
      {
        explain: {
          ask: 'In your own words: what makes sample data something a city or a regulator can trust?',
          look: ['plan', 'label', 'custody', 'blank', 'duplicate'],
          model: 'A written plan, clean sampling, clear labels and notes, a signed chain of custody, and quality-control samples like blanks and duplicates that show the results are reliable. Every step is recorded so someone else could check it.',
        },
      },
      { pause: PAUSE },
      { say: 'Next, we meet a farmer, her soil test and her creek.' },
    ],
    recap: [
      'Work from a sampling plan; use the lab’s bottles, keep them clean, label at once and keep field notes.',
      'Chain of custody records every handoff; fix errors with one line, initials and a date.',
      'Read a report in order: units, reporting limit, flags, blanks and duplicates, then the standard.',
      'Tell the manager the result, what it means, how sure you are and the next step.',
    ],
    words: [
      { term: 'sampling plan', means: 'a written plan of where, when, how and what to sample, and who does it' },
      { term: 'chain of custody', means: 'a signed record of everyone who held the samples, from collection to the lab' },
      { term: 'holding time', means: 'how long a sample may wait before the lab must start the test' },
      { term: 'field notes', means: 'the written record of conditions and observations at the sampling site' },
      { term: 'flag', means: 'a code on a lab result, explained in the report, that says how to read it' },
    ],
    homework: {
      deed: 'Make a field page for a creek or pond visit',
      how: '1. Visit a creek, pond or lake from a public path or bank. Stay on the bank, do not wade after rain, never drink the water, and wash your hands after. 2. Write the date, time, place, weather and any rain in the last two days. 3. Note water color, smell, flow, litter and animals. 4. Take a dated photo and sketch a small map. You are practicing field notes, not taking samples.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'envs302-11',
    title: 'On the job: a farm plan from a soil test',
    minutes: 14,
    goals: [
      'Read a soil test report and spot what it recommends',
      'Turn a nutrient need into pounds of fertilizer per acre',
      'Pick conservation practices that keep soil and nutrients out of the creek',
    ],
    steps: [
      {
        say: 'Our case: Ruth farms forty acres beside a creek. Her soil test is back, and she wants a fertilizer plan that keeps her runoff clean.',
        board: {
          title: 'ENVS 302 · Lesson 11: A farm plan',
          lines: [
            'Reading a soil test report',
            'Fertilizer grades and rates',
            'The four Rs of nutrient care',
            'Practices that protect the creek',
          ],
        },
      },
      { say: 'Who helps? Conservation districts, USDA’s NRCS and state university extension give farmers free technical advice. Some programs share costs.' },
      { say: 'Everything starts with a good sample: ten to twenty cores from one uniform area, six to eight inches deep, mixed in a clean bucket.' },
      {
        say: 'The lab sends back a report. Learn its parts, and you can read any of them.',
        board: {
          title: 'A soil test report',
          lines: [
            'pH, and a lime recommendation if it is low',
            'Organic matter, in percent',
            'Phosphorus and potassium, in ppm, each with a rating',
            'Ratings run from very low to very high',
            'Recommendation for the crop you name',
          ],
        },
      },
      { say: 'Ruth’s pH is 5.6, and corn does best near 6 to 7. Lime raises pH slowly, so the report suggests a rate. Her state’s extension sets those rates.' },
      {
        check: {
          ask: 'A soil test shows pH 5.4 for a crop that likes about 6.5. What will the report most likely recommend?',
          replies: [
            'Add lime, at a rate the lab calculates',
            'Add sulfur to lower the pH further',
            'Add nothing; pH does not matter to crops',
          ],
          right: 0,
          why: 'Lime is a base, and it raises the pH of acid soil. A pH that is too low locks up nutrients and hurts roots. The rate depends on the soil, so the lab or extension decides it.',
        },
      },
      { say: 'Fertilizer is sold by grade, such as 20-10-10: the percent of nitrogen, phosphate and potash by weight. A 100-pound bag of it holds 20 pounds of N.' },
      {
        say: 'To find how much product to spread, divide the pounds of nutrient needed by the percent, written as a decimal.',
        board: {
          title: 'Fertilizer math',
          lines: [
            'Product = nutrient needed ÷ percent (as a decimal)',
            'Need 60 lb N per acre with 20-10-10 (20% N)',
            '60 ÷ 0.20 = 300 lb of product per acre',
            'Then multiply by acres for the whole field',
          ],
        },
      },
      {
        solve: {
          title: 'How much urea per acre?',
          prompt: 'Ruth’s corn needs 120 pounds of nitrogen per acre. She will use urea, which is 46% nitrogen (46-0-0). How many pounds of urea per acre? Product = nutrient ÷ percent as a decimal.',
          answer: 261,
          tolerance: 2,
          unit: 'lb per acre',
          hints: [
            '46% as a decimal is 0.46.',
            '120 ÷ 0.46 = 260.9.',
          ],
          solution: '120 lb N ÷ 0.46 = 260.9, so about 261 pounds of urea per acre. Over 40 acres that is about 10,400 pounds, or 5.2 tons. After soybeans, many states let you subtract a nitrogen credit; ask the extension office for the number.',
          after: 'Ruth saves money and the creek by not guessing. More fertilizer than the crop can use is simply wasted.',
        },
      },
      { say: 'Ruth will ask what it costs. Fertilizer is a big expense, so a plan that matches the soil test usually saves her money as well as the creek.' },
      { say: 'Why does extra matter? Nitrate leaches to groundwater, where the limit is 10 mg/L. Phosphorus rides soil into the creek and feeds algae.' },
      {
        say: 'Nutrient care is summed up as four Rs. If you keep to them, you grow more crop per pound and lose less to the creek.',
        board: {
          title: 'The four Rs',
          lines: [
            'Right source: the form of fertilizer that suits the crop',
            'Right rate: what the soil test and crop need',
            'Right time: near when the crop takes it up',
            'Right place: in the soil, not on frozen ground or a slope',
          ],
        },
      },
      {
        check: {
          ask: 'Which plan best protects the creek next to Ruth’s corn?',
          replies: [
            'Spread all the nitrogen at once in winter on frozen ground',
            'Split the nitrogen into two spring applications and keep a grass buffer by the creek',
            'Apply double the recommended rate to be safe',
          ],
          right: 1,
          why: 'Spring splits put nitrogen on when the crop needs it, so less is lost, and a buffer strip catches sediment and nutrients. Frozen-ground spreading and extra rate both increase losses.',
        },
      },
      { say: 'Now the soil. Use the soil loss equation from Lesson 3 to compare practices. Many soils tolerate about three to five tons an acre a year, called T.' },
      {
        solve: {
          title: 'What does no-till plus a cover crop save?',
          prompt: 'Ruth’s field has R = 150, K = 0.3 and LS = 1.5, with P = 1. Using A = R × K × LS × C × P, how many tons per acre per year are lost if no-till and a cover crop bring C down to 0.15?',
          answer: 10.1,
          tolerance: 0.2,
          unit: 'tons per acre per year',
          hints: [
            '150 × 0.3 = 45, and 45 × 1.5 = 67.5.',
            '67.5 × 0.15 = 10.125. With C = 0.45 the loss would have been 30.4.',
          ],
          solution: 'A = 150 × 0.3 × 1.5 × 0.15 × 1 = 10.125, about 10.1 tons per acre per year. With C = 0.45 (tilled corn) it would be 30.4. The change cuts the loss by two thirds, though 10 is still above a typical T.',
          after: 'The equation tells you more is needed here: perhaps contour rows or a buffer. The district would pick the next practice with Ruth.',
        },
      },
      {
        lab: {
          title: 'Sampling a field the right way',
          at: 2,
          intro: 'Come to the sample shelf. Three soil cores from Ruth’s field are laid out in a tray. Let us decide how to sample.',
          steps: [
            {
              do: 'Look at the three cores',
              see: 'Core A is dark and crumbly. Core B, taken near the old farm lane, is pale and packed. Core C is between the two and damp.',
            },
            {
              do: 'Decide what to do with the odd core',
              ask: 'How should the lane core be handled?',
              replies: [
                'Sampled on its own, since it is a different area',
                'Mixed in with the others to make an average',
                'Left out and never mentioned',
              ],
              right: 0,
              why: 'A sample should represent one uniform area. A packed lane edge is different soil, so it is sampled and managed separately, or left out and noted.',
            },
            {
              do: 'Mix equal parts of A and C in a clean bucket',
              see: 'The two blend to a uniform brown. You fill the lab bag and label it with the field name, date and depth.',
            },
            {
              do: 'Write the form for the lab',
              see: 'You write the crop (corn), the previous crop (soybeans) and the acreage. The lab will use these to write its recommendation.',
            },
          ],
          record: 'In your own words: why mix cores from several spots into one sample?',
          after: 'A sample is a small piece that stands for a big field. Take it carefully, and every number that follows is better.',
        },
      },
      {
        note: {
          prompt: 'Write Ruth’s plan in three short lines she could tape inside her truck.',
          example: 'Lime as the report says. 120 lb N in two passes. Keep the grass strip along the creek.',
        },
      },
      { pause: PAUSE },
      { say: 'Next, our last case: a buyer and a closed gas station, and the report a bank wants.' },
    ],
    recap: [
      'Take a composite sample from one uniform area; the report gives pH, organic matter and P and K ratings.',
      'Product per acre = nutrient needed ÷ the percent as a decimal; multiply by acres for the field.',
      'The four Rs: right source, rate, time and place keep nutrients in the field and out of the creek.',
      'Compare practices with the soil loss equation; cover and no-till lower C.',
    ],
    words: [
      { term: 'composite sample', means: 'one sample made by mixing many cores from a uniform area' },
      { term: 'fertilizer grade', means: 'three numbers, like 20-10-10: the percent of N, phosphate and potash' },
      { term: 'lime', means: 'a material that raises the pH of acid soil' },
      { term: 'buffer strip', means: 'a band of grass or trees beside a creek that catches sediment and nutrients' },
      { term: 'tolerable soil loss (T)', means: 'the most erosion a soil can take year after year and keep its productivity' },
    ],
    homework: {
      deed: 'Take a proper soil sample of a lawn or garden and fill in the form',
      how: '1. With permission, pick one area of a lawn or garden that looks uniform. 2. Take 10 to 15 small cores or trowel slices 4 to 6 inches deep, in a zigzag across it, into a clean plastic bucket. 3. Mix well and fill a labeled bag. 4. Find your state’s extension soil test form (search your state plus "soil test form") and fill it in. Mailing it to a lab is optional and often costs a few dollars.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'envs302-12',
    title: 'On the job: the site assessment and the handoff',
    minutes: 14,
    goals: [
      'Say what a Phase I site assessment does and does not tell a buyer',
      'Find the direction groundwater flows from three water levels',
      'Write the findings for a client without overstating them',
    ],
    steps: [
      {
        say: 'Our last case: a buyer wants a closed gas station lot, and the bank requires an environmental site assessment. You are the junior consultant.',
        board: {
          title: 'ENVS 302 · Lesson 12: The site assessment',
          lines: [
            'Why a buyer orders one',
            'What a Phase I covers',
            'Where groundwater is going',
            'Writing it up honestly',
          ],
        },
      },
      { say: 'Why does the bank care? Under Superfund, a new owner can inherit cleanup liability. Proper inquiry before buying helps a defense. Ask a lawyer.' },
      {
        say: 'The standard method is a Phase I Environmental Site Assessment, from the ASTM standard E1527. It is a review, and it takes no soil or water samples.',
        board: {
          title: 'A Phase I ESA',
          lines: [
            '1. Records review: maps, photos, agency files',
            '2. Site visit: walk it and look',
            '3. Interviews: owner, neighbors, past workers',
            '4. A report with conclusions and recommendations',
            'No sampling: that would be a Phase II',
          ],
        },
      },
      { say: 'Records come first. Old fire insurance maps, aerial photos, city directories and state tank databases show what stood on the lot and next door.' },
      {
        say: 'On site, look for signs of past use: fill pipes, vent pipes, stains, stressed plants, drums and floor drains. Photograph everything with notes.',
        board: {
          title: 'Signs to record',
          lines: [
            'Fill pipes, vents and old pump islands',
            'Stained pavement or soil, strange odors',
            'Drums, containers, floor drains',
            'Stressed plants or bare patches',
            'Neighbors that used solvents or fuel',
          ],
        },
      },
      {
        check: {
          ask: 'Records show tanks pulled in 1998 with no closure letter on file, and a dry cleaner next door. How should you classify this?',
          replies: [
            'No concern; the tanks were removed',
            'A recognized environmental condition to report',
            'Proof that the soil is contaminated',
          ],
          right: 1,
          why: 'A recognized environmental condition is the likely presence of a release. Missing closure paperwork and a neighboring solvent user raise real questions, though they prove nothing. Report them.',
        },
      },
      { say: 'The report’s first job is to tell the client what a Phase I is, so nobody expects it to prove that a lot is clean or dirty.' },
      { say: 'Interviews fill gaps. Ask the owner what was stored and where, whether there were spills, and where the tanks were. Note who said what.' },
      { say: 'You also check what stands near the lot. A dry cleaner, a dump or a gas station next door can send a plume under a clean-looking lot.' },
      { say: 'If a REC turns up, the usual advice is a Phase II: borings and monitoring wells put in by licensed drillers, and samples run by a lab.' },
      {
        solve: {
          title: 'A neighbor’s well',
          prompt: 'A Phase II found a plume on the lot. Groundwater has K = 15 m/day, gradient 0.006 and porosity 0.3. A neighbor’s well is 90 m downgradient. Using v = K × i ÷ n and treating the plume as moving with the water, how many days until it could reach the well?',
          answer: 300,
          tolerance: 3,
          unit: 'days',
          hints: [
            'v = 15 × 0.006 ÷ 0.3. First 15 × 0.006 = 0.09.',
            'v = 0.09 ÷ 0.3 = 0.3 m/day. Time = 90 ÷ 0.3.',
          ],
          solution: 'v = 15 × 0.006 ÷ 0.3 = 0.3 m/day. Time = 90 m ÷ 0.3 m/day = 300 days. Sticking to soil would slow it, but a consultant would still tell the client promptly, and the neighbor may need to be told by the owner.',
          after: 'Under a year is short. That is why consultants flag a possible pathway to a well in the first paragraph.',
        },
      },
      {
        lab: {
          title: 'Which way does the water flow?',
          at: 1,
          intro: 'Back to the stream table. Three test wells stand at the corners of a triangle on a sand bed. We read each water level to find the flow direction.',
          steps: [
            {
              do: 'Measure the water level in the three wells',
              see: 'Well A reads 10.0 m above the datum, well B reads 9.7 m and well C reads 9.2 m. The three are on a flat site, so the levels are directly comparable.',
            },
            {
              do: 'Find the direction of flow',
              ask: 'Groundwater flows toward:',
              replies: [
                'The lowest water level, well C',
                'The highest water level, well A',
                'The deepest well, whatever its level',
              ],
              right: 0,
              why: 'Groundwater flows downhill on the water table, from high levels to low. Here that is from A toward C; the exact bearing needs the wells’ positions.',
            },
            {
              do: 'Squirt dye at the pretend tank site beside well A',
              see: 'The dye moves slowly toward well C and stretches into a plume pointing at it. Well B stays clear.',
            },
            {
              do: 'Place a new monitoring well',
              ask: 'Where would a new well best catch a plume from the old tank?',
              replies: [
                'Downgradient, between the tank and the neighbor’s well',
                'On the far upgradient side of the lot',
                'Wherever it is cheapest to drill',
              ],
              right: 0,
              why: 'A monitoring well belongs in the path of flow between the source and what you want to protect. Upgradient wells show background water, not the plume.',
            },
          ],
          record: 'In your own words: how do three water levels show the direction of groundwater flow?',
          after: 'This three-point method is how consultants map flow before they decide where to drill.',
        },
      },
      {
        say: 'Conclusions must match the evidence. Consultants are trained to say what the assessment found, and never to promise a lot is clean.',
        board: {
          title: 'Writing it honestly',
          lines: [
            'Say what was done: records, visit, interviews',
            'Say what was found: name each REC and why',
            'Say what was not done: no sampling',
            'Recommend the next step, such as a Phase II',
            'Never write "clean" or "guaranteed"',
          ],
        },
      },
      {
        check: {
          ask: 'Benzene at a monitoring well is 50 µg/L, and the drinking-water limit is 5 µg/L. How far over the limit is it?',
          replies: ['45 times', '10 times', '0.1 times', 'It is under the limit'],
          right: 1,
          why: '50 ÷ 5 = 10, so ten times the limit. The difference is 45, but the factor over the limit is 10. Say it the way the client will understand.',
        },
      },
      {
        say: 'Ethics: report honestly even when the client will not like it. A qualified environmental professional signs the report. Never copy a firm’s work.',
      },
      {
        code: {
          title: 'The summary for the buyer',
          kind: 'write',
          prompt: 'Write a short summary for the buyer of the gas station lot. Say what was done, what was found, what was not done and what you recommend. Do not say the property is clean or guarantee anything.',
          starter: 'The lot is fine and you should buy it.',
          tests: [
            { name: '60 to 140 words', words: [60, 140] },
            { name: 'Four to eight sentences', sentences: [4, 8] },
            { name: 'Mentions the records review', uses: 'records', flags: 'i' },
            { name: 'Says no samples were taken', uses: '(no|not).{0,40}(sampl|test)', flags: 'i' },
            { name: 'Recommends a Phase II', uses: 'phase ii', flags: 'i' },
            { name: 'No overstated claims', lacks: '\\b(clean|guarantee[sd]?|safe|no contamination)\\b', flags: 'i' },
          ],
          hints: [
            'First sentence: what you did (records, a site visit and interviews).',
            'Then what you found, what you did not do (no soil or water samples), and recommend a Phase II.',
          ],
          solution: 'We completed a Phase I assessment of the lot. We reviewed old maps, aerial photos and agency records, visited the site and interviewed the owner. The records show three fuel tanks were removed in 1998 with no closure letter, and a dry cleaner stood next door. These are recognized environmental conditions. We did not take soil or water samples, so this review cannot say whether contamination is present. We recommend a Phase II with borings and monitoring wells before you decide. Please talk to your attorney about what the findings mean for liability.',
          review: 'Look for what was done, what was found, what was not done, and the Phase II recommendation, with no claim that the lot is clean.',
          after: 'That is honest: it says what you know, what you do not, and what to do next.',
        },
      },
      {
        explain: {
          ask: 'In your own words: what can a Phase I tell a buyer, and what can it not?',
          look: ['records', 'recognized', 'sampling', 'Phase II', 'contamination'],
          model: 'A Phase I reviews records, the site and interviews to find signs of past releases, called recognized environmental conditions. It takes no samples, so it cannot prove whether contamination is there. For that, a Phase II is needed.',
        },
      },
      { pause: PAUSE },
      { say: 'That is the work. In Unit 4 you carry out one project of your own, from plan to finished report.' },
    ],
    recap: [
      'A Phase I ESA reviews records, the site and interviews, and takes no samples.',
      'A recognized environmental condition is the likely presence of a release; it is reported, not proven.',
      'Three water levels give the flow direction; a monitoring well belongs downgradient of the source.',
      'Write what was done, found and not done; recommend a Phase II; never promise a lot is clean.',
    ],
    words: [
      { term: 'Phase I ESA', means: 'an environmental site assessment of records, a visit and interviews, with no sampling' },
      { term: 'Phase II', means: 'the sampling stage: borings, monitoring wells and lab tests of soil and water' },
      { term: 'recognized environmental condition', means: 'a sign that a release of a hazardous substance or petroleum is present or likely' },
      { term: 'downgradient', means: 'in the direction groundwater flows, downhill on the water table' },
      { term: 'liability', means: 'legal responsibility for the cost of cleanup' },
    ],
    homework: {
      deed: 'Do a mini records review of a property near you',
      how: '1. Pick a public site you know, such as a closed lot or an old industrial site. 2. Search EPA’s Cleanups in My Community and your state’s environmental agency site for it and its neighbors. 3. Look at old aerial images (a map app’s history or a USGS historical map). 4. Write a one-page summary: what you found, what you could not tell without samples, and what the next step would be. Stay on public land and public records; do not enter private property.',
      link: 'https://www.epa.gov/cleanups/cleanups-my-community',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'envs302-13',
    title: 'Project: plan your watershed report',
    minutes: 14,
    goals: [
      'Pick a place and a question narrow enough to answer',
      'List the public data and simple measurements you will use',
      'Lay out four sittings and what each will produce',
    ],
    steps: [
      {
        say: 'Welcome to Unit 4, your own project: a one-page, sourced report on the water and soil where you live. Four sittings: plan, do, check, show.',
        board: {
          title: 'ENVS 302 · Lesson 13: Plan your report',
          lines: [
            'The project: a one-page watershed report',
            'A place and a question',
            'Where the data will come from',
            'Four sittings, four products',
          ],
        },
      },
      {
        say: 'The finished report has five parts. Every lesson in this unit builds one or more of them, and every homework is a piece you keep.',
        board: {
          title: 'What the report holds',
          lines: [
            '1. Where I am: my watershed and nearest stream',
            '2. Where rain goes: roof and yard, in gallons',
            '3. How the stream and my tap look, from public data',
            '4. My soil: texture and how fast water soaks in',
            '5. One change that would help, with numbers',
          ],
        },
      },
      { say: 'A project starts with a question you can answer. "Where does my roof’s rain go, and what does it carry?" is good. "Is the planet polluted?" is not.' },
      { say: 'Choose one place you can reach: your home, your building’s lot, your school or a park. No yard is fine; a parking lot or street corner works.' },
      {
        say: 'Public data does much of the work. Name your sources now, with their web addresses, so the report can be checked by anyone.',
        board: {
          title: 'Sources you will use',
          lines: [
            'How’s My Waterway (EPA): your stream and its health',
            'Your utility’s water quality report (CCR)',
            'USDA Web Soil Survey: your soil map unit',
            'National Weather Service or a rain jar: rainfall',
            'USGS or your map app: area and watershed',
          ],
        },
      },
      {
        check: {
          ask: 'Which is the best question for this project?',
          replies: [
            'Is all the water everywhere safe?',
            'How can I solve climate change?',
            'Where does rain from my roof and driveway go, and how much is it?',
          ],
          right: 2,
          why: 'A good project question names a place, can be answered with data you can get, and leads to a number. The other two are too big to answer in four sittings.',
        },
      },
      { say: 'Do not worry if your place is small. Professionals often study a single lot or a single street; the method is the same at any size.' },
      { say: 'Keep a log from the first minute. Every number you use gets a date, a source, a unit and the page address. A project is trusted by its trail.' },
      {
        say: 'Here is a log line. Copy its shape for every number, and you will be able to defend the report to anyone who asks.',
        board: {
          title: 'A log line',
          lines: [
            'Date: 14 Oct · Place: back lot, 123 Elm St',
            'What: roof footprint · Value: 1,200 ft² · Unit: ft²',
            'How: paced 30 ft × 40 ft, checked on a map app',
            'Source/page: my own measurement',
          ],
        },
      },
      {
        check: {
          ask: 'A log line reads "pH 7, somewhere nearby." What is missing that would make it usable?',
          replies: [
            'The date, the exact place, how it was measured and the source',
            'A longer title',
            'Nothing; pH is always 7',
          ],
          right: 0,
          why: 'Without date, place, method and source, nobody can check or repeat it, not even you in a month. Every log line answers when, where, how and from what.',
        },
      },
      {
        say: 'Safety and permission come first. Work only on your own or public land, ask the owner before you dig, and stay out of construction sites.',
        board: {
          title: 'Ground rules',
          lines: [
            'Your own land, or public land only',
            'Ask the owner before you dig; call 811 before digging',
            'Stay on the bank; do not wade, never drink the water',
            'Wash hands after any contact with soil or water',
            'No tests of drinking water beyond reading public reports',
          ],
        },
      },
      { say: 'One number will anchor your report: the gallons your roof sheds. One inch of rain on a thousand square feet of roof footprint is about 623 gallons.' },
      {
        solve: {
          title: 'Gallons off a roof',
          prompt: 'A roof has a footprint of 1,500 ft². A storm drops 0.75 inch. Gallons = footprint in ft² × rain in inches ÷ 12 × 7.48. How many gallons does the roof shed?',
          answer: 701,
          tolerance: 3,
          unit: 'gallons',
          hints: [
            '1,500 × 0.75 ÷ 12 = 93.75 cubic feet.',
            '93.75 × 7.48 = 701.25 gallons.',
          ],
          solution: '1,500 ft² × 0.75 in ÷ 12 = 93.75 ft³. 93.75 × 7.48 gallons per ft³ = 701.25, about 701 gallons. A sloped roof sheds what its outline from above would catch, so use the footprint.',
        },
      },
      { say: 'Now write the question and plan. Be specific: your place, your question, your sources and what you will measure.' },
      {
        code: {
          title: 'Your project statement',
          kind: 'write',
          prompt: 'Write your project plan in a short paragraph: the place, your question, at least two data sources you will use, and one thing you will measure yourself.',
          starter: 'I will study water.',
          tests: [
            { name: '50 to 130 words', words: [50, 130] },
            { name: 'Three to seven sentences', sentences: [3, 7] },
            { name: 'Asks a question (a question mark)', uses: '\\?' },
            { name: 'Names a source (EPA, USGS, NRCS, utility, weather)', uses: 'EPA|USGS|NRCS|Web Soil|utility|weather|waterway', flags: 'i' },
            { name: 'Names something you will measure', uses: 'measure|jar|ring|pace|rain gauge|footprint', flags: 'i' },
          ],
          hints: [
            'Say where: your home, school or a park you can reach.',
            'Write the question as a sentence ending in a question mark, then list two sources and one thing you will measure.',
          ],
          solution: 'I will study the water and soil at my apartment building’s back lot on Elm Street. My question is: where does the rain from the roof and parking lot go, and how many gallons is it in a typical storm? I will use EPA’s How’s My Waterway to find my stream and the Web Soil Survey for the soil. I will measure the roof’s footprint by pacing it out, and I will test how fast water soaks into the grass strip with a ring.',
          review: 'Look for a place, a question that can be answered, named public sources and one thing he will measure.',
          after: 'That is a plan: a place, a question and a way to answer it.',
        },
      },
      {
        note: {
          prompt: 'Write your four sittings and what each will make.',
          example: 'Plan: question and sources. Do: data table. Check: fixes and a recommendation. Show: one-page report.',
        },
      },
      { pause: PAUSE },
      { say: 'Next sitting you go and gather it all. Bring your log, a tape or good pacing, a jar and a pen.' },
    ],
    recap: [
      'The project is a one-page, sourced report on the water and soil where you live, in four sittings.',
      'Pick one reachable place and a question you can answer with data.',
      'Name your public sources and keep a log: date, place, method, value, unit and source.',
      'Work safely on your own or public land, and ask before digging.',
    ],
    words: [
      { term: 'project question', means: 'the one specific question your report sets out to answer' },
      { term: 'data log', means: 'the record of every number, with its date, place, method, unit and source' },
      { term: 'footprint', means: 'the outline of a roof or building seen from above, used for rainfall catch' },
      { term: 'primary source', means: 'something you measured yourself, as against a number you read elsewhere' },
      { term: '811', means: 'the U.S. number to call before any digging so buried lines are marked' },
    ],
    homework: {
      deed: 'Write your one-page project plan sheet',
      how: '1. Choose your place and write your question. 2. List at least four sources with their web addresses (How’s My Waterway, your utility’s report, Web Soil Survey, a weather source). 3. Write what you will measure yourself: roof footprint, rainfall, soil jar or ring test. 4. Write the four sittings and one line on what each will make. Save it as a page you can show.',
      link: 'https://mywaterway.epa.gov/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'envs302-14',
    title: 'Project: gather your data and numbers',
    minutes: 14,
    goals: [
      'Collect each piece of data for the report with a clean record',
      'Compute roof runoff in gallons from your own measurements',
      'Avoid the usual mistakes in collecting data',
    ],
    steps: [
      {
        say: 'Today you gather. Five tasks match the five parts of the report. Do them in order, and write every number in your log as you go.',
        board: {
          title: 'ENVS 302 · Lesson 14: Gather your data',
          lines: [
            '1. Find your watershed and stream',
            '2. Sketch where your site’s water flows',
            '3. Measure roof and rain',
            '4. Read public data for stream and tap',
            '5. Name your soil, and test how fast it soaks',
          ],
        },
      },
      { say: 'Task one: find your watershed. Type your address into How’s My Waterway. Write the nearest stream, its larger watershed, and any impairment.' },
      { say: 'Task two: a flow sketch. Draw your site from above, with arrows for where water goes. Mark roofs, pavement, lawn, downspouts, slopes and drains.' },
      {
        say: 'Measure areas by pacing or a map app. Learn your own pace by walking a distance you know. For most adults it is close to two and a half feet.',
        board: {
          title: 'Measuring areas',
          lines: [
            'Pace a 100 ft stretch; divide to get your pace length',
            'Area = length × width, in ft²',
            'Roofs: use the footprint seen from above',
            'Never climb on a roof to measure it',
            'Check against a satellite map',
          ],
        },
      },
      { say: 'Task three: rain. A weather service gives rainfall at a local station. Or set a straight-sided jar in the open: its water depth is the rain depth.' },
      {
        check: {
          ask: 'A roof footprint is 30 ft by 40 ft and 0.5 inch of rain falls. About how many gallons come off it?',
          replies: ['About 31 gallons', 'About 4,500 gallons', 'About 748 gallons', 'About 374 gallons'],
          right: 3,
          why: '1,200 ft² × 0.5 in ÷ 12 = 50 ft³. 50 × 7.48 = 374 gallons. Forgetting to divide by 12 gives a wildly large number; always check the answer is sensible.',
        },
      },
      {
        check: {
          ask: 'You use a rain jar with sloping sides, wider at the top. Why is its depth a poor measure of rainfall?',
          replies: [
            'The water is deeper in a narrower base than the rain really fell',
            'Sloped jars attract more rain',
            'Sloped jars never fill',
          ],
          right: 0,
          why: 'A jar must have straight sides so a depth in the jar equals the depth that fell. A wide top and narrow bottom make the water look deeper than it was.',
        },
      },
      { say: 'Task four: read public data. For your stream and tap, copy each value with its unit, the report date and the standard, using Lesson 6’s unit rules.' },
      {
        say: 'Public data hides traps. Check each value’s date, its unit and the standard it is compared with, before you copy it down.',
        board: {
          title: 'Reading public data',
          lines: [
            'Note the date of the report or sample',
            'Copy the unit exactly: mg/L or µg/L',
            'Write the standard beside it, with its source',
            'Convert units before you compare',
          ],
        },
      },
      { say: 'Task five: soil. Look up your site in Web Soil Survey. Then run your own check, a settling jar or a ring test, on a spot you have permission to use.' },
      { say: 'Do the tasks on dry days, in daylight, and tell someone where you are going. Field work is mostly walking, so wear sturdy shoes.' },
      { say: 'Plan to repeat any number that matters. Two rain readings or three ring tests tell you far more than one.' },
      {
        say: 'Here are the usual slips. Check your log for each before you move on. They are easy to avoid when you know them.',
        board: {
          title: 'Common data slips',
          lines: [
            'Numbers with no unit or no date',
            'One measurement taken as the truth: repeat it',
            'Rain from one day, other data from another',
            'Photos with no note of when and where',
            'Mixing inches, feet and gallons',
          ],
        },
      },
      {
        lab: {
          title: 'Your yard in miniature',
          at: 1,
          intro: 'Come to the stream table. We built a tiny yard: a house block with a downspout, a driveway, a lawn and a low corner. Trace where roof water goes.',
          steps: [
            {
              do: 'Point the downspout at the driveway and sprinkle the roof',
              see: 'Water runs off the roof, across the driveway and into the channel. A cup at the end catches about 400 mL in the first minute.',
            },
            {
              do: 'Turn the downspout out onto the lawn and repeat',
              see: 'The lawn drinks much of it. The cup at the end catches only about 150 mL.',
            },
            {
              do: 'Scoop a shallow dish in the lawn’s low corner and repeat',
              see: 'Water pools in the dish and slowly soaks away. The cup at the end catches about 20 mL.',
            },
            {
              do: 'Compare the three runs',
              ask: 'Why does the dish keep so much water out of the channel?',
              replies: [
                'It holds the water long enough for the soil to take it in',
                'It makes the soil waterproof',
                'It makes the rain stop falling',
              ],
              right: 0,
              why: 'A shallow dish, such as a rain garden, slows water and gives it time to soak in. A real rain garden is usually put at least ten feet from a house wall so the water does not reach the foundation.',
            },
          ],
          record: 'In your own words: where would your own site’s roof water go today, and what could change that?',
          after: 'That is your improvement idea in miniature. Next sitting you will put numbers on it.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does your data table need units, dates and sources on every line?',
          look: ['unit', 'date', 'source', 'check', 'repeat'],
          model: 'A number with no unit or date cannot be compared or repeated. Recording the unit, date, place, method and source lets anyone, including me later, check the work and trust the results.',
        },
      },
      { pause: PAUSE },
      { say: 'Next sitting we check everything before you build your recommendation.' },
    ],
    recap: [
      'Gather in order: watershed, flow sketch, roof and rain, public data, soil.',
      'Pace and map areas on the ground; never climb on a roof.',
      'A rain jar needs straight sides; roof gallons = footprint × inches ÷ 12 × 7.48.',
      'A shallow dish or rain garden slows water so the soil can take it in.',
    ],
    words: [
      { term: 'flow sketch', means: 'a drawing of a site from above with arrows showing where water goes' },
      { term: 'pace length', means: 'the length of your own step, used to measure distances' },
      { term: 'rain garden', means: 'a shallow planted dip that soaks up runoff from a roof or pavement' },
      { term: 'impaired', means: 'a water body that fails a standard for some use, like swimming' },
    ],
    homework: {
      deed: 'Fill in your full data table with units, dates and sources',
      how: '1. Do all five tasks: watershed name, a flow sketch, roof footprint and a rainfall value, two public data values for your stream or tap, and your soil from Web Soil Survey plus a jar or ring test. 2. Put each number in a table with its unit, date, method and source. 3. Compute roof gallons for one storm. 4. Keep the sketch and photos with dates. Work only on your own or public land.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'envs302-15',
    title: 'Project: check your numbers and improve',
    minutes: 14,
    goals: [
      'Check your data for unit errors, absurd values and disagreements',
      'Report numbers with honest rounding and limits',
      'Choose one improvement and put a number on its benefit',
    ],
    steps: [
      {
        say: 'You have a table. Now find what is wrong with it. Checking is where a student project turns into a professional one.',
        board: {
          title: 'ENVS 302 · Lesson 15: Check and improve',
          lines: [
            'Three checks: units, sense, a second source',
            'Say how sure you are',
            'Choose one improvement',
            'Put a number on it',
          ],
        },
      },
      {
        say: 'Run three checks on every number. Are the units right? Is the value sensible? Does a second source agree?',
        board: {
          title: 'The three checks',
          lines: [
            '1. Units: did I convert, and does every line say its unit?',
            '2. Sense: is it the right size, or off by 10 or 1,000?',
            '3. Second source: does another way agree?',
          ],
        },
      },
      {
        say: 'Keep some anchor numbers in your head. They let you spot a slip at a glance.',
        board: {
          title: 'Anchors',
          lines: [
            '1 inch on 1,000 ft² of roof = about 623 gallons',
            'Sand soaks inches an hour; clay only a fraction',
            'Nitrate limit 10 mg/L as N; arsenic 10 µg/L',
            '1 mg/L = 1,000 µg/L',
          ],
        },
      },
      { say: 'Test your roof number against the anchor. If a thousand square feet shed 623 gallons per inch, then twelve hundred should shed about 750.' },
      { say: 'A second source catches deeper mistakes. Compare your jar test with Web Soil Survey. If they disagree, the question is why, not which one to pick.' },
      {
        check: {
          ask: 'Your jar says 60% clay, but Web Soil Survey lists a sandy loam at your site. What is the best response?',
          replies: [
            'Delete the jar result and use the map alone',
            'Average the two and call it a loam',
            'Redo the jar with more spots and careful layer readings, and note the mismatch',
          ],
          right: 2,
          why: 'A disagreement is information. Maybe you shook too little, read the layers wrong, or the lot is fill soil that the map does not show. Repeat, investigate, and say what you found.',
        },
      },
      { say: 'Say how sure you are. A rain jar read to the nearest eighth inch does not justify four digits. Say "about 750 gallons" and what it depends on.' },
      {
        check: {
          ask: 'Your calculator says the roof shed 748.4 gallons, but the rain was read to the nearest eighth of an inch. How should you report it?',
          replies: [
            'About 750 gallons, based on a rain reading to the nearest 1/8 inch',
            '748.4 gallons exactly',
            'Between 0 and 5,000 gallons',
          ],
          right: 0,
          why: 'Report no more precision than your measurement supports, and say what it rests on. Too many digits imply a certainty you do not have.',
        },
      },
      { say: 'Now improve. Pick one change: a rain barrel, a downspout turned onto the lawn, a rain garden or mulch on bare soil. Match it to your numbers.' },
      {
        say: 'Judge each option on what it saves in numbers, what it costs in money and effort, and whether you are allowed to do it. Renters ask first.',
        board: {
          title: 'Choosing a change',
          lines: [
            'Rain barrel: catches the roof’s first rain; low cost',
            'Downspout to lawn: free; keep it 10 ft from walls',
            'Rain garden: bigger job; check utility lines first',
            'Mulch or cover on bare soil: cheap and effective',
            'Ask the owner; call 811 before digging',
          ],
        },
      },
      {
        solve: {
          title: 'How fast does a rain barrel fill?',
          prompt: 'A 55-gallon barrel is fed by a roof with a 1,200 ft² footprint. One inch of rain sheds 1,200 ÷ 12 × 7.48 = 748 gallons off that roof. How many inches of rain fill the barrel? Answer to two decimals.',
          answer: 0.07,
          tolerance: 0.01,
          unit: 'inches',
          hints: [
            'Divide the barrel’s volume by the gallons per inch: 55 ÷ 748.',
            '55 ÷ 748 = 0.0735, so about 0.07 inch.',
          ],
          solution: '55 gal ÷ 748 gal per inch = 0.0735 inch. The barrel fills in the first tenth of an inch of rain. That is why a barrel helps in a light shower, but a big storm overflows it, so it must have an overflow hose that points away from the house, and a screen over the top to keep out mosquitoes. The water is for plants, not for drinking.',
          after: 'A barrel is a good small step. A rain garden or a lawn handles the big storms. Many sites use both.',
        },
      },
      { say: 'Before you pick, check the numbers on both sides of the choice: what it costs you now, and what it saves each time it rains.' },
      { say: 'Save your first draft and your changes. Showing how a number was corrected is a strength in a report, not a weakness.' },
      { say: 'Show your work to someone who knows nothing about water. Watch where they stumble. Their questions show you what the report has not said yet.' },
      {
        check: {
          ask: 'A reader asks what "mg/L as N" means in your report. What is the best fix?',
          replies: [
            'Tell them to look it up',
            'Add a plain-words definition the first time it appears',
            'Take the number out',
          ],
          right: 1,
          why: 'A report is for readers, not for you. Define each technical term once in plain words and keep the number, so it is both honest and understandable.',
        },
      },
      {
        code: {
          title: 'The improvement paragraph',
          kind: 'write',
          prompt: 'Write a paragraph recommending one change for your site. Name the change, give one number showing its benefit, say what it costs or takes, and say who must approve it.',
          starter: 'I think we should do something about the water.',
          tests: [
            { name: '45 to 120 words', words: [45, 120] },
            { name: 'Three to six sentences', sentences: [3, 6] },
            { name: 'Names a change (barrel, garden, downspout, mulch)', uses: 'barrel|garden|downspout|mulch|cover', flags: 'i' },
            { name: 'Gives a number', uses: '\\d' },
            { name: 'Mentions gallons or inches', uses: 'gallon|inch', flags: 'i' },
            { name: 'Says who must approve it', uses: 'owner|landlord|permission|approv|ask', flags: 'i' },
          ],
          hints: [
            'Name the change and put one number to it, like gallons or inches of rain.',
            'Finish with the cost or effort and who has to say yes.',
          ],
          solution: 'I recommend putting a 55-gallon rain barrel under the downspout at the back corner of the building. It fills in about 0.07 inch of rain, so it would catch most of the roof’s water in a light shower. The barrel costs under a hundred dollars and takes about an hour to set up with an overflow hose. I would ask the landlord for permission first, and I would keep the overflow at least ten feet from the wall.',
          review: 'Look for one named change, one number, the effort or cost and who approves it.',
          after: 'Good. A recommendation with one honest number beats five vague ones.',
        },
      },
      {
        note: {
          prompt: 'List the three things in your project you are least sure of.',
          example: 'One rain reading; the jar was shaken only once; I guessed the lawn’s slope.',
        },
      },
      { pause: PAUSE },
      { say: 'Next, the last sitting: finish the report, show it and put it to work for you.' },
    ],
    recap: [
      'Check every number three ways: units, sense and a second source.',
      'Report only the precision your measurement supports, and say what it rests on.',
      'Pick one change, put a number on its benefit, and ask who must approve it.',
      'Show the report to an outsider and fix whatever confuses them.',
    ],
    words: [
      { term: 'sanity check', means: 'testing whether a number is the right size before you trust it' },
      { term: 'second source', means: 'an independent way of getting the same fact, used to cross-check' },
      { term: 'precision', means: 'how many digits a number honestly supports, given how it was measured' },
      { term: 'rain barrel', means: 'a container under a downspout that catches roof water for later use' },
      { term: 'overflow', means: 'the outlet that carries extra water safely away when a barrel is full' },
    ],
    homework: {
      deed: 'Check your table, fix errors and get one outsider’s questions',
      how: '1. Go down your data table and run the three checks on each number; correct anything wrong and write what you changed. 2. Compare your soil jar or ring result with Web Soil Survey and note any mismatch and why. 3. Pick one improvement and compute one number for its benefit. 4. Show your draft to a friend or family member and write down three questions they asked.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'envs302-16',
    title: 'Project: finish, show and use it',
    minutes: 14,
    goals: [
      'Lay out a clear one-page report with sources and honest limits',
      'Describe the project truthfully on a résumé and in an interview',
      'Name your next steps in environmental science',
    ],
    steps: [
      {
        say: 'This is the last sitting. You turn your table and sketch into a one-page report, then into something that can help you get work or a school place.',
        board: {
          title: 'ENVS 302 · Lesson 16: Finish and show it',
          lines: [
            'The one-page layout',
            'Plain words, honest limits, sources',
            'The résumé line and the interview story',
            'What to learn next',
          ],
        },
      },
      {
        say: 'Put the answer first. A reader gives you thirty seconds, so the top of the page says what you found, with your best number in the first line.',
        board: {
          title: 'The one-page layout',
          lines: [
            'Title, place and date',
            'The question and the short answer, with one big number',
            'Three key numbers or a small table, and a flow sketch',
            'Your recommendation and its cost',
            'Sources with page addresses and limits',
          ],
        },
      },
      { say: 'Use plain words. Define each term once, put units on every number and round honestly. Add a limits line: "one soil jar, one rain reading, one day."' },
      {
        check: {
          ask: 'Which is the best opening line for the report?',
          replies: [
            'This report is about water and many things related to it.',
            'Water is important to all life on Earth.',
            'My roof sheds about 750 gallons per inch of rain, and most runs to the street drain.',
          ],
          right: 2,
          why: 'It gives the finding, a number, a unit and the point, in one line. The others tell the reader nothing they did not already know.',
        },
      },
      { say: 'List your sources at the bottom with the page address and the date you read each. If you measured something yourself, say so.' },
      {
        say: 'Now put it to work. A good résumé line starts with a strong verb, says what you did and how, and ends with a number. It must be completely true.',
        board: {
          title: 'A résumé line',
          lines: [
            'Independent project: Analyzed roof and yard runoff for',
            'my building using EPA, USGS and NRCS public data and',
            'my own measurements; estimated about 750 gallons per',
            'inch of rain and proposed a rain barrel to cut it.',
          ],
        },
      },
      {
        check: {
          ask: 'Which résumé line is honest and strong for a student who did this project?',
          replies: [
            'Environmental engineer who solved my city’s stormwater problem',
            'Led a team of ten on a watershed study',
            'Independent project: estimated roof runoff from EPA data; proposed a rain barrel',
            'Expert in hydrology with years of field experience',
          ],
          right: 2,
          why: 'It calls the work what it was, an independent project, and says the method and a number. The others claim a job, a team, or experience that did not exist, and an interviewer will catch that.',
        },
      },
      { say: 'Before you share it, read it aloud once. You will hear the sentences that run on and the numbers that have lost their units.' },
      { say: 'Portfolio: save the report as a PDF. Keep the data table, sketch and photos as backup. Put it where you can share a link.' },
      {
        say: 'In an interview, tell the project as a short story. Use these four parts. Sixty seconds is plenty.',
        board: {
          title: 'The 60-second story',
          lines: [
            'Situation: the question I wanted to answer',
            'Task: what I decided to measure and read',
            'Action: what I did, with one specific number',
            'Result: what I found, and what I would do next',
          ],
        },
      },
      {
        say: 'Where next? Courses in field methods, GIS and environmental policy build on this. Spreadsheets and free GIS software strengthen your data work.',
        board: {
          title: 'Next steps',
          lines: [
            'Courses: ENVS 202 Field Methods & GIS; ENVS 301 Policy',
            'Tools: spreadsheets, QGIS or ArcGIS, a field notebook',
            'Safety training for field work (check the employer)',
            'Certifications: water operator, erosion control, PG or PE',
            'Volunteer: stream monitoring groups, watershed councils',
          ],
        },
      },
      { say: 'For work, look at conservation districts, watershed councils, water utilities, consulting firms and city stormwater offices. Volunteering counts.' },
      { say: 'Licenses and certifications are set by each state, so check yours before you plan around one. Employers can tell you which ones they will pay for.' },
      {
        code: {
          title: 'Your résumé line',
          kind: 'write',
          prompt: 'Write one honest résumé entry for your project, in one or two sentences. Start with "Independent project", say what you did and the data you used, and end with one number.',
          starter: 'Did a water project.',
          tests: [
            { name: '22 to 55 words', words: [22, 55] },
            { name: 'One to three sentences', sentences: [1, 3] },
            { name: 'Begins with "Independent project"', uses: '^\\s*independent project', flags: 'i' },
            { name: 'Names a data source', uses: 'EPA|USGS|NRCS|Web Soil|weather|utility', flags: 'i' },
            { name: 'Includes a number', uses: '\\d' },
            { name: 'No inflated claims', lacks: '\\b(expert|world-class|leading|passionate|guru|engineer)\\b', flags: 'i' },
          ],
          hints: [
            'Start with "Independent project:" and a verb like analyzed, estimated or mapped.',
            'Name your sources, give one real number, and add the change you proposed.',
          ],
          solution: 'Independent project: Analyzed rain runoff and soil for my apartment building using EPA, USGS and NRCS public data and my own measurements. Estimated about 750 gallons per inch of rain and proposed a rain barrel with an overflow to cut the load on the street drain.',
          review: 'Look for the opening phrase, a data source, one real number and no inflated claims.',
          after: 'That line is true, specific and checkable, which is what an employer wants to see.',
        },
      },
      {
        explain: {
          ask: 'In your own words: tell a stranger in four sentences what you found out about the water at your site.',
          look: ['roof', 'gallons', 'soil', 'stream', 'change'],
          model: 'My roof sheds about 750 gallons for every inch of rain, and most of it runs to the street drain and the nearby stream. My soil soaks water at a moderate rate. A rain barrel or a lawn would keep much of that water in place. The numbers come from public data and my own measurements, with limits.',
        },
      },
      { pause: PAUSE },
      { say: 'You can now follow water from the ridge to the tap, test it, plan with it and show what you found. Take the project with you. Well done.' },
    ],
    recap: [
      'Put the answer and your best number first, use plain words, units everywhere, and list sources and limits.',
      'A résumé line names what you did, how and a number; call it an independent project and claim nothing more.',
      'Tell the project in sixty seconds: situation, task, action, result.',
      'Next steps: field methods and GIS, policy, tools, safety training, and local water and conservation employers.',
    ],
    words: [
      { term: 'portfolio', means: 'a saved set of your work that you can show to a school or an employer' },
      { term: 'limits line', means: 'a short note saying what your data could not show' },
      { term: 'independent project', means: 'work you chose and did yourself, outside a job or a class assignment' },
      { term: 'certification', means: 'a credential from an agency or group showing you passed training or an exam' },
    ],
    homework: {
      deed: 'Finish your one-page report as a PDF and show it to someone',
      how: '1. Lay out the report: title, question and answer with one big number, a small table, your flow sketch, the recommendation and sources. 2. Save it as a PDF with the data table and photos kept as backup. 3. Write your résumé line and a 60-second story. 4. Show or send it to one person and note one thing they said.',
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
  {
    ask: 'In August a basin gets P = 60 mm, loses ET = 90 mm and sends Q = 10 mm down its stream. What is ΔS and what does it mean?',
    replies: [
      '+40 mm: storage grew',
      '−40 mm: storage was drawn down',
      '−20 mm: the gauge is wrong',
      '+160 mm: the basin flooded',
    ],
    right: 1,
    why: 'ΔS = P − ET − Q = 60 − 90 − 10 = −40 mm. A negative value means soil and groundwater gave up water, as often happens in summer.',
  },
  {
    ask: 'A lab reports arsenic as "ND" with a reporting limit of 20 µg/L. The drinking-water limit is 10 µg/L. What can you conclude?',
    replies: [
      'The water is below the limit, since nothing was detected',
      'Arsenic is exactly 20 µg/L',
      'The result cannot be compared; arsenic must be zero',
      'Nothing yet; the lab’s limit is too high, so ask for a lower one',
    ],
    right: 3,
    why: 'The lab could only see arsenic above 20. A value of 15 would still read ND yet exceed the limit of 10. You need a method with a lower reporting limit.',
  },
  {
    ask: 'Three creek samples have E. coli counts of 10, 100 and 1,000 per 100 mL. What is the geometric mean?',
    replies: ['370', '1,110', '100', '10'],
    right: 2,
    why: '10 × 100 × 1,000 = 1,000,000, and the cube root is 100. The plain average, 370, is pulled up by the one large count.',
  },
  {
    ask: 'A roof has a 1,000 ft² footprint. About how many gallons does 1 inch of rain shed from it?',
    replies: ['About 623 gallons', 'About 83 gallons', 'About 6,230 gallons', 'About 12,000 gallons'],
    right: 0,
    why: '1,000 ft² × 1 in ÷ 12 = 83.3 ft³, and 83.3 × 7.48 gallons per ft³ = 623 gallons. Forgetting to divide by 12 gives a number twelve times too large.',
  },
  {
    ask: 'A settled jar shows sand 1 cm, silt 3 cm and clay 6 cm. What texture does it most likely represent?',
    replies: ['Sandy loam', 'Loam', 'Clay', 'Silt loam'],
    right: 2,
    why: 'Clay is 6 of 10 cm, which is 60%. A soil with 40% or more clay, and not much sand, is a clay. It will hold water and nutrients but drain slowly.',
  },
  {
    ask: 'A plume must travel 90 m to a well. The water’s seepage speed is 0.3 m/day and the chemical has a retardation factor R = 3. How long until it arrives?',
    replies: ['300 days', '900 days', '30 days', '270 days'],
    right: 1,
    why: 'The chemical moves at 0.3 ÷ 3 = 0.1 m/day, so 90 ÷ 0.1 = 900 days. Without sticking to soil it would arrive in 300 days.',
  },
  {
    ask: 'A corn crop needs 90 pounds of nitrogen per acre, and you use fertilizer graded 30-0-0. How many pounds of product per acre?',
    replies: ['27 pounds', '120 pounds', '2,700 pounds', '300 pounds'],
    right: 3,
    why: 'Product = nutrient ÷ percent as a decimal = 90 ÷ 0.30 = 300 pounds of product per acre.',
  },
  {
    ask: 'After a storm, mud has washed under the bottom of a silt fence along a slope. What is the most likely fix?',
    replies: [
      'Trench in the bottom edge, pack soil against it, and cover the bare slope above',
      'Make the fence taller so water cannot flow under it',
      'Move the fence to the top of the slope',
      'Remove the fence and let the water spread out',
    ],
    right: 0,
    why: 'Silt fence works only when its bottom is buried in a trench. Mulch or seed on the slope keeps soil from moving in the first place.',
  },
  {
    ask: 'What does a Phase I environmental site assessment include?',
    replies: [
      'Drilling borings and sampling soil and groundwater',
      'A records review, a site visit and interviews, with no sampling',
      'A guarantee that the property is free of contamination',
      'A cleanup of any contamination found',
    ],
    right: 1,
    why: 'A Phase I reviews records, the site and interviews to find signs of past releases. It takes no samples. Sampling is a Phase II, and a cleanup is a separate job.',
  },
  {
    ask: 'In your project report you measured infiltration once, at one spot, on a dry day, and got 3 in/hr. Which is the most honest way to write it?',
    replies: [
      'My soil soaks up exactly 3.00 in/hr everywhere on the property',
      'Infiltration is 3 in/hr, which proves no runoff will occur',
      'One ring test at one spot on a dry day gave about 3 in/hr; I would repeat it in more places',
      'The soil is sand, so the rate is about 3 in/hr',
    ],
    right: 2,
    why: 'It reports the value, the method and the limits. One test at one spot cannot show a whole property, so an honest report says so and suggests repeating it.',
  },
];
