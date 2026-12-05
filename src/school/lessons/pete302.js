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
];
