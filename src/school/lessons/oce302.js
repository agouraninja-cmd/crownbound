// OCE 302 — Ocean Waves & Offshore Structures. Professor Yusuf Tarhan, the Wing
// & Wave Room, in the Survey Hall. Four lessons and the final test; the shape is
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
];
