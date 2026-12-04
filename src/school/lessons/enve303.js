// ENVE 303 — Environmental Chemistry & Remediation. Professor Anselm Vukovich, the
// Reactor Room (the Crucible Hall, Ironhold). The chemistry of water, soil and air
// (acids and buffers, solubility, redox, sorption), the fate and transport of a
// contaminant (partitioning, groundwater flow, retardation, decay), the cleanup of
// soil and groundwater, and risk assessment with a cleanup plan. Its stations: 0 the
// demonstration table (the sand tank and its dyes), 1 the cloud chamber, 2 the
// treatment bench (Kwame: buffers and a carbon column). The shape of a lesson is in
// ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'enve303-1',
    title: 'Chemistry of water, soil and air',
    minutes: 14,
    goals: [
      'Use pH and alkalinity to explain why some waters resist acid',
      'Explain how temperature, oxygen and redox control what dissolves',
      'Describe how soil holds chemicals by sorption and ion exchange',
    ],
    steps: [
      {
        say: 'Welcome back. To clean up a contaminant you must know how it behaves. That is chemistry, and it works the same in a lake, a field or the sky.',
        board: {
          title: 'ENVE 303 · Lesson 1: The chemistry underneath',
          lines: [
            'Acids, bases and buffers: pH',
            'Gases in water: solubility and temperature',
            'Oxidation and reduction: redox',
            'Soil: how it holds chemicals',
          ],
        },
      },
      { say: 'Think of air, water and soil as three rooms in one house. Chemicals move between them, and the rules of each room decide who stays and who leaves.' },
      {
        say: 'Start with acidity. pH is the negative log of the hydrogen ion concentration. One pH unit is a factor of ten, not a step of one.',
        board: {
          title: 'pH',
          lines: [
            'pH = −log [H⁺]  ([H⁺] in mol/L)',
            'pH 7: neutral · below 7 acid · above 7 basic',
            'Each pH unit = 10 times the H⁺',
            'pH 4 has 1,000 times the H⁺ of pH 7',
          ],
        },
      },
      { say: 'Even clean rain is slightly acidic. Carbon dioxide from the air dissolves in it to make carbonic acid, which puts natural rain near pH 5.6.' },
      { say: 'Acid rain is lower. Sulfur dioxide and nitrogen oxides from burning fuel become sulfuric and nitric acid, and rain at pH 4 to 4.5 is common downwind.' },
      { say: 'In the air itself, sunlight and a reactive molecule, the hydroxyl radical, slowly oxidize pollutants. It is how the atmosphere cleans itself.' },
      {
        solve: {
          title: 'How much more acid?',
          prompt: 'Clean rain has pH 5.6. A storm downwind of a power plant brings rain at pH 4.6. How many times higher is the hydrogen ion concentration in the acid rain?',
          answer: 10,
          unit: 'times',
          hints: [
            'Each pH unit is a factor of 10. How many units apart are 5.6 and 4.6?',
            'They are exactly 1 unit apart, so the factor is 10¹.',
          ],
          solution: '[H⁺] = 10^−pH. Clean rain: 10^−5.6. Acid rain: 10^−4.6. The ratio is 10^(5.6 − 4.6) = 10¹ = 10 times higher.',
          after: 'One pH unit, ten times the acid. That is why small pH changes matter to fish.',
        },
      },
      {
        say: 'Why does one lake die from acid rain while another shrugs it off? Buffering. Dissolved bicarbonate, the main part of alkalinity, soaks up acid.',
        board: {
          title: 'The carbonate buffer',
          lines: [
            'CO₂ + H₂O ⇌ H₂CO₃ ⇌ H⁺ + HCO₃⁻ ⇌ 2 H⁺ + CO₃²⁻',
            'Acid added: HCO₃⁻ + H⁺ → H₂CO₃ (pH changes little)',
            'Alkalinity: the water’s capacity to take acid',
            'Limestone regions: high alkalinity · granite: low',
          ],
        },
      },
      {
        lab: {
          title: 'Buffered or not?',
          at: 2,
          intro: 'Kwame has two beakers: distilled water and tap water with bicarbonate in it. We will add the same acid to both and watch the pH.',
          steps: [
            {
              do: 'Read the starting pH of each',
              see: 'The distilled water reads pH 5.7, a little acidic from dissolved carbon dioxide. The bicarbonate tap water reads pH 7.9.',
            },
            {
              do: 'Add 5 drops of 0.1 M hydrochloric acid to 100 mL of each',
              see: 'The distilled water drops to about pH 3.6. The tap water barely moves: it reads 7.8.',
            },
            {
              do: 'Explain the difference',
              ask: 'The same acid hit both beakers. Why did only one change a lot?',
              replies: ['Bicarbonate in the tap water took up the acid', 'The tap water was colder', 'Distilled water has more hydrogen'],
              right: 0,
              why: 'Bicarbonate reacts with H⁺ and holds it as carbonic acid, so the free H⁺ rises only a little. Distilled water has no buffer, so the same acid changes its pH a lot.',
            },
            {
              do: 'Add acid to a third beaker holding limestone chips',
              see: 'It fizzes as calcium carbonate dissolves and gives off carbon dioxide. The pH climbs back toward 7 even as you add more acid.',
            },
            {
              do: 'Warm a flask of tap water on a hot plate',
              see: 'Long before it boils, tiny bubbles cling to the glass. Dissolved gases are leaving the water as it warms.',
            },
            {
              do: 'Think about what the bubbles mean',
              ask: 'Warm water holds less dissolved oxygen. What does that mean for fish downstream of a hot discharge?',
              replies: ['Less oxygen is available, so the fish are stressed', 'More oxygen is available', 'Nothing changes for fish'],
              right: 0,
              why: 'Gas solubility falls as temperature rises. Water holds about 14.6 mg/L oxygen at 0 °C but only about 9.1 at 20 °C, so warm water has less for fish.',
            },
          ],
          record: 'In your own words: what makes a water body able to resist acid rain?',
          after: 'Limestone and bicarbonate are nature’s antacids. Granite lakes have almost none, so they suffer first.',
        },
      },
      {
        check: {
          ask: 'Two streams get the same acid rain. One crosses limestone, one crosses granite. Which one’s pH falls more?',
          replies: ['The limestone stream', 'The granite stream', 'Both fall the same'],
          right: 1,
          why: 'Limestone dissolves into alkalinity and neutralizes acid. Granite gives almost none, so the granite stream is poorly buffered and its pH drops.',
        },
      },
      {
        say: 'Next, redox. Oxidation is losing electrons and reduction is gaining them. In water, redox decides which forms of a metal dissolve.',
        board: {
          title: 'Redox in groundwater',
          lines: [
            'Microbes use up oxygen first, then nitrate, then iron...',
            'Oxygen present: Fe³⁺ forms rust, stays solid',
            'No oxygen: Fe²⁺ dissolves in the water',
            'Cr(VI) is mobile and toxic · Cr(III) is less so',
          ],
        },
      },
      { say: 'Soil and air interact too. Rain washes acid-forming gases out of the sky and onto the ground, where the soil’s chemistry decides what happens next.' },
      { say: 'This is why a clear well turns orange in your glass. The iron was dissolved without oxygen, then air oxidized it into rust-colored solid.' },
      {
        say: 'Soil is the third room. Clay and organic matter are negatively charged, so they hold on to positive ions like calcium, potassium and lead.',
        board: {
          title: 'Soil as a sponge',
          lines: [
            'Sand, silt, clay: particle sizes',
            'Clay and humus: negative surfaces',
            'Cation exchange: soil holds + ions (Ca²⁺, K⁺, Pb²⁺)',
            'Oily chemicals stick to organic matter (sorption)',
          ],
        },
      },
      { say: 'This holding is sorption. The more a soil sorbs a chemical, the slower the chemical moves. Next lesson we will put a number on that.' },
      {
        check: {
          ask: 'Groundwater without oxygen is clear when pumped, but a brown stain forms after standing in a bucket. What most likely happened?',
          replies: ['Dissolved Fe²⁺ oxidized to solid Fe³⁺ in the air', 'Algae grew overnight', 'The pH dropped to 3'],
          right: 0,
          why: 'Redox decides this. Without oxygen iron stays dissolved. Once air reaches it, iron oxidizes to rust-colored solids that drop out and stain.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does buffering matter when we ask how an acid or a contaminant will behave in a water body?',
          look: ['buffer', 'alkalinity', 'pH', 'bicarbonate'],
          model: 'A buffered water body resists changes in pH, because bicarbonate takes up added acid. That keeps metals and living things in a steady range. An unbuffered one swings, and the chemistry of everything in it can change.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'pH = −log [H⁺]. One unit is a factor of ten. Natural rain is about pH 5.6, from dissolved CO₂.',
      'Alkalinity, mostly bicarbonate, buffers acid. Limestone regions are well buffered, granite ones are not.',
      'Gases dissolve less in warm water. Redox controls whether iron and other metals dissolve (no oxygen) or settle (oxygen).',
      'Clay and organic matter hold positive ions and oily chemicals by sorption, which slows their movement.',
    ],
    words: [
      { term: 'pH', means: 'the negative log of hydrogen ion concentration, a measure of acidity' },
      { term: 'buffer', means: 'a dissolved mix that resists a change in pH when acid or base is added' },
      { term: 'alkalinity', means: 'the capacity of water to neutralize acid, mostly from bicarbonate' },
      { term: 'redox', means: 'reactions that transfer electrons: oxidation loses them, reduction gains them' },
      { term: 'sorption', means: 'a chemical sticking to the surface of soil particles' },
      { term: 'cation exchange', means: 'soil holding positive ions on its negative surfaces and swapping them' },
    ],
    homework: {
      deed: 'Test the pH of three waters at home with a cheap kit',
      how: 'Buy pH test strips (aquarium or pool kits work) or use a store pH meter. Test tap water, bottled water, and rainwater or distilled water. Write the three pH values. Then add a few drops of vinegar to each and retest. Explain which resisted change best and why.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'enve303-2',
    title: 'Fate and transport of contaminants',
    minutes: 14,
    goals: [
      'Explain advection, dispersion, sorption and degradation',
      'Calculate groundwater seepage velocity and a retardation factor',
      'Use half-life to predict how long a contaminant lasts',
    ],
    steps: [
      {
        say: 'A spill happens in a moment, but its story takes years. Fate is what happens to the chemical. Transport is where it goes. Together they set the risk.',
        board: {
          title: 'ENVE 303 · Lesson 2: Fate and transport',
          lines: [
            'Transport: advection, dispersion, diffusion',
            'Fate: sorption, volatilization, degradation',
            'Groundwater speed: Darcy’s law',
            'Retardation and half-life',
          ],
        },
      },
      {
        say: 'Four things happen to a chemical in the ground. It moves with the water, it spreads out, it sticks to soil, and it may break down.',
        board: {
          title: 'The four processes',
          lines: [
            'Advection: carried along by flowing water',
            'Dispersion: spreads and dilutes as it travels',
            'Sorption: sticks to soil, slowing it down',
            'Degradation: microbes or reactions break it down',
          ],
        },
      },
      { say: 'Gasoline floats on the water table, lighter than water. Dense solvents like TCE sink. Float or sink, it decides where you must look.' },
      { say: 'Advection is the big mover. Groundwater flows slowly, often just centimeters to about a meter in a day, from high water table to low.' },
      {
        say: 'Darcy’s law uses K, how easily soil passes water, and i, the water table’s slope. Water moves only in the pores, so we divide by porosity.',
        board: {
          title: 'Groundwater seepage velocity',
          lines: [
            'v = K × i ÷ n',
            'K: hydraulic conductivity (m/day) · i: slope (m/m)',
            'n: porosity (fraction of soil that is open pores)',
            'Example: K 10 m/d, i 0.005, n 0.3 → v = 0.17 m/day',
          ],
        },
      },
      {
        solve: {
          title: 'How fast does the water move?',
          prompt: 'A sand aquifer has K = 20 m/day, a water table slope i = 0.003 and a porosity n = 0.30. What is the seepage velocity in m/day?',
          answer: 0.2,
          tolerance: 0.005,
          unit: 'm/day',
          hints: [
            'Use v = K × i ÷ n. Multiply K and i first.',
            '20 × 0.003 = 0.06. Now divide by 0.30.',
          ],
          solution: 'v = K × i ÷ n = 20 × 0.003 ÷ 0.30 = 0.06 ÷ 0.30 = 0.20 m/day, so about 73 m in a year.',
          after: 'Seventy-three meters a year. Groundwater moves slowly, but it never stops.',
        },
      },
      {
        say: 'Many chemicals lag behind the water because soil holds them back. We measure that lag with the retardation factor.',
        board: {
          title: 'Retardation',
          lines: [
            'Kd = Koc × foc  (how strongly it sorbs)',
            'R = 1 + (ρb ÷ n) × Kd',
            'Contaminant velocity = v ÷ R',
            'R = 1: no sorption · R = 10: ten times slower',
          ],
        },
      },
      { say: 'Here ρb is the soil’s bulk density, foc its organic carbon fraction, and Koc how much a chemical prefers carbon to water. Oily ones have a large Koc.' },
      {
        solve: {
          title: 'How much slower is the chemical?',
          prompt: 'In an aquifer with ρb = 1.6 g/cm³ and n = 0.30, a chemical has Kd = 0.5 mL/g. Find the retardation factor R = 1 + (ρb ÷ n) × Kd.',
          answer: 3.67,
          tolerance: 0.02,
          hints: [
            'First ρb ÷ n = 1.6 ÷ 0.30.',
            'ρb ÷ n = 5.33. Multiply by 0.5 and add 1.',
          ],
          solution: 'ρb ÷ n = 1.6 ÷ 0.30 = 5.33. Times Kd 0.5 = 2.67. R = 1 + 2.67 = 3.67. The chemical moves 3.67 times slower than the water.',
          after: 'At that rate, a chemical takes nearly four years to go where the water goes in one.',
        },
      },
      { say: 'Gases matter too. Volatile chemicals like benzene escape from water into soil air, called volatilization, and can drift into basements as vapor.' },
      { say: 'A quick check on units: K in m/day, i with no units, n with no units. So the velocity v comes out in m/day, which is a good sign the formula is right.' },
      { say: 'Seeing is believing, and a sand tank lets us watch it. Come to the demonstration table. Two dyes, one flow.' },
      {
        lab: {
          title: 'Two dyes in a sand tank',
          at: 0,
          intro: 'The tank holds saturated sand with slow flow from left to right. Green dye barely sorbs. Blue dye sorbs strongly. Let’s see which one wins.',
          steps: [
            {
              do: 'Start a steady green and blue dye injection on the left',
              see: 'Two thin ribbons, one green and one blue, start side by side and drift right with the flow.',
            },
            {
              do: 'Watch both ribbons for several minutes',
              see: 'The green ribbon pulls ahead and softens at its edges. The blue lags behind and stains the sand grains it passes, leaving a smeared trail.',
            },
            {
              do: 'Explain the lag',
              ask: 'Both dyes were in the same water. Why did the blue one move slower?',
              replies: ['It sorbed to the sand, which retarded it', 'It was heavier than water', 'The blue dye evaporated'],
              right: 0,
              why: 'The blue dye sticks to sand grains and only moves while dissolved in the water, so its front trails behind the water. That is retardation, R greater than 1.',
            },
            {
              do: 'Stop injecting and watch the green plume for several minutes',
              see: 'The plume keeps moving, growing longer and paler. The darkest green is at the center, and the edges fade out.',
            },
            {
              do: 'Draw water from a small well tube at the far right',
              see: 'The green plume bends toward the tube and then the pumped water turns faintly green. The well has captured the plume.',
            },
            {
              do: 'Plan a defense',
              ask: 'To keep a plume from leaving a property, where would you put a pumping well?',
              replies: ['Between the source and the boundary, downgradient', 'Upgradient of the source', 'Far off to one side'],
              right: 0,
              why: 'A well must be downgradient, where the plume is heading, so it catches the contaminated water before it leaves. A well upgradient only pulls in clean water.',
            },
          ],
          record: 'In your own words: how do sorption and dispersion each change what a plume looks like?',
          after: 'Next lesson we will use that well. Pumping is a real tool, though slower than people hope.',
        },
      },
      {
        say: 'Last piece: degradation. Microbes, sunlight and chemistry break many contaminants down, often at a rate set by how much is there: first-order decay.',
        board: {
          title: 'First-order decay',
          lines: [
            'C = C₀ × e^(−kt)',
            'Half-life: t½ = 0.693 ÷ k',
            'After n half-lives: C = C₀ ÷ 2ⁿ',
            'Example: 80 µg/L, t½ 3 yr → 10 µg/L after 9 yr',
          ],
        },
      },
      { say: 'Not everything degrades. Benzene biodegrades with oxygen. Metals never degrade, they only change form. PFAS, fluorinated chemicals, barely break down.' },
      {
        explain: {
          ask: 'In your own words: why does a chemical that sorbs to soil show up at a well later than the water that carried it?',
          look: ['sorb', 'retard', 'soil', 'slower'],
          model: 'Sorbing chemicals stick to soil grains and only travel while dissolved, so they move more slowly than the water. The retardation factor says how many times slower. Water arrives first, the chemical later.',
        },
      },
      {
        check: {
          ask: 'A chemical in groundwater has a half-life of 2 years and starts at 160 µg/L. About how much is left after 6 years?',
          replies: ['80 µg/L', '53 µg/L', '20 µg/L', '0 µg/L'],
          right: 2,
          why: 'Six years is three half-lives: 160 → 80 → 40 → 20 µg/L. Decay never quite reaches zero, but each half-life halves what remains.',
        },
      },
      {
        check: {
          ask: 'Solvents heavier than water, like TCE, can sink through an aquifer. What would that do to cleanup?',
          replies: ['Nothing, it floats away', 'It makes it harder, since pools can hide at the bottom for decades', 'It makes it easier, since it is out of sight'],
          right: 1,
          why: 'Dense solvents sink as pools on a clay layer or bedrock. They dissolve slowly into the water above, feeding a plume for decades. Sources like these are the hardest part of a cleanup.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Transport is advection (flow) and dispersion (spreading). Fate is sorption, volatilization and degradation.',
      'Seepage velocity v = K × i ÷ n. Retardation R = 1 + (ρb ÷ n) × Kd, and a sorbing chemical moves at v ÷ R.',
      'First-order decay halves a contaminant every half-life. Metals never degrade and some organics barely do.',
      'Dense solvents sink and pool, so they can feed a plume for decades.',
    ],
    words: [
      { term: 'advection', means: 'movement of a contaminant carried by flowing water' },
      { term: 'dispersion', means: 'spreading and dilution of a plume as it travels' },
      { term: 'hydraulic conductivity', means: 'how easily soil lets water through, K, in m/day' },
      { term: 'retardation factor', means: 'how many times slower a sorbing chemical moves than the water, R' },
      { term: 'half-life', means: 'the time for a contaminant’s concentration to fall by half' },
      { term: 'DNAPL', means: 'dense non-aqueous phase liquid: a heavy liquid like TCE that sinks in water' },
    ],
    homework: {
      deed: 'Find one real contaminated site near you and read its status',
      how: 'Search EPA’s Superfund site map or your state environmental agency’s cleanup site list for a site within 50 miles. Read its summary: what chemical, which medium (soil or groundwater), and its status. Write three sentences about how the chemical likely moves and what might slow it.',
      link: 'https://www.epa.gov/superfund/search-superfund-sites-where-you-live',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'enve303-3',
    title: 'Cleaning soil and groundwater',
    minutes: 14,
    goals: [
      'Match a contaminant and site to a cleanup method',
      'Estimate cleanup time for pump-and-treat and for biodegradation',
      'Explain how carbon adsorption captures a contaminant',
    ],
    steps: [
      {
        say: 'Today you pick tools. There is no one cleanup method. The right one depends on the chemical, the soil and how long you can wait.',
        board: {
          title: 'ENVE 303 · Lesson 3: Cleanup methods',
          lines: [
            'Remove the source first',
            'Treat in place (in situ) or dig and pump (ex situ)',
            'Match the method to the chemical',
            'How long will it take?',
          ],
        },
      },
      { say: 'Cleanup goals come from standards, such as the drinking water limit for benzene, 5 µg/L, or from a risk assessment of the site, as we do next lesson.' },
      { say: 'Rule one is to deal with the source. A leaking tank that keeps feeding a plume makes any downstream cleanup pointless.' },
      {
        say: 'The simplest cleanup is to dig up the soil and haul it away. It is fast and sure, but costly, and it only moves the problem unless treated.',
        board: {
          title: 'The toolbox',
          lines: [
            'Excavation: dig out and dispose or treat',
            'Pump and treat: pull water up and clean it above ground',
            'Soil vapor extraction: vacuum vapors from soil',
            'Bioremediation: feed microbes oxygen and nutrients',
            'Chemical oxidation: inject permanganate or persulfate',
          ],
        },
      },
      { say: 'Another in place method is chemical oxidation. Injected permanganate or persulfate reacts with the contaminant and breaks it into parts like CO₂.' },
      { say: 'Some methods work in place. Soil vapor extraction pulls air through soil like a vacuum cleaner and carries gasoline vapors out to a treatment unit.' },
      { say: 'Bioremediation uses the microbes already there. Add oxygen or nutrients and they eat petroleum faster. Doing little and watching: natural attenuation.' },
      {
        say: 'Solvents like TCE are harder. A permeable reactive barrier is a trench of iron filings across a plume’s path that strips chlorine from the solvent.',
        board: {
          title: 'Matching method to contaminant',
          lines: [
            'Gasoline (benzene): vapor extraction, bio, oxidation',
            'Chlorinated solvent (TCE): iron barrier, oxidation',
            'Metals (lead, chromium): stabilize, excavate',
            'PFAS: carbon or resin, or excavate and treat',
          ],
        },
      },
      {
        check: {
          ask: 'Gasoline vapors are trapped in the soil above a water table. Which method fits best?',
          replies: ['Soil vapor extraction', 'An iron barrier meant for solvents', 'Waiting a century'],
          right: 0,
          why: 'Gasoline compounds are volatile, so pulling air through the soil carries them out for treatment above ground. An iron barrier is for chlorinated solvents in water.',
        },
      },
      {
        say: 'Pump and treat is the classic way to deal with a plume. Wells pull contaminated water up, a plant cleans it, and the water goes back or to a sewer.',
      },
      { say: 'It is slow, because sorbed chemicals keep leaving the soil as clean water flushes through. Time scales with how often the plume’s water is replaced.' },
      {
        solve: {
          title: 'Pump and treat: how long?',
          prompt: 'A plume holds 12,000 m³ of water and the chemical’s retardation factor is R = 3. Wells pump 40 m³/day. If cleanup needs R pore volumes of water flushed, how many days is that?',
          answer: 900,
          unit: 'days',
          hints: [
            'Water to flush = 12,000 m³ × R.',
            '12,000 × 3 = 36,000 m³. Divide by the pumping rate 40 m³/day.',
          ],
          solution: 'Volume to flush = 12,000 × 3 = 36,000 m³. Time = 36,000 ÷ 40 = 900 days, about two and a half years. Real jobs run longer because the last bit leaves slowly.',
          after: 'Two and a half years at best. That is why pump-and-treat often runs for decades.',
        },
      },
      {
        say: 'Biodegradation has a different clock. If the microbes eat at a steady fraction per day, the time to reach a goal comes from the decay equation.',
        board: {
          title: 'Time to reach a goal',
          lines: [
            't = ln(C₀ ÷ C) ÷ k   with k = 0.693 ÷ t½',
            'Or count half-lives: n = log₂(C₀ ÷ C)',
            'Benzene limit in drinking water: 5 µg/L',
            'Example: 40 → 5 µg/L = 3 half-lives',
          ],
        },
      },
      {
        solve: {
          title: 'Natural cleanup time',
          prompt: 'Benzene in groundwater is 2,000 µg/L. Microbes break it down with a half-life of 100 days. The drinking water limit is 5 µg/L. About how many days to reach the limit? (n = log₂(2,000 ÷ 5))',
          answer: 864,
          tolerance: 5,
          unit: 'days',
          hints: [
            'Divide: 2,000 ÷ 5 = 400. How many times must you halve to go from 400 to 1?',
            'n = log₂(400) = 8.64 half-lives. Multiply by 100 days.',
          ],
          solution: 'C₀ ÷ C = 2,000 ÷ 5 = 400. n = log₂(400) = 8.64 half-lives. Time = 8.64 × 100 days = 864 days, about 2.4 years.',
          after: 'Under two and a half years, and no pumping. Natural cleanup works when the chemical is easy to eat.',
        },
      },
      { say: 'Pumped water must be treated above ground. For many organics the tool is carbon: an activated carbon bed adsorbs chemicals as a sponge holds ink.' },
      {
        lab: {
          title: 'A carbon column',
          at: 2,
          intro: 'Kwame has a tube of granular activated carbon and a jug of dyed water. The dye is our stand-in for a dissolved contaminant.',
          steps: [
            {
              do: 'Pour dyed water through a tube of plain sand',
              see: 'It comes out as blue as it went in. Sand does nothing to dissolved dye.',
            },
            {
              do: 'Pour the same dyed water through the carbon column',
              see: 'The first liters come out clear. A dark band forms at the top of the carbon and starts creeping down the tube.',
            },
            {
              do: 'Explain what happened to the dye',
              ask: 'Where did the dye go?',
              replies: ['It stuck to the surface of the carbon', 'It was destroyed by the carbon', 'It turned into a gas'],
              right: 0,
              why: 'Carbon has a huge internal surface, and the dye molecules cling to it. Adsorption moves the chemical onto the carbon without destroying it.',
            },
            {
              do: 'Keep pouring for many more liters',
              see: 'Eventually the dark band reaches the bottom. A faint blue tint appears in the clear outflow and grows stronger.',
            },
            {
              do: 'Decide what to do',
              ask: 'The outflow is turning blue. What should the operator do?',
              replies: ['Replace or regenerate the carbon before the limit is exceeded', 'Pour more dye through to flush it', 'Ignore it, the water is mostly clear'],
              right: 0,
              why: 'The carbon is spent: breakthrough. The operator swaps it before the effluent breaks the limit. The loaded carbon is heated to regenerate it or disposed of properly.',
            },
          ],
          record: 'In your own words: what is breakthrough, and why must the spent carbon be handled carefully?',
          after: 'Adsorb, watch for breakthrough, change the bed. That cycle runs at cleanup sites and water plants everywhere.',
        },
      },
      {
        check: {
          ask: 'A cleanup team can either pump and treat for 20 years or excavate the source now. What should they weigh most?',
          replies: ['Cost, certainty and how long people might be exposed', 'Which looks more impressive', 'Only the cheapest first-year cost'],
          right: 0,
          why: 'Real choices weigh cost over the whole project, how sure the result is, how long exposure lasts and what the site will be used for. A cheap start can be an expensive decade.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why can pump and treat take so long for a chemical that sorbs to soil?',
          look: ['sorb', 'flush', 'pore volumes', 'slow'],
          model: 'A sorbing chemical sticks to soil and leaves slowly as clean water flushes through. You must replace the plume’s water many times, about R pore volumes, so the cleanup takes much longer than the water alone would suggest.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Remove or contain the source first. Then match a method to the chemical: vapor extraction for gasoline, an iron barrier for solvents.',
      'Pump and treat takes about R pore volumes of flushing, so sorbing chemicals take far longer than clear-water estimates.',
      'Biodegradation time comes from half-lives: n = log₂(C₀ ÷ C), then n × half-life.',
      'Carbon adsorbs contaminants onto its surface until breakthrough. Then the bed is swapped and the spent carbon is handled.',
    ],
    words: [
      { term: 'in situ', means: 'treated in place, without removing the soil or water' },
      { term: 'pump and treat', means: 'pulling contaminated groundwater up and cleaning it above ground' },
      { term: 'soil vapor extraction', means: 'pulling air through soil to carry out volatile chemicals' },
      { term: 'natural attenuation', means: 'letting natural processes lower contamination while monitoring it' },
      { term: 'adsorption', means: 'a chemical clinging to the surface of a solid like activated carbon' },
      { term: 'breakthrough', means: 'the point when a filter bed is full and contaminant appears in its outflow' },
    ],
    homework: {
      deed: 'Pick a contaminant and match it to a cleanup method on paper',
      how: 'Choose gasoline, TCE, lead in soil or PFAS. Look up what each does in soil and groundwater and how sites are cleaned. Write a short paragraph: the best method, why it fits the chemical, and one limit it has. Use EPA’s CLU-IN site or your state agency as your source.',
      link: 'https://clu-in.org',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'enve303-4',
    title: 'Risk assessment and a cleanup plan',
    minutes: 14,
    goals: [
      'Name the four steps of a risk assessment and what a complete pathway is',
      'Calculate a chronic daily intake, a hazard quotient and a cancer risk',
      'Write a short cleanup plan for a contaminated site',
    ],
    steps: [
      {
        say: 'We cannot make every site spotless, and we should not try forever. Risk assessment asks the sensible question: how dangerous is it to a person?',
        board: {
          title: 'ENVE 303 · Lesson 4: Risk and a plan',
          lines: [
            'Four steps of a risk assessment',
            'Pathways: source, route, person',
            'Hazard quotient and cancer risk',
            'A cleanup plan on one page',
          ],
        },
      },
      { say: 'Risk is not just toxicity. It is toxicity times exposure. A poison nobody touches is no risk, and a mild one everyone drinks daily can be.' },
      {
        say: 'Assessors follow four steps: what the chemical can do, how much causes harm, how much people actually get, and then putting it together.',
        board: {
          title: 'Four steps of risk assessment',
          lines: [
            '1. Hazard identification: what harm is possible?',
            '2. Dose–response: how much causes it?',
            '3. Exposure assessment: who gets how much?',
            '4. Risk characterization: combine and judge',
          ],
        },
      },
      {
        say: 'Exposure needs a complete pathway: a source, a way it travels, a place a person meets it, and a way in. Break any link and the risk is gone.',
      },
      { say: 'A leaking tank, a well and a family drinking from it make a complete pathway. Connect the family to city water and it is cut, with no digging.' },
      {
        check: {
          ask: 'Benzene is in groundwater under a vacant lot. Nobody drinks from wells there and city water is used. What is the pathway status?',
          replies: ['Incomplete for drinking water, since no one is exposed that way', 'Complete, since the chemical exists', 'Impossible to say without a lab'],
          right: 0,
          why: 'A pathway needs a receptor. With no one drinking the groundwater, the drinking pathway is incomplete. Vapors into a building could still be a separate pathway to check.',
        },
      },
      {
        say: 'To count the dose, we use the chronic daily intake: how many milligrams per kilogram of body weight per day a person takes in, averaged over time.',
        board: {
          title: 'Chronic daily intake (drinking water)',
          lines: [
            'CDI = C × IR × EF × ED ÷ (BW × AT)',
            'C mg/L · IR 2 L/day · EF 350 days/yr · ED 30 yr',
            'BW 70 kg · AT: ED × 365 (non-cancer) or 70 yr × 365',
            'C = 0.010 mg/L → CDI = 210 ÷ 766,500 = 2.74 × 10⁻⁴',
          ],
        },
      },
      { say: 'Defaults for each input come from EPA guidance, and they differ for children and adults. Always cite where your numbers came from.' },
      { say: 'Cancer risk averages the dose over a 70-year lifetime, so AT = 25,550 days. Non-cancer effects use the exposure years only: AT = 10,950 days here.' },
      {
        check: {
          ask: 'Two people drink water with the same chemical. One drinks 1 liter a day, the other 3. Which has the higher intake per kilogram, other things equal?',
          replies: ['The 3-liter drinker', 'The 1-liter drinker', 'They are equal'],
          right: 0,
          why: 'Intake rate IR is in the numerator of CDI, so more water means a larger dose. This is why risk assessors also look at who drinks the most, such as athletes and workers.',
        },
      },
      {
        say: 'Now judge it. Non-cancer: the hazard quotient is CDI divided by the reference dose, RfD. Under 1 is fine. Cancer: risk is CDI times the slope factor.',
        board: {
          title: 'Judging risk',
          lines: [
            'Hazard quotient HQ = CDI ÷ RfD   (HQ ≤ 1 is OK)',
            'Cancer risk = CDI(lifetime) × SF',
            'EPA’s range: 1 in 1,000,000 to 1 in 10,000',
            'Real RfD and SF values: EPA IRIS and RSL tables',
          ],
        },
      },
      { say: 'These numbers belong to a made-up Compound X, for practice. For a real chemical, copy its values from EPA’s tables, never from memory.' },
      {
        solve: {
          title: 'Hazard quotient for Compound X',
          prompt: 'Compound X is at 0.004 mg/L in a well. Use IR 2 L/day, EF 350 d/yr, ED 30 yr, BW 70 kg, AT 10,950 days. Its RfD is 0.0005 mg/kg/day. What is the hazard quotient?',
          answer: 0.22,
          tolerance: 0.01,
          hints: [
            'CDI = 0.004 × 2 × 350 × 30 ÷ (70 × 10,950). Do the top first: 84.',
            'CDI = 84 ÷ 766,500 = 0.0001096 mg/kg/day. Divide by RfD 0.0005.',
          ],
          solution: 'CDI = 0.004 × 2 × 350 × 30 ÷ (70 × 10,950) = 84 ÷ 766,500 = 1.096 × 10⁻⁴ mg/kg/day. HQ = 1.096 × 10⁻⁴ ÷ 5 × 10⁻⁴ = 0.22. Below 1, so no concern for non-cancer effects.',
          after: 'About 0.22, well under 1. That well is not a non-cancer concern for this chemical.',
        },
      },
      {
        solve: {
          title: 'Cancer risk for Compound X',
          prompt: 'Now suppose Compound X is a carcinogen with slope factor 0.05 per mg/kg/day, in water at 0.010 mg/L. Use AT = 25,550 days for lifetime and the same other inputs. Give risk in cases per million people.',
          answer: 5.9,
          tolerance: 0.1,
          unit: 'in a million',
          hints: [
            'CDI = 0.010 × 2 × 350 × 30 ÷ (70 × 25,550) = 210 ÷ 1,788,500.',
            'CDI = 1.174 × 10⁻⁴. Multiply by 0.05, then express per million (× 1,000,000).',
          ],
          solution: 'CDI = 210 ÷ 1,788,500 = 1.174 × 10⁻⁴ mg/kg/day. Risk = 1.174 × 10⁻⁴ × 0.05 = 5.9 × 10⁻⁶, or about 5.9 in a million.',
          after: 'Inside EPA’s range of 1 in a million to 1 in ten thousand, so cleanup would be considered.',
        },
      },
      {
        say: 'Next, a plan. In the U.S., a Phase I reviews records and the site, a Phase II samples soil and water, then a study picks a remedy.',
        board: {
          title: 'From concern to cleanup',
          lines: [
            'Phase I: records, interviews, site walk (no sampling)',
            'Phase II: soil, water and air samples',
            'Risk assessment and a goal',
            'Remedy, monitoring, and a closing report',
          ],
        },
      },
      { say: 'Large old sites fall under the Superfund law, CERCLA, from 1980. Smaller ones are often brownfields, cleaned for reuse under state programs.' },
      {
        code: {
          title: 'Write a cleanup plan',
          kind: 'write',
          prompt: 'A closed gas station has gasoline, including benzene, in the soil and groundwater. In four to six sentences, write a cleanup plan: the goal, how you will remove the source, and how you will monitor.',
          starter: 'We will clean it up.',
          tests: [
            { name: 'Four to six sentences', sentences: [4, 6] },
            { name: 'Names the contaminant (gasoline, benzene, petroleum)', uses: 'gasoline|benzene|BTEX|petroleum' },
            { name: 'States a cleanup goal or limit', uses: 'goal|limit|standard|µg/L|cleanup level|below' },
            { name: 'Names a removal or treatment method', uses: 'excavat|vapor extraction|sparg|bioremed|oxidation|remove|pump' },
            { name: 'Says how it will be monitored', uses: 'monitor|sample|wells?|test' },
            { name: 'Long enough to be useful (50 words)', words: [50, 170] },
          ],
          hints: [
            'Start with the goal, such as bringing benzene in groundwater below the 5 µg/L drinking water limit.',
            'Then name a source removal method and say how often you will sample the monitoring wells.',
          ],
          solution: 'The site has gasoline in the soil and groundwater, and benzene is the main concern. The goal is to bring benzene in groundwater below 5 µg/L, the drinking water limit, and to protect people nearby. First we will dig out the most contaminated soil near the old tanks, since that source keeps feeding the plume. Then we will use soil vapor extraction and bioremediation to treat what remains. We will sample monitoring wells every three months, and we will report the results to the state until benzene stays under the goal for a year.',
          review: 'Look for a named contaminant, a measurable goal, a source-removal method, and monitoring with a schedule.',
          after: 'Source, goal, remedy, monitoring. That is the skeleton of every real cleanup plan.',
        },
      },
      {
        note: {
          prompt: 'Write the four risk assessment steps in order and one sentence on what a complete pathway needs.',
          example: 'A complete pathway needs a source, a route, a receptor and a way into the body.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Risk assessment has four steps: hazard identification, dose–response, exposure assessment and risk characterization.',
      'A pathway must be complete: source, route, receptor and intake. Breaking any link removes the risk.',
      'CDI = C × IR × EF × ED ÷ (BW × AT). HQ = CDI ÷ RfD (OK if ≤ 1). Cancer risk = lifetime CDI × SF.',
      'A cleanup plan states the contaminant, the goal, the remedy and the monitoring, based on Phase I and II findings.',
    ],
    words: [
      { term: 'receptor', means: 'a person or organism that could be exposed to a contaminant' },
      { term: 'reference dose', means: 'the daily dose below which non-cancer harm is not expected, RfD' },
      { term: 'hazard quotient', means: 'chronic daily intake divided by the reference dose' },
      { term: 'slope factor', means: 'how much cancer risk rises per unit of lifetime dose' },
      { term: 'brownfield', means: 'a property whose reuse is complicated by contamination' },
      { term: 'Phase I', means: 'a review of records and the site, with no sampling, to spot contamination risk' },
    ],
    homework: {
      deed: 'Compute a risk number for a real chemical in drinking water',
      how: 'Pick one chemical from your utility’s annual water quality report that has a limit. Note its level and its limit. Use the CDI formula with IR 2 L/day, EF 350, ED 30, BW 70 kg to find the dose at your level. Compare it with the dose at the limit. Write what you conclude in two sentences.',
      link: 'https://www.epa.gov/ccr',
    },
  },
];

export const EXAM = [
  {
    ask: 'Rain at pH 3.6 is compared with clean rain at pH 5.6. How much higher is the hydrogen ion concentration?',
    replies: ['2 times', '20 times', '100 times', '1,000 times'],
    right: 2,
    why: 'The pH differs by 2 units, so the ratio is 10² = 100. Each pH unit is a factor of ten.',
  },
  {
    ask: 'Two lakes receive the same acid rain. Lake A sits on limestone, Lake B on granite. What is the most likely result?',
    replies: ['Lake A’s pH falls much more', 'Both fall the same', 'Lake A is buffered and Lake B’s pH falls more', 'Neither changes'],
    right: 2,
    why: 'Limestone adds bicarbonate alkalinity, which takes up acid. Granite adds almost none, so Lake B is poorly buffered.',
  },
  {
    ask: 'A river is much warmer below a power plant’s discharge. What happens to its dissolved oxygen?',
    replies: ['It rises', 'It falls, because gas solubility drops as water warms', 'It stays the same', 'It turns into carbon dioxide'],
    right: 1,
    why: 'Gases dissolve less in warm water. Water holds about 9.1 mg/L of oxygen at 20 °C and less when warmer, so fish downstream can be stressed.',
  },
  {
    ask: 'An aquifer has K = 15 m/day, slope 0.004 and porosity 0.30. What is the seepage velocity?',
    replies: ['0.2 m/day', '0.06 m/day', '0.0008 m/day', '2.0 m/day'],
    right: 0,
    why: 'v = K × i ÷ n = 15 × 0.004 ÷ 0.30 = 0.06 ÷ 0.30 = 0.20 m/day. Forgetting to divide by porosity gives 0.06.',
  },
  {
    ask: 'A chemical has a retardation factor R = 5 in an aquifer where water moves 100 m a year. How far does the chemical move in a year?',
    replies: ['500 m', '100 m', '5 m', '20 m'],
    right: 3,
    why: 'The chemical moves at v ÷ R = 100 ÷ 5 = 20 m/yr. Sorbing to soil holds it back; R = 5 means five times slower.',
  },
  {
    ask: 'A contaminant’s half-life is 50 days. It starts at 320 µg/L. What is the concentration after 200 days?',
    replies: ['80 µg/L', '40 µg/L', '20 µg/L', '160 µg/L'],
    right: 2,
    why: '200 days is 4 half-lives: 320 → 160 → 80 → 40 → 20 µg/L.',
  },
  {
    ask: 'A trench of iron filings is built across the path of a TCE plume. What is it, and what does the iron do?',
    replies: [
      'A permeable reactive barrier; the iron strips chlorine from the solvent',
      'A pump-and-treat well; the iron pumps water',
      'A cap; the iron seals the soil',
      'A soil vapor extractor; the iron cleans the air',
    ],
    right: 0,
    why: 'A permeable reactive barrier passes water through reactive iron, which donates electrons and breaks chlorinated solvents down as the plume flows through.',
  },
  {
    ask: 'A carbon bed treating pumped groundwater starts letting a little contaminant through its outflow. What does this signal?',
    replies: ['The carbon has grown stronger', 'Breakthrough: the carbon is nearly full and must be replaced', 'The groundwater is now clean', 'The pH is too high'],
    right: 1,
    why: 'Breakthrough means the adsorption sites are used up. The operator swaps or regenerates the carbon before the outflow passes the limit.',
  },
  {
    ask: 'A pump-and-treat plan must flush 20,000 m³ of water, with R = 4, at 50 m³/day. About how long is that?',
    replies: ['400 days', '100 days', '250 days', '1,600 days'],
    right: 3,
    why: 'Water to flush = 20,000 × 4 = 80,000 m³. Time = 80,000 ÷ 50 = 1,600 days, over four years.',
  },
  {
    ask: 'A well contains a chemical, but everyone nearby uses city water and no one drinks from the well. What does this say about risk?',
    replies: ['The drinking pathway is incomplete, so there is no drinking-water exposure', 'The risk is the same as if people drank it', 'The chemical is harmless', 'Risk can only be zero if the chemical is removed'],
    right: 0,
    why: 'Risk needs exposure. With no receptor drinking the water, that pathway is incomplete. Cutting a pathway, like connecting homes to city water, is a legitimate way to remove risk.',
  },
];
