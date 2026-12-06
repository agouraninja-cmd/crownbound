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

  // ═════════════════════════════════════════════ Unit 2 · Practice (5–8)
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'enve303-5',
    title: 'Water chemistry by the numbers',
    minutes: 13,
    goals: [
      'Convert a lab result between mg/L, mmol/L and “mg/L as” units',
      'Measure alkalinity by titration and report it as CaCO₃',
      'Catch the common mistakes with pH and units before a client does',
    ],
    steps: [
      {
        say: 'Unit 1 gave you the ideas. Now we use them on real lab reports, the kind that land on an engineer’s desk every week.',
        board: {
          title: 'ENVE 303 · Lesson 5: Water chemistry by the numbers',
          lines: [
            'mg/L, ppm, ppb and moles',
            '“As N” and “as CaCO₃”: same chemical, new units',
            'Alkalinity by titration',
            'Three mistakes to catch',
          ],
        },
      },
      { say: 'In dilute water, 1 mg/L is about 1 part per million and 1 µg/L about 1 part per billion. Lab reports use both, so read the unit every time.' },
      {
        say: 'To compare chemicals by how much they react, convert to moles or equivalents. Divide mg/L by the molar mass to get mmol/L.',
        board: {
          title: 'Moving between units',
          lines: [
            'mmol/L = (mg/L) ÷ molar mass (g/mol)',
            'meq/L = mmol/L × charge',
            'mg/L as CaCO₃ = meq/L × 50',
            'Nitrate as N = nitrate as NO₃⁻ × 14 ÷ 62',
          ],
        },
      },
      { say: 'Nitrate is the classic trap. The U.S. drinking water limit is 10 mg/L as nitrogen, but some labs report it as the whole nitrate ion.' },
      {
        solve: {
          title: 'Nitrate: as NO₃⁻ or as N?',
          prompt: 'A private well report lists nitrate at 44 mg/L as NO₃⁻. The U.S. limit is 10 mg/L as N. Convert the result to mg/L as N. (N = 14 g/mol, NO₃⁻ = 62 g/mol.)',
          answer: 9.94,
          tolerance: 0.05,
          unit: 'mg/L as N',
          hints: [
            'Only the nitrogen part counts. What fraction of the nitrate ion’s mass is nitrogen?',
            '14 ÷ 62 = 0.226. Multiply 44 by that.',
          ],
          solution: 'Nitrogen is 14 of the ion’s 62 g/mol. 44 × 14 ÷ 62 = 9.94 mg/L as N. Just under the 10 mg/L limit, so the owner should retest and look for the source.',
          after: 'Read as 44, it looks four times over the limit. Read right, it is just under. Units change the whole message.',
        },
      },
      { say: 'Why it matters: above 10 mg/L as N, nitrate can harm infants’ blood. In the U.S., no federal rule covers private wells: owners test them themselves.' },
      {
        say: 'Alkalinity is reported as mg/L of CaCO₃, a shared yardstick. Bicarbonate has a charge of 1 and a molar mass of 61, so 61 mg/L is 1 meq/L.',
        board: {
          title: 'Alkalinity as CaCO₃',
          lines: [
            'HCO₃⁻: 61 mg per meq · CaCO₃: 50 mg per meq',
            '183 mg/L HCO₃⁻ ÷ 61 = 3 meq/L',
            '3 meq/L × 50 = 150 mg/L as CaCO₃',
            'Below about 20: poorly buffered water',
          ],
        },
      },
      {
        lab: {
          title: 'Titrating alkalinity',
          at: 2,
          intro: 'Come to the treatment bench. Kwame has a 100 mL sample of creek water and a burette of 0.02 N sulfuric acid. We will measure its alkalinity.',
          steps: [
            {
              do: 'Read the starting pH',
              see: 'The meter reads pH 7.8. Kwame zeroes the burette and sets the beaker on the stirrer.',
            },
            {
              do: 'Add acid slowly while it stirs',
              see: 'The pH falls gently at first. The bicarbonate is taking up the acid. Near pH 5 it starts to drop faster with each drop.',
            },
            {
              do: 'Stop at the pH 4.5 endpoint',
              see: 'The burette shows 15.0 mL of acid used. At pH 4.5 nearly all the bicarbonate has become carbonic acid.',
            },
            {
              do: 'Work out the alkalinity',
              ask: 'Alkalinity = mL × 0.02 × 50,000 ÷ 100 mL sample. What is it?',
              replies: ['15 mg/L as CaCO₃', '150 mg/L as CaCO₃', '1,500 mg/L as CaCO₃'],
              right: 1,
              why: '15.0 × 0.02 × 50,000 ÷ 100 = 150 mg/L as CaCO₃. That creek is well buffered and can take acid rain without much change in pH.',
            },
          ],
          record: 'In your own words: why do we stop at pH 4.5, and what does the volume of acid tell you?',
          after: 'That is a standard method used by water labs every day. The same burette and the same formula.',
        },
      },
      {
        say: 'Now the three mistakes I see most in student and junior engineer reports alike. Learn to spot them in your own work first.',
        board: {
          title: 'Three mistakes to catch',
          lines: [
            '1. Averaging pH values directly',
            '2. Mixing up µg/L and mg/L',
            '3. Trusting “ND” above the standard',
          ],
        },
      },
      { say: 'Now the mistakes. First: never average pH values directly. pH is a log, so you must average the hydrogen ion, then take the log again.' },
      {
        check: {
          ask: 'Two equal samples are mixed: one at pH 4, one at pH 6, both unbuffered. Is the mix near pH 5?',
          replies: ['Yes, exactly 5', 'No, closer to 4.3, because pH 4 has 100 times the H⁺', 'No, closer to 6'],
          right: 1,
          why: '[H⁺] = (10⁻⁴ + 10⁻⁶) ÷ 2 ≈ 5 × 10⁻⁵, which is pH 4.3. The acid sample dominates. Averaging logs hides that.',
        },
      },
      { say: 'Second: µg/L and mg/L differ by a thousand. A benzene result of 5 mg/L is a thousand times the 5 µg/L limit, not equal to it.' },
      { say: 'Third: check the lab’s detection limit. “Not detected” at a limit of 10 µg/L tells you nothing about a 5 µg/L standard.' },
      { say: 'So before samples go out, ask the lab for a method whose reporting limit sits below your standard, ideally well below it.' },
      {
        check: {
          ask: 'A lab reports TCE as “ND” with a reporting limit of 20 µg/L. The cleanup goal is 5 µg/L. What can you conclude?',
          replies: ['TCE is below 5 µg/L', 'Nothing about the goal; ask for a method with a lower limit', 'TCE is above 20 µg/L'],
          right: 1,
          why: 'ND only means below 20 µg/L. TCE could still be 15 µg/L, three times the goal. The method must reach below the standard to judge it.',
        },
      },
      { say: 'Good engineers write the unit beside every number, and they say “as N” or “as CaCO₃” out loud. It feels slow. It saves you every time.' },
      {
        note: {
          prompt: 'Write the three mistakes from today in your own words, with one example of each.',
          example: 'Averaging pH: mixing pH 4 and pH 6 gives about 4.3, not 5.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'mmol/L = mg/L ÷ molar mass. meq/L = mmol/L × charge. mg/L as CaCO₃ = meq/L × 50.',
      'Nitrate limits are “as N”: multiply mg/L as NO₃⁻ by 14/62 before comparing.',
      'Alkalinity is titrated with acid to pH 4.5 and reported as mg/L of CaCO₃.',
      'Never average pH directly, never mix up µg/L and mg/L, and check the detection limit against the standard.',
    ],
    words: [
      { term: 'milliequivalent', means: 'a millimole times the ion’s charge: how much an ion can react' },
      { term: 'mg/L as CaCO₃', means: 'a result converted to the mass of calcium carbonate with the same reacting power' },
      { term: 'titration', means: 'adding a measured reagent until a reaction is complete, to find a concentration' },
      { term: 'endpoint', means: 'the point in a titration where the reaction is done, here pH 4.5' },
      { term: 'reporting limit', means: 'the lowest concentration a lab method can report with confidence' },
      { term: 'ND', means: 'not detected: below the lab’s reporting limit, not necessarily zero' },
    ],
    homework: {
      deed: 'Convert three results in your water report to new units',
      how: '1. Find your utility’s annual water quality report (search your utility name and “consumer confidence report”). 2. Pick three results: nitrate, hardness or alkalinity, and one more. 3. For each, write the number and its unit exactly as printed. 4. Convert each: nitrate to mg/L as N if needed, hardness to mmol/L, and one result from mg/L to µg/L. 5. Note any “ND” and its reporting limit.',
      link: 'https://www.epa.gov/ccr',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'enve303-6',
    title: 'Partitioning: water, soil or air?',
    minutes: 13,
    goals: [
      'Calculate Kd from Koc and the soil’s organic carbon',
      'Turn Kd into a retardation factor for a real aquifer',
      'Use Henry’s law to estimate a chemical in soil gas',
    ],
    steps: [
      {
        say: 'In lesson 2 you were handed Kd. Today you build it yourself from the soil and the chemical, then turn it into R.',
        board: {
          title: 'ENVE 303 · Lesson 6: Partitioning',
          lines: [
            'Soil vs water: Koc and foc',
            'Kd → the retardation factor R',
            'Water vs air: Henry’s law',
            'The percent-to-fraction trap',
          ],
        },
      },
      { say: 'Every spilled chemical splits itself between water, soil and air. Partition coefficients tell you the split, and so where to look.' },
      { say: 'Oily organic chemicals avoid water and stick to the organic carbon in soil. Koc measures how strongly. Bigger Koc, stickier chemical.' },
      {
        say: 'A soil’s share of organic carbon is foc, a fraction. Multiply it by Koc and you get Kd, the soil–water partition coefficient.',
        board: {
          title: 'From Koc to R',
          lines: [
            'Kd = Koc × foc   (L/kg)',
            'R = 1 + (ρb ÷ n) × Kd',
            'ρb: bulk density, about 1.5–1.8 kg/L',
            'n: porosity, about 0.25–0.40 for sand',
          ],
        },
      },
      { say: 'Real Koc values come from tables, such as EPA’s. They vary between sources, so engineers cite the one they used and test a range.' },
      {
        solve: {
          title: 'Build a retardation factor',
          prompt: 'A solvent has Koc = 100 L/kg. The sandy aquifer has 0.2% organic carbon, bulk density 1.6 kg/L and porosity 0.32. Find Kd, then R.',
          answer: 2,
          unit: '(R, no unit)',
          hints: [
            '0.2% as a fraction is 0.002. Kd = 100 × 0.002.',
            'Kd = 0.2 L/kg. ρb ÷ n = 1.6 ÷ 0.32 = 5. R = 1 + 5 × 0.2.',
          ],
          solution: 'foc = 0.2% = 0.002. Kd = 100 × 0.002 = 0.2 L/kg. R = 1 + (1.6 ÷ 0.32) × 0.2 = 1 + 5 × 0.2 = 2.0. The solvent moves at half the speed of the water.',
          after: 'Two. Low organic carbon, so the solvent barely slows. Sandy aquifers are where plumes travel farthest.',
        },
      },
      { say: 'What drove it was a little organic carbon. Peaty or clay-rich soil can hold ten times as much, and R climbs with it.' },
      {
        check: {
          ask: 'A student enters foc as 0.2 instead of 0.002 in the same problem. What R does she get, and why is that dangerous?',
          replies: ['R = 101, so she thinks the plume is 50 times slower than it is', 'R = 2, no harm done', 'R = 0.5, plume too fast'],
          right: 0,
          why: 'Kd becomes 20 and R = 1 + 5 × 20 = 101. She would predict the plume takes decades to reach a well that it reaches in a few years.',
        },
      },
      {
        say: 'Henry’s constant comes in two forms. Tables often give atm·m³/mol; divide by about 0.0245 at 25 °C to get the dimensionless H.',
        board: {
          title: 'Units to watch',
          lines: [
            'foc is a fraction: 0.2% = 0.002',
            'Koc and Kd in L/kg · ρb in kg/L',
            'H in atm·m³/mol ÷ 0.0245 = dimensionless H',
            'Always note which form your table gives',
          ],
        },
      },
      {
        lab: {
          title: 'Two soils, one dye',
          at: 0,
          intro: 'At the demonstration table we have two jars: clean beach sand and dark garden topsoil. We will shake each with the same dyed water.',
          steps: [
            {
              do: 'Add 50 g of soil and 100 mL dyed water to each jar',
              see: 'Both jars start the same deep blue. Kwame caps them and you shake each for a full minute.',
            },
            {
              do: 'Let them settle for ten minutes',
              see: 'The sand jar is still clearly blue above the settled sand. The topsoil jar has faded to a pale tint.',
            },
            {
              do: 'Explain the difference',
              ask: 'Why did the topsoil take up more dye?',
              replies: ['It has more organic matter for the dye to sorb to', 'It is heavier', 'Sand destroys dye'],
              right: 0,
              why: 'Organic carbon is where organic chemicals sorb. Topsoil may hold a few percent; clean sand far less. Higher foc means higher Kd.',
            },
            {
              do: 'Predict the dye in groundwater below each',
              ask: 'If both soils sat over an aquifer, under which would the dye reach the water first?',
              replies: ['Under the sand', 'Under the topsoil', 'At the same time'],
              right: 0,
              why: 'Less sorption means a lower R. The dye in sand moves almost with the water and arrives first.',
            },
          ],
          record: 'In your own words: what in the soil decided how much dye stayed behind?',
          after: 'This is a simple version of a batch test. Labs do it with real chemicals to measure Kd for a site.',
        },
      },
      {
        say: 'Now water and air. Henry’s law says a dissolved volatile chemical sets up a fixed ratio with the air above it. H is that ratio.',
        board: {
          title: 'Henry’s law (dimensionless)',
          lines: [
            'C_air = H × C_water   (same units, e.g. µg/L)',
            'Benzene: H ≈ 0.23 at 25 °C',
            '1 µg/L of air = 1,000 µg/m³',
            'Higher H: escapes to soil gas and air faster',
          ],
        },
      },
      { say: 'This is how a groundwater plume becomes an indoor air problem. Vapors leave the water table, rise through soil and seep into basements.' },
      {
        solve: {
          title: 'Benzene in soil gas',
          prompt: 'Groundwater under a house has benzene at 100 µg/L. With H = 0.23, estimate the benzene in soil gas just above the water table, in µg/m³.',
          answer: 23000,
          tolerance: 200,
          unit: 'µg/m³',
          hints: [
            'C_air = 0.23 × 100 µg/L = 23 µg/L of air.',
            'There are 1,000 L in a cubic meter. Multiply by 1,000.',
          ],
          solution: 'C_air = H × C_water = 0.23 × 100 = 23 µg/L. 1 m³ = 1,000 L, so 23 × 1,000 = 23,000 µg/m³. That is a high soil-gas level, so vapor intrusion must be checked.',
          after: 'Soil gas is far stronger than indoor air, because soil and the slab dilute it on the way in. Lesson 11 shows how much.',
        },
      },
      { say: 'A soil-gas number this high does not mean the house air is that high. It means we sample beneath the slab and look.' },
      { say: 'Your third partition, Kow, the octanol–water coefficient, predicts how much a chemical builds up in fat. High Kow chemicals bioaccumulate in fish.' },
      { say: 'PCBs and dioxins build up this way, which is one reason some lakes carry fish-eating advisories.' },
      { say: 'On the job you pull these values from a table, cite it, and run your numbers at both ends of the range.' },
      {
        check: {
          ask: 'Chemical A has a much higher Henry’s constant than Chemical B. Which is the better candidate for soil vapor extraction?',
          replies: ['Chemical A', 'Chemical B', 'Neither can be extracted'],
          right: 0,
          why: 'A high H means the chemical leaves water for air readily. Pulling air through soil carries it out. Low-H chemicals stay dissolved or sorbed.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how do Koc and Henry’s constant together tell you where a spilled chemical will end up?',
          look: ['Koc', 'sorb', 'Henry', 'air', 'water'],
          model: 'A high Koc means the chemical sticks to organic carbon in soil and moves slowly. A high Henry’s constant means it escapes from water into soil gas and air. A chemical low on both stays dissolved and travels with the groundwater.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Kd = Koc × foc. Enter foc as a fraction: 0.2% is 0.002.',
      'R = 1 + (ρb ÷ n) × Kd. Sandy, low-carbon aquifers give small R and fast plumes.',
      'Henry’s law: C_air = H × C_water. Multiply µg/L of air by 1,000 for µg/m³.',
      'High Koc: stays in soil. High H: goes to air. High Kow: builds up in living things.',
    ],
    words: [
      { term: 'Koc', means: 'the organic carbon partition coefficient: how strongly a chemical sorbs to organic carbon' },
      { term: 'foc', means: 'the fraction of a soil’s mass that is organic carbon' },
      { term: 'Kd', means: 'the soil–water distribution coefficient, Koc × foc, in L/kg' },
      { term: 'bulk density', means: 'the mass of dry soil per volume of soil, pores included' },
      { term: 'Henry’s law constant', means: 'the ratio of a chemical in air to the same chemical in water at equilibrium' },
      { term: 'Kow', means: 'the octanol–water partition coefficient, a measure of how much a chemical seeks fat' },
      { term: 'vapor intrusion', means: 'vapors from contaminated soil or groundwater entering a building' },
    ],
    homework: {
      deed: 'Look up Koc and Henry’s constant for three chemicals and rank them',
      how: '1. Open EPA’s Regional Screening Levels “Chemical-specific Parameters” table or PubChem. 2. Find Koc and Henry’s constant for benzene, trichloroethylene and naphthalene. 3. Make a small table. 4. Rank them from most to least likely to reach indoor air, and from most to least likely to stick to soil. 5. Write one sentence on each ranking and note your source.',
      link: 'https://www.epa.gov/risk/regional-screening-levels-rsls',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'enve303-7',
    title: 'Plumes in motion: travel time and decay',
    minutes: 14,
    goals: [
      'Predict when a plume will reach a well, from aquifer data',
      'Combine travel time and half-life to estimate what arrives',
      'Avoid the Darcy-flux mistake that makes a plume look slow',
    ],
    steps: [
      {
        say: 'Today we put the pieces together. A neighbor’s well sits downhill of a spill. When does the chemical arrive, and how much of it?',
        board: {
          title: 'ENVE 303 · Lesson 7: Travel time and decay',
          lines: [
            'Seepage velocity: v = K i ÷ n',
            'Chemical velocity: v ÷ R',
            'Travel time: distance ÷ chemical velocity',
            'Decay along the way: halve it per half-life',
          ],
        },
      },
      { say: 'This is what a utility or a homeowner actually asks. They do not want a lecture on Darcy. They want a date.' },
      { say: 'Here is the worked case. K is 8 m/day, the slope i is 0.005, porosity is 0.25 and R is 2.5. The well is 150 m away.' },
      {
        say: 'Water speed: 8 × 0.005 ÷ 0.25 = 0.16 m/day. Chemical speed: 0.16 ÷ 2.5 = 0.064 m/day. Time: 150 ÷ 0.064 = about 2,340 days.',
        board: {
          title: 'Worked case',
          lines: [
            'v = 8 × 0.005 ÷ 0.25 = 0.16 m/day',
            'v_chem = 0.16 ÷ 2.5 = 0.064 m/day',
            't = 150 ÷ 0.064 = 2,344 days',
            '2,344 ÷ 365 = about 6.4 years',
          ],
        },
      },
      {
        solve: {
          title: 'Your turn: arrival time',
          prompt: 'A fuel plume sits 90 m upgradient of a supply well. K = 12 m/day, i = 0.003, porosity 0.30, R = 1.5. How many days until the plume front reaches the well?',
          answer: 1125,
          tolerance: 5,
          unit: 'days',
          hints: [
            'Water first: v = 12 × 0.003 ÷ 0.30.',
            'v = 0.12 m/day. Chemical: 0.12 ÷ 1.5 = 0.08 m/day. Then 90 ÷ 0.08.',
          ],
          solution: 'v = 12 × 0.003 ÷ 0.30 = 0.12 m/day. v_chem = 0.12 ÷ 1.5 = 0.08 m/day. t = 90 ÷ 0.08 = 1,125 days, about 3.1 years.',
          after: 'About three years. Enough time to act, if someone is watching.',
        },
      },
      {
        say: 'Keep two numbers apart. One is flow per area of aquifer. The other is the speed of the water itself.',
        board: {
          title: 'Darcy flux vs seepage velocity',
          lines: [
            'q = K i: flow per total area (m/day)',
            'v = K i ÷ n: the speed of the water itself',
            'v is always faster, since n is less than 1',
            'Use v for travel time',
          ],
        },
      },
      { say: 'The common mistake is to stop at K × i. That is the Darcy flux, the flow per whole area of aquifer. The water itself moves faster, in the pores.' },
      {
        check: {
          ask: 'An engineer forgets to divide by porosity (0.25). How does that change the predicted arrival time?',
          replies: ['Four times too late, an unsafe error', 'Four times too early, a safe error', 'No change'],
          right: 0,
          why: 'Without dividing by 0.25 the speed is four times too low, so arrival looks four times later. The well is hit years before anyone expects. Always the unsafe direction.',
        },
      },
      { say: 'When in doubt about an input, choose the value that makes the plume faster. A surprise that comes late is the only safe kind.' },
      {
        lab: {
          title: 'Timing a plume in the sand tank',
          at: 0,
          intro: 'Back to the sand tank. There is a dye source on the left and a little screened well on the right, 60 cm away. Let us time it.',
          steps: [
            {
              do: 'Release the dye and start the clock',
              see: 'A blue plume leaves the source and leans downhill with the flow, spreading a little as it goes.',
            },
            {
              do: 'Sample the well every two minutes',
              see: 'The first samples are clear. At 18 minutes a faint tint appears. By 24 minutes the color is strong.',
            },
            {
              do: 'Read the arrival',
              ask: 'Dispersion spreads the plume. Which arrives first at the well?',
              replies: ['The leading edge, weaker than the source', 'The full source strength, all at once', 'Nothing until the source is gone'],
              right: 0,
              why: 'Dispersion stretches the front. The first water to arrive is a dilute edge, then it climbs. Engineers often time the front at half the source strength.',
            },
            {
              do: 'Add a second, sticky red dye to the source',
              see: 'The red follows the same path but lags well behind the blue. When blue reaches the well, red is only partway across.',
            },
          ],
          record: 'In your own words: why did the red dye lag, and why did the blue arrive weak before it arrived strong?',
          after: 'Same physics as a real aquifer, in centimeters and minutes instead of meters and years.',
        },
      },
      { say: 'The tank showed two things my formula ignores: dispersion spreads the front, and a source that keeps leaking keeps feeding the plume.' },
      {
        say: 'Now decay. The clock for decay runs while the chemical travels. Use the chemical’s travel time, not the water’s, which is shorter.',
        board: {
          title: 'What arrives',
          lines: [
            'Number of half-lives = travel time ÷ half-life',
            'C_arrival = C_source × (½)^(number of half-lives)',
            'Same thing: C = C₀ × e^(−k t), k = 0.693 ÷ t½',
            'Ignores dilution, so it is conservative',
          ],
        },
      },
      {
        solve: {
          title: 'How much arrives?',
          prompt: 'A plume starts at 1,000 µg/L. The chemical takes 8 years to travel to a well. Its half-life in this aquifer is 2 years. Ignoring dilution, what reaches the well?',
          answer: 62.5,
          tolerance: 0.5,
          unit: 'µg/L',
          hints: [
            'How many half-lives fit in 8 years?',
            '4 half-lives. Halve 1,000 four times.',
          ],
          solution: '8 ÷ 2 = 4 half-lives. 1,000 → 500 → 250 → 125 → 62.5 µg/L. Still above a 5 µg/L limit, so the well needs protecting.',
          after: 'Decay helps, but it rarely saves a well on its own. That is why monitoring wells sit between the source and the people.',
        },
      },
      { say: 'Watch the half-life you choose. Field half-lives come from site data and can be years longer than lab ones, especially with no oxygen.' },
      { say: 'Dilution by dispersion lowers it further, so this simple answer is high. A high, safe estimate is fine for screening. A design needs a model.' },
      {
        check: {
          ask: 'Water reaches a well in 2 years; the chemical, with R = 4, in 8. Which time do you use to count half-lives of decay?',
          replies: ['2 years, the water’s time', '8 years, the chemical’s time', 'The average, 5 years'],
          right: 1,
          why: 'The chemical decays while it is in the aquifer, and it is there for 8 years. Using the water’s 2 years would overstate what arrives.',
        },
      },
      { say: 'Real models such as MODFLOW with MT3DMS, or EPA’s BIOSCREEN for fuel plumes, do these sums over a whole grid. The hand estimate checks them.' },
      { say: 'A hand number and a model should agree within a factor of a few. If they do not, one of them has a mistake. Find it.' },
      {
        note: {
          prompt: 'Write the four steps from aquifer data to “what arrives at the well,” in order, with the unsafe mistake to avoid.',
          example: '1. v = K i ÷ n (do not forget porosity)…',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'v = K i ÷ n. Stopping at K × i (the Darcy flux) makes plumes look slow, an unsafe error.',
      'Chemical speed is v ÷ R. Travel time is distance ÷ chemical speed.',
      'Count half-lives over the chemical’s travel time. C = C₀ × (½)^(t ÷ t½).',
      'Hand estimates ignore dilution, so they are high and good for screening. Models refine them.',
    ],
    words: [
      { term: 'Darcy flux', means: 'flow per unit of total aquifer area, K × i; slower than the water in the pores' },
      { term: 'travel time', means: 'how long a chemical takes to move from its source to a point of concern' },
      { term: 'plume front', means: 'the leading edge of a plume, often timed where it reaches half the source strength' },
      { term: 'first-order decay', means: 'breakdown at a rate proportional to the amount left, with a fixed half-life' },
      { term: 'conservative estimate', means: 'an estimate made on purpose to err toward the safer, worse case' },
    ],
    homework: {
      deed: 'Estimate a plume’s travel time in a spreadsheet you can reuse',
      how: '1. Open Google Sheets or Excel. 2. Make input cells for K, i, porosity, R, distance, source concentration and half-life. 3. Add formulas for seepage velocity, chemical velocity, travel time in days and years, and the concentration that arrives. 4. Check it against today’s two problems. 5. Change R from 1 to 5 and note how the arrival time and arriving concentration change.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'enve303-8',
    title: 'Check your numbers: mass and sanity',
    minutes: 13,
    goals: [
      'Estimate the mass of contaminant in a plume, dissolved and sorbed',
      'Check a result with units, ranges and an order of magnitude',
      'Review someone else’s calculation and find its error',
    ],
    steps: [
      {
        say: 'An engineer’s worst day is a wrong number that looked right. Today you learn to check your own work before anyone else has to.',
        board: {
          title: 'ENVE 303 · Lesson 8: Check your numbers',
          lines: [
            'How much is really down there?',
            'Units carried all the way through',
            'Does it fall in a sensible range?',
            'Reviewing someone else’s work',
          ],
        },
      },
      { say: 'Most errors in real reports are not hard physics. They are a slipped unit, a value copied wrong from a table, or a stray decimal.' },
      { say: 'First, a useful number: the mass in a plume. It tells you how big the problem is, how much carbon to buy, and how long a source has leaked.' },
      {
        say: 'Dissolved mass is the plume’s volume, times porosity for the water in it, times concentration. Sorbed mass rides on top of that.',
        board: {
          title: 'Mass in a plume',
          lines: [
            'Water volume = length × width × thickness × n',
            'Dissolved mass = water volume × C',
            'Total mass ≈ dissolved mass × R',
            '1 m³ = 1,000 L · 1 kg = 1,000,000 mg',
          ],
        },
      },
      {
        solve: {
          title: 'Dissolved TCE in a plume',
          prompt: 'A TCE plume is about 100 m long, 40 m wide and 5 m thick. Porosity is 0.30 and the average TCE concentration is 2 mg/L. How many kilograms of TCE are dissolved?',
          answer: 12,
          unit: 'kg',
          hints: [
            'Aquifer volume = 100 × 40 × 5 = 20,000 m³. Water = 20,000 × 0.30.',
            '6,000 m³ = 6,000,000 L. Times 2 mg/L, then divide by 1,000,000 for kg.',
          ],
          solution: 'Water = 100 × 40 × 5 × 0.30 = 6,000 m³ = 6,000,000 L. Mass = 6,000,000 × 2 mg/L = 12,000,000 mg = 12 kg.',
          after: 'Twelve kilograms dissolved. Now let us count what is stuck to the soil.',
        },
      },
      {
        solve: {
          title: 'Total TCE, sorbed included',
          prompt: 'The same plume has R = 3, which means the total mass is three times the dissolved mass. What is the total mass of TCE, in kg?',
          answer: 36,
          unit: 'kg',
          hints: [
            'Total = dissolved × R.',
            '12 × 3.',
          ],
          solution: 'With linear sorption, R is the ratio of total to dissolved mass. Total = 12 × 3 = 36 kg; 24 kg of it is on the soil.',
          after: 'Two thirds of it is on the soil. Pumping water alone pulls out only the third that is dissolved at any moment.',
        },
      },
      { say: 'This is why pump and treat is slow. The sorbed mass keeps bleeding back into the clean water that flows in behind it.' },
      { say: 'Now the sanity check. TCE is about 1.46 kg per liter. 36 kg is about 25 liters: a few buckets of solvent made that whole plume.' },
      { say: 'Run it the other way too. If a report claimed 36 tonnes, that is a tanker truck of solvent. Does the site’s history fit that?' },
      {
        check: {
          ask: 'A colleague’s plume mass came out as 12,000 kg instead of 12 kg. Which slip most likely caused the factor of 1,000?',
          replies: ['Forgot to convert m³ to liters, or mg to kg, by 1,000', 'Used the wrong porosity', 'Rounded too early'],
          right: 0,
          why: 'Factors of exactly 1,000 point to a unit step: m³ to L, mg to g, g to kg, or µg to mg. Porosity changes a result by 2 to 4 times, not 1,000.',
        },
      },
      {
        say: 'Know the ranges. Sand porosity runs 0.25 to 0.40. K for sand is about 1 to 100 m/day, clay often under 0.001. Flag anything outside them.',
        board: {
          title: 'Sensible ranges',
          lines: [
            'Porosity: 0.25–0.40 sand · 0.35–0.50 clay',
            'K: sand 1–100 m/day · clay below 0.001',
            'Groundwater speed: cm to about a meter a day',
            'R: 1 to about 10 for common solvents',
          ],
        },
      },
      { say: 'A seepage velocity of 50 m/day in sand? Possible in gravel, suspicious in sand. Go back and check K, the slope and porosity before you report it.' },
      { say: 'Carry units through every line, like algebra. If your answer for a speed ends in m²/day, the formula went wrong somewhere upstream.' },
      { say: 'Keep inputs in one place with their units and sources. A sheet with a units column is far easier to check than numbers buried in formulas.' },
      {
        check: {
          ask: 'A report says seepage velocity is 0.004 m/day in a clean sand aquifer with a steep water table. What should you do?',
          replies: ['Accept it, the report is signed', 'Question it: it is far below what clean sand would give', 'Multiply it by 1,000'],
          right: 1,
          why: 'Clean sand with a real slope should give centimeters to a meter a day. Something is off, maybe K in cm/s used as m/day. Ask before you build on it.',
        },
      },
      {
        say: 'Last, review like a professional. Read the inputs first, then the units, then redo one line by hand, then ask if the answer makes sense.',
        board: {
          title: 'A four-line review',
          lines: [
            '1. Inputs: sourced and in the right units?',
            '2. Units: carried to the end?',
            '3. One line redone by hand',
            '4. Order of magnitude: does it make sense?',
          ],
        },
      },
      { say: 'Being checked is not an insult. Every number in a stamped engineering report has been checked by someone else first.' },
      {
        explain: {
          ask: 'In your own words: how would you check a classmate’s plume mass calculation before it goes into a report?',
          look: ['units', 'porosity', 'range', 'order of magnitude', 'by hand'],
          model: 'I would check each input and its source, follow the units to the end, redo the volume and mass by hand, and ask whether the answer is reasonable, such as how many liters of solvent it means.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Dissolved mass = length × width × thickness × porosity × C. Total ≈ dissolved × R.',
      'Errors of exactly 1,000 come from unit steps: m³ and L, mg and kg, µg and mg.',
      'Know the ranges for porosity, K and speed, and question numbers outside them.',
      'Review inputs, units, one line by hand, then the order of magnitude.',
    ],
    words: [
      { term: 'plume mass', means: 'the total amount of contaminant in a plume, dissolved and sorbed' },
      { term: 'sanity check', means: 'a quick test of whether an answer is reasonable before trusting it' },
      { term: 'order of magnitude', means: 'the size of a number in powers of ten' },
      { term: 'peer review', means: 'a check of an engineer’s work by another qualified person' },
    ],
    homework: {
      deed: 'Peer-check one calculation and write down every error you find',
      how: '1. Take your travel-time spreadsheet from last lesson. 2. Ask a friend or classmate to change one input on purpose without telling you (a percent for a fraction, cm for m). 3. Use today’s four-line review to find it. 4. Write what you checked, what you found and how long it took. 5. Add a column of units beside every input so the next error is easier to spot.',
    },
  },
  // ═════════════════════════════════════════════ Unit 3 · On the Job (9–12)
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'enve303-9',
    title: 'The job: a Phase II at an old dry cleaner',
    minutes: 14,
    goals: [
      'Plan Phase II sampling from what a Phase I found',
      'Handle samples so the lab result will stand up: vials, cooling, custody',
      'Read a results table, check its quality and compare it with standards',
    ],
    steps: [
      {
        say: 'Welcome to unit 3, where we work the way consultants do. Here is your first client, and she has a deadline.',
        board: {
          title: 'ENVE 303 · Lesson 9: A Phase II investigation',
          lines: [
            'The client and what the Phase I found',
            'A sampling plan',
            'Handling samples so results hold up',
            'Reading the lab’s results',
          ],
        },
      },
      { say: 'A buyer wants a strip mall. One unit was a dry cleaner from 1968 to 2004. Her lender wants to know what is under the floor before closing.' },
      {
        say: 'The Phase I, done under the ASTM E1527-21 standard, flagged that dry cleaner as a recognized environmental condition. Now we sample.',
        board: {
          title: 'What the Phase I found',
          lines: [
            'Dry cleaner 1968–2004: used PCE solvent',
            'A floor drain behind the machines',
            'Recognized environmental condition (REC)',
            'Next: Phase II sampling (ASTM E1903)',
          ],
        },
      },
      { say: 'Dry cleaners used PCE, tetrachloroethylene. It is a dense solvent that sinks, so it can sit deep under a slab, beyond a shallow dig.' },
      {
        say: 'A good plan samples where a spill is most likely, and where it would go next: the drain, the back door, and downgradient.',
        board: {
          title: 'A sampling plan',
          lines: [
            'Soil borings by the drain and machine area',
            'Sub-slab soil gas inside the unit',
            'Temporary wells: one up, two downgradient',
            'Lab method: EPA 8260 for VOCs',
          ],
        },
      },
      { say: 'A direct-push rig drives a thin steel tube into the ground and pulls up soil cores. In the field, a PID meter screens each core for vapors.' },
      {
        check: {
          ask: 'You can afford only three groundwater samples. Where do the first two go?',
          replies: ['Downgradient of the drain, where a plume would flow', 'Upgradient, far from the building', 'In the parking lot, wherever is easiest'],
          right: 0,
          why: 'Contamination moves with the groundwater, so you look downgradient of the likely source. The third sample, upgradient, tells you what comes onto the site.',
        },
      },
      {
        say: 'Volatile chemicals escape easily, so samples are handled to a strict recipe. A bubble in the vial lets the chemical escape, and the result reads low.',
        board: {
          title: 'Water samples for VOCs',
          lines: [
            '40 mL glass vials, filled with no air bubble',
            'Preserved with acid (HCl) to pH below 2',
            'Kept at or below 6 °C, on ice',
            'Analyzed within 14 days',
            'Chain-of-custody form with every cooler',
          ],
        },
      },
      { say: 'Chain of custody is a signed record of every hand the samples pass through. Without it, a result may not hold up in a sale or in court.' },
      { say: 'We also send quality checks: a trip blank that never opens, and a field duplicate, the same well sampled twice and labeled differently.' },
      {
        solve: {
          title: 'Do the duplicates agree?',
          prompt: 'A well’s PCE result is 48 µg/L and its field duplicate is 42 µg/L. Relative percent difference = |A − B| ÷ ((A + B) ÷ 2) × 100. What is the RPD, in percent?',
          answer: 13.3,
          tolerance: 0.1,
          unit: '%',
          hints: [
            'Difference: 48 − 42 = 6. Average: (48 + 42) ÷ 2 = 45.',
            '6 ÷ 45 × 100.',
          ],
          solution: 'RPD = 6 ÷ 45 × 100 = 13.3%. Many project plans accept up to about 20–30% for water duplicates, so these agree.',
          after: 'Good agreement. The sampling and the lab are behaving.',
        },
      },
      {
        say: 'The results are in. PCE breaks down step by step without oxygen, so we look for its daughters too, each with its own limit.',
        board: {
          title: 'Results, downgradient well (µg/L)',
          lines: [
            'PCE 45 · U.S. limit (MCL) 5',
            'TCE 12 · MCL 5',
            'cis-1,2-DCE 30 · MCL 70',
            'Vinyl chloride 1.5 · MCL 2',
          ],
        },
      },
      {
        check: {
          ask: 'TCE and cis-DCE are found, though the cleaner only bought PCE. What does that most likely mean?',
          replies: ['Microbes are breaking PCE down into its daughter products', 'Someone else dumped TCE', 'The lab made an error'],
          right: 0,
          why: 'Without oxygen, bacteria strip chlorines off PCE: PCE → TCE → cis-DCE → vinyl chloride → ethene. Daughters show it is happening, but vinyl chloride is the most toxic step.',
        },
      },
      { say: 'PCE is nine times its limit, and TCE above its own. Soil gas under the slab came back high. The finding is real, and it is significant.' },
      { say: 'You do not soften it for the client. You state it plainly, say what it means for her, and give her options and their likely costs.' },
      {
        explain: {
          ask: 'In your own words: why do chain of custody and duplicates matter as much as the lab’s chemistry?',
          look: ['custody', 'record', 'duplicate', 'trust', 'defend'],
          model: 'A result is only useful if people can trust it. Chain of custody proves no one tampered with the samples, and duplicates and blanks show the sampling and the lab are accurate. Without them, a buyer, a lender or a court can throw the number out.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'A Phase I (ASTM E1527-21) finds a REC; a Phase II (ASTM E1903) samples to confirm it.',
      'Sample the likely source and downgradient, with one upgradient for comparison.',
      'VOC water: no-bubble acid-preserved vials, at or below 6 °C, 14 days, chain of custody.',
      'Check duplicates with RPD, and look for breakdown products as well as the parent chemical.',
    ],
    words: [
      { term: 'REC', means: 'recognized environmental condition: likely presence of contamination found in a Phase I' },
      { term: 'Phase II', means: 'sampling of soil, groundwater or soil gas to confirm or rule out a Phase I concern' },
      { term: 'chain of custody', means: 'a signed record of everyone who handled a sample, from field to lab' },
      { term: 'field duplicate', means: 'a second sample from the same spot, sent blind to check precision' },
      { term: 'trip blank', means: 'clean water that travels with the samples to show none were contaminated on the way' },
      { term: 'PID', means: 'photoionization detector: a handheld meter that screens air or soil for organic vapors' },
      { term: 'daughter product', means: 'a chemical formed as a contaminant breaks down, such as TCE from PCE' },
    ],
    homework: {
      deed: 'Draft a one-page sampling plan for a made-up site',
      how: '1. Sketch a simple site on paper or in a slides app: a building, a likely source (a drain, a tank) and an arrow for groundwater flow. 2. Mark where you would put soil borings, soil gas points and three wells, and say why for each. 3. List the lab method, the bottles and the holding time. 4. Add your QA/QC samples. Keep it to one page. This is a plan on paper only.',
      link: 'https://www.epa.gov/quality',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'enve303-10',
    title: 'Choosing a remedy: the feasibility study',
    minutes: 14,
    goals: [
      'Screen cleanup options against the nine CERCLA criteria',
      'Compare options by present worth, not by sticker price',
      'Explain why soil chemistry changes how much a remedy costs',
    ],
    steps: [
      {
        say: 'The buyer from last lesson is going ahead. The state wants a plan, and your manager asks you to compare three ways to clean the PCE plume.',
        board: {
          title: 'ENVE 303 · Lesson 10: Choosing a remedy',
          lines: [
            'Three options on the table',
            'The nine CERCLA criteria',
            'Present worth: comparing costs fairly',
            'A bench test that changes the bill',
          ],
        },
      },
      {
        say: 'Option 1 pumps and treats. Option 2 injects an oxidant to destroy PCE in place. Option 3 feeds bacteria to break it down.',
        board: {
          title: 'Three options for the PCE plume',
          lines: [
            '1. Pump and treat with carbon',
            '2. In situ chemical oxidation (ISCO): permanganate',
            '3. Enhanced reductive dechlorination: add a food',
            'Each: cost, time, risk, what is left behind',
          ],
        },
      },
      { say: 'Pump and treat is proven but slow. ISCO is fast but must reach every pocket of PCE. Bacteria are cheap to feed but slow to get going.' },
      { say: 'For option 3 we inject a slow food such as emulsified vegetable oil. Bacteria use it and strip chlorines from PCE, all the way to harmless ethene.' },
      { say: 'The catch: without the right bacteria, it can stall at vinyl chloride, which is worse. Labs test for Dehalococcoides, the microbe that finishes it.' },
      {
        say: 'Superfund cleanups are judged on nine criteria in three groups. State programs use something close. It is a good checklist for any site.',
        board: {
          title: 'The nine CERCLA criteria',
          lines: [
            'Threshold: protects health and environment; meets laws',
            'Balancing: lasting? less toxic, mobile, volume?',
            'Balancing: short-term risk, doable, cost',
            'Modifying: state acceptance, community acceptance',
          ],
        },
      },
      {
        check: {
          ask: 'An option is cheapest but would not bring the plume under the drinking water limits. How does it fare?',
          replies: ['It fails a threshold criterion and is out', 'It wins on cost, so it is chosen', 'Cost and protection are weighed equally'],
          right: 0,
          why: 'Threshold criteria must be met before cost is weighed at all. An option that does not protect health or meet the law is screened out, however cheap.',
        },
      },
      { say: 'Most real decisions come down to the balancing criteria. That is where your judgment, and your numbers, earn their keep.' },
      { say: 'Now cost. Pump and treat looks cheap to start, but it runs for decades. Money spent later must be brought back to today’s value to compare.' },
      {
        say: 'Present worth turns a yearly cost into one sum today. EPA cost guidance has long used a 7% rate; use whatever rate your agency requires.',
        board: {
          title: 'Present worth of a yearly cost',
          lines: [
            'P = A × [1 − (1 + r)^−n] ÷ r',
            'A: yearly cost · r: rate · n: years',
            '7%, 30 years: factor 12.41',
            '7%, 5 years: factor 4.10',
          ],
        },
      },
      {
        solve: {
          title: 'Present worth of pump and treat',
          prompt: 'Pump and treat costs $800,000 to build and $150,000 a year to run for 30 years. At 7%, the 30-year factor is 12.41. What is its total present worth, in millions of dollars?',
          answer: 2.66,
          tolerance: 0.02,
          unit: 'million $',
          hints: [
            'Running costs today: 150,000 × 12.41.',
            '$1,861,500 plus the $800,000 to build.',
          ],
          solution: 'Running costs: 150,000 × 12.41 = $1,861,500. Add capital: 1,861,500 + 800,000 = $2,661,500, about $2.66 million.',
          after: 'Now compare: ISCO might be $1.9 million up front and $40,000 a year of monitoring for 5 years. That is about $2.06 million.',
        },
      },
      {
        lab: {
          title: 'Soil oxidant demand',
          at: 2,
          intro: 'Kwame has run a bench test for the ISCO option. Before we trust its price, see how much oxidant the soil itself will eat.',
          steps: [
            {
              do: 'Add permanganate to a jar of clean water',
              see: 'The water turns a deep purple and stays purple.',
            },
            {
              do: 'Add the same to a jar of site soil and water',
              see: 'Within an hour the purple fades. A brown solid, manganese dioxide, settles on the soil.',
            },
            {
              do: 'Explain the fading',
              ask: 'There was little PCE in that soil. What used up the permanganate?',
              replies: ['Natural organic matter and minerals in the soil', 'The glass jar', 'Sunlight'],
              right: 0,
              why: 'Permanganate oxidizes anything it can, not just PCE. Organic matter and reduced minerals consume it first. That is the natural oxidant demand.',
            },
            {
              do: 'Read Kwame’s result',
              ask: 'The soil used 4 g of permanganate per kg, twice the estimate in the cost. What happens to the ISCO price?',
              replies: ['It rises, since more oxidant and more injections are needed', 'It falls', 'It does not change'],
              right: 0,
              why: 'Twice the demand means much more oxidant and often more injection rounds. A bench test before the bid saves a nasty surprise in the field.',
            },
          ],
          record: 'In your own words: why should a remedy be tested on the site’s own soil before it is priced?',
          after: 'With the real demand, ISCO may cost more than pump and treat. That is why bench tests come first.',
        },
      },
      { say: 'With the real demand, the ISCO price climbs, and the gap to pump and treat narrows. Your recommendation must use the new number.' },
      { say: 'Cost is not everything. Pump and treat leaves sorbed PCE behind for decades. Destroying it in place may finish sooner and leave less.' },
      { say: 'And people matter. Neighbors may worry about injections or trucks. Community acceptance is a real criterion, not a box to tick.' },
      { say: 'Many teams combine methods: oxidant for the strong source area, then bacteria or natural attenuation for the thinner plume beyond it.' },
      {
        check: {
          ask: 'Why compare options by present worth rather than by what each costs to build?',
          replies: ['Options with long running costs can cost far more than their build cost suggests', 'Building costs are illegal to compare', 'Present worth is always lower'],
          right: 0,
          why: 'Pump and treat may be cheap to build but runs for 30 years. Present worth puts every option’s whole life of costs into today’s dollars on one footing.',
        },
      },
      {
        note: {
          prompt: 'Make a three-row table: each option, its strongest point and its biggest risk. Then say which you would recommend so far and why.',
          example: 'ISCO · fast, destroys PCE in place · soil may eat the oxidant…',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Options are screened first on threshold criteria: protect health and meet the law. Then balanced, then judged by the state and community.',
      'Present worth P = A × [1 − (1 + r)^−n] ÷ r puts decades of costs into today’s dollars.',
      'ISCO destroys contaminants in place, but natural oxidant demand can raise the dose and the price.',
      'Enhanced reductive dechlorination feeds bacteria; it must reach ethene, not stall at vinyl chloride.',
    ],
    words: [
      { term: 'feasibility study', means: 'a report that compares cleanup options against set criteria and costs' },
      { term: 'ISCO', means: 'in situ chemical oxidation: injecting an oxidant to destroy contaminants in place' },
      { term: 'natural oxidant demand', means: 'how much oxidant the soil itself consumes before reaching the contaminant' },
      { term: 'reductive dechlorination', means: 'bacteria removing chlorine atoms from solvents like PCE without oxygen' },
      { term: 'present worth', means: 'all future costs of an option discounted to one sum in today’s dollars' },
      { term: 'ARARs', means: 'applicable or relevant and appropriate requirements: the laws a cleanup must meet' },
    ],
    homework: {
      deed: 'Compare two cleanup options by present worth in a spreadsheet',
      how: '1. In Google Sheets or Excel, set up two options with a build cost, a yearly cost and a number of years. 2. Use the PV function, or the formula from class, at 7%. 3. Add the build cost to each. 4. Try 3% instead of 7% and note which option gains. 5. Write two sentences on why the discount rate can change which option looks best.',
      link: 'https://www.epa.gov/superfund/superfund-remedy-selection',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'enve303-11',
    title: 'Safety, vapors and the people next door',
    minutes: 13,
    goals: [
      'Name the training, plan and protective gear a cleanup site requires',
      'Screen a vapor intrusion risk with an attenuation factor',
      'Apply an engineer’s duty to the public when the news is bad',
    ],
    steps: [
      {
        say: 'Today the work leaves the desk. Before anyone drills at our dry cleaner, we plan to keep the crew, the tenants and the neighbors safe.',
        board: {
          title: 'ENVE 303 · Lesson 11: Safety and ethics',
          lines: [
            'Training: HAZWOPER',
            'The site safety plan and PPE levels',
            'Vapors in the building next door',
            'Duty to the public',
          ],
        },
      },
      { say: 'In the U.S., OSHA’s HAZWOPER rule covers work at hazardous waste sites. Field workers take 40 hours of training and an 8-hour refresher each year.' },
      { say: 'New workers also need three days in the field under a trained supervisor, and supervisors take extra training of their own.' },
      {
        say: 'Every site has a health and safety plan, a HASP: the hazards, the gear, the air monitoring, the zones, and the route to the nearest hospital.',
        board: {
          title: 'A health and safety plan (HASP)',
          lines: [
            'Hazards: chemicals, drill rig, traffic, heat',
            'Utilities located first (call 811)',
            'Air monitoring with a PID, and action levels',
            'Work zones and decontamination',
            'Emergency contacts and hospital route',
          ],
        },
      },
      { say: 'Calling 811 before drilling gets buried gas and power lines marked. Hitting one can kill. It is free, and it is the law in every state.' },
      {
        say: 'Protective gear comes in four levels, A to D. Most cleanup sites work in Level D, stepping up if air readings pass an action level.',
        board: {
          title: 'PPE levels',
          lines: [
            'A: sealed suit with supplied air (most protection)',
            'B: supplied air, splash suit',
            'C: air-purifying respirator',
            'D: work clothes, boots, gloves, glasses, hard hat',
          ],
        },
      },
      {
        check: {
          ask: 'The PID in the breathing zone reads above the plan’s action level while drilling. What should the crew do?',
          replies: ['Stop, step back and follow the HASP: upgrade PPE or wait it out', 'Keep drilling to finish quickly', 'Turn the PID off'],
          right: 0,
          why: 'Action levels exist so no one has to judge in the moment. Above one, the HASP says what happens next: stop work, ventilate, or upgrade to a respirator.',
        },
      },
      { say: 'Do not forget the ordinary dangers: heat, traffic and the rig itself. The HASP covers water breaks, shade, cones and who stands near the rig.' },
      { say: 'Now the people next door. A nail salon shares a wall and a slab with the old cleaner. Could PCE vapors be in her air?' },
      {
        say: 'EPA’s guidance uses a default factor from sub-slab soil gas to indoor air of 0.03. It is a screening step, not a final answer.',
        board: {
          title: 'Screening vapor intrusion',
          lines: [
            'Indoor (est.) = sub-slab soil gas × 0.03',
            'Compare with the indoor screening level',
            'Over it: sample the indoor air itself',
            'Indoor sources (cleaners, paint) can confuse it',
          ],
        },
      },
      {
        solve: {
          title: 'Is the salon at risk?',
          prompt: 'Sub-slab soil gas under the salon has TCE at 400 µg/m³. Use the 0.03 attenuation factor to estimate TCE in indoor air, in µg/m³.',
          answer: 12,
          unit: 'µg/m³',
          hints: [
            'Indoor estimate = soil gas × attenuation factor.',
            '400 × 0.03.',
          ],
          solution: 'Indoor estimate = 400 × 0.03 = 12 µg/m³. A salon is a workplace, and EPA’s noncancer screening level for TCE in workplace air is about 9 µg/m³ (about 2 in a home). This is over it. Sample the indoor air promptly.',
          after: 'Over the screening level. That means sample now, not panic. But with TCE, now means now.',
        },
      },
      { say: 'Regulators act fast on TCE indoors because short exposure early in pregnancy may harm a developing baby’s heart. Weeks matter here.' },
      { say: 'If indoor air is confirmed high, there are quick fixes: seal slab cracks, ventilate, and fit a sub-slab fan system like a radon fan.' },
      { say: 'Here is the ethics part. The client asks you to hold the salon’s results until after the sale closes. What do you do?' },
      {
        check: {
          ask: 'The client asks you to delay telling anyone about TCE that may be in a neighbor’s indoor air. What is the right response?',
          replies: ['Explain that public safety comes first, and report as your state requires', 'Agree; the client pays the bill', 'Quietly delete the results'],
          right: 0,
          why: 'Engineering codes, such as NSPE’s, say to hold paramount the safety, health and welfare of the public. Many states also require reporting. Raise it with your manager and follow the law.',
        },
      },
      { say: 'You are rarely alone in this. Tell your project manager, check your state’s reporting rules, and put your concern in writing.' },
      {
        explain: {
          ask: 'In your own words: how do a HASP and an engineer’s duty to the public protect different people on the same job?',
          look: ['crew', 'HASP', 'public', 'neighbors', 'report'],
          model: 'The HASP protects the crew doing the work: the hazards, gear and action levels. The duty to the public protects everyone else, like neighbors breathing vapors. Both put people’s health ahead of speed or a client’s wishes.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'HAZWOPER: 40 hours of training and an 8-hour yearly refresher for U.S. hazardous waste site workers.',
      'A HASP sets hazards, PPE levels A–D, air action levels, zones, 811 and the hospital route.',
      'Vapor intrusion screen: indoor ≈ sub-slab × 0.03. Over the screening level, sample indoor air.',
      'Hold public safety paramount: tell your manager, follow state reporting rules and write it down.',
    ],
    words: [
      { term: 'HAZWOPER', means: 'OSHA’s Hazardous Waste Operations and Emergency Response standard and its training' },
      { term: 'HASP', means: 'health and safety plan: the written rules for keeping a site crew safe' },
      { term: 'action level', means: 'a monitoring reading that triggers a set response, such as upgrading PPE' },
      { term: 'attenuation factor', means: 'the ratio of indoor air to soil gas, showing how much vapors are diluted' },
      { term: 'PPE', means: 'personal protective equipment: gear worn to protect the body' },
      { term: '811', means: 'the U.S. call-before-you-dig number that gets buried utilities marked' },
    ],
    homework: {
      deed: 'Write the first page of a HASP for a pretend drilling job',
      how: '1. Choose a pretend site: a parking lot behind an old gas station. 2. List four hazards (a chemical, the rig, traffic, weather). 3. For each, write one control. 4. Pick a starting PPE level and the reading that would make you stop work. 5. Look up the real route from that spot to the nearest emergency room and write it in. Paper only: no drilling and no site visit.',
      link: 'https://www.osha.gov/hazardous-waste',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'enve303-12',
    title: 'Telling the result: trends and a client email',
    minutes: 13,
    goals: [
      'Fit a first-order trend to monitoring data and project when a goal is met',
      'Say how sure you are, and what data would make you surer',
      'Write a short email that tells a client the result and the next step',
    ],
    steps: [
      {
        say: 'A year after the ISCO injections, the state wants a progress report and the client wants to know when she is done. One answer, two readers.',
        board: {
          title: 'ENVE 303 · Lesson 12: Telling the result',
          lines: [
            'A trend from monitoring data',
            'When will we meet the goal?',
            'How sure are we?',
            'An email the client can act on',
          ],
        },
      },
      { say: 'Monitoring wells are sampled each quarter. A single round tells you little. The trend across many rounds tells the story.' },
      {
        say: 'If the drop looks first-order, the rate k comes from two points. Then you can project how long until the goal is reached.',
        board: {
          title: 'A first-order trend',
          lines: [
            'k = ln(C₁ ÷ C₂) ÷ (t₂ − t₁)',
            'Time to goal = ln(C_now ÷ C_goal) ÷ k',
            'ln 2 = 0.693 · half-life = 0.693 ÷ k',
            'Plot ln(C) against time: a straight line',
          ],
        },
      },
      {
        solve: {
          title: 'When will PCE reach 5 µg/L?',
          prompt: 'PCE in the key well fell from 120 µg/L to 80 µg/L over one year. Assume first-order decline. k = ln(120 ÷ 80) ÷ 1 year. How many more years until 80 reaches the 5 µg/L limit?',
          answer: 6.8,
          tolerance: 0.1,
          unit: 'years',
          hints: [
            'k = ln(1.5) = 0.405 per year.',
            'Time = ln(80 ÷ 5) ÷ 0.405 = ln(16) ÷ 0.405 = 2.77 ÷ 0.405.',
          ],
          solution: 'k = ln(120 ÷ 80) = ln 1.5 = 0.405 per year. Time = ln(80 ÷ 5) ÷ 0.405 = 2.773 ÷ 0.405 = 6.8 years.',
          after: 'Almost seven years, if the trend holds. That is a big if with two points.',
        },
      },
      { say: 'Chart it as well as compute it. A plot of ln(C) against time shows at a glance whether the points really fall on a line.' },
      { say: 'Two points always make a line. That does not make it true. Results bounce with the seasons, the lab and the water table.' },
      {
        check: {
          ask: 'Your projection rests on two sampling rounds. How should you report it?',
          replies: ['As an early estimate, with the need for more rounds stated', 'As a firm completion date', 'Not at all until it is done'],
          right: 0,
          why: 'Say what the data support: an early estimate. Most programs want several rounds, often four to eight, and a statistical trend test such as Mann-Kendall before a trend is trusted.',
        },
      },
      { say: 'Watch for rebound too. After an oxidant is used up, sorbed PCE can bleed back and the numbers climb. A second injection is common.' },
      { say: 'If a well goes up, report it as plainly as when it goes down. Regulators trust consultants whose bad news arrives on time.' },
      {
        say: 'A progress report to a regulator has a set shape. Most states publish a format; follow it to the letter.',
        board: {
          title: 'A monitoring report',
          lines: [
            'Summary: what changed and what it means',
            'Work done: dates, wells, methods',
            'Results: tables, maps, trend charts',
            'Data quality: blanks, duplicates, flags',
            'Recommendations and next steps',
          ],
        },
      },
      { say: 'The client gets an email, not a report. She reads the first two lines. Put the answer there, then the reason, then what you need from her.' },
      {
        say: 'Plain words win. Say “dropped by a third” before you say “first-order decay.” Give one number, with how sure you are.',
        board: {
          title: 'A client email',
          lines: [
            'Line 1: the result in plain words',
            'Line 2: what it means for her',
            'Then: the key number, with how sure you are',
            'Then: the next step and what you need',
            'Attach the report; keep the email short',
          ],
        },
      },
      {
        check: {
          ask: 'Which is the stronger first line of the client’s email?',
          replies: [
            'PCE in the main well fell by a third this year, so the cleanup is working.',
            'Attached please find the Q4 groundwater monitoring report per our contract.',
            'Mann-Kendall analysis was inconclusive at the 95% level.',
          ],
          right: 0,
          why: 'It gives the result and its meaning at once. The others are true but bury the answer. Details belong lower down and in the report.',
        },
      },
      { say: 'Skip jargon she does not use. If you need a term like MCL, explain it once: the federal limit for drinking water.' },
      { say: 'Before you send, read it as she would. Can she tell in ten seconds whether this is good news, and what she must do?' },
      {
        code: {
          title: 'Email the client',
          kind: 'write',
          prompt: 'Write a short email to the property owner: PCE in the main well fell from 120 to 80 µg/L this year. Give the result first, an honest estimate of time to the 5 µg/L limit, and a next step.',
          starter: 'Hi, the numbers are fine.',
          tests: [
            { name: 'Four to seven sentences', sentences: [4, 7] },
            { name: 'Names PCE', uses: 'PCE|tetrachloroethylene' },
            { name: 'Gives a concentration with its unit', uses: '\\d+\\s*(µg/L|ug/L|micrograms)' },
            { name: 'States the 5 µg/L limit or goal', uses: '\\b5\\s*(µg/L|ug/L|micrograms)' },
            { name: 'Says how sure the estimate is', uses: 'estimate|about|roughly|early|uncertain|more (rounds|data|sampling)', flags: 'i' },
            { name: 'Gives a next step', uses: 'recommend|next|we will|plan to|suggest', flags: 'i' },
            { name: 'Short enough for a busy reader (60–180 words)', words: [60, 180] },
          ],
          hints: [
            'Open with the result in plain words: PCE dropped by a third.',
            'Then the estimate with its caution, then one clear next step, such as two more quarters of sampling.',
          ],
          solution: 'Hi Ms. Park, good news: the cleanup is working. PCE in the main well fell from 120 µg/L to 80 µg/L this year, a drop of about a third. If that rate holds, we estimate about seven more years to reach the 5 µg/L limit, but with only two sampling rounds this is an early estimate. We recommend two more quarters of sampling before deciding whether a second injection would shorten the time. The full report is attached, and I am glad to talk through it this week.',
          review: 'Look for the result in the first lines, a number with its unit, an honest estimate with its uncertainty, and a clear next step.',
          after: 'Result, meaning, number, caution, next step. A client can act on that.',
        },
      },
      { say: 'Write the honest version even when the news is slow. A client who learns the truth late stops trusting everything you said before.' },
      {
        note: {
          prompt: 'Write the first two lines you would put in any client email about results, as a template you can reuse.',
          example: 'Line 1: [Chemical] in [well] went [up/down] to [value], so [meaning].',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'k = ln(C₁ ÷ C₂) ÷ Δt, and time to goal = ln(C_now ÷ C_goal) ÷ k, if the decline is first-order.',
      'Two points are an early estimate. Say so, ask for more rounds, and watch for rebound.',
      'Regulators get the state’s report format; clients get a short email with the answer first.',
      'Give one number with how sure you are, then the next step.',
    ],
    words: [
      { term: 'monitoring well', means: 'a well built to sample groundwater quality over time, not to supply water' },
      { term: 'rebound', means: 'contaminant levels rising again after a treatment ends' },
      { term: 'Mann-Kendall test', means: 'a statistical test for whether a series of results is trending up or down' },
      { term: 'progress report', means: 'a regular report to a regulator on work done, results and next steps' },
      { term: 'executive summary', means: 'the opening of a report that gives the findings and recommendations in brief' },
    ],
    homework: {
      deed: 'Chart a real monitoring trend from a public cleanup site',
      how: '1. Find a cleanup site in your state on EPA’s Cleanups in My Community map or your state environmental agency’s site database. 2. Open a monitoring report and pick one well and one chemical with four or more results. 3. Put them in a spreadsheet and chart them over time. 4. Estimate k from the first and last points. 5. Write a three-sentence summary as if emailing the owner.',
      link: 'https://www.epa.gov/cleanups/cleanups-my-community',
    },
  },
  // ═════════════════════════════════════════════ Unit 4 · Your Project (13–16)
  // One real project: a desktop environmental screen of one property near him,
  // from public records only — the records review at the heart of a Phase I.
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'enve303-13',
    title: 'Project: plan a site screen from public records',
    minutes: 13,
    goals: [
      'Choose a real property near you and one question about it you can answer',
      'List the free public records you will search, and how far around it',
      'Set the safety and legal limits of your project before you start',
    ],
    steps: [
      {
        say: 'For four lessons you will carry one real project. You will screen a real property near you for signs of contamination, from public records.',
        board: {
          title: 'ENVE 303 · Lesson 13: Plan your site screen',
          lines: [
            'One property, one question',
            'Free public records',
            'How far around it to look',
            'Safety and legal limits',
          ],
        },
      },
      { say: 'This is the records review at the heart of a Phase I. Consultants bill for it every day. You will do it with a library card and a laptop.' },
      {
        say: 'Here is the road map. Today you plan. Next you dig through the records. Then you check your thinking. Last you write it up and show it.',
        board: {
          title: 'The project in four steps',
          lines: [
            '13: Plan it: site, question, sources, limits',
            '14: Do it: records, old maps, a timeline',
            '15: Check it: pathways, numbers, a second reader',
            '16: Finish it: report, résumé line, interview story',
          ],
        },
      },
      { say: 'Pick a site with a likely history: a closed gas station, an old dry cleaner, an auto shop, a rail yard. Choose one you can see from a public street.' },
      { say: 'Old fuel tanks and solvents are the usual culprits. Sites that held them for decades leave the clearest trail in the records.' },
      { say: 'Then one question. Not “is it toxic?” but: “Do public records show this property may have contaminated soil or groundwater, and who could be exposed?”' },
      {
        say: 'Your sources are free. Each tells a different part of the story: what is known now, and what stood there decades ago.',
        board: {
          title: 'Free sources',
          lines: [
            'EPA’s Cleanups in My Community map',
            'Your state’s tank and cleanup site databases',
            'Old aerial photos: USGS EarthExplorer',
            'Sanborn fire insurance maps: Library of Congress',
            'City directories at your public library',
          ],
        },
      },
      { say: 'A Phase I under ASTM E1527-21 searches set distances: up to a mile for the largest federal sites, half a mile for leaking tanks. Use half a mile.' },
      {
        solve: {
          title: 'How much land is in your search?',
          prompt: 'Your search covers a circle of radius 0.5 mile around the site. How many acres is that? (Area = π r², and 1 square mile = 640 acres.)',
          answer: 503,
          tolerance: 2,
          unit: 'acres',
          hints: [
            'π × 0.5² = 0.785 square miles.',
            '0.785 × 640.',
          ],
          solution: 'Area = π × 0.5² = 0.785 square miles. 0.785 × 640 = about 503 acres.',
          after: 'Over 500 acres. That is why a records search starts with a map, not a walk.',
        },
      },
      { say: 'That size is why you will lean on databases and maps. Note every hit inside the circle, but give the most weight to the closest and uphill ones.' },
      {
        say: 'Now the limits. They keep you safe, keep you legal, and keep your findings fair to the owner.',
        board: {
          title: 'Safety and legal limits',
          lines: [
            'Public land and public records only',
            'Never enter, dig, sample or touch anything',
            'Write “records show,” never “it is contaminated”',
            'Leave owners’ names out of anything you share',
          ],
        },
      },
      { say: 'Be honest about what this is. In the U.S., a Phase I a buyer relies on must be done by an environmental professional. Yours is a student screen.' },
      {
        check: {
          ask: 'Which is the better project question?',
          replies: [
            'Do records show this lot may have contaminated soil or water, and who could be exposed?',
            'Is this whole town polluted?',
            'Is the owner of this lot a bad person?',
          ],
          right: 0,
          why: 'It names one place, a kind of evidence you can get, and a clear end. The others are too big to answer, or are not engineering questions at all.',
        },
      },
      {
        check: {
          ask: 'From the sidewalk you see a drum leaking dark liquid into a storm drain. What do you do?',
          replies: ['Stay back, photograph from the street, and call your state’s spill line or 911', 'Go in and tip the drum upright', 'Take a sample home to test'],
          right: 0,
          why: 'Never touch an unknown chemical. Report it: most states run a 24-hour spill line, and 911 is right if anyone is in danger. Your project is records only.',
        },
      },
      { say: 'Give yourself a time box: about three hours over the week. A screen that never ends is not a screen.' },
      {
        code: {
          title: 'Write your project plan',
          kind: 'write',
          prompt: 'In four to eight sentences, write your plan: the site and why you chose it, your question, at least two sources, your search distance, and one safety or legal limit you will keep.',
          starter: 'I will look at a place and see if it is bad.',
          tests: [
            { name: 'Four to eight sentences', sentences: [4, 8] },
            { name: 'Names a kind of site with a likely history', uses: 'gas station|dry clean|auto|repair|rail|factory|plant|garage|shop|mill', flags: 'i' },
            { name: 'States a question', uses: '\\?' },
            { name: 'Names at least two sources', count: 'EPA|state|database|aerial|Sanborn|directory|directories|map', min: 2, flags: 'i' },
            { name: 'Gives a search distance', uses: 'mile|feet|meters|km', flags: 'i' },
            { name: 'Sets a safety or legal limit', uses: 'public|never|not (enter|sample|dig)|records only|trespass', flags: 'i' },
            { name: 'Long enough to follow (60–200 words)', words: [60, 200] },
          ],
          hints: [
            'Begin with the site: “I will screen a former gas station on Elm Street that closed in the 1990s.”',
            'Then the question, two sources, “a half-mile search,” and a limit such as “I will use public records only and never enter the property.”',
          ],
          solution: 'I will screen a former gas station on Elm Street that closed in the 1990s, because old fuel tanks often leaked. My question is: do public records show the property may have contaminated soil or groundwater, and who nearby could be exposed? I will search EPA’s Cleanups in My Community map and my state’s leaking tank database, then old aerial photos and Sanborn maps. My search will cover half a mile around the site. I will use public records only, stay on public land, and never enter or sample the property.',
          review: 'Look for a specific site, a clear question, at least two named sources, a search distance and a stated safety or legal limit.',
          after: 'Site, question, sources, distance, limits. That is a plan someone else could check.',
        },
      },
      { say: 'Keep everything in one folder from today: plan, notes, links, screenshots. Lesson 16 turns that folder into a portfolio piece.' },
      {
        note: {
          prompt: 'Make a project folder and write its first page: the site’s address or cross streets, your question, and today’s date.',
          example: 'Former gas station, Elm St and 3rd Ave. Question: …',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'The project: a desktop screen of one real property from public records, as in a Phase I records review.',
      'One question you can answer, about records, pathways and who could be exposed.',
      'Free sources: EPA’s map, state databases, old aerials, Sanborn maps and city directories, within half a mile.',
      'Public land and records only, careful words, and no names shared. It is a student screen, not a Phase I.',
    ],
    words: [
      { term: 'records review', means: 'the part of a Phase I that searches databases, maps and documents about a property' },
      { term: 'search distance', means: 'how far around a property a records search looks, set by the standard' },
      { term: 'Sanborn map', means: 'a detailed fire insurance map of a town, building by building, often a century old' },
      { term: 'environmental professional', means: 'a person qualified under EPA’s rules to do a Phase I in the U.S.' },
      { term: 'LUST', means: 'leaking underground storage tank: a tank with a reported release' },
    ],
    homework: {
      deed: 'Choose your site and write your one-page project plan',
      how: '1. Pick one property you can see from a public street, with a likely history (old gas station, dry cleaner, auto shop). 2. Write its location, your question and why you chose it. 3. List the sources you will search and your half-mile radius. 4. Write your limits: public land and public records only, no entering or sampling, no names shared. 5. Save it as the first page of a project folder.',
      link: 'https://www.epa.gov/cleanups/cleanups-my-community',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'enve303-14',
    title: 'Project: dig through the records',
    minutes: 14,
    goals: [
      'Search current databases and tell an open case from a closed one',
      'Read old maps and aerial photos and build a timeline of the site',
      'Estimate which way groundwater flows and find who is downhill',
    ],
    steps: [
      {
        say: 'Today you do the search. By the end you want a timeline of the site and an arrow on a map for which way the water goes.',
        board: {
          title: 'ENVE 303 · Lesson 14: Dig through the records',
          lines: [
            'Current databases first',
            'Old maps, photos and directories',
            'A timeline of uses',
            'Which way the groundwater flows',
          ],
        },
      },
      { say: 'Start with what is known now. Search the address on EPA’s map, then on your state environmental agency’s cleanup and tank databases.' },
      {
        say: 'Learn to read a hit. A listing does not mean a problem. What kind of listing, and its status, is what matters.',
        board: {
          title: 'Reading a database hit',
          lines: [
            'Registered tank (UST): a tank was there',
            'LUST: a leak was reported',
            'Open case: cleanup still under way',
            'Closed / no further action: the state signed off',
          ],
        },
      },
      { say: 'A closed case is usually good news, but read the letter. Many close to a commercial standard, with limits such as no wells or no homes.' },
      { say: 'Now go back in time. Sanborn maps, drawn building by building for fire insurers since the 1800s, often mark gas tanks, garages and cleaners.' },
      { say: 'Aerial photos fill in later decades. USGS EarthExplorer has free ones back to the 1930s or 1940s in many places. Google Earth shows recent years.' },
      { say: 'City directories, kept at many libraries, list the business at each address by year. A “cleaners” or “auto service” listing is a strong clue.' },
      {
        say: 'Put every fact on one timeline, with its source. Gaps in the timeline matter too: write them down.',
        board: {
          title: 'A site timeline',
          lines: [
            'Year · use · source · concern',
            '1950 · gas station, 2 tanks · Sanborn · fuel',
            '1972 · same, 3 pump islands · aerial · fuel',
            '1998 · vacant lot · directory · tanks removed?',
            '2005 · LUST case closed · state database',
          ],
        },
      },
      {
        check: {
          ask: 'A 1950 Sanborn map shows a gasoline tank on your site, but no tank appears in any database. Is that a concern?',
          replies: ['Yes: tanks removed or abandoned before registration may never have been recorded', 'No: if it is not in a database, it never leaked', 'No: Sanborn maps are always wrong'],
          right: 0,
          why: 'U.S. tank registration began in the 1980s. A tank gone before then may have no record at all. A historical tank with no closure record is a classic finding.',
        },
      },
      {
        say: 'Last, the water. Shallow groundwater usually follows the land toward the nearest creek or river. A topo map or two well levels give the slope.',
        board: {
          title: 'Which way does it flow?',
          lines: [
            'Usually downhill, toward the nearest stream',
            'Two water levels: i = (h₁ − h₂) ÷ distance',
            'Water levels: state well logs, USGS, reports',
            'Then: who is downhill? Wells, basements, a creek',
          ],
        },
      },
      {
        solve: {
          title: 'The water table’s slope',
          prompt: 'A state report lists water levels of 102.4 m in a well by your site and 101.6 m in a well 200 m to the east. What is the hydraulic gradient i?',
          answer: 0.004,
          tolerance: 0.0002,
          accept: ['4e-3'],
          unit: '(no unit)',
          hints: [
            'Head difference: 102.4 − 101.6 = 0.8 m.',
            '0.8 ÷ 200.',
          ],
          solution: 'i = (102.4 − 101.6) ÷ 200 = 0.8 ÷ 200 = 0.004, falling to the east. So the east side is downgradient: look there for wells, basements and streams.',
          after: '0.004, toward the east. Now you know where a plume would go and who to look for.',
        },
      },
      { say: 'Then find the receptors: private wells in the state’s well database, homes with basements, a school, a creek. Note each one’s distance.' },
      {
        check: {
          ask: 'Two hits: an open leaking-tank case on your site, and a registered tank 0.4 miles away across the slope. Which matters more?',
          replies: ['The open case on the site', 'The far tank, because it is a tank', 'Both exactly the same'],
          right: 0,
          why: 'An open case means a known release still being cleaned, right on your site. A registered tank far off and not uphill is a weak concern by comparison.',
        },
      },
      { say: 'Keep a source log: what each fact came from, its date and a link or page. A finding without a source is a rumor in a report.' },
      { say: 'Stop when your time box is up or your question is answered. Once the big sources are done, more searching rarely changes a screen.' },
      {
        explain: {
          ask: 'In your own words: why look at old maps and photos when the current databases already list the site?',
          look: ['history', 'before', 'records', 'tank', 'timeline'],
          model: 'Databases only hold what was reported, mostly since the 1980s. Old maps, photos and directories show what stood there before anyone had to report it, like a gas tank in 1950. Together they make a timeline that can reveal a problem the databases miss.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Search EPA’s map and your state’s databases first. Read each hit’s type and status, and any closure letter’s limits.',
      'Sanborn maps, aerial photos and city directories show what was there before reporting began.',
      'One timeline: year, use, source, concern. Gaps get written down too.',
      'Gradient i = (h₁ − h₂) ÷ distance shows the flow; list the receptors downgradient.',
    ],
    words: [
      { term: 'UST', means: 'underground storage tank, often for fuel' },
      { term: 'no further action', means: 'a regulator’s letter closing a case, sometimes with limits on use' },
      { term: 'city directory', means: 'a yearly listing of residents and businesses by address, kept in libraries' },
      { term: 'hydraulic gradient', means: 'the slope of the water table: head difference divided by distance' },
      { term: 'source log', means: 'a list of where every fact in a report came from' },
    ],
    homework: {
      deed: 'Search five sources for your site and build its timeline',
      how: '1. Search your site on EPA’s Cleanups in My Community map and your state’s cleanup and tank databases. 2. Find at least one old aerial photo (USGS EarthExplorer) and, if your town has one, a Sanborn map (Library of Congress). 3. Fill a timeline table: year, use, source, concern. 4. Draw an arrow for groundwater flow on a map and mark the nearest well, creek or basement homes. 5. Keep a source log.',
      link: 'https://www.loc.gov/collections/sanborn-maps/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'enve303-15',
    title: 'Project: check your thinking and improve it',
    minutes: 14,
    goals: [
      'Draw a conceptual site model and fill a pathway table from your findings',
      'Put a rough, honest range on travel time to the nearest receptor',
      'Find your data gaps and improve the screen with a second reader',
    ],
    steps: [
      {
        say: 'You have a timeline and an arrow. Today you test them. Engineers call this checking the conceptual site model before anyone spends money on it.',
        board: {
          title: 'ENVE 303 · Lesson 15: Check and improve',
          lines: [
            'A conceptual site model',
            'A pathway table',
            'A rough number, low and high',
            'Data gaps and a second reader',
          ],
        },
      },
      { say: 'A conceptual site model is the story in one picture: where the chemical came from, how it moves, and who might meet it. A side sketch is enough.' },
      {
        say: 'Draw it as a cross-section: the ground surface, the water table, the old tank, an arrow for flow, and the receptor at the far end.',
        board: {
          title: 'Conceptual site model',
          lines: [
            'Source: old tank, drain, spill area',
            'Release: leak to soil, then to groundwater',
            'Transport: flow direction, vapors upward',
            'Receptors: well, basement, creek, workers',
          ],
        },
      },
      { say: 'Then the pathway table. For each route, say whether it is complete, potentially complete, or incomplete, and give your reason.' },
      {
        say: 'Here is a filled example for an old gas station. Notice that every line has a reason, not just a verdict.',
        board: {
          title: 'Pathway table (example)',
          lines: [
            'Groundwater to private well · potential · well 400 m east',
            'Vapor to building · potential · homes 60 m east',
            'Soil contact · incomplete · site paved',
            'Runoff to creek · incomplete · no drain to creek',
          ],
        },
      },
      { say: 'Now a rough number for the most important route. You have no site data, so use typical values for the soil, and run them low and high.' },
      {
        solve: {
          title: 'Travel time to the well, slow case',
          prompt: 'Slow case for your screen: K = 5 m/day, i = 0.004, porosity 0.30, R = 2. The private well is 400 m east. How many years would fuel take to reach it?',
          answer: 32.9,
          tolerance: 0.2,
          unit: 'years',
          hints: [
            'v = 5 × 0.004 ÷ 0.30 = 0.0667 m/day. Divide by R.',
            '0.0333 m/day. 400 ÷ 0.0333 = 12,000 days. Divide by 365.',
          ],
          solution: 'v = 5 × 0.004 ÷ 0.30 = 0.0667 m/day. v_chem = 0.0667 ÷ 2 = 0.0333 m/day. t = 400 ÷ 0.0333 = 12,000 days ÷ 365 = 32.9 years.',
          after: 'About 33 years in the slow case. With K = 20, the fast case, it is about 8. Report the range, not one number.',
        },
      },
      { say: 'A range of 8 to 33 years is an honest answer. If the tanks leaked in the 1970s, even the slow case says the plume could be there already.' },
      { say: 'Why a range? Your K is a guess from the soil type, and K can vary tenfold across one town. The range shows that honestly.' },
      {
        lab: {
          title: 'Testing your model in the sand tank',
          at: 0,
          intro: 'Let us test your arrow. Kwame will set the sand tank up like your site: a source where the tank was, and a little well where the private well is.',
          steps: [
            {
              do: 'Tilt the tank so water flows toward the well',
              see: 'Dye released at the source drifts toward the well and arrives as a weak edge, then grows stronger.',
            },
            {
              do: 'Reverse the slope and repeat',
              see: 'Now the dye drifts the other way. The well stays clear for the whole run.',
            },
            {
              do: 'Decide what mattered most',
              ask: 'Same source, same sand, same distance. What changed the answer completely?',
              replies: ['The direction of groundwater flow', 'The color of the dye', 'The size of the well'],
              right: 0,
              why: 'Flow direction decides whether a receptor is downgradient at all. Get the arrow wrong and every number after it is wrong too.',
            },
            {
              do: 'Judge your own arrow',
              ask: 'Your arrow came from the land’s slope alone. How should your report treat it?',
              replies: ['As an assumption to state, and to confirm with real water levels', 'As a proven fact', 'Leave it out'],
              right: 0,
              why: 'Shallow groundwater usually follows the land, but pumping, pipes and buried channels can turn it. State the assumption and how it could be checked.',
            },
          ],
          record: 'In your own words: which single assumption in your screen would change your conclusion the most if it were wrong?',
          after: 'Every screen rests on a few assumptions. Good ones name them out loud.',
        },
      },
      {
        say: 'Now your data gaps. A missing decade, a closure letter you could not find, an unknown well depth. A data gap is a finding: write it down.',
        board: {
          title: 'Improve it',
          lines: [
            'List data gaps and why they matter',
            'Name your key assumptions',
            'Check every claim has a source',
            'Give it to a second reader',
          ],
        },
      },
      {
        check: {
          ask: 'You found nothing about the site from 1955 to 1970. What should your screen say?',
          replies: ['Note it as a data gap, and say what records might fill it', 'Assume the site was empty then', 'Leave those years out without comment'],
          right: 0,
          why: 'Silence is not evidence of nothing. Name the gap and where it might be filled, such as a later aerial or a library directory. Readers then know the limits of your screen.',
        },
      },
      { say: 'Give your draft to someone who does not know the site. Ask: what was the question, what was the answer, and why believe it?' },
      {
        check: {
          ask: 'Your second reader says the well you named is actually uphill of the site. What happens to that pathway?',
          replies: ['It becomes likely incomplete, and you revise the table with the reason', 'Nothing; keep it as it was', 'Delete the whole project'],
          right: 0,
          why: 'A receptor upgradient is unlikely to be reached by groundwater. Update the line, give the reason, and look for any receptor that is downgradient instead.',
        },
      },
      { say: 'Then fix what they found. Tighten the wording to “records show,” fill a gap if you can, and date the new version.' },
      { say: 'Last, compare yourself to the real standard. ASTM E1527-21 lists what a Phase I covers. Note which parts you did and which you could not.' },
      { say: 'That comparison is a skill in itself. It shows you know the standard, and the difference between a screen and a full study.' },
      {
        note: {
          prompt: 'List your three biggest data gaps or assumptions, and for each, one record or measurement that would settle it.',
          example: 'Flow direction assumed from slope. Settle it with water levels from state well logs.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'A conceptual site model shows source, release, transport and receptors in one sketch.',
      'A pathway table gives each route a verdict and a reason: complete, potential or incomplete.',
      'Rough numbers are a range from low and high inputs, not one figure.',
      'Data gaps and assumptions are findings. Name them, then let a second reader test the draft.',
    ],
    words: [
      { term: 'conceptual site model', means: 'a picture and story of a site’s source, pathways and receptors' },
      { term: 'pathway table', means: 'a list of exposure routes, each judged complete, potential or incomplete with a reason' },
      { term: 'data gap', means: 'missing information that limits what a study can conclude' },
      { term: 'assumption', means: 'something taken as true for the analysis without being proven, stated openly' },
      { term: 'sensitivity', means: 'how much a result changes when one input changes' },
    ],
    homework: {
      deed: 'Draw your site model, fill a pathway table and get a second reader',
      how: '1. Sketch your conceptual site model on paper or in a slides app: source, water table, flow arrow, receptors. 2. Fill a pathway table with a reason on each line. 3. Run the travel time to your nearest receptor with slow and fast values. 4. List three data gaps. 5. Give the draft to a friend or family member, ask the three questions, and write down what you changed.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'enve303-16',
    title: 'Project: finish it and show it',
    minutes: 13,
    goals: [
      'Write a short screening report with an honest summary and its limits',
      'Describe the project in a résumé bullet and a one-minute interview story',
      'Choose a next step toward environmental work',
    ],
    steps: [
      {
        say: 'Last lesson of ENVE 303. Today your screen becomes something you can hand to a teacher, a mentor or an interviewer.',
        board: {
          title: 'ENVE 303 · Lesson 16: Finish and show it',
          lines: [
            'A short screening report',
            'One clear figure',
            'A résumé bullet and a story',
            'What to learn next',
          ],
        },
      },
      { say: 'Keep it short: two pages and one figure. Busy readers trust a short report that says what it knows and what it does not.' },
      {
        say: 'Use the shape professionals use, scaled down. The summary comes first and is written last.',
        board: {
          title: 'Your report',
          lines: [
            '1. Summary: question, answer, next step',
            '2. Site and sources searched',
            '3. Findings: timeline and pathway table',
            '4. Data gaps and assumptions',
            '5. Limits: a student screen, not a Phase I',
          ],
        },
      },
      { say: 'Write the limits plainly: public records only, no site visit inside the property, no sampling, not a Phase I under ASTM or EPA rules.' },
      {
        check: {
          ask: 'Why must your report say it is a student screen and not a Phase I?',
          replies: ['So no one relies on it for a purchase or a legal decision it cannot support', 'Because Phase I reports are secret', 'It does not need to say so'],
          right: 0,
          why: 'A U.S. buyer may rely on a Phase I for legal protection, so it must be done by an environmental professional. Saying what yours is keeps readers from leaning on it wrongly.',
        },
      },
      { say: 'Your one figure: a map with the site, the half-mile circle, the flow arrow and each receptor, labeled. A reader should get the story from it alone.' },
      { say: 'If you share it beyond a teacher or mentor, take out owners’ names and keep to what the records say. Fairness is part of professional work.' },
      {
        code: {
          title: 'Write your summary',
          kind: 'write',
          prompt: 'Write the summary of your screen in four to six sentences: the site, the question, what the records showed, the key pathway, a data gap, and a next step a professional might take.',
          starter: 'The site might be contaminated, so someone should check it.',
          tests: [
            { name: 'Four to six sentences', sentences: [4, 6] },
            { name: 'Says the findings come from records', uses: 'record|database|map|aerial|directory', flags: 'i' },
            { name: 'Names a pathway or receptor', uses: 'well|groundwater|vapor|basement|creek|stream|pathway', flags: 'i' },
            { name: 'Names a data gap or limit', uses: 'gap|unknown|could not|not found|no record|limit', flags: 'i' },
            { name: 'Recommends a next step', uses: 'recommend|next step|Phase II|sampl|should', flags: 'i' },
            { name: 'Uses careful words (no flat “is contaminated”)', lacks: '\\bis contaminated\\b', flags: 'i' },
            { name: 'Long enough to stand alone (60–170 words)', words: [60, 170] },
          ],
          hints: [
            'Start with the site and question, then “Public records show…” for what you found.',
            'Name the most important pathway, one data gap, and a next step such as a Phase I by a professional or sampling.',
          ],
          solution: 'This screen asked whether public records show that a former gas station on Elm Street may have affected soil or groundwater. Records show two fuel tanks on a 1950 Sanborn map and a leaking tank case that the state closed in 2005. Groundwater likely flows east, so the most important pathway is to a private well about 400 m east. I could not find any record of the tanks’ removal, which is a data gap. Before any purchase or reuse, I recommend a Phase I by an environmental professional and, if it agrees, sampling near the old tanks.',
          review: 'Look for careful language tied to records, a named pathway, an honest data gap and a sensible professional next step.',
          after: 'Careful, sourced and useful. That reads like the work of someone who could be trusted with a real site.',
        },
      },
      {
        say: 'Now your résumé. A good bullet is a verb, what you did, the tools, and a number. It is true, and you can explain every word of it.',
        board: {
          title: 'A résumé bullet',
          lines: [
            'Verb + what you did + tools + a number',
            'Screened a former gas station using EPA, state',
            'and Sanborn records within a 0.5-mile radius;',
            'built a site model and flagged 2 data gaps',
          ],
        },
      },
      {
        check: {
          ask: 'Which résumé bullet is strongest?',
          replies: [
            'Screened a former gas station from 5 public record sources; mapped flow and 3 receptors',
            'Did an environmental project',
            'Responsible for learning about pollution',
          ],
          right: 0,
          why: 'It has an action, a real object, the tools and numbers. The others say nothing an interviewer can ask about.',
        },
      },
      { say: 'Put the PDF in a portfolio: a simple website, a LinkedIn post, or a printed copy to bring to interviews.' },
      { say: 'In an interview, tell it as a story: the situation, the task, what you did, and the result. Then say what you would do better next time.' },
      { say: 'Practice it aloud. One minute is shorter than you think: aim for about 150 spoken words.' },
      {
        say: 'Where next? This screen is the entry-level work of environmental consulting. Here is how people grow from it.',
        board: {
          title: 'What to learn next',
          lines: [
            'OSHA 40-hour HAZWOPER, for field work',
            'GIS mapping (QGIS is free)',
            'The FE exam, then the PE license',
            'A Phase I course, and a student chapter of a society',
          ],
        },
      },
      { say: 'Field technicians, consultants and state regulators all start where you are now. Many began by doing exactly this kind of desk research.' },
      { say: 'Keep your folder: plan, timeline, source log, site model, report and figure. That folder is your portfolio piece. Well done, and stay curious.' },
      {
        explain: {
          ask: 'Tell your project as a one-minute interview story: the situation, what you did, what you found and what you learned.',
          look: ['records', 'site', 'pathway', 'data gap', 'learned'],
          model: 'I wanted to know if an old gas station near my home might have left contamination. I searched EPA and state databases, old maps and aerial photos, built a timeline, and worked out which way groundwater flows. I found a closed leak case and old tanks with no removal record, and a well downhill. I learned to say what the records show, name my data gaps, and recommend a professional next step.',
        },
      },
      { pause: 'Any questions about the project, the report or where to go next? Ask me anything — hold V to talk, or type it.' },
    ],
    recap: [
      'A screening report: summary, site and sources, findings, data gaps, and its limits stated plainly.',
      'One labeled figure: site, search circle, flow arrow and receptors.',
      'Résumé bullet: verb, what you did, tools, a number. Interview: situation, task, action, result.',
      'Next steps: HAZWOPER, GIS, the FE exam toward a PE, and a Phase I course.',
    ],
    words: [
      { term: 'screening report', means: 'a short report that judges whether a site needs closer study' },
      { term: 'limitations', means: 'the part of a report that says what the study did not cover' },
      { term: 'FE exam', means: 'Fundamentals of Engineering: the first exam toward a U.S. engineering license' },
      { term: 'PE', means: 'professional engineer: a licensed engineer who may sign and stamp work for the public' },
      { term: 'portfolio', means: 'a collection of real work you can show to a school or employer' },
    ],
    homework: {
      deed: 'Finish your two-page screening report and write two résumé bullets',
      how: '1. Write the report in a document: summary, site and sources, timeline and pathway table, data gaps, and the limits (public records only, not a Phase I). 2. Make one labeled figure: site, half-mile circle, flow arrow, receptors. 3. Remove owners’ names. 4. Save it as a PDF in your project folder. 5. Write two true résumé bullets and record your one-minute story on your phone.',
      link: 'https://ncees.org/exams/fe-exam/',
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
  {
    ask: 'A well report gives nitrate as 31 mg/L as NO₃⁻. The U.S. limit is 10 mg/L as N. What is the result as N? (N = 14, NO₃⁻ = 62 g/mol)',
    replies: ['31 mg/L as N', '7.0 mg/L as N', '4.4 mg/L as N', '70 mg/L as N'],
    right: 1,
    why: '31 × 14 ÷ 62 = 7.0 mg/L as N, under the 10 mg/L limit. Comparing 31 with 10 directly would wrongly put it three times over.',
  },
  {
    ask: 'A chemical has Koc = 200 L/kg. The aquifer has 0.5% organic carbon, bulk density 1.5 kg/L and porosity 0.30. What is R?',
    replies: ['R = 2', 'R = 501', 'R = 1.5', 'R = 6'],
    right: 3,
    why: 'foc = 0.005, so Kd = 200 × 0.005 = 1 L/kg. R = 1 + (1.5 ÷ 0.30) × 1 = 1 + 5 = 6. Entering 0.5 instead of 0.005 gives 501.',
  },
  {
    ask: 'An engineer predicts plume arrival using K × i and forgets to divide by porosity. What is wrong with the prediction?',
    replies: ['It says the plume arrives later than it will, an unsafe error', 'It says the plume arrives sooner, a safe error', 'Nothing; porosity does not matter', 'It doubles the concentration'],
    right: 0,
    why: 'K × i is the Darcy flux. The water in the pores moves faster by 1 ÷ n, so skipping it makes arrival look later than it really is.',
  },
  {
    ask: 'A plume is 50 m long, 20 m wide and 4 m thick, porosity 0.25, with 3 mg/L dissolved. About how much is dissolved?',
    replies: ['3,000 kg', '12 kg', '3 kg', '0.3 kg'],
    right: 2,
    why: 'Water = 50 × 20 × 4 × 0.25 = 1,000 m³ = 1,000,000 L. Times 3 mg/L = 3,000,000 mg = 3 kg.',
  },
  {
    ask: 'Which handling keeps a groundwater sample for VOCs valid for the lab?',
    replies: ['A plastic bottle left half full, mailed warm', 'Any jar, if it is labeled', 'Filtered and left open to settle', 'Acid-preserved glass vials, no bubble, at or below 6 °C, with chain of custody'],
    right: 3,
    why: 'VOCs escape into any air space and break down when warm. Bubble-free preserved vials kept cold, analyzed in time and tracked by chain of custody give a result that holds up.',
  },
  {
    ask: 'In a CERCLA feasibility study, an option is the cheapest but would leave groundwater above drinking water limits. What happens to it?',
    replies: ['It wins on cost', 'It fails a threshold criterion and is screened out', 'The community votes on it first', 'It is kept as long as monitoring continues'],
    right: 1,
    why: 'Protecting health and meeting legal requirements are threshold criteria. An option must pass them before cost and the other balancing criteria are weighed.',
  },
  {
    ask: 'Sub-slab soil gas under a home has TCE at 500 µg/m³. Using EPA’s default attenuation factor of 0.03, what is the estimated indoor air level?',
    replies: ['1.5 µg/m³', '500 µg/m³', '15 µg/m³', '0.03 µg/m³'],
    right: 2,
    why: 'Indoor ≈ 500 × 0.03 = 15 µg/m³, well over a TCE screening level of about 2 µg/m³. The next step is prompt indoor air sampling.',
  },
  {
    ask: 'Two monitoring rounds suggest a cleanup goal will be reached in about seven years. How should this be reported to the client?',
    replies: ['As an early estimate, with more sampling rounds recommended', 'As a guaranteed finish date', 'Not at all, until the goal is met', 'As seven years, minus one for safety'],
    right: 0,
    why: 'Two points always make a line. Report it as an early estimate, say how sure you are, and recommend more rounds and a trend test before relying on it.',
  },
  {
    ask: 'A lab reports benzene as “ND” with a reporting limit of 10 µg/L. The drinking water limit is 5 µg/L. What can you say?',
    replies: ['Benzene is below 5 µg/L', 'Benzene is exactly zero', 'Benzene is above 10 µg/L', 'Only that it is below 10 µg/L; a method with a lower limit is needed'],
    right: 3,
    why: 'ND means below the reporting limit, here 10 µg/L. Benzene could still be 8 µg/L, over the limit. The method must report below the standard to judge it.',
  },
  {
    ask: 'Your records screen finds an old tank on a 1950 map and a closed leak case. How should your student report describe the property?',
    replies: ['“The property is contaminated.”', '“The property is clean.”', '“Records show past fuel storage and a closed leak case; a Phase I by a professional is recommended.”', '“The owner hid a spill.”'],
    right: 2,
    why: 'A records screen supports careful words tied to its sources, not verdicts. It names what records show and recommends the professional step that could settle it.',
  },
];
