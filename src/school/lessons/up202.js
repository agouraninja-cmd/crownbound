// UP 202 — Transportation Planning. Professor Linus Hoekstra, the Model City (the
// Sawtooth Studios, Keystone). Why people travel and how they choose a mode, street
// design for every user, transit service (frequency, span, coverage), and parking,
// induced demand and the money. Its stations: 0 the demonstration table (the street
// photograph), 1 the model city (wood blocks), 2 the map table (stacked layers;
// Marco, the city planner). Delphine, the neighborhood advocate, stands near the
// model city. The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'up202-1',
    title: 'Why we travel: trips, modes and land use',
    minutes: 13,
    goals: [
      'Explain travel as a need that comes from where things are',
      'Estimate the trips a new development will make',
      'Say how density, mix and design change how people travel',
    ],
    steps: [
      {
        say: 'Welcome back. I have not owned a car in fifteen years, and I still get everywhere. Today: why people travel, and why they choose how they do.',
        board: {
          title: 'UP 202 · Lesson 1: Why we travel',
          lines: [
            'Travel is a means, not an end',
            'Trips and modes',
            'Estimating trips',
            'Land use shapes travel',
          ],
        },
      },
      { say: 'Nobody wants to ride a bus for its own sake. People want the job, the grocery store, the school. Travel is the price of reaching them.' },
      { say: 'Economists call this derived demand. Move the destinations and you change the travel. Planning land and planning transport are one job.' },
      {
        say: 'A trip is one movement from an origin to a destination for a purpose. Home to work is one trip. Work back home is another.',
        board: {
          title: 'Trips and modes',
          lines: [
            'Trip: one one-way movement for one purpose',
            'Purposes: work, school, shopping, errands, social',
            'Modes: walk, bike, bus, train, car (alone or shared)',
            'Mode share: percent of trips on each mode',
          ],
        },
      },
      { say: 'Commuting is only a minority of trips. Errands, school, shopping and visits add up to much more, so plans can’t think only of rush hour.' },
      {
        say: 'To forecast travel, planners often use four steps. Each answers one question about a trip.',
        board: {
          title: 'The four-step model',
          lines: [
            '1. Generation: how many trips start and end here?',
            '2. Distribution: where do they go?',
            '3. Mode choice: how do people go?',
            '4. Assignment: which streets or routes do they use?',
          ],
        },
      },
      { say: 'Step one is a multiplication. A trip rate says how many trips a kind of building makes in a day. Multiply it by the homes, jobs or square feet.' },
      { say: 'The standard rates come from counts at real buildings, gathered by traffic engineers. One house makes roughly 9 to 10 car trips on a weekday.' },
      { say: 'An apartment makes fewer trips per home, since households are smaller. Traffic studies for a new project start with exactly this multiplication.' },
      { say: 'Roads are built for the busiest hour, the peak hour. That is often around ten percent of the day’s traffic, and it is what makes jams.' },
      {
        solve: {
          title: 'Trips from a new neighborhood',
          prompt: 'A new subdivision has 240 homes. Use 10 car trips per home per weekday, and assume the peak hour carries 10% of the day’s trips. How many car trips in the peak hour?',
          answer: 240,
          unit: 'trips',
          hints: [
            'First find the day’s trips: homes times trips per home.',
            '240 × 10 = 2,400 trips a day. The peak hour is 10% of that.',
          ],
          solution: 'Daily trips = 240 homes × 10 = 2,400. Peak hour = 10% × 2,400 = 240 car trips. That is about one car every 15 seconds, a steady stream.',
          after: 'A real traffic study uses measured rates and adjusts them, but it starts with this same arithmetic.',
        },
      },
      {
        say: 'Why do some places have fewer car trips? Land use. Researchers name the main levers with the letter D.',
        board: {
          title: 'The Ds of land use and travel',
          lines: [
            'Density: more people near each stop and shop',
            'Diversity: homes, jobs and shops mixed together',
            'Design: sidewalks, short blocks, safe crossings',
            'Destinations: how many places you can reach',
            'Distance to transit: how far to a stop',
          ],
        },
      },
      { say: 'Walking is a matter of time. A quarter mile is a five-minute walk, a common limit for errands. A mile takes 20 minutes; few do that daily.' },
      {
        check: {
          ask: 'A new apartment complex sits one mile from the nearest shop, with no sidewalk on the connecting road. What will most residents do?',
          replies: [
            'Walk, because a mile is short',
            'Drive, because the distance and road design make walking hard',
            'Bike, since there is no traffic',
            'Take transit, since none is needed',
          ],
          right: 1,
          why: 'A 20-minute walk along a road with no sidewalk fails on distance and design. People choose the mode that is easiest, which here is the car.',
        },
      },
      {
        lab: {
          title: 'Seventy-two people, three ways',
          at: 0,
          intro: 'Come to the demonstration table. On the wall is the street photograph from Münster, Germany. One street, shown three times.',
          steps: [
            {
              do: 'Look at the street full of cars',
              see: 'Seventy-two people fill the street, each in a car. The cars run the full block, bumper to bumper, with no room for much else.',
            },
            {
              do: 'Look at the same people on one bus',
              see: 'The same seventy-two people fit on a single bus, which takes up only a small stretch of the street. The rest of the street is empty.',
            },
            {
              do: 'Look at the same people on bicycles',
              ask: 'On bicycles, the seventy-two people take up less street than the cars did, but more than the bus. What does that tell you?',
              replies: [
                'Modes differ a lot in how much street each person needs',
                'Bikes are always best',
                'The street was built wrong',
              ],
              right: 0,
              why: 'Cars are the most space-hungry way to move a person, buses the least, bikes in between. The mode mix decides how much street a city needs.',
            },
            {
              do: 'Count what the empty space could hold',
              see: 'In the bus picture, the freed street could be a park, a bus lane, wide sidewalks or housing. The photograph shows a choice, not only a traffic count.',
            },
          ],
          record: 'In your own words: what does this photograph say about how much street a city needs?',
          after: 'That poster was made in 1991. It is still how planners explain the cost of the car in one glance.',
        },
      },
      {
        check: {
          ask: 'Of 500 commuters, 340 drive alone, 60 carpool, 50 take transit, 25 bike and 25 walk. What is the transit mode share?',
          replies: ['5%', '10%', '12%', '50%'],
          right: 1,
          why: 'Mode share = trips on that mode ÷ all trips. 50 ÷ 500 = 0.10, or 10%. The 340 drive-alone commuters are 68%.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why is travel called “derived demand,” and what does that mean for land use?',
          look: ['destinations', 'derived', 'land use', 'trips', 'distance'],
          model: 'People travel to reach things, not for its own sake. So the number and length of trips depend on where homes, jobs and shops are. Change land use, and you change travel.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Travel is derived demand: people want the destinations, so land use shapes trips.',
      'Trip generation is a rate times a count, such as 10 trips per home; roads are sized for the peak hour.',
      'Mode share is the percent of trips on each mode; modes use very different amounts of street per person.',
      'Density, diversity, design, destinations and distance to transit shape how people travel.',
    ],
    words: [
      { term: 'derived demand', means: 'a need that exists because of something else, as travel comes from wanting destinations' },
      { term: 'trip', means: 'one one-way movement from an origin to a destination' },
      { term: 'mode', means: 'a way of traveling, such as walking, biking, bus or car' },
      { term: 'mode share', means: 'the percent of trips made by each mode' },
      { term: 'trip generation', means: 'estimating the trips a place makes, as a rate times a count' },
      { term: 'peak hour', means: 'the busiest hour of traffic, used to size roads' },
    ],
    homework: {
      deed: 'Keep a one-day trip log',
      how: 'For one day, write down every trip you take: where from, where to, why, how, how long and how far. At the end, count the trips, work out your mode share, and note which trips could have been walked or biked in under 15 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'up202-2',
    title: 'Streets for everyone: lanes, sidewalks and safety',
    minutes: 13,
    goals: [
      'Read and lay out a street cross-section',
      'Explain why speed decides who survives a crash',
      'Name tools that make a street safer',
    ],
    steps: [
      {
        say: 'A street is the biggest public space most cities own. Today we cut one in half, like a cake, and look at what is inside.',
        board: {
          title: 'UP 202 · Lesson 2: Streets for everyone',
          lines: [
            'The right-of-way and the cross-section',
            'What streets are for',
            'Speed and survival',
            'Tools for safer streets',
          ],
        },
      },
      { say: 'The right-of-way is the full width a city owns for a street, from building face to building face. Everything on the street shares that one width.' },
      {
        say: 'Streets do two jobs that conflict: they move people, and they give access to places. Planners sort them by how they balance the two.',
        board: {
          title: 'Street types',
          lines: [
            'Arterial: moves many people far; few driveways',
            'Collector: gathers traffic from local streets',
            'Local street: access to homes; slow and quiet',
            'More movement means less access, and the reverse',
          ],
        },
      },
      {
        say: 'A cross-section is the street seen end-on, like a slice. Each part has a typical width.',
        board: {
          title: 'Typical widths',
          lines: [
            'Sidewalk: 5 to 6 ft clear, and wider downtown',
            'Planting or furniture strip: 4 to 6 ft',
            'Bike lane: about 5 ft; protected lane 6 to 7 ft',
            'Travel lane: 10 to 11 ft in cities (12 on highways)',
            'Parking lane: 7 to 8 ft',
          ],
        },
      },
      { say: 'These vary, so check your city’s standards. Federal accessibility rules need at least 4 feet of clear sidewalk; most cities want more.' },
      { say: 'A Complete Street is designed for everyone: people walking, biking, using wheelchairs, riding the bus or driving. Many cities now require it.' },
      { say: 'Bike lanes come in kinds. Paint alone makes a bike lane. A protected lane adds a barrier: posts, a curb or parked cars. More people ride on them.' },
      {
        say: 'Now safety. When a car hits a person, speed decides the outcome. Energy rises with the square of speed, so twice the speed is four times the energy.',
        board: {
          title: 'Speed and survival',
          lines: [
            'Energy grows with speed squared: twice as fast, 4× energy',
            'At about 20 mph, most struck pedestrians survive',
            'At about 40 mph, about half die',
            'Higher speed also means longer stopping distance',
            'So the best safety tool is lower speed',
          ],
        },
      },
      { say: 'Studies find a struck pedestrian’s chance of dying rises from about 1 in 10 near 20 to 25 mph to about half near 40. Figures vary; the curve is steep.' },
      {
        check: {
          ask: 'A street’s speed goes from 20 mph to 40 mph. What happens to the crash energy and to the odds a struck pedestrian dies?',
          replies: [
            'The energy roughly doubles and the odds rise a little',
            'The energy roughly quadruples and the odds rise a lot',
            'Nothing changes much',
            'The energy halves',
          ],
          right: 1,
          why: 'Energy goes with the square of speed: 2² = 4. The risk of death climbs steeply, from about one in ten toward one in two. Speed is the biggest lever.',
        },
      },
      {
        say: 'Designers set speed by design, not just signs. Narrower lanes, curb extensions, raised crosswalks and roundabouts slow drivers and protect walkers.',
        board: {
          title: 'Tools for safer streets',
          lines: [
            'Curb extensions: shorten the crossing',
            'Raised crosswalks and speed humps: slow cars',
            'Crossing islands: cross one direction at a time',
            'Roundabouts: fewer, slower conflicts than signals',
            'Road diet: fewer travel lanes, more room for people',
          ],
        },
      },
      { say: 'A road diet turns a four-lane street into three lanes: one each way and a center turn lane. The freed width can hold bike lanes or wider sidewalks.' },
      { say: 'Federal studies find road diets cut crashes, often with little loss of capacity where traffic is moderate. Check the traffic counts first.' },
      {
        check: {
          ask: 'A town wants to cut crashes on a four-lane street with no center turn lane. Which change fits a road diet?',
          replies: [
            'Make it three lanes: one each way and a center turn lane, adding bike lanes',
            'Add two more travel lanes',
            'Raise the posted speed limit',
            'Remove the crosswalks',
          ],
          right: 0,
          why: 'A four-lane to three-lane road diet removes lane-changing conflicts and frees width for bikes and sidewalks. The other options add speed or risk.',
        },
      },
      {
        solve: {
          title: 'How much room is left?',
          prompt: 'A street has a 60 ft right-of-way. You will fit two 6-ft sidewalks, two 5-ft bike lanes and two 11-ft travel lanes. How many feet are left for parking and planting?',
          answer: 16,
          unit: 'feet',
          hints: [
            'Add what you have placed: sidewalks, bike lanes, travel lanes.',
            '12 + 10 + 22 = 44 ft placed. Subtract from 60.',
          ],
          solution: 'Sidewalks 2 × 6 = 12. Bike lanes 2 × 5 = 10. Travel lanes 2 × 11 = 22. Total 44 ft. 60 − 44 = 16 ft left, enough for two 8-ft parking lanes or wide planting strips.',
          after: 'Sixteen feet is the whole fight: parking, trees, a turn lane, or wider sidewalks. Every foot is a choice.',
        },
      },
      {
        lab: {
          title: 'Redrawing a street with blocks',
          at: 1,
          intro: 'Come over to the model city. Delphine’s street is 60 feet wide with four car lanes and nothing else. Let’s redo the cross-section.',
          steps: [
            {
              do: 'Lay out the street as it is',
              see: 'Four 12-foot travel lanes make 48 feet. Narrow sidewalks fill the remaining 12. No bike lane, no trees, no place to cross except at the corners.',
            },
            {
              do: 'Check its speed',
              see: 'With four wide lanes and an open view, cars run at 40 mph even though the sign says 30. Delphine says a child was hurt at the crossing last year.',
            },
            {
              do: 'Make it a road diet',
              ask: 'You turn two lanes into one center turn lane and two bike lanes. What happens to safety, in general?',
              replies: [
                'Fewer crashes and slower speeds, with some loss of lanes',
                'More crashes, because there are fewer lanes',
                'No change at all',
              ],
              right: 0,
              why: 'Road diets cut crashes in many studies, since they remove the lane-changing and weaving that cause them. Capacity matters, so check traffic counts first.',
            },
            {
              do: 'Add a curb extension and island',
              see: 'The crossing shrinks from 48 feet to about 36, and a refuge in the middle lets a child cross one direction at a time. Drivers see her sooner too.',
            },
          ],
          record: 'In your own words: which one change would you make first on a street you know, and why?',
          after: 'You moved wood blocks. A city does it with paint and concrete, usually in a few weeks.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why is lowering speed the single best way to make a street safer?',
          look: ['speed', 'energy', 'crash', 'survive', 'stopping'],
          model: 'Crash energy grows with the square of speed, and drivers need more distance to stop. At higher speed a struck person is far more likely to die, so slowing cars saves the most lives.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'The right-of-way is the full width shared by all users; the cross-section shows how it is divided.',
      'Typical widths: sidewalk 5 to 6 ft, travel lane 10 to 11 ft, bike lane about 5 ft, parking 7 to 8 ft.',
      'Energy rises with the square of speed; the chance a struck pedestrian dies climbs steeply above about 25 mph.',
      'Curb extensions, raised crossings, islands, roundabouts and road diets make streets safer.',
    ],
    words: [
      { term: 'right-of-way', means: 'the full width of land a city holds for a street and its sidewalks' },
      { term: 'cross-section', means: 'a street drawn end-on, showing every lane and walk across its width' },
      { term: 'Complete Street', means: 'a street designed for walking, biking, transit and driving' },
      { term: 'protected bike lane', means: 'a bike lane with a barrier between it and cars' },
      { term: 'road diet', means: 'reducing travel lanes to make room for other users and slow traffic' },
      { term: 'curb extension', means: 'a bulge of curb that shortens a crossing and slows turns' },
    ],
    homework: {
      deed: 'Measure and sketch a street near you',
      how: 'Pick a street near home. Pace out or measure each part (sidewalk, lane, parking, bike lane, if any), or use a city map tool to measure. Sketch the cross-section with widths. Then write down one change you would make and what space it would use.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'up202-3',
    title: 'Transit that works: frequency, span and coverage',
    minutes: 13,
    goals: [
      'Judge a route by its frequency, span and coverage',
      'Work out an average wait and the buses a route needs',
      'Explain the tradeoff between ridership and coverage',
    ],
    steps: [
      {
        say: 'Transit succeeds or fails on three questions: where does it go, when does it come, and how late does it run? Today is about all three.',
        board: {
          title: 'UP 202 · Lesson 3: Transit that works',
          lines: [
            'Frequency: how often?',
            'Span: from when to when?',
            'Coverage: where does it go?',
            'Speed, and how many buses it takes',
          ],
        },
      },
      { say: 'A bus once an hour is nearly useless to anyone with another choice. A bus every ten minutes you can just walk out and catch. That is frequency.' },
      {
        say: 'Frequency is measured by headway: the minutes between buses. If you arrive at random, you wait on average half the headway.',
        board: {
          title: 'Headway and waiting',
          lines: [
            'Headway: minutes between buses',
            'Average wait = headway ÷ 2 (random arrival)',
            'Every 30 min: average wait 15 min',
            'Every 10 min: average wait 5 min',
            'At about 10–15 min, people stop checking schedules',
          ],
        },
      },
      { say: 'Span is the hours of service, from the first bus to the last. A nurse on a night shift needs a bus at midnight, not only at rush hour.' },
      { say: 'Coverage is how many homes and jobs are near a stop. A common rule of thumb is a quarter mile to a bus stop and a half mile to a rail station.' },
      {
        say: 'Here is the hard part. A transit budget is fixed. Spread over many routes, each comes seldom. Focus on a few and some people have none.',
        board: {
          title: 'Ridership vs coverage',
          lines: [
            'Ridership goal: put buses where many people ride',
            'Coverage goal: put some bus near everyone',
            'More of one means less of the other',
            'Every agency chooses a balance, in public',
          ],
        },
      },
      { say: 'Delphine’s bus is a coverage route: once an hour, so her street has some service. A ridership route on the main street would come every ten minutes.' },
      {
        check: {
          ask: 'A route’s buses come every 20 minutes. If you arrive at random, what is your average wait?',
          replies: ['5 minutes', '10 minutes', '20 minutes', '40 minutes'],
          right: 1,
          why: 'Average wait = headway ÷ 2 = 10 minutes. You could wait nothing or the full 20, and the average is the middle.',
        },
      },
      { say: 'Many riders have no car at all. For them, service that is frequent and runs late is not a convenience, it is how they reach work and school.' },
      { say: 'Speed matters too. City buses average only around 10 to 12 miles per hour, since they stop often, share lanes with cars and wait at lights.' },
      { say: 'Faster options: stops farther apart, bus-only lanes, signals that favor the bus, and paying before boarding so all doors can be used.' },
      { say: 'Bus rapid transit, or BRT, bundles those ideas into a bus that works like a train. Rail costs much more but carries more on the busiest corridors.' },
      {
        say: 'Now a fleet question. A bus does a full round trip, rests at the end, and starts over. That whole loop is the cycle time.',
        board: {
          title: 'How many buses?',
          lines: [
            'Cycle time = round trip + layover',
            'Buses needed = cycle time ÷ headway',
            'Round trip 60 min + 10 min layover = 70 min',
            'Headway 10 min → 70 ÷ 10 = 7 buses',
          ],
        },
      },
      {
        solve: {
          title: 'Buses for a faster route',
          prompt: 'A route’s round trip takes 54 minutes, plus a 6-minute layover at the end. The agency wants buses every 10 minutes. How many buses does the route need?',
          answer: 6,
          unit: 'buses',
          hints: [
            'Cycle time is the round trip plus the layover.',
            '54 + 6 = 60 minutes. Divide by the 10-minute headway.',
          ],
          solution: 'Cycle time = 54 + 6 = 60 min. Buses needed = 60 ÷ 10 = 6 (round up if it is not a whole number). To run every 5 minutes it would need 12 buses, so doubling frequency doubles the fleet and drivers.',
          after: 'That doubling is why frequency is expensive, and why agencies fight over where to spend it.',
        },
      },
      {
        check: {
          ask: 'An agency has money for 12 more buses. Which choice puts the money toward the ridership goal?',
          replies: [
            'Add a new hourly route to a quiet neighborhood',
            'Run the busiest corridor every 5 minutes instead of every 10',
            'Extend the route to a distant new subdivision',
            'Cut all late-night service',
          ],
          right: 1,
          why: 'Frequency on a corridor with lots of riders carries the most people per dollar. The hourly route and the extension are coverage choices.',
        },
      },
      {
        lab: {
          title: 'Bus lines on the income map',
          at: 2,
          intro: 'Come over to the map table. Marco will stack the bus lines over the household income map. Watch who is served and how well.',
          steps: [
            {
              do: 'Draw a quarter-mile ring around every stop',
              see: 'Most of the city turns blue. A few gaps show on the east side and in the new subdivision, but coverage looks decent on the map.',
            },
            {
              do: 'Color each route by how often it runs',
              see: 'Only two routes are thick lines: every 10 minutes. Most routes are thin lines: every 30 or 60 minutes. The map now looks very different.',
            },
            {
              do: 'Add the income layer',
              ask: 'The lowest-income tracts are served by hourly routes only. What does that tell you?',
              replies: [
                'Coverage looks fine, but frequency may leave them poorly served',
                'They have the best service',
                'Income does not matter for transit',
              ],
              right: 0,
              why: 'A stop on the map is not the same as a service people can use. An hourly bus means waits of up to an hour, each way, for a simple errand.',
            },
            {
              do: 'Check the span',
              see: 'The last bus on those hourly routes leaves at 7 PM. Anyone who works a late shift cannot ride home. Coverage, frequency and span all count.',
            },
          ],
          record: 'In your own words: why can a bus route be on the map and still not work for the people near it?',
          after: 'A good service map shows frequency and hours, not just lines.',
        },
      },
      {
        explain: {
          ask: 'In your own words: what is the tradeoff between ridership and coverage in a transit budget?',
          look: ['frequency', 'coverage', 'ridership', 'budget', 'routes'],
          model: 'With a fixed budget, spreading buses over many routes gives coverage but each route is infrequent. Concentrating them on busy corridors gives frequent service and more riders, but leaves some areas without.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Frequency (headway), span (hours of service) and coverage (what is near a stop) decide whether transit is useful.',
      'Average wait is half the headway; people stop checking schedules once buses come every 10 to 15 minutes.',
      'Buses needed = (round trip + layover) ÷ headway, so doubling frequency doubles the fleet.',
      'A fixed budget forces a choice between ridership (frequent routes) and coverage (some service everywhere).',
    ],
    words: [
      { term: 'headway', means: 'the minutes between buses or trains on a route' },
      { term: 'span of service', means: 'the hours from the first trip to the last trip each day' },
      { term: 'coverage', means: 'how many homes and jobs are within walking distance of a stop' },
      { term: 'cycle time', means: 'a vehicle’s whole round trip plus its layover' },
      { term: 'bus rapid transit', means: 'a bus service with its own lanes, quick boarding and few stops (BRT)' },
      { term: 'layover', means: 'the rest a bus takes at the end of a route before starting back' },
    ],
    homework: {
      deed: 'Grade a real bus route',
      how: 'Pick a bus route near you from your transit agency’s website. Write down its headway at rush hour, midday and evening, the hours of the first and last trips, and the days it runs. Work out the average wait in each case and decide if you could rely on it.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'up202-4',
    title: 'Parking, induced demand and paying for it all',
    minutes: 14,
    goals: [
      'Explain what parking requirements do to a city and its housing',
      'Explain induced demand and why wider roads rarely cure traffic',
      'Name how transportation is paid for, and who pays',
    ],
    steps: [
      {
        say: 'Last lesson of the transportation class, and it is about two things drivers rarely see: the parking and the price. Both shape every city.',
        board: {
          title: 'UP 202 · Lesson 4: Parking, induced demand, paying',
          lines: [
            'Parking requirements',
            'Induced demand',
            'Pricing the road',
            'Who pays for it all',
          ],
        },
      },
      { say: 'Every car trip ends in a parking space, and a car sits parked most of the day. Zoning codes decide how many spaces each new building must have.' },
      { say: 'These are parking minimums. A code might ask for two spaces per house, one and a half per apartment, or one per 250 square feet of shop floor.' },
      {
        say: 'Spaces take room. One space, with its share of the aisle, uses about 300 to 350 square feet. A space costs thousands on a lot, far more in a garage.',
        board: {
          title: 'The size of a space',
          lines: [
            'Stall about 9 × 18 ft = 162 sq ft',
            'With aisle and edges: about 300 to 350 sq ft each',
            'One acre = 43,560 sq ft',
            'A garage space costs tens of thousands of dollars',
          ],
        },
      },
      { say: 'The cost lands on renters and shoppers, built into rent and the price of a sandwich, car or no car. That is how minimums raise housing costs.' },
      {
        solve: {
          title: 'The acres a code demands',
          prompt: 'A code requires 1.5 spaces per apartment. A building has 60 apartments. Use 325 sq ft per space and 43,560 sq ft per acre. How many acres of parking, to the nearest hundredth?',
          answer: 0.67,
          tolerance: 0.04,
          unit: 'acres',
          hints: [
            'Spaces needed = apartments × 1.5. Then multiply by 325 for square feet.',
            '90 spaces × 325 = 29,250 sq ft. Divide by 43,560.',
          ],
          solution: 'Spaces = 60 × 1.5 = 90. Area = 90 × 325 = 29,250 sq ft. 29,250 ÷ 43,560 = 0.67 acres of land, taken before a single apartment is built on it.',
          after: 'Two-thirds of an acre of asphalt for 60 households. That land could hold a dozen more homes.',
        },
      },
      { say: 'Many cities now rethink the rules. Buffalo ended parking minimums citywide in 2017 and Minneapolis in 2021. Many more have changed theirs since.' },
      { say: 'Other tools: parking maximums, one lot shared by buildings with different peak times, and pricing street parking so a few spaces stay open.' },
      {
        check: {
          ask: 'A developer wants to build 60 apartments near a train station but the code demands 90 spaces. Which change helps most for housing?',
          replies: [
            'Raising the minimum to 120 spaces',
            'Letting the developer build fewer spaces and spend the land on homes',
            'Requiring free parking for all residents',
            'Banning apartments near the station',
          ],
          right: 1,
          why: 'Near a station fewer residents need cars. Dropping the minimum lets the same land hold more homes, and the developer decides how much parking the market wants.',
        },
      },
      {
        say: 'Now traffic. A highway jams, so the state widens it. It clears for a year or two. Then it fills up again. That is induced demand.',
        board: {
          title: 'Induced demand',
          lines: [
            'Wider road → trips cheaper and faster',
            'People drive more, farther, and at new times',
            'Some switch from transit to driving; homes appear farther out',
            'Traffic returns to about where it was',
          ],
        },
      },
      { say: 'It has been measured. A well-known study of U.S. metro areas found miles driven rise about one for one with new lane-miles. Drivers fill capacity.' },
      { say: 'Congestion is demand meeting limited road at the peak hour. Roads that are free at the point of use get filled. A price makes drivers weigh the trip.' },
      { say: 'London began a congestion charge in 2003, Stockholm tried one in 2006, New York began in 2025. Where it works, traffic falls and money funds transit.' },
      {
        say: 'Who pays for all of this? A mix. The federal gas tax is 18.4 cents a gallon and has not changed since 1993, so it buys less every year.',
        board: {
          title: 'Paying for transportation',
          lines: [
            'Fuel taxes: federal and state, per gallon',
            'Sales taxes, often voter-approved for transit',
            'Fares and tolls: paid by the people who use it',
            'Federal and state grants, and bonds repaid over time',
            'General city funds pay for most local streets',
          ],
        },
      },
      { say: 'Efficient and electric cars pay less fuel tax per mile, so many states study fees by the mile. User fees never covered the roads in full.' },
      {
        check: {
          ask: 'A city widens a congested arterial from four lanes to six. Five years later it is jammed again. What best explains this?',
          replies: [
            'The engineers built it wrong',
            'Induced demand: the new capacity attracted more driving',
            'Population fell',
            'Drivers got worse',
          ],
          right: 1,
          why: 'Faster, cheaper trips draw more trips, longer trips and new development, until the road is as crowded as before. The extra lanes cost money and the jam came back.',
        },
      },
      {
        lab: {
          title: 'The parking lot block',
          at: 1,
          intro: 'Come over to the model city. This block is a surface parking lot for a 60-apartment building. Let’s see what else the land could do.',
          steps: [
            {
              do: 'Measure the lot',
              see: 'The lot holds 90 cars and covers about two-thirds of an acre. Much of it sits empty during the day, and the building’s door is a long walk away.',
            },
            {
              do: 'Count what the space could hold',
              see: 'You stack wooden blocks into townhomes. At roughly 18 homes per acre, the same land fits about a dozen, with small yards, within easy walking of the main street.',
            },
            {
              do: 'Ask what the residents lose',
              ask: 'If residents have fewer parking spaces, what could keep their lives working?',
              replies: [
                'Good transit, walkable shops, and shared or priced parking',
                'Nothing: they must buy more cars',
                'Longer roads',
              ],
              right: 0,
              why: 'Fewer spaces only works where daily needs are close and transit runs often. The parking rule and the land use have to be changed together.',
            },
            {
              do: 'Trace the loop',
              see: 'Wide roads and big lots spread places out. Spread-out places need cars. Cars need roads and lots. Each step feeds the next, and a planner can break the loop at any link.',
            },
          ],
          record: 'In your own words: how does parking connect to housing costs and to how far apart things are?',
          after: 'Parking looks like a detail of the code. It is one of the biggest decisions a city makes about its shape.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does widening a congested road often fail to fix traffic for long?',
          look: ['induced', 'demand', 'capacity', 'trips', 'congestion'],
          model: 'More lanes make driving faster and cheaper, which attracts new trips, longer trips and new development. Traffic rises to fill the new capacity, so congestion returns.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Parking minimums set how many spaces a building must have; each space uses 300 to 350 sq ft and raises costs for everyone.',
      'Cities such as Buffalo and Minneapolis ended minimums; other tools are shared and priced parking.',
      'Induced demand: added road capacity attracts more driving until congestion returns.',
      'Transportation is paid for by fuel taxes, sales taxes, fares, tolls, grants and general funds; pricing can manage demand.',
    ],
    words: [
      { term: 'parking minimum', means: 'a code rule requiring a certain number of parking spaces for a building' },
      { term: 'induced demand', means: 'extra driving that appears because new road capacity makes trips easier' },
      { term: 'congestion pricing', means: 'a charge for driving into a busy area at busy times' },
      { term: 'vehicle miles traveled', means: 'the total miles all vehicles drive, often shortened to VMT' },
      { term: 'fuel tax', means: 'a tax per gallon that helps pay for roads' },
      { term: 'shared parking', means: 'one lot used by buildings whose busy times differ' },
    ],
    homework: {
      deed: 'Count the parking around one block',
      how: 'Pick a block with a store or apartments. Count the parking spaces (pace the lot, or use a satellite map), multiply by 325 sq ft, and compare with the building’s footprint. Then look up your city’s parking minimum for that use and say whether the lot has more than the code requires.',
    },
  },
  // ───────────────────────── 5 ─────────────────────────
  {
    id: 'up202-5',
    title: 'Trip counts: from rates to people to peak hour',
    minutes: 13,
    goals: [
      'Turn a trip rate into daily and peak-hour car trips',
      'Convert people and mode shares into vehicle trips',
      'Catch the usual mistakes in a trip estimate',
    ],
    steps: [
      {
        say: 'Welcome to the practice unit. In unit one you met the four-step model. Today you do the arithmetic that starts it, on a realistic project.',
        board: {
          title: 'UP 202 · Practice: trip counts',
          lines: [
            'Rate × size = trips a day',
            'Daily trips × peak share = peak-hour trips',
            'People × mode share ÷ occupancy = vehicles',
            'Then: check the estimate for mistakes',
          ],
        },
      },
      { say: 'Here is the case. A developer proposes 100 apartments on a lot near a bus line. The neighbors ask the question they always ask: how much traffic?' },
      {
        say: 'You answer with a chain, and each link is a number you can defend. Write the chain down once and you can reuse it for any building.',
        board: {
          title: 'The chain, with this case',
          lines: [
            '100 apartments × 6 trips = 600 trips a day',
            'Peak hour about 9% → 54 trips in the peak hour',
            'Most of those are people leaving in the morning',
            'Rates come from the ITE manual or local counts',
          ],
        },
      },
      { say: 'The 6 is an assumed rate for class. Real studies take rates from the ITE Trip Generation Manual, which lists measured rates by land use.' },
      { say: 'Now you try one. Use the same method, but a different building: a small office, where the rate is per thousand square feet instead of per home.' },
      {
        solve: {
          title: 'Peak hour for a small office',
          prompt: 'An office has 30,000 sq ft. Use 10 car trips per 1,000 sq ft per weekday, and a peak hour that carries 12% of the day’s trips. How many car trips in the peak hour?',
          answer: 36,
          unit: 'trips',
          hints: [
            'Rate is per 1,000 sq ft. 30,000 sq ft is 30 of those units.',
            '30 × 10 = 300 trips a day. Take 12% of 300.',
          ],
          solution: '30,000 sq ft = 30 units of 1,000. Daily trips = 30 × 10 = 300. Peak hour = 12% × 300 = 36 car trips.',
          after: 'Notice the units. The rate was per 1,000 square feet, not per square foot. That slip is common.',
        },
      },
      { say: 'Next link: people, not cars. A rate may count car trips, but a planner may know people and mode shares. Then you convert.' },
      {
        say: 'Say 2,000 people-trips a day, and 70% go by car. Cars often carry more than one person, so divide by occupancy, the average people per car.',
        board: {
          title: 'People to vehicles',
          lines: [
            '2,000 person trips × 70% by car = 1,400 by car',
            'Occupancy 1.25 people per car',
            '1,400 ÷ 1.25 = 1,120 vehicle trips',
            'The other 30% walk, bike and ride transit',
          ],
        },
      },
      {
        check: {
          ask: 'A district makes 3,000 person trips a day. 60% go by car at 1.5 people per car. How many car trips is that?',
          replies: ['1,200', '1,800', '2,700', '1,500'],
          right: 0,
          why: '3,000 × 0.60 = 1,800 people in cars. Divide by 1.5 people per car: 1,200 car trips. Dividing is right because each car carries several people.',
        },
      },
      { say: 'Now the traps. First: a trip rate counts trip ends at the driveway. A car entering and then leaving is two trips, one in and one out.' },
      { say: 'Second: pass-by trips. A gas station draws people already driving past. The driveway counts them, but the street network gets no new car.' },
      { say: 'Third: the wrong rate. Rates from a suburban site with no bus can overstate a building near a station. Planners then adjust, and explain why.' },
      {
        say: 'Fourth: a weekday rate used for a weekend, or an evening peak used for a school that peaks in the morning. Match the rate to the question.',
        board: {
          title: 'Four traps in a trip estimate',
          lines: [
            'Units: per home is not per 1,000 sq ft',
            'Trip ends: in and out are two trips',
            'Pass-by trips: counted at the driveway, not new',
            'Wrong rate: a site unlike yours, or the wrong peak',
          ],
        },
      },
      {
        check: {
          ask: 'A gas station’s driveway counts 800 trips a day, and 40% are pass-by. How many NEW trips does the street network gain?',
          replies: ['800', '320', '480', '40'],
          right: 2,
          why: 'Pass-by trips were already on the street. 40% of 800 is 320, so the new trips are 800 − 320 = 480. The driveway still sees all 800.',
        },
      },
      { say: 'Write your result as a sentence a neighbor can read: “About 54 more cars in the busiest hour, roughly one a minute.” Numbers need plain words.' },
      {
        lab: {
          title: 'Stack the trips on the map',
          at: 2,
          intro: 'Come to the map table. Marco has the 100-apartment lot on the screen. We will test the estimate against the street around it.',
          steps: [
            {
              do: 'Show the lot and the streets around it',
              see: 'The lot sits on a two-lane collector. A bus stops one block away. Two small shops stand across the street.',
            },
            {
              do: 'Add the 54 peak-hour trips',
              see: 'Marco sends them out onto the collector, mostly toward the highway. Fifty-four cars in an hour is about one a minute, busy but not a jam.',
            },
            {
              do: 'Read the estimate with the bus line on',
              ask: 'The bus runs every 15 minutes, one block away. How should this change your estimate?',
              replies: [
                'Perhaps a few fewer car trips than a rate from a site with no transit; say so and show why',
                'Double the trips, because buses add traffic',
                'Ignore the bus, because rates are exact',
              ],
              right: 0,
              why: 'Good service can trim car use a little, but never assume a big cut without evidence. State the adjustment and the reason so a reader can argue with it.',
            },
          ],
          record: 'In your own words: which number in the chain is least certain, and how would you check it?',
          after: 'An estimate is a claim you can defend, not a prediction carved in stone.',
        },
      },
      {
        note: {
          prompt: 'Write the chain from rate to peak-hour trips for a building you know, with your own guess at each number.',
          example: 'A 20-home cul-de-sac: 20 × 9 = 180 trips a day, 10% in the peak is 18 an hour.',
        },
      },
      { pause: 'Any questions? Hold V to talk, or type them. Trip counts are where most arguments about a project start.' },
    ],
    recap: [
      'Trips a day = rate × size; peak-hour trips = daily trips × the peak share.',
      'Car trips = person trips × car share ÷ occupancy, so people and cars are never the same number.',
      'Watch units, trip ends, pass-by trips and rates from a place unlike yours.',
      'State every assumption so a reader can check it and argue with it.',
    ],
    words: [
      { term: 'trip rate', means: 'the average trips a building of a given use makes, per home or per 1,000 sq ft' },
      { term: 'peak hour', means: 'the busiest hour of traffic in a day, often the one roads are sized for' },
      { term: 'vehicle occupancy', means: 'the average number of people riding in each car' },
      { term: 'pass-by trip', means: 'a stop made on a trip already passing by, so not a new trip on the street' },
      { term: 'trip end', means: 'one arrival or one departure at a site, the unit most rates count' },
    ],
    homework: {
      deed: 'Count the trips past one spot for 15 minutes',
      how: '1. Pick a quiet spot where you can sit or stand safely on a sidewalk or in a park, in daylight. 2. For 15 minutes tally people walking, people on bikes, cars, and buses passing, in four columns. 3. Multiply by four for a rough hour, and write one sentence saying why it may be too high or low (time of day, weather). 4. Keep the tally sheet. Do not stand in the road or on private property.',
      link: 'https://www.census.gov/topics/employment/commuting.html',
    },
  },

  // ───────────────────────── 6 ─────────────────────────
  {
    id: 'up202-6',
    title: 'Cross-sections that really fit',
    minutes: 14,
    goals: [
      'Fit every element into a right-of-way and add up the width',
      'Spot the mistakes that make a street plan unbuildable',
      'Work out how long a walker needs to cross',
    ],
    steps: [
      {
        say: 'Unit one taught the pieces of a street. Today you fit them into a real width and find out what breaks when you squeeze.',
        board: {
          title: 'UP 202 · Practice: fitting a street',
          lines: [
            'Add up the widths, then check the total',
            'Things people forget to leave room for',
            'Crossing distance and crossing time',
            'Then redraw the street with blocks',
          ],
        },
      },
      { say: 'The case: a 66-foot right-of-way. The town wants two travel lanes, wide sidewalks, planting strips, and a bike lane each way. Can all of that fit?' },
      {
        say: 'Always draw, then add. Write each piece as a number across the width and total it. The total must not pass the right-of-way.',
        board: {
          title: 'Fitting a 66-ft right-of-way',
          lines: [
            'Sidewalks 2 × 6 = 12 ft',
            'Planting strips 2 × 4 = 8 ft',
            'Travel lanes 2 × 10 = 20 ft',
            'Buffered bike lanes 2 × (5 + 2) = 14 ft',
            'Total 54 ft, so 12 ft remain',
          ],
        },
      },
      { say: 'That 12 feet is the choice. Parking on one side takes about 8. A center turn lane takes 10 to 11. You cannot have both. That is the argument.' },
      { say: 'Draw it first, on paper. Ten seconds with a pencil beats ten minutes of arithmetic with a wrong turn in it, and neighbors can read a drawing.' },
      {
        solve: {
          title: 'Parking on one side',
          prompt: 'The 66-ft street above has 12 ft left after sidewalks, strips, lanes and buffered bike lanes. You add an 8-ft parking lane on one side. How many feet remain?',
          answer: 4,
          unit: 'feet',
          hints: [
            'Subtract the parking lane from what was left.',
            '12 − 8 = 4 feet.',
          ],
          solution: '12 ft remained. A parking lane takes 8 ft. 12 − 8 = 4 ft left, not enough for a turn lane, so left turns stay in the travel lane.',
          after: 'Four feet is also where designers hide a wider buffer. Every leftover foot is spent on something.',
        },
      },
      { say: 'Now the things people forget. First, the door zone. A cyclist beside a parked car can be hit by an opening door, so a lane there needs a buffer.' },
      { say: 'Second, fire and service trucks. Many fire codes want about 20 feet of clear width. Parking on both sides of a narrow street can break that.' },
      {
        say: 'Third, drainage, driveways and utilities. Water must reach the gutter, and poles, hydrants and trees need a home that is not the sidewalk.',
        board: {
          title: 'Room to leave for what people forget',
          lines: [
            'Door zone: about 3 ft between bikes and parked cars',
            'Fire access: often 20 ft of clear width',
            'Drainage: a slope to the gutter',
            'Poles, hydrants, trees: not in the 5-ft walking path',
          ],
        },
      },
      {
        check: {
          ask: 'A plan puts a 5-ft bike lane right beside parked cars with no buffer. What is the main problem?',
          replies: [
            'Cars cannot park there',
            'A cyclist can be hit by an opening car door',
            'The lane is too wide',
            'Buses cannot use it',
          ],
          right: 1,
          why: 'The door zone is the strip a door swings into. A buffer, or putting the bike lane between the curb and the parked cars, keeps riders out of it.',
        },
      },
      {
        say: 'Now the crossing. Distance is time. A traffic signal must give walkers enough time, and U.S. signal rules assume about 3.5 feet per second.',
        board: {
          title: 'Crossing time',
          lines: [
            'Time = distance ÷ walking speed',
            'Signal rules use about 3.5 ft per second',
            '48 ft ÷ 3.5 = 13.7 seconds',
            'Plan slower for children and wheelchair users',
          ],
        },
      },
      {
        solve: {
          title: 'Crossing time',
          prompt: 'A crossing is 48 feet curb to curb. Use 3.5 feet per second. How many seconds does a walker need to cross, to the nearest tenth?',
          answer: 13.7,
          tolerance: 0.2,
          unit: 'seconds',
          hints: [
            'Time = distance ÷ speed.',
            '48 ÷ 3.5 is a little under 14.',
          ],
          solution: 'Time = 48 ft ÷ 3.5 ft/s = 13.7 seconds. A child, a person with a cane or a wheelchair user may need more, so many places plan slower.',
          after: 'Almost fourteen seconds in a lane of traffic. Now you see why islands and extensions matter.',
        },
      },
      { say: 'Delphine has a test of her own: if you would not let a ten-year-old cross it alone, it is too wide or too fast for the street it is on.' },
      { say: 'A walk signal also needs a short head start so people can step off, often about 7 seconds. The crossing time comes after that, not instead of it.' },
      {
        check: {
          ask: 'Curb extensions cut that crossing from 48 ft to 36 ft. What is the new crossing time at 3.5 ft/s?',
          replies: ['About 7 seconds', 'About 10 seconds', 'About 14 seconds', 'About 18 seconds'],
          right: 1,
          why: '36 ÷ 3.5 is about 10.3 seconds. Shorter distance means shorter time exposed, and drivers see the walker earlier too.',
        },
      },
      {
        lab: {
          title: 'Squeeze the street',
          at: 1,
          intro: 'Come to the model city. Delphine has laid out a 60-foot street that fails the checks. Find what breaks.',
          steps: [
            {
              do: 'Lay out her plan',
              see: 'Two 6-ft sidewalks, two 11-ft lanes, parking both sides at 8 ft, and a 5-ft bike lane each side right against the parked cars. It adds to 60 ft exactly.',
            },
            {
              do: 'Check the door zone',
              see: 'The bike lanes touch the parked cars. A door opening would swing across the whole lane, so riders would stay out of the lane.',
            },
            {
              do: 'Check the fire truck',
              ask: 'With cars parked both sides, how much clear width is left between them?',
              replies: [
                '32 feet, the travel lanes plus both bike lanes, so a fire truck fits',
                '10 feet',
                '16 feet',
              ],
              right: 0,
              why: 'Two 11-ft travel lanes and two 5-ft bike lanes lie between the cars: 22 + 10 = 32 ft. Even the lanes alone give 22 ft, so the problem is the bike lanes, not the truck.',
            },
            {
              do: 'Fix it',
              see: 'You drop parking on one side. Of the freed 8 ft, 3 ft becomes a buffer beside the remaining parked cars and the rest widens the bike lanes. Riders are out of the door zone, and everything still adds to 60.',
            },
          ],
          record: 'In your own words: which check would you run first on any new street plan, and why?',
          after: 'Notice the plan added up perfectly and was still bad. Adding to the width is necessary, never enough.',
        },
      },
      { say: 'Notice how we worked: one check at a time, each with its own number. That is how you review any plan someone hands you at a counter.' },
      {
        explain: {
          ask: 'In your own words: why is a street plan that adds up to the right-of-way width still not necessarily a good plan?',
          look: ['door', 'fire', 'safety', 'buffer', 'width'],
          model: 'The pieces can total the width and still fail other checks: a bike lane in the door zone, too little clear width for a fire truck, no room for drainage or utilities, or crossings too long. Fit is the first test, not the last.',
        },
      },
      { pause: 'Any questions? Hold V to talk, or type them. Cross-sections are where a planner learns to say no with numbers.' },
    ],
    recap: [
      'Add every element across the width and compare with the right-of-way; what is left is the choice.',
      'A plan that adds up can still fail: door zones, fire access, drainage and utilities all need room.',
      'Crossing time = distance ÷ 3.5 ft/s; a shorter crossing means less time exposed.',
      'Redraw with blocks or paper first; every foot moved is a tradeoff.',
    ],
    words: [
      { term: 'door zone', means: 'the strip beside parked cars where an opening door can strike a cyclist' },
      { term: 'buffer', means: 'painted or physical space between a bike lane and traffic or parking' },
      { term: 'clear width', means: 'the width left open for moving traffic or emergency vehicles' },
      { term: 'crossing time', means: 'the seconds a walker needs to get across, found from distance and speed' },
      { term: 'curb extension', means: 'a bulge of curb that shortens a crossing and slows turning cars' },
    ],
    homework: {
      deed: 'Measure one crossing and work out its time',
      how: '1. Pick a street crossing you use. From the sidewalk, measure its length with a measuring wheel or tape, or use a map program’s distance tool. 2. Divide by 3.5 feet per second for the walking time. 3. If it has a signal, time the walk phase and the flashing hand together with your phone and compare. 4. Write the numbers and one sentence on whether it is long enough. Stay on the curb the whole time.',
      link: 'https://nacto.org/publication/urban-street-design-guide/',
    },
  },

  // ───────────────────────── 7 ─────────────────────────
  {
    id: 'up202-7',
    title: 'Transit math: door-to-door, boardings and cost',
    minutes: 13,
    goals: [
      'Add up a whole door-to-door trip by bus',
      'Work out boardings per hour and cost per boarding',
      'Explain how stop spacing trades speed for walking',
    ],
    steps: [
      {
        say: 'Unit one told you what makes transit work. Today you measure it, the way an agency does, in minutes and dollars.',
        board: {
          title: 'UP 202 · Practice: transit math',
          lines: [
            'Door-to-door time, not just ride time',
            'Boardings per revenue hour',
            'Cost per boarding',
            'Stop spacing: faster ride, longer walk',
          ],
        },
      },
      { say: 'Riders do not experience the ride alone. They experience the whole trip: the walk to the stop, the wait, the ride, the walk at the end.' },
      {
        say: 'Add the four parts. For the wait, use half the headway, as in unit one, because riders arrive at random.',
        board: {
          title: 'Door-to-door by bus',
          lines: [
            'Walk to stop: 6 min',
            'Wait: headway 15 ÷ 2 = 7.5 min',
            'Ride: 20 min',
            'Walk from stop: 4 min',
            'Total: 37.5 min',
          ],
        },
      },
      {
        say: 'Transfers are the quiet killer of transit trips. Each one adds a second wait, and a missed connection can double it.',
        board: {
          title: 'What a transfer costs',
          lines: [
            'A second wait: half the second headway',
            'A walk between stops, sometimes across a street',
            'A risk of missing the connection',
            'Frequent routes make transfers tolerable',
          ],
        },
      },
      { say: 'Compare that with driving, and be fair about it. A drive of 15 minutes also needs time to park and walk. Count those for the car too.' },
      {
        solve: {
          title: 'Door-to-door with a transfer',
          prompt: 'Walk 5 min. First bus: headway 20, ride 12 min. Transfer to a second bus: headway 10, ride 15 min. Walk 3 min. Use half the headway for each wait. Total minutes?',
          answer: 50,
          unit: 'minutes',
          hints: [
            'Two waits this time: 20 ÷ 2 and 10 ÷ 2.',
            'Walks 5 + 3, waits 10 + 5, rides 12 + 15.',
          ],
          solution: 'Walks 5 + 3 = 8. Waits 10 + 5 = 15. Rides 12 + 15 = 27. Total 8 + 15 + 27 = 50 minutes. A transfer adds a second wait.',
          after: 'Fifty minutes for what may be a 20-minute drive. Transfers are where trips are lost.',
        },
      },
      {
        check: {
          ask: 'Which change cuts the door-to-door time most for riders on the route with a 30-minute headway?',
          replies: [
            'Make buses 2 mph faster',
            'Run buses every 15 minutes',
            'Paint the buses brighter',
            'Move the stop one house over',
          ],
          right: 1,
          why: 'Halving the headway cuts the average wait from 15 to 7.5 minutes, more than a small speed gain saves. Frequency is time riders feel.',
        },
      },
      { say: 'Real numbers are public. U.S. agencies that take federal money report boardings and revenue hours to the National Transit Database.' },
      { say: 'Now the agency’s view. A bus run costs money by the hour. Revenue hours are the hours buses are in service, not the drive out of the garage.' },
      {
        say: 'Two numbers show what a route buys. Productivity is boardings per revenue hour. Cost per boarding is cost per hour divided by that.',
        board: {
          title: 'Productivity and cost',
          lines: [
            '3,600 boardings in a day, 90 revenue hours',
            'Boardings per revenue hour = 3,600 ÷ 90 = 40',
            'Cost $150 per revenue hour',
            'Cost per boarding = 150 ÷ 40 = $3.75',
          ],
        },
      },
      { say: 'These numbers are fictional for class. Real ones vary a lot. A busy city route may carry 40 or more an hour, and a rural coverage route far fewer.' },
      {
        solve: {
          title: 'Cost per boarding',
          prompt: 'A route has 1,200 boardings a day over 40 revenue hours. Each revenue hour costs $120. What is the cost per boarding, in dollars?',
          answer: 4,
          unit: 'dollars',
          hints: [
            'Boardings per revenue hour first: 1,200 ÷ 40.',
            '30 boardings an hour. Divide $120 by 30.',
          ],
          solution: 'Boardings per revenue hour = 1,200 ÷ 40 = 30. Cost per boarding = $120 ÷ 30 = $4.',
          after: 'Four dollars a boarding. A rider paying a $2 fare is covering half, and that is normal for transit.',
        },
      },
      { say: 'Careful: a low-productivity route may still be a lifeline for people with no car. Productivity informs a decision. It is not the decision.' },
      {
        check: {
          ask: 'A route has 2,000 boardings over 50 revenue hours. What is its productivity?',
          replies: ['25 boardings per hour', '40 boardings per hour', '50 boardings per hour', '100 boardings per hour'],
          right: 1,
          why: 'Productivity = boardings ÷ revenue hours = 2,000 ÷ 50 = 40 boardings per revenue hour.',
        },
      },
      { say: 'Cost per boarding is not profit. Almost no U.S. transit covers its costs from fares, and nobody expects a street to earn its keep either.' },
      { say: 'One more lever: stop spacing. Local buses often stop every two or three blocks. Every stop costs time to slow, open doors, load and pull out.' },
      {
        lab: {
          title: 'Thin out the stops',
          at: 2,
          intro: 'Come to the map table. Marco shows one route with its stops. We will see what removing some of them does.',
          steps: [
            {
              do: 'Count the stops on the route',
              see: 'There are 24 stops over 4 miles, about one every one-sixth of a mile. The bus loses about half a minute at each one, whether or not anyone gets on.',
            },
            {
              do: 'Remove eight of the least-used stops',
              see: 'Marco merges close stops: 24 become 16. At half a minute each that saves about 4 minutes on the whole trip.',
            },
            {
              do: 'Check who walks farther',
              ask: 'Some riders now walk a few blocks farther. What is the honest way to present this?',
              replies: [
                'Say both: most trips get faster, and some walks get longer',
                'Say only that the bus is faster',
                'Say nobody is affected',
              ],
              right: 0,
              why: 'A change helps some and costs others. Telling both sides builds trust, and checking who is hurt, such as older riders, is part of the job.',
            },
          ],
          record: 'In your own words: what do you gain and lose by moving bus stops farther apart?',
          after: 'Four minutes saved for every rider, on every trip, all day. That is why agencies do it.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does an agency look at door-to-door time and boardings per hour, not only the ride time?',
          look: ['wait', 'walk', 'riders', 'cost', 'time'],
          model: 'Riders feel the whole trip, including the walk, the wait and any transfer, so door-to-door time shows what service is like. Boardings per hour and cost per boarding show what each hour of service buys.',
        },
      },
      { pause: 'Any questions? Hold V to talk, or type them. This arithmetic is what a transit board argues about every budget cycle.' },
    ],
    recap: [
      'Door-to-door time = walk + wait (half the headway) + ride + walk, with a second wait for each transfer.',
      'Productivity = boardings ÷ revenue hours; cost per boarding = cost per revenue hour ÷ productivity.',
      'Stop spacing trades a faster ride for a longer walk; show both sides.',
      'Low productivity is an input to a decision, not the decision, since some routes are lifelines.',
    ],
    words: [
      { term: 'door-to-door time', means: 'the whole trip: walk to stop, wait, ride, and walk to the door' },
      { term: 'revenue hour', means: 'an hour a vehicle spends in service open to riders' },
      { term: 'boardings', means: 'the count of times riders get on a vehicle; a trip with a transfer counts twice' },
      { term: 'productivity', means: 'boardings per revenue hour, a measure of how busy a route is' },
      { term: 'stop spacing', means: 'the distance between bus stops along a route' },
    ],
    homework: {
      deed: 'Time one trip door-to-door, by bus and by car',
      how: '1. Choose a trip you really make, like home to a store or school. 2. In a trip planner, get the transit option. Write the walk, wait, ride, transfer and walk minutes. 3. Get the drive time and add parking and the walk from the car. 4. Make a small table of both and write two sentences on which wins and what would change it. You do not have to ride.',
    },
  },

  // ───────────────────────── 8 ─────────────────────────
  {
    id: 'up202-8',
    title: 'Parking, curbs and the road that fills up',
    minutes: 13,
    goals: [
      'Work out parking occupancy and shared-parking needs',
      'Use the 85% rule to say whether parking is full or fine',
      'Apply induced demand to a road-widening plan',
    ],
    steps: [
      {
        say: 'Last practice lesson. Two numbers fill most planning hearings: how full is parking, and what will a wider road do? Let’s get them right.',
        board: {
          title: 'UP 202 · Practice: parking and demand',
          lines: [
            'Occupancy = cars ÷ spaces',
            'The 85% rule of thumb',
            'Shared parking: add by hour, not by use',
            'Induced demand: what widening buys',
          ],
        },
      },
      { say: 'A merchant says, “There is never any parking.” A planner’s first move is not to build parking. It is to count. How full is it, and when?' },
      {
        say: 'Occupancy is cars divided by spaces, counted at set times. A common target is about 85%, so there are one or two open spaces on a block.',
        board: {
          title: 'Occupancy and the target',
          lines: [
            'Block face with 20 spaces, 17 cars: 85%',
            'Above 85%: drivers circle looking',
            'Well below 50%: land is wasted',
            'Count at several times, not one',
          ],
        },
      },
      {
        say: 'How you count matters. Walk the block at the same hour on a few ordinary days, and tally cars, not impressions, against the spaces.',
        board: {
          title: 'Counting parking properly',
          lines: [
            'Count the spaces first, marked or likely',
            'Same block, same hours, a few ordinary days',
            'Tally cars at 8 AM, noon and evening',
            'Note events, weather and construction',
          ],
        },
      },
      { say: 'Why 85? At 100% a driver must circle until someone leaves. A little slack means a space is findable, and the street still earns from every space.' },
      {
        solve: {
          title: 'How full is the block?',
          prompt: 'A block face has 24 parking spaces. At 2 PM you count 22 cars. What is the occupancy, in percent, to the nearest whole number?',
          answer: 92,
          tolerance: 1,
          unit: 'percent',
          hints: [
            'Occupancy = cars ÷ spaces.',
            '22 ÷ 24 is a little over 0.9.',
          ],
          solution: '22 ÷ 24 = 0.9167, which is about 92%. That is above the 85% target, so drivers on this block are likely circling.',
          after: 'Ninety-two percent at 2 PM does not mean a shortage everywhere. Count other blocks and hours first.',
        },
      },
      { say: 'If the curb is too full, the fix may be price, not supply. Charge more where it runs above 85% and less where it sits empty, and spaces open up.' },
      { say: 'Shared parking is the second skill. A shop and an office use the same lot at different hours, so the lot need not hold both peaks added together.' },
      {
        say: 'Do not add peaks. At each hour, add what both uses need, then take the largest.',
        board: {
          title: 'Shared parking',
          lines: [
            'Office: 100 spaces by day, 10 in the evening',
            'Restaurant: 20 by day, 80 in the evening',
            'Separate lots: 100 + 80 = 180 spaces',
            'Shared: day 120, evening 90, so 120 spaces',
          ],
        },
      },
      {
        solve: {
          title: 'One lot for two uses',
          prompt: 'A clinic needs 60 spaces by day and 5 in the evening. A theater needs 10 by day and 90 in the evening. How many spaces does one shared lot need?',
          answer: 95,
          unit: 'spaces',
          hints: [
            'Add the two uses at each time of day, separately.',
            'Day: 60 + 10 = 70. Evening: 5 + 90 = 95. Take the larger.',
          ],
          solution: 'Day total 60 + 10 = 70. Evening total 5 + 90 = 95. The lot must hold the larger, 95 spaces, not the 150 that separate lots would need.',
          after: 'Fifty-five spaces saved, which can be close to half an acre of land back in use once aisles are counted.',
        },
      },
      { say: 'Sharing needs rules: who may park, how far the walk is, often a few hundred feet, and a simple agreement between owners.' },
      {
        check: {
          ask: 'A shared lot works best for which pair of uses?',
          replies: [
            'Two offices open the same hours',
            'An office, busy by day, and a theater, busy at night',
            'Two schools',
            'Two grocery stores',
          ],
          right: 1,
          why: 'Sharing works when peaks fall at different times. Two uses with the same hours need the same spaces at the same time, so nothing is saved.',
        },
      },
      { say: 'Now induced demand, as arithmetic. Studies of U.S. metro highways over a decade or so found miles driven rise about in step with new lane-miles.' },
      { say: 'Treat that as a rule of thumb, not a law. Local streets, short time spans and places with little growth can differ. But the direction is reliable.' },
      {
        check: {
          ask: 'A corridor carries 40,000 vehicles a day. A plan adds 25% more lanes. If driving rises in step with lanes, how many vehicles later?',
          replies: ['40,000', '45,000', '50,000', '65,000'],
          right: 2,
          why: '25% of 40,000 is 10,000, so about 50,000. If traffic fills the new lanes, the roads are as crowded as before, only larger.',
        },
      },
      {
        lab: {
          title: 'The road that filled up',
          at: 1,
          intro: 'Come to the model city. Marco has built a highway of wooden blocks. We will widen it and watch what the model traffic does.',
          steps: [
            {
              do: 'Run the road as it is',
              see: 'Forty thousand blocks flow along four lanes. At rush hour the lane is full and speeds drop to a crawl.',
            },
            {
              do: 'Add two lanes and run it a year later',
              see: 'Traffic flows fast at first. Some people who took the bus now drive, and a few move farther out. The new lanes are busy.',
            },
            {
              do: 'Run it five years later',
              ask: 'The six lanes are now as slow as the four were. What else could shorten rush-hour trips?',
              replies: [
                'Frequent transit, pricing the peak, and homes closer to jobs',
                'More lanes again',
                'Nothing can be done',
              ],
              right: 0,
              why: 'Options that change demand, not only capacity, can last: better transit, pricing the busy hours, and putting homes and jobs closer together.',
            },
          ],
          record: 'In your own words: what does a wider road do in the short run and in the long run?',
          after: 'Widening is not always wrong. It just rarely does what its promoters promise.',
        },
      },
      { say: 'Back to the merchant. The count, not the complaint, tells you whether the answer is price, sharing, a better walk from farther lots, or more spaces.' },
      {
        note: {
          prompt: 'Write one road or lot you know. Estimate how full its parking is, or how a widening would work out. Say what you would count to be sure.',
          example: 'The lot by the gym: always looks full at 6 PM. I would count at 6 AM, noon and 6 PM before saying it needs more.',
        },
      },
      { pause: 'Any questions? Hold V to talk, or type them. Next unit you leave the classroom and do this work as the people paid for it do.' },
    ],
    recap: [
      'Occupancy = cars ÷ spaces; about 85% is a healthy target, and one count at one time proves little.',
      'Shared parking: add the uses at each hour, then take the biggest hour, not the sum of the peaks.',
      'Induced demand: added lanes tend to fill, so test plans against pricing, transit and land use too.',
      'Count first, then argue; every claim about parking or traffic needs a number and a time.',
    ],
    words: [
      { term: 'occupancy', means: 'the share of parking spaces holding cars at a given time' },
      { term: 'shared parking', means: 'one lot used by buildings whose busy hours differ, sized by the busiest combined hour' },
      { term: 'turnover', means: 'how often a space is used by a new car during a day' },
      { term: 'lane-mile', means: 'one lane of road, one mile long, the unit for measuring road capacity' },
      { term: 'peak pricing', means: 'charging more at the busiest times so demand spreads out' },
    ],
    homework: {
      deed: 'Count one block’s parking at three times of day',
      how: '1. Pick one block face with a clear count of spaces (count marked or likely spaces). 2. Count the cars on it at three times, such as 8 AM, 1 PM and 6 PM, from the sidewalk. 3. Work out the occupancy each time as cars ÷ spaces. 4. Write a small table and two sentences: is it full, and is it full all day? Keep the numbers.',
    },
  },
  // ───────────────────────── 9 ─────────────────────────
  {
    id: 'up202-9',
    title: 'On the job: scoping a traffic study',
    minutes: 14,
    goals: [
      'Say when a project needs a traffic study and what it covers',
      'Estimate peak-hour trips and pick the intersections to study',
      'Write a clear scoping email to the applicant’s engineer',
    ],
    steps: [
      {
        say: 'Unit three is the job itself. Today you are Marco’s assistant at a city planning office. An application just landed on the desk.',
        board: {
          title: 'UP 202 · On the job: the traffic study',
          lines: [
            'The case: 120 apartments and a small shop',
            'Does it need a study? How big?',
            'What the engineer will produce',
            'Your scoping email back to the applicant',
          ],
        },
      },
      { say: 'The proposal: 120 apartments over 6,000 square feet of retail, on Elm Avenue. The neighbors are already writing letters about the traffic.' },
      { say: 'City code usually sets a trigger: a project that adds a set number of peak-hour trips, often 50 or 100. Check your city’s code for its number.' },
      {
        say: 'So the first question on any application is simple arithmetic: how many peak-hour trips will it add, and is that over the line?',
        board: {
          title: 'Step one: the trigger',
          lines: [
            'Estimate peak-hour trips, use by use',
            'Compare the total with the code’s trigger',
            'Over it: a traffic study is required',
            'Under it: a short letter may be enough',
          ],
        },
      },
      { say: 'If the trigger is met, the applicant hires a traffic engineer to prepare a traffic impact study. The city does not write it. The city reviews it.' },
      { say: 'That split matters. A licensed engineer signs the study and answers for it. The planner reviews it and asks questions, but does not sign.' },
      {
        say: 'Before the study begins, the planner and the engineer agree on its scope in writing. A clear scope prevents arguments in the hearing room later.',
        board: {
          title: 'What a scope settles',
          lines: [
            'Study area: which intersections and driveways',
            'Time periods: usually morning and evening peaks',
            'Trip rates and any adjustments, with sources',
            'Growth: how much background traffic to add',
            'Standards: the measure used to judge the result',
          ],
        },
      },
      {
        solve: {
          title: 'Does the project trip the trigger?',
          prompt: 'Peak-hour trips: apartments 0.5 per home for 120 homes; retail 5 per 1,000 sq ft for 6,000 sq ft. The city’s trigger is 75 peak-hour trips. What is the project’s total peak-hour trips?',
          answer: 90,
          unit: 'trips',
          hints: [
            'Work out each use separately, then add.',
            'Apartments: 120 × 0.5 = 60. Retail: 6 × 5 = 30.',
          ],
          solution: 'Apartments 120 × 0.5 = 60. Retail 6 × 5 = 30. Total 60 + 30 = 90 peak-hour trips. That is above the 75-trip trigger, so a study is required.',
          after: 'Ninety is over the line, so the engineer is hired. Note you showed each piece, so anyone can check the sum.',
        },
      },
      { say: 'The engineer then counts the traffic that exists. A turning movement count records cars going straight, left or right, in 15-minute pieces.' },
      {
        say: 'Then the judging measure. Level of service grades an intersection A to F by the average delay each driver sees. Many cities aim for D or better.',
        board: {
          title: 'Level of service at a signal',
          lines: [
            'A: under 10 seconds of delay',
            'B: 10 to 20   C: 20 to 35',
            'D: 35 to 55   E: 55 to 80',
            'F: over 80 seconds of delay',
          ],
        },
      },
      { say: 'The Highway Capacity Manual defines the grades, and software does the arithmetic. Your job is to read the result and ask if it makes sense.' },
      { say: 'One big change: California judges most projects by vehicle miles traveled, not delay, under a 2013 law in full effect since 2020. Check your state.' },
      { say: 'When you read a study, find the three numbers that carry it: trips added, the delay before, and the delay after. Everything else supports those.' },
      {
        check: {
          ask: 'An intersection’s study shows an average delay of 40 seconds for a driver at a signal. What is its level of service?',
          replies: ['B', 'C', 'D', 'F'],
          right: 2,
          why: 'Between 35 and 55 seconds is level of service D. That passes a “D or better” standard, though it is close to the line.',
        },
      },
      {
        lab: {
          title: 'Choose the study area',
          at: 2,
          intro: 'Come to the map table. Marco has Elm Avenue on screen with the project’s trips spreading out. Help him choose which intersections to study.',
          steps: [
            {
              do: 'Show the project’s 90 trips leaving the site',
              see: 'Most turn toward the highway, a few go toward downtown, and a few go the other way. The trips thin out with each block.',
            },
            {
              do: 'Highlight where the project adds the most',
              see: 'Three intersections each get a large share of the trips. Two more get only a handful.',
            },
            {
              do: 'Look at the school crossing two blocks away',
              ask: 'The school crossing gets only a few project trips but many children cross there. What should the scope do?',
              replies: [
                'Include a safety review of it, even with few trips',
                'Leave it out, since the trips are few',
                'Ban crossings near projects',
              ],
              right: 0,
              why: 'Trip counts are a screen, not the whole test. A planner can ask for a safety check where children cross even when few cars are added.',
            },
          ],
          record: 'In your own words: how do you decide which intersections belong in a traffic study?',
          after: 'A scope is judgment written down. Marco’s rule: when in doubt, ask in writing, and record the answer.',
        },
      },
      {
        code: {
          title: 'Write the scoping email',
          kind: 'write',
          prompt: 'You are a planner writing to the applicant’s traffic engineer. In 4 to 8 sentences say a study is needed, name the study area, the peak hours, and the trip rates source, and ask for a draft scope within two weeks.',
          starter: '',
          tests: [
            { name: 'Says a traffic study is needed', uses: 'traffic (impact )?study', flags: 'i' },
            { name: 'Names the study area or intersections', uses: 'study area|intersection', flags: 'i' },
            { name: 'Names the peak hours', uses: 'peak', flags: 'i' },
            { name: 'Names the source of trip rates', uses: 'ITE|Trip Generation', flags: 'i' },
            { name: 'Asks for a draft scope within a time', uses: 'two weeks|14 days|by (monday|tuesday|wednesday|thursday|friday)', flags: 'i' },
            { name: 'Four to eight sentences', sentences: [4, 8] },
          ],
          hints: [
            'Open with the decision: your project meets the city’s trigger, so a traffic study is required.',
            'Name the study area (the three intersections nearest the site), the morning and evening peak hours, and the ITE Trip Generation Manual.',
          ],
          solution: 'Thank you for the Elm Avenue application. The project adds about 90 peak-hour trips, which is above our 75-trip trigger, so a traffic impact study is required. Please include the three intersections nearest the site and the school crossing in the study area. Analyze the morning and evening peak hours. Take trip rates from the current ITE Trip Generation Manual and explain any adjustments. Please send a draft scope within two weeks so we can agree on it before the work begins.',
          review: 'Look for a clear decision, a named study area, peak hours, a named source for trip rates, a deadline, and a polite, specific tone a busy engineer can act on.',
          after: 'That is a real piece of planning work. Short, specific and dated is how a good scoping email reads.',
        },
      },
      {
        check: {
          ask: 'Who signs the traffic impact study and answers for its engineering?',
          replies: [
            'The city planner who reviews it',
            'The licensed traffic engineer the applicant hired',
            'The neighbors’ association',
            'The mayor',
          ],
          right: 1,
          why: 'A licensed professional engineer signs it. The planner reviews and asks questions, but does not take over the engineer’s judgment.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does the planner agree on the scope with the engineer in writing before the study starts?',
          look: ['scope', 'agree', 'writing', 'argue', 'study area'],
          model: 'A written scope settles which intersections, hours, trip rates and standards will be used, so nobody can say later that the study measured the wrong thing. It prevents arguments at the hearing and keeps the review fair.',
        },
      },
      { pause: 'Any questions? Hold V to talk, or type them. Tomorrow you could be sitting in that chair, with a real application in front of you.' },
    ],
    recap: [
      'A project trips the study trigger when its peak-hour trips pass a number set by city code.',
      'The applicant’s licensed engineer prepares and signs the study; the planner reviews it.',
      'A written scope fixes the study area, hours, trip rates, growth and the standard used to judge.',
      'Trip counts screen a project, but safety places such as school crossings can still belong in the scope.',
    ],
    words: [
      { term: 'traffic impact study', means: 'a report by an engineer on how a project’s trips affect nearby streets' },
      { term: 'scope', means: 'the written list of what a study will measure and how' },
      { term: 'level of service', means: 'a grade from A to F for traffic delay, such as at a signal' },
      { term: 'turning movement count', means: 'a count of the cars turning each way at an intersection' },
      { term: 'trigger', means: 'the size of project at which a city requires a study' },
      { term: 'vehicle miles traveled', means: 'total miles driven, used by some states in place of delay' },
    ],
    homework: {
      deed: 'Summarize a real traffic study from your city',
      how: '1. Search your city’s website for a recent planning commission agenda. 2. Open one staff report that mentions a traffic study or trip generation. 3. In half a page, write what project it was, how many trips it adds, which intersections were studied, and what the city required. 4. Note one question you would have asked the engineer. Keep the link and your page.',
    },
  },

  // ───────────────────────── 10 ─────────────────────────
  {
    id: 'up202-10',
    title: 'On the job: a safe route to school',
    minutes: 14,
    goals: [
      'Run a walk audit and read a crash and speed picture',
      'Find the 85th percentile speed from a set of counts',
      'Write findings a principal or city engineer can act on',
    ],
    steps: [
      {
        say: 'The next case comes from Delphine. Parents at the neighborhood school have had near-misses at the Oak Street crossing. She asks you for help.',
        board: {
          title: 'UP 202 · On the job: a safe route to school',
          lines: [
            'The case: Oak Street, near the school',
            'Walk the route, count, and measure speed',
            'Read the crash data, and its limits',
            'Tell the principal what you found',
          ],
        },
      },
      { say: 'This work is called Safe Routes to School. Federal money has supported it for years, and your state transportation agency knows what is open now.' },
      {
        say: 'The usual frame is the five Es: engineering, education, encouragement, enforcement and evaluation. Many groups now add a sixth: equity.',
        board: {
          title: 'The Es of Safe Routes to School',
          lines: [
            'Engineering: the street itself',
            'Education: teaching safe habits',
            'Encouragement: walking days and groups',
            'Enforcement: speed and crosswalk rules',
            'Evaluation: counting before and after',
          ],
        },
      },
      { say: 'Start by walking it, at the hour children really walk, with a checklist: sidewalks, crossings, curb ramps, signals, lighting, how fast cars feel.' },
      {
        say: 'Write down what you see in the order you meet it. A checklist keeps the walk from turning into a list of complaints and gives you evidence.',
        board: {
          title: 'A walk audit, in order',
          lines: [
            'Go at the hour children walk, in daylight',
            'Rate each crossing: marked, signal, visibility',
            'Note curb ramps, sidewalk gaps, lighting',
            'Photograph the street, never the children',
          ],
        },
      },
      { say: 'Next, speed. A speed sign says what is allowed. What drivers actually do is measured, and the number planners use is the 85th percentile speed.' },
      {
        say: 'The 85th percentile is the speed 85 of every 100 drivers stay at or below. Far above the limit, the street’s design is telling drivers to go fast.',
        board: {
          title: 'The 85th percentile speed',
          lines: [
            'Measure many free-flowing cars; sort the speeds',
            '20 cars: take the 17th slowest (20 × 0.85)',
            'Compare it with the posted limit',
            'A gap of 5 mph or more is a warning sign',
          ],
        },
      },
      {
        solve: {
          title: 'The 85th percentile on Oak Street',
          prompt: 'Twenty speeds (mph), sorted: 22 24 25 25 26 27 27 28 28 29 29 30 30 31 32 33 34 35 36 38. The 85th percentile is the 17th speed. What is it?',
          answer: 34,
          unit: 'mph',
          hints: [
            'Count in from the slowest. The 17th car is near the high end.',
            'The 16th is 33 and the 18th is 35. The 17th is between them.',
          ],
          solution: '20 × 0.85 = 17, so take the 17th speed in the sorted list. Counting along, it is 34 mph. The posted limit near the school is 25, so drivers run 9 mph over.',
          after: 'Thirty-four on a school street. The sign says 25, and the road design says otherwise.',
        },
      },
      { say: 'Now crash data. Police reports feed a state database, and many states let anyone map it. Look for the pattern on the street, not only the count.' },
      { say: 'Know the limits. Many minor crashes and nearly all near-misses go unreported. Crash reports name real people, so never share names or details.' },
      { say: 'Many cities map a high-injury network: the small share of streets where most serious and deadly crashes happen. Fix those first.' },
      { say: 'Whatever you find, show it to the people who live there before you show it to the city. They know the street, and they will tell you what you missed.' },
      {
        check: {
          ask: 'A street has no recorded crashes, but parents report many near-misses. What does that suggest?',
          replies: [
            'The street is safe',
            'Reported crashes miss near-misses, so look at speeds and design too',
            'Parents are exaggerating',
            'The data are always complete',
          ],
          right: 1,
          why: 'Crash records undercount. Near-misses, speeds and the audit all count. Waiting for an injury before acting is a poor way to plan.',
        },
      },
      {
        check: {
          ask: 'Cars on a school street are posted at 25 mph. The 85th percentile speed is 36. What does this show?',
          replies: [
            'Drivers are fine, since most are near the limit',
            'The street design invites speeds well above the limit',
            'The posted limit is too low to matter',
            'Children should walk elsewhere',
          ],
          right: 1,
          why: 'An 11 mph gap means most drivers go well over the limit. The cure is to change the design so the safe speed feels natural, not only to post signs.',
        },
      },
      {
        lab: {
          title: 'Stack the crashes on the school routes',
          at: 2,
          intro: 'Come to the map table. Marco has loaded the school’s walking routes and five years of crash points for the neighborhood.',
          steps: [
            {
              do: 'Show the walking routes to the school',
              see: 'Most children come from the south and east. Two routes cross Oak Street, one at a stop sign and one with no marked crossing.',
            },
            {
              do: 'Add the crash points',
              see: 'Four crashes involving people on foot or bikes sit along Oak Street, three of them near the unmarked crossing.',
            },
            {
              do: 'Choose the first fix',
              ask: 'Which change addresses the unmarked crossing and the speeds best, at a modest cost?',
              replies: [
                'A raised crosswalk with a curb extension and signs',
                'A longer school day',
                'A higher speed limit',
              ],
              right: 0,
              why: 'A raised crosswalk slows cars at the very spot, and a curb extension shortens the crossing and helps drivers see children.',
            },
          ],
          record: 'In your own words: why do you read speeds and crash points together instead of only one?',
          after: 'Marco’s map did in a minute what a month of arguing could not. Evidence makes a request hard to ignore.',
        },
      },
      {
        code: {
          title: 'Write the findings',
          kind: 'write',
          prompt: 'Write to the school principal in 5 to 8 sentences. Say what the audit found, give the 85th percentile speed against the limit, name the crash pattern, and propose one first fix.',
          starter: '',
          tests: [
            { name: 'Gives the 85th percentile speed', uses: '34', flags: 'i' },
            { name: 'Compares it with the posted limit', uses: '25', flags: 'i' },
            { name: 'Names the crash pattern or crossing', uses: 'crash|crossing', flags: 'i' },
            { name: 'Proposes a fix', uses: 'raised crosswalk|curb extension|crossing island|speed hump', flags: 'i' },
            { name: 'Five to eight sentences', sentences: [5, 8] },
          ],
          hints: [
            'Lead with the main finding: drivers on Oak Street are going far faster than the sign allows.',
            'Give the numbers: 85th percentile 34 mph, limit 25. Then the crash pattern, then one fix.',
          ],
          solution: 'We walked the Oak Street route at drop-off time and counted vehicle speeds. The 85th percentile speed is 34 mph on a street posted at 25. Four crashes involving people on foot or bikes were recorded in five years, three near the unmarked crossing. Many families also report near-misses that never reach the data. We recommend a raised crosswalk with a curb extension at that crossing as the first fix. We will count speeds again after it is built to see whether it worked.',
          review: 'Look for the finding first, numbers stated plainly, the crash pattern, a single clear recommendation, and a promise to measure again. No blame, no jargon.',
          after: 'A principal can forward that to the city as it stands. Findings that fit in one paragraph travel the farthest.',
        },
      },
      { say: 'Notice the order of the work: walk, measure, read the record, then propose. Starting with the fix is how a good idea lands on a deaf ear.' },
      {
        explain: {
          ask: 'In your own words: why is the 85th percentile speed more useful than the speed limit when judging a street?',
          look: ['actual', 'drivers', 'design', 'measured', 'limit'],
          model: 'The limit is only a sign. The 85th percentile shows how fast drivers actually go on that road, which reflects its design. A big gap shows a street that invites speeding and needs to be redesigned, not only signed.',
        },
      },
      { pause: 'Any questions? Hold V to talk, or type them. Next lesson we move from streets to the buses that run on them.' },
    ],
    recap: [
      'A Safe Routes to School review walks the route, measures speed and reads crashes, then proposes fixes.',
      'The 85th percentile speed is the speed 85% of drivers do not exceed; compare it with the limit.',
      'Crash data undercount, and they hold real people’s details, so use them carefully.',
      'Write findings as a short, numbered case for one first fix, and promise to count again.',
    ],
    words: [
      { term: 'walk audit', means: 'a walk along a route with a checklist to rate crossings, sidewalks and comfort' },
      { term: '85th percentile speed', means: 'the speed that 85% of free-flowing drivers do not exceed' },
      { term: 'Safe Routes to School', means: 'programs that make walking and biking to school safer' },
      { term: 'high-injury network', means: 'the small share of streets where most serious and deadly crashes occur' },
      { term: 'raised crosswalk', means: 'a crossing built up to the sidewalk’s height, slowing cars' },
      { term: 'near-miss', means: 'a close call that causes no injury and is rarely recorded' },
    ],
    homework: {
      deed: 'Walk-audit a route a child might take',
      how: '1. Pick a route of about a quarter mile to a school or park near you. Go in daylight, with a friend if you can. 2. Fill in a walkability checklist: sidewalks, curb ramps, crossings, lighting, speed feel. 3. Take three photos of the street itself, not of children or other people. 4. Write five sentences: what works, the worst spot, and one fix. Stay on the sidewalk.',
      link: 'https://www.pedbikeinfo.org/',
    },
  },

  // ───────────────────────── 11 ─────────────────────────
  {
    id: 'up202-11',
    title: 'On the job: a bus service change',
    minutes: 13,
    goals: [
      'Weigh a service cut by what it costs riders, not hours saved',
      'Explain why agencies check a change for fairness',
      'Write a rider notice in plain language',
    ],
    steps: [
      {
        say: 'A new case. The regional transit agency is short of money and must trim bus service by 8 percent. You work in its planning department.',
        board: {
          title: 'UP 202 · On the job: a service change',
          lines: [
            'The case: cut 8% of service hours',
            'The data an agency uses',
            'The fairness check, and why it exists',
            'The rider notice you must write',
          ],
        },
      },
      { say: 'Agencies do not cut at random. They look at each route’s productivity, its cost, who rides it, and what choices those riders would have left.' },
      {
        say: 'Think of it as a short list you run for every route on the table. You already know the first two items from the last unit.',
        board: {
          title: 'Questions for each route',
          lines: [
            'Boardings per revenue hour: how busy is it?',
            'Cost per boarding: what does each ride cost?',
            'Who rides it, and do they have another choice?',
            'What else could save the same hours?',
          ],
        },
      },
      { say: 'Most of the data comes from three places: automatic passenger counters on buses, the fare system, and the schedule itself in a standard format.' },
      {
        say: 'That schedule format is GTFS, the General Transit Feed Specification: simple text files, and how trip planners know when buses run.',
        board: {
          title: 'GTFS, the schedule as data',
          lines: [
            'stops.txt: every stop, with its location',
            'routes.txt: every route and its name',
            'stop_times.txt: when each trip reaches each stop',
            'Free to read; apps and planners use it daily',
          ],
        },
      },
      { say: 'Say the agency runs 50,000 revenue hours a year. An 8 percent cut is 4,000 hours. The question is which 4,000 hours hurt riders least.' },
      {
        solve: {
          title: 'Which cut loses fewer riders?',
          prompt: 'Route B carries 12 boardings per revenue hour. Route A carries 40. Cutting 4,000 hours from Route B would lose how many boardings a year, at that rate?',
          answer: 48000,
          unit: 'boardings',
          hints: [
            'Boardings lost = hours cut × boardings per hour.',
            '4,000 × 12. Compare with 4,000 × 40 for Route A.',
          ],
          solution: '4,000 hours × 12 boardings = 48,000 boardings lost. Cutting the same hours from Route A would lose 4,000 × 40 = 160,000. On the numbers alone, cut Route B.',
          after: 'The math points to Route B. But the math is only the first screen, as you are about to see.',
        },
      },
      { say: 'Say Route B is the only bus serving a hospital and a low-income neighborhood. Many riders there have no car. The numbers do not know that.' },
      { say: 'That is why federal rules exist. Under Title VI and related rules, agencies with federal transit money must check big changes for fairness.' },
      {
        say: 'The test asks two questions: does the change fall harder on minority riders, and does it fall harder on low-income riders than on others?',
        board: {
          title: 'The fairness check (Title VI)',
          lines: [
            'Who rides the route? Compare with all riders',
            'Does the cut burden minority riders more?',
            'Does it burden low-income riders more?',
            'If so: look for other options, and explain why',
          ],
        },
      },
      { say: 'The agency also holds public hearings and takes comments before a major change. Listening is required, and it often improves the plan.' },
      { say: 'Say the plan changes after the hearing: the last trips stay, and a midday trip goes instead. That is normal. A good notice says what changed and why.' },
      {
        check: {
          ask: 'A route has the lowest productivity, but most of its riders have low incomes and no car. What should the agency do before cutting it?',
          replies: [
            'Cut it, since the numbers are clear',
            'Check the fairness impact, look for other savings, and hear from riders',
            'Raise fares on it only',
            'Hide the plan until it is done',
          ],
          right: 1,
          why: 'A fairness analysis and public comment are required, and they often find better options: trim off-peak trips, merge two routes, or save elsewhere.',
        },
      },
      {
        check: {
          ask: 'Which change cuts hours while hurting the fewest riders?',
          replies: [
            'End the busiest route at 7 PM',
            'Trim a late-night trip carrying 2 riders and keep the rush hour',
            'Cut every route evenly',
            'Remove all weekend service',
          ],
          right: 1,
          why: 'Trips with few riders cost the least in lost boardings. Even cuts and cuts to the busiest service hurt more riders per hour saved.',
        },
      },
      { say: 'Now the part riders actually see. A notice is not an apology or a press release. It is directions: what changes, when, and what to do instead.' },
      {
        code: {
          title: 'Write the rider notice',
          kind: 'write',
          prompt: 'Write a notice for riders of Route 12 in 60 to 130 words, in plain language. Say what changes, when, what other options exist, and how to comment. Avoid agency jargon.',
          starter: '',
          tests: [
            { name: 'Says what changes about the route', uses: 'route|bus', flags: 'i' },
            { name: 'Gives a date or month', uses: 'january|february|march|april|may|june|july|august|september|october|november|december|\\d{1,2}/\\d{1,2}', flags: 'i' },
            { name: 'Offers another way to travel', uses: 'instead|alternative|route \\d+|other (bus|route)', flags: 'i' },
            { name: 'Says how to comment', uses: 'comment|hearing|tell us|email|call', flags: 'i' },
            { name: 'No agency jargon', lacks: 'headway|revenue hour|boardings|APC|span of service', flags: 'i' },
            { name: '60 to 130 words', words: [60, 130] },
          ],
          hints: [
            'Say the change first and plainly: the last evening trips on Route 12 will stop running.',
            'Give the date, the other route riders can use, and where to send comments. Leave out words riders do not use.',
          ],
          solution: 'Starting June 1, Route 12 will stop running after 7 PM on weekdays. The last bus will leave downtown at 6:45 PM. We are making this change because our budget is short, and evening trips on this route carry the fewest riders. If you ride in the evening, Route 4 runs on Main Street until 10 PM and is about a ten-minute walk from most Route 12 stops. We want to hear from you before we decide. Come to a public hearing on May 5 at City Hall, call 555-0100, or email service@transitagency.example by May 10.',
          review: 'Look for the change stated first, a date, a real alternative, a clear way to comment, and plain words a rider would use. No jargon, no blame, no spin.',
          after: 'A rider can read that in thirty seconds and know what to do. That is a notice that respects people.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why isn’t the route with the fewest riders always the right one to cut?',
          look: ['riders', 'fairness', 'choices', 'income', 'lifeline'],
          model: 'Low ridership does not show who depends on the route. Some riders have no other way to travel, and federal rules ask agencies to check that cuts do not fall unfairly on minority or low-income riders. The numbers are a start, not the whole decision.',
        },
      },
      { pause: 'Any questions? Hold V to talk, or type them. One more case in this unit, and it is the one every downtown argues about: the curb.' },
    ],
    recap: [
      'Agencies weigh a cut by boardings lost, cost, who rides, and the choices riders have left.',
      'GTFS is the open schedule format; it lets planners and apps use the same data.',
      'Title VI requires a fairness check and public input before a big service change.',
      'A rider notice names the change, the date, the options and how to comment, in plain words.',
    ],
    words: [
      { term: 'GTFS', means: 'General Transit Feed Specification, an open file format for schedules and stops' },
      { term: 'service change', means: 'a change in where, when or how often buses run' },
      { term: 'Title VI', means: 'part of the Civil Rights Act that bars unfair treatment in federally funded programs' },
      { term: 'public hearing', means: 'a meeting where the public may speak before a decision' },
      { term: 'passenger counter', means: 'a sensor on a vehicle that counts people getting on and off' },
    ],
    homework: {
      deed: 'Rewrite a real transit notice in plain language',
      how: '1. Find your local transit agency’s most recent service change, rider alert or board report. 2. Read it and list what changes, when, and who is affected. 3. Write a 70 to 120 word notice for riders in plain language, with a date, a way to comment, and one alternative. 4. Underline any jargon from the original that you replaced. Keep both versions.',
    },
  },

  // ───────────────────────── 12 ─────────────────────────
  {
    id: 'up202-12',
    title: 'On the job: a parking and curb proposal',
    minutes: 14,
    goals: [
      'Run a simple parking study and read it fairly',
      'Divide a block’s curb among uses with real lengths',
      'Write a recommendation a business group can act on',
    ],
    steps: [
      {
        say: 'Last case of the unit. The Main Street merchants’ association has a complaint and a petition: “There is nowhere to park.” They want a new garage.',
        board: {
          title: 'UP 202 · On the job: the curb',
          lines: [
            'The case: Main Street and its merchants',
            'A parking study: count first, then decide',
            'The curb as a budget of feet',
            'A recommendation they can act on',
          ],
        },
      },
      { say: 'A garage can cost tens of thousands of dollars a space. Before anyone spends that, the city asks for a count. Planners call it a parking study.' },
      {
        say: 'You inventory what exists, then count who uses it, hour by hour. The two together show whether the trouble is too few spaces or too few open spaces.',
        board: {
          title: 'A simple parking study',
          lines: [
            'Inventory: every space and sign, block by block',
            'Occupancy: cars ÷ spaces, at set hours',
            'Turnover: how many different cars per space',
            'Look at the blocks, not just the total',
          ],
        },
      },
      {
        say: 'Both numbers matter, and each warns of something different. Keep them side by side when you read a block.',
        board: {
          title: 'Reading occupancy and turnover together',
          lines: [
            'High occupancy, high turnover: busy and working',
            'High occupancy, low turnover: cars sit all day',
            'Low occupancy, low turnover: spaces unused',
            'Fix each one differently',
          ],
        },
      },
      { say: 'Turnover tells you about use. A space with a two-hour limit should see several cars a day. One car all day in a customer space is a different problem.' },
      {
        solve: {
          title: 'Turnover on one block',
          prompt: 'A block has 10 parking spaces. Counts over the day show 45 different cars used those spaces. What is the turnover, in cars per space per day?',
          answer: 4.5,
          unit: 'cars per space',
          hints: [
            'Turnover = different cars ÷ number of spaces.',
            '45 ÷ 10.',
          ],
          solution: 'Turnover = 45 cars ÷ 10 spaces = 4.5 cars per space per day. That is healthy for short-stay customer parking.',
          after: 'Four and a half customers a space means the spaces are working. The trouble may be somewhere else.',
        },
      },
      { say: 'Handle plates carefully, or not at all. Tally just the last few characters, or use a hand counter. A list of full plates is private information.' },
      {
        lab: {
          title: 'Where is it really full?',
          at: 2,
          intro: 'Come to the map table. Marco has shaded the Main Street blocks by their noon parking occupancy from your count.',
          steps: [
            {
              do: 'Show noon occupancy for each block',
              see: 'The two blocks by the bakery and the bank are red, at 95 to 100 percent. The four blocks east are pale: 40 to 55 percent full.',
            },
            {
              do: 'Count the spaces in the red and the pale blocks',
              see: 'Together the pale blocks have about 60 empty spaces at noon. The red blocks have none. Walking between them takes about four minutes.',
            },
            {
              do: 'Decide what to tell the merchants',
              ask: 'The petition asks for a new garage. What does the count say to do first?',
              replies: [
                'Manage the two full blocks first: price, time limits, and signs to the empty blocks',
                'Build the garage at once',
                'Remove all parking',
              ],
              right: 0,
              why: 'The street has spaces, only not where people want them. Pricing and signs steer people to the empty blocks cheaply, and the data can show a garage later if it is still needed.',
            },
          ],
          record: 'In your own words: what is the difference between too few spaces and too few open spaces?',
          after: 'The merchants were right that they could not find parking. The count showed them where to look.',
        },
      },
      { say: 'Read the study in layers. First the total, then the worst blocks, then the worst hours. A single average can hide the street that is truly in trouble.' },
      { say: 'Before you propose anything, talk to the merchants. They know their customers, their deliveries and their worst hour, and you want them on your side.' },
      { say: 'Now the curb itself. It is not only for parked cars. It holds bus stops, loading zones, accessible spaces, bike lanes, and outdoor dining.' },
      {
        say: 'Every use needs real length. A parked car takes about 20 feet along the curb, and a bus stop 80 feet or more. Add them up like a budget.',
        board: {
          title: 'Curb lengths, roughly',
          lines: [
            'Parked car: about 20 ft along the curb',
            'Loading zone: 30 to 60 ft, by the deliveries',
            'Bus stop: 80 ft or more',
            'Hydrant and driveway: keep clear by law',
          ],
        },
      },
      {
        solve: {
          title: 'The curb budget',
          prompt: 'A block face has 400 feet of curb. A bus stop takes 80 ft and a loading zone takes 40 ft. Each parking space takes 20 ft. How many parking spaces fit?',
          answer: 14,
          unit: 'spaces',
          hints: [
            'Subtract the bus stop and the loading zone from 400.',
            '400 − 80 − 40 = 280 ft left. Divide by 20.',
          ],
          solution: '400 − 80 − 40 = 280 feet left for parking. 280 ÷ 20 = 14 spaces. Add an accessible space and a loading zone and the count shrinks again.',
          after: 'Fourteen spaces, once the bus and deliveries are served. The curb is a budget, and every use takes its share.',
        },
      },
      { say: 'Accessible spaces are required, not optional. Federal accessibility standards set how many a lot needs, and their size and place. Check current rules.' },
      {
        check: {
          ask: 'A loading zone is added where six parked cars stood. What best justifies it?',
          replies: [
            'Delivery trucks now double-park and block a lane',
            'Nobody parks on that block',
            'Trucks are bigger than cars',
            'The curb is shorter there',
          ],
          right: 0,
          why: 'A loading zone is justified where trucks already stop and block traffic. It trades a few spaces for safer, quicker deliveries.',
        },
      },
      {
        check: {
          ask: 'A block’s noon occupancy is 98%, but the next block is 45% full. What is the best first step?',
          replies: [
            'Add 40 spaces to the full block at once',
            'Price or limit the full block and point drivers to the empty one',
            'Do nothing, since the total is fine',
            'Ban cars from both blocks',
          ],
          right: 1,
          why: 'The problem is uneven use. Pricing the busy block and guiding drivers to the empty one opens spaces for customers at little cost.',
        },
      },
      { say: 'A recommendation must be something the merchants can do by Monday, and something they can check in three months. Vague hopes do not help them.' },
      {
        code: {
          title: 'Write the recommendation',
          kind: 'write',
          prompt: 'Write to the merchants’ association in 5 to 8 sentences. Give what the count found, say the real problem, and recommend two steps before a garage: pricing or time limits, and signs to the empty blocks.',
          starter: '',
          tests: [
            { name: 'Reports the count', uses: 'count|occupancy|percent|%', flags: 'i' },
            { name: 'Names the two full blocks or the empty blocks', uses: 'block', flags: 'i' },
            { name: 'Recommends pricing or time limits', uses: 'price|pricing|time limit|meter', flags: 'i' },
            { name: 'Recommends signs to other parking', uses: 'sign|wayfinding|direct', flags: 'i' },
            { name: 'Mentions the garage', uses: 'garage', flags: 'i' },
            { name: 'Five to eight sentences', sentences: [5, 8] },
          ],
          hints: [
            'Start with what the count found: two blocks full at noon, four blocks about half empty.',
            'Say the problem is uneven use. Then give two cheap steps first and say you would revisit the garage with the new counts.',
          ],
          solution: 'Thank you for raising parking on Main Street. Our noon count found the two blocks by the bakery and the bank at 95 to 100 percent full. The four blocks to the east were only 40 to 55 percent full, with about 60 open spaces. The problem is uneven use, not too few spaces overall. We recommend two steps first. Add pricing and a two-hour limit on the two full blocks, and put clear signs pointing to the open blocks. We will recount in three months and discuss a garage only if the new counts still show a shortage.',
          review: 'Look for the finding with real numbers, the honest explanation of the problem, two specific low-cost steps, and a plan to measure again. Respect the merchants’ concern.',
          after: 'You took a complaint and gave it a number and a plan. That is most of what a planner does all day.',
        },
      },
      {
        note: {
          prompt: 'Write down the busiest curb you know. List every use it holds and one change you would test first.',
          example: 'The block by the pharmacy: parking, a bus stop, a hydrant, a loading spot. I would test a 30-minute limit.',
        },
      },
      { pause: 'Any questions? Hold V to talk, or type them. Next unit you do one whole project of your own, start to finish.' },
    ],
    recap: [
      'A parking study inventories spaces and counts occupancy and turnover by block and hour.',
      'The trouble is often uneven use, so price, time limits and signs can open spaces before a garage is built.',
      'The curb is a budget of feet: a parked car takes about 20 ft and a bus stop 80 ft or more.',
      'A recommendation gives the finding, the real problem, two cheap steps and a plan to recount.',
    ],
    words: [
      { term: 'parking study', means: 'a count of parking supply and use, done before big parking decisions' },
      { term: 'turnover', means: 'how many different cars use each space during a day' },
      { term: 'curb management', means: 'deciding who may use each stretch of curb and for how long' },
      { term: 'loading zone', means: 'a stretch of curb kept for deliveries and quick pickups' },
      { term: 'accessible space', means: 'a parking space sized and placed for people with disabilities' },
    ],
    homework: {
      deed: 'Inventory the curb on one block face',
      how: '1. Pick one block face with shops. From the sidewalk, list every curb use in order: spaces, signs and time limits, bus stop, loading zone, accessible space, hydrant, driveway. 2. Photograph each sign, from the sidewalk. 3. Measure or estimate each length and total it. 4. Write five sentences recommending one change, using your numbers.',
    },
  },
  // ───────────────────────── 13 ─────────────────────────
  {
    id: 'up202-13',
    title: 'Project: choose your street and plan the audit',
    minutes: 13,
    goals: [
      'Pick one street segment and ask one clear question about it',
      'List the data you will collect and when, with a safe plan',
      'Write a short project brief you can follow and show',
    ],
    steps: [
      {
        say: 'Welcome to the project unit. Four lessons, one piece of work that is yours to keep: a Street Report Card for a real street near where you live.',
        board: {
          title: 'UP 202 · Project: a Street Report Card',
          lines: [
            'Lesson 13: plan it',
            'Lesson 14: collect the data',
            'Lesson 15: check it and improve it',
            'Lesson 16: finish it and show it',
          ],
        },
      },
      { say: 'The idea is simple. Study one stretch of street as a planner would, grade how well it serves everyone, and propose one change backed by numbers.' },
      { say: 'Each lesson’s homework is that step, done in real life. By the end you will have a two-page brief, and something to say in an interview.' },
      {
        say: 'Choose the segment first. About a quarter mile is right: long enough to hold something interesting, short enough to cover in a few sittings.',
        board: {
          title: 'Choose the segment',
          lines: [
            'About a quarter mile of one street',
            'It has at least one crossing and one stop or school',
            'You can reach it on foot, in daylight',
            'It has something you care about changing',
          ],
        },
      },
      { say: 'Good segments often hide in plain sight: the street to the library, the road past your school, the block with the bus stop you use every week.' },
      { say: 'A quarter mile is 1,320 feet. Walking at three miles an hour, you cover it in about five minutes, so you can walk it end to end several times.' },
      {
        solve: {
          title: 'Walking your segment',
          prompt: 'Your segment is a quarter mile long. You walk 3 miles per hour. How many minutes does one end-to-end walk take?',
          answer: 5,
          unit: 'minutes',
          hints: [
            'Time = distance ÷ speed, in hours. Then convert to minutes.',
            '0.25 ÷ 3 = 1/12 of an hour. One hour is 60 minutes.',
          ],
          solution: 'Time = 0.25 mile ÷ 3 mph = 1/12 hour. 1/12 × 60 = 5 minutes per end-to-end walk.',
          after: 'Five minutes a pass. You can walk it three times, once for each question, and still be home for dinner.',
        },
      },
      { say: 'Next, one question. “Is this street good?” is too big. “How well does Elm Street serve people on foot, on bikes, on the bus and in cars?” is workable.' },
      {
        say: 'Then list what you will collect. Each item answers one part of the question, and every item must be something you can really do on a sidewalk.',
        board: {
          title: 'The data plan',
          lines: [
            'Cross-section: measure or map the widths',
            'Counts: 15 minutes, twice, of people and vehicles',
            'Speeds: a rough hand-timed check of 20 cars',
            'Crossings and transit: times, stops, headways',
            'Parking: count cars on one block, at three times',
          ],
        },
      },
      { say: 'Keep the list short. Five kinds of data done carefully are worth more than fifteen done badly, and you have only four sittings.' },
      { say: 'Decide when you will do each one. Two different times of day make counts far more trustworthy than one. Morning and late afternoon is a good pair.' },
      {
        say: 'Safety first, and it is not negotiable. A report card is never worth an injury or a confrontation.',
        board: {
          title: 'Rules for fieldwork',
          lines: [
            'Stay on the sidewalk; never stand in the road',
            'Go in daylight; bring a friend if you can',
            'Do not photograph children or faces',
            'Stay off private property; be polite if asked',
          ],
        },
      },
      {
        check: {
          ask: 'Which segment is the best choice for your project?',
          replies: [
            'A whole five-mile arterial through town',
            'A quarter mile near home with a crossing and a bus stop',
            'A private road you cannot enter',
            'A highway with no sidewalk',
          ],
          right: 1,
          why: 'A short segment you can reach safely on foot, with real things to study, keeps the project doable. The others are too long, off limits or unsafe.',
        },
      },
      {
        check: {
          ask: 'Which plan for counting is the most trustworthy?',
          replies: [
            'One 15-minute count at 8 AM only',
            'Two 15-minute counts at different times, with weather noted',
            'A guess from memory',
            'Counting from the middle of the road',
          ],
          right: 1,
          why: 'Two counts at different times show more of the street’s day, and noting the weather lets a reader judge them. The others are thin, unreliable or unsafe.',
        },
      },
      { say: 'Pack light: a clipboard, a pencil, a phone with a stopwatch, a tape or a map tool, and water. Wear something comfortable and bright enough to be seen.' },
      {
        lab: {
          title: 'Pick the segment',
          at: 2,
          intro: 'Come to the map table. Marco has three candidate streets on screen. Help him pick the one a student could really study.',
          steps: [
            {
              do: 'Look at Street A, a long arterial with fast traffic',
              see: 'It is two miles of four lanes with few crossings. It would take many hours to cover, and standing near it is unsafe.',
            },
            {
              do: 'Look at Street B, a quiet cul-de-sac',
              see: 'Almost nobody walks or rides a bus there. Counts would be nearly zero and there is little to compare.',
            },
            {
              do: 'Look at Street C, a quarter mile with a school and a stop',
              ask: 'Street C has sidewalks, one crossing, a bus stop and shops. Why is it the best choice?',
              replies: [
                'Short, safe to reach, and full of things to measure',
                'It is the longest',
                'Nobody uses it',
              ],
              right: 0,
              why: 'A project needs a manageable length, safe access and enough activity to count. Street C offers all three and a clear question.',
            },
          ],
          record: 'In your own words: which street near you would you pick, and why is it a good fit?',
          after: 'Choosing well is half the project. A good segment makes the rest feel easy.',
        },
      },
      {
        code: {
          title: 'Write your project brief',
          kind: 'write',
          prompt: 'In 4 to 7 sentences, write your brief: the street and segment, your one question, the data you will collect, and when you will collect it.',
          starter: '',
          tests: [
            { name: 'Names a street or segment', uses: 'street|avenue|road|boulevard|lane|drive|segment|block', flags: 'i' },
            { name: 'States a question', uses: 'how well|whether|\\?|question', flags: 'i' },
            { name: 'Lists data to collect', uses: 'count|measure|speed|parking|crossing', flags: 'i' },
            { name: 'Says when', uses: 'morning|afternoon|evening|saturday|sunday|weekday|week', flags: 'i' },
            { name: 'Four to seven sentences', sentences: [4, 7] },
          ],
          hints: [
            'Start with the street and the stretch: from this corner to that one, about a quarter mile.',
            'State the question, then list the counts, measurements and checks, then say which days and times.',
          ],
          solution: 'I will study Maple Avenue from Oak Street to the library, about a quarter mile. My question is how well it serves people on foot, on bikes, on the bus and in cars. I will measure the street’s cross-section, count people and vehicles for 15 minutes twice, and time the crossing near the library. I will also count parked cars on one block and check the bus schedule. I will do the morning count on a weekday and the afternoon count on Saturday. I will stay on the sidewalk and work in daylight.',
          review: 'Look for a named segment, a single clear question, a concrete list of what will be collected, a specific time plan, and a note on safety. It should read as a plan someone else could follow.',
          after: 'That brief is your contract with yourself. Pin it where you can see it.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why do you narrow a project to one segment and one question before collecting anything?',
          look: ['question', 'segment', 'focus', 'data', 'finish'],
          model: 'A short segment and a clear question tell you what to collect, keep the work small enough to finish and give your results meaning. Without them you gather piles of numbers that answer nothing.',
        },
      },
      { pause: 'Any questions? Hold V to talk, or type them. Next lesson you go outside with a clipboard.' },
    ],
    recap: [
      'Pick about a quarter mile of one street that is safe to reach and has things to count.',
      'Ask one clear question, and list data that each answers part of it.',
      'Plan two different times for counts, and follow the safety rules every time.',
      'Write a short brief of segment, question, data and dates, and keep it handy.',
    ],
    words: [
      { term: 'segment', means: 'one stretch of a street, such as from one corner to another' },
      { term: 'field data', means: 'numbers and notes you collect yourself by going and looking' },
      { term: 'project brief', means: 'a short written plan saying what a project will do and how' },
      { term: 'report card', means: 'a set of grades or scores that sums up how well something works' },
    ],
    homework: {
      deed: 'Pick your street and write your project brief',
      how: '1. Walk or map three candidate segments of about a quarter mile near you. 2. Choose the best one using the checks from class, and note why. 3. Write your project brief of 4 to 7 sentences: segment, one question, the data you will collect, and the days and times. 4. Save it as a page or document with the date. This is page one of your portfolio piece.',
    },
  },

  // ───────────────────────── 14 ─────────────────────────
  {
    id: 'up202-14',
    title: 'Project: collect your field data',
    minutes: 14,
    goals: [
      'Collect counts, measurements and a rough speed check safely',
      'Turn hand-timed seconds into miles per hour',
      'Keep field notes clean enough to trust later',
    ],
    steps: [
      {
        say: 'You have a segment and a plan. Today is the fieldwork. The aim is data you would trust a week from now, not a pile of scribbles.',
        board: {
          title: 'UP 202 · Project: collect the data',
          lines: [
            'The tally sheet and the counting rules',
            'Measuring the cross-section',
            'A rough speed check, safely',
            'Field notes you can trust',
          ],
        },
      },
      { say: 'Start with a tally sheet. Rows for four movements: people walking, people on bikes or scooters, cars and buses. A column per five minutes.' },
      {
        say: 'Count from a fixed sidewalk spot for a set 15 minutes, and write the start time, the weather and anything unusual. That makes it repeatable.',
        board: {
          title: 'Counting rules',
          lines: [
            'One fixed spot, one set 15 minutes',
            'Count both directions, in five-minute columns',
            'Tally marks as it happens; add up after',
            'Write the time, the weather, and any event',
          ],
        },
      },
      { say: 'Count twice, at different times. A single count tells you what happened in that quarter hour, and a rainy Tuesday morning is not every day.' },
      {
        say: 'Before you leave, check the sheet. Is the date on it, the time, the weather, the spot? A count without those cannot be repeated or believed.',
        board: {
          title: 'Before you leave the field',
          lines: [
            'Date, start time and weather written down',
            'Your spot marked on a map or photo',
            'Units written beside every number',
            'Photos of the street, never of faces',
          ],
        },
      },
      { say: 'Next, the cross-section. Measure or use a map tool to find each width from building to building: sidewalks, strips, lanes, parking, any bike lane.' },
      { say: 'Mark the missing things too. No sidewalk on one side, no curb ramp, a bus stop with no bench. What is absent is evidence as well.' },
      {
        say: 'For speed you need two fixed points, like two utility poles, a measured distance apart. Time how long free-flowing cars take between them.',
        board: {
          title: 'A rough speed check',
          lines: [
            'Pick two poles a known distance apart; find it on a map',
            '88 feet per second is exactly 60 miles per hour',
            'Speed (mph) = distance ÷ seconds × 0.682',
            'Time 20 cars; leave out cars held up by others',
          ],
        },
      },
      { say: 'This is a hand-timed estimate, not an official speed count. Say so in your report. It still shows whether cars go far above the limit.' },
      {
        solve: {
          title: 'From seconds to miles per hour',
          prompt: 'Two poles are 88 feet apart. A car takes 2.5 seconds to pass between them. What is its speed in miles per hour, to the nearest whole number?',
          answer: 24,
          tolerance: 0.5,
          unit: 'mph',
          hints: [
            '88 feet in 1 second is 60 mph. Then scale for 2.5 seconds.',
            '60 ÷ 2.5 = 24.',
          ],
          solution: '88 ft per second equals 60 mph, so 88 feet in 2.5 seconds is 60 ÷ 2.5 = 24 mph. Check: 88 ÷ 2.5 = 35.2 ft/s, and 35.2 × 0.682 = 24.',
          after: 'Twenty-four miles an hour. The shortcut of 88 feet means 60 mph makes the math easy in the field.',
        },
      },
      {
        check: {
          ask: 'Over an 88-foot stretch a car takes 4 seconds. About how fast is it going?',
          replies: ['10 mph', '15 mph', '22 mph', '30 mph'],
          right: 1,
          why: '88 feet in 1 second is 60 mph, so 4 seconds is 60 ÷ 4 = 15 mph. A longer time means a slower car.',
        },
      },
      { say: 'One more habit: write your raw numbers first, in pen if you like, and tidy them later in a second copy. Never erase what you really saw.' },
      { say: 'Some safety notes for the speed check. Stay on the sidewalk, never aim a radar or camera at drivers, and stop if anyone seems bothered by you.' },
      {
        check: {
          ask: 'You counted on a rainy school-holiday morning and saw almost no one walking. What should you do about the count?',
          replies: [
            'Report it as the normal level for the street',
            'Record the weather and day, and count again at another time',
            'Throw the street out of your project',
            'Triple the number to correct for rain',
          ],
          right: 1,
          why: 'A count is true for that time only. Note the conditions and repeat on a normal day, and compare the two honestly.',
        },
      },
      {
        lab: {
          title: 'From clipboard to table',
          at: 0,
          intro: 'Come to the demonstration table. Professor Hoekstra has a messy field sheet laid out. We will turn it into a clean table you can trust.',
          steps: [
            {
              do: 'Read the raw tally sheet',
              see: 'Tally marks, a coffee ring and numbers in the margin. The time and weather are missing. Nobody could repeat this count.',
            },
            {
              do: 'Add up each column and label it',
              see: 'The totals appear in neat rows: 36 people walking, 4 on bikes, 52 cars and 2 buses in the 15 minutes. Now the numbers can be compared.',
            },
            {
              do: 'Scale it to an hour',
              ask: 'Fifty-two cars in 15 minutes. What is the rough hourly figure, and what should you say about it?',
              replies: [
                'About 208 an hour, a rough estimate from one count',
                'Exactly 208 an hour, always',
                'About 52 an hour',
              ],
              right: 0,
              why: 'Multiply by four for a rough hour, and say it is rough. One quarter hour can be unusually busy or quiet.',
            },
          ],
          record: 'In your own words: what makes a field count something you can trust later?',
          after: 'Clean records are what make a student project look like real work.',
        },
      },
      { say: 'Back at your desk, type your tally into one table before you forget what the marks meant. The same evening is best.' },
      {
        code: {
          title: 'Write what the data show',
          kind: 'write',
          prompt: 'In 3 to 6 sentences, describe three things your data show, each with a number. Say what you counted or measured, and what it suggests.',
          starter: '',
          tests: [
            { name: 'Uses numbers', count: '\\d+', min: 3 },
            { name: 'Names what was counted or measured', uses: 'count|measured|timed|tally|observed', flags: 'i' },
            { name: 'Says what it suggests', uses: 'suggest|show|means|because|so', flags: 'i' },
            { name: 'Three to six sentences', sentences: [3, 6] },
          ],
          hints: [
            'Pick three solid findings, such as a count, a width and a speed.',
            'For each one give the number first, then say what it suggests about the street.',
          ],
          solution: 'In 15 minutes on Tuesday morning I counted 36 people walking and 52 cars. The sidewalk on the north side is only 3 feet wide, which is narrower than most guidance. Hand-timed speeds averaged about 31 mph on a street posted at 25, so cars run over the limit. Together these suggest a street that serves cars better than walkers.',
          review: 'Look for three real, numbered findings, each tied to what was measured, with a plain statement of what it suggests. No claims the data cannot support.',
          after: 'Three numbers and what they mean: that is the heart of the report card.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why do you write the time, weather and spot on every count?',
          look: ['repeat', 'weather', 'compare', 'trust', 'time'],
          model: 'Counts vary with the hour and the weather. Writing them down lets you or a reader repeat the count, compare it fairly with another and judge how much to trust it.',
        },
      },
      { pause: 'Any questions? Hold V to talk, or type them. Next lesson we test your numbers for holes.' },
    ],
    recap: [
      'Count from one fixed sidewalk spot for a set 15 minutes, twice, and write down time and weather.',
      'Measure widths and note what is missing; absence is evidence too.',
      'A rough speed check: 88 feet in one second is 60 mph, so mph = feet ÷ seconds × 0.682. Say it is hand-timed.',
      'Record raw numbers first, label them, and say how rough each figure is.',
    ],
    words: [
      { term: 'tally sheet', means: 'a form for marking counts as they happen, with time and conditions noted' },
      { term: 'field notes', means: 'your records written on the spot, before you tidy them up' },
      { term: 'sample', means: 'the small slice of time or cars you actually observed' },
      { term: 'hand-timed', means: 'measured with a stopwatch by a person rather than with a machine' },
    ],
    homework: {
      deed: 'Do your field counts and measurements',
      how: '1. Do two 15-minute counts from a fixed sidewalk spot on your segment, at two different times. 2. Measure or map the cross-section and note anything missing. 3. If you can do it safely, hand-time 20 cars between two poles a known distance apart and convert to mph. 4. Tidy your tally into one table with times and weather. Keep the raw sheets. Stay on the sidewalk, in daylight.',
    },
  },

  // ───────────────────────── 15 ─────────────────────────
  {
    id: 'up202-15',
    title: 'Project: check it, score it, fix one thing',
    minutes: 13,
    goals: [
      'Test your own numbers for holes and bias',
      'Score the street against simple benchmarks',
      'Choose one improvement and draw it with its effect',
    ],
    steps: [
      {
        say: 'You have numbers. Now be your own toughest reviewer. A planner who checks first is believed. One who is caught out later is not.',
        board: {
          title: 'UP 202 · Project: check and improve',
          lines: [
            'Check the numbers for holes',
            'Score each part against a benchmark',
            'Pick one improvement',
            'Draw it, and say what it changes',
          ],
        },
      },
      {
        say: 'Start with a handful of checks. Each one catches a common mistake. Run them all before you write a word of findings.',
        board: {
          title: 'Check your own numbers',
          lines: [
            'Do the totals add up? Redo one by hand',
            'Do your two counts roughly agree? If not, why?',
            'Could weather or a holiday explain it?',
            'Is anything missing, like a time or a unit?',
          ],
        },
      },
      { say: 'Bias is the next worry. Count only at 8 AM and you measured the school run, not the street. Say what your counts represent, and do not stretch them.' },
      { say: 'Small samples need modest words. Twenty timed cars can say that speeds look high. They cannot prove an exact average.' },
      {
        check: {
          ask: 'Your two morning counts are 52 and 150 cars. What is the best next step?',
          replies: [
            'Average them and move on',
            'Look for why they differ, such as an event or the time, before using either',
            'Use only the higher one',
            'Delete both counts',
          ],
          right: 1,
          why: 'A big gap means something changed: time, weather or a counting error. Find the reason first, then decide how to report both honestly.',
        },
      },
      { say: 'Now score the street. A common benchmark is a sidewalk five feet clear; four is often allowed only with passing spaces. Check your city’s rule.' },
      {
        say: 'Give each of five parts a score from 1 to 4. Write the benchmark beside each, so a reader can see how you judged and disagree with you.',
        board: {
          title: 'The report card',
          lines: [
            'Walking: sidewalk width, crossings, curb ramps',
            'Biking: a protected lane, or low speeds',
            'Transit: stop comfort, frequency, span',
            'Safety: speeds, crossing times, crash record',
            'Parking and curb: occupancy, loading, access',
          ],
        },
      },
      { say: 'Be fair in your grading. A street can be good for cars and poor for walkers, and your card should show both without scolding anyone.' },
      { say: 'Scores are opinions with evidence behind them. Write one sentence beside each that points to a number. Without the number it is just a grade.' },
      {
        solve: {
          title: 'How much shorter is the crossing?',
          prompt: 'Your crossing is 48 feet. A curb extension would cut it to 36 feet. By what percent does the crossing distance fall?',
          answer: 25,
          unit: 'percent',
          hints: [
            'Percent change = (old − new) ÷ old × 100.',
            '48 − 36 = 12. Divide by 48.',
          ],
          solution: '(48 − 36) ÷ 48 = 12 ÷ 48 = 0.25, so the crossing is 25% shorter. At 3.5 ft/s that cuts the time from 13.7 to 10.3 seconds.',
          after: 'A quarter off the exposure, for a few concrete blocks. That is a result you can put in your report.',
        },
      },
      { say: 'Pick one improvement, and let your lowest score choose it. A small, cheap fix with a clear effect beats a grand plan nobody will build.' },
      { say: 'Say roughly what it costs, as a range, and who would build it. Paint and posts are cheap; new sidewalk or a signal is costly. Never invent a price.' },
      {
        say: 'Cheap fixes can be tested first. Cities now try paint, posts and planters for months, count the results, and only then pour concrete.',
        board: {
          title: 'Sizing an improvement',
          lines: [
            'Paint and posts: tested fast and cheap',
            'Concrete curb work: costs more, lasts longer',
            'A new signal or sidewalk: costs the most',
            'Say who would build it, and how long it takes',
          ],
        },
      },
      {
        lab: {
          title: 'Draw the fix',
          at: 1,
          intro: 'Come to the model city. Your segment is laid out in wood blocks. Let’s test your improvement before you put it on paper.',
          steps: [
            {
              do: 'Lay out the street as it is',
              see: 'The blocks show a 40-foot street with a 3-foot sidewalk on one side, a long crossing near the library and cars parked right to the corner.',
            },
            {
              do: 'Place your improvement',
              see: 'You pull the parked cars back from the corner and build a curb extension. The crossing shrinks, and drivers can now see walkers earlier.',
            },
            {
              do: 'Check what it costs the street',
              ask: 'Moving the parking back from the corner loses two spaces. What should your report say?',
              replies: [
                'Name the loss, and say why it is worth it',
                'Hide the lost spaces',
                'Say nobody loses anything',
              ],
              right: 0,
              why: 'Every fix has a cost. Naming it builds trust, and it lets readers weigh it against the safety gain.',
            },
          ],
          record: 'In your own words: what is the one change you would make, and what does it cost?',
          after: 'A drawing and an honest cost. That is what turns an opinion into a proposal.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why should your report card point to a number next to every grade?',
          look: ['number', 'evidence', 'benchmark', 'reader', 'disagree'],
          model: 'A grade alone is an opinion. A number and a benchmark show how you judged, so a reader can check your work or disagree on the facts. Evidence is what makes the report believed.',
        },
      },
      {
        check: {
          ask: 'Which improvement best fits a low score for crossing safety near a school, on a small budget?',
          replies: [
            'A raised crosswalk and curb extension',
            'A six-lane widening',
            'A new parking garage',
            'A higher speed limit',
          ],
          right: 0,
          why: 'A raised crosswalk slows cars and a curb extension shortens the crossing. Both are cheap and aimed at the exact weakness you found.',
        },
      },
      { say: 'Before you finish, show the draft to one person who knows the street: a neighbor, a parent, a bus driver. Ask what you missed. They will tell you.' },
      { pause: 'Any questions? Hold V to talk, or type them. Next lesson is the finish, and the part that opens doors.' },
    ],
    recap: [
      'Check your numbers: redo one total, compare counts, explain gaps, and note weather and bias.',
      'Score each part of the street from 1 to 4, with a benchmark and a number beside each score.',
      'Choose one affordable improvement that targets your lowest score, and name its cost.',
      'Draw the change, work out what it improves, and ask someone who knows the street to read it.',
    ],
    words: [
      { term: 'benchmark', means: 'a standard you measure something against, such as a minimum sidewalk width' },
      { term: 'bias', means: 'a way your sample leaves out or overstates part of the truth' },
      { term: 'sample size', means: 'how many observations you have to base a claim on' },
      { term: 'percent change', means: 'the difference between old and new, divided by old' },
      { term: 'low-cost improvement', means: 'a cheap fix such as paint, posts or signs that tests an idea' },
    ],
    homework: {
      deed: 'Score your street and sketch one improvement',
      how: '1. Re-check your numbers: redo one total by hand and write why your two counts differ. 2. Score five parts of your segment from 1 to 4, writing the benchmark and a number beside each. 3. Choose one improvement for your lowest score and draw the before and after cross-section on paper, with a cost range. 4. Show the draft to a neighbor or friend and write down one thing they say. Keep it all.',
      link: 'https://nacto.org/publication/urban-street-design-guide/',
    },
  },

  // ───────────────────────── 16 ─────────────────────────
  {
    id: 'up202-16',
    title: 'Project: finish, show and name your work',
    minutes: 14,
    goals: [
      'Assemble a clear two-page brief from your project',
      'Write a résumé line and a short interview answer about it',
      'Name what to learn next in transportation planning',
    ],
    steps: [
      {
        say: 'Last lesson. You have the data, the scores and a fix. Now you make it something another person can read in two minutes and remember.',
        board: {
          title: 'UP 202 · Project: finish and show',
          lines: [
            'A two-page brief',
            'A message to the people who decide',
            'A résumé line and a 60-second story',
            'What to learn next',
          ],
        },
      },
      { say: 'Two pages is plenty. Decision-makers rarely read more. Put the answer first, then the evidence, then the ask.' },
      {
        say: 'Here is a layout that works. Page one is what you found. Page two is what you propose. Pictures do much of the talking.',
        board: {
          title: 'Your two-page brief',
          lines: [
            'Title, your name, date, and one-line question',
            'Page 1: a map or photo, the report card, 3 findings',
            'Page 2: the improvement, drawn before and after',
            'Cost range, what it loses, and what to do next',
            'A note on limits: how rough each number is',
          ],
        },
      },
      { say: 'The limits note matters. Say how long you counted, that the speeds were hand-timed, and what you did not measure. Honesty about limits earns trust.' },
      { say: 'Cite what is not yours: a posted limit, a schedule, a width standard. Name where it came from. Your own counts you can label as yours.' },
      { say: 'Keep the language plain. Skip words like “level of service” unless you explain them. A neighbor should be able to follow every sentence.' },
      {
        check: {
          ask: 'What belongs at the very top of your brief?',
          replies: [
            'Your full method in detail',
            'The question and the main finding in a line',
            'A thank-you list',
            'The raw tally sheet',
          ],
          right: 1,
          why: 'Readers decide in seconds whether to go on. Lead with the question and your answer, and keep the detail for after.',
        },
      },
      { say: 'Then send it somewhere. Many cities have a public works or planning email and a 311 line for street issues. A resident is welcome to comment.' },
      { say: 'Write a short email with the brief attached: who you are, what you studied, the one change you propose, and thanks. Ask them to consider it.' },
      {
        say: 'Now the part that opens doors: naming it. A good résumé line starts with a verb, says what you did, gives a number and shows a result.',
        board: {
          title: 'A résumé line and a story',
          lines: [
            'Verb + what + number + result',
            'Audited a quarter-mile street: counts, speeds, crossings',
            'Proposed a curb extension to cut crossing time 25%',
            'Interview story: situation, what you did, the result',
            'Say “student project”; never claim a job you did not hold',
          ],
        },
      },
      {
        say: 'In an interview, tell it in about a minute: why you chose the street, what you measured, a number that surprised you, your proposal, what you learned.',
        board: {
          title: 'Your 60-second story',
          lines: [
            'Why this street, and what the project was',
            'What you measured, in one sentence',
            'The number that surprised you',
            'What you proposed, and what you learned',
          ],
        },
      },
      {
        check: {
          ask: 'Which résumé line is the strongest for this project?',
          replies: [
            'Worked on transportation stuff',
            'Audited a quarter-mile street and proposed a curb extension cutting crossings 25%',
            'Responsible for fixing the city’s traffic',
            'Studied streets',
          ],
          right: 1,
          why: 'It begins with a verb, says what was done, and gives numbers and a result. It is also honest about scale. The others are vague or overclaim.',
        },
      },
      {
        code: {
          title: 'Tell it in a minute',
          kind: 'write',
          prompt: 'Write the answer you would give in an interview in 4 to 7 sentences: the street, what you measured, one real number, your proposal, and what you learned.',
          starter: '',
          tests: [
            { name: 'Names the street or segment', uses: 'street|avenue|road|segment|block', flags: 'i' },
            { name: 'Says what was measured', uses: 'count|measure|timed|speed|crossing|survey', flags: 'i' },
            { name: 'Includes a number', uses: '\\d', flags: 'i' },
            { name: 'States a proposal', uses: 'propos|recommend|suggest', flags: 'i' },
            { name: 'Says what was learned', uses: 'learn|realiz|found out|taught', flags: 'i' },
            { name: 'Four to seven sentences', sentences: [4, 7] },
          ],
          hints: [
            'Open with why you chose the street and what the project was.',
            'Give one number that surprised you, your single proposal and one thing you learned.',
          ],
          solution: 'For a transportation planning class I studied a quarter mile of Maple Avenue near my home. I counted people and vehicles at two times, measured the street’s width and timed the crossing near the library. The surprise was that the crossing took almost 14 seconds to walk, while the cars ran about 31 mph. I proposed a curb extension to shorten the crossing by about a quarter. I learned that a few honest numbers make a request much harder to ignore.',
          review: 'Look for a clear story arc, one memorable number, a concrete proposal, an honest sense of scale, and a real lesson learned. It should sound like a person, not a report.',
          after: 'If you can say that without notes, you can talk about any project you ever do.',
        },
      },
      { say: 'What next? Keep the whole project in one folder: brief, tally sheets, photos and drawing. A portfolio is just proof that you can do the work.' },
      {
        say: 'To keep going: read the NACTO street design guide, learn GIS in UP 201, and read your city’s next transportation plan. Beginners are welcome.',
      },
      {
        explain: {
          ask: 'In your own words: why do you put the question and main finding at the top of a brief instead of your method?',
          look: ['reader', 'answer', 'first', 'decide', 'time'],
          model: 'Busy readers decide in seconds whether to keep going. Leading with the question and the main finding gives them the point at once, and the method and detail follow for those who want to check your work.',
        },
      },
      { pause: 'Any questions? Hold V to talk, or type them. You have done a real piece of transportation planning. Be proud of it, and keep the folder.' },
    ],
    recap: [
      'A two-page brief leads with the question and answer, then evidence, the proposal, its cost and its limits.',
      'Send it to the people who decide: public works, planning or a 311 line, politely and briefly.',
      'A résumé line is verb, what, number, result, and says student project honestly.',
      'Keep the whole project in a folder, and keep learning: street design guides, GIS and local plans.',
    ],
    words: [
      { term: 'portfolio', means: 'a folder of your finished work that shows what you can do' },
      { term: 'public comment', means: 'a resident’s written or spoken input to a government decision' },
      { term: 'limits note', means: 'a short statement of how rough your data are and what you did not measure' },
      { term: 'résumé line', means: 'one short sentence on a résumé that names an action and its result' },
    ],
    homework: {
      deed: 'Finish your brief and send it to your city',
      how: '1. Put your project into a two-page brief: question and finding at the top, report card and three findings on page one, the drawn improvement, cost range and limits on page two. 2. Write one résumé line and a 60-second interview answer. 3. Save everything in one folder. 4. If you wish, email the brief to your city’s public works or planning contact with a short, polite note. Keep a copy of what you send.',
    },
  },
];

export const EXAM = [
  {
    ask: 'Why do planners call travel “derived demand”?',
    replies: [
      'People want the places they reach, not the trip itself',
      'Travel is derived from fuel prices',
      'Roads create the demand for travel',
      'Only commuting counts as travel',
    ],
    right: 0,
    why: 'Nobody wants a bus ride for its own sake. They want work, shops and school. So where destinations stand decides how much and how far people travel.',
  },
  {
    ask: 'A 150-home neighborhood uses a rate of 9 car trips per home per day, and 10% of those trips fall in the peak hour. About how many peak-hour trips?',
    replies: ['9', '15', '1,350', '135'],
    right: 3,
    why: '150 × 9 = 1,350 trips a day. Ten percent is 135 in the peak hour. Roads are sized for that busiest hour.',
  },
  {
    ask: 'A study area has 800 commuters: 560 drive alone, 80 carpool, 80 transit, 40 bike and 40 walk. What is the walking mode share?',
    replies: ['4%', '5%', '10%', '40%'],
    right: 1,
    why: 'Mode share = trips on the mode ÷ all trips. 40 ÷ 800 = 0.05, or 5%.',
  },
  {
    ask: 'Which change would most reduce car trips in a new neighborhood?',
    replies: [
      'Wide roads and big lots',
      'More parking spaces per home',
      'Mixing shops and homes with connected sidewalks',
      'Placing shops a mile from all homes',
    ],
    right: 2,
    why: 'Diversity (mixed uses) and design (connected sidewalks) put daily needs within walking distance, so fewer trips need a car.',
  },
  {
    ask: 'A street has an 80-ft right-of-way. Two 6-ft sidewalks, two 6-ft planting strips, two 11-ft travel lanes and two 7-ft bike lanes are planned. How many feet remain?',
    replies: ['4 ft', '12 ft', '20 ft', '60 ft'],
    right: 2,
    why: 'Sidewalks 12 + strips 12 + lanes 22 + bike lanes 14 = 60 ft placed. 80 − 60 = 20 ft left, which could hold parking or a turn lane.',
  },
  {
    ask: 'A speed limit is cut from 40 mph to 20 mph by narrowing lanes and adding raised crossings. Why does this save lives?',
    replies: [
      'Crash energy and stopping distance both fall sharply',
      'Fewer people will walk',
      'Drivers will take another street',
      'Crashes become impossible',
    ],
    right: 0,
    why: 'Energy grows with the square of speed, so halving the speed cuts it to a quarter, and the car stops in a much shorter distance. The risk of death for a person struck falls steeply.',
  },
  {
    ask: 'A bus route has a 70-minute cycle time, counting layover. How many buses are needed to run every 14 minutes?',
    replies: ['4', '5', '6', '14'],
    right: 1,
    why: 'Buses needed = cycle time ÷ headway = 70 ÷ 14 = 5. To run every 7 minutes it would need 10.',
  },
  {
    ask: 'A route’s buses come every 24 minutes. If you arrive at a random moment, what is your average wait?',
    replies: ['6 min', '24 min', '48 min', '12 min'],
    right: 3,
    why: 'Average wait = headway ÷ 2 = 12 minutes. You might catch a bus right away or wait nearly 24; on average it is half.',
  },
  {
    ask: 'A city must choose between a new hourly route to a quiet neighborhood and more frequent service on its busiest line. Which choice follows a ridership goal?',
    replies: [
      'The more frequent busiest line',
      'The new hourly route',
      'Neither; transit never gets ridership',
      'Cut both and build a road',
    ],
    right: 0,
    why: 'Frequency on a busy corridor carries the most riders per dollar. The hourly route serves a coverage goal, which is valid but a different one.',
  },
  {
    ask: 'A code requires 2 spaces per home at 325 sq ft each. A 30-home project is built on 1 acre (43,560 sq ft). What share of the acre is parking?',
    replies: ['About 25%', 'About 45%', 'About 85%', 'About 100%'],
    right: 1,
    why: '30 × 2 = 60 spaces × 325 = 19,500 sq ft. 19,500 ÷ 43,560 = 0.45, so 45% of the land is parking. Minimums consume a lot of land.',
  },
  {
    ask: 'An 80-apartment building uses 6 car trips per apartment per day, and 10% of them fall in the peak hour. How many peak-hour car trips?',
    replies: ['480', '4.8', '48', '60'],
    right: 2,
    why: '80 × 6 = 480 trips a day. Ten percent of 480 is 48 in the peak hour.',
  },
  {
    ask: 'A district makes 2,400 person trips a day. Half go by car, at 1.5 people per car. How many car trips is that?',
    replies: ['1,200', '800', '1,800', '600'],
    right: 1,
    why: '2,400 × 0.5 = 1,200 people in cars. Divide by 1.5 people per car: 800 car trips.',
  },
  {
    ask: 'A plan puts a 5-ft bike lane right beside parked cars with no buffer. What is the main risk, and the usual fix?',
    replies: [
      'Opening doors can hit riders; add a buffer or move the lane',
      'The lane is too wide; make it narrower',
      'Cars will drive faster; add a lane',
      'Buses cannot pass; remove the sidewalk',
    ],
    right: 0,
    why: 'A door can swing across a lane beside parked cars. A buffer, or putting the lane between the curb and the parked cars, keeps riders clear.',
  },
  {
    ask: 'A crossing is 56 feet curb to curb. At 3.5 feet per second, how many seconds does a walker need?',
    replies: ['12 seconds', '14 seconds', '20 seconds', '16 seconds'],
    right: 3,
    why: 'Time = distance ÷ speed = 56 ÷ 3.5 = 16 seconds. Children and wheelchair users may need more.',
  },
  {
    ask: 'A trip: walk 4 min, wait for a bus with a 12-minute headway, ride 18 min, walk 5 min. Using the average wait, what is the door-to-door time?',
    replies: ['27 minutes', '39 minutes', '33 minutes', '45 minutes'],
    right: 2,
    why: 'The average wait is half the headway, 6 minutes. Total: 4 + 6 + 18 + 5 = 33 minutes.',
  },
  {
    ask: 'A route costs $90 per revenue hour and carries 30 boardings per revenue hour. What is its cost per boarding?',
    replies: ['$3', '$0.33', '$30', '$270'],
    right: 0,
    why: 'Cost per boarding = $90 ÷ 30 = $3. Divide cost by boardings, not the other way round.',
  },
  {
    ask: 'A clinic needs 80 spaces by day and 5 in the evening. A restaurant needs 10 by day and 70 in the evening. How many spaces does one shared lot need?',
    replies: ['150', '75', '165', '90'],
    right: 3,
    why: 'Day: 80 + 10 = 90. Evening: 5 + 70 = 75. The lot must hold the larger, 90. Separate lots would need 150.',
  },
  {
    ask: 'Why must an agency check a big bus service cut for effects on minority and low-income riders?',
    replies: [
      'Because the routes with the fewest riders are never worth cutting',
      'Because federal rules require a fairness analysis for such changes',
      'Because fares must rise first',
      'Because buses may not be cut at all',
    ],
    right: 1,
    why: 'Title VI requires agencies that take federal transit money to analyze major changes for unfair burdens. The numbers alone cannot show who depends on a route.',
  },
  {
    ask: 'A block face has 30 spaces and 27 cars at noon, while the next block is half empty. What is the best first move?',
    replies: [
      'Build a garage on the full block',
      'Use pricing or limits on the full block and sign drivers to the empty one',
      'Remove parking from both blocks',
      'Do nothing, since there is no problem',
    ],
    right: 1,
    why: '27 of 30 is 90%, above the 85% target, while the next block has room. Managing the busy block and guiding drivers is cheaper than building.',
  },
  {
    ask: 'Your project counts were taken for 15 minutes on one rainy Tuesday morning. What is the honest way to report them?',
    replies: [
      'State the day and weather, call them rough, and recount at another time',
      'Present them as the street’s usual traffic',
      'Multiply by ten to make them typical',
      'Leave out the weather',
    ],
    right: 0,
    why: 'A count is true for the moment it was taken. Naming the conditions and its limits, and repeating it, makes your claim honest and believable.',
  },
];
