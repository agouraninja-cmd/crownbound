// ARCH 301 — Environmental Systems. Professor Meena Seshadri, the Cutaway Room,
// in the Sawtooth Studios. Four lessons and the final test; the shape is
// written at the top of ./index.js.

export const LESSONS = [
  // ───────────────────────── 1 ─────────────────────────
  {
    id: 'arch301-1',
    title: 'Climate and comfort: what the body needs',
    minutes: 13,
    goals: [
      'Name the six factors that decide whether a person is comfortable',
      'Explain why surface temperature matters as much as air temperature',
      'Read heating degree days, and say what each climate asks of a building',
    ],
    steps: [
      {
        say: "Welcome to Environmental Systems. Our goal: keep people comfortable with as little energy as possible. First we need to know what comfort even is.",
        board: {
          title: 'Climate and Comfort',
          lines: [
            'Comfort is a balance of heat made and heat lost',
            'Six factors set it',
            'Each climate asks for a different building',
            'Read the weather before you draw anything',
          ],
        },
      },
      { say: "A resting adult gives off about 100 watts, like an old bright light bulb. To feel comfortable, you must lose that heat at the same pace you make it." },
      {
        say: "Lose it too slowly and you feel hot. Too fast and you feel cold. The body has four ways to shed heat. Copy them down.",
        board: {
          title: 'How the body sheds heat',
          lines: [
            'Radiation: to cooler surfaces (windows, walls, ceilings)',
            'Convection: to moving air passing over the skin',
            'Evaporation: sweat and breath',
            'Conduction: to what you touch. A small share.',
          ],
        },
      },
      {
        say: "Comfort standards, such as ASHRAE 55, boil it down to six factors. Four of them are in the designer's hands.",
        board: {
          title: 'Six comfort factors',
          lines: [
            'Air temperature',
            'Radiant temperature of the surfaces around you',
            'Humidity',
            'Air speed',
            'Clothing and activity: two more, set by the person',
          ],
        },
      },
      { say: "Radiant temperature surprises people. Sit by a cold window in a 70-degree room and you still feel chilly. Your body radiates heat to the cold glass." },
      {
        check: {
          ask: 'A room is held at 72°F, yet a person by the north wall feels cold. The wall surface reads 58°F. What best explains it?',
          replies: ['Humidity is too high', 'The air is moving too fast', 'Heat radiates from the person to the cold wall', 'Clothing is too heavy'],
          right: 2,
          why: 'Comfort follows an average of air and surface temperatures. A 58°F wall pulls heat off the body by radiation, so the person feels colder than 72°F air suggests.',
        },
      },
      {
        say: "Most people are comfortable in a fairly narrow band. These numbers are rough. Clothing and activity move them, and everyone is a bit different.",
        board: {
          title: 'A typical comfort zone',
          lines: [
            'Winter, indoors: about 68 to 75°F',
            'Summer, indoors: about 73 to 80°F',
            'Relative humidity: usually 30 to 60 percent',
            'A fan lets people accept a few degrees warmer',
          ],
        },
      },
      {
        say: "Now the outside. U.S. climate zones run from 1, hot, to 8, subarctic, with letters for moisture. Degree days show how hard a climate works a building.",
        board: {
          title: 'Reading a climate',
          lines: [
            'Zones 1 (hot) to 8 (very cold). A moist, B dry, C marine.',
            'Heating degree days: HDD = 65 − average daily temp',
            'Cooling degree days: CDD = average temp − 65',
            'Average = (high + low) ÷ 2. A day on the wrong side counts 0.',
            'A day averaging 40°F is 25 HDD',
          ],
        },
      },
      { say: "A city with 6,000 heating degree days a year heats far more than one with 1,000. Add up a season's days and you can estimate the heating bill." },
      { say: "Air speed matters too. A gentle breeze feels cooling in summer, but the same breeze in a cold room is a draft, and people dislike drafts." },
      { say: "Humidity matters both ways. Too dry and noses and wood suffer. Too damp and mold grows. Most rooms aim for 30 to 60 percent." },
      {
        say: "Now the payoff. Each climate asks a building for something different. A designer who reads the climate first saves years of energy.",
        board: {
          title: 'What each climate asks',
          lines: [
            'Cold: catch winter sun, insulate, seal, keep it compact',
            'Hot-humid: shade, breeze, light roof, dehumidify',
            'Hot-dry: thermal mass, cool the building at night, shade',
            'Mixed: operable windows and shades for both seasons',
            'Marine: mild, moist, so insulate moderately and ventilate',
          ],
        },
      },
      {
        check: {
          ask: 'A desert town has 100°F days and 65°F nights. Which passive strategy suits it best?',
          replies: ['Thin walls with big west windows', 'Heavy walls that soak up heat, with night ventilation', 'Sealing the house and never opening windows', 'Dark roofs and no shading'],
          right: 1,
          why: 'Massive walls absorb the day’s heat slowly and release it at night. Open windows at night flush it out, so the house starts the next morning cool.',
        },
      },
      { pause: "Any questions? Radiant temperature is the one idea here that most people have never thought about. Ask now." },
      {
        lab: {
          title: 'The cold window and the warm wall',
          at: 1,
          intro: "Come to the wall section. Soren has an infrared thermometer. The room side is at 70°F and the outside is a 30°F test day.",
          steps: [
            {
              do: 'Read the room air temperature',
              see: 'The air in the room reads 70°F on the wall thermometer. Remember that number.',
            },
            {
              do: 'Point the infrared thermometer at the interior wall',
              see: 'It reads about 68°F, a degree or two under the air. Good insulation keeps the inside face of a wall close to the room temperature.',
            },
            {
              do: 'Point it at the single-pane window',
              see: 'The glass reads about 40°F. The room air is 70°F, but the glass surface is 30 degrees colder.',
            },
            {
              do: 'Sit one foot from the glass',
              ask: 'Compared with sitting by the wall, how would you feel?',
              replies: ['The same, because the air is 70°F either way', 'Warmer, because glass is bright', 'Colder, because your body radiates heat to the cold glass'],
              right: 2,
              why: 'You lose heat to the coldest surface you face. The cold glass also chills the air next to it, which drops and flows over your ankles.',
            },
            {
              do: 'Swap in a double-pane window and read it again',
              see: 'The glass now reads in the mid-50s. It is still cooler than the wall, but the chill near it has eased a lot. Better glass means a warmer surface.',
            },
          ],
          record: 'In your own words: why can a 70°F room feel cold?',
          after: 'That is why good windows are about comfort as well as energy. A warm surface lets you set the air cooler and save.',
        },
      },
      {
        solve: {
          title: 'A week of heating degree days',
          prompt: 'A week of daily average temperatures in °F: 45, 40, 35, 38, 42, 50, 30. With a base of 65°F, find the total heating degree days (HDD) for the week.',
          answer: 175,
          unit: 'HDD',
          hints: [
            'Each day is 65 minus the average. The first is 65 − 45 = 20, then 25, then 30.',
            'The days are 20, 25, 30, 27, 23, 15 and 35. Add them.',
          ],
          solution: 'HDD per day: 65−45=20, 65−40=25, 65−35=30, 65−38=27, 65−42=23, 65−50=15, 65−30=35. Sum: 20+25+30+27+23+15+35 = 175 HDD.',
          after: '175 HDD. Utilities and designers compare cities, and years, with that number.',
        },
      },
      {
        note: {
          prompt: 'Describe the climate where you live. Name three things a building there should do well.',
          example: 'Cold winters, hot humid summers. It should keep out drafts, shade the windows from summer sun, and handle moisture in summer.',
        },
      },
      { say: "Next time we go outside and find the sun. Once you can predict where it will be, you can decide where the windows, the shade and the trees should go." },
    ],
    recap: [
      'People make about 100 watts and must shed it. Four ways: radiation, convection, evaporation and conduction.',
      'Comfort depends on air temperature, surface temperature, humidity, air speed, clothing and activity. A cold surface can make warm air feel cold.',
      'Degree days measure climate against 65°F. Cold, hot-humid, hot-dry, mixed and marine climates each ask for something different.',
    ],
    words: [
      { term: 'comfort zone', means: 'the range of conditions where most people feel neither hot nor cold' },
      { term: 'radiant temperature', means: 'the average temperature of the surfaces around you' },
      { term: 'relative humidity', means: 'the moisture in the air, as a percent of the most it could hold at that temperature' },
      { term: 'heating degree days', means: 'a measure of cold: 65°F minus the average daily temperature' },
      { term: 'thermal mass', means: 'heavy material that stores heat and evens out temperature swings' },
      { term: 'climate zone', means: 'a region grouped by temperature and moisture, numbered 1 to 8' },
    ],
    homework: {
      deed: 'Map the comfort in one room with a thermometer',
      how: 'Choose a room with a window. On a day with a clear temperature difference outside, record the air temperature at the center of the room and 1 foot from the window. If you can borrow an infrared thermometer, also read the window glass, an inside wall and the ceiling. Sit near each spot for five minutes and note how you feel. Write what you found in a short paragraph.',
      link: 'https://www.weather.gov/',
    },
  },

  // ───────────────────────── 2 ─────────────────────────
  {
    id: 'arch301-2',
    title: 'Sun and daylight: orientation, shading and windows',
    minutes: 14,
    goals: [
      'Find the sun’s noon height for a latitude and date, and read a sun-path diagram',
      'Size an overhang to shade summer sun but admit winter sun',
      'Place windows for daylight and say how deep it reaches',
    ],
    steps: [
      {
        say: "The sun is the biggest heater and the best lamp a building has. If you know where it is, you can use it when you want it and refuse it when you don't.",
        board: {
          title: 'Sun and Daylight',
          lines: [
            'Where is the sun? Altitude and azimuth',
            'Face glass toward the sun you want',
            'An overhang shades summer but not winter',
            'Daylight reaches 1.5 to 2 times the window head height',
          ],
        },
      },
      {
        say: "Two angles locate the sun. Altitude is how high above the horizon. Azimuth is the compass direction. Here is how high it stands at noon.",
        board: {
          title: 'Noon sun altitude (northern hemisphere)',
          lines: [
            'Altitude = 90° − latitude + declination',
            'Declination: +23.5° on Jun 21, −23.5° on Dec 21',
            'It is 0° near Mar 20 and Sep 22',
            'At 40°N: summer 73.5°, spring and fall 50°, winter 26.5°',
            'At noon the sun is due south (north of the tropics)',
          ],
        },
      },
      {
        say: "A sun-path diagram draws a year of sky on one circle. You stand at the center and read the sun where each curve crosses an hour line.",
        board: {
          title: 'Reading a sun-path diagram',
          lines: [
            'Circles: altitude. The center is straight overhead.',
            'Spokes: compass direction, or azimuth',
            'Each curve is one date. June rides highest, near the center.',
            'Hour lines cross the curves: the sun at each hour',
            'A short, low curve is a winter day',
          ],
        },
      },
      { say: "In summer the sun rises north of east and sets north of west. So early and late sun slips onto east and west walls, low and hard to shade." },
      {
        check: {
          ask: 'At 40°N, which wall gets low winter sun and is also the easiest to shade in summer?',
          replies: ['The north wall', 'The south wall', 'The east wall', 'The west wall'],
          right: 1,
          why: 'At noon in winter the sun is low in the south and shines straight in. In summer it climbs high, so a short horizontal overhang blocks it. The sun sits at the wrong angles for east and west walls.',
        },
      },
      {
        say: "That gives us orientation rules. In the northern hemisphere, make the long side of the building face south, and put the most glass there.",
        board: {
          title: 'Orientation rules (northern hemisphere)',
          lines: [
            'South: winter sun comes in, summer sun is easy to shade',
            'East and west: low sun, hard to shade. Keep glass modest.',
            'North: steady soft light, little heat, no glare',
            'Long side of the building faces south',
            'Trees: a leafy one shades summer, a bare one lets winter in',
          ],
        },
      },
      {
        say: "Now size the shade. At noon on a south wall, an overhang's shadow reaches down its projection times the tangent of the sun's altitude.",
        board: {
          title: 'Sizing an overhang',
          lines: [
            'Shade depth = projection × tan(sun altitude)',
            '2 ft overhang at the top of a south window, 40°N, noon',
            'Winter noon (26.5°): 2 × 0.5 = 1 ft of shade',
            'Summer noon (73.5°): 2 × 3.4 = 6.8 ft of shade',
            'A 5 ft window: mostly sunlit in December, shaded in June',
          ],
        },
      },
      {
        check: {
          ask: 'Why can the overhang that is perfect in June and December still leave the glass too hot in early September?',
          replies: ['The sun in September is the same as in June', 'It is not: September sun is lower, like March, while the weather is still hot', 'Overhangs only work in winter', 'The glass cools down in September'],
          right: 1,
          why: 'Sun height is the same in September as in March, lower than June. The air stays hot after summer, so the overhang shades less when you still want shade. Adjustable shades help.',
        },
      },
      { say: "East and west sun is low, so an overhang barely helps. Use vertical fins, shutters or screens. Outside shade beats blinds: the heat stays out." },
      { say: "Glass has a number for this: the solar heat gain coefficient, SHGC, from 0 to 1. It is the share of the sun's heat let through. Low suits hot places." },
      { say: "A last point on glazing: windows facing the equator can bring in more heat in winter than they lose, if they are good windows. That is free heating." },
      { pause: "Any questions? Sun angles feel odd at first. Draw them on paper if it helps." },
      {
        say: "Now daylight. Windows are not only for view. A well-placed one can light a room all day and cut electric light. A few rules of thumb.",
        board: {
          title: 'Daylighting rules of thumb',
          lines: [
            'Useful light reaches 1.5 to 2 times the window head height',
            'High windows reach deeper than low ones',
            'Clerestories and light shelves push light to the back',
            'Glare: a bright window beside a dark wall hurts the eyes',
            'U.S. code: glass at least 8% of floor area (habitable rooms)',
          ],
        },
      },
      { say: "Glass lets in light and view, but it leaks heat, around R-1 to R-4 against a wall at R-20. So we place it carefully, not everywhere." },
      {
        check: {
          ask: 'A room has windows whose tops are 8 ft above the floor. About how deep does useful daylight reach?',
          replies: ['About 2 ft', 'About 8 ft', 'About 12 to 16 ft', 'About 40 ft'],
          right: 2,
          why: 'Daylight reaches about 1.5 to 2 times the head height. For an 8 ft head, that is 12 to 16 ft. Beyond that the room needs more windows on another side or a lamp.',
        },
      },
      {
        lab: {
          title: 'The heliodon: an overhang through the year',
          at: 0,
          intro: "Come to the demonstration table. This is the heliodon: a lamp that follows the sun's true path, over a model room with a south window and an overhang.",
          steps: [
            {
              do: 'Set the lamp for 40°N, December 21, noon',
              see: 'The lamp sits low in the south. Light slides under the overhang and lands deep on the floor. Only a thin strip at the top of the glass is shaded.',
            },
            {
              do: 'Set it for June 21, noon',
              see: 'The lamp stands high in the south. The overhang shadow covers the whole window. No sun reaches the floor.',
            },
            {
              do: 'Turn the model so its window faces west. Set June 21, 5 PM',
              see: 'The lamp is low in the west and shines straight through the glass. The overhang’s shadow is only a thin band. The room heats up fast.',
            },
            {
              do: 'Decide what shades a west window',
              ask: 'Which choice shades low western sun best?',
              replies: ['A deeper horizontal overhang', 'Vertical fins, shutters or an exterior screen', 'Nothing: west glass is harmless'],
              right: 1,
              why: 'The low sun slips under an overhang. Fins, shutters and screens block it from the side or in front. A leafy tree on the west side also works in summer.',
            },
            {
              do: 'Add vertical fins to the model and run the afternoon again',
              see: 'The fins shade more of the glass as the lamp swings off to the side. Sun straight on still gets through, so shutters or a screen finish the job. Too many fins dim the room.',
            },
          ],
          record: 'In your own words: why does an overhang suit a south window but not a west one?',
          after: 'That is design by the sun. The same lamp, one model, two walls, two answers.',
        },
      },
      {
        solve: {
          title: 'The shortest overhang that shades June',
          prompt: 'A south window is 4 ft tall, with the overhang at its top edge. At noon on June 21 at 40°N the sun is 73.5° high, `tan 73.5° ≈ 3.4`. What projection, in feet, shades the whole window? Use `shade depth = projection × tan(altitude)`.',
          answer: 1.2,
          tolerance: 0.1,
          unit: 'ft',
          hints: [
            'You need shade depth = 4 ft. So 4 = projection × 3.4.',
            'Divide: projection = 4 ÷ 3.4.',
          ],
          solution: 'Shade depth must equal the window height, 4 ft. 4 = projection × 3.4, so projection = 4 ÷ 3.4 = 1.18 ft, about 1.2 ft (14 in). In winter it would shade only about 0.6 ft.',
          after: 'About 14 inches shades the glass in June, and December sun still floods in. That small overhang is why south windows work.',
        },
      },
      {
        explain: {
          ask: 'Explain how one south window with an overhang can be cool in July and warm in January.',
          look: ['sun', 'high', 'low', 'overhang', 'shade', 'summer', 'winter'],
          model: 'The sun stands high in summer, so the overhang shades the whole window. In winter the sun is low and shines in under the overhang, warming the room.',
        },
      },
      { say: "Next time we look at the heat that crosses the building skin when the sun is not there: insulation, R-values and air leaks." },
    ],
    recap: [
      'Noon sun altitude is 90° − latitude + declination (+23.5° June, −23.5° December). A sun-path diagram shows altitude and direction by date and hour.',
      'In the northern hemisphere, glass on the south side takes winter sun and is easy to shade. East and west need fins, shutters or screens.',
      'At noon on a south wall, an overhang shades projection × tan(altitude). Daylight reaches about 1.5 to 2 times the window head height.',
    ],
    words: [
      { term: 'altitude', means: 'the sun’s angle above the horizon' },
      { term: 'azimuth', means: 'the sun’s compass direction' },
      { term: 'declination', means: 'the latitude where the noon sun stands straight overhead that day' },
      { term: 'overhang', means: 'a roof or shade projecting above a window to block high sun' },
      { term: 'SHGC', means: 'solar heat gain coefficient: the fraction of the sun’s heat a window lets in' },
      { term: 'clerestory', means: 'a high window that lights the deep part of a room' },
    ],
    homework: {
      deed: 'Measure the noon sun with a stick and its shadow',
      how: 'On a sunny day near solar noon, stand a 3-foot stick upright on level ground. Measure its shadow length, then compute the sun’s altitude: angle = arctan(stick height ÷ shadow length) on a calculator. Compare it with 90° − your latitude + the day’s declination. Also note which windows of your home get direct sun, and when.',
      link: 'https://www.suncalc.org/',
    },
  },

  // ───────────────────────── 3 ─────────────────────────
  {
    id: 'arch301-3',
    title: 'Heat flow: insulation, R-values and airtightness',
    minutes: 14,
    goals: [
      'Estimate heat loss through a wall or ceiling from its R-value',
      'Explain why framing and gaps make a wall perform worse than its label',
      'Say what a blower door measures and why airtightness matters',
    ],
    steps: [
      {
        say: "Heat always flows from warm to cold, and it never stops trying. Insulation does not make heat; it only slows it. Today we count how much it slows.",
        board: {
          title: 'Heat Flow',
          lines: [
            'Heat flows from warm to cold, always',
            'R-value is resistance. Layers in a row add up.',
            'Heat loss = area × temperature difference ÷ R',
            'Leaks and thermal bridges beat the label',
          ],
        },
      },
      { say: "Heat moves by conduction in solids, convection in moving air and radiation across gaps. Fiberglass works by trapping still air, a poor conductor." },
      {
        say: "The measure of resistance is R. The U.S. unit is °F·ft²·hour per BTU. The inverse is U, which is how easily heat passes.",
        board: {
          title: 'R and U',
          lines: [
            'R: resistance. Higher is better.',
            'U = 1 ÷ R: how readily heat passes',
            'Layers in a row: R-values add',
            'R-13 batt + R-0.5 sheathing + R-0.6 siding...',
            '...add them all, plus the air films on each face',
          ],
        },
      },
      { say: "Per inch: fiberglass batt about R-3 to R-3.8, cellulose about R-3.5, closed-cell spray foam about R-6, rigid foam board about R-4 to R-6, by type." },
      {
        say: "Now put numbers on heat loss. A BTU warms a pound of water by 1°F. One kilowatt-hour is 3,412 BTU. Here is the formula and a worked case.",
        board: {
          title: 'Heat loss, per hour',
          lines: [
            'Q = A × ΔT ÷ R   (BTU per hour)',
            'A in ft², ΔT in °F, R in °F·ft²·h/BTU',
            'Ceiling 1,000 ft², R-38, 70°F inside, 30°F outside',
            'Q = 1,000 × 40 ÷ 38 = 1,053 BTU/hr',
            'Double the R and the loss halves',
          ],
        },
      },
      { say: "Doubling hides a catch. R-19 to R-38 saves half the heat. R-38 to R-76 saves only another quarter of the original. Each step helps less." },
      {
        check: {
          ask: 'An attic has R-19. The owner doubles it to R-38, then later doubles that to R-76. Compared with the first step, the second saves…',
          replies: ['About the same', 'About twice as much', 'About half as much', 'Nothing at all'],
          right: 2,
          why: 'Loss per square foot per degree falls from 1/19 to 1/38 at R-38, a saving of 1/38. Going on to R-76 saves only 1/76 more. Diminishing returns: the first inches matter most.',
        },
      },
      {
        say: "Walls are trickier. A stud conducts about three times as readily as a batt. So heat has two paths: through the insulation or through the studs.",
        board: {
          title: 'Whole-wall R-value, 2x4 wall at R-13',
          lines: [
            'Insulated path: R-15.4 (films, drywall, batt, sheathing, siding)',
            'Stud path: R-6.4 (the same layers, wood in place of batt)',
            'About 25% of the wall is framing',
            'U = 0.75 × (1 ÷ 15.4) + 0.25 × (1 ÷ 6.4) = 0.0877',
            'Whole-wall R = 1 ÷ 0.0877 = R-11.4, not R-13',
          ],
        },
      },
      { say: "That is thermal bridging: an easy path around the insulation. Add R-5 of continuous foam outside the sheathing and the wall climbs to about R-17." },
      {
        check: {
          ask: 'A 2x4 wall tests at R-11 whole-wall. Which change helps the most?',
          replies: ['A layer of continuous rigid insulation outside the sheathing', 'Thicker drywall', 'Darker siding', 'A second coat of paint'],
          right: 0,
          why: 'Continuous insulation covers the studs as well as the cavities, so it fixes the bridging. The other changes add almost no R.',
        },
      },
      {
        say: "Windows are the weak spot. Check the label: it lists the U-factor and the SHGC. Lower U means better insulation.",
        board: {
          title: 'Windows, rough values',
          lines: [
            'Single pane: R-1 (U about 1.0)',
            'Double pane: about R-2 to R-3 (U 0.5 to 0.35)',
            'Double low-e with argon: about R-3 to R-4 (U about 0.3)',
            'Triple pane: about R-4 to R-6',
            'A wall: R-15 to R-20 or more',
          ],
        },
      },
      {
        check: {
          ask: 'A double-pane window at R-2 sits in a wall at R-20. Per square foot, with the same temperature difference, the window loses…',
          replies: ['The same heat', 'Half the heat of the wall', 'Ten times the heat of the wall', 'Twenty times the heat of the wall'],
          right: 2,
          why: 'Loss per square foot is ΔT ÷ R. R-2 is one tenth of R-20, so the loss is ten times larger. Even good windows cost heat, so size and place them with care.',
        },
      },
      {
        say: "Now air. Moving air carries heat and moisture through cracks. In winter warm air leaks out high and cold air is pulled in low: the stack effect.",
        board: {
          title: 'Airtightness',
          lines: [
            'Leaks carry heat and moisture with the air',
            'Blower door: a fan pulls the house to −50 pascals',
            'ACH50: air changes an hour at that pressure',
            'U.S. energy codes: 3 to 5 ACH50 at most, by zone and edition',
            'Passive House (PHI) limit: 0.6 ACH50',
          ],
        },
      },
      { say: "Seal first, then insulate, then ventilate on purpose. A very tight house needs a fan that brings in fresh air, and we will come to that next lesson." },
      { pause: "Any questions? R-value, U-value and thermal bridging are a lot of new words at once. Ask about any of them." },
      {
        lab: {
          title: 'Scanning the wall for heat paths',
          at: 1,
          intro: "Back to the wall section. Soren has the infrared thermometer again. The room is at 70°F and the outside held at 30°F.",
          steps: [
            {
              do: 'Scan across the inside face at mid-height',
              see: 'Between the studs the surface reads about 68°F. Over each stud, every 16 inches, a cooler stripe: about 66°F. The framing shows through the drywall.',
            },
            {
              do: 'Think about why the studs show up',
              ask: 'Why are the stud stripes cooler?',
              replies: ['Wood conducts heat better than the batt, so more leaves there', 'Studs are made of metal', 'The drywall is thinner over studs'],
              right: 0,
              why: 'A 3.5 inch stud is about R-4. The batt is R-13. Heat takes the easier path, so the surface over a stud is cooled by the faster loss.',
            },
            {
              do: 'Crush a batt to half its thickness and stuff it back',
              see: 'The batt looks like it is still there, but its R-value falls to roughly R-7. Insulation resists heat by trapping air, and squeezing it forces the air out.',
            },
            {
              do: 'Run the blower door fan at −50 pascals',
              see: 'Soren’s smoke pencil shows air pulled into the room at the outlet boxes, window edges and the joint at the floor. A probe held in the stream at an outlet reads near 40°F.',
            },
            {
              do: 'Choose the first fix for a drafty old house',
              ask: 'What would you do first?',
              replies: ['Seal the air leaks, then add insulation', 'Add more insulation and leave the leaks', 'Replace the siding'],
              right: 0,
              why: 'Sealing is cheap and stops heat and moisture moving with the air. Insulation works best once the air is not blowing through it.',
            },
          ],
          record: 'In your own words: how can a wall that is labeled R-13 perform at R-11?',
          after: 'The label is the best case. Real walls lose to framing, gaps and leaks. Good detailing saves the label.',
        },
      },
      {
        solve: {
          title: 'Heat lost through a ceiling',
          prompt: 'A ceiling is 1,000 ft² at R-30. The room below is at 70°F and the attic is at 30°F. How many BTU per hour leak through? Use `Q = A × ΔT ÷ R`.',
          answer: 1333,
          tolerance: 7,
          unit: 'BTU/hr',
          hints: [
            'The temperature difference ΔT = 70 − 30 = 40°F.',
            'Q = 1,000 × 40 ÷ 30 = 40,000 ÷ 30.',
          ],
          solution: 'ΔT = 70 − 30 = 40°F. Q = A × ΔT ÷ R = 1,000 × 40 ÷ 30 = 1,333 BTU per hour. In kilowatts: 1,333 ÷ 3,412 = about 0.39 kW.',
          after: 'About 1,333 BTU an hour. Compare it with R-38 earlier: a bit more insulation, a bit less loss.',
        },
      },
      {
        note: {
          prompt: 'In your own words: three ways a wall loses more heat than its R-value label says.',
          example: 'Studs conduct heat. Gaps and squeezed spots in the insulation let heat through. Air leaks carry heat out with the air.',
        },
      },
      { say: "Next we turn to the machines: the heating, cooling, ventilation and lighting a building still needs once the passive ideas are in place." },
    ],
    recap: [
      'R-values add for layers in a row, and Q = A × ΔT ÷ R gives heat loss in BTU per hour. Doubling R halves the loss, but each step helps less.',
      'Framing makes a path around the insulation, so an R-13 wall may perform near R-11. Continuous exterior insulation covers the studs too.',
      'Air leaks carry heat and moisture. A blower door measures them in ACH50. Seal first, insulate, then ventilate on purpose.',
    ],
    words: [
      { term: 'R-value', means: 'resistance to heat flow. Higher is better' },
      { term: 'U-factor', means: 'how readily heat passes: 1 divided by R' },
      { term: 'BTU', means: 'British thermal unit: a unit of heat. 3,412 BTU equal one kilowatt-hour' },
      { term: 'thermal bridge', means: 'a conductive path, like a stud, that bypasses insulation' },
      { term: 'infiltration', means: 'outdoor air leaking in through cracks' },
      { term: 'ACH50', means: 'air changes per hour measured at 50 pascals pressure' },
      { term: 'stack effect', means: 'warm air rising and leaving high while cold air enters low' },
    ],
    homework: {
      deed: 'Hunt drafts at home and estimate one window’s heat loss',
      how: 'On a cool or windy day, hold a lit incense stick or a strip of tissue near outlets on outside walls, window edges, the attic hatch and where the floor meets the wall. Note where the smoke leans. Pick one window, measure its area in square feet, assume R-1 for single pane or R-2 for double, and compute Q = A × ΔT ÷ R for today’s temperature difference.',
      link: 'https://www.energy.gov/energysaver',
    },
  },

  // ───────────────────────── 4 ─────────────────────────
  {
    id: 'arch301-4',
    title: 'Active systems: heating, cooling, air and light',
    minutes: 14,
    goals: [
      'Compare furnaces, boilers and heat pumps on energy used',
      'Compute the fresh air a home needs from the ventilation standard',
      'Estimate the light a room needs and the energy saved by efficient lamps',
    ],
    steps: [
      {
        say: "Passive design comes first. The machines come after, and they should be smaller because of it. Today we compare the machines we still need.",
        board: {
          title: 'Active Systems',
          lines: [
            'First reduce the load, then size the machine',
            'Heat: furnace, boiler or heat pump',
            'Cool, and bring in fresh air on purpose',
            'Light: daylight first, then efficient electric',
          ],
        },
      },
      { say: "Size equipment to the load. AE 301 shows how. A common mistake is oversizing: a too-big air conditioner cools fast, shuts off and leaves the air damp." },
      {
        say: "Heating first. There are three main families, and a fourth that is simple but costly to run. Copy their efficiency numbers.",
        board: {
          title: 'Ways to heat',
          lines: [
            'Gas furnace: burns fuel, heats air. Efficiency 80% to 98% (AFUE)',
            'Boiler: heats water for radiators or floor tubing',
            'Heat pump: moves heat. COP 2 to 4, electric',
            'Electric resistance: 1 kWh of power, 1 kWh of heat. COP 1',
          ],
        },
      },
      { say: "A heat pump is an air conditioner run in reverse. It moves heat from outside air or the ground indoors, about three kWh of heat for each one it uses." },
      {
        say: "COP is its efficiency: heat delivered per energy used. Let's compare two ways to heat a home for a season, using the BTU conversion.",
        board: {
          title: 'Comparing the energy',
          lines: [
            'Season need: 24 million BTU. 1 kWh = 3,412 BTU.',
            'Resistance (COP 1): 24,000,000 ÷ 3,412 = 7,034 kWh',
            'Heat pump (COP 2.5): 7,034 ÷ 2.5 = 2,814 kWh',
            'Less than half the electricity, same warmth',
            'Cost depends on local fuel and power prices',
          ],
        },
      },
      {
        check: {
          ask: 'On a very cold day the outdoor air drops to 5°F. What most likely happens to an air-source heat pump’s COP?',
          replies: ['It rises, since cold air holds more heat', 'It stays exactly the same', 'It falls, since heat must be lifted across a bigger gap', 'It becomes exactly 1 and stays there'],
          right: 2,
          why: 'A heat pump works against the temperature difference between outside and inside. The bigger the gap, the more work per unit of heat. Modern cold-climate units still work well in the cold.',
        },
      },
      { say: "Cooling is the same machine run the other way, rated by SEER (or SEER2): higher is better. Cut the load first: shade, light roofs, fans, night air." },
      {
        say: "Now air. People need fresh air for carbon dioxide, odors and moisture. A tight house won't get it from cracks, so we supply it on purpose.",
        board: {
          title: 'Ventilation for a home (ASHRAE 62.2)',
          lines: [
            'Fresh air (cfm) = 0.03 × floor area (ft²) + 7.5 × (bedrooms + 1)',
            '2,000 ft², 3 bedrooms: 60 + 7.5 × 4 = 90 cfm',
            'cfm is cubic feet of air per minute',
            'Exhaust fan, or a heat-recovery or energy-recovery ventilator',
            'An HRV passes most of the heat from outgoing air to incoming',
          ],
        },
      },
      {
        check: {
          ask: 'By the ASHRAE 62.2 formula, how much fresh air does a 1,500 ft² home with 2 bedrooms need?',
          replies: ['60 cfm', '67.5 cfm', '75 cfm', '90 cfm'],
          right: 1,
          why: '0.03 × 1,500 = 45. Add 7.5 × (2 + 1) = 22.5. The total is 67.5 cfm. Forgetting the +1 on bedrooms gives 60, a common slip.',
        },
      },
      {
        say: "Now light. A lumen is the light a lamp gives off. A footcandle is one lumen landing on one square foot. Targets are rough and depend on the task.",
        board: {
          title: 'Light, in numbers',
          lines: [
            'Lumens: light out. Footcandles: lumens ÷ ft² on a surface',
            'Hall 5 to 10 fc. Living room 10 to 20. Desk or counter 30 to 50.',
            'LED about 80 to 100+ lumens per watt. Old bulbs about 15.',
            '100 ft² room at 20 fc: 2,000 lumens on the surface',
            'Allow about double for losses: about 4,000 lumens in lamps',
          ],
        },
      },
      { say: "An 800-lumen LED bulb uses about 9 watts. The old 60-watt bulb gave the same light, and turned most of its power into heat rather than light." },
      {
        check: {
          ask: 'A 60 W old bulb and a 9 W LED both give 800 lumens. About how many times more light per watt does the LED give?',
          replies: ['About 2 times', 'About 7 times', 'About 20 times', 'The same'],
          right: 1,
          why: 'Old bulb: 800 ÷ 60 = about 13 lumens per watt. LED: 800 ÷ 9 = about 89. 89 ÷ 13 is about 7. Less power also means less heat to remove in summer.',
        },
      },
      { say: "Control the light too. Dimmers, timers and daylight sensors fade electric light when the windows do the work. Passive and active, working together." },
      { say: "One thought on choosing: the best system is one the owner can run and maintain. A simple unit with clean filters beats a fancy one nobody understands." },
      { pause: "Any questions? We covered a lot of systems fast. AE 301 and 302 take each one apart if you want more." },
      {
        lab: {
          title: 'Following the air through the handler',
          at: 2,
          intro: "Come to the mechanical bay. Pilar has the air handler running with its panel open. Follow the air from the room, through the unit and back.",
          steps: [
            {
              do: 'Look at the return duct and the outside-air duct',
              see: 'Most of the air arrives through the large return duct from the rooms. A smaller duct brings outdoor air through a damper. The two streams mix before the filter.',
            },
            {
              do: 'Pull the filter and hold it up to the light',
              see: 'It is a pleated filter, gray with dust. Little light shows through. A clogged filter cuts airflow and makes the fan work harder.',
            },
            {
              do: 'Look at the cold coil and its drain pan',
              ask: 'In cooling, what does the cold coil take out of the air besides heat?',
              replies: ['Oxygen', 'Moisture: water condenses on it and drips to the pan', 'Carbon dioxide'],
              right: 1,
              why: 'Air cooled below its dew point cannot hold all its water, so it condenses on the coil. That is why an air conditioner drips, and why an oversized unit that shuts off too soon dries the air poorly.',
            },
            {
              do: 'Feel the supply air and read its thermometer',
              see: 'Air leaves the supply duct at about 55°F while the room air entering is near 75°F. That 20 degree drop is what cools the rooms.',
            },
            {
              do: 'Close the outside-air damper and watch Pilar’s CO₂ meter',
              ask: 'Over an hour with the room occupied, what happens to the carbon dioxide reading?',
              replies: ['It falls', 'It stays at the outdoor level', 'It climbs as people exhale and no fresh air arrives'],
              right: 2,
              why: 'Outdoor air is about 420 ppm. Breathing adds CO₂ and, without fresh air coming in, the level in an occupied room keeps climbing. Ventilation dilutes it.',
            },
          ],
          record: 'In your own words: why does a very tight building need a ventilation system?',
          after: 'Tight buildings save energy only if the air is supplied on purpose. That is the V in HVAC.',
        },
      },
      {
        solve: {
          title: 'Heat pump energy for a season',
          prompt: 'A house needs 30 million BTU of heat over the winter. A heat pump delivers it at an average COP of 3. How many kWh of electricity does it use? One kWh equals 3,412 BTU.',
          answer: 2931,
          tolerance: 15,
          unit: 'kWh',
          hints: [
            'First convert the BTU to kWh: 30,000,000 ÷ 3,412.',
            'That is about 8,792 kWh of heat. Divide it by the COP of 3.',
          ],
          solution: '30,000,000 BTU ÷ 3,412 = 8,792 kWh of heat. With COP 3, electricity = 8,792 ÷ 3 = about 2,931 kWh. Resistance heat would use all 8,792 kWh.',
          after: 'About 2,931 kWh, a third of what resistance heat would draw. That is why heat pumps are catching on so fast.',
        },
      },
      {
        explain: {
          ask: 'You are advising a small, well-insulated house in a cold climate. Which heating and ventilation would you suggest, and why?',
          look: ['heat pump', 'insulation', 'ventilation', 'tight', 'fresh air', 'efficient'],
          model: 'Good insulation and sealing cut the load, so a cold-climate heat pump can supply it with little electricity. Because the house is tight, add controlled ventilation, ideally heat recovery, to supply fresh air.',
        },
      },
      { say: "That is the whole chain: read the climate, shape the building for the sun, slow the heat, then pick the smallest machine that finishes the job." },
    ],
    recap: [
      'Reduce the load first, then size the equipment. An oversized air conditioner shuts off too soon and leaves the air damp.',
      'A heat pump moves heat: COP 2 to 4 means two to four units of heat per unit of electricity, while resistance heat is COP 1. 1 kWh equals 3,412 BTU.',
      'Tight homes need fresh air by fan: 0.03 × floor area + 7.5 × (bedrooms + 1) cfm. LEDs give five to seven times the light per watt of old bulbs.',
    ],
    words: [
      { term: 'COP', means: 'coefficient of performance: heat delivered per unit of energy used' },
      { term: 'AFUE', means: 'a furnace’s efficiency: the share of fuel energy that becomes heat' },
      { term: 'heat pump', means: 'a machine that moves heat from outside air or ground into the house' },
      { term: 'cfm', means: 'cubic feet per minute, the measure of airflow' },
      { term: 'HRV', means: 'heat-recovery ventilator: swaps heat between outgoing and incoming air' },
      { term: 'footcandle', means: 'one lumen falling on one square foot' },
      { term: 'lumen', means: 'a measure of the light a lamp puts out' },
    ],
    homework: {
      deed: 'Audit the lights and fans in one room',
      how: 'In one room, count every light and write the lumens and watts printed on each bulb or its box. Compute total watts, and the kWh a year if they run 3 hours a day. Find the bathroom fan’s cfm printed on its grille or sticker. Compute the ventilation your home needs with 0.03 × floor area + 7.5 × (bedrooms + 1) and compare.',
      link: 'https://www.energy.gov/energysaver',
    },
  },
  // ───────────────────────── 5 ─────────────────────────
  {
    id: 'arch301-5',
    title: 'Practice: reading a climate for a real site',
    minutes: 13,
    goals: [
      'Turn a table of monthly temperatures into heating and cooling degree days',
      'Use a design temperature to find the peak heat loss of a ceiling',
      'Pick the first moves for a climate from its numbers',
    ],
    steps: [
      {
        say: "Unit one gave you the ideas. Now we practice on real-looking numbers until reading a climate feels routine. We start with a climate table.",
        board: {
          title: 'Practice: Reading a Climate',
          lines: [
            'A worked case, then you do one, then another',
            'Monthly means turn into degree days',
            'Design temperatures size the equipment',
            'The numbers tell you what to do first',
          ],
        },
      },
      { say: "Every site visit starts with a summary like this one. Our practice town sits at about 40°N, with cold winters and warm summers." },
      {
        say: "Here are its monthly mean temperatures. Copy the table. We will use it all lesson.",
        board: {
          title: 'The practice town, monthly mean °F',
          lines: [
            'Jan 28 · Feb 31 · Mar 40 · Apr 51 · May 61 · Jun 70',
            'Jul 75 · Aug 73 · Sep 66 · Oct 54 · Nov 43 · Dec 33',
            'Design temperatures: 12°F heating, 91°F cooling',
            'Indoor targets: 70°F in winter, 75°F in summer',
          ],
        },
      },
      { say: "From a monthly mean you can estimate heating degree days: take 65 minus the mean, and multiply by the number of days in the month." },
      {
        say: "Here is January. Mean 28°F. The day count is 31. Watch the arithmetic, because you will repeat it.",
        board: {
          title: 'Worked case: January',
          lines: [
            'HDD per day ≈ 65 − 28 = 37',
            'January has 31 days',
            'HDD ≈ 37 × 31 = 1,147',
            'A month with a mean above 65°F counts 0 HDD',
          ],
        },
      },
      {
        check: {
          ask: 'Using the table, what are the heating degree days for March? The mean is 40°F and March has 31 days.',
          replies: ['25', '775', '1,240', '2,015'],
          right: 1,
          why: 'Each day is about 65 − 40 = 25 HDD, and 25 × 31 = 775. The answer 25 is only one day. Using 40 × 31 forgets to subtract from 65.',
        },
      },
      { say: "One caution. The monthly shortcut runs low. Cold days and warm days in one month cancel out, but a furnace does not get credit for the warm ones." },
      {
        solve: {
          title: 'Four winter months of HDD',
          prompt: 'Use the practice town’s monthly means, base 65°F: November 43°F (30 days), December 33°F (31 days), January 28°F (31 days), February 31°F (28 days). Find the total HDD.',
          answer: 3751,
          tolerance: 5,
          unit: 'HDD',
          hints: [
            'Do each month as (65 − mean) × days. November is 22 × 30 = 660.',
            'December is 32 × 31 = 992, January 37 × 31 = 1,147, February 34 × 28 = 952. Add all four.',
          ],
          solution: 'Nov: (65−43)×30 = 660. Dec: (65−33)×31 = 992. Jan: (65−28)×31 = 1,147. Feb: (65−31)×28 = 952. Total: 660 + 992 + 1,147 + 952 = 3,751 HDD.',
          after: '3,751 from four months. Add the rest of the year and this town lands near 5,400.',
        },
      },
      { say: "Cooling works the same way, flipped: the mean minus 65, times the days. June is 5 × 30 = 150. July, August and September add up to about 590 more." },
      {
        say: "The whole year, then. Put the two totals side by side. The comparison is the real result.",
        board: {
          title: 'The practice town, the year',
          lines: [
            'Heating: about 5,400 HDD',
            'Cooling: about 740 CDD',
            'Heating wins by about seven to one',
            'Winter sets the priorities here',
          ],
        },
      },
      {
        check: {
          ask: 'The town has about 5,400 HDD and 740 CDD. Which should be the first design priority?',
          replies: ['A larger air conditioner', 'Deep overhangs on every window, west and north included', 'Insulation, airtightness and south glass for winter sun', 'Dark roofs to absorb heat'],
          right: 2,
          why: 'Heating dominates, so cut winter loss and use winter sun. Summer still needs shade on the south and west, but it is the smaller job.',
        },
      },
      {
        say: "Now the second number: the design temperature. The 99 percent heating design temperature is one the town stays above 99 percent of the hours.",
        board: {
          title: 'Design temperature',
          lines: [
            'Heating design: outdoor temp it beats 99% of hours',
            'Cooling design: the heat it stays under 99% of hours',
            'Equipment is sized for these, not for the coldest night',
            'Peak loss: Q = A × (indoor − design) ÷ R',
            'Here: 70 − 12 = 58°F difference',
          ],
        },
      },
      { say: "Why not size for the record low? A system built for a rare night is too big the rest of the year, and an oversized system wastes money and comfort." },
      {
        check: {
          ask: 'Indoor temperature is 70°F and the heating design temperature is 10°F. What temperature difference do you use for the peak loss?',
          replies: ['10°F', '60°F', '70°F', '80°F'],
          right: 1,
          why: 'The difference is indoor minus outdoor: 70 − 10 = 60°F. Using only the outdoor number is a common slip. Using the sum, 80, is another.',
        },
      },
      {
        solve: {
          title: 'The ceiling on the coldest design day',
          prompt: 'The practice town’s ceiling is 1,200 ft² at R-38. Indoors is 70°F and the heating design temperature is 12°F. How many BTU per hour leak through at design conditions? Use `Q = A × ΔT ÷ R`.',
          answer: 1832,
          tolerance: 8,
          unit: 'BTU/hr',
          hints: [
            'The difference is ΔT = 70 − 12 = 58°F.',
            'Q = 1,200 × 58 ÷ 38 = 69,600 ÷ 38.',
          ],
          solution: 'ΔT = 70 − 12 = 58°F. Q = A × ΔT ÷ R = 1,200 × 58 ÷ 38 = 69,600 ÷ 38 = about 1,832 BTU per hour. The furnace must also cover walls, windows and leaks.',
          after: 'About 1,832 BTU an hour through one surface. A designer adds every surface to get the peak load.',
        },
      },
      {
        say: "Two traps to avoid. Never mix °C and °F. And do not compare degree days from different bases: some sources use 60°F or 18°C, not 65°F.",
        board: {
          title: 'Mistakes that spoil a climate read',
          lines: [
            'Mixing °C and °F in one calculation',
            'Comparing degree days that use different base temperatures',
            'Forgetting the days: 37 HDD a day is not 37 for a month',
            'Using the airport’s data for a site in a valley or on a hill',
            'Sizing equipment for the record low instead of design',
          ],
        },
      },
      {
        note: {
          prompt: 'Which one mistake from the board would you be most likely to make? Write how you will catch it.',
          example: 'I would forget to multiply by the days. I will write the day count next to every month before I multiply.',
        },
      },
      { pause: "Any questions? Degree days and design temperatures are used on nearly every energy job. Ask about anything that is still fuzzy." },
      { say: "Your homework is this same work on your own town. Next time the sun comes back, with harder shading cases than the first lesson." },
    ],
    recap: [
      'HDD for a month is about (65 − the mean) × the days, and a month above 65°F counts 0. CDD is the same with the mean above 65°F.',
      'Compare heating and cooling degree days to see which season sets the priorities. A town with 5,400 HDD and 740 CDD is a heating climate.',
      'Size equipment from the design temperature, using the difference between indoor and design. Check units and bases before comparing any two sites.',
    ],
    words: [
      { term: 'monthly mean', means: 'the average temperature of a month, from daily highs and lows' },
      { term: 'cooling degree days', means: 'a measure of heat: the average daily temperature minus 65°F' },
      { term: 'design temperature', means: 'the outdoor temperature a system is sized for, beaten about 99% of the hours' },
      { term: 'peak load', means: 'the most heat a building must supply or remove at design conditions' },
      { term: 'base temperature', means: 'the outdoor temperature at which no heating or cooling is needed, 65°F here' },
    ],
    homework: {
      deed: 'Build a one-page climate sheet for your own town',
      how: '1. Find the monthly average temperatures for your town (the NOAA climate normals, or a weather service page for your nearest airport). 2. For each month compute HDD = (65 − mean) × days, and CDD the same way for months above 65°F. 3. Total the year and write which season is bigger. 4. Write three design priorities that follow, such as insulation first or shade first. Keep the sheet on paper or in a spreadsheet.',
      link: 'https://www.ncei.noaa.gov/',
    },
  },

  // ───────────────────────── 6 ─────────────────────────
  {
    id: 'arch301-6',
    title: 'Practice: shading a window and checking its daylight',
    minutes: 14,
    goals: [
      'Size an overhang that sits above the window, and test it in spring and fall',
      'Avoid the common sun mistakes, such as clock noon and afternoon heat',
      'Check a room’s glass area against the 8 percent rule and weigh the heat cost',
    ],
    steps: [
      {
        say: "In unit one the overhang sat right at the window's top edge. Real overhangs sit higher. Today's cases include that gap, and test more than one date.",
        board: {
          title: 'Practice: Shading a Window',
          lines: [
            'The gap above the window counts',
            'Test June, then the equinox, then December',
            'Solar noon is not clock noon',
            'Glass area has a code floor and a heat cost',
          ],
        },
      },
      { say: "The shadow of an overhang falls straight down the wall. To shade the whole window, the shadow must cover the gap plus the window height." },
      {
        say: "A worked case at 40°N. A 5 ft window, with the overhang 1 ft above its top edge. Use the June noon tangent, 3.4.",
        board: {
          title: 'Worked case: 40°N, June noon',
          lines: [
            'Shadow must reach: gap + window = 1 + 5 = 6 ft',
            'Projection = 6 ÷ 3.4 = 1.8 ft',
            'December noon: 1.8 × 0.5 = 0.9 ft of shadow',
            '0.9 is less than the 1 ft gap: no shade on the glass',
            'Summer glass shaded, winter glass in full sun',
          ],
        },
      },
      { say: "Read the last two lines again. The winter shadow stops above the glass, so December sun floods in. That is the design working as intended." },
      { say: "Now test the in-between sun. In March and September at 40°N, noon altitude is 50°, and the tangent is about 1.2. This overhang will do less." },
      {
        check: {
          ask: 'With the 1.8 ft overhang, 1 ft above a 5 ft window, about how much of the glass is shaded at noon on the equinox? Use tan 50° ≈ 1.2.',
          replies: ['All of it', 'About a quarter', 'About half', 'None of it'],
          right: 1,
          why: 'Shadow depth is 1.8 × 1.2 = 2.2 ft below the overhang. The first foot is empty wall, so about 1.2 ft of the 5 ft window is shaded: about a quarter.',
        },
      },
      { say: "That is the compromise. September is often hot, but the sun is low, as in March. A fixed overhang cannot tell the two months apart." },
      {
        say: "People make a few standard sun mistakes. Learn to see each one on a drawing.",
        board: {
          title: 'Sun mistakes to catch',
          lines: [
            'Using clock noon. Solar noon is when the sun is due south.',
            'Checking only noon. West sun peaks in late afternoon.',
            'Shading June and forgetting September heat',
            'Putting a deep overhang where winter sun is wanted',
            'Using a sun chart for the wrong latitude',
          ],
        },
      },
      { say: "Solar noon is when the sun crosses due south. On a daylight-time clock it often falls well after 12:00, and your place in the time zone shifts it." },
      { say: "Your turn. Same method, a different latitude and a smaller gap. Do the steps on paper before you type the answer." },
      {
        solve: {
          title: 'An overhang for 35°N',
          prompt: 'At 35°N the June noon sun is 78.5° high, `tan 78.5° ≈ 4.9`. A south window is 4 ft tall and the overhang sits 0.5 ft above its top. What projection, in feet, shades the whole window at June noon?',
          answer: 0.9,
          tolerance: 0.05,
          unit: 'ft',
          hints: [
            'The shadow must reach the gap plus the window: 0.5 + 4 = 4.5 ft.',
            'Projection = 4.5 ÷ 4.9.',
          ],
          solution: 'Required shadow = gap + window = 0.5 + 4 = 4.5 ft. Projection = 4.5 ÷ 4.9 = 0.92 ft, about 0.9 ft or 11 in. At December noon, tan 31.5° is 0.61, so the shadow is only 0.56 ft.',
          after: 'About 11 inches. Winter shadow is 0.56 ft: just over the gap, so almost all the glass stays in the sun.',
        },
      },
      {
        say: "Now daylight. Glass lets light in but also heat out, so both numbers matter. The residential code sets a floor on glass for habitable rooms.",
        board: {
          title: 'Glass: the code floor and the cost',
          lines: [
            'U.S. residential code: glass at least 8% of floor area',
            'Light reaches 1.5 to 2 times the window head height',
            'VT: the share of visible light the glass lets through',
            'Glass at R-2 loses ten times the heat of a wall at R-20',
            'Windows on two walls soften glare',
          ],
        },
      },
      {
        check: {
          ask: 'A bedroom is 12 ft by 15 ft. By the 8 percent rule, what is the least window glass area it needs for natural light?',
          replies: ['8.0 ft²', '14.4 ft²', '18.0 ft²', '22.5 ft²'],
          right: 1,
          why: 'Floor area is 12 × 15 = 180 ft². Eight percent of 180 is 0.08 × 180 = 14.4 ft². Check your state’s code for the exact rule and for ventilation openings.',
        },
      },
      { say: "The code sets a floor, not a goal. Many designers go higher for daylight, then control heat and glare with better glass and shades." },
      { say: "Now test your design. The heliodon will run the dates from your problem, and show one thing the numbers cannot: how far the daylight goes." },
      {
        lab: {
          title: 'The heliodon: testing the overhang you sized',
          at: 0,
          intro: "Come to the demonstration table. The model room has a south window and the 35°N overhang from your problem. We test it on three dates.",
          steps: [
            {
              do: 'Set 35°N, June 21, noon',
              see: 'The lamp stands high in the south. The overhang’s shadow drops just to the sill. The whole window is shaded and no sun reaches the floor.',
            },
            {
              do: 'Set 35°N, December 21, noon',
              see: 'The lamp sits low. Sunlight slides under the overhang and lands several feet into the room. Only a sliver at the top of the glass is shaded.',
            },
            {
              do: 'Set 35°N, September 22, noon',
              ask: 'What happens to the window at the equinox?',
              replies: ['It is fully shaded', 'It is mostly in sun, because the sun is much lower than in June', 'It is in the dark'],
              right: 1,
              why: 'At the equinox the noon sun is 55° high at 35°N, lower than in June. The 11 inch overhang casts less than 2 ft of shadow, so most of the glass sees sun.',
            },
            {
              do: 'Add a movable fabric awning and run September again',
              see: 'The awning covers the glass in warm weather and rolls up in cold. Movable shade follows the weather, not the calendar.',
            },
            {
              do: 'Read the light meter at 4, 8 and 16 ft from the window',
              see: 'Light falls steadily with distance. The window head is 8 ft up, so past 12 to 16 ft the room is dim and needs a lamp or glass on another side.',
            },
          ],
          record: 'In your own words: why does a fixed overhang not fit September?',
          after: 'You tested a design on three dates before building. That habit catches expensive mistakes.',
        },
      },
      {
        solve: {
          title: 'The heat cost of the glass',
          prompt: 'The 14.4 ft² window is double-pane at R-2. The wall it replaced was R-20. At a 40°F temperature difference, how many more BTU per hour does the window lose than the same area of wall? Use `Q = A × ΔT ÷ R`.',
          answer: 259,
          tolerance: 3,
          unit: 'BTU/hr',
          hints: [
            'Window: 14.4 × 40 ÷ 2 = 288 BTU/hr.',
            'Wall: 14.4 × 40 ÷ 20 = 28.8 BTU/hr. Subtract.',
          ],
          solution: 'Window: 14.4 × 40 ÷ 2 = 288 BTU/hr. Same area of wall: 14.4 × 40 ÷ 20 = 28.8 BTU/hr. Difference: 288 − 28.8 = 259 BTU/hr, about nine times more.',
          after: 'About 259 BTU an hour for one small window. Glass earns its place with light and view, never with insulation.',
        },
      },
      {
        note: {
          prompt: 'Pick one window in your home. Sketch the sun on it at noon in June and at noon in December and say what you would change.',
          example: 'My south window gets sun all winter, good. In June sun reaches the floor, so I would add an awning or an outdoor shade.',
        },
      },
      { pause: "Any questions? If the tangent is the sticking point, redo the worked case at another latitude. Ask now." },
      { say: "Next we go back into the wall with real layers and a real stud share, and then count the heat that escapes in a whole year." },
    ],
    recap: [
      'An overhang above the window must shade the gap plus the window: projection = (gap + window height) ÷ tan(altitude).',
      'Test a shading design on June, the equinox and December. Use solar noon, not clock noon, and look at afternoon sun on west glass.',
      'Habitable rooms need glass of at least 8 percent of floor area in the U.S. code, but glass loses much more heat than wall, so size it on purpose.',
    ],
    words: [
      { term: 'solar noon', means: 'the moment the sun is highest and due south, not always 12:00 on the clock' },
      { term: 'equinox', means: 'one of two days a year, in March and September, when day and night are equal' },
      { term: 'head', means: 'the top edge of a window or door opening' },
      { term: 'sill', means: 'the bottom edge of a window opening' },
      { term: 'VT', means: 'visible transmittance: the share of visible light a window lets through' },
      { term: 'movable shade', means: 'an awning, shutter or blind that changes with the weather' },
    ],
    homework: {
      deed: 'Test the shading on one real window with a sun chart',
      how: '1. Choose a south-facing window and measure its height and the gap to anything above it that shades it, in feet, from the ground or from inside. Do not climb a ladder or onto a roof. 2. Look up your latitude and the noon sun altitude for June 21, the equinox and December 21 with a sun calculator. 3. Noon altitude is 90° − latitude + 23.4° in June, + 0° at the equinox and − 23.4° in December. Shade depth below the overhang = projection × tan(altitude). Subtract the gap above the window to find how much glass is shaded on each date. 4. Write three lines on whether the shading helps or hurts, and one change you would try.',
      link: 'https://www.suncalc.org/',
    },
  },

  // ───────────────────────── 7 ─────────────────────────
  {
    id: 'arch301-7',
    title: 'Practice: whole-wall R-value and a year’s heat loss',
    minutes: 14,
    goals: [
      'Work out the whole-wall R-value of a wall by averaging U, not R',
      'Show how continuous insulation cuts heat loss',
      'Convert degree days into a year’s heat loss through a surface',
    ],
    steps: [
      {
        say: "Unit one found R-11 inside an R-13 wall. Now we do the same on a bigger wall, and then change an hour's loss into a year's loss.",
        board: {
          title: 'Whole-Wall R and the Year’s Loss',
          lines: [
            'Two paths: through the cavity and through the stud',
            'Average U, never R',
            'Continuous foam covers the studs',
            'Annual loss = A × 24 × HDD ÷ R',
          ],
        },
      },
      { say: "There are four steps, always in the same order. Do them on paper and you will not lose your place." },
      {
        say: "Here are the steps. We will run them on a 2x6 wall with an R-19 batt.",
        board: {
          title: 'Whole-wall R in four steps',
          lines: [
            '1. Add up the layers on each path: cavity path and stud path',
            '2. Turn each into U: U = 1 ÷ R',
            '3. Weight by area: U = share × U1 + share × U2',
            '4. Turn it back: whole-wall R = 1 ÷ U',
          ],
        },
      },
      {
        say: "Here are the layers. The air films on each face are real resistances, so we include them. Wood runs about R-1.25 per inch.",
        board: {
          title: 'The 2x6 wall, layer by layer',
          lines: [
            'Films, drywall, sheathing, siding: 0.68+0.45+0.5+0.6+0.17 = 2.4',
            'Cavity path: R-19 batt + 2.4 = R-21.4',
            'Stud path: 5.5 in × 1.25 = 6.9, + 2.4 = R-9.3',
            'Framing is about 25% of the wall area',
            'Cavity is the other 75%',
          ],
        },
      },
      {
        check: {
          ask: 'A student averages R: 0.75 × 21.4 + 0.25 × 9.3 = 18.4. Why is that answer too high?',
          replies: ['Heat takes the easy path, so the studs count for more than their share', 'The studs have more R than the batt', 'Siding adds no R', 'The films should be left out'],
          right: 0,
          why: 'Heat flows through both paths at once, and the stud path passes more heat per square foot. Averaging U gives the studs the extra weight. Averaging R hides it.',
        },
      },
      {
        solve: {
          title: 'Whole-wall R of the 2x6 wall',
          prompt: 'A wall is 75% cavity path at R-21.4 and 25% stud path at R-9.3. Find the whole-wall R-value by averaging U. Round to one decimal.',
          answer: 16.1,
          tolerance: 0.3,
          unit: 'R',
          hints: [
            'U of the cavity path is 1 ÷ 21.4 = 0.0467. U of the stud path is 1 ÷ 9.3 = 0.1075.',
            'Average: 0.75 × 0.0467 + 0.25 × 0.1075 = 0.0619. Whole-wall R = 1 ÷ 0.0619.',
          ],
          solution: 'U = 0.75 × (1 ÷ 21.4) + 0.25 × (1 ÷ 9.3) = 0.03505 + 0.02688 = 0.06193. R = 1 ÷ 0.06193 = 16.1. The batt is labeled R-19 and the wall performs at R-16.',
          after: 'R-16 from an R-19 batt. Real walls perform below their label, which is why we calculate.',
        },
      },
      { say: "Draw the wall in section and write each path's layers beside it. Most wrong answers come from a layer left out, not from the arithmetic." },
      { say: "Now improve it. Put R-5 of continuous foam over the sheathing. The foam covers studs and cavity alike, so both paths gain 5." },
      {
        say: "Run the same four steps with the new numbers and compare. This is how designers justify an extra layer.",
        board: {
          title: 'Adding R-5 of continuous foam',
          lines: [
            'Cavity path: 21.4 + 5 = R-26.4',
            'Stud path: 9.3 + 5 = R-14.3',
            'U = 0.75 ÷ 26.4 + 0.25 ÷ 14.3 = 0.0459',
            'Whole-wall R = 1 ÷ 0.0459 = R-21.8',
            'Loss falls by 1 − 16.1 ÷ 21.8 = about 26%',
          ],
        },
      },
      {
        check: {
          ask: 'A wall improves from whole-wall R-16 to R-22. About how much does its heat loss fall?',
          replies: ['6 percent', 'About 27 percent', 'About 50 percent', 'About 75 percent'],
          right: 1,
          why: 'Loss is proportional to 1 ÷ R. It falls from 1/16 to 1/22. That is 1 − 16 ÷ 22 = 0.27, or 27 percent. R rises by 6, but the loss does not fall by 6 ÷ 16.',
        },
      },
      { say: "Now from an hour to a year. A degree day is one degree of difference held for a full day, which is 24 hours. So we multiply by 24." },
      {
        say: "Annual heat loss through one surface is its area times 24 times the heating degree days, divided by R. Copy the worked case.",
        board: {
          title: 'The year’s loss through a surface',
          lines: [
            'Annual BTU = A × 24 × HDD ÷ R',
            'Wall: 1,200 ft², R-16, 5,400 HDD',
            '24 × 5,400 × 1,200 ÷ 16 = 9,720,000 BTU',
            '÷ 3,412 = about 2,849 kWh of heat',
            'Ignores sun and heat from people and appliances',
          ],
        },
      },
      { say: "Keep the units in your work. Square feet, degrees, hours and BTU: if they do not cancel to BTU, something is missing." },
      { say: "That is heat lost, not fuel bought. To find the fuel, divide by the system's efficiency: 0.9 for a furnace, or the COP for a heat pump." },
      {
        solve: {
          title: 'A year of loss through a wall',
          prompt: 'A wall is 900 ft² at R-16 and the town has 4,500 heating degree days. How many BTU does it lose in a year? Use `Annual BTU = A × 24 × HDD ÷ R`.',
          answer: 6075000,
          tolerance: 5000,
          unit: 'BTU',
          hints: [
            '24 × 4,500 = 108,000 degree-hours.',
            '108,000 × 900 = 97,200,000. Divide by 16.',
          ],
          solution: 'Annual BTU = 900 × 24 × 4,500 ÷ 16 = 97,200,000 ÷ 16 = 6,075,000 BTU. That is about 1,780 kWh of heat to replace each year.',
          after: 'Six million BTU, about 1,780 kWh. Now you can price a wall.',
        },
      },
      { say: "One more bad habit to avoid: adding R per inch to a thickness you guessed. Measure the real thickness, and take the manufacturer's R per inch." },
      {
        lab: {
          title: 'Temperatures through the layers of a wall',
          at: 1,
          intro: "Come to the wall section. Soren has put a probe between every layer of the 2x6 wall. It is 70°F inside and 30°F outside.",
          steps: [
            {
              do: 'Read the probe on the inside face of the drywall',
              see: 'About 68.7°F. The inside air film takes about 1.3 degrees, so the drywall stays close to the room’s temperature.',
            },
            {
              do: 'Read the probe on the cold side of the batt',
              ask: 'Which layer holds nearly all of the 40 degree drop?',
              replies: ['The drywall', 'The R-19 batt', 'The siding'],
              right: 1,
              why: 'The same heat flows through every layer. Each layer’s temperature drop is that flow times its own R. The batt has 19 of the 21.4, so it takes about 35 of the 40 degrees.',
            },
            {
              do: 'Read the probe on the sheathing, just outside the batt',
              see: 'About 32°F. The sheathing sits almost at the outdoor temperature. On a damp winter day, humid indoor air that reaches it can condense there.',
            },
            {
              do: 'Add R-5 foam outside the sheathing and read it again',
              see: 'The sheathing now reads about 39°F. The foam took part of the drop, so the wood stays warmer and drier.',
            },
            {
              do: 'Decide where the foam belongs',
              ask: 'Where does continuous foam do the most good?',
              replies: ['Inside, where you can see it', 'Outside the sheathing, covering the studs', 'Only between the studs'],
              right: 1,
              why: 'Outside the sheathing it covers the studs, fixes the thermal bridge and keeps the wood warm. Between the studs it adds R to the cavity path only.',
            },
          ],
          record: 'In your own words: where is the wall coldest, and why does that matter?',
          after: 'Now you can read a wall as a stack of temperatures. Where it goes cold, moisture can follow.',
        },
      },
      {
        explain: {
          ask: 'Explain why we average U instead of R when a wall has studs and insulation side by side.',
          look: ['U', 'studs', 'heat', 'easy path', 'average', 'parallel'],
          model: 'Heat flows through both paths at once, so the flow adds. U measures flow, so U averages by area. Averaging R would hide the studs, which pass much more heat per square foot.',
        },
      },
      { pause: "Any questions? The four steps are the whole method. If you can do them on a different wall, you have it." },
      { say: "Next time we compare machines in dollars: what a furnace, a heat pump, a lamp and a fan cost to run, using your own prices." },
    ],
    recap: [
      'Whole-wall R: add layers on each path, turn each into U, weight by area, then take 1 ÷ U. Never average R. A 2x6 wall with R-19 performs near R-16.',
      'Continuous insulation outside the sheathing covers the studs and keeps the sheathing warm. R-5 of foam took the wall from R-16 to about R-22.',
      'Annual heat loss through a surface is A × 24 × HDD ÷ R, in BTU. Divide by the system’s efficiency or COP to estimate the fuel.',
    ],
    words: [
      { term: 'parallel paths', means: 'two routes heat can take at once, such as through a stud or through insulation' },
      { term: 'whole-wall R-value', means: 'the R-value of a wall as built, counting studs and other bridges' },
      { term: 'air film', means: 'the thin layer of still air on a surface that adds a little resistance' },
      { term: 'continuous insulation', means: 'an unbroken layer of insulation over the whole wall, studs included' },
      { term: 'degree-hours', means: 'a temperature difference held for hours: HDD times 24' },
    ],
    homework: {
      deed: 'Calculate the whole-wall R-value of one wall in your home',
      how: '1. Choose an outside wall and find what it is made of from the building plans, a parent or the landlord. If unknown, use a typical 2x4 wall with an R-13 batt. 2. Use layer values from a table (drywall 0.45, sheathing 0.5, siding 0.6, films 0.68 and 0.17, wood R-1.25 an inch). 3. Do the four-step method. 4. Then estimate its annual heat loss with your town’s HDD from last lesson. Write the answers on one page.',
      link: 'https://www.energy.gov/energysaver/insulation',
    },
  },

  // ───────────────────────── 8 ─────────────────────────
  {
    id: 'arch301-8',
    title: 'Practice: comparing what heat, air and light cost to run',
    minutes: 14,
    goals: [
      'Compare gas and heat pump heating in dollars per million BTU',
      'Check ventilation and lighting numbers with the standard formulas',
      'Spot the usual mistakes in a quick system comparison',
    ],
    steps: [
      {
        say: "Efficiency numbers only mean something when they become dollars. Today you compare machines the way an owner would, with a bill in your hand.",
        board: {
          title: 'Practice: What Systems Cost to Run',
          lines: [
            'Put every system on one yardstick',
            'Dollars per million BTU delivered',
            'Check ventilation and light by formula',
            'Watch for the standard mistakes',
          ],
        },
      },
      { say: "The yardstick is one million BTU of heat delivered to the rooms. Gas and electricity are sold in different units, so you must convert both." },
      {
        say: "Here are the conversions and the example prices. Your own bill will differ, so your result will too.",
        board: {
          title: 'Units and example prices',
          lines: [
            '1 therm of gas = 100,000 BTU',
            '1 kWh of electricity = 3,412 BTU',
            'Example prices: gas $1.50 a therm, power $0.16 a kWh',
            'Delivered heat is what the rooms receive',
            'Look up your own prices on your own bill',
          ],
        },
      },
      {
        say: "Worked cases, side by side. A 90 percent furnace first, then a heat pump at COP 3, and resistance heat for contrast.",
        board: {
          title: 'Cost of one million BTU delivered',
          lines: [
            'Gas, AFUE 0.90: 1,000,000 ÷ 0.90 = 1.11 million BTU of gas',
            '11.1 therms × $1.50 = $16.67',
            'Heat pump, COP 3: 293 kWh of heat ÷ 3 = 97.7 kWh',
            '97.7 kWh × $0.16 = $15.63',
            'Resistance heat: 293 kWh × $0.16 = $46.89',
          ],
        },
      },
      { say: "At these prices the heat pump edges out gas, and both beat resistance heat by a wide margin. But a heat pump's COP changes with the weather." },
      {
        check: {
          ask: 'In a hard freeze the heat pump’s COP falls to 2. At the same prices, which costs less per million BTU delivered?',
          replies: ['The heat pump, about $15.63', 'The gas furnace, about $16.67', 'They cost exactly the same', 'Resistance heat, about $46.89'],
          right: 1,
          why: 'At COP 2 the heat pump needs 293 ÷ 2 = 146.5 kWh, which is about $23.44. The furnace stays at $16.67. Average COP over the season decides the true winner.',
        },
      },
      { say: "A bill-level comparison hides a lot. The heat pump also cools, and ducts in a hot attic can waste 20 to 30 percent of the heat or cool air." },
      {
        say: "These are the slips that sink a comparison. Check your own work against the list before you hand it over.",
        board: {
          title: 'Mistakes in a system comparison',
          lines: [
            'Using a nameplate efficiency instead of the season’s average',
            'Comparing kWh with therms without converting',
            'Forgetting duct losses and fan power',
            'Ignoring the price of installing the machine',
            'Using last year’s prices as if they will not change',
          ],
        },
      },
      {
        solve: {
          title: 'A season on a heat pump',
          prompt: 'A house needs 40 million BTU of delivered heat in a winter. A heat pump runs at an average COP of 3 on power at $0.16 per kWh. What is the season’s electricity cost? One kWh is 3,412 BTU.',
          answer: 625,
          tolerance: 3,
          unit: 'dollars',
          hints: [
            '40,000,000 ÷ 3,412 is about 11,723 kWh of heat.',
            'Electricity used = 11,723 ÷ 3 = 3,908 kWh. Multiply by $0.16.',
          ],
          solution: 'Heat in kWh = 40,000,000 ÷ 3,412 = 11,723. At COP 3, electricity = 11,723 ÷ 3 = 3,908 kWh. Cost = 3,908 × $0.16 = $625. The same heat from a 90% gas furnace costs about $667 at $1.50 a therm.',
          after: 'About $625 for the heat pump against $667 for gas, at these prices and an average COP of 3.',
        },
      },
      { say: "The order of work for a comparison: convert the units, price each system on one yardstick, then list what the number leaves out." },
      { say: "Now light. A bulb's yearly cost is watts times hours, divided by a thousand, times the price of a kilowatt-hour." },
      {
        check: {
          ask: 'A 60 W bulb is replaced by a 9 W LED of the same brightness. Used 3 hours a day at $0.16 per kWh, about how much does the swap save in a year?',
          replies: ['$0.89', '$3.00', '$8.93', '$35.00'],
          right: 2,
          why: 'Saved power is 51 W. 51 × 3 × 365 ÷ 1,000 = 55.8 kWh a year. At $0.16 that is $8.93. Forgetting to divide by 1,000 gives a number a thousand times too big.',
        },
      },
      { say: "Light and air are small beside heating, but they are cheap to fix, and owners like a quick win early in a job." },
      { say: "Ventilation too. From unit one, the home formula is 0.03 times floor area plus 7.5 times bedrooms plus one. Check a small home." },
      {
        check: {
          ask: 'By the same formula, how much fresh air does a 1,200 ft² home with 2 bedrooms need?',
          replies: ['36 cfm', '51 cfm', '58.5 cfm', '90 cfm'],
          right: 2,
          why: '0.03 × 1,200 = 36. Add 7.5 × (2 + 1) = 22.5. The total is 58.5 cfm. The answer 51 forgets the +1 on bedrooms, and 36 forgets the bedrooms term altogether.',
        },
      },
      {
        lab: {
          title: 'Is the air system moving what it should?',
          at: 2,
          intro: "Come to the mechanical bay. Pilar has a flow hood and a 3-ton air conditioner. Rated airflow is about 400 cfm per ton.",
          steps: [
            {
              do: 'Work out the airflow a 3-ton unit should move',
              ask: 'About how many cfm should the 3-ton unit move?',
              replies: ['About 400 cfm', 'About 1,200 cfm', 'About 4,000 cfm'],
              right: 1,
              why: 'Three tons at about 400 cfm per ton is 3 × 400 = 1,200 cfm. Much less airflow than that and the coil runs too cold and the unit works badly.',
            },
            {
              do: 'Measure the supply airflow with the dirty filter in',
              see: 'The hood reads about 900 cfm, a quarter below what the unit needs. The coil runs very cold and begins to frost over at its edge.',
            },
            {
              do: 'Swap in a clean filter and measure again',
              see: 'The hood now reads about 1,150 cfm and the frost melts. A clean filter is the cheapest repair in the building.',
            },
            {
              do: 'Run the bathroom fan marked 80 cfm and measure it',
              see: 'The hood reads only 45 cfm at the grille. The fan is rated at open air, and its duct is long and has a kink.',
            },
            {
              do: 'Choose the likeliest fix for the weak fan',
              ask: 'What is the best first fix?',
              replies: ['Straighten and shorten the duct, or use a larger duct', 'Paint the grille', 'Run it for fewer minutes'],
              right: 0,
              why: 'Fans lose flow to duct resistance, which grows with length, bends and kinks. Fix the duct first, then see whether the fan itself is too small.',
            },
          ],
          record: 'In your own words: why measure airflow instead of trusting the nameplate?',
          after: 'Measured beats rated. A machine only does what its air and ducts let it do.',
        },
      },
      {
        note: {
          prompt: 'Find your electricity price per kWh and gas price per therm on a real bill. Write what one million BTU of heat would cost you each way.',
          example: 'Power is $0.14 per kWh. With COP 3, a million BTU costs 97.7 kWh × $0.14 = $13.68. I could not find my gas price, so I will look at the next bill.',
        },
      },
      { pause: "Any questions? Converting units is where most of these slips happen. Ask about any step." },
      { say: "That finishes practice. Unit three takes these skills on the job: a real house, a real client and the documents you will hand over." },
    ],
    recap: [
      'To compare heating systems, price one million BTU delivered. Gas: 1,000,000 ÷ AFUE ÷ 100,000 × price a therm. Heat pump: 293 kWh ÷ COP × price a kWh.',
      'Use average COP for the season, and count duct losses, fan power and installed cost. A nameplate number is the best case.',
      'Check ventilation with 0.03 × floor area + 7.5 × (bedrooms + 1), and measure real airflow instead of trusting a rating.',
    ],
    words: [
      { term: 'therm', means: 'a unit of gas energy: 100,000 BTU' },
      { term: 'delivered heat', means: 'the heat that reaches the rooms, after the machine’s losses' },
      { term: 'seasonal efficiency', means: 'the average efficiency over a whole season, not the best moment' },
      { term: 'flow hood', means: 'a tool that measures the airflow coming out of a grille' },
      { term: 'ton of cooling', means: 'a unit of cooling: 12,000 BTU per hour' },
      { term: 'duct losses', means: 'heat or cool air lost through leaks and bare walls of ducts' },
    ],
    homework: {
      deed: 'Price one million BTU of heat from your own bill',
      how: '1. Find your latest electric bill and gas or heating fuel bill (or ask who pays it). Write the price per kWh and per therm, or per gallon. 2. Use the worked method to find the cost of one million BTU delivered from your current heating, and from a heat pump at COP 3. 3. Then do one lamp: list watts and hours for one lamp you use, and compute its yearly cost. Write the numbers on one page and say which swap would save the most.',
      link: 'https://www.energy.gov/energysaver/heat-and-cool',
    },
  },
  // ───────────────────────── 9 ─────────────────────────
  {
    id: 'arch301-9',
    title: 'On the job: the walk-through for a homeowner',
    minutes: 14,
    goals: [
      'Plan a house walk-through and name the tools, in the order the work goes',
      'Rank findings by what they fix and what they cost',
      'Tell a homeowner the result in plain words, within safe limits',
    ],
    steps: [
      {
        say: "Unit three is the work as it is done for pay. Our first case is the most common one: a homeowner with a cold room and a gas bill that has crept up.",
        board: {
          title: 'On the Job: A Home Walk-Through',
          lines: [
            'The client: Dana, with a cold bedroom over the garage',
            'Gather facts before you walk',
            'Walk outside in, top to bottom',
            'Rank what you find, then answer in plain words',
          ],
        },
      },
      { say: "Dana emails: the bedroom over her garage is freezing every winter and her heating bill is up. She asks what to do. You are the one she hired." },
      {
        say: "Auditors gather before they walk. The bills tell you the size of the problem. The client tells you where and when it hurts.",
        board: {
          title: 'Before the visit',
          lines: [
            'Twelve months of gas and electric bills',
            'Age, size and heating system of the house',
            'Past work: new windows, added insulation, remodels',
            'Where and when it is uncomfortable, in her words',
            'A day with 20°F or more between inside and outside',
          ],
        },
      },
      { say: "That last line matters for the camera. An infrared image shows nothing useful unless inside and outside differ by a good margin, about 20°F or more." },
      {
        say: "The walk has an order. Outside first, then the attic, the rooms, the lowest level and last the equipment. Each stop answers a question.",
        board: {
          title: 'The walk, in order',
          lines: [
            'Outside: roof lines, siding, windows, vents, the garage',
            'Attic: insulation depth, gaps at the top of walls, ducts',
            'Rooms: windows, drafts, a camera scan of walls and floors',
            'Basement or crawl: rim joist, floor above the garage',
            'Equipment: furnace label, ducts, the thermostat',
          ],
        },
      },
      { say: "Rooms over garages are classic trouble. Their floors often have thin or fallen insulation, and ducts run in the floor cavity beside cold air." },
      {
        check: {
          ask: 'Findings: R-38 in the attic, good windows, and no insulation under part of the bedroom floor over the garage, cold along its edge. Fix first?',
          replies: ['Replace all the windows', 'Seal the gaps and insulate the floor over the garage', 'Install a bigger furnace', 'Add more attic insulation'],
          right: 1,
          why: 'The attic and windows already do their job. The floor is the weak surface, so seal and insulate it. A bigger furnace only pays to heat the garage.',
        },
      },
      {
        say: "Know what each tool tells you and what it cannot. The camera finds symptoms. You still have to open the wall or the floor and look at the cause.",
        board: {
          title: 'Tools and their limits',
          lines: [
            'Infrared camera: surface temperature, not R-value',
            'Shiny bare metal reads wrong: it mirrors its surroundings',
            'Blower door: finds how leaky the house is, and where',
            'Smoke pencil: shows which way air moves at a crack',
            'Moisture meter: finds wet wood. Wet wood means a leak.',
          ],
        },
      },
      { say: "A word on safety. Some of this work needs a trained professional, and part of your job is knowing where your own limit is." },
      {
        say: "Copy these rules. They are why professionals carry insurance and certifications.",
        board: {
          title: 'Safety on a house visit',
          lines: [
            'A blower door can pull in flue gas. Pros test gas first.',
            'Carbon monoxide alarms must work before anything else',
            'Old vermiculite insulation may hold asbestos: leave it alone',
            'Step only on joists in an attic, never on drywall',
            'Electrical panels and gas lines are for licensed trades',
          ],
        },
      },
      { say: "Ratings compare houses. The HERS index sets a standard new house at 100 and lowers it as the home improves. DOE's Home Energy Score runs 1 to 10." },
      {
        check: {
          ask: 'A house has a HERS index of 70. Compared with the reference home of 100, roughly how much energy does it use?',
          replies: ['70 percent more', 'About 30 percent less', 'Exactly 70 kWh a day', 'The same'],
          right: 1,
          why: 'Each HERS point is about one percent of the reference home’s energy. A score of 70 is roughly 30 percent better. A score of 0 means net-zero energy use.',
        },
      },
      { say: "Rank findings by what they fix and what they cost. Air sealing and attic insulation are cheap and fix a lot. New windows or a new furnace come last." },
      {
        lab: {
          title: 'Scanning the cold room',
          at: 0,
          intro: "Come to the demonstration table. This is a model of Dana's room: bedroom above a garage. Room air is 68°F and the garage is 35°F.",
          steps: [
            {
              do: 'Scan the bedroom floor with the infrared camera',
              see: 'The floor reads about 63°F in the middle and drops to about 56°F along the outside wall, where the floor frame meets the garage wall.',
            },
            {
              do: 'Open the access panel into the floor cavity',
              see: 'Half the cavity has no insulation. The batts at one end have slumped and left a hand-wide gap. A supply duct runs bare through the cold space.',
            },
            {
              do: 'Hold the smoke pencil at the gap along the garage wall',
              see: 'The smoke streams away from the room and into the gap, then back out of the room’s baseboard. Air is moving through the floor, and carrying heat with it.',
            },
            {
              do: 'Choose the first repair',
              ask: 'Which repair would you list first for Dana?',
              replies: ['Seal the gap and insulate the floor cavity with insulation that touches the subfloor', 'Lay a thicker carpet', 'Add a bigger vent to the room'],
              right: 0,
              why: 'Sealing stops the air and insulating slows the heat. A bigger vent only pours more warm air into a room with a leaking floor. Carpet adds very little.',
            },
          ],
          record: 'In your own words: what does the camera show, and what does it not show?',
          after: 'Camera, smoke and an open panel together gave the cause. Any one of them alone would have guessed.',
        },
      },
      {
        say: "Now the result goes to Dana. She is not an engineer, so leave out jargon. Give her the cause, the order of fixes and who should do each one.",
        board: {
          title: 'A homeowner’s report, in four parts',
          lines: [
            'What I found, in one sentence',
            'Why it makes the room cold',
            'What to do first, second, third',
            'Roughly what it costs and who should do it',
            'Say what you measured and what you only estimated',
          ],
        },
      },
      {
        code: {
          title: 'Reply to Dana',
          kind: 'write',
          prompt: 'Write a reply to Dana in 70 to 130 words. Name the likely cause of her cold room, give your first two fixes in order, and say one thing a licensed professional should check. Use plain words with no technical terms.',
          starter: 'Dana, the room over your garage has a high ACH50 and thermal bridging at the rim joist. Replace the windows.',
          tests: [
            { name: '70 to 130 words', words: [70, 130] },
            { name: 'Names the garage as the cause', uses: 'garage', flags: 'i' },
            { name: 'Says to seal the gaps', uses: '\\bseal', flags: 'i' },
            { name: 'Says to insulate', uses: 'insulat', flags: 'i' },
            { name: 'Puts the fixes in order', uses: '\\b(first|second)\\b', flags: 'i' },
            { name: 'Mentions a professional', uses: 'professional|licensed|contractor', flags: 'i' },
            { name: 'No jargon', lacks: 'ACH50|thermal bridg|infiltration', flags: 'i' },
          ],
          hints: [
            'Open with the cause: the floor over the garage is losing heat.',
            'Then give the first fix and the second fix with the words first and second.',
            'End by naming one thing a licensed professional should check, such as the furnace or old wiring.',
          ],
          solution: 'Hi Dana, thanks for the details. Your cold room is most likely losing heat through its floor, which sits over the unheated garage. I found no insulation in part of the floor, and a gap at the edge lets cold air blow in. Here is what I would do. First, seal that gap and the other cracks along the edge with foam or caulk. Second, add insulation that fills the floor space and touches the boards above the garage. Both are modest jobs. Before anyone works near your furnace or old wiring, ask a licensed professional to check them. Best, Sam',
          review: 'The professor looks for a clear cause, fixes in a sensible order, honesty about limits and no jargon.',
          after: 'Cause, order, a limit and no jargon. That reply is what a client keeps and acts on.',
        },
      },
      {
        explain: {
          ask: 'Explain why an infrared camera alone is not enough to tell a homeowner what is wrong.',
          look: ['surface', 'temperature', 'symptom', 'cause', 'open', 'R-value'],
          model: 'The camera shows surface temperature, which is a symptom. It cannot show R-value or why a spot is cold, so you open the floor or wall and look for the cause.',
        },
      },
      { pause: "Any questions? The order of the visit and the safety rules are the parts people forget. Ask about either." },
      { say: "Next time the client wants something new: a big wall of glass on the wrong side of the house, and a solar study to say what that costs." },
    ],
    recap: [
      'Gather bills, house facts and the client’s story first. Walk outside in, top to bottom, and use a camera only with a big temperature difference.',
      'A camera shows surface temperature, not the cause. Open the wall or floor to find it. Rank fixes by value: seal, insulate, then replace.',
      'Respect safety limits: gas appliances, old insulation, wiring and panels are for licensed trades. Use plain words and say what is estimated.',
    ],
    words: [
      { term: 'energy audit', means: 'a study of how a building uses energy and where it wastes it' },
      { term: 'HERS index', means: 'a home energy rating: 100 is a standard new house, lower is better' },
      { term: 'infrared camera', means: 'a camera that shows surface temperatures as colors' },
      { term: 'rim joist', means: 'the framing at the edge of a floor, where leaks often start' },
      { term: 'backdrafting', means: 'exhaust from a flue pulled back into the house by low pressure' },
      { term: 'blower door', means: 'a fan fitted in a doorway that tests how leaky a house is' },
    ],
    homework: {
      deed: 'Do a safe walk-through of your own home and list five findings',
      how: '1. Choose a cold or windy day. 2. Walk outside and look at windows, doors, vents and the roof edge from the ground. 3. Inside, use a tissue strip or your hand to feel for drafts at outside-wall outlets, windows, the attic hatch and where the floor meets the wall. 4. Check that smoke and carbon monoxide alarms work. 5. Do not open electrical panels, enter an attic or crawl space, or touch gas lines. Write five findings, ranked by what you think they cost, on one page. If you rent, show it to your landlord.',
      link: 'https://www.energy.gov/energysaver',
    },
  },

  // ───────────────────────── 10 ─────────────────────────
  {
    id: 'arch301-10',
    title: 'On the job: a solar study for a client’s addition',
    minutes: 14,
    goals: [
      'Run a solar study with a sun-path diagram, a window label and a heat-gain estimate',
      'Compare two orientations for the same glass wall',
      'Present the options and their assumptions to a client in order',
    ],
    steps: [
      {
        say: "Our next client, Priya, wants a sunroom with a wall of glass facing west, for the sunsets. She wants to know what it will cost her in comfort.",
        board: {
          title: 'On the Job: A Solar Study',
          lines: [
            'Client: Priya, a sunroom at 40°N with west glass',
            'Three questions: when, how much, how to control',
            'Tools: sun chart, window label, a model',
            'Report both options with the numbers',
          ],
        },
      },
      { say: "A solar study answers three questions in order: when does sun reach the glass, how much heat comes in, and what can you do about it." },
      {
        say: "The tools are ordinary. Use more than one, and always check the real site for trees and neighbors your drawing leaves out.",
        board: {
          title: 'Tools for a solar study',
          lines: [
            'A sun-path diagram for the site’s latitude',
            'Free software such as UCLA’s Climate Consultant',
            'The shadow settings in a modeling program like SketchUp',
            'A physical model under a heliodon lamp',
            'A site visit with a compass and a phone',
          ],
        },
      },
      {
        say: "Next the glass. Every window carries a label from the National Fenestration Rating Council, the NFRC. It lists the numbers you need.",
        board: {
          title: 'The NFRC label',
          lines: [
            'U-factor: heat flow. Lower is better.',
            'SHGC: share of the sun’s heat let in, 0 to 1',
            'VT: share of visible light let in, 0 to 1',
            'Air leakage: lower means a tighter window',
            'ENERGY STAR sorts products by U and SHGC for each region',
          ],
        },
      },
      {
        check: {
          ask: 'A label reads U 0.30, SHGC 0.25, VT 0.50. Which number tells you how much of the sun’s heat the glass lets in?',
          replies: ['U 0.30', 'VT 0.50', 'SHGC 0.25', 'Air leakage'],
          right: 2,
          why: 'SHGC is the solar heat gain coefficient: the share of the sun’s heat that gets through. U is about heat leaking through at any hour, and VT is about visible light.',
        },
      },
      {
        say: "Heat gain is simple arithmetic: area times SHGC times how strongly the sun hits the glass. We assume a late-afternoon summer value for west glass.",
        board: {
          title: 'Solar heat gain through glass',
          lines: [
            'Q = A × SHGC × I   (BTU per hour)',
            'I is sun strength on the glass: about 200 BTU/hr per ft²',
            'That is an assumed afternoon value for west glass',
            'A real study uses the site’s own solar data',
            'One ton of cooling removes 12,000 BTU per hour',
          ],
        },
      },
      {
        solve: {
          title: 'Priya’s west glass wall at 5 PM',
          prompt: 'Priya’s west wall has 80 ft² of glass with SHGC 0.40. Assume a sun strength of 200 BTU/hr per ft². How much heat does the sun add through it each hour? Use `Q = A × SHGC × I`.',
          answer: 6400,
          tolerance: 30,
          unit: 'BTU/hr',
          hints: [
            'Area is 80 ft², SHGC is 0.40 and I is 200.',
            '80 × 0.40 = 32. Then 32 × 200.',
          ],
          solution: 'Q = A × SHGC × I = 80 × 0.40 × 200 = 6,400 BTU per hour. With SHGC 0.25 it would be 80 × 0.25 × 200 = 4,000 BTU per hour, about 2,400 less.',
          after: '6,400 BTU an hour. A lower SHGC cuts it to 4,000, but the glass still gets hot.',
        },
      },
      {
        check: {
          ask: 'About how much air conditioning does 6,400 BTU an hour of sun represent? One ton removes 12,000 BTU per hour.',
          replies: ['About one-tenth of a ton', 'About half a ton', 'About two tons', 'About six tons'],
          right: 1,
          why: '6,400 ÷ 12,000 = 0.53 ton. That is half a ton of cooling spent just on the sunset wall, in a room that is small, so the sunroom would be hard to cool.',
        },
      },
      { say: "Now the other option: turn the glass to the south. At 40°N in December the noon sun is 26.5° high, so it reaches deep into the room." },
      {
        say: "The depth the winter sun reaches is height divided by the tangent. With the glass head at 8 ft, the sun reaches the floor about 16 ft from the wall.",
        board: {
          title: 'South glass in winter, 40°N',
          lines: [
            'December noon altitude 26.5°, tan about 0.5',
            'Sun reaches the floor: height ÷ tan = 8 ÷ 0.5 = 16 ft',
            'A 2 ft overhang trims the top of the beam by 1 ft',
            'Winter sun heats the room for free',
            'June noon: 2 ft × 3.4 = 6.8 ft of shade covers 6 ft of glass',
          ],
        },
      },
      {
        lab: {
          title: 'West or south? The heliodon decides',
          at: 0,
          intro: "Come to the demonstration table. The model sunroom is on the heliodon at 40°N. We test Priya's west glass first, then the south.",
          steps: [
            {
              do: 'Set June 21, 5 PM with the glass wall facing west',
              see: 'The lamp sits low in the west. The beam shines straight through the glass and across the whole floor. The model’s thermometer climbs fast.',
            },
            {
              do: 'Turn the glass to face south. Set June 21, noon',
              see: 'The lamp is high. The 2 ft overhang throws about 6.7 ft of shadow, enough to cover the 6 ft glass wall. No sun reaches the floor, and the model stays cool.',
            },
            {
              do: 'Keep the south glass. Set December 21, noon',
              see: 'The lamp is low. Light passes under the overhang and reaches about 14 ft into the room. The model warms with no help from a heater.',
            },
            {
              do: 'Decide which orientation to recommend',
              ask: 'Which would you recommend for a sunroom at 40°N?',
              replies: ['West glass, with tinted glass and blinds', 'South glass with an overhang', 'East glass with a tall overhang'],
              right: 1,
              why: 'South glass takes the winter sun and is easy to shade in summer. West glass meets the strongest, lowest sun at the hottest hour and is hard to shade.',
            },
          ],
          record: 'In your own words: how would you explain the sunset problem to Priya?',
          after: 'The same wall of glass was a heater in June on the west and a heater in December on the south. Orientation made the difference.',
        },
      },
      {
        say: "If a client insists on west glass, you still have tools. Rank them by how well they work and be honest about each.",
        board: {
          title: 'Controlling west sun, best first',
          lines: [
            'Outside: shutters, screens or a deep vertical shade',
            'A deciduous tree planted on the west side',
            'Glass with a low SHGC, and a tint if glare is the problem',
            'Inside blinds: weakest, because the heat is already in',
            'Fewer square feet of glass: always works',
          ],
        },
      },
      { say: "The result goes to Priya as a short recommendation: two options side by side, the numbers for each, and your assumptions in plain sight." },
      { say: "End with what you recommend, what it costs her, and what would change your mind. A client trusts a recommendation that shows its limits." },
      {
        explain: {
          ask: 'Explain to a client why a west wall of glass heats a room even when the day is not very hot.',
          look: ['sun', 'low', 'afternoon', 'straight', 'overhang', 'hard to shade', 'heat'],
          model: 'In the afternoon the sun is low in the west and shines straight into the glass, adding heat at the hottest hour. A horizontal overhang cannot block it, so the room heats up.',
        },
      },
      { pause: "Any questions? The tricky part is knowing what is assumed. Ask about any number I handed you." },
      { say: "A last point on honesty. This is a simple estimate, not a stamped analysis. A big or unusual building needs a licensed engineer or modeler. Say so." },
      { say: "Next we move from the glass to the paperwork: the energy code, the window schedule and the permit set that proves a design complies." },
    ],
    recap: [
      'A solar study asks when sun hits the glass, how much heat comes in, and how to control it. Use a sun chart, a label and a model, then check the site.',
      'Heat gain through glass is Q = A × SHGC × I. West glass meets low sun at the hottest hour. South glass takes winter sun and is easy to shade.',
      'Present both options with their numbers and assumptions, say what you recommend, and be honest that this is a simple estimate.',
    ],
    words: [
      { term: 'NFRC label', means: 'the label on a window listing its U-factor, SHGC, visible transmittance and air leakage' },
      { term: 'solar heat gain', means: 'heat added to a room by sunlight through glass' },
      { term: 'heliodon', means: 'a sun machine that shows true shadows on a model for any date and hour' },
      { term: 'deciduous', means: 'a tree that drops its leaves in winter, giving shade in summer and sun in winter' },
      { term: 'glazing', means: 'the glass part of a window or wall' },
    ],
    homework: {
      deed: 'Run a mini solar study on one window or room of your home',
      how: '1. Choose a window. Note which way it faces with a phone compass. 2. Look up its sun path on a sun-path tool for your latitude, and write the times of day that sun reaches it in June and December. 3. Take three photos or notes at morning, noon and late afternoon on one sunny day, showing where sunlight lands. 4. Estimate summer heat gain with Q = A × 0.40 × 200, using the window’s area in square feet. 5. Write a five-line recommendation: keep, shade or change the window.',
      link: 'https://www.suncalc.org/',
    },
  },

  // ───────────────────────── 11 ─────────────────────────
  {
    id: 'arch301-11',
    title: 'On the job: the energy code, the label and the permit',
    minutes: 13,
    goals: [
      'Say how a building passes the energy code: the table path and the trade-off path',
      'Check a wall and a set of windows against a code table',
      'Answer a plan reviewer’s comment in the way the trade expects',
    ],
    steps: [
      {
        say: "A design that works still has to be approved. Our case: a plan reviewer returns a small house's drawings: show energy code compliance.",
        board: {
          title: 'On the Job: The Energy Code',
          lines: [
            'The case: a returned plan set',
            'Two ways to comply: the table or a trade-off',
            'The documents the reviewer wants to see',
            'Answering a comment, in writing',
          ],
        },
      },
      { say: "In the U.S. states and cities set energy codes. Most start from the IECC, the International Energy Conservation Code." },
      { say: "Commercial buildings often follow ASHRAE Standard 90.1 instead. Both are updated every few years." },
      { say: "Which edition applies is the local government's choice and it changes every few years. Always check your building department before you design." },
      {
        say: "There are two main paths. Prescriptive follows a table. Performance or trade-off lets you give a little in one place and make it up in another.",
        board: {
          title: 'Two ways to comply',
          lines: [
            'Prescriptive: meet each line of the table',
            'Trade-off: a calculation that balances the whole envelope',
            'Free tool: REScheck (homes) and COMcheck (commercial)',
            'Both need the same facts: areas, R-values, U-factors',
            'The edition and the climate zone set the numbers',
          ],
        },
      },
      {
        say: "Here is the kind of table a reviewer reads. These are sample values for a cold zone. Your edition and zone will differ, so treat them as a pattern.",
        board: {
          title: 'Example table row, cold zone',
          lines: [
            'Wall: R-20, or R-13 plus R-5 continuous insulation',
            'Ceiling: R-49',
            'Windows: U-factor 0.30 or lower',
            'Air leakage: 3 ACH50 or less, tested',
            'Ducts: tested for leakage',
          ],
        },
      },
      {
        check: {
          ask: 'Under the example table, which wall meets code by the prescriptive path?',
          replies: ['R-13 batts only', 'R-13 batts plus R-5 continuous foam outside', 'R-15 batts only', 'R-11 batts plus a vapor retarder'],
          right: 1,
          why: 'The table accepts R-20 cavity insulation, or R-13 plus R-5 continuous. Continuous foam is credited because it fixes the stud bridging. R-13 or R-15 alone fall short.',
        },
      },
      {
        say: "The reviewer wants proof on paper, not promises. Prepare the same few pieces for every project.",
        board: {
          title: 'What the reviewer wants to see',
          lines: [
            'A wall section that labels every layer and R-value',
            'A window schedule with U and SHGC from the NFRC labels',
            'The ceiling and floor R-values on the drawings',
            'A REScheck or similar report, if you trade',
            'Notes: air sealing, testing, the insulation certificate',
          ],
        },
      },
      {
        solve: {
          title: 'Do the windows meet the U-factor limit?',
          prompt: 'A house has 60 ft² of windows at U-0.28 and 30 ft² at U-0.35. Find the area-weighted average U-factor of all the windows. The example table limit is 0.30. Round to three decimals.',
          answer: 0.303,
          tolerance: 0.002,
          unit: 'U',
          hints: [
            'Multiply each area by its U: 60 × 0.28 and 30 × 0.35.',
            '16.8 + 10.5 = 27.3. Divide by the total area, 90.',
          ],
          solution: 'Weighted U = (60 × 0.28 + 30 × 0.35) ÷ (60 + 30) = (16.8 + 10.5) ÷ 90 = 27.3 ÷ 90 = 0.303. That is just over 0.30, so this set fails the limit as drawn.',
          after: '0.303 is over 0.30. A tiny miss still has to be fixed before the permit.',
        },
      },
      {
        check: {
          ask: 'The window set came to U 0.303 against a limit of 0.30. What is the right way to fix it?',
          replies: ['Change the U-factor on the schedule to 0.30', 'Pick a better window for the U-0.35 openings, or trade the gap with insulation elsewhere', 'Say nothing and hope the reviewer misses it', 'Paint the frames'],
          right: 1,
          why: 'Label values are tested numbers, so never alter them. Improve the product, or use a trade-off report that makes up the gap in another part of the envelope.',
        },
      },
      { say: "Ethics matter here. The code is the legal minimum, and label numbers are tested facts. Changing one to pass is fraud, and it can cost a license." },
      { say: "The reviewer is not your enemy. The job is to catch errors before they are built, so a clear, checkable answer saves everyone time." },
      { say: "In many places a licensed architect or engineer must stamp the drawings. The seal means that person takes responsibility for them." },
      {
        say: "Inspectors check the work in the field too. Insulation is looked at before drywall covers it, and a blower door test may be needed at the end.",
        board: {
          title: 'Inspections in the field',
          lines: [
            'Framing and air sealing before insulation goes in',
            'Insulation inspected before the drywall closes it',
            'An insulation certificate posted near the panel',
            'Blower door and duct tests at the end, where required',
            'Fix a failed item, then call for re-inspection',
          ],
        },
      },
      {
        say: "Back to the comment. Answer in writing, numbered to match the reviewer's list, naming the sheet that changed.",
        board: {
          title: 'Answering a plan comment',
          lines: [
            'Copy the comment number and its words',
            'Reply in one or two sentences',
            'Name the sheet and the detail that changed',
            'Give the numbers: R-values, U-factors, areas',
            'Be polite and short. Never argue in the margin.',
          ],
        },
      },
      {
        check: {
          ask: 'Comment 7 reads: "Wall R-value not shown." Which reply is best?',
          replies: ['Walls meet code. Please approve.', 'We cannot show it because the plan is small.', 'Sheet A-4 now labels the wall R-13 plus R-5 continuous insulation, which meets the table.', 'Please call our office to discuss.'],
          right: 2,
          why: 'A good reply names the sheet and the numbers so the reviewer can check it at a glance. A promise or a request for a phone call makes the reviewer do the work.',
        },
      },
      {
        note: {
          prompt: 'In your own words: how is the prescriptive path different from the trade-off path? When would you use each?',
          example: 'Prescriptive meets every line of the table. A trade-off adds up the whole envelope. I would use the table for a simple house and a trade-off when a design needs lots of glass.',
        },
      },
      { pause: "Any questions? Codes feel dry until a permit depends on one. Ask about any term." },
      { say: "Next time we size the machines for a client, and see how a system is tested before the owner moves in." },
    ],
    recap: [
      'U.S. energy codes are set by states and cities, usually from the IECC or ASHRAE 90.1. Check which edition and climate zone apply before you design.',
      'A design passes by the table (prescriptive) or by a trade-off tool such as REScheck. Use tested label numbers for U and SHGC, and never alter them.',
      'Answer plan comments in writing: the comment number, the sheet changed and the numbers. Expect field inspections of insulation, sealing and tests.',
    ],
    words: [
      { term: 'IECC', means: 'International Energy Conservation Code, a model energy code many states adopt' },
      { term: 'prescriptive path', means: 'complying by meeting each line of a code table' },
      { term: 'trade-off', means: 'complying by balancing the whole envelope with a calculation, as REScheck does' },
      { term: 'plan review', means: 'the building department’s check of drawings before a permit' },
      { term: 'window schedule', means: 'a drawing table listing every window’s size, U-factor and SHGC' },
      { term: 'insulation certificate', means: 'a posted sheet listing the insulation installed and its R-values' },
    ],
    homework: {
      deed: 'Look up the energy code rules that apply where you live',
      how: '1. Find your climate zone on the Department of Energy’s building energy codes site. 2. Search your city or state building department for the energy code edition it uses. 3. Write down the required R-values for walls and ceiling and the window U-factor limit for your zone, noting the edition. 4. If you can, read one window label in your home or on a product page and compare its U-factor with the limit. Keep a one-page summary.',
      link: 'https://www.energycodes.gov/',
    },
  },

  // ───────────────────────── 12 ─────────────────────────
  {
    id: 'arch301-12',
    title: 'On the job: system sizing, submittals and commissioning',
    minutes: 14,
    goals: [
      'Question an equipment proposal with a load calculation',
      'Say what a submittal, an RFI and commissioning are for',
      'Write a clear, polite request for information',
    ],
    steps: [
      {
        say: "A contractor proposes a five-ton air conditioner for a tight, well-insulated 1,800 square foot house. You think that is too big. How do you check?",
        board: {
          title: 'On the Job: Sizing, Submittals, Commissioning',
          lines: [
            'The case: a five-ton proposal for a small tight house',
            'A load calculation beats a rule of thumb',
            'The paper trail: submittal, RFI, change order',
            'Testing before the owner moves in',
          ],
        },
      },
      { say: "Start with the facts you have: the house is 1,800 square feet, tight, with good windows, and the proposal came with no calculation attached." },
      { say: "The old rule of thumb is about 500 square feet per ton. It came from leaky houses. A tight, insulated house needs much less." },
      {
        say: "The trade has a method. ACCA's Manual J calculates the load, Manual S picks the equipment and Manual D designs the ducts. Many codes require them.",
        board: {
          title: 'The three manuals (ACCA)',
          lines: [
            'Manual J: the heating and cooling load, room by room',
            'Manual S: choosing equipment that fits that load',
            'Manual D: sizing the ducts to move the air',
            'J counts walls, glass, sun, people, leaks and appliances',
            'Many codes ask for the J report with the permit',
          ],
        },
      },
      {
        solve: {
          title: 'From BTU an hour to tons',
          prompt: 'A Manual J report gives the house a peak cooling load of 28,000 BTU per hour. One ton of cooling is 12,000 BTU per hour. How many tons is that load? Round to two decimals.',
          answer: 2.33,
          tolerance: 0.02,
          unit: 'tons',
          hints: [
            'One ton is 12,000 BTU per hour.',
            'Divide: 28,000 ÷ 12,000.',
          ],
          solution: '28,000 ÷ 12,000 = 2.33 tons. Equipment comes in half-ton steps, so the nearest size that covers it is 2.5 tons (30,000 BTU per hour).',
          after: '2.33 tons. The proposal asks for five. That is more than double.',
        },
      },
      {
        check: {
          ask: 'The Manual J load is 28,000 BTU an hour. Which unit is the most sensible choice?',
          replies: ['A 5-ton unit, for safety', 'A 2.5-ton unit', 'A 2-ton unit', 'A 3.5-ton unit'],
          right: 1,
          why: 'A 2.5-ton unit supplies 30,000 BTU an hour, about 107 percent of the load. Two tons is too small. Five tons is far too big and would short-cycle.',
        },
      },
      { say: "Recall what oversizing does. The unit cools fast, shuts off, and leaves the air clammy. It also wears out sooner and costs more up front." },
      {
        check: {
          ask: 'A 5-ton unit serves a house that needs only 2.33 tons. What is the most likely result?',
          replies: ['Lower bills because it works faster', 'Short cycling and damp, clammy air', 'Cleaner air', 'Perfect humidity control'],
          right: 1,
          why: 'An oversized unit reaches the thermostat setting quickly and shuts off before it has removed much moisture. It then restarts again and again, which wastes energy and wears parts.',
        },
      },
      {
        say: "Before the contractor buys anything, he sends a submittal, the equipment's product data. You review the model, the capacity and the electrical needs.",
        board: {
          title: 'The paper trail',
          lines: [
            'Submittal: product data sent for approval before purchase',
            'RFI: a written question asked during construction',
            'Change order: a written change in work and price',
            'Review marks: approved, revise and resubmit, or rejected',
            'Keep every one: they are the record of what was agreed',
          ],
        },
      },
      { say: "Review a submittal against the approved design: same model, same capacity, same efficiency. A substitution is a change, and a change needs approval." },
      { say: "Keep the paper trail. When something goes wrong a year later, the written record is what settles who said what." },
      {
        say: "When the equipment is in, a commissioning agent tests it before anyone moves in. They follow a checklist and write what they measure.",
        board: {
          title: 'Commissioning, in short',
          lines: [
            'Check that the equipment matches the approved submittal',
            'Test the controls: does each part do what it is told?',
            'Measure airflow, fresh air and duct leakage',
            'Write a report with measured and required numbers',
            'Train the owner and leave the manuals',
          ],
        },
      },
      {
        lab: {
          title: 'Commissioning the outside-air damper',
          at: 2,
          intro: "Come to the mechanical bay. Pilar is testing the air handler's fresh-air system. The house needs 90 cfm of outside air.",
          steps: [
            {
              do: 'Command the outside-air damper open from the screen',
              see: 'The screen says the damper is 100 percent open, but through the viewing window the damper blade stays shut.',
            },
            {
              do: 'Measure the outside-air duct with the flow hood',
              see: 'The hood reads 0 cfm. The house needs 90. Pilar finds the damper’s motor was wired to run backward.',
            },
            {
              do: 'Decide who fixes it',
              ask: 'Who should correct the wiring and prove it works?',
              replies: ['The controls contractor rewires it, and the agent retests', 'The homeowner, after moving in', 'Nobody: the damper is optional'],
              right: 0,
              why: 'The agent finds and records the fault. The contractor who installed it corrects it, and the agent tests again to prove it. Fresh air is a code requirement, not an extra.',
            },
            {
              do: 'Rewire the motor and run the test again',
              see: 'The blade swings open. The hood reads 92 cfm. Pilar writes down the required 90 and the measured 92, with the date and her initials.',
            },
          ],
          record: 'In your own words: why test a system instead of trusting the drawings?',
          after: 'A damper wired backward would have shown up as stale air months later. Testing found it in minutes.',
        },
      },
      {
        say: "An RFI usually flows contractor to designer; this one runs the other way. Same rules: facts, one clear question, a reply date.",
        board: {
          title: 'A good RFI',
          lines: [
            'One subject. Name the project and the item.',
            'State the facts and the numbers you have',
            'Ask a direct question and ask for the documents',
            'Say the date you need the reply, politely',
            'No blame, no exclamation points',
          ],
        },
      },
      {
        code: {
          title: 'The RFI to the contractor',
          kind: 'write',
          prompt: 'Write a polite RFI of 60 to 130 words to the contractor. Say our load calculation is 28,000 BTU per hour, the proposal lists a 5-ton unit, ask for his Manual J, and ask for a reply date.',
          starter: 'Your AC is way too big, so what is going on??',
          tests: [
            { name: '60 to 130 words', words: [60, 130] },
            { name: 'Mentions Manual J', uses: 'Manual J', flags: 'i' },
            { name: 'States the 28,000 load', uses: '28,000' },
            { name: 'States the 5-ton proposal', uses: '5-ton|five-ton|5 ton|five ton', flags: 'i' },
            { name: 'Asks a question', uses: '\\?' },
            { name: 'Polite', uses: 'please|thank', flags: 'i' },
            { name: 'Asks for a reply date', uses: '\\bby (monday|tuesday|wednesday|thursday|friday|[a-z]+ \\d+)', flags: 'i' },
            { name: 'No exclamation points', lacks: '!' },
          ],
          hints: [
            'Start by thanking him for the proposal, then give your number and his.',
            'Ask directly: could you send your Manual J for this house?',
            'Close with please and a date: reply by Friday, for example.',
          ],
          solution: 'Hi Tom, thank you for the proposal for the Alvarez house. The load calculation we have shows a peak cooling load of 28,000 BTU per hour, but the proposal lists a 5-ton unit, about 60,000 BTU per hour. Could you send your Manual J and Manual S for this house? Please also tell us the design temperatures and the air leakage you assumed. If your load is higher, we would like to understand why. Can we have your reply by Friday so equipment can be ordered on schedule? Thanks, Alex',
          review: 'The professor looks for neutral tone, both numbers, a direct request for the Manual J and a reply date.',
          after: 'Facts, a direct question, a date and no blame. That is a request a contractor answers.',
        },
      },
      {
        check: {
          ask: 'What is a submittal in a building project?',
          replies: ['A bill sent after the work is done', 'A final inspection report', 'Product data sent for approval before the item is bought', 'A request to change the price'],
          right: 2,
          why: 'A submittal is product data, such as an equipment data sheet, sent for review before purchase. The reviewer marks it approved, revise and resubmit, or rejected.',
        },
      },
      {
        note: {
          prompt: 'In your own words: why is a load calculation better than a rule of thumb like 500 square feet per ton?',
          example: 'A rule of thumb ignores how tight and insulated the house is, and where the windows face. A load calculation counts them, so the machine is sized for this house.',
        },
      },
      { pause: "Any questions? The three manuals and the paper trail are easy to mix up. Ask about any of them." },
      { say: "One more habit from the field: confirm decisions in writing the same day, even after a phone call. A short email keeps everyone honest." },
      { say: "That is the work on the job. In the last unit you put it together in one project of your own, from your own home, and keep the result." },
    ],
    recap: [
      'Size equipment from a load calculation, not a rule of thumb. Manual J finds the load, Manual S picks the equipment and Manual D sizes the ducts.',
      'A load of 28,000 BTU an hour is 2.33 tons. An oversized unit short cycles and leaves the air damp, so ask for the calculation behind a big proposal.',
      'A submittal is product data for approval, an RFI is a written question, and commissioning tests a system before move-in. A good RFI is neutral.',
    ],
    words: [
      { term: 'Manual J', means: 'the standard method for calculating a house’s heating and cooling load' },
      { term: 'short cycling', means: 'a machine starting and stopping often because it is too big' },
      { term: 'submittal', means: 'product data sent for approval before something is purchased' },
      { term: 'RFI', means: 'request for information: a written question about the work, usually sent by the contractor to the designer' },
      { term: 'commissioning', means: 'testing a building’s systems to prove they work as designed' },
      { term: 'change order', means: 'a written change to the work and its price' },
    ],
    homework: {
      deed: 'Read your own cooling unit’s label and draft an RFI about its size',
      how: '1. Find the label on your outdoor air conditioner or heat pump. You can read it from outside and need not open anything. Write the model number and any tonnage or BTU rating on it. A model number with 24, 36 or 60 in it often means a 2, 3 or 5 ton unit. 2. Divide your home’s square feet by the tons. 3. Draft a short RFI to a landlord or an HVAC company asking for a load calculation. Do not open panels or touch the unit. Keep the draft to show.',
      link: 'https://www.energy.gov/energysaver/central-air-conditioning',
    },
  },
  // ───────────────────────── 13 ─────────────────────────
  {
    id: 'arch301-13',
    title: 'Your project: plan a home energy and comfort report',
    minutes: 13,
    goals: [
      'Choose a home or room and write a project question that can be answered',
      'Gather a baseline from twelve months of bills',
      'Make a data sheet, a schedule and a safe set of limits',
    ],
    steps: [
      {
        say: "The last unit is one project, yours, done in four sittings and kept. You will study the energy and comfort of a real home, or a room you live in.",
        board: {
          title: 'Your Project: Plan It',
          lines: [
            'The project: a one-page energy and comfort report',
            'Lesson 13: plan it. Lesson 14: measure it.',
            'Lesson 15: check and improve it. Lesson 16: show it.',
            'Each lesson’s homework is that step, done in real life',
          ],
        },
      },
      { say: "The finished report holds a baseline, your measurements, your calculations, a ranked list of improvements and honest limits. One page, ready to show." },
      { say: "Why this project? Energy audits are a real trade, and a one-page report on a real home is something an employer or a landlord understands at once." },
      { say: "Choose your subject. It can be a house, an apartment, or the one room that bothers you most. If you share a home, pick your own room." },
      {
        say: "Start with a question. A question gives the project a finish line. Dana's was a cold bedroom. Yours should be as specific.",
        board: {
          title: 'A project question',
          lines: [
            'Weak: how can I make my home better?',
            'Strong: why is my back bedroom 8°F colder than the rest?',
            'And: what are the three best fixes, and what do they cost?',
            'It names a place, a problem and a result you can show',
          ],
        },
      },
      {
        check: {
          ask: 'Which is the best project question for a one-month homework project?',
          replies: ['How do I make my house perfect?', 'Why is my back bedroom colder in winter, and what are the three best fixes?', 'What is the best furnace in the world?', 'How much energy does the whole city use?'],
          right: 1,
          why: 'It names a place and a problem, and it asks for a result. The other questions are too big, or cannot be answered from your own home.',
        },
      },
      {
        say: "Next the baseline: how much energy the home uses now. Everything else you do is measured against it. Get twelve months of bills.",
        board: {
          title: 'The baseline',
          lines: [
            'Twelve months of electric and gas or fuel bills',
            'Write kWh for power and therms for gas, month by month',
            'Oil or propane: gallons, and the heat in each gallon',
            'Floor area in square feet, from a plan or a tape',
            'Energy use intensity: kBTU per ft² per year',
          ],
        },
      },
      { say: "Bills are free to get. Your utility's website usually shows a year of use. If someone else pays, ask them to show you, or ask the landlord." },
      {
        solve: {
          title: 'Energy use intensity of a home',
          prompt: 'A 2,000 ft² home used 9,600 kWh of electricity and 600 therms of gas in a year. Convert both to kBTU (1 kWh = 3.412 kBTU, 1 therm = 100 kBTU) and divide by the floor area. What is the energy use intensity in kBTU per ft²?',
          answer: 46.4,
          tolerance: 0.3,
          unit: 'kBTU/ft²',
          hints: [
            'Electricity: 9,600 × 3.412 = 32,755 kBTU. Gas: 600 × 100 = 60,000 kBTU.',
            'Total = 92,755 kBTU. Divide by 2,000 ft².',
          ],
          solution: 'Electricity: 9,600 × 3.412 = 32,755 kBTU. Gas: 600 × 100 = 60,000 kBTU. Total = 92,755 kBTU. Per square foot: 92,755 ÷ 2,000 = 46.4 kBTU/ft² a year.',
          after: '46.4 kBTU per ft². That one number lets you compare a home with itself next year.',
        },
      },
      {
        say: "Now plan what you will gather. Make a data sheet, on paper or in a spreadsheet, and fill in what you can before you start measuring.",
        board: {
          title: 'The data sheet',
          lines: [
            'Floor area, ceiling height and so the volume',
            'Each window: wall it faces, size, one pane or two',
            'Insulation you know about, and what you must guess',
            'Heating and cooling equipment: type and label numbers',
            'A temperature log, a draft list, a light list',
          ],
        },
      },
      { say: "The tools are cheap: a tape measure, a room thermometer, your phone for compass and photos, and paper or a spreadsheet. Some libraries lend meters." },
      {
        say: "Safety comes first. Write your limits into the plan today, so you do not argue with yourself later.",
        board: {
          title: 'Safe and legal limits',
          lines: [
            'No attics, crawl spaces or roofs. Look from the ground.',
            'Do not open electrical panels or touch gas lines',
            'No open flames to find drafts: use a tissue strip',
            'Rent or share? Ask before changing anything',
            'Note where a licensed professional is needed',
          ],
        },
      },
      {
        check: {
          ask: 'Which of these is fine to do for your project?',
          replies: ['Opening the electrical panel to count breakers', 'Reading the furnace label and logging room temperatures', 'Climbing onto the roof to look at the shingles', 'Cutting a hole in a wall to see the insulation'],
          right: 1,
          why: 'Reading a label and using a thermometer are safe and legal. Panels, roofs and cutting walls need training, tools or the owner’s permission.',
        },
      },
      {
        say: "Schedule the other three sittings now. Put them on a calendar, with a day for each. A plan with dates gets done. A plan without them does not.",
      },
      {
        note: {
          prompt: 'Write your project question, the home or room you chose, and how you will know the project is finished.',
          example: 'Why is my back bedroom colder in winter, and what are the three best fixes? It is done when I have a one-page report with a ranked list and I have shown it to my landlord.',
        },
      },
      { pause: "Any questions? The question and the safety limits are the parts to get right today. Ask about either." },
      { say: "Your homework is the plan itself: question, baseline, data sheet and dates. Next time you measure." },
    ],
    recap: [
      'Your project is a one-page report on a real home or room: baseline, measurements, estimates, a ranked list of fixes and honest limits.',
      'Start with a specific question with a place, a problem and a result. Get twelve months of bills as the baseline and compute kBTU per square foot.',
      'Make a data sheet, schedule the other three sittings, and write safe limits: no attics, roofs, panels or gas lines, and ask before changing a rental.',
    ],
    words: [
      { term: 'baseline', means: 'how much energy a building uses now, the number later changes are measured against' },
      { term: 'energy use intensity', means: 'energy used in a year divided by floor area, in kBTU per square foot' },
      { term: 'kBTU', means: 'a thousand BTU' },
      { term: 'scope', means: 'what a project covers and what it leaves out' },
      { term: 'data sheet', means: 'a page where measurements and facts are recorded' },
    ],
    homework: {
      deed: 'Write the plan for your home energy report',
      how: '1. Write your project question and choose the home or room. 2. Gather twelve months of electric and gas bills from the utility website or from whoever pays. Write the monthly kWh and therms. 3. Find the floor area. Compute the yearly energy use intensity as in class. 4. Copy the data sheet from the board and fill in what you know. 5. Put the next three sittings on a calendar and write your safety limits at the bottom. Keep the page for the next lesson.',
      link: 'https://www.eia.gov/energyexplained/',
    },
  },

  // ───────────────────────── 14 ─────────────────────────
  {
    id: 'arch301-14',
    title: 'Your project: measure, log and calculate',
    minutes: 14,
    goals: [
      'Take temperature readings you can trust and log them in a table',
      'Make a window inventory and compute its heat loss',
      'Hunt drafts, watch the sun and list the lights, safely',
    ],
    steps: [
      {
        say: "Today is collection day. Your plan is in hand, so now you measure. The skill is not clever math. It is taking the same reading the same way each time.",
        board: {
          title: 'Your Project: Do It',
          lines: [
            'Measure the same way every time',
            'Log it. Do not trust memory.',
            'Write the units next to every number',
            'Keep raw readings apart from your estimates',
          ],
        },
      },
      { say: "Start with temperatures. Take readings at three spots, three times a day, for two days. That is eighteen numbers, enough to show a pattern." },
      {
        say: "Here is the table. Copy it onto your data sheet before you start.",
        board: {
          title: 'The temperature log',
          lines: [
            'Date and time',
            'Outdoor temperature from a weather page at the same time',
            'Air at the room’s center, chest height',
            'Air 1 ft from the window, and in the coldest corner',
            'Notes: sun on the window? heat on? door open?',
          ],
        },
      },
      { say: "A thermometer measures its own temperature, not the air's. Keep it from sun, lamps, vents and your hand, and wait five minutes before you read." },
      {
        check: {
          ask: 'Which reading is the most trustworthy room-air temperature?',
          replies: ['A thermometer on the sunny window sill, read at once', 'One held in your hand while you read it', 'One left in the shade at chest height for five minutes', 'One taped above a lamp'],
          right: 2,
          why: 'Shade, chest height and a few minutes to settle give the air temperature. Sun, a warm hand or a lamp heat the instrument and give a false number.',
        },
      },
      {
        say: "Next the window inventory. Walk the home and list every window. Measure the glass in inches, then change to square feet.",
        board: {
          title: 'The window inventory',
          lines: [
            'Which wall it faces, from a phone compass',
            'Width × height in inches ÷ 144 = square feet',
            'One pane or two? A phone light shows a reflection per pane',
            'U-factor if the label is on the glass or the frame',
            'If unknown, use R-1 for one pane and R-2 for two',
          ],
        },
      },
      {
        check: {
          ask: 'A window is 36 inches wide and 48 inches tall. What is its glass area in square feet?',
          replies: ['1,728 ft²', '84 ft²', '4 ft²', '12 ft²'],
          right: 3,
          why: '36 × 48 = 1,728 square inches. A square foot is 144 square inches, so 1,728 ÷ 144 = 12 ft². Forgetting to divide leaves you with square inches.',
        },
      },
      { say: "Your own inventory will have more windows than this. A small table on one page is far less error-prone than numbers in your head." },
      {
        solve: {
          title: 'Heat lost through a window inventory',
          prompt: 'Your table shows two north windows of 12 ft² each and one south window of 30 ft². All are double-pane at U-0.5. At a 40°F temperature difference, how many BTU per hour do the windows lose? Use `Q = U × A × ΔT`.',
          answer: 1080,
          tolerance: 5,
          unit: 'BTU/hr',
          hints: [
            'Total area = 12 + 12 + 30 = 54 ft².',
            'Q = 0.5 × 54 × 40.',
          ],
          solution: 'Total area = 12 + 12 + 30 = 54 ft². Q = U × A × ΔT = 0.5 × 54 × 40 = 1,080 BTU per hour. In kilowatts that is 1,080 ÷ 3,412 = 0.32 kW.',
          after: '1,080 BTU an hour for all the windows. Your own table will give your own number.',
        },
      },
      { say: "Draft hunting is next. On a windy or cold day, hold a tissue strip near window edges, outside-wall outlets, doors and the attic hatch from the floor." },
      { say: "Never use a flame or incense, and do not go into the attic. Write down each place where the tissue moves, and how strongly." },
      {
        say: "Sun and light are the last two logs. They take only a few minutes each and they feed the project's last lesson.",
        board: {
          title: 'Sun and light logs',
          lines: [
            'When does direct sun reach each window? Note the time.',
            'Which windows overheat in the afternoon?',
            'List each lamp: watts, lumens, hours a day',
            'Take a photo of any spot you want to remember',
          ],
        },
      },
      {
        lab: {
          title: 'Taking a reading you can trust',
          at: 1,
          intro: "Come to the wall section. Soren will show you the three readings that fool most beginners. The room is 70°F.",
          steps: [
            {
              do: 'Hang a thermometer on the sunlit window frame',
              see: 'It reads 78°F, eight degrees above the room. Sunshine heated the thermometer itself. Move it into the shade and it falls to 70°F.',
            },
            {
              do: 'Point the infrared thermometer at the bare aluminum frame',
              see: 'It reads 62°F, though the metal is really about 45°F on this cold day. Shiny bare metal mirrors the warm room around it, so the reading is wrong.',
            },
            {
              do: 'Stick masking tape on the frame and read the tape',
              ask: 'Why does the tape give a better reading?',
              replies: ['Tape is a better insulator', 'A dull surface radiates truthfully, so the reading is right', 'The tape is warmer than the frame'],
              right: 1,
              why: 'A dull surface gives off its heat honestly, and the camera reads it correctly. Shiny metal does not, which is why thermographers tape it over.',
            },
            {
              do: 'Read the room thermometer after one minute, then after ten',
              see: 'At one minute it still shows 74°F from the warm hand that held it. At ten minutes it shows the true 70°F. Patience is part of the method.',
            },
          ],
          record: 'In your own words: which reading trap would you most likely fall into?',
          after: 'A log is only as good as its readings. Shade, tape and patience make them trustworthy.',
        },
      },
      {
        explain: {
          ask: 'Explain why you should keep raw readings apart from your calculations and estimates.',
          look: ['raw', 'measured', 'estimate', 'assumption', 'check', 'trust'],
          model: 'Raw readings are facts you took. Estimates rest on assumptions. If they are kept apart, you can recheck the numbers, change an assumption, and show a reader which is which.',
        },
      },
      { pause: "Any questions? If you cannot find a number, write unknown and move on. A gap is a finding." },
      { say: "Photograph anything you may want to remember: a gap, a cold corner, a window label. A photo is a second record when a number looks odd later." },
      { say: "Your homework today is the collecting. Take your time over two days, and bring home every table you filled in." },
      { say: "Next time we check the numbers against your bills, find where the heat really goes and rank what to fix first." },
    ],
    recap: [
      'Take temperatures at set spots and times, out of sun and away from heat, and wait five minutes. Log the outdoor temperature at the same moment.',
      'List every window with its wall, size and panes. Heat loss through windows is Q = U × A × ΔT, with a rough R-1 or R-2 when you do not know the U.',
      'Hunt drafts with tissue, never flame. Log sun times and lamps. Keep raw readings separate from estimates, and write unknown when you do not know.',
    ],
    words: [
      { term: 'data log', means: 'a table of readings taken at set times and places' },
      { term: 'inventory', means: 'a complete list of what a building has, such as every window' },
      { term: 'raw data', means: 'readings exactly as taken, before any calculation' },
      { term: 'emissivity', means: 'how truthfully a surface gives off heat, which an infrared thermometer relies on' },
      { term: 'settle time', means: 'the minutes a thermometer needs before it shows the true temperature' },
    ],
    homework: {
      deed: 'Collect the measurements for your home energy report',
      how: '1. Keep the temperature log for two days: three spots, three times a day, outdoor temperature each time, thermometer in the shade. 2. Walk the home and make the window inventory: wall, size in square feet, panes. 3. On a windy or cold day, hunt drafts with a tissue strip. 4. Note when sun reaches each window. 5. List each lamp with watts and daily hours. 6. Take photos. Do not enter an attic, open a panel or use a flame. Keep all tables and photos in one folder.',
    },
  },

  // ───────────────────────── 15 ─────────────────────────
  {
    id: 'arch301-15',
    title: 'Your project: check the numbers and rank the fixes',
    minutes: 14,
    goals: [
      'Add up a whole-home heat loss estimate and compare it with the bills',
      'Test one shaky assumption to see if the answer changes',
      'Rank improvements by simple payback and by comfort',
    ],
    steps: [
      {
        say: "You have measurements. Now you ask the hard question: do my numbers agree with reality? A check is how you earn the right to make a recommendation.",
        board: {
          title: 'Your Project: Check It',
          lines: [
            'Add up the whole-home loss',
            'Compare it with the bills',
            'Test one shaky assumption',
            'Rank the fixes by payback and comfort',
          ],
        },
      },
      {
        say: "The estimate is a sum. Each surface loses area divided by R, per degree. Add the leaks, then turn it into a year with degree days.",
        board: {
          title: 'The whole-home estimate',
          lines: [
            'For each surface: UA = area ÷ R (BTU/hr per °F)',
            'Walls + ceiling + floor + windows + doors',
            'Leaks: UA = 0.018 × ACH × volume',
            'Annual heat lost = 24 × HDD × total UA',
            'Divide by efficiency to compare with the fuel bought',
          ],
        },
      },
      { say: "That 0.018 is the heat in a cubic foot of air for one degree. Without a blower door, guess the natural rate at about 0.2 to 0.5 air changes an hour." },
      {
        say: "A worked case: a two-story house with 14,400 ft³ inside, in a 5,400 HDD town, with a 90 percent furnace.",
        board: {
          title: 'Worked case, UA by part',
          lines: [
            'Walls 75 · ceiling 26 · windows 75 · floor 77 · doors 10',
            'Leaks: 0.018 × 0.35 × 14,400 = 91',
            'Total UA = 354 BTU/hr per °F',
            'Annual loss = 24 × 5,400 × 354 = 45.9 million BTU',
            'At 90%: about 510 therms of gas for heat',
          ],
        },
      },
      {
        check: {
          ask: 'In the worked case, which single item is the largest part of the loss?',
          replies: ['The walls', 'The windows', 'The air leaks', 'The ceiling'],
          right: 2,
          why: 'The leaks are 91 of 354, about 26 percent, more than any other part. They are also among the cheapest things to fix.',
        },
      },
      {
        solve: {
          title: 'Heat lost to air leaks',
          prompt: 'A house has 14,400 ft³ of air and a blower door reading of 7 ACH50. Its natural leakage is about ACH50 ÷ 20. At a 40°F temperature difference, how many BTU per hour does it lose to leaks? Use `Q = 0.018 × ACH × volume × ΔT`.',
          answer: 3629,
          tolerance: 20,
          unit: 'BTU/hr',
          hints: [
            'Natural ACH = 7 ÷ 20 = 0.35.',
            'Q = 0.018 × 0.35 × 14,400 × 40.',
          ],
          solution: 'Natural ACH = 7 ÷ 20 = 0.35. Q = 0.018 × 0.35 × 14,400 × 40 = 3,629 BTU per hour. The ÷ 20 rule is rough: it varies with height and wind.',
          after: 'About 3,629 BTU an hour, at 40 degrees. The leaks are not small.',
        },
      },
      {
        say: "Now the check against reality. The bills include hot water and cooking, so subtract the summer base. Then compare what is left with your estimate.",
        board: {
          title: 'Checking against the bill',
          lines: [
            'Find the average gas use of a summer month',
            'Multiply by 12: that is the non-heating base',
            'Yearly gas minus the base = gas used for heat',
            'Compare it with your calculated therms',
            'Within about 30%: good for an estimate',
          ],
        },
      },
      {
        check: {
          ask: 'A year uses 600 therms of gas. Summer months average 12 therms each. About how many therms went to heating?',
          replies: ['12', '144', '456', '588'],
          right: 2,
          why: 'The base is 12 × 12 = 144 therms. Heating is 600 − 144 = 456. Your calculation of 510 is about 12 percent high, a good match for an estimate.',
        },
      },
      {
        say: "When the numbers disagree, do not force them. Look for the cause. Most gaps come from a short list.",
        board: {
          title: 'When the numbers disagree',
          lines: [
            'Check units first: BTU, kWh and therms',
            'Re-check the R-values you guessed, above all walls',
            'Re-check the leak number: it is the roughest',
            'Remember the thermostat and the hours you are home',
            'A gap you can explain is better than a perfect match',
          ],
        },
      },
      { say: "Do not hide a disagreement. Write it in the report: the calculation says 510 therms, the bills say about 456, and here is my guess why." },
      { say: "Next, test one assumption. Change the shakiest number by 20 percent and see whether your ranking changes. If it does not, your conclusion is sturdy." },
      {
        say: "Ranking has two measures. Simple payback is cost divided by yearly savings. But comfort and health count too, and payback ignores them.",
        board: {
          title: 'Ranking the fixes',
          lines: [
            'Simple payback = cost ÷ savings per year',
            'Short payback goes first: sealing, weatherstripping',
            'Long payback needs another reason: comfort, health, age',
            'Mark each: do it yourself, ask the landlord, hire a pro',
            'Ask your utility about free audits and rebates',
          ],
        },
      },
      {
        solve: {
          title: 'The payback of an attic job',
          prompt: 'An attic air-sealing and insulation job costs $1,500 and is estimated to save 125 therms of gas a year at $1.50 a therm. What is the simple payback in years?',
          answer: 8,
          tolerance: 0.1,
          unit: 'years',
          hints: [
            'Yearly savings = 125 × $1.50.',
            'Payback = cost ÷ yearly savings.',
          ],
          solution: 'Yearly savings = 125 × $1.50 = $187.50. Payback = $1,500 ÷ $187.50 = 8 years. A rebate would shorten it, and a warmer room has value the number leaves out.',
          after: 'Eight years, before any rebate. Compare each fix by the same measure, then add comfort.',
        },
      },
      {
        check: {
          ask: 'Weatherstripping costs $40 and saves $30 a year. Attic work: $1,500, saves $190. New windows: $9,000, save $200. Which has the shortest payback?',
          replies: ['Attic work, at about 8 years', 'New windows, at 45 years', 'Weatherstripping, at about 1.3 years', 'All the same'],
          right: 2,
          why: '$40 ÷ $30 is about 1.3 years. Attic work is $1,500 ÷ $190 = about 8 years and windows are $9,000 ÷ $200 = 45 years. Cheap fixes first, big ones when something else justifies them.',
        },
      },
      {
        note: {
          prompt: 'Which of your assumptions is shakiest? Write how you would test it, and how much your answer would move if it were 20 percent off.',
          example: 'The wall R-value is a guess. If it is 20 percent lower, wall loss rises 25 percent, to about the size of the leaks. So I will call the two close.',
        },
      },
      { pause: "Any questions? The checks are what separate an estimate from a guess. Ask about any step." },
      { say: "Comfort belongs in the ranking too. A floor you can stand on in winter is worth something a payback number cannot show. Say so in the report." },
      { say: "Many utilities run free or low-cost home energy audits and rebates. Check yours before you pay anyone, and compare their findings with yours." },
      { say: "Your homework is this check done on your own data. Next time you write it all up in one page and decide where it goes." },
    ],
    recap: [
      'Add each surface’s area ÷ R, add the leaks (0.018 × ACH × volume), then annual loss is 24 × HDD × total UA. Divide by efficiency to find the fuel.',
      'Check against the bills: subtract the summer base from yearly use. Within about 30 percent is fine. If not, check units, R guesses and leaks first.',
      'Rank fixes by simple payback (cost ÷ yearly savings), then add comfort and health. Cheap sealing usually leads, and windows rarely pay back quickly.',
    ],
    words: [
      { term: 'UA', means: 'a surface’s area divided by its R-value: heat loss per degree, in BTU per hour' },
      { term: 'simple payback', means: 'the cost of a fix divided by the money it saves each year' },
      { term: 'sensitivity check', means: 'changing one assumption to see whether the answer changes' },
      { term: 'summer base', means: 'fuel used for hot water and cooking, with no heating' },
      { term: 'rebate', means: 'money a utility or government returns for an efficiency upgrade' },
    ],
    homework: {
      deed: 'Check your estimate against your bills and rank your fixes',
      how: '1. Make a table of your surfaces: area and R-value for walls, ceiling, floor, windows and doors, using guesses where needed. Compute UA for each and add them, plus leaks if you can guess an ACH. 2. Find annual loss with 24 × your town’s HDD × total UA. 3. Compare with your bills using the summer-base method. 4. Change your shakiest assumption by 20 percent and see if the ranking holds. 5. List five improvements with a cost guess, a savings guess, the payback, and who should do each.',
    },
  },

  // ───────────────────────── 16 ─────────────────────────
  {
    id: 'arch301-16',
    title: 'Your project: finish the report and show it',
    minutes: 13,
    goals: [
      'Write the one-page report with the answer first and honest limits',
      'Describe the project on a résumé and in an interview truthfully',
      'Choose what to learn next in building energy work',
    ],
    steps: [
      {
        say: "This is the last lesson of the class. Your report is nearly done. Today you turn it into one page that a busy person can read in a minute.",
        board: {
          title: 'Your Project: Finish and Show',
          lines: [
            'One page, answer first',
            'Three numbers a reader can remember',
            'A ranked list with costs and who does what',
            'Honest limits in plain sight',
          ],
        },
      },
      {
        say: "Here is the layout. The reader gets the answer in the first lines and the details only if they want them.",
        board: {
          title: 'The one-page report',
          lines: [
            'Title, your name, the date and the address or room',
            'Summary: your question and your answer, in two sentences',
            'Three key numbers',
            'Ranked list: fix, cost, yearly saving, payback, who does it',
            'Method and limits, in small print at the bottom',
          ],
        },
      },
      { say: "Pick three numbers. For example: 510 therms a year for heat, leaks a quarter of the loss, and a $1,500 attic job paying back in eight years." },
      {
        check: {
          ask: 'Which summary sentence is honest about a self-done estimate?',
          replies: ['This audit proves I will cut my bill by 40 percent.', 'I estimate leaks cause a quarter of my heat loss, and I will check next winter’s bills.', 'My home wastes huge amounts of energy.', 'The fixes will pay for themselves in a year.'],
          right: 1,
          why: 'It says estimate, gives a number and says how the claim will be tested. The others promise a result you cannot know or use no number.',
        },
      },
      { say: "Keep the page plain: one font, short lines, a small table for the ranked list. A reader should find your answer without scrolling or hunting." },
      { say: "The limits section is not an apology. It says what you measured, what you assumed and what you could not see, such as the insulation inside the walls." },
      { say: "It also names what a professional should check: a blower door test, combustion safety on gas appliances, and anything electrical or on the roof." },
      { say: "Now show it. Give it to your landlord, a parent or whoever pays the bills. Ask for one comment. A utility's free audit can double-check yours." },
      {
        say: "Where does a project like this go? Three places. In each one you describe it truthfully and briefly.",
        board: {
          title: 'Where the project lives',
          lines: [
            'Résumé: one or two bullets with a number',
            'Portfolio: the PDF page, two photos, the calculation sheet',
            'Interview: a sixty-second story',
            'Always say estimated when it is estimated',
            'Never claim savings you did not measure',
          ],
        },
      },
      { say: "A résumé bullet starts with a strong verb, says what you did, and gives a number and a result. Be honest about what you calculated and measured." },
      {
        code: {
          title: 'One résumé bullet',
          kind: 'write',
          prompt: 'Write one or two résumé bullets of 20 to 55 words about your home energy project. Include at least one number, say what you estimated, and name the home or room. Start with a verb and avoid empty words.',
          starter: 'Responsible for looking at my home’s energy.',
          tests: [
            { name: '20 to 55 words', words: [20, 55] },
            { name: 'Includes a number', uses: '\\d' },
            { name: 'Says what was estimated', uses: 'estimat', flags: 'i' },
            { name: 'Names the home or room', uses: 'home|house|apartment|room', flags: 'i' },
            { name: 'No empty words', lacks: '\\b(responsible for|passionate|hard-working|expert|synergy)\\b', flags: 'i' },
          ],
          hints: [
            'Start with a verb like analyzed, logged, measured or ranked.',
            'Say what you did and give a number: the square feet, the months of bills or the share of loss.',
            'Say estimated for anything you calculated rather than measured.',
          ],
          solution: 'Analyzed a year of utility bills and logged room temperatures in a 2,000 ft² home, then estimated that air leaks caused about 26 percent of its heat loss. Ranked five fixes by simple payback and wrote a one-page report for the owner.',
          review: 'The professor looks for a verb, a real number, honest wording about estimates and no empty words.',
          after: 'A verb, a number and the word estimated. That bullet is true, specific and easy to defend.',
        },
      },
      {
        check: {
          ask: 'An interviewer asks, "Did your fixes work?" You only estimated. What is the best honest answer?',
          replies: ['Yes, they saved a lot.', 'I have not made them yet. I estimated the savings and plan to compare winter bills.', 'I cannot say, it was only homework.', 'They worked because the math was right.'],
          right: 1,
          why: 'It is true, shows you know the difference between an estimate and a result, and says how you would learn the truth. Interviewers value that more than a big claim.',
        },
      },
      {
        say: "Your sixty-second story has four parts: the situation, the task, what you did and the result, with its limits. Practice it out loud once.",
        board: {
          title: 'The sixty-second story',
          lines: [
            'Situation: a cold room and rising bills',
            'Task: find the cause and rank the fixes',
            'Action: bills, a log, a window inventory, a calculation',
            'Result: leaks were largest, and here is the plan',
            'Limits: estimates, not measurements',
          ],
        },
      },
      {
        solve: {
          title: 'The size of the prize',
          prompt: 'Your three fixes are estimated to save 4.2 million BTU of the 28 million BTU your home uses for heat in a year. What percent of heating energy is that?',
          answer: 15,
          tolerance: 0.2,
          unit: 'percent',
          hints: [
            'Percent = saving ÷ total.',
            '4.2 ÷ 28 = 0.15.',
          ],
          solution: '4.2 ÷ 28 = 0.15, which is 15 percent. A fraction of the whole is easier to remember than a raw number of BTU, so put it in your summary.',
          after: 'Fifteen percent. Say estimated, and put the percent in the report’s three numbers.',
        },
      },
      {
        say: "What next? This class gave you the base. Take AE 301 for loads and moisture, AE 302 for electricity and light, and ARCH 302 for how practice works.",
        board: {
          title: 'What to learn next',
          lines: [
            'AE 301, AE 302 and ARCH 302 on this peak',
            'RESNET HERS rater: rating new and existing homes',
            'BPI Building Analyst: auditing existing homes',
            'LEED Green Associate and Passive House consultant paths',
            'Each has fees and prerequisites: read the sponsor’s site',
          ],
        },
      },
      {
        explain: {
          ask: 'In about sixty seconds of your own words, say what your project found, how you know and what you would do next.',
          look: ['estimate', 'bills', 'measured', 'leaks', 'rank', 'next'],
          model: 'I studied my home with a year of bills, a temperature log and a window list. I estimated that leaks are the biggest loss, so I ranked sealing first and plan to check next winter’s bills.',
        },
      },
      { pause: "Any questions? About the project, the résumé, or what comes next in this field? Ask now." },
      { say: "That is Environmental Systems. You can read a climate, shape a building for the sun, count escaping heat and choose the smallest machine for the job." },
    ],
    recap: [
      'A one-page report puts the answer first, shows three numbers, ranks the fixes with costs and who does each, and states its limits plainly.',
      'On a résumé, use a verb, a number and the word estimated. In an interview, tell a sixty-second story and never claim savings you did not measure.',
      'Next steps: AE 301, AE 302 and ARCH 302, and credentials such as HERS rater, BPI Building Analyst, LEED Green Associate or Passive House consultant.',
    ],
    words: [
      { term: 'executive summary', means: 'the short opening of a report that gives the answer first' },
      { term: 'portfolio', means: 'a collection of your work you can show to an employer' },
      { term: 'limitations', means: 'the part of a report that says what it did not measure or could not see' },
      { term: 'HERS rater', means: 'a certified professional who rates a home’s energy performance' },
      { term: 'BPI', means: 'Building Performance Institute, which certifies home energy auditors' },
    ],
    homework: {
      deed: 'Finish your one-page report and show it to one person',
      how: '1. Write the one-page report: summary, three key numbers, a ranked list of fixes with cost, saving, payback and who does each, and a limits section. 2. Save it as a PDF with one or two photos and your calculation sheet behind it. 3. Show it to your landlord, a parent or a friend and write down one comment. 4. Write your résumé bullet and say your sixty-second story out loud once, timing it. Keep it all in one folder.',
      link: 'https://www.resnet.us/',
    },
  },
];

