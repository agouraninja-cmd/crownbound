// PETE 303 — Reservoir & Production Engineering. Professor Odalys Quintanar, the
// Bedrock Lab (the Survey Hall). Darcy's law and flow in porous rock, drive
// mechanisms and reserves, well tests and decline curves, and artificial lift,
// recovery and field economics. Oilfield units throughout (md, ft, psi, cp,
// bbl), the way a reservoir engineer works. Its stations: 0 the demonstration
// table, 1 the core samples (Luz: a core flood), 2 the drill model (Wendell:
// a column of mud made lighter with gas). The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'pete303-1',
    title: "Darcy's law and flow in porous rock",
    minutes: 13,
    goals: [
      "Use Darcy's law to find the rate of flow through a rock",
      'Estimate the rate into a well with the radial flow equation',
      'Calculate and explain a well’s productivity index',
    ],
    steps: [
      {
        say: "Welcome back to the Bedrock Lab. Last term you learned what a reservoir is. This term you learn how fluid actually moves through it.",
        board: {
          title: 'PETE 303 · Lesson 1: Darcy’s law',
          lines: [
            'Rock is the pipe, pressure is the push',
            'Darcy’s law: rate from pressure, rock and fluid',
            'Radial flow: everything converges on one well',
            'Productivity index: what a well gives per psi',
          ],
        },
      },
      { say: "I've stood on rigs and in mines. Every field I worked came down to one question: how fast will it come out, and for how long?" },
      { say: "In 1856 a French engineer, Henry Darcy, was designing the water supply for the city of Dijon. He ran water through columns of sand and measured it." },
      { say: "Push harder and the flow rises in proportion. Make the sand column longer and it falls. All of reservoir engineering rests on that simple finding." },
      {
        say: "Here it is in the units a field uses. This is for a straight, linear flow, like water through a long core of rock.",
        board: {
          title: 'Darcy’s law, linear flow',
          lines: [
            'q = 0.001127 × k × A × ΔP / (μ × L)',
            'q: bbl/day · k: permeability, md · A: area, ft²',
            'ΔP: pressure drop, psi · μ: viscosity, cp · L: length, ft',
            'More k, A or ΔP: more flow. More μ or L: less.',
          ],
        },
      },
      { say: "Read it as a story. The pressure difference pushes. The rock's permeability lets fluid through. The fluid's viscosity, its thickness, resists." },
      { say: "The 0.001127 only converts the units. In SI units it is gone. Use the field units above and the answer comes out in barrels a day." },
      {
        say: "Try one. A rock with 100 md, a flow area of 2,000 square feet, 500 psi of push, oil at 2 cp, over 1,000 feet. Walk it through.",
        board: {
          title: 'Worked example',
          lines: [
            'k = 100 md, A = 2,000 ft², ΔP = 500 psi',
            'μ = 2 cp, L = 1,000 ft',
            'q = 0.001127 × 100 × 2000 × 500 / (2 × 1000)',
            'q = 112,700 / 2,000 ≈ 56 bbl/day',
          ],
        },
      },
      {
        check: {
          ask: 'The same rock and push, but the oil is twice as thick (4 cp instead of 2 cp). What happens to the rate?',
          replies: ['It doubles', 'It stays the same', 'It is cut in half', 'It drops to a quarter'],
          right: 2,
          why: 'Viscosity is in the denominator, so doubling it halves the flow: 56 bbl/day becomes 28. Thick oil resists. That is why heavy oil is hard.',
        },
      },
      {
        say: "Darcy's law has rules: steady, slow flow, one fluid in the pores, and no reaction with the rock. Near a well, fast gas flow can break them.",
      },
      {
        lab: {
          title: 'A core flood',
          at: 1,
          intro: "Come over to the core samples. Luz has a plug of sandstone in a core holder. We'll push brine through it and test Darcy's law.",
          steps: [
            {
              do: 'Set the pump to push at 20 psi',
              see: 'Brine drips from the outlet into a graduated tube. Luz times it: 0.6 cm³ a minute, steady.',
            },
            {
              do: 'Raise the push to 40 psi',
              ask: 'Same core, same brine, double the pressure. What will the rate be?',
              replies: ['0.6 cm³/min', '1.2 cm³/min', '2.4 cm³/min'],
              right: 1,
              why: 'Rate is proportional to the pressure drop. Double the push, double the flow: 1.2 cm³ a minute. That straight-line link is Darcy’s law.',
            },
            {
              do: 'Swap the brine for a thicker oil',
              see: 'At 40 psi the rate falls to 0.6 cm³ a minute. This oil is twice as viscous as the brine, so the flow is half of what it was.',
            },
            {
              do: 'Cut the core in half and run it again',
              ask: 'Same oil, same 40 psi, but the plug is now half as long. What happens?',
              replies: ['Flow doubles to 1.2 cm³/min', 'Flow stays at 0.6 cm³/min', 'Flow halves to 0.3 cm³/min'],
              right: 0,
              why: 'Length is in the denominator. Half the length means half the resistance, so twice the flow. Long, tight rock gives little flow for the same push.',
            },
            {
              do: 'Work out the permeability',
              see: "Luz puts the first run into Darcy's law: a plug 1.5 inches across and 3 long, brine at 1 cp. She gets about 5 md, a tight sandstone. A lab finds permeability this way: push fluid through, solve for k.",
            },
          ],
          record: "In your own words: what three things set how fast fluid flows through a rock?",
          after: 'That is the core flood. Permeability numbers in every reservoir model began as a measurement just like this.',
        },
      },
      {
        say: "But oil does not flow in a straight line to a well. It comes in from every direction, like water draining toward a bathtub plug. That is radial flow.",
        board: {
          title: 'Radial flow into a well',
          lines: [
            'q = 0.00708 × k × h × (pe − pwf) / (μ × B × ln(re/rw))',
            'h: pay thickness, ft · re: drainage radius, ft',
            'rw: wellbore radius, ft · pe: pressure at re, psi',
            'pwf: flowing pressure at the well · B: bbl in the rock per STB',
          ],
        },
      },
      { say: "The flow area is the wall of a cylinder around the well, and it shrinks as the fluid closes in. So most of the pressure drop is used up near the well." },
      { say: "That shows up as ln(re/rw). Suppose rw is a quarter foot and re is 1,000 feet. The ratio is 4,000 and its natural log is only 8.3." },
      {
        check: {
          ask: 'You double the drainage radius re from 1,000 ft to 2,000 ft, with rw = 0.25 ft. What happens to the rate?',
          replies: ['It halves', 'It falls by about 8 percent', 'It does not change at all', 'It falls by about 50 percent'],
          right: 1,
          why: 'ln(4,000) = 8.29 and ln(8,000) = 8.99. The rate scales as 8.29/8.99, so it drops about 8 percent. Distance matters little. What happens near the well matters most.',
        },
      },
      {
        say: "One more idea. Engineers sum up a well's strength in one number: the productivity index, J, barrels a day per psi of drawdown.",
        board: {
          title: 'Productivity index',
          lines: [
            'J = q / (pe − pwf)  (STB/day per psi)',
            'Drawdown = pe − pwf',
            'Test: 500 STB/day at 800 psi drawdown → J = 0.625',
            'Bigger J = a better well',
          ],
        },
      },
      {
        solve: {
          title: 'Rate into a well',
          prompt: 'A well drains a layer with k = 50 md and h = 30 ft. Oil: μ = 1.5 cp, B = 1.2. Drawdown 1,000 psi, re = 1,000 ft, rw = 0.25 ft, so ln(re/rw) = 8.294. Find q in STB/day.',
          answer: 711.35,
          tolerance: 2,
          unit: 'STB/day',
          hints: [
            'Top: 0.00708 × 50 × 30 × 1000 = 10,620.',
            'Bottom: μ × B × ln(re/rw) = 1.5 × 1.2 × 8.294 = 14.93. Now divide.',
          ],
          solution: 'Top: 0.00708 × 50 × 30 × 1000 = 10,620. Bottom: 1.5 × 1.2 × 8.294 = 14.93. q = 10,620 / 14.93 ≈ 711 STB/day. Then J = 711 / 1,000 ≈ 0.71 STB/day per psi.',
          after: 'About 711 barrels a day. In a real well you would then ask whether damage near the wellbore is cutting that figure.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does the rate into a well depend so little on how far away the drainage boundary is?',
          look: ['radial', 'area', 'pressure', 'near the well', 'logarithm'],
          model: 'Flow converges on the well, so the area it crosses shrinks as it nears the well. Most of the pressure drop is used up close to the well, and the equation holds that as a logarithm, which changes slowly with the radius.',
        },
      },
      { pause: PAUSE },
      { say: 'In one line: push, rock and thickness decide the flow. Next, how much oil is down there, and what is pushing it.' },
    ],
    recap: [
      "Darcy's law: rate rises with permeability, area and pressure drop, and falls with viscosity and length.",
      'Into a well the flow is radial. Most of the pressure drop happens near the well, so the log of re/rw changes little.',
      'The productivity index J = q / drawdown sums up how much a well gives for each psi of drawdown.',
    ],
    words: [
      { term: 'Darcy’s law', means: 'flow rate through rock is proportional to the pressure drop and permeability, and inversely to viscosity and length' },
      { term: 'permeability', means: 'how easily a fluid moves through rock, in millidarcies (md)' },
      { term: 'viscosity', means: 'a fluid’s resistance to flow, in centipoise (cp)' },
      { term: 'drawdown', means: 'the reservoir pressure minus the flowing pressure at the well' },
      { term: 'productivity index', means: 'rate per psi of drawdown, J = q / (pe − pwf)' },
      { term: 'radial flow', means: 'flow that converges on a well from all directions' },
    ],
    homework: {
      deed: "Work three Darcy's law problems with changed numbers",
      how: "Take the worked example (100 md, 2,000 ft², 500 psi, 2 cp, 1,000 ft: 56.35 bbl/day). Change ONE number at a time: double k, double L, then use 4 cp. Predict the new rate first, then calculate to check. Write what you learned about which numbers matter most.",
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'pete303-2',
    title: 'Reservoir drive and estimating reserves',
    minutes: 14,
    goals: [
      'Name the main reservoir drive mechanisms and their signs',
      'Estimate original oil in place with the volumetric method',
      'Tell resources from reserves and apply a recovery factor',
    ],
    steps: [
      {
        say: "Last time we asked how fast. Now: how much, and what pushes it out? Every barrel produced needs an energy source behind it.",
        board: {
          title: 'PETE 303 · Lesson 2: Drive and reserves',
          lines: [
            'Drive: the energy that pushes oil to the well',
            'Three main drives, each with its own signature',
            'Volumetric method: oil in place from the rock',
            'Reserves: what can be recovered, and sold',
          ],
        },
      },
      { say: "Picture a shaken soda bottle. Open it and pressure drives the liquid out. A reservoir is similar, with energy stored in its rock and fluids." },
      { say: "Take out some oil and the pressure falls. What fills the space the oil leaves? The answer names the drive." },
      {
        say: "Three main drives. Oil gets pushed by gas coming out of the oil itself, by a cap of gas sitting above it, or by water moving in from below.",
        board: {
          title: 'The three drives',
          lines: [
            'Solution gas: pressure drops fast, gas-oil ratio climbs',
            'Gas cap: pressure falls slowly, gas-oil ratio climbs',
            'Water drive: pressure holds up, water cut climbs',
            'Typical recovery: ~5–30%, ~20–40%, ~35–75% (very rough)',
          ],
        },
      },
      { say: "Solution gas drive: below the bubble point, gas comes out of the oil and expands, pushing oil toward the well. Recovery is low." },
      { say: "Gas cap drive: free gas sits on top. As oil leaves, the cap expands and holds pressure better. Wells high on the structure make too much gas." },
      { say: "Water drive: an aquifer touches the oil. As oil leaves, water moves in and holds pressure steady. It often gives the best recovery." },
      {
        check: {
          ask: "A field's pressure has stayed nearly flat for ten years. Gas-oil ratio is low and steady, and the water cut keeps rising. Which drive is it?",
          replies: ['Solution gas drive', 'Gas cap drive', 'Water drive', 'No drive, it is depleted'],
          right: 2,
          why: 'Steady pressure means something is replacing the withdrawn oil, and a rising water cut says it is water. Solution gas and gas cap drives both show falling pressure.',
        },
      },
      {
        lab: {
          title: 'Three drives in a cylinder',
          at: 0,
          intro: 'Come to the demonstration table. This steel cell holds oil with a gauge on it. We will take fluid out and watch what happens to the pressure.',
          steps: [
            {
              do: 'Open the valve and draw off a little oil',
              see: 'The gauge falls fast, from 3,000 psi to 2,400, even though little came out. With no gas and no water, the liquid can only expand a tiny bit.',
            },
            {
              do: 'Keep drawing off until you pass the bubble point',
              see: 'At 1,800 psi tiny bubbles form in the sight glass. Now the gas expands as pressure falls, and the gauge falls more slowly.',
            },
            {
              do: 'Refill, but now add free gas in a cap on top',
              ask: 'With a gas cap above the oil, how will the pressure fall as you draw off oil?',
              replies: ['Faster than before', 'More slowly than before', 'It will not fall at all'],
              right: 1,
              why: 'The cap expands as oil leaves and fills the space. It is not a perfect cure, but pressure drops more slowly than without it.',
            },
            {
              do: 'Refill, and pump water under the oil as you draw off',
              see: 'The gauge barely moves. Water takes the place of each barrel withdrawn. That is a strong water drive, and why pressure can hold for decades.',
            },
            {
              do: 'Read the sight glass at the end',
              ask: 'In the water case, what comes out of the valve late in the test?',
              replies: ['Water starts mixing with the oil', 'Only gas', 'Oil only, forever'],
              right: 0,
              why: 'The water front reaches the outlet. Wells in a water drive end up making more and more water, and that rising water cut sets the field’s end.',
            },
          ],
          record: 'In your own words: how does each drive keep pressure up, and which is the strongest?',
          after: 'Those are the drives. In a real field you read them from the pressure and rate history.',
        },
      },
      {
        say: "Now, how much oil is there? The volumetric method multiplies out the rock: area, thickness, pore space, oil share, then shrinkage to the surface.",
        board: {
          title: 'Original oil in place',
          lines: [
            'N = 7758 × A × h × φ × (1 − Sw) / Boi',
            'A: acres · h: net pay, ft · φ: porosity (fraction)',
            'Sw: water saturation (fraction)',
            'Boi: initial oil formation volume factor, rb/STB',
            'N is in stock-tank barrels (STB)',
          ],
        },
      },
      { say: "Why 7758? One acre-foot of rock is 43,560 cubic feet, and a barrel is 5.615 cubic feet. Divide and you get 7,758 barrels." },
      { say: "Boi corrects for shrinkage. Reservoir oil with gas dissolved in it shrinks when it reaches the surface, and we count barrels at the surface." },
      {
        say: "Example. 160 acres, 30 ft of pay, porosity 0.18, water saturation 0.25, Boi 1.20. That's a small field.",
        board: {
          title: 'Worked example',
          lines: [
            'A = 160, h = 30, φ = 0.18, Sw = 0.25, Boi = 1.20',
            'N = 7758 × 160 × 30 × 0.18 × 0.75 / 1.20',
            'N ≈ 4,189,000 STB (4.19 million)',
            'Recovery factor 20% → reserves ≈ 0.84 million STB',
          ],
        },
      },
      {
        solve: {
          title: 'Oil in place',
          prompt: 'A reservoir covers 640 acres with 25 ft of net pay. Porosity 0.20, water saturation 0.30, Boi = 1.30 rb/STB. Find N, in millions of STB. Use `7758`.',
          answer: 13.37,
          tolerance: 0.05,
          unit: 'million STB',
          hints: [
            'Pore space filled with oil: φ × (1 − Sw) = 0.20 × 0.70 = 0.14.',
            '7758 × 640 × 25 × 0.14 = 17,377,920. Now divide by Boi = 1.30.',
          ],
          solution: '7758 × 640 × 25 × 0.20 × 0.70 = 17.38 million reservoir barrels. Divide by Boi = 1.30: N = 13.37 million STB.',
          after: 'About 13.4 million barrels in the ground. How much comes out is a different question.',
        },
      },
      {
        say: "Oil in place is not reserves. Only a fraction can be recovered, and it has to be worth producing. That fraction is the recovery factor.",
      },
      {
        check: {
          ask: 'A field has 20 million STB of oil in place. An engineer expects a 30 percent recovery factor under water drive. What volume is recoverable?',
          replies: ['30 million STB', '14 million STB', '6 million STB', '0.6 million STB'],
          right: 2,
          why: 'Recoverable = N × recovery factor = 20 million × 0.30 = 6 million STB. A recovery factor is a fraction, so recovery can never exceed the oil in place.',
        },
      },
      {
        say: "Words matter here. Resources are all the oil you think exists. Reserves are the part commercially recoverable by known projects today.",
      },
      { say: "Reserves have classes. Proved is the most certain, often read as a 90 percent chance of being met or beaten. Probable and possible are less so." },
      {
        note: {
          prompt: "Write down the three drives and one way you could tell each apart from a field's pressure, gas and water history.",
          example: 'Solution gas: pressure falls quickly. Gas cap: …',
        },
      },
      { pause: PAUSE },
      { say: "So: the drive says how it comes out, and the volumetric numbers say how much is down there. Next, how to check it with a well test." },
    ],
    recap: [
      'Drive mechanisms: solution gas, gas cap and water drive, each with a pressure, gas and water signature.',
      'Volumetric oil in place: N = 7758·A·h·φ·(1 − Sw)/Boi, in stock-tank barrels.',
      'Reserves = oil in place × recovery factor, limited to what is commercial. Proved reserves are the most certain.',
    ],
    words: [
      { term: 'drive mechanism', means: 'the energy source that pushes oil toward the wells' },
      { term: 'bubble point', means: 'the pressure below which gas comes out of solution in the oil' },
      { term: 'water cut', means: 'the fraction of a well’s liquid production that is water' },
      { term: 'original oil in place', means: 'the oil in the reservoir before production, N, in stock-tank barrels' },
      { term: 'formation volume factor', means: 'barrels of reservoir oil needed for one stock-tank barrel at the surface (Bo)' },
      { term: 'recovery factor', means: 'the fraction of oil in place that can be recovered' },
      { term: 'proved reserves', means: 'the most certain class of recoverable volumes, with high confidence they will be produced' },
    ],
    homework: {
      deed: 'Find one real field’s drive and recovery from public data',
      how: "Search the web for the name of a well-known oil field plus 'drive mechanism' or 'recovery factor' (a university or government site works best). Write down its drive, its recovery factor, and one sentence on how it was reported. Then redo the volumetric calculation for a made-up field with your own numbers.",
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'pete303-3',
    title: 'Well testing and decline curves',
    minutes: 14,
    goals: [
      'Read permeability from the slope of a buildup test',
      'Say what skin means and what a positive skin tells you',
      'Use an exponential decline to forecast rate and time to a limit',
    ],
    steps: [
      {
        say: "Core plugs measure a rock a few inches long. A well test measures the reservoir itself, hundreds of feet out, by watching pressure move.",
        board: {
          title: 'PETE 303 · Lesson 3: Tests and decline',
          lines: [
            'Pressure tests: permeability, damage, boundaries',
            'Buildup test: shut in the well, watch pressure rise',
            'Skin: what the wellbore’s surroundings add or subtract',
            'Decline curves: forecast what the well will make',
          ],
        },
      },
      { say: "Change the rate at a well and a pressure disturbance moves outward through the rock. The more permeable the rock, the faster it travels." },
      { say: "So if you record pressure carefully, its shape says what the rock is like. A gauge down the hole is the engineer's stethoscope." },
      { say: 'The gauge sits down at the perforations. A gauge at the surface would mix in the weight of the fluid column and the noise of the tubing.' },
      {
        say: "The common test is a buildup. Flow at a steady rate, shut the well in, and watch the bottomhole pressure climb back toward reservoir pressure.",
        board: {
          title: 'Buildup test',
          lines: [
            '1. Flow the well at a steady rate q',
            '2. Shut in; a gauge records pressure vs. time',
            '3. Early: wellbore storage hides the reservoir',
            '4. Middle: radial flow, a straight line on the plot',
            '5. Late: boundaries bend the line',
          ],
        },
      },
      {
        lab: {
          title: 'A pressure buildup',
          at: 0,
          intro: 'Come to the demonstration table. This model well has a pressure gauge. We will flow it, shut it in and watch the pressure recover.',
          steps: [
            {
              do: 'Flow the model well at a steady rate',
              see: 'The gauge settles at a flowing pressure well below the reservoir. A pen traces it on a strip chart as time rolls past.',
            },
            {
              do: 'Shut the well in',
              see: 'The pressure jumps up quickly at first, then climbs more slowly. The first minutes are fluid still moving inside the wellbore, not the rock.',
            },
            {
              do: 'Plot pressure against log of (flow + shut-in) / shut-in',
              ask: 'In the middle of the test the points fall on a straight line. What part of the reservoir is that telling you about?',
              replies: ['Fluid inside the wellbore', 'Radial flow in the formation', 'The far boundary'],
              right: 1,
              why: 'The straight line on the semi-log plot is the radial flow period, when the pressure wave is moving through the reservoir. Its slope gives the permeability.',
            },
            {
              do: 'Run the test much longer',
              see: 'At late times the points bend away from the line as the pressure wave reaches the edge of the drainage area. A fault or boundary shows itself this way.',
            },
            {
              do: 'Measure the slope of the straight part',
              ask: 'A second well in tighter rock is tested the same way. How will its line look?',
              replies: ['Steeper', 'Flatter', 'The same'],
              right: 0,
              why: 'Slope is inversely proportional to permeability. Tight rock builds up slowly, so the straight line has a bigger slope in psi per log cycle.',
            },
          ],
          record: 'In your own words: which part of a buildup curve gives permeability, and why not the first minutes?',
          after: 'That is a real buildup. Engineers do this to see what the rock is like, and what the well has done to it.',
        },
      },
      {
        say: "From the middle line you get the slope m, the psi gained per tenfold step in time. With rate, fluid properties and thickness you find k.",
        board: {
          title: 'Permeability from the slope',
          lines: [
            'k = 162.6 × q × B × μ / (m × h)',
            'q: STB/day · B: rb/STB · μ: cp · h: ft',
            'm: slope, psi per log cycle of time',
            'm = 60 psi/cycle, q = 500, B = 1.25, μ = 1, h = 40',
            'k = 162.6 × 500 × 1.25 × 1 / (60 × 40) ≈ 42 md',
          ],
        },
      },
      {
        check: {
          ask: 'You test two wells that flow the same rate in the same oil and thickness. Well A has slope 30 psi/cycle, Well B has 90. Which has higher permeability?',
          replies: ['Well A, three times higher', 'Well B, three times higher', 'They are the same', 'Cannot tell without porosity'],
          right: 0,
          why: 'Permeability is inversely proportional to slope. A has a third of B’s slope, so about three times the permeability. Porosity is not needed for this calculation.',
        },
      },
      {
        say: "The test also shows skin: a number for what the zone around the well has done. Drilling mud can damage it. Acid or a fracture can improve it.",
      },
      { say: "Positive skin means damage: extra pressure drop near the well, so less flow. Negative skin means stimulation: more flow than bare rock gives." },
      {
        check: {
          ask: 'A test shows a skin of +8 on a well that makes less than its neighbors. What does it point to, and what might help?',
          replies: ['Damage near the well; acidizing or fracturing', 'Very high permeability; do nothing', 'A boundary nearby; drill farther', 'A faulty gauge; rerun it'],
          right: 0,
          why: 'Positive skin is extra resistance near the well, usually damage. Stimulation, such as acid or a hydraulic fracture, can remove it and raise the rate.',
        },
      },
      {
        say: "A well does not produce at one rate forever. Its rate falls as reservoir pressure falls. A decline curve describes that fall so you can extend it.",
      },
      {
        say: "The simplest form is exponential decline: a fixed fraction of the rate is lost each year. J. J. Arps described the family of curves in 1945.",
        board: {
          title: 'Exponential decline',
          lines: [
            'q = qi × e^(−D × t)',
            't in years · D nominal rate per year (0.5/yr loses 39% a year)',
            'qi = 800 bbl/d, D = 0.5/yr, t = 2: q = 800 × e⁻¹ ≈ 294',
            'Time to a limit: t = ln(qi / q) / D',
            'Cumulative: Np = (qi − q) / D, × 365 for bbl',
          ],
        },
      },
      { say: "Real wells often decline more slowly than a pure exponential, so Arps also gave hyperbolic and harmonic forms. You fit one to the real history." },
      {
        solve: {
          title: 'Time to the end of the line',
          prompt: 'A well starts at 800 bbl/day and declines exponentially at D = 0.5 per year. It is shut in when the rate falls to 50 bbl/day. How many years until then? Use `t = ln(qi/q)/D`, and `ln(16) = 2.7726`.',
          answer: 5.55,
          tolerance: 0.05,
          unit: 'years',
          hints: [
            'qi / q = 800 / 50 = 16.',
            'ln(16) = 2.7726. Divide by D = 0.5.',
          ],
          solution: 'qi/q = 800/50 = 16. t = ln(16)/D = 2.7726/0.5 = 5.55 years. Cumulative production by then: (800 − 50)/0.5 × 365 = 547,500 bbl.',
          after: 'About five and a half years, and 547,500 barrels. That volume is the well’s reserves under that limit.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why is a decline curve forecast only as good as the history it was fitted to?',
          look: ['history', 'fit', 'extrapolate', 'change', 'pressure'],
          model: 'The curve is fitted to past rates and extended. If the well is later changed, such as a new pump, water injection or a facility limit, the future will not follow the old trend, so the forecast has to be revised.',
        },
      },
      { pause: PAUSE },
      { say: "So tests tell us what the rock and well are like, and decline curves say what they will give. Last, how to lift fluid and to stretch recovery." },
    ],
    recap: [
      'A buildup test’s straight line on a Horner plot gives permeability: k = 162.6·q·B·μ/(m·h).',
      'Skin measures damage near the well. Positive skin is damage, negative skin is stimulation.',
      'Exponential decline: q = qi·e^(−Dt). Time to a limit is ln(qi/q)/D, and cumulative is (qi − q)/D.',
    ],
    words: [
      { term: 'buildup test', means: 'a test that shuts in a flowing well and records the pressure as it recovers' },
      { term: 'wellbore storage', means: 'the early effect of fluid moving inside the well itself, which hides the reservoir' },
      { term: 'Horner plot', means: 'pressure against the log of (flow time + shut-in time) / shut-in time; its straight part gives permeability' },
      { term: 'skin', means: 'a number for extra pressure drop (damage) or lost drop (stimulation) near the well' },
      { term: 'decline curve', means: 'a fit of a well’s falling rate over time, used to forecast it' },
      { term: 'exponential decline', means: 'a decline in which the rate falls by the same fraction each year, q = qi·e^(−Dt)' },
    ],
    homework: {
      deed: 'Fit a decline to ten real production numbers',
      how: "Find a public oil or gas well’s monthly production (many states list these online) or invent ten months of falling rates. In a spreadsheet, plot rate against time and try a curve q = qi·e^(−Dt) by adjusting D until it follows the points. Note the D you chose and when it would reach 5 percent of the starting rate.",
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'pete303-4',
    title: 'Artificial lift, recovery and field economics',
    minutes: 14,
    goals: [
      'Say how the main artificial lift methods work',
      'Compare primary, waterflood and enhanced recovery',
      'Find an economic limit and see how it ends a field’s life',
    ],
    steps: [
      {
        say: "Three questions end this class. How do we lift fluid when the reservoir cannot? How do we recover more? And when do we stop?",
        board: {
          title: 'PETE 303 · Lesson 4: Lift, recovery, economics',
          lines: [
            'Lift: help the fluid reach the surface',
            'Recovery: primary, secondary, enhanced',
            'Economics: the barrel has to pay its own way',
            'Economic limit: where reserves end',
          ],
        },
      },
      { say: "As reservoir pressure falls, a well that once flowed on its own starts to die. The fluid column in the tubing outweighs what the reservoir can lift." },
      {
        say: "That column weighs a certain amount per foot. The heavier the fluid, the more pressure it takes at the bottom just to hold it up.",
        board: {
          title: 'Weight of the column',
          lines: [
            'Pressure = gradient × depth',
            'Fresh water ≈ 0.433 psi/ft; oil about 0.35 psi/ft',
            'Any fluid: P = 0.052 × density (lb/gal) × depth (ft)',
            '5,000 ft of oil: 0.35 × 5,000 = 1,750 psi',
            'The well needs bottomhole pressure above this',
          ],
        },
      },
      { say: "Artificial lift adds energy or lightens the column. Common methods: beam pump, electric submersible pump, gas lift and plunger lift." },
      { say: "A beam pump is the pumpjack. It strokes a string of rods, and a plunger and valves at the bottom lift a slug of fluid each stroke. Very common." },
      { say: "An electric submersible pump, an ESP, is a stack of spinning impellers on a motor, run on a cable down the well. It handles high rates." },
      {
        lab: {
          title: 'Gas lift on the model',
          at: 2,
          intro: "Come to the drill model. Wendell has a tube of fluid standing for a well. We'll lighten the column with gas, the way gas lift does.",
          steps: [
            {
              do: 'Start with the fluid column alone',
              see: 'The tall tube stands full of heavy fluid. A gauge at the bottom reads high: the column weighs on it, and the fluid will not rise out of the top.',
            },
            {
              do: 'Bubble air in at a point partway down',
              see: 'Air mixes with the fluid above the injection point. The mix is lighter, and it rises and spills out of the top. The bottom gauge reading drops.',
            },
            {
              do: 'Compare the bottom gauge before and after',
              ask: 'Why does the bottom pressure fall when the gas goes in?',
              replies: ['The column above weighs less', 'The reservoir pressure fell', 'The gauge is on a different well'],
              right: 0,
              why: 'Pressure at the bottom is the weight of the column above. Bubbles make it lighter, so the flowing pressure at the bottom falls and more fluid can enter from the rock.',
            },
            {
              do: 'Inject too much air',
              see: 'Past a point, the extra air only adds friction. The rate stops rising, and then falls. There is an optimum injection rate, and it is found by testing.',
            },
          ],
          record: 'In your own words: how does injecting gas make a well produce more?',
          after: 'That is gas lift. It adds no pump, only lighter fluid, so offshore it is a favorite.',
        },
      },
      {
        check: {
          ask: 'A well has J = 2 STB/day per psi and reservoir pressure 2,000 psi. Gas lift lowers flowing pressure from 1,500 to 900 psi. What happens to the rate?',
          replies: ['It stays about 1,000 STB/day', 'It rises to about 1,200 STB/day', 'It rises to about 2,200 STB/day', 'It falls'],
          right: 2,
          why: 'Rate = J × drawdown. Before: 2 × 500 = 1,000. After: 2 × 1,100 = 2,200 STB/day. Lowering pwf increases drawdown, which is what lift is for.',
        },
      },
      {
        say: "Now recovery. Primary uses the reservoir's own energy. Secondary adds energy by injecting water or gas. Enhanced changes the oil or the rock.",
        board: {
          title: 'Stages of recovery',
          lines: [
            'Primary: natural drive and lift',
            'Secondary: waterflood or gas injection (pressure support)',
            'Tertiary / EOR: gas, steam, polymer, surfactant',
            'Overall recovery = E_D × E_A × E_V',
            'displacement × areal sweep × vertical sweep',
          ],
        },
      },
      { say: "A waterflood is the workhorse. Injector wells push water in, producers take oil out. Water acts like a piston, but some oil gets bypassed." },
      { say: "Mobility ratio, M, compares how easily water moves with how easily oil does. M above 1 is unfavorable: water fingers through the oil." },
      {
        check: {
          ask: 'Water: krw = 0.3, μw = 0.5 cp. Oil: kro = 0.8, μo = 5 cp. M = (krw/μw) / (kro/μo). Is the flood favorable?',
          replies: ['Yes, M = 0.27, so it sweeps well', 'No, M = 3.75, so water fingers past the oil', 'Yes, M = 3.75, since it is above 1', 'No, M = 0.27, since it is under 1'],
          right: 1,
          why: 'Water 0.3/0.5 = 0.6, oil 0.8/5 = 0.16, so M = 3.75. M above 1 means water moves more easily than oil and bypasses it. Polymers can thicken the water.',
        },
      },
      { say: "Enhanced recovery goes after what a waterflood leaves. CO₂ can mix with oil. Steam thins heavy oil. Polymers and surfactants help sweep and free oil." },
      { say: "All of it costs money. Which brings us to the question that decides every project: does the next barrel pay for itself?" },
      {
        say: "Revenue is barrels times price times your share after royalties. Costs include operating costs. When the two meet, you are at the economic limit.",
        board: {
          title: 'Economic limit',
          lines: [
            'Net income per bbl = price × net revenue interest',
            'Limit rate = monthly operating cost / net per bbl',
            'Price $60, NRI 75%: net = $45 per bbl',
            'Cost $9,000/month → limit = 9,000 / 45 = 200 bbl/month',
            'Below the limit, you lose money pumping it',
          ],
        },
      },
      {
        solve: {
          title: 'The economic limit',
          prompt: 'A well costs $12,000 a month to operate. Oil sells at $80 a barrel and the owner keeps a net revenue interest of 80 percent. Below what rate, in barrels per month, does the well lose money?',
          answer: 187.5,
          tolerance: 0.5,
          unit: 'bbl/month',
          hints: [
            'Net income per barrel = $80 × 0.80 = $64.',
            'Limit = $12,000 / $64.',
          ],
          solution: 'Net per barrel = $80 × 0.80 = $64. Limit rate = $12,000 / $64 = 187.5 bbl/month, which is about 6.25 bbl/day (over 30 days).',
          after: 'About 187 barrels a month. Where the decline curve crosses this line, the field’s reserves end.',
        },
      },
      {
        say: "Put it together: the decline curve says when the rate hits the limit. Barrels produced by then are reserves. A higher oil price lowers the limit.",
      },
      {
        note: {
          prompt: 'Write how a higher oil price changes the economic limit and the reserves, and one thing that could lower the limit besides price.',
          example: 'A higher price makes each barrel worth more, so …',
        },
      },
      { pause: PAUSE },
      { say: "That is how engineers plan a field, first well to last: rate, drive, forecast, lift, recovery and cutoff. Bring it to your first reservoir model." },
    ],
    recap: [
      'Artificial lift adds energy or lightens the fluid column: beam pumps, ESPs, gas lift, plunger lift.',
      'Recovery goes from primary, to waterflood, to enhanced methods. Overall recovery = E_D × E_A × E_V, and mobility ratio above 1 is unfavorable.',
      'Economic limit = monthly cost / net income per barrel. Where the decline reaches it, the reserves end.',
    ],
    words: [
      { term: 'artificial lift', means: 'a pump or gas used to get fluid to the surface when the reservoir cannot' },
      { term: 'gas lift', means: 'injecting gas into the tubing to lighten the fluid column' },
      { term: 'waterflood', means: 'injecting water to push oil to producing wells' },
      { term: 'mobility ratio', means: 'how easily the injected fluid moves compared with the oil; above 1 is unfavorable' },
      { term: 'enhanced oil recovery', means: 'methods that change the oil or rock, such as CO₂, steam or chemicals, to recover more' },
      { term: 'net revenue interest', means: 'the share of revenue an owner keeps after royalties are paid' },
      { term: 'economic limit', means: 'the rate where income equals operating cost' },
    ],
    homework: {
      deed: 'Calculate an economic limit for a well you invent',
      how: "Pick an oil price, a net revenue interest between 75 and 87.5 percent, and a monthly operating cost. Compute the limit rate. Then try the price $20 higher and $20 lower and note how much the limit changes. Write two sentences on what that says about the cost of keeping old wells going.",
    },
  },
];

export const EXAM = [
  {
    ask: "Two wells produce from the same rock with the same pressure drop. Oil A has a viscosity of 1 cp and oil B has 5 cp. How do their rates compare?",
    replies: [
      "Well A flows five times faster",
      "Well B flows five times faster",
      "They flow at the same rate",
      "Well A flows 25 times faster",
    ],
    right: 0,
    why: "Darcy’s law has viscosity in the denominator. Five times the viscosity means one fifth the rate, so the thin oil flows five times faster.",
  },
  {
    ask: "In radial flow, doubling the drainage radius changes the rate only slightly. Why?",
    replies: [
      "The rock gets more permeable farther out",
      "Most of the pressure drop happens near the well",
      "Radial flow ignores the pressure drop",
      "The well’s radius doubles as well",
    ],
    right: 1,
    why: "Flow converges, so the flow area is small near the well and most of the pressure is used up there. The log of re/rw changes slowly as re grows.",
  },
  {
    ask: "A well tests at 400 STB/day with reservoir pressure 3,000 psi and flowing pressure 2,600 psi. What is its productivity index?",
    replies: [
      "0.1 STB/day/psi",
      "0.133 STB/day/psi",
      "1.0 STB/day/psi",
      "1,200,000 STB/day/psi",
    ],
    right: 2,
    why: "J = q / (pe − pwf) = 400 / 400 = 1.0 STB/day per psi. Use the drawdown, not the pressure itself.",
  },
  {
    ask: "Pressure falls slowly, the gas-oil ratio climbs, and there is almost no water. Wells high on the structure make the most gas. Which drive fits best?",
    replies: [
      "Strong water drive",
      "Solution gas drive",
      "No drive, only expansion of the oil",
      "Gas cap drive",
    ],
    right: 3,
    why: "Slowly falling pressure and extra gas from wells high on the structure point to a gas cap. Solution gas drive loses pressure fast, and water drive holds it up and makes water.",
  },
  {
    ask: "For N = 7758·A·h·φ·(1 − Sw)/Boi, what happens to the oil in place if water saturation rises from 0.25 to 0.40, all else equal?",
    replies: [
      "It falls to 80 percent of its old value",
      "It increases",
      "It stays the same",
      "It doubles",
    ],
    right: 0,
    why: "The term (1 − Sw) goes from 0.75 to 0.60. 0.60/0.75 = 0.80, so oil in place falls to 80 percent. More water leaves less room for oil.",
  },
  {
    ask: "In a buildup test, which part of the pressure curve is used to find permeability from the slope?",
    replies: [
      "The first minutes after shut-in",
      "The final bend toward the boundary",
      "The straight line in radial flow",
      "The flowing pressure before shut-in",
    ],
    right: 2,
    why: "The semi-log straight line is the radial flow period. Early points are wellbore storage and late points are boundary effects.",
  },
  {
    ask: "A test gives a skin of −3. What does it indicate about the well?",
    replies: [
      "It is damaged and needs acid",
      "Its gauge was broken",
      "The reservoir has a gas cap",
      "It flows better than the rock alone would",
    ],
    right: 3,
    why: "Negative skin means the pressure drop near the well is less than expected: the well has been stimulated, by a fracture or acid, for example. Damage is positive skin.",
  },
  {
    ask: "A well starts at 1,000 bbl/day and declines exponentially with D = 0.2 per year. What is its rate after 5 years? (e^−1 = 0.368)",
    replies: [
      "1,000 bbl/day",
      "368 bbl/day",
      "200 bbl/day",
      "500 bbl/day",
    ],
    right: 1,
    why: "q = qi·e^(−D·t) = 1,000 × e^(−0.2 × 5) = 1,000 × e^(−1) ≈ 368 bbl/day.",
  },
  {
    ask: "A gas lift valve is opened in a well and the flowing bottomhole pressure falls. Why does the well make more oil?",
    replies: [
      "The drawdown increases because the column is lighter",
      "The gas pushes oil out of the rock",
      "The reservoir pressure rises",
      "The well’s permeability goes up",
    ],
    right: 0,
    why: "Gas lightens the column, lowering the pressure at the bottom. Greater drawdown gives a higher rate. Gas lift does not change the rock.",
  },
  {
    ask: "A well costs $6,000 a month to run. Oil nets $40 a barrel after royalties. At what rate does it stop paying its way?",
    replies: [
      "40 bbl/month",
      "240 bbl/month",
      "150 bbl/month",
      "6,000 bbl/month",
    ],
    right: 2,
    why: "Economic limit = cost / net per barrel = 6,000 / 40 = 150 bbl/month. Below that rate every barrel costs more than it earns.",
  },
];
