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
              replies: ['Leave it, air will diffuse in', 'Run an auxiliary fan and duct to the face', 'Open it into the return'],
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
          why: 'Old maps are often wrong. Drilling probe holes ahead tells you where the water is before the face breaks through. Quecreek is why that rule is taught.',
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
    replies: ['Issue personal protective equipment', 'Remove or drain the hazard', 'Post a warning sign', 'Train workers to be careful'],
    right: 1,
    why: 'Removing the hazard protects everyone and depends on nobody remembering anything. Signs, training and equipment are weaker layers that come after.',
  },
];
