// OCE 302 — Ocean Waves & Offshore Structures. Professor Yusuf Tarhan, the Wing
// & Wave Room, in the Survey Hall. Sixteen lessons in four units and the final test; the shape is
// written at the top of ./index.js. The wave tank (station 2) is 1.2 m deep with
// a paddle at one end; Dana runs it.

export const LESSONS = [
  // ───────────────────────── 1 ─────────────────────────
  {
    id: 'oce302-1',
    title: 'Wave theory: height, period and energy',
    minutes: 13,
    goals: [
      'Describe a wave by height, period, wavelength and speed, in deep and shallow water',
      'Compute wavelength and speed from the period with the deep-water formulas',
      'Estimate wave energy and the power a wave carries per meter of crest',
    ],
    steps: [
      {
        say: "Welcome to Ocean Waves. Offshore structures stand in water that moves. Today we describe one wave exactly, then ask what it carries.",
        board: {
          title: 'Describing one wave',
          lines: [
            'Height H: trough to crest',
            'Period T: seconds between crests passing a point',
            'Wavelength L: meters between crests',
            'Speed c = L / T',
          ],
        },
      },
      { say: "The paddle at Dana's end makes a clean, regular wave, a smooth sine shape. That is linear theory, or Airy theory: a good model for modest waves." },
      { say: "In deep water, waves of longer period are longer and faster. The ocean's gravity does the work, and the formula comes straight from it. Copy it down." },
      {
        say: "Deep water means the depth is more than half a wavelength. There, wavelength depends on the period alone.",
        board: {
          title: 'Deep water (depth > L/2)',
          lines: [
            'L = g T² / 2π  ≈ 1.56 T²   (meters, seconds)',
            'c = L / T  ≈ 1.56 T   m/s',
            'T = 8 s:  L = 1.56 × 64 ≈ 100 m,  c ≈ 12.5 m/s',
            'Steepness H/L must stay below about 1/7',
          ],
        },
      },
      {
        check: {
          ask: 'A swell has a period of 10 seconds in deep water. About how long is it from crest to crest?',
          replies: ['About 16 m', 'About 78 m', 'About 156 m', 'About 1,560 m'],
          right: 2,
          why: 'L ≈ 1.56 × T² = 1.56 × 100 = 156 m. The period is squared: an 8 s wave is about 100 m long, but a 10 s swell is 156 m.',
        },
      },
      { say: "Notice what the water does. It does not travel with the wave. Each particle moves in a circle while the wave shape moves on, like a bobbing cork." },
      { say: "Those circles shrink fast with depth. At the surface the radius is half the wave height. At half a wavelength down, motion is about 4 percent of that." },
      { say: "One more idea first. Wave height is trough to crest, so the cork's circle in the tank is as wide as the wave is high. Amplitude is half of that." },
      {
        lab: {
          title: 'Measure a wave in the tank',
          at: 2,
          intro: "Come over to the wave tank. It is 1.2 m deep, with a paddle at one end. Dana is setting the paddle to make a regular wave.",
          steps: [
            { do: 'Run the paddle at a period of 0.8 s', see: 'Crests march down the tank, marked by a ruler: they are 1.0 m apart. A cork floats along in a circle about 40 mm across, the wave height.' },
            { do: 'Work out the wave speed', ask: 'Crests are 1.0 m apart and one passes every 0.8 s. What is the speed of the wave?', replies: ['1.25 m/s', '0.8 m/s', '1.0 m/s'], right: 0, why: 'c = L ÷ T = 1.0 ÷ 0.8 = 1.25 m/s. It also matches the formula, c ≈ 1.56 × 0.8 = 1.25 m/s.' },
            { do: 'Slow the paddle to a period of 1.2 s', see: 'The wave lengthens: crests are now about 2.25 m apart. A tiny bead resting on the tank floor hardly moves, since depth is more than half a wavelength.' },
            { do: 'Compare the two runs', ask: 'The period rose 1.5 times, from 0.8 s to 1.2 s. By what factor did the wavelength grow?', replies: ['1.5', '2.25', '3.4'], right: 1, why: 'L is proportional to T squared: 1.5² = 2.25, and 1.0 m × 2.25 = 2.25 m. Longer-period waves are much longer, not just a bit longer.' },
          ],
          record: 'In your words: what does a cork in a wave do, and what travels forward?',
          after: "Energy travels; water mostly stays. That is why a wave can cross an ocean and still break on a distant shore.",
        },
      },
      { say: "Near shore the sea floor matters. When depth is under a twentieth of a wavelength, the wave feels the bottom and its speed depends on depth alone." },
      {
        say: "In shallow water the speed is c = √(g d). Slower in shallower water is why crests bend and line up with the beach.",
        board: {
          title: 'Shallow water (depth < L/20)',
          lines: [
            'c = √(g d)',
            'd = 5 m:  c = √(9.81 × 5) = 7.0 m/s',
            'Between L/20 and L/2: use the full relation',
            'ω² = g k tanh(k d),   k = 2π / L',
          ],
        },
      },
      {
        say: "Now energy. A wave stores energy per square meter of sea surface, half as motion and half as height. It depends on the height squared.",
        board: {
          title: 'Energy and power (seawater)',
          lines: [
            'Energy per m² of sea:  E = ρ g H² / 8',
            'Power per meter of crest:  P = E × cg',
            'Deep water  cg = c/2,  so  P ≈ 0.98 H² T  kW/m',
            'H = 2 m, T = 8 s:  E = 5,030 J/m²,  P ≈ 31 kW/m',
          ],
        },
      },
      { say: "Units: E is joules per square meter of sea surface. Power per meter of crest is watts per meter, because energy flows past a line, not across an area." },
      {
        check: {
          ask: 'A wave doubles in height and keeps the same period. By what factor does the power it carries change?',
          replies: ['Doubles', 'Becomes four times', 'Becomes eight times', 'Does not change'],
          right: 1,
          why: 'Power goes with H², and 2² = 4. A 4 m wave carries four times what a 2 m wave carries, which is why storms are so much worse than moderate seas.',
        },
      },
      { say: "Why does energy move at half the speed? It travels at the group speed, and in deep water the group moves at half the speed of the single crests." },
      {
        solve: {
          title: 'Power of a swell',
          prompt: 'A regular deep-water wave has height H = 3 m and period T = 10 s in seawater. Use P ≈ 0.98 H² T (kW per meter of crest). What is P?',
          answer: 88.2,
          tolerance: 1,
          unit: 'kW/m',
          hints: [
            'H squared is 9.',
            '0.98 × 9 × 10, using T = 10 s.',
          ],
          solution: 'P ≈ 0.98 × H² × T = 0.98 × 9 × 10 = 88.2 kW per meter of crest. A crest 100 m wide carries about 8.8 MW.',
          after: "About 88 kilowatts on every meter of crest. That is the resource wave-energy machines try to catch, and the load a platform has to stand up to.",
        },
      },
      { pause: "Any questions? Everything we do next stands on these formulas: L, c, E, and P." },
      {
        note: {
          prompt: "In your words: how do deep-water and shallow-water waves differ in what controls their speed?",
          example: 'Deep water: the period sets the wavelength and speed. Shallow water: only depth sets the speed.',
        },
      },
    ],
    recap: [
      'A regular wave has height H, period T, wavelength L and speed c = L ÷ T. Water particles move in circles that fade with depth.',
      'In deep water (depth over L/2), L ≈ 1.56 T² and c ≈ 1.56 T. In shallow water (under L/20), c = √(g d).',
      'Energy per square meter is ρ g H² ÷ 8, and deep-water power is about 0.98 H² T kW per meter of crest.',
      'Double the height and the power rises four times. Energy moves at the group speed, half the crest speed in deep water.',
    ],
    words: [
      { term: 'wavelength', means: 'The distance from one crest to the next.' },
      { term: 'period', means: 'The time between successive crests passing a point.' },
      { term: 'deep water', means: 'Depth greater than half a wavelength.' },
      { term: 'group speed', means: 'How fast the wave’s energy travels, half the crest speed in deep water.' },
      { term: 'wave steepness', means: 'The ratio of wave height to wavelength.' },
      { term: 'linear wave theory', means: 'The sine-wave model for modest waves, also called Airy theory.' },
    ],
    homework: {
      deed: 'Time real waves and compute their speed',
      how: 'At a pond, lake, tub or even a long sink, make waves with your hand and time how long a crest takes to pass a marked distance (such as 1 m). Compute c = distance ÷ time. If you can, repeat with a slower hand and note how speed and spacing change. Write your numbers down.',
    },
  },

  // ───────────────────────── 2 ─────────────────────────
  {
    id: 'oce302-2',
    title: 'Sea states and describing a storm',
    minutes: 13,
    goals: [
      'Define significant wave height and compute it from a set of heights or a spectrum',
      'Estimate the largest wave expected in a storm from Hs',
      'Turn a return period into the chance of exceedance over a design life',
    ],
    steps: [
      {
        say: "Real seas are not one clean wave. A storm is hundreds of different waves, so to design anything we need numbers that describe the whole sea.",
        board: {
          title: 'Describing a sea state',
          lines: [
            'Significant wave height Hs: mean of the highest third',
            'Spectrum S(f): how wave energy spreads by frequency',
            'Peak period Tp: the period of the spectrum’s peak',
            'Design storms: Hs for a return period such as 50 years',
          ],
        },
      },
      { say: "Watch a wave gauge record for a while. Waves come in groups of different heights and periods. Because they are random, we treat them with statistics." },
      {
        say: "Significant height Hs is the average of the highest third of the waves. It matches what a trained observer reports when judging height by eye.",
        board: {
          title: 'Significant wave height Hs',
          lines: [
            'Sort the wave heights from largest to smallest',
            'Take the highest third',
            'Average them: that is Hs',
            'An observer’s eyeballed height is close to Hs',
          ],
        },
      },
      {
        say: "Here is the statistics we use. For a typical sea, wave heights follow a Rayleigh distribution. Copy the key numbers.",
        board: {
          title: 'Wave statistics (Rayleigh)',
          lines: [
            'P(H > h) = exp[ −2 (h / Hs)² ]',
            'P(H > Hs) = e⁻² = 13.5%  (not 33%)',
            'Mean height about 0.63 Hs; H1/10 about 1.27 Hs',
            'Largest of N waves: Hmax ≈ Hs √(ln N / 2)',
          ],
        },
      },
      {
        check: {
          ask: 'The significant wave height is the mean of the highest third of waves. About what fraction of waves is taller than Hs?',
          replies: ['One third, 33%', 'About 14%, one in seven', 'Half, 50%', 'About 2%'],
          right: 1,
          why: 'The mean of the top third sits above the third’s lowest wave, so fewer than a third exceed it: e⁻² = 13.5 percent, about one in seven.',
        },
      },
      { say: "Count the waves. At one every 10 seconds, a 3-hour storm has about 1,000. The largest of them is well above Hs." },
      { say: "For N waves, Hmax ≈ Hs √(ln N ÷ 2). With N = 1,000, ln N is 6.9, and the factor is about 1.86. The biggest wave of a 3-hour storm is nearly twice Hs." },
      {
        lab: {
          title: 'Read a random sea at the wave tank',
          at: 2,
          intro: "Back at the wave tank. Dana has switched the paddle to a random program, and the gauge is plotting a trace of wave heights.",
          steps: [
            { do: 'Start the random paddle program', see: 'The gauge trace is irregular: tall waves, small ones, groups building and fading. No two waves are alike. This is what a sea looks like.' },
            { do: 'Read 12 wave heights off the trace', see: 'In millimeters, in order: 20, 30, 40, 30, 50, 20, 70, 40, 60, 30, 80, 50.' },
            { do: 'Find the significant wave height', ask: 'Hs is the mean of the highest third. Of 12 waves, that is the top 4. Hs?', replies: ['65 mm', '43 mm', '80 mm'], right: 0, why: 'The top four are 80, 70, 60 and 50. Their mean is 260 ÷ 4 = 65 mm. The mean of all twelve is about 43 mm, so Hs is about 1.5 times the average wave.' },
            { do: 'Count waves taller than Hs', ask: 'How many of the 12 waves exceed 65 mm?', replies: ['2', '4', '6'], right: 0, why: 'Only 80 and 70 do, 2 of 12, about 17 percent. Theory predicts 13.5 percent. Far fewer than a third exceed Hs.' },
          ],
          record: 'In your own words: why is Hs bigger than the average wave and smaller than the biggest?',
          after: "A dozen waves is a small sample, so it will not match theory exactly. Real design records run for years.",
        },
      },
      { say: "Engineers also describe a sea by a spectrum: a plot of wave energy against frequency. Its area, called m0, is the variance of the surface." },
      {
        say: "From the area comes Hs directly. This is how most modern wave data, buoys and models are reported.",
        board: {
          title: 'From the spectrum',
          lines: [
            'm0 = area under S(f)  (m²)',
            'Hm0 = 4 √m0   (about equal to Hs)',
            'm0 = 0.25 m²  →  Hm0 = 4 × 0.5 = 2.0 m',
            'Wind sea: short, steep. Swell: long, from far storms',
          ],
        },
      },
      { say: "Standard spectra give a starting shape. Pierson-Moskowitz is a fully developed wind sea. JONSWAP, from a North Sea survey, is a sea still growing." },
      { say: "Do not mix up Hs with the typical wave. Hs is about 1.6 times the mean height, and the biggest wave of a storm is nearly twice Hs." },
      {
        check: {
          ask: 'A buoy reports a spectrum whose area is m0 = 0.64 m². What is the significant wave height Hm0?',
          replies: ['0.8 m', '1.6 m', '2.56 m', '3.2 m'],
          right: 3,
          why: 'Hm0 = 4√m0 = 4 × √0.64 = 4 × 0.8 = 3.2 m. Do not forget the factor of four; the square root of m0 alone is the standard deviation of the surface.',
        },
      },
      { say: "A design storm is named by a return period. A 50-year storm has a 1-in-50 chance of being met or passed in any year. It is not every 50 years." },
      { say: "The risk formula: chance in n years = 1 − (1 − 1/R)ⁿ. For R = 50 and n = 25 that is 1 − 0.98²⁵, about 40 percent." },
      {
        solve: {
          title: 'The largest wave of a storm',
          prompt: 'A storm has a significant wave height Hs = 3.0 m and about N = 1,000 waves. Use Hmax ≈ Hs √(ln N ÷ 2), with ln 1,000 = 6.908. What is Hmax in meters?',
          answer: 5.58,
          tolerance: 0.05,
          unit: 'm',
          hints: [
            'ln N ÷ 2 = 6.908 ÷ 2 = 3.454.',
            'The square root of 3.454 is about 1.86. Multiply by 3.',
          ],
          solution: 'Hmax ≈ 3.0 × √(6.908 ÷ 2) = 3.0 × √3.454 = 3.0 × 1.859 = 5.58 m. The biggest wave is nearly twice the significant height.',
          after: "About 5.6 meters in a 3-meter sea. Always design for the biggest wave, not the typical one.",
        },
      },
      {
        explain: {
          ask: "In your own words: what does 'a 50-year wave' mean, and why is it not a wave that comes every 50 years?",
          look: ['chance', 'each year', 'probability', 'one in 50', 'any year', 'return'],
          model: "It is a wave with a 1-in-50, or 2 percent, chance of being reached or passed in any given year. It could come in two years running or not for a century, since each year is a fresh draw.",
        },
      },
      { pause: "Any questions? Remember: a 50-year storm has about a 40 percent chance of striking within a 25-year design life." },
    ],
    recap: [
      'Significant wave height Hs is the mean of the highest third of waves; about 13.5 percent of waves are taller than Hs.',
      'The largest of N waves is about Hs √(ln N ÷ 2), nearly 1.9 Hs over a 3-hour storm.',
      'A spectrum gives m0, its area, and Hm0 = 4√m0 is about Hs. Wind seas are short and steep; swells are long.',
      'A return period T gives a 1 ÷ T chance each year; over n years the chance is 1 − (1 − 1/T)ⁿ.',
    ],
    words: [
      { term: 'significant wave height', means: 'The mean of the highest third of waves, written Hs.' },
      { term: 'spectrum', means: 'A plot of wave energy against frequency.' },
      { term: 'sea state', means: 'A short description of the sea, such as Hs and peak period.' },
      { term: 'swell', means: 'Long, regular waves that have traveled out of the storm that made them.' },
      { term: 'return period', means: 'The average gap between exceedances, such as 50 years.' },
      { term: 'peak period', means: 'The period at the highest point of the spectrum, written Tp.' },
    ],
    homework: {
      deed: 'Look up a real buoy and read its sea state',
      how: 'Open the National Data Buoy Center site (ndbc.noaa.gov) and pick any coastal buoy. Write down the reported significant wave height and dominant period. Use L ≈ 1.56 T² to estimate the wavelength, and Hmax ≈ 1.86 Hs for a 3-hour storm.',
      link: 'https://www.ndbc.noaa.gov',
    },
  },

  // ───────────────────────── 3 ─────────────────────────
  {
    id: 'oce302-3',
    title: 'Wave loads on piles and platforms',
    minutes: 13,
    goals: [
      'Use the Morison equation to compute drag and inertia force on a slender pile',
      'Say when drag or inertia dominates, using the Keulegan-Carpenter number',
      'Tell a slender member from a large body that diffracts the waves',
    ],
    steps: [
      {
        say: "A wave pushes on a pile twice: once because the water moves past it, and once because the water speeds up around it. Morison put the two together.",
        board: {
          title: 'The Morison equation (per meter of pile)',
          lines: [
            'f = ½ ρ C_D D u|u|  +  ρ C_M (π D² / 4) du/dt',
            'First term: drag, with the velocity squared',
            'Second term: inertia, with the acceleration',
            'D = diameter,  C_D about 1.0,  C_M about 2.0',
          ],
        },
      },
      { say: "Read it aloud. Drag is like wind on a flagpole: it grows with speed squared. Inertia is the force to accelerate the water the pile pushes aside." },
      { say: "The coefficients come from experiments. C_M is about 2 for a smooth cylinder: the displaced water plus an equal added mass. Codes give the values." },
      {
        say: "Take a pile one meter wide with water moving 2 m/s at the crest. At the crest the acceleration is zero, so only drag acts. Copy this.",
        board: {
          title: 'Pile D = 1.0 m, seawater 1,025 kg/m³',
          lines: [
            'At the crest:  u = 2.0 m/s,  du/dt = 0',
            'Drag = ½ × 1,025 × 1.0 × 1.0 × 2.0² = 2,050 N/m',
            'A quarter period earlier:  u = 0,  du/dt = 1.5 m/s²',
            'Inertia = 1,025 × 2.0 × (π/4)(1.0)² × 1.5 = 2,415 N/m',
          ],
        },
      },
      { say: "Note the timing. Drag peaks when water moves fastest, under the crest. Inertia peaks a quarter period earlier, as the surface rises past still level." },
      { say: "So the two forces are ninety degrees apart. The total force peaks somewhere between them, and which term wins depends on the pile and the wave." },
      {
        check: {
          ask: 'A pile’s diameter is doubled in the same waves. What happens to the drag and the inertia force on each meter of it?',
          replies: ['Both double', 'Drag doubles, inertia becomes four times', 'Both become four times', 'Drag becomes four times, inertia doubles'],
          right: 1,
          why: 'Drag has D to the first power and inertia has D squared. So drag doubles while inertia quadruples. Fat members attract inertia loads.',
        },
      },
      { say: "Loads are not all sideways. A wave can slam up under a deck if the platform sits too low, so the air gap between crest and deck is a design number." },
      {
        lab: {
          title: 'Force on a cylinder in waves',
          at: 2,
          intro: "At the wave tank Dana has stood a 40 mm cylinder on a force gauge. Waves of height 40 mm and period 0.8 s will run past it.",
          steps: [
            { do: 'Run the waves past the 40 mm cylinder', see: 'The force trace is a smooth sine. Its peaks arrive about a quarter period, 0.2 s, before the crest reaches the cylinder: inertia is leading.' },
            { do: 'Compute the Keulegan-Carpenter number', ask: 'KC = u_max T ÷ D. The water speed is u_max = 0.157 m/s, T = 0.8 s, D = 0.04 m. KC?', replies: ['About 3', 'About 0.3', 'About 31'], right: 0, why: 'KC = 0.157 × 0.8 ÷ 0.04 = 3.1. At a KC near 3 the water barely moves past the cylinder compared with its width, so inertia dominates.' },
            { do: 'Swap in a 5 mm rod and run the same waves', see: 'The force is much smaller and its peaks now sit close to the crest, sharper in shape, as drag grows with velocity squared. The rod sees KC about 25.' },
            { do: 'Decide what rules the thin rod', ask: 'Which term dominates the force on the 5 mm rod, with KC about 25?', replies: ['Drag', 'Inertia', 'Neither: the force is zero'], right: 0, why: 'A large KC means the water travels far past the thin rod each cycle, so the drag term wins. A small KC means inertia wins.' },
          ],
          record: 'In your words: what does the KC number tell you, and what are the two extremes?',
          after: "Remember it: small KC, inertia; large KC, drag. In between, both terms count.",
        },
      },
      {
        say: "The KC number sorts the cases. Copy the rules of thumb; the exact limits vary by code, so treat them as guides.",
        board: {
          title: 'Keulegan-Carpenter number',
          lines: [
            'KC = u_max × T / D',
            'KC below about 3: inertia dominates',
            'KC above about 15–20: drag dominates',
            'Between: use both terms',
          ],
        },
      },
      { say: "Water speed falls with depth, roughly as e^(−kz). Drag goes as speed squared, so most of a pile's load sits in the top few meters." },
      { say: "Add the loads along the pile for the total force. Multiply each by its height above the seabed for the overturning moment." },
      { say: "A real design runs Morison along the whole pile for each wave of the design storm, then keeps the worst case. A spreadsheet does it in minutes." },
      {
        check: {
          ask: 'Water speed 1.2 m/s, wave period 10 s, pile diameter 2.0 m. Using KC = u T ÷ D, what dominates?',
          replies: ['Drag, since KC is 6', 'Inertia, since KC is 0.6', 'Neither; Morison does not apply', 'Both matter, since KC is 6'],
          right: 3,
          why: 'KC = 1.2 × 10 ÷ 2.0 = 6, which lies between about 3 and 15. Neither term can be thrown away, so you use both parts of Morison.',
        },
      },
      {
        say: "One last limit. Morison assumes the pile does not disturb the waves. A fat structure reflects and bends them, and the equation fails.",
        board: {
          title: 'Slender or large?',
          lines: [
            'D / L less than about 0.2: slender, use Morison',
            'D / L above about 0.2: large body, waves diffract',
            'Large bodies: MacCamy–Fuchs or panel computer codes',
            'Example: D = 25 m column, L = 100 m: D/L = 0.25',
          ],
        },
      },
      {
        solve: {
          title: 'Inertia force on a pile',
          prompt: 'A pile has diameter D = 0.8 m. At the instant the water speed is zero, the acceleration is 1.5 m/s². Use ρ = 1,025 kg/m³ and C_M = 2.0. What is the inertia force per meter of pile, in N/m?',
          answer: 1546,
          tolerance: 15,
          unit: 'N/m',
          hints: [
            'The area term is π D² ÷ 4 = π × 0.64 ÷ 4 = 0.503 m².',
            'Force = 1,025 × 2.0 × 0.503 × 1.5.',
          ],
          solution: 'Force per meter = ρ C_M (π D² ÷ 4) du/dt = 1,025 × 2.0 × 0.5027 × 1.5 = 1,546 N/m. Drag is zero because the velocity is zero.',
          after: "About 1.5 kilonewtons on each meter. Multiply by the pile's length in the water to get its load, and you have a first design number.",
        },
      },
      { pause: "Any questions? Next lesson we move from fixed piles to platforms that float and the mooring that holds them." },
      {
        note: {
          prompt: "In your words: why does the force on a thin rod peak at a different moment than on a fat cylinder?",
          example: 'Thin rod: drag, which follows velocity and peaks at the crest. Fat cylinder: inertia, which follows acceleration and peaks a quarter period earlier.',
        },
      },
    ],
    recap: [
      'Morison: force per meter = ½ ρ C_D D u|u| + ρ C_M (π D² ÷ 4) du/dt, a drag term plus an inertia term.',
      'Drag peaks under the crest; inertia peaks a quarter period before. Drag scales with D, inertia with D².',
      'KC = u_max T ÷ D sorts the cases: small, inertia; large, drag; in between, both.',
      'Morison suits slender members (D/L below about 0.2). A larger body diffracts the waves and needs diffraction theory.',
    ],
    words: [
      { term: 'Morison equation', means: 'The drag-plus-inertia formula for wave force on a slender cylinder.' },
      { term: 'drag', means: 'The force from the water’s speed squared passing the member.' },
      { term: 'inertia force', means: 'The force from the water’s acceleration around the member.' },
      { term: 'added mass', means: 'The extra mass of water that must be accelerated with a body.' },
      { term: 'Keulegan-Carpenter number', means: 'KC = u T ÷ D, which says drag or inertia dominates.' },
      { term: 'diffraction', means: 'The bending and scattering of waves by a large body.' },
    ],
    homework: {
      deed: 'Estimate the wave load on a real pier pile',
      how: 'Pick a pile diameter near 0.5 to 1 m and a wave (say a 4 m wave with T 8 s, so u about 1.6 m/s and acceleration about 1.2 m/s²). Use Morison with C_D = 1.0 and C_M = 2.0 to compute the drag and inertia forces per meter. Then compute KC and say which wins.',
    },
  },

  // ───────────────────────── 4 ─────────────────────────
  {
    id: 'oce302-4',
    title: 'Moorings, floating platforms and fatigue',
    minutes: 14,
    goals: [
      'Compute the tension and reach of a catenary mooring line',
      'Estimate a floating platform’s natural period and why it matters',
      'Add up fatigue damage with Miner’s rule and read the stress-life slope',
    ],
    steps: [
      {
        say: "Deep water makes fixed piles impractical, so platforms float. A floating platform needs two things: a hull that stays quiet, and lines that hold it.",
        board: {
          title: 'Floating offshore platforms',
          lines: [
            'Semi-submersible: columns on pontoons, small waterplane',
            'Spar: a deep, slender cylinder, long heave period',
            'Tension-leg platform: pulled down by taut tendons',
            'FPSO: a ship-shaped oil vessel on a turret mooring',
          ],
        },
      },
      { say: "Mooring holds them: chain, wire or rope run to anchors on the seabed. The classic shape of a chain hanging under its own weight is a catenary." },
      {
        say: "Here is the catenary's arithmetic. The chain's submerged weight w and its horizontal pull T_H decide everything. Copy it down.",
        board: {
          title: 'Catenary mooring line',
          lines: [
            'Water depth h,  submerged weight w,  horizontal pull T_H',
            'Top tension: T = T_H + w h',
            'Hanging length: s = √( h² + 2 h T_H / w )',
            'Horizontal reach: x = a asinh(s / a),  a = T_H / w',
          ],
        },
      },
      {
        say: "Try it. Chain w = 1.0 kN/m, depth h = 100 m, horizontal pull T_H = 200 kN. Here the length a is 200 m.",
        board: {
          title: 'Worked example',
          lines: [
            'T = 200 + 1.0 × 100 = 300 kN at the fairlead',
            's = √(100² + 2 × 100 × 200 / 1.0) = √50,000 = 223.6 m',
            'x = 200 × asinh(223.6 / 200) = 192.5 m of reach',
            'The rest of the chain lies flat on the seabed',
          ],
        },
      },
      { say: "A catenary is a soft spring; a taut tendon is a stiff one. A tension-leg platform uses stiff tendons to hold its heave almost still." },
      {
        check: {
          ask: 'A platform drifts farther from its anchor in a storm. What happens to the tension at the top of a catenary line?',
          replies: ['It falls, since the line is longer', 'It stays the same', 'It oscillates but averages zero', 'It rises, since more chain lifts off the seabed'],
          right: 3,
          why: 'Moving away lifts more chain off the seabed, so the horizontal pull T_H rises, and so does T = T_H + w h. That is the restoring force that holds the platform.',
        },
      },
      { say: "Anchors vary: drag-embedment anchors dig in along the seabed, while driven and suction piles hold by the soil. The line's pull picks the type." },
      {
        lab: {
          title: 'Pull a mooring chain',
          at: 0,
          intro: "Back to the demonstration table. A model chain lies on a bed of sand and runs up to a fairlead peg. A spring scale at the top reads its tension.",
          steps: [
            { do: 'Pull the fairlead slowly away', see: 'Chain peels off the sand, hanging in a curve from the peg. The remaining chain stays flat. The scale reading rises as the hanging part grows.' },
            { do: 'Pull farther out', see: 'More chain lifts and the curve tightens toward a straight line. The scale rises faster the more the chain lifts: the line is stiffening.' },
            { do: 'Predict the top tension', ask: 'The horizontal pull reads 5 N, the chain weighs 2 N per meter, and it hangs 1.0 m high. Top tension?', replies: ['7 N', '5 N', '10 N'], right: 0, why: 'T = T_H + w h = 5 + 2 × 1.0 = 7 N. The vertical part of the tension holds up the hanging weight.' },
            { do: 'Heave the fairlead up and down quickly', see: 'The chain goes slack, then snaps taut with a jolt that the scale spikes to read. Shock loads are why designers add springs, buoys and rope sections.' },
          ],
          record: 'In your own words: why does a catenary mooring act like a spring that gets stiffer as you pull it?',
          after: "That stiffening is the whole idea. A mooring is a spring that is soft near rest and firm in a storm.",
        },
      },
      {
        say: "Now, how the platform moves. Treat it as a mass on a spring: the mooring is the spring. Its natural period is T_n = 2π √(m ÷ k).",
        board: {
          title: 'Natural period of a moored platform',
          lines: [
            'T_n = 2π √( (m + added mass) / k )',
            'Mass 12,000 t incl. added mass = 1.2×10⁷ kg',
            'Mooring stiffness k = 20 kN/m = 2×10⁴ N/m',
            'T_n = 2π √(600) = 154 s',
          ],
        },
      },
      { say: "Waves have periods of 5 to 20 s, and surge periods run past 100 s. That is on purpose: a platform shaken near its natural period moves far." },
      { say: "Slow drift forces exist too. Waves come in groups, and their slow beat can reach the natural period, so designers check it with care." },
      {
        say: "Last topic: fatigue. A structure that survives one storm can still crack after millions of small waves. Each wave is one stress cycle.",
        board: {
          title: 'Fatigue of welded steel',
          lines: [
            'S–N curve: N × S^m = constant,  m about 3',
            'Double the stress range: life drops by 2³ = 8',
            "Miner's rule: D = Σ (nᵢ / Nᵢ),  failure at D = 1",
            'Safety factor on life: often 3 or more (check the code)',
          ],
        },
      },
      { say: "Count the cycles. A wave every 8 seconds is about 3.9 million cycles a year. Small stress ranges, repeated that often, add up to a real threat." },
      {
        check: {
          ask: 'A weld detail follows N × S³ = constant. The stress range on it rises by 26 percent. About how does its fatigue life change?',
          replies: ['It is cut roughly in half', 'It falls by 26 percent', 'It drops to a quarter', 'It is unchanged'],
          right: 0,
          why: 'Life goes as S⁻³, and 1.26³ is about 2.0, so life is halved. Fatigue is very sensitive to the stress range, which is why details and welds are designed with care.',
        },
      },
      { say: "Heave matters too. Spars and semi-submersibles are shaped so their heave periods run past about 20 s, beyond most of the wave energy." },
      {
        solve: {
          title: 'Fatigue life by Miner’s rule',
          prompt: 'Each year a detail sees three stress blocks. Block A: 200,000 cycles where N = 10,000,000. Block B: 30,000 cycles where N = 3,000,000. Block C: 1,000 cycles where N = 50,000. By Miner’s rule, how many years until D = 1?',
          answer: 20,
          unit: 'years',
          hints: [
            'Damage per year = 0.02 + 0.01 + 0.02, adding n ÷ N for each block.',
            'Life = 1 ÷ damage per year = 1 ÷ 0.05.',
          ],
          solution: 'Damage per year = 200,000 ÷ 10,000,000 + 30,000 ÷ 3,000,000 + 1,000 ÷ 50,000 = 0.02 + 0.01 + 0.02 = 0.05. Life = 1 ÷ 0.05 = 20 years, before any safety factor. With a factor of 3, the allowable life is about 6.7 years.',
          after: "Twenty calculated years sounds long, but with a safety factor of 3 the detail is good for only about 6.7. Real designs demand margin.",
        },
      },
      { pause: "Any questions? This is where the course ties together: waves set the loads, structures carry them, and fatigue counts the cost of repeating them." },
      {
        explain: {
          ask: "In your own words: why can a platform fail from waves it survives easily one at a time?",
          look: ['fatigue', 'cycles', 'repeat', 'crack', 'stress range', 'damage'],
          model: "Each wave is one stress cycle, small enough to survive alone. But millions of cycles a year slowly grow cracks in welds, and Miner's rule adds the damage of every cycle until it reaches one.",
        },
      },
    ],
    recap: [
      'A catenary mooring has top tension T = T_H + w h, and it stiffens as the platform drifts and more chain lifts.',
      'A moored platform has a natural period 2π √(m ÷ k); surge periods are over 100 s, far from wave periods of 5–20 s.',
      'Fatigue follows an S–N curve with N × S^m constant, m about 3 for welds, so a small stress rise cuts life sharply.',
      "Miner's rule adds n ÷ N over every stress block; design adds a safety factor on life, often 3 or more.",
    ],
    words: [
      { term: 'catenary', means: 'The curve a chain makes hanging under its own weight.' },
      { term: 'fairlead', means: 'The guide where a mooring line leaves the platform.' },
      { term: 'natural period', means: 'How long one free oscillation takes, 2π √(m ÷ k).' },
      { term: 'S–N curve', means: 'A plot of stress range against the cycles to failure.' },
      { term: "Miner's rule", means: 'The sum of n ÷ N across stress blocks; failure predicted at 1.' },
      { term: 'fatigue', means: 'Damage from many repeated stress cycles, each one small.' },
    ],
    homework: {
      deed: 'Bend a paper clip to see fatigue',
      how: 'Straighten a metal paper clip and bend it back and forth through a small angle, counting the cycles until it breaks. Repeat with a larger angle. Record both counts and write two sentences linking what you saw to the S–N curve and Miner’s rule.',
    },
  },

  // ═══════════════════ UNIT 2 · PRACTICE ═══════════════════

  // ───────────────────────── 5 ─────────────────────────
  {
    id: 'oce302-5',
    title: 'Practice: waves coming ashore',
    minutes: 13,
    goals: [
      'Find a wavelength in intermediate depth with an explicit formula',
      'Shoal a deep-water wave into shallow water by conserving energy flux',
      'Estimate where a wave breaks and catch the common depth mistakes',
    ],
    steps: [
      {
        say: "Welcome to Unit 2. You know the formulas from lesson one. Now we use them on harder cases until they feel easy. First, waves coming ashore.",
        board: {
          title: 'Unit 2 · Practice: waves coming ashore',
          lines: [
            'Step 1: which depth regime? Compare d with L',
            'Step 2: the wavelength at that depth',
            'Step 3: shoaling: how the height changes',
            'Step 4: does it break? H_b ≈ 0.78 d',
          ],
        },
      },
      { say: "Most piers, jetties and wind turbine foundations sit in water between deep and shallow. The exact relation hides L inside tanh." },
      { say: "Lesson one gave you that relation. Solving it by hand means guessing L, computing the right side, and guessing again until the two agree." },
      {
        say: "You can iterate it, or use an explicit formula by Fenton and McKee. It is within about one percent, which is plenty for design checks.",
        board: {
          title: 'Wavelength at any depth',
          lines: [
            'L0 = 1.56 T²   (the deep-water wavelength)',
            'L ≈ L0 × [ tanh( (2π d / L0)^0.75 ) ]^(2/3)',
            'Exact: L = L0 tanh(2π d / L)  (iterate)',
            'Check the regime with the L you found',
          ],
        },
      },
      {
        say: "Worked example. T = 8 s, depth 10 m. L0 is 1.56 × 64, about 100 m. Ten meters is a tenth of that, so we are in between. Copy the steps.",
        board: {
          title: 'Worked: T = 8 s, d = 10 m',
          lines: [
            '2π d / L0 = 62.8 / 100 = 0.628',
            '0.628^0.75 = 0.706;   tanh(0.706) = 0.608',
            '0.608^(2/3) = 0.718;   L ≈ 100 × 0.718 = 72 m',
            'd / L = 10 / 72 = 0.14: intermediate, as assumed',
          ],
        },
      },
      { say: "Your turn. The same wave, the same steps, a different depth. Keep four figures as you go and round only at the end." },
      {
        solve: {
          title: 'Wavelength in intermediate water',
          prompt: 'A wave of period T = 10 s reaches water 10 m deep. Take L0 = 156 m. Use L ≈ L0 × [tanh((2π d / L0)^0.75)]^(2/3). What is the wavelength L in meters?',
          answer: 93.8,
          tolerance: 1.5,
          unit: 'm',
          hints: [
            '2π × 10 ÷ 156 = 0.4028, and 0.4028^0.75 = 0.5056.',
            'tanh(0.5056) = 0.4665, and 0.4665^(2/3) = 0.6015. Multiply by 156.',
          ],
          solution: '2π d ÷ L0 = 62.83 ÷ 156 = 0.4028. Raised to 0.75: 0.5056. tanh(0.5056) = 0.4665. Raised to 2/3: 0.6015. L ≈ 156 × 0.6015 = 93.8 m. Iterating the exact relation gives 92.4 m, about 1.5 percent less.',
          after: "About 94 meters, down from 156 in deep water. The wave has slowed and shortened, but its period has not changed. Period never changes.",
        },
      },
      {
        check: {
          ask: 'A wave travels from deep water into a shallower bay. Which of its numbers stays the same?',
          replies: ['Its wavelength', 'Its period', 'Its speed', 'Its height'],
          right: 1,
          why: 'Crests cannot pile up or vanish in between, so as many pass each point per minute as left deep water. The period holds; length, speed and height all change.',
        },
      },
      {
        say: "Now height. Energy flux, E times group speed, is carried in toward shore. If the group slows, the energy bunches up and the wave grows.",
        board: {
          title: 'Shoaling (no breaking, no friction)',
          lines: [
            'E × cg is kept:   H² × cg = constant',
            'H / H0 = √( cg0 / cg )   the shoaling coefficient',
            'Deep:  cg0 = g T / 4π     Shallow:  cg = √(g d)',
            'T = 10 s, d = 2 m:  √(7.81 / 4.43) = 1.33',
          ],
        },
      },
      { say: "So a 1 m swell of period 10 s stands about 1.33 m tall in 2 m of water. Real beaches add bending and friction, but this is the first estimate." },
      {
        lab: {
          title: 'Run a wave up a beach',
          at: 2,
          intro: "Come to the wave tank. Dana has set a smooth ramp at the far end, a model beach with a slope of 1 in 20. Gauges sit on the flat and on the ramp.",
          steps: [
            { do: 'Run 1.2 s waves, 30 mm high on the flat', see: 'On the flat, 1.2 m deep, the crests are about 2.2 m apart. As they climb the ramp they bunch closer and stand taller.' },
            { do: 'Read the gauge at 0.10 m depth', ask: 'Here the wave is 1.13 m long and cg is 0.86 m/s; on the flat cg was 0.95 m/s. Predict the height.', replies: ['About 32 mm', 'About 60 mm', 'About 20 mm'], right: 0, why: '√(0.95 ÷ 0.86) = 1.05, and 30 × 1.05 = 31.5 mm. The gauge reads 32. Shoaling first lowers H a little, then raises it sharply in the last stretch.' },
            { do: 'Watch where the crests break', see: 'Each crest steepens, peaks and spills over near the mark for 47 mm of depth. The broken water then runs up the slope as foam.' },
            { do: 'Check the breaking rule', ask: 'The waves broke at about 37 mm high in 47 mm of water. What is H ÷ d?', replies: ['About 0.79', 'About 0.5', 'About 1.2'], right: 0, why: '37 ÷ 47 = 0.79, close to the rule of thumb 0.78. On steeper beaches the ratio can run higher, up to about 1.' },
          ],
          record: 'In your words: why does a wave grow as it reaches shallow water, and what stops it?',
          after: "Energy bunches up until the wave is too tall for the depth, and then it breaks. Every surf zone in the world runs on that.",
        },
      },
      {
        say: "The breaking rule is simple. In shallow water a wave breaks when it is about 0.78 of the depth. Designers use it to cap the wave at a structure.",
        board: {
          title: 'Depth-limited breaking',
          lines: [
            'H_b ≈ 0.78 d   (McCowan; flat bottom)',
            'Pier in 4 m of water at high tide: H ≤ 3.1 m',
            'Storm surge raises d, so it raises the cap',
            'Steep beaches can reach H_b / d near 1',
          ],
        },
      },
      {
        check: {
          ask: 'A pile stands in 3 m of water at mean tide. A storm adds 1 m of surge. About what is the largest wave that can reach it unbroken?',
          replies: ['About 2.3 m', 'About 3.1 m', 'About 4.0 m', 'Any size: the offshore Hs decides'],
          right: 1,
          why: 'With the surge the depth is 4 m, and 0.78 × 4 = 3.1 m. Forgetting the surge gives 2.3 m and an unsafe design. Use the storm water level, not the calm one.',
        },
      },
      { say: "The mistakes people make here are few and common. Using the deep-water formula in 10 m of water. Using calm depth in a storm. Rounding L0 too early." },
      { say: "The cure is a habit. After you find L, check d / L against the regime you assumed. If they disagree, redo it with the right formula." },
      { pause: "Any questions? Work slowly through the four steps on the first board; speed comes on its own." },
      {
        note: {
          prompt: "Write your four-step routine for a wave arriving at a structure in shallow or intermediate water.",
          example: 'Find L0 and the regime; find L at the depth; shoal the height; cap it with 0.78 × storm depth.',
        },
      },
      { say: "Next lesson we take a real storm record, not one wave, and work it the way a metocean engineer does." },
    ],
    recap: [
      'Period never changes as a wave shoals; length, speed and height do.',
      'In intermediate depth, L ≈ L0 [tanh((2π d / L0)^0.75)]^(2/3), within about one percent of the exact answer.',
      'Shoaling keeps energy flux: H / H0 = √(cg0 ÷ cg). Depth-limited waves break near H = 0.78 d.',
      'Use the storm water level, surge included, and check d / L against the regime you assumed.',
    ],
    words: [
      { term: 'intermediate depth', means: 'Water between a twentieth and half a wavelength deep.' },
      { term: 'shoaling', means: 'The change in a wave’s height and length as it enters shallower water.' },
      { term: 'energy flux', means: 'Wave energy carried past a line each second, E × cg.' },
      { term: 'depth-limited breaking', means: 'A wave breaking because it is too tall for the depth, near H = 0.78 d.' },
      { term: 'storm surge', means: 'The rise of sea level in a storm from wind and low pressure.' },
    ],
    homework: {
      deed: 'Shoal a real buoy wave onto a real beach',
      how: 'Open ndbc.noaa.gov and pick a buoy off a coast you know. Note its wave height and dominant period. In a spreadsheet or on paper, find L0, then L in 10 m and in 3 m of water with the Fenton formula. Shoal the height to 3 m depth with √(cg0 ÷ cg), using cg = √(g d) (close enough in 3 m for periods of 8 s or more), and compare it with 0.78 × 3 = 2.3 m. Does it break before it gets there? Save the sheet or photograph the page.',
      link: 'https://www.ndbc.noaa.gov',
    },
  },

  // ───────────────────────── 6 ─────────────────────────
  {
    id: 'oce302-6',
    title: 'Practice: working a real storm record',
    minutes: 13,
    goals: [
      'Turn a buoy record into Hs, peak period, energy period and wave power',
      'Estimate the largest wave for a storm of any length',
      'Pick a return period from a design life and an accepted risk',
    ],
    steps: [
      {
        say: "Today you work a storm the way a metocean engineer does: from a buoy record to the numbers a designer asks for.",
        board: {
          title: 'From a buoy record to design numbers',
          lines: [
            'Read: Hs (WVHT), dominant period (DPD), mean (APD)',
            'Find: storm peak Hs and how long it lasted',
            'Compute: Hmax, energy period, power',
            'Decide: which return period to design for',
          ],
        },
      },
      { say: "U.S. buoys are run by NOAA’s National Data Buoy Center, NDBC. Most report wave data each hour, and some more often." },
      { say: "In their files the column WVHT is the significant height, DPD the dominant, or peak, period, and APD the average period." },
      { say: "Missing data: yearly files write 99.00 for a height and 99.0 for a period; the 45-day realtime files write MM. Never average those in." },
      {
        check: {
          ask: 'A column of hourly Hs reads 2.1, 2.4, 99.00, 2.6. What should you do with the 99.00?',
          replies: ['Average it in like the rest', 'Treat it as a freak wave and design for it', 'Mark it missing and leave it out', 'Replace it with zero'],
          right: 2,
          why: 'NDBC writes 99.00 when there is no reading. Left in, it wrecks the mean and the maximum; set to zero, it drags the mean down. Leave it out and note the gap.',
        },
      },
      {
        say: "For power in a real sea we use the energy period Te, not the peak period. Copy the irregular-sea version of lesson one's formula.",
        board: {
          title: 'Power of a real (irregular) sea',
          lines: [
            'P ≈ 0.49 Hs² Te   kW per meter of crest',
            'Te ≈ 0.9 Tp for a typical wind sea',
            'Hs = 2.5 m, Tp = 10 s:  Te ≈ 9 s',
            'P ≈ 0.49 × 6.25 × 9 = 27.6 kW/m',
          ],
        },
      },
      { say: "Te sits between the mean and the peak period. When a buoy gives only Tp, the 0.9 factor is the usual first estimate; a spectrum gives Te exactly." },
      { say: "Why 0.49 and not 0.98? Lesson one's wave had one height. A real sea's energy matches a regular wave of height Hs ÷ √2, and that halves the factor." },
      {
        solve: {
          title: 'Power in a winter storm',
          prompt: 'At the storm peak a buoy reports Hs = 5.0 m and a dominant period Tp = 12 s. Take Te ≈ 0.9 Tp and P ≈ 0.49 Hs² Te. What is the power, in kW per meter of crest?',
          answer: 132.3,
          tolerance: 2,
          unit: 'kW/m',
          hints: [
            'Te = 0.9 × 12 = 10.8 s, and Hs² = 25.',
            '0.49 × 25 × 10.8.',
          ],
          solution: 'Te ≈ 0.9 × 12 = 10.8 s. P ≈ 0.49 × 5.0² × 10.8 = 0.49 × 25 × 10.8 = 132.3 kW per meter of crest.',
          after: "About 130 kilowatts on each meter. A calm summer day on the same coast may carry five.",
        },
      },
      {
        say: "Next, the largest wave. The number of waves N is the storm's length divided by the mean period. A longer storm gives more chances.",
        board: {
          title: 'Hmax for any storm length',
          lines: [
            'N = duration ÷ mean period  (APD, or about Tz)',
            'Hmax ≈ Hs × √( ln N ÷ 2 )',
            '3 h at 9 s:  N = 10,800 ÷ 9 = 1,200;  factor 1.88',
            '12 h at 9 s:  N = 4,800;  factor 2.06',
          ],
        },
      },
      { say: "Notice how slowly the factor grows. Four times the waves adds only about ten percent. That is the logarithm at work." },
      { say: "So a long storm matters, but storm height matters far more. A ten percent rise in Hs raises Hmax ten percent, and power twenty-one." },
      {
        check: {
          ask: 'You used the peak period, 12 s, to count waves instead of the mean period, 9 s. What happens to your Hmax?',
          replies: ['It comes out a little low', 'It comes out far too high', 'It is unchanged', 'It doubles'],
          right: 0,
          why: 'A longer period counts fewer waves, so ln N is smaller and Hmax a little low, a few percent. Small, but it is on the unsafe side, so use the mean period.',
        },
      },
      {
        say: "Last, the return period. You choose it from the design life and the risk the owner accepts. Turn lesson two's formula around.",
        board: {
          title: 'Choosing a return period',
          lines: [
            'Risk in n years:  p = 1 − (1 − 1/R)ⁿ',
            'Solve for R:  R = 1 ÷ [ 1 − (1 − p)^(1/n) ]',
            'Quick estimate:  R ≈ n ÷ p   (for small p)',
            'n = 25 yr, p = 10%:  R ≈ 238 yr  (quick: 250)',
          ],
        },
      },
      {
        solve: {
          title: 'Risk over a design life',
          prompt: 'A pier is designed for a 50-year wave and must last 20 years. What is the chance, in percent, that the 50-year wave is met or passed in that time? Use p = 1 − (1 − 1/R)ⁿ.',
          answer: 33.2,
          tolerance: 0.5,
          unit: '%',
          hints: [
            '1 − 1/50 = 0.98. Raise it to the 20th power.',
            '0.98²⁰ = 0.668. Subtract from 1.',
          ],
          solution: '0.98²⁰ = 0.6676. p = 1 − 0.6676 = 0.332, about 33 percent. One chance in three over the pier’s life.',
          after: "One in three. That surprises owners, and it is your job to tell them plainly.",
        },
      },
      { say: "The usual mistakes, then. Averaging in 99s. Using Tp where Te belongs. Forgetting that a longer storm has more waves. Calling a 50-year wave rare." },
      {
        explain: {
          ask: "In your own words: why does a 12-hour storm have a bigger Hmax than a 3-hour storm with the same Hs?",
          look: ['more waves', 'chances', 'ln N', 'longer', 'probability'],
          model: "Each wave is a random draw. A 12-hour storm has four times as many waves, so more chances for a rare tall one. Hmax grows with √(ln N), so the gain is real but modest, about ten percent.",
        },
      },
      { pause: "Any questions? Keep the first board beside you when you open a real buoy file tonight." },
    ],
    recap: [
      'In NDBC files WVHT is Hs, DPD the peak period, APD the mean period; 99.00 or MM means missing and is left out.',
      'Real-sea power is about 0.49 Hs² Te kW/m, with Te about 0.9 Tp for a typical wind sea.',
      'Count waves with the mean period: N = duration ÷ period, Hmax ≈ Hs √(ln N ÷ 2).',
      'R = 1 ÷ [1 − (1 − p)^(1/n)] gives the return period for a risk p over n years; R ≈ n ÷ p is close.',
    ],
    words: [
      { term: 'metocean', means: 'Meteorological and oceanographic conditions, such as wind, waves, current and water level.' },
      { term: 'energy period', means: 'The period of a regular wave with the same energy as the real sea, Te.' },
      { term: 'mean period', means: 'The average time between waves in a record, near Tz; NDBC calls it APD.' },
      { term: 'design life', means: 'How many years a structure is designed to serve.' },
      { term: 'risk of exceedance', means: 'The chance that a design event is met or passed within the design life.' },
    ],
    homework: {
      deed: 'Work a month of real buoy data in a spreadsheet',
      how: 'On ndbc.noaa.gov pick a buoy, open its realtime data page and download the standard meteorological text file (about 45 days). Open it in a free spreadsheet. Filter out the rows marked MM (missing) in the wave columns. Find the mean and the largest Hs, the period at that peak, its power with P ≈ 0.49 Hs² (0.9 Tp), and Hmax for a 3-hour storm. Save the sheet with your four numbers at the top.',
      link: 'https://www.ndbc.noaa.gov/faq/measdes.shtml',
    },
  },

  // ───────────────────────── 7 ─────────────────────────
  {
    id: 'oce302-7',
    title: 'Practice: the whole pile, top to bottom',
    minutes: 14,
    goals: [
      'Add Morison loads along a pile into a base shear and an overturning moment',
      'Add current and marine growth correctly',
      'Spot the three mistakes that most often spoil a pile load',
    ],
    steps: [
      {
        say: "In lesson three you found the force on one meter of pile. A designer needs the whole pile: the total push at the seabed and the moment it makes.",
        board: {
          title: 'From force per meter to the whole pile',
          lines: [
            'Cut the wet length into segments',
            'Force per meter at each segment’s middle',
            'Base shear  = Σ f × segment length',
            'Moment at seabed = Σ f × length × height',
          ],
        },
      },
      { say: "This is a hand version of what programs do with a hundred segments. Three or four segments, done carefully, land within a few percent." },
      { say: "Take each segment’s force at its middle, where the water speed is about its average. Then each force acts at that middle height." },
      {
        say: "Worked example. A pile in 12 m of water, under the crest, cut into three 4 m segments. The loads come from Morison at each middle.",
        board: {
          title: 'Worked: three segments of 4 m',
          lines: [
            'Top, mid 10 m up:  3.0 kN/m → 12.0 kN',
            'Middle, mid 6 m up:  1.8 kN/m → 7.2 kN',
            'Bottom, mid 2 m up:  1.0 kN/m → 4.0 kN',
            'Shear 23.2 kN;  moment 120 + 43.2 + 8 = 171 kN·m',
          ],
        },
      },
      {
        check: {
          ask: 'A segment 4 m long carries 2.5 kN/m with its middle 8 m above the seabed. What does it add to the seabed moment?',
          replies: ['20 kN·m', '10 kN·m', '80 kN·m', '32 kN·m'],
          right: 2,
          why: 'Its force is 2.5 × 4 = 10 kN, acting 8 m up: 10 × 8 = 80 kN·m. Multiply by the segment length first, then by the height.',
        },
      },
      { say: "See where the load lives: half the shear and seventy percent of the moment come from the top third. That is the speed-squared of drag at work." },
      {
        solve: {
          title: 'Base shear and moment on a pile',
          prompt: 'A pile in 15 m of water is cut into three 5 m segments. Force per meter at the segment middles: 4.0 kN/m at 12.5 m above the seabed, 2.2 kN/m at 7.5 m, 1.2 kN/m at 2.5 m. What is the overturning moment at the seabed, in kN·m?',
          answer: 347.5,
          tolerance: 2,
          unit: 'kN·m',
          hints: [
            'Each segment force is f × 5 m: 20, 11 and 6 kN.',
            'Moment = 20 × 12.5 + 11 × 7.5 + 6 × 2.5.',
          ],
          solution: 'Segment forces: 4.0 × 5 = 20 kN, 2.2 × 5 = 11 kN, 1.2 × 5 = 6 kN; base shear 37 kN. Moment = 20 × 12.5 + 11 × 7.5 + 6 × 2.5 = 250 + 82.5 + 15 = 347.5 kN·m.',
          after: "About 350 kN·m. The foundation and the pile’s steel at the mudline are sized for exactly this number.",
        },
      },
      {
        say: "Now current. A tidal current flows past the pile along with the wave. Add the velocities first, then square. Never square them apart.",
        board: {
          title: 'Wave plus current in the drag term',
          lines: [
            'u = u_wave + u_current   (as vectors)',
            'Then drag ∝ u |u|',
            '1.5 + 0.5 = 2.0 m/s:  2.0² = 4.0',
            'Wrong: 1.5² + 0.5² = 2.5   (37% low)',
          ],
        },
      },
      {
        check: {
          ask: 'Wave velocity 2.0 m/s and a current of 1.0 m/s in the same direction. By what factor does the drag rise over the wave alone?',
          replies: ['1.25 times', '1.5 times', '2.25 times', '3 times'],
          right: 2,
          why: '(2.0 + 1.0)² ÷ 2.0² = 9 ÷ 4 = 2.25. A modest current more than doubles the drag. Adding the squares instead would give only 1.25, badly low.',
        },
      },
      { say: "Current also lifts the water level a little and shifts the timing of the peak. A program handles those; by hand, the velocity sum is what counts." },
      { say: "Marine growth is the second trap. Mussels, weed and barnacles make the pile fatter and rougher. Both raise the drag." },
      {
        say: "API RP 2A, the U.S. standard for fixed platforms, gives coefficients for both surfaces. Note it pairs them with its own wave kinematics.",
        board: {
          title: 'Coefficients (API RP 2A-WSD)',
          lines: [
            'Smooth:  C_D = 0.65,  C_M = 1.6',
            'Rough (marine growth):  C_D = 1.05,  C_M = 1.2',
            'Add the growth thickness to D, both sides',
            'Site surveys or the code give the thickness',
          ],
        },
      },
      {
        lab: {
          title: 'Smooth pile against a rough one',
          at: 2,
          intro: "At the wave tank Dana has two 30 mm rods on force gauges: one bare, one wrapped in coarse sandpaper and string to mimic marine growth.",
          steps: [
            { do: 'Run large, slow waves past both rods', see: 'Both traces peak near the crest, so drag rules here. The rough rod’s peak is clearly higher, about one and a half times the smooth one.' },
            { do: 'Compare with the code', ask: 'The rough rod is also 2 mm wider. With API drag coefficients, about how much higher should its drag be?', replies: ['About 1.7 times', 'About 1.1 times', 'Exactly the same'], right: 0, why: '(1.05 ÷ 0.65) × (32 ÷ 30) = 1.62 × 1.07 = 1.72. The tank gives a little less, since a model’s roughness and flow never match the sea exactly.' },
            { do: 'Switch on the current pump', see: 'A steady flow of about 0.1 m/s runs down the tank. Both peaks jump far more than the current alone would suggest, and the forward peak beats the backward one.' },
          ],
          record: 'In your own words: why does a small current change the peak force so much?',
          after: "Velocities add, then square. That one habit saves more pile designs than any clever program.",
        },
      },
      { say: "The third trap is units. ρ in kilograms per cubic meter gives newtons. Write kN only when you have divided by a thousand, and say so." },
      { say: "And watch the sign. Drag uses u times |u|, so it pushes the way the water flows. Squaring a negative speed would push the pile the wrong way." },
      { say: "Check yourself three ways: does most of the load sit near the top? Does moment ÷ shear put the load's center high up? Do the units close?" },
      { pause: "Any questions? Segments, current, growth and units: four things to tick on every pile you check." },
      {
        note: {
          prompt: "List the three traps in a pile load from today, and one check that catches each.",
          example: 'Current added after squaring: add velocities first. Bare D: add growth both sides. N vs kN: write units on every line.',
        },
      },
    ],
    recap: [
      'Base shear is the sum of force per meter × segment length; the seabed moment adds each times its height.',
      'Most of the load sits near the surface, where water moves fastest.',
      'Add the current to the wave velocity before squaring; adding squares is badly low.',
      'Marine growth raises both D and C_D; API RP 2A gives C_D 0.65 smooth and 1.05 rough.',
    ],
    words: [
      { term: 'base shear', means: 'The total sideways force on a structure, taken at the seabed.' },
      { term: 'overturning moment', means: 'The turning effect of the loads about the base: force times height, summed.' },
      { term: 'marine growth', means: 'Mussels, weed and barnacles that thicken and roughen a submerged member.' },
      { term: 'mudline', means: 'The level where a pile enters the seabed.' },
      { term: 'API RP 2A', means: 'The American Petroleum Institute’s recommended practice for fixed offshore platforms.' },
    ],
    homework: {
      deed: 'Build a pile-load spreadsheet and test it',
      how: 'In a free spreadsheet, make a column for five segment heights on a pile in 10 m of water. Give each a water speed that falls with depth (for example 2.0, 1.6, 1.3, 1.1, 1.0 m/s), add a 0.3 m/s current, and compute drag per meter with ½ × 1,025 × C_D × D × u², D = 0.8 m. Sum the base shear and moment. Run it smooth and rough (C_D 0.65 and 1.05, D + 0.1 m). Save the file.',
    },
  },

  // ───────────────────────── 8 ─────────────────────────
  {
    id: 'oce302-8',
    title: 'Practice: checking moorings and fatigue',
    minutes: 13,
    goals: [
      'Use the submerged weight of a mooring line, not its weight in air',
      'Check a natural period and a fatigue life with sanity bounds',
      'Run a short checking routine on your own calculations',
    ],
    steps: [
      {
        say: "Last practice lesson. Moorings and fatigue are where small slips turn into big errors, so today is about checking your own work.",
        board: {
          title: 'Checking your own work',
          lines: [
            'Units on every line: N, kN, kg, t',
            'Weights in water, not in air',
            'Order of magnitude: is it about right?',
            'A second route to the same answer',
          ],
        },
      },
      { say: "Nobody checks well by rereading. You check by asking different questions of the same answer, so a mistake has to hide from all of them." },
      { say: "Start with chain. Steel is about 7,850 kilograms per cubic meter, seawater 1,025. In water the chain loses about thirteen percent of its weight." },
      {
        say: "Catalogs list weight in air. A catenary needs weight in water. Forget it and you overstate the restoring force.",
        board: {
          title: 'Submerged weight of steel',
          lines: [
            'w_sub = w_air × (1 − 1,025 / 7,850) = 0.87 w_air',
            'Chain 2.0 kN/m in air:  1.74 kN/m in water',
            'Top tension T = T_H + w_sub × h',
            'Polyester rope: nearly weightless in water',
          ],
        },
      },
      {
        solve: {
          title: 'Fairlead tension with a real chain',
          prompt: 'A chain weighs 3.0 kN/m in air. Its submerged weight is 0.87 of that. It hangs through 120 m of water with a horizontal pull T_H = 900 kN. What is the top tension T = T_H + w h, in kN?',
          answer: 1213.2,
          tolerance: 6,
          unit: 'kN',
          hints: [
            'w = 0.87 × 3.0 = 2.61 kN/m.',
            'T = 900 + 2.61 × 120.',
          ],
          solution: 'w_sub = 0.87 × 3.0 = 2.61 kN/m. T = 900 + 2.61 × 120 = 900 + 313.2 = 1,213 kN. With the weight in air you would get 1,260 kN, about 4 percent off.',
          after: "1,213 kN. Four percent sounds small, but it lies in the line’s safety margin, and in its stiffness.",
        },
      },
      {
        check: {
          ask: 'You compute a moored semi-submersible’s surge natural period and get 1.5 s. What does that tell you?',
          replies: ['It is a fine design', 'Probably an error: moored surge runs about 100 s or more', 'The waves will be calm', 'Fatigue will be low'],
          right: 1,
          why: 'Soft moorings give surge periods of minutes. 1.5 s is a factor of a thousand off in m ÷ k: tonnes for kilograms, or kN for N. Recheck the units.',
        },
      },
      {
        say: "That is the order-of-magnitude check. Keep a list of numbers you know are about right, and hold every answer up against it.",
        board: {
          title: 'Numbers to hold answers against',
          lines: [
            'Ocean wave periods: 4 to 20 s',
            'Moored surge and sway periods: about 60 to 300 s',
            'Spar or semi heave periods: above about 20 s',
            'Waves per year at 8 s: about 3.9 million',
          ],
        },
      },
      {
        lab: {
          title: 'Find a moored model’s natural period',
          at: 2,
          intro: "At the wave tank a small floating model is held by two soft springs to the tank walls. Dana has a stopwatch ready.",
          steps: [
            { do: 'Push the model and let it go', see: 'It surges back and forth slowly. Ten swings take 31 seconds, so one takes about 3.1 s.' },
            { do: 'Check it by formula', ask: 'Model mass plus added mass is 2.4 kg; the springs give k = 10 N/m. What does T = 2π √(m ÷ k) give?', replies: ['About 3.1 s', 'About 0.5 s', 'About 15 s'], right: 0, why: 'm ÷ k = 0.24, √0.24 = 0.49, and 2π × 0.49 = 3.08 s. Two routes, one answer: that is a checked result.' },
            { do: 'Run waves at a 3.1 s period', see: 'Even small waves make the model surge far, swinging wider with each crest. At its natural period it is being pushed in time with its own swing.' },
            { do: 'Run waves at a 1.0 s period', see: 'The model barely drifts. Waves far from its natural period do little to it. That is why moorings are designed soft.' },
          ],
          record: 'In your words: what happened at the natural period, and why do designers keep it far from the waves?',
          after: "Resonance. Design keeps natural periods away from where the sea has its energy, and you just saw why.",
        },
      },
      { say: "That is your second route. A measured period and a computed one, from different routes, agree. Now you trust the number." },
      { say: "Fatigue checks next. The S–N slope makes fatigue touchy, so check the stress range first. Using an amplitude for a range is a common slip." },
      { say: "Ranges come from a stress history. Engineers count them with rainflow counting, a standard method that pairs each rise with its fall." },
      { say: "Stress range is peak to trough, twice the amplitude. Use the amplitude and you understate the range by two and overstate life by eight." },
      {
        check: {
          ask: 'A detail with S–N slope m = 3 was checked using stress amplitude instead of range. What is wrong with the life you found?',
          replies: ['It is 8 times too long', 'It is 2 times too long', 'It is 8 times too short', 'Nothing'],
          right: 0,
          why: 'The range is twice the amplitude. With m = 3, using half the stress makes life 2³ = 8 times too long, and dangerously unsafe.',
        },
      },
      {
        say: "Codes add a design fatigue factor, or DFF, on life. DNV's standards run from 1 for easy-to-inspect parts to 10 where you can never inspect.",
        board: {
          title: 'Design fatigue factor (DNV)',
          lines: [
            'Required: calculated life ≥ DFF × design life',
            'DFF 1 to 3: can be inspected and repaired',
            'Up to DFF 10: cannot be reached, failure severe',
            'Example: 25 yr × DFF 3 = 75 yr needed',
          ],
        },
      },
      {
        solve: {
          title: 'Does the weld pass?',
          prompt: 'A weld on a jacket brace has 0.012 fatigue damage per year by Miner’s rule. Design life is 25 years and the DFF is 3. Calculated life is 1 ÷ 0.012 years. By how many years does the calculated life exceed the 75 years required?',
          answer: 8.3,
          tolerance: 0.2,
          unit: 'years',
          hints: [
            'Calculated life = 1 ÷ 0.012 = 83.3 years.',
            'Required = 25 × 3 = 75. Subtract.',
          ],
          solution: 'Calculated life = 1 ÷ 0.012 = 83.3 years. Required = 25 × 3 = 75 years. Margin = 83.3 − 75 = 8.3 years. It passes, though not by much.',
          after: "It passes with 8 years to spare. If you had used amplitude for range, it would look like 667 years, and you would never know.",
        },
      },
      { say: "Also check the S–N curve: in air or in seawater, with or without cathodic protection. Seawater without protection shortens life." },
      { say: "Last habit: a second route. Work the tension by formula, then sketch it; work fatigue by blocks, then ask what one big block alone would give." },
      { pause: "Any questions? You have finished the practice unit. Next we go on the job, with real clients and real standards." },
      {
        explain: {
          ask: "In your own words: what is your checking routine before you hand a calculation to anyone?",
          look: ['units', 'order of magnitude', 'submerged', 'range', 'second route', 'check'],
          model: "I write units on every line, use weights in water, compare the answer to numbers I know are about right, and find it a second way. Only then do I hand it on.",
        },
      },
    ],
    recap: [
      'Steel chain weighs about 0.87 of its air weight in seawater; catenary formulas need the submerged weight.',
      'Hold answers against known ranges: wave periods 4–20 s, moored surge periods about 60–300 s.',
      'Fatigue uses stress range, twice the amplitude; with m = 3 the mix-up makes life 8 times too long.',
      'Codes require calculated life ≥ DFF × design life, with DFF from 1 to 10 by access and consequence.',
    ],
    words: [
      { term: 'submerged weight', means: 'Weight in water: weight in air less the buoyancy of the displaced water.' },
      { term: 'stress range', means: 'The difference between the highest and lowest stress in a cycle.' },
      { term: 'design fatigue factor', means: 'A factor on life a fatigue check must meet, DFF; set by the code.' },
      { term: 'resonance', means: 'Large motion when a structure is pushed near its natural period.' },
      { term: 'order-of-magnitude check', means: 'Comparing an answer with a known rough size to catch big errors.' },
    ],
    homework: {
      deed: 'Write and use your own calculation checklist',
      how: 'On one page, write a checklist for any wave or structure calculation: units, regime, weights in water, range not amplitude, known ranges, a second route. Then take one of your earlier homework answers from this class and run it through the list, line by line. Note anything you fix. Keep the page or save it as a file; you will use it again in your project.',
    },
  },

  // ═══════════════════ UNIT 3 · ON THE JOB ═══════════════════

  // ───────────────────────── 9 ─────────────────────────
  {
    id: 'oce302-9',
    title: 'On the job: a metocean basis for a wind farm',
    minutes: 14,
    goals: [
      'List what a metocean design basis holds and where its data come from',
      'Estimate a 50-year wave height from annual maxima with a Gumbel fit',
      'Write a short, honest summary email to a project manager',
    ],
    steps: [
      {
        say: "Welcome to Unit 3. Now you are on the job. Each lesson is a real kind of request, done the way paid engineers do it today.",
        board: {
          title: 'Unit 3 · The request',
          lines: [
            'Client: a developer with a U.S. offshore wind lease',
            'Ask: the wave numbers for foundation design',
            'Deliverable: a metocean design basis',
            'Your first step: a summary email by Friday',
          ],
        },
      },
      { say: "In the U.S., offshore wind leases in federal waters are issued by BOEM, the Bureau of Ocean Energy Management." },
      { say: "The developer must design to recognized standards, and an independent certifier checks the design against them." },
      { say: "For wind turbine foundations the standard is IEC 61400-3-1. It wants 50-year extremes of waves and wind, and the normal conditions of everyday work." },
      {
        say: "The design basis is a document every other engineer works from. Here is what it holds. Copy the list; you will see it on every job.",
        board: {
          title: 'Metocean design basis: contents',
          lines: [
            'Water levels: tide, storm surge, sea level change',
            'Waves: normal Hs–Tp table and 50-year extremes',
            'Wind and current: normal and extreme',
            'Marine growth, ice, water temperature',
            'Data sources, methods and uncertainty',
          ],
        },
      },
      { say: "Data come from three places. Nearby NDBC buoys, free and measured. Hindcasts, decades of model waves, such as NOAA's WAVEWATCH III or ECMWF's ERA5." },
      { say: "And a site campaign: the developer moors a wave buoy and a floating lidar at the site for a year or two. Short, but at exactly the right spot." },
      {
        check: {
          ask: 'You have 2 years of buoy data at the site and 40 years of hindcast nearby. What is the usual way to use them?',
          replies: ['Use the 2 years alone: it is measured', 'Use the hindcast alone: it is longer', 'Check and correct the hindcast against the buoy, then use its 40 years', 'Average the two records'],
          right: 2,
          why: 'Two years is too short for a 50-year extreme. The hindcast is long but can be biased. Calibrating the long record against the short measured one gives the best of both.',
        },
      },
      {
        say: "For extremes, take the largest Hs of each year, then fit a curve. The Gumbel distribution is the classic first choice.",
        board: {
          title: 'Extreme value analysis (Gumbel)',
          lines: [
            'Data: one maximum Hs per year (annual maxima)',
            'Fit: location μ and scale β',
            'Hs_R = μ + β × [ −ln( −ln(1 − 1/R) ) ]',
            'R = 50:  the bracket is 3.90',
          ],
        },
      },
      {
        solve: {
          title: 'The 50-year significant wave height',
          prompt: 'A Gumbel fit to 40 annual maxima at the site gives μ = 6.0 m and β = 0.8 m. For R = 50 years, −ln(−ln(1 − 1/50)) = 3.902. What is the 50-year Hs, in meters?',
          answer: 9.12,
          tolerance: 0.05,
          unit: 'm',
          hints: [
            'Multiply β by the bracket: 0.8 × 3.902.',
            '6.0 + 3.12.',
          ],
          solution: 'Hs_50 = μ + β × 3.902 = 6.0 + 0.8 × 3.902 = 6.0 + 3.12 = 9.12 m.',
          after: "About 9.1 meters. Now say how sure you are: a different fit, such as a Weibull, might give 8.7 or 9.6. That spread belongs in the report.",
        },
      },
      { say: "That is the ethics of this job. Never pick the method that gives the number the client hopes for. Show the spread, say which you chose, and why." },
      {
        check: {
          ask: 'The turbines are designed for a 50-year wave over a 30-year life. About what is the chance that wave is met or passed in that time?',
          replies: ['About 2 percent', 'About 45 percent', 'About 60 percent', 'Zero, by design'],
          right: 1,
          why: '1 − 0.98³⁰ = 1 − 0.545 = 0.455, about 45 percent. That is why codes add load factors on top: the 50-year wave is expected, not rare.',
        },
      },
      { say: "Design also needs everyday seas, for fatigue. That is a scatter table: hours per year in each bin of Hs and Tp, read from the long record." },
      {
        say: "Now the result goes to someone. Your project manager is not a wave expert. She needs the numbers, how sure you are, and what is still open.",
        board: {
          title: 'A summary email that works',
          lines: [
            'Subject line that says what is inside',
            'The key numbers first, with units',
            'Where they came from, in one sentence',
            'How sure: the range, and what would change it',
            'What you need from her, and by when',
          ],
        },
      },
      {
        code: {
          title: 'Email the project manager',
          kind: 'write',
          prompt: 'Write a short email to your project manager giving the 50-year Hs of 9.1 m, its source, its uncertainty range, and one thing you need from her.',
          starter: 'Hi, the waves are big. Let me know.',
          tests: [
            { name: 'Between 60 and 150 words', words: [60, 150] },
            { name: 'Gives the 50-year Hs with units', uses: '9\\.1\\s*m', flags: 'i' },
            { name: 'Names a source (hindcast, buoy or fit)', uses: 'hindcast|buoy|gumbel', flags: 'i' },
            { name: 'States the uncertainty', uses: 'range|uncertain|between', flags: 'i' },
            { name: 'Asks for something', uses: 'please|could you|need', flags: 'i' },
          ],
          hints: [
            'Lead with the number: the 50-year significant wave height is 9.1 m.',
            'Then one sentence on source, one on the range (about 8.7 to 9.6 m), and one request with a date.',
          ],
          solution: 'Subject: Site 50-year wave height, first estimate\n\nHi Maria,\n\nThe 50-year significant wave height at the site is 9.1 m. It comes from a Gumbel fit to 40 years of hindcast annual maxima, checked against the two years of site buoy data. Other fits give a range of about 8.7 to 9.6 m, so I would carry 9.6 m as a sensitivity case. The water levels and currents follow next week.\n\nCould you confirm by Wednesday that the foundation team wants the 30-year design life? It sets the fatigue table.\n\nThanks,\nSam',
          review: 'Number first with units, source in one line, an honest range, and a clear request with a date. No jargon she cannot use.',
          after: "Clear, honest, and short. That is what makes a project manager trust your numbers.",
        },
      },
      { pause: "Any questions? This email is real work: designers will build on what you send." },
      {
        note: {
          prompt: "List the main sections of a metocean design basis and one data source for each.",
          example: 'Waves: hindcast plus site buoy. Water level: tide gauge and surge model. Current: site ADCP. Wind: floating lidar.',
        },
      },
      { say: "Next time: a harbor authority asks whether an old pier can survive the storms of the next thirty years." },
    ],
    recap: [
      'A metocean design basis lists water levels, waves, wind, current and marine growth, with sources and uncertainty.',
      'Long hindcasts are calibrated against short measured records at the site, then used for extremes.',
      'A Gumbel fit to annual maxima gives Hs_R = μ + β[−ln(−ln(1 − 1/R))]; show the spread between methods.',
      'Report to a manager with the number first, the source, how sure you are, and what you need.',
    ],
    words: [
      { term: 'design basis', means: 'The document of loads, conditions and rules every designer on a project works from.' },
      { term: 'hindcast', means: 'A computer model of past waves and winds, run over decades.' },
      { term: 'annual maxima', means: 'The largest value of each year in a record, used to fit extremes.' },
      { term: 'Gumbel distribution', means: 'A standard curve fitted to annual maxima to estimate rare extremes.' },
      { term: 'scatter table', means: 'Hours per year in each bin of Hs and Tp, used for fatigue and operations.' },
      { term: 'BOEM', means: 'The U.S. Bureau of Ocean Energy Management, which leases federal offshore areas.' },
    ],
    homework: {
      deed: 'Draft a metocean summary for a real U.S. wind lease',
      how: 'On BOEM’s renewable energy page, pick a real offshore wind project or lease area. Find the nearest NDBC buoy on ndbc.noaa.gov and note its water depth, typical Hs and dominant period, and the largest Hs in its latest monthly data. Write a five-sentence summary email (to yourself) in the format from class: numbers first, source, how sure, what is missing. Save it.',
      link: 'https://www.boem.gov/renewable-energy',
    },
  },

  // ───────────────────────── 10 ─────────────────────────
  {
    id: 'oce302-10',
    title: 'On the job: can the old pier take the storm?',
    minutes: 14,
    goals: [
      'Set a design water level from tide, surge and sea level rise',
      'Compute a breaking wave load on a pier pile with the ASCE 7 formula',
      'Know where a licensed engineer’s seal is required and why',
    ],
    steps: [
      {
        say: "Today’s client is a small-town harbor authority. Their fishing pier is forty years old. Can it take big storms for thirty more years?",
        board: {
          title: 'The request: the fishing pier',
          lines: [
            'Steel pipe piles, 0.6 m, built in the 1980s',
            'Depth at the outer end: 2.4 m at high tide',
            'Question: safe for 30 more years of storms?',
            'Answer to: the harbor master, by letter',
          ],
        },
      },
      { say: "Start with a site visit. Look for lost steel, bent braces and marine growth, and photograph everything with a scale in the frame." },
      { say: "Then find the old drawings. They tell you the pile sizes and the design loads, if the town can still find them." },
      { say: "Then the water level. In shallow water the depth caps the wave, so a higher storm level means a bigger wave can reach the pier." },
      {
        say: "Copy the stack. In the U.S. the tide data are NOAA’s; surge comes from FEMA flood studies or models; the sea level rise allowance from state guidance.",
        board: {
          title: 'Design still-water level',
          lines: [
            'High tide (MHHW) depth:  2.4 m',
            '+ 50-year storm surge:  0.9 m',
            '+ sea level rise over 30 years:  0.3 m',
            '= storm depth  d = 3.6 m',
            'Check your state’s sea level guidance',
          ],
        },
      },
      {
        check: {
          ask: 'With a storm depth of 3.6 m, what is the largest wave that can reach the pier unbroken, using H_b ≈ 0.78 d?',
          replies: ['About 1.9 m', 'About 2.8 m', 'About 3.6 m', 'About 4.6 m'],
          right: 1,
          why: '0.78 × 3.6 = 2.81 m. With today’s high tide alone it would be 0.78 × 2.4 = 1.9 m. The surge and sea level rise add almost a meter of wave.',
        },
      },
      { say: "A wave breaking on a pile hits harder than Morison predicts. The water arrives as a moving wall, not a smooth flow." },
      { say: "For that case ASCE 7, the U.S. standard for design loads, gives a direct formula in its flood loads chapter." },
      {
        say: "Here it is. The force acts at the still-water level. Copy it; the drag coefficient is set by the pile’s shape.",
        board: {
          title: 'Breaking wave on a pile (ASCE 7)',
          lines: [
            'F = ½ γw C_D D H_b²',
            'γw = 10.06 kN/m³ for seawater',
            'C_D = 1.75 round piles,  2.25 square',
            'F acts at the still-water level',
          ],
        },
      },
      {
        solve: {
          title: 'Breaking wave load on the pier pile',
          prompt: 'The breaking wave is H_b = 2.81 m. The pile is round, D = 0.6 m, so C_D = 1.75. Seawater γw = 10.06 kN/m³. Use F = ½ γw C_D D H_b². What is F, in kN?',
          answer: 41.7,
          tolerance: 0.5,
          unit: 'kN',
          hints: [
            'H_b² = 2.81² = 7.90 m².',
            '0.5 × 10.06 × 1.75 × 0.6 × 7.90.',
          ],
          solution: 'H_b² = 7.896. F = 0.5 × 10.06 × 1.75 × 0.6 × 7.896 = 5.03 × 1.05 × 7.896 = 41.7 kN, acting at the storm water level, 3.6 m above the bed.',
          after: "About 42 kN, against about 18.5 kN at today's high tide alone. More than double: that is the whole story of this pier.",
        },
      },
      {
        lab: {
          title: 'A model pier in a rising sea',
          at: 2,
          intro: "At the wave tank Dana has built a shallow shelf with a model pile on a force gauge at its edge. She can raise the water a few centimeters at a time.",
          steps: [
            { do: 'Run steep waves with 60 mm of water on the shelf', see: 'The waves break just before the pile. The broken bores hit it with a sharp spike on the gauge, about 1.0 N.' },
            { do: 'Raise the water to 75 mm', ask: 'Breaking load goes with H_b², and H_b with depth. About what peak force do you predict?', replies: ['About 1.6 N', 'About 1.25 N', 'About 1.0 N'], right: 0, why: '(75 ÷ 60)² = 1.56, so about 1.6 N. The gauge shows 1.5. A quarter more depth gives about half again the load.' },
            { do: 'Watch the waves reach the deck model', see: 'At 75 mm the bigger crests now slap the underside of the model deck. The air gap that was ample at 60 mm is gone.' },
          ],
          record: 'In your own words: how does a higher storm water level change the load on a shallow-water pier?',
          after: "Higher water lets bigger waves in, and those can reach the deck. Sea level rise is a structural load, not only a flooding one.",
        },
      },
      {
        say: "Next, compare the load to what the pile can carry. Use the steel as it is today, since corrosion eats steel.",
        board: {
          title: 'Capacity: measure, do not assume',
          lines: [
            'Wall thickness: ultrasonic readings, not drawings',
            'Worst loss is often in the splash zone',
            'Moment at the bed from F at 3.6 m up',
            'Compare with the pile’s bending strength today',
          ],
        },
      },
      { say: "If the pile is short of strength, the options are a repair jacket, new piles, raising the deck, or a lower rating and a closure rule for storms." },
      {
        check: {
          ask: 'You are a graduate engineer and the letter recommends keeping the pier open. In the U.S., who must sign and seal that finding?',
          replies: ['Anyone who did the math', 'A licensed Professional Engineer in that state', 'The harbor master', 'No one: it is only a letter'],
          right: 1,
          why: 'Engineering judgments about public safety are sealed by a licensed PE. You can do the analysis under one, but the seal is theirs, and so is the legal responsibility.',
        },
      },
      { say: "That is not paperwork for its own sake. In U.S. engineering codes of ethics, the safety of the public comes first." },
      { say: "If the pier is unsafe, you say so plainly, even to a client who hoped for good news. A closed pier is better than a fallen one." },
      { pause: "Any questions? A pier check is common, quick work, and it often decides whether a town spends millions or closes a landmark." },
      {
        explain: {
          ask: "In your own words: why does sea level rise make a shallow-water pier weaker against storms, even if the waves offshore never change?",
          look: ['depth', 'breaking', '0.78', 'larger wave', 'water level', 'deck'],
          model: "Near shore the depth caps the wave height at about 0.78 times the depth. Higher water lets taller waves reach the pier, and the load grows with height squared. Waves can also reach the deck.",
        },
      },
    ],
    recap: [
      'In shallow water the storm water level, tide plus surge plus sea level rise, sets the largest wave.',
      'ASCE 7 gives a breaking wave on a pile as F = ½ γw C_D D H_b², C_D = 1.75 for round piles.',
      'Use the measured steel thickness today, not the drawings, to judge what a pile can carry.',
      'In the U.S., a licensed PE seals findings on public safety; the public’s safety comes first.',
    ],
    words: [
      { term: 'MHHW', means: 'Mean higher high water: the average of each day’s higher high tide.' },
      { term: 'still-water level', means: 'The water level without waves: tide, surge and sea level together.' },
      { term: 'ASCE 7', means: 'The U.S. standard for minimum design loads on buildings and other structures.' },
      { term: 'air gap', means: 'The clearance between the highest wave crest and the underside of a deck.' },
      { term: 'Professional Engineer', means: 'In the U.S., an engineer licensed by a state to seal engineering work.' },
    ],
    homework: {
      deed: 'Write a site note on a real pier, from the shore',
      how: 'Visit a public pier, dock or seawall, or find one in photos on a harbor or park website. From the deck or the shore only (never climb, wade or enter the water), note the pile type and rough size, any rust, growth or damage, and how high the deck sits above the water. Look up the nearest NOAA tide station’s MHHW. Write a half-page site note with a photo and the date.',
      link: 'https://tidesandcurrents.noaa.gov',
    },
  },

  // ───────────────────────── 11 ─────────────────────────
  {
    id: 'oce302-11',
    title: 'On the job: keeping an aging platform safe',
    minutes: 13,
    goals: [
      'Describe structural integrity management and its inspection levels',
      'Work out a platform’s remaining fatigue life from damage used',
      'Report a bad finding plainly and on time',
    ],
    steps: [
      {
        say: "Today the client is an operator with a steel jacket platform off Louisiana, installed thirty years ago. They want it to run fifteen more years.",
        board: {
          title: 'The request: life extension',
          lines: [
            'Steel jacket, 60 m of water, 30 years old',
            'Ask: safe to run 15 more years?',
            'Inputs: inspection records, original design',
            'Answer to: the operator’s integrity manager',
          ],
        },
      },
      { say: "Old platforms are kept safe by a process, not a single check. In the U.S. industry it is set out in API RP 2SIM, structural integrity management." },
      {
        say: "It runs in a loop, and it never ends while the platform stands. Copy the four parts.",
        board: {
          title: 'Structural integrity management',
          lines: [
            'Data: drawings, inspections, repairs, changes',
            'Evaluate: is it still fit for purpose?',
            'Strategy: what to inspect, how, and how often',
            'Program: do the inspections, record, repeat',
          ],
        },
      },
      {
        say: "Inspections come in levels, from a walk-around to close testing of single welds. Remote vehicles, ROVs, do most underwater work today.",
        board: {
          title: 'Inspection levels (API RP 2SIM)',
          lines: [
            'Level I: above-water survey, every year',
            'Level II: general underwater visual, by ROV',
            'Level III: close visual and tests at chosen joints',
            'Level IV: detailed testing where damage is found',
            'Plus a special survey after a hurricane',
          ],
        },
      },
      { say: "One clever test is flooded member detection. A sound brace is hollow and dry; a cracked one floods. An ultrasonic gauge finds the water from outside." },
      {
        check: {
          ask: 'An ROV inspection finds a brace full of water. What does that most likely mean?',
          replies: ['Normal: braces are filled on purpose', 'A through-thickness crack, likely fatigue', 'Marine growth inside', 'The gauge needs calibration only'],
          right: 1,
          why: 'Jacket braces are built sealed and dry. Water inside means a crack through the wall, often at a welded joint from fatigue. It triggers close inspection.',
        },
      },
      { say: "Corrosion is held off by cathodic protection: aluminum or zinc anodes that corrode instead of the steel. ROVs read its voltage and anode wear." },
      { say: "Now the fatigue question. Thirty years of waves have used up part of each joint’s life. The design fatigue factor still applies to what is left." },
      {
        say: "Here is the arithmetic. Copy it; it is just Miner’s rule split into past and future.",
        board: {
          title: 'Remaining fatigue life',
          lines: [
            'Allowed damage = 1 ÷ DFF',
            'Used so far = damage per year × years served',
            'Remaining years = (allowed − used) ÷ per year',
            'Example: DFF 2, 0.01 per yr, 30 yr: 20 yr left',
          ],
        },
      },
      {
        solve: {
          title: 'Can the joint last 15 more years?',
          prompt: 'A joint gathers 0.008 fatigue damage per year. It has served 30 years. The DFF is 2, so the allowed damage is 0.5. How many more years can it serve?',
          answer: 32.5,
          tolerance: 0.3,
          unit: 'years',
          hints: [
            'Used so far: 0.008 × 30 = 0.24.',
            'Remaining: (0.5 − 0.24) ÷ 0.008.',
          ],
          solution: 'Used = 0.008 × 30 = 0.24. Left = 0.5 − 0.24 = 0.26. Years = 0.26 ÷ 0.008 = 32.5 years. It covers the 15 years asked, with room to spare.',
          after: "This joint passes. The one next to it, at a sharper weld, may not. Every critical joint gets the same sum.",
        },
      },
      { say: "Some joints have been inspected and found sound. Codes let a clean, recent inspection count in their favor, so records matter." },
      { say: "Also recheck the storm loads. Hindcasts and codes may have changed since the platform was designed, and the deck may carry more equipment now." },
      { say: "If it fails, there are real fixes: grout-filled braces, clamps, removing weight, or inspecting a joint more often so a crack is caught early." },
      {
        check: {
          ask: 'Your check shows a critical joint fails its fatigue requirement. The operator wants the report next week to say the platform is fine. What do you do?',
          replies: ['Soften the finding to keep the client', 'Report it plainly, with options to fix it', 'Leave the joint out of the report', 'Wait a year and check again'],
          right: 1,
          why: 'Report it clearly and promptly, with the fixes. Hiding a safety finding breaks engineering ethics and, offshore, can be illegal. Good clients want to know.',
        },
      },
      { say: "In the U.S., offshore oil and gas safety is enforced by BSEE, the Bureau of Safety and Environmental Enforcement. Its rules require these assessments." },
      { pause: "Any questions? Integrity work is steady, careful and important; many offshore engineers spend their whole career in it." },
      {
        note: {
          prompt: "Write the four parts of structural integrity management, and one example of each for this platform.",
          example: 'Data: 30 years of ROV reports. Evaluate: fatigue and storm checks. Strategy: inspect joint B7 every 2 years. Program: next ROV survey in May.',
        },
      },
    ],
    recap: [
      'Aging platforms are managed in a loop: data, evaluate, strategy, program (API RP 2SIM).',
      'Inspection runs from yearly above-water surveys to ROV work and close tests; a flooded brace means a crack.',
      'Remaining fatigue life = (1 ÷ DFF − damage used) ÷ damage per year.',
      'Report failing findings plainly with options; in the U.S., BSEE enforces offshore oil and gas safety.',
    ],
    words: [
      { term: 'jacket', means: 'A welded steel lattice frame standing on the seabed to carry a platform.' },
      { term: 'ROV', means: 'A remotely operated vehicle: an underwater robot run from the surface.' },
      { term: 'flooded member detection', means: 'Finding water inside a sealed brace, a sign of a through crack.' },
      { term: 'cathodic protection', means: 'Anodes or current that make steel the protected side, so it does not corrode.' },
      { term: 'life extension', means: 'Showing a structure is safe to run past its original design life.' },
      { term: 'BSEE', means: 'The U.S. Bureau of Safety and Environmental Enforcement, for offshore energy safety.' },
    ],
    homework: {
      deed: 'Write an inspection plan for one structure you can see',
      how: 'Choose a steel structure you can safely look at from the ground: a footbridge, a dock frame, a sign gantry or a playground frame. Write a one-page plan in the four SIM parts: what data exist, what could go wrong (corrosion, cracks, impact), what to inspect and how often, and what you would record. Add one photo taken from a safe public spot. Do not climb or touch anything.',
      link: 'https://www.bsee.gov',
    },
  },

  // ───────────────────────── 12 ─────────────────────────
  {
    id: 'oce302-12',
    title: 'On the job: a floating wind mooring review',
    minutes: 14,
    goals: [
      'Check mooring line tensions against intact and damaged safety factors',
      'Name the load cases and the tools used for a floating mooring',
      'Write a clear handoff note to the engineer who takes the work next',
    ],
    steps: [
      {
        say: "Last job of the unit. A floating wind turbine off California, in 800 m of water. You review the mooring design before it goes to the certifier.",
        board: {
          title: 'The request: mooring review',
          lines: [
            'Semi-submersible, one 15 MW turbine',
            '3 lines: chain at each end, polyester between',
            'Ask: do the line tensions pass?',
            'Then: hand off to the anchor team',
          ],
        },
      },
      { say: "California’s waters drop off fast, so its lease areas are too deep for fixed foundations. Floating turbines are the only way to use that wind." },
      { say: "In deep water, steel chain all the way down is far too heavy. A taut or semi-taut polyester rope does most of the work." },
      { say: "Chain stays at the two ends: where the line rubs the seabed, and where it meets the hull and must be tensioned." },
      {
        say: "The design is checked in load cases. Copy them; certifiers want each one shown.",
        board: {
          title: 'Mooring load cases',
          lines: [
            'Intact: all lines, extreme storm',
            'Damaged: one line broken, storm continues',
            'Transient: the moment a line breaks',
            'Fatigue: every sea state over the life',
          ],
        },
      },
      { say: "The tensions come from time-domain programs: OrcaFlex is common in industry, and NREL’s free OpenFAST couples the turbine, hull and lines." },
      {
        say: "API RP 2SK uses one safety factor on the line’s minimum breaking load, MBL. DNV uses partial factors instead. Know which one your project follows.",
        board: {
          title: 'Line strength check (API RP 2SK, dynamic)',
          lines: [
            'Safety factor = MBL ÷ maximum tension',
            'Intact case: at least 1.67',
            'One line damaged: at least 1.25',
            'Use the MBL of the weakest part of the line',
          ],
        },
      },
      {
        check: {
          ask: 'A line has MBL 15,000 kN. Its intact storm tension is 8,500 kN. Does it pass the intact check?',
          replies: ['No, it needs 2.0', 'Yes, safety factor 1.76 is above 1.67', 'No, 1.76 is below 1.67', 'It cannot be told'],
          right: 1,
          why: '15,000 ÷ 8,500 = 1.76, above the 1.67 needed for the intact case. It passes, with a little margin.',
        },
      },
      {
        solve: {
          title: 'The damaged case',
          prompt: 'With one line broken, the most loaded remaining line reaches 12,500 kN in the storm. The required safety factor is 1.25. What minimum breaking load does that line need, in kN?',
          answer: 15625,
          tolerance: 10,
          unit: 'kN',
          hints: [
            'Required MBL = maximum tension × safety factor.',
            '12,500 × 1.25.',
          ],
          solution: 'MBL needed = 12,500 × 1.25 = 15,625 kN. The line has 15,000 kN, a safety factor of 1.20, so it fails the damaged check by about 4 percent.',
          after: "It fails by about 4 percent. Not a disaster, but not a pass either. The fix is a stronger line or a stiffer layout.",
        },
      },
      { say: "Options: a bigger rope and chain, a fourth line for redundancy, or changing the line angles. Each changes the anchors, cost and seabed footprint." },
      { say: "Whatever you choose, rerun every load case. A change that fixes one case can break another, often fatigue." },
      { say: "Watch for the weak link. The rope may be strong while a shackle or connector is not. The check is only as good as its weakest part." },
      {
        check: {
          ask: 'Why do codes ask for a damaged case at all?',
          replies: ['Lines never break, so it is only paperwork', 'A line can fail, and the platform must still hold until repair', 'It lowers the cost', 'It checks the turbine’s power'],
          right: 1,
          why: 'Lines have parted on real floating platforms. If one breaks in a storm, the others must keep the platform on station, without a chain reaction, until it is fixed.',
        },
      },
      {
        say: "Now the handoff. The anchor team starts from your note, maybe in another office. Make it complete without you in the room.",
        board: {
          title: 'A good handoff note',
          lines: [
            'What was checked, and against which code',
            'The results: pass and fail, with numbers',
            'What is open, and who decides',
            'Where the files are, and which version',
          ],
        },
      },
      {
        code: {
          title: 'Hand off the mooring review',
          kind: 'write',
          prompt: 'Write a handoff note to the anchor team: what you checked, the intact and damaged results with numbers, what is open, and where the files are.',
          starter: 'Moorings mostly fine. Ask me if anything.',
          tests: [
            { name: 'Between 70 and 160 words', words: [70, 160] },
            { name: 'Names the code', uses: 'API|2SK|DNV', flags: 'i' },
            { name: 'Gives the intact result', uses: 'intact', flags: 'i' },
            { name: 'Gives the damaged result', uses: 'damaged|one line', flags: 'i' },
            { name: 'Has numbers for the safety factors', uses: '1\\.\\d\\d', flags: '' },
            { name: 'Says what is open', uses: 'open|decide|pending|next', flags: 'i' },
          ],
          hints: [
            'Start with scope: three lines, checked to API RP 2SK, dynamic analysis.',
            'Intact 1.76 against 1.67, pass; damaged 1.20 against 1.25, fail. Then what is open and where the files are.',
          ],
          solution: 'To the anchor team:\n\nI checked the three mooring lines to API RP 2SK, dynamic analysis, for the 50-year storm. The intact case passes: the worst line has a safety factor of 1.76 against 1.67 required. The damaged case fails: with one line broken, the worst line reaches 12,500 kN, a factor of 1.20 against 1.25.\n\nOpen: the design lead will decide next week between a larger line (MBL at least 15,625 kN) and a fourth line. Either changes your anchor loads, so please hold the anchor sizing until then.\n\nFiles: the project drive, Moorings folder, model version 3.2, with the tension tables.',
          review: 'Scope and code, the numbers for both cases, a clear open decision with an owner, and where to find the files.',
          after: "Someone could pick that up cold and carry on. That is the test of a handoff.",
        },
      },
      { say: "Notice what the note does not say: no blame, no guesses. Facts, numbers, open items. That keeps a team working well." },
      { pause: "Any questions? That ends the job unit. Next we start your own project, carried through four lessons." },
      {
        explain: {
          ask: "In your own words: what makes a mooring design pass, and what makes a handoff note good?",
          look: ['safety factor', 'MBL', 'intact', 'damaged', 'weakest', 'open', 'files'],
          model: "It passes when every load case, intact and damaged, keeps the weakest part’s MBL above the tension times the code’s factor. A good handoff gives scope, results with numbers, open items and where the files are.",
        },
      },
    ],
    recap: [
      'Floating moorings are checked intact, with one line damaged, in the transient after a break, and for fatigue.',
      'API RP 2SK (dynamic): MBL ÷ maximum tension at least 1.67 intact and 1.25 with one line damaged.',
      'Check the weakest part of the line, connectors included; OrcaFlex and OpenFAST give the tensions.',
      'A handoff note gives scope and code, results with numbers, open decisions and where the files are.',
    ],
    words: [
      { term: 'minimum breaking load', means: 'The least load a line is certified to carry before breaking, MBL.' },
      { term: 'semi-taut mooring', means: 'Lines partly lifted off the seabed, steeper and stiffer than a catenary.' },
      { term: 'damaged case', means: 'A load case with one mooring line broken.' },
      { term: 'redundancy', means: 'Enough spare strength that one failure does not bring down the system.' },
      { term: 'certifier', means: 'An independent body that checks a design against its standard.' },
      { term: 'handoff', means: 'Passing work to another person with what they need to carry on alone.' },
    ],
    homework: {
      deed: 'Write a real handoff note for something you are working on',
      how: 'Pick any task you are in the middle of at work, school or home that someone else might have to finish. Write a handoff note in the four parts from class: what was done and to what standard, results with numbers, what is open and who decides, and where the files or things are. Send it to the person it would go to, or save it dated.',
    },
  },

  // ═══════════════════ UNIT 4 · YOUR PROJECT ═══════════════════

  // ───────────────────────── 13 ─────────────────────────
  {
    id: 'oce302-13',
    title: 'Your project: plan a wave climate report',
    minutes: 13,
    goals: [
      'Choose a real buoy and one clear question about its waves',
      'Plan the numbers you will compute and how you will check them',
      'Write a one-paragraph project plan you could hand to someone',
    ],
    steps: [
      {
        say: "Welcome to Unit 4. For four lessons you carry one real project, start to finish, and keep it. Today you plan it.",
        board: {
          title: 'Unit 4 · Your project',
          lines: [
            '13: plan it',
            '14: do it: a year of real buoy data',
            '15: check it and improve it',
            '16: finish it and show it',
          ],
        },
      },
      { say: "The project: a wave climate report for a real stretch of coast, from a real NDBC buoy, with a real year of data. It costs nothing but time." },
      { say: "You will do it on your own computer, with a free spreadsheet and free public data. Nothing to buy, nothing to install beyond a spreadsheet." },
      { say: "It is the same work a metocean engineer does at the start of every coastal or offshore job, on a smaller scale. That is what makes it worth showing." },
      {
        say: "Choose the buoy with care. Copy these tests; a bad choice now spoils the whole project.",
        board: {
          title: 'Choosing your buoy',
          lines: [
            'It measures waves: WVHT and DPD are filled in',
            'It has a full recent year in the historical data',
            'Near a coast you know or care about',
            'Note its depth and distance from shore',
          ],
        },
      },
      {
        say: "Next, one question your report will answer. A good one names a place, a use and a number.",
        board: {
          title: 'Pick one question',
          lines: [
            'How big are the waves, month by month?',
            'How much wave power passes, and when?',
            'What wave should a pier there be checked for?',
            'Keep it to one; the rest are side results',
          ],
        },
      },
      {
        check: {
          ask: 'Which is the best project question?',
          replies: ['Are waves interesting?', 'How do waves at buoy 44025 vary by month, and how big was the year’s worst storm?', 'Everything about the ocean', 'Will the next storm be bad?'],
          right: 1,
          why: 'It names the buoy, says what to compute, and can be answered with a year of data. The others are too vague or cannot be answered from a record.',
        },
      },
      {
        say: "Then the list of numbers. You know every formula already from Units 1 and 2. Copy the core set.",
        board: {
          title: 'The numbers to compute',
          lines: [
            'Monthly mean Hs, and the year’s largest Hs',
            'Hs exceeded 1% of the time (the 99th percentile)',
            'Mean wave power  P ≈ 0.49 Hs² (0.9 Tp)',
            'Hmax in the worst storm; one design check',
          ],
        },
      },
      { say: "First a size check. Most buoys report hourly, so a full year is about 8,760 rows. Some report more often; check yours." },
      {
        solve: {
          title: 'How complete is the record?',
          prompt: 'A buoy reports hourly. In a 365-day year you find 8,103 rows with a valid wave height. What percent of the year has valid wave data?',
          answer: 92.5,
          tolerance: 0.2,
          unit: '%',
          hints: [
            'A full year has 365 × 24 = 8,760 hours.',
            '8,103 ÷ 8,760, times 100.',
          ],
          solution: 'Expected rows = 365 × 24 = 8,760. Valid share = 8,103 ÷ 8,760 = 0.925, or 92.5 percent.',
          after: "About 92 percent. Good enough, but note the gaps: if they fall in winter, your storm numbers may be low.",
        },
      },
      { say: "Plan your checks now, not later. Write down what you will compare your results with: NDBC’s own climate plots, a second year, your Unit 2 checklist." },
      {
        check: {
          ask: 'Why plan the checks before you have any results?',
          replies: ['It saves typing later', 'So you cannot quietly pick only the checks your answer passes', 'Checks are not needed for a student project', 'NDBC requires it'],
          right: 1,
          why: 'Deciding the checks first keeps you honest. It is the same reason scientists register plans: the test is fixed before the answer is known.',
        },
      },
      { say: "Write the plan down before you start. It takes ten minutes, and it saves you from a weekend of numbers that answer nothing." },
      { say: "Keep it small. One buoy, one year, one question, one design check. A small report finished well beats a grand one never done." },
      {
        code: {
          title: 'Your project plan',
          kind: 'write',
          prompt: 'Write a project plan in three to six sentences: the buoy and why, your one question, the numbers you will compute, and how you will check them.',
          starter: 'I will look at some waves.',
          tests: [
            { name: 'Between 50 and 130 words', words: [50, 130] },
            { name: 'Three to six sentences', sentences: [3, 6] },
            { name: 'Names a buoy or station', uses: 'buoy|station', flags: 'i' },
            { name: 'Names significant wave height', uses: 'Hs|significant wave height', flags: 'i' },
            { name: 'Says how you will check', uses: 'check|compare', flags: 'i' },
          ],
          hints: [
            'Start with the buoy: number, place, depth, and why you chose it.',
            'Then the question, the list from the board, and one or two checks you will run.',
          ],
          solution: 'I will use NDBC station 44025, south of Long Island in about 40 m of water, because I grew up near that shore. My question is how wave height and power vary by month, and how big the worst storm of 2024 was. I will compute monthly mean Hs, the largest Hs, the 99th percentile Hs, mean wave power and Hmax in the worst storm. I will check my results against the NDBC climate plots for the station and with my Unit 2 checklist.',
          review: 'A named buoy with a reason, one answerable question, the list of numbers, and planned checks.',
          after: "That is a real plan. Anyone could read it and know what you are doing and why.",
        },
      },
      { pause: "Any questions? Choose the buoy carefully tonight; everything else follows from it." },
      {
        note: {
          prompt: "Write your buoy number, its depth and your one question, so they are in your notebook for the next three lessons.",
          example: 'Station 46026, off San Francisco, about 50 m deep. How big is the swell each month, and what was the year’s biggest storm?',
        },
      },
      { say: "Next lesson you download the year and do the work. Bring your plan." },
    ],
    recap: [
      'Your project is a wave climate report from a real NDBC buoy and a real year of data.',
      'Choose a buoy that measures waves and has a full recent year; ask one question with a place and a number.',
      'Compute monthly and maximum Hs, the 99th percentile, mean power, the storm’s Hmax and one design check.',
      'Plan your checks before you see results, and keep the project small enough to finish.',
    ],
    words: [
      { term: 'wave climate', means: 'The long-run pattern of waves at a place: typical, seasonal and extreme.' },
      { term: 'percentile', means: 'The value below which a given share of the data falls; the 99th is passed 1% of the time.' },
      { term: 'data completeness', means: 'The share of expected records that are present and valid.' },
      { term: 'project plan', means: 'A short written statement of the question, the method and the checks.' },
    ],
    homework: {
      deed: 'Choose your buoy and write your project plan',
      how: 'On ndbc.noaa.gov, use the map to find a buoy that reports wave height. Open its station page and the historical data link and make sure a full recent year of standard meteorological data is there. Write your project plan: buoy, depth, why, your question, the numbers you will compute, and your checks. Save it as a document; it is page one of your report.',
      link: 'https://www.ndbc.noaa.gov/historical_data.shtml',
    },
  },

  // ───────────────────────── 14 ─────────────────────────
  {
    id: 'oce302-14',
    title: 'Your project: work a year of buoy data',
    minutes: 14,
    goals: [
      'Load an NDBC yearly file into a spreadsheet and clean it',
      'Compute monthly statistics, percentiles and wave power correctly',
      'Find the year’s worst storm and its largest likely wave',
    ],
    steps: [
      {
        say: "Today you do the work. By the end you should have a spreadsheet with a full year cleaned and your core numbers computed.",
        board: {
          title: 'Doing it: the order of work',
          lines: [
            'Download the yearly standard met file',
            'Import it: space-separated, two header rows',
            'Clean: blank out 99.00 and 99.0',
            'Compute: by month, then the year, then storms',
          ],
        },
      },
      { say: "On the station’s historical page, download the standard meteorological file for your year. It may come compressed as .gz; most computers open it." },
      { say: "Open it in a free spreadsheet: Google Sheets, LibreOffice Calc or Excel. Import it as text with spaces as the separator, and merge repeated spaces." },
      {
        say: "The first two rows are headers: names, then units. Here are the columns you need. The rest, wind and pressure, you can keep for later.",
        board: {
          title: 'The columns you need',
          lines: [
            '#YY  MM  DD  hh  mm: the time, in UTC',
            'WVHT: significant wave height, m',
            'DPD: dominant (peak) period, s',
            'APD: average period, s     MWD: wave direction',
          ],
        },
      },
      {
        check: {
          ask: 'Your monthly mean Hs for January comes out at 14.3 m off a calm coast. What most likely happened?',
          replies: ['A huge storm', '99.00 missing values were averaged in', 'The buoy moved', 'January is always rough'],
          right: 1,
          why: 'A few 99.00 entries pull the mean far up. Blank them out, or average only values below 90, and the mean drops to a sensible meter or two.',
        },
      },
      {
        say: "Spreadsheet functions do the rest. These work in all three programs. Copy them; change the ranges to your sheet.",
        board: {
          title: 'Useful formulas',
          lines: [
            '=AVERAGEIFS(I:I, B:B, 1, I:I, "<90")   January Hs',
            '=MAXIFS(I:I, I:I, "<90")   largest Hs',
            '=PERCENTILE.INC(range, 0.99)   on clean values',
            '=0.49*I3^2*0.9*J3   power, one row',
          ],
        },
      },
      { say: "Save a copy of the raw file before you change anything. If a cleaning step goes wrong, you can start again from the original." },
      { say: "In NDBC's layout B is the month, I is WVHT and J is DPD. If you deleted or moved a column, yours differ; check before you trust a result." },
      { say: "One trap matters. Compute power row by row, then average the powers. Do not put the mean Hs into the power formula; that answers a different question." },
      {
        solve: {
          title: 'Mean of the power, not power of the mean',
          prompt: 'Two hours of record: Hs = 1.0 m and Hs = 3.0 m, both with Tp = 8 s, so Te = 7.2 s. Using P = 0.49 Hs² Te for each hour, what is the true mean power, in kW/m?',
          answer: 17.64,
          tolerance: 0.1,
          unit: 'kW/m',
          hints: [
            'Hour one: 0.49 × 1 × 7.2 = 3.53. Hour two: 0.49 × 9 × 7.2.',
            'Hour two is 31.75. Average the two.',
          ],
          solution: 'P1 = 0.49 × 1² × 7.2 = 3.53 kW/m. P2 = 0.49 × 3² × 7.2 = 31.75 kW/m. Mean = (3.53 + 31.75) ÷ 2 = 17.64 kW/m. Using the mean Hs of 2 m would give 14.1, 20 percent low.',
          after: "17.6, not 14.1. Because power goes with Hs squared, the rough hours count for more than their share.",
        },
      },
      {
        say: "Now find the worst storm. Sort by Hs, or scan a chart, and find the peak. Then count how long Hs stayed near it, within about ten percent.",
        board: {
          title: 'The worst storm',
          lines: [
            'Peak Hs and its date, period and direction',
            'Hours with Hs within ~10% of the peak: duration',
            'N = duration in seconds ÷ APD',
            'Hmax ≈ Hs √(ln N ÷ 2)',
          ],
        },
      },
      {
        check: {
          ask: 'The storm’s peak Hs was 6.0 m, and it lasted 3 hours near that level with APD 9 s. About how many waves is that?',
          replies: ['About 20', 'About 1,200', 'About 10,800', 'About 330'],
          right: 1,
          why: 'Three hours is 10,800 seconds, and 10,800 ÷ 9 = 1,200 waves. That gives a factor of about 1.88, so Hmax ≈ 11.3 m.',
        },
      },
      { say: "Last, one design check, your choice: shoal the storm wave to a beach you know, or put it on a 0.6 m pier pile with Morison or the ASCE formula." },
      { say: "Keep a tab in the sheet called notes. Write each choice there as you make it: which year, what you dropped, which formula." },
      { say: "You will need that notes tab next lesson, when you check the work. A choice you cannot remember is a choice you cannot defend." },
      { pause: "Any questions? If a number looks odd, do not fix it yet; mark it. Checking is the next lesson’s job." },
      {
        explain: {
          ask: "In your own words: why must you average the hourly powers rather than put the average Hs into the power formula?",
          look: ['squared', 'average', 'rough hours', 'mean', 'nonlinear', 'underestimate'],
          model: "Power grows with Hs squared, so a rough hour carries far more than a calm one. Averaging Hs first flattens those rough hours and underestimates the true mean power.",
        },
      },
    ],
    recap: [
      'Import the yearly NDBC file as space-separated text; the first two rows are names and units.',
      'WVHT, DPD and APD are Hs, peak period and mean period; blank out 99.00 and 99.0 before any statistics.',
      'Compute power hour by hour, then average; the power of the mean Hs is too low.',
      'For the worst storm, N = duration ÷ APD and Hmax ≈ Hs √(ln N ÷ 2); keep a notes tab of every choice.',
    ],
    words: [
      { term: 'standard meteorological file', means: 'NDBC’s yearly text file of hourly wind, wave and weather data.' },
      { term: 'UTC', means: 'Coordinated Universal Time, the clock all NDBC records use.' },
      { term: 'data cleaning', means: 'Finding and removing missing or bad values before analysis.' },
      { term: 'storm duration', means: 'How long the sea stayed near its peak, used to count waves.' },
    ],
    homework: {
      deed: 'Download a year of buoy data and compute your core numbers',
      how: 'Download your buoy’s standard meteorological file for one full year from the NDBC historical data page. Import it into a spreadsheet, blank out the 99 values, and compute: mean Hs for each month, the year’s largest Hs, the 99th percentile Hs, mean power (row by row), and Hmax for the worst storm. Add a notes tab listing every choice. Save the file.',
      link: 'https://www.ndbc.noaa.gov/historical_data.shtml',
    },
  },

  // ───────────────────────── 15 ─────────────────────────
  {
    id: 'oce302-15',
    title: 'Your project: check it and make it better',
    minutes: 13,
    goals: [
      'Check your results against an independent source and against physics',
      'Scale your storm into the wave tank and test your Hmax estimate',
      'Make one real improvement and say what remains uncertain',
    ],
    steps: [
      {
        say: "Today you check your project and improve it. Every professional report goes through this, often by a second engineer.",
        board: {
          title: 'Checking the project',
          lines: [
            'Counts: how many hours, how many gaps, where?',
            'Sense: seasons, storms, wind and waves agree?',
            'Source: compare with NDBC’s own climate plots',
            'Model: a scaled storm in the wave tank',
          ],
        },
      },
      {
        say: "Run the checks in the order you planned them last time. Here they are again, with what each one can catch.",
        board: {
          title: 'What each check catches',
          lines: [
            'Counts: a missing winter hides the storms',
            'Sense: a lone spike, a unit slip, a bad column',
            'Source: a whole method gone wrong',
            'Tank: a wrong Hmax factor or wave count',
          ],
        },
      },
      { say: "Start with counts. How many valid hours did you keep? If a whole winter month is missing, your largest storm may be missing too. Say so." },
      { say: "Then sense. Off most U.S. coasts winter is roughest, though hurricanes can top it in late summer and fall. Does your pattern fit your coast?" },
      { say: "Check that big Hs comes with strong wind, or with a long period if it is swell from far away. A big wave on a calm, short-period day is suspect." },
      {
        check: {
          ask: 'Your buoy shows Hs = 7 m for a single hour, with 2 m hours on either side and light wind. What should you do?',
          replies: ['Report it as the storm of the year', 'Flag it as a likely bad reading and check it before using it', 'Delete the whole month', 'Double it to be safe'],
          right: 1,
          why: 'Real storms build and fade over hours. A lone spike with calm wind is likely an error. Flag it, look at nearby hours and other buoys, and say what you decided.',
        },
      },
      {
        say: "Next, an independent source. NDBC posts climate summary plots for many stations. Your monthly means should sit close to their long-run values.",
        board: {
          title: 'Compare, then explain',
          lines: [
            'Your monthly mean Hs vs NDBC’s long-run plot',
            'One year can differ: an El Niño, a quiet winter',
            'A gap of 10–20%: plausible, say why',
            'A factor of two: look for an error first',
          ],
        },
      },
      { say: "If your numbers differ from NDBC’s by a factor of two, check the column letters first. Reading DPD as WVHT is a common slip." },
      { say: "Now we test your storm in the tank. Models of waves are scaled by Froude’s rule: lengths shrink by the scale, times by its square root." },
      {
        say: "Copy the rule. It is how every wave basin in the world turns a real sea into a model one.",
        board: {
          title: 'Froude scaling, scale 1 : λ',
          lines: [
            'Lengths and heights: ÷ λ',
            'Times and periods: ÷ √λ',
            'λ = 50:  Hs 4.0 m → 80 mm',
            'Tp 11 s → 11 ÷ 7.07 = 1.56 s',
          ],
        },
      },
      {
        solve: {
          title: 'Scale your storm period',
          prompt: 'Your storm had a peak period Tp = 12 s. The tank runs at a scale of 1 : 64. Using Froude scaling, times divide by √64. What is the model period, in seconds?',
          answer: 1.5,
          tolerance: 0.01,
          unit: 's',
          hints: [
            '√64 = 8.',
            '12 ÷ 8.',
          ],
          solution: '√64 = 8, so the model period = 12 ÷ 8 = 1.5 s. A 6 m Hs would become 6 ÷ 64 = 94 mm.',
          after: "1.5 seconds. The tank can run that, and the waves it makes behave like your storm at a small size.",
        },
      },
      {
        lab: {
          title: 'Your storm, scaled into the tank',
          at: 2,
          intro: "Come to the wave tank. Dana has your storm loaded at 1 : 64: Hs 94 mm, Tp 1.5 s, a random sea for the scaled 3 hours, about 22 minutes.",
          steps: [
            { do: 'Run the scaled storm', see: 'The trace looks like a real storm record: groups of waves building and fading. After 22 minutes the gauge has counted about 1,200 waves.' },
            { do: 'Read the largest wave on the trace', see: 'The tallest wave is 172 mm, trough to crest.' },
            { do: 'Compare with your estimate', ask: 'You predicted Hmax ≈ 1.88 × 94 mm. How does 172 mm compare?', replies: ['About 3% below the estimate', 'About twice the estimate', 'About half the estimate'], right: 0, why: '1.88 × 94 = 177 mm, and 172 is about 3 percent less. One run is one draw; repeat runs scatter around the estimate.' },
            { do: 'Run it twice more with new random seeds', see: 'The largest waves are 181 mm and 169 mm. The three runs scatter around 177 mm, a few percent each way.' },
          ],
          record: 'Write your three tank Hmax values, scaled back to full size, beside your spreadsheet estimate.',
          after: "Your estimate holds, and now you know its scatter. That sentence goes in your report.",
        },
      },
      { say: "That scatter is real. Even a perfect model of the sea gives a different tallest wave each run, because the sea is random." },
      { say: "Now improve one thing. Add a chart of Hs through the year, or a second year to compare, or a sensitivity case. One real improvement, done well." },
      {
        check: {
          ask: 'Which sentence about your one-year results is the honest one for the report?',
          replies: ['These are the design values for this coast', 'One year shows the pattern but cannot give a 50-year extreme', 'One year is useless', 'The buoy is always right'],
          right: 1,
          why: 'A year shows the seasons and typical seas well, but extremes need decades. Saying what your data can and cannot show is part of a good report.',
        },
      },
      { say: "Write the limits in plain words: one year, a few gaps, a buoy some kilometers offshore. Readers trust a report that admits them." },
      { pause: "Any questions? A checked result with its limits stated is worth far more than a bigger unchecked one." },
      {
        note: {
          prompt: "List what you checked, what you changed because of it, and the one biggest uncertainty left in your project.",
          example: 'Checked counts, wind agreement and the NDBC plot. Flagged a spike on March 3. Biggest uncertainty: only one year of data.',
        },
      },
    ],
    recap: [
      'Check counts and gaps, physical sense (seasons, wind, period) and an independent source such as NDBC climate plots.',
      'Flag lone spikes; real storms build and fade over hours.',
      'Froude scaling divides lengths by λ and times by √λ; a tank storm tests your Hmax and shows its scatter.',
      'Make one real improvement, and state plainly what one year of data cannot tell you.',
    ],
    words: [
      { term: 'Froude scaling', means: 'Scaling wave models so lengths shrink by λ and times by √λ.' },
      { term: 'independent check', means: 'Comparing with a source or method that did not produce your result.' },
      { term: 'outlier', means: 'A value far from its neighbors that may be an error and must be checked.' },
      { term: 'sensitivity case', means: 'A rerun with one input changed to see how much the result moves.' },
    ],
    homework: {
      deed: 'Check your buoy results and make one improvement',
      how: 'Run your Unit 2 checklist on your spreadsheet. Count valid hours and gaps by month. Compare your monthly mean Hs with the NDBC climate summary for your station, if it has one, or with another year. Flag any lone spikes. Then make one improvement: a chart of Hs through the year, a second year, or a sensitivity case. Write what you checked and changed in your notes tab.',
      link: 'https://www.ndbc.noaa.gov',
    },
  },

  // ───────────────────────── 16 ─────────────────────────
  {
    id: 'oce302-16',
    title: 'Your project: finish, show it and what comes next',
    minutes: 13,
    goals: [
      'Assemble a short wave climate report a professional would respect',
      'Describe the project in a résumé line and a one-minute interview answer',
      'Choose what to learn next in ocean engineering',
    ],
    steps: [
      {
        say: "Last lesson. Today you finish the report, learn to talk about it, and look at where this field can take you.",
        board: {
          title: 'Finishing the project',
          lines: [
            'A two-page report with one strong chart',
            'A résumé line with a number in it',
            'A one-minute answer for an interview',
            'What to learn next',
          ],
        },
      },
      {
        say: "Reports in this field have a familiar shape. Copy it; a reader should find any answer in seconds.",
        board: {
          title: 'The report',
          lines: [
            'Summary: the question and the answer, first',
            'Data: buoy, depth, year, completeness',
            'Method: formulas and checks, briefly',
            'Results: a table and a chart of Hs by month',
            'Limits and next steps',
          ],
        },
      },
      {
        check: {
          ask: 'Where should the answer to your project question first appear in the report?',
          replies: ['At the end, after the method', 'In the first lines of the summary', 'In an appendix', 'Only in the chart'],
          right: 1,
          why: 'Readers in industry read the summary and often stop. Put the answer, with its key number, in the first lines, and let the rest support it.',
        },
      },
      { say: "Put the answer on page one, in the first three lines. Busy readers stop there, and that is fine if the answer is there." },
      { say: "One chart is enough if it is good: Hs through the year with the storm marked, axes labeled with units, the source written under it." },
      {
        say: "Add a striking number. The year’s wave energy per meter of coast is easy to find from your mean power, and people remember it.",
        board: {
          title: 'Energy in a year',
          lines: [
            'Energy = mean power × hours in the year',
            '15 kW/m × 8,760 h = 131,400 kWh',
            '= about 131 MWh per meter of coast',
            'A U.S. home uses roughly 10 to 11 MWh a year',
          ],
        },
      },
      {
        solve: {
          title: 'Your coast’s yearly wave energy',
          prompt: 'A buoy’s mean wave power over a year is 22 kW per meter of crest. How much energy passes each meter of crest in a 365-day year, in MWh? Use 8,760 hours.',
          answer: 192.72,
          tolerance: 1,
          unit: 'MWh',
          hints: [
            'Energy = 22 kW × 8,760 h, in kWh.',
            '192,720 kWh. Divide by 1,000 for MWh.',
          ],
          solution: '22 × 8,760 = 192,720 kWh per meter = 192.7 MWh per meter of crest per year. Only a fraction of it could ever be captured.',
          after: "About 190 MWh past each meter. Say plainly in the report that it is the resource, not what a machine would catch.",
        },
      },
      { say: "Now show it. Send the report to someone: a teacher, a friend in engineering, a local surf or sailing club. Ask one question: what was unclear?" },
      {
        check: {
          ask: 'Which résumé line is strongest?',
          replies: ['Looked at ocean data', 'Analyzed 8,100 hourly NOAA buoy records to report wave climate and a 6 m storm', 'Passionate about waves', 'Used a spreadsheet'],
          right: 1,
          why: 'It says what you did, with what real data, at what size, and what came out. A specific line with a number is believable and invites a question.',
        },
      },
      {
        say: "In an interview, tell it as a short story: the question, what you did, what you found, what you checked, and what you would do next.",
        board: {
          title: 'The one-minute answer',
          lines: [
            'The question, in one sentence',
            'The data and the method',
            'The answer, with one number',
            'The check, and what you would do next',
          ],
        },
      },
      {
        code: {
          title: 'Your résumé line and summary',
          kind: 'write',
          prompt: 'Write one résumé line for your project, then a short paragraph you could say in an interview: question, data, result with a number, check, and next step.',
          starter: 'I did a project about waves.',
          tests: [
            { name: 'Between 60 and 150 words', words: [60, 150] },
            { name: 'Two paragraphs: the line and the answer', paragraphs: [2, 2] },
            { name: 'Names the data source', uses: 'NOAA|NDBC|buoy', flags: 'i' },
            { name: 'Has at least two numbers', count: '\\d', min: 2 },
            { name: 'Mentions a check', uses: 'check|compar|verif', flags: 'i' },
          ],
          hints: [
            'Line: start with a verb, name the data and its size, and give the result.',
            'Paragraph: question, data and method, result with a number, how you checked it, what next.',
          ],
          solution: 'Analyzed a year of NOAA NDBC buoy data (8,100 hourly records) to map monthly wave climate and a 6.2 m storm off Long Island.\n\nI wanted to know how waves off the Long Island shore change through the year. I cleaned a year of hourly data from buoy 44025 in a spreadsheet and computed monthly wave height, wave power and the worst storm, which peaked at 6.2 m. I checked my monthly means against NOAA’s long-run plots and tested the storm’s largest wave in a scaled tank run. Next I would add twenty years of hindcast data to estimate true extremes.',
          review: 'A concrete résumé line with real data and a number, and a short spoken story with question, method, result, check and next step.',
          after: "That is a project you can talk about with confidence, because you really did it.",
        },
      },
      { say: "What next? OCE 303 takes you into hull resistance, propellers and ship motion." },
      { say: "Learn a little Python with the pandas library. It would let you work twenty years of buoy data as easily as one." },
      { say: "In the U.S., engineers start toward a license with the FE exam, Fundamentals of Engineering, often taken near graduation." },
      { say: "The PE license comes after about four years of supervised work and a second exam. Rules vary, so check your state’s licensing board." },
      { say: "And the jobs: offshore wind, ports, coastal resilience, energy and naval work. All of them need people who can turn a buoy record into a safe design." },
      { pause: "Any questions? You have finished OCE 302. Be proud of the project; it is real work on a real coast." },
      {
        explain: {
          ask: "In your own words: what did your project show, how do you know it is right, and what would you do next?",
          look: ['buoy', 'Hs', 'month', 'storm', 'check', 'next'],
          model: "It showed how wave height and power at my buoy change by month and how big the worst storm was. I know it is sound because I cleaned the data and checked it against NOAA’s plots and a tank run. Next I would add decades of data.",
        },
      },
    ],
    recap: [
      'A good report puts the question and answer first, then data, method, results with one chart, and limits.',
      'Yearly energy per meter = mean power × 8,760 hours; call it a resource, not captured power.',
      'A résumé line names the data, its size and the result; an interview answer adds the check and the next step.',
      'Next: OCE 303, Python for data, and in the U.S. the FE exam on the road to a PE license.',
    ],
    words: [
      { term: 'executive summary', means: 'The opening lines of a report that give the question and the answer.' },
      { term: 'FE exam', means: 'The U.S. Fundamentals of Engineering exam, the first step toward a PE license.' },
      { term: 'wave energy resource', means: 'The energy waves carry past a place, before any machine captures it.' },
      { term: 'portfolio', means: 'A collection of finished work you can show to employers.' },
    ],
    homework: {
      deed: 'Finish your wave climate report and send it to someone',
      how: 'Assemble a two-page report: summary first, then data, method, results with a labeled chart of Hs by month, and limits. Add your résumé line and interview paragraph at the end. Save it as a PDF, send it to one person (a teacher, a friend, a club) asking what was unclear, and add it to your portfolio or a résumé draft.',
      link: 'https://ncees.org/exams/fe-exam/',
    },
  },
];

