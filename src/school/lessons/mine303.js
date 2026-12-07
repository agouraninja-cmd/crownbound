// MINE 303 — Mine Design & Operations. Professor Odalys Quintanar, the Bedrock
// Lab (the Survey Hall, Ironhold). Surface and underground methods; ventilation,
// water and mine safety; haulage, equipment and mine planning; reserves, costs
// and reclaiming the land. Its stations: 0 the demonstration table (the sand-tray
// orebodies, the model mine and its smoke), 1 the core samples (Luz: a block
// model laid out on the bench), 2 the drill model (Wendell). The shape of a
// lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'mine303-1',
    title: 'Surface and underground mining methods',
    minutes: 14,
    goals: [
      'Compare open pit, strip and underground methods and say when each fits',
      'Compute a stripping ratio and a break-even stripping ratio',
      'Match an orebody’s shape, depth and rock to a method',
    ],
    steps: [
      {
        say: 'Welcome back to the Bedrock Lab. In 301 you found the ore and in 302 you held the rock up. Now we decide how to take it out.',
        board: {
          title: 'MINE 303 · Lesson 1: Methods',
          lines: [
            'Surface methods: pit, quarry, strip',
            'Underground methods: rooms, stopes, caves',
            'Stripping ratio: how much waste per tonne of ore',
            'Choosing a method from the shape of the ore',
          ],
        },
      },
      { say: 'The method is the biggest decision in a mine. It is made early and it fixes the cost, the safety risks and what the land looks like afterward.' },
      {
        say: 'Start at the surface. If the ore is shallow, you take the ground off the top and dig it out in the open.',
        board: {
          title: 'Surface methods',
          lines: [
            'Open pit: ore in a deep, wide hole dug in steps (benches)',
            'Quarry: one product, like crushed stone, dug in a face',
            'Strip mining: flat, shallow seams, like coal',
            '  overburden is cast into the strip just mined',
            'Cheap per tonne, but waste must come off first',
          ],
        },
      },
      { say: 'An open pit is cut as stairs. Each step is a bench, often 10 to 15 meters high, and trucks climb out on a ramp at about a 10 percent grade.' },
      { say: 'Pit walls are cut back so they will not slide. You learned how steep in 302. The deeper the pit, the wider the hole must be at the top.' },
      {
        say: 'That brings us to the number that decides a pit: the stripping ratio. It is tonnes of waste you move for each tonne of ore.',
        board: {
          title: 'Stripping ratio (SR)',
          lines: [
            'SR = tonnes of waste ÷ tonnes of ore',
            'Pit: 8 Mt ore, 28 Mt waste → SR = 28 ÷ 8 = 3.5',
            'Break-even SR = ore margin ÷ cost of mining a tonne of waste',
            'Ore margin $20/t, waste $2.50/t → 20 ÷ 2.50 = 8',
            'Mine ore only while SR stays under break-even',
          ],
        },
      },
      {
        say: 'Read the break-even like this. A tonne of ore earns $20 after you pay to mine and process it. You can afford to move eight tonnes of waste to get it.',
      },
      {
        check: {
          ask: 'A pit plan has 45 million tonnes of waste and 15 million tonnes of ore. What is its stripping ratio?',
          replies: ['0.33', '3.0', '60', '30 million'],
          right: 1,
          why: 'SR = waste ÷ ore = 45 ÷ 15 = 3.0. Dividing the other way gives 0.33, which is the ore per tonne of waste, not the stripping ratio.',
        },
      },
      { say: 'Now go under. When the ore is too deep, the waste above it costs more than the ore is worth. Underground, you take only the ore and a little rock.' },
      {
        say: 'Here are the five underground methods you should know. Each one answers the same question: what holds the ground up while the ore comes out?',
        board: {
          title: 'Underground methods',
          lines: [
            'Room-and-pillar: flat beds; pillars left to hold the roof',
            'Longwall: coal; the roof caves in behind the cutting face',
            'Open stoping: strong rock; the empty stope stands, then fills',
            'Cut-and-fill: weak rock, rich vein; fill each slice',
            'Block caving: huge, low-grade; undercut it and let it fall',
          ],
        },
      },
      { say: 'Cut-and-fill is slow and costly, so it suits rich, narrow veins. Block caving is cheap per tonne, but it needs a massive body and years of work first.' },
      {
        check: {
          ask: 'A flat coal seam, 3 m thick and 300 m deep, runs for kilometers. Which method fits best?',
          replies: ['Block caving', 'Cut-and-fill', 'Longwall', 'Open stoping'],
          right: 2,
          why: 'Longwall is made for long, flat, even seams like coal: a shearer cuts the whole face and the roof falls behind it. The others suit steep or massive ore.',
        },
      },
      {
        lab: {
          title: 'Three orebodies in the sand tray',
          intro: 'Come over to the demonstration table. I have built three orebodies in the sand tray. For each one, you choose the method.',
          steps: [
            {
              do: 'Study orebody A in the tray',
              ask: 'A is a wide flat lens just 40 m under soft ground. Which method?',
              replies: ['Block caving', 'Cut-and-fill', 'Strip or open pit'],
              right: 2,
              why: 'With only 40 m of cover, taking the ground off is far cheaper than tunneling. Underground work is for ore the surface cannot reach.',
            },
            {
              do: 'Study orebody B in the tray',
              ask: 'B is a rich vein 3 m wide, steep, 500 m deep, in crumbly rock. Which method?',
              replies: ['An open pit', 'Cut-and-fill', 'Block caving'],
              right: 1,
              why: 'A pit would move far too much waste, and crumbly walls cannot stand open as a stope. Cut-and-fill backfills each slice so the rock stays held.',
            },
            {
              do: 'Study orebody C in the tray',
              ask: 'C is a huge low-grade body, 600 m deep, that breaks up when undercut. Which method?',
              replies: ['Block caving', 'Open pit', 'Cut-and-fill'],
              right: 0,
              why: 'Low grade means you need very low cost per tonne. Caving lets gravity do the breaking, so it fits a massive body at that depth.',
            },
            {
              do: 'Deepen orebody A to 200 m',
              see: 'You dig the model pit deeper and the sand walls slump. To keep them stable you have to cut them back, so the pit grows wider as well as deeper. The waste pile beside it grows much faster than the ore.',
            },
          ],
          record: 'In your own words: why does the stripping ratio rise as a pit goes deeper?',
          after: 'Real planners run this same test on every orebody. The shape of the ore picks the method before anyone runs the numbers.',
        },
      },
      {
        say: 'Cost is the other half. Underground mining is often several times more expensive per tonne than a pit, so it must be rich enough to pay for it.',
      },
      {
        solve: {
          title: 'Break-even stripping ratio',
          prompt: 'In a pit, a tonne of ore earns $28 after the cost of mining and processing the ore itself. Mining one tonne of waste costs $2.80. What is the break-even stripping ratio (tonnes of waste per tonne of ore)?',
          answer: 10,
          hints: [
            'Break-even SR = what a tonne of ore earns ÷ the cost of moving a tonne of waste.',
            'Divide 28 by 2.80.',
          ],
          solution: 'Break-even SR = ore margin ÷ waste cost = $28 ÷ $2.80 per tonne = 10. You can move up to 10 tonnes of waste for each tonne of ore and still break even.',
          after: 'Ten to one. Past that, every tonne of ore loses money.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why would an engineer choose underground mining over a pit even though it costs more per tonne?',
          look: ['deep', 'waste', 'stripping', 'ratio', 'grade'],
          model: 'When ore is deep, a pit would need to strip so much waste that the stripping ratio passes break-even. Underground costs more per tonne, but it moves far less waste, so rich, deep ore can still pay.',
        },
      },
      { pause: PAUSE },
      { say: 'The ore decides the method: its depth, its shape, its grade and the strength of the rock around it. That is where every mine design starts.' },
    ],
    recap: [
      'Shallow, wide ore suits a pit or strip mine. Deep, narrow or rich ore tends to go underground.',
      'Stripping ratio is tonnes of waste divided by tonnes of ore. Break-even SR is the ore margin divided by the cost of a tonne of waste.',
      'Underground methods differ in how they hold the ground: pillars, fill, or letting it cave.',
      'Match the method to the orebody’s depth, shape, grade and rock strength.',
    ],
    words: [
      { term: 'open pit', means: 'a surface mine dug as a large hole cut in benches' },
      { term: 'bench', means: 'one step of a pit wall, cut to a set height' },
      { term: 'overburden', means: 'rock and soil that lie over the ore and must be removed first' },
      { term: 'stripping ratio', means: 'tonnes of waste moved for each tonne of ore mined' },
      { term: 'longwall', means: 'a coal method where a long face is cut and the roof falls behind it' },
      { term: 'cut-and-fill', means: 'mining a slice of a vein, filling the void, then mining the next slice' },
      { term: 'block caving', means: 'undercutting a massive orebody so it breaks and falls under its own weight' },
    ],
    homework: {
      deed: 'Study a real open pit from satellite view and count benches',
      how: 'Open Google Earth or Google Maps in satellite view and look up Bingham Canyon Mine in Utah. Zoom in on one wall. Count the benches you can see in a stretch of wall, find the haul ramp, and note the roads trucks use. Write three sentences: how deep you think it is, where the waste was dumped, and why a pit fits this ore.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'mine303-2',
    title: 'Ventilation, water and mine safety',
    minutes: 14,
    goals: [
      'Find the airflow in a tunnel and the power a fan needs',
      'Size a pump from flow and lift',
      'Name the layers of protection that keep miners safe',
    ],
    steps: [
      {
        say: 'A mine has no wind. Every breath your crew takes underground is air you have to bring in, and every dust cloud and fume has to be carried out.',
        board: {
          title: 'MINE 303 · Lesson 2: Air, water, safety',
          lines: [
            'Ventilation: what the air must do',
            'Airflow: Q = v × A',
            'Fan power and pump power',
            'The layers of protection',
          ],
        },
      },
      {
        say: 'Ventilation has four jobs: supply oxygen, dilute and remove harmful gas and dust, clear blasting fumes, and carry heat away.',
        board: {
          title: 'What the air must do',
          lines: [
            'Oxygen: at least 19.5 percent in the air miners breathe',
            'Methane: explodes between about 5 and 15 percent',
            '  U.S. coal rules require action at 1 percent',
            'Also: diesel fumes, CO, NO₂, silica dust, heat',
          ],
        },
      },
      { say: 'Methane is why coal mines are watched so closely. The rule is to keep it far below the explosive range, not to wait until it gets close.' },
      {
        say: 'Now the math. Airflow is how much air passes a point each second. It is the speed of the air times the area of the opening.',
        board: {
          title: 'Airflow',
          lines: [
            'Q = v × A    (m³/s = m/s × m²)',
            'Drift 5 m × 4 m → A = 20 m²',
            'Air speed 2 m/s → Q = 2 × 20 = 40 m³/s',
            'Same Q in a smaller drift → faster air',
          ],
        },
      },
      {
        check: {
          ask: 'A drift is 4 m wide and 3.5 m high. You want the air to move at 1.5 m/s. How much airflow do you need?',
          replies: ['5.25 m³/s', '9.3 m³/s', '21 m³/s', '14 m³/s'],
          right: 2,
          why: 'A = 4 × 3.5 = 14 m². Q = v × A = 1.5 × 14 = 21 m³/s. Dividing 14 by 1.5 gives 9.3, which is the wrong operation.',
        },
      },
      { say: 'Fresh air comes down the intake. Used air goes up the return. Keep them in separate airways so dirty air never mixes back in.' },
      { say: 'A fan on the surface pulls air through the mine. A dead-end heading it cannot reach gets a small auxiliary fan and a duct to the face.' },
      {
        say: 'Moving air takes pressure to overcome rubbing on the walls. Double the airflow and the pressure you need goes up about four times.',
        board: {
          title: 'Fan power',
          lines: [
            'Pressure rises with Q² (turbulent flow)',
            'Air power (kW) = pressure (kPa) × Q (m³/s)',
            '2 kPa × 50 m³/s = 100 kW of air power',
            'Shaft power = air power ÷ fan efficiency',
            '100 ÷ 0.75 = 133 kW from the motor',
          ],
        },
      },
      {
        lab: {
          title: 'Smoke in the model mine',
          intro: 'Come over to the demonstration table. This is a model mine with two shafts, a fan and a few drifts. Smoke will show us where the air goes.',
          steps: [
            {
              do: 'Release smoke at the intake',
              see: 'The smoke is drawn along the main drift and out through the fan on the return shaft. It moves in a clean line, which shows the main airflow.',
            },
            {
              do: 'Follow smoke into the dead-end heading',
              ask: 'Smoke drifts a few meters into the dead end, then hangs there. What fixes it?',
              replies: ['Leave it, air will diffuse in', 'Run an auxiliary fan and duct to the face', 'Run the main fan faster'],
              right: 1,
              why: 'A main fan cannot push air into a blind end. A small fan and duct carry fresh air to the face and bring dirty air back out.',
            },
            {
              do: 'Prop open the door between intake and return',
              ask: 'Smoke now rushes through the door and the far workings go still. Why?',
              replies: ['Air takes the path of least resistance', 'The fan has stopped', 'Smoke is lighter than air'],
              right: 0,
              why: 'A hole between intake and return is a short circuit. Air takes the easy way home, so the workings that need it get none. Doors and regulators control this.',
            },
            {
              do: 'Turn the fan to half speed',
              ask: 'At half speed, about how much air moves through the mine?',
              replies: ['Half as much', 'A quarter as much', 'The same'],
              right: 0,
              why: 'Airflow scales with fan speed, so half the speed moves half the air. Pressure falls to a quarter, and power to about an eighth, which is why mines slow fans when the work is light.',
            },
          ],
          record: 'In your own words: why does an open door between intake and return starve the workings?',
          after: 'Ventilation engineers call that a short circuit, and they hunt for them in real mines every shift.',
        },
      },
      {
        solve: {
          title: 'How big a motor for the fan?',
          prompt: 'A mine needs 60 m³/s of air against 1.8 kPa of pressure. The fan is 72 percent efficient. How much shaft power does the motor have to supply?',
          answer: 150,
          tolerance: 1,
          unit: 'kW',
          hints: [
            'Air power = pressure in kPa × airflow in m³/s.',
            '1.8 × 60 = 108 kW of air power. The fan only turns 72 percent of its input into air power.',
          ],
          solution: 'Air power = 1.8 kPa × 60 m³/s = 108 kW. Shaft power = air power ÷ efficiency = 108 ÷ 0.72 = 150 kW.',
          after: 'A 150 kW fan running day and night is a real cost, which is why airflow is never over-sized.',
        },
      },
      {
        say: 'Now water. Rain, groundwater and spent process water all end up in a mine. Water flows downhill, and a mine is a hole, so it collects at the bottom.',
      },
      {
        say: 'You collect it in a sump and pump it out, often in stages. The power the pump needs depends on how much you lift and how high.',
        board: {
          title: 'Pump power (water)',
          lines: [
            'Hydraulic power (kW) = 9.81 × Q (m³/s) × H (m)',
            '0.1 m³/s (100 L/s) lifted 300 m',
            '9.81 × 0.1 × 300 = 294 kW',
            'Motor power = ÷ pump efficiency (0.70) = 420 kW',
          ],
        },
      },
      {
        solve: {
          title: 'How big a motor for the pump?',
          prompt: 'A mine must pump 0.05 m³/s of water up 400 m. The pump and motor together are 75 percent efficient. How much input power is needed? Use 9.81 for gravity.',
          answer: 261.6,
          tolerance: 2,
          unit: 'kW',
          hints: [
            'Hydraulic power = 9.81 × 0.05 × 400.',
            'That is 196.2 kW. Divide by 0.75 for the efficiency.',
          ],
          solution: 'Hydraulic power = 9.81 × 0.05 m³/s × 400 m = 196.2 kW. Input power = 196.2 ÷ 0.75 = 261.6 kW.',
          after: 'Lift is the expensive part. A deeper mine pays for water over and over.',
        },
      },
      {
        say: 'In 2002 at Quecreek, Pennsylvania, a mine broke into an old flooded mine that was mapped wrongly. Nine miners were trapped, and all nine were rescued.',
      },
      {
        check: {
          ask: 'Your plan runs a tunnel toward old workings that may be flooded. Which step comes first?',
          replies: ['Probe-drill ahead to find the water before breaking in', 'Blast ahead quickly to get past it', 'Trust the old map', 'Add a second fan'],
          right: 0,
          why: 'Old maps are often wrong. Drilling probe holes ahead tells you where the water is before the face breaks through. Quecreek is a reminder of why.',
        },
      },
      {
        say: 'Safety is built in layers, so when one fails another holds. The best layer removes the hazard. The weakest relies on a person to remember.',
        board: {
          title: 'Layers of protection',
          lines: [
            '1 Eliminate the hazard (drain the old workings first)',
            '2 Substitute something safer',
            '3 Engineering controls: ventilation, guards, support',
            '4 Procedures and training: gas checks, tags, drills',
            '5 Personal protective equipment: last, not first',
          ],
        },
      },
      { say: 'Underground mines also have two ways out, self-rescuers, gas monitors, tracking and refuge chambers. Check the rules where you work.' },
      {
        explain: {
          ask: 'In your own words: why is protective equipment the last layer instead of the first?',
          look: ['hazard', 'remove', 'fail', 'layers', 'engineering'],
          model: 'Protective equipment only helps the person wearing it, and only if it is used correctly. Removing or controlling the hazard protects everyone and does not depend on anyone remembering. So you try those first.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Airflow is Q = v × A. Pressure rises with Q², so doubling the air needs about four times the pressure.',
      'Fan air power is pressure in kPa times Q in m³/s, in kW. Divide by efficiency for the motor.',
      'Pump power in kW for water is 9.81 × Q × H, divided by efficiency.',
      'Safety works in layers: remove the hazard first, then engineer, then procedures, and protective equipment last.',
    ],
    words: [
      { term: 'intake', means: 'the airway that brings fresh air into the mine' },
      { term: 'return', means: 'the airway that carries used air out of the mine' },
      { term: 'short circuit', means: 'an opening that lets air bypass the workings that need it' },
      { term: 'auxiliary fan', means: 'a small fan that pushes or pulls air to a dead-end heading through a duct' },
      { term: 'sump', means: 'a low pit where mine water collects before it is pumped' },
      { term: 'refuge chamber', means: 'a sealed, supplied room where miners can wait for rescue' },
    ],
    homework: {
      deed: 'Measure a real airflow with a room',
      how: 'Pick a door or a duct at home. Measure its width and height in meters and multiply to get the area. Hold a thin strip of tissue paper in the opening for ten seconds and estimate how fast the air moves in meters per second. Compute Q = v × A. Then say in two sentences how you would size a fan if you needed ten times that air.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'mine303-3',
    title: 'Haulage, equipment and mine planning',
    minutes: 14,
    goals: [
      'Work out the productivity of a truck from its cycle time',
      'Size a haul fleet for a production target',
      'Explain how a block model and a mining sequence become a plan',
    ],
    steps: [
      {
        say: 'Mining is mostly moving rock. Digging it, hauling it and crushing it is the bulk of a mine’s operating cost, so we plan it carefully.',
        board: {
          title: 'MINE 303 · Lesson 3: Haulage and planning',
          lines: [
            'The machines of a mine',
            'Truck cycle time and fleet size',
            'Block model and mining sequence',
            'The planning ladder, from life of mine to today',
          ],
        },
      },
      {
        say: 'In a pit, the pattern is drill, blast, load, haul. A shovel or loader fills a truck and the truck carries it to a crusher or a dump.',
        board: {
          title: 'The machines',
          lines: [
            'Surface: drills, shovels, loaders, haul trucks, dozers',
            '  trucks run from about 100 to over 300 tonnes',
            'Underground: jumbo drills, LHDs (load-haul-dump loaders)',
            '  trucks, belts, and skips in a shaft',
            'Belts: cheap per tonne, but fixed in place',
          ],
        },
      },
      { say: 'Trucks are flexible and can go anywhere on a road. Belts are cheaper per tonne but cost a lot to build and cannot be moved easily.' },
      { say: 'Underground, a loader called an LHD scoops blasted rock and drives it to a truck or a chute. Shafts then lift it to the surface in skips.' },
      {
        say: 'The key idea is the cycle. One truck does the same loop again and again. Add up the time of each part and you have its cycle time.',
        board: {
          title: 'Truck cycle time',
          lines: [
            'Spot and load 4.0 min',
            'Haul loaded 10.0 min',
            'Dump 1.5 min',
            'Return empty 8.5 min',
            'Cycle = 4.0 + 10.0 + 1.5 + 8.5 = 24.0 min',
          ],
        },
      },
      {
        say: 'A truck cannot work every minute: waiting and queues are real. Say it works 50 minutes of each hour. Then it makes 50 ÷ 24 = 2.08 trips an hour.',
        board: {
          title: 'Truck productivity',
          lines: [
            'Trips per hour = working minutes per hour ÷ cycle time',
            '50 ÷ 24 = 2.08 trips per hour',
            'Productivity = trips per hour × payload',
            '2.08 × 100 t = 208 tonnes per hour',
          ],
        },
      },
      {
        check: {
          ask: 'A 200-tonne truck has a 30-minute cycle and works 50 minutes of each hour. What is its productivity?',
          replies: ['400 t/h', '200 t/h', '333 t/h', '6,000 t/h'],
          right: 2,
          why: 'Trips per hour = 50 ÷ 30 = 1.67. Then 1.67 × 200 = 333 tonnes per hour. Forgetting the working minutes would give 400, which no truck really achieves.',
        },
      },
      {
        say: 'Fleet size follows. Divide what the pit must move each hour by what one truck moves. Round up, because you cannot buy part of a truck.',
      },
      {
        solve: {
          title: 'How many trucks?',
          prompt: 'A pit must move 2,600 tonnes an hour. Each truck carries 120 tonnes, has a 36-minute cycle and works 50 minutes of each hour. How many trucks must be running? Round up to a whole truck.',
          answer: 16,
          hints: [
            'One truck: trips per hour = 50 ÷ 36 = 1.39. Productivity = 1.39 × 120 t.',
            'That is 166.7 t/h per truck. Divide 2,600 by 166.7 and round up.',
          ],
          solution: 'Trips per hour = 50 ÷ 36 = 1.389. Per truck = 1.389 × 120 = 166.7 t/h. Trucks = 2,600 ÷ 166.7 = 15.6, so 16 trucks must be running.',
          after: 'Sixteen working. You will own more, because some are always in the shop.',
        },
      },
      { say: 'A shovel loads a truck in three to five passes of its bucket. Pair them so the shovel is never waiting for a truck, or a truck for the shovel.' },
      { say: 'Machines are in the shop sometimes. Availability is the share of time a machine is fit to work, and 85 percent is common. Own enough to cover it.' },
      {
        say: 'Now the plan. Geologists cut the orebody into blocks and give each a grade. That is the block model, and it is what you plan against.',
        board: {
          title: 'Planning ladder',
          lines: [
            'Life of mine: the whole shape, years ahead',
            'Annual plan: tonnes and grade each year',
            'Monthly plan: which benches, which machines',
            'Daily plan: where each truck loads, ore or waste',
            'Grade control: sample blast holes to sort ore from waste',
          ],
        },
      },
      {
        lab: {
          title: 'A block model on the bench',
          at: 1,
          intro: 'Come over to the core samples. Luz has laid out a slice of a copper block model. Each block is one grade, in percent copper.',
          steps: [
            {
              do: 'Read the blocks from top to bottom',
              see: 'Three columns, three benches. Top bench: 0.15, 0.25, 0.18. Middle: 0.30, 0.95, 0.35. Bottom: 0.45, 1.60, 0.55. The cutoff grade is 0.40 percent.',
            },
            {
              do: 'Mark every block above the cutoff',
              ask: 'How many blocks are ore at a 0.40 percent cutoff?',
              replies: ['5', '3', '4'],
              right: 2,
              why: 'Blocks at 0.95, 0.45, 1.60 and 0.55 are all over 0.40, which makes four. The rest are waste, even though they hold a trace of copper.',
            },
            {
              do: 'Plan the digging order',
              ask: 'Before the 1.60 block can be mined, what must come out?',
              replies: ['Nothing; any order works', 'The two blocks above it, one waste and one ore', 'Only the blocks beside it'],
              right: 1,
              why: 'In a pit you dig from the top down. The 0.25 waste and 0.95 ore blocks above it have to be mined first, and the pit wall has to stay stable.',
            },
            {
              do: 'Count the first year of waste',
              see: 'Mining only the top two benches gives six blocks, and just one is ore. Five blocks of waste for one of ore. The rich 1.60 block waits underneath.',
            },
            {
              do: 'Ask what the plant needs',
              ask: 'The plant needs ore from day one. What do planners do?',
              replies: ['Nothing; the plan works as drawn', 'Open a small pit in the richest, shallowest ore first', 'Lower the cutoff to zero'],
              right: 1,
              why: 'Planners start where ore is rich and the waste cover is thin, so the plant gets feed and early cash. Heavy stripping is pushed later in a series of pushbacks.',
            },
          ],
          record: 'In your own words: why not mine all the waste first and the ore last?',
          after: 'That trade-off is the heart of mine planning: ore early, waste late, and the rock must stay stable.',
        },
      },
      { say: 'Every plan is a trade-off. Mine the rich, shallow ore first and the plant earns early. But the stripping you put off will come due later.' },
      {
        check: {
          ask: 'A pit goes deeper each year. Without changes, what happens to haul cycle time?',
          replies: ['It stays the same', 'It falls because trucks go down', 'It rises, because trucks climb farther loaded', 'It does not matter'],
          right: 2,
          why: 'Each bench down adds a longer climb up the ramp with a full load. Cycle time rises, and you need more trucks to move the same tonnes.',
        },
      },
      {
        say: 'Modern mines run on GPS, with a dispatch system that sends each truck where it is needed most. That cuts queues and raises tonnes per hour.',
      },
      {
        note: {
          prompt: 'Write the truck cycle time steps in your own words, and which one grows as the pit goes deeper.',
          example: 'Load, haul loaded, dump, return empty. The loaded haul grows with depth.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'A truck’s cycle is spot and load, haul loaded, dump and return empty. Productivity is trips per hour times payload.',
      'Trucks needed is the hourly target divided by one truck’s productivity, rounded up. Own extra for availability.',
      'A block model gives each block a grade. Blocks above the cutoff are ore, and you dig from the top down.',
      'Plans run from life of mine down to the daily dispatch. Mine rich ore early and push stripping later.',
    ],
    words: [
      { term: 'cycle time', means: 'the time for one truck to load, haul, dump and return' },
      { term: 'payload', means: 'the weight a truck carries in one trip' },
      { term: 'availability', means: 'the share of time a machine is fit to work' },
      { term: 'block model', means: 'a 3D grid of blocks, each with an estimated grade' },
      { term: 'pushback', means: 'a planned widening of a pit, mined in stages' },
      { term: 'grade control', means: 'sampling and sorting during mining to send ore and waste the right way' },
      { term: 'LHD', means: 'load-haul-dump: an underground loader that carries its own bucket to the dump point' },
    ],
    homework: {
      deed: 'Time a trip like a haul cycle and compute productivity',
      how: 'Pick a chore with a repeated trip, such as carrying groceries from your car. Time each part with a phone stopwatch: load, carry, unload, walk back. Add them for the cycle time. Work out how many trips you could make in an hour if you worked 50 minutes, and multiply by the load you carried to get your own tonnes (or kilograms) per hour.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'mine303-4',
    title: 'Reserves, costs and reclaiming the land',
    minutes: 14,
    goals: [
      'Turn a resource into a reserve and find mined grade after dilution',
      'Compare costs and discount a cash flow to an NPV',
      'Describe the main steps of reclamation and closure',
    ],
    steps: [
      {
        say: 'Last lesson of the series. A mine has to pay its costs and leave the land in good shape. Today we do both: the money first, then the land.',
        board: {
          title: 'MINE 303 · Lesson 4: Money and land',
          lines: [
            'Resource to reserve',
            'Dilution, recovery and revenue',
            'Costs and net present value',
            'Reclamation and closure',
          ],
        },
      },
      {
        say: 'You met resource categories in 301. A reserve is the part of a resource that can be mined at a profit, after you apply real-world limits.',
        board: {
          title: 'Resource to reserve',
          lines: [
            'Reserve = the economic part of the resource',
            'Only measured and indicated resource can become reserve',
            'Inferred resource never counts as reserve',
            'Modifying factors: mining, processing, economics,',
            '  law, environment, community',
          ],
        },
      },
      { say: 'Reserves depend on price. If the metal price falls, ore at the margin becomes waste, and reserves shrink. They are an estimate, not a fixed number.' },
      {
        say: 'Two losses show up in real mining. Dilution is waste mixed in with ore. Ore loss is ore you leave behind. Both lower the profit.',
        board: {
          title: 'Dilution',
          lines: [
            '100,000 t at 2.0% Cu, waste dilution 10%',
            'Mined = 100,000 × 1.10 = 110,000 t',
            'Metal is the same: 2,000 t of Cu',
            'Mined grade = 2.0% ÷ 1.10 = 1.82%',
            'More tonnes, lower grade, same metal',
          ],
        },
      },
      {
        solve: {
          title: 'Grade after dilution',
          prompt: 'A stope holds 200,000 tonnes of ore at 1.5 percent copper. Dilution adds 20 percent more tonnes of waste containing no copper. What is the mined grade, in percent?',
          answer: 1.25,
          tolerance: 0.01,
          unit: '%',
          hints: [
            'Mined tonnes = 200,000 × 1.20 = 240,000 t. The metal does not change.',
            'Mined grade = 1.5 ÷ 1.20.',
          ],
          solution: 'Metal = 200,000 × 1.5% = 3,000 t of copper. Mined tonnes = 200,000 × 1.20 = 240,000. Mined grade = 3,000 ÷ 240,000 = 1.25 percent.',
          after: 'A fifth more rock and a sixth less grade. Dilution is a real cost.',
        },
      },
      {
        say: 'Revenue per tonne of ore is the grade, times how much of the metal the plant recovers, times the price of the metal.',
        board: {
          title: 'Revenue per tonne of ore',
          lines: [
            'Revenue = grade × recovery × price',
            'Grade 0.6% = 6 kg Cu per tonne of ore',
            'Recovery 90% → 5.4 kg Cu',
            'Price $9 per kg (assumed) → $48.60 per tonne',
            'Margin = revenue − cost per tonne',
          ],
        },
      },
      {
        check: {
          ask: 'Ore grades 0.5% copper, the plant recovers 80 percent, and copper is $9 a kg. What is the revenue per tonne of ore?',
          replies: ['$45.00', '$36.00', '$3.60', '$4.50'],
          right: 1,
          why: '0.5% is 5 kg per tonne. At 80 percent recovery you get 4 kg, and 4 × $9 = $36. If you left out recovery you would get $45, but some copper always stays in the tailings.',
        },
      },
      {
        say: 'Costs come in two kinds. Capital is the money spent up front to build the mine. Operating cost is the money spent each tonne to run it.',
      },
      { say: 'Operating cost covers mining, processing and overhead, plus transport, smelter charges and royalties. It is quoted in dollars per tonne of ore.' },
      {
        say: 'Money later is worth less than money now. So we discount each year’s cash to today. The sum is the net present value, the NPV.',
        board: {
          title: 'Net present value',
          lines: [
            'PV = cash in year n ÷ (1 + r)ⁿ',
            'Year 0: −100. Years 1–3: +50. Discount rate r = 10%',
            '50 ÷ 1.10 = 45.45; 50 ÷ 1.21 = 41.32; 50 ÷ 1.331 = 37.57',
            'NPV = −100 + 45.45 + 41.32 + 37.57 = 24.34',
            'NPV above zero: the project earns more than r',
          ],
        },
      },
      {
        solve: {
          title: 'NPV of a small project',
          prompt: 'A project spends $60 million at year 0. It returns $40 million at the end of year 1 and $40 million at the end of year 2. Using a discount rate of 8 percent, what is the NPV, in millions of dollars?',
          answer: 11.33,
          tolerance: 0.1,
          unit: 'million dollars',
          hints: [
            'Discount each inflow: year 1 is 40 ÷ 1.08, year 2 is 40 ÷ 1.08².',
            '40 ÷ 1.08 = 37.04 and 40 ÷ 1.1664 = 34.29. Add them and subtract the 60.',
          ],
          solution: 'PV of year 1 = 40 ÷ 1.08 = 37.04. PV of year 2 = 40 ÷ 1.1664 = 34.29. Total = 71.33. NPV = 71.33 − 60 = 11.33 million dollars.',
          after: 'A positive NPV. Raise the rate high enough and it would flip to a loss.',
        },
      },
      {
        check: {
          ask: 'You raise the discount rate from 8 to 12 percent on the same cash flows. What happens to the NPV?',
          replies: ['It rises', 'It stays the same', 'It falls, because later cash is worth less', 'It becomes zero'],
          right: 2,
          why: 'A higher rate shrinks every future dollar more. Early costs stay the same, so the NPV goes down. That is why risky mines are judged at higher rates.',
        },
      },
      {
        say: 'Now the land. Mining takes ground and leaves a hole, a dump or a pond. Reclamation is the job of returning it to a safe and useful state.',
      },
      {
        say: 'In the U.S., the 1977 Surface Mining Control and Reclamation Act covers coal. Metal mines follow state and federal rules. Check where you work.',
        board: {
          title: 'Reclamation steps',
          lines: [
            'Plan closure before the first blast',
            'Save topsoil; do not bury it',
            'Reshape slopes so they are stable and drain',
            'Cap dumps and tailings; manage the water',
            'Replant; monitor for years afterward',
          ],
        },
      },
      {
        say: 'Water is the hard part. Sulfide rock makes sulfuric acid when air and water reach it. That is acid rock drainage, and it can last for decades.',
      },
      {
        say: 'Topsoil is easy to count. A hectare is 10,000 m². Spread 0.3 m of soil over 40 hectares, and you need 400,000 × 0.3 = 120,000 cubic meters.',
      },
      {
        say: 'Operators must also put up money, a bond or other financial assurance, so the public is not left with the bill if the company fails.',
      },
      {
        explain: {
          ask: 'In your own words: why do designers plan closure before the mine opens instead of after it ends?',
          look: ['topsoil', 'plan', 'cost', 'water', 'before'],
          model: 'Choices made early decide what closure costs. Topsoil can be saved, dumps shaped well, and water routed once, rather than undone later. Planning first also lets the cost be counted in the NPV and secured with a bond.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'A reserve is the economic part of the resource. Inferred resource never counts, and a lower price shrinks reserves.',
      'Dilution adds waste and lowers grade. Revenue per tonne is grade times recovery times price.',
      'NPV discounts each year’s cash at a rate r. A higher rate lowers the NPV.',
      'Reclamation starts in the plan: save topsoil, shape slopes, cap waste, manage water, replant, and set money aside.',
    ],
    words: [
      { term: 'reserve', means: 'the part of a resource that can be mined at a profit under current conditions' },
      { term: 'dilution', means: 'waste that gets mined along with the ore, lowering its grade' },
      { term: 'capital cost', means: 'money spent up front to build the mine and buy equipment' },
      { term: 'operating cost', means: 'money spent per tonne to mine and process the ore' },
      { term: 'net present value', means: 'future cash flows discounted to today, minus the cost' },
      { term: 'acid rock drainage', means: 'acidic water formed when sulfide rock meets air and water' },
      { term: 'reclamation', means: 'reshaping and replanting mined land so it is safe and useful again' },
    ],
    homework: {
      deed: 'Read the reclamation section of a real mine’s closure plan',
      how: 'Search for the closure or reclamation plan of a real mine near you (state mining or environment agency sites often list them), or the reclamation section of a public technical report. Read it for twenty minutes. Write down three things: how much money is set aside, what land use is planned afterward, and one risk, such as water, that the plan watches for.',
    },
  },

  // ═════════════════════════════════════════════ Unit 2 · Practice (5–8)

  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'mine303-5',
    title: 'Pit or underground: cost per tonne of ore',
    minutes: 13,
    goals: [
      'Work out a pit’s cost per tonne of ore with the waste counted',
      'Turn bank cubic meters into tonnes before you take a stripping ratio',
      'Use the incremental stripping ratio to decide where a pit stops',
    ],
    steps: [
      {
        say: 'Unit 2 is practice. In lesson 1 you met the stripping ratio. Today you use it the way a planner does: to price a tonne of ore and pick a method.',
        board: {
          title: 'MINE 303 · Lesson 5: Pit or underground?',
          lines: [
            'Cost per tonne of ore, with the waste counted',
            'Tonnes, not volumes: bank cubic meters and density',
            'Overall and incremental stripping ratio',
            'The pit limit, and when to go underground',
          ],
        },
      },
      {
        say: 'Here is the worked example. In a pit, every tonne of ore carries its share of waste. You add that waste cost to the ore’s own cost.',
        board: {
          title: 'Cost per tonne of ore (pit)',
          lines: [
            'Mine the ore: $2.50/t',
            'Process it: $12.00/t',
            'Waste: SR 4 × $2.20 per tonne of waste = $8.80',
            'Total: 2.50 + 12.00 + 8.80 = $23.30 per tonne of ore',
          ],
        },
      },
      { say: 'The third line is the trap. Waste cost is quoted per tonne of waste. Multiply it by the stripping ratio to put it per tonne of ore.' },
      { say: 'Now you do one. Write the same three lines on paper, each with its unit, and only then add them up.' },
      {
        solve: {
          title: 'Pit cost per tonne of ore',
          prompt: 'A pit mines ore at $3.00 a tonne and processes it at $15.00 a tonne. The stripping ratio is 5, and waste costs $2.40 a tonne to mine. What does one tonne of ore cost, waste included?',
          answer: 30,
          unit: 'dollars per tonne',
          hints: [
            'Waste per tonne of ore = stripping ratio × waste cost = 5 × $2.40.',
            'That is $12.00. Add the ore mining and the processing: 3 + 15 + 12.',
          ],
          solution: 'Waste share = 5 × $2.40 = $12.00 per tonne of ore. Total = $3.00 + $15.00 + $12.00 = $30.00 per tonne of ore.',
          after: 'Thirty dollars, and $12 of it is waste you will never sell.',
        },
      },
      {
        say: 'The second trap is units. Surveyors measure rock in place as volume, in bank cubic meters. A stripping ratio is usually in tonnes, so convert.',
        board: {
          title: 'Tonnes, not volumes',
          lines: [
            'bcm = bank cubic meter: rock as it lies, before blasting',
            'Tonnes = bcm × density (tonnes per bcm)',
            'Waste 10 M bcm × 2.4 t/bcm = 24 Mt',
            'Ore 3 M bcm × 2.8 t/bcm = 8.4 Mt',
            'SR = 24 ÷ 8.4 = 2.86 t/t, not 10 ÷ 3 = 3.33',
          ],
        },
      },
      { say: 'Ore is often denser than waste, so the two ratios differ. Always write the unit beside a stripping ratio: t/t or bcm/bcm.' },
      {
        check: {
          ask: 'A plan has 15 M bcm of waste at 2.5 t/bcm and 4 M bcm of ore at 3.0 t/bcm. What is the stripping ratio in tonnes?',
          replies: ['3.75', '3.13', '2.50', '0.32'],
          right: 1,
          why: 'Waste = 15 × 2.5 = 37.5 Mt. Ore = 4 × 3.0 = 12 Mt. SR = 37.5 ÷ 12 = 3.13. Dividing the volumes gives 3.75, which mixes volume up with weight.',
        },
      },
      {
        solve: {
          title: 'Stripping ratio from a survey',
          prompt: 'A pushback holds 12 million bcm of waste at 2.5 t/bcm and 2 million bcm of ore at 3.0 t/bcm. What is its stripping ratio, in tonnes of waste per tonne of ore?',
          answer: 5,
          hints: [
            'Turn both into tonnes first: waste = 12 × 2.5, ore = 2 × 3.0.',
            'That is 30 Mt of waste and 6 Mt of ore. Divide waste by ore.',
          ],
          solution: 'Waste = 12 M bcm × 2.5 = 30 Mt. Ore = 2 M bcm × 3.0 = 6 Mt. SR = 30 ÷ 6 = 5 t/t. In volumes it would have looked like 6, which overstates it.',
          after: 'Five to one, in tonnes. Write the unit and nobody can misread it.',
        },
      },
      {
        say: 'The third trap is which ratio you mean. The overall ratio is for the whole pit. The incremental ratio is for the next pushback alone.',
        board: {
          title: 'Overall and incremental SR',
          lines: [
            'Overall SR: all waste ÷ all ore in the final pit',
            'Incremental SR: waste ÷ ore of the next pushback only',
            'Pushbacks cost more as the pit deepens',
            'Stop the pit where the incremental SR passes break-even',
          ],
        },
      },
      { say: 'Compare the next pushback with break-even, not the average. A pit with a fine average can still have a last pushback that loses money.' },
      {
        check: {
          ask: 'Break-even SR is 8. The pit’s overall SR is 5, but the last pushback has an incremental SR of 11. What do you do with that pushback?',
          replies: ['Mine it, because the overall SR is under 8', 'Average it in with the first pushback', 'Lower the break-even to 5', 'Leave it out and study that ore as an underground option'],
          right: 3,
          why: 'That pushback costs more in waste than its ore earns. Cut it from the pit. The ore below may still pay underground, where you skip the waste.',
        },
      },
      {
        say: 'Compare methods the same way, per tonne of ore. Underground skips most waste but costs more to mine each tonne, and its dilution is often higher.',
        board: {
          title: 'Pit or underground, per tonne of ore',
          lines: [
            'Pit: ore mining + processing + SR × waste cost',
            'Underground: ore mining + processing, little waste',
            'Compare at the grade each one really delivers',
            'The cheaper one per tonne of metal wins',
          ],
        },
      },
      { say: 'Say the ore under the pit costs $30 a tonne by pit and $42 by stoping. The pit wins for now. Deepen it and the pit cost climbs past $42.' },
      { say: 'Check your own work three ways: a unit on every line, a ratio that is waste over ore, and a rough guess before you trust the calculator.' },
      {
        note: {
          prompt: 'Write today’s three traps in your own words, and one way to catch each.',
          example: 'Waste cost not multiplied by SR: check the units. Volumes, not tonnes: write t/t. Average, not incremental: look at the next pushback.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time, the same habit for air: the numbers a ventilation engineer runs before the first diesel goes underground.' },
    ],
    recap: [
      'A pit’s cost per tonne of ore = ore mining + processing + SR × waste cost.',
      'Convert bank cubic meters to tonnes with density before you take a ratio, and write its unit.',
      'The incremental SR of the next pushback, not the overall SR, decides where a pit stops.',
      'Compare pit and underground per tonne of ore, at the grade each really delivers.',
    ],
    words: [
      { term: 'bank cubic meter (bcm)', means: 'a cubic meter of rock as it lies in the ground, before it is blasted' },
      { term: 'density', means: 'tonnes of rock in one bank cubic meter' },
      { term: 'overall stripping ratio', means: 'all the waste divided by all the ore in the final pit' },
      { term: 'incremental stripping ratio', means: 'the waste divided by the ore of one more pushback' },
      { term: 'pit limit', means: 'the final outline of a pit, where mining deeper would stop paying' },
    ],
    homework: {
      deed: 'Build a pit-or-underground cost sheet and test it on three cases',
      how: '1. In a free spreadsheet (Google Sheets or LibreOffice Calc), make columns for ore mining cost, processing cost, waste cost, stripping ratio and cost per tonne of ore.\n2. Use $3, $15 and $2.40 a tonne, and add a row for an underground option at $45 a tonne with no waste.\n3. Try stripping ratios of 2, 6 and 12. Check one row by hand.\n4. Write one sentence on the stripping ratio where the pit stops being cheaper, and save the file.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'mine303-6',
    title: 'Air for a fleet, and what a change costs',
    minutes: 13,
    goals: [
      'Size the air a heading needs from the diesel power in it',
      'Use the square law to find the new pressure and power when air changes',
      'Allow for leakage before you size a fan',
    ],
    steps: [
      {
        say: 'In lesson 2 you found airflow and fan power. Today you size the air for a real fleet and check what happens when the plan changes.',
        board: {
          title: 'MINE 303 · Lesson 6: Air by the numbers',
          lines: [
            'How much air the diesels need',
            'Pressure and the square law: p = R × Q²',
            'Splits: series and parallel airways',
            'Leakage: the air that never reaches the face',
          ],
        },
      },
      {
        say: 'Underground, diesel exhaust usually sets the air you need. Each engine needs fresh air in proportion to its power.',
        board: {
          title: 'Air for diesels',
          lines: [
            'A common design figure: about 0.06 m³/s per kW',
            'In the U.S., MSHA lists a ventilation rate per approved engine',
            'LHD 250 kW + truck 400 kW + utility 100 kW = 750 kW',
            '750 × 0.06 = 45 m³/s for that heading',
            'Check the rule where you work; it may differ',
          ],
        },
      },
      { say: 'Count every machine that will run in that airway at once, not just the biggest. Then allow for people, heat and the air that leaks away.' },
      {
        solve: {
          title: 'Air for a heading',
          prompt: 'Two LHDs of 220 kW each and one truck of 360 kW work in the same heading at once. Using 0.06 m³/s per kW, how much air must reach that heading?',
          answer: 48,
          tolerance: 0.5,
          unit: 'm³/s',
          hints: [
            'Add the power first: 220 + 220 + 360.',
            'That is 800 kW. Multiply by 0.06.',
          ],
          solution: 'Total diesel power = 220 + 220 + 360 = 800 kW. Air = 800 × 0.06 = 48 m³/s at the heading.',
          after: 'Forty-eight. Keep that number; you will meet this heading again in lesson 9.',
        },
      },
      { say: 'Forty-eight cubic meters a second must reach the face itself. The fan has to move more than that, as you will see in a minute.' },
      {
        say: 'Now the pressure. An airway’s resistance, R, is fixed by its size, length and roughness. Pressure rises with the square of the airflow.',
        board: {
          title: 'The square law',
          lines: [
            'p = R × Q²   (Atkinson’s law)',
            'Now: 1.2 kPa at 40 m³/s → R = 1.2 ÷ 40² = 0.00075',
            'Need 50 m³/s: p = 0.00075 × 50² = 1.875 kPa',
            'Air power = 1.875 × 50 = 93.8 kW (was 48 kW)',
            'A quarter more air, nearly double the power',
          ],
        },
      },
      { say: 'A shortcut: you do not need R. New pressure = old pressure × (new Q ÷ old Q)². Air power goes with the cube of that ratio.' },
      {
        solve: {
          title: 'Pressure for more air',
          prompt: 'A fan delivers 30 m³/s at 1.5 kPa. The new plan needs 45 m³/s through the same airways. What pressure must the fan now deliver?',
          answer: 3.375,
          tolerance: 0.02,
          unit: 'kPa',
          hints: [
            'The flow ratio is 45 ÷ 30 = 1.5.',
            'Pressure goes with the ratio squared: 1.5 × 1.5².',
          ],
          solution: 'Ratio = 45 ÷ 30 = 1.5. New pressure = 1.5 kPa × 1.5² = 1.5 × 2.25 = 3.375 kPa.',
          after: 'Half again the air, more than double the pressure.',
        },
      },
      { say: 'Write the ratio first, then square it or cube it. It is the fastest way to see whether a plan change is cheap or costly.' },
      {
        check: {
          ask: 'Airflow rises 50 percent in the same airways. About how much does the fan’s air power rise?',
          replies: ['By 50 percent', 'To 2.25 times', 'To about 3.4 times', 'It does not change'],
          right: 2,
          why: 'Power is pressure times flow, so it goes with the cube of the ratio: 1.5³ = 3.375. 2.25 is the pressure alone.',
        },
      },
      {
        say: 'Airways join in two ways. In series, air passes through one and then the next, and the resistances add. In parallel, the air splits.',
        board: {
          title: 'Series and parallel',
          lines: [
            'Series: R total = R1 + R2 (the same air through both)',
            'Parallel: the air splits; more goes the easier way',
            'Two equal airways side by side: R total = R ÷ 4',
            'A regulator adds resistance to push air elsewhere',
          ],
        },
      },
      { say: 'That is why a second drift beside the first cuts fan pressure so much. Twin entries are common for exactly this reason.' },
      {
        lab: {
          title: 'Splits and leaks in the model mine',
          at: 0,
          intro: 'Come to the demonstration table. I rebuilt the model with two parallel splits, east and west, and a sliding regulator in the west one.',
          steps: [
            {
              do: 'Release smoke with the regulator open',
              see: 'The smoke divides at the junction. Most of it runs down the short, wide west split. Only a thin stream goes down the long, narrow east split.',
            },
            {
              do: 'Slide the west regulator half shut',
              ask: 'Where does the air go now?',
              replies: ['More to the east split, less to the west', 'More to the west split', 'Nowhere; the fan stalls'],
              right: 0,
              why: 'A regulator adds resistance to its own split, so air shifts to the other one. You put it in the split that has more air than it needs.',
            },
            {
              do: 'Hold the vane anemometer at each face',
              see: 'The two faces together get clearly less air than the fan is moving. Smoke near the shaft is slipping through a cracked door straight into the return.',
            },
            {
              do: 'Work out the leakage',
              ask: 'The fan moves 60 m³/s. The faces get 21 and 24 m³/s. How much leaks?',
              replies: ['15 m³/s, a quarter of the fan’s air', '45 m³/s', 'None'],
              right: 0,
              why: '60 − (21 + 24) = 15 m³/s, or 25 percent. Real mines often lose that much or more through doors and stoppings.',
            },
          ],
          record: 'In your own words: why does the regulator go in the split with spare air, not the one that is short?',
          after: 'Splits, regulators and leaks. That is most of a ventilation engineer’s week.',
        },
      },
      { say: 'The big mistake is to size the fan for the faces alone. Leaks through doors, stoppings and old workings can take a quarter of the air or more.' },
      {
        check: {
          ask: 'Your faces need 45 m³/s in total, and you expect 25 percent of the fan’s air to leak. How much must the fan move?',
          replies: ['56 m³/s', '45 m³/s', '34 m³/s', '60 m³/s'],
          right: 3,
          why: 'If a quarter leaks, the faces get three quarters. 45 ÷ 0.75 = 60 m³/s. Adding 25 percent of 45 gives 56, which falls short.',
        },
      },
      { say: 'Check yourself: a unit on every line, the square for pressure and the cube for power, and leakage added before you pick the fan.' },
      {
        explain: {
          ask: 'In your own words: why does a little more airflow cost so much more fan power?',
          look: ['square', 'pressure', 'cube', 'power', 'resistance'],
          model: 'Pressure rises with the square of the airflow, and power is pressure times flow, so power rises with the cube. Ask for 50 percent more air and the fan needs over three times the power.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time, haulage again, with a fleet and a blast pattern you build yourself from the ground up.' },
    ],
    recap: [
      'Size diesel air from the power running at once, often about 0.06 m³/s per kW. Check the rule where you work.',
      'Pressure goes with the square of the airflow ratio, and power with the cube.',
      'Resistances in series add. Parallel airways split the air and cut the total resistance.',
      'Size the fan for the faces plus leakage: needed air ÷ the share that arrives.',
    ],
    words: [
      { term: 'resistance', means: 'how hard an airway is to push air through, set by its size, length and roughness' },
      { term: 'square law', means: 'the rule that fan pressure rises with the square of the airflow (p = R × Q²)' },
      { term: 'split', means: 'one of two or more branches that the air divides into' },
      { term: 'regulator', means: 'an adjustable opening that adds resistance to a split to send air elsewhere' },
      { term: 'leakage', means: 'air that slips from intake to return without reaching the workings' },
      { term: 'stopping', means: 'a wall built across an airway to keep intake and return air apart' },
    ],
    homework: {
      deed: 'Size the air and the fan for a made-up heading in a spreadsheet',
      how: '1. In a spreadsheet, list a made-up fleet for one heading: two loaders of 200 kW and a truck of 300 kW.\n2. Work out the air at 0.06 m³/s per kW, then the fan air if 25 percent leaks.\n3. Your fan gives 1.2 kPa at 40 m³/s now. Use the square law to find the new pressure and air power at the new flow.\n4. Check one line by hand, and write two sentences on what the change would cost. Save the file.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'mine303-7',
    title: 'Fleet and blast numbers you can check',
    minutes: 13,
    goals: [
      'Build a truck cycle time from haul distances and speeds',
      'Turn running trucks into an owned fleet and check the match factor',
      'Work out the tonnes a blast hole and a blast pattern break',
    ],
    steps: [
      {
        say: 'In lesson 3 you were handed a cycle time. Today you build one from the haul road, size the fleet, and check the blast that feeds it.',
        board: {
          title: 'MINE 303 · Lesson 7: Fleet and blast',
          lines: [
            'Cycle time from distance and speed',
            'Running trucks and owned trucks',
            'Match factor: shovel and trucks in balance',
            'Tonnes per blast hole',
          ],
        },
      },
      {
        say: 'Travel time is distance over speed. A loaded truck climbing a ramp is slow. Empty and downhill it is faster, but speed limits still hold.',
        board: {
          title: 'Cycle time from the road',
          lines: [
            'Haul 3.0 km loaded at 15 km/h = 12 min',
            'Return 3.0 km empty at 30 km/h = 6 min',
            'Load 3 + dump 1 + spot and queue 1 = 5 min',
            'Cycle = 12 + 6 + 5 = 23 min',
            'Minutes = km ÷ km/h × 60',
          ],
        },
      },
      { say: 'The usual slip is forgetting the 60. Three kilometers at 15 km/h is 0.2 hours, which is 12 minutes, not 0.2 minutes.' },
      {
        solve: {
          title: 'Cycle time from the haul road',
          prompt: 'Loading takes 3.5 minutes and dumping 1.5 minutes. The haul is 4 km loaded at 16 km/h, and the return is 4 km empty at 32 km/h. What is the cycle time, in minutes?',
          answer: 27.5,
          tolerance: 0.1,
          unit: 'minutes',
          hints: [
            'Haul: 4 ÷ 16 = 0.25 h = 15 min. Return: 4 ÷ 32 = 0.125 h.',
            'Return is 7.5 min. Add 3.5 + 15 + 1.5 + 7.5.',
          ],
          solution: 'Haul = 4 ÷ 16 × 60 = 15 min. Return = 4 ÷ 32 × 60 = 7.5 min. Cycle = 3.5 + 15 + 1.5 + 7.5 = 27.5 minutes.',
          after: 'The loaded climb is more than half the cycle. That is where a shorter ramp pays.',
        },
      },
      { say: 'Twenty-seven and a half minutes. If the dump moved closer or the ramp got shorter, every truck in the fleet would gain.' },
      {
        say: 'Then running trucks become owned trucks. If only 80 to 85 percent are fit to work at a time, you must own more than you run.',
        board: {
          title: 'Owned fleet',
          lines: [
            'Owned = running ÷ availability, rounded up',
            '16 running at 85% → 16 ÷ 0.85 = 18.8 → 19 owned',
            'Spares cover breakdowns and planned service',
            'Too few: missed tonnes. Too many: idle capital',
          ],
        },
      },
      {
        solve: {
          title: 'How many trucks to own?',
          prompt: 'A plan needs 22 trucks running. Availability is 80 percent. How many trucks must the mine own? Round up to a whole truck.',
          answer: 28,
          unit: 'trucks',
          hints: [
            'Owned = running ÷ availability = 22 ÷ 0.80.',
            'That is 27.5. You cannot own half a truck.',
          ],
          solution: 'Owned = 22 ÷ 0.80 = 27.5, rounded up to 28 trucks.',
          after: 'Twenty-eight to run twenty-two. The spares are what let a plan survive a bad week.',
        },
      },
      { say: 'Six spares for 22 running is not waste. Trucks need tires, rebuilds and planned service, and the plan has to hold through all of it.' },
      {
        say: 'Now balance the shovel and the trucks. The match factor compares how fast the shovel loads with how fast the trucks come back.',
        board: {
          title: 'Match factor (MF)',
          lines: [
            'MF = trucks × load time ÷ (shovels × truck cycle)',
            '6 trucks × 4 min ÷ (1 × 24 min) = 1.0: balanced',
            'Below 1: the shovel waits for trucks',
            'Above 1: trucks queue at the shovel',
          ],
        },
      },
      {
        check: {
          ask: 'One shovel loads a truck in 3 minutes. Five trucks run a 25-minute cycle. What is the match factor, and who waits?',
          replies: ['0.6; the shovel waits', '1.7; the trucks queue', '1.0; nobody waits', '0.6; the trucks queue'],
          right: 0,
          why: 'MF = 5 × 3 ÷ (1 × 25) = 0.6. Under 1, the trucks cannot keep the shovel busy, so the shovel waits between loads.',
        },
      },
      { say: 'Nobody waiting is the goal. Many pits run a touch over 1, so the shovel, the costlier machine to leave idle, rarely stands still.' },
      {
        say: 'Trucks can only haul what the blast breaks. Each hole breaks a block of rock: burden times spacing times bench height.',
        board: {
          title: 'Tonnes per blast hole',
          lines: [
            'Burden: distance to the free face, or to the next row',
            'Spacing: distance between holes in a row',
            'Volume = 6 m × 7 m × 12 m = 504 bcm',
            'Tonnes = 504 × 2.7 t/bcm = 1,361 t per hole',
          ],
        },
      },
      {
        lab: {
          title: 'Check a blast pattern on the drill model',
          at: 2,
          intro: 'Come over to the drill model. Wendell has pegged out a small bench pattern. You check it before a single hole is drilled.',
          steps: [
            {
              do: 'Read the pattern',
              see: 'Three rows of eight holes. Burden 5 m, spacing 6 m, bench 10 m high. The rock is granite at 2.7 tonnes per bank cubic meter.',
            },
            {
              do: 'Work out the tonnes per hole',
              ask: 'How many tonnes does one hole break?',
              replies: ['300 t', '810 t', '2,700 t'],
              right: 1,
              why: 'Volume = 5 × 6 × 10 = 300 bcm. Tonnes = 300 × 2.7 = 810 t. 300 is the volume, not the weight.',
            },
            {
              do: 'Work out the whole blast',
              ask: 'How many tonnes does the whole pattern break?',
              replies: ['19,440 t', '6,480 t', '7,200 t'],
              right: 0,
              why: 'Three rows of eight is 24 holes. 24 × 810 = 19,440 tonnes.',
            },
            {
              do: 'Compare it with the fleet',
              see: 'At 300 t an hour per truck and 14 trucks, the fleet moves 4,200 t an hour. This blast feeds it for a little over four and a half hours.',
            },
          ],
          record: 'In your own words: why must the blast plan and the haul plan be made together?',
          after: 'Drill-and-blast engineers run this sum on every pattern. Only trained, certified blasters load and fire the holes.',
        },
      },
      { say: 'Blasting is done only by trained, certified blasters under strict rules. Your part as an engineer is the design and the numbers, checked twice.' },
      {
        check: {
          ask: 'The haul road gets 1 km longer as the pit deepens. What happens to the fleet you need?',
          replies: ['It stays the same', 'You need fewer trucks', 'The cycle rises, so you need more trucks for the same tonnes', 'Only the shovel changes'],
          right: 2,
          why: 'A longer haul adds minutes to every cycle. Each truck makes fewer trips an hour, so you need more trucks to move the same tonnes.',
        },
      },
      { say: 'Check yourself: minutes, not hours, in every cycle; trucks rounded up; and the blast tonnes set against what the fleet moves in a shift.' },
      {
        note: {
          prompt: 'Write the steps from haul road to owned fleet, in order, as you would set them out on a worksheet.',
          example: 'Travel times from distance and speed, plus load and dump, give the cycle. Trips an hour × payload gives tonnes an hour. Target ÷ that = running. Running ÷ availability = owned.',
        },
      },
      { pause: PAUSE },
      { say: 'Next lesson, the money: cutoff grade, cash flow, and NPV the way you will really build it, in a spreadsheet.' },
    ],
    recap: [
      'Travel minutes = km ÷ km/h × 60. Add load, dump and queue to get the cycle.',
      'Owned trucks = running ÷ availability, rounded up.',
      'Match factor = trucks × load time ÷ (shovels × cycle). Under 1 the shovel waits; over 1 the trucks queue.',
      'Tonnes per hole = burden × spacing × bench height × density.',
    ],
    words: [
      { term: 'match factor', means: 'a number that compares shovel loading speed with truck return speed; 1 is balanced' },
      { term: 'burden', means: 'the distance from a row of blast holes to the free face or the next row' },
      { term: 'spacing', means: 'the distance between blast holes in the same row' },
      { term: 'blast pattern', means: 'the layout of holes, their burden, spacing and depth, for one blast' },
      { term: 'owned fleet', means: 'all the trucks a mine has, including the ones in the shop' },
    ],
    homework: {
      deed: 'Build a haul fleet sheet from a road length and check it by hand',
      how: '1. In a spreadsheet, put the inputs at the top: haul distance, loaded and empty speeds, load and dump times, payload, working minutes per hour, target tonnes per hour and availability.\n2. Compute the cycle, trips per hour, tonnes per truck-hour, trucks running and trucks owned.\n3. Add one more kilometer of haul and note how many trucks it adds.\n4. Check one case on paper and write the answer beside the sheet. Save it.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'mine303-8',
    title: 'Cutoff grade, cash flow and NPV in a spreadsheet',
    minutes: 13,
    goals: [
      'Work out a break-even cutoff grade from cost, price and recovery',
      'Find a year’s cash flow from tonnes, revenue and cost',
      'Build an NPV in a spreadsheet without the year-0 mistake',
    ],
    steps: [
      {
        say: 'In lesson 4 you met revenue per tonne and NPV. Today you turn them into the numbers a planner reruns every time the price or costs move.',
        board: {
          title: 'MINE 303 · Lesson 8: The money, done right',
          lines: [
            'Break-even cutoff grade from cost and price',
            'A year’s cash flow',
            'NPV in a spreadsheet, and its trap',
            'What moves when the price moves',
          ],
        },
      },
      {
        say: 'Start with cutoff. A block is worth sending to the plant if the metal it yields pays for processing it. Solve that for the grade.',
        board: {
          title: 'Break-even cutoff grade',
          lines: [
            'Cutoff = cost per tonne ÷ (price × recovery)',
            'Process + overhead $18/t; copper $9/kg; recovery 90%',
            '18 ÷ (9 × 0.90) = 2.22 kg of copper per tonne',
            '1% = 10 kg per tonne, so 2.22 kg/t = 0.222% Cu',
          ],
        },
      },
      { say: 'In a pit, leave the mining cost out when the rock must be moved anyway. Then cutoff only decides where the truck goes: plant or dump.' },
      {
        solve: {
          title: 'A cutoff grade of your own',
          prompt: 'Processing and overhead cost $20 per tonne of ore. Copper sells for $10 per kg, and the plant recovers 80 percent. What is the break-even cutoff grade, in percent copper? (1 percent = 10 kg per tonne.)',
          answer: 0.25,
          tolerance: 0.005,
          unit: '% Cu',
          hints: [
            'Cutoff in kg per tonne = 20 ÷ (10 × 0.80).',
            'That is 2.5 kg per tonne. Divide by 10 to get percent.',
          ],
          solution: 'Cutoff = $20 ÷ ($10 × 0.80) = 20 ÷ 8 = 2.5 kg of copper per tonne. At 10 kg per percent, that is 0.25 percent copper.',
          after: 'A quarter of a percent. Below it, a block costs more to process than it earns.',
        },
      },
      {
        check: {
          ask: 'The copper price rises and costs stay the same. What happens to the cutoff grade?',
          replies: ['It rises', 'It falls, so more blocks become ore', 'It stays the same', 'It doubles'],
          right: 1,
          why: 'Price is on the bottom of the cutoff formula. A higher price makes the cutoff lower, so blocks that were waste now pay to process.',
        },
      },
      { say: 'Write the cutoff in the unit the block model uses. If the model is in percent and your answer is in kg per tonne, divide by 10 first.' },
      {
        say: 'Next, cash flow for a year. It is tonnes times margin, minus any capital spent that year. Keep every amount in the same units.',
        board: {
          title: 'A year’s cash flow',
          lines: [
            'Ore: 2 Mt a year',
            'Revenue $40/t, all-in operating cost $28/t',
            'Margin $12/t × 2 Mt = $24 M',
            'A year with $50 M of new trucks: 24 − 50 = −$26 M',
          ],
        },
      },
      {
        solve: {
          title: 'A year of cash flow',
          prompt: 'A mine processes 3 million tonnes of ore a year. Revenue is $45 a tonne and operating cost is $33 a tonne. No capital is spent this year. What is the year’s cash flow, in millions of dollars?',
          answer: 36,
          unit: 'million dollars',
          hints: [
            'Margin per tonne = 45 − 33.',
            'That is $12 a tonne. Multiply by 3 million tonnes.',
          ],
          solution: 'Margin = $45 − $33 = $12 per tonne. Cash flow = $12 × 3 Mt = $36 million.',
          after: 'Thirty-six million a year. Next, spread that over the mine’s life and discount it.',
        },
      },
      { say: 'Most of a mine model is that one line, year after year, with capital taken off in the years it is spent.' },
      {
        say: 'Now the spreadsheet trap. In Excel and Google Sheets, NPV treats the first value as the end of year 1, not today.',
        board: {
          title: 'NPV in a spreadsheet',
          lines: [
            'B1 = year 0 (−60); B2:B3 = years 1 and 2 (40, 40)',
            'Wrong: =NPV(8%, B1:B3) → 10.49',
            'Right: =B1 + NPV(8%, B2:B3) → 11.33',
            'Dated cash flows: =XNPV(rate, values, dates)',
          ],
        },
      },
      { say: 'The wrong form discounts today’s spending by a year, so the answer is off. Check it against the hand sum from lesson 4: 11.33.' },
      {
        check: {
          ask: 'A colleague’s sheet has =NPV(10%, B1:B11), and B1 is the year-0 capital. What do you tell them?',
          replies: ['That is correct', 'Use 0 percent instead', 'Take B1 out: =B1 + NPV(10%, B2:B11)', 'Put B1 last'],
          right: 2,
          why: 'The NPV function treats its first value as a year away. Year-0 cash is already in today’s dollars, so it goes outside the function, added as it is.',
        },
      },
      {
        lab: {
          title: 'Repricing the block model',
          at: 1,
          intro: 'Come over to the core samples. Luz has the block slice from lesson 3 laid out again. The copper price has just dropped.',
          steps: [
            {
              do: 'Read the old cutoff',
              see: 'The tag on the bench reads: cutoff 0.40 percent copper. The ore blocks are 0.95, 0.45, 1.60 and 0.55 percent.',
            },
            {
              do: 'Work out the new cutoff',
              ask: 'The price falls 20 percent; costs and recovery hold. What is the new cutoff?',
              replies: ['0.32 percent', '0.48 percent', '0.50 percent'],
              right: 2,
              why: 'Price is now 0.8 of before, so cutoff = 0.40 ÷ 0.8 = 0.50 percent. Multiplying by 1.2 gives 0.48, a common slip.',
            },
            {
              do: 'Re-mark the ore blocks',
              ask: 'At 0.50 percent, how many of the four ore blocks are still ore?',
              replies: ['Four', 'Three', 'Two'],
              right: 1,
              why: 'The 0.95, 1.60 and 0.55 blocks still pass. The 0.45 block drops to waste.',
            },
            {
              do: 'Look at the pit shape',
              see: 'With the 0.45 block now waste, the bottom bench carries more stripping for less ore. Luz points out that the pit limit may pull in too.',
            },
          ],
          record: 'In your own words: why do reserves shrink when the price falls?',
          after: 'Price, cutoff and reserves move together. Planners rerun all three when the market moves.',
        },
      },
      { say: 'Most studies show a sensitivity: the NPV at prices 10 or 20 percent above and below the base case. You will build one in your project.' },
      { say: 'Price swings are often the biggest risk a mine faces, bigger than most cost errors. That is why careful readers turn to the sensitivity early.' },
      { say: 'Check your work three ways: a unit on every line, year 0 outside the NPV function, and a rough guess that agrees with the answer.' },
      {
        explain: {
          ask: 'In your own words: why does the spreadsheet NPV function go wrong if year 0 is inside its range?',
          look: ['year 0', 'discount', 'first', 'outside', 'today'],
          model: 'The function treats its first value as coming a year from now and discounts it. Year-0 spending happens today, so it should not be discounted. Leave it out of the range and add it on its own.',
        },
      },
      { pause: PAUSE },
      { say: 'That ends Practice. Next unit is On the Job: the same numbers, used by people paid to run a mine, starting with the first hour of a shift.' },
    ],
    recap: [
      'Break-even cutoff = cost per tonne ÷ (price × recovery). A higher price lowers it.',
      'A year’s cash flow = tonnes × (revenue − cost per tonne) − capital spent that year.',
      'In a spreadsheet, NPV = year-0 cash + NPV(rate, years 1 onward). Never put year 0 inside.',
      'When the price falls, the cutoff rises and reserves shrink.',
    ],
    words: [
      { term: 'break-even cutoff grade', means: 'the grade at which the metal in a tonne just pays for processing it' },
      { term: 'cash flow', means: 'the money in minus the money out in one period' },
      { term: 'base case', means: 'the main set of prices and costs a study is run at' },
      { term: 'sensitivity', means: 'how much a result changes when one input is moved up or down' },
    ],
    homework: {
      deed: 'Build a five-year mine cash flow and NPV sheet, done the right way',
      how: '1. In a spreadsheet, put year 0 to year 5 across a row. Year 0 is −$150 million of capital.\n2. For years 1–5, use 3 Mt a year at $45 revenue and $33 cost per tonne.\n3. With year 0 in B2 and years 1–5 in C2:G2, compute the NPV at 8 percent two ways: =B2 + NPV(8%, C2:G2), and the wrong way, =NPV(8%, B2:G2). Note the difference.\n4. Add a row with the price 20 percent lower and find the new NPV. Write one sentence on what you found and save the file.',
    },
  },

  // ═════════════════════════════════════════════ Unit 3 · On the Job (9–12)

  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'mine303-9',
    title: 'On the job: the exam before the shift',
    minutes: 14,
    goals: [
      'Walk a workplace exam in order and write a proper record of it',
      'Check a heading’s air against the plan and act on a shortfall',
      'Hand off what you found to the shift boss in plain words',
    ],
    steps: [
      {
        say: 'Unit 3 is the job itself. Today you are a junior engineer at an underground metal mine in the U.S., walking out with the shift boss at 6 a.m.',
        board: {
          title: 'MINE 303 · Lesson 9: Before the shift',
          lines: [
            'The case: day shift at an underground mine',
            'The workplace exam, and its record',
            'A ventilation check at the heading',
            'Telling the shift boss',
          ],
        },
      },
      {
        say: 'Before anyone works, a competent person examines each working place for hazards. In U.S. metal and nonmetal mines, that is every shift.',
        board: {
          title: 'Workplace exam (U.S. metal and nonmetal)',
          lines: [
            'Who: a competent person named by the operator',
            'When: each working place, each shift, before work',
            'What: ground, air, equipment, roads, power, fire',
            'Record: date, examiner, places, hazards, fixes',
            'Rule: 30 CFR 56.18002 (surface), 57.18002 (underground)',
          ],
        },
      },
      { say: 'An exam catches what changed since the last shift: a blast, a rockfall, a broken fan. A place that was safe yesterday may not be today.' },
      { say: 'Coal mines run on a different rule set: a pre-shift exam within three hours before each shift, with methane measured. Check your mine’s rules.' },
      { say: 'Ground comes first. You look at the back and the ribs and sound them with a scaling bar. Solid rock rings. Loose rock sounds drummy.' },
      {
        lab: {
          title: 'A morning exam in the model mine',
          at: 0,
          intro: 'Come to the demonstration table. The model mine is set up for a morning exam. Walk it in order, the way the shift boss would.',
          steps: [
            {
              do: 'Sound the back in the heading',
              see: 'You tap the model’s back with the little scaling bar. Near the face one slab sounds hollow, and a thin crack runs along its edge.',
            },
            {
              do: 'Decide about the loose slab',
              ask: 'What happens before anyone works under it?',
              replies: ['Note it and let work go on', 'Bar it down from a safe spot or support it; keep people out until then', 'Leave it for the next shift'],
              right: 1,
              why: 'Loose ground is the hazard. It is scaled down or supported first, and the area is kept clear and marked until then. Then it goes in the record.',
            },
            {
              do: 'Read the gas monitor at the face',
              see: 'Oxygen 20.9 percent, carbon monoxide 4 ppm, nitrogen dioxide 0.2 ppm. All within limits after last night’s blast was cleared.',
            },
            {
              do: 'Check the auxiliary fan and duct',
              ask: 'The duct ends 30 m back from the face, and it is torn. What do you do?',
              replies: ['Have it repaired and extended before work at the face', 'Leave it; the main fan is running', 'Open a door to the return'],
              right: 0,
              why: 'Without the duct, the face gets little fresh air and the fumes hang there. It is fixed before the face is worked, and the fix goes in the record.',
            },
            {
              do: 'Write the record',
              see: 'You write the date, your name, the heading, the loose slab and the torn duct, what was done about each and when. The shift boss checks the fixes.',
            },
          ],
          record: 'In your own words: why is a hazard written down even after it has been fixed?',
          after: 'That is a real workplace exam. It takes minutes, and it is a big reason most shifts end with everyone home.',
        },
      },
      {
        say: 'Then the air. Lesson 6 said this heading needs 48 m³/s with all three machines running. You measure what it really gets with a vane anemometer.',
        board: {
          title: 'A ventilation check',
          lines: [
            'Measure the drift: width × height = area',
            'Traverse: sweep the anemometer across the whole opening',
            'Q = average air speed × area',
            'Compare with the plan; report any shortfall',
          ],
        },
      },
      {
        solve: {
          title: 'Air at the heading',
          prompt: 'The drift is 5.0 m wide and 4.5 m high. Your anemometer traverse averages 1.6 m/s. How much air is the heading getting?',
          answer: 36,
          tolerance: 0.3,
          unit: 'm³/s',
          hints: [
            'Area = 5.0 × 4.5.',
            'That is 22.5 m². Multiply by 1.6 m/s.',
          ],
          solution: 'Area = 5.0 × 4.5 = 22.5 m². Q = 1.6 × 22.5 = 36 m³/s.',
          after: 'Thirty-six against a plan of forty-eight.',
        },
      },
      { say: 'Thirty-six of forty-eight is 75 percent of the plan. With all three machines running, the heading would be short of air.' },
      {
        solve: {
          title: 'Diesel the air allows',
          prompt: 'The heading gets 36 m³/s. Your mine designs for 0.06 m³/s per kW of diesel power. How many kW of diesel can run in the heading at once?',
          answer: 600,
          unit: 'kW',
          hints: [
            'Turn the rule around: kW = air ÷ 0.06.',
            '36 ÷ 0.06 = ?',
          ],
          solution: 'Diesel allowed = 36 ÷ 0.06 = 600 kW. One 220 kW LHD and the 360 kW truck make 580 kW, so those two may run; the second LHD waits.',
          after: 'So one loader and the truck run, and the second loader waits for the air.',
        },
      },
      {
        check: {
          ask: 'The heading gets 75 percent of its planned air. What is the right call?',
          replies: ['Run all three machines and watch closely', 'Limit the diesels to what the air allows and report it', 'Open the door to the return', 'Leave it out of the record'],
          right: 1,
          why: 'Run only the diesel power the air can carry, here 600 kW, and report the shortfall so the leak or the fan can be fixed. Then record it.',
        },
      },
      { say: 'Coal has its own gas rules. In U.S. coal mines, at 1.0 percent methane in a working place, power is cut and the ventilation is fixed.' },
      { say: 'At 1.5 percent, everyone leaves except those making it safe. Gas limits are not targets to work up to. They are lines you stay well under.' },
      {
        check: {
          ask: 'In the U.S., what training must a new underground miner get before starting work?',
          replies: ['None, if a supervisor is near', 'A one-page handout', 'At least 40 hours of new-miner training', 'A college degree'],
          right: 2,
          why: 'MSHA’s Part 48 requires at least 40 hours for a new underground miner, 24 for a surface miner, and 8 hours of refresher training every year.',
        },
      },
      {
        say: 'Last, the handoff. Tell the shift boss in plain words: what you found, what was done, what is still open, and who owns it.',
        board: {
          title: 'The handoff',
          lines: [
            'Found: loose slab at the face; duct torn; air 36 of 48',
            'Done: slab barred down; duct repaired',
            'Open: air short; diesels held to 600 kW',
            'Owner: the ventilation crew, by end of shift',
          ],
        },
      },
      { say: 'Never sign for an exam you did not do, or a fix you did not see. The record is a legal document, and miners trust their lives to it.' },
      {
        note: {
          prompt: 'Write the four parts of a good handoff, with an example line for each from today’s case.',
          example: 'Found: loose slab. Done: barred down. Open: air short at 36 of 48. Owner: ventilation crew, by end of shift.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time, the surface: a manager wants more tonnes, and you have to tell her what the fleet can really do.' },
    ],
    recap: [
      'In U.S. metal and nonmetal mines, a competent person examines each working place every shift, before work, and records it.',
      'Check the air: Q = average speed × area. If it is short, limit the diesels and report it.',
      'In U.S. coal, 1.0 percent methane cuts power; at 1.5 percent everyone leaves but those fixing it.',
      'Hand off in four parts: found, done, still open, and who owns it.',
    ],
    words: [
      { term: 'workplace exam', means: 'a check of a working place for hazards before work starts each shift' },
      { term: 'competent person', means: 'someone with the training and experience to spot hazards and act on them' },
      { term: 'back', means: 'the roof of an underground opening' },
      { term: 'rib', means: 'a side wall of an underground opening' },
      { term: 'scaling', means: 'prying loose rock down from the back and ribs with a bar or a machine' },
      { term: 'traverse (air)', means: 'sweeping an anemometer across a whole opening to get the average air speed' },
    ],
    homework: {
      deed: 'Run a dated hazard exam of your garage or workroom and keep the log',
      how: '1. Write a short checklist: floors and trip hazards, things that could fall, cords, ventilation for fumes, a fire extinguisher, a clear way out, and any containers that should be labeled and closed.\n2. Walk your garage, workroom or kitchen with it. For each hazard, write the date, where it is, and what you did or who should fix it.\n3. Fix only the simple, safe ones (clear a path, put things away). Leave anything electrical or gas to a qualified person.\n4. Keep the log, signed and dated.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'mine303-10',
    title: 'On the job: a manager asks for more tonnes',
    minutes: 14,
    goals: [
      'Work out what a haul fleet can really move in a day from dispatch data',
      'Set out options to close a gap, and rule out the unsafe ones',
      'Answer a manager in a short email, answer first',
    ],
    steps: [
      {
        say: 'Now you are a short-range planner at an open pit. Monday’s email from the mine manager: can we move 85,000 tonnes a day next month?',
        board: {
          title: 'MINE 303 · Lesson 10: More tonnes?',
          lines: [
            'The case: a request from the mine manager',
            'Fleet capacity from the dispatch data',
            'Options, and the safety lines you do not cross',
            'The reply email',
          ],
        },
      },
      {
        say: 'The catch: two of the 18 trucks go in for rebuilds next month. Start with the data, not a guess. The dispatch system has it.',
        board: {
          title: 'From the dispatch system',
          lines: [
            '18 trucks owned; 2 in rebuild → 16',
            'Availability of the rest: 85 percent',
            'Payload 180 t; cycle 30 min; 50 working min an hour',
            '20 operating hours a day (shift change, blasts, meals)',
          ],
        },
      },
      { say: 'Work it in the steps from lesson 7: trucks running, tonnes per truck-hour, then per day. A spreadsheet keeps the steps where others can check them.' },
      { say: 'Write the numbers so the manager can check them in a minute: trucks, tonnes per truck, hours. Show the sum, not just the answer.' },
      {
        solve: {
          title: 'What the fleet can move in a day',
          prompt: 'From the dispatch data: 16 trucks at 85 percent availability, 180 t payload, 30-minute cycle, 50 working minutes an hour, 20 operating hours a day. How many tonnes a day can the fleet move?',
          answer: 81600,
          unit: 'tonnes a day',
          hints: [
            'Trucks running = 16 × 0.85 = 13.6. One truck: 50 ÷ 30 × 180 = 300 t an hour.',
            'Per truck per day = 300 × 20 = 6,000 t. Multiply by 13.6.',
          ],
          solution: 'Running = 16 × 0.85 = 13.6 trucks. Each moves 50 ÷ 30 × 180 = 300 t/h, or 300 × 20 = 6,000 t a day. Fleet = 13.6 × 6,000 = 81,600 tonnes a day.',
          after: 'Eighty-one thousand six hundred. Short of the target.',
        },
      },
      { say: 'So the honest answer is no, not as things stand. You are 3,400 tonnes a day short. Now find out what would close the gap.' },
      {
        solve: {
          title: 'Trucks needed for the target',
          prompt: 'Each running truck moves 6,000 t a day. How many trucks must be running to move 85,000 t a day? Round up to a whole truck.',
          answer: 15,
          unit: 'trucks',
          hints: [
            'Divide the target by one truck’s day: 85,000 ÷ 6,000.',
            'That is 14.2. Round up.',
          ],
          solution: '85,000 ÷ 6,000 = 14.17, so 15 trucks must be running.',
          after: 'Fifteen running. You have 13.6.',
        },
      },
      { say: 'Fifteen running at 85 percent availability needs about 18 trucks out of the shop. You will have 16. The gap is two trucks, or a shorter cycle.' },
      {
        say: 'Lay out the options, each with what it costs and how sure it is.',
        board: {
          title: 'Options to close the gap',
          lines: [
            'Rent two trucks for the month',
            'Cut the cycle: a shorter ramp or a closer dump',
            'Raise availability: parts and mechanics ready',
            'Lower the target for one month',
            'Never: higher speeds, skipped service, longer shifts',
          ],
        },
      },
      { say: 'Some fixes are off the table. Raising speed limits, skipping service or stretching shifts trades tonnes for injuries. You never offer them.' },
      {
        check: {
          ask: 'Which change could you safely put in the reply as an option?',
          replies: ['Raise the ramp speed limit by 10 km/h', 'Skip the 500-hour service for a month', 'Make every shift 14 hours', 'Open a closer dump to cut the haul'],
          right: 3,
          why: 'A closer dump shortens every cycle without adding risk. Faster ramps, skipped service and long shifts all buy tonnes with crashes, failures and tired drivers.',
        },
      },
      { say: 'Haul roads have rules too. In U.S. metal and nonmetal mines, berms on raised roads must be at least mid-axle height of the largest vehicle.' },
      { say: 'Pickups in a pit carry a flag or light on a tall whip and stay in radio contact. A 180-tonne truck’s driver cannot see a pickup close in.' },
      {
        check: {
          ask: 'Under U.S. metal and nonmetal rules, how high must a berm on a raised haul road be?',
          replies: ['At least mid-axle height of the largest vehicle that usually uses it', 'Knee height', 'One meter, always', 'No berm on a straight road'],
          right: 0,
          why: 'The berm must be at least mid-axle height of the largest self-propelled machine that usually travels the road (30 CFR 56.9300). Lower ones do not stop a truck.',
        },
      },
      {
        say: 'Now the reply. A manager reads the first line and maybe the second. Put the answer there, then the numbers, then the options and your pick.',
        board: {
          title: 'The reply email',
          lines: [
            'Line 1: the answer (no, not as things stand)',
            'Then: the numbers, short',
            'Then: two or three options and what each costs',
            'Last: your recommendation, and what you need for it',
          ],
        },
      },
      {
        code: {
          title: 'Reply to the mine manager',
          kind: 'write',
          prompt: 'Write your reply to the mine manager in three to seven sentences: the answer first, then the numbers, then your recommendation.',
          starter: '',
          tests: [
            { name: '50 to 140 words', words: [50, 140] },
            { name: 'three to seven sentences', sentences: [3, 7] },
            { name: 'gives the fleet’s real capacity (81,600 t)', uses: '81,?600' },
            { name: 'says how many trucks must run (15)', uses: '\\b15\\b' },
            { name: 'makes a recommendation', uses: 'recommend', flags: 'i' },
          ],
          hints: [
            'Start with "Short answer: not with the fleet as it stands."',
            'Give 13.6 trucks running and 81,600 t a day, then say 15 must run. End with "I recommend …" and the option you pick.',
          ],
          solution: 'Short answer: not with the fleet as it stands. With two trucks in rebuild and 85 percent availability, we can run about 13.6 trucks, which moves about 81,600 t a day against the 85,000 t target. To close the gap we need 15 trucks running. I recommend renting two trucks for the month while the rebuilds are done. Moving the dump closer would also help, but it will not be ready in time. We should not close the gap with higher speeds or delayed service.',
          review: 'The answer comes first, the numbers are right and checkable, the options are safe, and there is one clear recommendation.',
          after: 'Answer first, numbers you can check, a safe recommendation. That is a reply a manager can act on.',
        },
      },
      {
        note: {
          prompt: 'Write one thing you would never offer to hit a tonnage target, and why.',
          example: 'I would never offer to skip truck service. Brakes and steering fail, and a haul truck that fails on a ramp can kill someone.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time, the paperwork behind every mine: the reserve statement, the study, and the person who signs it.' },
    ],
    recap: [
      'Daily capacity = trucks × availability × tonnes per truck-hour × operating hours.',
      'Trucks needed = target ÷ one truck’s daily tonnes, rounded up.',
      'Close a gap with trucks, a shorter cycle or better availability, never with speed, skipped service or longer shifts.',
      'Answer a manager first, then the numbers, then options and one recommendation.',
    ],
    words: [
      { term: 'dispatch system', means: 'software that tracks every truck by GPS and assigns it where it is needed' },
      { term: 'short-range plan', means: 'the plan for the next days to months: which benches, which machines' },
      { term: 'rebuild', means: 'a major overhaul that takes a truck out of service for weeks' },
      { term: 'berm', means: 'a ridge of rock along the edge of a raised haul road to stop vehicles going over' },
      { term: 'whip', means: 'a tall flag or light on a pickup so big trucks can see it' },
    ],
    homework: {
      deed: 'Answer a manager’s request with a sheet and a short, answer-first email',
      how: '1. Open your fleet sheet from lesson 7 and put in today’s case: 16 trucks, 180 t, 30-minute cycle, 50 working minutes, 20 hours.\n2. Change one input: availability drops to 80 percent. Work out the daily tonnes and the trucks needed for 85,000 t.\n3. Write a five-sentence reply, answer first, with one safe recommendation.\n4. Send it to a friend, a teacher or yourself, and save the sheet with it.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'mine303-11',
    title: 'On the job: reserves, studies and the signature',
    minutes: 14,
    goals: [
      'Name the reporting codes and what a qualified person signs for',
      'Give the accuracy of each study stage and test a cash flow at a lower price',
      'Reconcile a month of model, mine and mill numbers',
    ],
    steps: [
      {
        say: 'Today you work on a prefeasibility study for a copper project. Your part is the mine plan and costs. Someone else signs it, and that matters.',
        board: {
          title: 'MINE 303 · Lesson 11: The report',
          lines: [
            'The case: a prefeasibility study',
            'Reporting codes and the qualified person',
            'How sure a cost estimate is',
            'Reconciliation: does the mill agree?',
          ],
        },
      },
      {
        say: 'Public companies report reserves under a code. In the U.S. it is the SEC’s S-K 1300 rules. Canada uses NI 43-101, and Australia the JORC Code.',
        board: {
          title: 'Reporting codes',
          lines: [
            'U.S.: SEC Regulation S-K, subpart 1300',
            'Canada: NI 43-101 · Australia: the JORC Code',
            'A qualified person (QP) signs, by name',
            'Inferred resource is never reported as reserve',
            'Reserves need at least a prefeasibility study',
          ],
        },
      },
      { say: 'Each code has its own words, but the idea is the same: tell investors honestly how much ore there is, how sure you are, and who says so.' },
      { say: 'Under S-K 1300 a qualified person is licensed or a member of a recognized professional body, with at least five years of relevant experience.' },
      {
        say: 'A study comes in stages. Each costs more and narrows the error on the capital estimate.',
        board: {
          title: 'Study stages (S-K 1300 accuracy)',
          lines: [
            'Initial assessment (scoping): about ±50 percent',
            'Prefeasibility: about ±25 percent',
            'Feasibility: about ±15 percent',
            'Contingency shrinks too as the design firms up',
          ],
        },
      },
      {
        solve: {
          title: 'The range on a capital estimate',
          prompt: 'A prefeasibility study estimates capital at $400 million, accurate to about ±25 percent. What is the high end of that range, in millions of dollars?',
          answer: 500,
          unit: 'million dollars',
          hints: [
            '25 percent of 400 is 100.',
            'The high end is 400 + 100.',
          ],
          solution: '±25 percent of $400 M is ±$100 M. The range runs from $300 M to $500 M, so the high end is $500 million.',
          after: 'Three hundred to five hundred million. That is what ±25 percent really means.',
        },
      },
      {
        check: {
          ask: 'A scoping study uses mostly inferred resource. What can the company say about reserves from it?',
          replies: ['It can call the inferred tonnes reserves', 'It can if the NPV is positive', 'It cannot declare reserves from it', 'It can after one year'],
          right: 2,
          why: 'Reserves need at least a prefeasibility study, and inferred resource never counts. A scoping study may show economics, but it must say plainly that they are not reserves.',
        },
      },
      { say: 'A scoping study may still show economics using inferred resource, but it must say so plainly and warn that they may never be realized.' },
      { say: 'Next, sensitivity. The QP will ask how the project holds up if the price falls 20 percent. You answer from your cash-flow sheet.' },
      {
        solve: {
          title: 'Cash flow at a lower price',
          prompt: 'The base case mines 2 million tonnes a year at $40 revenue and $28 cost per tonne. If the price falls 20 percent, revenue per tonne falls 20 percent too. What is the new yearly cash flow, in millions of dollars?',
          answer: 8,
          unit: 'million dollars',
          hints: [
            'New revenue = $40 × 0.80 = $32 a tonne.',
            'Margin = 32 − 28 = $4 a tonne. Multiply by 2 Mt.',
          ],
          solution: 'Revenue = $40 × 0.80 = $32. Margin = $32 − $28 = $4 a tonne. Cash flow = $4 × 2 Mt = $8 million a year, down from $24 million.',
          after: 'A fifth off the price took two thirds off the cash.',
        },
      },
      { say: 'From 24 million down to 8 million on a 20 percent price drop. Thin margins swing hard, and a careful reader looks for that page first.' },
      { say: 'Your job on the team is to make each number traceable: a source, a date, and the sheet that turned it into the plan.' },
      {
        say: 'Once a mine runs, the plan is checked each month. That is reconciliation: model tonnes and grade against what the mill reports.',
        board: {
          title: 'Reconciliation',
          lines: [
            'Model: what the block model said you mined',
            'Mine: what the trucks and grade control say',
            'Mill: what the plant weighed and assayed',
            'A steady gap points to dilution, ore loss or model bias',
          ],
        },
      },
      {
        lab: {
          title: 'A month’s reconciliation at the core bench',
          at: 1,
          intro: 'Come over to the core samples. Luz has the month’s numbers on cards beside the trays. Let us see whether the model told the truth.',
          steps: [
            {
              do: 'Read the cards',
              see: 'Model: 500,000 t at 0.80 percent copper. Mill: 540,000 t at 0.72 percent copper.',
            },
            {
              do: 'Compare the copper',
              ask: 'How does the contained copper compare, model against mill?',
              replies: ['Model 4,000 t; mill 3,888 t; about 3 percent less', 'They match exactly', 'The mill got 20 percent more'],
              right: 0,
              why: 'Model: 500,000 × 0.008 = 4,000 t. Mill: 540,000 × 0.0072 = 3,888 t. That is 112 t, or 2.8 percent, less copper.',
            },
            {
              do: 'Read the pattern',
              ask: 'More tonnes, lower grade, a little less metal. What does it point to?',
              replies: ['A rich new zone', 'Dilution: waste mixed in with the ore', 'Only a broken scale'],
              right: 1,
              why: 'Extra tonnes at a lower grade is the mark of dilution. The slight loss of metal adds some ore loss on top.',
            },
            {
              do: 'Look at the stope wall core',
              see: 'Luz shows core from the stope edge: weak, broken rock in the wall. It falls into the stope when the ore is blasted, and waste rides along.',
            },
          ],
          record: 'In your own words: what would you check next month to see if a dilution fix worked?',
          after: 'Reconciliation keeps the plan honest. A QP watches it to judge how far the model can be trusted.',
        },
      },
      {
        check: {
          ask: 'Month after month, the mill reports 8 percent more tonnes than the model, at a lower grade. What should the team do?',
          replies: ['Ignore it; the model is official', 'Find the cause and put the real dilution into the plan', 'Lower the mill’s tonnes to match', 'Stop reporting the mill numbers'],
          right: 1,
          why: 'A steady gap is real information. Find its cause, such as weak stope walls, and carry the measured dilution into the plan and the reserve.',
        },
      },
      { say: 'The ethics are plain. Do not drop bad assays, stretch the price or count inferred tonnes to make it pay. The QP’s name and license are on it.' },
      {
        explain: {
          ask: 'In your own words: why must a qualified person sign the reserve statement, and not just the company?',
          look: ['qualified person', 'investors', 'responsible', 'license', 'honest'],
          model: 'Investors cannot check the numbers themselves. A named, qualified professional who can lose their license takes responsibility for them, which keeps the report honest even when the company wants a bigger number.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time, the end of the mine: the closure cost a regulator asks for, and the bond that guarantees it.' },
    ],
    recap: [
      'U.S. reserves are reported under the SEC’s S-K 1300; Canada uses NI 43-101 and Australia JORC. A qualified person signs.',
      'Scoping is about ±50 percent, prefeasibility ±25, feasibility ±15. Reserves need at least prefeasibility.',
      'Test the cash flow at a lower price. Thin margins swing hard.',
      'Reconcile model, mine and mill each month. More tonnes at lower grade means dilution.',
    ],
    words: [
      { term: 'qualified person (QP)', means: 'the named professional who signs and answers for a reserve or resource report' },
      { term: 'S-K 1300', means: 'the SEC rules for how U.S.-listed companies disclose mineral resources and reserves' },
      { term: 'prefeasibility study', means: 'a study detailed enough to declare reserves, with capital accurate to about ±25 percent' },
      { term: 'contingency', means: 'money added to an estimate for costs that are expected but not yet known' },
      { term: 'reconciliation', means: 'comparing the model’s predicted tonnes and grade with what the mine and mill measured' },
    ],
    homework: {
      deed: 'Find a real mine’s technical report and pull out its key numbers',
      how: '1. Search SEC EDGAR full-text search for "technical report summary" (filed as Exhibit 96), or SEDAR+ for an NI 43-101 report. Pick an operating mine or a study with reserves.\n2. In a spreadsheet, record: mining method, reserve tonnes and grade, production rate, stripping ratio, recovery, metal price, capital, operating cost per tonne, discount rate, NPV, and the QP’s names. Put the page number beside each.\n3. Save the report and the link. You will use it in your project.',
      link: 'https://www.sec.gov/edgar/search/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'mine303-12',
    title: 'On the job: the closure cost and the bond',
    minutes: 14,
    goals: [
      'List what a reclamation cost estimate holds and why it is priced at contractor rates',
      'Price a cover-soil item and turn a direct cost into a bond amount',
      'Explain a closure plan honestly to the community',
    ],
    steps: [
      {
        say: 'Today a letter arrives from the state: update the reclamation cost estimate for the waste dump before the permit is renewed. You build it.',
        board: {
          title: 'MINE 303 · Lesson 12: Closure and the bond',
          lines: [
            'The case: a regulator asks for an updated estimate',
            'What a reclamation cost estimate holds',
            'Slopes, cover and water',
            'Talking to the community',
          ],
        },
      },
      {
        say: 'The estimate is priced as if a contractor did the work. If the company fails, the agency uses the bond to hire one.',
        board: {
          title: 'A reclamation cost estimate',
          lines: [
            'Earthwork: regrade dump slopes and benches',
            'Cover: topsoil or growth layer; a seal on acid rock',
            'Revegetation: seed, mulch, fertilizer',
            'Water: ditches, treatment, years of monitoring',
            'Plus: mobilization, engineering, contingency',
          ],
        },
      },
      { say: 'Dumps are built at the angle of repose, about 1.5 horizontal to 1 vertical. Many closure plans regrade them to 3 to 1 or flatter.' },
      { say: 'Flatter slopes shed less water and erode less, and plants can take hold. They also take more ground, so the footprint is planned early.' },
      {
        lab: {
          title: 'Rain on a waste dump',
          at: 0,
          intro: 'Come to the demonstration table. Two model dumps stand in the sand tray: one at its angle of repose, one regraded and covered. Here comes rain.',
          steps: [
            {
              do: 'Rain on the steep dump',
              see: 'Water runs straight down the face. Within a minute deep gullies cut into it, and a fan of sand spreads out at the toe.',
            },
            {
              do: 'Rain on the regraded dump',
              see: 'The flatter, covered slope soaks up most of the water. A little runs off, slow and clear, into the ditch at the toe.',
            },
            {
              do: 'Think about a sulfide dump',
              ask: 'Suppose the steep dump holds sulfide rock. What else does the gullying do?',
              replies: ['Nothing more', 'Stops acid forming', 'Opens fresh rock to air and water, so more acid drainage'],
              right: 2,
              why: 'Acid forms where sulfide rock meets air and water. Every gully exposes fresh rock and carries the acid water away to streams.',
            },
            {
              do: 'Choose the cover',
              ask: 'Which cover best keeps water and air off sulfide waste?',
              replies: ['A compacted low-permeability layer under topsoil and plants', 'Bare rock', 'Loose gravel only'],
              right: 0,
              why: 'A tight layer keeps out water and oxygen. Soil and plants on top protect it from erosion and drink up much of the rain.',
            },
          ],
          record: 'In your own words: why is a flatter, covered slope cheaper in the long run, even if it costs more to shape?',
          after: 'That is why regrading, cover and water control are most of a real closure estimate.',
        },
      },
      {
        say: 'Now price the work. Start with the biggest item you can measure: the cover soil, in cubic meters, times a unit cost.',
        board: {
          title: 'Pricing the cover',
          lines: [
            'Area 20 ha = 200,000 m²',
            'Topsoil 0.3 m deep → 60,000 m³',
            'Haul and spread at $4.00 per m³ → $240,000',
            'Unit costs: a contractor quote or the agency’s guide',
          ],
        },
      },
      {
        solve: {
          title: 'Price the cover soil',
          prompt: 'A dump covers 35 hectares. The plan puts 0.25 m of cover soil over all of it. Hauling and spreading cost $5.00 per cubic meter. What does the cover cost, in dollars? (1 hectare = 10,000 m².)',
          answer: 437500,
          unit: 'dollars',
          hints: [
            'Area = 35 × 10,000 = 350,000 m². Volume = area × 0.25.',
            'That is 87,500 m³. Multiply by $5.00.',
          ],
          solution: 'Area = 35 × 10,000 = 350,000 m². Volume = 350,000 × 0.25 = 87,500 m³. Cost = 87,500 × $5.00 = $437,500.',
          after: 'One item, with its quantity and unit cost shown. Do every item like that.',
        },
      },
      { say: 'Four hundred thirty-seven thousand dollars for one item. Bring each item to a sum like that, with its source, before you total them.' },
      { say: 'Then the extras. Contractors charge to bring in equipment, and the agency needs engineering and oversight. Add a contingency for unknowns.' },
      {
        solve: {
          title: 'From direct cost to bond',
          prompt: 'The direct reclamation work comes to $2.0 million. Add 10 percent for mobilization and 15 percent for engineering and agency oversight, both on the direct cost. Then add a 10 percent contingency on that subtotal. What is the bond, in millions of dollars?',
          answer: 2.75,
          tolerance: 0.01,
          unit: 'million dollars',
          hints: [
            'Subtotal = 2.0 × (1 + 0.10 + 0.15) = 2.5.',
            'Add 10 percent of 2.5.',
          ],
          solution: 'Mobilization $0.2 M + engineering $0.3 M on $2.0 M gives $2.5 M. Contingency = 10 percent × $2.5 M = $0.25 M. Bond = $2.75 million.',
          after: 'The percentages differ by state. Use your agency’s guide, and say which one you used.',
        },
      },
      {
        check: {
          ask: 'Why is a reclamation bond priced at a contractor’s cost and not the company’s own cost?',
          replies: ['Contractors are always cheaper', 'It makes the bond smaller', 'The company chooses the price', 'If the company fails, the agency must hire a contractor to do the work'],
          right: 3,
          why: 'The bond exists for the day the company cannot do the work. Then the agency pays a contractor, with mobilization and oversight, so that is the cost it must cover.',
        },
      },
      { say: 'Water often costs the most. If acid drainage needs treatment, it may need it for decades, and some states ask for a trust fund for that.' },
      { say: 'Rules differ. In the U.S., coal reclamation falls under SMCRA. Metal mines answer to the state and, on federal land, to the BLM or Forest Service.' },
      { say: 'Check your state: its mining or environment agency publishes the rules, and usually a guide to the cost estimate.' },
      {
        say: 'The plan also goes to the people who will live with the land. Say plainly what it will become: range, forest, wildlife habitat or a lake.',
        board: {
          title: 'Telling the community',
          lines: [
            'What the land will be used for afterward',
            'How long monitoring runs, and who pays for it',
            'What could go wrong, and the plan if it does',
            'Where anyone can see the reports',
          ],
        },
      },
      {
        check: {
          ask: 'A neighbor asks whether the creek will be safe after closure. What is the honest reply?',
          replies: ['Explain the monitoring plan and where the results are published', 'Promise it will be perfect', 'Say it is not your job', 'Refuse to answer'],
          right: 0,
          why: 'Honest answers build trust. Say what is monitored, how often, for how long, what happens if a result is bad, and where they can read it.',
        },
      },
      {
        note: {
          prompt: 'List the five parts of a reclamation cost estimate, biggest first for a sulfide waste dump, with one line on each.',
          example: 'Water: treatment and monitoring for decades. Cover: a seal and soil. Earthwork: regrade to 3:1. Revegetation: seed and mulch. Extras: mobilization, engineering, contingency.',
        },
      },
      { pause: PAUSE },
      { say: 'That ends On the Job. Next is your project: one real mine, its public report, and your own check of its plan.' },
    ],
    recap: [
      'A reclamation estimate is priced at contractor rates, so the agency can do the work if the company cannot.',
      'It covers earthwork, cover, revegetation and water, plus mobilization, engineering and contingency.',
      'Regrade steep dumps flatter and cover sulfide waste to keep water and air out.',
      'Tell the community plainly what the land will become and how it will be watched.',
    ],
    words: [
      { term: 'reclamation bond', means: 'money or a guarantee held by the agency to pay for reclamation if the company fails' },
      { term: 'angle of repose', means: 'the steepest slope loose material will stand at, about 1.5 to 1 for dumped rock' },
      { term: 'regrade', means: 'reshaping a slope to a flatter, stable form' },
      { term: 'mobilization', means: 'the cost of bringing a contractor’s crew and equipment to the site' },
      { term: 'post-mining land use', means: 'what the land is planned to be used for after closure' },
    ],
    homework: {
      deed: 'Estimate a reclamation bond for a small made-up site in a sheet',
      how: '1. Find your state’s mining or environment agency page on reclamation bonding, and write down one rule it sets.\n2. In a spreadsheet, price a made-up 10-hectare sand pit: regrade at $1,500 per hectare, 0.3 m of topsoil at $4 per m³, seeding at $800 per hectare.\n3. Add 10 percent mobilization and 15 percent engineering on the direct cost, then 10 percent contingency.\n4. Write two sentences on what the land becomes afterward. Save the file.',
    },
  },

  // ═════════════════════════════════════════════ Unit 4 · Your Project (13–16)

  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'mine303-13',
    title: 'Your project: plan a check of a real mine plan',
    minutes: 14,
    goals: [
      'Choose a real mine with a public technical report fit for checking',
      'Write one checkable question and test the plan with Taylor’s rule',
      'Lay out a spreadsheet where every input can be traced to its page',
    ],
    steps: [
      {
        say: 'For the last four lessons you do one real piece of work: you check the mine plan of a real mine, using its public technical report.',
        board: {
          title: 'MINE 303 · Lesson 13: Your project, the plan',
          lines: [
            'One real mine, from its public report',
            'Your question, and what you will build',
            'Taylor’s rule: a first check on the plan',
            'A sheet laid out for checking',
          ],
        },
      },
      {
        say: 'Engineers do this for lenders, investors and buyers. It is called a review, or due diligence. Yours will be a small, honest one.',
        board: {
          title: 'The four sittings',
          lines: [
            'Lesson 13: choose the mine; plan the check',
            'Lesson 14: build the model from the report',
            'Lesson 15: check it, test it, improve it',
            'Lesson 16: write it up and show it',
            'You keep it: portfolio, résumé, interview',
          ],
        },
      },
      {
        say: 'Choose a mine with a recent report that has a real mine plan, not just exploration. The report from your lesson 11 homework may be ideal.',
        board: {
          title: 'Choosing the mine',
          lines: [
            'A producing mine, or a study with reserves',
            'A report from the last five years',
            'A method you know: a pit or a stoping method',
            'Tables you can read: reserves, schedule, costs',
            'Public: SEC EDGAR, SEDAR+, or the company’s site',
          ],
        },
      },
      {
        check: {
          ask: 'Which report is the best fit for this project?',
          replies: ['An exploration update with no reserves', 'A company press release alone', 'A newspaper story from 1985', 'A recent prefeasibility study with a mine schedule and costs'],
          right: 3,
          why: 'You need reserves, a schedule and costs to check. An exploration update has no plan yet, and a press release or an old story gives too little to work with.',
        },
      },
      { say: 'Read the summary first, then find the tables: reserves, the life-of-mine schedule, capital, operating cost and the economic analysis.' },
      {
        say: 'Next, your question. Keep it to one sentence that your sheet can answer.',
        board: {
          title: 'Good questions',
          lines: [
            'Does the production rate fit the size of the reserve?',
            'Is the fleet big enough for the tonnes scheduled?',
            'Do I get about the same NPV from its own numbers?',
            'How hard does a 20 percent price drop hit it?',
          ],
        },
      },
      {
        say: 'A quick first check is Taylor’s rule, an old rule of thumb that links the size of a reserve to a sensible mine life.',
        board: {
          title: 'Taylor’s rule (a rule of thumb)',
          lines: [
            'Life (years) ≈ 0.2 × (reserve tonnes)^0.25',
            '100 Mt: 100,000,000^0.25 = 100 → 0.2 × 100 = 20 years',
            'Rate ≈ reserve ÷ life = 5 Mt a year',
            'Far off from the report? Find out why',
          ],
        },
      },
      {
        solve: {
          title: 'Taylor’s rule for a smaller mine',
          prompt: 'A reserve holds 16 million tonnes. By Taylor’s rule, life ≈ 0.2 × (tonnes)^0.25. About how many years should the mine last? (16,000,000^0.25 is about 63.25.)',
          answer: 12.65,
          tolerance: 0.15,
          unit: 'years',
          hints: [
            'Multiply the fourth root by 0.2.',
            '0.2 × 63.25 = ?',
          ],
          solution: 'Life ≈ 0.2 × 63.25 = 12.65 years, so about 12 to 13 years.',
          after: 'About twelve and a half years. Now turn it into a rate.',
        },
      },
      {
        solve: {
          title: 'And its production rate',
          prompt: 'Using that life of 12.65 years, about how many million tonnes a year would the mine produce? Divide the 16 million tonnes by the life.',
          answer: 1.26,
          tolerance: 0.03,
          unit: 'million tonnes a year',
          hints: [
            'Rate = reserve ÷ life.',
            '16 ÷ 12.65 = ?',
          ],
          solution: 'Rate = 16 Mt ÷ 12.65 years = 1.26 million tonnes a year, or roughly 3,500 tonnes a day.',
          after: 'Roughly 3,500 tonnes a day. That is the size of a modest underground mine.',
        },
      },
      { say: 'About 1.3 million tonnes a year. Put it beside the report’s own rate on your Inputs tab, so the two sit side by side.' },
      { say: 'If the report’s rate is far from yours, that is not an error by itself. A big pit or a block cave can run faster. But you write down why.' },
      {
        say: 'Plan the sheet before you type a number. Inputs go on one tab, each with its page in the report. Never type over a formula.',
        board: {
          title: 'Your sheet',
          lines: [
            'Inputs: every number with its report page',
            'Production: tonnes, grade, recovery, metal by year',
            'Fleet: one check, from lesson 7',
            'Cash flow: revenue, costs, capital, NPV',
            'Notes: every assumption, dated',
          ],
        },
      },
      { say: 'Respect the source. Cite every page, and keep your work a study exercise. Never present it as advice on buying or selling shares.' },
      { say: 'If you find what looks like an error in the report, write it as a question to check, not an accusation. You may have missed something.' },
      {
        check: {
          ask: 'A friend asks whether they should buy the company’s shares because of your project. What do you say?',
          replies: ['Yes, the NPV is positive', 'Sell, the price may fall', 'It is a study exercise, not investment advice; I can show what the report says', 'Wait for my next sheet'],
          right: 2,
          why: 'Your check is practice in reading a plan, not a judgment on a stock. Giving investment advice is a licensed job. Share the report and your method, not a tip.',
        },
      },
      {
        note: {
          prompt: 'Write your mine, your report with its date, and your one-sentence question.',
          example: 'Mine: a copper pit in Arizona. Report: its technical report summary, filed this year. Question: do I get about the same NPV from the report’s own numbers?',
        },
      },
      { pause: PAUSE },
      { say: 'Your homework is this step, done in real life: pick the mine, save the report, and set up the sheet.' },
    ],
    recap: [
      'Pick a real mine with a recent public report that has reserves, a schedule and costs.',
      'Ask one checkable question, and test the rate with Taylor’s rule: life ≈ 0.2 × tonnes^0.25.',
      'Put every input on one tab with its page number, and keep a dated notes tab.',
      'Your project is a study exercise, not investment advice.',
    ],
    words: [
      { term: 'due diligence', means: 'an independent check of a project’s plan and numbers before money is committed' },
      { term: 'technical report summary', means: 'the report on a mine’s resources and reserves that U.S.-listed companies file with the SEC' },
      { term: 'Taylor’s rule', means: 'a rule of thumb giving a sensible mine life from the size of the reserve' },
      { term: 'life of mine', means: 'the years from the start of production until the reserve is mined out' },
    ],
    homework: {
      deed: 'Choose your mine, save its report and set up your checking sheet',
      how: '1. Choose a mine with a recent public report (SEC EDGAR, SEDAR+ or the company’s website). Save the PDF and the link.\n2. Write your one-sentence question.\n3. Work out Taylor’s rule for its reserve and compare it with the report’s production rate. Write one line on the difference.\n4. Make a spreadsheet with tabs for Inputs, Production, Fleet, Cash flow and Notes. Fill in at least ten inputs, each with its page number.',
      link: 'https://www.sec.gov/edgar/search/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'mine303-14',
    title: 'Your project: build the model from the report',
    minutes: 14,
    goals: [
      'Turn a schedule of ore into metal produced, for base and precious metals',
      'Lay out a yearly cash flow with operating cost, royalties and capital',
      'Compute the NPV with the report’s own price and discount rate',
    ],
    steps: [
      {
        say: 'Today you build. Everything comes from the report, and every number you type gets its page number beside it.',
        board: {
          title: 'MINE 303 · Lesson 14: Build the model',
          lines: [
            'Inputs, each with its page',
            'From ore, to metal, to money',
            'Units: percent, grams per tonne and ounces',
            'NPV the right way',
          ],
        },
      },
      {
        say: 'Take the schedule from the report: tonnes and grade each year. If it gives only a total, spread it evenly at the planned rate and note that.',
        board: {
          title: 'From ore to metal',
          lines: [
            'Metal = ore tonnes × grade × recovery',
            '5 Mt × 0.60% Cu × 88% = 26,400 t of copper',
            'Payable: the smelter pays for most of it, not all',
            'Revenue = payable metal × price',
          ],
        },
      },
      {
        solve: {
          title: 'Copper produced in a year',
          prompt: 'One year of the schedule: 4 million tonnes of ore at 0.55 percent copper, with 90 percent recovery. How many tonnes of copper are produced?',
          answer: 19800,
          unit: 'tonnes of copper',
          hints: [
            '0.55 percent is 0.0055. Multiply 4,000,000 × 0.0055.',
            'That is 22,000 t in the ore. Take 90 percent of it.',
          ],
          solution: 'Copper in ore = 4,000,000 × 0.0055 = 22,000 t. Recovered = 22,000 × 0.90 = 19,800 tonnes.',
          after: 'Check by feel: half a percent of four million is twenty thousand. Close.',
        },
      },
      { say: 'Nineteen thousand eight hundred tonnes. A rough guess before the exact sum catches most slips, especially a misplaced decimal in the grade.' },
      {
        say: 'Gold and silver come in grams per tonne and sell in troy ounces. One troy ounce is 31.1035 grams. Reviewers find this slip more than any other.',
        board: {
          title: 'Precious metal units',
          lines: [
            'Grade in g/t: grams of gold per tonne of ore',
            '1 troy ounce = 31.1035 grams',
            '2 Mt × 1.5 g/t × 92% = 2,760,000 g',
            '2,760,000 ÷ 31.1035 ≈ 88,700 oz',
          ],
        },
      },
      {
        solve: {
          title: 'Gold ounces in a year',
          prompt: 'A year’s schedule: 1.2 million tonnes of ore at 2.0 g/t gold, with 90 percent recovery. How many troy ounces of gold is that? (1 troy ounce = 31.1035 g.)',
          answer: 69446,
          unit: 'troy ounces',
          hints: [
            'Grams recovered = 1,200,000 × 2.0 × 0.90.',
            'That is 2,160,000 g. Divide by 31.1035.',
          ],
          solution: 'Grams = 1,200,000 × 2.0 × 0.90 = 2,160,000 g. Ounces = 2,160,000 ÷ 31.1035 = about 69,446 troy ounces.',
          after: 'About 69,000 ounces. Divide by 31.1, never by 28.35, the everyday ounce.',
        },
      },
      {
        check: {
          ask: 'A U.S. report gives tonnage in short tons. What do you do before mixing it with metric numbers?',
          replies: ['Nothing; a ton is a tonne', 'Multiply by 2,000', 'Convert: 1 short ton = 0.9072 tonnes', 'Use pounds throughout'],
          right: 2,
          why: 'A short ton is 2,000 pounds, or 0.9072 metric tonnes. Mixing them overstates tonnes by about 10 percent.',
        },
      },
      { say: 'Costs next. Take operating cost per tonne from the report, and capital by year, including the sustaining capital that keeps the mine running.' },
      { say: 'Watch the cost units too. Some reports give cost per tonne of ore, some per tonne moved, some per pound of copper. Convert them all to one.' },
      {
        say: 'Royalties and taxes cut the cash. If you leave tax out, say so: your result is pre-tax, so compare it with the report’s pre-tax NPV.',
        board: {
          title: 'The cash flow, by year',
          lines: [
            'Revenue − operating cost − royalties = operating margin',
            'Margin − capital (initial and sustaining) = cash flow',
            'Pre-tax first; after-tax if the report shows how',
            'NPV: =C10 + NPV(rate, D10:Z10), year 0 outside',
          ],
        },
      },
      { say: 'Use the report’s own price and discount rate. You are checking their arithmetic, not your opinion of the market.' },
      {
        check: {
          ask: 'Your NPV comes out 40 percent above the report’s. What do you check first?',
          replies: ['Units: short tons taken as tonnes, or grams divided by the wrong ounce', 'Nothing; yours must be right', 'The font in the report', 'The report’s page count'],
          right: 0,
          why: 'Big gaps come from big slips. Short tons taken as tonnes add about 10 percent to every tonne, and thin margins magnify that. Check units before anything subtle.',
        },
      },
      { say: 'If yours is far off, stop and find out why before going on. The differences are where you learn the most about a plan.' },
      { say: 'Build one row at a time and check each against the report as you go. A wrong row found now costs a minute. Found at the end, an hour.' },
      { say: 'Keep the notes tab going. Every assumption goes there with a date: a spread schedule, a missing cost, a rounded price.' },
      {
        explain: {
          ask: 'In your own words: why should you use the report’s own price and discount rate in this check?',
          look: ['arithmetic', 'compare', 'same', 'assumptions', 'opinion'],
          model: 'With the same price and rate, any gap between my NPV and theirs comes from the arithmetic or a missing item, which I can find. If I changed the price too, I could not tell my errors from my opinions.',
        },
      },
      { pause: PAUSE },
      { say: 'Your homework is this step, in real life: build the model from your report, with a page beside every input and a notes tab.' },
    ],
    recap: [
      'Metal = ore tonnes × grade × recovery. Revenue = payable metal × price.',
      'Gold in g/t: divide grams by 31.1035 for troy ounces. Convert short tons at 0.9072.',
      'Cash flow = revenue − operating cost − royalties − capital. Say whether it is pre-tax.',
      'Use the report’s price and rate, and keep year 0 outside the NPV function.',
    ],
    words: [
      { term: 'troy ounce', means: 'the unit precious metals are sold in: 31.1035 grams' },
      { term: 'payable metal', means: 'the share of the metal in a concentrate that the smelter pays for' },
      { term: 'sustaining capital', means: 'money spent during operation to keep the mine running, such as new trucks' },
      { term: 'royalty', means: 'a share of revenue or production paid to the owner of the mineral rights' },
      { term: 'short ton', means: 'a U.S. ton of 2,000 pounds, or 0.9072 metric tonnes' },
    ],
    homework: {
      deed: 'Build your mine model from the report, a page beside every input',
      how: '1. On the Production tab, enter tonnes and grade for each year from the report’s schedule, and work out metal produced with its recovery.\n2. On the Cash flow tab, add revenue at the report’s price, operating cost, royalties if given, and capital by year.\n3. Compute the pre-tax NPV at the report’s discount rate, with year 0 outside the NPV function.\n4. Write the report’s own NPV beside yours, and note every assumption on the Notes tab with today’s date.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'mine303-15',
    title: 'Your project: check it, test it, improve it',
    minutes: 14,
    goals: [
      'Measure and explain the gap between your NPV and the report’s',
      'Run a one-at-a-time sensitivity and draw it as a tornado chart',
      'Take a peer review, fix what it finds, and keep a trail of changes',
    ],
    steps: [
      {
        say: 'Today you test your model the way a reviewer would. A check that finds nothing is fine. A check you skipped is not.',
        board: {
          title: 'MINE 303 · Lesson 15: Check and improve',
          lines: [
            'Compare with the report and explain the gap',
            'Sensitivity: price, cost and capital',
            'A fleet check on one year',
            'A peer review',
          ],
        },
      },
      { say: 'A model nobody checked is a guess with decimals. The checks today are the same ones a lender’s engineer would run.' },
      {
        say: 'First, compare your NPV with the report’s, at the same rate and price. Write the gap as a percent of theirs.',
        board: {
          title: 'Explaining the gap (a rough guide)',
          lines: [
            'Gap % = (yours − report) ÷ report × 100',
            'Under about 5 percent: rounding and timing',
            'Yours too high: a missing cost, royalty or closure',
            'Yours too low: year 0 inside NPV, a cost counted twice',
            'Far off either way: a units slip (short tons, ounces)',
          ],
        },
      },
      {
        solve: {
          title: 'How far apart?',
          prompt: 'Your pre-tax NPV is $490 million. The report’s pre-tax NPV is $450 million at the same price and rate. By what percent is yours above the report’s?',
          answer: 8.89,
          tolerance: 0.05,
          unit: '%',
          hints: [
            'The gap is 490 − 450 = 40.',
            'Divide 40 by the report’s 450 and multiply by 100.',
          ],
          solution: 'Gap = 490 − 450 = $40 M. 40 ÷ 450 × 100 = 8.89 percent above the report.',
          after: 'Under nine percent, and yours is the higher one. That points to a cost you left out.',
        },
      },
      { say: 'Nearly nine percent too high. A model that leaves out a cost, such as closure, working capital or royalties, comes out too rich.' },
      {
        check: {
          ask: 'Your NPV is 8.9 percent above the report’s. What is the right next step?',
          replies: ['Raise the price until they match', 'Delete the report’s number', 'Round yours up', 'Look for a missing item, such as royalties or closure, and note it'],
          right: 3,
          why: 'The goal is to understand the gap, not to erase it. Find the item you left out or treated differently, and write it in your notes.',
        },
      },
      { say: 'Do not tune your inputs until you match. A match is not the goal. Understanding the gap is.' },
      {
        say: 'Next, sensitivity. Move one input at a time, 20 percent up and down, and record the NPV each time.',
        board: {
          title: 'Sensitivity, one input at a time',
          lines: [
            'Metal price ±20 percent',
            'Operating cost ±20 percent',
            'Capital ±20 percent',
            'Grade ±10 percent',
            'Draw a tornado chart: the widest bar on top',
          ],
        },
      },
      {
        solve: {
          title: 'One sensitivity case',
          prompt: 'Your model mines 3 Mt a year, with revenue of $50 a tonne and operating cost of $35 a tonne. If operating cost rises 20 percent, what is the new yearly margin, in millions of dollars?',
          answer: 24,
          unit: 'million dollars',
          hints: [
            'New cost = $35 × 1.20 = $42 a tonne.',
            'Margin = 50 − 42 = $8 a tonne. Multiply by 3 Mt.',
          ],
          solution: 'Cost = $35 × 1.20 = $42. Margin = $50 − $42 = $8 a tonne. Yearly margin = $8 × 3 Mt = $24 million, down from $45 million.',
          after: 'Down $21 million. Now set it beside the price case.',
        },
      },
      { say: 'A 20 percent price drop would cut $30 million, more than the cost rise. So price gets the wider bar, and your memo leads with it.' },
      {
        lab: {
          title: 'Peer review at the core bench',
          at: 1,
          intro: 'Come over to the core samples. Luz reviews models like yours for a living. Lay yours out on the bench and let her find what you missed.',
          steps: [
            {
              do: 'Show the Inputs tab',
              see: 'Luz runs a finger down the page column. Two inputs have no page. She circles them: "If I cannot trace it, I cannot trust it."',
            },
            {
              do: 'Show the tonnage line',
              ask: 'Your tonnes came from a U.S. table in short tons. Luz asks what you did with them.',
              replies: ['Used them as tonnes', 'Multiplied by 2,000', 'Multiplied by 0.9072 to get tonnes'],
              right: 2,
              why: 'A short ton is 0.9072 tonnes. Using short tons as tonnes overstates the ore, and the metal and money with it, by about 10 percent.',
            },
            {
              do: 'Show the NPV cell',
              ask: 'Your formula is =NPV(8%, C10:K10), with year 0 in C10. What does Luz say?',
              replies: ['That is fine', 'Take year 0 out of the range and add it on its own', 'Use 0 percent'],
              right: 1,
              why: 'Year 0 is already in today’s money. Inside the function it gets discounted a year. Use =C10 + NPV(8%, D10:K10).',
            },
            {
              do: 'Fix both and rerun',
              see: 'With short tons converted and year 0 outside, your NPV now sits within 3 percent of the report. You note both fixes on the Notes tab, dated.',
            },
          ],
          record: 'In your own words: which of your mistakes would a reviewer catch first, and how will you catch it yourself next time?',
          after: 'That is a peer review. Every good engineering office runs them, and the best engineers ask for them.',
        },
      },
      { say: 'One more check from this course: take the report’s busiest year and see if its fleet could move those tonnes, using your lesson 7 sheet.' },
      { say: 'If the fleet looks short for a peak year, that is a real finding. Reports often add or rent trucks for it, so look for that before you write.' },
      {
        say: 'Then improve. Fix what you found, mark what you changed, and keep the old version. A reviewer will want to see both.',
        board: {
          title: 'Improve, and keep a trail',
          lines: [
            'Fix the error, not the answer',
            'Mark each change on the Notes tab, dated',
            'Keep version 1 beside version 2',
            'Rerun every check after a fix',
          ],
        },
      },
      {
        check: {
          ask: 'Which input usually makes the widest bar on a mine’s tornado chart?',
          replies: ['Office overhead', 'Metal price', 'The cost of the closure bond', 'Next year’s exploration budget'],
          right: 1,
          why: 'Price changes every tonne’s revenue at once, and margins are thin, so price usually tops the chart. Grade and operating cost often come next.',
        },
      },
      { say: 'Keep the chart simple: one bar per input, the NPV at the low and high case, and the base case as a line down the middle.' },
      {
        note: {
          prompt: 'Write the three biggest things your checks found, and what you changed for each.',
          example: 'Short tons used as tonnes: converted at 0.9072. Year 0 inside NPV: moved outside. Royalty missing: added at the report’s rate.',
        },
      },
      { pause: PAUSE },
      { say: 'Your homework: run all of these checks on your own model, fix what you find, and ask one person to look it over.' },
    ],
    recap: [
      'Write the gap to the report as a percent, and explain it before you change anything.',
      'Move one input at a time by 20 percent and draw a tornado chart. Price usually tops it.',
      'Check one busy year against the fleet, and invite a peer review.',
      'Fix the error, not the answer. Date every change and keep the old version.',
    ],
    words: [
      { term: 'sensitivity analysis', means: 'rerunning a model with one input moved at a time to see which matters most' },
      { term: 'tornado chart', means: 'a bar chart of each input’s effect on the result, widest at the top' },
      { term: 'peer review', means: 'a check of your work by a colleague before it goes out' },
      { term: 'version control', means: 'keeping dated copies of your work so every change can be traced' },
    ],
    homework: {
      deed: 'Check your model, run a sensitivity, fix it and get one review',
      how: '1. Work out the gap between your NPV and the report’s as a percent, and write its likely cause.\n2. Run price, operating cost and capital at ±20 percent, and make a tornado chart in your spreadsheet.\n3. Check the busiest year against the fleet with your lesson 7 sheet.\n4. Save a copy as version 1, fix what you found in version 2, and ask a classmate, teacher or friend to look it over. Write down what they said.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'mine303-16',
    title: 'Your project: write it up and show it',
    minutes: 14,
    goals: [
      'Write a two-page review memo with the answer first',
      'Write a true, checkable résumé line and tell the project as a short story',
      'Name the next steps into mining engineering work in the U.S.',
    ],
    steps: [
      {
        say: 'Last lesson. You finish the project into something you can hand to someone: a two-page memo, the sheet behind it, and one good chart.',
        board: {
          title: 'MINE 303 · Lesson 16: Finish and show',
          lines: [
            'A two-page review memo',
            'One chart that tells the story',
            'Your résumé line and interview story',
            'What to learn next',
          ],
        },
      },
      {
        say: 'Write it the way a manager reads: the answer first. A review memo has a set order, and that order makes it quick to read.',
        board: {
          title: 'The review memo',
          lines: [
            '1 Summary: the mine, the question, your answer',
            '2 Method: the report, its date, what you checked',
            '3 Findings: the gap and why; the fleet check',
            '4 Sensitivity: the tornado chart, in words',
            '5 Limits: pre-tax, your assumptions, not advice',
          ],
        },
      },
      { say: 'Two pages is a limit, not a target. Cut anything the reader does not need to trust your answer.' },
      { say: 'Your chart is the tornado from last lesson. Give it a title that states the finding, such as "Copper price is this mine’s biggest risk".' },
      { say: 'Put the limits in honestly. A memo that says what it did not check is trusted more, not less.' },
      {
        check: {
          ask: 'Where does your answer to the question go in the memo?',
          replies: ['In the last paragraph', 'Only in the chart', 'In the first lines of the summary', 'In an appendix'],
          right: 2,
          why: 'Many readers stop after the summary. Put the answer in its first lines, and let the rest of the memo show how you got there.',
        },
      },
      {
        say: 'Now the résumé line. One line: a strong verb, the thing you built, and a number that shows its size.',
        board: {
          title: 'A résumé line',
          lines: [
            'Verb + what + how + a number',
            'Built a cash-flow model of a 5 Mt/yr copper mine',
            'from its public SEC technical report summary;',
            'reproduced its pre-tax NPV within 3 percent',
          ],
        },
      },
      {
        code: {
          title: 'Your résumé line',
          kind: 'write',
          prompt: 'Write the résumé line for your project: one or two sentences, a strong verb first, what you built, and at least one number.',
          starter: 'I did a project about a mine.',
          tests: [
            { name: '12 to 45 words', words: [12, 45] },
            { name: 'one or two sentences', sentences: [1, 2] },
            { name: 'starts with a strong verb', uses: '^\\s*(Built|Modeled|Reviewed|Checked|Created|Developed|Analyzed|Reproduced|Audited)\\b' },
            { name: 'has at least one number', uses: '\\d' },
            { name: 'says what you built', uses: 'model|NPV|cash flow|mine plan', flags: 'i' },
          ],
          hints: [
            'Start with a verb like Built or Reviewed, not "I".',
            'Name the mine’s size or type and a number you can stand behind, like how close your NPV came to the report.',
          ],
          solution: 'Built a cash-flow model of a 5 Mt/yr copper mine from its public SEC technical report and reproduced its pre-tax NPV within 3 percent. Ran price, cost and capital sensitivities and wrote a two-page review memo.',
          review: 'A strong verb first, a concrete thing built, a true number, and nothing claimed that the sheet cannot show.',
          after: 'That line is true, and you can show the sheet behind it. That is what makes it worth having.',
        },
      },
      { say: 'Keep the line true and checkable. If someone asks to see the sheet, you can show it on your phone, right there.' },
      { say: 'In an interview, tell it as a short story: the situation, the task, what you did, and the result. People call that a STAR story.' },
      {
        check: {
          ask: 'An interviewer asks what went wrong in your project. Which answer is best?',
          replies: ['Nothing went wrong', 'I do not remember', 'The report was bad', 'My NPV was off; I traced it to short tons and a year-0 error, fixed both, got within 3%'],
          right: 3,
          why: 'Interviewers want to see how you find and fix mistakes. A specific slip, how you caught it, and what you changed is a strong answer.',
        },
      },
      { say: 'Send the memo to one reader who will read it: a teacher, a mining engineer you know, or your local SME section. Ask for one thing to improve.' },
      {
        say: 'What next? These are the real steps into the field in the U.S.',
        board: {
          title: 'What to learn next',
          lines: [
            'The FE exam, then the PE in Mining and Mineral Processing',
            'MSHA Part 48 training before you work at a mine',
            'SME: student membership, meetings, papers',
            'Planning software: Deswik, Vulcan, Datamine, Surpac',
          ],
        },
      },
      { say: 'You can now read a mine’s reports and ask good questions. That helps whether you plan mines, finance them, or regulate them.' },
      {
        explain: {
          ask: 'In your own words: what would you say about this project in one minute in an interview?',
          look: ['model', 'report', 'NPV', 'sensitivity', 'fixed'],
          model: 'I took a real mine’s public technical report and built my own cash-flow model from it. My first NPV was well off; I found a units slip and a year-0 error and got within 3 percent. Price was the biggest risk.',
        },
      },
      { pause: PAUSE },
      { say: 'That ends MINE 303. You chose methods, sized air and fleets, priced a mine and its closure, and checked a real plan. Well done.' },
    ],
    recap: [
      'A review memo puts the answer first: summary, method, findings, sensitivity, limits.',
      'One chart with a title that states the finding. Two pages at most.',
      'A résumé line: a strong verb, what you built, a true number. Tell it as a STAR story.',
      'Next in the U.S.: the FE and PE exams, MSHA Part 48 training, SME, and planning software.',
    ],
    words: [
      { term: 'review memo', means: 'a short report of an independent check, with the answer first' },
      { term: 'STAR story', means: 'an interview answer told as situation, task, action and result' },
      { term: 'FE exam', means: 'the Fundamentals of Engineering exam, the first step toward a PE license in the U.S.' },
      { term: 'SME', means: 'the Society for Mining, Metallurgy & Exploration, the main U.S. professional body for mining' },
    ],
    homework: {
      deed: 'Finish the memo, add the résumé line and send it to one reader',
      how: '1. Write the two-page review memo in the order from today: summary, method, findings, sensitivity, limits.\n2. Add the tornado chart with a title that states the finding.\n3. Write your résumé line and add it to your résumé or portfolio.\n4. Send the memo and the sheet to one reader (a teacher, a mining engineer or an SME student chapter) and ask for one thing to improve. Save their reply.',
      link: 'https://www.smenet.org/',
    },
  },
];

export const EXAM = [
  {
    ask: 'A pit must remove 60 million tonnes of waste to reach 12 million tonnes of ore. What is its stripping ratio?',
    replies: ['5', '0.2', '72', '48'],
    right: 0,
    why: 'Stripping ratio is waste divided by ore: 60 ÷ 12 = 5 tonnes of waste per tonne of ore. The reverse, 0.2, is ore per tonne of waste.',
  },
  {
    ask: 'A narrow rich vein runs steeply to 500 m deep in weak rock. Which method fits best?',
    replies: ['Longwall', 'Block caving', 'Strip mining', 'Cut-and-fill'],
    right: 3,
    why: 'Cut-and-fill backfills each slice, so weak rock stays held while a rich narrow vein is taken. The other three need flat seams or massive bodies.',
  },
  {
    ask: 'Ore earns $30 a tonne after the cost of mining and processing it. Waste costs $2 a tonne to mine. What is the break-even stripping ratio?',
    replies: ['60', '0.07', '15', '28'],
    right: 2,
    why: 'Break-even SR = ore margin ÷ waste cost = 30 ÷ 2 = 15. Beyond 15 tonnes of waste per tonne of ore, a tonne of ore loses money.',
  },
  {
    ask: 'A drift 5 m wide and 4 m high carries air at 2.5 m/s. What is the airflow?',
    replies: ['50 m³/s', '8 m³/s', '22.5 m³/s', '10 m³/s'],
    right: 0,
    why: 'Q = v × A = 2.5 × (5 × 4) = 2.5 × 20 = 50 m³/s. Adding instead of multiplying the sides gives the wrong area.',
  },
  {
    ask: 'A mine doubles its airflow in the same airways. About how does the pressure the fan must deliver change?',
    replies: ['It stays the same', 'It doubles', 'It halves', 'It goes up about four times'],
    right: 3,
    why: 'In turbulent flow, pressure rises with the square of the flow, so doubling the air takes about four times the pressure and much more power.',
  },
  {
    ask: 'A pump lifts 0.2 m³/s of water 150 m and is 70 percent efficient. About how much input power does it need? (Use 9.81.)',
    replies: ['294 kW', '420 kW', '206 kW', '29 kW'],
    right: 1,
    why: 'Hydraulic power = 9.81 × 0.2 × 150 = 294 kW. Divide by 0.70 for efficiency to get 420 kW. 294 kW alone ignores the pump’s losses.',
  },
  {
    ask: 'A truck carries 150 t, has a 25-minute cycle and works 50 minutes of each hour. What is its productivity?',
    replies: ['300 t/h', '360 t/h', '150 t/h', '125 t/h'],
    right: 0,
    why: 'Trips per hour = 50 ÷ 25 = 2. Then 2 × 150 = 300 tonnes per hour. Using 60 minutes would overstate it as 360.',
  },
  {
    ask: 'A block model slice has blocks of 0.2, 0.7, 0.4 and 1.1 percent copper. At a 0.5 percent cutoff, how many blocks are ore?',
    replies: ['4', '3', '1', '2'],
    right: 3,
    why: 'Only the 0.7 and 1.1 blocks pass the 0.5 cutoff, so two are ore. The 0.2 and 0.4 blocks are waste even though they carry some metal.',
  },
  {
    ask: '100,000 t of ore at 3.0 percent grade is mined with 25 percent waste dilution at zero grade. What is the mined grade?',
    replies: ['3.75%', '2.4%', '2.25%', '3.0%'],
    right: 1,
    why: 'Mined tonnes = 125,000. The metal stays at 3,000 t, so grade = 3,000 ÷ 125,000 = 2.4 percent. More tonnes spread the same metal.',
  },
  {
    ask: 'Which step in a safety plan is the strongest protection against a known hazard?',
    replies: ['Issue personal protective equipment', 'Post a warning sign', 'Remove or drain the hazard', 'Train workers to be careful'],
    right: 2,
    why: 'Removing the hazard protects everyone and depends on nobody remembering anything. Signs, training and equipment are weaker layers that come after.',
  },
  {
    ask: 'A pit mines ore at $2 a tonne and processes it at $10 a tonne. The stripping ratio is 3, and waste costs $2 a tonne. What does a tonne of ore cost, waste included?',
    replies: ['$14', '$18', '$15', '$36'],
    right: 1,
    why: 'Waste per tonne of ore = 3 × $2 = $6. Total = $2 + $10 + $6 = $18. Adding just one tonne of waste gives $14, which forgets the stripping ratio.',
  },
  {
    ask: 'A heading runs diesel machines totaling 900 kW at once. Using a design figure of 0.06 m³/s per kW, how much air must reach it?',
    replies: ['15 m³/s', '5.4 m³/s', '90 m³/s', '54 m³/s'],
    right: 3,
    why: 'Air = 900 × 0.06 = 54 m³/s at the heading. The fan must move more than that, to cover leakage.',
  },
  {
    ask: 'A fan gives 1.0 kPa at 40 m³/s. The plan now needs 60 m³/s through the same airways. About what pressure must the fan deliver?',
    replies: ['2.25 kPa', '1.5 kPa', '3.38 kPa', '1.0 kPa'],
    right: 0,
    why: 'Pressure goes with the square of the flow ratio: (60 ÷ 40)² = 2.25, so 1.0 × 2.25 = 2.25 kPa. 3.38 is the cube, which is how power changes.',
  },
  {
    ask: 'A pit needs 17 trucks running, and availability is 85 percent. How many trucks must the mine own?',
    replies: ['17', '18', '20', '15'],
    right: 2,
    why: 'Owned = running ÷ availability = 17 ÷ 0.85 = 20. Owning only 17 leaves the plan short whenever a truck is in the shop.',
  },
  {
    ask: 'One shovel loads a truck in 3 minutes. Eight trucks run a 30-minute cycle. What is the match factor, and who waits?',
    replies: ['1.25; the trucks queue', '0.8; the trucks queue', '0.8; the shovel waits', '1.0; nobody waits'],
    right: 2,
    why: 'MF = 8 × 3 ÷ (1 × 30) = 0.8. Under 1, the trucks cannot keep the shovel busy, so the shovel waits between loads.',
  },
  {
    ask: 'In a spreadsheet, B1 holds the year-0 capital and B2:B11 hold years 1 to 10. Which formula gives the right NPV at 8 percent?',
    replies: ['=B1 + NPV(8%, B2:B11)', '=NPV(8%, B1:B11)', '=SUM(B1:B11)', '=NPV(8%, B2:B11) − B1'],
    right: 0,
    why: 'The NPV function treats its first value as a year away. Year 0 is already in today’s money, so it is added outside the function as it stands.',
  },
  {
    ask: 'Processing and overhead cost $15 a tonne. Copper is $10 a kg and recovery is 75 percent. What is the break-even cutoff grade? (1 percent = 10 kg per tonne.)',
    replies: ['0.15% Cu', '2% Cu', '0.11% Cu', '0.20% Cu'],
    right: 3,
    why: 'Cutoff = 15 ÷ (10 × 0.75) = 2 kg of copper per tonne, which is 0.20 percent. Forgetting the recovery gives 0.15 percent.',
  },
  {
    ask: 'In a U.S. metal or nonmetal mine, when must a workplace be examined for hazards?',
    replies: ['Once a month, by a safety inspector', 'Each working place, each shift, before miners start work', 'Only after an accident', 'Once a year, at the annual refresher'],
    right: 1,
    why: 'A competent person examines each working place every shift before work begins, and the exam is recorded with the hazards found and what was done.',
  },
  {
    ask: 'Under the SEC’s S-K 1300 rules, which is true of mineral reserves?',
    replies: ['They need at least a prefeasibility study, and inferred resource never counts', 'Any drilled tonnes may be called reserves', 'A positive NPV in a scoping study makes them reserves', 'The company may report them without a qualified person'],
    right: 0,
    why: 'Reserves need at least a prefeasibility study and come only from measured and indicated resource. A qualified person signs for them.',
  },
  {
    ask: 'Direct reclamation work is $4.0 million. Add 10% mobilization and 15% engineering, both on the direct cost, then 10% contingency on that subtotal. What is the bond?',
    replies: ['$5.0 million', '$5.4 million', '$4.4 million', '$5.5 million'],
    right: 3,
    why: '4.0 × (1 + 0.10 + 0.15) = $5.0 M. Contingency = 10% of 5.0 = $0.5 M, so the bond is $5.5 million. Adding 35% to 4.0 gives 5.4, which skips the step.',
  },
];
