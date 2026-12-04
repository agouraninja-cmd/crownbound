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
];
