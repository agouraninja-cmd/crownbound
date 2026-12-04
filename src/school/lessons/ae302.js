// AE 302 — Building Electrical & Lighting Systems. Professor Meena Seshadri,
// the Cutaway Room (the Sawtooth Studios). The service and the panel, circuits,
// wire sizes and breakers, lighting by the lumen method, and controls,
// emergency power and solar. Its stations: 0 the demonstration table (the sun
// lamp and a dimmable panel under it), 1 the wall section (not used here),
// 2 the mechanical bay (the breaker panel and the lit frame, Pilar at work).
// The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'ae302-1',
    title: 'From the utility to the outlet: service and panels',
    minutes: 14,
    goals: [
      'Follow power from the utility through the meter and panel to a branch circuit',
      'Tell the hot, neutral and ground apart, and say where neutral meets ground',
      'Work out the amps a house’s service must carry from its loads',
    ],
    steps: [
      {
        say: 'Welcome back to the Cutaway Room. Today a building gets its power. Follow the wire from street to outlet, and nothing in the wall will surprise you.',
        board: {
          title: 'AE 302 · Lesson 1: Service and panels',
          lines: [
            'Utility transformer → meter → main panel → circuits',
            'Hot, neutral and ground: three jobs',
            'One-line diagram: the building’s power on a page',
            'How big a service does a house need?',
          ],
        },
      },
      { say: 'A word of respect first. Electricity kills. Everything we do here is design and reading. Real panels are opened by licensed electricians.' },
      {
        say: 'Power comes from the utility at thousands of volts and is stepped down by a transformer on a pole or a pad outside the building.',
        board: {
          title: 'The path of power',
          lines: [
            'Utility transformer (on the pole or a ground pad)',
            'Service conductors into the building',
            'Meter: the utility’s cash register',
            'Main panel: main breaker, then the branch breakers',
            'Branch circuit → outlets, lights, appliances',
          ],
        },
      },
      { say: 'Engineers draw this as a one-line diagram: one line for each run of wires. A good one shows an electrician the whole building at a glance.' },
      { say: 'It reads from top to bottom like a family tree. The utility is at the top, the loads at the bottom, and every meter and breaker is a stop between.' },
      {
        say: 'A U.S. house is usually fed 120/240 volts, single-phase, on three wires. The transformer is wound with a center tap, and that tap is the neutral.',
        board: {
          title: 'Residential service: 120/240 V',
          lines: [
            'Two hot wires, 180° apart, plus a neutral',
            'Hot to neutral: 120 V (lights, outlets)',
            'Hot to hot: 240 V (dryer, range, AC, EV charger)',
            'Typical size: 100, 150 or 200 amps',
            'Power: P = V × I  (watts = volts × amps)',
          ],
        },
      },
      { say: 'Offices and shops are usually three-phase: three hot wires. A common one is 120/208 volts, with any hot to neutral at 120 and any two hots at 208.' },
      {
        check: {
          ask: 'On a 120/240-volt house service, an electrician touches a meter’s leads to the two hot wires. What does it read?',
          replies: ['0 volts, because both are hot', '120 volts', '240 volts', '60 volts'],
          right: 2,
          why: 'The two hot legs are on opposite halves of the transformer winding, so between them you get 240 V. Either one to neutral is 120 V.',
        },
      },
      {
        lab: {
          title: 'The panel, from the front',
          at: 2,
          intro: 'Come to the mechanical bay. Pilar has the panel door off. Look, do not touch: this is a demonstration board, and a real one is never opened like this.',
          steps: [
            {
              do: 'Read the main breaker',
              see: 'At the top, one big breaker reads 200 A. Pilar says that is the most the whole house can draw. It shuts off everything below it.',
            },
            {
              do: 'Look at the bus bars',
              see: 'Two metal bars run down the middle, one for each hot leg. A single breaker clips onto one bar. Neighboring slots take alternate bars, so the loads spread over both legs.',
            },
            {
              do: 'Find the dryer’s breaker',
              ask: 'The dryer’s breaker is two slots tall and its handles are tied together. Why?',
              replies: ['It clips to both hot bars to give 240 V and trips both together', 'It is just a larger breaker for more power', 'It needs two neutrals'],
              right: 0,
              why: 'A 240 V circuit uses both hot legs. A double-pole breaker connects to both bars and opens both together if either leg is overloaded.',
            },
            {
              do: 'Find the neutral and ground bars',
              ask: 'In this main panel a screw ties neutral to ground. Where else in a house should they be joined?',
              replies: ['In every subpanel', 'At every outlet', 'Nowhere else: only here at the service'],
              right: 2,
              why: 'Neutral and ground are bonded once, at the service. If they were joined again further down, normal load current would flow on the ground wires.',
            },
          ],
          record: 'In your own words: what is the difference between a neutral wire and a ground wire?',
          after: 'The neutral carries current all day. The ground carries it only in a fault, long enough to trip a breaker.',
        },
      },
      { say: 'Say it plainly. Neutral is the working return path. Ground is the safety path: in a fault it gives current an easy way home, and the breaker trips.' },
      { say: 'The system is also tied to the earth by a grounding electrode: rods driven into soil, or steel in the footing. That steadies voltages.' },
      {
        say: 'Now sizing the service. The NEC, the National Electrical Code, adds up the loads, then applies demand factors, since not everything runs at once.',
        board: {
          title: 'Service load, simplified (a house)',
          lines: [
            'General lighting: 3 VA × floor area',
            '2,000 ft² → 6,000 VA; plus 4,500 VA small-appliance, laundry',
            'First 3,000 VA at 100%, the rest at 35%: 5,625 VA',
            'Range 8,000 · dryer 5,000 · AC 4,800 · water heater 4,500',
            'Total 27,925 VA ÷ 240 V = 116 A → a 150 or 200 A service',
          ],
        },
      },
      { say: 'That is a calculated load. The real method has more steps, and states adopt different code editions. The inspector has the final say.' },
      {
        check: {
          ask: 'A calculated load is 36,000 VA on a 240-volt service. What current is that, and what is the smallest standard service size that carries it?',
          replies: ['About 150 A, so a 150 A service', 'About 150 A, so a 100 A service', 'About 8,640,000 A, so no service will do', 'About 36 A, so a 60 A service'],
          right: 0,
          why: 'I = VA ÷ V = 36,000 ÷ 240 = 150 A. A 150 A service just carries it, with no spare room, so designers often step up to 200 A.',
        },
      },
      {
        solve: {
          title: 'The current a service must carry',
          prompt: 'After demand factors, a house’s calculated load is 31,200 VA on a 240-volt single-phase service. How many amps is that?',
          answer: 130,
          tolerance: 1,
          unit: 'amps',
          hints: [
            'Current is power divided by voltage: I = VA ÷ V.',
            '31,200 ÷ 240 = ?',
          ],
          solution: 'I = 31,200 VA ÷ 240 V = 130 A. A 150 A service would carry it, but 200 A leaves room for a heat pump or an EV charger later.',
          after: 'Designers leave room, since it is far cheaper to size a service up on paper than to replace it.',
        },
      },
      { note: { prompt: 'In your own words: trace the path of power from the street to an outlet, naming each stop.', example: 'Transformer, service wires, meter, main breaker, branch breaker, cable, outlet.' } },
      { pause: PAUSE },
      { say: 'Next, one circuit in detail: how a breaker and a wire size are chosen together.' },
    ],
    recap: [
      'Power runs utility transformer → meter → main panel → branch circuits. A one-line diagram draws it.',
      'A house has 120/240 V: hot to neutral is 120, hot to hot 240. Offices are often three-phase, 120/208 V.',
      'Neutral carries current; ground is the fault path. They are tied together only at the service.',
      'Service size: add loads with demand factors, then I = VA ÷ 240. 200 A is typical.',
    ],
    words: [
      { term: 'service', means: 'the power entering a building from the utility: its wires, meter and main disconnect' },
      { term: 'panel', means: 'the box with the main breaker and the branch breakers; also called the panelboard' },
      { term: 'neutral', means: 'the wire that carries current back to the source during normal use' },
      { term: 'ground', means: 'the safety wire that gives fault current a path to trip a breaker' },
      { term: 'one-line diagram', means: 'a drawing of a building’s power, one line for each run of wires' },
      { term: 'bus bar', means: 'a metal bar in a panel that the breakers clip onto' },
      { term: 'VA', means: 'volt-amps: voltage times current, the unit for loads on a service' },
    ],
    homework: {
      deed: 'Read your home’s panel and sketch its one-line diagram',
      how: 'Open only the panel’s small hinged door; never unscrew or remove the cover behind it. Read the main breaker’s size and each branch breaker’s amps and its label. Sketch the one-line diagram: street, meter, main, then each circuit and what it serves. Note any breaker two slots tall with its handles tied together: that is a 240 V circuit.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'ae302-2',
    title: 'Circuits, wire sizes and breakers',
    minutes: 14,
    goals: [
      'Pair a copper wire gauge with its breaker size',
      'Apply the 125% rule to a load that runs for hours',
      'Find the voltage drop on a long run of wire',
    ],
    steps: [
      {
        say: 'A breaker and a wire are a pair. Today we learn why each size of one goes with each size of the other, and what the pairing protects.',
        board: {
          title: 'AE 302 · Lesson 2: Circuits, wire and breakers',
          lines: [
            'A breaker protects the wire, not the appliance',
            'Wire size: set by the heat it can stand',
            'Continuous loads: the 125% rule',
            'Long runs: voltage drop',
          ],
        },
      },
      { say: 'Current in a wire makes heat. The thinner the wire, the more resistance, and the hotter it runs. Too hot, and the insulation fails.' },
      {
        say: 'Wire size is the American Wire Gauge, AWG. The smaller the number, the thicker the wire. Houses mostly use three sizes of copper cable.',
        board: {
          title: 'Wire and breaker pairs (copper house cable)',
          lines: [
            '14 AWG → 15 A breaker (lights, bedrooms)',
            '12 AWG → 20 A breaker (kitchen, outlets)',
            '10 AWG → 30 A breaker (dryer, water heater)',
            '8 AWG → 40 A breaker (cooktop, large heater, EV charger)',
            'From NEC Table 310.16, the 60°C column for house cable',
          ],
        },
      },
      { say: 'The breaker is the fuse for the wire. It trips before the wire gets dangerously hot. A 15-amp breaker on 14-gauge wire is a matched pair.' },
      { say: 'Put a 30-amp breaker on 14-gauge wire and the pair is broken. 25 amps can flow in that wire for hours without a trip, and the wire runs far too hot.' },
      {
        check: {
          ask: 'An electrician finds a 20-amp breaker feeding a circuit wired with 14-gauge cable. What is the problem?',
          replies: ['None: 20 amps is the standard outlet breaker', 'The wire is too thin for that breaker, and could overheat before it trips', 'The breaker is too small for the wire', 'The wire should be aluminum'],
          right: 1,
          why: '14 AWG is limited to a 15-amp breaker. With a 20-amp breaker, the wire can run well over its safe current without tripping. Replace the breaker, or upgrade the wire to 12 AWG.',
        },
      },
      {
        lab: {
          title: 'When the wire becomes the fuse',
          at: 2,
          intro: 'Back at the panel board. Pilar has short test loops of wire on a bench, with sensors. We will overload them, safely, behind glass.',
          steps: [
            {
              do: 'Run 14 AWG at 15 amps on a 15 A breaker',
              see: 'The wire’s temperature readout levels off at a warm value and holds. The breaker stays on. This is the pair doing its job.',
            },
            {
              do: 'Push it to 25 amps on the 15 A breaker',
              see: 'The wire warms quickly. After a short while the breaker clicks off. The wire was protected, as designed.',
            },
            {
              do: 'Swap in a 30 A breaker, still on 14 AWG',
              see: 'At 25 amps, the breaker does not trip. The wire’s readout climbs well past the cable’s 60 °C rating, and the breaker never notices. Pilar hits the stop button.',
            },
            {
              do: 'Choose the fix',
              ask: 'A 30-amp circuit for a dryer needs which copper wire?',
              replies: ['14 AWG', '12 AWG', '10 AWG', '6 AWG, nothing smaller'],
              right: 2,
              why: 'Copper house cable on a 30 A breaker is 10 AWG. 12 AWG tops out at 20 A. Larger 6 AWG would be safe but more than needed.',
            },
          ],
          record: 'In your own words: why is a bigger breaker never a fix for a breaker that keeps tripping?',
          after: 'A breaker that trips is working. The right answer is to find the cause: too many loads, or a fault.',
        },
      },
      { say: 'Now loads that run a long time. Electrical codes treat a load that runs three hours or more as continuous. Heat builds up in the breaker too.' },
      {
        say: 'For a continuous load, the breaker must be 125% of the load. Put the other way, load only 80% of the breaker on a long run.',
        board: {
          title: 'The 125% rule',
          lines: [
            'Continuous = on for 3 hours or more',
            'Breaker ≥ 1.25 × continuous load',
            '20 A breaker → no more than 16 A continuous',
            'Example: 4,800 W heater at 240 V = 20 A',
            '20 × 1.25 = 25 A breaker, 10 AWG wire (30 A)',
          ],
        },
      },
      { say: 'Breakers come in standard sizes: 15, 20, 25, 30, 35, 40 and on. You pick the next size up from your calculated value, then pair the wire.' },
      {
        check: {
          ask: 'A lighting circuit in a store carries 14 amps for 10 hours a day. What is the smallest standard breaker for that continuous load?',
          replies: ['15 A', '20 A', '25 A', '30 A'],
          right: 1,
          why: '14 A × 1.25 = 17.5 A. The next standard size up is 20 A, on 12 AWG wire. A 15 A breaker would be loaded beyond its 80% limit.',
        },
      },
      { say: 'One more limit is voltage drop. A long run adds resistance, and the voltage at the far end sags. Motors run hot and lights dim.' },
      {
        say: 'Use Ohm’s law. The current flows out and back, so use twice the one-way length. The code advises keeping a branch circuit’s drop to about 3%.',
        board: {
          title: 'Voltage drop',
          lines: [
            'V drop = I × R, with R for the round trip',
            '14 AWG ≈ 3.1 Ω / 1,000 ft · 12 AWG ≈ 2.0 · 10 AWG ≈ 1.2',
            '14 AWG, 50 ft one way, 12 A: 100 ft of wire',
            'R = 100 × 0.0031 = 0.31 Ω · drop = 12 × 0.31 = 3.7 V',
            '3.7 ÷ 120 = 3.1%',
          ],
        },
      },
      {
        solve: {
          title: 'Voltage drop on a long run',
          prompt: 'A 12 AWG copper run to a workshop is 120 ft one way and carries 16 A. Use 2.0 ohms per 1,000 ft of wire. What is the voltage drop, in volts?',
          answer: 7.68,
          tolerance: 0.1,
          unit: 'volts',
          hints: [
            'Current goes out and back, so the length of wire is 2 × 120 = 240 ft.',
            'R = 240 × 2.0 ÷ 1,000 = 0.48 Ω. Then V = I × R.',
          ],
          solution: 'Wire length = 2 × 120 = 240 ft. R = 240 ft × 2.0 Ω per 1,000 ft = 0.48 Ω. V = 16 A × 0.48 Ω = 7.68 V, which is 6.4% of 120 V. Too much: use a thicker wire.',
          after: 'Going up to 10 AWG cuts it to about 4.6 V, still 3.8%. 8 AWG brings it to about 2.9 V, under 3%. Long runs often go up one size, or two.',
        },
      },
      { say: 'Last, one more safety device. A GFCI trips in about a fortieth of a second if current leaks to ground, as through a person. It is required near water.' },
      {
        explain: {
          ask: 'In your own words: why does the code pair a wire size with a breaker size, and what does a breaker really protect?',
          look: ['wire', 'heat', 'overheat', 'trip', 'protect'],
          model: 'Current heats a wire, and each gauge can carry only so much before its insulation is at risk. The breaker is set at that limit so it trips before the wire overheats. It protects the wire, and so the building, not the appliance on the end of it.',
        },
      },
      { pause: PAUSE },
      { say: 'Now that power reaches the room, let’s talk about light, the other half of this class.' },
    ],
    recap: [
      'Breaker and wire are a pair: 14 AWG with 15 A, 12 with 20 A, 10 with 30 A, 8 with 40 A, for copper house cable.',
      'A breaker protects the wire. A bigger breaker on thin wire turns the wire into the fuse.',
      'A continuous load (3 hours or more) needs a breaker of 125% of the load, then the next standard size.',
      'Voltage drop is I × R over the round trip of wire. Keep a branch circuit to about 3% or less, and thicken the wire on long runs.',
    ],
    words: [
      { term: 'branch circuit', means: 'the wiring from a breaker to the outlets and lights it serves' },
      { term: 'AWG', means: 'American Wire Gauge: a smaller number is a thicker wire' },
      { term: 'ampacity', means: 'the most current a wire can carry without overheating' },
      { term: 'continuous load', means: 'a load that runs for three hours or more' },
      { term: 'voltage drop', means: 'the voltage lost along a wire because of its resistance' },
      { term: 'GFCI', means: 'ground-fault circuit interrupter: a device that cuts power in about a fortieth of a second if current leaks to ground' },
    ],
    homework: {
      deed: 'Check your outlets and breakers for matching sizes',
      how: 'Find your panel and write down each breaker’s amps. Note which circuits have GFCI protection (the outlets with TEST and RESET buttons near sinks, in the garage and outdoors). Press TEST on each one, then RESET. Look for one 15 A or 20 A outlet with a heavy appliance on it and work out the load in amps.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'ae302-3',
    title: 'Lighting design: lumens, footcandles and fixtures',
    minutes: 14,
    goals: [
      'Tell lumens, footcandles and watts apart',
      'Find how many fixtures a room needs with the lumen method',
      'Choose a lamp by its color temperature and color rendering',
    ],
    steps: [
      {
        say: 'Now the light. The goal is never watts or fixtures. It is enough light, of the right kind, where people are working. Let’s learn its units.',
        board: {
          title: 'AE 302 · Lesson 3: Lighting design',
          lines: [
            'Lumens: light from a source',
            'Footcandles: light on a surface',
            'Watts: what it costs to run',
            'The lumen method: how many fixtures',
          ],
        },
      },
      {
        say: 'Light is measured three ways. Lumens measure how much a lamp puts out. Illuminance measures how much lands on a surface. Efficacy ties light to power.',
        board: {
          title: 'The units of light',
          lines: [
            'Lumen (lm): light put out by a lamp',
            'Footcandle (fc) = 1 lumen per ft² on a surface',
            'Lux = 1 lumen per m² · 1 fc = 10.76 lux',
            'Efficacy = lumens ÷ watts (lm/W)',
            'Old bulb ~15 lm/W · a good LED 100 lm/W or more',
          ],
        },
      },
      { say: 'Here is a case. A 60-watt incandescent bulb gives about 800 lumens, and a modern LED giving the same 800 uses about 9 or 10 watts.' },
      {
        check: {
          ask: 'A lamp puts out 800 lumens on 10 watts. A second lamp makes 1,200 lumens on 20 watts. Which has higher efficacy?',
          replies: ['The second, since it makes more light', 'Neither: they use different watts', 'The first, 80 lm/W against 60 lm/W', 'The first, 8 lm/W against 6 lm/W'],
          right: 2,
          why: 'Efficacy is lumens ÷ watts. 800 ÷ 10 = 80 lm/W and 1,200 ÷ 20 = 60 lm/W. More total light is not the same as better efficiency.',
        },
      },
      { say: 'A footcandle is the light of one candle on a surface one foot away. Lux is the metric version, so its numbers run about ten times bigger.' },
      { say: 'Color has two numbers. Color temperature: 2700 K looks warm, like an old bulb; 5000 K cool, like daylight. CRI, up to 100, says how true colors look.' },
      { say: 'How much light does a task need? A hallway needs only a little. Reading and desk work need several times more. Detailed work needs more still.' },
      { say: 'Good lighting is also layered: general light for the room, task light where you work, and accent light for walls and art.' },
      {
        say: 'Illuminating Engineering Society recommendations put general office work at about 30 to 50 footcandles, or 300 to 500 lux, on the desk.',
        board: {
          title: 'Target light levels (typical)',
          lines: [
            'Corridor, stair: about 5–10 fc (50–100 lux)',
            'Office, classroom: about 30–50 fc (300–500 lux)',
            'Detailed work: 50 fc and more',
            'The target is measured on the work plane, desk height (30 in.)',
          ],
        },
      },
      {
        lab: {
          title: 'Light meter and the inverse square',
          at: 2,
          intro: 'Back to the bay. A downlight hangs from the frame over a bench, and Pilar has a footcandle meter on a stand. Move it and read.',
          steps: [
            {
              do: 'Set the meter 4 ft under the downlight',
              see: 'The meter reads 100 footcandles, straight below the lamp.',
            },
            {
              do: 'Move the meter to 8 ft under it',
              ask: 'The meter is now twice as far. What does it read?',
              replies: ['50 fc, half as much', '25 fc, a quarter as much', '12 fc, an eighth as much'],
              right: 1,
              why: 'Light from a small source follows the inverse square law: double the distance and it spreads over four times the area, so you get a quarter.',
            },
            {
              do: 'Change the lamp to warm, then cool white',
              see: 'The warm lamp (2700 K) glows yellowish, like an incandescent bulb. The cool one (5000 K) is bluer, like daylight. Both put out the same lumens, so the meter reads the same: color is not brightness.',
            },
            {
              do: 'Put a red apple under two lamps',
              ask: 'Under the first lamp the apple looks dull and brownish. Which spec tells you about this?',
              replies: ['Its CRI, the color rendering index', 'Its wattage', 'Its lifespan in hours'],
              right: 0,
              why: 'CRI scores how naturally a lamp shows colors, up to 100. The brownish apple tells you the first lamp scores poorly. Offices commonly use CRI 80 or more.',
            },
          ],
          record: 'In your own words: why did the warm lamp and the cool lamp read the same on the meter, and what did the apple show about CRI?',
          after: 'Color temperature and rendering are the two numbers on every good lamp box. Brightness is the third.',
        },
      },
      { say: 'Now the method for a whole room: the lumen method. How many lumens must land on the desks, and how many must the fixtures make to deliver them?' },
      {
        say: 'Not every lumen a fixture makes reaches the desk. Walls absorb some, and lamps dim and get dusty. Two factors, CU and LLF, account for those losses.',
        board: {
          title: 'The lumen method',
          lines: [
            'Lumens needed on the work plane = target fc × area (ft²)',
            'Fixtures = needed ÷ (lumens each × CU × LLF)',
            'CU: share of lumens that reach the work plane (0.5–0.8)',
            'LLF: light loss factor, dirt and aging (0.7–0.9)',
            'Example: 600 ft², 40 fc → 24,000 lm on the desks',
          ],
        },
      },
      { say: 'Finish the example. With CU 0.7 and LLF 0.8 the factors multiply to 0.56. Each 4,000-lumen fixture delivers 2,240 lumens to the desks.' },
      { say: '24,000 divided by 2,240 is 10.7. You can’t hang a fraction, and you don’t want a dim room, so you round up to 11 fixtures.' },
      {
        check: {
          ask: 'A small 200 ft² room needs 30 footcandles. How many lumens must reach the work plane?',
          replies: ['About 6.7 lumens', 'About 230 lumens', 'About 6,000 lumens', 'About 60,000 lumens'],
          right: 2,
          why: 'Lumens on the work plane = footcandles × area = 30 × 200 = 6,000 lm. The fixtures must make more than that, to cover the losses.',
        },
      },
      {
        solve: {
          title: 'How many fixtures?',
          prompt: 'A 400 ft² room needs 30 fc. Each fixture gives 3,000 lumens. Use CU = 0.6 and LLF = 0.8. How many fixtures are needed, rounded up to a whole number?',
          answer: 9,
          hints: [
            'First, lumens needed: 30 × 400. Then each fixture delivers 3,000 × 0.6 × 0.8.',
            'Needed 12,000 lm. Each fixture delivers 1,440 lm. Divide, then round up.',
          ],
          solution: 'Needed = 30 × 400 = 12,000 lm. Each fixture delivers 3,000 × 0.6 × 0.8 = 1,440 lm. 12,000 ÷ 1,440 = 8.33, round up to 9 fixtures.',
          after: 'Then check the layout: nine fixtures need an even spacing, perhaps a three-by-three grid.',
        },
      },
      { note: { prompt: 'In your own words: why do we need two factors, CU and LLF, when we plan how many fixtures to hang?', example: 'Not all the light reaches the desk, and lamps dim and get dirty over time.' } },
      { pause: PAUSE },
      { say: 'Next, our last lesson: controls, emergency lighting and solar. They take what we’ve built and make it smart, safe and green.' },
    ],
    recap: [
      'Lumens are light put out; footcandles (lumens per ft²) are light landing on a surface; efficacy is lumens per watt.',
      'Offices target about 30 to 50 footcandles at the desk. Corridors need much less.',
      'Lumen method: fixtures = (target fc × area) ÷ (lumens each × CU × LLF), rounded up.',
      'Brightness, color temperature and color rendering are separate. Light from a small source falls off with the square of distance.',
    ],
    words: [
      { term: 'lumen', means: 'the unit of light a lamp puts out' },
      { term: 'footcandle', means: 'one lumen per square foot landing on a surface' },
      { term: 'lux', means: 'one lumen per square meter; 10.76 lux equal one footcandle' },
      { term: 'efficacy', means: 'lumens produced per watt of power, in lm/W' },
      { term: 'color temperature', means: 'how warm or cool a lamp’s white light looks, in kelvins: 2700 K warm, 5000 K cool' },
      { term: 'CRI', means: 'color rendering index: how naturally a lamp shows colors, up to 100' },
      { term: 'CU', means: 'coefficient of utilization: the share of a fixture’s lumens that reach the work plane' },
      { term: 'LLF', means: 'light loss factor: the allowance for lamp aging and dirt' },
    ],
    homework: {
      deed: 'Measure the light on your desk and compare it to a target',
      how: 'Use a free light-meter app on a phone (lux; they are rough but useful) and read your desk, your kitchen counter and a hallway. Convert each to footcandles by dividing lux by 10.76. Compare each to its target: desk about 30–50 fc, hallway 5–10 fc. Write down which room is dimmest, and what lamp you would change.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'ae302-4',
    title: 'Controls, emergency power and solar',
    minutes: 14,
    goals: [
      'Pick controls that cut lighting energy',
      'Name the emergency systems a building must keep working when power fails',
      'Estimate a solar array’s output and check it against the panel’s limit',
    ],
    steps: [
      {
        say: 'Three jobs left. Turn lights off when no one needs them. Keep people safe when the power fails. And make some of the power on the roof.',
        board: {
          title: 'AE 302 · Lesson 4: Controls, emergency, solar',
          lines: [
            'Controls: sensors and dimmers save energy',
            'Emergency power: exits you can find',
            'Standby power: a generator and a switch',
            'Solar: sun to kilowatt-hours',
          ],
        },
      },
      { say: 'The cheapest kilowatt-hour is the one you never use. Lighting controls are how a building stops lighting empty rooms.' },
      {
        say: 'Energy codes now require automatic shutoff. Several kinds of sensor do the job, each for a different room.',
        board: {
          title: 'Lighting controls',
          lines: [
            'Occupancy sensor: on when it sees motion, off after a delay',
            'Vacancy sensor: you turn it on, it turns itself off',
            'Daylight sensor: dims the lights as the sun gets stronger',
            'Dimmer: sets a level; many LEDs dim by a 0–10 V signal',
            'Time clock: a schedule for the whole building',
          ],
        },
      },
      {
        lab: {
          title: 'Daylight, sensors and a power cut',
          at: 0,
          intro: 'Come to the demonstration table. The sun lamp rides its arc above, with a dimmable ceiling panel and a desk meter below. We’ll test three controls.',
          steps: [
            {
              do: 'Raise the sun lamp to a noon position',
              see: 'As the lamp climbs, a small photocell on the ceiling sees more daylight. The ceiling panel dims, from full down to about a third. The desk meter holds steady at 50 footcandles.',
            },
            {
              do: 'Ask why the meter holds steady',
              ask: 'The sun got brighter, yet the desk meter did not move. Why?',
              replies: ['The controller dimmed the electric light to hold the target', 'The meter is stuck', 'The sun’s light was blocked'],
              right: 0,
              why: 'A daylight sensor and dimmer make a feedback loop. The room stays at its target while electric light shrinks as the sun gives more.',
            },
            {
              do: 'Step out of the occupancy sensor’s view',
              see: 'The lights stay on at first, as the sensor waits out its delay. In a building it is often set at 10 to 20 minutes; energy codes allow no more than 20. Then the panel clicks off.',
            },
            {
              do: 'Switch off the table’s power',
              see: 'The room goes dark for an instant. Then a pair of small battery-backed fixtures glows by the door, and the exit sign above it stays lit.',
            },
            {
              do: 'Ask how long they must last',
              ask: 'By code, how long must emergency egress lighting run on its battery?',
              replies: ['10 minutes', '8 hours', '90 minutes'],
              right: 2,
              why: 'Building codes in the U.S. require emergency egress lighting for 90 minutes, enough time for everyone to walk out. Check the code your state has adopted.',
            },
          ],
          record: 'In your own words: how does the lighting system know the sun is shining, and what does it do?',
          after: 'Controls like these are now part of the energy code. They pay for themselves in a few years.',
        },
      },
      { say: 'Emergency lighting has numbers. On the floor along the way out, the light must average at least one footcandle and never fall below 0.1 anywhere.' },
      { say: 'Bigger backup is a generator plus an automatic transfer switch, an ATS. When the utility drops, it starts the generator and moves the loads over.' },
      {
        say: 'The code sorts these into classes by what the loads protect, and how fast power must return.',
        board: {
          title: 'Backup power, three kinds',
          lines: [
            'Emergency (NEC 700): exit lights, alarms; back in 10 s',
            'Legally required standby (701): smoke control; back in 60 s',
            'Optional standby (702): the owner’s choice; no time limit',
            'UPS: batteries bridge the gap for computers',
          ],
        },
      },
      {
        check: {
          ask: 'An office tower’s exit signs and fire alarms must be back on very fast after a power failure. Which class of system covers them?',
          replies: ['Optional standby, since it is up to the owner', 'Legally required standby, within a minute', 'Emergency, within 10 seconds', 'A UPS for each outlet'],
          right: 2,
          why: 'Exit lights and alarms are life-safety loads on the emergency system, which must be back within 10 seconds. Optional standby carries only what the owner chooses.',
        },
      },
      { say: 'Many hospitals, data centers and cell towers also keep batteries, a UPS, to bridge the seconds before a generator is up to speed.' },
      {
        say: 'Now sun on the roof. A solar panel is rated in watts at standard test conditions. A kilowatt of panels does not give a kilowatt all day.',
        board: {
          title: 'Solar output, a quick estimate',
          lines: [
            'kWh/day = array kW × peak sun hours × derate',
            'Peak sun hours: about 3 to 6 across the U.S.',
            'Derate about 0.80: wiring, heat, dirt, inverter',
            '6 kW × 4.5 h × 0.80 = 21.6 kWh/day',
            'Best: south-facing (northern hemisphere), tilt near latitude',
          ],
        },
      },
      { say: 'Panels commonly carry a 25-year warranty, and many keep working past it. A roof array is a long-lived part of the building’s electrical system.' },
      { say: 'Peak sun hours means the number of hours of full-strength sun that would give the same energy. A site gets that number from public solar maps.' },
      {
        say: 'Panels make direct current. An inverter changes it to the alternating current your building uses. Microinverters do that at each panel.',
        board: {
          title: 'Connecting solar to the panel',
          lines: [
            'The solar breaker feeds into the panel’s bus bars',
            'A common limit (NEC 705): main + solar breaker ≤ 120% of bus',
            'The solar breaker then goes at the far end from the main',
            '200 A bus: 240 A total → main 200 A, solar breaker ≤ 40 A',
            'Rapid shutdown: firefighters can de-energize the roof',
          ],
        },
      },
      {
        check: {
          ask: 'A Level 2 EV charger runs at 240 V and a continuous 32 A. Which is the smallest standard breaker that fits, and how many kilowatts does it deliver?',
          replies: ['32 A, 7.7 kW', '40 A, 7.7 kW', '40 A, 0.13 kW', '50 A, 12 kW'],
          right: 1,
          why: '32 A × 1.25 = 40 A, and 240 V × 32 A is 7,680 W, about 7.7 kW. The continuous-load rule from lesson 2 applies to chargers too.',
        },
      },
      {
        solve: {
          title: 'Sizing a solar array',
          prompt: 'A house uses 24 kWh a day. The site gets 4 peak sun hours a day and the derate is 0.80. How many kilowatts of panels would cover all of its use?',
          answer: 7.5,
          tolerance: 0.1,
          unit: 'kW',
          hints: [
            'Rearrange: array kW = daily kWh ÷ (peak sun hours × derate).',
            '24 ÷ (4 × 0.80) = 24 ÷ 3.2.',
          ],
          solution: 'kW = 24 kWh ÷ (4 h × 0.80) = 24 ÷ 3.2 = 7.5 kW. Roof space, budget and the utility’s rules often decide how much of that is built.',
          after: 'In many places solar covers only part of a house’s use. A battery stores the midday surplus for the evening.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why can’t a solar breaker simply go into any panel that has a spare slot?',
          look: ['bus', 'bar', 'feed', 'both', 'limit', '120'],
          model: 'Power can reach the bus bars from two sources at once, the utility through the main breaker and the solar through its own breaker. Together they can feed the loads more current than either breaker lets through, and no breaker watches the bus itself. So the code caps the two breakers’ sum, commonly at 120% of the bus rating, with the solar breaker at the far end of the bus.',
        },
      },
      { pause: PAUSE },
      { say: 'That is power and light: service, circuits, lighting, controls and solar. Next time you flick a switch, trace the path in your head.' },
    ],
    recap: [
      'Controls cut lighting energy: occupancy and vacancy sensors, daylight dimming, schedules.',
      'Egress lighting must run 90 minutes on battery, averaging one footcandle along the path. Emergency power returns in 10 seconds.',
      'Solar output: kWh/day = kW × peak sun hours × about 0.80. A panel’s breakers must obey the 120% rule.',
      'Continuous-load sizing still applies: a 32 A EV charger needs a 40 A breaker.',
    ],
    words: [
      { term: 'occupancy sensor', means: 'a sensor that turns lights on when it sees movement and off after a delay' },
      { term: 'daylight dimming', means: 'lowering electric light as sunlight through windows increases' },
      { term: 'transfer switch', means: 'a switch that moves a building’s loads from the utility to a generator' },
      { term: 'egress lighting', means: 'emergency lights that mark the way out of a building' },
      { term: 'peak sun hours', means: 'the hours of full-strength sun that equal a day’s sunlight energy' },
      { term: 'inverter', means: 'a device that turns the direct current from solar panels into alternating current' },
      { term: 'kWh', means: 'kilowatt-hour: the energy of one kilowatt used for one hour' },
    ],
    homework: {
      deed: 'Estimate your home’s solar output with a free tool',
      how: 'Open PVWatts, the free solar calculator from the U.S. national renewable energy laboratory (long known as NREL). Enter your address, set the system size to 5 kW, keep its other default settings, and note the yearly kWh. Divide by 365 for a daily number. Compare it to the kWh on your last power bill divided by the days in the bill.',
      link: 'https://pvwatts.nrel.gov/',
    },
  },
];

export const EXAM = [
  {
    ask: 'By code in the U.S., how long must emergency egress lighting keep running on its battery after the power fails?',
    replies: ['10 minutes', '90 minutes', '8 hours', '10 seconds'],
    right: 1,
    why: 'Egress lighting must run for 90 minutes, enough time for everyone to walk out. The 10 seconds is how fast the emergency power system must come back, a different rule.',
  },
  {
    ask: 'In a house, where should the neutral and ground wires be joined together?',
    replies: ['Only at the main service panel', 'At every outlet', 'In every subpanel', 'Nowhere; they must never touch'],
    right: 0,
    why: 'They are bonded once, at the service. Joined anywhere else, normal load current would find a second way home along the ground wires.',
  },
  {
    ask: 'A house’s calculated load is 28,800 VA on a 240-volt service. How many amps is that?',
    replies: ['About 12 A', 'About 28 A', 'About 7 million A', 'About 120 A'],
    right: 3,
    why: 'I = VA ÷ V = 28,800 ÷ 240 = 120 A. A 150 A service covers it, with a 200 A service leaving more room.',
  },
  {
    ask: 'A circuit uses 12 AWG copper house cable. What is the largest breaker that goes with it?',
    replies: ['15 A', '30 A', '40 A', '20 A'],
    right: 3,
    why: '12 AWG copper house cable is limited to a 20 A breaker. The 15 A goes with 14 AWG and the 30 A with 10 AWG.',
  },
  {
    ask: 'A fixed electric heater on its own circuit draws 18 amps for hours at a time, a continuous load. What is the smallest standard breaker?',
    replies: ['20 A', '25 A', '30 A', '40 A'],
    right: 1,
    why: 'A continuous load needs 125% of its current: 18 × 1.25 = 22.5 A. The next standard breaker size is 25 A. A 20 A breaker would be overloaded.',
  },
  {
    ask: 'A 14 AWG circuit (3.1 ohms per 1,000 ft) runs 100 ft one way and carries 10 A. What is the voltage drop?',
    replies: ['About 0.3 V', 'About 3.1 V', 'About 31 V', 'About 6.2 V'],
    right: 3,
    why: 'The round trip is 200 ft, or 0.62 Ω. V = I × R = 10 × 0.62 = 6.2 V, over 5% of 120 V. A thicker wire would fix it.',
  },
  {
    ask: 'A 10-by-20-foot room needs 50 footcandles on its work plane. How many lumens must land on it?',
    replies: ['10,000 lumens', '250 lumens', '2,000 lumens', '50 lumens'],
    right: 0,
    why: 'Area = 200 ft². Lumens on the work plane = footcandles × area = 50 × 200 = 10,000 lm. The fixtures must make more, to cover losses.',
  },
  {
    ask: 'A room needs 20,000 lumens on its desks. Fixtures give 5,000 lm each, with CU 0.7 and LLF 0.8. How many fixtures, rounded up?',
    replies: ['4', '5', '8', '10'],
    right: 2,
    why: 'Each fixture delivers 5,000 × 0.7 × 0.8 = 2,800 lm. 20,000 ÷ 2,800 = 7.1, so you need 8. Without the factors you would hang only 4 and the room would be dim.',
  },
  {
    ask: 'A footcandle meter reads 80 fc four feet below a small downlight. You raise the meter to twice the distance. What does it read?',
    replies: ['40 fc', '20 fc', '10 fc', '160 fc'],
    right: 1,
    why: 'Light from a small source follows the inverse square law. Twice the distance gives a quarter of the light: 80 ÷ 4 = 20 fc.',
  },
  {
    ask: 'A 6 kW solar array gets 5 peak sun hours a day with a 0.80 derate. About how much energy does it make a day?',
    replies: ['About 6 kWh', 'About 30 kWh', 'About 24 kWh', 'About 3.8 kWh'],
    right: 2,
    why: 'kWh/day = 6 kW × 5 h × 0.80 = 24 kWh. Without the derate it would be 30 kWh, an overestimate for wiring, heat and dirt.',
  },
];