export const EXAM = [
  {
    ask: 'A swell with a period of 12 seconds travels in deep water. Using L ≈ 1.56 T², about how long is it?',
    replies: ['About 225 m', 'About 19 m', 'About 150 m', 'About 2,250 m'],
    right: 0,
    why: 'L ≈ 1.56 × 12² = 1.56 × 144 = 225 m. The period is squared, so longer swells are much longer, not just a bit.',
  },
  {
    ask: 'A moored platform has total mass (with added mass) 8×10⁶ kg and a mooring stiffness of 2×10⁴ N/m. What is its natural period, T = 2π √(m ÷ k)?',
    replies: ['About 40 s', 'About 126 s', 'About 6 s', 'About 800 s'],
    right: 1,
    why: 'm ÷ k = 8×10⁶ ÷ 2×10⁴ = 400, whose square root is 20. T = 2π × 20 = 126 s, far longer than the wave periods.',
  },
  {
    ask: 'For regular deep-water waves, power per meter of crest goes as H² T. A wave’s height doubles and its period stays the same. What happens to the power?',
    replies: ['It doubles', 'It rises 8 times', 'It rises 4 times', 'It stays the same'],
    right: 2,
    why: 'Power depends on the height squared, and 2² = 4. Height is the strong lever: small increases in wave height cost a lot of energy.',
  },
  {
    ask: 'A wave spectrum has an area m0 = 0.36 m². What is the significant wave height Hm0 ≈ 4√m0?',
    replies: ['0.6 m', '1.2 m', '1.44 m', '2.4 m'],
    right: 3,
    why: 'Hm0 = 4 × √0.36 = 4 × 0.6 = 2.4 m. The factor four is part of the definition; the square root alone is the standard deviation of the surface.',
  },
  {
    ask: 'A storm has Hs = 4.0 m and about 1,000 waves. Using Hmax ≈ Hs √(ln N ÷ 2) with ln 1,000 = 6.908, what is the largest wave?',
    replies: ['About 7.4 m', 'About 4.0 m', 'About 5.6 m', 'About 12 m'],
    right: 0,
    why: 'Hmax ≈ 4.0 × √3.454 = 4.0 × 1.859 = 7.4 m. The largest wave in a storm is far above Hs.',
  },
  {
    ask: 'A platform is designed for a 100-year storm and will stand for 10 years. About what is the chance it meets or passes that storm in its life?',
    replies: ['Almost none: under 1 percent', 'About 10 percent', 'About 50 percent', 'None: it is a 100-year storm'],
    right: 1,
    why: 'Each year has a 1 percent chance. Over 10 years it is 1 − 0.99¹⁰ = 9.6 percent, near 10. A return period is a yearly chance, not a schedule.',
  },
  {
    ask: 'Water speed 1.5 m/s, wave period 10 s, pile diameter 5 m. What is KC = u T ÷ D, and which force term dominates?',
    replies: ['KC = 75, drag', 'KC = 0.33, drag', 'KC = 3, inertia', 'KC = 3, drag'],
    right: 2,
    why: 'KC = 1.5 × 10 ÷ 5 = 3. A KC of about 3 or less means inertia dominates, because the water barely travels past the wide pile each cycle.',
  },
  {
    ask: 'A pile’s diameter triples in the same waves. In the Morison equation, how do the drag and inertia forces per meter change?',
    replies: ['Drag ×3, inertia ×3', 'Drag ×9, inertia ×3', 'Drag ×3, inertia ×6', 'Drag ×3, inertia ×9'],
    right: 3,
    why: 'Drag has D to the first power and inertia has D squared. Tripling D triples drag and multiplies inertia by 9.',
  },
  {
    ask: 'A catenary line has horizontal pull T_H = 400 kN, submerged weight 2 kN/m, and hangs through 150 m of water. What is the tension at the fairlead?',
    replies: ['700 kN', '400 kN', '300 kN', '850 kN'],
    right: 0,
    why: 'T = T_H + w h = 400 + 2 × 150 = 700 kN. The hanging chain adds its weight to the horizontal pull.',
  },
  {
    ask: 'A weld follows N × S³ = constant. The stress range on it is cut in half. By what factor does its fatigue life change?',
    replies: ['Doubles', 'Rises 4 times', 'Rises 8 times', 'Rises 3 times'],
    right: 2,
    why: 'Life goes as S⁻³, so halving S multiplies life by 2³ = 8. This sensitivity is why reducing stress ranges at welds pays off enormously.',
  },
  {
    ask: 'A storm raises the water at a shallow pier to 5.0 m deep. Using H_b ≈ 0.78 d, about what is the largest wave that can reach the pier unbroken?',
    replies: ['About 2.5 m', 'About 3.9 m', 'About 5.0 m', 'About 6.4 m'],
    right: 1,
    why: '0.78 × 5.0 = 3.9 m. In shallow water the depth, surge and tide included, caps the wave; a higher storm level lets a bigger wave in.',
  },
  {
    ask: 'Under a crest the wave moves water at 1.6 m/s past a pile, and a tidal current adds 0.4 m/s the same way. By about what factor does drag rise over the wave alone?',
    replies: ['1.06 times', '1.25 times', '2.0 times', '1.56 times'],
    right: 3,
    why: 'Add the velocities first, then square: (1.6 + 0.4)² ÷ 1.6² = 4.0 ÷ 2.56 = 1.56. Adding squares instead would give only 1.06, badly low.',
  },
  {
    ask: 'An NDBC buoy file shows 99.00 in the WVHT column for one hour. What does it mean?',
    replies: ['No valid reading: leave it out', 'A 99 m wave', 'The buoy’s calibration value', 'The sea was perfectly calm'],
    right: 0,
    why: 'NDBC writes 99.00 for a missing wave height. Averaged in, it wrecks the means and maxima; it must be removed before any statistics.',
  },
  {
    ask: 'A steel chain weighs 4.0 kN/m in air. Steel is about 7,850 kg/m³ and seawater 1,025 kg/m³. About what does it weigh per meter in seawater?',
    replies: ['4.0 kN/m', '0.52 kN/m', '3.48 kN/m', '4.52 kN/m'],
    right: 2,
    why: 'Submerged weight = 4.0 × (1 − 1,025 ÷ 7,850) = 4.0 × 0.87 = 3.48 kN/m. Catenary tension and stiffness need the weight in water.',
  },
  {
    ask: 'You want the mean wave power over a year of hourly buoy data. Which method is right?',
    replies: ['Put the year’s mean Hs into P ≈ 0.49 Hs² Te', 'Compute the power for each hour, then average the powers', 'Use the year’s largest Hs', 'Use the median Hs and the median period'],
    right: 1,
    why: 'Power goes with Hs squared, so rough hours count for more than their share. The power of the mean Hs comes out low, often by 20 percent or more.',
  },
  {
    ask: 'A Gumbel fit to annual maximum Hs gives μ = 5.0 m and β = 0.6 m. For R = 50 years the bracket −ln(−ln(1 − 1/R)) is 3.90. What is the 50-year Hs?',
    replies: ['About 5.6 m', 'About 8.9 m', 'About 3.0 m', 'About 7.3 m'],
    right: 3,
    why: 'Hs_50 = μ + β × 3.90 = 5.0 + 0.6 × 3.90 = 5.0 + 2.34 = 7.34 m. A report should also show how other fits change it.',
  },
  {
    ask: 'A pier pile sees depth-limited breaking waves. Sea level rise and surge raise the storm depth from 3.0 m to 4.0 m. By about what factor does the ASCE 7 breaking load F = ½ γw C_D D H_b² grow?',
    replies: ['About 1.8 times', 'About 1.33 times', 'About 2.4 times', 'It does not change'],
    right: 0,
    why: 'H_b goes with depth, so it rises by 4 ÷ 3, and the load goes with H_b²: (4 ÷ 3)² = 1.78. A meter more water nearly doubles the load.',
  },
  {
    ask: 'A mooring line has MBL 20,000 kN. With one line broken it reaches 17,000 kN in the storm. API RP 2SK asks for 1.25 in that case. Does it pass?',
    replies: ['Yes, 1.18 is close enough', 'Yes, the intact case is what counts', 'No, its factor is 1.18, below 1.25', 'No, it needs 1.67 in this case'],
    right: 2,
    why: '20,000 ÷ 17,000 = 1.18, short of the 1.25 needed with one line damaged. It needs an MBL of at least 21,250 kN, or a changed layout.',
  },
  {
    ask: 'A platform joint gathers 0.005 fatigue damage a year and has served 20 years. With DFF 3, the allowed damage is 1/3. About how many more years can it serve?',
    replies: ['About 180 years', 'About 47 years', 'About 67 years', 'About 13 years'],
    right: 1,
    why: 'Used = 0.005 × 20 = 0.10. Left = 0.333 − 0.10 = 0.233. Years = 0.233 ÷ 0.005 = 46.7, about 47.',
  },
  {
    ask: 'A storm with peak period 10 s is modeled in a wave tank at a scale of 1 : 25 by Froude’s rule. What is the model period?',
    replies: ['0.4 s', '10 s', '5 s', '2 s'],
    right: 3,
    why: 'Froude scaling divides times by √λ = √25 = 5, so 10 ÷ 5 = 2 s. Lengths and heights divide by 25.',
  },
];
