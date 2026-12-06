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
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'pete303-5',
    title: 'Practice: rate, skin and the radius that fools you',
    minutes: 13,
    goals: [
      'Add skin to the radial flow equation and see what damage costs a well',
      'Convert a hole size in inches to a wellbore radius in feet without slipping',
      'Check a rate answer for sense before you report it',
    ],
    steps: [
      {
        say: 'Unit one gave you Darcy’s law and radial flow. Unit two is practice on real numbers until you are sure. Today: skin, and the mistakes people make.',
        board: {
          title: 'PETE 303 · Lesson 5: Rate with skin',
          lines: [
            'Radial flow, now with skin added',
            'A worked case, then one for you',
            'The radius mistake that adds 50 percent',
            'Three checks before you trust a rate',
          ],
        },
      },
      {
        say: 'Skin goes straight into the radial equation, next to the log. Damage adds to the bottom of the fraction. Stimulation takes away from it.',
        board: {
          title: 'Radial flow with skin',
          lines: [
            'q = 0.00708·k·h·(pe − pwf) / (μ·B·[ln(re/rw) + s])',
            's > 0: damage, less rate',
            's < 0: stimulation, more rate',
            'ln(re/rw) is often 7 to 9; a skin of 5 is a big share',
          ],
        },
      },
      { say: 'Take the well from lesson one: 50 md, 30 feet, 1,000 psi of drawdown, oil at 1.5 cp, B of 1.2, ln(re/rw) of 8.294. Clean, it made 711 a day.' },
      { say: 'Now give it a skin of plus five from drilling mud that leaked into the rock. Only the bottom changes: 1.5 times 1.2 times 13.294.' },
      {
        solve: {
          title: 'The same well, damaged',
          prompt: 'Same well: top = 0.00708 × 50 × 30 × 1000 = 10,620. μ = 1.5 cp, B = 1.2, ln(re/rw) = 8.294, and now skin s = +5. Find q in STB/day.',
          answer: 443.8,
          tolerance: 1.5,
          unit: 'STB/day',
          hints: [
            'The bottom is μ × B × (ln(re/rw) + s) = 1.5 × 1.2 × (8.294 + 5).',
            '1.8 × 13.294 = 23.93. Divide 10,620 by 23.93.',
          ],
          solution: 'Bottom = 1.5 × 1.2 × (8.294 + 5) = 1.8 × 13.294 = 23.93. q = 10,620 / 23.93 ≈ 444 STB/day. The damage costs about 267 barrels a day, more than a third of the well.',
          after: 'About 444 a day. A thin damaged zone cost more than a third of the well. That is why engineers chase skin.',
        },
      },
      {
        check: {
          ask: 'A damaged well has ln(re/rw) = 8 and skin = +8. If an acid job brings the skin to 0, about how much does the rate change?',
          replies: ['It rises about 10 percent', 'It roughly doubles', 'It stays the same', 'It falls by half'],
          right: 1,
          why: 'The bottom goes from 8 + 8 = 16 to 8 + 0 = 8. Half the bottom means about twice the rate, if the drawdown stays the same.',
        },
      },
      {
        say: 'Now the mistake I see most. A drill bit is sized in inches, across. The equation wants the radius, in feet. Two conversions, two chances to slip.',
        board: {
          title: 'The radius mistake',
          lines: [
            'Hole 8.5 in across → radius 4.25 in',
            '4.25 in ÷ 12 = 0.354 ft  ← use this',
            'Wrong: rw = 4.25 → ln(745/4.25) = 5.17',
            'Right: ln(745/0.354) = 7.65',
            'Wrong radius: rate about 48 percent too high',
          ],
        },
      },
      { say: 'Where does 745 feet come from? A well on 40-acre spacing drains about a circle of 40 acres. Its radius is about 745 feet.' },
      { say: "Change re to 660 or 900 feet and the log moves only a little. Change rw from feet to inches and it moves a lot. Guard the small number." },
      {
        solve: {
          title: 'Your turn: a 40-acre well',
          prompt: 'k = 20 md, h = 50 ft, drawdown 800 psi, μ = 0.8 cp, B = 1.3, no skin. Hole 8.5 in across, re = 745 ft, so ln(745/0.354) = 7.651. Find q in STB/day.',
          answer: 711.8,
          tolerance: 3,
          unit: 'STB/day',
          hints: [
            'Top: 0.00708 × 20 × 50 × 800 = 5,664.',
            'Bottom: 0.8 × 1.3 × 7.651 = 7.957. Divide 5,664 by it.',
          ],
          solution: 'Top = 0.00708 × 20 × 50 × 800 = 5,664. Bottom = 0.8 × 1.3 × 7.651 = 7.957. q = 5,664 / 7.957 ≈ 712 STB/day. J = 712 / 800 ≈ 0.89 STB/day per psi.',
          after: 'About 712 a day. With the radius in inches you would have said 1,054, and someone would have planned a facility on it.',
        },
      },
      {
        lab: {
          title: 'A clean plug and a damaged plug',
          at: 1,
          intro: 'Come over to the core samples. Luz has two plugs cut side by side from one core. One had drilling mud pushed into its face.',
          steps: [
            {
              do: 'Flow brine through the clean plug at 40 psi',
              see: 'A steady 1.2 cm³ a minute drips into the tube, the same as the core flood in lesson one.',
            },
            {
              do: 'Flow the mud-invaded plug at 40 psi',
              ask: 'Same rock, same push, but its first quarter inch is clogged with fine mud solids. What do you expect?',
              replies: ['The same 1.2 cm³/min', 'Less flow, from a thin plugged layer', 'More flow, because mud lubricates'],
              right: 1,
              why: 'The plugged layer is thin, but all the flow must cross it. A thin, tight zone in series with good rock cuts the rate. That is skin in a plug.',
            },
            {
              do: 'Read the rate on the damaged plug',
              see: 'Only 0.5 cm³ a minute. Luz scrapes off the first quarter inch with a file and runs it again: back to almost 1.2.',
            },
            {
              do: 'Ask Luz what the field version of the file is',
              see: 'She says acid dissolves the plugged layer in a carbonate, or a hydraulic fracture bypasses it in sandstone. Both are jobs for a trained crew.',
            },
          ],
          record: 'In your own words: why can a thin damaged zone cut the rate of a whole well?',
          after: 'That is skin you can hold in your hand. Near the well every barrel has to pass through it.',
        },
      },
      {
        say: 'Before you report any rate, run three checks. Units: k in md, h and rw in feet, μ in cp. Size: is the answer close to wells nearby?',
        board: {
          title: 'Three checks on a rate',
          lines: [
            '1. Units: md, ft, psi, cp, rb/STB; rw in FEET',
            '2. Size: near the neighbors? A 10× gap is a red flag',
            '3. Direction: change one input, does q move the right way?',
          ],
        },
      },
      { say: 'Direction is the third check. Raise the skin and the rate must fall. Raise the viscosity and it must fall. If it rises, a sign is wrong somewhere.' },
      { say: "Write your inputs beside your answer, with their units. A reviewer can then find a slip in seconds, and so can you, a week later." },
      {
        check: {
          ask: 'Your spreadsheet says a 5 md well makes 9,000 STB/day, while its neighbors make 200 to 400. What is the best next step?',
          replies: ['Report it: the well is a star', 'Average it with the neighbors', 'Check the units, starting with the radius', 'Delete the neighbors’ data'],
          right: 2,
          why: 'A gap that large usually means a unit slip, and the radius in inches is the favorite. Check units before you believe a miracle.',
        },
      },
      { say: 'Another trap: the natural log, ln, not the base-ten log. On a calculator they sit side by side. Base ten gives a bottom 2.3 times too small.' },
      {
        note: {
          prompt: 'Write your own three-line checklist for a radial flow answer, with the one mistake you think you are most likely to make.',
          example: 'Radius in feet, not inches. Natural log, not log ten. Compare with the neighbors. My risk: …',
        },
      },
      { pause: PAUSE },
      { say: 'Next time we practice the other big number: how much oil and gas is down there, with real ranges, not one guess.' },
    ],
    recap: [
      'Skin adds to ln(re/rw) in the radial equation. A skin of +5 can cut a well’s rate by a third or more.',
      'Hole size is a diameter in inches. Halve it and divide by 12 to get rw in feet.',
      'Use the natural log, and check units, size against neighbors, and direction before you report.',
    ],
    words: [
      { term: 'formation damage', means: 'loss of permeability near the well, from mud, fine particles or scale' },
      { term: 'well spacing', means: 'the area drained by each well, such as 40 or 80 acres' },
      { term: 'stimulation', means: 'work that improves flow near the well, such as acidizing or hydraulic fracturing' },
      { term: 'sanity check', means: 'a quick test that an answer is the right size and moves the right way' },
    ],
    homework: {
      deed: 'Build a radial flow calculator with skin and run four cases',
      how: '1. In a free spreadsheet (Google Sheets or LibreOffice Calc), make input cells for k, h, drawdown, μ, B, hole size in inches, re and skin.\n2. Have the sheet turn hole size into rw in feet, and compute q and J.\n3. Run the lesson’s well with skin −3, 0, +5 and +10. Put the four rates in a small table.\n4. Under it, write two sentences on what skin is worth on this well. Save the file. (20–30 minutes.)',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'pete303-6',
    title: 'Practice: oil and gas in place with real ranges',
    minutes: 13,
    goals: [
      'Calculate gas in place as well as oil in place',
      'Use net pay, not gross thickness, and spot the other common slips',
      'Give a low, best and high estimate instead of one number',
    ],
    steps: [
      {
        say: 'In lesson two you met the volumetric method for oil. Today we practice it on gas, on net pay, and with a range, the way it is really reported.',
        board: {
          title: 'PETE 303 · Lesson 6: In-place ranges',
          lines: [
            'Gas in place: the same idea, new units',
            'Net pay, not the whole thickness',
            'Low, best and high: a range, not a guess',
            'The slips that make a field twice as big',
          ],
        },
      },
      {
        say: 'Gas works the same way: rock volume, pore space, gas share, then expand to the surface. The constant is now cubic feet per acre-foot.',
        board: {
          title: 'Gas in place',
          lines: [
            'G = 43,560 × A × h × φ × (1 − Sw) / Bgi',
            'A in acres, h net pay in ft, φ and Sw as fractions',
            'Bgi: reservoir ft³ per standard ft³ (scf)',
            'G in scf; 1 Bcf = 1,000,000,000 scf',
          ],
        },
      },
      { say: 'Bgi is small because gas squeezes. Deep, high-pressure gas might have a Bgi of 0.005: one cubic foot down there is 200 at the surface.' },
      { say: "Bgi comes from the gas’s pressure, temperature and its z-factor, usually from a lab report or a correlation. Here it is given." },
      {
        solve: {
          title: 'Gas in place',
          prompt: 'A gas field covers 320 acres with 40 ft of net pay. Porosity 0.15, water saturation 0.30, Bgi = 0.005 ft³/scf. Find G in billions of scf (Bcf).',
          answer: 11.71,
          tolerance: 0.05,
          unit: 'Bcf',
          hints: [
            '43,560 × 320 × 40 = 557,568,000 ft³ of rock. Multiply by 0.15 × 0.70 = 0.105.',
            '557,568,000 × 0.105 = 58,544,640 ft³ of gas in the rock. Divide by 0.005, then by a billion.',
          ],
          solution: 'Rock: 43,560 × 320 × 40 = 557,568,000 ft³. Gas space: × 0.15 × 0.70 = 58,544,640 ft³. At the surface: ÷ 0.005 = 11,708,928,000 scf ≈ 11.7 Bcf.',
          after: 'About 11.7 Bcf. A dry gas field with no water drive often recovers 70 to 90 percent of that, far more than oil.',
        },
      },
      {
        say: 'Now the thickness. A log shows 60 feet from top to bottom of the sand. That is gross. Shaly or tight streaks inside it will not flow.',
      },
      {
        lab: {
          title: 'Picking net pay from a core',
          at: 1,
          intro: 'Come to the core samples. Luz has laid out 60 feet of core with its lab porosity on tags. We pay only rock above 10 percent porosity.',
          steps: [
            {
              do: 'Walk the core from top to bottom',
              see: 'Clean tan sand, then a gray shaly band, then sand again, then a hard tight streak. The tags read 22, 6, 23, 4 and 21 percent.',
            },
            {
              do: 'Mark every foot above the 10 percent cutoff',
              ask: 'Luz counts 30 feet that pass the cutoff out of 60. What is the net-to-gross ratio?',
              replies: ['0.30', '0.50', '2.0'],
              right: 1,
              why: 'Net-to-gross is net pay over gross thickness: 30 / 60 = 0.50. Half the interval will flow. The other half holds little or no oil that will move.',
            },
            {
              do: 'Average porosity over the net feet only',
              see: 'Over the 30 net feet the porosity averages 22 percent. Averaged over all 60 it would be lower and paired with the wrong thickness.',
            },
            {
              do: 'Ask Luz who sets the cutoff',
              see: 'She says the team agrees it from core, logs and tests, and writes it down. A cutoff that changes from well to well is a slip, not a method.',
            },
          ],
          record: 'In your own words: why must the porosity you use match the thickness you use?',
          after: 'Net pay is a judgment, made with data and written down. Change the cutoff and every number after it moves.',
        },
      },
      {
        solve: {
          title: 'Oil in place on net pay',
          prompt: 'Use the core: 80 acres, gross 60 ft, net-to-gross 0.50, net porosity 0.22, Sw = 0.35, Boi = 1.15. Find N in millions of STB with `N = 7758·A·h·φ·(1 − Sw)/Boi`.',
          answer: 2.315,
          tolerance: 0.02,
          unit: 'million STB',
          hints: [
            'Net pay h = 60 × 0.50 = 30 ft. Oil share of pore space: 1 − 0.35 = 0.65.',
            '7758 × 80 × 30 × 0.22 × 0.65 = 2,662,546. Divide by 1.15.',
          ],
          solution: 'h = 60 × 0.5 = 30 ft. 7758 × 80 × 30 × 0.22 × 0.65 = 2,662,546 rb. ÷ 1.15 = 2,315,257 STB ≈ 2.32 million STB.',
          after: 'About 2.3 million barrels. With gross pay you would have said 4.6 million: the same field, twice the size on paper.',
        },
      },
      {
        say: 'The slips that double a field: gross for net, square feet for acres, a percent typed as 22 for 0.22, and Bo at today’s pressure for Boi.',
        board: {
          title: 'Slips that double a field',
          lines: [
            'Gross thickness used for net pay',
            'Porosity 22 typed for 0.22',
            'Water saturation used where (1 − Sw) belongs',
            'Today’s Bo used for the original Boi',
          ],
        },
      },
      {
        check: {
          ask: 'A colleague’s sheet says a 40-acre lease holds 900 million barrels. Which slip is the likeliest cause?',
          replies: ['Boi of 1.2 instead of 1.25', 'Porosity typed as 20 instead of 0.20', 'Sw of 0.30 instead of 0.32', 'Area of 40 instead of 41 acres'],
          right: 1,
          why: 'A percent typed as a whole number makes the answer 100 times too big. The others change the answer by a few percent at most.',
        },
      },
      {
        say: 'No one knows the area or saturation exactly. So engineers give three numbers: a low, a best and a high estimate, each from consistent inputs.',
        board: {
          title: 'Low, best, high',
          lines: [
            'Low: the area you are nearly sure of, lower φ',
            'Best: the most likely values',
            'High: the area that might be there, higher φ',
            'SPE-PRMS: 1P, 2P, 3P for reserves',
          ],
        },
      },
      { say: 'The industry’s common rules are the SPE Petroleum Resources Management System, PRMS. Proved is 1P; add probable for 2P, possible for 3P.' },
      { say: 'Where probabilities are used, proved means at least a 90 percent chance of getting that much or more. That is called P90.' },
      {
        check: {
          ask: 'Under PRMS, which reserves figure is the most certain?',
          replies: ['3P, proved plus probable plus possible', '2P, proved plus probable', '1P, proved', 'Resources in place'],
          right: 2,
          why: 'Proved (1P) is the low, most certain case. Each step up to 2P and 3P adds volume that is less certain to be recovered.',
        },
      },
      { say: "Check yourself with one acre-foot first: 7758 × φ × (1 − Sw) / Boi is barrels per acre-foot." },
      { say: "For oil that is usually a few hundred to about 2,000 barrels per acre-foot. Far outside that range, look for a slip." },
      {
        explain: {
          ask: 'In your own words: why do engineers report a low, best and high estimate instead of one number?',
          look: ['uncertain', 'area', 'range', 'decision', 'risk'],
          model: 'Area, pay and saturation are never known exactly. A range shows how big the field might be and how sure we are, so managers can weigh the risk before they spend.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time: back to the well test, with a real buildup to read, including the skin you used today.' },
    ],
    recap: [
      'Gas in place: G = 43,560·A·h·φ·(1 − Sw)/Bgi, in scf. Gas fields recover a larger share than oil fields.',
      'Use net pay and the porosity averaged over the same net feet. Write the cutoff down.',
      'Report a low, best and high case. Under SPE-PRMS, reserves are 1P, 2P and 3P, and 1P is the most certain.',
    ],
    words: [
      { term: 'net pay', means: 'the part of a reservoir thick enough and good enough to produce' },
      { term: 'net-to-gross', means: 'net pay divided by the gross thickness of the interval' },
      { term: 'cutoff', means: 'a limit, such as minimum porosity, used to decide what counts as pay' },
      { term: 'gas formation volume factor', means: 'Bg: reservoir volume of gas per standard cubic foot at the surface' },
      { term: 'SPE-PRMS', means: 'the industry’s common system for classifying resources and reserves' },
      { term: 'P90', means: 'a value with at least a 90 percent chance of being met or exceeded' },
    ],
    homework: {
      deed: 'Make a low, best and high in-place sheet for one field',
      how: '1. In a spreadsheet, make three columns: Low, Best, High. Rows: area (acres), net pay (ft), porosity, Sw, Boi.\n2. Fill them for an invented oil field, keeping each column consistent (low area with low porosity).\n3. Compute N for each column, and barrels per acre-foot for each as a check.\n4. Add one line saying which input moves the answer most. Save the file. (20–30 minutes.)',
      link: 'https://www.spe.org/en/industry/reserves/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'pete303-7',
    title: 'Practice: reading a buildup for k and skin',
    minutes: 14,
    goals: [
      'Pick the right straight line on a Horner plot and read its slope',
      'Calculate permeability and skin from a buildup',
      'Catch the two errors that wreck a test: the wrong line and the wrong rate',
    ],
    steps: [
      {
        say: 'In lesson three you saw a buildup and found k from the slope. Today you read a whole test, k and skin, as an analyst would.',
        board: {
          title: 'PETE 303 · Lesson 7: Read a buildup',
          lines: [
            'Find the straight line, not just any line',
            'k from the slope',
            'Skin from p at one hour',
            'Two errors that wreck a test',
          ],
        },
      },
      {
        lab: {
          title: 'Choosing the straight line',
          at: 0,
          intro: 'Come to the demonstration table. A buildup is plotted large on the slate board: pressure against log of Horner time. Let us find the line.',
          steps: [
            {
              do: 'Look at the first points after shut-in',
              see: 'The first few points climb steeply and curve. They fall well below any straight line through the later points.',
            },
            {
              do: 'Lay a ruler along the steep early points',
              ask: 'A line through those first points has twice the slope of the middle. Use it, and what happens to the k you calculate?',
              replies: ['k comes out about half the truth', 'k comes out twice the truth', 'k comes out right'],
              right: 0,
              why: 'k is inversely proportional to slope. Twice the slope gives half the permeability. The early points are wellbore storage, fluid in the hole, not rock.',
            },
            {
              do: 'Lay the ruler along the middle points',
              see: 'Six points from one hour to fifty hours fall on one straight line. Its slope reads 45 psi for one log cycle.',
            },
            {
              do: 'Check the late points',
              see: 'The very last points begin to flatten. The pressure wave is feeling the edge of the drainage area. They are left out of the slope too.',
            },
          ],
          record: 'Write how you told the storage points from the radial flow points on the plot.',
          after: 'Analysts also use a log-log derivative plot to find radial flow: it goes flat there. Software draws it, but you should know what it means.',
        },
      },
      {
        say: 'Here is the test. Flow rate 250 STB a day, B of 1.2, viscosity 0.9 cp, 25 feet of pay. Slope 45 psi per cycle. Flowing pressure was 1,850.',
        board: {
          title: 'The test data',
          lines: [
            'q = 250 STB/d, B = 1.2, μ = 0.9 cp, h = 25 ft',
            'm = 45 psi/cycle (from the straight line)',
            'pwf at shut-in = 1,850 psi',
            'p1hr on the line = 2,450 psi',
            'φ = 0.15, ct = 15 × 10⁻⁶ /psi, rw = 0.3 ft',
          ],
        },
      },
      {
        solve: {
          title: 'Permeability from the slope',
          prompt: 'Use `k = 162.6·q·B·μ / (m·h)` with q = 250 STB/d, B = 1.2, μ = 0.9 cp, m = 45 psi/cycle, h = 25 ft. Find k in md.',
          answer: 39.02,
          tolerance: 0.3,
          unit: 'md',
          hints: [
            'Top: 162.6 × 250 × 1.2 × 0.9 = 43,902.',
            'Bottom: 45 × 25 = 1,125. Divide.',
          ],
          solution: 'Top = 162.6 × 250 × 1.2 × 0.9 = 43,902. Bottom = 45 × 25 = 1,125. k = 43,902 / 1,125 ≈ 39 md.',
          after: 'About 39 md. That is good rock. So why is this well a poor producer? Skin will tell us.',
        },
      },
      {
        say: 'Skin comes from the gap between the line at one hour and the flowing pressure, in units of the slope. Then a correction for the rock.',
        board: {
          title: 'Skin from a buildup',
          lines: [
            's = 1.151 × [ (p1hr − pwf)/m − log(k/(φ·μ·ct·rw²)) + 3.23 ]',
            'log here is base ten',
            'p1hr: read off the straight line at Δt = 1 hr',
          ],
        },
      },
      { say: 'Watch the log. This one is base ten, unlike the natural log in the rate equation. The formula was built that way. Use what it says.' },
      { say: "The 3.23 and the 1.151 come from the units and from changing natural logs to base ten. You do not need to derive them, only to use them right." },
      {
        solve: {
          title: 'Skin from the same test',
          prompt: 'p1hr = 2,450 psi, pwf = 1,850 psi, m = 45 psi/cycle. With k = 39 md, log(k/(φ·μ·ct·rw²)) = 8.33. Find the skin s.',
          answer: 9.48,
          tolerance: 0.1,
          hints: [
            '(p1hr − pwf)/m = 600 / 45 = 13.33.',
            '13.33 − 8.33 + 3.23 = 8.23. Multiply by 1.151.',
          ],
          solution: '(2,450 − 1,850)/45 = 13.33. 13.33 − 8.33 + 3.23 = 8.23. s = 1.151 × 8.23 ≈ 9.5.',
          after: 'A skin near +9.5. Good rock, badly damaged near the well. That is a candidate for stimulation, which is next unit’s kind of decision.',
        },
      },
      {
        check: {
          ask: 'The test is reread with p1hr taken from the curved early points (2,300 psi) instead of the straight line. What happens to the skin?',
          replies: ['It is overestimated', 'It is underestimated', 'It does not change', 'It becomes exactly zero'],
          right: 1,
          why: 'A lower p1hr makes (p1hr − pwf) smaller, so the skin comes out too low. p1hr must be read off the straight line, extended back to one hour if needed.',
        },
      },
      {
        say: 'The second error is the rate. The q in these formulas is the steady rate just before shut-in. Use a monthly average after downtime and k is wrong.',
        board: {
          title: 'Two errors that wreck a test',
          lines: [
            '1. The wrong line: storage or boundary points',
            '2. The wrong rate: not the steady rate before shut-in',
            'Also: a gauge not at the perforations',
            'Check: does k match the core and the neighbors?',
          ],
        },
      },
      { say: 'Check yourself against other data. Core said about 35 to 50 md here. The test said 39. They agree, so I trust the slope, and the skin with it.' },
      { say: "Software such as pressure transient analysis packages does this fitting today. It still needs you to judge which line is real." },
      {
        check: {
          ask: 'A test gives k = 400 md, but core from the same sand averaged 30 md. What should you suspect first?',
          replies: ['The core is always wrong', 'The slope was read too flat, or the rate was too high', 'The reservoir changed overnight', 'Nothing: tests and cores never agree'],
          right: 1,
          why: 'A k ten times the core is a warning. A slope read from late, flattening points, or a rate that was not the real rate before shut-in, can each inflate k. Recheck both.',
        },
      },
      { say: 'Tests and cores do differ for real reasons. A test sees a large volume, with fractures in it. A core is a few inches. But tenfold needs a reason.' },
      { say: "Last, think about what the skin means in barrels. With s near 9.5, this well may make less than half of what clean rock would give." },
      { say: "That is the answer a manager wants: not just k and s, but how many barrels a day are being lost, and whether a fix would pay." },
      {
        explain: {
          ask: 'In your own words: how can a well have good permeability and still be a poor producer?',
          look: ['skin', 'damage', 'near the well', 'pressure drop', 'stimulation'],
          model: 'Permeability describes the rock far out. Skin describes the thin zone next to the well. If that zone is damaged, most of the pressure is lost there and the rate falls, even though the rock beyond is good.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time we practice decline curves, with the forms real wells follow, and the unit mix-up that ruins most forecasts.' },
    ],
    recap: [
      'Use only the radial flow straight line. Early points are storage, late points feel the boundary.',
      'k = 162.6·q·B·μ/(m·h), with q the steady rate before shut-in.',
      'Skin: s = 1.151·[(p1hr − pwf)/m − log(k/(φμct·rw²)) + 3.23], with p1hr read off the straight line.',
      'Check k against core and neighbors. A tenfold gap needs a reason.',
    ],
    words: [
      { term: 'p1hr', means: 'the pressure on the straight line at one hour of shut-in, used for skin' },
      { term: 'total compressibility', means: 'ct: how much the rock and fluids shrink per psi of pressure' },
      { term: 'derivative plot', means: 'a log-log plot of the pressure change rate; flat in radial flow' },
      { term: 'log cycle', means: 'a tenfold step in time on a log scale, such as 1 to 10 hours' },
    ],
    homework: {
      deed: 'Make a Horner plot from real-style data and find k',
      how: '1. In a spreadsheet, enter this buildup (flowing time 100 hr). Δt in hours, pressure in psi: 0.1, 1990 · 0.25, 2260 · 1, 2450 · 2, 2463 · 5, 2481 · 10, 2493 · 20, 2505 · 50, 2519.\n2. Add a column for Horner time (100 + Δt)/Δt and plot pressure against it on a log axis.\n3. Find the straight part, measure its slope per log cycle, and compute k with q = 250, B = 1.2, μ = 0.9, h = 25.\n4. Write which points you left out and why. Save the file and chart. (25–40 minutes.)',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'pete303-8',
    title: 'Practice: decline curves that real wells follow',
    minutes: 13,
    goals: [
      'Forecast a rate with a hyperbolic Arps decline',
      'Tell nominal from effective decline and convert between them',
      'Calculate cumulative production to an economic limit and check it',
    ],
    steps: [
      {
        say: 'In lesson three you used exponential decline. Most real wells, and nearly all shale wells, fall fast and then flatten. Today: hyperbolic decline.',
        board: {
          title: 'PETE 303 · Lesson 8: Real declines',
          lines: [
            'Hyperbolic decline: steep, then flatter',
            'Nominal and effective: two ways to say a rate',
            'Cumulative to the limit',
            'The forecast mistakes that inflate reserves',
          ],
        },
      },
      {
        say: 'Arps gave one family. The exponent b sets the shape. At b = 0 it is exponential. Between 0 and 1 it is hyperbolic. At b = 1, harmonic.',
        board: {
          title: 'The Arps family',
          lines: [
            'q = qi / (1 + b·Di·t)^(1/b)',
            'b = 0: exponential, q = qi·e^(−Di·t)',
            '0 < b < 1: hyperbolic · b = 1: harmonic',
            'Di: initial nominal decline, per year',
          ],
        },
      },
      { say: 'Worked case. qi of 500 barrels a day, Di of 0.8 a year, b of 0.5. After two years: 1 + 0.5 × 0.8 × 2 is 1.8. The power is 1 over 0.5, which is 2.' },
      {
        solve: {
          title: 'A hyperbolic rate',
          prompt: 'qi = 500 bbl/day, Di = 0.8 per year, b = 0.5. Find the rate after t = 2 years with `q = qi / (1 + b·Di·t)^(1/b)`.',
          answer: 154.3,
          tolerance: 0.6,
          unit: 'bbl/day',
          hints: [
            '1 + 0.5 × 0.8 × 2 = 1.8, and 1/b = 2.',
            '1.8² = 3.24. Divide 500 by 3.24.',
          ],
          solution: '1 + b·Di·t = 1 + 0.5 × 0.8 × 2 = 1.8. (1.8)^(1/0.5) = 1.8² = 3.24. q = 500 / 3.24 ≈ 154 bbl/day.',
          after: 'About 154. An exponential at the same Di would be at 101. The b value carries a lot of barrels.',
        },
      },
      {
        say: 'Now a mix-up that confuses even working engineers. A decline of 0.5 per year in the formula is the nominal rate. It does not lose 50 percent a year.',
        board: {
          title: 'Nominal and effective decline',
          lines: [
            'Nominal D: the rate in the formula, per year',
            'Effective d: the share actually lost in a year',
            'Exponential: d = 1 − e^(−D)',
            'D = 0.5/yr → d = 1 − e^(−0.5) = 39.3%',
            'Monthly D × 12 = yearly D (nominal only)',
          ],
        },
      },
      {
        check: {
          ask: 'A report says a well declines 40 percent a year, effective. You put D = 0.40 into q = qi·e^(−Dt). What goes wrong?',
          replies: ['Nothing; they are the same', 'Your forecast declines too fast', 'Your forecast declines too slowly', 'The formula will not run'],
          right: 2,
          why: 'D = 0.40 nominal loses only 1 − e^(−0.4) = 33 percent a year. To lose 40 percent you need D = −ln(0.60) = 0.51. Mixing them up overstates reserves.',
        },
      },
      {
        say: 'Cumulative to a limit, for exponential, is the drop in rate over D. Remember the days: D is per year, rates are per day, so multiply by 365.',
      },
      {
        solve: {
          title: 'Barrels to the limit',
          prompt: 'A well makes 300 bbl/day and declines exponentially at D = 0.4 per year (nominal). Its economic limit is 60 bbl/day. How many barrels will it produce from now to the limit? Use `Np = (q − qlimit)/D × 365`.',
          answer: 219000,
          tolerance: 500,
          unit: 'bbl',
          accept: ['219 thousand'],
          hints: [
            '300 − 60 = 240 bbl/day. Divide by 0.4.',
            '240 / 0.4 = 600, in bbl/day·years. Multiply by 365 days.',
          ],
          solution: 'Np = (300 − 60)/0.4 × 365 = 600 × 365 = 219,000 bbl. Time to get there: ln(300/60)/0.4 = 1.609/0.4 ≈ 4.0 years.',
          after: 'About 219,000 barrels over four years. Check: the average rate is about 150 a day; 150 × 365 × 4 is 219,000. It agrees.',
        },
      },
      { say: 'That last step is the check I want you to always make. Average rate times time should land near your cumulative. If not, look for a slip.' },
      { say: "Plot the forecast on the same chart as the history, too. A forecast that jumps up or down where the history ends has a slip in it." },
      {
        say: 'Now the mistakes that inflate reserves. Shale wells can fit b above 1 for their first years. Run that out for decades and the reserves never end.',
        board: {
          title: 'Forecast mistakes',
          lines: [
            'b > 1 run forever: reserves with no end',
            'Fix: switch to a terminal decline, often 5–10%/yr',
            'Fitting through a shut-in or a choke change',
            'Effective typed where nominal belongs',
          ],
        },
      },
      { say: 'Common practice is to switch to an exponential tail once the decline slows to a set yearly value. The value is a judgment. Write it down.' },
      { say: 'Second mistake: fitting through events. A month with the well shut in, or a new pump, is not decline. Mark those points and leave them out of the fit.' },
      { say: "Third: units of time. If your sheet runs in months, divide the yearly D by 12, or use months for t. Mix them and the well dies twelve times too fast." },
      {
        check: {
          ask: 'A well’s rate dropped to zero for a month because a pipeline was down, then came back. How should that month be handled in the fit?',
          replies: ['Fit right through it', 'Double the next month', 'Leave it out of the fit and note why', 'Start the forecast from zero'],
          right: 2,
          why: 'A shut-in month is an operating event, not reservoir decline. Leaving it out, with a written reason, keeps the fit honest.',
        },
      },
      {
        lab: {
          title: 'A decline on the slate board',
          at: 0,
          intro: 'Come to the demonstration table. Three years of one shale well’s monthly rates are on the slate board, on a log scale. Let us fit it.',
          steps: [
            {
              do: 'Plot the rates on a log scale against time',
              see: 'The line is not straight: it falls steeply the first year, then bends flatter. An exponential would be a straight line on this plot.',
            },
            {
              do: 'Try b = 0, then b = 1.3, then b = 0.8',
              ask: 'b = 1.3 fits the three years best. What should you do before forecasting thirty years with it?',
              replies: ['Nothing; the best fit wins', 'Set a terminal decline so the tail turns exponential', 'Switch to b = 0 from day one'],
              right: 1,
              why: 'A b above 1 can fit early transient flow, but run forever its reserves have no limit. A terminal decline keeps the late life realistic.',
            },
            {
              do: 'Add a terminal decline of 8 percent a year',
              see: 'The tail turns into a straight line on the log plot. The thirty-year total drops by about a fifth, and now it is a number you can defend.',
            },
          ],
          after: 'Engineers fit these in spreadsheets and in commercial decline software. The thinking is the same: shape, events, a sensible tail.',
        },
      },
      {
        note: {
          prompt: 'Write the difference between nominal and effective decline, with one example of each, so you never mix them again.',
          example: 'Nominal D is the rate in the formula; effective d is the share lost in a year. D = 0.5 nominal is …',
        },
      },
      { pause: PAUSE },
      { say: 'That ends the practice unit. Next unit, On the Job: real requests from real managers, and the reports, tools and standards behind them.' },
    ],
    recap: [
      'Arps: q = qi/(1 + b·Di·t)^(1/b). b = 0 is exponential, b = 1 harmonic, between them hyperbolic.',
      'Nominal D is in the formula; effective decline d = 1 − e^(−D) for exponential. Do not mix them.',
      'Exponential cumulative: Np = (q − qlimit)/D × 365. Check it with average rate × time.',
      'Leave shut-ins out of the fit, and cap a b above 1 with a terminal decline.',
    ],
    words: [
      { term: 'hyperbolic decline', means: 'an Arps decline with b above 0: steep early, flatter later (shale fits can exceed 1)' },
      { term: 'b-factor', means: 'the Arps exponent that sets the shape of the decline' },
      { term: 'nominal decline', means: 'the decline rate D used inside the Arps formulas' },
      { term: 'effective decline', means: 'the share of the rate actually lost over a period, such as a year' },
      { term: 'terminal decline', means: 'the exponential tail a forecast switches to late in a well’s life' },
      { term: 'EUR', means: 'estimated ultimate recovery: everything a well will produce over its life' },
    ],
    homework: {
      deed: 'Build an Arps sheet and compare three b values over ten years',
      how: '1. In a spreadsheet, list months 0 to 120 in one column.\n2. Next to them compute rates for qi = 500 bbl/day, Di = 0.8 per year, with b = 0, 0.5 and 1 (t in years is months ÷ 12; for b = 0 use qi·e^(−Di·t), since the hyperbolic formula divides by b).\n3. Sum each column × 30.4 days for a ten-year cumulative, and chart the three curves on a log axis.\n4. Write two sentences: how much do the totals differ, and what does that say about choosing b? Save the file. (25–35 minutes.)',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'pete303-9',
    title: 'On the job: a reserves update for the lender',
    minutes: 14,
    goals: [
      'Describe how a reserves estimate is built from public and company data',
      'Calculate remaining reserves for a well from its decline and limit',
      'Explain the SEC price rule and why honest booking matters',
    ],
    steps: [
      {
        say: 'Welcome to unit three, On the Job. Each lesson is a real request. Today’s comes from a small operator’s bank, and it is due Friday.',
        board: {
          title: 'PETE 303 · Lesson 9: The reserves update',
          lines: [
            'The request: updated reserves for a lease',
            'The data: production history and costs',
            'The rules: SPE-PRMS and, if public, the SEC',
            'The deliverable: a table and a short memo',
          ],
        },
      },
      { say: 'Here is the email. “Our lender needs updated proved reserves on the Mesa lease before the loan review. Six wells. Can you have it by Friday?”' },
      { say: 'Small producers often borrow against their reserves. The bank lends a share of their value, and checks the estimate at least once a year, often twice.' },
      {
        say: 'Start with the data. In the U.S., most states publish monthly production by lease or well for free. Texas does it through its Railroad Commission.',
        board: {
          title: 'What you gather',
          lines: [
            'Monthly oil, gas and water by well (state site, company)',
            'Operating costs per well per month (accounting)',
            'Ownership: working and net revenue interest',
            'Price, and the differential to the benchmark',
            'Any events: workovers, shut-ins, new pumps',
          ],
        },
      },
      { say: 'Then the work you practiced: fit a decline to each well, set a terminal decline, find the economic limit, and sum each well’s barrels to that limit.' },
      {
        solve: {
          title: 'Remaining reserves for one well',
          prompt: 'Mesa #3 makes 120 bbl/day today, declining exponentially at D = 0.3 per year. Its economic limit is 15 bbl/day. How many barrels remain? Use `Np = (q − qlimit)/D × 365`.',
          answer: 127750,
          tolerance: 300,
          unit: 'bbl',
          hints: [
            '120 − 15 = 105. Divide by 0.3.',
            '105 / 0.3 = 350. Multiply by 365.',
          ],
          solution: 'Remaining = (120 − 15)/0.3 × 365 = 350 × 365 = 127,750 bbl. Time: ln(120/15)/0.3 = 2.079/0.3 ≈ 6.9 years. Check: the true average rate is 105 / ln 8 ≈ 50.5 a day, and 50.5 × 365 × 6.9 ≈ 127,000. It agrees.',
          after: 'About 128,000 barrels. That is the gross figure for the well. The owner’s share is that times its net revenue interest.',
        },
      },
      {
        say: 'Which price? For public companies, the SEC sets it. Use the average of the first-day-of-the-month prices over the past twelve months.',
        board: {
          title: 'The SEC price rule (U.S.)',
          lines: [
            'Price: average of 12 first-of-month prices',
            'Costs: current costs, not hoped-for savings',
            'Proved: reasonable certainty, from data',
            'Undeveloped (PUD): a plan to drill within 5 years',
          ],
        },
      },
      { say: 'A bank may use its own price deck, often lower. Write which price you used on the first page. A reader must never have to guess.' },
      {
        check: {
          ask: 'Under SEC rules, which oil price goes into a U.S. public company’s year-end proved reserves?',
          replies: ['The highest price of the year', 'The analyst’s forecast for next year', 'The 12-month average of first-day-of-the-month prices', 'The price on December 31 alone'],
          right: 2,
          why: 'Since year-end 2009 the SEC has required the unweighted average of the first-day-of-the-month prices for the prior twelve months. It smooths out one bad or good day.',
        },
      },
      { say: "Now ethics. In 2004 Shell cut its proved reserves by about a fifth, after booking volumes the rules did not support." },
      { say: "The SEC fined it 120 million dollars, and its top leaders left. Reserves are trusted numbers, and the law treats them that way." },
      { say: 'The lesson is plain. Book what the data supports. If someone pushes for a bigger number, show your basis in writing, and do not move it without data.' },
      {
        check: {
          ask: 'Your manager asks you to raise b on every well “to help the loan.” The data does not support it. What do you do?',
          replies: ['Raise it quietly', 'Keep the supported fit and explain the basis in writing', 'Quit on the spot', 'Delete the wells that look weak'],
          right: 1,
          why: 'Reserves must rest on data. Explain the fit and its basis in writing, and offer what data could change it. SPE’s code of conduct and the law both expect this.',
        },
      },
      {
        say: 'The deliverable is a table and a memo. One row a well: rate today, decline, limit, remaining reserves, net to the owner. Totals at the bottom.',
        board: {
          title: 'The memo, one page',
          lines: [
            'Purpose and effective date',
            'Price, costs and method used',
            'Table: well, rate, decline, limit, reserves',
            'Total, and the main uncertainties',
          ],
        },
      },
      { say: 'Large companies and banks often hire independent firms to audit or prepare reserves. Your memo should be clear enough for one to follow.' },
      {
        note: {
          prompt: 'Write the four things you would put on the first page of a reserves memo so a reader never has to guess.',
          example: 'The effective date, the price used, the cost basis, …',
        },
      },
      { pause: PAUSE },
      { say: 'Next request: a well that underperforms its neighbors. The production engineer wants a test, and a decision.' },
    ],
    recap: [
      'A reserves update combines production history, costs, ownership and price, fitted well by well to an economic limit.',
      'U.S. public companies use the SEC price: the 12-month average of first-day-of-the-month prices.',
      'Book what the data supports, write the basis down, and do not move it under pressure.',
    ],
    words: [
      { term: 'reserve-based lending', means: 'a loan whose size is set by the value of a company’s reserves' },
      { term: 'price deck', means: 'the set of future prices used in an evaluation' },
      { term: 'PUD', means: 'proved undeveloped reserves: proved volumes that still need wells drilled' },
      { term: 'effective date', means: 'the date a reserves estimate is made as of' },
      { term: 'reserves audit', means: 'an independent firm’s review of a company’s reserves estimate' },
    ],
    homework: {
      deed: 'Read a real company’s proved reserves table on SEC EDGAR',
      how: '1. Go to SEC EDGAR full-text search and open the latest annual report (Form 10-K) of a U.S. oil and gas producer.\n2. Find the proved reserves table. Note total proved reserves, the split between developed and undeveloped, and the oil price the company used.\n3. Find who audited or prepared the reserves, if named.\n4. Write a five-line summary in a document and save it. (25–40 minutes.)',
      link: 'https://www.sec.gov/edgar/search/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'pete303-10',
    title: 'On the job: test a weak well and decide on a fix',
    minutes: 14,
    goals: [
      'Plan a buildup test with its safety steps and paperwork',
      'Choose a stimulation that fits the rock and the skin',
      'Work out a job’s payback and report the decision',
    ],
    steps: [
      {
        say: 'Today’s request comes from the production engineer: “Mesa #5 makes 40 a day. Its neighbors make 90. Rock looks the same. What is wrong?”',
        board: {
          title: 'PETE 303 · Lesson 10: The weak well',
          lines: [
            'The question: rock problem or well problem?',
            'The test: a buildup, planned and safe',
            'The fix: matched to the rock',
            'The answer: payback, then an email',
          ],
        },
      },
      { say: 'First, cheap checks. Is the pump working? Is the choke right? Is there scale or paraffin in the tubing? Many “reservoir” problems are hardware.' },
      { say: 'The pumper finds the pump healthy and the lines clear. So the question is the rock or the zone next to the well. A buildup test can answer it.' },
      {
        say: 'Plan the test on paper first. A steady rate before shut-in, gauges at the perforations, and a shut-in long enough to reach radial flow.',
        board: {
          title: 'Test plan',
          lines: [
            'Flow steady for several days; record the rate',
            'Run memory gauges on slickline to the perfs',
            'Shut in long enough to see radial flow',
            'Pull gauges; read data in test software',
            'Cost: rigging, gauges, and lost oil while shut in',
          ],
        },
      },
      {
        lab: {
          title: 'A gauge run on the model rig',
          at: 2,
          intro: 'Come to the drill model. Wendell has rigged it as a well with slickline. We will run a pressure gauge, like a crew would.',
          steps: [
            {
              do: 'Hold the morning safety meeting',
              see: 'Wendell walks the crew through the job safety analysis: pressure, pinch points, dropped objects and gas. Anyone may stop the job if unsafe.',
            },
            {
              do: 'Install and pressure-test the lubricator',
              ask: 'Why test the lubricator before opening the well to it?',
              replies: ['To check the gauge battery', 'To prove it will hold well pressure before anyone relies on it', 'To clean the tubing'],
              right: 1,
              why: 'The lubricator lets tools go in and out of a live well. If it leaks under pressure, gas and oil escape at the surface. It is tested first, every time.',
            },
            {
              do: 'Run the gauges to the perforations',
              see: 'The line counter reads the depth as the gauges go down. Wendell stops them just above the perforations and the well flows on.',
            },
            {
              do: 'Shut the well in and wait',
              see: 'Three days later the gauges come up. On the plot the early storage hump passes and a clear straight line appears after about an hour.',
            },
          ],
          record: 'Write two safety steps from the gauge run and why each matters.',
          after: 'Slickline crews do this every day. The engineer plans it; the crew runs it, under its own safety rules.',
        },
      },
      { say: 'The test gives k of 39 md and a skin near +9.5, the very numbers you worked in lesson seven. Good rock, damaged near the well.' },
      { say: "Check it against the drilling report. The well lost mud into this sand while it was drilled. That fits a damaged zone near the wellbore." },
      {
        say: 'Match the fix to the rock. Carbonates dissolve in hydrochloric acid. Sandstones need a mud acid with hydrofluoric. Tight rock often needs a fracture.',
        board: {
          title: 'Choosing the fix',
          lines: [
            'Carbonate, damaged: matrix acid (HCl)',
            'Sandstone, damaged: HCl then HCl–HF mud acid',
            'Low k, or deep damage: hydraulic fracture',
            'Scale or paraffin: clean the tubing first',
          ],
        },
      },
      { say: 'Acid is dangerous: corrosive, and hydrofluoric acid most of all. It is pumped by trained service crews in full protective gear. Never by hand.' },
      {
        check: {
          ask: 'Mesa #5 is a sandstone with k = 39 md and skin of +9.5 from drilling mud. Which fix fits best first?',
          replies: ['A large hydraulic fracture', 'A sandstone matrix acid job', 'A bigger pump', 'Nothing: shut it in'],
          right: 1,
          why: 'The rock is good and the damage is near the well, so a matrix acid treatment to remove it fits. A fracture is for low permeability or damage too deep to dissolve.',
        },
      },
      { say: 'Now money. Removing the skin could roughly double the rate, from 40 to about 88. Oil nets 45 dollars a barrel after royalties and costs.' },
      { say: "Where does 88 come from? The rate scales with 1 / (ln(re/rw) + s). With a log near 7.8, going from s of 9.5 to 0 multiplies the rate by about 2.2." },
      {
        solve: {
          title: 'Payback on the acid job',
          prompt: 'The acid job costs $180,000. The rate rises from 40 to 88 bbl/day, and each extra barrel nets $45. How many days of extra production pay for the job?',
          answer: 83.3,
          tolerance: 0.5,
          unit: 'days',
          hints: [
            'Extra oil: 88 − 40 = 48 bbl/day.',
            '48 × $45 = $2,160 a day. Divide $180,000 by it.',
          ],
          solution: 'Extra = 88 − 40 = 48 bbl/day. 48 × 45 = $2,160/day. Payback = 180,000 / 2,160 ≈ 83 days, under three months.',
          after: 'Under three months. Most operators would approve that, if the risk of the job not working is small.',
        },
      },
      {
        check: {
          ask: 'A colleague says, “Payback is 83 days, so it cannot lose.” What is missing?',
          replies: ['Nothing; payback says everything', 'The chance the job fails and the rate does not rise', 'The color of the acid', 'The well’s depth in meters'],
          right: 1,
          why: 'Payback assumes the rate rises as planned. Jobs sometimes fail or the gain fades. A sound case says how sure you are, and what you would watch afterward.',
        },
      },
      {
        say: 'Last, the answer goes to the engineer by email. Lead with the decision, then the evidence, the cost, the payback and the risk.',
        board: {
          title: 'The email',
          lines: [
            'Decision: recommend a sandstone acid job',
            'Evidence: k 39 md, skin +9.5 from the buildup',
            'Gain: about 48 bbl/day; cost $180,000',
            'Payback: about 83 days; risk and next check',
          ],
        },
      },
      {
        explain: {
          ask: 'In your own words: why test a weak well before treating it, instead of pumping acid straight away?',
          look: ['skin', 'permeability', 'damage', 'cost', 'right fix'],
          model: 'A weak well might have poor rock, hardware trouble or near-well damage. The test separates them. Acid helps only damage, so testing first avoids spending money on a fix that cannot work.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time: a whole field of pumping wells, and the morning list a lift engineer works through.' },
    ],
    recap: [
      'Rule out hardware first. Then a buildup test separates poor rock from near-well damage.',
      'Plan the test, and run it under a job safety analysis. Acid and pressure work belong to trained crews.',
      'Match the fix to the rock and skin, then show payback, risk and what you will watch afterward.',
    ],
    words: [
      { term: 'slickline', means: 'a single steel wire used to run tools such as gauges in and out of a well' },
      { term: 'lubricator', means: 'pressure-tight pipe on the wellhead that lets tools enter a live well' },
      { term: 'job safety analysis', means: 'a written review of a job’s steps, hazards and controls before work starts' },
      { term: 'matrix acidizing', means: 'pumping acid below fracture pressure to dissolve damage near the well' },
      { term: 'mud acid', means: 'a mix of hydrochloric and hydrofluoric acid used on sandstone damage' },
      { term: 'payback', means: 'the time for added income to repay a job’s cost' },
    ],
    homework: {
      deed: 'Write a one-page test plan and a decision email for a weak well',
      how: '1. Invent a well that makes half of its neighbors. In a document, write a test plan: purpose, cheap checks first, test steps, safety points, how long, and what it costs in lost oil.\n2. Assume the test shows damage. Pick a fix and compute payback with your own numbers.\n3. Write the five-line email to the engineer: decision, evidence, gain, payback, risk.\n4. Save the page. (25–40 minutes.)',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'pete303-11',
    title: 'On the job: the morning list of pumping wells',
    minutes: 13,
    goals: [
      'Read a rod pump’s dynamometer card for the common problems',
      'Calculate pump displacement and pump efficiency',
      'Write a clear work request and keep the crew safe around a pumping unit',
    ],
    steps: [
      {
        say: 'Today you are the lift engineer for twelve rod-pumped wells. Three are down on rate this morning. The foreman wants to know which to fix first.',
        board: {
          title: 'PETE 303 · Lesson 11: The morning list',
          lines: [
            'Three wells down on rate',
            'The tools: dyno cards and fluid levels',
            'The numbers: displacement and efficiency',
            'The output: a ranked work request',
          ],
        },
      },
      { say: 'Most U.S. oil wells are on rod pumps, the nodding pumpjacks you see from the road. Many now have controllers that record data every stroke.' },
      {
        say: 'A dynamometer card plots the load on the rods against their position over one stroke. Its shape tells you what the pump is doing down the hole.',
        board: {
          title: 'Reading a downhole card',
          lines: [
            'Full rectangle: pump filling, working well',
            'Lower-right corner cut off: fluid pound',
            'Rounded, gradual cut: gas interference',
            'Thin sliver: pump worn, or a hole in the tubing',
          ],
        },
      },
      {
        lab: {
          title: 'Three cards for three wells',
          at: 0,
          intro: 'Come to the demonstration table. The controller cards for the three slow wells are up on the slate board. Read each one.',
          steps: [
            {
              do: 'Read the card for Mesa #2',
              ask: 'Its downstroke drops sharply partway, like a corner cut off. The fluid level is near the pump. What is it?',
              replies: ['Fluid pound: the pump is not filling', 'A perfect card', 'A parted rod'],
              right: 0,
              why: 'The pump is pumping faster than the well can feed it. The plunger hits fluid partway down. Slow the unit, or let the controller idle it longer.',
            },
            {
              do: 'Read the card for Mesa #7',
              see: 'A thin flat sliver at low load. The rods carry almost no fluid weight. That looks like a parted rod or a stuck-open valve: work for a rig crew.',
            },
            {
              do: 'Read the card for Mesa #9',
              ask: 'A rounded cut on the downstroke, and the casing gas pressure is high. What is it?',
              replies: ['Fluid pound', 'Gas interference', 'Too much fluid'],
              right: 1,
              why: 'Gas in the pump compresses before the valve opens, so the load falls off gradually. A gas separator below the pump, or venting the casing, often helps.',
            },
          ],
          record: 'Write the three wells in the order you would fix them, with one reason each.',
          after: 'Card shapes are the lift engineer’s vital signs. Software flags them now, but someone must still read them and decide.',
        },
      },
      {
        say: 'Now numbers. A pump moves a fixed volume per stroke. Multiply by strokes a minute and minutes a day and you get its displacement.',
        board: {
          title: 'Pump displacement',
          lines: [
            'PD = 0.1166 × S × N × D²   (bbl/day)',
            'S: stroke at the pump, in · N: strokes per minute',
            'D: plunger diameter, in',
            'Pump efficiency = produced rate / PD',
          ],
        },
      },
      { say: 'The 0.1166 is the area of a circle, times 1,440 minutes a day, over 9,702 cubic inches in a barrel. You can check that yourself.' },
      {
        solve: {
          title: 'How well is the pump filling?',
          prompt: 'Mesa #4: stroke 86 in, 8 strokes/min, plunger 1.5 in. It makes 135 bbl/day of fluid. Find the pump efficiency in percent. Use `PD = 0.1166·S·N·D²`.',
          answer: 74.8,
          tolerance: 0.5,
          unit: '%',
          hints: [
            'PD = 0.1166 × 86 × 8 × 2.25.',
            'PD ≈ 180.5 bbl/day. Divide 135 by 180.5 and multiply by 100.',
          ],
          solution: 'PD = 0.1166 × 86 × 8 × 1.5² = 180.5 bbl/day. Efficiency = 135 / 180.5 = 0.748, about 75 percent. Healthy rod pumps often run 70 to 90 percent.',
          after: 'About 75 percent. Normal for this field. Mesa #4 can wait.',
        },
      },
      { say: "Fluid level tells you whether the well could give more. An acoustic shot down the casing finds the depth of the liquid." },
      { say: "Much fluid above the pump means the well can give more than the pump takes. Little fluid means the pump is already keeping up." },
      {
        check: {
          ask: 'A well shows 1,500 ft of fluid above the pump and a full card. What is the opportunity?',
          replies: ['None; it is pumped off', 'Pump faster or longer to lower the level and raise the rate', 'Shut it in to save power', 'Add gas lift at once'],
          right: 1,
          why: 'A high fluid level means the pump is not keeping up. Lowering the level increases drawdown, and that raises the rate. Watch for fluid pound as you speed it up.',
        },
      },
      {
        say: 'Safety around a pumpjack is not optional. The beam and counterweights can kill. Lock out and tag out the power before anyone works near it.',
        board: {
          title: 'Around a pumping unit',
          lines: [
            'Lock out and tag out the power; set the brake',
            'Stay outside the guard while it runs',
            'Watch for H₂S where the gas is sour',
            'Anyone can stop the job',
          ],
        },
      },
      { say: 'An automatic controller can start a stopped unit without warning. That is why a still pumpjack is never treated as safe until its power is locked out.' },
      {
        check: {
          ask: 'A pumpjack has stopped. A new hand wants to reach in and check the stuffing box. What comes first?',
          replies: ['Nothing; it is stopped', 'Lock out and tag out the power and set the brake', 'Turn the controller to automatic', 'Wait one minute'],
          right: 1,
          why: 'A stopped unit may be idle on a timer and restart. Lockout and tagout, with the brake set, make sure it cannot move while someone is near it.',
        },
      },
      { say: 'Last, the request to the rig crew and the pumper. One line a well: the problem, the evidence, the action, the priority. Biggest lost barrels first.' },
      { say: "A rig costs thousands a day, so group the jobs. A speed change on Mesa #2 needs no rig at all, and the pumper can do it today." },
      {
        note: {
          prompt: 'Write the three-line work request for Mesa #7, #9 and #2, in priority order, each with problem, evidence and action.',
          example: '1. Mesa #7: card shows near-zero load, likely parted rod. Rig needed. Priority high, most oil lost.',
        },
      },
      { pause: PAUSE },
      { say: 'Next: the biggest decision of the unit. A manager asks whether to start a waterflood. You will need the money as much as the rock.' },
    ],
    recap: [
      'A dynamometer card’s shape shows fluid pound, gas interference, or a worn pump or parted rod.',
      'Pump displacement PD = 0.1166·S·N·D², and pump efficiency is the produced rate over PD.',
      'Lock out and tag out a pumping unit before anyone works near it; a stopped unit can restart.',
      'Rank work by the oil being lost, and write each request as problem, evidence, action.',
    ],
    words: [
      { term: 'dynamometer card', means: 'a plot of rod load against position over one pump stroke' },
      { term: 'fluid pound', means: 'the plunger striking fluid partway down because the pump is not filling' },
      { term: 'gas interference', means: 'free gas in the pump barrel that cuts the volume of liquid pumped' },
      { term: 'pump-off controller', means: 'a device that stops the pump when the well runs low and restarts it later' },
      { term: 'acoustic fluid level', means: 'a sound pulse sent down the casing to find the depth of the liquid' },
      { term: 'lockout/tagout', means: 'locking and tagging an energy source off so equipment cannot start during work' },
    ],
    homework: {
      deed: 'Make a one-page cheat sheet of four dyno card shapes',
      how: '1. Look up example downhole dynamometer cards in a free source, such as a pump maker’s training page or an SPE PetroWiki article.\n2. On one page, sketch four shapes: full pump, fluid pound, gas interference, worn pump or parted rod.\n3. Under each, write the cause, the evidence that confirms it, and the usual action.\n4. Add the pump displacement formula and one worked example. Photograph or save the page. (20–35 minutes.)',
      link: 'https://petrowiki.spe.org',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'pete303-12',
    title: 'On the job: should we waterflood the field?',
    minutes: 14,
    goals: [
      'Calculate a voidage replacement ratio and say what it means',
      'Work out a simple net present value for a project',
      'Recommend a decision with its risks, including water disposal and the rules',
    ],
    steps: [
      {
        say: 'The last request of the unit comes from the asset manager: “Primary recovery is fading. Should we waterflood the Mesa field? One page, please.”',
        board: {
          title: 'PETE 303 · Lesson 12: The waterflood case',
          lines: [
            'Will water push more oil? The rock and fluids',
            'Is the flood balanced? Voidage replacement',
            'Does it pay? Net present value',
            'What could go wrong? Water, rules, risk',
          ],
        },
      },
      { say: 'In lesson four you saw recovery stages and mobility ratio. A waterflood is secondary recovery. It often adds as much oil again as primary gave.' },
      { say: "The rock questions first. Is the sand connected from injector to producer? Logs, tests and the production history help answer that." },
      { say: "Is the oil light enough for a mobility ratio near or below one? And is there a steady, compatible water source to inject?" },
      {
        say: 'Once it runs, you watch the balance. Voidage replacement ratio compares what you inject to what you take out, both at reservoir conditions.',
        board: {
          title: 'Voidage replacement ratio',
          lines: [
            'VRR = injected reservoir bbl / produced reservoir bbl',
            'Produced: oil × Bo + water × Bw (+ free gas)',
            'VRR near 1: pressure held',
            'VRR < 1: pressure falls · VRR > 1: pressure rises',
          ],
        },
      },
      {
        solve: {
          title: 'Is the flood balanced?',
          prompt: 'The field injects 12,000 bbl/day of water (Bw = 1.0). It produces 5,000 STB/day of oil (Bo = 1.25) and 6,000 bbl/day of water (Bw = 1.0). Ignore free gas. Find the VRR.',
          answer: 0.98,
          tolerance: 0.01,
          hints: [
            'Produced at reservoir conditions: 5,000 × 1.25 + 6,000 × 1.0.',
            '6,250 + 6,000 = 12,250. Divide 12,000 by it.',
          ],
          solution: 'Produced = 5,000 × 1.25 + 6,000 × 1.0 = 12,250 rb/day. VRR = 12,000 / 12,250 ≈ 0.98. Close to balanced; pressure should hold nearly steady.',
          after: 'About 0.98. Nearly balanced. Forgetting Bo would have given 1.09 and a wrong story about pressure.',
        },
      },
      {
        say: 'Now money. A dollar later is worth less than a dollar now. Net present value discounts each year’s cash back to today, then subtracts the cost.',
        board: {
          title: 'Net present value',
          lines: [
            'NPV = Σ cash in year t / (1 + r)^t − cost now',
            'r: the discount rate, often 10% in the industry',
            'NPV > 0: the project earns more than r',
            'Example: $1.0M now, $450k a year for 3 years',
          ],
        },
      },
      { say: 'Ten percent is a common convention, and the SEC’s standardized measure uses it too. Your company may use its own rate. Ask, and write it down.' },
      {
        solve: {
          title: 'NPV of a pilot flood',
          prompt: 'A pilot waterflood costs $1,000,000 now and nets $450,000 at the end of each of the next three years. At a 10% discount rate, what is its NPV in dollars?',
          answer: 119083,
          tolerance: 1000,
          unit: 'dollars',
          hints: [
            'Discount factors: 1/1.1 = 0.9091, 1/1.21 = 0.8264, 1/1.331 = 0.7513.',
            '450,000 × (0.9091 + 0.8264 + 0.7513) = 1,119,083. Subtract the cost.',
          ],
          solution: 'PV = 450,000 × (0.9091 + 0.8264 + 0.7513) = 450,000 × 2.4869 ≈ $1,119,083. NPV = 1,119,083 − 1,000,000 ≈ $119,000.',
          after: 'About 119,000 dollars. Positive, but slim. At a lower oil price it could turn negative. That belongs in the memo.',
        },
      },
      {
        check: {
          ask: 'The pilot’s NPV at 10% is +$119,000. The manager asks what happens at a 15% rate. Which is true?',
          replies: ['NPV rises', 'NPV falls, so the margin gets thinner', 'NPV stays the same', 'NPV doubles'],
          right: 1,
          why: 'A higher discount rate shrinks future cash more, so NPV falls. Here it falls to about $27,000, still barely positive. Showing that helps the manager judge the risk.',
        },
      },
      { say: "Now the water. A flood produces more water every year. It is reinjected into the flood or sent to disposal wells." },
      { say: "In the U.S., those wells are Class II injection wells under the Safe Drinking Water Act, permitted by the EPA or the state." },
      { say: "In Oklahoma, deep wastewater disposal was linked to a sharp rise in earthquakes in the mid-2010s, and regulators cut volumes." },
      { say: "Rules differ by place, so check your state’s permits and limits before you count on disposal capacity." },
      {
        check: {
          ask: 'Which belongs on the risk list of a waterflood recommendation?',
          replies: ['The color of the wellheads', 'Water handling and disposal limits, and the chance of early water breakthrough', 'The name of the drilling rig', 'Nothing: waterfloods carry no risk'],
          right: 1,
          why: 'Water handling costs, disposal rules and early breakthrough through high-permeability streaks are the classic waterflood risks. Each can change the economics.',
        },
      },
      {
        say: 'The memo leads with the answer, in one line. Then the basis, the numbers, the risks and the next step: often a pilot on a few wells first.',
        board: {
          title: 'The one-page recommendation',
          lines: [
            'Recommendation: start a five-spot pilot',
            'Basis: connected sand, favorable mobility',
            'Economics: NPV10 +$119k; break-even price',
            'Risks: water handling, breakthrough, rules',
            'Next: pilot results in 12 months, then decide',
          ],
        },
      },
      {
        explain: {
          ask: 'In your own words: why do companies often run a waterflood pilot before flooding the whole field?',
          look: ['risk', 'connected', 'response', 'cost', 'data'],
          model: 'A pilot tests whether water really moves through the sand and pushes oil to the producers, for a small part of the cost. Its response gives data that shrinks the risk before the big money is spent.',
        },
      },
      { pause: PAUSE },
      { say: 'That ends On the Job. Next unit is yours: one real project, from plan to a finished piece you can show an employer.' },
    ],
    recap: [
      'A waterflood is secondary recovery. Check connectivity, mobility ratio and water supply first.',
      'VRR = injected over produced, at reservoir conditions. Near 1 holds pressure. Do not forget Bo.',
      'NPV discounts each year’s cash to today. Show it at more than one rate and price.',
      'Name the water risks: handling, disposal rules (Class II wells in the U.S.), early breakthrough.',
    ],
    words: [
      { term: 'secondary recovery', means: 'adding energy to a reservoir by injecting water or gas after primary recovery' },
      { term: 'voidage replacement ratio', means: 'injected volume over produced volume, at reservoir conditions' },
      { term: 'net present value', means: 'the sum of future cash flows discounted to today, minus the cost' },
      { term: 'discount rate', means: 'the yearly rate used to shrink future cash to its value today' },
      { term: 'Class II well', means: 'in the U.S., a well that injects fluids tied to oil and gas production' },
      { term: 'breakthrough', means: 'when injected water first reaches a producing well' },
    ],
    homework: {
      deed: 'Build an NPV sheet for a pilot flood and write a recommendation email',
      how: '1. In a spreadsheet, set up a cost now and five years of net cash, with input cells for the discount rate and an oil price factor.\n2. Compute NPV at 8, 10 and 15 percent, and at a price 20 percent lower.\n3. Write a 120–180 word email to an imaginary manager: the recommendation, the numbers, two risks, the next step.\n4. Save the sheet and the email in one folder. (30–45 minutes.)',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'pete303-13',
    title: 'Your project: plan a reserves study of a real well',
    minutes: 13,
    goals: [
      'Choose a real well or lease with public production data',
      'Write the question, the assumptions and the method on one page',
      'Turn monthly volumes into daily rates the right way',
    ],
    steps: [
      {
        say: 'Unit four is yours. Over four lessons you will do one real piece of reservoir work, from public data, and finish with something to show.',
        board: {
          title: 'PETE 303 · Lesson 13: Plan your study',
          lines: [
            'The project: a reserves study of one real well',
            '13 plan · 14 do · 15 check · 16 finish and show',
            'Today: pick the well, write the plan',
            'Everything from public data, labeled honestly',
          ],
        },
      },
      { say: 'The project: take one real producing well or lease, fit its decline, find its economic limit, and estimate what it has left. Then write it up.' },
      { say: "It is the lender’s job from lesson nine, on real numbers: small enough to finish, real enough to talk about in an interview." },
      {
        say: 'Where the data lives. In the U.S., state oil and gas agencies publish production. Many give monthly volumes free online, by lease or by well.',
        board: {
          title: 'Free production data (U.S.)',
          lines: [
            'Texas: Railroad Commission, Production Data Query',
            'New Mexico: Oil Conservation Division',
            'Colorado: Energy & Carbon Management Commission',
            'Other states: search “[state] oil gas production data”',
            'Prices: EIA, U.S. Energy Information Administration',
          ],
        },
      },
      { say: 'Some states charge for detailed data or show only yearly totals. Pick a source you can use for free. Your state may not be the easiest one.' },
      {
        say: 'Choose the well with care. You want at least two years of monthly history, a clear decline, and few big events like a new zone or a long shutdown.',
        board: {
          title: 'A good first well',
          lines: [
            'At least 24 months of monthly production',
            'Past its early peak; a clear decline',
            'Few events, or events you can see and mark',
            'Oil or gas: pick one stream to forecast',
          ],
        },
      },
      {
        check: {
          ask: 'Which well makes the best first project?',
          replies: ['A well with four months of data', 'A lease with five years of steady decline and one marked shutdown', 'A well that was recompleted to a new zone twice last year', 'A well with only yearly totals for one year'],
          right: 1,
          why: 'Long, clean history with a known event you can leave out gives a fit you can defend. Short or heavily changed histories cannot support a forecast.',
        },
      },
      {
        say: 'State data comes as volumes per month. Your decline needs rates. Divide each month’s volume by its days, or by days produced if that is listed.',
      },
      {
        solve: {
          title: 'From volume to rate',
          prompt: 'A lease produced 2,280 bbl of oil in June, which has 30 days. What was its average rate in bbl/day?',
          answer: 76,
          unit: 'bbl/day',
          hints: [
            'Rate = volume ÷ days.',
            '2,280 ÷ 30.',
          ],
          solution: '2,280 bbl ÷ 30 days = 76 bbl/day. Had the well been down 6 days, the rate on producing days would be 2,280 ÷ 24 = 95.',
          after: '76 a day. Keep the days column in your sheet; February and shut-ins will thank you.',
        },
      },
      {
        say: 'Now the assumptions. You do not have the operator’s costs or ownership. So you assume them, label them as assumptions, and test them later.',
        board: {
          title: 'Your assumptions sheet',
          lines: [
            'Price: 12-month average of first-of-month WTI (EIA)',
            'Net revenue interest: assume 0.80',
            'Operating cost: assume a monthly figure, say why',
            'Terminal decline, if hyperbolic: 6–10% a year',
          ],
        },
      },
      {
        check: {
          ask: 'You cannot find the operator’s real operating costs. What should your study do?',
          replies: ['Leave costs out entirely', 'Use an assumed cost, label it, and test a range', 'Invent a cost and present it as fact', 'Ask the operator to send their books'],
          right: 1,
          why: 'An honest study states its assumptions and shows how the answer moves when they change. That is how professionals work when data is missing too.',
        },
      },
      { say: 'Write the plan on one page: the question, the well and its data source, the assumptions, the method, the deliverable, and dates for each step.' },
      { say: "Give each step a date. Two weeks is plenty: a day to plan, a few sittings to fit, one to check and one to write." },
      { say: 'Label the whole study for what it is: a student estimate from public data. It is not a certified reserves report, and it is not investment advice.' },
      {
        note: {
          prompt: 'Write your project question in one sentence, naming the well or lease, the data source and what number you will estimate.',
          example: 'How much oil does the Smith lease in County X, Texas, have left to its economic limit, from Railroad Commission data through …?',
        },
      },
      { pause: PAUSE },
      { say: 'Your homework is the plan itself, and the downloaded data. Next lesson we do the work: clean it, plot it, and fit it.' },
    ],
    recap: [
      'The project: a decline-curve reserves study of one real well or lease from free public data.',
      'Pick a well with two or more years of history, a clear decline and few events.',
      'Turn monthly volumes into daily rates, and write every assumption down as an assumption.',
    ],
    words: [
      { term: 'lease', means: 'a contract area, often with several wells, under which production is reported' },
      { term: 'production data', means: 'the monthly volumes of oil, gas and water reported to a state agency' },
      { term: 'assumption', means: 'a value you choose when data is missing, labeled and tested' },
      { term: 'WTI', means: 'West Texas Intermediate, the main U.S. benchmark crude oil price' },
    ],
    homework: {
      deed: 'Choose a real well, download its data and write a one-page plan',
      how: '1. Find a free state production data site (for example the Texas Railroad Commission’s Production Data Query).\n2. Pick one well or lease with at least 24 months of history and download or copy its monthly oil or gas volumes into a spreadsheet.\n3. Write a one-page plan: question, source, assumptions (price, NRI, cost), method, deliverable and dates.\n4. Save both files in a project folder. (30–45 minutes.)',
      link: 'https://www.rrc.texas.gov/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'pete303-14',
    title: 'Your project: clean the data and fit the decline',
    minutes: 14,
    goals: [
      'Clean a real production history and mark its events',
      'Fit a decline rate from the data and check the fit by eye',
      'Find the economic limit and the remaining volume for your well',
    ],
    steps: [
      {
        say: 'Today you do the work. Open your plan and your data. By the end you will have a fitted decline and a first number for what is left.',
        board: {
          title: 'PETE 303 · Lesson 14: Do the study',
          lines: [
            '1. Clean: rates, days, events',
            '2. Plot: log rate against time',
            '3. Fit: a decline that follows the trend',
            '4. Forecast: to the economic limit',
          ],
        },
      },
      {
        say: "Cleaning first. Make a column for days in each month, then the daily rate. Flag any month with zero or near-zero volume.",
        board: {
          title: "Cleaning the sheet",
          lines: ["Columns: month, volume, days, rate, notes","Rate = volume ÷ days (or days produced)","Flag zero and near-zero months","Write the reason for every flag"],
        },
      },
      { say: "Check the units the site uses. Oil is in barrels. Gas is often in thousand cubic feet, Mcf. A column in the wrong unit spoils everything after it." },
      { say: 'Mark events in a notes column: a shutdown, a workover, a jump after a new pump. Leave those months out of the fit, but keep them in the sheet.' },
      {
        lab: {
          title: 'Cleaning a real lease on the slate board',
          at: 0,
          intro: 'Come to the demonstration table. A real lease’s five years of monthly oil is on the slate board. Let us clean it together.',
          steps: [
            {
              do: 'Turn volumes into daily rates',
              see: 'February looks like a drop until you divide by 28 days. Then it sits right on the trend. Volume per month is not a rate.',
            },
            {
              do: 'Find the gap in year three',
              ask: 'Two months show zero, then the rate comes back near where it was. What do you do with those months?',
              replies: ['Fit through them', 'Flag them as a shutdown and leave them out of the fit', 'Delete the whole year'],
              right: 1,
              why: 'Zero months from a shutdown are not decline. Flag them with the reason and leave them out of the fit. Keep them in the sheet so the history stays whole.',
            },
            {
              do: 'Look at the jump in year four',
              see: 'The rate rises 40 percent in one month, then declines again from the new level. A workover, likely a new pump. You fit only the months after it.',
            },
            {
              do: 'Plot log rate against time',
              ask: 'The last two years make a nearly straight line on the log plot. Which decline does that suggest?',
              replies: ['Exponential', 'No decline at all', 'A rising rate'],
              right: 0,
              why: 'On a semi-log plot an exponential decline is a straight line. Some bend is normal; if it flattens a lot, try a hyperbolic with a terminal decline.',
            },
          ],
          record: 'Write the events you found in your own well’s data and what you did with each.',
          after: 'Cleaning takes longer than fitting. That is true of most engineering data, and of most jobs that use data.',
        },
      },
      {
        say: 'A quick first fit uses two points on the straight trend, a year or more apart. D is the log of their ratio over the time between them.',
        board: {
          title: 'D from two points',
          lines: [
            'D = ln(q1 / q2) / t   (t in years)',
            'Pick points on the trend, not outliers',
            'Then adjust D so the line runs through the cloud',
            'Spreadsheets: LOGEST or a trendline fits it too',
          ],
        },
      },
      {
        solve: {
          title: 'Decline from two points',
          prompt: 'On the trend, a well averaged 3,000 bbl/month a year ago and 1,800 bbl/month now. Assuming exponential decline, what is D per year? Use `D = ln(q1/q2)/t`.',
          answer: 0.511,
          tolerance: 0.005,
          unit: 'per year',
          hints: [
            'q1/q2 = 3,000/1,800 = 1.667.',
            'ln(1.667) ≈ 0.511, and t = 1 year.',
          ],
          solution: 'D = ln(3,000/1,800)/1 = ln(1.667) ≈ 0.511 per year (nominal). Effective: 1 − e^(−0.511) = 40 percent a year, which matches 1,800 being 60 percent of 3,000.',
          after: 'About 0.51 a year. The effective check agrees, so you did not mix the two.',
        },
      },
      { say: 'Now look. Plot your fitted line over the data. It should run through the middle of the recent points, not above them all, not below them all.' },
      { say: "If the recent points bend flatter than any straight line, try a hyperbolic with b between 0.3 and 0.8, and a terminal decline on the tail." },
      {
        check: {
          ask: 'Your fitted line runs above every one of the last eight months. What does that tell you?',
          replies: ['The fit is good', 'D is too low; the forecast is too optimistic', 'D is too high', 'The data is wrong'],
          right: 1,
          why: 'If the line sits above all the recent points, the well is falling faster than your D says. Raise D until the line runs through them.',
        },
      },
      {
        say: 'Next, the economic limit from your assumptions. Monthly cost over net income per barrel. Then remaining volume from today to that limit.',
        board: {
          title: 'From fit to forecast',
          lines: [
            'Limit = monthly cost / (price × NRI)',
            'Remaining = (q now − q limit) / D, in consistent units',
            'Time left = ln(q now / q limit) / D',
            'EUR = cumulative to date + remaining',
          ],
        },
      },
      { say: 'Keep the units in step. If your rates are barrels a month and D is per year, convert one of them. Write the unit at the top of every column.' },
      { say: "Most state data lags a few months behind. Your effective date is the last month you have, not today. Write it down." },
      {
        check: {
          ask: 'Rate 1,800 bbl/month, limit 160 bbl/month, D = 0.511 per year. In what unit is (1,800 − 160)/0.511, before you fix it?',
          replies: ['Barrels', 'Barrels × years per month; multiply by 12 to get barrels', 'Barrels per day', 'Years'],
          right: 1,
          why: 'bbl/month divided by a yearly rate gives bbl·year/month. Multiply by 12 months a year: (1,640/0.511) × 12 ≈ 38,500 bbl. Units tell you when to convert.',
        },
      },
      { say: 'Write your first answer on the sheet, with today’s date. It is a draft. Next lesson we test it hard and make it better.' },
      {
        explain: {
          ask: 'In your own words: why leave shutdown months out of the fit but keep them in the spreadsheet?',
          look: ['event', 'not decline', 'record', 'honest', 'fit'],
          model: 'A shutdown is an operating event, not the reservoir declining, so fitting through it would bend the line wrongly. Keeping it in the sheet, flagged, keeps the record honest and lets a reviewer see what you chose.',
        },
      },
      { pause: PAUSE },
      { say: 'Your homework is this lesson, done on your well: clean, plot, fit, and a first remaining-reserves number.' },
    ],
    recap: [
      'Clean first: daily rates from monthly volumes, events flagged and left out of the fit.',
      'On a log-rate plot, exponential decline is a straight line. D = ln(q1/q2)/t from points on the trend.',
      'Limit = cost/(price × NRI). Remaining = (q − qlimit)/D, with the units in step. EUR = cumulative + remaining.',
    ],
    words: [
      { term: 'data cleaning', means: 'fixing units, gaps and errors in raw data before it is used' },
      { term: 'semi-log plot', means: 'a chart with a log scale on one axis, here the rate' },
      { term: 'workover', means: 'repair or change work on a producing well, such as a new pump' },
      { term: 'outlier', means: 'a data point far from the trend, to be explained before it is used or left out' },
    ],
    homework: {
      deed: 'Fit a decline to your well and get a first remaining-reserves number',
      how: '1. In your project sheet, add days and daily (or monthly) rate columns, and a notes column for events.\n2. Plot rate on a log axis against time. Leave flagged months out of the fit.\n3. Find D from two trend points, then adjust it until the line runs through the recent data.\n4. Compute the limit from your assumptions, the remaining volume, the time left and EUR. Save the sheet and chart. (30–45 minutes.)',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'pete303-15',
    title: 'Your project: test the answer and make it better',
    minutes: 13,
    goals: [
      'Run a sensitivity on price, cost and decline',
      'Check your answer against neighbors and simple arithmetic',
      'Get a peer review and keep a log of what you changed',
    ],
    steps: [
      {
        say: 'You have a draft number. Today you try to break it. A number that survives honest testing is one you can stand behind.',
        board: {
          title: 'PETE 303 · Lesson 15: Check and improve',
          lines: [
            'Sensitivity: what moves the answer most?',
            'Arithmetic checks: a monthly sum, a ceiling',
            'Neighbors: does your well fit the area?',
            'Peer review and a change log',
          ],
        },
      },
      {
        say: "Start with sensitivity. Change one assumption at a time, keep the others fixed, and record how the remaining reserves move.",
        board: {
          title: "Sensitivity, one at a time",
          lines: ["Price: ±$20 a barrel","Cost: ±25 percent","Decline D: ±20 percent","Rank them: a tornado chart shows it at a glance"],
        },
      },
      {
        say: 'Price first. A lower price raises the economic limit, so the well stops sooner and leaves more oil in the ground.',
        board: {
          title: 'Price and the limit',
          lines: [
            'Cost $9,000/month, NRI 0.80',
            'At $70: limit = 9,000 / (70 × 0.8) = ?',
            'At $50: limit = 9,000 / (50 × 0.8) = 225 bbl/mo',
            'Higher limit → shorter life → less reserves',
          ],
        },
      },
      {
        solve: {
          title: 'The limit at $70',
          prompt: 'Monthly operating cost $9,000, oil price $70 a barrel, net revenue interest 0.80. Find the economic limit in bbl/month.',
          answer: 160.7,
          tolerance: 0.5,
          unit: 'bbl/month',
          hints: [
            'Net per barrel = $70 × 0.80 = $56.',
            'Limit = 9,000 / 56.',
          ],
          solution: 'Net per barrel = 70 × 0.80 = $56. Limit = 9,000 / 56 ≈ 160.7 bbl/month. At $50 it is 225: the $20 drop raises the limit by 40 percent.',
          after: 'About 161 a month. Now run your own well at both prices and note how many barrels change.',
        },
      },
      { say: 'Then the decline. Try D 20 percent higher and lower than your fit. Often the decline moves the answer more than the price does.' },
      {
        check: {
          ask: 'Your remaining reserves change 8 percent with a $20 price swing and 25 percent with a 20 percent change in D. What does that tell you?',
          replies: ['Price is the key uncertainty', 'The decline fit is the key uncertainty, so it deserves the most care', 'Neither matters', 'You should drop the decline'],
          right: 1,
          why: 'The input that moves the answer most is where your effort and your caveats belong. Here it is the decline, so check that fit hardest and say so in the memo.',
        },
      },
      { say: 'Now the arithmetic check. Sum your forecast month by month in the sheet. The total should land within a few percent of your formula answer.' },
      { say: 'A ceiling, too: the plain average of today’s rate and the limit, times years left. Exponential decline always lands below it. Above it means a slip.' },
      {
        say: 'Next, the neighbors. Look up two or three wells nearby in the same formation. Is your well’s decline and EUR in their range?',
        board: {
          title: 'Checks that catch slips',
          lines: [
            'Monthly sum ≈ formula; below the plain-average ceiling',
            'EUR within the range of nearby wells',
            'Forecast joins the history with no jump',
            'Units written at the top of every column',
          ],
        },
      },
      {
        check: {
          ask: 'Your well’s EUR is five times that of every neighbor in the same formation. What is the right move?',
          replies: ['Publish it as a discovery', 'Look for a unit slip or a bad fit before believing it', 'Average it with the neighbors', 'Ignore the neighbors'],
          right: 1,
          why: 'An outlier that large is far more often a slip than a miracle. Recheck units, the fit and the events. If it still stands, explain why in the memo.',
        },
      },
      { say: 'Then a peer review. Hand your sheet and draft to a friend or classmate. Ask them to find one thing they do not understand. Fix that thing.' },
      { say: "You do not need an engineer for this. If a careful friend cannot follow your memo, a busy manager will not either." },
      { say: 'Keep a change log: date, what you changed, why, and how the number moved. Reviewers trust a study more when they can see its history.' },
      { say: 'Finally, decide your range. A low, a best and a high case, the way you practiced in lesson six. One number alone hides what you learned today.' },
      {
        note: {
          prompt: 'Write your well’s low, best and high remaining reserves, and the one assumption that moves them most.',
          example: 'Low 30,000 bbl, best 38,000, high 47,000. The decline rate moves it most because …',
        },
      },
      { pause: PAUSE },
      { say: 'Next lesson you finish it: a one-page memo with a chart, and the words to describe it to an employer.' },
    ],
    recap: [
      'Sensitivity: change one input at a time. The input that moves the answer most needs the most care.',
      'A lower price raises the economic limit and cuts reserves. Check with a monthly sum and with the neighbors.',
      'Get a peer review, keep a change log, and report a low, best and high case.',
    ],
    words: [
      { term: 'sensitivity', means: 'how much a result changes when one input changes' },
      { term: 'tornado chart', means: 'a bar chart ranking inputs by how much they move the result' },
      { term: 'peer review', means: 'a check of your work by someone else before it is final' },
      { term: 'change log', means: 'a dated list of what changed in a piece of work and why' },
    ],
    homework: {
      deed: 'Run a sensitivity on your well and get one peer review',
      how: '1. In your project sheet, run price ±$20, cost ±25 percent, and D ±20 percent, one at a time. Record remaining reserves for each.\n2. Do the monthly-sum check, and compare your EUR with two nearby wells from the same data site.\n3. Show your sheet to one person and ask what is unclear. Fix it.\n4. Write a dated change log and your low, best and high case. Save everything. (30–45 minutes.)',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'pete303-16',
    title: 'Your project: finish, show it and plan what is next',
    minutes: 14,
    goals: [
      'Finish a one-page reserves memo with a chart and honest labels',
      'Describe the project in a résumé line and in an interview',
      'Choose your next step toward work in reservoir engineering',
    ],
    steps: [
      {
        say: 'Last lesson. Today you finish the study, learn to talk about it, and plan what comes after this class.',
        board: {
          title: 'PETE 303 · Lesson 16: Finish and show',
          lines: [
            'The one-page memo and one chart',
            'Your EUR, from start to end',
            'A résumé line and an interview story',
            'What to learn next',
          ],
        },
      },
      {
        say: 'The memo has the shape you used for the lender. Answer first, then the basis, the table, the range and the caveats.',
        board: {
          title: 'Your one-page memo',
          lines: [
            'Answer: remaining reserves, low/best/high',
            'Well, data source, effective date',
            'Method: decline fit, limit, assumptions',
            'Chart: history and forecast on a log scale',
            'Label: student estimate from public data',
          ],
        },
      },
      { say: 'One chart says more than the table. History as dots, the forecast as a line, the limit as a flat line, and the axes labeled with units.' },
      { say: "Keep the scale honest. A log scale for rate is standard, but say so on the axis, so no reader takes the tail for a cliff." },
      { say: 'Put EUR in it too: what the well has made plus what it has left. Readers like a whole-life number they can compare with other wells.' },
      {
        solve: {
          title: 'Your well’s whole life',
          prompt: 'A well has produced 84,500 bbl to date. Your best-case remaining reserves are 127,750 bbl. What is its EUR in barrels?',
          answer: 212250,
          tolerance: 100,
          unit: 'bbl',
          hints: [
            'EUR = cumulative to date + remaining.',
            '84,500 + 127,750.',
          ],
          solution: 'EUR = 84,500 + 127,750 = 212,250 bbl. Its remaining share is 127,750 / 212,250 ≈ 60 percent, so the well is under halfway through its life.',
          after: 'About 212,000 barrels. Put that beside the neighbors’ and the memo tells a story.',
        },
      },
      {
        check: {
          ask: 'Which label belongs at the top of your memo?',
          replies: ['Certified proved reserves', 'Investment recommendation', 'Student estimate from public data; not a certified reserves report', 'Confidential company data'],
          right: 2,
          why: 'Your study is honest work, but it is not a certified report and not advice to buy or sell. Saying so protects you and the reader.',
        },
      },
      { say: 'Save it as a PDF with the spreadsheet beside it. Together they are a small portfolio piece: the work, and the result someone can read in a minute.' },
      {
        say: 'Now how to name it. A résumé line has an action, the tool, the scale and a result. Numbers make it believable.',
        board: {
          title: 'A résumé line',
          lines: [
            'Action: estimated, fitted, forecast',
            'Tools: state production data, spreadsheet, Arps decline',
            'Scale: one lease, five years of data',
            'Result: EUR and remaining reserves with a range',
          ],
        },
      },
      {
        code: {
          title: 'Your résumé line',
          kind: 'write',
          prompt: 'Rewrite the weak line as one strong résumé bullet for your project. Start with a verb, name the method and the data, and include a number.',
          starter: 'Did a project about oil wells for my class.',
          tests: [
            { name: 'One sentence', sentences: [1, 1] },
            { name: '15 to 40 words', words: [15, 40] },
            { name: 'Starts with an action verb', uses: '^\\s*(Estimated|Forecast|Fitted|Built|Analyzed|Calculated|Modeled)\\b' },
            { name: 'Names the decline method', uses: 'decline|Arps', flags: 'i' },
            { name: 'Includes a number', uses: '\\d' },
            { name: 'No “I” or “my”', lacks: '\\b(I|my)\\b' },
          ],
          hints: [
            'Begin with a past-tense verb such as Estimated or Forecast.',
            'Try: Estimated remaining reserves for a Texas oil lease from 5 years of public production data, using Arps decline and a price sensitivity.',
          ],
          solution: 'Estimated remaining reserves of about 128,000 barrels for a Texas oil lease from five years of public production data, using Arps decline curves and a price sensitivity.',
          review: 'A strong bullet starts with an action, names the method and data, and gives a real number. It should not overstate the work as a certified report.',
          after: 'That line can start a five-minute interview story. Be ready for “how did you choose the decline?”',
        },
      },
      { say: 'In an interview, tell it as situation, task, action, result. Then name one thing you would do differently. Interviewers listen for that most.' },
      { say: "Bring the PDF on your phone or in a folder. Showing one clear page beats describing it from memory." },
      {
        say: 'What next? In the U.S., engineers take the FE exam, then work and the PE exam for a license. SPE has student chapters and free PetroWiki.',
        board: {
          title: 'What to learn next',
          lines: [
            'FE exam now; PE license after work experience (U.S.)',
            'SPE student membership, PetroWiki, PRMS guidance',
            'Python with pandas for decline and data work',
            'Reservoir simulation; CO₂ storage and geothermal',
          ],
        },
      },
      { say: "These skills travel. CO₂ storage, geothermal and underground gas storage all use the flow, pressure and testing you learned here." },
      {
        check: {
          ask: 'Which step leads to a professional engineering license in the U.S.?',
          replies: ['Passing an SPE quiz', 'Passing the FE exam, gaining experience, then passing the PE exam', 'Finishing one class project', 'Buying reserves software'],
          right: 1,
          why: 'In the U.S. the usual path is an accredited degree, the FE exam, about four years of supervised experience, then the PE exam. Rules vary a little, so check your state board.',
        },
      },
      {
        explain: {
          ask: 'In your own words: describe your project to an interviewer in four sentences: the situation, what you did, the result and what you learned.',
          look: ['data', 'decline', 'economic limit', 'reserves', 'learned'],
          model: 'I picked a Texas lease with five years of public data. I cleaned it, fitted an exponential decline and set a limit from assumed costs. I estimated about 128,000 barrels left, with a range. I learned the decline fit mattered more than price.',
        },
      },
      { pause: PAUSE },
      { say: 'That is the class. You can now look at a well and say how fast, how much, how long, and whether it pays. Well done. Go and show your work.' },
    ],
    recap: [
      'Finish with a one-page memo: answer first, method, one clear chart, and an honest label.',
      'EUR = cumulative to date + remaining. It lets readers compare wells.',
      'A résumé line has an action, a method, the data and a number; tell it in an interview as situation, task, action, result.',
      'Next: the FE exam, SPE, Python for data work, and the same skills in CO₂ storage and geothermal.',
    ],
    words: [
      { term: 'portfolio piece', means: 'a finished piece of work kept to show an employer or school' },
      { term: 'FE exam', means: 'the Fundamentals of Engineering exam, the first step toward a U.S. engineering license' },
      { term: 'PE license', means: 'a professional engineer’s license, earned with experience and a second exam' },
      { term: 'STAR', means: 'situation, task, action, result: a way to tell a work story in an interview' },
    ],
    homework: {
      deed: 'Finish your reserves memo as a PDF and add it to your résumé',
      how: '1. Write the one-page memo: answer with low, best and high; well and source; method and assumptions; one log-scale chart; the label “student estimate from public data.”\n2. Save it as a PDF beside your spreadsheet.\n3. Add your résumé bullet, and practice the four-sentence story aloud once.\n4. Show the memo to one person, or post it to your portfolio, and write down one next step you will take. (30–45 minutes.)',
      link: 'https://ncees.org/exams/fe-exam/',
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
  {
    ask: "A well has ln(re/rw) = 8 and a skin of +8 from drilling damage. If a treatment brings the skin to 0 with the same drawdown, about how does its rate change?",
    replies: [
      "It rises by about 8 percent",
      "It stays the same",
      "It falls by half",
      "It roughly doubles",
    ],
    right: 3,
    why: "Rate scales with 1/(ln(re/rw) + s). The bottom goes from 16 to 8, so the rate roughly doubles. Near-well damage can cost a well half its oil.",
  },
  {
    ask: "An engineer enters an 8.5-inch hole as rw = 4.25 in the radial flow equation, which wants feet. What happens to the calculated rate?",
    replies: [
      "Nothing; the log hides the units",
      "It comes out too high, because ln(re/rw) is too small",
      "It comes out too low, because ln(re/rw) is too large",
      "It comes out negative",
    ],
    right: 1,
    why: "rw must be 0.354 ft. Using 4.25 makes re/rw twelve times smaller, so the log is smaller and the rate too high, by about half in a typical case.",
  },
  {
    ask: "An interval is 60 ft thick, but only 30 ft passes the porosity cutoff. Which thickness goes into the volumetric oil-in-place equation?",
    replies: [
      "30 ft of net pay",
      "60 ft of gross thickness",
      "45 ft, the average of the two",
      "90 ft, the sum of the two",
    ],
    right: 0,
    why: "Volumetrics uses net pay, with porosity averaged over the same net feet. Using gross thickness here would double the oil in place.",
  },
  {
    ask: "On a buildup’s Horner plot, an analyst draws the line through the steep early points instead of the later straight line. How is the calculated permeability affected?",
    replies: [
      "It comes out too high",
      "It is unaffected",
      "It comes out too low",
      "It comes out negative",
    ],
    right: 2,
    why: "The early points are wellbore storage and give a steeper slope. Permeability is inversely proportional to slope, so k comes out too low.",
  },
  {
    ask: "A forecast uses q = qi·e^(−Dt) with D = 0.5 per year. What share of the rate does the well actually lose in one year?",
    replies: [
      "50 percent",
      "61 percent",
      "5 percent",
      "About 39 percent",
    ],
    right: 3,
    why: "D in the formula is nominal. The effective yearly decline is 1 − e^(−0.5) ≈ 0.39, so about 39 percent. Confusing the two misstates reserves.",
  },
  {
    ask: "Under U.S. SEC rules, which oil price is used for a public company’s year-end proved reserves?",
    replies: [
      "The average of the first-day-of-the-month prices over the prior 12 months",
      "The company’s own long-term forecast",
      "The highest daily price of the year",
      "The price on the last day of the year",
    ],
    right: 0,
    why: "Since year-end 2009 the SEC has required the unweighted 12-month average of first-day-of-the-month prices, which smooths out single good or bad days.",
  },
  {
    ask: "A rod pump has a stroke of 86 in, runs 8 strokes a minute with a 1.5-inch plunger, and makes 135 bbl/day. About what is its pump efficiency? (PD = 0.1166·S·N·D²)",
    replies: [
      "About 45 percent",
      "About 75 percent",
      "About 100 percent",
      "About 133 percent",
    ],
    right: 1,
    why: "PD = 0.1166 × 86 × 8 × 2.25 ≈ 180.5 bbl/day. Efficiency = 135 / 180.5 ≈ 75 percent, a normal figure for a healthy rod pump.",
  },
  {
    ask: "A pumpjack has stopped on its controller. Before anyone reaches near the moving parts, what must be done?",
    replies: [
      "Nothing, because it is already stopped",
      "Switch the controller to automatic",
      "Lock out and tag out its power and set the brake",
      "Wait one full minute",
    ],
    right: 2,
    why: "A controller can restart a stopped unit without warning. Lockout and tagout with the brake set make sure it cannot move while someone is near it.",
  },
  {
    ask: "A waterflood injects 12,000 rb/day and produces 12,250 rb/day of oil and water at reservoir conditions. What does its voidage replacement ratio of about 0.98 suggest?",
    replies: [
      "Pressure will rise sharply",
      "The flood is far out of balance",
      "The wells must be shut in",
      "Reservoir pressure is being held nearly steady",
    ],
    right: 3,
    why: "A VRR near 1 means injection about replaces what is withdrawn, so pressure holds nearly steady. Well below 1, pressure falls; above 1, it rises.",
  },
  {
    ask: "A project’s NPV is positive at a 10 percent discount rate. If the rate used rises to 15 percent, what happens to the NPV?",
    replies: [
      "It rises",
      "It falls, because future cash is discounted more",
      "It stays exactly the same",
      "It becomes the payback time",
    ],
    right: 1,
    why: "A higher discount rate shrinks each future year’s cash more, so NPV falls and may turn negative. Showing NPV at several rates shows the risk.",
  },
];
