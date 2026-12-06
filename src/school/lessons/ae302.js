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

  // ═════════════════════════════════════════════ Unit 2 · Practice
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'ae302-5',
    title: 'Practice: a whole-house load calculation',
    minutes: 14,
    goals: [
      'Work a house’s load calculation from floor area to amps, step by step',
      'Count only the larger of the heating and the cooling load',
      'Catch the common slips before the number reaches a drawing',
    ],
    steps: [
      {
        say: 'Unit one taught the ideas. Now we practice them on real-looking houses until the arithmetic is routine. Pencils out: we start with a service size.',
        board: {
          title: 'AE 302 · Practice: the house load',
          lines: [
            'A worked case, then you do one, then another',
            'Heating or cooling: count only the larger',
            'Divide by 240, not 120',
            'Check your own work before you trust it',
          ],
        },
      },
      { say: 'Remember lesson one. Add the loads, take demand factors, divide by the voltage. Today we follow one fixed order, so no load is lost.' },
      {
        say: 'Here is the order, simplified from the NEC’s standard method for a house. Copy it; you will use it on your own home in the project.',
        board: {
          title: 'The order of the calculation',
          lines: [
            '1. General: 3 VA × ft² + 1,500 per kitchen circuit (2)',
            '   + 1,500 for laundry',
            '2. First 3,000 VA at 100%, the rest at 35%',
            '3. Add range, dryer, water heater at their ratings',
            '4. Add the larger of heating or cooling · ÷ 240 V',
          ],
        },
      },
      { say: 'A worked case: a 2,400 square foot house with an electric range, dryer and water heater, 10 kW of electric heat and a 4,800 W air conditioner.' },
      {
        say: 'Watch each line. The general loads shrink a great deal under the demand factor, because nobody runs every light and outlet at once.',
        board: {
          title: 'Worked case: 2,400 ft²',
          lines: [
            'General: 7,200 + 3,000 + 1,500 = 11,700 VA',
            'Demand: 3,000 + 0.35 × 8,700 = 6,045 VA',
            'Range 8,000 · dryer 5,000 · water heater 4,500',
            'Heat 10,000 vs AC 4,800 → count 10,000',
            '33,545 VA ÷ 240 = 140 A → 150 A min, 200 A wise',
          ],
        },
      },
      { say: 'Why only the heat? The furnace and the air conditioner never run hard at the same time. The code calls them noncoincident loads: count the larger.' },
      {
        check: {
          ask: 'A house has 9,000 W of electric heat and a 4,000 W air conditioner. What goes into the load calculation for the two?',
          replies: ['13,000 W, both together', '9,000 W, the larger one', '4,000 W, the smaller one', '6,500 W, their average'],
          right: 1,
          why: 'Heating and cooling are noncoincident: they do not run at full at the same time. You count the larger, 9,000 W. Adding both oversizes the service.',
        },
      },
      { say: 'Your turn. Do only the general loads first, the part people get wrong most often.' },
      {
        solve: {
          title: 'The general loads after demand',
          prompt: 'A 1,800 ft² house has two kitchen circuits and a laundry circuit. Use 3 VA per ft², 1,500 VA per kitchen circuit and 1,500 VA for laundry. Take the first 3,000 VA at 100% and the rest at 35%. What is the result in VA?',
          answer: 5415,
          tolerance: 5,
          unit: 'VA',
          hints: [
            'General lighting is 3 × 1,800 = 5,400. Add 3,000 and 1,500: 9,900 VA.',
            'The first 3,000 stays. The other 6,900 × 0.35 = 2,415. Add them.',
          ],
          solution: 'Lighting 3 × 1,800 = 5,400. Plus 3,000 kitchen and 1,500 laundry = 9,900 VA. Demand: 3,000 + 0.35 × (9,900 − 3,000) = 3,000 + 2,415 = 5,415 VA.',
          after: 'Right. The demand factor cut nearly 10,000 VA to under 5,500. That is the step that keeps services a sensible size.',
        },
      },
      { say: 'Good. Now finish that same house. It has the same range, dryer and water heater as the worked case, a 7,500 W heater and a 3,600 W air conditioner.' },
      {
        solve: {
          title: 'The whole house in amps',
          prompt: 'Add to your 5,415 VA: an 8,000 VA range, a 5,000 VA dryer, a 4,500 VA water heater, and the larger of 7,500 VA of electric heat or a 3,600 VA air conditioner. Divide by 240 V. How many amps?',
          answer: 126.7,
          tolerance: 0.5,
          unit: 'amps',
          hints: [
            'Count the heat, 7,500, not the air conditioner. The total is 5,415 + 8,000 + 5,000 + 4,500 + 7,500.',
            'The total is 30,415 VA. Now 30,415 ÷ 240.',
          ],
          solution: '5,415 + 8,000 + 5,000 + 4,500 + 7,500 = 30,415 VA. 30,415 ÷ 240 = 126.7 A. A 150 A service carries it; a 200 A service leaves room for a heat pump or a car charger later.',
          after: 'Two houses, two services, and the same steps each time. That is what practice is for.',
        },
      },
      {
        say: 'Now the mistakes people really make. Every one of these has reached a real drawing set and been caught by a plan reviewer.',
        board: {
          title: 'Slips that spoil a load calc',
          lines: [
            'Dividing by 120 V on a 120/240 V service',
            'Adding heat and air conditioning together',
            'Applying 35% to the range and dryer too',
            'Forgetting the laundry or a kitchen circuit',
            'Mixing watts and kilowatts in one column',
          ],
        },
      },
      {
        check: {
          ask: 'A designer divides 30,000 VA by 120 V and calls for a 250 A service. What went wrong?',
          replies: ['Nothing: 120 V is the outlet voltage', 'The service is 240 V across its legs, so it is 125 A', 'They should have divided by 208 V', 'They should have multiplied, not divided'],
          right: 1,
          why: 'A 120/240 V service carries its loads across both legs, so the calculation uses 240 V: 30,000 ÷ 240 = 125 A. Dividing by 120 doubles the answer and the cost.',
        },
      },
      { say: 'Check your own work two ways. First, is the answer sane? Most houses land between about 100 and 200 amps. A house at 400 amps is a red flag.' },
      {
        say: 'Second, redo it a different way: total the VA column once top to bottom, then once bottom to top. A spreadsheet helps, but it repeats your errors.',
        board: {
          title: 'Check your own work',
          lines: [
            'Sanity: a house is usually 100–200 A',
            'Add the column twice, in two directions',
            'Units: every line in VA, none in kW',
            'Is each big appliance there exactly once?',
          ],
        },
      },
      { say: 'In an office these calculations live in a spreadsheet or in the design software, but the engineer still checks one by hand. Now you can.' },
      { note: { prompt: 'Which slip on the board are you most likely to make? Write how you will catch it next time.', example: 'I would add the heat and the AC. I will write “larger of” on the line before I fill it in.' } },
      { pause: PAUSE },
      { say: 'Next time we size the circuits inside that service, especially the ones that run for hours.' },
    ],
    recap: [
      'Follow one order: general loads, the demand factor, the big appliances, then the larger of heating or cooling.',
      'The first 3,000 VA of general load counts at 100% and the rest at 35% in this simplified method.',
      'Heating and cooling are noncoincident: count only the larger. Divide a 120/240 V service by 240.',
      'Check the answer is sane (most houses 100–200 A) and add the column twice.',
    ],
    words: [
      { term: 'load calculation', means: 'the sum of a building’s loads, with demand factors, used to size its service' },
      { term: 'demand factor', means: 'the share of a load assumed to run at once, such as 35% of general load beyond 3,000 VA' },
      { term: 'noncoincident loads', means: 'loads that never run at full together, like heating and cooling; only the larger is counted' },
      { term: 'small-appliance circuit', means: 'a 20 A kitchen outlet circuit, counted at 1,500 VA each in a house’s load' },
      { term: 'plan reviewer', means: 'the building department’s person who checks drawings against the code before a permit' },
    ],
    homework: {
      deed: 'Run a simplified load calculation for your own home',
      how: '1. Find your home’s floor area (a listing, a lease, or measure the rooms). 2. Write the general loads: 3 VA × ft², plus 3,000 for two kitchen circuits and 1,500 for laundry. 3. Apply 3,000 at 100% and the rest at 35%. 4. Add each big electric appliance’s rating from its nameplate (range, dryer, water heater), and the larger of electric heat or air conditioning; skip any that run on gas. 5. Divide by 240 and compare with your main breaker. Read only nameplates and the panel’s labels; never open a cover.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'ae302-6',
    title: 'Practice: circuits that run for hours, and long runs',
    minutes: 14,
    goals: [
      'Size a breaker and wire for a continuous load from its watts',
      'Read a running circuit’s current with a clamp meter',
      'Fix a long run’s voltage drop by sizing the wire up',
    ],
    steps: [
      {
        say: 'Today we size real circuits, the ones that run for hours and the ones that run a long way. Two rules from lesson two, used until they are automatic.',
        board: {
          title: 'AE 302 · Practice: real circuits',
          lines: [
            'Watts → amps: I = W ÷ V',
            'Continuous? breaker ≥ 1.25 × amps',
            'Next standard breaker, then its wire',
            'Long run? check the voltage drop',
          ],
        },
      },
      { say: 'The pairs again, for copper house cable: 14 gauge with 15 amps, 12 with 20, 10 with 30, 8 with 40. Keep them in front of you.' },
      {
        say: 'A worked case: a 4,500-watt water heater at 240 volts. The code treats a storage water heater as a continuous load.',
        board: {
          title: 'Worked case: the water heater',
          lines: [
            'I = 4,500 W ÷ 240 V = 18.75 A',
            'Continuous: 18.75 × 1.25 = 23.4 A',
            'Next standard breaker: 25 A',
            'Wire: 10 AWG (good to 30 A)',
            'Double-pole: it uses both hot legs',
          ],
        },
      },
      { say: 'Many electricians put the same heater on a 30 amp breaker with the same 10 gauge wire. Both are fine; what is never fine is 12 gauge on 25 or 30.' },
      {
        solve: {
          title: 'A baseboard heater’s breaker',
          prompt: 'A 3,000 W electric baseboard heater runs on 240 V. Fixed space heating counts as a continuous load. What is the smallest standard breaker, in amps? (Standard sizes: 15, 20, 25, 30.)',
          answer: 20,
          unit: 'amps',
          hints: [
            'First the current: 3,000 ÷ 240 = 12.5 A.',
            'Times 1.25 is 15.6 A. A 15 A breaker is too small, so take the next size.',
          ],
          solution: 'I = 3,000 ÷ 240 = 12.5 A. Continuous: 12.5 × 1.25 = 15.6 A. The next standard size is 20 A, on 12 AWG copper.',
          after: 'Right: a hair over 15 still means 20. Never round a breaker down.',
        },
      },
      { say: 'Paper is one half. The other is measuring a circuit that is running. Come to the bay.' },
      {
        lab: {
          title: 'A clamp meter on a running circuit',
          at: 2,
          intro: 'At the mechanical bay Pilar has a 240 V heater running on the frame, its wires brought out through a clear guard. She holds the clamp meter.',
          steps: [
            {
              do: 'Clamp around one hot wire',
              see: 'The meter reads 12.0 A. The jaws read the magnetic field around the wire, so nothing is unhooked and no bare metal is touched.',
            },
            {
              do: 'Clamp around both hot wires together',
              ask: 'Pilar closes the jaws around both hots at once. What will it read?',
              replies: ['About 0 A', 'About 24 A', 'About 12 A'],
              right: 0,
              why: 'The same current goes out on one hot and back on the other, so their fields cancel. A clamp must go around one conductor at a time.',
            },
            {
              do: 'Read the heater’s nameplate',
              see: 'It says 2,880 W at 240 V. 2,880 ÷ 240 = 12 A, just what the meter read. The nameplate and the meter agree.',
            },
            {
              do: 'Judge its breaker',
              ask: 'The heater runs all evening on a 20 A breaker with 12 AWG wire. Is that right?',
              replies: ['Yes: 12 × 1.25 = 15 A, within the 20 A breaker', 'No: it needs a 30 A breaker', 'No: 12 A is too close to 20 A'],
              right: 0,
              why: 'Continuous loads need 125%: 12 × 1.25 = 15 A. A 20 A breaker on 12 AWG covers it with room to spare.',
            },
          ],
          record: 'In your own words: why did the meter read nearly zero around both wires?',
          after: 'Licensed electricians and commissioning agents take readings like these. On your own you read nameplates, never live wires.',
        },
      },
      { say: 'Notice the order: nameplate first, then the meter. On a real job you predict the reading before you take it, so a surprise stands out.' },
      { say: 'The nameplate and the meter agreeing is the check you want. When they do not, something is wrong with the load or with the reading.' },
      {
        say: 'Now distance. A detached garage 150 feet from the panel, a 120 V circuit carrying 15 amps, on 12 gauge copper at 2.0 ohms per 1,000 feet.',
        board: {
          title: 'Worked case: the garage run',
          lines: [
            'Wire: 2 × 150 = 300 ft out and back',
            '12 AWG: 300 × 2.0 ÷ 1,000 = 0.60 Ω',
            'Drop: 15 A × 0.60 Ω = 9.0 V',
            '9.0 ÷ 120 = 7.5%: far over 3%',
          ],
        },
      },
      { say: 'The breaker can stay at 20 amps. The fix is a thicker wire. Try the next size, 10 gauge, at 1.2 ohms per 1,000 feet.' },
      {
        solve: {
          title: 'The garage on 10 AWG',
          prompt: 'The same garage run: 150 ft one way, 15 A, 120 V. With 10 AWG copper at 1.2 ohms per 1,000 ft, what is the voltage drop as a percent of 120 V?',
          answer: 4.5,
          tolerance: 0.1,
          unit: 'percent',
          hints: [
            'R = 300 ft × 1.2 ÷ 1,000 = 0.36 Ω. Drop = 15 × 0.36.',
            'The drop is 5.4 V. Divide by 120 and make it a percent.',
          ],
          solution: 'R = 300 × 1.2 ÷ 1,000 = 0.36 Ω. V = 15 × 0.36 = 5.4 V. 5.4 ÷ 120 = 0.045, or 4.5%. Still over 3%.',
          after: 'Still too much. 8 AWG, about 0.78 ohms per 1,000 ft, gives about 3.5 V, or 2.9%. That is the wire to pull.',
        },
      },
      {
        check: {
          ask: 'A long run shows too much voltage drop. What is the right fix?',
          replies: ['A bigger breaker', 'A thicker wire, with the same breaker', 'A thinner wire, to cut the cost', 'Raise the voltage at the panel'],
          right: 1,
          why: 'Drop is current times the wire’s resistance. A thicker wire has less resistance. The breaker protects the wire; it does nothing for the drop.',
        },
      },
      {
        say: 'The mistakes on real jobs are small and costly. Here are the ones inspectors and engineers catch most.',
        board: {
          title: 'Slips in sizing circuits',
          lines: [
            'Rounding the breaker down after the 125%',
            'Using the one-way length for voltage drop',
            'Mixing up 120 V and 240 V when finding amps',
            'Sizing up the breaker to stop nuisance trips',
            'Thinking a thick wire can take any breaker',
          ],
        },
      },
      {
        check: {
          ask: 'A 3,600 W heater on 240 V runs for hours. What is the smallest standard breaker?',
          replies: ['15 A', '20 A', '25 A', '30 A'],
          right: 1,
          why: '3,600 ÷ 240 = 15 A. Continuous: 15 × 1.25 = 18.75 A. The next standard size is 20 A. Choosing 15 A forgets the 125%.',
        },
      },
      { say: 'Check your own work with two quick tests: amps times volts gives the watts back, and the wire’s pair is never smaller than its breaker.' },
      {
        explain: {
          ask: 'In your own words: why does a long run need a thicker wire, even when the breaker and the load have not changed?',
          look: ['resistance', 'length', 'drop', 'voltage', 'thicker'],
          model: 'A longer wire has more resistance, and the current through it loses voltage along the way. The load at the far end gets less than it needs. A thicker wire has less resistance per foot, so the drop shrinks. The breaker only protects against overheating; it cannot help the drop.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time: light again, a whole room laid out on a grid and checked against the energy code.' },
    ],
    recap: [
      'Watts to amps, times 1.25 if it runs three hours or more, then the next standard breaker and its paired wire.',
      'A clamp meter reads one conductor at a time; the nameplate and the reading should agree.',
      'Voltage drop uses the round trip. If it is over about 3%, size the wire up and keep the breaker.',
      'Never round a breaker down, and never size it up to stop trips.',
    ],
    words: [
      { term: 'clamp meter', means: 'a meter whose jaws read the current in a wire from its magnetic field, without cutting in' },
      { term: 'nameplate', means: 'the label on an appliance giving its volts, watts or amps' },
      { term: 'double-pole breaker', means: 'a breaker on both hot legs, for a 240 V circuit' },
      { term: 'standard sizes', means: 'the ratings breakers are made in: 15, 20, 25, 30, 35, 40 amps and on' },
      { term: 'nuisance trip', means: 'a breaker tripping often; a sign of overload or a fault, never a reason for a bigger breaker' },
    ],
    homework: {
      deed: 'Size the circuit for three appliances from their nameplates',
      how: '1. Find three appliances with a nameplate (a space heater, a microwave, a hair dryer, a water heater). 2. Write the watts and volts from each label; do not unplug or open anything to read it. 3. Find amps: watts ÷ volts. 4. Decide whether each runs three hours or more; if so, multiply by 1.25. 5. Pick the smallest standard breaker and the copper wire that pairs with it. Keep it as a small table.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'ae302-7',
    title: 'Practice: laying out a room’s lighting',
    minutes: 14,
    goals: [
      'Turn a lumen-method count into an even grid of fixtures',
      'Check the spacing against the mounting height',
      'Find a room’s lighting power density and compare it with the energy code',
    ],
    steps: [
      {
        say: 'Lesson three gave you the lumen method. Today you use it the way designers do: count, lay out a grid, then check the power against the code.',
        board: {
          title: 'AE 302 · Practice: a lighting layout',
          lines: [
            'Count the fixtures with the lumen method',
            'Round up to a grid that fits the room',
            'Check spacing against mounting height',
            'Check watts per ft² against the energy code',
          ],
        },
      },
      { say: 'The formula again: fixtures equal the target footcandles times the area, divided by each fixture’s lumens times CU times LLF.' },
      {
        say: 'A worked case: a 30 by 30 foot classroom, 40 footcandles on the desks, LED troffers of 4,500 lumens at 36 watts each.',
        board: {
          title: 'Worked case: the classroom',
          lines: [
            'Area 900 ft² · target 40 fc → 36,000 lm',
            'Each: 4,500 × CU 0.7 × LLF 0.85 = 2,678 lm',
            '36,000 ÷ 2,678 = 13.4 → at least 14',
            'Grid: 4 × 4 = 16 fixtures',
            'Check: 16 × 2,678 ÷ 900 = 47.6 fc',
          ],
        },
      },
      { say: 'Why sixteen and not fourteen? Fourteen will not make an even grid in a square room. Sixteen does, and the extra light can be dimmed down.' },
      {
        say: 'Now spacing. Fixtures too far apart leave dark bands between them. The rule of thumb compares spacing with the mounting height above the desks.',
        board: {
          title: 'Spacing and mounting height',
          lines: [
            'Mounting height = ceiling − work plane: 9 − 2.5 = 6.5 ft',
            'Spacing: 30 ft ÷ 4 = 7.5 ft · half that at the walls',
            'Ratio: 7.5 ÷ 6.5 = 1.15',
            'Typical limit: about 1.2–1.5 (from the cut sheet)',
          ],
        },
      },
      {
        check: {
          ask: 'A ceiling is 10 ft high and the desks are 2.5 ft high. What mounting height do you use for the spacing check?',
          replies: ['10 ft', '12.5 ft', '7.5 ft', '2.5 ft'],
          right: 2,
          why: 'Mounting height is measured from the fixture down to the work plane: 10 − 2.5 = 7.5 ft. Using the whole ceiling height lets you space fixtures too far apart.',
        },
      },
      { say: 'Last, the energy code. It caps the lighting power a space may use, in watts per square foot. That number is the lighting power density, or LPD.' },
      {
        say: 'For the classroom: sixteen fixtures at 36 watts. Recent U.S. energy codes allow about 0.72 watts per square foot for a whole school building.',
        board: {
          title: 'Lighting power density (LPD)',
          lines: [
            'LPD = total fixture watts ÷ area',
            '16 × 36 W = 576 W · 576 ÷ 900 = 0.64 W/ft²',
            'Compare with the code’s allowance for that space',
            'Over it? Fewer or more efficient fixtures',
            'Check the edition your state has adopted',
          ],
        },
      },
      { say: 'Your turn. An office 20 by 24 feet needs 35 footcandles. The fixtures give 4,000 lumens at 32 watts, with CU 0.65 and LLF 0.8.' },
      {
        solve: {
          title: 'The office’s fixture count',
          prompt: 'The office is 20 ft × 24 ft and needs 35 fc. Each fixture gives 4,000 lm, CU = 0.65, LLF = 0.8. How many fixtures, rounded up to a whole number?',
          answer: 9,
          hints: [
            'Lumens needed: 35 × 480 = 16,800. Each fixture delivers 4,000 × 0.65 × 0.8.',
            'Each delivers 2,080 lm. 16,800 ÷ 2,080 = 8.08. Round up.',
          ],
          solution: 'Area = 480 ft². Needed = 35 × 480 = 16,800 lm. Each delivers 4,000 × 0.65 × 0.8 = 2,080 lm. 16,800 ÷ 2,080 = 8.08, rounded up to 9: a 3 × 3 grid.',
          after: 'Nine makes a neat three-by-three grid, 6.7 ft apart one way and 8 ft the other.',
        },
      },
      {
        solve: {
          title: 'The office’s power density',
          prompt: 'The same office: 9 fixtures at 32 W each, in 480 ft². What is its lighting power density in W/ft²?',
          answer: 0.6,
          tolerance: 0.01,
          unit: 'W/ft²',
          hints: [
            'Total watts: 9 × 32.',
            '288 W ÷ 480 ft².',
          ],
          solution: '9 × 32 = 288 W. 288 ÷ 480 = 0.60 W/ft², under an office allowance of about 0.64.',
          after: 'Under the allowance. Add daylight dimming and it will use less still.',
        },
      },
      { say: 'Check the office’s spacing too: 8 feet across, with the same 6.5-foot mounting height, is a ratio of 1.23. Inside a typical limit.' },
      {
        say: 'These are the slips that reach real drawings. A reviewer, or the client after move-in, will find them.',
        board: {
          title: 'Slips in a lighting layout',
          lines: [
            'Rounding the count down to save a fixture',
            'Spacing from the ceiling, not the work plane',
            'Using a lamp’s lumens for an LED fixture’s',
            'Leaving out LLF: bright on day one, dim later',
            'Forgetting the walls: half-spacing at the edges',
          ],
        },
      },
      {
        check: {
          ask: 'The lumen method says 13.4 fixtures for a square room. Why might the designer hang 16?',
          replies: ['Codes require a multiple of four', 'Sixteen makes an even grid, and dimming trims the extra', 'More fixtures always use less energy', 'Rounding to 13 is the rule, and 16 is a mistake'],
          right: 1,
          why: 'You always round up, then to a layout that fits the room. A 4 × 4 grid lights a square room evenly, and dimmers bring the level back to the target.',
        },
      },
      { say: 'Check your own work by running it backward: fixtures times delivered lumens, divided by the area, should land at or above the target.' },
      { say: 'In an office this layout is checked point by point in lighting software. DIALux evo is free and widely used; AGi32 is another common tool.' },
      { note: { prompt: 'Write the four steps of a lighting layout in your own words, from count to code check.', example: 'Count with the lumen method, round to a grid, check spacing against height, check watts per square foot.' } },
      { pause: PAUSE },
      { say: 'Next time: the safety and solar checks from lesson four, on practice cases, with an egress test at the table.' },
    ],
    recap: [
      'Count with the lumen method, then round up to a grid that fits the room.',
      'Mounting height is from the fixture to the work plane. Keep spacing within about 1.2–1.5 times it, per the cut sheet.',
      'LPD = fixture watts ÷ area. Recent codes allow about 0.64 W/ft² for an office building; check your state’s edition.',
      'Check backward: fixtures × delivered lumens ÷ area should meet the target.',
    ],
    words: [
      { term: 'troffer', means: 'a rectangular fixture set into a grid ceiling, commonly 2 ft by 4 ft or 2 ft by 2 ft' },
      { term: 'mounting height', means: 'the height of a fixture above the work plane' },
      { term: 'spacing criterion', means: 'the most a fixture’s spacing may be, as a multiple of its mounting height, for even light' },
      { term: 'lighting power density', means: 'lighting watts per square foot, capped by the energy code' },
      { term: 'cut sheet', means: 'a fixture maker’s data page: lumens, watts, sizes and photometrics' },
      { term: 'work plane', means: 'the height where the task happens, often a desk at 2.5 ft' },
    ],
    homework: {
      deed: 'Lay out the lighting for one room in your home on paper',
      how: '1. Measure one room and its ceiling height. 2. Pick a target (about 30 fc for a living space, 50 for a desk). 3. Pick a real LED fixture or bulb and read its lumens and watts from the box or the maker’s page. 4. Count the fixtures with the lumen method (use CU 0.6 and LLF 0.8). 5. Draw the room to scale with a grid, check the spacing against the mounting height, and work out the watts per square foot. No wiring: this is design on paper.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'ae302-8',
    title: 'Practice: emergency lights, solar and chargers',
    minutes: 14,
    goals: [
      'Find the largest solar breaker a panel can take',
      'Size a breaker for an inverter or an EV charger',
      'Test egress lighting the way the code asks and judge the readings',
    ],
    steps: [
      {
        say: 'The last practice lesson. Three checks that come up on every modern job: the solar breaker, the car charger, and the emergency lights.',
        board: {
          title: 'AE 302 · Practice: safety and solar checks',
          lines: [
            'The 120% rule for a solar breaker',
            'Inverters and chargers are continuous loads',
            'Egress lighting: test it and measure it',
            'When it does not fit: the other ways',
          ],
        },
      },
      { say: 'Lesson four gave you the rule. A panel’s main breaker plus its solar breaker may total 120% of the bus rating, with the solar at the far end.' },
      {
        say: 'A worked case: a 200 amp bus with a 200 amp main. The homeowner wants an inverter whose most output current is 32 amps.',
        board: {
          title: 'Worked case: does the solar fit?',
          lines: [
            'Allowed total: 1.2 × 200 = 240 A',
            'Room for solar: 240 − 200 main = 40 A',
            'Inverter: 32 A, continuous → 32 × 1.25 = 40 A',
            'A 40 A breaker fits, at the far end of the bus',
          ],
        },
      },
      {
        solve: {
          title: 'The largest solar breaker',
          prompt: 'A panel has a 225 A bus and a 200 A main breaker. Under the 120% rule, what is the largest solar breaker it can take, in amps?',
          answer: 70,
          unit: 'amps',
          hints: [
            'The allowed total is 1.2 × 225.',
            '270 A allowed, minus the 200 A main.',
          ],
          solution: '1.2 × 225 = 270 A. 270 − 200 = 70 A. That is why electricians like a 225 A bus with a 200 A main: it leaves room for solar.',
          after: 'Right. The same main on a 200 A bus would leave only 40 A.',
        },
      },
      { say: 'The slip here is forgetting the 125%. An inverter’s output runs for hours at a time, so its breaker is sized like any continuous load.' },
      {
        check: {
          ask: 'An inverter puts out 7.6 kW at 240 V. What is the smallest standard breaker for it?',
          replies: ['30 A', '35 A', '40 A', '50 A'],
          right: 2,
          why: '7,600 ÷ 240 = 31.7 A. Times 1.25 is 39.6 A. The next standard size is 40 A. Choosing 35 A forgets the 125% rule.',
        },
      },
      { say: 'Note the two percentages. The 120% is about the bus, which two sources can feed at once. The 125% is about heat in one breaker over hours.' },
      { say: 'When it will not fit, there are real ways out: a smaller main breaker, a panel with a bigger bus, or a tap ahead of the main. An engineer picks one.' },
      {
        say: 'Chargers follow the same rule. Level 2 chargers are labeled by their charging current, and the breaker is 125% of it.',
        board: {
          title: 'EV chargers: continuous loads',
          lines: [
            '32 A charger → 40 A breaker · 7.7 kW',
            '40 A charger → 50 A breaker · 9.6 kW',
            '48 A charger → 60 A breaker · 11.5 kW',
            'Then check the house’s load calc has room',
          ],
        },
      },
      {
        solve: {
          title: 'A charger’s breaker',
          prompt: 'A Level 2 charger is set to charge at 40 A, continuously, on 240 V. What size breaker does it need, in amps?',
          answer: 50,
          unit: 'amps',
          hints: [
            'A charger is a continuous load. Multiply by 1.25.',
            '40 × 1.25 = 50, which is a standard size.',
          ],
          solution: '40 A × 1.25 = 50 A, a standard breaker. The charger delivers 240 × 40 = 9,600 W, or 9.6 kW.',
          after: 'Good. Many chargers can be set lower, which helps when the service is tight.',
        },
      },
      { say: 'Now the emergency lights. Installing them is half the job. The other half is testing them, on a schedule, with the results written down.' },
      {
        lab: {
          title: 'Testing the egress lights',
          at: 0,
          intro: 'Come to the demonstration table. Two battery egress units and an exit sign hang over a mock corridor, with the footcandle meter on the floor.',
          steps: [
            {
              do: 'Press the unit’s test button',
              see: 'Its lamps come on from the battery and the charging light goes out. Held for 30 seconds, that is the monthly test the life safety code asks for.',
            },
            {
              do: 'Ask about the yearly test',
              ask: 'Battery units get a longer test once a year. How long?',
              replies: ['30 seconds', '90 minutes', '24 hours'],
              right: 1,
              why: 'Once a year a battery unit runs its full 90 minutes, the time it must last in a real outage. Both tests are written in a log.',
            },
            {
              do: 'Cut the power and read the floor along the path',
              see: 'Five points read 1.4, 0.9, 1.2, 0.6 and 1.1 footcandles. The average is about 1.04.',
            },
            {
              do: 'Judge the readings',
              ask: 'The code asks an average of at least 1 fc, no point under 0.1, and no more than 40 to 1 from brightest to dimmest. Does this pass?',
              replies: ['Yes: average 1.04, lowest 0.6, ratio about 2.3 to 1', 'No: the 0.6 point is too dim', 'No: the average must be 10 fc'],
              right: 0,
              why: 'Average 1.04 is over 1, the lowest point 0.6 is over 0.1, and 1.4 ÷ 0.6 is about 2.3, far under 40. It passes.',
            },
          ],
          record: 'Write the two egress tests, how long each runs, and how often.',
          after: 'Facility managers keep that log for the fire marshal. Engineers make sure the design can pass it.',
        },
      },
      { say: 'A building can have the right fixtures and still fail, because batteries age. That is why the test is yearly, and why it is written down.' },
      {
        say: 'These are the slips seen in practice on these three checks.',
        board: {
          title: 'Slips on safety and solar checks',
          lines: [
            'Sizing an inverter or charger without the 125%',
            'Putting the solar breaker next to the main',
            'Adding a charger without redoing the load calc',
            'Installing egress lights and never testing them',
          ],
        },
      },
      {
        check: {
          ask: 'How long is the monthly functional test of a battery egress light?',
          replies: ['At least 30 seconds', 'At least 90 minutes', 'Exactly 10 seconds', 'Until the battery is empty'],
          right: 0,
          why: 'The monthly test runs at least 30 seconds. The full 90-minute test is once a year. The 10 seconds is how fast emergency power must come back, a different rule.',
        },
      },
      { say: 'Check your own work: write the rule beside each number. 120% of the bus, 125% of the load. Two rules that sound alike and must not be swapped.' },
      {
        explain: {
          ask: 'In your own words: why does an EV charger need a breaker bigger than the current it draws?',
          look: ['continuous', 'hours', '125', 'heat', 'breaker'],
          model: 'A charger draws its full current for hours at a time, which makes it a continuous load. Heat builds up in the breaker over that time, so the code sizes it at 125% of the load. A 40 A charger gets a 50 A breaker.',
        },
      },
      { pause: PAUSE },
      { say: 'That is the end of practice. Next unit, on the job: real drawings, real clients, real safety rules, and the emails that go with them.' },
    ],
    recap: [
      'Solar: main plus solar breaker ≤ 120% of the bus, solar at the far end. A 225 A bus with a 200 A main leaves 70 A.',
      'Inverters and chargers are continuous: breaker = 125% of their current, then the next standard size.',
      'Battery egress lights: a 30-second test monthly, a 90-minute test yearly, logged.',
      'Along the way out: at least 1 fc average, 0.1 fc minimum, 40 to 1 at most.',
    ],
    words: [
      { term: '120% rule', means: 'the common limit that main plus solar breakers total no more than 120% of the bus rating' },
      { term: 'Level 2 charger', means: 'a 240 V electric vehicle charger, typically 16 to 48 A' },
      { term: 'supply-side tap', means: 'a solar connection made ahead of the main breaker, used when the bus has no room' },
      { term: 'functional test', means: 'a short test of emergency lights on battery, done every month' },
      { term: 'uniformity ratio', means: 'brightest over dimmest reading; egress paths allow up to 40 to 1' },
    ],
    homework: {
      deed: 'Check your home’s panel for solar and charger room on paper',
      how: '1. Read your panel’s label (on the inside of the door) for its bus rating, and the main breaker’s size; do not remove any cover. 2. Work out the largest solar breaker under the 120% rule. 3. Pick a charger current (32 or 40 A) and find its breaker. 4. Write one paragraph: would both fit, and what would a licensed electrician need to check? If your building has exit signs, note whether a test log is posted.',
    },
  },

  // ═════════════════════════════════════════════ Unit 3 · On the Job
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'ae302-9',
    title: 'On the job: the drawing set and the panel schedule',
    minutes: 14,
    goals: [
      'Find your way around a set of electrical drawings',
      'Read a three-phase panel schedule and find its current',
      'Tell a project manager what you found, and what you recommend, in an email',
    ],
    steps: [
      {
        say: 'Unit three is the work as it is done for pay. Each lesson is a real kind of case. Today: your first week at a small engineering firm.',
        board: {
          title: 'AE 302 · On the Job: the panel schedule',
          lines: [
            'The case: a tenant fit-out for a small office',
            'The E-sheets: what is on each drawing',
            'The panel schedule, column by column',
            'Three-phase current and phase balance',
            'The email to your project manager',
          ],
        },
      },
      { say: 'Your project manager, Rosa, forwards a drawing set for an office fit-out. Her note: “Can you check panel LP-1 before we send it out for permit?”' },
      {
        say: 'First, find your way. The electrical drawings carry an E in their sheet numbers, and they come in a usual order.',
        board: {
          title: 'The E-sheets',
          lines: [
            'E-001: symbols, abbreviations and general notes',
            'E-1xx: lighting plans · E-2xx: power plans',
            'E-5xx: details · E-6xx: one-line diagram',
            'E-7xx: panel schedules',
            'Numbering varies by firm: read the sheet index',
          ],
        },
      },
      { say: 'Each outlet or fixture on a plan carries a tag like LP-1-7: panel LP-1, circuit 7. Follow that tag and you will find its line in the schedule.' },
      {
        say: 'The panel schedule is a table. One row a circuit; the load in each row sits under the phase it is connected to.',
        board: {
          title: 'Reading a panel schedule',
          lines: [
            'Panel name, voltage, phases, bus and main',
            'Circuit no. · description · breaker poles/amps',
            'Load in VA under phase A, B or C',
            'Totals per phase, and the panel total',
          ],
        },
      },
      { say: 'This office has three-phase power at 120/208 volts. Single-pole circuits sit on phase A, B or C in turn down the panel, like a house panel’s two legs.' },
      {
        check: {
          ask: 'A receptacle on the power plan is tagged LP-1-14. Where do you find its breaker and load?',
          replies: ['On sheet E-001, the symbols list', 'In panel LP-1’s schedule, circuit 14', 'On the lighting plan', 'On the one-line, under the utility'],
          right: 1,
          why: 'The tag names the panel and the circuit. Panel LP-1’s schedule lists circuit 14: its breaker, its load and its phase.',
        },
      },
      {
        say: 'Here are LP-1’s totals. For three-phase power, current is the VA divided by 208 times the square root of three, which is about 360.',
        board: {
          title: 'LP-1: totals and current',
          lines: [
            'Phase A 19,000 · B 17,500 · C 17,500 VA',
            'Total 54,000 VA · I = 54,000 ÷ (1.732 × 208)',
            'Balanced current: 54,000 ÷ 360 = 150 A',
            'Heaviest phase: 19,000 ÷ 120 V = 158 A',
          ],
        },
      },
      { say: 'Notice the catch. Phase A carries more than the average, and the feeder and main must carry the heaviest phase, not the average. Balance matters.' },
      {
        solve: {
          title: 'A three-phase panel’s current',
          prompt: 'Another panel totals 63,000 VA, three-phase, 120/208 V, perfectly balanced. Using I = VA ÷ (1.732 × 208), what is its current in amps?',
          answer: 175,
          tolerance: 1,
          unit: 'amps',
          hints: [
            '1.732 × 208 = 360.3.',
            '63,000 ÷ 360.3 = ?',
          ],
          solution: '1.732 × 208 = 360.3. I = 63,000 ÷ 360.3 = 174.9, about 175 A per phase when balanced.',
        },
      },
      {
        solve: {
          title: 'The heaviest phase',
          prompt: 'That same panel is not balanced after all: phase A carries 22,800 VA. Each phase serves 120 V loads to neutral. What current does phase A carry, in amps?',
          answer: 190,
          tolerance: 0.5,
          unit: 'amps',
          hints: [
            'One phase to neutral is 120 V. Divide that phase’s VA by 120.',
            '22,800 ÷ 120 = ?',
          ],
          solution: 'I = 22,800 ÷ 120 = 190 A, against 175 A balanced. The feeder and its breaker must be sized for the 190 A phase.',
          after: 'Fifteen amps more, from one lopsided phase. That is the cost of not balancing.',
        },
      },
      { say: 'The fix is usually cheap on paper: move a single-pole circuit to another phase by moving its breaker to a different slot.' },
      {
        check: {
          ask: 'LP-1 has phase A at 19,000 VA, B at 17,500 and C at 17,500. Which change best balances it?',
          replies: ['Move a 1,000 VA circuit from phase A to phase C', 'Move a 1,000 VA circuit from phase C to phase A', 'Move a 3,000 VA circuit from phase A to phase B', 'Add a new 1,000 VA circuit on phase A'],
          right: 0,
          why: 'A goes to 18,000 and C to 18,500, so the heaviest phase drops from 19,000 to 18,500. Moving 3,000 VA overshoots: B would jump to 20,500.',
        },
      },
      {
        say: 'The tools of the trade, by their common names. The drawings are made in AutoCAD or Revit, marked up in Bluebeam, and questions go out as RFIs.',
        board: {
          title: 'Tools and documents of the trade',
          lines: [
            'AutoCAD or Revit: where the drawings are made',
            'Bluebeam or similar: PDF markups and checking',
            'RFI: a contractor’s formal question',
            'Submittal: the maker’s data, checked by the engineer',
            'The seal: a licensed PE signs the final set',
          ],
        },
      },
      { say: 'Two rules of the work. You check, and say what you found; the engineer of record seals. And you never mark a problem fixed that you did not check.' },
      { say: 'Now tell Rosa. A good work email says what you checked, what you found with the numbers, what you recommend, and what you need from her.' },
      {
        code: {
          title: 'Your email to the project manager',
          kind: 'write',
          prompt: 'Write Rosa an email of 50 to 130 words about panel LP-1. Say its balanced current is about 150 A, that phase A is heavy at 158 A, recommend moving one 1,000 VA circuit from phase A to phase C, and ask her one question.',
          starter: 'Rosa, the panel is off!! Fix it.',
          tests: [
            { name: '50 to 130 words', words: [50, 130] },
            { name: 'Names the panel LP-1', uses: 'LP-1' },
            { name: 'Gives the 150 A figure', uses: '150' },
            { name: 'Names phase A', uses: 'phase A', flags: 'i' },
            { name: 'Makes a recommendation', uses: 'recommend|suggest', flags: 'i' },
            { name: 'Asks a question', uses: '\\?' },
            { name: 'No exclamation points', lacks: '!' },
          ],
          hints: [
            'Start with what you checked: “I checked panel LP-1’s schedule.”',
            'Then the numbers: about 150 A balanced, but phase A carries 158 A.',
            'End with your recommendation and one question, such as whether she wants you to update the schedule.',
          ],
          solution: 'Hi Rosa,\n\nI checked panel LP-1’s schedule on sheet E-701. It totals 54,000 VA, which is about 150 A per phase if balanced. Phase A is heavy, though: it carries 19,000 VA, or about 158 A, while B and C carry 17,500 each. I recommend moving circuit 7, the 1,000 VA copier, from phase A to phase C. That brings the heaviest phase down to 18,500 VA. Would you like me to mark up the schedule in Bluebeam before it goes out for permit?\n\nThanks,\nSam',
          review: 'The professor looks for what was checked, the numbers, one clear recommendation and a specific question, in a calm tone.',
          after: 'Checked, found, recommended, asked. Rosa can act on that in a minute.',
        },
      },
      { note: { prompt: 'In your own words: why must a feeder be sized for the heaviest phase, not the average?', example: 'The wire on the heaviest phase carries that current, so it is the one that can overheat.' } },
      { pause: PAUSE },
      { say: 'Next time the drawings meet the job site, and its safety rules: who may open a panel, and what must happen first.' },
    ],
    recap: [
      'E-sheets have a usual order: notes, lighting, power, details, one-line, schedules. A tag like LP-1-7 means panel and circuit.',
      'Three-phase 120/208 V: I = VA ÷ (1.732 × 208), about VA ÷ 360. One phase’s current is its VA ÷ 120.',
      'Size for the heaviest phase. Balance by moving single-pole circuits between phases.',
      'A work email says what you checked, what you found, what you recommend and what you need.',
    ],
    words: [
      { term: 'panel schedule', means: 'a table of a panel’s circuits, their breakers, their loads and their phases' },
      { term: 'three-phase', means: 'power on three hot wires whose waves are a third of a cycle apart, used in most commercial buildings' },
      { term: 'phase balance', means: 'spreading loads evenly across the phases, so none carries much more than the others' },
      { term: 'feeder', means: 'the wires from the service or one panel to another panel' },
      { term: 'RFI', means: 'request for information: a contractor’s formal written question to the design team' },
      { term: 'submittal', means: 'a maker’s data on a product, sent by the contractor for the engineer to check' },
      { term: 'engineer of record', means: 'the licensed engineer who seals the drawings and is responsible for them' },
    ],
    homework: {
      deed: 'Make a panel schedule for your own home’s panel',
      how: '1. Open only your panel’s hinged door and copy each breaker’s number, amps and label; never remove the cover. 2. In a spreadsheet, make a schedule: circuit, description, breaker, and the loads you know on it (from nameplates or bulb wattages). 3. Split the 120 V circuits between the two legs by their slot (alternate rows are usually on alternate legs). 4. Total each leg and note which is heavier. 5. Write a three-line email to yourself as if to a manager: what you checked, what you found, one question.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'ae302-10',
    title: 'On the job: site safety, working space and inspections',
    minutes: 14,
    goals: [
      'Spot a blocked working space and say what the code asks',
      'Describe how a circuit is made safe before anyone works on it',
      'Name who is allowed to do what: designer, electrician, inspector',
    ],
    steps: [
      {
        say: 'Today the drawings meet the job site. You are on a site walk at a new clinic with the superintendent, Marcus, and you see two problems.',
        board: {
          title: 'AE 302 · On the Job: site safety',
          lines: [
            'The case: a site walk at a new clinic',
            'Working space in front of a panel',
            'An electrically safe work condition',
            'Shock protection: GFCI and AFCI',
            'Permits, licenses and what you may sign',
          ],
        },
      },
      { say: 'First, boxes of ceiling tile are stacked against the main panel. Second, an apprentice says he will just swap a breaker with the panel live.' },
      { say: 'Electrocution is one of the four leading causes of death in U.S. construction, as OSHA counts them. These rules are written from real injuries.' },
      {
        say: 'The NEC asks for clear working space in front of equipment like a panel, so a person can work, and get away, without obstruction.',
        board: {
          title: 'Working space (NEC 110.26), up to 150 V to ground',
          lines: [
            'Depth: 3 ft clear in front of the panel',
            'Width: 30 in, or the panel’s width if wider',
            'Height: 6½ ft, or the equipment’s height',
            'Never storage, not even for an hour',
            'Higher voltages can need more depth',
          ],
        },
      },
      { say: 'The tile has to move today. You say so politely, write it in your notes with a photo, and Marcus has it moved. That is the routine.' },
      {
        check: {
          ask: 'A tenant wants to stack file boxes in the 3-foot space in front of a panel, “just for this week”. What do you say?',
          replies: ['Fine, if the boxes are under 6½ ft tall', 'Fine, if the panel door can still open', 'No: the working space must stay clear at all times', 'Fine, if the breakers are labeled'],
          right: 2,
          why: 'Working space is never storage. In an emergency someone must reach and operate the panel at once, and step back from it safely.',
        },
      },
      {
        say: 'Now the apprentice. NFPA 70E, the standard for electrical safety at work, says to make the circuit dead first: an electrically safe work condition.',
        board: {
          title: 'An electrically safe work condition',
          lines: [
            'Find every source that feeds the equipment',
            'Open the breaker or disconnect',
            'Lock and tag it (OSHA lockout/tagout)',
            'Test for absence of voltage: live–dead–live',
            'Only then: hands on',
          ],
        },
      },
      { say: 'Work on live parts is allowed only when de-energizing is truly not possible, with a written permit, training and the gear on the arc-flash label.' },
      {
        lab: {
          title: 'Lockout, tagout and live–dead–live',
          at: 2,
          intro: 'Come to the mechanical bay. Pilar will show the steps on the demonstration panel. Watch the order; it is the point.',
          steps: [
            {
              do: 'Open the branch breaker',
              see: 'Pilar turns the breaker off, then snaps a small lockout device onto it and hangs her own padlock and a tag with her name and the date.',
            },
            {
              do: 'Ask why her own lock',
              ask: 'Why does each worker hang a personal lock, keyed only to them?',
              replies: ['So nobody else can turn the circuit back on while they work', 'Because the code says panels must be locked', 'So the inspector can open it later'],
              right: 0,
              why: 'Only the person who hung a lock can take it off. No one can switch the circuit back on while someone’s hands are in it.',
            },
            {
              do: 'Test the tester on a known live source',
              see: 'She touches her rated tester to a known live outlet on the frame. It reads 120 V. Now she knows the tester works.',
            },
            {
              do: 'Test the locked-out circuit, then the live source again',
              ask: 'The circuit reads 0 V, then the live outlet reads 120 V again. Why test the live one twice?',
              replies: ['To prove the tester did not fail during the dead reading', 'Because the code requires two readings of every outlet', 'To warm up the tester'],
              right: 0,
              why: 'A tester that died midway would also read 0 V. Live, dead, live proves the zero was real.',
            },
          ],
          record: 'Write the lockout steps in order, from the breaker to “hands on”.',
          after: 'Licensed electricians do this every day. As a designer you never do it yourself, but you design panels that make it easy.',
        },
      },
      { say: 'Back to the clinic. You tell Marcus what you saw, and he stops the apprentice. Any person on a site may stop unsafe work. Use it.' },
      {
        say: 'Two shock devices you will check on every drawing. The NEC lists where each is required; check the edition your state adopted.',
        board: {
          title: 'GFCI and AFCI',
          lines: [
            'GFCI: trips on current leaking to ground (people)',
            'Homes: baths, kitchens, garages, outdoors, laundry',
            '   and near sinks; businesses: similar wet places',
            'AFCI: trips on arcing in damaged wire (fires)',
            'Homes: bedrooms and most living spaces',
          ],
        },
      },
      {
        solve: {
          title: 'Space to keep clear',
          prompt: 'A 120/208 V panel is 20 in wide. Its working space must be at least 30 in wide (or the panel’s width, if wider) and 36 in deep. How much floor area must stay clear, in square feet?',
          answer: 7.5,
          tolerance: 0.05,
          unit: 'ft²',
          hints: [
            'The panel is narrower than 30 in, so use 30 in. The area is 30 × 36 in².',
            '1,080 in² ÷ 144 in² per ft².',
          ],
          solution: 'Width = 30 in (the panel is only 20). Area = 30 × 36 = 1,080 in². 1,080 ÷ 144 = 7.5 ft². Mark it on the floor plan so no one puts a cabinet there.',
          after: 'Designers draw that rectangle on the plan, so the space is kept from day one.',
        },
      },
      {
        say: 'And who signs what. Each person has a part, and nobody signs for someone else’s.',
        board: {
          title: 'Who does what',
          lines: [
            'Engineer of record (PE): designs and seals',
            'Licensed electrician: installs and makes safe',
            'Inspector: checks rough-in and final, signs off',
            'You, the designer: observe, report, never sign',
            '   for what you did not see',
          ],
        },
      },
      {
        check: {
          ask: 'Why does a worker test the tester on a known live source before and after testing a dead circuit?',
          replies: ['To prove the tester worked, so the zero reading is real', 'To charge the tester’s battery', 'The inspector asks for three readings', 'To find which phase is live'],
          right: 0,
          why: 'A broken tester reads zero on everything. Testing a live source before and after proves it worked during the dead test.',
        },
      },
      { say: 'Report it. A site observation report lists each item: where, what you saw, a photo, the code section, and who will act. Calm, specific, dated.' },
      {
        explain: {
          ask: 'In your own words: why is turning a breaker off not enough before working on a circuit?',
          look: ['lock', 'tag', 'test', 'someone', 'back on', 'voltage'],
          model: 'Someone else could switch it back on, or the breaker could be the wrong one, or another source could feed the circuit. So you lock and tag it, and test for voltage with a tester proven to work before and after. Only a tested, locked circuit is safe to touch.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time, a client: a small business owner with old lights, a power bill, and a question about what LEDs would save.' },
    ],
    recap: [
      'Keep the working space clear: 3 ft deep, 30 in wide, 6½ ft high, for panels up to 150 V to ground. Never storage.',
      'Make it dead first: open, lock and tag, test live–dead–live. Live work only by permit, training and the right gear.',
      'GFCI protects people from shock near water; AFCI protects against fires from arcing wire.',
      'The PE seals, the electrician installs, the inspector signs off. Report what you see: where, what, a photo, the code.',
    ],
    words: [
      { term: 'working space', means: 'the clear space the NEC requires in front of electrical equipment' },
      { term: 'NFPA 70E', means: 'the U.S. standard for electrical safety in the workplace' },
      { term: 'lockout/tagout', means: 'locking a switched-off source with a personal lock and tag so no one can turn it back on' },
      { term: 'live–dead–live', means: 'testing a known live source, then the circuit, then the live source again' },
      { term: 'arc flash', means: 'an explosive burst of heat and light from a fault through the air' },
      { term: 'AFCI', means: 'arc-fault circuit interrupter: a breaker that trips on arcing in damaged wiring' },
      { term: 'site observation report', means: 'a dated list of what a designer saw on a site visit, with photos and actions' },
    ],
    homework: {
      deed: 'Write a site observation report on your home’s electrical safety',
      how: 'Walk your home looking; the only electrical things you touch are the GFCI buttons. 1. Is the space in front of the panel clear, about 3 ft deep and 30 in wide? 2. Do the outlets near sinks, in the garage and outdoors have GFCI buttons? Press TEST, then RESET. 3. Note any cord run under a rug, a warm outlet or a cracked cover plate. Write each item as a report line: where, what, a photo, what should happen. Anything that needs fixing goes to a licensed electrician.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'ae302-11',
    title: 'On the job: an LED retrofit for a small business',
    minutes: 14,
    goals: [
      'Audit a space’s lighting: fixtures, watts, hours and light levels',
      'Work out yearly savings and simple payback for a retrofit',
      'Handle old lamps and new kits the way the rules ask',
    ],
    steps: [
      {
        say: 'Today a client. Lena owns a print shop. Her power bill is high, her lights are old fluorescent troffers, and she asks one thing: is LED worth it?',
        board: {
          title: 'AE 302 · On the Job: a lighting retrofit',
          lines: [
            'The case: forty old troffers in a print shop',
            'The audit: count, watts, hours, light levels',
            'Savings in kWh and dollars',
            'Payback, rebates and the rules',
            'A one-page proposal for the client',
          ],
        },
      },
      { say: 'An honest answer starts with an audit, not a sales sheet. You walk the shop with a notepad, a light meter and her last twelve power bills.' },
      {
        say: 'Four facts make the whole calculation. Get each one from the real building, not a guess.',
        board: {
          title: 'The lighting audit',
          lines: [
            'Count: 40 troffers, three 4-ft T8 tubes each',
            'Watts: about 85 W each, tubes plus ballast',
            'Hours: open 12 h a day, 250 days: 3,000 h/yr',
            'Rate: $0.15 per kWh, from her bill',
            'Light now: about 40 fc on the work tables',
          ],
        },
      },
      { say: 'Measure the light before, too. A retrofit that saves energy but leaves the tables dimmer is a failure, and Lena will tell everyone.' },
      {
        lab: {
          title: 'Old troffer against LED, on a watt meter',
          at: 0,
          intro: 'Come to the demonstration table. Two troffers hang side by side, an old fluorescent and one with an LED kit, each on a plug-in watt meter.',
          steps: [
            {
              do: 'Run the fluorescent troffer',
              see: 'The watt meter reads 86 W for its three 32 W tubes and ballast. The light meter on the table reads 42 fc.',
            },
            {
              do: 'Run the LED troffer',
              see: 'The watt meter reads 36 W. The light meter reads 45 fc: a little more light for far less power.',
            },
            {
              do: 'Work out the saving',
              ask: 'The LED uses 50 W less than the old 86 W troffer. About what share of its power is saved?',
              replies: ['About 58%', 'About 42%', 'About 14%'],
              right: 0,
              why: '50 ÷ 86 = 0.58, so about 58% of the power is saved, with no loss of light. The 42% is what the LED still uses.',
            },
            {
              do: 'Compare the color',
              see: 'Both read about 4000 K. The LED’s box says CRI 82, the old tubes about 80. Lena’s print colors will look the same.',
            },
          ],
          record: 'Write the four audit facts for one room you know, with your best guess for each.',
          after: 'Measure, don’t assume. Some old fixtures read higher than their labels, some lower.',
        },
      },
      {
        say: 'Now the savings, for the whole shop. Watts saved, times hours, gives energy; energy times the rate gives dollars.',
        board: {
          title: 'Lena’s savings',
          lines: [
            'Saved per fixture: 85 − 36 = 49 W',
            '× 40 fixtures = 1,960 W = 1.96 kW',
            '× 3,000 h = 5,880 kWh a year',
            '× $0.15 = $882 a year',
          ],
        },
      },
      { say: 'Your turn, on a smaller client: an office with 24 two-tube troffers at 59 watts, going to 30-watt LED, lit 2,500 hours a year.' },
      {
        solve: {
          title: 'The office’s yearly kWh saved',
          prompt: 'An office has 24 fixtures at 59 W each, to be replaced by 30 W LED fixtures. They are on 2,500 hours a year. How many kWh a year are saved?',
          answer: 1740,
          tolerance: 5,
          unit: 'kWh',
          hints: [
            'Saved per fixture: 59 − 30 = 29 W. Times 24 fixtures.',
            '696 W is 0.696 kW. Times 2,500 hours.',
          ],
          solution: '59 − 30 = 29 W a fixture. 29 × 24 = 696 W = 0.696 kW. 0.696 × 2,500 = 1,740 kWh a year. At $0.16 a kWh that is about $278.',
          after: 'Right. The steps are always the same: watts saved, kilowatts, hours, rate.',
        },
      },
      {
        say: 'Then payback: what it costs, divided by what it saves each year. Rebates from the local utility often lower the cost.',
        board: {
          title: 'Simple payback',
          lines: [
            'Cost: 40 kits × $120 installed = $4,800',
            'Payback = cost ÷ yearly savings',
            '$4,800 ÷ $882 = 5.4 years',
            'Utility rebate $25 a fixture → $1,000 off',
            'Rebates often need a DLC-listed product',
          ],
        },
      },
      {
        solve: {
          title: 'Lena’s payback after the rebate',
          prompt: 'Lena’s retrofit costs $4,800, and a utility rebate takes $1,000 off. It saves $882 a year. What is the simple payback, in years?',
          answer: 4.31,
          tolerance: 0.05,
          unit: 'years',
          hints: [
            'Her cost after the rebate is $4,800 − $1,000.',
            '$3,800 ÷ $882 = ?',
          ],
          solution: 'Cost after rebate = $4,800 − $1,000 = $3,800. Payback = $3,800 ÷ $882 = 4.3 years. LEDs also last far longer than the tubes, so there is less to replace.',
          after: 'Just over four years, for lights that will run fifteen or more. A clear answer for Lena.',
        },
      },
      {
        check: {
          ask: 'Lena’s utility offers a rebate on LED fixtures. What does the product usually need?',
          replies: ['A listing by the DesignLights Consortium (DLC)', 'A color temperature of 2700 K', 'A wattage over 50 W', 'A brand made in her state'],
          right: 0,
          why: 'Most U.S. utility lighting rebates ask for products on the DesignLights Consortium’s qualified list, which checks efficacy and quality. Check her utility’s own rules.',
        },
      },
      { say: 'Add one more easy win. The back storeroom is lit all day and used for minutes. A vacancy sensor there costs little and saves most of its hours.' },
      {
        say: 'Now the rules. Retrofits look simple, and that is why the details are where they go wrong.',
        board: {
          title: 'Doing it right',
          lines: [
            'Fluorescent tubes hold mercury: recycle them',
            'Use listed retrofit kits, installed as listed',
            'Rewiring is a licensed electrician’s work',
            'Write every assumption in the proposal',
            'Never promise more savings than you measured',
          ],
        },
      },
      {
        check: {
          ask: 'What should happen to the 120 old fluorescent tubes taken out of the shop?',
          replies: ['Into the dumpster, broken so they take less room', 'Recycled as universal waste, unbroken', 'Kept as spares for the new fixtures', 'Sold to customers'],
          right: 1,
          why: 'Fluorescent tubes contain a little mercury. Under U.S. rules they are universal waste, handled whole and sent to a recycler. Breaking them releases the mercury.',
        },
      },
      { say: 'Assumptions belong in writing. If Lena’s hours are really 2,000, not 3,000, the payback grows by half, and she should know why.' },
      { say: 'The result goes to her as one page: what you found, what you propose, the cost, the savings, the payback, and the assumptions beneath them.' },
      { note: { prompt: 'Write the outline of Lena’s one-page proposal: its five or six headings, in order.', example: 'What we found · What we propose · Cost and rebate · Savings · Payback · Assumptions' } },
      { pause: PAUSE },
      { say: 'Next time, the newest kind of request: a family wants a car charger, and their old house has a small service.' },
    ],
    recap: [
      'Audit first: fixture count, measured watts, hours a year, the rate from the bill, and the light levels now.',
      'Savings = watts saved × fixtures × hours ÷ 1,000 × rate. Payback = cost after rebates ÷ yearly savings.',
      'Rebates often require DLC-listed products. Old tubes are universal waste, recycled whole.',
      'Put the assumptions in the proposal, and never promise more than you measured.',
    ],
    words: [
      { term: 'retrofit', means: 'replacing or upgrading equipment in an existing building' },
      { term: 'lighting audit', means: 'a count of fixtures, watts, hours and light levels, used to estimate savings' },
      { term: 'ballast', means: 'the device that runs a fluorescent tube; it uses a little power of its own' },
      { term: 'simple payback', means: 'the cost of an upgrade divided by what it saves each year' },
      { term: 'DLC', means: 'DesignLights Consortium: keeps a list of qualified LED products used by utility rebates' },
      { term: 'universal waste', means: 'common hazardous waste, like fluorescent tubes and batteries, that must be recycled' },
    ],
    homework: {
      deed: 'Audit the lighting in your home and estimate the savings of LEDs',
      how: '1. In each room, count the bulbs and read their watts on the bulb or the fixture (with it switched off and cool). 2. Guess each room’s hours a day. 3. For every bulb that is not LED, find the LED with the same lumens and its watts. 4. Work out the kWh a year saved and the dollars, at the rate on your bill. 5. Price the bulbs and find the payback. Changing a plain screw-in bulb is fine; anything that needs rewiring is an electrician’s job. Recycle old fluorescent bulbs at a store drop-off.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'ae302-12',
    title: 'On the job: a car charger for an older house',
    minutes: 14,
    goals: [
      'Check a house’s spare capacity for a new charger',
      'Find the largest charging current that fits',
      'Write a client three honest options, with their trade-offs',
    ],
    steps: [
      {
        say: 'The newest kind of job, and one of the most common. Jamal and Priya bought an electric car. Their 1960s house has a 100 amp service.',
        board: {
          title: 'AE 302 · On the Job: the charger request',
          lines: [
            'The case: a 48 A charger on a 100 A service',
            'Spare capacity from the load calculation',
            'How much charging they really need',
            'Three options, and an email that explains them',
          ],
        },
      },
      { say: 'Their email: “Can the electrician just put in the 48 amp charger?” Your job is to find out, and to give them choices, not a sales pitch.' },
      { say: 'Start where unit two left off: a load calculation of the house as it is. Theirs comes to 16,800 VA, with a gas furnace and a gas range.' },
      {
        say: 'Now compare it with what the service can carry.',
        board: {
          title: 'Does the 48 A charger fit?',
          lines: [
            'Service: 100 A × 240 V = 24,000 VA',
            'House now: 16,800 VA → spare 7,200 VA',
            'Spare current: 7,200 ÷ 240 = 30 A',
            '48 A charger: 48 × 240 = 11,520 VA → too much',
            'Largest that fits: 30 ÷ 1.25 = 24 A charging',
          ],
        },
      },
      { say: 'The 1.25 is the continuous-load rule again. Twenty-four amps of charging uses thirty amps of the service’s room.' },
      { say: 'One more code check: the NEC counts any charger in a load calculation at its nameplate or 7,200 VA, whichever is larger. 7,200 VA just fits.' },
      {
        solve: {
          title: 'Another house’s spare current',
          prompt: 'A house has a 125 A, 240 V service and a calculated load of 21,600 VA. How many amps of spare capacity does it have?',
          answer: 35,
          unit: 'amps',
          hints: [
            'The service can carry 125 × 240 = 30,000 VA.',
            '30,000 − 21,600 = 8,400 VA spare. Divide by 240.',
          ],
          solution: 'Capacity = 125 × 240 = 30,000 VA. Spare = 30,000 − 21,600 = 8,400 VA. 8,400 ÷ 240 = 35 A.',
        },
      },
      {
        solve: {
          title: 'The largest charger that fits',
          prompt: 'That house has 35 A spare. A charger is a continuous load. What is the largest charging current that fits, in amps?',
          answer: 28,
          unit: 'amps',
          hints: [
            'The charger’s current × 1.25 must fit within 35 A.',
            '35 ÷ 1.25 = ?',
          ],
          solution: 'Charging current × 1.25 ≤ 35 A, so the current ≤ 35 ÷ 1.25 = 28 A. Many chargers can be set to steps like 24 or 28 A when they are installed.',
          after: 'Right. 28 A at 240 V is about 6.7 kW, plenty for most drivers overnight.',
        },
      },
      { say: 'Now the real question: how much charging do they need? U.S. drivers average about 37 miles a day, and an electric car goes about 3 to 4 miles per kWh.' },
      {
        check: {
          ask: 'Priya drives about 37 miles a day, and the car goes 3.5 miles per kWh. About how long must a 5.8 kW charger run each night?',
          replies: ['About 20 minutes', 'About 8 hours', 'About 2 hours', 'About 11 hours'],
          right: 2,
          why: '37 ÷ 3.5 = about 10.6 kWh. 24 A × 240 V = 5.8 kW, and 10.6 ÷ 5.8 = about 1.8 hours. A 24 A charger refills a normal day’s driving in about two hours.',
        },
      },
      { say: 'A plain 120 V outlet, called Level 1, adds only about 4 or 5 miles an hour. A 24 amp Level 2 charger adds about 20.' },
      {
        say: 'So there are three honest options. Each is right for some family.',
        board: {
          title: 'Three options',
          lines: [
            '1. Charger set to 24 A: fits today, lowest cost',
            '2. Load-managed charger: slows when the house',
            '   is busy; the code lets it be sized that way',
            '3. Service upgrade to 200 A: utility, permit,',
            '   often thousands of dollars, the most room',
          ],
        },
      },
      {
        check: {
          ask: 'Jamal asks: “Why not just put a 150 A main breaker in the panel?” What is the answer?',
          replies: ['That works if the electrician agrees', 'Its wires, meter and panel are rated 100 A; a bigger breaker would leave them unprotected', 'Breakers over 100 A are not sold', 'It would make the charger slower'],
          right: 1,
          why: 'A breaker protects what it feeds. The service wires, meter base and bus are rated for 100 A; only a true service upgrade, coordinated with the utility, raises it.',
        },
      },
      { say: 'The rules: a charger circuit needs a permit and a licensed electrician; a service upgrade also needs the utility. You do not quote their prices.' },
      { say: 'And the ethics: give the options straight. The costliest is not the best by default. Many families never notice a 24 amp charger’s limit.' },
      {
        say: 'Now the email. Clients read the first two lines and decide. Put the answer there, then the options, then the next step.',
        board: {
          title: 'An email a client can act on',
          lines: [
            'The answer first: the 48 A charger will not fit',
            'Why, in one plain sentence with one number',
            'The three options, one line each',
            'What you would do, and the next step',
          ],
        },
      },
      {
        code: {
          title: 'Three options for Jamal and Priya',
          kind: 'write',
          prompt: 'Write Jamal and Priya an email of 80 to 170 words. Say the 48 A charger will not fit their 100 A service, give the three options (a charger set to 24 A, a load-managed charger, a 200 A service upgrade), and say the work needs a permit and a licensed electrician.',
          starter: 'Sorry, you cannot have that charger!',
          tests: [
            { name: '80 to 170 words', words: [80, 170] },
            { name: 'Says the 100 A service', uses: '100 ?A|100-amp|100 amps', flags: 'i' },
            { name: 'Offers a 24 A charger', uses: '24 ?A\\b|24-amp|24 amps', flags: 'i' },
            { name: 'Offers load management', uses: 'load.?manag|energy management', flags: 'i' },
            { name: 'Offers a 200 A upgrade', uses: '200 ?A|200-amp|200 amps', flags: 'i' },
            { name: 'Mentions a permit', uses: 'permit', flags: 'i' },
            { name: 'Mentions a licensed electrician', uses: 'licensed electrician', flags: 'i' },
            { name: 'No exclamation points', lacks: '!' },
          ],
          hints: [
            'Lead with the answer: the 48 A charger would overload the 100 A service.',
            'Then list the three options, one line each, with what each costs them in time or money.',
            'End with the permit and the licensed electrician, and offer a next step.',
          ],
          solution: 'Hi Jamal and Priya,\n\nThe short answer: a 48 A charger will not fit your 100 A service. With your house using about 16,800 VA at its busiest, there is room for about 30 A more.\n\nYou have three options:\n1. A Level 2 charger set to 24 A. It fits today, costs least, and refills a normal day’s driving in about two hours.\n2. A load-managed charger that slows down when the house is busy, so it can charge faster at night.\n3. A 200 A service upgrade, with the utility. It gives the most room, but often costs thousands.\n\nFor your driving I would start with option 1 or 2. Any of these needs a permit and a licensed electrician. Shall I send you the numbers to share with one?\n\nBest,\nSam',
          review: 'The professor looks for the answer first, the reason with one number, three clear options, the permit and the electrician, and a calm, helpful tone.',
          after: 'Answer, reason, options, next step. They can decide tonight.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why is a 24 A charger often enough, even though the car could take more?',
          look: ['miles', 'kWh', 'hours', 'overnight', 'day'],
          model: 'Most people drive under 40 miles a day, which is about 10 to 12 kWh. A 24 A charger gives about 5.8 kW, so it refills that in about two hours, and the car is parked all night. The bigger charger only matters for long days.',
        },
      },
      { pause: PAUSE },
      { say: 'That ends on the job. Next unit is yours: one real project, from your own home, carried through four lessons to something you can show.' },
    ],
    recap: [
      'Spare amps = (service amps × 240 − calculated VA) ÷ 240. A charger gets that ÷ 1.25, and counts as at least 7,200 VA.',
      'Most drivers need about 10–12 kWh a day: a 24 A Level 2 charger refills that in about two hours.',
      'The honest options: a charger set lower, a load-managed charger, or a service upgrade with the utility.',
      'The charger needs a permit and a licensed electrician. Put the answer first in the email.',
    ],
    words: [
      { term: 'spare capacity', means: 'how much more load a service can take beyond its calculated load' },
      { term: 'Level 1 charging', means: 'charging from a plain 120 V outlet, a few miles of range an hour' },
      { term: 'load management', means: 'a system that slows or pauses a load, like a charger, when the house is busy' },
      { term: 'service upgrade', means: 'replacing a building’s service with a larger one, coordinated with the utility' },
      { term: 'miles per kWh', means: 'how far an electric car goes on a kilowatt-hour, often 3 to 4' },
    ],
    homework: {
      deed: 'Write a three-option email for a real or imagined charger request',
      how: '1. Use your own home’s load calculation from lesson 5 and its main breaker size. 2. Work out the spare amps and the largest charging current that fits. 3. Work out how long that charger would take to refill a 37-mile day at 3.5 miles per kWh. 4. Write an email of about 150 words giving the answer first, the three options, and the need for a permit and a licensed electrician. Keep it as a document; send it to a household member if they want an EV.',
    },
  },

  // ═════════════════════════════════════════════ Unit 4 · Your Project
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'ae302-13',
    title: 'Your project: plan a power and light study of your home',
    minutes: 13,
    goals: [
      'Choose the scope and the question of a study of your own home',
      'List the data you will collect, and the safety limits you will keep',
      'Estimate a first baseline: your lighting’s yearly energy',
    ],
    steps: [
      {
        say: 'Unit four is yours. One real project over four lessons: a power and light study of the home you live in. Today, the plan.',
        board: {
          title: 'AE 302 · Your Project: plan it',
          lines: [
            'The project: a power and light study of your home',
            'The question it answers',
            'The data to collect, and the safety limits',
            'A first baseline: lighting energy',
          ],
        },
      },
      { say: 'It uses every skill of this class: the panel and its one-line, a load calculation, a lighting check by the numbers, and savings with a payback.' },
      {
        say: 'Here is what you will hand in at the end: a short report anyone could follow, the kind an energy auditor gives a client.',
        board: {
          title: 'The finished study (2–4 pages)',
          lines: [
            'One-line diagram and panel schedule',
            'Simplified load calculation, in amps',
            'One room’s lighting: measured against a target',
            'Lighting energy and cost for the year',
            'Improvements, ranked by payback',
          ],
        },
      },
      { say: 'Renters, this works for you too. You change nothing. You read, count and measure, and the report is advice you could give a landlord.' },
      {
        say: 'The safety limits are part of the plan, written down before you start. They are the same ones a professional would keep in your place.',
        board: {
          title: 'The limits of this project',
          lines: [
            'Read and measure only; touch no wiring',
            'Open only the panel’s door, never its cover',
            'Bulbs: changed only off, cool, and screw-in',
            'Anything else: a licensed electrician',
            'Ask the household, or the landlord, first',
          ],
        },
      },
      {
        check: {
          ask: 'Which of these belongs in your project?',
          replies: ['Taking the panel cover off to trace the cables', 'Reading the breaker labels through the panel door', 'Swapping a breaker for a bigger one', 'Opening an outlet box to read the wire gauge'],
          right: 1,
          why: 'Reading labels through the hinged door is safe and is all the project needs. The cover, the breakers and the boxes are a licensed electrician’s work.',
        },
      },
      { say: 'Pick one room for the deep lighting check: the room where you work or study. Its desk is your work plane, and its target is 30 to 50 footcandles.' },
      { say: 'A good project answers a question. For example: “Does my desk get enough light, and what would cut my lighting bill the most for the least?”' },
      {
        say: 'Now the data list. Make it a checklist, and a tab in a spreadsheet for each item.',
        board: {
          title: 'What to collect',
          lines: [
            'Floor area; main breaker; each breaker and label',
            'Nameplates of the big appliances',
            'Every bulb: room, watts, lumens, hours a day',
            'Light readings on a grid in the study room',
            'The rate per kWh from your power bill',
          ],
        },
      },
      {
        check: {
          ask: 'Where do you find the price you pay for each kWh, for the savings later?',
          replies: ['On the panel’s label', 'On a bulb’s box', 'On your power bill', 'On the meter’s face'],
          right: 2,
          why: 'Your bill shows the energy charge per kWh, and often delivery charges too. Dividing the total by the kWh used gives an all-in rate that is good enough here.',
        },
      },
      { say: 'You can start the baseline today. Lighting energy is bulbs times watts times hours a day times 365, divided by 1,000 for kilowatt-hours.' },
      {
        solve: {
          title: 'A first baseline',
          prompt: 'A living room has 4 incandescent bulbs of 60 W each, on about 4 hours a day. How many kWh a year do they use?',
          answer: 350.4,
          tolerance: 0.5,
          unit: 'kWh',
          hints: [
            '4 × 60 W = 240 W. Times 4 hours a day is 960 Wh a day.',
            '960 Wh × 365 days ÷ 1,000 = ?',
          ],
          solution: '4 × 60 = 240 W. 240 × 4 h = 960 Wh a day. 960 × 365 = 350,400 Wh, or 350.4 kWh a year. At $0.17 a kWh that is about $60.',
          after: 'Do this for every room and you have your baseline: the number every improvement is measured against.',
        },
      },
      { say: 'Set your four sessions now: plan today, collect and calculate next, then check and improve, then finish and show. Put dates on each.' },
      { say: 'Write the plan down in a short paragraph. It is your promise to yourself, and later the first lines of your report.' },
      {
        code: {
          title: 'Your project plan',
          kind: 'write',
          prompt: 'Write your project plan in 50 to 140 words: the home and the room you will study, the question you will answer, the data you will collect, and one safety limit you will keep.',
          starter: 'I will look at my electricity.',
          tests: [
            { name: '50 to 140 words', words: [50, 140] },
            { name: 'States a question', uses: '\\?' },
            { name: 'Mentions the panel', uses: 'panel', flags: 'i' },
            { name: 'Mentions light readings', uses: 'lux|footcandle|\\bfc\\b|light meter', flags: 'i' },
            { name: 'Names a safety limit', uses: 'cover|licensed electrician|touch no|never', flags: 'i' },
          ],
          hints: [
            'Begin with the home and the room: “I will study my apartment, and my bedroom desk in detail.”',
            'Write the question with a question mark, then list the data: the panel, the bulbs, the light readings, the bill.',
            'End with one limit, such as never removing the panel cover.',
          ],
          solution: 'I will study the two-bedroom apartment I rent, and my bedroom desk in detail. My question: does my desk get the 30 to 50 footcandles it needs, and which change would cut my lighting bill most for the least money? I will copy the panel’s breaker labels and main size, read the big appliances’ nameplates, list every bulb with its watts and hours, take light readings on a grid at my desk with a phone app in lux, and find my rate on the power bill. I will open only the panel door, never the cover, and leave anything else to a licensed electrician.',
          review: 'The professor looks for a clear scope, a real question, a complete data list and a stated safety limit.',
          after: 'A plan with a question, a data list and a limit. Next time, you collect.',
        },
      },
      { note: { prompt: 'Write your four session dates, and the one thing you are least sure how to collect.', example: 'Plan Monday, collect Wednesday, check Saturday, finish next Monday. Unsure: my water heater’s nameplate is hard to reach.' } },
      { pause: PAUSE },
      { say: 'Next time we collect and calculate, and practice a light-reading grid at the table first.' },
    ],
    recap: [
      'The project: a power and light study of your own home, in a short report with a one-line, a load calc, a lighting check and improvements.',
      'Safety limits come first: read and measure only, the panel door and never its cover, and an electrician for anything else.',
      'A good project answers a question, and collects a planned list of data.',
      'Lighting energy = bulbs × watts × hours a day × 365 ÷ 1,000 kWh.',
    ],
    words: [
      { term: 'scope', means: 'what a project covers, and what it leaves out' },
      { term: 'baseline', means: 'the measured starting point that improvements are compared with' },
      { term: 'energy audit', means: 'a study of how a building uses energy and how it could use less' },
      { term: 'deliverable', means: 'the thing a project hands over at its end, such as a report' },
    ],
    homework: {
      deed: 'Write your project plan and start the bulb inventory',
      how: '1. Write your plan: the home, the study room, your question, the data list and your safety limits. 2. Set dates for the next three sessions. 3. Start a spreadsheet with tabs: Panel, Load calc, Bulbs, Light readings, Savings. 4. Fill the Bulbs tab for at least two rooms: count, watts, lumens if shown, hours a day. 5. Work out the yearly kWh for those rooms. Read the bulbs with them switched off and cool.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'ae302-14',
    title: 'Your project: collect the data and run the numbers',
    minutes: 14,
    goals: [
      'Take light readings on a grid and find the average and the uniformity',
      'Build the panel schedule, one-line and load calculation from what you read',
      'Keep a data log good enough for someone else to check',
    ],
    steps: [
      {
        say: 'Today you collect and calculate. The work is careful rather than hard, and the order you do it in saves time.',
        board: {
          title: 'AE 302 · Your Project: do it',
          lines: [
            'The order of the work',
            'A light-reading grid, practiced first',
            'Average and uniformity',
            'The energy table and the load calculation',
          ],
        },
      },
      {
        say: 'Work from the panel outward, as an engineer would on a real building.',
        board: {
          title: 'The order of the work',
          lines: [
            '1. Panel schedule (from lesson 9’s homework)',
            '2. One-line: utility, meter, main, circuits',
            '3. Load calculation (lesson 5’s steps)',
            '4. Bulb inventory and energy table',
            '5. Light grid in your study room',
          ],
        },
      },
      { say: 'Light readings first need practice. A phone app is rough, but used the same way each time it tells you a lot. Come to the table.' },
      {
        lab: {
          title: 'A light-reading grid',
          at: 0,
          intro: 'At the demonstration table, tape marks a grid under the ceiling panel. You have a phone with a light app and Pilar’s calibrated meter.',
          steps: [
            {
              do: 'Read the nine grid points with the phone',
              see: 'Nine marks, two feet apart, at desk height. The phone’s sensor faces up, your hand and shadow kept well clear. The readings run from about 300 to 480 lux.',
            },
            {
              do: 'Read the center with the calibrated meter',
              see: 'The phone said 380 lux at the center; the meter says 410. The phone reads about 7% low, and about the same at every point.',
            },
            {
              do: 'Decide what the phone can tell you',
              ask: 'The phone reads about 7% low everywhere. What can you still trust from it?',
              replies: ['Which spots are brighter or dimmer, and roughly how bright', 'The exact lux at each point', 'Nothing: throw the readings out'],
              right: 0,
              why: 'A steady error still shows the pattern and the rough level. Say in your report that it was a phone app, so readers know the limits.',
            },
            {
              do: 'Raise the sun lamp, then read again',
              see: 'Every point jumps, the window side most. Daylight swamps the electric light. Pilar says to measure the electric light alone after dark.',
            },
          ],
          record: 'Write how you will take your own readings: the height, the time of day, the phone’s position.',
          after: 'Same height, same time, same app, every point. That is what makes a rough tool give useful numbers.',
        },
      },
      { say: 'Your phone gives lux. Divide by 10.76 for footcandles; let the spreadsheet do it in a column beside your readings.' },
      {
        say: 'Here is a sample grid from a student’s desk, already in footcandles. Work its two numbers with me.',
        board: {
          title: 'A sample desk grid, in fc',
          lines: [
            '32   41   35',
            '28   45   38',
            '30   36   33',
            'Average = sum ÷ 9 · Uniformity = average ÷ minimum',
          ],
        },
      },
      {
        solve: {
          title: 'The grid’s average',
          prompt: 'The nine readings are 32, 41, 35, 28, 45, 38, 30, 36 and 33 fc. What is the average, in footcandles?',
          answer: 35.33,
          tolerance: 0.05,
          unit: 'fc',
          hints: [
            'Add all nine. The sum is 318.',
            '318 ÷ 9 = ?',
          ],
          solution: 'Sum = 32 + 41 + 35 + 28 + 45 + 38 + 30 + 36 + 33 = 318. Average = 318 ÷ 9 = 35.3 fc, inside the 30–50 target for a desk.',
        },
      },
      {
        solve: {
          title: 'The grid’s uniformity',
          prompt: 'The same grid has an average of 35.33 fc and a lowest reading of 28 fc. What is the average-to-minimum ratio?',
          answer: 1.26,
          tolerance: 0.02,
          unit: 'to 1',
          hints: [
            'Divide the average by the lowest reading.',
            '35.33 ÷ 28 = ?',
          ],
          solution: '35.33 ÷ 28 = 1.26, so about 1.3 to 1. The light is quite even across this desk; a ratio near 1 is most even.',
          after: 'Even and on target. Your own desk may not be, and that is what the study is for.',
        },
      },
      { say: 'Uniformity tells you whether the light is even. A ratio near one is even; a large ratio means a bright spot and dim corners.' },
      {
        check: {
          ask: 'You want to measure your desk’s electric light alone. When should you take the readings?',
          replies: ['At noon, with the blinds open', 'After dark, with the room’s lights on as you use them', 'At dawn, with the lights off', 'Any time; daylight makes no difference'],
          right: 1,
          why: 'Daylight swamps electric light and changes by the minute. After dark you measure what the lights alone give. A daytime set can be added to show daylight’s share.',
        },
      },
      {
        say: 'Then the energy table, one row a bulb or fixture. The spreadsheet multiplies across and totals down.',
        board: {
          title: 'The lighting energy table',
          lines: [
            'Room · bulbs · watts · hours/day · type',
            'kWh/yr = bulbs × watts × hours × 365 ÷ 1,000',
            'Cost/yr = kWh × your rate',
            'Total at the foot: your lighting baseline',
          ],
        },
      },
      { say: 'Copy your load calculation steps from lesson five into their own tab, each line labeled, so a reader can follow every number.' },
      {
        check: {
          ask: 'Your load calculation comes to 312 A on a house with a 100 A main. What should you do first?',
          replies: ['Report that the house is badly overloaded', 'Check your work: likely divided by 120 or added heat and AC', 'Call the utility', 'Round it down to 100 A'],
          right: 1,
          why: 'A result three times the main breaker is a red flag for a slip, not a finding. Check the usual errors from lesson 5 before you write anything.',
        },
      },
      { say: 'Keep a data log: the date, the time, what you measured, how, and a photo where it helps. Good logs are what make a study believable.' },
      { say: 'If a number surprises you, measure it again before you believe it. One reading is a guess; two that agree are data.' },
      { say: 'Draw the one-line by hand or in any drawing tool: utility, meter, main breaker, then each branch circuit with its breaker and what it serves.' },
      { note: { prompt: 'Write your own grid’s average and uniformity, or, if you have not measured yet, the exact time and height you will measure at.', example: 'Average 22 fc, minimum 12 fc, ratio 1.8: too dim, and darkest at the left corner.' } },
      { pause: PAUSE },
      { say: 'Next time, the most useful lesson of the four: checking your numbers, and turning them into improvements worth doing.' },
    ],
    recap: [
      'Work from the panel outward: schedule, one-line, load calc, bulb table, light grid.',
      'Read light at desk height on a grid, after dark, the same way each time; divide lux by 10.76 for fc.',
      'Average = sum ÷ points; uniformity = average ÷ minimum, nearer 1 is more even.',
      'Log the date, method and photos so someone else can check your numbers.',
    ],
    words: [
      { term: 'measurement grid', means: 'evenly spaced points where light is read, to find its average and evenness' },
      { term: 'uniformity', means: 'how even light is over an area, often the average divided by the lowest reading' },
      { term: 'calibrated meter', means: 'a meter checked against a known standard, so its readings can be trusted' },
      { term: 'data log', means: 'a dated record of every measurement, how it was taken and by whom' },
    ],
    homework: {
      deed: 'Collect your data: panel, one-line, load calc, bulbs and light grid',
      how: '1. Finish the panel schedule (panel door only, never the cover) and draw the one-line. 2. Fill in the load calculation tab, line by line. 3. Finish the bulb table for every room, read with the bulbs off and cool. 4. After dark, take nine light readings on a grid at your study desk with a phone app, at desk height, and convert them to footcandles. 5. Work out the average, the minimum and the ratio. Keep a dated log and photos.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'ae302-15',
    title: 'Your project: check the numbers and plan improvements',
    minutes: 14,
    goals: [
      'Check your study’s numbers the way a reviewer would',
      'Compare your findings with the targets and spot real problems',
      'Rank improvements by payback, and mark what needs an electrician',
    ],
    steps: [
      {
        say: 'Today is the step most people skip: checking. A study with one wrong number loses the reader’s trust in all the others.',
        board: {
          title: 'AE 302 · Your Project: check and improve',
          lines: [
            'Check every number, as a reviewer would',
            'Compare findings with the targets',
            'Turn findings into improvements',
            'Rank them by payback',
          ],
        },
      },
      { say: 'Go through your spreadsheet with a pencil and this list. It is the same list a senior engineer uses on a junior’s work.' },
      {
        say: 'Five checks catch nearly every slip in a study like yours.',
        board: {
          title: 'The reviewer’s checklist',
          lines: [
            'Sane? A house is usually 100–200 A',
            'Each big appliance in the load calc once',
            'Units: W or kW, lux or fc, never mixed',
            'Hours a day are honest, not hopeful',
            'Each circuit’s load under 80% of its breaker',
          ],
        },
      },
      { say: 'The last check finds real problems. A student found this on her own kitchen counter: a microwave, a toaster and a coffee maker on one 20 amp breaker.' },
      {
        solve: {
          title: 'One kitchen circuit',
          prompt: 'On one 120 V, 20 A kitchen circuit: a 1,200 W microwave, a 900 W toaster and a 1,000 W coffee maker. If all three run at once, how many amps does the circuit carry?',
          answer: 25.8,
          tolerance: 0.1,
          unit: 'amps',
          hints: [
            'Add the watts: 1,200 + 900 + 1,000.',
            '3,100 W ÷ 120 V = ?',
          ],
          solution: '1,200 + 900 + 1,000 = 3,100 W. 3,100 ÷ 120 = 25.8 A, over the 20 A breaker. Run together, the breaker trips, as it should.',
          after: 'The breaker is doing its job. The finding is about habits, or a new circuit, not the breaker.',
        },
      },
      {
        check: {
          ask: 'Your study finds the kitchen circuit trips when three appliances run together. What does your report recommend?',
          replies: ['Fit a 30 A breaker so it stops tripping', 'Run them one at a time now; a licensed electrician can add a circuit', 'Tape the breaker on', 'Nothing: tripping is normal'],
          right: 1,
          why: 'The breaker protects the 12 AWG wire; a bigger one would let it overheat. Spread the load now, and leave a new circuit to a licensed electrician.',
        },
      },
      {
        say: 'Now compare with the targets. Each finding is a number beside a target, and a word: fine, low, or high.',
        board: {
          title: 'Findings against targets',
          lines: [
            'Desk: 30–50 fc · hallway: 5–10 fc',
            'Uniformity: nearer 1 is more even',
            'Circuits: under 80% for loads that run long',
            'Service: calculated amps under the main',
          ],
        },
      },
      { say: 'If the desk is dim, the cheapest fix is usually a task lamp aimed at the work, not more ceiling light. Light where you need it, not everywhere.' },
      { say: 'Write each improvement the same way: what, what it costs, what it saves a year, the payback, and who does it: you, or a licensed electrician.' },
      {
        solve: {
          title: 'A bulb swap’s savings',
          prompt: 'Six 60 W incandescent bulbs are replaced with 9 W LEDs giving the same light. They are on 4 hours a day, and power costs $0.17 per kWh. How many dollars a year are saved?',
          answer: 75.95,
          tolerance: 0.5,
          unit: 'dollars',
          hints: [
            'Saved: 6 × (60 − 9) = 306 W. Times 4 hours × 365 days ÷ 1,000 for kWh.',
            '306 × 4 × 365 ÷ 1,000 = 446.8 kWh. Times $0.17.',
          ],
          solution: '6 × 51 = 306 W saved. 306 × 4 × 365 ÷ 1,000 = 446.8 kWh a year. × $0.17 = $75.95 a year. Six bulbs at about $3 each pay back in about three months.',
          after: 'Three months of payback is as good as improvements get. It goes at the top of the list.',
        },
      },
      {
        say: 'Then rank them, best payback first. Here is the top of one student’s list.',
        board: {
          title: 'Improvements, ranked',
          lines: [
            '1. Six LED bulbs · $18 · $76/yr · 3 months · me',
            '2. Desk task lamp · $25 · better light · me',
            '3. Plug-in timer on the porch light · $10 · me',
            '4. Kitchen counter circuit · electrician’s quote',
          ],
        },
      },
      {
        check: {
          ask: 'Which improvement goes first on a list ranked by payback?',
          replies: ['A $4,000 service upgrade', 'A $300 smart thermostat saving $30 a year', 'A $18 set of LED bulbs saving $76 a year', 'A $50 smart plug saving $5 a year'],
          right: 2,
          why: '$18 ÷ $76 a year is about 3 months. The thermostat is 10 years, the plug 10 years. Changes for safety, not money, get their own line.',
        },
      },
      { say: 'Habits count too, and cost nothing: lights off in empty rooms, the porch light on a timer. List them, but measure what they save honestly.' },
      { say: 'Safety findings are not ranked by payback. A warm outlet or a cracked cover goes at the top in its own section: call an electrician.' },
      { say: 'Last, ask someone to read it: a housemate, a family member, a classmate. If they cannot follow a number, a client could not either.' },
      {
        explain: {
          ask: 'In your own words: why check a study before you write up its improvements?',
          look: ['mistake', 'trust', 'number', 'sane', 'check', 'reader'],
          model: 'Improvements are built on the numbers, so a wrong number gives a wrong recommendation. A reader who finds one slip stops trusting the rest. Checking that results are sane, units match and nothing is counted twice protects both the advice and my credibility.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time, the last lesson of the class: finishing the report, showing it, and naming it in a résumé and an interview.' },
    ],
    recap: [
      'Check like a reviewer: sane results, each appliance once, units unmixed, honest hours, circuits under 80%.',
      'Compare each finding with its target. A dim desk is often best fixed with a task lamp.',
      'Write improvements as what, cost, yearly savings, payback and who does it; rank by payback.',
      'Safety findings get their own section and go to a licensed electrician.',
    ],
    words: [
      { term: 'peer review', means: 'having someone else check your work before it goes out' },
      { term: 'task lighting', means: 'light aimed at the work itself, such as a desk lamp' },
      { term: 'finding', means: 'a measured fact compared with a target, stated plainly' },
      { term: 'recommendation', means: 'an action proposed because of a finding, with its cost and benefit' },
    ],
    homework: {
      deed: 'Check your study and write a ranked list of improvements',
      how: '1. Go through your spreadsheet with the reviewer’s checklist and fix what you find. 2. Write each finding against its target. 3. Find any circuit where things that run together could top 80% of the breaker; recommend spreading the load or an electrician. 4. List at least three improvements with cost, yearly savings, payback and who does it, and rank them. 5. Ask one person to read it and note their questions. Do only the changes that need no tools or wiring, if you do any.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'ae302-16',
    title: 'Your project: finish, show it and what comes next',
    minutes: 14,
    goals: [
      'Write the study as a report that leads with its answer',
      'Name the project on a résumé, in a portfolio and in an interview',
      'Choose a next step: a certification, a tool or a job to aim for',
    ],
    steps: [
      {
        say: 'The last lesson. You have the numbers, checked. Today they become a report you can hand to someone, and a story you can tell.',
        board: {
          title: 'AE 302 · Your Project: finish and show it',
          lines: [
            'The report, answer first',
            'A summary in three sentences',
            'A résumé line and an interview story',
            'Where this class can take you',
          ],
        },
      },
      {
        say: 'A professional study has a standard shape. Readers know where to look, so use it.',
        board: {
          title: 'The report',
          lines: [
            'Summary: the answer, the top numbers, the top advice',
            'What was studied, and how it was measured',
            'Findings, each against its target',
            'Recommendations, ranked, with payback',
            'Limits and assumptions · appendix: data',
          ],
        },
      },
      { say: 'The summary is the most read part of any report, and often the only part. Three or four sentences: what you found, and what to do.' },
      {
        code: {
          title: 'The summary of your study',
          kind: 'write',
          prompt: 'Write the summary of your home study in 50 to 120 words. Give at least three numbers (such as amps, footcandles, kWh or dollars), recommend the top improvement, and state its payback.',
          starter: 'This report is about my house and its electricity.',
          tests: [
            { name: '50 to 120 words', words: [50, 120] },
            { name: 'At least three numbers', count: '\\d[\\d,.]*', min: 3 },
            { name: 'Makes a recommendation', uses: 'recommend', flags: 'i' },
            { name: 'Mentions light levels', uses: 'footcandle|\\bfc\\b|lux', flags: 'i' },
            { name: 'States a payback', uses: 'payback|pays (for itself|back)', flags: 'i' },
          ],
          hints: [
            'Open with the answer to your question, with a number: “My desk gets 22 fc, below the 30–50 fc target.”',
            'Add one line on power: the calculated load in amps against the main breaker.',
            'End with your top recommendation, its cost, its savings and its payback.',
          ],
          solution: 'My desk gets an average of 22 footcandles, below the 30 to 50 fc target for reading, while the apartment’s calculated load of 96 A sits well within its 125 A service. Lighting uses about 620 kWh a year, or $105 at my rate. I recommend replacing the six remaining incandescent bulbs with LEDs and adding a desk lamp: together they cost about $45, save about $76 a year, and have a payback of about seven months. One kitchen circuit can trip when three appliances run together; that needs a licensed electrician’s look.',
          review: 'The professor looks for the answer first, real numbers, one clear recommendation with its payback, and any safety finding named.',
          after: 'Numbers, a recommendation and a payback in under a hundred and twenty words. That is a summary a client reads.',
        },
      },
      {
        say: 'To show it, make a portfolio page: one image of the one-line, one of the light grid, a before-and-after table, and the summary.',
        board: {
          title: 'The portfolio page',
          lines: [
            'Title: Power and light study, my home',
            'The one-line diagram, drawn neatly',
            'The light grid, shaded dim to bright',
            'Before and after: kWh, dollars, footcandles',
            'The summary paragraph',
          ],
        },
      },
      {
        solve: {
          title: 'The headline number',
          prompt: 'A study finds the home’s lighting uses 900 kWh a year now, and 300 kWh a year after the recommended changes. By what percent would lighting energy fall?',
          answer: 66.7,
          tolerance: 0.2,
          unit: 'percent',
          hints: [
            'The drop is 900 − 300 = 600 kWh.',
            '600 ÷ 900 = ? Then make it a percent.',
          ],
          solution: 'Drop = 900 − 300 = 600 kWh. 600 ÷ 900 = 0.667, a 66.7% cut in lighting energy. Round it to “about two-thirds” in prose.',
          after: 'A headline number with its base beside it: “from 900 to 300 kWh a year”. Readers trust both together.',
        },
      },
      {
        say: 'On a résumé, a project line says what you did, the methods by name, and the result as a number.',
        board: {
          title: 'A résumé line',
          lines: [
            'Conducted a power and lighting study of a home:',
            'load calculation, panel schedule, lumen-method',
            'check and a light-level survey; proposed changes',
            'cutting lighting energy 67%, payback 7 months',
          ],
        },
      },
      {
        check: {
          ask: 'Which résumé line is strongest?',
          replies: ['Interested in electrical engineering', 'Did a project about electricity at home', 'Responsible for lighting', 'Surveyed a home’s lighting and cut its lighting energy 67%, payback 7 months'],
          right: 3,
          why: 'It names what was done and the result as a number. The others name an interest or a duty but no work and no outcome.',
        },
      },
      { say: 'Put the portfolio page where people look: a PDF in your files, a page on a personal site, or a post on a professional network.' },
      { say: 'In an interview, tell it as a story: the situation, the task, what you did, and the result. Keep it to about a minute, and end on the number.' },
      { say: 'Be honest about the limits: a phone light meter, a simplified load calculation, no wiring touched. Interviewers trust a candidate who knows them.' },
      {
        say: 'Where this class can lead. In the U.S., engineers take the FE exam after a degree, work under a licensed engineer, then take the PE.',
        board: {
          title: 'Next steps',
          lines: [
            'FE exam (NCEES) → engineer in training',
            'PE: Electrical and Computer: Power, or',
            '   Architectural Engineering',
            'Lighting: NCQLP Lighting Certified (LC)',
            'Solar: NABCEP certifications · tools: Revit, DIALux',
          ],
        },
      },
      {
        check: {
          ask: 'You want to work as a lighting designer and show it with a credential. Which one is made for lighting?',
          replies: ['NCQLP Lighting Certified (LC)', 'A commercial driver’s license', 'The NABCEP PV certification', 'A real estate license'],
          right: 0,
          why: 'The NCQLP’s LC credential is for lighting practice. NABCEP covers solar, and the others are unrelated fields.',
        },
      },
      { say: 'The jobs that use these skills: electrical designer, lighting designer, energy auditor, commissioning agent, solar designer, and electrical engineer.' },
      { say: 'And you leave able to read any building: from the transformer at the street to the light on the desk, and the numbers that join them.' },
      { note: { prompt: 'Write your interview story of this project in four lines: situation, task, what you did, result.', example: 'My desk felt dim. I set out to measure it and my home’s power. I did a load calc and a light grid. Lighting energy could fall 67% for $45.' } },
      { pause: PAUSE },
      { say: 'That is AE 302. Thank you for your work. Next time you walk into a room, you will look up at the ceiling first. Good luck on the final test.' },
    ],
    recap: [
      'A report leads with a summary: the answer, the key numbers and the top recommendation.',
      'Show it on a portfolio page: the one-line, the light grid, before and after, and the summary.',
      'A résumé line names the methods and the result as a number; an interview story ends on that number.',
      'Next: the FE exam, then a PE; NCQLP LC for lighting; NABCEP for solar.',
    ],
    words: [
      { term: 'executive summary', means: 'the short opening of a report that gives its answer and key numbers' },
      { term: 'portfolio', means: 'a collection of your work shown to employers or clients' },
      { term: 'FE exam', means: 'Fundamentals of Engineering: the first U.S. engineering licensing exam, from NCEES' },
      { term: 'PE', means: 'Professional Engineer: the U.S. license to seal engineering drawings' },
      { term: 'NCQLP LC', means: 'the Lighting Certified credential from the National Council on Qualifications for the Lighting Professions' },
    ],
    homework: {
      deed: 'Finish your study report and portfolio page, and write your résumé line',
      how: '1. Assemble the report: summary, what was studied and how, findings against targets, ranked recommendations with payback, limits, and the data in an appendix. 2. Make a one-page portfolio version with the one-line, the light grid and a before-and-after table, and save it as a PDF. 3. Write your résumé line with a number in it. 4. Practice your one-minute interview story aloud once. 5. Share the report with your household; any safety item goes to a licensed electrician.',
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
  {
    ask: 'In a house’s load calculation, the house has 10,000 W of electric heat and a 4,800 W air conditioner. What goes in for the two?',
    replies: ['4,800 W, the smaller', '14,800 W, both added', '7,400 W, their average', '10,000 W, the larger'],
    right: 3,
    why: 'Heating and cooling are noncoincident loads: they never run at full together, so only the larger, 10,000 W, is counted.',
  },
  {
    ask: 'A 3,000 W baseboard heater runs on 240 V and counts as a continuous load. What is the smallest standard breaker for it?',
    replies: ['20 A', '15 A', '12.5 A', '30 A'],
    right: 0,
    why: '3,000 ÷ 240 = 12.5 A. Times 1.25 is 15.6 A, so a 15 A breaker is too small; the next standard size is 20 A.',
  },
  {
    ask: 'A panel has a 225 A bus and a 200 A main breaker. Under the 120% rule, what is the largest solar breaker it can take?',
    replies: ['25 A', '40 A', '70 A', '45 A'],
    right: 2,
    why: '1.2 × 225 = 270 A allowed in all. 270 − 200 for the main leaves 70 A for the solar breaker, placed at the far end of the bus.',
  },
  {
    ask: 'For a lighting layout, the ceiling is 9 ft high and the desks are 2.5 ft high. What mounting height do you compare the spacing with?',
    replies: ['9 ft', '6.5 ft', '11.5 ft', '2.5 ft'],
    right: 1,
    why: 'Mounting height runs from the fixture down to the work plane: 9 − 2.5 = 6.5 ft. Using the full ceiling height lets fixtures be spaced too far apart.',
  },
  {
    ask: 'An 800 ft² office has 12 fixtures at 40 W each. What is its lighting power density?',
    replies: ['0.6 W/ft²', '1.67 W/ft²', '6.7 W/ft²', '0.48 W/ft²'],
    right: 0,
    why: '12 × 40 = 480 W, and 480 ÷ 800 = 0.6 W/ft². The energy code caps this number for each kind of space.',
  },
  {
    ask: 'A balanced three-phase 120/208 V panel totals 72,000 VA. Using I = VA ÷ (1.732 × 208), about what current does it carry?',
    replies: ['About 346 A', 'About 600 A', 'About 200 A', 'About 115 A'],
    right: 2,
    why: '1.732 × 208 = 360. 72,000 ÷ 360 = 200 A. Dividing by 208 alone forgets the three phases sharing the load.',
  },
  {
    ask: 'Before working on a locked-out circuit, an electrician tests a known live source, then the circuit, then the live source again. Why?',
    replies: ['The code asks for three readings of every outlet', 'To find which phase the circuit is on', 'To warm the tester up', 'To prove the tester worked, so the zero reading is real'],
    right: 3,
    why: 'A broken tester reads zero on everything. Live–dead–live proves the tester worked before and after, so the dead reading can be trusted.',
  },
  {
    ask: 'A retrofit saves 40 W on each of 50 fixtures, which run 4,000 hours a year. How much energy does it save a year?',
    replies: ['2,000 kWh', '8,000 kWh', '800 kWh', '80,000 kWh'],
    right: 1,
    why: '40 × 50 = 2,000 W = 2 kW. 2 kW × 4,000 h = 8,000 kWh a year. Multiply by the rate from the bill for the dollars.',
  },
  {
    ask: 'A house has a 100 A, 240 V service and a calculated load of 16,800 VA. What is the largest continuous charging current a charger could be set to?',
    replies: ['30 A', '48 A', '24 A', '20 A'],
    right: 2,
    why: 'Capacity 24,000 − 16,800 = 7,200 VA spare, or 30 A. A charger is continuous, so its current × 1.25 must fit: 30 ÷ 1.25 = 24 A.',
  },
  {
    ask: 'A retrofit takes out a hundred old fluorescent tubes. What should be done with them in the U.S.?',
    replies: ['Recycle them whole as universal waste', 'Break them so they fit in the dumpster', 'Bury them on site', 'Keep them in use in the new LED fixtures'],
    right: 0,
    why: 'Fluorescent tubes contain a little mercury. They are universal waste: kept whole and sent to a recycler, since breaking them releases the mercury.',
  },
];
