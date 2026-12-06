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
  // ═══════════════════════════════════════════════ Unit 2 · Practice
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'ae301-5',
    title: 'Practice: a whole room’s heating load',
    minutes: 13,
    goals: [
      'Pick a design indoor and outdoor temperature for a heating load',
      'Add every surface’s UA, then the leaking air, into one room load',
      'Catch the mistakes people really make before they size anything',
    ],
    steps: [
      {
        say: 'Unit 2 is practice. In Unit 1 you learned the pieces of a load. Today you put a whole room together, the way a designer does on every job.',
        board: {
          title: 'AE 301 · Lesson 5: A whole room, heated',
          lines: [
            'Every surface: walls, windows, ceiling or roof, floor',
            'Plus the air that leaks in',
            'One method, the same steps every time',
            'Then check your own answer before you trust it',
          ],
        },
      },
      { say: 'First, the temperatures. Indoors, a heating design usually holds 70°F. Outdoors, you do not use the coldest night on record.' },
      { say: 'You use the 99% heating design temperature from ASHRAE’s climate data. Only about 88 hours of a typical year are colder than it.' },
      {
        say: 'Then the same five steps, every room, every time. Write them on a card and keep it by your desk.',
        board: {
          title: 'The method',
          lines: [
            '1. Design temps: 70°F in, the 99% value out → ΔT',
            '2. List each surface: area and U (or R)',
            '3. UA for each = A × U = A ÷ R, then add them',
            '4. Conduction = ΣUA × ΔT',
            '5. Air = 1.08 × cfm × ΔT. Add the two.',
          ],
        },
      },
      { say: 'Leaks are often given as air changes per hour, ACH: how many times an hour the room’s whole volume of air is replaced from outside.' },
      {
        say: 'To turn ACH into cfm, multiply by the room’s volume and divide by 60 minutes. Here is a bedroom, worked through.',
        board: {
          title: 'Worked example: infiltration',
          lines: [
            'Room 12 ft × 15 ft × 8 ft = 1,440 ft³',
            'Leakage 0.5 ACH: cfm = 0.5 × 1,440 ÷ 60 = 12 cfm',
            'ΔT = 70 − 10 = 60°F',
            'Q = 1.08 × 12 × 60 = 778 Btu/h',
          ],
        },
      },
      {
        check: {
          ask: 'A room is 10 ft × 12 ft with a 9 ft ceiling, and leaks 0.6 air changes an hour. How much outside air leaks in?',
          replies: ['About 10.8 cfm', 'About 648 cfm', 'About 108 cfm', 'About 6.5 cfm'],
          right: 0,
          why: 'Volume = 10 × 12 × 9 = 1,080 ft³. cfm = ACH × volume ÷ 60 = 0.6 × 1,080 ÷ 60 = 10.8 cfm. Forgetting the ÷ 60 gives 648, the cubic feet an hour.',
        },
      },
      { say: 'A wall is layers: drywall, insulation, sheathing, siding, and a thin film of still air on each face. In series, their R-values add.' },
      {
        check: {
          ask: 'A wall’s layers are R-0.5, R-13, R-0.6 and R-0.6, one after another. What is the R through the insulated cavity?',
          replies: ['R-13, the insulation alone', 'About R-14.7', 'About R-3.7', 'About R-0.07'],
          right: 1,
          why: 'Resistances in series add: 0.5 + 13 + 0.6 + 0.6 = 14.7. You never add U-values in series; you add R, then take U = 1 ÷ R.',
        },
      },
      {
        say: 'Here are the slips I see every term, from students and from people paid to do this. Look for them in your own work.',
        board: {
          title: 'Mistakes people really make',
          lines: [
            'Adding U-values of layers instead of R-values',
            'Forgetting ÷ 60 when turning ACH into cfm',
            'Using window area twice: once in the wall, once as glass',
            'Leaving out the ceiling, floor or rim',
            'Using the record low, or an average day, for ΔT',
          ],
        },
      },
      { say: 'The window one is sneaky. Subtract the window and door areas from the gross wall before you work the wall. That is the net wall.' },
      {
        solve: {
          title: 'A bedroom’s design heating load',
          prompt: 'A bedroom has 225 ft² of net wall at R-15, 30 ft² of window at U = 0.30, and 190 ft² of ceiling at R-38. Infiltration is 15 cfm. Indoor design is 70°F; the 99% outdoor design is 10°F. What is the total design heating load?',
          answer: 2712,
          tolerance: 15,
          unit: 'Btu/h',
          hints: [
            'UA: wall 225 ÷ 15, window 30 × 0.30, ceiling 190 ÷ 38. Add them, then multiply by ΔT = 60°F.',
            'UA total = 15 + 9 + 5 = 29, so conduction is 1,740. Air: 1.08 × 15 × 60 = 972. Add.',
          ],
          solution: 'ΔT = 70 − 10 = 60°F. UA: wall 225 ÷ 15 = 15, window 30 × 0.30 = 9, ceiling 190 ÷ 38 = 5; total 29 Btu/h·°F. Conduction = 29 × 60 = 1,740. Infiltration = 1.08 × 15 × 60 = 972. Total = 2,712 Btu/h.',
          after: 'The leaks are more than a third of the load. That is why air sealing comes before bigger equipment.',
        },
      },
      { say: 'Now check it. Divide by the floor area: 2,712 over 190 ft² is about 14 Btu/h per ft². For a decent house in a cold climate, that is believable.' },
      { say: 'That ratio is a sanity check, never a design number. If your answer were 2 or 90 Btu/h per ft², you would hunt for the slip, not size to it.' },
      { note: { prompt: 'In your own words: write the steps you will follow every time you work a room’s heating load, and one check you will make at the end.', example: 'Temps, list surfaces, UA each, add, × ΔT, add leaks. Then Btu/h per ft² to see if it is sane.' } },
      { pause: PAUSE },
      { say: 'Next time, the same room in summer. Cooling brings the sun, the people and the moisture back in.' },
    ],
    recap: [
      'Design for 70°F indoors and the 99% outdoor design temperature, not the record low.',
      'Work each surface’s UA, add them, multiply by ΔT, then add the leaks: 1.08 × cfm × ΔT.',
      'ACH to cfm: ACH × volume ÷ 60. Layers in series add their R-values, never their U-values.',
      'Check your answer per square foot of floor. A strange ratio means a slip, so find it.',
    ],
    words: [
      { term: 'design temperature', means: 'the outdoor temperature a system is sized for; for heating, often the 99% value, colder only ~88 hours a year' },
      { term: 'UA', means: 'a surface’s U-value times its area: the Btu/h it loses for each degree of difference' },
      { term: 'ACH', means: 'air changes per hour: how many times an hour a room’s air is replaced from outside' },
      { term: 'net wall area', means: 'the wall’s area with its windows and doors taken out' },
      { term: 'air film', means: 'the thin layer of still air on a surface, which adds a little R-value' },
    ],
    homework: {
      deed: 'Redo your room’s heat loss with design temperature and leaks',
      how: 'Take the room from Lesson 1. Look up the 99% heating design temperature for the nearest city (ASHRAE climate data, or your local building department lists it). Use net wall area. Add the ceiling if it is under an attic. Estimate leaks at 0.5 ACH. Work the five steps on paper, then divide by the floor area as a check. Keep the sheet: you will use it again.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'ae301-6',
    title: 'Practice: a room’s cooling load, sensible and latent',
    minutes: 13,
    goals: [
      'List every sensible and latent gain in a room on a design day',
      'Work a latent load from air flow and moisture in grains',
      'Total a room’s cooling load and find its sensible heat ratio',
    ],
    steps: [
      {
        say: 'Same room, summer. Cooling loads have more pieces, and a moisture half that heating loads mostly ignore. Today you total one.',
        board: {
          title: 'AE 301 · Lesson 6: A room, cooled',
          lines: [
            'Sensible: what the thermometer feels',
            'Latent: moisture to wring out of the air',
            'Total = sensible + latent',
            'The equipment must handle both halves',
          ],
        },
      },
      { say: 'The design day for cooling is the 1% dry-bulb temperature: hotter only about 88 hours a year. It comes with a coincident wet bulb for humidity.' },
      {
        say: 'Here is the checklist. Walk every room through it and you will not miss a gain.',
        board: {
          title: 'Cooling load checklist',
          lines: [
            'Glass: sun (A × SHGC × solar) + conduction',
            'Walls and roof: sun-warmed, so a bigger effective ΔT',
            'People: about 250 sensible + 200 latent each, seated',
            'Lights and plug loads: watts × 3.41',
            'Leaks and ventilation air: sensible AND latent',
          ],
        },
      },
      { say: 'Work the room at the hour its gains peak. A west room peaks late in the afternoon, an east room in the morning. Software finds the worst hour for you.' },
      { say: 'Walls and roofs in the sun get hotter than the air, so load methods use a larger effective temperature difference for them. Software handles that.' },
      { say: 'Moisture is counted in grains: 7,000 grains make a pound of water. The humidity ratio on the chart is often read in grains per pound of dry air.' },
      {
        say: 'The latent load of air follows a formula like the sensible one. Here it is with an example.',
        board: {
          title: 'Air loads, latent heat',
          lines: [
            'Q latent = 0.68 × cfm × Δgrains   (Btu/h)',
            'Outside 110 gr/lb, room 65 gr/lb: Δ = 45 gr/lb',
            '20 cfm of leaks: 0.68 × 20 × 45 = 612 Btu/h',
            'Humid climates: latent can be a third of the load',
          ],
        },
      },
      {
        check: {
          ask: 'In a humid city, 30 cfm of outside air at 120 gr/lb leaks into a room held at 60 gr/lb. About what latent load does it add?',
          replies: ['About 1,224 Btu/h', 'About 1,800 Btu/h', 'About 41 Btu/h', 'About 3,600 Btu/h'],
          right: 0,
          why: 'Δgrains = 120 − 60 = 60. Q = 0.68 × 30 × 60 = 1,224 Btu/h. The 0.68 already turns grains and cfm into Btu/h.',
        },
      },
      { say: 'Once you have both halves, find the sensible heat ratio: sensible divided by total. An office is often around 0.75 to 0.85.' },
      {
        say: 'Why care? A coil dries the air only so much. If the room’s ratio is lower than the equipment’s, the room ends up cool and clammy.',
        board: {
          title: 'Sensible heat ratio (SHR)',
          lines: [
            'SHR = sensible ÷ (sensible + latent)',
            '9,000 sensible + 3,000 latent: SHR = 0.75',
            'Low SHR (gyms, kitchens, humid places): dry more',
            'Match the equipment’s SHR to the room’s',
          ],
        },
      },
      {
        check: {
          ask: 'A room’s cooling load is 6,000 Btu/h sensible and 2,000 Btu/h latent. What is its sensible heat ratio?',
          replies: ['0.33', '3.0', '0.75', '0.25'],
          right: 2,
          why: 'SHR = 6,000 ÷ (6,000 + 2,000) = 0.75. The other quarter of the load is moisture.',
        },
      },
      { say: 'The usual mistakes: forgetting latent, and giving a north window the sun of a west one.' },
      { say: 'And stacking a safety factor on every line, until the total is twice the truth. Use honest numbers once; the method already has margin.' },
      {
        solve: {
          title: 'A small office’s cooling load',
          prompt: 'A small office on a design day. Sensible gains: people 500, lights and computers 1,500, sun through glass 1,200, walls and roof 600, leaks 430 Btu/h. Latent gains: people 400, leaks 540 Btu/h. What is the total cooling load?',
          answer: 5170,
          tolerance: 10,
          unit: 'Btu/h',
          hints: [
            'Add the sensible gains, then the latent gains, then the two totals.',
            'Sensible: 500 + 1,500 + 1,200 + 600 + 430 = 4,230. Latent: 400 + 540 = 940. Total?',
          ],
          solution: 'Sensible = 500 + 1,500 + 1,200 + 600 + 430 = 4,230 Btu/h. Latent = 400 + 540 = 940 Btu/h. Total = 5,170 Btu/h, about 0.43 tons. SHR = 4,230 ÷ 5,170 ≈ 0.82.',
          after: 'The sun through one window is nearly a quarter of it. Shading that glass is the first thing to try.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why can an air conditioner keep a room at 74°F and still leave people feeling uncomfortable?',
          look: ['latent', 'moisture', 'humidity', 'sensible', 'dry'],
          model: 'Temperature is only the sensible half. If the room has a lot of moisture, a latent load, and the equipment removes mostly heat and too little water, the air stays humid. People feel clammy even at the right temperature. The equipment’s sensible heat ratio has to fit the room’s.',
        },
      },
      { pause: PAUSE },
      { say: 'Notice the order of fixes. Shade the glass, cut the plug loads, seal the leaks. Then size the equipment to what is left.' },
      { say: 'Next time we take the load to the air handler: how much supply air, how cold, and where condensation sneaks in.' },
    ],
    recap: [
      'Cooling design uses the 1% dry-bulb day and its coincident wet bulb.',
      'Gains: glass, sun-warmed walls and roof, people, lights and plug loads, and air, sensible and latent.',
      'Latent air load = 0.68 × cfm × Δgrains. 7,000 grains make a pound of water.',
      'SHR = sensible ÷ total. Equipment must fit the room’s SHR, or the room feels clammy.',
    ],
    words: [
      { term: 'grains', means: 'a unit of moisture: 7,000 grains make one pound of water' },
      { term: 'sensible heat ratio', means: 'a load’s sensible part divided by its total (sensible plus latent)' },
      { term: 'internal gains', means: 'heat from people, lights and equipment inside a space' },
      { term: '1% design day', means: 'the summer dry-bulb temperature exceeded only about 1% of the hours in a year' },
      { term: 'coincident wet bulb', means: 'the wet-bulb temperature that usually goes with a design dry bulb, for humidity' },
    ],
    homework: {
      deed: 'List and total the internal heat gains of one room at home',
      how: 'Choose a room you use in the afternoon. List everything that gives off heat: people (250 sensible, 200 latent each), lights and devices (look for the watts on the label or charger; watts × 3.41 = Btu/h). Add the sensible and latent separately, then find the SHR of the internal gains. Which single item adds the most?',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'ae301-7',
    title: 'Practice: supply air, coils and condensation',
    minutes: 13,
    goals: [
      'Find the supply air flow a room needs from its sensible load',
      'Work a cooling coil’s load from air flow and enthalpy',
      'Predict where condensation will form, and how to stop it',
    ],
    steps: [
      {
        say: 'Today we take the room load to the air. How much cold air must we send, what does the coil do to it, and where might it drip?',
        board: {
          title: 'AE 301 · Lesson 7: Supply air and the coil',
          lines: [
            'The sensible load sets the supply air flow',
            'The coil cools and dries the mixed air',
            'Any surface below the dew point gets wet',
          ],
        },
      },
      { say: 'Everything today uses what you already know: the sensible formula from Lesson 1, the chart from Lesson 2, and your own room loads.' },
      { say: 'Supply air for cooling is often about 55°F, sent into a room at 75°F. That 20°F difference carries the room’s sensible heat away.' },
      {
        say: 'Turn the sensible formula around and you have the air flow the room needs.',
        board: {
          title: 'Supply air flow',
          lines: [
            'cfm = Q sensible ÷ (1.08 × ΔT)',
            'ΔT = room − supply = 75 − 55 = 20°F',
            'Q sensible 12,000 Btu/h:',
            'cfm = 12,000 ÷ (1.08 × 20) = 556 cfm',
          ],
        },
      },
      { say: 'A wider ΔT means less air and smaller ducts, but colder air near the outlets. Too cold and people feel a draft. 55°F supply is a common middle.' },
      { say: 'Only the sensible load sets the air flow. The latent load is handled by how dry the coil makes the air, not by how much of it you send.' },
      {
        check: {
          ask: 'A room’s sensible load is 5,400 Btu/h. Supply air is 55°F and the room is 75°F. About how much supply air does it need?',
          replies: ['About 100 cfm', 'About 250 cfm', 'About 500 cfm', 'About 5,400 cfm'],
          right: 1,
          why: 'cfm = 5,400 ÷ (1.08 × 20) = 5,400 ÷ 21.6 = 250 cfm.',
        },
      },
      {
        say: 'The coil load uses enthalpy, which includes both heat and moisture. You met it on the chart in Lesson 2. Here it is again, with real numbers.',
        board: {
          title: 'Coil load from the chart',
          lines: [
            'Q total = 4.5 × cfm × Δh   (Btu/h)',
            '4.5 = 0.075 lb/ft³ × 60 min/h',
            '1,000 cfm, h in 30, h out 23 Btu/lb: Δh = 7',
            'Q = 4.5 × 1,000 × 7 = 31,500 Btu/h ≈ 2.6 tons',
          ],
        },
      },
      { say: 'Check the coil against a rule of thumb: about 350 to 450 cfm a ton is normal. 2.6 tons on 1,000 cfm is about 380 cfm a ton. It fits.' },
      {
        say: 'Now the drips. Any surface colder than the air’s dew point will collect water from it. Here is where it happens most.',
        board: {
          title: 'Where buildings sweat',
          lines: [
            'Supply ducts in hot, humid attics and ceilings',
            'Chilled-water and refrigerant pipes',
            'Windows and cold walls in winter',
            'Rule: surface temperature below dew point = water',
          ],
        },
      },
      { say: 'Two cures: keep the surface warm with insulation and a sealed vapor jacket, or lower the air’s dew point. Let me show you the first.' },
      {
        lab: {
          title: 'A sweating duct',
          at: 2,
          intro: 'Come to the mechanical bay. Pilar is running 55°F air down a bare duct through the humid chamber. Bring the sling psychrometer.',
          steps: [
            {
              do: 'Spin the psychrometer in the chamber',
              see: 'Dry bulb 84°F, wet bulb 73°F. On the chart that is about 60% relative humidity, with a dew point near 68°F.',
            },
            {
              do: 'Point the thermometer at the bare duct',
              ask: 'The duct’s skin reads 57°F. What will happen to it?',
              replies: ['Nothing: 57°F is well above freezing', 'Water condenses on it, since 57°F is below the 68°F dew point', 'It frosts over'],
              right: 1,
              why: 'Any surface colder than the air’s dew point pulls water out of the air. At 57°F against a 68°F dew point, the duct will sweat and drip.',
            },
            {
              do: 'Run a finger under the duct',
              see: 'Beads of water run along the seam and drip onto the floor. In a real attic or ceiling that is a stain, rot and mold.',
            },
            {
              do: 'Wrap a length in insulation with a vapor jacket',
              see: 'After ten minutes the jacket’s outside reads 81°F, warmer than the dew point. It stays dry. The bare part beside it still drips.',
            },
            {
              do: 'Look at a torn spot in the jacket',
              ask: 'Why must the jacket be sealed, not just wrapped?',
              replies: ['A gap lets humid air reach the cold metal, so it sweats under the wrap', 'It only matters for looks', 'Sealing makes the duct carry more air'],
              right: 0,
              why: 'The insulation keeps the outside warm, but humid air that slips through a gap still meets the cold duct and condenses inside the wrap, where no one sees it.',
            },
          ],
          record: 'In your own words: how do you decide whether a cold duct or pipe needs insulation and a sealed vapor jacket?',
          after: 'Sweating ducts and chilled water pipes are among the most common callbacks in this trade. You can predict them with one reading.',
        },
      },
      {
        check: {
          ask: 'A room is at 75°F and 50% relative humidity, a dew point of about 55°F. Will a 58°F chilled-water pipe in it sweat?',
          replies: ['Yes, because the pipe is colder than the room', 'No, because the pipe is warmer than the 55°F dew point', 'Yes, any pipe under 60°F sweats'],
          right: 1,
          why: 'What matters is the dew point, not the room’s temperature. At 58°F the pipe is above the 55°F dew point, so it stays dry. A more humid day could change that.',
        },
      },
      {
        solve: {
          title: 'Supply air for a sunny classroom',
          prompt: 'A classroom’s sensible cooling load is 18,000 Btu/h and its latent load is 4,000 Btu/h. Supply air is 55°F and the room is held at 75°F. How much supply air does it need?',
          answer: 833,
          tolerance: 3,
          unit: 'cfm',
          hints: [
            'Only the sensible load sets the air flow. Ignore the 4,000 latent for this.',
            'cfm = 18,000 ÷ (1.08 × 20) = 18,000 ÷ 21.6.',
          ],
          solution: 'ΔT = 75 − 55 = 20°F. cfm = Q sensible ÷ (1.08 × ΔT) = 18,000 ÷ 21.6 ≈ 833 cfm. The latent 4,000 is handled by the coil drying the air.',
          after: 'Check it: about 22,000 Btu/h total is near 1.8 tons, and 833 cfm is about 450 cfm a ton. Reasonable.',
        },
      },
      { note: { prompt: 'In your own words: what sets the supply air flow, what sets the coil load, and what sets the risk of condensation?', example: 'Air flow: the sensible load and ΔT. Coil: cfm and the enthalpy drop. Drips: a surface below the dew point.' } },
      { pause: PAUSE },
      { say: 'In the field, a sweating register or a wet ceiling tile is often the first sign of this. Now you can explain it with one reading and a chart.' },
      { say: 'Next time we push that air through ducts and fans, and learn to check our own numbers before anyone else has to.' },
    ],
    recap: [
      'Supply cfm = Q sensible ÷ (1.08 × ΔT). Only the sensible load sets the air flow.',
      'Coil load = 4.5 × cfm × Δh. It includes the moisture removed.',
      'Any surface below the air’s dew point condenses water. Insulate cold ducts and pipes with a sealed vapor jacket.',
    ],
    words: [
      { term: 'supply air', means: 'the conditioned air a system delivers to a room' },
      { term: 'enthalpy', means: 'the total heat in moist air, sensible and latent, in Btu per pound of dry air' },
      { term: 'condensation', means: 'water coming out of the air onto a surface colder than its dew point' },
      { term: 'vapor jacket', means: 'the sealed outer skin on duct or pipe insulation that keeps humid air off the cold metal' },
      { term: 'cooling coil', means: 'the finned tubes in an air handler that cool and dry the air passing over them' },
    ],
    homework: {
      deed: 'Measure your kitchen’s dew point with ice water, then hunt for sweat',
      how: 'Fill a glass or metal cup with tap water and a kitchen thermometer. Add ice a little at a time and stir. Write the temperature the moment a fog first forms on the outside: that is roughly the dew point. Compare it with the dew point from a chart or calculator, using your hygrometer or thermostat reading. Then list three cold surfaces at home (a window, a cold-water pipe, a fridge door seal) and say whether each is below that dew point.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'ae301-8',
    title: 'Practice: ducts, fans and checking your own work',
    minutes: 13,
    goals: [
      'Find the friction rate a duct system can afford',
      'Use the fan laws on a change of speed',
      'Check a design with simple sanity tests before handing it on',
    ],
    steps: [
      {
        say: 'Last practice lesson. Today we size ducts the way designers do, use the fan laws, and then make a habit of checking ourselves.',
        board: {
          title: 'AE 301 · Lesson 8: Ducts, fans, checks',
          lines: [
            'The fan has only so much pressure to spend',
            'The ducts must deliver the air within it',
            'Sanity checks catch errors before a client does',
          ],
        },
      },
      { say: 'A fan is rated to push its air against a total external static pressure, in inches of water column. A small home air handler, often 0.5 inch.' },
      { say: 'The coil, the filter, the registers and grilles each take a bite of that pressure first. What is left is what the duct runs may spend on friction.' },
      {
        say: 'This is how ACCA’s Manual D sets the friction rate a house’s ducts can afford.',
        board: {
          title: 'Available friction rate',
          lines: [
            'Available = fan static − coil − filter − grilles',
            'Friction rate = available × 100 ÷ total effective length',
            'Fan 0.5, components 0.25: available 0.25 in. w.c.',
            'TEL 250 ft: 0.25 × 100 ÷ 250 = 0.10 in. per 100 ft',
          ],
        },
      },
      { say: 'Total effective length is the longest run’s straight feet plus an equivalent length for every elbow, tee and boot.' },
      { say: 'Fittings often outweigh the straight duct. A sharp elbow can count like thirty feet of duct. Smooth turns leave more pressure for the air.' },
      { say: 'With the friction rate, you size each section by its cfm on a friction chart or a duct calculator, the slide rule the trade calls a ductulator.' },
      {
        check: {
          ask: 'The same fan and parts, but the longest run’s total effective length doubles. What happens to the friction rate the ducts can afford?',
          replies: ['It doubles', 'It halves, so the ducts must be bigger', 'It stays the same', 'It goes to zero'],
          right: 1,
          why: 'Friction rate = available × 100 ÷ TEL. Double the length and the rate halves, so each duct must be larger to carry the same air.',
        },
      },
      {
        say: 'And the fan laws, as practice. They apply to one fan in one system when only its speed changes.',
        board: {
          title: 'Fan laws, again',
          lines: [
            'Flow ∝ speed',
            'Pressure ∝ speed²',
            'Power ∝ speed³',
            'Speed to 80%: flow 0.80, pressure 0.64, power 0.51',
          ],
        },
      },
      {
        check: {
          ask: 'A fan is slowed to 80% of its speed at night. About what share of its full-speed power does it now draw?',
          replies: ['About 80%', 'About 64%', 'About 51%', 'About 20%'],
          right: 2,
          why: 'Power goes with the cube of the speed: 0.8 × 0.8 × 0.8 = 0.512. A modest slowdown saves about half the fan energy. That is why variable-speed fans pay.',
        },
      },
      {
        solve: {
          title: 'The friction rate a house can afford',
          prompt: 'An air handler is rated for 0.60 in. w.c. external static. The coil takes 0.20, the filter 0.10, and the supply and return grilles 0.06. The longest run’s total effective length is 300 ft. What friction rate, in inches per 100 ft, can the ducts afford?',
          answer: 0.08,
          tolerance: 0.002,
          unit: 'in. per 100 ft',
          hints: [
            'Subtract the parts from the fan’s static: 0.60 − 0.20 − 0.10 − 0.06.',
            'Available = 0.24. Then 0.24 × 100 ÷ 300.',
          ],
          solution: 'Available = 0.60 − 0.20 − 0.10 − 0.06 = 0.24 in. w.c. Friction rate = 0.24 × 100 ÷ 300 = 0.08 in. w.c. per 100 ft. Size each duct section for its cfm at 0.08.',
          after: 'A thick pleated filter could take 0.25 alone. Then there is almost nothing left for the ducts. Check the filter’s rating.',
        },
      },
      {
        say: 'Before you hand a design on, run it through these. Each takes seconds and catches the errors that embarrass people.',
        board: {
          title: 'Check your own work',
          lines: [
            'Units: Btu/h, cfm, ft², in. w.c. on every line',
            'Air per ton: about 350–450 cfm per ton of cooling',
            'Speeds: home trunks ~700–900 fpm, branches ~600',
            'Load per ft²: in the range of similar buildings?',
            'A second, rougher method: within reason?',
          ],
        },
      },
      { say: 'Fan speed changes in the field happen every day: a technician turns a blower up to fix a weak room. Now you can predict its cost.' },
      { say: 'A rule of thumb never sizes equipment. It only tells you when to look again. “500 square feet a ton” is a check, not a calculation.' },
      {
        explain: {
          ask: 'In your own words: why does a designer run sanity checks on a calculation the software already did?',
          look: ['input', 'mistake', 'units', 'check', 'typo'],
          model: 'Software only does the arithmetic on what you typed. A wrong area, a missing window or a unit slip comes out looking just as precise. A quick check against air per ton, duct speeds and load per square foot shows when something is far off, so you find the mistake before it is built.',
        },
      },
      { pause: PAUSE },
      { say: 'That ends practice. Next unit, real jobs: a homeowner, an office tenant, a hot-room complaint, and the safety and ethics of the trade.' },
    ],
    recap: [
      'The fan’s rated static, less the coil, filter and grilles, is what the ducts may spend.',
      'Friction rate = available × 100 ÷ total effective length. Fittings count.',
      'Fan laws: flow ∝ speed, pressure ∝ speed², power ∝ speed³.',
      'Check every design: units, cfm per ton, duct speeds, load per ft². A rule of thumb checks, never sizes.',
    ],
    words: [
      { term: 'external static pressure', means: 'the pressure a fan can push against outside its own cabinet, in inches of water' },
      { term: 'friction rate', means: 'the pressure a duct loses per 100 feet, used to size ducts' },
      { term: 'total effective length', means: 'a duct run’s straight length plus the equivalent length of its fittings' },
      { term: 'ductulator', means: 'a slide-rule duct calculator that relates cfm, size, speed and friction' },
      { term: 'Manual D', means: 'ACCA’s method for designing residential duct systems' },
    ],
    homework: {
      deed: 'Sketch your home’s supply and return grilles and check the filter',
      how: 'Walk your home and mark every supply register and return grille on a rough floor plan. Measure each one. Find the air filter (it slides out at the return or the air handler: do not open any panel that needs tools) and note its size and MERV rating. A clogged or very thick filter eats the fan’s pressure. Note which rooms are farthest from the air handler.',
    },
  },

  // ═══════════════════════════════════════════════ Unit 3 · On the Job
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'ae301-9',
    title: 'On the job: sizing a home’s replacement system',
    minutes: 13,
    goals: [
      'Explain how ACCA Manuals J, S and D fit together on a home job',
      'Turn a load calculation into an equipment size in tons',
      'Tell a homeowner, in plain words, why bigger is not better',
    ],
    steps: [
      {
        say: 'Unit 3 is the work as it is really done. Our first client is Dana. Her 20-year-old 4-ton air conditioner has died in July.',
        board: {
          title: 'AE 301 · Lesson 9: A home’s replacement',
          lines: [
            'Client: Dana, an 1,800 ft² house, a dead 4-ton AC',
            'The first quote: “another 4 tons, same as before”',
            'Your job: find the real load and size to it',
            'Then explain it so she can decide',
          ],
        },
      },
      { say: 'Replacing like for like is the most common way homes end up oversized. The old unit may have been guessed, and the house may have been improved since.' },
      {
        say: 'In the U.S. the homes trade works from ACCA’s manuals. Many codes require them: the International Residential Code calls for J, S and D.',
        board: {
          title: 'The ACCA manuals',
          lines: [
            'Manual J: the room-by-room heating and cooling loads',
            'Manual S: choose equipment that fits those loads',
            'Manual D: design the ducts for the air it moves',
            'Manual T: pick and place the registers and grilles',
            'Your local code edition decides what is required',
          ],
        },
      },
      { say: 'Manual J is what you practiced in Unit 2, room by room, with tables for the sun and the leaks. The industry runs it in software that does the adding.' },
      { say: 'The input is the work: measure each room, each window and its direction, the insulation you can see, and the leakage, ideally from a blower door test.' },
      {
        check: {
          ask: 'Dana’s house has new windows and attic insulation since the old AC went in. Why is “same size as before” a poor plan?',
          replies: ['Because the improvements lowered the load, so the old size is likely now too big', 'Because new equipment is always smaller', 'It is a fine plan; the old unit worked'],
          right: 0,
          why: 'Better windows and insulation cut the load. The old size, which may have been a guess in the first place, is now even further from the house’s real need.',
        },
      },
      {
        say: 'Why does oversizing hurt? A big unit cools the air fast and shuts off before the coil has run long enough to pull out much water.',
        board: {
          title: 'Why too big is bad',
          lines: [
            'Short cycling: on, off, on, off',
            'Poor drying: the room feels cool but clammy',
            'Uneven rooms and temperature swings',
            'More wear, a higher price, bigger ducts needed',
          ],
        },
      },
      { say: 'Manual S says to choose from the maker’s expanded performance data at your design conditions, not from the nameplate.' },
      { say: 'Four tons on the label is not four tons at 98°F outside. Capacity falls as it gets hotter, so you read the table at Dana’s design day.' },
      { say: 'For a heat pump in a cold climate you also check heating: the balance point, where the house’s loss meets the pump’s output.' },
      { say: 'Below the balance point, backup heat or a cold-climate heat pump has to carry the rest. Size the backup for the 99% design day.' },
      {
        solve: {
          title: 'Dana’s load, in tons',
          prompt: 'The Manual J for Dana’s house gives a total design cooling load of 28,800 Btu/h. One ton of cooling is 12,000 Btu/h. What size is the load, in tons?',
          answer: 2.4,
          tolerance: 0.02,
          unit: 'tons',
          hints: [
            'Tons = Btu/h ÷ 12,000.',
            '28,800 ÷ 12,000 = ?',
          ],
          solution: '28,800 ÷ 12,000 = 2.4 tons. A 2.5-ton unit, checked in the maker’s data at Dana’s design conditions, is the likely pick. The old 4 tons was about two-thirds too big.',
          after: 'Smaller equipment, a lower price, and a drier house. That is a conversation a client is glad to have.',
        },
      },
      {
        check: {
          ask: 'A 2.5-ton unit’s expanded data shows 28,000 Btu/h total at Dana’s design day, with enough latent capacity. The load is 28,800. Is it a fit?',
          replies: ['No, any unit below the load fails', 'Yes, it is within a few percent of the load and dries well', 'No, she needs 4 tons to be safe'],
          right: 1,
          why: 'About 3% under the design load is within Manual S’s range; the house drifts a degree on the few hottest afternoons. Matching the load closely is the goal.',
        },
      },
      {
        say: 'Now tell Dana. A good client message has the same parts every time.',
        board: {
          title: 'Telling the client',
          lines: [
            'What you found: the load, in plain words',
            'What you recommend, and the price difference',
            'Why: comfort, humidity, cost',
            'What happens next, and when',
          ],
        },
      },
      { say: 'No jargon she has to look up. “Your house needs about two and a half tons now, because the new windows and insulation cut the heat coming in.”' },
      {
        explain: {
          ask: 'In your own words, as you would say it to Dana: why is a smaller air conditioner the better choice for her house?',
          look: ['load', 'humidity', 'short', 'comfort', 'cost'],
          model: 'Your house now needs about two and a half tons, because the new windows and insulation keep out more heat. A four-ton unit would run in short bursts, so it would not run long enough to dry the air, and rooms would feel clammy and uneven. The smaller unit costs less and keeps you more comfortable.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time, a commercial job: an office tenant, a rooftop unit, zones, and the drawings an engineer signs.' },
    ],
    recap: [
      'Homes in the U.S. are sized with ACCA Manuals: J for loads, S for equipment, D for ducts, T for grilles.',
      'Never just replace like for like. Improvements and old guesses leave many homes oversized.',
      'Oversizing short-cycles, dries poorly and costs more. Choose from expanded data at design conditions.',
      'Tell the client what you found, what you recommend, why, and what happens next, in plain words.',
    ],
    words: [
      { term: 'Manual J', means: 'ACCA’s method for room-by-room residential heating and cooling loads' },
      { term: 'Manual S', means: 'ACCA’s method for choosing residential equipment that fits the calculated loads' },
      { term: 'short cycling', means: 'equipment turning on and off in short bursts, often because it is oversized' },
      { term: 'expanded performance data', means: 'a maker’s tables of what a unit really delivers at given indoor and outdoor conditions' },
      { term: 'balance point', means: 'the outdoor temperature where a heat pump’s output just meets the house’s heat loss' },
      { term: 'blower door test', means: 'a fan set in a doorway to measure how leaky a building is' },
    ],
    homework: {
      deed: 'Write a short plain-words note explaining why bigger AC is not better',
      how: 'Write five to eight sentences to a friend or family member who might replace an air conditioner one day. Say what a load calculation is, why “same as before” can be wrong, and what oversizing does to humidity and comfort. Send it, or read it to them, and note one question they asked.',
      link: 'https://www.energy.gov/energysaver/central-air-conditioning',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'ae301-10',
    title: 'On the job: an office fit-out, zones and drawings',
    minutes: 13,
    goals: [
      'Split an office floor into zones that each get their own control',
      'Size a zone’s VAV box air flow from its sensible load',
      'Name the standards, documents and tools on a commercial job',
    ],
    steps: [
      {
        say: 'A new case. A firm is moving 30 people into 6,000 ft² of an office floor. Your manager hands you the job: the mechanical design.',
        board: {
          title: 'AE 301 · Lesson 10: An office fit-out',
          lines: [
            'Client: a 30-person firm, 6,000 ft² of one floor',
            'Existing: a rooftop unit with variable air volume',
            'Your job: zones, air flows, outdoor air, drawings',
          ],
        },
      },
      { say: 'Commercial work follows more standards: ASHRAE 62.1 for ventilation, ASHRAE 55 for comfort.' },
      { say: 'And for energy, ASHRAE 90.1 or the IECC, whichever edition your state or city has adopted. Always check the local code.' },
      { say: 'In most states a commercial building’s mechanical drawings must be sealed by a licensed professional engineer. You draft; a PE reviews and signs.' },
      {
        say: 'First, zones. A zone is an area served by one thermostat. Rooms that behave alike share one; rooms that differ get their own.',
        board: {
          title: 'Zoning an office floor',
          lines: [
            'Perimeter zones: one per side the sun hits differently',
            'Interior zone: no outside walls, cooling all year',
            'Conference rooms: crowds come and go, their own zone',
            'Each zone: a VAV box and a thermostat',
          ],
        },
      },
      { say: 'A VAV box is a damper in a can, sometimes with a reheat coil. Its thermostat opens it for more cool air and closes it down to a minimum for less.' },
      {
        check: {
          ask: 'Why does the interior zone of a large office often need cooling even in winter?',
          replies: ['Its lights, computers and people make heat, and it has no outside wall to lose it through', 'Interior rooms are always sunnier', 'Its VAV box is stuck open'],
          right: 0,
          why: 'An interior zone has only internal gains. With no wall to the cold, nothing takes that heat away, so it needs cool air all year while the perimeter may need heat.',
        },
      },
      {
        say: 'Each zone’s maximum air flow comes from its peak sensible load, exactly as in Lesson 7. Take the big conference room.',
        board: {
          title: 'Sizing a VAV box',
          lines: [
            'Conference room, 16 people, west glass',
            'Peak sensible load: 9,720 Btu/h',
            'Supply 55°F, room 75°F: ΔT = 20°F',
            'cfm = 9,720 ÷ (1.08 × 20) = 450 cfm',
            'Pick the box whose range covers 450 cfm',
          ],
        },
      },
      { say: 'The box’s minimum must still bring in the room’s outdoor air from 62.1, even when the room needs little cooling. Engineers check both ends.' },
      {
        solve: {
          title: 'The east zone’s air flow',
          prompt: 'The east perimeter zone of the office has a peak sensible cooling load of 15,120 Btu/h. Supply air is 55°F and the room is held at 75°F. What maximum air flow should its VAV box be scheduled for?',
          answer: 700,
          tolerance: 2,
          unit: 'cfm',
          hints: [
            'cfm = Q sensible ÷ (1.08 × ΔT), with ΔT = 20°F.',
            '15,120 ÷ 21.6 = ?',
          ],
          solution: 'ΔT = 75 − 55 = 20°F. cfm = 15,120 ÷ (1.08 × 20) = 15,120 ÷ 21.6 = 700 cfm. That number goes on the VAV box schedule on the drawings.',
          after: 'Do every zone and add them. The rooftop unit’s fan must handle the sum at the hour the zones peak together.',
        },
      },
      {
        say: 'The design leaves the office as documents a contractor can price and build from.',
        board: {
          title: 'What a mechanical design hands over',
          lines: [
            'Plans: ducts, boxes, diffusers, thermostats',
            'Schedules: each box, fan and diffuser with its cfm',
            'Details and specifications: how it is built',
            'Load and ventilation calculations, kept on file',
          ],
        },
      },
      { say: 'The tools have common names: loads in Trane TRACE 3D Plus or Carrier HAP, energy models on EnergyPlus, drawings in Revit or AutoCAD.' },
      {
        check: {
          ask: 'On most commercial projects in the U.S., who takes legal responsibility for the mechanical design?',
          replies: ['The contractor who installs it', 'The licensed professional engineer who seals the drawings', 'The software maker', 'The building’s tenants'],
          right: 1,
          why: 'A PE’s seal says the design meets the codes and the standard of care. That is why junior engineers’ work is reviewed before it is sealed.',
        },
      },
      { say: 'Your manager will ask for the result in a short email: the zones, the total air flow, any surprises, and what you need from the architect.' },
      { note: { prompt: 'In your own words: how would you split a floor you know (a school, a library, an office) into zones, and why?', example: 'The sunny west classrooms one zone, the north side another, the windowless hall a third, the gym its own.' } },
      { pause: PAUSE },
      { say: 'Next time, the building is built and a room is too hot. We go and find out why.' },
    ],
    recap: [
      'Commercial jobs follow ASHRAE 62.1 for fresh air, 55 for comfort, and 90.1 or the IECC for energy.',
      'Zone by how rooms behave: perimeter sides, the interior, and crowded rooms each get control.',
      'A VAV box’s maximum cfm = peak sensible ÷ (1.08 × ΔT); its minimum must still meet outdoor air.',
      'The design is plans, schedules and specs, sealed by a licensed PE in most states.',
    ],
    words: [
      { term: 'zone', means: 'an area of a building controlled by one thermostat' },
      { term: 'VAV box', means: 'variable air volume box: a damper, sometimes with reheat, that varies the air to one zone' },
      { term: 'rooftop unit (RTU)', means: 'a packaged air handler and cooling unit set on a building’s roof' },
      { term: 'ASHRAE 90.1', means: 'the energy standard for commercial buildings that many U.S. codes adopt' },
      { term: 'equipment schedule', means: 'a table on the drawings listing each piece of equipment and its ratings' },
      { term: 'PE', means: 'a licensed professional engineer, who may seal engineering drawings' },
    ],
    homework: {
      deed: 'Map the thermostats and zones of one public building you use',
      how: 'In a school, library or office you use, find the thermostats or sensors on the walls (look, do not touch). Sketch the floor and mark each one. Guess what area each controls, and whether the sunny and shady sides and any windowless rooms have their own. Write two sentences on which room you think is hardest to keep comfortable, and why.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'ae301-11',
    title: 'On the job: a hot-room complaint and test-and-balance',
    minutes: 14,
    goals: [
      'Work a comfort complaint step by step, from the easy checks up',
      'Read a test-and-balance report against the design air flows',
      'Work out the cooling a room really gets from measured air flow',
    ],
    steps: [
      {
        say: 'The office is built and open. A month later the facilities manager writes: “The big conference room is too hot every afternoon.” You go.',
        board: {
          title: 'AE 301 · Lesson 11: A hot-room complaint',
          lines: [
            'The complaint: conference room, hot every afternoon',
            'The design: 450 cfm at 55°F for a 9,720 Btu/h load',
            'Your job: find the cause, fix it, report it',
          ],
        },
      },
      { say: 'Start by listening. When is it hot? How hot? How many people? Blinds open or shut? The answers often point straight at the cause.' },
      {
        say: 'Then check from the easy things to the hard ones. Most complaints end in the first three lines.',
        board: {
          title: 'Troubleshooting order',
          lines: [
            'Setpoint and schedule on the thermostat or the BAS',
            'Air: is the design cfm actually arriving?',
            'Air temperature at the diffuser',
            'The load: more people or gear than designed?',
            'Only then: the equipment itself',
          ],
        },
      },
      {
        say: 'Before a building opens, a test-and-balance contractor measures every diffuser and box and sets it to the design.',
        board: {
          title: 'The TAB report',
          lines: [
            'Every diffuser and box: design cfm, measured cfm',
            'Fan speed, static pressures, filter drop',
            'Usually expected within about ±10% of design',
            'Your first document on any complaint',
          ],
        },
      },
      { say: 'Ask the building for that report before you climb a ladder. It tells you what the room got on the day it was handed over.' },
      { say: 'TAB firms are often certified by NEBB or AABC. Measured flows are usually expected within about ten percent of design.' },
      {
        check: {
          ask: 'The TAB report lists the conference room box at 455 cfm against a design of 450. What does that tell you?',
          replies: ['It was right when it was balanced, so something has changed since', 'The design was wrong', 'The box must be replaced'],
          right: 0,
          why: 'At handover it delivered its air. If it is short now, something changed: a dirty filter, a damper moved, a control setting, or a load nobody planned.',
        },
      },
      { say: 'The thermostat here reads 79°F at 3 PM against a 74°F setpoint, and the schedule is right. So we go to the second line: the air. Bring your tools.' },
      {
        lab: {
          title: 'Measuring what the room really gets',
          at: 2,
          intro: 'Come to the mechanical bay. Pilar has set up the conference room’s box and diffusers. Bring the flow hood and the manometer.',
          steps: [
            {
              do: 'Set the flow hood over each diffuser',
              see: 'The two diffusers read 160 and 150 cfm. Together, 310 cfm, well short of the 450 on the drawings.',
            },
            {
              do: 'Read the supply temperature at a diffuser',
              see: 'The probe reads 56°F, close to the design 55°F. The air is cold enough. There just is not enough of it.',
            },
            {
              do: 'Read the pressure drop across the filter',
              ask: 'The clean filter was rated at 0.25 in. w.c. drop. Now it reads 0.70. What does that suggest?',
              replies: ['The filter is loaded with dust and choking the air flow', 'The fan is running too fast', 'The reading is normal for a new filter'],
              right: 0,
              why: 'A filter’s drop rises as it fills. At almost three times its clean drop it is stealing the fan’s pressure, so every box at the end of the run gets less air.',
            },
            {
              do: 'Swap in a clean filter and read the hood again',
              see: 'The diffusers read 225 and 215 cfm: 440 in all, within ten percent of design. The filter drop is back to 0.26.',
            },
            {
              do: 'Check the filter change schedule',
              see: 'The maintenance log shows the last change eight months ago, against a three-month schedule. The real fix is the schedule.',
            },
          ],
          record: 'In your own words: how did the readings lead you from “too hot” to the filter, and what would you check next if they had not?',
          after: 'A cheap filter, a missed schedule, an angry conference room. Most service calls are this ordinary, which is why you check the easy things first.',
        },
      },
      {
        say: 'Put a number on what the room was getting. The same sensible formula, run with the measured air instead of the design air.',
        board: {
          title: 'What the room was getting',
          lines: [
            'Q = 1.08 × cfm × (room − supply)',
            'Design: 1.08 × 450 × 20 = 9,720 Btu/h',
            'With 310 cfm: about two-thirds of that',
          ],
        },
      },
      {
        solve: {
          title: 'The cooling the room really got',
          prompt: 'The conference room was designed for 450 cfm of 55°F air to hold 75°F. With the clogged filter, the flow hood measured 310 cfm at the same temperatures. How much sensible cooling was the room actually getting?',
          answer: 6696,
          tolerance: 10,
          unit: 'Btu/h',
          hints: [
            'Q = 1.08 × cfm × ΔT, with the measured cfm and ΔT = 20°F.',
            '1.08 × 310 × 20 = ?',
          ],
          solution: 'Q = 1.08 × 310 × 20 = 6,696 Btu/h, against a load of 9,720. The room was short about 3,000 Btu/h, so it warmed up each afternoon as the sun and the meetings arrived.',
          after: 'That one number makes your report convincing. It says how short, not just that it was short.',
        },
      },
      { say: 'Know your lane. Refrigerant work needs EPA Section 608 certification. Gas, electrical and combustion work belong to licensed technicians.' },
      { say: 'An engineer measures, reasons and recommends. When the cause is inside the refrigeration circuit or a gas valve, you call the right person in.' },
      {
        check: {
          ask: 'Suppose the air flow had been fine and the supply air was 68°F instead of 55°F. What would you suspect?',
          replies: ['A dirty filter', 'The cooling side: the coil, refrigerant or controls, for a certified technician', 'Too many people in the room'],
          right: 1,
          why: 'Plenty of air that is not cold points to the cooling side, not the air side. That calls for a certified technician, not more air.',
        },
      },
      { say: 'Last step on site: write down every reading, the time, and what you changed. Tomorrow’s report is only as good as today’s notes.' },
      {
        explain: {
          ask: 'In your own words: why check the setpoint, the air flow and the supply temperature before blaming the equipment?',
          look: ['easy', 'cheap', 'measure', 'cause', 'filter'],
          model: 'The simple causes, a wrong setpoint, a dirty filter, a closed damper, are the most common and the cheapest to fix, and each takes minutes to measure. Checking them first tells you whether the problem is air or cooling, so you do not replace expensive equipment that was never the problem.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time: the safety and ethics of this trade, and the report that closes this job.' },
    ],
    recap: [
      'Listen first, then check in order: setpoint, air flow, supply temperature, load, and only then equipment.',
      'A TAB report shows what each box delivered at handover, usually within about 10% of design.',
      'Measured flow gives real cooling: Q = 1.08 × cfm × ΔT. Short air means a short room.',
      'Refrigerant, gas and electrical work belong to certified, licensed technicians.',
    ],
    words: [
      { term: 'test and balance (TAB)', means: 'measuring and adjusting every air and water flow in a new system to its design' },
      { term: 'flow hood', means: 'a fabric hood held over a diffuser that measures the air flow through it' },
      { term: 'manometer', means: 'an instrument that measures air pressure differences, in inches of water' },
      { term: 'BAS', means: 'building automation system: the computer controls that run a building’s HVAC' },
      { term: 'EPA Section 608', means: 'the U.S. certification required to buy and handle refrigerants in stationary equipment' },
    ],
    homework: {
      deed: 'Work one comfort complaint at home in order and write a service log',
      how: 'Pick the least comfortable room at home. Ask the people who use it when and how it bothers them. Then check in order, writing each reading with its time: the thermostat setpoint and schedule; whether the register blows (a tissue held near it); the air temperature at the register and mid-room; blinds, sun, people and devices. Do not open any panel or touch wiring. End with three lines: what you found, the likely cause, and the next step (and who should do it).',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'ae301-12',
    title: 'On the job: safety, ethics and the service report',
    minutes: 14,
    goals: [
      'Name the main hazards of HVAC work and who is licensed to handle them',
      'Apply an engineer’s duty to public safety to a real dilemma',
      'Write a clear service report to a client',
    ],
    steps: [
      {
        say: 'Today: what keeps people alive in this trade, what keeps engineers honest, and the report that ends every job.',
        board: {
          title: 'AE 301 · Lesson 12: Safety, ethics, the report',
          lines: [
            'The hazards, and who may deal with each',
            'The engineer’s first duty: public safety',
            'The report: what you found, did and recommend',
          ],
        },
      },
      {
        say: 'Heating equipment that burns fuel makes carbon monoxide if it burns badly or vents wrong. You cannot see or smell it, and it kills.',
        board: {
          title: 'Hazards in HVAC work',
          lines: [
            'Carbon monoxide: flues, venting, cracked heat exchangers',
            'Electricity: lockout/tagout before opening equipment',
            'Refrigerants: EPA 608; many new ones mildly flammable',
            'Roofs: fall protection at rooftop units',
            'Rotating fans and belts; hot surfaces; confined spaces',
          ],
        },
      },
      { say: 'Every home with fuel-burning equipment or an attached garage should have CO alarms. A suspected CO leak means get out and call 911.' },
      { say: 'Lockout/tagout means the worker shuts off the power, then locks and tags it, so no one can switch it on mid-job. OSHA requires it.' },
      { say: 'Refrigerants are changing. Since 2025, new U.S. home and light commercial systems use lower-warming ones like R-454B and R-32.' },
      { say: 'Those are rated A2L: low toxicity, mildly flammable. Technicians are trained to handle them, and many new systems have leak sensors built in.' },
      {
        check: {
          ask: 'A worker is about to open a rooftop unit to change a fan belt. What must happen first?',
          replies: ['Turn the thermostat down', 'Lock out and tag the unit’s power, and check it is dead', 'Nothing, if the fan is not turning right now'],
          right: 1,
          why: 'A fan at rest can start at any moment on a control call. Lockout/tagout keeps the power off and in the worker’s own hands until the job is done.',
        },
      },
      {
        say: 'Now ethics. Engineering codes of ethics, like the NSPE’s, put one duty first: hold paramount the safety, health and welfare of the public.',
        board: {
          title: 'The engineer’s duties',
          lines: [
            'Public safety, health and welfare come first',
            'Work only within your competence',
            'Be honest in reports and statements',
            'Disclose conflicts of interest',
          ],
        },
      },
      { say: 'In practice it looks small. Not writing a TAB number you did not measure. Not sizing big to sell a bigger unit. Saying “I don’t know” and finding out.' },
      {
        check: {
          ask: 'A client asks you to leave out the outdoor air on the plans to save money, though the code requires it. What should you do?',
          replies: ['Leave it out; the client pays', 'Explain the health reason and the code, and refuse to sign a design without it', 'Leave it out but mention it in an email'],
          right: 1,
          why: 'Outdoor air protects the people inside, and the code requires it. An engineer explains, offers cheaper ways to meet it, and will not sign a design that leaves it out.',
        },
      },
      {
        say: 'Last, the report. Back to last lesson’s hot room. The facilities manager wants it in writing. Here is the shape of a good one.',
        board: {
          title: 'A service report email',
          lines: [
            'Subject: what and where, in a few words',
            'Found: the cause, with your numbers',
            'Did: what you fixed, and the result measured',
            'Recommend: the next step to keep it fixed',
          ],
        },
      },
      { say: 'Numbers make it credible: 310 cfm before, 440 after, against 450 designed. One clear recommendation is worth more than five vague ones.' },
      { say: 'And no blame. The reader may be the person who missed the filter change. Say what happened and what will keep it from happening again.' },
      {
        code: {
          title: 'The hot-room report',
          kind: 'write',
          prompt: 'Write a short email to the facilities manager reporting the conference room fix from Lesson 11: a subject line, what you found (with the air flows), what you did, and what you recommend.',
          starter: 'Hi, the room is fixed now. It was the filter. Thanks.',
          tests: [
            { name: 'Starts with a subject line (Subject: …)', uses: '^Subject:', flags: 'i' },
            { name: 'Gives the air flows in cfm', count: '\\d+\\s*cfm', min: 2, flags: 'i' },
            { name: 'Names the filter as the cause', uses: 'filter', flags: 'i' },
            { name: 'Makes a recommendation', uses: 'recommend', flags: 'i' },
            { name: 'Three to six paragraphs', paragraphs: [3, 6] },
            { name: '80 to 200 words', words: [80, 200] },
          ],
          hints: [
            'Put “Subject:” on the first line, then a blank line, then a short paragraph for found, one for did, one for recommend.',
            'Use the numbers: 310 cfm measured, 450 cfm designed, 440 cfm after the clean filter. Recommend a change schedule.',
          ],
          solution: 'Subject: Conference room heat fixed: clogged filter replaced\n\nHi Marcus, I checked the conference room this morning. The two diffusers were delivering 310 cfm in all, against the 450 cfm the room was designed for. The supply air was cold enough, at 56°F, so the room was simply short of air. The filter was the cause: it read 0.70 in. w.c. of pressure drop, almost three times its clean rating.\n\nI replaced the filter. The diffusers now deliver 440 cfm, within ten percent of design, and the filter drop is back to 0.26.\n\nI recommend changing these filters every three months, as the schedule says; the last change was eight months ago. I can set a reminder in the building system if that helps.\n\nBest regards,\nJordan',
          review: 'Look for a clear subject, the measured numbers before and after, the cause stated plainly, and one specific recommendation. Plain words, no blame.',
          after: 'That email will be forwarded to the people who pay for filters. Numbers and one clear step get the schedule fixed.',
        },
      },
      { note: { prompt: 'In your own words: which hazard in this lesson surprised you most, and who is the right person to deal with it?', example: 'That new refrigerants can be mildly flammable. A certified technician handles them.' } },
      { pause: PAUSE },
      { say: 'Next unit is yours: one real project, a comfort and load study of a room you live in, carried from plan to finished report.' },
    ],
    recap: [
      'Combustion makes carbon monoxide: CO alarms, sound venting, and a 911 call if a leak is suspected.',
      'Lock out and tag power before opening equipment. Refrigerant work needs EPA 608; new A2L ones are mildly flammable.',
      'An engineer’s first duty is public safety: honest numbers, work within competence, no sizing up for profit.',
      'A report: a subject, what you found with numbers, what you did, and one clear recommendation.',
    ],
    words: [
      { term: 'carbon monoxide (CO)', means: 'an invisible, odorless, poisonous gas made when fuel burns incompletely' },
      { term: 'lockout/tagout', means: 'locking and tagging a machine’s power off so it cannot start while someone works on it' },
      { term: 'A2L refrigerant', means: 'a low-toxicity, mildly flammable refrigerant class, like R-454B and R-32' },
      { term: 'standard of care', means: 'what a reasonably careful professional would do in the same situation' },
      { term: 'NSPE Code of Ethics', means: 'the National Society of Professional Engineers’ rules, with public safety first' },
    ],
    homework: {
      deed: 'Check your home’s CO alarms and write a one-paragraph safety note',
      how: 'Find every carbon monoxide alarm in your home (often combined with a smoke alarm). Press its test button and note its expiry date on the back (most last 5 to 10 years). List the fuel-burning appliances and any attached garage. Write a short note of what you found and what is missing, and share it with your household. Buy or ask for an alarm if one is missing.',
      link: 'https://www.cpsc.gov/Safety-Education/Safety-Education-Centers/Carbon-Monoxide-Information-Center',
    },
  },

  // ═══════════════════════════════════════════════ Unit 4 · Your Project
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'ae301-13',
    title: 'Your project: a room study, planned',
    minutes: 12,
    goals: [
      'Choose a room you live in and a measurable comfort question about it',
      'Write a data plan: what to measure, with what, and when',
      'Set the safety limits of the project before you start',
    ],
    steps: [
      {
        say: 'For four lessons you carry one project and keep it: a comfort and load study of one room you really live in. Today, the plan.',
        board: {
          title: 'AE 301 · Lesson 13: Your project, planned',
          lines: [
            'One project, four lessons, yours to keep',
            'A comfort and load study of one room at home',
            'Plan → do → check and improve → finish and show',
            'Today: the room, the question, the data plan',
          ],
        },
      },
      { say: 'Pick a room with a real complaint: hot every afternoon, cold in the mornings, stuffy at night. A problem gives the study a point.' },
      { say: 'No complaint? Pick the room you spend most time in, and ask how much of its load comes from each source.' },
      {
        say: 'Then write the question. A question you can measure is half the project.',
        board: {
          title: 'A good project question',
          lines: [
            'Weak: “Is my room efficient?”',
            'Better: “Why is my bedroom 5°F warmer than the hall',
            '  after 3 PM, and what cheap fix narrows the gap?”',
            'It names a number you can measure, before and after',
          ],
        },
      },
      {
        check: {
          ask: 'Which project question can you actually answer with measurements?',
          replies: ['Is my house green?', 'How much warmer is my room than the hall at 4 PM, and does shading the window cut it?', 'What is the best air conditioner?'],
          right: 1,
          why: 'It names a measurable gap, a time and one change to test. The others have no number to measure and no clear finish.',
        },
      },
      { say: 'Our example all unit is Sam. Sam’s west bedroom, 11 by 13 feet, is hot every summer afternoon. Sam’s question is the “better” one on the board.' },
      {
        say: 'Now the data plan. Write what you will measure, with what, and when.',
        board: {
          title: 'The data plan',
          lines: [
            'Room: length, width, height; walls and windows, net',
            'Windows: size, direction (phone compass), type',
            'Insulation and glass: your best guess of R and SHGC',
            'Log: room and hall °F and RH%, outdoors, 3–5 days',
            'The supply register: its size, and its air flow',
          ],
        },
      },
      { say: 'The tools are cheap: a tape measure, a digital thermometer-hygrometer for about ten to fifteen dollars, your phone, and a spreadsheet or a notebook.' },
      { say: 'Outdoor temperature and humidity come free from the National Weather Service or a nearby weather station. Note the time of each reading.' },
      {
        say: 'And the limits, written into the plan before you start. This project is for looking and measuring, never for opening things up.',
        board: {
          title: 'Safety limits',
          lines: [
            'No opening equipment panels or touching wiring',
            'No gas, refrigerant or combustion work, ever',
            'No climbing onto roofs or into hot attics',
            'Renting? Ask the landlord before any change',
            'Anything past this: a licensed professional',
          ],
        },
      },
      {
        check: {
          ask: 'Sam wants to know the insulation in the wall. Which is the safe way to find out for this project?',
          replies: ['Cut a hole in the drywall to look', 'Make a best guess from the house’s age and records, and note it as an assumption', 'Pull the outlet cover off while the power is on'],
          right: 1,
          why: 'A study can run on stated assumptions. Opening walls or outlets is not needed and is not safe. Write down every guess so a reader knows what you assumed.',
        },
      },
      { say: 'Ask the people you live with first. A study that runs a thermometer in a shared room goes better when everyone knows why it is there.' },
      { say: 'Write down every assumption, like R-13 walls or 0.5 air changes an hour. A study that names its guesses is honest and can be improved.' },
      {
        solve: {
          title: 'Sam’s room: the leaking air',
          prompt: 'Sam’s room is 11 ft by 13 ft with an 8 ft ceiling. Sam assumes 0.5 air changes per hour. How much outside air leaks in, in cfm?',
          answer: 9.53,
          tolerance: 0.1,
          unit: 'cfm',
          hints: [
            'Volume = 11 × 13 × 8. Then cfm = ACH × volume ÷ 60.',
            'Volume is 1,144 ft³. 0.5 × 1,144 ÷ 60 = ?',
          ],
          solution: 'Volume = 11 × 13 × 8 = 1,144 ft³. cfm = 0.5 × 1,144 ÷ 60 ≈ 9.5 cfm. Write 0.5 ACH in the plan as an assumption.',
          after: 'Your first project number, with its assumption written beside it. That is how every load study starts.',
        },
      },
      { note: { prompt: 'Write your project plan: the room, your question, what you will measure and with what, your safety limits, and your assumptions.', example: 'West bedroom. Why 5°F hotter than the hall after 3 PM? Tape, hygrometer, phone. 5 days at 8 AM and 4 PM. R-13 walls assumed.' } },
      { pause: PAUSE },
      { say: 'Next time you carry it out: take the measurements, keep the log, and work the loads.' },
    ],
    recap: [
      'One project for the unit: a comfort and load study of a room you live in.',
      'A good question names a number you can measure, before and after one change.',
      'Plan the data: dimensions, windows and direction, a temperature and humidity log, outdoor weather.',
      'Write the safety limits and every assumption into the plan before you start.',
    ],
    words: [
      { term: 'data plan', means: 'a list of what will be measured, with what instrument, and when' },
      { term: 'assumption', means: 'a value you guess and write down because you cannot measure it' },
      { term: 'hygrometer', means: 'an instrument that measures relative humidity' },
      { term: 'project question', means: 'the one measurable question a study sets out to answer' },
    ],
    homework: {
      deed: 'Write your room-study plan: room, question, data plan, limits',
      how: 'Choose the room. Write, on one page or in a document: your question (with a number to measure), the measurements and tools, the times you will log (for example 8 AM and 4 PM for five days), your assumptions, and the safety limits from class. If you rent or share the home, tell the people you live with what you are doing.',
      link: 'https://www.weather.gov',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'ae301-14',
    title: 'Your project: measuring the room and working its loads',
    minutes: 13,
    goals: [
      'Take and log temperature and humidity readings that can be trusted',
      'Measure the room and work its cooling load from your own numbers',
      'Find which part of the load is the largest',
    ],
    steps: [
      {
        say: 'Today you do the work of the project: measure the room, keep the log, and work the loads with the methods from Unit 2.',
        board: {
          title: 'AE 301 · Lesson 14: Your project, done',
          lines: [
            'Measure the room, net of windows',
            'Log the temperatures at the same times each day',
            'Work the heating and cooling loads',
            'Find the biggest piece',
          ],
        },
      },
      { say: 'Start with the plan you wrote last time. Follow it as written, and note anything you had to change, and why.' },
      { say: 'Measure twice. Write each wall’s width and height, then each window’s, and subtract to get net wall. A sketch with numbers on it saves mistakes.' },
      {
        say: 'Readings are only worth something if they are taken the same way each time. Here is how.',
        board: {
          title: 'A reading you can trust',
          lines: [
            'Meter at chest height, mid-room',
            'Away from the window, lamps, vents and electronics',
            'Let it settle 10 minutes before you read it',
            'Same times each day; note sun, people, door open?',
          ],
        },
      },
      {
        check: {
          ask: 'Where should Sam put the thermometer to log the room’s temperature?',
          replies: ['On the sunny windowsill', 'Mid-room at chest height, away from the window, vents and electronics', 'On top of the computer'],
          right: 1,
          why: 'A sunny sill or a warm computer measures the thing, not the room. Mid-room at chest height, out of drafts and sun, reads what a person feels.',
        },
      },
      {
        say: 'Keep the log as a table, one row a reading. A spreadsheet is ideal: it will draw the chart for you in Lesson 16.',
        board: {
          title: 'The log',
          lines: [
            'Date · time · room °F · room RH% · hall °F',
            'Outdoor °F and RH% from the weather service',
            'Notes: sun on the glass? blinds? people? door?',
            'At least 3 days, ideally 5',
          ],
        },
      },
      { say: 'Sam’s log, five afternoons at 4 PM: the room averages 81°F, the hall 76°F, with the outdoors near 92°F. A 5°F gap, every day.' },
      { say: 'Now the loads. Sam’s window faces west: 20 ft² of double-pane clear glass. Its SHGC is about 0.6, and the late sun on it is about 200 Btu/h per ft².' },
      {
        solve: {
          title: 'The sun through Sam’s window',
          prompt: 'Sam’s west window is 20 ft² of clear double-pane glass with an SHGC of 0.60. At 4 PM the sun on it is about 200 Btu/h per ft². How much solar heat comes through it?',
          answer: 2400,
          tolerance: 10,
          unit: 'Btu/h',
          hints: [
            'Q = A × SHGC × solar.',
            '20 × 0.60 × 200 = ?',
          ],
          solution: 'Q = 20 × 0.60 × 200 = 2,400 Btu/h. That is the sun alone, before the glass’s conduction, the walls, the people or the computer.',
          after: 'Put it on the list beside every other gain. Then see where it stands.',
        },
      },
      {
        say: 'Here is Sam’s whole afternoon list, from the Unit 2 checklist.',
        board: {
          title: 'Sam’s sensible gains at 4 PM',
          lines: [
            'Sun through the west glass: 2,400 Btu/h',
            'Glass and wall conduction: 300',
            'Computer and lamp, 200 W: 680',
            'Sam, seated: 250 · leaks: 9.5 cfm × 1.08 × 17 ≈ 170',
            'Total ≈ 3,800 Btu/h sensible',
          ],
        },
      },
      {
        check: {
          ask: 'Of Sam’s 3,800 Btu/h, the sun through the window is 2,400. About what share of the load is it?',
          replies: ['About a quarter', 'About 63%, the biggest piece by far', 'About 10%', 'About 95%'],
          right: 1,
          why: '2,400 ÷ 3,800 ≈ 0.63. The sun through one window is nearly two-thirds of the room’s afternoon load. That points the project at the glass.',
        },
      },
      { say: 'Work the winter heating load the same way, with the 99% design temperature, so your study covers both seasons. Keep every step on the sheet.' },
      { say: 'Find the biggest piece on your own list too. In most sunny rooms it is the glass; in a crowded one, people and devices; in winter, often the leaks.' },
      { say: 'If your room’s numbers surprise you, good. A surprise is a finding. Check the arithmetic, then write it down.' },
      {
        explain: {
          ask: 'In your own words: why log the room at the same times over several days instead of taking one reading?',
          look: ['same', 'days', 'weather', 'pattern', 'compare'],
          model: 'One reading could be a fluke: a cloudy day, a door left open, a crowd in the room. Readings at the same times over several days show the pattern and let me compare fairly, so when I change something I can tell whether the change made the difference or the weather did.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time you check the study and try to improve the room: one safe, cheap change, measured before and after.' },
    ],
    recap: [
      'Measure each wall and window, and use net wall area. A sketch with numbers saves mistakes.',
      'Read at chest height, mid-room, out of sun and drafts, at the same times each day.',
      'Work the loads with your own numbers and list every gain. Find the biggest piece.',
    ],
    words: [
      { term: 'log', means: 'a table of readings, each with its date, time and conditions' },
      { term: 'settling time', means: 'the minutes an instrument needs to read its surroundings truly' },
      { term: 'dominant load', means: 'the single largest part of a room’s heating or cooling load' },
      { term: 'clear glass', means: 'uncoated window glass, which lets most of the sun’s heat through' },
    ],
    homework: {
      deed: 'Log your room for 3–5 days and work its cooling and heating loads',
      how: 'Measure the room and its windows and sketch them with numbers. Log the room (and a hall or other room) at the same two times each day for three to five days, with outdoor readings from the weather service. Then work the cooling load at your hottest logged hour and the heating load at the 99% design temperature. Circle the biggest gain.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'ae301-15',
    title: 'Your project: checking the study and improving the room',
    minutes: 14,
    goals: [
      'Check the study’s numbers with the sanity tests from Unit 2',
      'Compare the room’s load with the cooling its register delivers',
      'Test one safe, cheap fix, one change at a time, and measure it',
    ],
    steps: [
      {
        say: 'A study is not done when the numbers are in. Today you check them, then try to make the room better and measure whether you did.',
        board: {
          title: 'AE 301 · Lesson 15: Check and improve',
          lines: [
            'Check: units, ratios, a second method',
            'Compare: the load against what the air delivers',
            'Improve: one safe, cheap change at a time',
            'Measure again, the same way as before',
          ],
        },
      },
      { say: 'First, the Unit 2 checks. Sam’s 3,800 Btu/h on 143 ft² is about 27 Btu/h per ft²: high, but a west room with big clear glass often is.' },
      { say: 'Does the log agree with the numbers? The room runs 5°F hotter than the hall in the afternoon, just when the sun is on the glass. It agrees.' },
      {
        say: 'How much cooling does the room really get? Sam timed a bag at the register, as you did in Lesson 3’s homework, and read the supply air temperature.',
        board: {
          title: 'Load against delivery',
          lines: [
            'Register: about 120 cfm at 57°F',
            'Room target: 77°F, so ΔT = 20°F',
            'Delivered = 1.08 × 120 × 20',
            'Compare with the 3,800 Btu/h load',
          ],
        },
      },
      {
        solve: {
          title: 'How short is Sam’s room?',
          prompt: 'Sam’s register delivers about 120 cfm of 57°F air to a room held at 77°F. The room’s sensible load at 4 PM is 3,800 Btu/h. By how many Btu/h does the cooling fall short of the load?',
          answer: 1208,
          tolerance: 10,
          unit: 'Btu/h',
          hints: [
            'Delivered = 1.08 × cfm × ΔT, with ΔT = 77 − 57 = 20.',
            'Delivered = 2,592 Btu/h. Short = 3,800 − 2,592.',
          ],
          solution: 'Delivered = 1.08 × 120 × 20 = 2,592 Btu/h. Short = 3,800 − 2,592 = 1,208 Btu/h. The room warms until its walls and the hall take the rest, so it runs hot.',
          after: 'Two ways to close the gap: more air, which is a job for a pro, or less load. The load is yours to cut.',
        },
      },
      {
        say: 'Here are the safe, cheap fixes, the biggest first. Pick one that hits the biggest piece of your load.',
        board: {
          title: 'Fixes to try (safe and cheap)',
          lines: [
            'Shade the glass: blinds, curtains, an outside shade',
            'Clear the register and the return path (door gap)',
            'Cut plug loads: LED bulbs, devices off when away',
            'Seal drafts: weatherstrip, door sweeps',
            'Not yours: ducts, dampers, equipment. Ask a pro.',
          ],
        },
      },
      {
        lab: {
          title: 'Shading a window under the sun lamp',
          at: 0,
          intro: 'Come to the demonstration table. The sun lamp is set for a west window at 4 PM in July. Behind the glass is a heat-flux sensor.',
          steps: [
            {
              do: 'Read the sensor behind the bare glass',
              see: 'It reads about 120 Btu/h per ft² coming through the clear glass. Your hand behind it feels warm at once.',
            },
            {
              do: 'Lower a light-colored blind inside the glass',
              see: 'The reading falls to about 85. The blind reflects some sun back out, but it gets hot itself, and that heat is already inside.',
            },
            {
              do: 'Raise the blind and lower a shade screen outside',
              see: 'The reading falls to about 35. The sun is stopped before it reaches the glass at all.',
            },
            {
              do: 'Compare the two shades',
              ask: 'Why does the outside shade beat the inside blind?',
              replies: ['It stops the sun’s heat before it passes the glass', 'It is darker, so it absorbs more', 'The blind lets in more air'],
              right: 0,
              why: 'Heat that passes the glass is in the room, even if a blind catches it. An outside shade turns it away outside. That is why awnings and overhangs work so well.',
            },
          ],
          record: 'In your own words: which shading could you try on your own window, and how much would you expect it to cut?',
          after: 'Outside shading is the strongest fix, but even an inside blind cuts a good share. In a rental, a blind or curtain is often the change you may make.',
        },
      },
      { say: 'Sam can’t put an awning on a rental, so Sam closes a light-colored blind from 2 PM.' },
      {
        say: 'By the lab’s numbers, an inside blind cuts the sun through the glass by about 30%. Here is what that does to Sam’s list.',
        board: {
          title: 'Sam’s fix, on paper',
          lines: [
            'Sun through glass: 2,400 × 0.7 ≈ 1,700 Btu/h',
            'New load: about 3,800 − 700 = 3,100 Btu/h',
            'Delivered: 2,592 Btu/h. Gap now about 500',
            'Prediction: the room should run closer to the hall',
          ],
        },
      },
      { say: 'Write the prediction down before you measure. Then the log tests your study, not just the blind.' },
      { say: 'Not every fix is yours. Ducts, dampers and the equipment itself belong to a licensed contractor. Your study can point them to the problem.' },
      { say: 'Change one thing at a time, then log again the same way. If you change three things at once, you will not know which one helped.' },
      {
        check: {
          ask: 'Sam closes the blind and finds the room 2°F cooler the next day, which was also cloudier. What should Sam do?',
          replies: ['Call it proven', 'Log several days with the blind, and compare days with similar outdoor temperature and sun', 'Change two more things at once'],
          right: 1,
          why: 'One cloudy day could explain the drop. Several days, compared against days with similar weather, show whether the blind made the difference.',
        },
      },
      { say: 'Sam’s result after five days: with the blind closed from 2 PM, the 4 PM gap to the hall fell from 5°F to about 2°F on similar days. That is a finding.' },
      {
        check: {
          ask: 'The gap is still 2°F. Sam suspects the register delivers too little air. What is Sam’s right next step?',
          replies: ['Open the air handler and speed up the fan', 'Write it as a finding and recommend a licensed HVAC contractor check that duct', 'Close every other register in the house'],
          right: 1,
          why: 'Duct and fan work is a professional’s. Closing many registers can starve the system. The study’s job is to find it and say so clearly.',
        },
      },
      { note: { prompt: 'Write your check and improvement: the sanity checks you ran, the fix you tried, and the before and after numbers.', example: 'Load 27 Btu/h·ft², agrees with the log. Closed blind at 2 PM: gap 5°F → 2°F over 5 similar days.' } },
      { pause: PAUSE },
      { say: 'Next time, the last step: finish the study, show it, and learn to name it on a résumé and in an interview.' },
    ],
    recap: [
      'Check the study with ratios and against the log before trusting it.',
      'Compare the load with what the register delivers: 1.08 × cfm × ΔT. The gap shows how short the room is.',
      'Cut the biggest load safely first. Outside shading beats an inside blind; ducts and equipment are a pro’s.',
      'Change one thing at a time and log again the same way, on comparable days.',
    ],
    words: [
      { term: 'heat-flux sensor', means: 'a thin plate that measures the heat flowing through a surface' },
      { term: 'exterior shading', means: 'an awning, screen or overhang that stops the sun before it reaches the glass' },
      { term: 'shortfall', means: 'how much less cooling or heating a room gets than its load needs' },
      { term: 'before-and-after test', means: 'measuring the same way before and after one change, to see its effect' },
    ],
    homework: {
      deed: 'Try one safe fix on your room and log its effect for 3+ days',
      how: 'Run the sanity checks on your study. Compare the load with what your register delivers, if you estimated it. Choose one safe, cheap fix aimed at your biggest load (shading, clearing a register, cutting plug loads, weatherstripping). Make that one change, log at the same times for at least three days, and compare with days of similar weather.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'ae301-16',
    title: 'Your project: the finished study, shown and named',
    minutes: 13,
    goals: [
      'Write a one-page room study with its question, method, findings and fix',
      'Name the project on a résumé with an action verb and numbers',
      'Choose what to learn next on the road to HVAC engineering',
    ],
    steps: [
      {
        say: 'Last lesson. You finish the study, show it to someone, and learn to name it so it helps you get hired.',
        board: {
          title: 'AE 301 · Lesson 16: Finish and show',
          lines: [
            'A one-page study: question, method, findings, fix',
            'Shown to the people who live there',
            'A résumé line and an interview answer',
            'What to learn next',
          ],
        },
      },
      {
        say: 'The study fits on one page. Every engineer’s report has these parts, in this order.',
        board: {
          title: 'The one-page study',
          lines: [
            'Question: the gap you set out to explain',
            'Method: measurements, log, loads, assumptions',
            'Findings: the numbers, a chart of the log',
            'Fix tried and its result, before and after',
            'Recommendation: the next step, and who does it',
          ],
        },
      },
      { say: 'The chart sells it. Plot the room and the hall at 4 PM, day by day, with a line where the blind was first closed. Anyone can read it.' },
      { say: 'State your assumptions in a short list. Sam’s: R-13 walls, 0.5 ACH, SHGC 0.6, 200 Btu/h per ft² of sun. A reader can disagree and recompute.' },
      {
        check: {
          ask: 'Where does Sam’s advice that a contractor check the duct belong in the study?',
          replies: ['In the method', 'In the recommendation, with the shortfall number that supports it', 'It should be left out'],
          right: 1,
          why: 'A recommendation is backed by a finding: the register delivers about 1,200 Btu/h less than the load. It says who should act, and why.',
        },
      },
      { say: 'Show it. Hand it to whoever you live with or the landlord. Their questions will tell you what was unclear.' },
      { say: 'Fix what confused them, and keep the study as a PDF with your log. It is the first piece of an engineering portfolio.' },
      {
        say: 'Now name it on a résumé. An action verb, what you did, and numbers.',
        board: {
          title: 'A résumé line',
          lines: [
            'Weak: “Did a project about my room’s temperature.”',
            'Strong: “Calculated a bedroom’s heating and cooling',
            '  loads and logged it for 10 days; found west glass',
            '  was 63% of the load; shading cut the gap 5°F → 2°F.”',
          ],
        },
      },
      { say: 'In an interview, tell it in four beats: the situation, your task, what you did, and the result. Interviewers call that STAR.' },
      {
        code: {
          title: 'Your résumé line',
          kind: 'write',
          prompt: 'Write one or two résumé lines for your room study. Start with an action verb, say what you did, and give at least two numbers from your results.',
          starter: 'I did a project about my room’s temperature.',
          tests: [
            { name: 'Starts with an action verb', uses: '^(Calculated|Measured|Analyzed|Performed|Conducted|Logged|Led|Designed|Modeled|Studied)', flags: 'i' },
            { name: 'Gives at least two numbers', count: '\\d+', min: 2 },
            { name: 'Names the load or the heat', uses: 'load|Btu|heat', flags: 'i' },
            { name: 'One or two sentences', sentences: [1, 2] },
            { name: '20 to 60 words', words: [20, 60] },
          ],
          hints: [
            'Begin with a verb such as Calculated or Measured. Leave out “I”.',
            'Use your numbers: how many days you logged, the biggest load’s share, the gap before and after.',
          ],
          solution: 'Calculated the heating and cooling loads of a west-facing bedroom and logged its temperature for 10 days. Found that window solar gain was 63% of the afternoon load; closing a shade cut the gap to the hall from 5°F to 2°F.',
          review: 'Look for an action verb first, real numbers from the study, a clear finding, and a measured result. No “I”, no filler.',
          after: 'That line shows load calculation, measurement and a tested result. It is the work this class trains you for.',
        },
      },
      {
        say: 'And what next? Here is the road from this room to a career.',
        board: {
          title: 'What to learn next',
          lines: [
            'AE 302: power and lighting, the other half of MEP',
            'ASHRAE: a student branch, its handbooks and events',
            'An internship at an MEP design or TAB firm',
            'The FE exam, then the PE: HVAC and Refrigeration',
          ],
        },
      },
      { say: 'In the U.S., engineers usually pass the NCEES FE exam near graduation, then work about four years under a PE.' },
      { say: 'Then they take the PE exam, which for this field is Mechanical: HVAC and Refrigeration. Each state’s board sets its own rules, so check yours.' },
      {
        check: {
          ask: 'Which is the usual U.S. path to becoming a licensed professional engineer in HVAC?',
          replies: ['Pass the PE exam right after high school', 'Pass the FE exam, gain about four years of supervised experience, then pass the PE exam', 'Get any certificate online'],
          right: 1,
          why: 'Most state boards ask for an accredited degree, the FE exam, about four years of experience under a licensed engineer, and the PE exam. Rules vary a little by state.',
        },
      },
      {
        explain: {
          ask: 'Tell me about your room study as you would in an interview: the situation, your task, what you did, and the result.',
          look: ['load', 'measured', 'logged', 'result', 'shade'],
          model: 'My bedroom ran hot every afternoon. I set out to find out why and fix it cheaply. I measured the room, logged its temperature for ten days, and calculated its loads, which showed the west window’s sun was most of the load. Closing a shade cut the gap to the hall from five degrees to two, and I recommended a duct check for the rest.',
        },
      },
      { pause: PAUSE },
      { say: 'That is AE 301. You can find a load, read the air, size the ducts, and tell a client the truth about it. Look up at the next ceiling you walk under.' },
    ],
    recap: [
      'A study fits on one page: question, method, findings with a chart, the fix and its result, a recommendation.',
      'State every assumption, so a reader can check and recompute.',
      'On a résumé: an action verb, what you did, and numbers. In an interview: situation, task, action, result.',
      'Next: AE 302, ASHRAE, an MEP internship, and the FE then PE exams.',
    ],
    words: [
      { term: 'MEP', means: 'mechanical, electrical and plumbing: the building systems engineering trade' },
      { term: 'FE exam', means: 'the NCEES Fundamentals of Engineering exam, the first step to a U.S. license' },
      { term: 'PE exam', means: 'the NCEES Principles and Practice of Engineering exam, taken after experience' },
      { term: 'STAR', means: 'situation, task, action, result: a way to tell a project in an interview' },
      { term: 'ASHRAE', means: 'the professional society for heating, ventilating, air conditioning and refrigeration' },
    ],
    homework: {
      deed: 'Finish your one-page room study, show it, and write its résumé line',
      how: 'Write the one-page study: question, method, findings (with a chart of your log), the fix and its before-and-after result, your assumptions, and a recommendation. Show it to the people you live with or your landlord and note their questions. Add the résumé line to your résumé or portfolio, and practice telling it aloud in under a minute.',
      link: 'https://ncees.org/exams/pe-exam/mechanical/',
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
  {
    ask: 'A bedroom holds 1,200 ft³ of air and leaks 0.5 air changes per hour. How much outside air leaks in?',
    replies: ['600 cfm', '0.4 cfm', '10 cfm', '36,000 cfm'],
    right: 2,
    why: 'cfm = ACH × volume ÷ 60 = 0.5 × 1,200 ÷ 60 = 10 cfm. Forgetting the ÷ 60 gives 600, which is cubic feet an hour.',
  },
  {
    ask: 'Which outdoor temperature should a heating load be designed for?',
    replies: ['The 99% heating design temperature, colder only about 88 hours of a typical year', 'The coldest temperature ever recorded there', 'The average winter temperature', 'Whatever the thermostat is set to'],
    right: 0,
    why: 'The 99% value from ASHRAE climate data is cold enough to keep people comfortable nearly all the time without sizing for a once-a-century night.',
  },
  {
    ask: 'Forty cfm of outdoor air at 110 grains per pound enters a room held at 60 grains per pound. About what latent load does it add?',
    replies: ['About 2,160 Btu/h', 'About 27 Btu/h', 'About 100 Btu/h', 'About 1,360 Btu/h'],
    right: 3,
    why: 'Q latent = 0.68 × cfm × Δgrains = 0.68 × 40 × 50 = 1,360 Btu/h.',
  },
  {
    ask: 'A room’s sensible cooling load is 10,800 Btu/h. Supply air is 55°F and the room is 75°F. How much supply air does it need?',
    replies: ['1,000 cfm', '500 cfm', '216 cfm', '10,800 cfm'],
    right: 1,
    why: 'cfm = Q sensible ÷ (1.08 × ΔT) = 10,800 ÷ (1.08 × 20) = 500 cfm. Only the sensible load sets the air flow.',
  },
  {
    ask: 'A bare supply duct at 58°F runs through a ceiling where the air’s dew point is 62°F. What will happen, and what is the fix?',
    replies: ['It stays dry, because 58°F is far above freezing', 'It stays dry, because the ceiling air is warm', 'It sweats, being below the dew point; insulate it with a sealed vapor jacket', 'It sweats only when the fan stops'],
    right: 2,
    why: 'Any surface colder than the air’s dew point condenses water. Insulation keeps the outside warm, and a sealed jacket keeps humid air off the cold metal.',
  },
  {
    ask: 'A homeowner’s new air conditioner is far bigger than the Manual J load. What is the most likely result?',
    replies: ['It short-cycles and removes too little moisture, so rooms feel cool but clammy', 'It dries the air better than a smaller unit', 'It always costs less to run', 'It needs no ducts'],
    right: 0,
    why: 'An oversized unit reaches the setpoint fast and shuts off before the coil has pulled much water out. That is short cycling: clammy rooms, swings and wear.',
  },
  {
    ask: 'After the coil, filter and grilles, a duct system has 0.30 in. w.c. left to spend. Its longest run is 200 ft of total effective length. What friction rate can it afford?',
    replies: ['0.06 in. per 100 ft', '0.6 in. per 100 ft', '1.5 in. per 100 ft', '0.15 in. per 100 ft'],
    right: 3,
    why: 'Friction rate = available × 100 ÷ TEL = 0.30 × 100 ÷ 200 = 0.15 in. w.c. per 100 ft.',
  },
  {
    ask: 'A room designed for 450 cfm is too hot. A flow hood reads 330 cfm, and the supply air is a proper 55°F. What should you suspect first?',
    replies: ['A failed compressor', 'Something choking the air, such as a clogged filter or a closed damper', 'Too much refrigerant in the system', 'A thermostat reading in Celsius'],
    right: 1,
    why: 'Cold air arriving in too small an amount points to the air side. Filters and dampers are the cheap, common causes, so they are checked before the equipment.',
  },
  {
    ask: 'In the U.S., who may buy and handle the refrigerant in a building’s air-conditioning equipment?',
    replies: ['A technician with EPA Section 608 certification', 'Anyone wearing gloves and goggles', 'Only the building’s owner', 'The design engineer, by sealing the drawings'],
    right: 0,
    why: 'EPA Section 608 certification is required to buy and handle refrigerants for stationary equipment. Engineers specify and check; certified technicians do the work.',
  },
  {
    ask: 'To cut the afternoon sun through a west window, which usually works best?',
    replies: ['An inside blind, because it is closest to the room', 'A dark inside curtain, because it soaks up the sun', 'An outside shade or awning, because it stops the heat before it passes the glass', 'A lower thermostat setting in the afternoon'],
    right: 2,
    why: 'Heat that passes the glass is already in the room, even if a blind catches it. An outside shade turns the sun away outdoors, often cutting far more of the gain.',
  },
];