export const EXAM = [
  {
    ask: 'A day has a high of 52°F and a low of 32°F. With a base of 65°F, how many heating degree days is that?',
    replies: ['13', '23', '33', '42'],
    right: 1,
    why: 'The average is (52 + 32) ÷ 2 = 42°F. HDD = 65 − 42 = 23. Using the high alone, or the average itself, are common slips.',
  },
  {
    ask: 'A room is held at 72°F, but a person sitting by the window feels cold. The glass surface reads 50°F. What is the best explanation?',
    replies: ['The humidity is too high', 'The air is too still', 'The person is radiating heat to the cold glass', 'The person’s clothing is too light'],
    right: 2,
    why: 'Comfort depends on surface temperatures as well as air. A cold window draws heat from the body by radiation, so air at 72°F does not feel warm.',
  },
  {
    ask: 'At 35°N latitude, near March 20, what is the sun’s altitude at noon? Declination is about 0° then.',
    replies: ['55°', '35°', '78.5°', '31.5°'],
    right: 0,
    why: 'Altitude = 90° − latitude + declination = 90 − 35 + 0 = 55°. In June it would be 78.5°, and in December 31.5°.',
  },
  {
    ask: 'A designer in the northern U.S. wants a lot of glass for winter sun, shaded easily in summer. Which side should face it?',
    replies: ['North', 'East', 'West', 'South'],
    right: 3,
    why: 'South glass sees the low noon sun in winter and the high noon sun in summer, which a short overhang can block. East and west sun is low and hard to shade.',
  },
  {
    ask: 'A 3 ft overhang sits at the top of a south window. At noon the sun is 60° high (tan 60° is about 1.7). About how far down does its shadow reach?',
    replies: ['1.8 ft', '3 ft', '5.1 ft', '9 ft'],
    right: 2,
    why: 'Shade depth = projection × tan(altitude) = 3 × 1.7 = 5.1 ft. The higher the sun, the deeper the shade.',
  },
  {
    ask: 'A 200 ft² wall has R-20. It is 70°F inside and 20°F outside. How much heat flows through it per hour?',
    replies: ['200 BTU/hr', '500 BTU/hr', '1,000 BTU/hr', '2,000 BTU/hr'],
    right: 1,
    why: 'Q = A × ΔT ÷ R = 200 × 50 ÷ 20 = 500 BTU per hour. Doubling the R would halve it.',
  },
  {
    ask: 'A wall is stuffed with R-13 batts yet tests close to R-11 as a whole. What is the main reason?',
    replies: ['Heat flows through the studs, which bridge the insulation', 'Batts lose their R-value in winter', 'Drywall adds heat', 'Wind cools the batts'],
    right: 0,
    why: 'The studs are about R-4, a path of much less resistance. About a quarter of the wall is framing, and heat chooses the easy way through it.',
  },
  {
    ask: 'A blower door test reports 4 ACH50 for a house. What does that number tell you?',
    replies: ['The house has four furnaces', 'The windows are four times too big', 'The insulation has an R-value of 4', 'The house leaks air: four air changes an hour at 50 pascals'],
    right: 3,
    why: 'A blower door pulls the house to −50 pascals and measures how much air leaks in. ACH50 is the air changes per hour at that pressure. Lower is tighter.',
  },
  {
    ask: 'A heat pump runs at COP 4 and delivers 12 kWh of heat. How much electricity does it use?',
    replies: ['48 kWh', '12 kWh', '3 kWh', '8 kWh'],
    right: 2,
    why: 'COP is heat out divided by energy in. 12 ÷ 4 = 3 kWh. Resistance heating would need 12 kWh.',
  },
  {
    ask: 'Why does a very airtight new house need a mechanical ventilation system?',
    replies: ['Fresh air by fan keeps carbon dioxide, odors and moisture in check', 'Tight houses make their own fresh air', 'Leaks are required by the building code', 'Ventilation adds R-value'],
    right: 0,
    why: 'A leaky house gets fresh air by accident. A tight one does not, so air must be supplied on purpose, ideally with heat recovery to save energy.',
  },
  {
    ask: 'A town’s November mean is 43°F. Using base 65°F, about how many heating degree days does that 30-day month have?',
    replies: ['22', '660', '1,290', '1,950'],
    right: 1,
    why: 'Each day is about 65 − 43 = 22 HDD, and 22 × 30 = 660. The number 22 is only one day. Using 43 × 30 forgets to subtract from 65.',
  },
  {
    ask: 'A south window is 5 ft tall and the overhang sits 1 ft above its top. At June noon the sun is about 76° high (tan 76° ≈ 4.0). What projection shades the whole window?',
    replies: ['0.25 ft', '1.0 ft', '1.25 ft', '1.5 ft'],
    right: 3,
    why: 'The shadow must reach the gap plus the window: 1 + 5 = 6 ft. Projection = 6 ÷ 4.0 = 1.5 ft. Using only the window height gives 1.25 ft and leaves the bottom foot of glass sunny.',
  },
  {
    ask: 'A wall has two paths side by side: 75 percent of its area at R-20 and 25 percent at R-10. What is its whole-wall R-value?',
    replies: ['R-16', 'R-17.5', 'R-15', 'R-20'],
    right: 0,
    why: 'Average U, not R. U = 0.75 ÷ 20 + 0.25 ÷ 10 = 0.0625, so R = 16. Averaging R gives 17.5, which is too high because it hides the weaker path.',
  },
  {
    ask: 'A 500 ft² surface at R-20 sits in a town with 6,000 heating degree days. About how many BTU does it lose in a year? Use A × 24 × HDD ÷ R.',
    replies: ['150,000', '1,500,000', '3,600,000', '72,000,000'],
    right: 2,
    why: '500 × 24 × 6,000 ÷ 20 = 3,600,000 BTU. The figure 72,000,000 forgets to divide by R.',
  },
  {
    ask: 'Sealing an attic hatch and the gaps at the top of the walls costs $600 and should save $150 a year in heating. What is the simple payback?',
    replies: ['2 years', '4 years', '6 years', '15 years'],
    right: 1,
    why: 'Simple payback is cost divided by yearly savings: $600 ÷ $150 = 4 years. It leaves out comfort and any rebate.',
  },
  {
    ask: 'Why do professionals check gas appliances before running a blower door test?',
    replies: ['Pulling the house to low pressure can draw exhaust back into the living space', 'Blower doors can damage gas lines', 'Gas appliances are used to measure leakage', 'The code forbids testing at night'],
    right: 0,
    why: 'A blower door lowers the house pressure, which can pull flue gas, including carbon monoxide, back into the rooms. Pros test combustion safety first.',
  },
  {
    ask: 'A hot-climate client wants west glass. Two windows have the same U-factor. Which label number should be lower to let in less of the sun’s heat?',
    replies: ['VT', 'Air leakage', 'Frame width', 'SHGC'],
    right: 3,
    why: 'SHGC is the share of the sun’s heat the glass lets in. VT is about visible light and air leakage is about drafts, so neither sets solar heat gain.',
  },
  {
    ask: 'Your load calculation says 28,000 BTU per hour. A contractor proposes a 5-ton unit. What is the best first step?',
    replies: ['Accept it, since bigger is safer', 'Order the unit and test it afterward', 'Ask in writing for his Manual J and the assumptions behind it', 'Reject it by phone without a reason'],
    right: 2,
    why: 'A written request for his load calculation settles it with facts and keeps a record. A 5-ton unit is far above 2.33 tons and would short-cycle.',
  },
  {
    ask: 'You are starting a home energy project. What should you gather first as your baseline?',
    replies: ['A new thermostat', 'Twelve months of utility bills', 'A quote for new windows', 'A blower door fan'],
    right: 1,
    why: 'Bills show how much energy the home uses now. Every later change is measured against that baseline. A quote or a purchase comes only after you know the problem.',
  },
  {
    ask: 'Which résumé bullet is honest for an energy study you did on your own home?',
    replies: ['Estimated from bills and calculations that air leaks caused about a quarter of heat loss in my home', 'Cut my home energy use by 40 percent', 'Saved homeowners thousands of dollars', 'Certified energy auditor'],
    right: 0,
    why: 'It says estimated, gives a number and names the home. The other lines claim results you did not measure or a certification you do not hold.',
  },
];
