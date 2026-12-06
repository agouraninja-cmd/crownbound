// PETE 302 — Drilling & Well Engineering. Professor Odalys Quintanar, the
// Bedrock Lab (the Survey Hall, Ironhold). The rig and the drilling process;
// drilling fluids and pressure control; casing, cementing and well design;
// directional drilling and well control. Its stations: 0 the demonstration table
// (the mud balance and funnel, the clear cementing model), 1 the core samples,
// 2 the drill model (Wendell: the mud circuit, the kick). Field units are used
// as the industry uses them (ppg, psi, feet, barrels), with the SI idea beside
// where it helps. The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'pete302-1',
    title: 'The rig and the drilling process',
    minutes: 14,
    goals: [
      'Name the five systems of a drilling rig and what each does',
      'Follow the path of drilling mud from the pit and back',
      'Compute the hook load of a drill string in mud',
    ],
    steps: [
      {
        say: 'Welcome to Drilling and Well Engineering. A well is a hole a few inches wide and several miles long. Today we meet the machine that makes it.',
        board: {
          title: 'PETE 302 · Lesson 1: The rig',
          lines: [
            'The five systems of a rig',
            'The drill string and the bit',
            'The mud circuit',
            'Hook load and buoyancy',
          ],
        },
      },
      {
        say: 'Think of a rig as five systems working together. Every part of it belongs to one of them.',
        board: {
          title: 'Five systems',
          lines: [
            'Hoisting: lifts and lowers the pipe',
            'Rotating: turns the pipe and bit',
            'Circulating: pumps mud down and back up',
            'Power: engines and generators for all of it',
            'Well control: the blowout preventers (BOP)',
          ],
        },
      },
      { say: 'Hoisting first. A derrick holds the crown block on top. The drilling line runs from the drawworks winch over pulleys to the traveling block and hook.' },
      { say: 'Rope strung several times between the blocks works like a pulley system. Ten lines means each line carries about a tenth of the load.' },
      { say: 'Power and well control finish the rig. Diesel engines or generators drive everything, and the BOP stack on the wellhead is the last line of defense.' },
      { say: 'Rotating next. Most modern rigs use a top drive, a motor hung from the hook that spins the pipe. Older rigs turn it with a rotary table.' },
      {
        say: 'Below that hangs the drill string. Light pipe stays in tension above, and heavy collars near the bit give the weight that pushes the bit down.',
        board: {
          title: 'The drill string',
          lines: [
            'Drill pipe: long, light, hangs in tension',
            'Drill collars: thick-walled and heavy, just above the bit',
            'Bottomhole assembly (BHA): collars, tools, the bit',
            'Weight on bit (WOB) comes from the collars',
            'Rotary speed (RPM) and rate of penetration (ROP)',
          ],
        },
      },
      { say: 'Most bits today are PDC bits, with flat diamond cutters that shear the rock. Roller-cone bits crush and chip it, and still suit some hard rock.' },
      {
        check: {
          ask: 'In a vertical well, which part of the string should carry the weight that pushes the bit into the rock?',
          replies: ['The drill collars near the bit', 'The top drive', 'The long drill pipe above', 'The crown block'],
          right: 0,
          why: 'Collars are thick and heavy and sit right above the bit. Drill pipe is kept in tension, so it hangs and does not push. Pipe pushed from above would buckle.',
        },
      },
      {
        say: 'Now the circulating system, the lifeblood of the well. Mud pumps push mud up a standpipe, through a hose, and down the inside of the drill pipe.',
        board: {
          title: 'The mud path',
          lines: [
            'Pit → pump → standpipe → hose → top drive',
            'Down the inside of the drill pipe to the bit',
            'Out of nozzles in the bit, then up the annulus',
            'The annulus is the gap between the pipe and the hole wall',
            'Shaker screens out the cuttings; clean mud goes back to the pit',
          ],
        },
      },
      {
        lab: {
          title: 'Following the mud around the model',
          at: 2,
          intro: 'Come over to the drill model. Wendell has the mud pump running on the scale rig. We will follow the mud from the pit to the bit and back.',
          steps: [
            {
              do: 'Start the pump and watch the pit',
              see: 'Mud leaves the pit, climbs the standpipe and goes down inside the pipe. The pressure gauge at the pump rises to a steady reading.',
            },
            {
              do: 'Follow the mud to the bit',
              see: 'It leaves the bit through nozzles at high speed. The jets wash the cutters clean and sweep the broken rock off the bottom.',
            },
            {
              do: 'Watch the annulus',
              ask: 'Which way does mud move in the gap between the pipe and the hole wall?',
              replies: ['Up, carrying the cuttings', 'Down, with the pipe', 'It does not move there'],
              right: 0,
              why: 'The pump pushes mud down the pipe, so it must come back up the only other path, the annulus. It carries the rock chips with it.',
            },
            {
              do: 'Look at the shaker',
              see: 'Mud pours over a vibrating screen. Rock chips ride off the end and clean mud falls into the pit to go around again. Wendell checks the chips to see what rock the bit is in.',
            },
            {
              do: 'Switch the pump off for a while',
              ask: 'With the pump off for a long time, what happens to cuttings in thin mud?',
              replies: ['They float to the surface', 'Nothing changes', 'They settle and can pack around the pipe'],
              right: 2,
              why: 'Without flow, the chips fall back. Packed around the pipe, they can stick it. Good mud builds a gel so cuttings stay suspended until the pump restarts.',
            },
          ],
          record: 'In your own words: what are the two jobs the mud does between the bit and the shaker?',
          after: 'Every driller watches this loop all shift. When it changes, something has changed in the hole.',
        },
      },
      {
        say: 'Now weight. The string is heavy steel. But it hangs in mud, and mud pushes up on it, so the hook feels less than the string weighs in air.',
        board: {
          title: 'Buoyancy and hook load',
          lines: [
            'Buoyancy factor BF = 1 − (mud weight ÷ 65.4)',
            'Mud weight in ppg (pounds per gallon); steel is 65.4 ppg',
            'Hook load = weight in air × BF',
            '200,000 lb in air, 10 ppg mud → BF = 1 − 0.153 = 0.847',
            'Hook load = 200,000 × 0.847 = 169,400 lb',
          ],
        },
      },
      {
        solve: {
          title: 'Hook load in mud',
          prompt: 'A drill string weighs 250,000 lb in air and hangs in 12 ppg mud. Steel weighs 65.4 ppg. What load does the hook carry, in pounds?',
          answer: 204128,
          tolerance: 400,
          unit: 'lb',
          hints: [
            'Buoyancy factor = 1 − 12 ÷ 65.4.',
            'BF is about 0.8165. Multiply it by 250,000.',
          ],
          solution: 'BF = 1 − 12 ÷ 65.4 = 1 − 0.1835 = 0.8165. Hook load = 250,000 × 0.8165 = about 204,100 lb.',
          after: 'Heavier mud means a lighter hook load, because it pushes up harder on the steel.',
        },
      },
      {
        say: 'Now the process. A well begins with spudding in: the first hole is drilled and a large pipe is set. Then the crew drills ahead, hole by hole.',
        board: {
          title: 'The drilling cycle',
          lines: [
            'Spud in: drill the top hole, run the first casing',
            'Drill ahead: bit turns, mud circulates',
            'Connection: stop, add a joint of pipe (about 30 ft)',
            'Trip: pull the whole string out to change the bit',
            'Run casing and cement it, then drill the next, smaller hole',
          ],
        },
      },
      { say: 'Pipe is racked in stands of three joints, about 90 feet. A bit change can mean pulling a hundred or more stands, so a bit that lasts is worth a lot.' },
      {
        check: {
          ask: 'A bit wears out at 9,000 ft. What must the crew do before drilling can continue?',
          replies: ['Turn up the pump', 'Add more collars', 'Trip out, change the bit, and trip back in', 'Cement the pipe in place'],
          right: 2,
          why: 'The bit is on the bottom of the string, so the whole string must be pulled out in stands, the bit changed, and the string run back in. Pumping harder cannot fix a worn bit.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does mud have to travel down the drill pipe and back up the annulus, not just stay in the hole?',
          look: ['cuttings', 'circulate', 'bit', 'clean', 'annulus'],
          model: 'The mud has to keep moving to bring cuttings to the surface, clean and cool the bit, and keep the hole clean. Pumping down the pipe forces it back up the annulus, carrying the rock chips to the shaker.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'A rig has five systems: hoisting, rotating, circulating, power and well control.',
      'Collars give weight on bit. Pipe hangs in tension above them. PDC bits shear the rock.',
      'Mud goes down the pipe, out the bit and up the annulus, carrying cuttings to the shaker.',
      'Hook load = weight in air × buoyancy factor, where BF = 1 − (mud weight ÷ 65.4).',
    ],
    words: [
      { term: 'top drive', means: 'a motor hanging from the hook that spins the drill string' },
      { term: 'drill collar', means: 'a thick, heavy pipe near the bit that gives it weight' },
      { term: 'bottomhole assembly', means: 'the collars, tools and bit at the bottom of the string' },
      { term: 'annulus', means: 'the gap between the pipe and the wall of the hole' },
      { term: 'trip', means: 'pulling the drill string out of the hole and running it back in' },
      { term: 'buoyancy factor', means: 'the fraction of its weight in air that a string keeps when hung in mud' },
    ],
    homework: {
      deed: 'Draw and label the mud circuit from the pit back to the pit',
      how: 'On one sheet of paper, draw a simple rig. Label the derrick, the top drive, the standpipe, the pump, the pit, the shaker, the drill pipe, the collars and the bit. Draw arrows for the mud path in color. Then compute the hook load of a 180,000 lb string in 9 ppg mud and write it beside the drawing.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'pete302-2',
    title: 'Drilling fluids and pressure control',
    minutes: 14,
    goals: [
      'Compute the hydrostatic pressure of a mud column',
      'Choose a mud weight that sits inside the safe pressure window',
      'Explain what a kick and lost circulation are and how circulation changes pressure',
    ],
    steps: [
      {
        say: 'Mud is not dirt and water. It is an engineered fluid, and the pressure of its weight is the first thing that keeps a well under control.',
        board: {
          title: 'PETE 302 · Lesson 2: Drilling fluid',
          lines: [
            'What mud does',
            'Hydrostatic pressure',
            'Pore pressure and fracture pressure',
            'The mud window and the equivalent circulating density',
          ],
        },
      },
      {
        say: 'Mud has several jobs. Some of them are mechanical. The one that matters most for safety is holding back the pressure of the rock.',
        board: {
          title: 'What mud does',
          lines: [
            'Carries cuttings up to the surface',
            'Cools and cleans the bit',
            'Holds back formation pressure with its weight',
            'Coats the hole wall with a thin cake to stabilize it',
            'Suspends cuttings when the pumps stop',
          ],
        },
      },
      { say: 'A mud engineer tests the mud every few hours: weight, thickness and chemistry. Then the engineer adjusts it. Mud is managed all day, not mixed once.' },
      { say: 'Most mud is water-based. Oil-based mud suits some shales and hot holes but costs more and is harder to dispose of. Check the rules where you drill.' },
      { say: 'Bentonite clay thickens it. Barite, a mineral about four times heavier than water, makes it heavy. Mud weight is in pounds per gallon, ppg.' },
      {
        say: 'Here is the formula every drilling engineer knows by heart. Pressure at the bottom of a mud column depends on its weight and vertical depth.',
        board: {
          title: 'Hydrostatic pressure',
          lines: [
            'P (psi) = 0.052 × mud weight (ppg) × TVD (ft)',
            'TVD = true vertical depth, not the length of the hole',
            'Mud gradient = 0.052 × ppg, in psi per foot',
            '10 ppg at 10,000 ft: 0.052 × 10 × 10,000 = 5,200 psi',
            'Fresh water, 8.33 ppg, makes 0.433 psi per foot',
          ],
        },
      },
      {
        check: {
          ask: 'What is the hydrostatic pressure at the bottom of 8,000 ft of 9 ppg mud, vertical depth?',
          replies: ['72,000 psi', '936 psi', '3,744 psi', '4,160 psi'],
          right: 2,
          why: 'P = 0.052 × 9 × 8,000 = 3,744 psi. 4,160 would be for 10 ppg, and 72,000 leaves out the 0.052 that turns ppg and feet into psi.',
        },
      },
      { say: 'Why not always use very heavy mud? It can crack the rock, it slows the bit and it costs more. The right weight is the lightest that is safe.' },
      {
        say: 'The rock fights back. Fluid in its pores has its own pressure, the pore pressure. In ordinary rock it is about 0.433 to 0.465 psi per foot.',
      },
      { say: 'Deep rock is full of water. Open to the surface, its pressure is that of a water column. Water sealed in can be higher: abnormal pressure.' },
      {
        say: 'If the mud is too light, formation fluid pushes into the well: a kick. If too heavy, the rock cracks and mud pours in: lost circulation.',
        board: {
          title: 'The mud window',
          lines: [
            'Pore pressure: below this, a kick (fluid flows in)',
            'Fracture pressure: above this, the rock cracks',
            'Mud weight must sit between them',
            'A margin, often a few tenths of a ppg, over pore pressure',
            'Abnormal pressure makes the window narrow',
          ],
        },
      },
      { say: 'Tripping matters too. Pulling pipe out can swab, or suck, fluid into the hole. So crews keep a small margin of weight and fill the hole as they pull.' },
      {
        lab: {
          title: 'Weighing and testing mud',
          intro: 'Come over to the demonstration table. We have a mud balance, a sack of barite and a Marsh funnel. Let us weigh and test some mud.',
          steps: [
            {
              do: 'Weigh water on the mud balance',
              see: 'The arm levels at 8.3 ppg, which is fresh water. The mud balance is the quickest way to check mud weight at the rig.',
            },
            {
              do: 'Stir in barite and weigh again',
              ask: 'What happens to the reading as you add barite?',
              replies: ['It stays at 8.3', 'It falls', 'It rises'],
              right: 2,
              why: 'Barite is far denser than water, so a gallon of the mix weighs more. Adding barite is how mud is weighted up, and the balance shows the new weight.',
            },
            {
              do: 'Time a quart through the Marsh funnel',
              see: 'Fresh water drains in about 26 seconds. This bentonite mud takes about 45 seconds. A longer time means thicker mud, which carries cuttings better but pumps harder.',
            },
            {
              do: 'Pick a weight for the hole',
              ask: 'At the depth you are drilling, pore pressure equals 9.0 ppg and fracture pressure 13.0 ppg. Which mud weight is best?',
              replies: ['8.5 ppg', '10.5 ppg', '13.5 ppg'],
              right: 1,
              why: '8.5 is below pore pressure, so the well kicks. 13.5 is above the fracture pressure, so it loses mud into the rock. 10.5 sits inside the window with a margin.',
            },
            {
              do: 'Stop the pumps for a connection',
              ask: 'Static mud is 10.0 ppg and pore pressure is 10.2 ppg equivalent. With pumps on, friction adds 0.5. What happens at a connection?',
              replies: ['Nothing', 'The rock fractures', 'The well can flow in once pumps stop'],
              right: 2,
              why: 'With the pumps on, the pressure is like 10.5 ppg, which holds the well. With them off it drops to 10.0, below the 10.2 pore pressure, so fluid can enter.',
            },
          ],
          record: 'In your own words: why is the mud weight chosen between the pore pressure and the fracture pressure?',
          after: 'This window is the center of drilling design. Everything else, even the casing, is planned around it.',
        },
      },
      {
        solve: {
          title: 'Mud weight to balance the formation',
          prompt: 'At 12,500 ft true vertical depth the formation pore pressure is 7,800 psi. What mud weight, in ppg, exactly balances it? Use P = 0.052 × MW × TVD.',
          answer: 12,
          tolerance: 0.05,
          unit: 'ppg',
          hints: [
            'MW = P ÷ (0.052 × TVD).',
            '0.052 × 12,500 = 650. Divide 7,800 by 650.',
          ],
          solution: 'MW = P ÷ (0.052 × TVD) = 7,800 ÷ (0.052 × 12,500) = 7,800 ÷ 650 = 12.0 ppg. In practice, add a small margin above that.',
          after: 'Twelve ppg just balances. A real plan runs a bit above it.',
        },
      },
      {
        say: 'Pumping adds friction. Mud rubbing its way up the annulus raises the pressure at the bottom. That extra is expressed as an equivalent weight.',
        board: {
          title: 'Equivalent circulating density',
          lines: [
            'ECD = MW + ΔP annulus ÷ (0.052 × TVD)',
            'ΔP annulus: friction pressure loss going up the annulus',
            '10 ppg, 260 psi loss, 10,000 ft: 260 ÷ 520 = 0.5',
            'ECD = 10 + 0.5 = 10.5 ppg',
            'Pumps off: ECD falls back to 10.0 ppg',
          ],
        },
      },
      {
        solve: {
          title: 'Equivalent circulating density',
          prompt: 'Mud weight is 11.0 ppg and the friction pressure loss in the annulus is 390 psi at 12,000 ft true vertical depth. What is the ECD, in ppg?',
          answer: 11.625,
          tolerance: 0.02,
          unit: 'ppg',
          hints: [
            'Extra weight = 390 ÷ (0.052 × 12,000).',
            '0.052 × 12,000 = 624. 390 ÷ 624 = 0.625. Add it to 11.0.',
          ],
          solution: 'Extra = 390 ÷ (0.052 × 12,000) = 390 ÷ 624 = 0.625 ppg. ECD = 11.0 + 0.625 = 11.625 ppg.',
          after: 'The bottom of the hole feels 11.6 ppg while pumping, and only 11.0 when the pumps stop.',
        },
      },
      {
        check: {
          ask: 'Pumping at a higher rate raises friction in the annulus. What is the risk if the ECD gets too high?',
          replies: ['A kick', 'Lost circulation, if it passes the fracture pressure', 'The bit overheats', 'Nothing'],
          right: 1,
          why: 'A higher ECD means more pressure at the bottom. If it passes the fracture pressure, the rock cracks and mud is lost. A kick is the opposite risk, from too little pressure.',
        },
      },
      {
        note: {
          prompt: 'Write the formula for hydrostatic pressure, and say in your own words what each part means.',
          example: 'P = 0.052 × mud weight × TVD. Pressure grows with weight and with vertical depth.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Hydrostatic pressure is 0.052 × mud weight in ppg × TVD in feet, in psi.',
      'Mud weight must sit between pore pressure, to avoid a kick, and fracture pressure, to avoid lost circulation.',
      'Barite raises mud weight. A mud balance measures it and a Marsh funnel gauges thickness.',
      'ECD adds friction to the mud weight while pumping. When the pumps stop, it falls back.',
    ],
    words: [
      { term: 'mud weight', means: 'the density of drilling mud, in pounds per gallon' },
      { term: 'hydrostatic pressure', means: 'the pressure at depth caused by the weight of a fluid column' },
      { term: 'pore pressure', means: 'the pressure of the fluid in a rock’s pores' },
      { term: 'fracture pressure', means: 'the pressure at which the rock cracks open' },
      { term: 'kick', means: 'an unplanned flow of formation fluid into the well' },
      { term: 'lost circulation', means: 'mud flowing into the rock instead of returning to the surface' },
      { term: 'ECD', means: 'equivalent circulating density: the mud weight plus friction while pumping' },
    ],
    homework: {
      deed: 'Compute hydrostatic pressure for three mud weights and depths',
      how: 'Make a table with three wells, for example 6,000 ft at 9 ppg, 10,000 ft at 11 ppg and 15,000 ft at 13 ppg. Compute each hydrostatic pressure with P = 0.052 × MW × TVD. Then work out the pressure of fresh water (8.33 ppg) at each depth to see how much extra pressure the heavier mud gives.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'pete302-3',
    title: 'Casing, cementing and well design',
    minutes: 14,
    goals: [
      'Say why casing strings are set and how they nest',
      'Compute a casing design factor from a load and a rating',
      'Estimate cement volume and explain how a good cement job is placed',
    ],
    steps: [
      {
        say: 'A well that stays open is a gamble. So after drilling a section, the crew lines it with steel pipe and cements it in. That pipe is casing.',
        board: {
          title: 'PETE 302 · Lesson 3: Casing and cement',
          lines: [
            'What casing does',
            'Strings nested like a telescope',
            'Loads and design factors',
            'Cement: how much, and how it is placed',
          ],
        },
      },
      {
        say: 'Casing has several jobs. It keeps the hole from caving in, seals off fresh water, isolates weak or high-pressure zones, and carries the BOP.',
        board: {
          title: 'Casing strings',
          lines: [
            'Conductor: first, short and wide; keeps the top from caving',
            'Surface casing: seals off fresh-water zones; holds the BOP',
            'Intermediate casing: isolates weak or high-pressure zones',
            'Production casing or liner: runs to the reservoir',
            'Each string is smaller, so they nest like a telescope',
          ],
        },
      },
      { say: 'Common sizes step down, such as 20, 13⅜, 9⅝ and 7 inches. Each bigger string has to be wide enough for the next bit and casing to pass through it.' },
      { say: 'A liner is casing that hangs inside the last string and does not reach the surface. It saves steel, so it is common in the deepest sections.' },
      { say: 'How do you decide where to stop and set casing? You use the pore and fracture pressures from last lesson.' },
      { say: 'You drill until the mud weight you need nears the fracture strength of the weakest rock. Then you set casing so heavier mud is safe below.' },
      {
        check: {
          ask: 'The mud weight needed in the next section is almost as high as the fracture strength of the rock just drilled. What should the plan do?',
          replies: ['Keep drilling and hope', 'Cut the mud weight', 'Set casing to protect the weak rock', 'Drill faster'],
          right: 2,
          why: 'Casing and cement seal off the weak zone. Then the next section can run heavier mud without cracking it. Cutting weight would let the well kick.',
        },
      },
      {
        say: 'Casing is a pressure vessel hanging in a hole, and it must survive three loads. Each has a rating, and the design factor is rating divided by load.',
        board: {
          title: 'Casing loads',
          lines: [
            'Burst: pressure inside is greater than outside',
            'Collapse: pressure outside is greater than inside',
            'Tension: the weight of the string hanging below',
            'Design factor = rating ÷ load, and it must be above 1',
            'Collapse at 8,000 ft, 10 ppg: 4,160 psi; rating 5,000 → 1.20',
          ],
        },
      },
      { say: 'Operators set their own minimum design factors. Values near 1.1 for burst and collapse and 1.6 or more for tension are typical.' },
      {
        solve: {
          title: 'Collapse design factor',
          prompt: 'Casing hangs in a well with 12 ppg mud outside at 10,000 ft true vertical depth, and it is empty inside. Its collapse rating is 7,020 psi. What is the design factor?',
          answer: 1.125,
          tolerance: 0.01,
          hints: [
            'Collapse load = 0.052 × 12 × 10,000.',
            'Load = 6,240 psi. Design factor = 7,020 ÷ 6,240.',
          ],
          solution: 'Collapse load = 0.052 × 12 ppg × 10,000 ft = 6,240 psi. Design factor = rating ÷ load = 7,020 ÷ 6,240 = 1.125.',
          after: 'About 1.125, which is above 1.1. It meets a typical minimum.',
        },
      },
      { say: 'Below the casing shoe, its bottom end, the crew pressures up until the rock takes fluid. That leak-off test measures the rock’s real strength.' },
      {
        say: 'Now cement. Oilwell cement is Portland cement of special classes, G and H being the common ones, mixed with water into a slurry about 15.8 ppg.',
      },
      {
        say: 'Cement does three things. It holds the casing in place, seals off zones so fluids cannot travel between them, and protects the steel from corrosion.',
        board: {
          title: 'A primary cement job',
          lines: [
            'Circulate the hole clean',
            'Pump spacer, then the cement slurry',
            'Release the top plug behind it',
            'Displace with mud until the plug lands on the float collar',
            'Wait on cement (often 12–24 hours) before drilling out',
          ],
        },
      },
      {
        lab: {
          title: 'Cementing a clear model well',
          intro: 'Come over to the demonstration table. This clear tube is the hole, with a model casing inside, filled with blue mud. We will cement it.',
          steps: [
            {
              do: 'Pump cement with the pipe off to one side',
              see: 'White cement races up the wide side of the annulus. On the narrow side, blue mud stays stuck against the wall in a long strip.',
            },
            {
              do: 'Look at the strip of blue mud',
              ask: 'Why is that channel of leftover mud dangerous in a real well?',
              replies: ['Fluids can travel up the channel to other zones', 'It makes the cement heavier', 'It makes the pipe lighter'],
              right: 0,
              why: 'The mud strip never sets. Gas or fluid can travel up it from deep zones to shallow ones, and the zones are no longer isolated. A leaking well is the result.',
            },
            {
              do: 'Add centralizers and cement again',
              see: 'The centralizers hold the pipe in the middle of the hole. Now the cement fills the whole ring and pushes the blue mud ahead of it, all the way around.',
            },
            {
              do: 'Pump spacer ahead of the cement',
              ask: 'What does a spacer fluid do?',
              replies: ['Makes the cement set faster', 'Keeps mud and cement from mixing', 'Cools the hole'],
              right: 1,
              why: 'Mud and cement react badly together, since mixed cement may never set. A spacer separates them and also helps wash the hole wall clean.',
            },
          ],
          record: 'In your own words: what two things made the cement job in the model better?',
          after: 'Centered pipe and a spacer are standard for a reason. A bad cement job can end a well.',
        },
      },
      {
        say: 'How much cement? You fill the gap between hole and casing. In field units its capacity is (hole² − casing²) ÷ 1,029.4 barrels per foot.',
        board: {
          title: 'Cement volume',
          lines: [
            'Annular capacity (bbl/ft) = (Dh² − Dc²) ÷ 1,029.4',
            'Diameters in inches; 1 barrel = 42 gallons',
            'Hole 12.25 in, casing 9.625 in: 150.06 − 92.64 = 57.42',
            '57.42 ÷ 1,029.4 = 0.0558 bbl/ft',
            'Add excess (often 20–50 percent) for a hole that is washed out',
          ],
        },
      },
      {
        solve: {
          title: 'Cement for a casing string',
          prompt: 'A 12.25 in hole holds 9.625 in casing. Cement must fill 2,000 ft of the annulus, with 30 percent excess. Annular capacity is 0.0558 bbl/ft. How many barrels of slurry are needed?',
          answer: 145,
          tolerance: 1.5,
          unit: 'bbl',
          hints: [
            'Barrels without excess = 0.0558 × 2,000.',
            'That is 111.6 bbl. Add 30 percent by multiplying by 1.30.',
          ],
          solution: 'Annular volume = 0.0558 × 2,000 ft = 111.6 bbl. With 30 percent excess, 111.6 × 1.30 = 145 bbl.',
          after: 'About 145 barrels. The excess covers hole sections washed wider than the bit.',
        },
      },
      {
        check: {
          ask: 'After the cement is pumped and the plug lands, the crew waits before drilling out. Why?',
          replies: ['To let the cement set and gain strength', 'To cool the casing', 'To check the mud weight', 'To rest the crew'],
          right: 0,
          why: 'Cement is a liquid slurry when pumped. Drilling out too soon would break up soft cement and ruin the seal. A bond log can check it later.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why are the casing strings made smaller as the well goes deeper?',
          look: ['nest', 'inside', 'smaller', 'bit', 'pass through'],
          model: 'Each new section is drilled through the casing above it, so the bit and the next casing must be smaller than the last one. That makes the strings nest inside each other like a telescope.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Casing is set where the mud weight needed nears the rock’s fracture strength. Strings nest, each one smaller than the last.',
      'Casing must survive burst, collapse and tension. Design factor = rating ÷ load.',
      'Cement holds the casing, isolates zones and protects steel. Centered pipe and a spacer help it fill the ring.',
      'Annular capacity is (hole² − casing²) ÷ 1,029.4 bbl/ft. Add excess for washouts.',
    ],
    words: [
      { term: 'casing', means: 'steel pipe set in a well and cemented in place' },
      { term: 'casing shoe', means: 'the bottom end of a casing string' },
      { term: 'design factor', means: 'a pipe’s rating divided by the load on it' },
      { term: 'collapse', means: 'failure of pipe from pressure pushing in from outside' },
      { term: 'centralizer', means: 'a device that holds casing in the middle of the hole' },
      { term: 'spacer', means: 'a fluid pumped between mud and cement to keep them apart' },
      { term: 'wait on cement', means: 'the time given for cement to set before work resumes' },
    ],
    homework: {
      deed: 'Compute casing loads and cement for a small well plan',
      how: 'Invent a well with 9⅝ in casing in a 12¼ in hole, 10,000 ft deep, with 11 ppg mud. Compute the collapse load for an empty string (0.052 × MW × TVD). Pick a rating 12 percent higher and find the design factor. Then work out the cement for 1,500 ft of annulus with 25 percent excess, using the capacity formula from class.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'pete302-4',
    title: 'Directional drilling and well control',
    minutes: 14,
    goals: [
      'Describe well paths and compute where a build section ends',
      'Name the signs of a kick and the first steps of the response',
      'Compute a kill mud weight from shut-in pressure',
    ],
    steps: [
      {
        say: 'Last lesson. Wells are not always straight down, so we steer them. And when something goes wrong underground, we must stop it. Both take math.',
        board: {
          title: 'PETE 302 · Lesson 4: Steering and control',
          lines: [
            'Why wells are steered',
            'Build geometry',
            'Kicks and shutting the well in',
            'The kill mud weight',
          ],
        },
      },
      {
        say: 'Why steer? To reach rock that is not below the rig, to drill many wells from one pad, and to run sideways in a thin reservoir for thousands of feet.',
        board: {
          title: 'Well vocabulary',
          lines: [
            'MD: measured depth, along the hole',
            'TVD: true vertical depth',
            'Inclination: angle from vertical; 90° is horizontal',
            'Azimuth: compass direction of the well',
            'KOP: kickoff point, where the well starts to bend',
          ],
        },
      },
      { say: 'Paths are named for letters. A J-well builds angle and holds it. An S-well builds, holds and drops back. A horizontal well builds to 90 degrees.' },
      { say: 'To steer, drillers use a mud motor with a slightly bent housing, or a rotary steerable tool that points the bit while the whole string turns.' },
      { say: 'Measurement while drilling, MWD, sends inclination and azimuth up as pulses in the mud, so the driller always knows where the bit is going.' },
      {
        say: 'A build section is an arc of a circle. The build rate is how fast the angle grows, in degrees per hundred feet. From it you get the radius.',
        board: {
          title: 'Build geometry',
          lines: [
            'Radius R = 5,729.58 ÷ build rate (°/100 ft), in feet',
            'Rate 3°/100 ft: R = 5,729.58 ÷ 3 = 1,910 ft',
            'TVD gained = R × sin I; sideways = R × (1 − cos I)',
            'To I = 60°: TVD 1,654 ft, sideways 955 ft',
            'MD along the build = I ÷ rate × 100 = 2,000 ft',
          ],
        },
      },
      {
        check: {
          ask: 'A well builds from vertical to 90° at 3° per 100 ft. How many feet of measured depth is the build section?',
          replies: ['270 ft', '1,910 ft', '3,000 ft', '9,000 ft'],
          right: 2,
          why: 'It builds 3 degrees every 100 ft. 90 ÷ 3 = 30 hundreds, which is 3,000 ft of measured depth. 1,910 ft is the radius, a different length.',
        },
      },
      {
        solve: {
          title: 'Where the build ends',
          prompt: 'A well kicks off at 4,000 ft TVD and builds at 3°/100 ft to 90°. The radius is 1,910 ft. What is the true vertical depth at the end of the build?',
          answer: 5910,
          tolerance: 5,
          unit: 'ft',
          hints: [
            'At 90°, the TVD gained during the build equals the radius, R × sin 90°.',
            'Add 1,910 ft to the kickoff depth.',
          ],
          solution: 'TVD gained = R × sin 90° = 1,910 × 1 = 1,910 ft. TVD at the end of the build = 4,000 + 1,910 = 5,910 ft. The well is now horizontal.',
          after: 'The target zone has to be at 5,910 ft vertical for the well to land in it.',
        },
      },
      {
        say: 'Now well control. The first barrier is the mud: its weight holds the formation back. The second is the blowout preventer, the BOP, on top of the well.',
      },
      {
        say: 'A kick is formation fluid entering the well. It is a warning. Caught early, it is routine. Caught late, it can become a blowout.',
        board: {
          title: 'Kick signs and first response',
          lines: [
            'Pit level rises with no mud added',
            'Flow out of the annulus increases at the same pump rate',
            'Flow continues when the pumps are stopped',
            'Response: stop drilling, shut in the well with the BOP',
            'Read the shut-in pressures, then plan the kill',
          ],
        },
      },
      {
        lab: {
          title: 'A kick on the drill model',
          at: 2,
          intro: 'Come over to the drill model. Wendell has set the scale rig at 10,000 ft of vertical depth with 10 ppg mud. He will let it take a kick.',
          steps: [
            {
              do: 'Run steady and watch the pit',
              see: 'The pump rate is steady and the pit level is flat. Flow out of the annulus matches flow in. This is a well that is behaving.',
            },
            {
              do: 'Let the model take a kick',
              ask: 'The pit gains 8 barrels with the pump rate unchanged, and the flow out rises. What does it mean?',
              replies: ['The pump is failing', 'Mud is too heavy', 'Formation fluid is entering the well'],
              right: 2,
              why: 'More fluid is coming out than going in. The extra can only come from the formation, so the well is taking a kick. A heavy mud would not do that.',
            },
            {
              do: 'Shut in the well',
              see: 'Wendell closes the BOP. When the pressures settle, the drill pipe gauge reads 520 psi and the casing gauge reads 700 psi. The well is now closed and safe to study.',
            },
            {
              do: 'Compare the two gauges',
              ask: 'Why is the casing pressure higher than the drill pipe pressure?',
              replies: ['The gauges are wrong', 'The influx in the annulus is lighter than mud, so it holds back less', 'The pump is still running'],
              right: 1,
              why: 'The drill pipe is full of mud of known weight, so it shows the formation’s extra pressure directly. The annulus holds light influx, so the surface must carry more.',
            },
          ],
          record: 'In your own words: what are the first three signs of a kick, and what do you do first?',
          after: 'Crews drill for this on every rig. The pressure on the drill pipe gauge is the number that sets the kill.',
        },
      },
      {
        say: 'The drill pipe pressure is the formation’s extra pressure over what the mud holds. Add enough mud weight to cover it, and the well is balanced.',
        board: {
          title: 'Kill mud weight',
          lines: [
            'SIDPP = shut-in drill pipe pressure',
            'Kill MW = current MW + SIDPP ÷ (0.052 × TVD)',
            'MW 10.0 ppg, SIDPP 520 psi, TVD 10,000 ft',
            '520 ÷ (0.052 × 10,000) = 520 ÷ 520 = 1.0 ppg',
            'Kill MW = 10.0 + 1.0 = 11.0 ppg',
          ],
        },
      },
      {
        solve: {
          title: 'Kill mud weight',
          prompt: 'A well at 8,000 ft TVD has 11.0 ppg mud. After a kick, the shut-in drill pipe pressure is 416 psi. What kill mud weight is needed, in ppg?',
          answer: 12,
          tolerance: 0.05,
          unit: 'ppg',
          hints: [
            'Extra weight = SIDPP ÷ (0.052 × TVD).',
            '0.052 × 8,000 = 416. So 416 ÷ 416 = 1.0 ppg. Add it to 11.0.',
          ],
          solution: 'Extra = 416 ÷ (0.052 × 8,000) = 416 ÷ 416 = 1.0 ppg. Kill MW = 11.0 + 1.0 = 12.0 ppg.',
          after: 'Twelve ppg, circulated in slowly, brings the well back under control.',
        },
      },
      { say: 'Two ways to kill a kick: the driller’s method circulates the influx out first, and wait and weight mixes the kill mud first, then circulates once.' },
      {
        say: 'In April 2010 the Macondo well in the Gulf of Mexico blew out and eleven people died. Barriers failed, and warning signs were misread.',
      },
      { say: 'Steering also finished that well. A relief well was steered to meet it far below the seabed, and it was sealed with cement from below.' },
      {
        check: {
          ask: 'During a connection the pit level rises and flow continues with the pumps off. What should the crew do first?',
          replies: ['Shut in the well', 'Drill ahead to see if it stops', 'Add water to the mud', 'Wait an hour and watch'],
          right: 0,
          why: 'Continuing flow with the pumps off is a clear kick sign. The first action is to close the BOP and shut in, then read the pressures. Every minute of waiting adds influx.',
        },
      },
      {
        explain: {
          ask: 'In your own words: what two layers of protection keep a well from blowing out, and which one does a kick test?',
          look: ['mud', 'hydrostatic', 'BOP', 'barrier', 'kick'],
          model: 'The first barrier is the weight of the mud, which holds the formation back. The second is the blowout preventer, which seals the well. A kick shows that the first barrier has failed, so the second is used.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Wells are steered to reach targets, drill from one pad and run sideways in thin reservoirs. MWD tracks inclination and azimuth.',
      'A build arc has radius 5,729.58 ÷ build rate. At 90° it gains TVD equal to its radius.',
      'Kick signs: a pit gain, more flow out, flow with the pumps off. Shut in first, then read the pressures.',
      'Kill mud weight = current weight + SIDPP ÷ (0.052 × TVD).',
    ],
    words: [
      { term: 'measured depth', means: 'the length of the hole along its path' },
      { term: 'kickoff point', means: 'the depth at which a well begins to turn away from vertical' },
      { term: 'build rate', means: 'how quickly a well’s angle increases, in degrees per hundred feet' },
      { term: 'MWD', means: 'measurement while drilling: tools that report the bit’s direction in real time' },
      { term: 'blowout preventer', means: 'a stack of valves on the wellhead that seals the well in an emergency' },
      { term: 'SIDPP', means: 'the shut-in drill pipe pressure after a kick' },
    ],
    homework: {
      deed: 'Plan a horizontal well: build radius, build length, kill weight',
      how: 'Choose a build rate between 2 and 6°/100 ft and a kickoff depth. Compute the radius (5,729.58 ÷ rate), the sideways distance and measured depth of the build to 90°, and the TVD at the end. Then invent a kick with a shut-in drill pipe pressure and compute the kill mud weight for your depth. Show every step on one page.',
    },
  },

  // ═════════════════════════════════════════════ Unit 2 · Practice (5–8)
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'pete302-5',
    title: 'Practice: weight on bit and the drill string',
    minutes: 13,
    goals: [
      'Size the drill collars for a planned weight on bit',
      'Predict what the weight indicator reads while drilling',
      'Catch the common mistakes in string weight sums',
    ],
    steps: [
      {
        say: 'Welcome to the practice unit. You know the rig, the mud, the casing and the steering. Now we use them on harder, real numbers until you are sure.',
        board: {
          title: 'PETE 302 · Lesson 5: Practice with the string',
          lines: [
            'Buoyed weight of the collars',
            'How many feet of collars you need',
            'What the weight indicator shows',
            'Mistakes people really make',
          ],
        },
      },
      { say: 'Recall from lesson 1: hook load equals weight in air times the buoyancy factor. Today that one idea answers three planning questions.' },
      {
        say: 'First question: how many collars? The rule is to keep the neutral point inside the collars, so the thin pipe above never goes into compression.',
        board: {
          title: 'Sizing the collars',
          lines: [
            'Collar length L = WOB × SF ÷ (w × BF)',
            'WOB: planned weight on bit, lb',
            'SF: safety margin, often 1.15 (15 percent extra)',
            'w: collar weight in air, lb/ft; BF from the mud',
            'Neutral point: where the string goes from push to pull',
          ],
        },
      },
      { say: 'A worked example. We want 30,000 lb on the bit in 10 ppg mud. The collars weigh 147 lb per foot. BF is 1 minus 10 over 65.4, or 0.847.' },
      { say: 'Buoyed collar weight is 147 times 0.847, about 124.5 lb per foot. Thirty thousand times 1.15 is 34,500. Divide: about 277 feet of collars.' },
      { say: 'Collars come in joints of about 30 feet, so 277 feet rounds up to ten joints, 300 feet. Always round up, never down.' },
      {
        solve: {
          title: 'Feet of collars for the plan',
          prompt: 'You plan 40,000 lb weight on bit in 12 ppg mud. The collars weigh 150 lb/ft in air. Steel is 65.4 ppg. With a 1.15 safety margin, how many feet of collars do you need?',
          answer: 375.6,
          tolerance: 2,
          unit: 'ft',
          hints: [
            'BF = 1 − 12 ÷ 65.4 = 0.8165. Buoyed weight = 150 × 0.8165.',
            'Buoyed weight is about 122.5 lb/ft. Divide 40,000 × 1.15 = 46,000 by it.',
          ],
          solution: 'BF = 1 − 12 ÷ 65.4 = 0.8165. Buoyed collars = 150 × 0.8165 = 122.5 lb/ft. L = 46,000 ÷ 122.5 = about 376 ft. Round up to 13 joints of 30 ft, 390 ft.',
          after: 'Heavier mud buoys the collars more, so you need more of them for the same weight on bit.',
        },
      },
      { say: 'In a steep well, collars lying on the low side push little along the hole, so heavyweight pipe higher up gives the weight. Today we stay vertical.' },
      {
        say: 'Second question: what does the driller see? The weight indicator shows the hook load. With the bit on bottom, the bit takes some of the weight.',
        board: {
          title: 'The weight indicator',
          lines: [
            'Off bottom: indicator = buoyed string weight',
            'On bottom: indicator = buoyed weight − WOB',
            'The driller sets WOB by slacking off',
            'The block and top drive are zeroed out first',
            'Weight in air uses the length of pipe (MD)',
          ],
        },
      },
      { say: 'Notice the last line. Weight uses the whole length of pipe, the measured depth. Pressure uses true vertical depth. Mixing them up is a classic error.' },
      {
        check: {
          ask: 'Off bottom the indicator reads 180,000 lb. The driller slacks off until it reads 150,000 lb. What is the weight on bit?',
          replies: ['150,000 lb', '30,000 lb', '330,000 lb', '180,000 lb'],
          right: 1,
          why: 'Whatever the hook no longer carries rests on the bit. 180,000 − 150,000 = 30,000 lb on the bit.',
        },
      },
      {
        lab: {
          title: 'Putting weight on the bit',
          at: 2,
          intro: 'Come over to the drill model. Wendell has the bit just off bottom. You will set the weight on bit by reading the indicator.',
          steps: [
            {
              do: 'Read the indicator off bottom',
              see: 'The needle steadies at 120 units on the scale. That is the buoyed weight of the whole string hanging from the hook.',
            },
            {
              do: 'Slack off slowly onto bottom',
              see: 'As the bit touches, the needle falls. Wendell stops when it reads 100. The bit now carries what the hook gave up.',
            },
            {
              do: 'Work out the weight on bit',
              ask: 'Off bottom 120, on bottom 100. How much weight is on the bit?',
              replies: ['20 units', '100 units', '220 units'],
              right: 0,
              why: 'Weight on bit is the drop in hook load: 120 − 100 = 20 units. The 100 is what the hook still holds.',
            },
            {
              do: 'Slack off far past the collars’ weight',
              see: 'Wendell lowers more. On the clear model, the thin pipe above the collars bows into a gentle curve. That is buckling, and real pipe fails this way.',
            },
          ],
          record: 'In your own words: why must the weight on bit stay below the buoyed weight of the collars?',
          after: 'Real drillers do this all shift. The indicator is the way you feel the bottom of a hole miles away.',
        },
      },
      { say: 'Now one more on your own, the whole string. Add the pipe and the collars, buoy the sum, then take off the weight on bit.' },
      {
        solve: {
          title: 'The indicator while drilling',
          prompt: 'A string has 8,000 ft of drill pipe at 22 lb/ft and 400 ft of collars at 150 lb/ft, in 10 ppg mud. Steel is 65.4 ppg. The driller puts 35,000 lb on the bit. What does the weight indicator read, in lb?',
          answer: 164914,
          tolerance: 300,
          unit: 'lb',
          hints: [
            'Air weight = 8,000 × 22 + 400 × 150 = 236,000 lb. BF = 1 − 10 ÷ 65.4.',
            'Buoyed weight = 236,000 × 0.8471 = about 199,900 lb. Now subtract the weight on bit.',
          ],
          solution: 'Air weight = 176,000 + 60,000 = 236,000 lb. BF = 0.8471. Buoyed = 199,914 lb. On bottom the indicator reads 199,914 − 35,000 = about 164,900 lb.',
          after: 'Good. Sum, buoy, subtract. That order never changes.',
        },
      },
      {
        say: 'Here are the mistakes I see most, on paper and on rigs. Check each one before you trust a string weight.',
        board: {
          title: 'Catch these',
          lines: [
            'Forgot buoyancy: used weight in air',
            'Used TVD for weight, or MD for pressure',
            'Left out the collars or the BHA tools',
            'Rounded collar joints down, not up',
            'Units: lb/ft times ft gives lb; check it',
          ],
        },
      },
      { say: 'A quick self-check: buoyed weight must be less than air weight, and in normal mud by 10 to 25 percent. If not, look again.' },
      {
        check: {
          ask: 'Your hook load answer for a string in 11 ppg mud is larger than its weight in air. What does that tell you?',
          replies: ['The mud is too light', 'The string is buckled', 'Heavier mud adds weight', 'There is a mistake; buoyancy always makes it lighter'],
          right: 3,
          why: 'Mud always pushes up on the steel, so the buoyed weight is less than the air weight. A bigger answer means you multiplied or added wrongly.',
        },
      },
      {
        note: {
          prompt: 'Write the three steps for the hook load while drilling, and one mistake you will check for.',
          example: 'Add the air weights, multiply by BF, subtract WOB. Check: did I use MD for weight?',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Collar length = WOB × safety margin ÷ (collar weight × BF). Round up to whole joints.',
      'Off bottom the indicator shows the buoyed string weight; on bottom it shows that minus WOB.',
      'Weight uses measured depth, pressure uses true vertical depth.',
      'A buoyed weight larger than the air weight is always a mistake.',
    ],
    words: [
      { term: 'weight on bit', means: 'the part of the string’s weight resting on the bit, in pounds' },
      { term: 'neutral point', means: 'the point in the string where it changes from compression to tension' },
      { term: 'weight indicator', means: 'the gauge on the rig floor that shows the hook load' },
      { term: 'slack off', means: 'to lower the string so the bit takes weight' },
      { term: 'buckling', means: 'a pipe in compression bending sideways' },
    ],
    homework: {
      deed: 'Build a string weight sheet in a spreadsheet and test it on three strings',
      how: 'Open a free spreadsheet (Google Sheets or LibreOffice Calc). Make input cells for pipe length and weight, collar length and weight, mud weight and WOB. Add formulas for BF, air weight, buoyed weight, indicator on bottom and collar length needed. Check it against the two problems from class, then run three strings of your own. Save the file.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'pete302-6',
    title: 'Practice: leak-off tests and the pressure window',
    minutes: 14,
    goals: [
      'Turn a leak-off test into a fracture gradient in ppg',
      'Compute the most pressure the casing shoe can take at surface',
      'Weigh mud on a mud balance and check it',
    ],
    steps: [
      {
        say: 'Today we practice the mud window from lesson 2, with the numbers a real rig hands you. The weak point is usually the last casing shoe.',
        board: {
          title: 'PETE 302 · Lesson 6: Practice with pressure',
          lines: [
            'Gradients in psi/ft and in ppg',
            'The leak-off test at the shoe',
            'MAASP: the surface pressure limit',
            'Weighing mud for real',
          ],
        },
      },
      {
        say: 'Geologists often give pressure as a gradient, psi per foot. Divide by 0.052 and you have an equivalent mud weight in ppg.',
        board: {
          title: 'Gradients and ppg',
          lines: [
            'ppg = gradient (psi/ft) ÷ 0.052',
            'Fresh water: 0.433 psi/ft = 8.33 ppg',
            'Normal pore pressure: about 0.465 psi/ft = 8.9 ppg',
            '0.585 psi/ft ÷ 0.052 = 11.25 ppg',
            'Same idea, two units; always say which you mean',
          ],
        },
      },
      {
        check: {
          ask: 'The pore pressure gradient at a depth is 0.624 psi/ft. What mud weight just balances it?',
          replies: ['12.0 ppg', '6.24 ppg', '0.62 ppg', '32.4 ppg'],
          right: 0,
          why: '0.624 ÷ 0.052 = 12.0 ppg. Dividing by 0.052 turns a gradient into a mud weight.',
        },
      },
      { say: 'After each casing string is cemented, the crew drills a few feet of new hole and runs a leak-off test, an LOT. It measures what the shoe can hold.' },
      {
        say: 'They shut the well and pump slowly. Pressure climbs in a straight line. When the line bends over, the rock is starting to take mud. That is leak-off.',
        board: {
          title: 'The leak-off test',
          lines: [
            'Pump slowly with the well shut in',
            'Plot surface pressure against volume pumped',
            'Leak-off: the line stops being straight',
            'EMW = test MW + P(LOT) ÷ (0.052 × shoe TVD)',
            'A formation integrity test (FIT) stops at a set value',
          ],
        },
      },
      { say: 'Example: shoe at 5,000 ft, test mud 9.5 ppg, leak-off at 780 psi. 0.052 times 5,000 is 260. 780 over 260 is 3.0. EMW is 12.5 ppg.' },
      { say: 'A formation integrity test, an FIT, stops at a planned pressure. It proves the shoe holds what the next section needs, without breaking rock.' },
      {
        solve: {
          title: 'Fracture gradient from a leak-off test',
          prompt: 'The casing shoe is at 6,000 ft TVD. The test is run with 9.0 ppg mud, and leak-off comes at 1,092 psi on the surface gauge. What is the leak-off equivalent mud weight, in ppg?',
          answer: 12.5,
          tolerance: 0.05,
          unit: 'ppg',
          hints: [
            'EMW = 9.0 + 1,092 ÷ (0.052 × 6,000).',
            '0.052 × 6,000 = 312. 1,092 ÷ 312 = 3.5. Add it to 9.0.',
          ],
          solution: 'EMW = 9.0 + 1,092 ÷ (0.052 × 6,000) = 9.0 + 1,092 ÷ 312 = 9.0 + 3.5 = 12.5 ppg.',
          after: 'Use the shoe depth, not the bit depth. The test checks the weakest open rock, just below the shoe.',
        },
      },
      { say: 'Why does this matter? In a kill, casing pressure rises as gas comes up the annulus. Pass the shoe’s limit and you can break the rock and lose mud.' },
      {
        say: 'From the LOT comes MAASP, the maximum allowable annular surface pressure. During a kill, the casing gauge should stay below it.',
        board: {
          title: 'MAASP',
          lines: [
            'MAASP = (EMW at LOT − current MW) × 0.052 × shoe TVD',
            'EMW 12.5, mud 10.5, shoe 5,000 ft',
            '(12.5 − 10.5) × 0.052 × 5,000 = 520 psi',
            'Heavier mud now means a smaller MAASP',
            'Recompute it every time the mud weight changes',
          ],
        },
      },
      {
        solve: {
          title: 'MAASP on your own',
          prompt: 'The shoe at 6,000 ft TVD leaked off at 12.5 ppg equivalent. You are now drilling with 11.0 ppg mud. What is the MAASP, in psi?',
          answer: 468,
          unit: 'psi',
          hints: [
            'MAASP = (12.5 − 11.0) × 0.052 × 6,000.',
            '1.5 × 312 = ?',
          ],
          solution: 'MAASP = (12.5 − 11.0) × 0.052 × 6,000 = 1.5 × 312 = 468 psi.',
          after: 'Write that number on the kill sheet. It is the casing pressure you plan not to pass.',
        },
      },
      { say: 'Every number so far starts with a mud weight. So let us make sure you can measure one yourself.' },
      {
        lab: {
          title: 'Weighing mud on a mud balance',
          intro: 'Come over to the demonstration table. The mud balance is here with two cups: fresh water and a sample from the model’s pit.',
          steps: [
            {
              do: 'Calibrate with fresh water',
              ask: 'The cup is full of fresh water. What should the balance read if it is calibrated?',
              replies: ['8.33 ppg', '10.0 ppg', '0.433 ppg'],
              right: 0,
              why: 'Fresh water weighs 8.33 pounds per gallon. If the balance reads anything else, adjust its calibration weight before measuring mud.',
            },
            {
              do: 'Fill the cup with mud and cap it',
              see: 'Mud squeezes out of the hole in the lid. You wipe the arm clean. Trapped air or mud on the outside would give a false reading.',
            },
            {
              do: 'Slide the rider until the bubble centers',
              see: 'The bubble sits centered with the rider at 10.4 ppg. You read the scale at the rider’s marked edge, the way API RP 13B-1 and the maker’s manual describe.',
            },
            {
              do: 'Compare with the mud report',
              ask: 'The program calls for 10.5 ppg. Your reading is 10.4. What do you do?',
              replies: ['Nothing; 0.1 never matters', 'Weigh it again, then tell the mud engineer', 'Add water'],
              right: 1,
              why: 'First confirm the reading. Then report it: the mud engineer adjusts the weight. Adding water would make it lighter still.',
            },
          ],
          record: 'In your own words: why do you calibrate the balance with fresh water first?',
          after: 'Derrickhands weigh mud like this many times a day. It is the simplest test on the rig and one of the most important.',
        },
      },
      {
        say: 'The mistakes here. Using bit depth in the LOT formula. Forgetting to add the test mud weight. And keeping an old MAASP after the mud changes.',
        board: {
          title: 'Catch these',
          lines: [
            'LOT uses shoe TVD, not bit depth or MD',
            'EMW = test mud + extra; do not forget the mud',
            'Gradient vs ppg: did you divide by 0.052?',
            'New mud weight: new MAASP',
            'Self-check: pore < MW < ECD < fracture',
          ],
        },
      },
      {
        check: {
          ask: 'The mud weight is raised from 10.5 to 11.5 ppg with the shoe at 5,000 ft. What happens to the MAASP?',
          replies: ['It stays the same', 'It rises by 260 psi', 'It falls by 260 psi', 'It doubles'],
          right: 2,
          why: 'Heavier mud already uses more of the shoe’s strength, so less is left for surface pressure. 1.0 × 0.052 × 5,000 = 260 psi less.',
        },
      },
      { say: 'The last line on the board is your self-check. Pore pressure, then mud weight, then ECD, then fracture. If your numbers break that order, stop.' },
      { say: 'When the order breaks, the fix is a casing point or a change of mud. You will choose casing points that way in the project unit.' },
      {
        explain: {
          ask: 'In your own words: what does a leak-off test tell you, and why does the MAASP shrink as the mud gets heavier?',
          look: ['shoe', 'fracture', 'pressure', 'mud weight', 'margin'],
          model: 'The LOT tells you how much pressure the rock just below the shoe can take before it starts to fracture. Heavier mud uses more of that strength, so less margin is left for pressure at the surface.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Mud weight in ppg = gradient in psi/ft ÷ 0.052. Fresh water is 0.433 psi/ft, 8.33 ppg.',
      'LOT EMW = test mud weight + leak-off pressure ÷ (0.052 × shoe TVD).',
      'MAASP = (LOT EMW − current mud weight) × 0.052 × shoe TVD. Recompute it when the mud changes.',
      'Calibrate a mud balance with fresh water before you trust it.',
    ],
    words: [
      { term: 'leak-off test', means: 'a pressure test below a new casing shoe that finds where the rock starts to take fluid' },
      { term: 'formation integrity test', means: 'a pressure test at the shoe that stops at a planned value, not at leak-off' },
      { term: 'equivalent mud weight', means: 'a pressure at a depth written as the mud weight that would make it' },
      { term: 'MAASP', means: 'maximum allowable annular surface pressure: the casing pressure limit set by the shoe' },
      { term: 'mud balance', means: 'a beam scale with a cup that measures mud density' },
      { term: 'pressure gradient', means: 'how fast pressure rises with depth, in psi per foot' },
    ],
    homework: {
      deed: 'Weigh a household liquid with a kitchen scale and turn it into ppg',
      how: 'Use a kitchen scale and a measuring cup. Weigh the empty cup, then one cup of tap water, then one cup of a safe liquid like salt water, milk or cooking oil. Convert each to pounds per gallon (16 cups to a gallon; 1 lb = 453.6 g). Check that water comes out near 8.33 ppg. Then turn each into a gradient (× 0.052) and write all of it in a small table. Photograph the table.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'pete302-7',
    title: 'Practice: casing loads and the cement job',
    minutes: 14,
    goals: [
      'Check a casing string for burst and tension',
      'Compute the displacement volume to land the top plug',
      'Spot the mistakes that ruin a cement job on paper',
    ],
    steps: [
      {
        say: 'In lesson 3 you checked collapse and sized the cement. Today we add burst and tension, and the volume that puts the cement exactly where it belongs.',
        board: {
          title: 'PETE 302 · Lesson 7: Practice with casing',
          lines: [
            'A simple burst load',
            'Tension with buoyancy',
            'Displacing the cement',
            'Mistakes and self-checks',
          ],
        },
      },
      { say: 'One rule runs through today: pressure loads use true vertical depth, and weight uses measured depth. Hold on to it.' },
      {
        say: 'Burst is pressure from inside. A common simple case: the casing fills with gas from a kick at the next total depth, and the well is shut in.',
        board: {
          title: 'A simple burst load',
          lines: [
            'Gas column inside, from the next TD to surface',
            'Gas gradient: about 0.1 psi/ft',
            'Surface load = pore pressure at TD − 0.1 × TD (TVD)',
            'Pore 7,200 psi at 12,000 ft: 7,200 − 1,200 = 6,000 psi',
            'Design factor = burst rating ÷ load',
          ],
        },
      },
      { say: 'This simple case puts the greatest load at the top, where gas pushes out and nothing outside pushes back. Real designs also count the fluid outside.' },
      {
        check: {
          ask: 'The casing above is rated 7,430 psi for burst. The surface load is 6,000 psi. What is the burst design factor?',
          replies: ['0.81', '1.24', '13.4', '1.0'],
          right: 1,
          why: 'Design factor = rating ÷ load = 7,430 ÷ 6,000 = 1.24. It is above 1, and above the 1.1 many companies use for burst.',
        },
      },
      { say: 'Each company sets its own minimum design factors. Many use about 1.1 for burst, 1.0 to 1.125 for collapse, and 1.6 or more for tension.' },
      {
        say: 'Tension is the pull at the top. The top joint carries the whole string hanging below it, buoyed by the mud. Use the full length here, MD.',
        board: {
          title: 'Tension at the top joint',
          lines: [
            'Air weight = length (ft) × weight (lb/ft)',
            'Buoyed load = air weight × BF',
            'Design factor = joint strength ÷ buoyed load',
            'Ratings come from the maker, per API TR 5C3 formulas',
            'Extra pull to free stuck pipe adds to the load',
          ],
        },
      },
      { say: 'Example: 10,000 ft of 47 lb/ft casing in 11 ppg mud. Air weight is 470,000 lb. BF is 0.832, so the top joint carries about 391,000 lb.' },
      {
        solve: {
          title: 'Tension design factor',
          prompt: 'A string of 8,000 ft of 40 lb/ft casing hangs in 10 ppg mud. Steel is 65.4 ppg. Its joint strength is 630,000 lb. What is the tension design factor?',
          answer: 2.32,
          tolerance: 0.02,
          hints: [
            'Air weight = 8,000 × 40 = 320,000 lb. BF = 1 − 10 ÷ 65.4 = 0.8471.',
            'Buoyed load = 320,000 × 0.8471 = about 271,100 lb. Divide 630,000 by it.',
          ],
          solution: 'Air weight = 320,000 lb. Buoyed load = 320,000 × 0.8471 = 271,070 lb. Design factor = 630,000 ÷ 271,070 = 2.32.',
          after: 'Comfortably above 1.6. Tension rarely limits a string this short; collapse and burst usually do.',
        },
      },
      {
        say: 'Now the cement job. After the slurry, a top plug is pumped down the casing with mud behind it. The volume of mud to push it is the displacement.',
        board: {
          title: 'Displacement volume',
          lines: [
            'Casing capacity (bbl/ft) = ID² ÷ 1,029.4',
            'Use the inside diameter, ID, not the OD',
            'Displacement = capacity × depth of the float collar',
            'The shoe track below the collar keeps its cement',
            'Plug lands: pressure jumps. That is the bump.',
          ],
        },
      },
      { say: 'Worked example: 9 5/8 in casing with an ID of 8.835 in. ID squared is 78.06. Divide by 1,029.4: 0.0758 barrels per foot.' },
      {
        solve: {
          title: 'Displacement to bump the plug',
          prompt: 'Casing with an inside diameter of 8.835 in has its float collar at 7,920 ft. How many barrels of mud displace the top plug onto the float collar?',
          answer: 600.6,
          tolerance: 3,
          unit: 'bbl',
          hints: [
            'Capacity = 8.835² ÷ 1,029.4 = 0.07583 bbl/ft.',
            'Multiply 0.07583 by 7,920 ft.',
          ],
          solution: 'Capacity = 8.835² ÷ 1,029.4 = 78.06 ÷ 1,029.4 = 0.07583 bbl/ft. Displacement = 0.07583 × 7,920 = about 601 bbl.',
          after: 'The cementer counts pump strokes toward that number and watches for the bump.',
        },
      },
      { say: 'Strokes turn barrels into a number you can count. If the pump moves 0.1 barrel a stroke, 600 barrels is 6,000 strokes.' },
      {
        lab: {
          title: 'Bumping the plug on the clear model',
          intro: 'Come over to the demonstration table. The clear cementing model is ready, with dyed cement and mud. You will displace and watch for the bump.',
          steps: [
            {
              do: 'Pump the slurry, then drop the top plug',
              see: 'Gray slurry goes down the clear casing. The rubber top plug follows it, with red mud behind. The plug wipes the casing wall clean as it travels.',
            },
            {
              do: 'Count strokes toward the planned volume',
              see: 'The counter climbs. Cement turns the corner at the shoe and rises up the annulus. Pressure creeps up as the heavy cement lifts.',
            },
            {
              do: 'Watch the gauge near the planned volume',
              ask: 'At the planned volume, the pressure jumps by several hundred psi. What happened?',
              replies: ['The plug landed on the float collar', 'The casing burst', 'The cement set'],
              right: 0,
              why: 'The plug seats on the float collar and seals, so the pump is pushing against a closed pipe. That jump is the bump, and it means the job is displaced.',
            },
            {
              do: 'Bleed off and check the floats',
              see: 'Wendell bleeds the pressure. Only a little fluid flows back, then stops. The float valve is holding the heavier cement in the annulus.',
            },
          ],
          record: 'In your own words: what would happen if you kept pumping past the planned volume without a bump?',
          after: 'Every cementer in the field lives for that bump. No bump at the planned volume is a question you must answer before you go on.',
        },
      },
      { say: 'The job is not done at the bump. The crew waits on cement, WOC, until it is strong enough to drill out. Check your state’s rule for how strong.' },
      {
        say: 'And the mistakes. Each of these has cost real wells their cement seal.',
        board: {
          title: 'Catch these',
          lines: [
            'OD used for capacity instead of ID',
            'Overdisplaced: no cement left in the shoe track',
            'Burst or collapse using MD instead of TVD',
            'Tension using TVD instead of MD',
            'Excess left off the annulus volume',
          ],
        },
      },
      { say: 'Your self-check for displacement: casing capacity should be well under the hole volume per foot. And the bump should come near your number.' },
      {
        check: {
          ask: 'The planned displacement is 600 bbl. At 620 bbl there is still no bump. What is the right move?',
          replies: ['Keep pumping until it bumps', 'Stop and check the stroke count and pump efficiency before going further', 'Pump faster', 'Drill out at once'],
          right: 1,
          why: 'Pumping on can push the cement out of the shoe track and leave a wet shoe. Stop, check the stroke count and efficiency, and decide with the plan. Many plans allow only a small overdisplacement.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why must you use measured depth for tension but true vertical depth for burst and collapse?',
          look: ['weight', 'length', 'pressure', 'vertical', 'MD', 'TVD'],
          model: 'Tension comes from the weight of the pipe, and every foot of pipe has weight, so I use the full length, MD. Pressure depends only on vertical height of fluid, so burst and collapse use TVD.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Simple burst: gas to surface. Load = pore pressure at TD − 0.1 psi/ft × TD.',
      'Tension: buoyed weight of the full length below the top joint. Design factor = strength ÷ load.',
      'Displacement = ID² ÷ 1,029.4 × depth to the float collar. Watch for the bump.',
      'Weight uses MD; pressure uses TVD. Check it every time.',
    ],
    words: [
      { term: 'burst', means: 'failure of casing from pressure inside greater than outside' },
      { term: 'joint strength', means: 'the pull a casing connection can take before it fails' },
      { term: 'displacement', means: 'the volume of mud pumped behind the top plug to put the cement in place' },
      { term: 'float collar', means: 'a one-way valve a joint or two above the shoe, where the top plug lands' },
      { term: 'shoe track', means: 'the casing between the float collar and the shoe, left full of cement' },
      { term: 'bump the plug', means: 'land the top plug on the float collar, seen as a sharp rise in pressure' },
    ],
    homework: {
      deed: 'Add burst, tension and displacement to your casing spreadsheet',
      how: 'Open the spreadsheet from lesson 5 (or start a new one). Add a casing tab: inputs for depth, weight per foot, ID, ratings, mud weight and pore pressure at the next TD. Compute the burst load and design factor, the buoyed tension and its design factor, and the displacement volume. Check it against today’s problems, then add a check cell that turns red when a design factor falls below your minimum.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'pete302-8',
    title: 'Practice: a full well path and a kill sheet',
    minutes: 14,
    goals: [
      'Compute the depth and reach of a build-and-hold well',
      'Fill in the pressures on a kill sheet',
      'Check a well plan and a kill sheet for common errors',
    ],
    steps: [
      {
        say: 'Last practice lesson. We join a build section to a straight tangent, then fill in the numbers on a real kill sheet. This is lesson 4, at full size.',
        board: {
          title: 'PETE 302 · Lesson 8: Path and kill sheet',
          lines: [
            'Build, then hold: a J-well',
            'Depth and reach of each section',
            'The kill sheet pressures',
            'Checking both',
          ],
        },
      },
      {
        say: 'A J-well has three parts: vertical to the kickoff point, a build arc, and a straight tangent held at one angle. Add the parts.',
        board: {
          title: 'Build and hold',
          lines: [
            'Build: TVD = R × sin I, reach = R × (1 − cos I)',
            'R = 5,729.58 ÷ build rate',
            'Hold, length L: TVD = L × cos I, reach = L × sin I',
            'Total TVD = KOP + build TVD + hold TVD',
            'Total reach = build reach + hold reach',
          ],
        },
      },
      { say: 'The vertical part goes straight into TVD and adds nothing to reach. The kickoff depth is the first number in your total.' },
      { say: 'Worked example: build at 3°/100 ft to 60°, radius 1,910 ft. Then hold 60° for 3,000 ft. Hold TVD is 3,000 × cos 60, or 1,500 ft.' },
      { say: 'Hold reach is 3,000 × sin 60, about 2,598 ft. Steep tangents gain reach fast and depth slowly. That is the whole point of steering.' },
      {
        solve: {
          title: 'Reach of a J-well',
          prompt: 'A well kicks off at 3,000 ft and builds at 2°/100 ft to 30°. Then it holds 30° for 4,000 ft of measured depth. What is the total horizontal reach at the end, in feet?',
          answer: 2383.8,
          tolerance: 3,
          unit: 'ft',
          hints: [
            'R = 5,729.58 ÷ 2 = 2,864.8 ft. Build reach = R × (1 − cos 30°).',
            'Build reach = 2,864.8 × 0.134 = 383.8 ft. Hold reach = 4,000 × sin 30° = 2,000 ft. Add them.',
          ],
          solution: 'R = 2,864.8 ft. Build reach = 2,864.8 × (1 − 0.8660) = 383.8 ft. Hold reach = 4,000 × 0.5 = 2,000 ft. Total = 2,383.8 ft. (TVD = 3,000 + 1,432.4 + 3,464.1 = 7,896.5 ft.)',
          after: 'Now you can tell a geologist whether a well from this pad can reach their target.',
        },
      },
      {
        check: {
          ask: 'A tangent is held at 30°. For each 100 ft drilled along it, which grows more?',
          replies: ['Reach', 'They grow equally', 'True vertical depth', 'Neither'],
          right: 2,
          why: 'TVD grows by 100 × cos 30 = 86.6 ft, reach by 100 × sin 30 = 50 ft. Below 45°, depth grows faster; above 45°, reach does.',
        },
      },
      { say: 'A horizontal well takes that to the limit: at 90 degrees, every foot drilled is reach and none is depth.' },
      {
        say: 'Now the kill sheet. Before every section, the crew records slow circulating rate pressures, SCR. Pumping slowly on a kick, friction adds this much.',
        board: {
          title: 'The kill sheet pressures',
          lines: [
            'ICP = SIDPP + SCR pressure',
            'FCP = SCR pressure × kill MW ÷ original MW',
            'Drill pipe pressure falls from ICP to FCP',
            'while kill mud travels from surface to the bit',
            'After the bit: hold FCP until kill mud returns',
          ],
        },
      },
      { say: 'Worked example: SIDPP 520 psi, SCR 600 psi at 30 strokes a minute, mud 10.0 ppg, kill mud 11.0. ICP is 1,120 psi. FCP is 600 × 1.1, or 660 psi.' },
      { say: 'Why does it fall? Heavier mud in the drill pipe holds back the formation by itself, so less pump pressure is needed as it fills the pipe.' },
      { say: 'How long does the fall take? Strokes to the bit: the drill string’s inside volume divided by the pump’s output per stroke.' },
      {
        solve: {
          title: 'Final circulating pressure',
          prompt: 'A well at 10,000 ft TVD has 12.0 ppg mud. After a kick, SIDPP is 390 psi. The SCR pressure is 750 psi. What is the final circulating pressure, in psi? First find the kill mud weight.',
          answer: 796.9,
          tolerance: 2,
          unit: 'psi',
          accept: ['800'],
          hints: [
            'Kill MW = 12.0 + 390 ÷ (0.052 × 10,000) = 12.0 + 0.75 = 12.75 ppg.',
            'FCP = 750 × 12.75 ÷ 12.0.',
          ],
          solution: 'Kill MW = 12.0 + 390 ÷ 520 = 12.75 ppg. FCP = 750 × 12.75 ÷ 12.0 = 796.9 psi. (ICP = 390 + 750 = 1,140 psi.) On the rig you would round kill mud up to 12.8 ppg, giving an FCP of 800 psi.',
          after: 'With ICP and FCP, you can draw the drill pipe pressure schedule for the whole kill.',
        },
      },
      {
        lab: {
          title: 'Following a kill schedule on the model',
          at: 2,
          intro: 'Come over to the drill model. Wendell has the well shut in after a kick. You will watch the drill pipe gauge while he works the choke.',
          steps: [
            {
              do: 'Bring the pump up to kill rate',
              see: 'Wendell opens the choke as the pump comes up, holding casing pressure steady. The drill pipe gauge settles at the ICP on the sheet.',
            },
            {
              do: 'Watch as kill mud goes down the pipe',
              ask: 'As heavier mud fills the drill pipe, what should the drill pipe gauge do?',
              replies: ['Rise', 'Fall from ICP toward FCP', 'Stay at ICP'],
              right: 1,
              why: 'The heavier mud in the pipe balances more of the formation, so less pump pressure is needed. The pressure follows the schedule down to FCP.',
            },
            {
              do: 'Kill mud reaches the bit',
              see: 'The gauge reads the FCP. From here Wendell holds it steady with the choke while the kill mud climbs the annulus.',
            },
            {
              do: 'Stop the pump and check',
              see: 'With the pump off and the choke closed, both gauges fall to zero. He opens up and checks for flow. None. The well is dead.',
            },
          ],
          record: 'In your own words: why does the drill pipe pressure fall during the first part of the kill?',
          after: 'That is the wait and weight method from start to finish. Real choke operators do it by the schedule, a little at a time.',
        },
      },
      {
        say: 'The checks. Most errors on a kill sheet are small: an old SCR, MD used for TVD, or a kill mud weight rounded down.',
        board: {
          title: 'Catch these',
          lines: [
            'SCR taken at the current mud weight and depth?',
            'TVD for the kill weight, MD for volumes',
            'Round kill mud up to the next 0.1 ppg, never down',
            'Reach: sin; depth: cos. Swap them and both are wrong',
            'Self-check: FCP is a bit above SCR, and below ICP',
          ],
        },
      },
      { say: 'One more habit: a second person checks the sheet before it is ever needed. In a real kick, nobody has time to find an error.' },
      {
        check: {
          ask: 'Your kill sheet shows an FCP higher than the ICP. What should you conclude?',
          replies: ['That is normal', 'The well is already dead', 'The pump is too slow', 'A number on the sheet is wrong'],
          right: 3,
          why: 'FCP is the SCR pressure scaled up a little for heavier mud, and ICP adds the whole SIDPP. FCP above ICP means a number or formula slipped. Check before the kill starts.',
        },
      },
      {
        note: {
          prompt: 'Write the two kill sheet formulas and the self-check that ties them together.',
          example: 'ICP = SIDPP + SCR. FCP = SCR × KMW ÷ OMW. FCP should sit just above SCR and below ICP.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'A J-well: build (R sin I down, R(1 − cos I) out), then hold (L cos I down, L sin I out).',
      'ICP = SIDPP + SCR pressure. FCP = SCR × kill MW ÷ original MW.',
      'Drill pipe pressure falls from ICP to FCP as kill mud fills the pipe, then holds.',
      'Round kill mud up; use TVD for pressure and MD for volumes.',
    ],
    words: [
      { term: 'tangent section', means: 'a straight part of a well held at a constant angle' },
      { term: 'horizontal reach', means: 'how far sideways the well has gone from the rig, also called departure' },
      { term: 'slow circulating rate', means: 'a low pump rate, with its pressure recorded ahead of time for kills' },
      { term: 'ICP', means: 'initial circulating pressure: drill pipe pressure at the start of a kill' },
      { term: 'FCP', means: 'final circulating pressure: drill pipe pressure once kill mud reaches the bit' },
      { term: 'kill sheet', means: 'a form that holds the numbers and pressure schedule for killing a kick' },
    ],
    homework: {
      deed: 'Fill in a kill sheet for a made-up kick and graph the pressure schedule',
      how: 'Search for a free blank kill sheet (the IADC and many training sites post samples) or draw your own on paper. Invent a well: TVD, mud weight, SIDPP and an SCR pressure. Compute the kill mud weight, ICP and FCP. Then draw the drill pipe pressure line from ICP down to FCP over the strokes to the bit, in ten steps. Keep the page.',
    },
  },

  // ═════════════════════════════════════════════ Unit 3 · On the Job (9–12)
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'pete302-9',
    title: 'On the job: the drilling program and the daily report',
    minutes: 14,
    goals: [
      'Name the documents a drilling engineer works from and writes',
      'Read a daily drilling report and pull out ROP and lost time',
      'Write a short morning report to a manager',
    ],
    steps: [
      {
        say: 'This unit is the job itself. Picture it: you are the junior drilling engineer for an operator, and your well, the Mesa 7H, spudded last week.',
        board: {
          title: 'PETE 302 · Lesson 9: The paper behind a well',
          lines: [
            'The well proposal and the drilling program',
            'The AFE: what the well may cost',
            'The daily drilling report',
            'Days versus depth, and lost time',
          ],
        },
      },
      { say: 'Every well starts with geology. The geologists hand you a target, a depth, and their best guess at the pressures. That is the well proposal.' },
      {
        say: 'From it, the drilling engineer writes the drilling program: the plan the rig crew follows, section by section.',
        board: {
          title: 'What a drilling program holds',
          lines: [
            'Pore and fracture pressure, with offset well data',
            'Hole sizes, casing points and casing design',
            'Mud program: type and weight by section',
            'Cement program, directional plan, BHAs and bits',
            'Well control, safety and the regulator’s permit',
          ],
        },
      },
      { say: 'Offset wells are wells already drilled nearby. Their records are your best guide, and in the U.S. many are public on the state regulator’s site.' },
      { say: 'The AFE, the authorization for expenditure, is the cost estimate the company approves before spudding. Partners in the well sign it too.' },
      {
        check: {
          ask: 'Your manager asks where the planned mud weight for the second section came from. Which document should answer that?',
          replies: ['The drilling program', 'The AFE', 'The rig’s safety manual', 'The bit catalog'],
          right: 0,
          why: 'The drilling program holds the mud program, and the pressure data behind it. The AFE is about cost, not mud weights.',
        },
      },
      {
        say: 'On the rig, the day is written up in the daily drilling report, often on the IADC form. It runs midnight to midnight or 6 a.m. to 6 a.m.',
        board: {
          title: 'The daily drilling report',
          lines: [
            'Depth at start and end of the day',
            'Time log: each activity, by the quarter hour',
            'Mud properties, BHA, bit, pump rates',
            'Lost time (NPT) and its cause',
            'Safety: drills held, incidents, near misses',
          ],
        },
      },
      { say: 'NPT, non-productive time, is time the plan did not include: rig repairs, waiting on parts, stuck pipe. It is what managers ask about first.' },
      { say: 'A manager two hundred miles away should see the whole day in two minutes. That is what the report is for.' },
      {
        solve: {
          title: 'Average rate of penetration',
          prompt: 'Mesa 7H’s report: depth went from 8,450 ft to 9,320 ft. The time log shows 14.5 hours on bottom drilling. What was the average ROP, in feet per hour?',
          answer: 60,
          unit: 'ft/hr',
          hints: [
            'Footage = 9,320 − 8,450.',
            '870 ft ÷ 14.5 hours = ?',
          ],
          solution: 'Footage = 9,320 − 8,450 = 870 ft. ROP = 870 ÷ 14.5 = 60 ft/hr.',
          after: 'Use hours on bottom, not 24. Otherwise trips and repairs hide inside your drilling rate.',
        },
      },
      { say: 'A falling ROP can mean harder rock, a worn bit or the wrong mud. Day by day, the reports let you spot the change.' },
      {
        check: {
          ask: 'The same day had 2.5 hours waiting on a pump part. About what share of the 24-hour day was NPT?',
          replies: ['2.5 percent', '25 percent', '17 percent', '10.4 percent'],
          right: 3,
          why: '2.5 ÷ 24 = 0.104, or about 10.4 percent. Over a whole well, a few percent of NPT can cost hundreds of thousands of dollars.',
        },
      },
      {
        say: 'Engineers track a well on a days versus depth chart: the plan as one line, the actual as another. Where they part, there is a story to tell.',
        board: {
          title: 'Days versus depth',
          lines: [
            'Depth on the vertical axis, increasing downward',
            'Days on the horizontal axis',
            'Steep parts: drilling; flat parts: casing, trips, NPT',
            'Plan line beside the actual line',
            'Cost per foot = cost of the day ÷ feet drilled',
          ],
        },
      },
      { say: 'Every morning the engineer sends a short report up the line: where the well is, what happened, what is next, and any problem. Short and exact.' },
      {
        code: {
          title: 'The morning report',
          kind: 'write',
          prompt: 'Write the morning email for Mesa 7H to your manager. Give the depth (9,320 ft), the ROP, the 2.5 hours of NPT and its cause, and the plan for today. Keep it short.',
          starter: '',
          tests: [
            { name: 'Gives the depth', uses: '9,?320' },
            { name: 'Mentions the lost time (NPT)', uses: 'NPT|non-productive|lost time', flags: 'i' },
            { name: 'Says what is planned next', uses: 'plan|today|next', flags: 'i' },
            { name: 'Three to eight sentences', sentences: [3, 8] },
            { name: 'Short: 40 to 150 words', words: [40, 150] },
          ],
          hints: [
            'Lead with the facts: where the bit is and how fast it got there.',
            'Then the problem in one sentence, then the plan. For example: "Today we plan to drill ahead to the next casing point at …"',
          ],
          solution: 'Good morning. Mesa 7H is at 9,320 ft, up 870 ft in the last 24 hours at an average ROP of 60 ft/hr. We lost 2.5 hours of NPT waiting on a replacement part for mud pump 2, which is now repaired and running. Mud weight is 10.4 ppg and on program. Today we plan to drill ahead to the intermediate casing point at 10,500 ft. No safety incidents.',
          review: 'Short, factual and complete: depth, progress, NPT and cause, plan, safety. No guessing presented as fact.',
          after: 'That is the email managers read with their coffee. Numbers first, then the plan.',
        },
      },
      { say: 'A word on honesty. Reports are legal records, and partners and regulators rely on them. Never shade a number to make a day look better.' },
      {
        note: {
          prompt: 'List the five things a morning drilling report should always say.',
          example: 'Depth, progress and ROP, problems and NPT, plan for today, safety.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'The well proposal gives the target; the drilling program is the plan; the AFE is the approved cost.',
      'The daily drilling report logs depth, time, mud, BHA, NPT and safety for each day.',
      'Average ROP uses hours on bottom. NPT share = lost hours ÷ total hours.',
      'A morning report is short and exact: depth, progress, problems, plan, safety.',
    ],
    words: [
      { term: 'drilling program', means: 'the written plan for drilling a well, section by section' },
      { term: 'AFE', means: 'authorization for expenditure: the approved cost estimate for a well' },
      { term: 'offset well', means: 'a well already drilled nearby whose records guide the plan' },
      { term: 'daily drilling report', means: 'the record of each day on the rig: depth, time log, mud and events' },
      { term: 'NPT', means: 'non-productive time: hours lost to problems the plan did not include' },
      { term: 'days versus depth', means: 'a chart of depth against time for the plan and the actual well' },
    ],
    homework: {
      deed: 'Look up a real well’s public record and write a one-page summary',
      how: 'Go to your state’s oil and gas regulator website (for example, the Texas Railroad Commission’s public GIS viewer and well records). Find one well and its completion or drilling records. On one page, write its location, total depth, spud and completion dates, casing strings and depths, and anything surprising. Save the page and note the website you used.',
      link: 'https://www.rrc.texas.gov/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'pete302-10',
    title: 'On the job: setting surface casing to protect water',
    minutes: 14,
    goals: [
      'Explain why surface casing protects groundwater and what the rules require',
      'Use a casing tally and a string weight to run casing',
      'Read a cement bond log for a good or a poor seal',
    ],
    steps: [
      {
        say: 'Today’s case. The Mesa 7H sits above an aquifer that a town drinks from. Your first job on any well is to make sure the well never touches that water.',
        board: {
          title: 'PETE 302 · Lesson 10: Surface casing on the job',
          lines: [
            'Why surface casing exists',
            'The rule and the regulator',
            'The casing tally',
            'Proving the cement: the bond log',
          ],
        },
      },
      { say: 'Surface casing is set below the deepest fresh water and cemented all the way back to surface. It seals the aquifer off from everything below it.' },
      { say: 'A leak into an aquifer harms neighbors who never agreed to the risk. People judge the whole industry by it, and rightly.' },
      {
        say: 'The rules come from each state. In Texas, for example, the Railroad Commission’s Groundwater Advisory Unit says how deep the protected water goes.',
        board: {
          title: 'The rules (check your state)',
          lines: [
            'A letter or map gives the depth of water to protect',
            'Surface casing is set below it',
            'Cement circulated back to the surface',
            'Cement must reach a set strength before drill-out',
            'A cementing report is filed with the regulator',
          ],
        },
      },
      { say: 'Offshore in the U.S., the federal regulator BSEE writes the rules instead. Either way, the rule is a minimum. Good engineers often go deeper.' },
      {
        check: {
          ask: 'The regulator says to protect water down to 1,200 ft. Where should the surface casing shoe go?',
          replies: ['At 1,000 ft', 'Below 1,200 ft, in a firm rock, with cement to surface', 'Exactly at 1,200 ft, with cement only at the bottom', 'Anywhere; cement fixes it'],
          right: 1,
          why: 'The shoe goes below the protected water, in competent rock that can hold the next section. Cement to surface seals the whole length beside the aquifer.',
        },
      },
      {
        say: 'Now running the pipe. Each joint is a slightly different length, so the crew measures every one and writes it on a casing tally.',
        board: {
          title: 'The casing tally',
          lines: [
            'Each joint measured and numbered on the rack',
            'Range 3 casing joints run about 34 to 48 ft',
            'Running total gives the shoe depth exactly',
            'Grade and weight checked on every joint',
            'Spare joints kept apart, never mixed in',
          ],
        },
      },
      { say: 'Grades follow API Spec 5CT: J55 and K55 are common for surface strings, and L80, N80 and P110 go deeper. Sour gas wells need grades rated for H2S.' },
      { say: 'Before the job, you also check that the rig can lift the string. That is the same buoyed weight sum you practiced in lesson 7.' },
      {
        solve: {
          title: 'Buoyed weight of the production string',
          prompt: 'Later in the well you will run 7,200 ft of 7 in, 26 lb/ft casing in 10.5 ppg mud. Steel is 65.4 ppg. What hook load will the string add when it reaches bottom, in lb?',
          answer: 157145,
          tolerance: 400,
          unit: 'lb',
          hints: [
            'Air weight = 7,200 × 26 = 187,200 lb.',
            'BF = 1 − 10.5 ÷ 65.4 = 0.8394. Multiply.',
          ],
          solution: 'Air weight = 7,200 × 26 = 187,200 lb. BF = 1 − 10.5 ÷ 65.4 = 0.8394. Buoyed weight = 187,200 × 0.8394 = about 157,100 lb.',
          after: 'Compare that with the rig’s hook rating and the derrick’s limit, with a margin, before you send the program.',
        },
      },
      {
        say: 'After cementing, how do you know the seal is good? A logging tool sends sound down the casing. Cement bonded to pipe damps the ring.',
        board: {
          title: 'The cement bond log (CBL)',
          lines: [
            'Low amplitude: pipe is damped, cement is bonded',
            'High amplitude: free pipe, the pipe rings',
            'The VDL track shows formation signals through good cement',
            'Check the top of cement against the plan',
            'A poor bond may need a squeeze job to repair',
          ],
        },
      },
      { say: 'The idea is simple. Tap a pipe hanging in the air and it rings. Tap one set in concrete and it thuds.' },
      {
        lab: {
          title: 'Reading a cement bond log',
          intro: 'Come over to the demonstration table. I have laid out a bond log from a real-style well, with the casing tally beside it.',
          steps: [
            {
              do: 'Find the shoe on the log',
              see: 'The tally says the shoe is at 1,262 ft. On the log, a short collar signal marks the float collar just above it, and the curves start there.',
            },
            {
              do: 'Read the amplitude from 600 to 1,262 ft',
              ask: 'The amplitude curve is low and steady here. What does it say?',
              replies: ['The pipe is free, with no cement', 'Cement is well bonded to the pipe', 'The tool is broken'],
              right: 1,
              why: 'Cement around the pipe soaks up the sound, so the signal is low. Low and steady amplitude means good bond.',
            },
            {
              do: 'Read the amplitude from 300 to 340 ft',
              ask: 'Here the amplitude jumps high for 40 ft. What does it suggest?',
              replies: ['A gap in the cement, perhaps a channel', 'Better cement than below', 'A thicker casing joint'],
              right: 0,
              why: 'High amplitude means the pipe rings freely: little or no cement bonded there. It may be a channel, and it sits inside the protected water zone.',
            },
            {
              do: 'Decide what to report',
              see: 'You mark the interval, write it up for your manager, and note it for the regulator’s report. The fix will be planned by the team, not hidden.',
            },
          ],
          record: 'In your own words: what does high amplitude on a bond log mean, and why does it matter here?',
          after: 'Logs like this are read every day. When the answer is bad news, the job is to say so clearly and early.',
        },
      },
      { say: 'That is the ethics of the job in one picture. A gap beside drinking water is not a detail. You report it, and the team fixes it.' },
      {
        check: {
          ask: 'The bond log shows a poor seal across the aquifer, and the rig is behind schedule. What do you do?',
          replies: ['Drill ahead and log again later', 'Leave it out of the report', 'Report it now so a repair can be planned before drilling on', 'Add mud weight instead'],
          right: 2,
          why: 'Groundwater protection is the first purpose of surface casing. Report it at once; a squeeze or other repair is planned and checked before the well goes deeper.',
        },
      },
      { say: 'Then you tell people. Your note to the manager names the interval, what the log shows, the rule it bears on and the options. Facts first.' },
      {
        explain: {
          ask: 'In your own words: how do surface casing and its cement protect a town’s water, and how do you prove the seal is there?',
          look: ['surface casing', 'aquifer', 'cement', 'surface', 'bond log'],
          model: 'Surface casing is set below the deepest fresh water and cemented all the way to surface, so nothing from below can reach the aquifer. A cement bond log proves the cement is bonded along that whole length.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Surface casing goes below the protected water and is cemented to surface. The state, or BSEE offshore, sets the minimum.',
      'A casing tally measures every joint; its running total gives the exact shoe depth.',
      'On a bond log, low amplitude means bonded cement; high amplitude means free pipe or a gap.',
      'A poor seal by drinking water is reported at once and repaired before drilling on.',
    ],
    words: [
      { term: 'surface casing', means: 'the casing set below the fresh water and cemented back to surface' },
      { term: 'aquifer', means: 'a layer of rock that holds and gives up usable water' },
      { term: 'casing tally', means: 'the list of every joint’s measured length, in the order it is run' },
      { term: 'cement bond log', means: 'a sound log that shows how well cement is bonded to the casing' },
      { term: 'squeeze job', means: 'cement pumped under pressure through holes in the casing to repair a poor seal' },
      { term: 'API 5CT', means: 'the API specification for casing and tubing grades and sizes' },
    ],
    homework: {
      deed: 'Summarize your state’s surface casing rule on one page',
      how: 'Find the oil and gas rules for your state (or Texas’s Statewide Rule 13, in Title 16 of the Texas Administrative Code, section 3.13, if your state has none). In your own words, write one page: who decides the depth of water to protect, how deep surface casing must go, how the cement is placed and tested, and what is filed afterward. List the source.',
      link: 'https://www.rrc.texas.gov/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'pete302-11',
    title: 'On the job: steering a pad well',
    minutes: 14,
    goals: [
      'Turn a survey station into true vertical depth and reach',
      'Explain anti-collision checks on a multi-well pad',
      'Describe how geosteering keeps a lateral in the target rock',
    ],
    steps: [
      {
        say: 'Today’s case: the Mesa pad has six wells side by side, a few feet apart at surface. Mesa 7H is the fourth. It must miss its neighbors underground.',
        board: {
          title: 'PETE 302 · Lesson 11: Steering on a pad',
          lines: [
            'Surveys: where the bit really is',
            'From a survey to TVD and reach',
            'Anti-collision on a pad',
            'Geosteering in the lateral',
          ],
        },
      },
      { say: 'Pads are now normal onshore in the U.S. One pad, one road and one set of tanks serve many wells. That cuts cost and surface disturbance.' },
      { say: 'The directional company sends a well plan: a table of measured depth, inclination and azimuth every 100 ft, from surface to the end of the lateral.' },
      { say: 'Azimuth is the compass direction, measured clockwise from north: 90 degrees is east and 180 is south.' },
      {
        say: 'While drilling, MWD takes a survey at each connection, about every 90 ft. Each survey is a station: measured depth, inclination, azimuth.',
        board: {
          title: 'From a survey to position',
          lines: [
            'Industry standard: the minimum curvature method',
            'Hand check: the average angle method',
            'Same azimuth: ΔTVD = ΔMD × cos(average inclination)',
            'Reach gained = ΔMD × sin(average inclination)',
            'Dogleg severity: change of angle per 100 ft',
          ],
        },
      },
      { say: 'Software does minimum curvature for you. But an engineer who cannot check one station by hand cannot tell when the software has a wrong input.' },
      {
        solve: {
          title: 'One survey station by hand',
          prompt: 'Two surveys, same azimuth: at 5,000 ft MD the inclination is 20°; at 5,100 ft MD it is 24°. Using the average angle method, how much true vertical depth was gained, in feet?',
          answer: 92.72,
          tolerance: 0.1,
          unit: 'ft',
          hints: [
            'Average inclination = (20 + 24) ÷ 2 = 22°. ΔMD = 100 ft.',
            'ΔTVD = 100 × cos 22°. cos 22° = 0.9272.',
          ],
          solution: 'Average inclination = 22°. ΔTVD = 100 × cos 22° = 100 × 0.9272 = 92.72 ft. Reach gained = 100 × sin 22° = 37.46 ft.',
          after: 'Minimum curvature gives nearly the same over 100 ft. Your hand check would catch a typo of ten degrees at once.',
        },
      },
      {
        check: {
          ask: 'From those same two surveys, what is the dogleg severity, in degrees per 100 ft?',
          replies: ['22°/100 ft', '4°/100 ft', '44°/100 ft', '0.04°/100 ft'],
          right: 1,
          why: 'The angle changed by 24 − 20 = 4 degrees over 100 ft, with no turn in azimuth. That is 4°/100 ft. High doglegs wear casing and can stick pipe.',
        },
      },
      { say: 'Plans keep doglegs gentle where casing must pass, often a few degrees per 100 ft. Each company sets its own limit.' },
      {
        say: 'Now the danger on a pad. Every survey has an error that grows with depth. The true path lies somewhere in a widening cone around the plan.',
        board: {
          title: 'Anti-collision',
          lines: [
            'Each survey carries an uncertainty that grows with depth',
            'Industry error models (ISCWSA) size it',
            'Separation factor = distance ÷ combined uncertainty',
            'Below the company’s limit: stop and review',
            'A nearby producing well may need to be shut in',
          ],
        },
      },
      { say: 'Hitting a live well can release its pressure into yours. Companies set separation factor rules; many treat values near 1.5 as a warning.' },
      {
        lab: {
          title: 'Surveys and a near miss on the drill model',
          at: 2,
          intro: 'Come over to the drill model. Wendell has two model wells on one pad. The second is being drilled now, with MWD sending surveys.',
          steps: [
            {
              do: 'Take a survey at the connection',
              see: 'The pumps run and the MWD sends pressure pulses up the mud. The screen reads: 2,430 ft MD, inclination 8.2°, azimuth 92°.',
            },
            {
              do: 'Plot it beside the plan',
              see: 'On the plot, the new well runs a few feet to the north of its plan, toward the first well. The cones of uncertainty are getting close.',
            },
            {
              do: 'Read the separation factor',
              ask: 'The anti-collision report shows a separation factor of 1.2 and falling. The company limit is 1.5. What now?',
              replies: ['Drill on and watch', 'Stop, review with the directional team, and plan a correction', 'Speed up to get past it'],
              right: 1,
              why: 'Below the limit, work stops for review. The team may steer away, take extra surveys or shut in the nearby well while you pass it.',
            },
            {
              do: 'Steer away with a slide',
              see: 'Wendell orients the bent motor to the south and slides 30 ft without rotating. The next surveys walk back toward the plan, and the factor climbs.',
            },
          ],
          record: 'In your own words: why does the uncertainty around a well path grow with depth?',
          after: 'On real pads this is daily work. Directional drillers and engineers check every survey against the plan and the neighbors.',
        },
      },
      {
        say: 'Once horizontal, the target is a layer of rock maybe 20 ft thick, miles long. Geosteering keeps the bit inside it.',
        board: {
          title: 'Geosteering',
          lines: [
            'LWD tools near the bit read gamma ray and more',
            'Shale reads high gamma; clean sand or lime reads low',
            'Matched to an offset well’s log, it shows your layer',
            'Gamma rising: you may be leaving the zone',
            'The geosteerer and the directional driller decide together',
          ],
        },
      },
      { say: 'Geosteering is a team sport. A geologist, often working remotely, reads the logs live and tells the directional driller to go up or down.' },
      {
        check: {
          ask: 'In the lateral, gamma ray rises sharply and stays high. The target is a clean, low-gamma layer. What is the likely cause?',
          replies: ['The bit has left the target, into shale', 'The bit is in the best rock', 'The mud is too heavy', 'The MWD battery is low'],
          right: 0,
          why: 'Shale is rich in natural radioactive elements, so it reads high gamma. A sharp rise means the bit has likely drilled out of the clean layer.',
        },
      },
      { say: 'Then you tell people. A short note to the team: survey depth, where the well is against plan, the separation factor, and the steering plan.' },
      {
        note: {
          prompt: 'Write the three numbers in each survey station and what each one means.',
          example: 'Measured depth: length along the hole. Inclination: angle from vertical. Azimuth: compass direction.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'MWD surveys about every stand give MD, inclination and azimuth; minimum curvature turns them into position.',
      'Hand check: ΔTVD = ΔMD × cos(average inclination). Dogleg severity is the change of angle per 100 ft.',
      'Anti-collision compares distance to combined uncertainty; below the limit, stop and review.',
      'Geosteering reads LWD gamma ray live to keep the lateral in the target layer.',
    ],
    words: [
      { term: 'pad', means: 'one surface site from which several wells are drilled' },
      { term: 'survey station', means: 'one MWD reading of measured depth, inclination and azimuth' },
      { term: 'minimum curvature', means: 'the standard method for turning surveys into a well path' },
      { term: 'dogleg severity', means: 'how sharply a well bends, in degrees per 100 ft' },
      { term: 'separation factor', means: 'distance between two wells divided by their combined position uncertainty' },
      { term: 'geosteering', means: 'steering a well using live logs to stay in the target rock' },
      { term: 'LWD', means: 'logging while drilling: rock measurements taken near the bit as it drills' },
    ],
    homework: {
      deed: 'Build a survey calculator in a spreadsheet and run ten stations',
      how: 'In a free spreadsheet, make columns for MD, inclination and azimuth. Enter ten made-up stations, 100 ft apart, from vertical building at 3°/100 ft on one azimuth. Add columns for average inclination, ΔTVD, reach gained, running TVD, running reach and dogleg severity. Check the last row against the build formulas from lesson 4. Save the file.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'pete302-12',
    title: 'On the job: well control and the night shift',
    minutes: 14,
    goals: [
      'Use a trip sheet to spot a well that is not taking the right fill',
      'Name the standards, drills and certificates behind well control',
      'Write a clear shift handover after a well control event',
    ],
    steps: [
      {
        say: 'Last case of the unit. It is 3 a.m. on Mesa 7H. The crew is tripping out to change the bit. The trip sheet says something is wrong.',
        board: {
          title: 'PETE 302 · Lesson 12: Well control on the job',
          lines: [
            'Tripping: the riskiest routine on the rig',
            'The trip sheet and the trip tank',
            'Drills, standards and certificates',
            'Stop work authority and the handover',
          ],
        },
      },
      { say: 'Why is tripping risky? Pulling pipe lowers the mud level, and pulling fast can swab, sucking formation fluid in like a plunger in a syringe.' },
      {
        say: 'So every stand pulled, the hole is filled from a small trip tank, and the volume is written on the trip sheet beside what it should be.',
        board: {
          title: 'The trip sheet',
          lines: [
            'Steel displacement (bbl/ft) = (OD² − ID²) ÷ 1,029.4',
            'Expected fill = displacement × length pulled',
            'Actual fill read from the trip tank',
            'Less fill than expected: something else filled the hole',
            'That something is formation fluid. Flow check.',
          ],
        },
      },
      { say: 'For 5 in drill pipe with a 4.276 in ID: 25 minus 18.28 is 6.72. Divide by 1,029.4: about 0.0065 barrels for every foot pulled.' },
      { say: 'Pulled wet, with mud held inside, the fill is larger. Then use the closed-end figure, OD squared over 1,029.4.' },
      {
        solve: {
          title: 'Expected hole fill',
          prompt: 'The crew pulls 10 stands of 93 ft each, dry. The pipe displaces 0.006524 bbl/ft. How many barrels should the trip tank give to fill the hole?',
          answer: 6.07,
          tolerance: 0.05,
          unit: 'bbl',
          hints: [
            'Length pulled = 10 × 93 = 930 ft.',
            'Fill = 930 × 0.006524.',
          ],
          solution: 'Length = 10 × 93 = 930 ft. Expected fill = 930 × 0.006524 = 6.07 bbl.',
          after: 'If the tank gave only 3.5 bbl, about 2.5 bbl of something else came into the hole.',
        },
      },
      {
        check: {
          ask: 'The trip sheet shows 3.5 bbl of fill where 6.07 bbl were expected. What should the driller do first?',
          replies: ['Keep pulling faster to finish the trip', 'Stop, install the safety valve, and flow check the well', 'Pump the mud lighter', 'Ignore it; the tank is often wrong'],
          right: 1,
          why: 'Short fill means influx. Stop the trip, stab a full-opening safety valve in the pipe, and flow check. If it flows, shut in. Pulling on can swab in more.',
        },
      },
      {
        lab: {
          title: 'A flow check on the trip tank',
          at: 2,
          intro: 'Come over to the drill model. Wendell has the string halfway out, with the trip tank lined up to the well. We will run the flow check.',
          steps: [
            {
              do: 'Stop the trip and stab the safety valve',
              see: 'The crew sets the slips, screws the open safety valve into the top of the pipe and closes it. Now the pipe cannot flow up the inside.',
            },
            {
              do: 'Watch the trip tank for 15 minutes',
              ask: 'The trip tank level slowly rises with no pump running. What does it mean?',
              replies: ['The tank is leaking', 'The well is flowing: shut it in', 'The mud is settling'],
              right: 1,
              why: 'With nothing pumped, a rising level means fluid is coming out of the well. The well is flowing, so the next step is to close the BOP.',
            },
            {
              do: 'Shut in and read the gauges',
              see: 'The BOP closes. The casing gauge settles at 180 psi. Because the bit is off bottom, the team plans a stripping or kill job with care.',
            },
            {
              do: 'Call the toolpusher and the company man',
              see: 'The driller calls them at once. They come to the floor with the kill sheet. Nobody is blamed for stopping; the stop is what kept everyone safe.',
            },
          ],
          record: 'In your own words: what made the crew stop the trip, and what proved the well was flowing?',
          after: 'Crews hold trip drills like this every week. The habit is what makes it calm when it is real.',
        },
      },
      { say: 'Notice the order: stop, secure the pipe, check, shut in, call. Every crew practices that order until it is automatic.' },
      {
        say: 'Well control rests on standards and training, not luck. You will meet these names in every job.',
        board: {
          title: 'Behind well control',
          lines: [
            'API Standard 53: BOP equipment and its testing',
            'BOPs pressure tested on a set schedule',
            'Pit drills and trip drills, logged on the report',
            'IADC WellSharp or IWCF well control certificates',
            'Offshore U.S.: BSEE rules in 30 CFR Part 250',
          ],
        },
      },
      { say: 'Drillers, supervisors and engineers in well operations usually hold a well control certificate and renew it every couple of years.' },
      { say: 'Every major operator also gives stop work authority. Anyone on site, the newest hand included, may stop a job they believe is unsafe, without penalty.' },
      { say: 'Macondo is the hard lesson. A negative pressure test showed the well was not sealed, and the result was explained away. Read the test as it is.' },
      { say: 'In the U.S., that disaster led to a new federal regulator for offshore safety, BSEE, formed in 2011, and to stricter well control rules.' },
      {
        check: {
          ask: 'A new floorhand sees the trip tank creeping up and is not sure. What should he do?',
          replies: ['Say nothing; the driller knows', 'Wait to be sure', 'Use stop work authority and tell the driller at once', 'Write it in tomorrow’s report'],
          right: 2,
          why: 'Stop work authority exists for this. A false alarm costs a few minutes. A missed kick can cost the well and lives.',
        },
      },
      {
        say: 'At 6 a.m. the shift changes. The day crew must know exactly what happened. A handover note is short, in order and exact.',
        board: {
          title: 'A good handover',
          lines: [
            'What you saw, with times and numbers',
            'What you did, in order',
            'Where the well stands now: pressures, barriers',
            'What is planned next, and who leads it',
            'Facts only; say plainly what is not yet known',
          ],
        },
      },
      {
        code: {
          title: 'The shift handover',
          kind: 'write',
          prompt: 'Write the 6 a.m. handover for the day engineer: the short fill on the trip, the flow check, the shut-in casing pressure (180 psi), and what is planned next.',
          starter: '',
          tests: [
            { name: 'Mentions the short fill or trip sheet', uses: 'fill|trip sheet|trip tank', flags: 'i' },
            { name: 'Says the well was shut in', uses: 'shut[ -]?in', flags: 'i' },
            { name: 'Gives the casing pressure', uses: '180 ?psi', flags: 'i' },
            { name: 'Says what is next', uses: 'plan|next', flags: 'i' },
            { name: 'Short: 40 to 160 words', words: [40, 160] },
          ],
          hints: [
            'Tell it in time order: what you saw, what you did, where things stand.',
            'End with the plan and who is in charge of it, for example: "Next: the company man is preparing the kill sheet with the toolpusher."',
          ],
          solution: 'Handover, Mesa 7H, 6 a.m. At 3:10 a.m., tripping out at 6,200 ft, the trip sheet showed 3.5 bbl of fill against 6.07 bbl expected over 10 stands. The crew stopped, installed the safety valve and flow checked. The trip tank rose, so the well was shut in on the annular at 3:25 a.m. Shut-in casing pressure is 180 psi and steady. No injuries. Next: the company man and toolpusher plan the kill; the plan is on the kill sheet in the doghouse.',
          review: 'In time order, with numbers and times, the current state, and the plan. No blame, no guessing.',
          after: 'That note lets the next crew pick up the well without a single question. That is the standard.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why is short fill on a trip sheet a warning sign, and what are the first steps when you see it?',
          look: ['fill', 'influx', 'flow check', 'safety valve', 'shut in'],
          model: 'If the hole takes less mud than the steel pulled out, something else filled the space: formation fluid. Stop the trip, install the safety valve, flow check, and shut in if the well flows.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'While tripping, fill the hole each stand. Expected fill = steel displacement × length pulled.',
      'Short fill means influx: stop, install the safety valve, flow check, shut in if it flows.',
      'API Standard 53, BOP tests, drills and WellSharp or IWCF certificates stand behind well control.',
      'Anyone may stop unsafe work. Hand over in time order, with numbers and the plan.',
    ],
    words: [
      { term: 'trip tank', means: 'a small, accurate tank used to fill the hole and measure it while tripping' },
      { term: 'trip sheet', means: 'the record of expected and actual hole fill, stand by stand' },
      { term: 'swabbing', means: 'pulling pipe so fast it lowers pressure below and draws fluid into the well' },
      { term: 'flow check', means: 'stopping and watching the well to see whether it flows with the pumps off' },
      { term: 'stop work authority', means: 'the right of anyone on site to stop a job they believe is unsafe' },
      { term: 'WellSharp', means: 'the IADC’s well control training and certificate program' },
    ],
    homework: {
      deed: 'Read a real blowout case and write a one-page lessons note',
      how: 'Read the summary of the U.S. Chemical Safety Board’s report on the Macondo blowout (free on its website), or a BSEE safety alert. On one page, write what happened, which warning signs were missed, which barriers failed, and three things you would check on your own well. Save the page with the source named.',
      link: 'https://www.csb.gov/',
    },
  },

  // ═════════════════════════════════════════════ Unit 4 · Your Project (13–16)
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'pete302-13',
    title: 'Your project: plan a preliminary well design',
    minutes: 13,
    goals: [
      'Choose a real or textbook well and the data to design it from',
      'Write a basis of design that lists every input and assumption',
      'Set the scope and the finished product of the project',
    ],
    steps: [
      {
        say: 'Welcome to the project unit. Over four lessons you will build one thing that is yours: a preliminary drilling program for one well.',
        board: {
          title: 'PETE 302 · Lesson 13: Plan your project',
          lines: [
            'The project: a preliminary well design',
            'Pick a well and its data',
            'The basis of design',
            'Scope, finished product and schedule',
          ],
        },
      },
      { say: 'Today you plan it. Next lesson you build it, then you check and improve it, and in the last lesson you finish it and learn to show it.' },
      { say: 'Real drilling engineers start the same way. Someone hands them a target and a deadline, and they plan before they calculate.' },
      {
        say: 'The finished product is two things: a spreadsheet workbook that does the engineering, and a two-page summary anyone can read.',
        board: {
          title: 'What you will hand in',
          lines: [
            'Workbook: inputs, pressure window, casing, cement',
            '… plus the well path and a kill sheet',
            'Two-page summary: the well, the design, the risks',
            'Every number traceable to an input or a formula',
            'A list of assumptions, stated plainly',
          ],
        },
      },
      { say: 'You know every tool already: buoyancy, the mud window, the leak-off test, casing loads, cement volumes, the well path and the kill sheet.' },
      {
        say: 'Now pick a well. Three good sources, all free. Choose the one you can finish in about two hours of work.',
        board: {
          title: 'Where to get a well',
          lines: [
            'A state regulator’s public well records (U.S.)',
            'An open data set, such as Equinor’s Volve field',
            'A worked well from a textbook or SPE paper',
            'Note the source and the date you read it',
            'Missing data? Assume it, and label the assumption',
          ],
        },
      },
      { say: 'Public records give you depths, casing and dates. They rarely give pore pressure. That is fine: use a published gradient and say so.' },
      {
        say: 'The basis of design is the first page of any drilling program. It lists what you were given before you design anything.',
        board: {
          title: 'The basis of design',
          lines: [
            'Location, surface elevation, target and total depth',
            'Pore and fracture pressure by depth, with sources',
            'Protected water depth from the regulator',
            'Well type: vertical, J-well or horizontal',
            'Design factors and margins you will use',
          ],
        },
      },
      { say: 'Then add a schedule: three working sessions, one for each of the next three lessons, each with a date you will keep.' },
      { say: 'Public data often gives the fracture gradient in psi per foot. Turn it into ppg, and you have the top line of your pressure window.' },
      {
        solve: {
          title: 'The top line of the window',
          prompt: 'Your basis of design assumes a fracture gradient of 0.75 psi/ft. What equivalent mud weight is that, in ppg? Give two decimals.',
          answer: 14.42,
          tolerance: 0.02,
          unit: 'ppg',
          hints: [
            'ppg = gradient ÷ 0.052.',
            '0.75 ÷ 0.052 = ?',
          ],
          solution: 'ppg = 0.75 ÷ 0.052 = 14.42 ppg. Your mud weight and ECD must stay below this, with a margin, at every open shoe.',
          after: 'Put this in the first row of your workbook, with its source beside it.',
        },
      },
      {
        check: {
          ask: 'Your public well record has no fracture pressure data. What is the honest way to handle it?',
          replies: ['Leave the mud window out', 'Make up a number and say nothing', 'Copy a number from a random website', 'Use a published gradient for the area and label it an assumption'],
          right: 3,
          why: 'Real engineers face gaps too. They use the best published data, label it, and check the design’s sensitivity to it. Hidden guesses are the dangerous ones.',
        },
      },
      { say: 'Keep the scope small: one well, a preliminary design, numbers you can check by hand. A real program takes a team weeks. Yours is a strong first pass.' },
      {
        check: {
          ask: 'Which is the best scope for a project you must finish in four short sessions?',
          replies: ['Design five wells in full detail', 'One well, preliminary design, every step shown', 'Only the cement job', 'A whole field development plan'],
          right: 1,
          why: 'One well, done end to end, shows every skill in the class and can be finished. Five wells or a whole field could not be checked in the time.',
        },
      },
      { say: 'Now write your plan down. A plan you can show someone is worth ten in your head.' },
      {
        code: {
          title: 'Your project plan',
          kind: 'write',
          prompt: 'Write a short project plan: which well you chose, where the data comes from, one assumption you must make, and what you will hand in at the end.',
          starter: '',
          tests: [
            { name: 'Names the well', uses: 'well', flags: 'i' },
            { name: 'Names the data source', uses: 'source|data|record', flags: 'i' },
            { name: 'States an assumption', uses: 'assum', flags: 'i' },
            { name: 'Says what you will hand in', uses: 'workbook|spreadsheet|summary', flags: 'i' },
            { name: '60 to 200 words', words: [60, 200] },
          ],
          hints: [
            'Start with the well: "I will design a preliminary program for …"',
            'Then the source, then the assumption ("I will assume a fracture gradient of …"), then the workbook and two-page summary.',
          ],
          solution: 'I will design a preliminary drilling program for a vertical gas well to 9,500 ft in my state. The depths, casing record and spud date come from the public well records on the state regulator’s website, read in December. The record has no pressure data, so I will assume a normal pore pressure of 0.465 psi/ft and a fracture gradient of 0.75 psi/ft, and test how the design changes if they are wrong. At the end I will hand in a spreadsheet workbook with the pressure window, casing, cement, well path and kill sheet, and a two-page summary.',
          review: 'A real, specific well; a named source; honest assumptions; a finished product that can be checked.',
          after: 'Good. That paragraph is the first page of your project folder.',
        },
      },
      {
        note: {
          prompt: 'Write your project’s three biggest unknowns, and how you will deal with each one.',
          example: 'Fracture gradient: use a published value and test ±10 percent.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Your project: a preliminary drilling program for one well, as a workbook and a two-page summary.',
      'Data comes from public regulator records, an open data set or a textbook well, with its source noted.',
      'The basis of design lists every input and assumption before any design is done.',
      'Keep the scope to one well, end to end, every step shown.',
    ],
    words: [
      { term: 'basis of design', means: 'the list of inputs, data and assumptions a design starts from' },
      { term: 'preliminary design', means: 'a first full pass at a design, to be refined by a team later' },
      { term: 'assumption', means: 'a value you choose when data is missing, stated plainly so others can check it' },
      { term: 'open data set', means: 'real field data released for anyone to study, such as Equinor’s Volve' },
    ],
    homework: {
      deed: 'Choose your well and write a one-page project plan and basis of design',
      how: 'Pick a well from your state regulator’s public records, an open data set or a textbook. In a document, write your project plan (well, source, finished product, schedule for the next three sessions) and a basis of design table: depths, pore and fracture gradients, protected water depth, well type and design factors. Mark every assumed value. Save it as the first page of your project folder.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'pete302-14',
    title: 'Your project: build the design workbook',
    minutes: 14,
    goals: [
      'Pick casing points from the bottom up with a margin',
      'Lay out a design workbook with one tab per job',
      'Fill in each section of the design from your basis of design',
    ],
    steps: [
      {
        say: 'Today you build. Open your basis of design beside a blank workbook. By the end of this lesson, every section should have its first numbers.',
        board: {
          title: 'PETE 302 · Lesson 14: Build it',
          lines: [
            'The workbook layout',
            'Choosing casing points, bottom up',
            'Mud, casing, cement, path, kill sheet',
            'Keep inputs and formulas apart',
          ],
        },
      },
      {
        say: 'Lay out the workbook first. One tab for inputs, one for each design job. Formulas read from the inputs tab, never from typed numbers.',
        board: {
          title: 'The workbook',
          lines: [
            'Inputs: depths, gradients, pipe data, margins',
            'Window: pore, mud, ECD and fracture by depth',
            'Casing: points, loads and design factors',
            'Cement and path: volumes, TVD and reach',
            'Kill sheet: kill weight, ICP, FCP, MAASP',
          ],
        },
      },
      { say: 'Why apart? Change one input, like the fracture gradient, and the whole design updates. That is how you will test it next lesson.' },
      {
        say: 'Casing points are chosen from the bottom up. Start at total depth with the mud you need there, then climb until the rock above gets too weak.',
        board: {
          title: 'Casing points, bottom up',
          lines: [
            'At TD: mud weight needed = pore + trip margin',
            'Shoe must hold: max mud + trip margin + kick margin',
            'Climb up the fracture line until it falls below that',
            'The casing above must reach at least that deep',
            'Repeat for the next string up, then surface casing',
          ],
        },
      },
      { say: 'Margins vary by company. A common teaching set is 0.3 ppg for trip margin and 0.5 ppg for kick margin. Put yours on the inputs tab.' },
      { say: 'Surface casing has a second rule: it must go below the protected water depth. Take the deeper of the two answers.' },
      {
        solve: {
          title: 'How strong must the shoe be?',
          prompt: 'The next section needs 12.2 ppg mud at its deepest point. Your margins are 0.3 ppg for tripping and 0.5 ppg for a kick. What equivalent mud weight must the shoe above hold, in ppg?',
          answer: 13,
          tolerance: 0.05,
          unit: 'ppg',
          hints: [
            'Add the margins to the mud weight.',
            '12.2 + 0.3 + 0.5 = ?',
          ],
          solution: 'Required shoe strength = 12.2 + 0.3 + 0.5 = 13.0 ppg equivalent. The shoe must sit where the fracture gradient is at least 13.0 ppg.',
          after: 'Now find on your window where the fracture line crosses 13.0 ppg. The shoe goes below that depth.',
        },
      },
      {
        check: {
          ask: 'At 7,000 ft the fracture gradient is 12.6 ppg; at 8,000 ft it is 13.2 ppg. The shoe must hold 13.0 ppg. Where can it go?',
          replies: ['At 7,000 ft', 'At or below about 7,700 ft, where the rock reaches 13.0 ppg', 'At the surface', 'Anywhere between them'],
          right: 1,
          why: 'The fracture gradient climbs 0.6 ppg per 1,000 ft here, so it reaches 13.0 ppg near 7,700 ft. Any shallower, the rock would break before the shoe holds 13.0.',
        },
      },
      {
        lab: {
          title: 'Choosing a shoe rock from the cores',
          at: 1,
          intro: 'Come over to the core samples. Here are cores from the depths near your planned shoe. A shoe needs a good rock to sit in.',
          steps: [
            {
              do: 'Pick up the sandstone core',
              see: 'It is grainy and porous. A drop of water sinks in at once. Rock like this can take mud if pressure rises, so a shoe here may leak off low.',
            },
            {
              do: 'Pick up the shale core',
              see: 'It is fine, dense and smooth. The water drop beads on it. Firm shale is tight and often holds a higher leak-off pressure.',
            },
            {
              do: 'Choose the shoe rock',
              ask: 'Both rocks lie near your planned shoe depth. Which do you prefer to set the shoe in?',
              replies: ['The porous sandstone', 'The firm, tight shale', 'It makes no difference'],
              right: 1,
              why: 'Engineers prefer to set a shoe in a firm, tight rock such as a competent shale, so the cement seals well and the leak-off test holds high.',
            },
            {
              do: 'Write it on the inputs tab',
              see: 'You note the depth of the shale, and move your planned shoe 40 ft deeper to sit in it. A small change on paper, a stronger well in the ground.',
            },
          ],
          record: 'In your own words: why move a planned casing shoe a little to sit in a firm shale?',
          after: 'Real programs do exactly this, matching shoe depths to the rock from offset logs.',
        },
      },
      { say: 'With the points set, fill each tab with the methods from units 1 and 2. You have done every calculation before; now they connect.' },
      { say: 'Mud: one row per section, with the mud weight, an ECD estimate and the fracture gradient at the shoe above it.' },
      { say: 'Casing: collapse, burst and tension design factors for each string. Cement: annulus volume with excess, and displacement to the float collar.' },
      { say: 'Path: kickoff, build and hold to the target, if your well is not vertical. Kill sheet: kill weight, ICP, FCP and MAASP at each shoe.' },
      {
        say: 'Then the habits that make a workbook trustworthy.',
        board: {
          title: 'Workbook habits',
          lines: [
            'Units in every column header: ft, ppg, psi, bbl',
            'Inputs in one color, formulas in another',
            'One formula per idea, copied down, never retyped',
            'A notes column with the source of each input',
            'Save a dated copy at the end of each session',
          ],
        },
      },
      { say: 'Do not chase perfection today. A whole design with rough spots beats half a design that is perfect. You will polish it next time.' },
      {
        check: {
          ask: 'A cell in your casing tab has the number 0.052 × 11.5 × 9,000 typed in, with no link to the inputs. Why is that a problem?',
          replies: ['It is not a problem', 'Change the mud weight on the inputs tab and that cell will not update', 'Spreadsheets cannot multiply three numbers', 'It uses the wrong constant'],
          right: 1,
          why: 'A typed number is frozen. When you test a new mud weight, that cell stays at 11.5 and the design quietly goes wrong. Link every formula to the inputs.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how do you choose casing points from the bottom up?',
          look: ['total depth', 'mud weight', 'margin', 'fracture', 'shoe'],
          model: 'Start at total depth with the mud weight needed there. Add the trip and kick margins to get what the shoe above must hold. Climb up the fracture line to the shallowest depth that still holds it. The shoe can stop no shallower than that, then repeat for the next string up.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Keep inputs on one tab and link every formula to them, so one change updates the whole design.',
      'Casing points go bottom up: the shoe must hold the deepest mud plus trip and kick margins.',
      'Set shoes in firm, tight rock where you can.',
      'Fill every section once today; polish next lesson.',
    ],
    words: [
      { term: 'casing point', means: 'the planned depth at which a casing string will be set' },
      { term: 'trip margin', means: 'extra mud weight that covers the pressure drop of pulling pipe' },
      { term: 'kick margin', means: 'extra shoe strength kept so a small kick can be shut in without breaking the shoe' },
      { term: 'competent rock', means: 'rock firm and tight enough to hold a casing shoe and its cement' },
      { term: 'inputs tab', means: 'the one place in a workbook where every given value is entered' },
    ],
    homework: {
      deed: 'Build your well design workbook with every tab filled in once',
      how: 'In a free spreadsheet, make the six tabs from class: inputs, window, casing, cement, path and kill sheet. Enter your basis of design on the inputs tab. Pick your casing points bottom up, then fill each tab with linked formulas. Every tab should show at least its main result. Save a dated copy in your project folder.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'pete302-15',
    title: 'Your project: check and improve the design',
    minutes: 14,
    goals: [
      'Check a well design by hand, by rule and by sensitivity',
      'Find and fix the errors that real designs most often hide',
      'Keep a log of what you changed and why',
    ],
    steps: [
      {
        say: 'Your workbook has numbers in every tab. Today you try to break it. Every error you find now is one a rig crew never meets.',
        board: {
          title: 'PETE 302 · Lesson 15: Check and improve',
          lines: [
            'Hand checks: one row per tab',
            'Rule checks: the self-checks you know',
            'Sensitivity: what if an input is wrong?',
            'A second reader, and a fix log',
          ],
        },
      },
      { say: 'First, hand checks. Pick one row on each tab and work it on paper with a calculator. If paper and workbook disagree, find out why.' },
      { say: 'Pick the rows that matter most: the deepest shoe, the heaviest mud, the kill sheet. That is where an error would hurt.' },
      {
        say: 'Next, the rule checks. You have met each of them already. Now run them on your own design, all at once.',
        board: {
          title: 'Rule checks',
          lines: [
            'Pore < mud weight < ECD < fracture, at every shoe',
            'Buoyed weight < air weight; design factors > minimum',
            'Pressure uses TVD; weight and volume use MD',
            'FCP sits just above SCR and below ICP',
            'Surface casing below the protected water',
          ],
        },
      },
      { say: 'The most common error in student and junior designs is MD used where TVD belongs. In a deviated well, it can be large. Let us measure it.' },
      {
        solve: {
          title: 'The cost of an MD mistake',
          prompt: 'A kick at a deviated well: SIDPP is 520 psi, TVD is 10,000 ft and MD is 13,000 ft. By how many ppg does the kill weight increase come out too low if MD is used instead of TVD?',
          answer: 0.23,
          tolerance: 0.01,
          unit: 'ppg',
          hints: [
            'Right: 520 ÷ (0.052 × 10,000). Wrong: 520 ÷ (0.052 × 13,000).',
            'Right = 1.00 ppg. Wrong = 520 ÷ 676 = 0.77 ppg. Subtract.',
          ],
          solution: 'With TVD: 520 ÷ 520 = 1.00 ppg. With MD: 520 ÷ 676 = 0.77 ppg. The error is 1.00 − 0.77 = 0.23 ppg too light, so the kill mud would not kill the well.',
          after: 'A quarter of a ppg is the difference between a dead well and a second kick. Check every depth column’s label.',
        },
      },
      { say: 'Watch units too. A ppg typed where psi per foot belongs is off by a factor of about 19. A hand check catches it at once.' },
      {
        say: 'Third, sensitivity. Your fracture gradient may be an assumption. Lower it by 10 percent on the inputs tab and watch what fails.',
        board: {
          title: 'Sensitivity cases',
          lines: [
            'Fracture gradient −10 percent',
            'Pore pressure +0.5 ppg',
            'A kick of twice the planned volume',
            'Which design factor or margin fails first?',
            'That is where the design is weakest',
          ],
        },
      },
      { say: 'Start with your biggest unknown. For most student designs, that is the fracture gradient.' },
      {
        solve: {
          title: 'MAASP with a weaker shoe',
          prompt: 'Your shoe at 6,000 ft TVD was assumed to hold 13.0 ppg. In the sensitivity case it holds only 11.7 ppg. Mud is 11.0 ppg. What is the MAASP now, in psi?',
          answer: 218.4,
          tolerance: 1,
          unit: 'psi',
          hints: [
            'MAASP = (11.7 − 11.0) × 0.052 × 6,000.',
            '0.7 × 312 = ?',
          ],
          solution: 'MAASP = (11.7 − 11.0) × 0.052 × 6,000 = 0.7 × 312 = 218.4 psi, down from 624 psi in the base case.',
          after: 'Only about 218 psi of room. That tells you to plan a leak-off test early and keep a deeper shoe as a backup option.',
        },
      },
      { say: 'When a case fails, improve the design: a deeper shoe, a heavier casing weight, a lower pump rate. Then run the checks again.' },
      { say: 'Each change can move something else. A deeper shoe means a longer string, so check its cement volume and tension again too.' },
      {
        lab: {
          title: 'Testing your plan on the drill model',
          at: 2,
          intro: 'Come over to the drill model. Wendell has set it up with your mud weight and shoe depth. We will pump at your planned rate and read the shoe.',
          steps: [
            {
              do: 'Pump at the planned rate',
              see: 'The pressure sensor at the model shoe reads an ECD of 12.8 ppg. Your shoe’s assumed leak-off is 13.0 ppg. The margin is only 0.2 ppg.',
            },
            {
              do: 'Run the weak-shoe case',
              ask: 'If the shoe really holds only 12.6 ppg, what happens while pumping at this rate?',
              replies: ['Nothing; the mud is under the pore pressure', 'ECD passes the shoe’s limit and mud may be lost', 'The bit drills faster'],
              right: 1,
              why: 'ECD of 12.8 ppg is above a 12.6 ppg shoe. The rock may fracture and take mud: lost circulation, and then the mud column falls.',
            },
            {
              do: 'Lower the pump rate',
              see: 'Wendell slows the pump. Friction falls and the shoe ECD drops to 12.5 ppg. On the model the hole still cleans at this rate, just more slowly.',
            },
            {
              do: 'Write the change in the fix log',
              see: 'You write: planned pump rate lowered to keep shoe ECD below 12.6 ppg in the weak case; hole cleaning to be watched. A clear, dated line.',
            },
          ],
          record: 'In your own words: what did the weak-shoe case show, and how did you improve the plan?',
          after: 'That is engineering judgment: a trade-off, written down, with the reason beside it.',
        },
      },
      {
        say: 'Last, a second reader. Ask a classmate, a teacher or a friend in engineering to read your summary and try one hand check.',
        board: {
          title: 'The fix log',
          lines: [
            'Date, tab, what was wrong',
            'What you changed',
            'Why: which check found it',
            'Checks run again after the change',
            'Open questions left for a real team',
          ],
        },
      },
      { say: 'A fix log is how professionals show their design was checked. It also gives you real stories for an interview: what you found, and how.' },
      {
        check: {
          ask: 'Your sensitivity case shows the burst design factor falls to 0.95 when pore pressure is 0.5 ppg higher. What is the best response?',
          replies: ['Delete the sensitivity case', 'Lower the minimum design factor', 'Note it, then pick a stronger casing or plan a lower burst load, and check again', 'Ignore it; it is only a what-if'],
          right: 2,
          why: 'A what-if that fails points to the weak spot. Improve the design or the plan, re-run the checks, and log it. Changing the rule or hiding the case only hides the risk.',
        },
      },
      {
        check: {
          ask: 'Which shows a reader that your design was really checked?',
          replies: ['A dated fix log and hand checks beside the workbook', 'Very neat formatting', 'More tabs', 'A longer summary'],
          right: 0,
          why: 'Neat formatting is nice, but the evidence of checking is the record of what you checked, what you found and what you changed.',
        },
      },
      {
        explain: {
          ask: 'In your own words: what is a sensitivity case, and what does it teach you about your design?',
          look: ['input', 'assumption', 'change', 'fails', 'weakest'],
          model: 'A sensitivity case changes one uncertain input, like the fracture gradient, to see how the design responds. The first thing to fail shows the weakest part of the design, so I know where to add margin or gather better data.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Check three ways: by hand, by rule and by sensitivity. Then ask a second reader.',
      'MD used where TVD belongs is the most common error, and it makes kill mud too light.',
      'A failing sensitivity case shows the weakest spot: improve it and check again.',
      'Keep a dated fix log: what was wrong, what changed, which check found it.',
    ],
    words: [
      { term: 'hand check', means: 'working one result on paper to confirm the spreadsheet' },
      { term: 'sensitivity case', means: 'a run of the design with one input changed to see what fails' },
      { term: 'fix log', means: 'a dated record of errors found and changes made' },
      { term: 'lost circulation', means: 'mud flowing into fractured or porous rock instead of returning up the well' },
    ],
    homework: {
      deed: 'Check your workbook three ways and keep a fix log',
      how: 'Do one hand check on each tab, run every rule check from class, and build two sensitivity cases (fracture gradient −10 percent and pore pressure +0.5 ppg). Fix what fails and record each change in a fix log tab: date, what was wrong, what you changed, which check found it. Then send the summary to one person and ask them to try one hand check. Save a dated copy.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'pete302-16',
    title: 'Your project: finish it and show it',
    minutes: 13,
    goals: [
      'Finish a two-page summary of your well design',
      'Describe the project on a résumé and in an interview',
      'Choose what to learn next in drilling and well engineering',
    ],
    steps: [
      {
        say: 'Last lesson of the class. You have a checked design. Today you finish it, learn to show it, and choose your next step.',
        board: {
          title: 'PETE 302 · Lesson 16: Finish and show',
          lines: [
            'The two-page summary',
            'A résumé line and a portfolio page',
            'The interview story',
            'What to learn next',
          ],
        },
      },
      {
        say: 'A busy manager may read only your summary. Make the first page answer the big questions, with the workbook as backup.',
        board: {
          title: 'The two-page summary',
          lines: [
            'The well: location, type, target and depth',
            'Casing table: sizes, depths, design factors',
            'Mud and cement plan, and the well path',
            'Key risks and how the design handles them',
            'Assumptions and data sources',
          ],
        },
      },
      { say: 'Use tables for the numbers and short sentences for the reasons. One clear casing schematic, even hand drawn and photographed, helps a lot.' },
      { say: 'Save it as a PDF with the workbook beside it. That folder is your portfolio piece.' },
      { say: 'Name your files plainly, with the well and the date, so a reader always opens the right version.' },
      {
        check: {
          ask: 'What should the first page of your summary show above all?',
          replies: ['Every formula you used', 'A long history of drilling', 'The well, the casing plan with design factors, and the key risks', 'Your workbook’s formatting'],
          right: 2,
          why: 'A reader wants the design and its risks at a glance. The formulas live in the workbook, where anyone can check them.',
        },
      },
      {
        say: 'Now the résumé. Name what you built, with numbers, and the skills a hiring manager looks for.',
        board: {
          title: 'A résumé line',
          lines: [
            'Start with a strong verb: designed, built, checked',
            'Name the product: a preliminary drilling program',
            'Give numbers: depth, strings, cases tested',
            'Name the tools: spreadsheet, public well data',
            'Keep it to one or two lines',
          ],
        },
      },
      { say: 'Be honest about what it is. It is a student design from public data, not a well that was drilled. Said plainly, that is impressive enough.' },
      {
        code: {
          title: 'Your résumé line and summary',
          kind: 'write',
          prompt: 'Write a one-sentence résumé line for your project, then a short paragraph you could put at the top of a portfolio page about it.',
          starter: '',
          tests: [
            { name: 'Names what you designed', uses: 'drilling program|well design|well plan', flags: 'i' },
            { name: 'Gives at least one number', uses: '\\d' },
            { name: 'Mentions checking or testing', uses: 'check|test|sensitivity|verif', flags: 'i' },
            { name: 'Says it is a student or preliminary design', uses: 'student|preliminary|class|course', flags: 'i' },
            { name: '40 to 150 words', words: [40, 150] },
          ],
          hints: [
            'Résumé line: "Designed a preliminary drilling program for a 9,500 ft gas well, including …"',
            'Portfolio paragraph: the well, what the workbook does, how you checked it, and one thing you changed after checking.',
          ],
          solution: 'Designed a preliminary drilling program for a 9,500 ft vertical gas well from public state records, with three casing strings, a mud window and a kill sheet, checked by hand and in two sensitivity cases.\n\nThis course project is a student design, not a drilled well. My spreadsheet workbook links every result to one inputs tab. A sensitivity check showed a weak shoe, so I lowered the planned pump rate and logged the change.',
          review: 'Specific, honest about being a student design, with numbers and evidence of checking.',
          after: 'Put that line on your résumé today. It is true, and it shows you can do the work.',
        },
      },
      {
        say: 'In interviews you will be asked, tell me about a project. Use a simple story shape, the STAR method.',
        board: {
          title: 'The interview story (STAR)',
          lines: [
            'Situation: one well, public data, a class project',
            'Task: a preliminary design, checked',
            'Action: casing points bottom up, loads, a kill sheet',
            'Result: a fix found by a sensitivity case',
            'Two minutes, with one real number',
          ],
        },
      },
      { say: 'The best part of your story is the error you found. Interviewers want to know you check your work, and that you say so when something is wrong.' },
      {
        check: {
          ask: 'An interviewer asks what went wrong in your project. Which answer is strongest?',
          replies: ['Nothing went wrong', 'The software was bad', 'I ran out of time', 'A sensitivity case showed a weak shoe, so I changed the pump rate and re-checked'],
          right: 3,
          why: 'It shows you checked, found a real problem, fixed it and confirmed the fix. That is exactly what a drilling team needs from a junior engineer.',
        },
      },
      {
        say: 'And what next? Here are real steps, most of them free or cheap for a student.',
        board: {
          title: 'What to learn next',
          lines: [
            'Join SPE, the Society of Petroleum Engineers, as a student',
            'Well control training: IADC WellSharp or IWCF',
            'The FE exam, the first step to an engineering license',
            'Industry well-planning software, through school or a job',
            'A field internship: time on a rig teaches what no class can',
          ],
        },
      },
      { say: 'The same skills drill geothermal wells and the wells that store carbon dioxide underground. In the U.S., the EPA calls those Class VI wells.' },
      { say: 'Wherever you go, keep the habits of this class: TVD for pressure, margins on every limit, checks before trust, and honest reports.' },
      {
        note: {
          prompt: 'Write the next two things you will learn after this class, and one date by which you will start each.',
          example: 'Join SPE as a student by the 15th. Read about well control certification by the end of the month.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Finish with a two-page summary: the well, the casing plan, risks, assumptions and sources.',
      'A résumé line names what you built, with numbers, and says honestly that it is a student design.',
      'Tell the project as a STAR story, and lead with the error you found and fixed.',
      'Next: SPE, well control training, the FE exam, software and time in the field.',
    ],
    words: [
      { term: 'casing schematic', means: 'a drawing of a well showing each casing string, its depth and the cement' },
      { term: 'portfolio', means: 'a collection of your finished work that you can show an employer' },
      { term: 'STAR method', means: 'telling a work story as situation, task, action and result' },
      { term: 'SPE', means: 'the Society of Petroleum Engineers, the main professional society of the field' },
      { term: 'FE exam', means: 'the Fundamentals of Engineering exam, the first step toward a U.S. engineering license' },
      { term: 'Class VI well', means: 'a U.S. EPA category for wells that inject carbon dioxide for storage' },
    ],
    homework: {
      deed: 'Finish your two-page summary, résumé line and a recorded STAR answer',
      how: 'Write the two-page summary of your design and save it as a PDF beside the workbook and fix log. Add your résumé line to your résumé. Then record yourself on your phone giving a two-minute STAR answer about the project, listen once, and record it again. Keep the folder; it is your portfolio piece. Optionally, look at SPE’s student membership page.',
      link: 'https://www.spe.org/',
    },
  },
];

export const EXAM = [
  {
    ask: 'Which part of the drill string provides the weight that pushes the bit into the rock?',
    replies: ['The drill collars', 'The drill pipe', 'The top drive', 'The standpipe'],
    right: 0,
    why: 'The thick, heavy drill collars just above the bit carry the weight. Drill pipe is kept in tension above them, so it hangs and does not push.',
  },
  {
    ask: 'Which way does the drilling mud flow in the annulus?',
    replies: ['Down toward the bit', 'It stays still', 'Up toward the surface, carrying cuttings', 'Sideways into the rock'],
    right: 2,
    why: 'Mud is pumped down the drill pipe and out the bit, so it returns up the annulus. It carries the cuttings to the shaker on the way.',
  },
  {
    ask: 'A drill string weighs 300,000 lb in air and hangs in 13 ppg mud (steel is 65.4 ppg). About what load does the hook carry?',
    replies: ['300,000 lb', '240,400 lb', '390,000 lb', '23,000 lb'],
    right: 1,
    why: 'BF = 1 − 13 ÷ 65.4 = 0.8012. Hook load = 300,000 × 0.8012 = about 240,400 lb. Mud buoys the steel, so the hook carries less than the air weight.',
  },
  {
    ask: 'What is the hydrostatic pressure at 9,000 ft TVD in 10 ppg mud?',
    replies: ['4,680 psi', '90,000 psi', '5,200 psi', '468 psi'],
    right: 0,
    why: 'P = 0.052 × 10 × 9,000 = 4,680 psi. 5,200 psi is for 10,000 ft, and 90,000 forgets the 0.052.',
  },
  {
    ask: 'Pore pressure at a depth is equal to 9.5 ppg and fracture pressure to 12.5 ppg. Which mud weight is the best choice?',
    replies: ['9.0 ppg', '13.0 ppg', '12.5 ppg', '10.2 ppg'],
    right: 3,
    why: '9.0 is under the pore pressure, so the well would kick. 12.5 and 13.0 are at or above the fracture pressure, so it would lose mud. 10.2 sits inside the window with a margin.',
  },
  {
    ask: 'Mud is 10 ppg and friction in the annulus is 208 psi at 8,000 ft TVD. What is the ECD while pumping?',
    replies: ['10.5 ppg', '10.0 ppg', '11.0 ppg', '9.5 ppg'],
    right: 0,
    why: 'Extra = 208 ÷ (0.052 × 8,000) = 208 ÷ 416 = 0.5 ppg. ECD = 10.5 ppg while pumping, and 10.0 when the pumps stop.',
  },
  {
    ask: 'Why are intermediate casing strings set?',
    replies: ['To make the hole wider', 'To speed up drilling', 'To replace the mud', 'To isolate weak or high-pressure zones so the next section can use a different mud weight'],
    right: 3,
    why: 'When the mud weight needed for the next section would crack weaker rock above, casing and cement seal that rock off so drilling can go on safely.',
  },
  {
    ask: 'Cement is pumped around a casing string that lies against one side of the hole. What is the likely result?',
    replies: ['A perfect seal', 'A channel of leftover mud on the narrow side', 'Faster setting', 'A lighter string'],
    right: 1,
    why: 'Cement takes the wide path, so mud is left on the narrow side. That channel stays unset and can carry fluid between zones. Centralizers prevent it.',
  },
  {
    ask: 'A well builds at 4° per 100 ft from vertical to 80°. How many feet of measured depth is the build?',
    replies: ['320 ft', '1,432 ft', '2,000 ft', '8,000 ft'],
    right: 2,
    why: '80 ÷ 4 = 20 hundreds of feet, which is 2,000 ft. The radius of this build would be 5,729.58 ÷ 4 = 1,432 ft, a different length.',
  },
  {
    ask: 'After a kick at 10,000 ft TVD in 12 ppg mud, the SIDPP is 624 psi. What is the kill mud weight?',
    replies: ['12.0 ppg', '13.2 ppg', '13.0 ppg', '12.6 ppg'],
    right: 1,
    why: 'Extra = 624 ÷ (0.052 × 10,000) = 624 ÷ 520 = 1.2 ppg. Kill MW = 12 + 1.2 = 13.2 ppg.',
  },
  // ── units 2–4
  {
    ask: 'You plan 30,000 lb on the bit in 10 ppg mud (BF 0.847) with 147 lb/ft collars and a 1.15 safety margin. About how many feet of collars do you need?',
    replies: ['About 277 ft', 'About 235 ft', 'About 204 ft', 'About 1,150 ft'],
    right: 0,
    why: 'L = 30,000 × 1.15 ÷ (147 × 0.847) = 34,500 ÷ 124.5 = about 277 ft. Leaving out buoyancy or the margin gives too few collars.',
  },
  {
    ask: 'A leak-off test at a shoe at 5,000 ft TVD uses 9.5 ppg mud and leaks off at 780 psi at surface. What is the leak-off equivalent mud weight?',
    replies: ['10.3 ppg', '12.5 ppg', '9.5 ppg', '15.6 ppg'],
    right: 1,
    why: 'EMW = 9.5 + 780 ÷ (0.052 × 5,000) = 9.5 + 780 ÷ 260 = 9.5 + 3.0 = 12.5 ppg.',
  },
  {
    ask: 'To find the mud volume that displaces the top plug in a cement job, what do you need?',
    replies: ['The outside diameter of the casing', 'The diameter of the hole', 'The casing inside diameter and the depth of the float collar', 'The total depth of the well'],
    right: 2,
    why: 'Displacement fills the inside of the casing down to the float collar: ID² ÷ 1,029.4 × that depth. The OD or hole size would give the wrong volume.',
  },
  {
    ask: 'SCR pressure is 600 psi, the mud is 10.0 ppg and the kill mud is 11.0 ppg. What is the final circulating pressure?',
    replies: ['600 psi', '1,120 psi', '520 psi', '660 psi'],
    right: 3,
    why: 'FCP = SCR × kill MW ÷ original MW = 600 × 11.0 ÷ 10.0 = 660 psi. ICP is the one that adds the SIDPP.',
  },
  {
    ask: 'Which document is the approved cost estimate for a well, signed before it is spudded?',
    replies: ['The AFE', 'The drilling program', 'The trip sheet', 'The cement bond log'],
    right: 0,
    why: 'The authorization for expenditure, the AFE, is the cost estimate the operator and its partners approve. The drilling program is the technical plan.',
  },
  {
    ask: 'On a cement bond log, the amplitude is high over 40 ft beside the protected water zone. What does it most likely mean?',
    replies: ['The cement is well bonded there', 'Free pipe or a gap in the cement, which must be reported and repaired', 'The rock there is very hard', 'The mud is too heavy'],
    right: 1,
    why: 'Bonded cement damps the sound, so a good bond reads low. High amplitude means the pipe rings freely, a gap in the seal, beside drinking water.',
  },
  {
    ask: 'While tripping out, the hole takes 3.5 bbl of fill where the trip sheet expects 6.07 bbl. What should the driller do first?',
    replies: ['Pull faster to finish the trip', 'Pump lighter mud', 'Stop, install the safety valve and flow check', 'Nothing; small differences are normal'],
    right: 2,
    why: 'Short fill means something else, formation fluid, filled the hole. Stop the trip, secure the pipe and flow check; if the well flows, shut it in.',
  },
  {
    ask: 'Drilling a lateral in a clean, low-gamma sand, the LWD gamma ray rises sharply and stays high. What is the likely cause?',
    replies: ['The mud is too light', 'The bit is in better reservoir rock', 'The well has turned vertical', 'The bit has likely drilled out of the target into shale'],
    right: 3,
    why: 'Shale holds more natural radioactive elements and reads high gamma. A sharp, lasting rise means the bit has likely left the clean target layer.',
  },
  {
    ask: 'The next section needs 12.2 ppg mud. With a 0.3 ppg trip margin and a 0.5 ppg kick margin, what must the shoe above hold?',
    replies: ['12.2 ppg', '12.5 ppg', '13.0 ppg', '11.4 ppg'],
    right: 2,
    why: 'Shoe strength needed = 12.2 + 0.3 + 0.5 = 13.0 ppg equivalent. The shoe goes where the fracture gradient is at least that.',
  },
  {
    ask: 'Why do you run a sensitivity case on a well design?',
    replies: ['To find the weakest part of the design if an uncertain input is wrong', 'To make the workbook look complete', 'To raise the design factors automatically', 'So hand checks are no longer needed'],
    right: 0,
    why: 'Changing one uncertain input, like the fracture gradient, shows what fails first. That is where the design needs more margin or better data.',
  },
];
