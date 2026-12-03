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
];
