// AE 301 — Building Mechanical Systems (HVAC). Professor Meena Seshadri, the
// Cutaway Room (the Sawtooth Studios). Heating and cooling loads, the
// psychrometric chart, ducts, fans and air handlers, and the plant: chillers,
// boilers, heat pumps and fresh air. Its stations: 0 the demonstration table
// (the sling psychrometer and the chilled can), 1 the wall section (Soren: the
// wall's heat flow and the leak at the outlet), 2 the mechanical bay (Pilar:
// the air handler, its manometer and its outside-air damper). The shape of a
// lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'ae301-1',
    title: 'Heating and cooling loads: where the heat comes from',
    minutes: 14,
    goals: [
      'Add up the conduction, air-leak and internal heat flows into a room',
      'Estimate a room’s heating load with Q = A × ΔT ÷ R',
      'Turn a cooling load in Btu/h into tons of air conditioning',
    ],
    steps: [
      {
        say: 'Welcome to the Cutaway Room. I’m Professor Seshadri. Everything you see here was built to be cut open, so you can see where heat goes.',
        board: {
          title: 'AE 301 · Lesson 1: Heating and cooling loads',
          lines: [
            'A load is the heat to add or remove, in Btu per hour',
            'Heat moves through the walls, with the air, and from inside',
            'Size the equipment to the load, never the other way round',
            'Today: how big, and how to find out',
          ],
        },
      },
      { say: 'A building is a box we keep at about 72°F while the weather tries to change it. The load is how hard the weather, and the people, push.' },
      {
        say: 'Heat gets in or out four ways. Through the shell by conduction. With the air that leaks or is brought in. From the sun. And from things inside.',
        board: {
          title: 'Where the heat comes from',
          lines: [
            '1. Conduction: through walls, roof, floor, glass',
            '2. Air: infiltration (leaks) and ventilation air',
            '3. Sun through windows, and the roof and walls it warms',
            '4. Inside: people, lights, computers, cooking',
            'Heating loads are mostly 1 and 2. Cooling loads add 3 and 4.',
          ],
        },
      },
      { say: 'You know conduction from thermodynamics: heat flow equals area times temperature difference, divided by the thermal resistance, R.' },
      {
        say: 'In U.S. units R is in ft²·°F·h per Btu, and the answer comes out in Btu per hour. Here is one wall, worked through.',
        board: {
          title: 'Worked example: one wall',
          lines: [
            'Q = A × ΔT ÷ R   (Btu/h)',
            'Wall 200 ft² · R-15 whole wall · 70°F in, 20°F out',
            'ΔT = 70 − 20 = 50°F',
            'Q = 200 × 50 ÷ 15 = 667 Btu/h',
            'U = 1 ÷ R, so Q = U × A × ΔT',
          ],
        },
      },
      { say: 'Notice what matters. Double the R and the loss halves. A window at R-1 loses fifteen times what that wall does, square foot for square foot.' },
      {
        check: {
          ask: 'A 100 ft² wall of R-20 and a 100 ft² single-pane window of R-1 face the same 30°F difference. Which loses more heat, and about how much more?',
          replies: ['The wall, because it is thicker', 'The window, about 20 times as much', 'The window, about twice as much', 'They lose the same, since the area is the same'],
          right: 1,
          why: 'Q = A × ΔT ÷ R. The wall loses 100 × 30 ÷ 20 = 150 Btu/h. The window loses 100 × 30 ÷ 1 = 3,000 Btu/h, twenty times more.',
        },
      },
      {
        lab: {
          title: 'Reading a wall with a thermometer',
          at: 1,
          intro: 'Come to the wall section. Soren has the cold box running: 20°F on the outside, 70°F on the room side. Bring the pocket thermometer.',
          steps: [
            {
              do: 'Read the wall between the studs',
              see: 'You point the infrared thermometer at the drywall over the insulated cavity. It reads 67°F, close to the room, because the insulation is slowing the heat.',
            },
            {
              do: 'Read the wall over a stud',
              see: 'Over a framing stud the drywall reads 64°F. That strip is colder because wood is a much poorer insulator than the batt beside it.',
            },
            {
              do: 'Compare the two strips',
              ask: 'Per square foot, which strip of this wall loses more heat?',
              replies: ['The strip over the stud', 'The strip over the insulation', 'Both lose the same heat'],
              right: 0,
              why: 'A 3½-inch stud is only about R-4 at an inch of wood per R-1. The cavity is about R-13. A lower R means a higher Q, so the stud strip leaks more.',
            },
            {
              do: 'Hold a smoke pencil at an outlet',
              see: 'The smoke streams sideways into the outlet box and vanishes. Cold air is pouring in through the hole in the wall behind the plate.',
            },
            {
              do: 'Name the load that leak adds',
              ask: 'Which load does that leak add?',
              replies: ['A conduction load through the outlet', 'An infiltration load: air to be heated or cooled, and dried or humidified', 'None: a hole that small cannot matter'],
              right: 1,
              why: 'Outside air that sneaks in must be brought to room temperature, and in summer dried. That is an infiltration load, and many small leaks add up.',
            },
          ],
          record: 'In your own words: how did this wall show you heat lost by conduction, and how did it show you heat lost with leaking air?',
          after: 'Real load calculations do this for every wall, window and leak. The software only does the adding.',
        },
      },
      { say: 'Leaks and ventilation carry heat with the air itself. A cubic foot of air weighs 0.075 pounds, and warming a pound one degree takes 0.24 Btu.' },
      {
        say: 'Multiply by 60 minutes an hour and you get a constant worth memorizing. It is for sensible heat, the part you can feel on a thermometer.',
        board: {
          title: 'Air loads, sensible heat',
          lines: [
            '0.075 lb/ft³ × 60 min/h × 0.24 Btu/lb·°F = 1.08',
            'Q = 1.08 × cfm × ΔT   (Btu/h)',
            '50 cfm of leaks, ΔT = 40°F:',
            'Q = 1.08 × 50 × 40 = 2,160 Btu/h',
          ],
        },
      },
      { say: 'That is more than three of the walls we just computed, from only 50 cubic feet a minute. Air sealing is some of the cheapest load reduction there is.' },
      {
        say: 'Cooling adds the sun and the inside. Sun through glass is the area times the glass’s solar heat gain coefficient, SHGC, times the solar intensity.',
        board: {
          title: 'Cooling load extras',
          lines: [
            'Sun: Q = A × SHGC × solar (a west window: ~200 Btu/h·ft²)',
            '30 ft² window, SHGC 0.25: 30 × 0.25 × 200 = 1,500 Btu/h',
            'Person at a desk: about 250 sensible + 200 latent Btu/h',
            'Electricity: 1 W = 3.41 Btu/h',
          ],
        },
      },
      { say: 'Latent heat is moisture: breath, cooking, humid air coming in. It takes energy to wring it out of the air, though it does not move the thermometer.' },
      {
        check: {
          ask: 'A 400-watt desktop and monitor run all day in a small office. About how much heat do they add, in Btu per hour?',
          replies: ['About 120 Btu/h', 'About 400 Btu/h', 'About 1,360 Btu/h', 'None; electricity is not heat'],
          right: 2,
          why: 'Nearly all the power a computer draws ends up as heat in the room. 400 W × 3.41 Btu/h per W is about 1,364 Btu/h.',
        },
      },
      { say: 'One last unit. Cooling equipment is sold in tons. A ton is 12,000 Btu/h, which is the cooling of melting a ton of ice over a day.' },
      {
        solve: {
          title: 'The room’s heating load',
          prompt: 'A room has 300 ft² of wall at R-15 and 40 ft² of window at U = 0.30 Btu/h·ft²·°F. It is 30°F outside and 70°F inside. What is the conduction heat loss?',
          answer: 1280,
          tolerance: 10,
          unit: 'Btu/h',
          hints: [
            'Work each piece as A ÷ R (or A × U), a number in Btu/h per degree. Add them. Then multiply once by ΔT = 40°F.',
            'Walls: 300 ÷ 15 = 20. Windows: 40 × 0.30 = 12. Together 32 Btu/h per °F. Now × 40.',
          ],
          solution: 'Walls: 300 ÷ 15 = 20 Btu/h·°F. Window: 40 × 0.30 = 12. Sum = 32. ΔT = 70 − 30 = 40°F. Q = 32 × 40 = 1,280 Btu/h. The 40 ft² window loses more than half what 300 ft² of wall does.',
          after: 'Add the infiltration and the roof and floor, and you have the room’s design load.',
        },
      },
      { note: { prompt: 'In your own words: why is a cooling load harder to calculate than a heating load?', example: 'Heating is mostly conduction and leaks. Cooling also has the sun, the people and the machines, and moisture.' } },
      { pause: PAUSE },
      { say: 'Next time we study the air itself. The chart for that is the most useful picture in this whole field.' },
    ],
    recap: [
      'Heat reaches a room by conduction, with moving air, and from sun and from inside. Equipment is sized to the sum.',
      'Conduction: Q = A × ΔT ÷ R, in Btu/h. Air: Q = 1.08 × cfm × ΔT for the temperature part.',
      'Windows and leaks lose far more than their share. A square foot of R-1 glass equals about twenty of R-20 wall.',
      'One ton of cooling is 12,000 Btu/h. A computer’s watts times 3.41 are its Btu/h.',
    ],
    words: [
      { term: 'load', means: 'the heat per hour that equipment must add or remove to hold a room at its set temperature' },
      { term: 'Btu', means: 'British thermal unit: the heat to warm a pound of water one degree Fahrenheit' },
      { term: 'infiltration', means: 'outside air that leaks into a building through cracks and gaps' },
      { term: 'sensible heat', means: 'heat that changes the temperature of air, as a thermometer shows' },
      { term: 'latent heat', means: 'heat tied up in moisture; removing water vapor from air takes it' },
      { term: 'SHGC', means: 'solar heat gain coefficient: the share of the sun’s heat a window lets in' },
      { term: 'ton (cooling)', means: '12,000 Btu per hour of cooling' },
    ],
    homework: {
      deed: 'Estimate the heat loss of one room in your home',
      how: 'Pick a room with an outside wall. Measure the wall and window areas in square feet. Assume R-13 for the wall and R-1 for a single-pane window (R-2 if double). Pick a cold day, subtract the outdoor from the indoor temperature, and work out Q = A × ΔT ÷ R for each, then add. Which part of the room loses the most?',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'ae301-2',
    title: 'Psychrometrics: air, moisture and comfort',
    minutes: 14,
    goals: [
      'Read dry-bulb, wet-bulb, dew point, humidity ratio and enthalpy off the chart',
      'Trace heating, cooling and dehumidifying as paths on the chart',
      'Find a coil’s total load from its air flow and enthalpy change',
    ],
    steps: [
      {
        say: 'Today, the air itself. Air is dry air plus water vapor, and the water is half of an air conditioner’s job. Psychrometrics studies that mixture.',
        board: {
          title: 'AE 301 · Lesson 2: Psychrometrics',
          lines: [
            'Air = dry air + water vapor',
            'Dry-bulb, wet-bulb, dew point, humidity',
            'The chart shows every state of air at one glance',
            'A process is a line drawn on it',
          ],
        },
      },
      {
        say: 'Start with what a thermometer cannot tell you. Two rooms at 75°F can feel wildly different. The difference is how much water the air holds.',
        board: {
          title: 'The properties',
          lines: [
            'Dry-bulb (db): the ordinary temperature',
            'Humidity ratio W: pounds of water per pound of dry air',
            'Relative humidity: how full the air is, at that temperature',
            'Dew point: the temperature where water starts to condense',
            'Enthalpy h: Btu per pound of dry air, heat and moisture',
          ],
        },
      },
      { say: 'Warm air holds more water than cold air. Relative humidity is the water present divided by what the air could hold at that temperature.' },
      { say: 'Cool a parcel of air without adding water and its relative humidity climbs. At the dew point it is 100%, and dew forms on the coolest surface.' },
      {
        say: 'On the chart, temperature runs along the bottom and humidity ratio up the right side. The curve at the top left is 100% humidity: saturation.',
        board: {
          title: 'Reading the chart',
          lines: [
            'Across (left to right): dry-bulb temperature',
            'Up: humidity ratio W (or grains per pound; 7,000 gr = 1 lb)',
            'Curve at the top-left: saturation, 100% RH, db = dew point',
            'Slanted lines: wet-bulb and enthalpy',
            '75°F, 50% RH: dew point 55°F, W = 0.0092, h = 28 Btu/lb',
          ],
        },
      },
      {
        check: {
          ask: 'Air at 75°F and 50% relative humidity is cooled to 60°F with nothing added or removed. Which happens to its relative humidity?',
          replies: ['It falls below 50%', 'It stays at 50%', 'It rises above 50%', 'It rises to exactly 100%'],
          right: 2,
          why: 'The water content is unchanged but colder air can hold less, so the same water fills more of the capacity. The air would reach 100% only at its 55°F dew point.',
        },
      },
      {
        lab: {
          title: 'Wet-bulb, dry-bulb and dew point',
          at: 0,
          intro: 'Come to the demonstration table. A sling psychrometer and a chilled can are laid out. We are going to measure the air in this room.',
          steps: [
            {
              do: 'Spin the sling psychrometer',
              see: 'You whirl it for a minute. The dry thermometer reads 75°F. The one with the wet sock settles lower, at 62°F, because evaporation cools it.',
            },
            {
              do: 'Find the state on the chart',
              ask: 'A db of 75°F and a wet-bulb of 62°F: about what relative humidity?',
              replies: ['About 50%', 'About 20%', 'About 85%'],
              right: 0,
              why: 'The 13-degree gap is moderate. On the chart the 75/62 point falls near the 50% curve. A drier room would have a bigger gap, a damp one almost none.',
            },
            {
              do: 'Drop ice in the polished can',
              see: 'As the water in the can cools, the shiny side stays clear. At 55°F a thin fog suddenly clouds the metal. That is the dew point.',
            },
            {
              do: 'Warm the room, adding no water',
              ask: 'The room warms from 75°F to 80°F with no moisture added. What happens to the dew point and the relative humidity?',
              replies: ['The dew point stays at 55°F; the RH falls', 'The dew point rises; the RH stays the same', 'Both stay exactly as they were'],
              right: 0,
              why: 'The dew point depends on the water in the air, and none was added. The same water in warmer air fills less of its capacity, so the relative humidity drops.',
            },
          ],
          record: 'In your own words: how can a wet thermometer read colder than a dry one in the same air?',
          after: 'A dew-point thermometer and a sling are how technicians check humidity on a real job.',
        },
      },
      { say: 'Now processes. Every HVAC job is a move on this chart. Heat air with a furnace coil, and it travels straight to the right.' },
      {
        say: 'No water is added or removed, so humidity ratio stays put. Cool it with a dry coil and it travels left. The paths are lines you can draw with a ruler.',
        board: {
          title: 'Processes on the chart',
          lines: [
            'Sensible heating: straight right (W constant)',
            'Sensible cooling: straight left, until saturation',
            'Cooling and dehumidifying: down and left, water drips off',
            'Humidifying: up. Steam goes straight up, a spray up and left',
            'Mixing two airstreams: a straight line between them',
          ],
        },
      },
      { say: 'Here is the key idea. If a coil’s surface is colder than the air’s dew point, water condenses on it. The air leaves colder and drier.' },
      {
        check: {
          ask: 'Room air has a dew point of 55°F. A cooling coil runs at 45°F. What does the air going over it lose?',
          replies: ['Only temperature, since the coil is dry', 'Temperature and moisture', 'Only moisture, never temperature', 'Neither, because air is not touched by the coil'],
          right: 1,
          why: 'The coil is colder than the dew point, so water condenses and drips into the pan. Sensible heat and latent heat are both removed.',
        },
      },
      {
        say: 'Heat and moisture add up in one number, enthalpy. It is the same bookkeeping we used for sensible heat, with h in place of temperature.',
        board: {
          title: 'Air loads from the chart',
          lines: [
            'Total: Q = 4.5 × cfm × Δh   (Btu/h)',
            'Sensible: Q = 1.08 × cfm × ΔT',
            'Latent: Q = 0.68 × cfm × ΔW (ΔW in grains per lb)',
            'Total = sensible + latent',
            'Sensible heat ratio SHR = sensible ÷ total',
          ],
        },
      },
      { say: 'The 4.5 is 1.08’s cousin: 0.075 pounds per cubic foot times 60 minutes. Multiply by the enthalpy change per pound and you have Btu per hour.' },
      {
        say: 'A worked case. Return air at 75°F and 50% (h = 28.1) is cooled to 55°F saturated (h = 23.2). That is Δh = 4.9 Btu/lb. At 1,000 cfm it is 22,000 Btu/h.',
        board: {
          title: 'Worked coil load',
          lines: [
            'Enter: 75°F db, 50% RH → h = 28.1 Btu/lb',
            'Leave: 55°F, saturated → h = 23.2 Btu/lb',
            'Δh = 4.9 Btu/lb',
            'Q = 4.5 × 1,000 × 4.9 = 22,050 Btu/h',
            '≈ 1.8 tons',
          ],
        },
      },
      {
        solve: {
          title: 'A cooling coil’s total load',
          prompt: 'A coil cools 800 cfm of mixed air. The air enters at h = 31.5 Btu/lb and leaves at h = 24.0 Btu/lb. What total load does the coil carry?',
          answer: 27000,
          tolerance: 150,
          unit: 'Btu/h',
          hints: [
            'First the enthalpy change: 31.5 − 24.0 = ? Then use Q = 4.5 × cfm × Δh.',
            'Δh = 7.5 Btu/lb. Now 4.5 × 800 × 7.5.',
          ],
          solution: 'Δh = 31.5 − 24.0 = 7.5 Btu/lb. Q = 4.5 × 800 × 7.5 = 27,000 Btu/h. That is 27,000 ÷ 12,000 = 2.25 tons.',
          after: 'Part of that is sensible and part latent. The chart splits them, but the total comes from Δh alone.',
        },
      },
      { say: 'Last, comfort. Offices usually aim for the low-to-mid 70s °F and roughly 30 to 60% relative humidity. Outside that range, people complain.' },
      {
        explain: {
          ask: 'In your own words: why does an oversized air conditioner leave a room cool but clammy?',
          look: ['short', 'cycles', 'humidity', 'coil', 'moisture'],
          model: 'An oversized unit cools the air fast, reaches the thermostat setting and shuts off before the coil has run long enough to condense much water. The temperature is right but the moisture was never removed, so the room feels clammy.',
        },
      },
      { pause: PAUSE },
      { say: 'Next, how we move all this air around a building: ducts, fans and air handlers.' },
    ],
    recap: [
      'Air is dry air plus vapor. Dry-bulb, dew point, humidity ratio, relative humidity and enthalpy are all points on one chart.',
      'Heating moves a point right, cooling left. Below the dew point a coil also condenses water, moving the point down.',
      'Total coil load: Q = 4.5 × cfm × Δh. Sensible is 1.08 × cfm × ΔT, and latent is the rest.',
      'Oversized equipment cools without dehumidifying. Right-sizing is a comfort issue, not only a cost issue.',
    ],
    words: [
      { term: 'dry-bulb temperature', means: 'the ordinary air temperature, read on a dry thermometer' },
      { term: 'wet-bulb temperature', means: 'what a wet-wrapped thermometer reads; evaporation cools it, so it falls with dry air' },
      { term: 'dew point', means: 'the temperature at which air is saturated and water starts to condense' },
      { term: 'humidity ratio', means: 'pounds (or grains) of water vapor per pound of dry air' },
      { term: 'relative humidity', means: 'water vapor present as a share of what the air could hold at that temperature' },
      { term: 'enthalpy', means: 'the total heat in a pound of air, sensible and latent together, in Btu per pound' },
      { term: 'psychrometric chart', means: 'a graph that shows every state of moist air and the paths between them' },
    ],
    homework: {
      deed: 'Find your home’s dew point and relative humidity today',
      how: 'Look up the dew point and relative humidity in your area on a weather site, or read the humidity from a cheap hygrometer indoors. Open a free psychrometric chart (search for one online), find the state, and read the humidity ratio. Then trace what happens to the relative humidity if the same air is heated by 10°F.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'ae301-3',
    title: 'Air systems: ducts, fans and air handlers',
    minutes: 14,
    goals: [
      'Find the air flow a room needs from its load and supply temperature',
      'Size a round duct from flow and velocity',
      'Use fan laws and pressure to predict how a fan and duct system will run',
    ],
    steps: [
      {
        say: 'Last time we found how much heat and moisture to move. Now we move it, with air, through ducts. Pilar’s air handler in the bay is the heart of it.',
        board: {
          title: 'AE 301 · Lesson 3: Air systems',
          lines: [
            'Air carries heat: how much air does a room need?',
            'Ducts: size by flow and velocity',
            'Fans: they must push against the system',
            'The fan laws predict a change of speed',
          ],
        },
      },
      { say: 'Start with the question a room asks. A cooling load of 9,000 Btu/h sensible must be met by air supplied colder than the room.' },
      {
        say: 'Use the sensible formula backward. Supply air about 20°F colder than the room is a common design. Solve Q = 1.08 × cfm × ΔT for the flow.',
        board: {
          title: 'How much air?',
          lines: [
            'cfm = Q ÷ (1.08 × ΔT)',
            'Room sensible load 9,000 Btu/h, ΔT = 20°F',
            'cfm = 9,000 ÷ (1.08 × 20) = 417 cfm',
            'Rule of thumb: about 400 cfm per ton of cooling',
          ],
        },
      },
      { say: 'The rule of thumb is that arithmetic in disguise: one ton, three-quarters of it sensible, 20 degrees of drop, comes to about 400 cfm.' },
      {
        check: {
          ask: 'A room has a sensible cooling load of 5,400 Btu/h and is supplied with 55°F air in a 75°F room. About how much air does it need?',
          replies: ['About 250 cfm', 'About 5,000 cfm', 'About 100 cfm', 'About 1,170 cfm'],
          right: 0,
          why: 'ΔT = 75 − 55 = 20°F. cfm = 5,400 ÷ (1.08 × 20) = 250. Dividing by only 1.08 would give 5,000, a sign the ΔT was forgotten.',
        },
      },
      { say: 'Next, the duct. Air flow equals velocity times area: cfm is feet per minute times square feet. Choose a sensible velocity and the area follows.' },
      {
        say: 'Faster air needs a smaller duct but makes noise and burns fan energy. In homes, main ducts often run 600 to 900 feet per minute and branches slower.',
        board: {
          title: 'Sizing a round duct',
          lines: [
            'cfm = velocity (fpm) × area (ft²)',
            'Area = cfm ÷ fpm. Round: A = π d² ÷ 4',
            'd = √(4A ÷ π)  (in feet; × 12 for inches)',
            '400 cfm at 700 fpm: A = 0.571 ft², d = 10.2 in',
            'Use the next size, 10 in: 733 fpm',
          ],
        },
      },
      { say: 'Engineers also use a friction chart, or ductulator, to hold the pressure drop to a steady rate along the run. Velocity is the quick check.' },
      {
        lab: {
          title: 'The air handler and its duct',
          at: 2,
          intro: 'Come to the mechanical bay. Pilar has the air handler running with a manometer on the supply plenum. Watch the numbers, not the noise.',
          steps: [
            {
              do: 'Read the airflow and the plenum pressure',
              see: 'The meter reads 1,200 cfm. The manometer shows 0.50 inches of water column, the pressure the fan makes against the ducts, filter and coil.',
            },
            {
              do: 'Compute the trunk’s air speed',
              ask: 'The air moves through a 14-inch round trunk duct. About how fast is it going?',
              replies: ['About 1,120 fpm', 'About 880 fpm', 'About 280 fpm'],
              right: 0,
              why: 'Area = π × (14 ÷ 12)² ÷ 4 = 1.07 ft². 1,200 ÷ 1.07 = 1,120 fpm. Forgetting the π ÷ 4 gives 880; using the diameter as the radius gives 280.',
            },
            {
              do: 'Half-close a supply damper',
              see: 'The plenum pressure creeps up toward 0.65 in. and the flow drops to about 1,100 cfm. You made the system harder to push air through.',
            },
            {
              do: 'Raise the fan speed 20%',
              ask: 'The fan speeds up 20%. About what happens to its power draw?',
              replies: ['Rises 20%', 'Rises 44%', 'Rises about 73%'],
              right: 2,
              why: 'Fan power goes with the cube of speed: 1.2³ = 1.73. Flow rises 20% and pressure 44% (1.2² = 1.44), but power jumps by about 73%.',
            },
          ],
          record: 'In your own words: why does closing a damper make the pressure go up and the flow go down?',
          after: 'Pilar wrote a number from that gauge on the unit’s label. A commissioning agent does this on every system.',
        },
      },
      { say: 'What you just saw is the system curve meeting the fan curve. The ducts, filter and coil resist more as the flow rises.' },
      {
        say: 'Resistance climbs with the square of flow. The fan’s own pressure falls as flow rises. Where the two lines cross is where the system actually runs.',
        board: {
          title: 'Fan laws (same fan, new speed)',
          lines: [
            'Flow ∝ speed: cfm₂ = cfm₁ × (rpm₂ ÷ rpm₁)',
            'Pressure ∝ speed²',
            'Power ∝ speed³',
            'System curve: pressure ∝ flow²',
            'Fan power (hp) = cfm × in. wg ÷ (6356 × efficiency)',
          ],
        },
      },
      { say: 'The cube law is why variable-speed fans save so much. Slow a fan to 80% and it moves 80% of the air for about half the power.' },
      {
        check: {
          ask: 'A fan runs at 1,000 rpm moving 2,000 cfm. You slow it to 800 rpm. About how much air does it now move?',
          replies: ['About 1,000 cfm', 'About 1,280 cfm', 'About 1,600 cfm', 'About 1,500 cfm'],
          right: 2,
          why: 'Flow is proportional to speed: 2,000 × 0.8 = 1,600 cfm. Pressure would drop to 64% and power to about 51%.',
        },
      },
      { say: 'To pick an air handler you need two numbers: the cfm, and the external static pressure the ducts will make. Then read the maker’s fan table.' },
      { say: 'Real ducts leak, too. Leaky ducts in an attic can waste a large share of the air before it reaches a room. Seal joints with mastic.' },
      {
        solve: {
          title: 'Sizing a round duct',
          prompt: 'A branch must carry 800 cfm at no more than 1,000 feet per minute. What round duct diameter, in inches, is needed (before rounding up to a stock size)?',
          answer: 12.1,
          tolerance: 0.2,
          unit: 'inches',
          hints: [
            'Area = cfm ÷ velocity = 800 ÷ 1,000, in square feet. Then d = √(4A ÷ π).',
            'A = 0.8 ft². d = √(3.2 ÷ π) = √1.019 ≈ 1.01 ft. Multiply by 12.',
          ],
          solution: 'A = 800 ÷ 1,000 = 0.80 ft². d = √(4 × 0.80 ÷ π) = √1.019 = 1.009 ft = 12.1 in. A 12-inch duct would run at 1,019 fpm, just over the limit, so you would buy 13 inches (868 fpm).',
          after: 'Round up when velocity must stay under the limit. A slightly bigger duct costs little.',
        },
      },
      { note: { prompt: 'In your own words: name three things in a duct system that resist air flow, and what a fan law says about changing its speed.', example: 'Filter, coil, ductwork and fittings resist. Speed up the fan and pressure rises with the square, power with the cube.' } },
      { pause: PAUSE },
      { say: 'Next: where the hot and cold come from. The plant: chillers, boilers and heat pumps, and the fresh air we must always bring in.' },
    ],
    recap: [
      'Air needed from a load: cfm = Q ÷ (1.08 × ΔT). About 400 cfm per ton is the shortcut it comes from.',
      'Duct area is cfm ÷ velocity. For a round duct, d = √(4A ÷ π).',
      'A fan runs where its curve crosses the system’s. A damper or dirty filter raises resistance and cuts flow.',
      'Fan laws: flow ∝ speed, pressure ∝ speed², power ∝ speed³. Slowing a fan saves far more than it loses.',
    ],
    words: [
      { term: 'cfm', means: 'cubic feet per minute: how much air moves' },
      { term: 'fpm', means: 'feet per minute: the speed of air in a duct' },
      { term: 'static pressure', means: 'the pressure a fan must push against to move air through the system, in inches of water' },
      { term: 'air handler', means: 'a cabinet with a fan, filter and coils that conditions and moves air through the ducts' },
      { term: 'system curve', means: 'a graph of the pressure a duct system needs at each flow' },
      { term: 'fan laws', means: 'rules that predict a fan’s flow, pressure and power when its speed changes' },
    ],
    homework: {
      deed: 'Estimate the air flow of one supply register at home',
      how: 'Hold a trash bag of known volume over a supply register and time how long air takes to fill it. Volume in cubic feet divided by minutes gives cfm. Then guess the room’s sensible cooling load at about 20 Btu/h per square foot of floor, divide by 1.08 × 20, and compare your two numbers.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'ae301-4',
    title: 'Chillers, boilers, heat pumps and fresh air',
    minutes: 14,
    goals: [
      'Compare the cooling and heating plant of a building, and read an efficiency rating',
      'Find the capacity of a chilled-water loop from its flow and temperature rise',
      'Set a space’s outdoor air with the ASHRAE 62.1 ventilation rate procedure',
    ],
    steps: [
      {
        say: 'We have the loads and the air. Now the machines that make hot and cold, and the air we must bring in. Pilar will help with the last part.',
        board: {
          title: 'AE 301 · Lesson 4: The plant and fresh air',
          lines: [
            'Boilers make heat, chillers make cold',
            'Heat pumps move heat, either direction',
            'Efficiency: COP, EER, AFUE',
            'Fresh air: the V in HVAC',
          ],
        },
      },
      { say: 'Big buildings do not put a furnace in every room. They make hot or chilled water in a plant room and pipe it to coils in air handlers.' },
      {
        say: 'Water carries heat very well. A gallon of water weighs 8.33 pounds, and each pound takes one Btu per degree. That gives a handy formula for pipes.',
        board: {
          title: 'Water loops',
          lines: [
            '8.33 lb/gal × 60 min/h × 1 Btu/lb·°F ≈ 500',
            'Q = 500 × gpm × ΔT   (Btu/h)',
            'Chilled water: 44°F out, 54°F back: ΔT = 10°F',
            'Tons = gpm × ΔT ÷ 24',
            '240 gpm × 10°F ÷ 24 = 100 tons',
          ],
        },
      },
      { say: 'A chiller is a refrigeration machine that cools water. Its heat has to go somewhere: out through a cooling tower, or straight into the outdoor air.' },
      { say: 'A boiler heats water, or makes steam, by burning fuel or with electric elements. A condensing boiler wrings out more heat from cool return water.' },
      {
        check: {
          ask: 'A chilled-water loop carries 300 gpm and warms from 44°F to 54°F going through the building. About how many tons of cooling is that?',
          replies: ['About 30 tons', 'About 125 tons', 'About 3,000 tons', 'About 12 tons'],
          right: 1,
          why: 'Tons = gpm × ΔT ÷ 24 = 300 × 10 ÷ 24 = 125. That is 1.5 million Btu/h at 12,000 Btu/h a ton. Dividing gpm by ΔT gives 30, a sign the units were mixed up.',
        },
      },
      {
        say: 'Now the heat pump. It uses electricity to move heat instead of making it: a refrigerator that can run backward, pulling heat from outdoor air.',
        board: {
          title: 'Efficiency ratings',
          lines: [
            'COP = heat moved ÷ energy used (no units)',
            'EER = Btu/h of cooling per watt; COP = EER ÷ 3.412',
            'SEER2 / HSPF2: the season’s average, for homes',
            'AFUE: share of a furnace’s fuel that becomes heat',
            'A 95% furnace: 0.95. A heat pump, COP 3: about 3× that',
          ],
        },
      },
      { say: 'A COP of 3 means three units of heat for every one unit of electricity. It beats resistance heat, which can only ever give one.' },
      { say: 'But COP falls as the outdoor air gets colder, because the pump works harder. Cold-climate models are built to hold up well below freezing.' },
      {
        lab: {
          title: 'Mixing fresh air with return air',
          at: 2,
          intro: 'Back to the mechanical bay. Pilar will set the outside-air damper and we will read the mixed-air temperature.',
          steps: [
            {
              do: 'Set the air handler: 95°F outside, 75°F room',
              see: 'Pilar shows you the two inlets: a return duct from the room at 75°F and an outside-air duct at 95°F, with a damper that sets how much of each.',
            },
            {
              do: 'Open the outside-air damper to 25%',
              ask: 'A quarter of the air is outdoor air at 95°F, the rest return at 75°F. What is the mixed-air temperature?',
              replies: ['80°F', '85°F', '95°F', '75°F'],
              right: 0,
              why: 'It is a weighted average: 0.25 × 95 + 0.75 × 75 = 23.75 + 56.25 = 80°F. The coil must cool air that is now 5°F warmer.',
            },
            {
              do: 'Change to a 55°F day',
              see: 'Outside it is now a crisp 55°F, cooler than the 75°F room. Pilar swings the damper to full open and shuts the coil off. The cold outdoor air does all the cooling.',
            },
            {
              do: 'Call this free cooling',
              ask: 'Why do engineers install this, called an economizer?',
              replies: ['Outdoor air can cool the building without running the chiller', 'It saves duct material', 'It makes the filters last longer'],
              right: 0,
              why: 'When outdoor air is cool and dry enough, bringing in more of it replaces mechanical cooling. In humid weather the controls hold the damper back.',
            },
          ],
          record: 'In your own words: why does a hot day raise the coil load even if the room stays the same?',
          after: 'Pilar checks that damper moves the right way every time. A backward one wastes a season’s energy.',
        },
      },
      { say: 'People need that outside air for what they breathe out and what the building gives off. Without it carbon dioxide, odors and pollutants build up.' },
      {
        say: 'ASHRAE Standard 62.1 gives a recipe: air per person plus air per square foot. Offices use 5 cfm per person and 0.06 cfm per square foot.',
        board: {
          title: 'Ventilation, ASHRAE 62.1',
          lines: [
            'Vbz = Rp × people + Ra × floor area',
            'Office: Rp = 5 cfm/person, Ra = 0.06 cfm/ft²',
            '1,000 ft², 10 people:',
            'Vbz = 5 × 10 + 0.06 × 1,000 = 110 cfm',
            'Other spaces use other rates. Check the standard’s table.',
          ],
        },
      },
      { say: 'That is the breathing-zone outdoor air, before any correction for how the air is delivered. Codes adopt the standard; check your local edition.' },
      { say: 'Ventilation air is a load. Bringing in 110 cfm on a 95°F day, for a 75°F room, adds 1.08 × 110 × 20 = 2,376 Btu/h sensible, plus moisture.' },
      { say: 'An energy recovery ventilator trades heat and moisture between outgoing and incoming air, so fresh air arrives close to room condition.' },
      {
        check: {
          ask: 'A heat pump has an EER of 10.2 in cooling. About what is its COP?',
          replies: ['About 0.33', 'About 3.0', 'About 35', 'About 10.2'],
          right: 1,
          why: 'COP = EER ÷ 3.412 because one watt is 3.412 Btu/h. 10.2 ÷ 3.412 is about 3.0.',
        },
      },
      {
        solve: {
          title: 'Outdoor air for an office floor',
          prompt: 'An open office has 2,000 ft² of floor and 15 people. Using Rp = 5 cfm per person and Ra = 0.06 cfm per ft², how much outdoor air does the breathing zone need?',
          answer: 195,
          tolerance: 1,
          unit: 'cfm',
          hints: [
            'Two parts: a people part, 5 × 15, and an area part, 0.06 × 2,000. Add them.',
            'People: 75 cfm. Area: 120 cfm. Total?',
          ],
          solution: 'People: 5 × 15 = 75 cfm. Area: 0.06 × 2,000 = 120 cfm. Vbz = 75 + 120 = 195 cfm. The floor area matters more than the headcount here.',
          after: 'If the room fills up, the people part grows. Demand-controlled ventilation tracks it with CO₂ sensors.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why can a heat pump with a COP of 3 cost less to run than a 95%-efficient gas furnace?',
          look: ['moves', 'heat', 'electricity', 'COP', 'makes'],
          model: 'A furnace can only turn fuel into heat, at best a little under one unit of heat per unit of fuel. A heat pump moves heat from outdoors, delivering about three units of heat for each unit of electricity. Prices of electricity and gas decide the cost, but the pump starts well ahead.',
        },
      },
      { pause: PAUSE },
      { say: 'That is the whole system: loads, air, ducts, plant and fresh air. Walk the next building you enter and name every part you can find.' },
    ],
    recap: [
      'Water loops carry heat: Q = 500 × gpm × ΔT, and tons = gpm × ΔT ÷ 24 for chilled water.',
      'A heat pump moves heat. COP is heat out ÷ energy in, and COP = EER ÷ 3.412. It falls as the outdoor air gets colder.',
      'Mixed-air temperature is a weighted average of return and outdoor air. An economizer cools free with cool outdoor air.',
      'ASHRAE 62.1: Vbz = Rp × people + Ra × area. An office uses 5 cfm per person and 0.06 per ft².',
    ],
    words: [
      { term: 'chiller', means: 'a refrigeration machine that cools the water piped through a building' },
      { term: 'boiler', means: 'a vessel that heats water, or makes steam, for heating a building' },
      { term: 'heat pump', means: 'a refrigeration machine that moves heat, and can run either direction' },
      { term: 'COP', means: 'coefficient of performance: heat moved divided by the energy used' },
      { term: 'EER', means: 'energy efficiency ratio: Btu/h of cooling per watt of power' },
      { term: 'economizer', means: 'controls that use cool outdoor air in place of mechanical cooling when conditions allow' },
      { term: 'ventilation rate procedure', means: 'the ASHRAE 62.1 method that sets outdoor air from people plus floor area' },
    ],
    homework: {
      deed: 'Find the efficiency ratings on your home’s equipment',
      how: 'Find the nameplate or yellow EnergyGuide label on your furnace, AC or heat pump (a photo from a manual or the maker’s website works). Write down its SEER, EER, HSPF or AFUE. If it has EER, convert it to COP by dividing by 3.412. Compare it to a modern unit’s rating.',
    },
  },
];

export const EXAM = [
  {
    ask: 'A 150 ft² wall of R-15 has 70°F inside and 10°F outside. What is its conduction heat loss?',
    replies: ['About 150 Btu/h', 'About 600 Btu/h', 'About 2,250 Btu/h', 'About 9,000 Btu/h'],
    right: 1,
    why: 'Q = A × ΔT ÷ R = 150 × 60 ÷ 15 = 600 Btu/h. The mistake of multiplying by R instead of dividing gives 135,000 — far too big.',
  },
  {
    ask: 'A house leaks 40 cfm of outdoor air on a day with a 50°F inside-outside difference. What sensible load does that leak add?',
    replies: ['About 40 Btu/h', 'About 21,600 Btu/h', 'About 800 Btu/h', 'About 2,160 Btu/h'],
    right: 3,
    why: 'Q = 1.08 × cfm × ΔT = 1.08 × 40 × 50 = 2,160 Btu/h. The 1.08 is 0.075 lb/ft³ × 60 min/h × 0.24 Btu/lb·°F.',
  },
  {
    ask: 'A building’s peak cooling load is 90,000 Btu/h. About how many tons of air conditioning is that?',
    replies: ['7.5 tons', '90 tons', '1,080,000 tons', '12 tons'],
    right: 0,
    why: 'One ton is 12,000 Btu/h. 90,000 ÷ 12,000 = 7.5 tons. Equipment comes in standard sizes, so you would then pick the nearest.',
  },
  {
    ask: 'A coil at 45°F cools air whose dew point is 55°F. What happens to the air’s moisture?',
    replies: ['It stays the same, since the coil only cools', 'It rises, because cold air holds more', 'Some condenses on the coil and drains away', 'It turns to ice on the coil at once'],
    right: 2,
    why: 'Any surface colder than the dew point collects water. The coil takes out latent heat as well as sensible heat, and the water drains off.',
  },
  {
    ask: 'Air is warmed from 55°F to 75°F in a duct heater with no moisture added. What does this do on the psychrometric chart?',
    replies: ['Moves it up the chart', 'Moves it left along a line', 'Moves it down toward saturation', 'Moves it right along a line of constant humidity ratio'],
    right: 3,
    why: 'Heating adds no water, so humidity ratio stays the same and the point moves straight to the right. The relative humidity falls as it goes.',
  },
  {
    ask: 'Air passes through a coil and drops 9 Btu/lb in enthalpy. The air flow is 1,000 cfm. What is the total coil load?',
    replies: ['About 9,000 Btu/h', 'About 40,500 Btu/h', 'About 4,000 Btu/h', 'About 10,800 Btu/h'],
    right: 1,
    why: 'Total load = 4.5 × cfm × Δh = 4.5 × 1,000 × 9 = 40,500 Btu/h, a little over 3 tons. The 4.5 is 0.075 lb/ft³ times 60 min/h.',
  },
  {
    ask: 'A room needs 900 cfm of supply air. A branch duct is to run at 900 fpm. What cross-section area does it need?',
    replies: ['1.0 ft²', '810,000 ft²', '0.5 ft²', '2.0 ft²'],
    right: 0,
    why: 'cfm = fpm × area, so area = 900 ÷ 900 = 1.0 ft². A round duct of that area is about 13.5 inches across.',
  },
  {
    ask: 'A fan moves 3,000 cfm at 1,000 rpm. If the speed is raised to 1,100 rpm, about what does the power do?',
    replies: ['It rises about 10%', 'It rises about 21%', 'It rises about 33%', 'It stays the same'],
    right: 2,
    why: 'Power goes with the cube of the speed: 1.1³ is about 1.33, so about 33% more. Flow rises 10% and pressure 21%.',
  },
  {
    ask: 'An office has 800 ft² and 8 people. Using 5 cfm per person and 0.06 cfm per ft², how much outdoor air does it need?',
    replies: ['40 cfm', '48 cfm', '1,000 cfm', '88 cfm'],
    right: 3,
    why: 'People: 5 × 8 = 40 cfm. Area: 0.06 × 800 = 48 cfm. Together the ventilation rate procedure gives 88 cfm.',
  },
  {
    ask: 'On a mild day, a building’s controls swing the outside-air damper wide open and shut the chiller. What is this called?',
    replies: ['Demand-controlled ventilation', 'An economizer', 'Heat recovery', 'A condensing cycle'],
    right: 1,
    why: 'An economizer uses cool outdoor air for free cooling. Demand-controlled ventilation changes air by occupancy, and heat recovery trades energy between airstreams.',
  },
];
