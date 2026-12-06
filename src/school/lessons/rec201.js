// REC 201 — Outdoor Leadership & Wilderness Safety. Professor Beau Landreneau,
// the Gym Floor (the Fieldhouse, Laurelcrest). Leave No Trace and reading a
// landscape, navigation with map, compass and GPS, leading a group on the trail,
// and wilderness first aid and evacuation — at an introductory level; a real
// first aid course comes after it. Its stations: 0 the demonstration table (a
// model landscape, then the compass), 1 the gym floor (cones for a trail; Noor as
// a patient). The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'rec201-1',
    title: 'Leave No Trace and reading a landscape',
    minutes: 13,
    goals: [
      'Name the seven Leave No Trace principles and apply them',
      'Choose a durable campsite by reading the land',
      'Handle waste, food scraps and dishwater the right way outdoors',
    ],
    steps: [
      {
        say: "Welcome back to the Gym Floor. I'm Professor Landreneau. Today I take you outdoors, which is where I spent every summer for years.",
        board: {
          title: 'REC 201 · Lesson 1: Leave No Trace',
          lines: [
            'The seven principles of Leave No Trace',
            'Reading land: durable ground, water, hazards',
            'Waste, food and dishwater',
            'Today: choose a campsite and leave it clean',
          ],
        },
      },
      { say: 'I guided canoe trips for a decade. The best compliment a camp can get: after the group leaves, nobody can tell they were there.' },
      {
        say: 'That is Leave No Trace: seven principles from the Center for Outdoor Ethics, used by park services and outdoor schools across the U.S.',
        board: {
          title: 'Leave No Trace, principles 1 to 4',
          lines: [
            '1. Plan ahead and prepare',
            '2. Travel and camp on durable surfaces',
            '3. Dispose of waste properly',
            '4. Leave what you find',
          ],
        },
      },
      {
        say: 'And the last three.',
        board: {
          title: 'Leave No Trace, principles 5 to 7',
          lines: [
            '5. Minimize campfire impacts',
            '6. Respect wildlife',
            '7. Be considerate of other visitors',
            'They are habits, not laws: a leader teaches them',
          ],
        },
      },
      { say: 'Principle one is the leader’s job: know the rules of the area, the weather, the group size limit and where you may camp, before you leave.' },
      { say: 'Principle two: durable means ground that can take feet. Established trails and campsites, rock, gravel, dry grass and snow.' },
      { say: 'Fragile ground is the opposite: wet meadows, young plants, and in some deserts the dark crust of living soil. One footprint can last years.' },
      {
        check: {
          ask: 'You need a tent site. One is a bare, worn spot. The other is a soft flower meadow. Which do you pick, and why?',
          replies: ['The meadow, because it is comfortable', 'The worn site, because the damage is already done there', 'Either, if you are careful', 'Neither, you must camp on the trail'],
          right: 1,
          why: 'Concentrate impact on ground that is already worn and durable. Fresh meadows take years to heal, and a single night can leave a mark.',
        },
      },
      {
        say: 'Principle three: pack it out. Trash, leftover food and used toilet paper go with you. For human waste, you dig a cathole.',
        board: {
          title: 'Human waste, the usual advice',
          lines: [
            'Cathole 6 to 8 inches deep',
            'At least 200 feet (about 70 adult steps) from water',
            'Also away from the trail and camp',
            'Cover and disguise the hole. Pack out toilet paper',
            'Some places require carrying waste out: check the rules',
          ],
        },
      },
      { say: 'Dishes work the same way. Scrape the food, strain the wash water and scatter it widely, 200 feet from any stream or lake.' },
      { say: 'Food scraps count as trash. Even an orange peel takes a long time to break down in cold or dry places, and it teaches animals to look for people.' },
      {
        say: 'Principle six: keep your distance. The usual rule is at least 25 yards from most animals, and 100 yards from bears and wolves.',
        board: {
          title: 'Wildlife and food',
          lines: [
            'Watch from a distance. Never feed an animal',
            '25 yards from most animals, 100 from bears and wolves',
            'Store food and scented items properly at camp',
            'A fed animal is often a dead animal later',
          ],
        },
      },
      {
        lab: {
          title: 'Choosing a campsite on a model landscape',
          at: 0,
          intro: 'Come to the demonstration table. I built a small landscape in sand: a trail, a lake, a meadow, an old campsite and a stand of dead pines.',
          steps: [
            {
              do: 'Look over the sites',
              see: 'A flat, bare patch with an old fire ring sits 220 feet from the lake, a short way off the trail. A flowery meadow runs along the lakeshore. A dead pine, leaning, stands over a flat patch farther on.',
            },
            {
              do: 'Pick the site for a group of six',
              ask: 'Which site do you choose for one night?',
              replies: ['The lakeshore meadow', 'The worn flat site, set back from the lake', 'Under the leaning dead pine'],
              right: 1,
              why: 'It is durable ground that has been used, and it is at least 200 feet from the water. The meadow is fragile and too close to the lake, and dead trees can fall.',
            },
            {
              do: 'Plan the kitchen',
              ask: 'After supper there is dishwater with bits of rice in it. What do you do?',
              replies: ['Pour it straight into the lake', 'Strain out the food and pack it, then scatter the water 200 feet from the lake', 'Bury it all in one hole by the tent'],
              right: 1,
              why: 'Food bits are trash and go in the garbage bag. The strained water is scattered widely, far from water, so soap does not reach the lake.',
            },
            {
              do: 'Deal with an orange peel',
              ask: 'Someone offers to bury the orange peel or toss it into the bushes, since it is natural. What do you say?',
              replies: ['Bury it, it will rot', 'Toss it in the bushes, birds like it', 'Pack it out with the rest of the trash'],
              right: 2,
              why: 'Peels last for a long time, and animals dig them up or learn to find human food. Pack it out, including cores and shells.',
            },
          ],
          record: 'In your own words: the one thing about your campsite choice a stranger passing through could never tell afterwards.',
          after: 'That is a leader’s habit: choose well, work tidy and leave it better than you found it.',
        },
      },
      {
        check: {
          ask: 'You find a pretty arrowhead on a trail. What does the fourth principle, leave what you find, ask?',
          replies: ['Take it, since you found it', 'Photograph it and leave it where it lies', 'Move it to a safe place', 'Give it to another hiker'],
          right: 1,
          why: 'Rocks, plants, artifacts and shells belong to the place, and often to the law. A photo keeps the memory and leaves the next visitor the find.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does Leave No Trace say to camp on durable ground instead of on the prettiest spot?',
          look: ['durable', 'impact', 'fragile', 'recover'],
          model: 'Durable ground is already worn or tough, so the camp does little new damage. Pretty meadows and fresh ground are fragile and can take years to recover from even one night.',
        },
      },
      { pause: PAUSE },
      { say: 'When you lead, you set the example. Everyone watches what you do with that orange peel.' },
    ],
    recap: [
      'Leave No Trace has seven principles, from planning ahead to being considerate of others.',
      'Camp and walk on durable ground, such as established sites, rock, gravel and dry grass.',
      'Pack out trash, food scraps and toilet paper. Dig catholes 6 to 8 inches deep and 200 feet from water.',
      'Keep your distance from wildlife and never feed it: 25 yards, or 100 from bears and wolves.',
    ],
    words: [
      { term: 'Leave No Trace', means: 'seven principles for enjoying the outdoors with the least harm to it' },
      { term: 'durable surface', means: 'ground that can take foot traffic: trails, rock, gravel, dry grass, snow' },
      { term: 'cathole', means: 'a small hole, 6 to 8 inches deep, dug for human waste away from water' },
      { term: 'pack it out', means: 'carry your trash and leftover food away with you' },
      { term: 'fragile ground', means: 'meadows, wet soil and young plants that heal slowly when stepped on' },
    ],
    homework: {
      deed: 'Plan a mock Leave No Trace trip on paper',
      how: 'Pick a real park or forest near you. Read its website for rules on camping, fires, group size and food storage. Write a one-page plan covering all seven principles for a group of six: where you would camp, how you would deal with waste and dishwater, and what you would pack out.',
      link: 'https://lnt.org/why/7-principles/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'rec201-2',
    title: 'Navigation: map, compass and GPS',
    minutes: 14,
    goals: [
      'Read contour lines and measure a distance with a map scale',
      'Take a bearing and adjust for declination',
      'Explain how to use a GPS and a paper map as backups for each other',
    ],
    steps: [
      {
        say: 'Today you learn to find your way when there is no sign. Paper map, compass, and the phone in your pocket. Each has a job.',
        board: {
          title: 'REC 201 · Lesson 2: Navigation',
          lines: [
            'The map: scale and contour lines',
            'The compass: bearings and declination',
            'GPS: what it gives you, and when it fails',
            'Today: three tools, one route',
          ],
        },
      },
      { say: 'A leader who cannot navigate is a guide only until the trail forks. Then the whole group is lost together.' },
      {
        say: 'Start with the map. The U.S. Geological Survey makes topographic maps. They show the shape of the land with contour lines.',
        board: {
          title: 'Reading contour lines',
          lines: [
            'Each line joins points of the same elevation',
            'Contour interval: the rise between neighboring lines',
            'Lines close together: steep. Far apart: gentle',
            'Closed rings: a hilltop. V pointing uphill: a stream valley',
            'Thicker index lines carry the elevation number',
          ],
        },
      },
      { say: 'Why does this matter to a leader? Because the steepness of the route decides how long it takes, and how tired a group will be at the end.' },
      { say: 'Walk across a hillside along one contour line and you neither climb nor descend. Cross many lines in a short space and you are on a cliff.' },
      {
        check: {
          ask: 'On a map, the lines are packed tightly on the east side of a hill and spread far apart on the west side. Which side is steeper?',
          replies: ['The west side', 'The east side', 'Both are the same', 'You cannot tell'],
          right: 1,
          why: 'Close lines mean the elevation changes quickly over a short distance. The east side is steep, the west side gentle.',
        },
      },
      {
        say: 'Next, the scale. A common USGS scale is 1:24,000. One inch on the map is 24,000 inches on the ground, which is 2,000 feet.',
        board: {
          title: 'Map scale 1:24,000',
          lines: [
            '1 inch on map = 24,000 inches = 2,000 feet',
            '1 mile = 5,280 feet, about 2.64 inches on the map',
            'ground distance = map distance × 2,000 ft',
            'Always check the scale bar: other maps differ',
          ],
        },
      },
      {
        solve: {
          title: 'How far is the lake?',
          prompt: 'On a 1:24,000 map, the lake is 3.3 inches from your camp. How many miles is that on the ground? (1 mile = 5,280 feet)',
          answer: 1.25,
          tolerance: 0.02,
          unit: 'miles',
          hints: [
            'Each map inch is 2,000 feet. Multiply 3.3 by 2,000 first.',
            '6,600 feet. Now divide by 5,280 feet in a mile.',
          ],
          solution: '3.3 inches × 2,000 feet per inch = 6,600 feet. 6,600 ÷ 5,280 = 1.25 miles. That is straight-line distance. A winding trail is longer.',
          after: 'A mile and a quarter on the map, but the trail will wind. Add some, and plan for the hills.',
        },
      },
      {
        say: 'Now the compass. Its needle is a magnet, and the red end points to magnetic north. A bearing is an angle from north, clockwise, 0 to 360 degrees.',
        board: {
          title: 'Bearings',
          lines: [
            'North 0° · East 90° · South 180° · West 270°',
            'Measured clockwise from north',
            'Back bearing: add or subtract 180° to turn around',
            'Example: 75° out, 255° back',
          ],
        },
      },
      {
        say: 'Here is a catch. Magnetic north and true north, the one on the map, are not the same place. The angle between them is called declination.',
        board: {
          title: 'Declination',
          lines: [
            'True north: the geographic pole, the top of a map',
            'Magnetic north: where a compass needle points',
            'Declination changes with place and slowly with time',
            'East is +, west is −. Get the current value for your area',
            'magnetic bearing = true bearing − declination',
          ],
        },
      },
      { say: 'Check the declination on the map’s margin or a government calculator, such as the NOAA magnetic field calculator. Maps age, and the pole moves.' },
      { say: 'To read a bearing off the map: lay the compass edge along your route, turn the dial so its lines run with the map’s north, read the index line.' },
      { say: 'That number is a true bearing, because the top of the map is true north. Now we take one in the field, and then correct it.' },
      {
        lab: {
          title: 'Take a bearing with a compass',
          at: 0,
          intro: 'Come to the demonstration table. I set a compass beside a model of a ridge and a lake. We will take a bearing and then correct it.',
          steps: [
            {
              do: 'Point the direction-of-travel arrow at the ridge',
              see: 'Hold the compass flat in front of you at belt height. The big arrow on the baseplate points straight at the ridge top you want to reach.',
            },
            {
              do: 'Turn the housing until red is in the shed',
              see: 'You rotate the dial until the orienting arrow, the “shed”, lies under the red end of the needle. The number at the index line, where the base arrow meets the dial, is your bearing.',
            },
            {
              do: 'Read the bearing to a landmark due east',
              ask: 'A cairn sits due east of you on the table. Ignoring declination for now, what bearing do you read?',
              replies: ['90°', '180°', '270°'],
              right: 0,
              why: 'East is a quarter turn clockwise from north, which is 90°. South is 180° and west is 270°.',
            },
            {
              do: 'Correct for declination',
              ask: 'The map says declination is 10° east. The true bearing from the map to the lake is 90°. What do you set on the compass?',
              replies: ['100°', '90°', '80°'],
              right: 2,
              why: 'Magnetic = true − declination = 90 − 10 = 80°. With east declination you subtract. With west declination the number is negative, so you add.',
            },
          ],
          record: 'In your own words: why can a map bearing and a compass bearing differ, and how do you fix it?',
          after: 'Good. Many compasses let you set declination once, so you do not have to do the sum every time.',
        },
      },
      {
        solve: {
          title: 'From the map to the compass',
          prompt: 'A map shows a true bearing of 150° from the trailhead to the pass. The local declination is 12° east. What bearing do you set on the compass?',
          answer: 138,
          unit: 'degrees',
          hints: [
            'Magnetic bearing = true bearing minus declination. East counts as positive.',
            '150 − 12 = ?',
          ],
          solution: 'magnetic = true − declination = 150° − 12° = 138°. For 12° west you would compute 150° − (−12°) = 162°.',
          after: 'One hundred thirty-eight. A wrong sign here could put you 24 degrees off, which is hundreds of yards after a mile.',
        },
      },
      { say: 'The compass does not need batteries and does not care about the weather. That is why it is the leader’s oldest and most trusted friend.' },
      {
        say: 'GPS is a network of satellites. Your phone or handheld picks up their signals and works out where you are. It does not need cell service.',
        board: {
          title: 'GPS: strengths and limits',
          lines: [
            'Gives your position, fast, even without cell signal',
            'Offline maps must be downloaded before the trip',
            'Batteries die. Cold drains them faster',
            'It tells you where you are, not where to go',
            'Always carry a paper map and compass as backup',
          ],
        },
      },
      {
        check: {
          ask: 'Deep in a canyon your phone’s battery dies at noon. The group is four miles from the trailhead. What should the leader have done?',
          replies: ['Relied only on the phone', 'Carried a paper map and compass as backup', 'Left the group', 'Told everyone to follow the sun'],
          right: 1,
          why: 'Tools fail. The leader’s plan is that a paper map and compass work with no battery. Phones are a bonus, not a plan.',
        },
      },
      {
        note: {
          prompt: 'Write the three tools in your own order of trust and say why. Then name the one you would practice first.',
          example: 'Map and compass first, because they never run out. GPS second, as a quick check. I would practice taking bearings first.',
        },
      },
      { pause: PAUSE },
      { say: 'The best navigators check their position often, and they do not wait to be lost before they look at the map.' },
    ],
    recap: [
      'Contour lines show elevation. Close lines mean steep, and V’s point uphill along streams.',
      'On a 1:24,000 map one inch is 2,000 feet. Multiply map distance by the scale to get ground distance.',
      'A bearing is a clockwise angle from north. Magnetic bearing = true bearing − declination, with east positive.',
      'GPS shows where you are but can fail, so a leader carries a paper map and compass too.',
    ],
    words: [
      { term: 'contour line', means: 'a line on a map joining points of equal elevation' },
      { term: 'bearing', means: 'a direction given as an angle from north, 0 to 360 degrees clockwise' },
      { term: 'declination', means: 'the angle between true north and magnetic north at a place' },
      { term: 'scale', means: 'the ratio of map distance to ground distance, such as 1:24,000' },
      { term: 'topographic map', means: 'a map that shows the shape of the land with contour lines' },
      { term: 'GPS', means: 'a satellite system that lets a receiver work out its position' },
    ],
    homework: {
      deed: 'Plan a route on a topographic map and take a bearing',
      how: 'Open a free topographic map of a park near you (USGS or an app that shows contour lines). Choose two points a mile or two apart. Measure the distance with the scale, find the steepest stretch, and work out the true bearing with a protractor or the app. Look up the declination and compute the magnetic bearing.',
      link: 'https://www.usgs.gov/programs/national-geospatial-program/topographic-maps',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'rec201-3',
    title: 'Group leadership on the trail',
    minutes: 13,
    goals: [
      'Choose a leadership style to fit the group and the situation',
      'Set a turnaround time and use it',
      'Make a safe decision when weather, time or people change',
    ],
    steps: [
      {
        say: 'Skills get you to the trailhead. Judgment gets the group back. Today is about leading people, which is harder than reading a map.',
        board: {
          title: 'REC 201 · Lesson 3: Group leadership',
          lines: [
            'How groups form and how leaders adjust',
            'Planning and positions on the trail',
            'Decisions: turnaround times and traps',
            'Practice: three calls on the gym floor',
          ],
        },
      },
      { say: 'A leader has three jobs at once: the task, the group and each person. Neglect any one of them and the trip suffers.' },
      {
        say: 'Groups go through stages. A psychologist, Bruce Tuckman, named four in 1965. You will see them on every trip.',
        board: {
          title: 'Tuckman’s four stages',
          lines: [
            'Forming: polite, unsure, looking to you for answers',
            'Storming: friction, testing, who is in charge',
            'Norming: roles settle, people help each other',
            'Performing: a team that gets things done',
          ],
        },
      },
      { say: 'A rough patch on day two is usually storming, not failure. Stay calm, set clear norms, and keep tasks fair.' },
      {
        say: 'No single style works every time. You adjust to the group’s skill and the risk. Beginners on an icy slope need clear directions. Experts need freedom.',
        board: {
          title: 'Four leadership styles',
          lines: [
            'Direct: you decide and tell. For urgent, risky moments',
            'Coach: you decide, explain and teach',
            'Support: you ask, listen, and the group helps decide',
            'Delegate: capable people run it, you check in',
          ],
        },
      },
      {
        check: {
          ask: 'A group of first-time hikers reaches a steep icy stretch with a drop on one side. Which style fits at that moment?',
          replies: ['Delegate: let them work it out', 'Direct: give clear step-by-step instructions', 'Support: hold a group vote', 'None: just walk faster'],
          right: 1,
          why: 'When risk is high and skill is low, clear instructions from a leader keep people safe. Afterward you can coach and explain why.',
        },
      },
      { say: 'On the trail, place yourself well. Lead from the front for route finding. Put a strong, trusted person in the back as the sweep.' },
      { say: 'The slowest person sets the pace. If you hike faster than that, the group splits, and a split group is the start of most trail trouble.' },
      { say: 'Count heads at every stop and every junction. It takes ten seconds and has saved many trips from a bad ending.' },
      {
        say: 'Before the trip, leave a plan with someone at home. If you are late, they know where to start.',
        board: {
          title: 'A trip plan, left with someone',
          lines: [
            'Who: names of everyone in the group',
            'Where: trailhead, route and campsites',
            'When: start day and expected return time',
            'What: vehicles, gear and phone numbers',
            'When to call for help if you are overdue',
          ],
        },
      },
      {
        say: 'Now decisions. Many accidents happen when people see the warning and keep going. The fix is a rule made early, while calm: the turnaround time.',
        board: {
          title: 'The turnaround time',
          lines: [
            'Pick it before you start, not at the summit',
            'Work back from when you must be out, minus a margin',
            'Split what is left between going up and going down',
            'At that time, turn around. No exceptions',
          ],
        },
      },
      {
        solve: {
          title: 'Set the turnaround time',
          prompt: 'A group starts hiking at 8:00 AM and must be back at the car by 5:00 PM, with a one-hour safety margin. Going down takes as long as going up. How many hours after the start is the turnaround?',
          answer: 4,
          unit: 'hours',
          accept: ['12:00 PM', 'noon', '12 PM'],
          hints: [
            'Total time available is 8:00 AM to 5:00 PM. Subtract the margin.',
            '9 hours − 1 hour = 8 hours of travel. Half goes up, half goes down.',
          ],
          solution: '8:00 AM to 5:00 PM is 9 hours. Minus a 1-hour margin leaves 8 hours of travel. Half up and half down is 4 hours, so the turnaround is 12:00 noon.',
          after: 'Noon. If the summit is not in sight at noon, the summit is not today. Mountains wait.',
        },
      },
      {
        check: {
          ask: 'Your turnaround time is noon. At noon the group is forty minutes from the summit and feels strong. What does a good leader do?',
          replies: ['Turn around, as agreed, and plan another try', 'Go on, since forty minutes is close', 'Ask who wants to keep going and follow the majority'],
          right: 0,
          why: 'The rule was made when the group was calm and thinking clearly. Changing it at the summit is exactly what summit fever does. Turn around and come back another day.',
        },
      },
      { say: 'There are traps. Summit fever: we came all this way. Group pressure: nobody wants to be the one who says stop. A good leader names them out loud.' },
      {
        lab: {
          title: 'Three calls on the trail',
          at: 1,
          intro: 'Step onto the gym floor. Noor has laid cones for a mountain trail. You are the leader of eight hikers. Three things are about to go wrong.',
          steps: [
            {
              do: 'Count heads at the first junction',
              see: 'You set out with eight. At the junction you count seven. The sweep says Ben was behind her a few minutes ago.',
            },
            {
              do: 'Decide what to do about Ben',
              ask: 'What is your first move?',
              replies: ['Keep going and hope he catches up', 'Hold the group together, then send the sweep and one other back along the trail', 'Split the group into three and search'],
              right: 1,
              why: 'Keep the main group together and in one place. Send a small team a short way back with a plan. A split group loses more people.',
            },
            {
              do: 'Watch the sky',
              see: 'At 1:00 PM dark clouds build over the ridge and you hear distant thunder. You are an hour from the summit. Before the trip your group agreed: thunder means turn back, whatever the time.',
            },
            {
              do: 'Make the weather call',
              ask: 'The group is excited about the summit. What do you do?',
              replies: ['Turn around now and head down, off the exposed ridge', 'Press on, since it is only an hour', 'Wait on the ridge to see what the storm does'],
              right: 0,
              why: 'Thunder means lightning is possible, and ridges are the worst place to be. Descend early. A rule agreed before the trip makes this an easy call.',
            },
            {
              do: 'Check on a struggling hiker',
              ask: 'Dee is tired and says to go on without her. What is the best response?',
              replies: ['Leave her alone with a snack', 'Tell her to push through', 'Slow the pace, share her pack weight and keep the group together'],
              right: 2,
              why: 'Never leave a tired person alone. Move at her pace and spread her load. If she cannot continue, the whole group can rest or turn back.',
            },
          ],
          record: 'In your own words: which of the three calls would be the hardest for you to make, and what rule would help?',
          after: 'Notice that every call was easier because the rules were set early. A leader decides ahead and then follows the plan.',
        },
      },
      {
        note: {
          prompt: 'Write your own turnaround rule for a day hike: the margin you would keep and one sign that makes you turn back whatever the time.',
          example: 'I would keep a two-hour margin before dark, and turn back if I hear thunder or someone in the group is hurt.',
        },
      },
      { pause: PAUSE },
      { say: 'Leadership outdoors is mostly boring decisions made early, so the hard ones are never a surprise.' },
    ],
    recap: [
      'Groups pass through forming, storming, norming and performing. A rough day two is normal.',
      'Fit your style to skill and risk: direct, coach, support or delegate.',
      'Count heads at every stop, keep the group together, and leave a trip plan with someone at home.',
      'Set a turnaround time before you start, and turn around at that time.',
    ],
    words: [
      { term: 'sweep', means: 'the last person in a hiking group, who makes sure nobody is left behind' },
      { term: 'turnaround time', means: 'a clock time, set before the trip, at which the group turns back whatever the progress' },
      { term: 'trip plan', means: 'a note left with someone at home about who, where, when and what to do if overdue' },
      { term: 'norms', means: 'the shared rules a group agrees to follow' },
      { term: 'summit fever', means: 'the urge to keep going to the top despite warning signs' },
    ],
    homework: {
      deed: 'Write a trip plan and turnaround time for a real day hike',
      how: 'Choose a real hike near you. Write a trip plan with names, route, trailhead, start and return times and an overdue call time. Work out a turnaround time with a one-hour margin. Give a copy to a friend or family member and ask them to read it back to you.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'rec201-4',
    title: 'Wilderness first aid and evacuation',
    minutes: 14,
    goals: [
      'Run the steps of a patient assessment in order',
      'Recognize and treat cold and heat illness and a sprained ankle',
      'Decide between self-rescue and calling for help, and report it clearly',
    ],
    steps: [
      {
        say: 'This is the last lesson, and the most serious. A reminder first: this is an introduction, not a certification. Take a real course.',
        board: {
          title: 'REC 201 · Lesson 4: Wilderness first aid',
          lines: [
            'Assess the scene and the patient, step by step',
            'Cold, heat and injuries',
            'When and how to call for help',
            'Practice with Noor, our patient',
          ],
        },
      },
      { say: 'A Wilderness First Aid course is usually 16 to 20 hours. Wilderness First Responder runs longer, often 70 to 80 hours. Employers ask for them.' },
      { say: 'Wilderness medicine means help is far away, usually an hour or more. You may need to treat, wait and carry. So your thinking has to be steady.' },
      {
        say: 'Here is the order you follow every time. Do not skip to the interesting part.',
        board: {
          title: 'Patient assessment, in order',
          lines: [
            '1. Scene safety: is it safe for you and the group?',
            '2. Primary: responsive? airway, breathing, big bleeding',
            '3. Secondary: history (SAMPLE), vital signs, head to toe',
            '4. Treat, plan, record and keep re-checking',
          ],
        },
      },
      { say: 'Scene safety first. A rescuer who becomes a second patient helps nobody. Check for rockfall, water, lightning, traffic or an angry animal.' },
      {
        say: 'SAMPLE is how you ask the patient the story. It is a memory aid.',
        board: {
          title: 'SAMPLE history',
          lines: [
            'S: signs and symptoms, what do they feel?',
            'A: allergies',
            'M: medications they take',
            'P: past medical history',
            'L: last intake (food and drink), E: events leading up',
          ],
        },
      },
      {
        check: {
          ask: 'You arrive at a hiker who is lying on a trail below a steep scree slope, with rocks still sliding. What do you do first?',
          replies: ['Run to the patient at once', 'Check the scene is safe for you before approaching', 'Call a helicopter', 'Give them water'],
          right: 1,
          why: 'Scene safety comes first. If rocks are still moving, you might be hurt too. Make a safe approach or move the patient first.',
        },
      },
      { say: 'Bleeding: press directly on the wound with a clean cloth and keep pressing. If a limb bleeds heavily and pressure fails, a tourniquet can save a life.' },
      { say: 'A splint holds an injury still. Broken bone: hold the joints above and below. Sprain: hold the bones on each side. Check feeling before and after.' },
      {
        say: 'Cold is a quiet danger outdoors. Early hypothermia is shivering, clumsiness and grumpiness: the umbles. Stumbles, mumbles, fumbles, grumbles.',
        board: {
          title: 'Hypothermia: stop the heat loss',
          lines: [
            'Get out of wind and wet, and into dry layers',
            'Insulate from the ground, cover the head',
            'Food and warm sweet drinks, if awake and able to swallow',
            'Shivering stops, confusion, slurred speech: serious',
            'Handle gently and call for help early',
          ],
        },
      },
      { say: 'Heat is the other danger. Heat exhaustion is heavy sweat, headache and nausea: shade, rest, cooling and sips of fluid.' },
      { say: 'Heat stroke adds confusion and hot skin. It is an emergency: cool the person fast with water, fanning and cold packs at the neck and groin.' },
      {
        check: {
          ask: 'A runner on a hot day stumbles, is confused about where she is, and her skin is hot. Which is it, and what is the next step?',
          replies: ['Heat exhaustion: give salty snacks', 'Hypothermia: wrap her in a sleeping bag', 'Heat stroke: cool her quickly and call for help', 'Dehydration: let her sleep'],
          right: 2,
          why: 'Confusion with a hot body is heat stroke, a life-threatening emergency. Cool her fast and get help on the way. Do not wait to see if she improves.',
        },
      },
      {
        say: 'Now evacuation. First, can the patient walk out safely? If not, you choose: assisted self-rescue, or call for help.',
        board: {
          title: 'Evacuation: the decision',
          lines: [
            'Urgent: confused, trouble breathing, heavy bleeding. Call now',
            'Soon: cannot walk, serious injury, bad weather coming',
            'Routine: can walk with help, no danger signs',
            'Send two people for help if you can, with a written note',
            'Never leave the patient alone',
          ],
        },
      },
      {
        say: 'To call for help in the U.S., use 911 where you have coverage or a satellite messenger where you do not. Give the facts, short and clear.',
        board: {
          title: 'What rescuers need to hear',
          lines: [
            'Who: how many, ages, names',
            'What: the problem and what you have done',
            'Where: coordinates or landmarks, trail name',
            'When: how long ago, and how the patient is now',
            'What you need, and your callback number',
          ],
        },
      },
      {
        lab: {
          title: 'Assess a patient on the gym floor',
          at: 1,
          intro: 'Come to the gym floor. Noor is lying on the mats as if she rolled her ankle on a trail. You are the leader. Work through it in order.',
          steps: [
            {
              do: 'Size up the scene',
              ask: 'Noor says she slipped on a root. Nothing else is in the way. What is the first thing to do?',
              replies: ['Check that the scene is safe, then go to her', 'Take her boot off at once', 'Call for a helicopter'],
              right: 0,
              why: 'Scene safety, then the primary assessment. Boot removal can wait until you have assessed her, and a helicopter is not a first step.',
            },
            {
              do: 'Primary assessment',
              see: 'Noor is awake and talking. Her breathing is normal and there is no bleeding. Her only complaint is her left ankle, which popped when she rolled it.',
            },
            {
              do: 'Ask the SAMPLE questions',
              ask: 'In SAMPLE, what does the letter P stand for?',
              replies: ['Past medical history', 'Pulse', 'Pain scale'],
              right: 0,
              why: 'P is past medical history: conditions such as asthma or diabetes. Pulse and pain go in your vital signs and symptoms.',
            },
            {
              do: 'Check toes, then splint',
              see: 'Her toes are warm and pink, and she feels your touch and wiggles them. You pad and splint the ankle above and below, then check her toes again. They are still fine.',
            },
            {
              do: 'Plan the evacuation',
              ask: 'Noor cannot put weight on it. The trailhead is three miles away and dark is in three hours. What is the best plan?',
              replies: ['Leave her and hurry out alone', 'Tell her to walk it off', 'Keep her warm, stay with her, and arrange a carry-out or call for help'],
              right: 2,
              why: 'She cannot bear weight, the distance is long and daylight is short. Stay with her, keep her warm and arrange help rather than risk a second injury.',
            },
          ],
          record: 'In your own words: list the steps you used in order, from the scene to the plan.',
          after: 'That is the shape of every assessment. Slow, in order, and with the patient’s own words.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why is scene safety the first step of a wilderness assessment, before you touch the patient?',
          look: ['safe', 'second patient', 'rescuer', 'hazard'],
          model: 'If the scene is not safe, the rescuer can be hurt too and then two people need help. Checking for hazards first protects the rescuer and the rest of the group.',
        },
      },
      { pause: PAUSE },
      { say: 'That is the end of REC 201. Sign up for a real first aid course this year. The outdoors is a wonderful classroom, but it keeps strict hours.' },
    ],
    recap: [
      'Assess in order: scene safety, primary assessment, secondary assessment with SAMPLE, then treat and re-check.',
      'Stop heat loss for cold patients. Cool heat stroke fast and treat it as an emergency.',
      'A splint holds an injury still: hold the joints (or bones) on both sides, and check toes before and after.',
      'Call for help early, never leave the patient alone, and report who, what, where and when.',
    ],
    words: [
      { term: 'hypothermia', means: 'dangerously low body temperature, caused by losing heat faster than you make it' },
      { term: 'heat stroke', means: 'a life-threatening overheating with confusion and hot skin' },
      { term: 'SAMPLE', means: 'a checklist: signs and symptoms, allergies, medications, past history, last intake, events' },
      { term: 'splint', means: 'a support that keeps an injured limb from moving' },
      { term: 'evacuation', means: 'moving an injured person to medical care, by walking out, a carry or rescuers' },
      { term: 'scene safety', means: 'checking the area for dangers to rescuers before helping a patient' },
    ],
    homework: {
      deed: 'Find and book a wilderness first aid or CPR course',
      how: 'Search for a Wilderness First Aid or American Red Cross first aid and CPR course near you and read what it covers, its length and cost. Pick one and book it, or note the next dates. Then write the SAMPLE letters and their meanings on a card from memory.',
      link: 'https://www.redcross.org/take-a-class',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'rec201-5',
    title: 'Route planning: distance, climb and time',
    minutes: 14,
    goals: [
      'Work out the climb of a route from its contour lines',
      'Estimate walking time with Naismith’s rule and pad it for a group',
      'Break a route into legs and plan each one',
    ],
    steps: [
      {
        say: 'Welcome back. Unit one gave you the tools. Now we practice with them until they are boring. Boring is what you want from a leader’s skills.',
        board: {
          title: 'REC 201 · Lesson 5: Route planning',
          lines: [
            'Climb from contour lines',
            'Time from distance and climb: Naismith’s rule',
            'Padding the estimate for a real group',
            'Breaking a route into legs',
          ],
        },
      },
      { say: 'Most trips that go wrong were planned in a hurry. Someone looked at the distance, said “three miles, easy,” and never looked at the contour lines.' },
      {
        say: 'Climb is the number people forget. You get it by counting contour lines you cross going uphill and multiplying by the contour interval.',
        board: {
          title: 'Climb from contour lines',
          lines: [
            'Find the contour interval in the map’s margin',
            'Count the lines your route crosses going uphill',
            'climb = lines crossed × interval',
            'Count only the ups. Downs do not cancel them out',
          ],
        },
      },
      { say: 'Why only the ups? Because your legs pay for every foot you climb. A hill you go over and come back down still costs you the climb.' },
      {
        solve: {
          title: 'Count the climb',
          prompt: 'The map’s margin says the contour interval is 40 feet. Your route to the ridge crosses 14 contour lines, all going uphill. How many feet of climb is that?',
          answer: 560,
          unit: 'feet',
          hints: [
            'climb = lines crossed × contour interval.',
            '14 × 40 = ?',
          ],
          solution: 'climb = 14 lines × 40 feet per line = 560 feet. If the route also dropped through some lines on the way down, you would not subtract them from the climb.',
          after: 'Five hundred sixty feet. That is a real climb, about a fifty-story building, spread over the route.',
        },
      },
      { say: 'Distance and climb together give time. Scottish climber William Naismith worked out a rule of thumb in 1892. It is still taught everywhere.' },
      {
        say: 'It is a baseline for a fit adult on a decent trail. You then adjust it for people and conditions.',
        board: {
          title: 'Naismith’s rule',
          lines: [
            '1 hour for every 3 miles on the map',
            'plus 1 hour for every 2,000 feet of climb',
            'This is a fit adult with a light pack, no rests',
            'Add time for rests, rough ground, kids and loads',
          ],
        },
      },
      {
        solve: {
          title: 'Naismith’s time',
          prompt: 'A different route is 6 miles long with 1,000 feet of climb. Using Naismith’s rule, how many hours does it take a fit adult, with no rests?',
          answer: 2.5,
          tolerance: 0.05,
          unit: 'hours',
          accept: ['2 1/2', '2.5 hours', '2 hours 30 minutes'],
          hints: [
            'Distance time: 6 miles ÷ 3 miles per hour. Climb time: 1,000 ÷ 2,000 hours.',
            '2 hours plus half an hour.',
          ],
          solution: 'Distance: 6 ÷ 3 = 2 hours. Climb: 1,000 ÷ 2,000 = 0.5 hour. Total 2.5 hours, or 2 hours 30 minutes.',
          after: 'Two and a half hours. Now the honest question: is that how long your group will take?',
        },
      },
      { say: 'Almost never. A group moves at the pace of its slowest member, stops to drink, to look at a frog and to retie a boot. Plan on more.' },
      {
        check: {
          ask: 'The route is 6 miles with 1,000 feet of climb. Your group is eight beginners with day packs. Which estimate is most sensible?',
          replies: ['2.5 hours, because the rule is exact', 'About 3.5 to 4 hours, with rests built in', 'About 9 hours, triple it to be safe', 'About 1.5 hours, since it is only 6 miles'],
          right: 1,
          why: 'Naismith is a floor for fit adults. A beginner group needs rests and a slower pace, so many leaders add a third or more. Tripling it is too much.',
        },
      },
      {
        say: 'A good plan breaks the route into legs, each ending at a clear feature like a junction, a stream or a viewpoint. Each leg gets its own numbers.',
        board: {
          title: 'A route table',
          lines: [
            'Leg | from → to | miles | climb | time',
            'Fill in one row for every leg',
            'Add the times, then add rest stops',
            'Write the turnaround time on the sheet',
            'Carry the sheet where the leader can read it',
          ],
        },
      },
      { say: 'Legs also help in the field. When you reach the end of a leg, you check the clock against the table. Ahead, on time or behind: you always know.' },
      {
        lab: {
          title: 'Break a route into legs',
          at: 0,
          intro: 'Come to the demonstration table. The sand landscape now has a string route on it, with a lake, a ridge, a stream and a saddle.',
          steps: [
            {
              do: 'Mark the legs with pins',
              see: 'You pin the start, the lake outlet, the stream, the saddle and the viewpoint. That makes four legs. Leg 2, from the lake outlet to the stream, is one mile and crosses 8 contour lines at 40 feet each.',
            },
            {
              do: 'Work out the climb on leg 2',
              ask: 'What is the climb on leg 2?',
              replies: ['8 feet', '320 feet', '3,200 feet'],
              right: 1,
              why: '8 lines × 40 feet is 320 feet. Count lines, multiply by the interval, and always check the unit.',
            },
            {
              do: 'Find Naismith’s time for leg 2',
              ask: 'Leg 2 is 1 mile with 320 feet of climb. About how long does Naismith give?',
              replies: ['About 20 minutes', 'About 30 minutes', 'About 60 minutes'],
              right: 1,
              why: '1 mile is 1/3 hour, which is 20 minutes. 320 feet of climb is 320 ÷ 2,000 = 0.16 hour, about 10 minutes. Together that is about 30 minutes.',
            },
            {
              do: 'Check the stream crossing',
              ask: 'The stream on leg 3 has no bridge on the map. What do you do while planning?',
              replies: ['Ignore it. Streams are shallow', 'Find out the crossing, check its flow and have a backup route', 'Plan to wade wherever you reach it'],
              right: 1,
              why: 'A crossing can stop a trip, especially after rain or snowmelt. Plan it now, with a backup, and look at the stream before sending anyone across.',
            },
          ],
          record: 'In your own words: which leg of this route would slow your group most, and what would you do about it?',
          after: 'Now you have a route as a table, not a hope. Tables travel well and can be checked against the clock.',
        },
      },
      {
        check: {
          ask: 'You have reached the end of leg 2, and the table said you would be there by 10:30. It is 11:15. What is the best use of the table?',
          replies: ['Ignore it and speed up', 'Compare the clock to it, then decide whether to shorten the day', 'Throw it out, it was wrong', 'Rest for an hour'],
          right: 1,
          why: 'The table’s job is to tell you early that you are behind. Then you can shorten the route or adjust the turnaround time while the choices are still easy.',
        },
      },
      { say: 'Write the clock time you expect at the end of each leg right on the table. A table you never compare to the clock is only decoration.' },
      {
        note: {
          prompt: 'Write the three numbers you need for every leg of a route, and one thing that makes real time longer than Naismith’s.',
          example: 'Miles, climb and time. A group with kids, heavy packs or rough ground takes longer, and so do rests.',
        },
      },
      {
        say: 'Real mistakes: using the wrong interval, counting ups and downs together, and trusting the rule for a group it was not made for.',
        board: {
          title: 'Check your own plan',
          lines: [
            'Is the contour interval from this map’s margin?',
            'Did I count only uphill lines for the climb?',
            'Did I pad Naismith’s time for this group?',
            'Is there a turnaround time on the sheet?',
            'Could a stranger follow my sheet without me?',
          ],
        },
      },
      { pause: PAUSE },
      { say: 'A route planned like this is something you can hand to a boss. Next lesson we make sure you do not lose it halfway.' },
    ],
    recap: [
      'Climb = contour lines crossed uphill × the interval from the map’s margin.',
      'Naismith’s rule: 1 hour per 3 miles plus 1 hour per 2,000 feet of climb. It is a floor for fit adults.',
      'Pad the time for the group, then split the route into legs with miles, climb and time for each.',
      'Compare the clock to the table at the end of every leg, so you learn early that you are behind.',
    ],
    words: [
      { term: 'contour interval', means: 'the elevation difference between two neighboring contour lines on a map' },
      { term: 'climb (elevation gain)', means: 'the total feet you go uphill along a route' },
      { term: 'Naismith’s rule', means: 'a rule of thumb for walking time: an hour per 3 miles plus an hour per 2,000 feet of climb' },
      { term: 'leg', means: 'one section of a route that ends at a clear feature' },
      { term: 'route table', means: 'a sheet listing each leg’s distance, climb and time' },
    ],
    homework: {
      deed: 'Build a route table for a real hike with its climb and time',
      how: '1. Choose a real hike of 3 to 6 miles in a park near you. 2. Open a free topographic map of it and find the contour interval. 3. Split the route into at least three legs. 4. For each leg write the miles, the climb (lines × interval) and Naismith’s time. 5. Add up the total and pad it for a group of beginners. Keep the table to show.',
      link: 'https://www.usgs.gov/programs/national-geospatial-program/topographic-maps',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'rec201-6',
    title: 'Navigation practice: back bearings and staying found',
    minutes: 14,
    goals: [
      'Use handrails, catching features and aiming off to stay on route',
      'Turn a bearing around and fix your position from two landmarks',
      'Follow the STOP routine when you are not sure where you are',
    ],
    steps: [
      {
        say: 'Last time you planned a route. Today you stay on it. Getting lost is rarely one big mistake. It is a string of small ones nobody noticed.',
        board: {
          title: 'REC 201 · Lesson 6: Staying found',
          lines: [
            'Handrails, catching features, aiming off',
            'Pace counting for distance',
            'Back bearings and fixing your position',
            'What to do when you are not sure: STOP',
          ],
        },
      },
      { say: 'The trick is to stop thinking about the compass as an arrow to follow and start using the land to check you, every few minutes.' },
      {
        say: 'Orienteers, the sport of navigating with map and compass, have names for the ways to do this. You will hear them in every outdoor school.',
        board: {
          title: 'Navigation habits',
          lines: [
            'Handrail: a long feature to follow, like a ridge or stream',
            'Catching feature: one that tells you that you went too far',
            'Aiming off: aim to one side of a target on purpose',
            'Check points: each leg ends at something you can see',
          ],
        },
      },
      { say: 'Aiming off sounds odd. But if you aim straight at a cabin on a long road and miss by twenty yards, you will not know which way to turn.' },
      { say: 'Aim a little left of the cabin on purpose. When you hit the road, you know the cabin is to your right. Now you are never guessing.' },
      {
        check: {
          ask: 'A cabin stands on a long road. You walk a bearing toward it through woods. Why aim a little to one side of it on purpose?',
          replies: ['To make the walk longer', 'So you know which way to turn when you reach the road', 'Because compasses are always off by 10 degrees', 'To avoid whoever lives there'],
          right: 1,
          why: 'Aiming off turns a miss into a known direction. You hit the long feature and you already know which side the target is on.',
        },
      },
      {
        say: 'Now distance. Counting paces is the old reliable way to tell how far you have come when the map shows a junction you cannot yet see.',
        board: {
          title: 'Pace counting',
          lines: [
            'Count each time one foot lands, such as your left',
            'Measure your own count over a known 100 yards',
            'Count goes up on slopes and in mud or snow',
            'Use beads or a pocket tally to keep count',
          ],
        },
      },
      {
        solve: {
          title: 'Paces to the junction',
          prompt: 'You counted 60 paces for a known 100 yards on flat ground. The map shows a junction a quarter mile ahead. A quarter mile is 440 yards. About how many paces is that?',
          answer: 264,
          unit: 'paces',
          hints: [
            '440 yards is 4.4 hundreds of yards.',
            '4.4 × 60 paces = ?',
          ],
          solution: '440 ÷ 100 = 4.4 blocks of 100 yards. 4.4 × 60 paces = 264 paces. On a steep or muddy trail you would take more paces for the same distance.',
          after: 'Two hundred sixty-four. Start counting at the last place you were sure, and look up around pace 250.',
        },
      },
      {
        say: 'Next, back bearings and fixing your position. A back bearing is the reverse of a bearing: it points from the landmark back to you.',
        board: {
          title: 'Back bearing and a fix',
          lines: [
            'Back bearing = bearing ± 180°',
            'If the bearing is under 180°, add 180°',
            'If it is 180° or more, subtract 180°',
            'Fix: take bearings to two landmarks',
            'Draw back-bearing lines from them. They cross where you are',
          ],
        },
      },
      { say: 'The reason is simple. A line from the peak toward you is the back bearing. A second line from the lake toward you meets it right at your feet.' },
      {
        solve: {
          title: 'Turn a bearing around',
          prompt: 'From where you stand, a peak is at a bearing of 40 degrees and a lake is at 295 degrees. What are the two back bearings, peak first, separated by a comma?',
          answer: '220,115',
          accept: ['220, 115', '220 and 115', '220° 115°', '220° and 115°'],
          hints: [
            '40 is under 180, so add 180. 295 is over 180, so subtract 180.',
            '40 + 180 = ? and 295 − 180 = ?',
          ],
          solution: 'Peak: 40° + 180° = 220°. Lake: 295° − 180° = 115°. Draw those two lines from the peak and from the lake on the map. They cross where you are.',
          after: 'Two lines, one crossing, and you are located. Remember to correct for declination before you draw.',
        },
      },
      { say: 'Always use landmarks that are far apart, ideally about a quarter turn between them. Two landmarks in nearly the same direction give a muddy fix.' },
      {
        lab: {
          title: 'Fix your position on the gym floor',
          at: 1,
          intro: 'Come to the gym floor. Noor has put a red cone to the northeast and a blue cone to the northwest. Pretend they are a tower and a barn.',
          steps: [
            {
              do: 'Shoot a bearing to the red cone',
              see: 'You hold the compass flat, point the travel arrow at the red cone and turn the housing. The number at the index line reads 40 degrees.',
            },
            {
              do: 'Shoot a bearing to the blue cone',
              see: 'You point at the blue cone and read 295 degrees. The two cones are well apart, which gives a good fix.',
            },
            {
              do: 'Turn the bearings around',
              ask: 'Which pair of lines would you draw on the map, from the cones toward you?',
              replies: ['220° and 115°', '40° and 295°', '130° and 25°'],
              right: 0,
              why: 'Back bearings are the bearings plus or minus 180°: 40 + 180 = 220, and 295 − 180 = 115. Those lines run from the landmarks toward you.',
            },
            {
              do: 'Check the angle between the landmarks',
              ask: 'Your two landmarks are almost in the same direction from you. What does that do to the fix?',
              replies: ['Nothing, any two will do', 'The lines cross at a shallow angle, so the fix is vague', 'It makes the fix exact'],
              right: 1,
              why: 'Lines that cross at a shallow angle meet in a long smear, not a point. Choose landmarks about a quarter turn apart for a sharp fix.',
            },
          ],
          record: 'In your own words: the steps of a two-landmark fix, from the bearing to the crossing.',
          after: 'That is a resection. Experienced guides do it without thinking, which is the point of practice.',
        },
      },
      { say: 'Now the hard part: what do you do when you stop being sure where you are? The answer is not to walk faster, and not to split up.' },
      {
        say: 'There is a simple routine called STOP. It is taught by search and rescue and outdoor schools. It gives your brain a chance to catch up.',
        board: {
          title: 'STOP when unsure',
          lines: [
            'S: Stop. Sit down, drink, eat. Do not wander',
            'T: Think. When was I last sure where I was?',
            'O: Observe. Map, compass, landmarks, time, group',
            'P: Plan. Go back to the last known point, or stay put',
          ],
        },
      },
      { say: 'The usual advice is that if you cannot find your way after a calm try, stay where you are, stay together, stay visible and use a whistle.' },
      {
        check: {
          ask: 'You have not seen a trail marker for 20 minutes and cannot match the map. What is the best first move?',
          replies: ['Walk faster to find a marker', 'Stop, drink and think about the last place you were sure', 'Split the group to search in all directions', 'Keep going down any slope'],
          right: 1,
          why: 'STOP stops a small error from growing. Splitting the group is how one lost person becomes four, and fast walking only makes a bigger area to search.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why do you aim off, and why check the map every leg instead of only when you feel lost?',
          look: ['known', 'direction', 'early', 'error'],
          model: 'Aiming off tells you which way to turn when you reach a long feature. Checking every leg catches a small mistake early, before it grows into being lost.',
        },
      },
      { pause: PAUSE },
      { say: 'Mistakes to watch: reading the wrong end of the needle, a knife or a phone next to the compass, and getting the declination sign wrong.' },
    ],
    recap: [
      'Use handrails, catching features and aiming off so the land checks your compass every few minutes.',
      'Pace counting: measure your own count over 100 yards and expect more paces on slopes and mud.',
      'Back bearing = bearing ± 180°. Two back-bearing lines from landmarks a quarter turn apart cross at your position.',
      'When unsure, STOP: stop, think, observe, plan. Never split the group to search.',
    ],
    words: [
      { term: 'handrail', means: 'a long feature like a stream or ridge that you follow to stay on route' },
      { term: 'aiming off', means: 'aiming to one side of a target on purpose, so you know which way to turn' },
      { term: 'back bearing', means: 'the reverse of a bearing, found by adding or subtracting 180 degrees' },
      { term: 'resection', means: 'fixing your position from bearings to two or more known landmarks' },
      { term: 'pace count', means: 'the number of paces you take for a set distance, such as 100 yards' },
      { term: 'STOP', means: 'a routine for when you are unsure: stop, think, observe, plan' },
    ],
    homework: {
      deed: 'Measure your pace count and take two bearings in a park',
      how: '1. Mark 100 yards (a football field is 100 yards) in a park or school field. 2. Walk it three times counting each time your left foot lands, and write the average. 3. Stand in an open spot and take a compass bearing to two landmarks far apart. 4. Work out both back bearings. 5. Write the numbers on one page, and note your declination from a free online calculator.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'rec201-7',
    title: 'Leading practice: briefings, pace and problems',
    minutes: 13,
    goals: [
      'Give a clear trailhead briefing that covers the key safety rules',
      'Set a pace, schedule rests and plan water for a group',
      'Handle a tired hiker or a complaint without losing the group',
    ],
    steps: [
      {
        say: 'Maps and bearings are the quiet half of leading. The other half is people. Today we practice the talking, the pace and the small problems.',
        board: {
          title: 'REC 201 · Lesson 7: Leading practice',
          lines: [
            'The trailhead briefing',
            'Pace, rests and water for a group',
            'Blisters and other small problems',
            'Difficult moments: talk first, decide, move on',
          ],
        },
      },
      { say: 'Here is the leader’s secret: most of your safety work happens in the first five minutes, in the parking lot, before anyone has taken a step.' },
      {
        say: 'That is the briefing. A leader who skips it spends the day making announcements while people are already walking away.',
        board: {
          title: 'The trailhead briefing',
          lines: [
            'The plan: route, time and the turnaround time',
            'The rules: stay behind the leader, ahead of the sweep',
            'Buddies. Say it out loud if you stop or need the bathroom',
            'If separated: stay put and blow three whistle blasts',
            'Water, sun, layers: check everyone has them',
          ],
        },
      },
      { say: 'Three blasts of a whistle, a repeated three of anything loud, is the standard distress signal. Give every person a whistle and show them.' },
      {
        check: {
          ask: 'A hiker steps off the trail and cannot see the group. What did the briefing tell her to do?',
          replies: ['Walk until she finds a road', 'Stay put and blow three whistle blasts', 'Follow the nearest stream', 'Shout once and keep going'],
          right: 1,
          why: 'A person who stays put is easy to find. Three blasts, repeated, are the recognized distress signal, and a whistle carries farther than a shout.',
        },
      },
      {
        say: 'Now pace. The usual test is the talk test. You can talk in full sentences but you cannot sing. If you cannot talk, slow down.',
        board: {
          title: 'Pace, rests and water',
          lines: [
            'Pace: talk test. Full sentences, no singing',
            'Rest 5 to 10 minutes about every hour, snack and drink',
            'Eat and drink before you feel hungry or thirsty',
            'Water: about half a liter an hour is a start',
            'More water in heat, at altitude and on steep climbs',
          ],
        },
      },
      { say: 'Half a liter an hour is a common starting point for moderate hiking in mild weather. Heat and hard climbs push it up, so check the forecast.' },
      {
        solve: {
          title: 'Water for the day',
          prompt: 'Eight hikers will be out for 6 hours on a mild day. Using half a liter per person per hour, how many liters of water do they need in total?',
          answer: 24,
          unit: 'liters',
          hints: [
            'First work out one person’s water: 6 hours × 0.5 liter.',
            '3 liters each × 8 people = ?',
          ],
          solution: 'One hiker: 6 hours × 0.5 L = 3 L. Eight hikers: 8 × 3 L = 24 L. Add a margin for heat, or know where you can treat more water.',
          after: 'Twenty-four liters. That is why a leader checks every bottle at the car and does not trust “I think I have enough.”',
        },
      },
      { say: 'Small problems grow when ignored. A blister is the classic. Feel a hot spot, a warm rub on your heel, and stop right there.' },
      { say: 'Cover the hot spot with tape or a blister pad before it becomes a blister. Five minutes at a hot spot saves a day of limping later.' },
      {
        say: 'People also bring friction of their own: someone complains, someone races ahead, two people argue. Here is a short method that works.',
        board: {
          title: 'When a person is a problem',
          lines: [
            'Take them aside. Do not do it in front of the group',
            'Listen first. Say back what you heard',
            'Say what the group needs, calmly and specifically',
            'Offer two choices you can live with',
            'Decide, thank them and move on',
          ],
        },
      },
      {
        lab: {
          title: 'Lead a briefing and three moments',
          at: 1,
          intro: 'Step onto the gym floor. Noor has laid the cones as a parking lot and a trail. You are the leader of six hikers, and the day starts now.',
          steps: [
            {
              do: 'Give the briefing',
              ask: 'Which item must never be left out of a briefing?',
              replies: ['A joke about last year’s trip', 'The turnaround time and the rule for getting separated', 'The history of the park'],
              right: 1,
              why: 'The turnaround time and the separation rule are the two decisions you cannot make in a hurry. Jokes and history can wait.',
            },
            {
              do: 'Notice the pace',
              see: 'An hour in, Sam is out in front, Dee is last, and you can hear the group stretching out into a long line. Dee is gasping.',
            },
            {
              do: 'Fix the pace',
              ask: 'What is the best move?',
              replies: ['Tell Sam to wait and give Dee a slower leader’s pace', 'Tell Dee to hurry up', 'Let the group string out'],
              right: 0,
              why: 'The slowest person sets the pace. A group stretched out is a group that can lose people. Bring it together and slow down.',
            },
            {
              do: 'Handle a complaint',
              ask: 'Ray says loudly that the route is boring and he wants to go back. What is your first response?',
              replies: ['Tell him to be quiet', 'Take him aside, listen, then say what the group needs and offer choices', 'Send him back alone'],
              right: 1,
              why: 'Listening first usually shrinks a complaint. Then you name the need and offer choices. Sending someone back alone puts one person at risk.',
            },
          ],
          record: 'In your own words: the three things you will say in every briefing, and why.',
          after: 'Briefing, pace and a calm talk. Those three habits prevent most of the problems a leader sees.',
        },
      },
      {
        check: {
          ask: 'You feel a hot spot on your own heel at mile three. What should a leader do?',
          replies: ['Wait until it blisters, then tape it', 'Stop at once and cover it with tape or a pad', 'Take the boot off for the rest of the day', 'Say nothing, so the group does not stop'],
          right: 1,
          why: 'Treat a hot spot early. Leaders who hide their own small problems set a bad example, and a bad blister slows the whole group.',
        },
      },
      {
        note: {
          prompt: 'Write the first three lines you would say in a trailhead briefing for a group of six beginners.',
          example: 'Today is 5 miles with a turnaround at 1:00. Stay behind me and ahead of Maria. If you get separated, stay put and blow three blasts.',
        },
      },
      { say: 'Say it the same way every trip. People relax when the start is familiar, and they listen when it is short.' },
      { pause: PAUSE },
      {
        say: 'Mistakes leaders make: skipping the briefing, leading at their own pace, ignoring small complaints and leaving a tired person behind.',
        board: {
          title: 'Check your own leading',
          lines: [
            'Did everyone hear the plan and the turnaround?',
            'Does everyone have a whistle, water and layers?',
            'Is the sweep in place and the pace set by the slowest?',
            'Did I count heads at the last stop?',
          ],
        },
      },
      { say: 'Good leaders look calm because they prepared. Next we turn this knowledge into first aid you can practice with real cases.' },
    ],
    recap: [
      'The trailhead briefing covers the plan, the turnaround time, the buddy rule, the separation rule and the gear check.',
      'Set pace with the talk test, rest every hour and plan water at about half a liter per person per hour in mild weather.',
      'Treat hot spots at once, before they become blisters.',
      'With a difficult person, take them aside, listen, say what the group needs, offer choices and decide.',
    ],
    words: [
      { term: 'briefing', means: 'the talk a leader gives before the trip about the plan, rules and safety' },
      { term: 'talk test', means: 'a pace check: you can talk in sentences but not sing' },
      { term: 'distress signal', means: 'three whistle blasts, repeated, meaning “I need help”' },
      { term: 'hot spot', means: 'a warm, rubbing place on the skin that will blister if not covered' },
      { term: 'buddy system', means: 'each person is paired with a partner who keeps track of them' },
    ],
    homework: {
      deed: 'Write and practice a two-minute trailhead briefing out loud',
      how: '1. Choose a real hike you could lead for four friends. 2. Write a briefing covering the plan and turnaround, the buddy and separation rules, and a gear check. 3. Time yourself reading it aloud; keep it near two minutes. 4. Say it once to a friend or into your phone’s voice recorder. 5. Ask what they remember. Save the page and the recording.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'rec201-8',
    title: 'First aid practice: vitals, scenarios and notes',
    minutes: 14,
    goals: [
      'Check and record vital signs for a patient',
      'Write a SOAP note that others can read and use',
      'Work a realistic scenario in order, from scene to plan',
    ],
    steps: [
      {
        say: 'Remember: this is an introduction. I am teaching you to think in order. A real course gives you the hands-on skills that count.',
        board: {
          title: 'REC 201 · Lesson 8: First aid practice',
          lines: [
            'Vital signs: what to check and what is normal',
            'The SOAP note',
            'A scenario worked start to finish',
            'Re-checking and handing over',
          ],
        },
      },
      { say: 'In unit one you learned the order of an assessment. Today you add numbers and notes, because in the wild, memory is the first thing to go.' },
      {
        say: 'Vital signs are the small measurements you can take with no equipment. You check them, write down the time and check them again.',
        board: {
          title: 'Vital signs you can take',
          lines: [
            'Level of response: alert, voice, pain, unresponsive',
            'Pulse: beats per minute, adults at rest about 60–100',
            'Breathing: breaths per minute, adults about 12–20',
            'Skin: warm or cold, dry or sweaty, pale or red',
            'Write the time with every set',
          ],
        },
      },
      { say: 'To count a pulse, use two fingers at the wrist, not your thumb. Count for 15 seconds and multiply by four. Note whether it feels strong or weak.' },
      {
        solve: {
          title: 'Pulse rate',
          prompt: 'You count 18 beats in 15 seconds at a patient’s wrist. What is the pulse in beats per minute?',
          answer: 72,
          unit: 'beats per minute',
          hints: [
            '15 seconds is a quarter of a minute.',
            '18 × 4 = ?',
          ],
          solution: 'There are four 15-second periods in a minute. 18 × 4 = 72 beats per minute, inside the usual resting range of about 60 to 100.',
          after: 'Seventy-two. A number you can write beats “seems okay” every time.',
        },
      },
      {
        say: 'Now the note. Rescuers, doctors and your own future self all need to know what you saw. Wilderness medicine uses a format called SOAP.',
        board: {
          title: 'The SOAP note',
          lines: [
            'S: Subjective. What the patient says, and the story',
            'O: Objective. What you see, feel and measure',
            'A: Assessment. What you think is going on',
            'P: Plan. What you will do and watch for',
          ],
        },
      },
      { say: 'The line between S and O matters. “My ankle hurts” is subjective. “Swelling the size of an egg, toes pink, pulse 80” is objective.' },
      {
        check: {
          ask: 'Which of these belongs under Objective in a SOAP note?',
          replies: ['“It hurts when I stand.”', '“Pulse 96, skin warm and dry, ankle swollen.”', '“I think she should go home.”', '“Evacuate within three hours.”'],
          right: 1,
          why: 'Objective is what you observe and measure. What the patient says is Subjective, your opinion is Assessment and your actions are Plan.',
        },
      },
      { say: 'Write as you go, on paper or your phone. Times, numbers and the patient’s own words. A note made later is a note half forgotten.' },
      {
        say: 'Time for a harder scenario. Insect stings are common outdoors. Most are only painful, but for some people a sting is an emergency.',
        board: {
          title: 'A severe allergic reaction',
          lines: [
            'Signs: hives, swelling of face or lips, tight voice',
            'Trouble breathing or dizziness: an emergency',
            'Call for emergency help right away',
            'Help them use their own prescribed auto-injector',
            'Let them rest in the easiest position to breathe in',
          ],
        },
      },
      { say: 'Your role: help the patient use their own prescribed medicine as the device says, and get emergency help. You do not diagnose or prescribe.' },
      {
        lab: {
          title: 'A sting on the gym floor',
          at: 1,
          intro: 'Come to the gym floor. Noor will play a hiker who was stung while the group had lunch. Work the scenario in order, out loud.',
          steps: [
            {
              do: 'Check the scene and the patient',
              see: 'Noor says a bee stung her ten minutes ago. Her lips look puffy, hives are spreading on her arms, and her voice sounds tight. She is alert.',
            },
            {
              do: 'Decide how serious this is',
              ask: 'Swelling, hives and a tight voice after a sting. What is this?',
              replies: ['A minor sting. Rest and ice', 'A possible severe allergic reaction, an emergency', 'Heat illness'],
              right: 1,
              why: 'Face swelling, hives and a tight voice are signs of a severe reaction. Treat it as an emergency, not as a sore spot.',
            },
            {
              do: 'Ask the SAMPLE question about medications',
              see: 'Noor says she carries her own prescribed epinephrine auto-injector, and she points to her hip pack.',
            },
            {
              do: 'Choose your role',
              ask: 'What is the right action?',
              replies: ['Say “I will wait and see”', 'Call for emergency help and help her use her own auto-injector as the device instructs', 'Give her your own pills'],
              right: 1,
              why: 'Severe reactions can worsen fast. Get emergency help on the way and help the patient use her own prescribed medicine. Never give someone else’s pills.',
            },
            {
              do: 'Re-check',
              ask: 'After the injection, how often do you re-check her breathing and response, and why?',
              replies: ['Never, she is fine now', 'Every few minutes, because symptoms can return or worsen', 'Only when the helicopter arrives'],
              right: 1,
              why: 'The medicine can wear off, and symptoms can return. Re-check often, write down times and tell the rescuers.',
            },
          ],
          record: 'In your own words: what you saw, what you did, and when you would re-check. A SOAP note in miniature.',
          after: 'Notice how the order carried you. Scene, patient, history, help, medicine, re-check, and notes in your head.',
        },
      },
      {
        code: {
          title: 'Write a SOAP note',
          kind: 'write',
          prompt: 'Mia, 15, rolled her right ankle on a root at 2:10 PM. She says it hurts when she puts weight on it and no other part hurts. You see mild swelling; her toes are pink and warm and she can feel and wiggle them. Pulse 80, alert. You splinted it. Write a short SOAP note using the four headings Subjective, Objective, Assessment and Plan.',
          starter: 'Mia, 15, rolled her right ankle at 2:10 PM. Hurts to put weight on it. Some swelling, toes pink and warm. Pulse 80. Splinted.',
          tests: [
            { name: 'has a Subjective part', uses: 'subjective', flags: 'i' },
            { name: 'has an Objective part', uses: 'objective', flags: 'i' },
            { name: 'has an Assessment part', uses: 'assessment', flags: 'i' },
            { name: 'has a Plan part', uses: 'plan', flags: 'i' },
            { name: 'includes the pulse number', uses: '\\b80\\b' },
            { name: 'no false certainty about a diagnosis', lacks: '\\b(definitely|certainly)\\b', flags: 'i' },
            { name: 'between 45 and 140 words', words: [45, 140] },
          ],
          hints: [
            'Start four lines with the four headings. Put what Mia said under Subjective.',
            'Put the swelling, toes and pulse under Objective. Under Assessment say “possible sprain” and not a sure diagnosis.',
            'The Plan should say what you did (splint) and what you will re-check, with times.',
          ],
          solution: 'Subjective: Mia, 15, rolled her right ankle on a root at 2:10 PM. It hurts when she puts weight on it and nowhere else.\n\nObjective: Mild swelling at the right ankle. Toes pink and warm, with normal feeling and movement. Pulse 80, alert and talking.\n\nAssessment: Possible sprained ankle.\n\nPlan: Splint applied. Re-check her toes and pulse every 15 minutes, keep her off the foot and walk out with help.',
          review: 'Look for the four headings used correctly: what she said under Subjective, measured and seen facts under Objective, a cautious guess such as a possible sprain under Assessment, and actions plus re-checks under Plan.',
          after: 'That note could be handed to a rescuer or a doctor, and they would know what happened. That is its whole job.',
        },
      },
      {
        check: {
          ask: 'A patient’s pulse was 76 at 2:00 and 104 at 2:20, and she seems more anxious. What does the written trend tell you?',
          replies: ['Nothing, one number is enough', 'She may be getting worse, so re-check often and plan to call for help', 'She is fine, since both numbers are normal', 'The pulse count was wrong'],
          right: 1,
          why: 'A rising pulse with new anxiety can be a sign that something is wrong. Only written readings with times show the change.',
        },
      },
      { say: 'Hand your notes to the rescuers when they arrive. They will take your story and your numbers and be glad you wrote them.' },
      {
        explain: {
          ask: 'In your own words: why is it worth writing down vital signs with the time, even if you are sure the patient is fine?',
          look: ['trend', 'time', 'change', 'rescuers'],
          model: 'One reading only shows one moment. Written readings with times show whether the patient is getting better or worse, and rescuers can use them.',
        },
      },
      { pause: PAUSE },
      {
        say: 'Mistakes people really make: skipping scene safety, mixing opinion into the Objective, forgetting times, and never re-checking.',
        board: {
          title: 'Check your own work',
          lines: [
            'Did I check the scene before touching the patient?',
            'Is every Objective line something I saw or measured?',
            'Does each reading have a time?',
            'Did I re-check, and write what changed?',
          ],
        },
      },
      { say: 'Practice this with a friend, saying it out loud. And remember: unit three shows how people paid for this work do it every day.' },
    ],
    recap: [
      'Vital signs: level of response, pulse (adult rest about 60–100), breathing (about 12–20) and skin. Write the time with each.',
      'A SOAP note has four parts: Subjective, Objective, Assessment and Plan. Keep patient words and your measurements apart.',
      'A severe allergic reaction is an emergency: get help, and help the patient use their own prescribed auto-injector.',
      'Re-check and write down changes. A trend tells more than one reading.',
    ],
    words: [
      { term: 'vital signs', means: 'basic measures of a patient’s condition: response, pulse, breathing and skin' },
      { term: 'SOAP note', means: 'a four-part record: subjective, objective, assessment, plan' },
      { term: 'subjective', means: 'what the patient tells you; their words and story' },
      { term: 'objective', means: 'what you can see, feel and measure yourself' },
      { term: 'auto-injector', means: 'a pen-like device that gives a set dose of a prescribed medicine, such as epinephrine' },
    ],
    homework: {
      deed: 'Practice a pulse count and write two SOAP notes on made-up cases',
      how: '1. Count your own resting pulse for 15 seconds, multiply by four, and write it with the time. Do it again after climbing a flight of stairs. 2. Make up two outdoor cases: a scraped knee and a hiker with a headache after too little water. 3. Write a short SOAP note for each, with invented but realistic facts. 4. Show them to a friend and ask whether each part is in the right place.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'rec201-9',
    title: 'On the job: trip plans, permits and risk assessment',
    minutes: 14,
    goals: [
      'Plan an overnight trip for a youth group with the paperwork an employer expects',
      'Score hazards in a risk assessment and choose a control for each',
      'Write a clear email that tells families what to expect',
    ],
    steps: [
      {
        say: 'Unit three is the job itself. Today’s case: the camp director asks you to plan a Saturday overnight in the national forest for fourteen teens.',
        board: {
          title: 'REC 201 · Lesson 9: Planning the trip',
          lines: [
            'Permits and the rules of the land',
            'Staffing and the risk assessment',
            'Health forms and the emergency plan',
            'The email that tells families the plan',
          ],
        },
      },
      { say: 'Nobody pays a leader only to walk. They pay for the planning that makes the walking safe, and for the paperwork that proves it was done.' },
      {
        say: 'Step one is the land manager. Public land has rules, and the rules differ from one forest, park or district to the next.',
        board: {
          title: 'Permits and rules: ask the land manager',
          lines: [
            'Who manages this land? Forest, park, or private owner',
            'Do you need a permit, and how many people may it cover?',
            'Fire rules, food storage and camping distance from water',
            'Many permits are booked on Recreation.gov. Check yours',
            'Rules change. Check the official page and call the office',
          ],
        },
      },
      { say: 'Group size limits matter most. Many wilderness areas cap a group at somewhere around ten to fifteen people. Your leaders count, too.' },
      { say: 'Next, staffing. Your employer sets a ratio of adults to youth. Many youth programs also require two adults together at all times, called two-deep.' },
      {
        solve: {
          title: 'How many adults?',
          prompt: 'This camp’s rule is one adult for every 6 youth, rounded up to a whole adult. Fourteen teens are going. How many adults must go?',
          answer: 3,
          unit: 'adults',
          hints: [
            'Divide 14 by 6, then round up, because you cannot send part of an adult.',
            '14 ÷ 6 is about 2.33. Round up.',
          ],
          solution: '14 ÷ 6 = 2.33. Round up to 3 adults. That also meets a two-deep rule, because three is more than two adults together.',
          after: 'Three adults, so seventeen people in all. Now check that against the permit.',
        },
      },
      {
        check: {
          ask: 'The permit allows a group of 12. You have 14 teens and 3 adults. What is the right move?',
          replies: ['Go anyway, since the ranger will not count', 'Ask the land manager about two smaller groups, or choose another area', 'Leave two teens at home without telling anyone', 'Add a fourth adult'],
          right: 1,
          why: 'A permit limit is a rule, not a suggestion. The land manager can often approve two groups camping apart, or point you to another area. More people is the wrong direction.',
        },
      },
      {
        say: 'Now the risk assessment. It is a form every outdoor employer uses. You list what could go wrong, how likely, how bad, and what you will do.',
        board: {
          title: 'The risk assessment',
          lines: [
            'List the hazards of the trip, one per row',
            'Likelihood 1 to 5 times severity 1 to 5 = a score',
            'Pick a control: avoid it, reduce it or prepare for it',
            'Score again with the control in place',
            'Name who is responsible and sign it',
          ],
        },
      },
      { say: 'The numbers are not science. They help you argue with yourself. A hazard with a high score gets a control before the trip, not an apology after.' },
      {
        solve: {
          title: 'Score a hazard',
          prompt: 'A river crossing on day two: likelihood of a slip is 3 out of 5, severity of a slip is 4 out of 5. Multiply the two. What is the score?',
          answer: 12,
          hints: [
            'Score = likelihood × severity.',
            '3 × 4 = ?',
          ],
          solution: 'Score = 3 × 4 = 12. This camp treats 10 or more as needing a control: for example, a different route with a bridge, or checking the flow before crossing.',
          after: 'Twelve. Any score that high needs a plan, and the plan goes on the form.',
        },
      },
      {
        check: {
          ask: 'Another hazard: afternoon thunderstorms on an exposed ridge. Which control is the strongest?',
          replies: ['Hope the sky stays clear', 'Plan to be off the ridge by noon and set a thunder rule', 'Tell everyone to be careful', 'Bring a bigger first aid kit'],
          right: 1,
          why: 'The best control avoids the hazard. Being off the exposed ridge before storms are likely removes most of the risk. Hope and caution are not controls.',
        },
      },
      {
        say: 'Health forms come next. Each family fills one in: allergies, medicines, conditions, emergency contacts. They are the first thing a leader reads.',
        board: {
          title: 'Forms and the emergency plan',
          lines: [
            'Health form for every participant, read before the trip',
            'Leaders carry the forms in a waterproof bag',
            'Emergency plan: nearest hospital, who calls whom',
            'Camp office has the trip plan and the overdue time',
            'Medical details stay private, shared only as needed',
          ],
        },
      },
      { say: 'Privacy matters here. A camper’s medical details go only to people who need them to keep that camper safe. Not to the group, not to other families.' },
      {
        lab: {
          title: 'Review the trip packet',
          at: 0,
          intro: 'Come to the demonstration table. The trip packet is laid out here: permit, ratio sheet, risk form and health forms. Check it before it goes.',
          steps: [
            {
              do: 'Read the health forms',
              see: 'Form after form is routine, except one: Ben, 14, has asthma and carries a rescue inhaler. The form says he sometimes forgets it in the tent.',
            },
            {
              do: 'Decide what to do about Ben’s inhaler',
              ask: 'What is the best plan?',
              replies: ['Say nothing. He is old enough', 'Tell the co-leaders, remind him at the briefing and check he has it at every start', 'Take his inhaler away for safekeeping'],
              right: 1,
              why: 'Leaders need to know, and Ben needs to keep his medicine within reach. Name it quietly, remind him and check at each start.',
            },
            {
              do: 'Check the permit against the roster',
              ask: 'The permit lists 12 people. The roster shows 17. What should the packet say?',
              replies: ['Nothing, the ranger will not count', 'Two groups of 8 and 9, camping apart, with the land manager’s approval', 'A single group of 17'],
              right: 1,
              why: 'Splitting into two groups, checked with the land manager, meets the limit. Each group still needs its own leaders, forms and plan.',
            },
            {
              do: 'Check the overdue plan',
              ask: 'Expected return is 5 PM Sunday. When should the camp office start the callout?',
              replies: ['Never, groups are always late', 'At the overdue time written in the plan, such as 7 PM', 'Monday morning'],
              right: 1,
              why: 'The plan should name a time after which the office acts. A written overdue time takes the guessing out when people are worried.',
            },
          ],
          record: 'In your own words: the three things in the trip packet an employer would check first.',
          after: 'A packet like this protects the campers and you. If anything goes wrong, it shows the work was done.',
        },
      },
      { say: 'Every document so far answers one question for someone else: can we trust this person with ours? Keep that reader in mind as you write.' },
      {
        say: 'The last piece is the email to families. It tells them what to expect, in plain words, and who to call. Short, specific and calm.',
        board: {
          title: 'The email to families',
          lines: [
            'Subject: what, when, where',
            'Meeting time and place, and the return time',
            'What to bring: water, layers, boots, snacks',
            'Who to call: the camp office number',
            'No long speeches. People read on their phones',
          ],
        },
      },
      {
        code: {
          title: 'Write the email to families',
          kind: 'write',
          prompt: 'Write the email to families about the Saturday overnight. Include the meeting place and time, the Sunday return time, what to bring and the camp office number to call. Use two short paragraphs, 80 to 180 words.',
          starter: 'Hi parents, we are going camping. Bring stuff.',
          tests: [
            { name: 'mentions Saturday', uses: 'saturday', flags: 'i' },
            { name: 'mentions Sunday for the return', uses: 'sunday', flags: 'i' },
            { name: 'says what to bring', uses: '\\bbring\\b', flags: 'i' },
            { name: 'gives someone to call', uses: '\\b(call|phone)\\b', flags: 'i' },
            { name: 'two or three paragraphs', paragraphs: [2, 3] },
            { name: '80 to 180 words', words: [80, 180] },
          ],
          hints: [
            'Open with what, when and where: the overnight, Saturday morning, and a meeting place.',
            'The second paragraph can say what to bring, when you return on Sunday and which number to call.',
          ],
          solution: 'Hello families,\n\nThis Saturday, 14 teens and three leaders will camp overnight in the national forest. We meet at the camp parking lot at 8:00 AM Saturday and expect to be back there by 5:00 PM on Sunday. Our route is about five miles each way on a marked trail, and we will camp on an established site away from the lake.\n\nPlease bring a filled water bottle, rain jacket, warm layer, sturdy shoes and snacks. Do not send cotton hoodies or jeans, which stay cold when wet. We carry first aid kits, a map, a compass and your health forms. If you need us at any time, call the camp office at 555-0142. Thank you for trusting us with your teen.',
          review: 'Look for a clear what, when and where, a specific meeting and return time, a short bring list, and a number to call. It should be calm and brief, with no jargon.',
          after: 'A parent can read that in under a minute and know what to do. That is the job done well.',
        },
      },
      {
        note: {
          prompt: 'Name the document you would finish first for a youth trip, and one thing in it that a family or ranger would check.',
          example: 'The permit, because without it the trip cannot go. A ranger would check the group size and the dates.',
        },
      },
      { pause: PAUSE },
      { say: 'Next lesson we pack the bags. Good paperwork is invisible when it works and priceless when it is needed.' },
    ],
    recap: [
      'Ask the land manager about permits, group size limits, fire rules and food storage. Check the official page and call.',
      'Staff by the employer’s ratio, with two adults together, and check the total against the permit.',
      'A risk assessment lists hazards, scores likelihood × severity, picks a control and names who is responsible.',
      'Read the health forms, keep them private, leave the plan with the camp office and tell families clearly.',
    ],
    words: [
      { term: 'permit', means: 'official permission from a land manager to camp or lead a group in an area' },
      { term: 'ratio', means: 'the number of adults required for a number of youth, set by the employer' },
      { term: 'two-deep leadership', means: 'a rule that at least two adults are always present with youth' },
      { term: 'risk assessment', means: 'a form that lists hazards, their scores and the controls chosen' },
      { term: 'control', means: 'an action that avoids, reduces or prepares for a hazard' },
    ],
    homework: {
      deed: 'Fill in a risk assessment for a real hike near you',
      how: '1. Pick a real day hike near you. 2. List six hazards: weather, terrain, water, wildlife, people and time. 3. Give each a likelihood and severity from 1 to 5 and multiply. 4. For each score of 10 or more, write a control. 5. Look up the park’s official page and write down the rules for groups, pets and fires. Keep the form as a page or file to show.',
      link: 'https://www.recreation.gov',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'rec201-10',
    title: 'On the job: gear, food, water and the ten essentials',
    minutes: 14,
    goals: [
      'Check a group’s gear against the ten essentials and fix gaps',
      'Plan food for a group and treat water safely',
      'Hand families a clear packing list',
    ],
    steps: [
      {
        say: 'Today’s case: the camp’s gear room, two days before a three-day trip. Eight teens, two leaders and a pile of backpacks to check before anyone leaves.',
        board: {
          title: 'REC 201 · Lesson 10: Gear, food and water',
          lines: [
            'The ten essentials',
            'Clothing: layers, and what to leave home',
            'Food for a group, and water you can trust',
            'The gear check and the packing list',
          ],
        },
      },
      { say: 'A gear check is where leaders earn their pay. Most trips are saved or spoiled at the car, by what is in the packs and what is not.' },
      {
        say: 'Start with the ten essentials, a list outdoor clubs have taught for decades. The modern version is ten systems, not ten objects.',
        board: {
          title: 'The ten essentials',
          lines: [
            'Navigation: map, compass, maybe GPS',
            'Headlamp, plus spare batteries',
            'Sun protection · First aid kit',
            'Knife or tool · Fire: lighter, matches, starter',
            'Shelter · Extra food · Extra water · Extra clothes',
          ],
        },
      },
      { say: 'Why “extra”? The essentials are for the day the plan fails. A sprained ankle turns a day hike into a night out, and the extras get you through it.' },
      {
        check: {
          ask: 'An ankle injury forces the group to stay out past dark. Which essentials help most?',
          replies: ['Sun protection and a camera', 'Headlamp, shelter and extra clothes', 'Knife and a second map', 'Only extra water'],
          right: 1,
          why: 'Dark, cold and waiting are the problems. A light, shelter and warm layers solve them. Food and water matter too, but the first three keep people safe tonight.',
        },
      },
      {
        say: 'Clothing is a system. Wet and cold do more damage than almost any other outdoor hazard, so layers matter, and so do materials.',
        board: {
          title: 'Layers, not one big coat',
          lines: [
            'Base layer: wicks sweat. Wool or synthetic',
            'Insulating layer: fleece or a puffy jacket',
            'Shell: waterproof and windproof',
            'Hat, gloves, dry socks',
            'Avoid cotton when it can get wet and cold',
          ],
        },
      },
      { say: 'Cotton soaks up water and holds it against your skin. In warm sun it is fine. Wet, in the wind, it steals heat. Jeans and cotton hoodies stay home.' },
      { say: 'Check each pack by laying it out with the owner, not by digging through it alone. It is faster, it teaches, and it is more respectful.' },
      {
        say: 'Food is the other planning job. People eat more than they expect when they are working hard, and a hungry group is a grumpy and slow one.',
        board: {
          title: 'Food planning',
          lines: [
            'Many backpackers plan 1.5 to 2.5 pounds of food a day',
            'Include easy snacks you can eat on the move',
            'Ask about allergies and diets in advance',
            'Pack a little extra, not a feast',
            'Store food as the area requires. Check the rules',
          ],
        },
      },
      {
        solve: {
          title: 'How much food?',
          prompt: 'The group is 8 teens and 2 leaders, out for 3 days. You plan 2 pounds of food per person per day. How many pounds of food in all?',
          answer: 60,
          unit: 'pounds',
          hints: [
            'People: 8 + 2. Then multiply by days and by pounds.',
            '10 people × 3 days × 2 pounds = ?',
          ],
          solution: '8 + 2 = 10 people. 10 × 3 days = 30 person-days. 30 × 2 pounds = 60 pounds. Split it across the group so no one carries it all.',
          after: 'Sixty pounds, shared among ten packs. That is six pounds each, which is easy.',
        },
      },
      {
        say: 'Water in the backcountry can carry germs that cause bad stomach illness. You have three common options. Choose one and check that it is working.',
        board: {
          title: 'Treating water',
          lines: [
            'Filter: pump or squeeze. Removes bacteria and parasites',
            'Chemical drops or tablets: follow the label times',
            'Boil: a rolling boil for 1 minute',
            'Above 6,500 feet, boil for 3 minutes',
            'Carry a backup method. Filters can freeze or clog',
          ],
        },
      },
      {
        check: {
          ask: 'You are camped at 7,500 feet and want to boil water to drink. How long should it boil?',
          replies: ['30 seconds', '1 minute', '3 minutes at a rolling boil', '15 minutes'],
          right: 2,
          why: 'Above about 6,500 feet, public health advice is to boil for three minutes, since water boils at a lower temperature higher up. At lower elevations, one minute.',
        },
      },
      {
        lab: {
          title: 'The gear check',
          at: 0,
          intro: 'Come to the demonstration table. Here is one camper’s pack, emptied out. You check it against the list before the trip leaves.',
          steps: [
            {
              do: 'Look over what is on the table',
              see: 'Jeans, a cotton hoodie, a 1-liter water bottle, a phone, two granola bars and a flashlight with weak batteries. No rain jacket, no hat and no whistle.',
            },
            {
              do: 'Name the biggest gap',
              ask: 'Which gap worries you most for a cool, rainy overnight?',
              replies: ['The missing hat', 'No rain shell, and cotton clothes that will not keep him warm wet', 'Only two granola bars'],
              right: 1,
              why: 'Wet cotton and no shell is the quickest route to cold. The hat, food and light also need fixing, but staying dry and warm comes first.',
            },
            {
              do: 'Choose what to do',
              ask: 'What is the right way to handle it?',
              replies: ['Send him home with a lecture', 'Swap in loaner layers, add a headlamp, whistle and water, and explain why', 'Say nothing and hope it stays dry'],
              right: 1,
              why: 'Good leaders solve the problem and teach in one move. Loaners and a short explanation keep the trip going and teach him for next time.',
            },
            {
              do: 'Check the water plan',
              ask: 'One liter must last a full day of hiking. What do you do?',
              replies: ['Nothing, he will find water', 'Add bottles, plan a refill spot and a treatment method for the group', 'Tell him to sip slowly'],
              right: 1,
              why: 'One liter is not enough for a day of effort. Plan for more bottles and a safe place to refill, with treatment.',
            },
          ],
          record: 'In your own words: how you would explain to a camper why a cotton hoodie stays home.',
          after: 'Done, and nobody was embarrassed. A gear check done kindly is the most useful ten minutes of the whole trip.',
        },
      },
      { say: 'And a group has gear nobody owns: first aid kit, stove, map, repair kit. Assign each piece to a named person, or everyone assumes someone else has it.' },
      {
        say: 'Last, the packing list. Send it to families a week before, with the reason for each item. A list with reasons gets followed.',
        board: {
          title: 'A good packing list',
          lines: [
            'Grouped: carry, wear, sleep, eat and drink',
            'Each item has a short reason in a few words',
            'Says what not to bring: cotton, speakers, new boots',
            'Lists group gear, so nobody doubles up',
          ],
        },
      },
      {
        note: {
          prompt: 'Pick three items from the ten essentials and write each with a short reason a teenager would believe.',
          example: 'Headlamp: so we can walk out if we are late. Whistle: you can be found if you get separated. Rain shell: wet means cold.',
        },
      },
      { pause: PAUSE },
      { say: 'Next lesson we deal with weather and hazards, and with the one document a leader hopes never to write: the incident report.' },
    ],
    recap: [
      'The ten essentials are systems: navigation, light, sun protection, first aid, knife, fire, shelter, extra food, extra water, extra clothes.',
      'Dress in layers and avoid cotton when it can get wet and cold.',
      'Plan about 1.5 to 2.5 pounds of food per person a day, and treat water by filter, chemicals or boiling (3 minutes above 6,500 feet).',
      'Check every pack at the car, fix gaps with loaners and kindness, and send a packing list with reasons.',
    ],
    words: [
      { term: 'ten essentials', means: 'a standard list of ten gear systems to carry on any outdoor trip' },
      { term: 'layering', means: 'wearing a base layer, an insulating layer and a shell that you add or remove' },
      { term: 'shell', means: 'the outer layer that blocks rain and wind' },
      { term: 'water treatment', means: 'making backcountry water safe: filtering, chemicals or boiling' },
      { term: 'gear check', means: 'a leader’s inspection of everyone’s equipment before a trip leaves' },
    ],
    homework: {
      deed: 'Pack your own daypack with the ten essentials and photograph it',
      how: '1. Lay out the ten essentials on a table or bed using what you own or can borrow. 2. Note any gaps, and write what it would cost or who could lend you one. 3. Photograph the laid-out kit. 4. Write a one-page packing list for a group of six beginners with a short reason for each item. 5. Keep the photo and the list to show.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'rec201-11',
    title: 'On the job: weather, hazards and incident reports',
    minutes: 14,
    goals: [
      'Use a forecast and the lightning rules to make a go or no-go decision',
      'Scan a campsite for hazards and name what to do about each',
      'Write a factual incident report that someone else can rely on',
    ],
    steps: [
      {
        say: 'Today’s case: you are a camp staff member and the director asks for your report on a Saturday trip. It had a thunderstorm and a scraped arm.',
        board: {
          title: 'REC 201 · Lesson 11: Weather, hazards, reports',
          lines: [
            'The forecast, before and during the trip',
            'Lightning and what to do',
            'Scanning a campsite for hazards',
            'Writing the incident report',
          ],
        },
      },
      { say: 'Weather is the hazard that arrives with no warning in the group’s head, but it nearly always arrives with warning in the sky and on the forecast.' },
      {
        say: 'Check the official forecast for the exact spot, not just the nearest town. In the U.S. that is the National Weather Service at weather.gov.',
        board: {
          title: 'Weather habits of a leader',
          lines: [
            'Read the point forecast for the trailhead and the summit',
            'Check watches and warnings for the whole area',
            'Check the night before and again that morning',
            'Mountains make their own weather. Afternoons storm',
            'Watch the sky: clouds building fast mean trouble',
          ],
        },
      },
      { say: 'A forecast is odds, not a promise. So set your “no-go” lines in advance, like the turnaround time: a warning, a thunder chance or high winds.' },
      { say: 'Wind, cold rain and heat count too. A forecast of 40 degrees and rain is a hypothermia day, so the packing list and the plan should change with it.' },
      {
        say: 'Lightning is the weather hazard most likely to injure a group on a ridge or open meadow. The rules are simple, so learn them well.',
        board: {
          title: 'Lightning',
          lines: [
            'When thunder roars, go indoors. If you hear it, you are close',
            'Count seconds from the flash to the bang, divide by 5',
            'That is the distance in miles',
            'Avoid ridges, open fields, lone trees and water',
            'Wait 30 minutes after the last thunder',
          ],
        },
      },
      {
        solve: {
          title: 'How far is the storm?',
          prompt: 'You see a flash, and the thunder comes 15 seconds later. Using five seconds per mile, how many miles away is the lightning?',
          answer: 3,
          unit: 'miles',
          hints: [
            'Sound travels about one mile in five seconds.',
            '15 ÷ 5 = ?',
          ],
          solution: '15 seconds ÷ 5 seconds per mile = 3 miles. If you can hear the thunder at all, you are close enough to be struck, so act on any thunder.',
          after: 'Three miles, and it only needs a few minutes to be on top of you. Act on the first thunder.',
        },
      },
      {
        check: {
          ask: 'The group is on an open ridge when thunder comes 10 seconds after a flash. What does a good leader do?',
          replies: ['Wait and see if it moves off', 'Get everyone off the ridge and down to safer ground now', 'Have everyone shelter under the tallest tree', 'Rest for 20 minutes first'],
          right: 1,
          why: 'Ten seconds is about two miles, close enough to be dangerous. Leave exposed places immediately. Lone tall trees are a bad choice.',
        },
      },
      { say: 'If the storm catches you anyway, get down off the high ground, stay away from lone trees and water, and wait until 30 minutes after the last thunder.' },
      {
        say: 'Hazards on the ground need a scan, too. Before you put down a pack, walk the site and look up, down and around.',
        board: {
          title: 'The campsite hazard scan',
          lines: [
            'Up: dead branches or trees that could fall',
            'Down: dry stream beds and low spots that can flood',
            'Around: cliff edges, nests, ant mounds, poison plants',
            'Water and trails: what the group crosses at night',
            'Escape routes, and where you would meet in an emergency',
          ],
        },
      },
      {
        lab: {
          title: 'Scan a campsite',
          at: 0,
          intro: 'Come to the demonstration table. The sand model now shows a proposed camp. Walk it with your eyes and find what a leader must catch.',
          steps: [
            {
              do: 'Look at the flat dry wash',
              see: 'A broad, sandy, perfectly flat gully, a dry stream bed, sits next to the trail. It looks like an ideal place for eight tents. Dark clouds are building in the hills upstream.',
            },
            {
              do: 'Judge the wash',
              ask: 'Why not camp in the dry wash?',
              replies: ['It is too sandy', 'A flash flood can fill it fast, even from rain miles away', 'It is too close to the trail'],
              right: 1,
              why: 'Dry washes and low gullies flood quickly from rain that falls far upstream. Camp on higher ground even if the wash looks perfect.',
            },
            {
              do: 'Look up at the next site',
              see: 'On higher ground, a dead tree leans over the flat patch. Wind is rising and a few branches have fallen already.',
            },
            {
              do: 'Decide about the tree',
              ask: 'What is the right call?',
              replies: ['Camp away from the dead tree, even if it takes a few minutes to move', 'Camp under it for shade', 'Ignore it, trees do not fall'],
              right: 0,
              why: 'Dead trees and branches fall without warning, especially in wind. Move tents out of reach of anything that can fall.',
            },
          ],
          record: 'In your own words: the three directions you look in during a hazard scan, and one thing in each.',
          after: 'A two-minute scan like that prevents injuries you never have to write up.',
        },
      },
      {
        say: 'Now the report. Something small happened on the trip: a scraped arm. It gets written up, because reports protect the camper, the camp and you.',
        board: {
          title: 'The incident report: facts only',
          lines: [
            'Who, when, where: the person, date, time and place',
            'What happened, in the order it happened',
            'What you saw and measured, and what you did',
            'Who you told, and when. Photos only if policy allows',
            'No blame, no guessing. Write only what you know',
          ],
        },
      },
      { say: 'Write it the same day, while you remember. “Careless” and “should have known better” are opinions. Write what happened and let others judge.' },
      {
        code: {
          title: 'Write the incident report',
          kind: 'write',
          prompt: 'Facts: at 11:40 AM on the Cedar Loop trail, camper Ty, 14, slipped on wet rock and scraped his left forearm. You cleaned the scrape and covered it with a dressing. He said it stung but he could keep hiking. You checked it again at 1:00 PM, and it looked clean. His parent was told at 4:30 PM. Write the report in 50 to 140 words.',
          starter: 'Ty fell because he was careless on wet rock and scraped his arm.',
          tests: [
            { name: 'gives the time of the incident', uses: '11:40' },
            { name: 'names the camper', uses: '\\bTy\\b' },
            { name: 'says which body part', uses: 'forearm' },
            { name: 'says the follow-up check time', uses: '1:00' },
            { name: 'says when the parent was told', uses: '4:30' },
            { name: 'no blame words', lacks: '\\b(careless|clumsy|stupid|lazy|fault)\\b', flags: 'i' },
            { name: '50 to 140 words', words: [50, 140] },
          ],
          hints: [
            'Start with who, when and where: Ty, 11:40 AM, the Cedar Loop trail.',
            'Say what happened in order, then what you did, with the 1:00 PM check and the 4:30 PM call.',
            'Take out any word that judges Ty. Say only what you saw.',
          ],
          solution: 'At 11:40 AM on the Cedar Loop trail, camper Ty, age 14, slipped on wet rock and scraped his left forearm. I cleaned the scrape and covered it with a dressing. Ty said it stung but that he could keep hiking. I checked the forearm again at 1:00 PM, and the scrape looked clean. I told Ty’s parent about the scrape, and what I did for it, at 4:30 PM.',
          review: 'Look for facts in order with times, a statement of what the writer did, who was told and when, and no opinion or blame in the wording.',
          after: 'Plain, in order and fair to everyone. A report like that is worth more than ten pages of opinion.',
        },
      },
      { say: 'Near misses count too. A rock that nearly hit someone is worth a short report, because the next one may not miss. Write it the same way.' },
      {
        check: {
          ask: 'Which sentence belongs in an incident report?',
          replies: ['Ty was clumsy and should have been watching his feet', 'Ty slipped on wet rock at 11:40 AM and scraped his left forearm', 'The trail was obviously unsafe', 'Ty probably wanted attention'],
          right: 1,
          why: 'It states what happened with a time and a place. The others are opinions or guesses, which do not belong in a report.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why should a report say what you saw and did, and leave out blame, even if you are sure whose fault it was?',
          look: ['facts', 'opinion', 'fair', 'review'],
          model: 'Facts can be checked, and opinion cannot. A fair report lets the people who review it decide what happened and what to change, without being swayed by blame.',
        },
      },
      { pause: PAUSE },
      { say: 'Next lesson is about the people side of this work: asking permission, keeping secrets and learning from a trip together.' },
    ],
    recap: [
      'Check the official forecast for the exact spot, and set your no-go lines before the trip.',
      'Flash to bang divided by 5 gives miles. Act on any thunder, leave exposed ground and wait 30 minutes after the last.',
      'Scan every campsite up, down and around for falling trees, flood spots and cliffs.',
      'An incident report gives who, when, where, what happened, what you did and who was told, with no blame.',
    ],
    words: [
      { term: 'point forecast', means: 'a weather forecast for one exact spot, such as the National Weather Service gives' },
      { term: 'flash to bang', means: 'counting seconds between lightning and thunder; divide by 5 for miles' },
      { term: 'flash flood', means: 'a sudden flood in a dry stream bed or low spot after rain, often from far away' },
      { term: 'hazard scan', means: 'a leader’s look at a site for dangers above, below and around' },
      { term: 'incident report', means: 'a written record of facts about an accident or near miss' },
    ],
    homework: {
      deed: 'Check a real forecast and write a made-up incident report',
      how: '1. Open weather.gov, enter a park near you and read its point forecast. 2. Write down the weather, plus your go or no-go call for a group hike tomorrow and the reasons. 3. Make up an outdoor incident with a time, place and person, with a small injury. 4. Write a factual incident report of 60 to 120 words with no blame. 5. Ask a friend to find any word that is opinion, and fix it.',
      link: 'https://www.weather.gov/safety/lightning',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'rec201-12',
    title: 'On the job: consent, ethics and the debrief',
    minutes: 13,
    goals: [
      'Stay within your scope of practice and ask before you help',
      'Protect privacy and keep clear boundaries with a group',
      'Run a debrief that turns a trip into a better plan',
    ],
    steps: [
      {
        say: 'Last case of the unit: the staff meeting after a trip. Someone had an asthma scare, the group handled it, and your director asks what you learned.',
        board: {
          title: 'REC 201 · Lesson 12: People, ethics, debrief',
          lines: [
            'Scope of practice and consent',
            'Privacy and boundaries',
            'The after-action debrief',
            'What employers look for',
          ],
        },
      },
      { say: 'Skills get you hired. How you treat people is what keeps the job. Today is about that second half.' },
      {
        say: 'Scope of practice is the care you were trained to give, and no more. A first aid class is not medical school, and a leader must know the difference.',
        board: {
          title: 'Scope and consent',
          lines: [
            'Give only the care you were trained to give',
            'Ask first: “I’m trained in first aid. May I help?”',
            'A conscious adult may say no, and you respect it',
            'An unresponsive person: help is assumed. Call at once',
            'Minors: forms and program policy cover consent',
          ],
        },
      },
      { say: 'Laws about helping strangers vary by state. Good Samaritan laws protect many people who help in good faith, but the details differ. Know your state.' },
      {
        check: {
          ask: 'A conscious adult hiker says, “I’m fine, don’t touch me,” though she is limping badly. What is the right response?',
          replies: ['Examine her anyway', 'Respect her choice, stay nearby, keep watching and be ready to call for help', 'Walk away at once', 'Tell her she must accept help'],
          right: 1,
          why: 'A conscious adult can refuse care. You can explain your concern and offer again, then stay close and watch for change. If she gets worse, call for help.',
        },
      },
      { say: 'Consent for a minor comes from a parent or guardian, usually on the forms you collected. In an emergency, program policy and 911 decide.' },
      {
        say: 'Privacy is part of ethics. A person’s health and personal facts are theirs. You share them only with those who need them to keep that person safe.',
        board: {
          title: 'Privacy and boundaries',
          lines: [
            'Health details: only people who need them for safety',
            'Do not post a person’s photo or story without permission',
            'With youth: two adults present, no private one-on-one',
            'No alcohol or drugs while leading',
            'Be honest in every report, even when it is awkward',
          ],
        },
      },
      {
        check: {
          ask: 'One teen’s parent asks you for details of another teen’s medical form. What do you do?',
          replies: ['Share it, since it is only one parent', 'Decline politely, and explain that medical details are private', 'Read the form aloud to the group', 'Post it on the group chat'],
          right: 1,
          why: 'Medical details go only to people who need them for that teen’s care. You can offer to pass the request to the family or the camp office.',
        },
      },
      {
        say: 'Then the debrief. Professionals call it an after-action review, and it comes from the military. It is four questions, asked without blame.',
        board: {
          title: 'The after-action debrief',
          lines: [
            '1. What was supposed to happen?',
            '2. What actually happened?',
            '3. Why was there a difference?',
            '4. What will we do next time?',
            'Every finding gets one change, one owner, one date',
          ],
        },
      },
      { say: 'The word “honest” does a lot of work here. If your own mistake is part of the story, put it in first. People trust a leader who goes first.' },
      { say: 'Do it soon after the trip, with everyone who was there. Start with what went well, because people learn more when they are not defending themselves.' },
      {
        lab: {
          title: 'Run a debrief on the gym floor',
          at: 1,
          intro: 'Step onto the gym floor. Noor and two other staff sit with you on the mats. Last Saturday Dee had an asthma scare. You lead the debrief.',
          steps: [
            {
              do: 'Hear what happened',
              see: 'Dee’s inhaler was in her tent, and a leader fetched it. The group stopped, she used it, and she recovered. The call to the camp office came 20 minutes later than the plan said.',
            },
            {
              do: 'Open the debrief',
              ask: 'Which is the right first question?',
              replies: ['Whose fault was it?', 'What was supposed to happen?', 'Who forgot the inhaler?'],
              right: 1,
              why: 'A debrief compares plan and reality. It starts with the plan, not with blame, so people can speak freely.',
            },
            {
              do: 'Find the why',
              ask: 'Which finding gets at the cause and not just the person?',
              replies: ['Dee was careless', 'The briefing did not say to carry rescue inhalers on the body, not in the tent', 'Dee should have tried harder'],
              right: 1,
              why: 'A system fix prevents the problem for everyone. Blaming a person fixes nothing and teaches people to hide mistakes.',
            },
            {
              do: 'Write the change',
              ask: 'What makes a debrief finding actually change things?',
              replies: ['Everyone agreeing it was a good talk', 'One change, one named owner and one date', 'A long list of lessons'],
              right: 1,
              why: 'A change with an owner and a date gets done. Good intentions and long lists are forgotten by next week.',
            },
          ],
          record: 'In your own words: the four debrief questions and why none of them is “whose fault?”.',
          after: 'You ran that well. A trip is only finished once you have learned from it.',
        },
      },
      {
        code: {
          title: 'Write the debrief summary',
          kind: 'write',
          prompt: 'Write a short debrief summary for your director about Dee’s asthma scare: what went well, what the cause was and one change with an owner. Use 60 to 150 words and no blame.',
          starter: 'It went fine.',
          tests: [
            { name: 'says what went well', uses: '(went well|worked well|handled)', flags: 'i' },
            { name: 'names a cause', uses: '(because|cause|reason|why)', flags: 'i' },
            { name: 'names a change for next time', uses: '(next time|change|from now on|will)', flags: 'i' },
            { name: 'names an owner', uses: '(owner|responsible|I will|Noor will|leader will)', flags: 'i' },
            { name: 'no blame words', lacks: '\\b(careless|stupid|lazy|fault|idiot)\\b', flags: 'i' },
            { name: '60 to 150 words', words: [60, 150] },
          ],
          hints: [
            'Open with what went well: the group stopped, Dee used her inhaler and recovered.',
            'Give the cause as a system gap: the briefing did not say where to carry the inhaler.',
            'End with one change, who owns it and when.',
          ],
          solution: 'The group handled Dee’s asthma scare well. They stopped at once, she used her inhaler and she recovered within minutes. The call to the camp office came 20 minutes later than our plan said. The cause was that our briefing did not say to carry rescue inhalers on the body, so hers was in her tent. Next time we will add that line to the briefing and check inhalers at every start. The lead leader will own the change and update the briefing script by Friday.',
          review: 'Look for what went well, a cause that is about the system and not the person, and one concrete change with an owner and a date. No blame.',
          after: 'Something you could send to a director today, and it would change the next trip.',
        },
      },
      { say: 'Write the summary the same week. A debrief with no written result is just a conversation, and conversations fade.' },
      {
        say: 'One more thing for your future. Employers hire by what they can check. Learn what they ask for and start earning it now.',
        board: {
          title: 'What outdoor employers often ask for',
          lines: [
            'Wilderness First Aid or Wilderness First Responder',
            'CPR and first aid certification, kept current',
            'Leave No Trace training',
            'References and, for youth work, a background check',
            'Experience: trips you have led, logged with dates',
          ],
        },
      },
      {
        note: {
          prompt: 'Write one thing from this unit you would do differently on your next trip with friends, and what would remind you to do it.',
          example: 'I would give a two-minute briefing at the car and write the turnaround time on my hand, so I could not forget it.',
        },
      },
      { pause: PAUSE },
      { say: 'Unit four is yours. You will build one real leader’s packet from start to finish and keep it. See you there.' },
    ],
    recap: [
      'Stay inside your training, ask “May I help?”, and respect a conscious adult’s refusal while staying close.',
      'Keep medical details private, keep two adults with youth and be honest in every report.',
      'A debrief asks what was supposed to happen, what happened, why, and what to do next time, without blame.',
      'Each finding gets one change, one owner and one date. Employers look for first aid, CPR, LNT training and a log of trips.',
    ],
    words: [
      { term: 'scope of practice', means: 'the care you are trained and allowed to give, and no more' },
      { term: 'consent', means: 'a person’s permission to be helped; a conscious adult may refuse' },
      { term: 'Good Samaritan law', means: 'a state law that protects many people who help in good faith' },
      { term: 'after-action review', means: 'a no-blame meeting that compares plan and reality and decides changes' },
      { term: 'boundary', means: 'a clear limit on how leaders act around the people they lead' },
    ],
    homework: {
      deed: 'Run a four-question debrief on a real outing and write it up',
      how: '1. Choose a recent real outing: a hike, a trip, a team event or a camping weekend. 2. Ask one or two people who were there four questions: what was supposed to happen, what happened, why the difference, what to do next time. 3. Write a half-page summary with one change, one owner and one date. 4. Share it back with them. Keep the page to show.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'rec201-13',
    title: 'Project: plan your leader’s packet',
    minutes: 13,
    goals: [
      'Choose a real, easy hike that is safe for a beginner group',
      'Say who the packet is for and what it must do',
      'Research the area from official sources before you plan',
    ],
    steps: [
      {
        say: 'Welcome to unit four. For four lessons you build one thing and keep it: a leader’s packet for a real day hike. This is the planning lesson.',
        board: {
          title: 'REC 201 · Lesson 13: Plan the project',
          lines: [
            'The project: a leader’s packet for one day hike',
            'Choosing a hike that is safe and doable',
            'Who it is for, and what it must do',
            'Research from official sources',
          ],
        },
      },
      { say: 'A leader’s packet is the paper a professional carries and leaves behind. If you were hurt, a stranger could run the trip from it.' },
      {
        say: 'Here is what goes in it. Every page comes from something you learned in this class, so you already know how to make each one.',
        board: {
          title: 'The packet: six pages',
          lines: [
            '1. Trip plan: who, where, when, overdue time',
            '2. Route table: legs with miles, climb, time',
            '3. Navigation notes: bearings, declination, handrails',
            '4. Hazards: risk scores, weather and thunder rules',
            '5. Leave No Trace plan and the kit list',
          ],
        },
      },
      { say: 'And a sixth page, the emergency card: the report script, the nearest help and the numbers. We build the pages over the next three lessons.' },
      {
        say: 'First decision: the hike. Choose with your head. The best project is one you can finish and test, not the most impressive trail on the map.',
        board: {
          title: 'Choosing the hike',
          lines: [
            '3 to 6 miles, marked trail, loop or out-and-back',
            'Public land with an official website',
            'Well within your own fitness, and the group’s',
            'No scrambling, no river crossings, no remote country',
            'Daylight to spare, and a way out if plans change',
          ],
        },
      },
      {
        check: {
          ask: 'You are choosing a hike for a first packet. Which is the best pick?',
          replies: ['A 12-mile loop with a rocky scramble', 'A 4-mile marked loop in a park, with a bridge at the creek', 'A 5-mile route with an unbridged creek crossing', 'A remote ridge with no phone service'],
          right: 1,
          why: 'It is short, marked, on public land and has no exposure to speak of. A first packet is about doing the paperwork well. Save the hard routes for later.',
        },
      },
      { say: 'The choice sets the quality bar for everything after it. A hike that is too long or too wild makes every later page harder to get right.' },
      { say: 'Next, name the group. Pick real people: four or five friends or family members. A packet for “everyone” is a packet for nobody.' },
      { say: 'Then say what the packet must do. For example: “A first-time hiker could lead this trip safely from these pages.” That sentence is your finish line.' },
      {
        solve: {
          title: 'Does the hike fit the daylight?',
          prompt: 'Your padded time estimate for the hike is 3 hours 30 minutes. You start at 12:30 PM. Sunset is at 6:00 PM, and you want to be done an hour before sunset. How many minutes of spare time do you have?',
          answer: 60,
          unit: 'minutes',
          hints: [
            'Finish time = start + 3 hours 30 minutes. Your deadline is one hour before sunset.',
            'Finish at 4:00 PM. Deadline 5:00 PM. How long between them?',
          ],
          solution: '12:30 PM + 3 hours 30 minutes = 4:00 PM. One hour before the 6:00 PM sunset is 5:00 PM. The gap is 60 minutes of spare time, a healthy margin.',
          after: 'An hour to spare. If the answer had been zero, you would start earlier or choose a shorter hike.',
        },
      },
      {
        say: 'Now research. Read the park’s official page for the trail: length, trailhead, closures, alerts, fire rules and anything about water or wildlife.',
        board: {
          title: 'Research checklist',
          lines: [
            'Official trail page: length, climb, trailhead address',
            'Alerts and closures for the days you plan to go',
            'Rules: dogs, fires, food storage, permits, fees',
            'Water: is there any? Is it safe to drink?',
            'Phone number for the ranger station',
          ],
        },
      },
      { say: 'Call the ranger station if you can. Rangers love a leader who asks. They know where the trail is washed out this week, and the website may not.' },
      {
        lab: {
          title: 'Choose among three trailheads',
          at: 0,
          intro: 'Come to the demonstration table. Three trail cards sit on it. You are picking the first route for a group of five beginners.',
          steps: [
            {
              do: 'Read the three cards',
              see: 'A: a 12-mile loop with a rocky scramble near the top. B: a 4-mile marked loop with 600 feet of climb, a footbridge, and a visitor center at the start. C: a 5-mile lakeshore trail with a creek that has no bridge.',
            },
            {
              do: 'Pick the first route',
              ask: 'Which one do you pick for five beginners, and why?',
              replies: ['A, because it has the best view', 'B, because it is short, marked and has a bridge and help nearby', 'C, because it is flat'],
              right: 1,
              why: 'B fits the checklist: short, marked, bridged and near a visitor center. A is too long and exposed. C’s open creek crossing is a hazard the group does not need yet.',
            },
            {
              do: 'Check the park’s page for trail B',
              ask: 'What do you look for first on the official page?',
              replies: ['Photos from last year', 'Alerts and closures for your date, then rules and trailhead details', 'The gift shop hours'],
              right: 1,
              why: 'A closure or alert can cancel the plan. Check it before anything else, and again the day before the trip.',
            },
            {
              do: 'Write the finish line',
              ask: 'Which finish line is the most useful for the packet?',
              replies: ['It looks professional', 'A first-time hiker could lead this trip safely from these pages', 'It is long and detailed'],
              right: 1,
              why: 'A test you can check beats a feeling. “Could a stranger lead from this?” tells you whether each page works.',
            },
          ],
          record: 'In your own words: the hike you will choose, the group and the finish line for your packet.',
          after: 'Good. A clear goal and a safe hike are half the project. The rest is careful work.',
        },
      },
      {
        say: 'Last, the plan for the plan. You have four sittings. This one picks and researches. Next builds the pages, then tests them, then finishes and shows.',
        board: {
          title: 'Your four sittings',
          lines: [
            '13 Plan: choose the hike, group and goal, research',
            '14 Build: pages one to four, plus the route sheet',
            '15 Test: walk a short stretch, fix what you find',
            '16 Finish: summary, briefing, and how to show it',
          ],
        },
      },
      {
        check: {
          ask: 'Why research the official park page before planning anything else?',
          replies: ['It is a requirement for every hike', 'Closures, alerts and rules can change or cancel the plan', 'Because the photos are nice', 'To avoid a phone call'],
          right: 1,
          why: 'The land manager knows the current state of the trail. A washed-out bridge or a fire ban found on day one costs nothing. Found at the trailhead, it ruins the day.',
        },
      },
      {
        note: {
          prompt: 'Write your project in one sentence: the hike, the group and the finish line.',
          example: 'A packet for the 4-mile Alder Loop, for five friends, so a first-time hiker could lead it safely from these pages.',
        },
      },
      { pause: PAUSE },
      { say: 'Do the planning for real. Everything you build next sits on the choices you make now.' },
    ],
    recap: [
      'The project is a six-page leader’s packet for one real day hike, from the trip plan to an emergency card.',
      'Choose a 3 to 6 mile marked trail on public land, well within your fitness, with no scrambling or river crossings.',
      'Name the group and write a finish line you can check: could a stranger lead the trip from these pages?',
      'Research the official page and call the ranger station, and check alerts again the day before.',
    ],
    words: [
      { term: 'leader’s packet', means: 'the pages a trip leader carries and leaves behind: plan, route, hazards, kit, emergency card' },
      { term: 'finish line', means: 'a clear statement of what the project must do, so you can tell when it is done' },
      { term: 'trailhead', means: 'the place where a trail begins and where groups usually meet' },
      { term: 'out-and-back', means: 'a route that goes to a point and returns the same way' },
      { term: 'alert', means: 'an official notice of a closure, hazard or restriction on public land' },
    ],
    homework: {
      deed: 'Project step 1: choose your hike and write the one-page plan',
      how: '1. Choose a real 3 to 6 mile hike on a marked trail in a park near you, well within your fitness. 2. Name four or five real people it is for. 3. Write your finish line as one sentence. 4. Read the park’s official page and write down the trailhead, length, alerts, rules and the ranger station phone number. 5. Put it all on one page and save it as the first page of your packet.',
      link: 'https://www.nps.gov',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'rec201-14',
    title: 'Project: build the route sheet and safety pages',
    minutes: 14,
    goals: [
      'Build the trip plan and the route table for your hike',
      'Convert a true bearing to a compass bearing and write navigation notes',
      'Write the hazards page with a weather and thunder rule',
    ],
    steps: [
      {
        say: 'This is the building lesson. After your homework you will have four pages of the packet, and each uses a skill you have practiced.',
        board: {
          title: 'REC 201 · Lesson 14: Build the packet',
          lines: [
            'Page 1: the trip plan',
            'Page 2: the route table',
            'Page 3: navigation notes',
            'Page 4: hazards, weather and thunder rule',
          ],
        },
      },
      { say: 'Do not wait until it is perfect. Make a rough version of each page first. Next lesson you test it, and then you will know what to fix.' },
      {
        say: 'Page one is the trip plan, the one you leave at home. You wrote one in unit one. Now it has your real names and times.',
        board: {
          title: 'Page 1: the trip plan',
          lines: [
            'Who: names and phone numbers of the group',
            'Where: trailhead, route, parking, vehicle',
            'When: start, turnaround, expected return',
            'Overdue: the time to call for help, and whom',
            'Left with: a person who has agreed to hold it',
          ],
        },
      },
      {
        code: {
          title: 'Write the trip plan',
          kind: 'write',
          prompt: 'Write page one for the Alder Loop: five hikers meeting at the Alder Creek lot, start 10:00 AM Saturday, turnaround 12:15 PM, expected back 2:30 PM, and a call for help at 4:00 PM if no word. Write 50 to 140 words.',
          starter: 'Going hiking Saturday, back later.',
          tests: [
            { name: 'names the trailhead', uses: 'Alder Creek', flags: 'i' },
            { name: 'gives the start time', uses: '10:00' },
            { name: 'gives the turnaround time', uses: '12:15' },
            { name: 'gives the expected return', uses: '2:30' },
            { name: 'gives the overdue time', uses: '4:00' },
            { name: '50 to 140 words', words: [50, 140] },
          ],
          hints: [
            'Open with who and where: five hikers, the Alder Creek lot.',
            'List the four times: start 10:00 AM, turnaround 12:15 PM, back 2:30 PM, call at 4:00 PM.',
            'End with who holds the plan and the number to call.',
          ],
          solution: 'Trip plan: Alder Loop, Saturday. Five hikers will meet at the Alder Creek lot and start at 10:00 AM. We will turn around at 12:15 PM wherever we are. We expect to be back at the cars by 2:30 PM. We are on a four-mile marked loop in the park, in my silver sedan. If you have not heard from me by 4:00 PM, call the ranger station, or 911 if you cannot reach it, and give this plan to them. Names and phone numbers are on the back of this page. My friend Dana holds this copy.',
          review: 'Look for every time written out, the place named, who holds the plan and the overdue call. It should be clear to a stranger.',
          after: 'That is a plan a worried family member can act on. Now the route.',
        },
      },
      { say: 'Hand the plan to the person who will hold it and ask them to say it back to you. If they cannot, rewrite it until they can.' },
      { say: 'Pad the minutes, not the miles. Keep the distances honest and put the extra in the time, which is where a real group loses it.' },
      {
        say: 'Page two is the route table. Break your trail into legs that end at things you can see. Fill in miles, climb and time for each.',
        board: {
          title: 'Page 2: the route table',
          lines: [
            'Leg | from → to | miles | climb | time',
            'Climb = contour lines uphill × interval',
            'Time = Naismith, then padded for the group',
            'Total the table and write the turnaround time',
            'Clock times for each leg’s end, too',
          ],
        },
      },
      {
        solve: {
          title: 'Total your route',
          prompt: 'Your table has three legs: 1.5 miles with 100 feet of climb, 2 miles with 450 feet, and 1 mile with 250 feet. What is the Naismith time for the whole route, in hours, with no padding?',
          answer: 1.9,
          tolerance: 0.05,
          unit: 'hours',
          hints: [
            'Add the miles and the climb first: 1.5 + 2 + 1 and 100 + 450 + 250.',
            '4.5 miles ÷ 3 = 1.5 hours. 800 feet ÷ 2,000 = 0.4 hour. Add them.',
          ],
          solution: 'Miles: 1.5 + 2 + 1 = 4.5. Climb: 100 + 450 + 250 = 800 feet. Time: 4.5 ÷ 3 = 1.5 hours, plus 800 ÷ 2,000 = 0.4 hour, so 1.9 hours. Pad it for the group.',
          after: 'One point nine hours before padding. With five beginners and rests, plan nearer three.',
        },
      },
      {
        say: 'Page three is navigation notes. At each tricky spot, mostly junctions, write what a stranger needs: the bearing, handrail and catching feature.',
        board: {
          title: 'Page 3: navigation notes',
          lines: [
            'Declination for the area, and the date you looked it up',
            'Bearing for each leg from the map, true and compass',
            'Handrails and catching features for each leg',
            'Pace counts to unmarked junctions, if any',
            'Where the trail is easy to lose, in plain words',
          ],
        },
      },
      {
        solve: {
          title: 'Write the compass bearing',
          prompt: 'The map shows a true bearing of 205 degrees from the trailhead to the ridge junction. Local declination is 14 degrees west. What compass bearing goes on page three?',
          answer: 219,
          unit: 'degrees',
          hints: [
            'Magnetic = true − declination, with west declination counted as negative.',
            '205 − (−14) = 205 + 14.',
          ],
          solution: 'Magnetic = true − declination = 205° − (−14°) = 219°. For west declination you add it to the true bearing.',
          after: 'Two nineteen. A good sanity check: west declination makes the compass number larger.',
        },
      },
      { say: 'Write both bearings side by side, true and compass. Nobody wants to do subtraction in the rain at a junction.' },
      { say: 'Before you move on, read each page once as a stranger, standing at the trailhead in the rain. Cut anything that does not help that person.' },
      {
        say: 'Page four: hazards. Use your risk form from unit three, and write your two weather rules where nobody can miss them.',
        board: {
          title: 'Page 4: hazards and weather rules',
          lines: [
            'Top hazards, each with a score and a control',
            'Forecast source and the time you will check it',
            'No-go rule: a warning, thunder chance or high wind',
            'Thunder rule: any thunder, leave open ground',
            'Heat and cold rule: when to add water or layers',
          ],
        },
      },
      {
        lab: {
          title: 'Walk the route on paper',
          at: 1,
          intro: 'Step onto the gym floor. Noor has laid cones for your route. She reads your sheet aloud as you walk it, like a rehearsal.',
          steps: [
            {
              do: 'Start at the first cone',
              see: 'Noor reads leg one from your table: 1.5 miles, 100 feet of climb, 30 minutes. You stand at the end of leg one. The clock says you are 10 minutes late.',
            },
            {
              do: 'Use the table',
              ask: 'What does a 10-minute delay on leg one tell you?',
              replies: ['Nothing, ten minutes is nothing', 'Your times may be too short, so check the next leg and watch the turnaround', 'That the trail is wrong'],
              right: 1,
              why: 'A small delay early is the first sign that your estimates are optimistic. The sheet lets you notice it while you can still adjust.',
            },
            {
              do: 'Reach an unmarked junction',
              see: 'At the next cone, a faint side path leaves the trail. Your sheet says: “Keep the creek on your left. Junction after about 260 paces.”',
            },
            {
              do: 'Decide at the junction',
              ask: 'How does the note help you here?',
              replies: ['It tells you to follow the side path', 'The handrail and pace count tell you to stay on the main trail with the creek on your left', 'It does not help'],
              right: 1,
              why: 'A handrail and a pace count are exactly the details a stranger needs at a confusing spot. Write them down for every junction.',
            },
          ],
          record: 'In your own words: the one spot on your own route most likely to confuse a stranger and the note you wrote for it.',
          after: 'Walking it on paper finds mistakes before they cost a real afternoon. Do the same with your own pages.',
        },
      },
      { say: 'Keep each page to a single sheet in large type you can read with cold hands. If a page needs two sheets, you are writing a manual.' },
      {
        check: {
          ask: 'True bearing 90 degrees, declination 10 degrees east. Which compass bearing goes on page three?',
          replies: ['100 degrees', '80 degrees', '90 degrees', '10 degrees'],
          right: 1,
          why: 'Magnetic = true − declination, and east counts as positive: 90 − 10 = 80°. Always write both numbers on the page.',
        },
      },
      {
        check: {
          ask: 'Which belongs on the one-page route sheet you carry in your pocket?',
          replies: ['The park’s full history', 'The leg table, bearings, turnaround time and emergency numbers', 'A list of every plant on the trail', 'Your resume'],
          right: 1,
          why: 'The carry sheet holds what you need to decide in the field: where you are headed, how long it takes, when to turn back and whom to call.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why write a thunder rule and a no-go rule on page four before the trip, instead of deciding on the day?',
          look: ['calm', 'before', 'pressure', 'decide'],
          model: 'On the day, excitement and pressure push people to keep going. A rule written beforehand, when everyone is calm, makes the hard call easy and keeps the group safe.',
        },
      },
      { pause: PAUSE },
      { say: 'Make the four pages this week. Rough is fine. In the next lesson you go out and find what is wrong with them.' },
    ],
    recap: [
      'Page 1, the trip plan, has who, where, when, a turnaround time, the overdue call time, and the person holding it.',
      'Page 2, the route table, has legs with miles, climb and padded time, totaled, with the turnaround time.',
      'Page 3, navigation notes, has declination, true and compass bearings, handrails, catching features and pace counts.',
      'Page 4, hazards, has scored hazards with controls and a no-go rule and a thunder rule written in advance.',
    ],
    words: [
      { term: 'trip plan', means: 'the page left with someone at home: who, where, when and the overdue time' },
      { term: 'route table', means: 'a list of legs with miles, climb and time for each' },
      { term: 'no-go rule', means: 'a condition, set in advance, that cancels or ends the trip' },
      { term: 'catching feature', means: 'a landmark that tells you that you went too far' },
      { term: 'carry sheet', means: 'the one page a leader keeps in a pocket for decisions in the field' },
    ],
    homework: {
      deed: 'Project step 2: build pages one to four of your packet',
      how: '1. Page 1: write the trip plan with names, places and four clock times. 2. Page 2: build the route table with at least three legs, using the map’s contour interval and Naismith’s rule, then pad the time. 3. Page 3: look up declination, write a true and a compass bearing for each leg, and a handrail for each. 4. Page 4: score at least five hazards and write a no-go rule and a thunder rule. 5. Check each page against the finish line from last time.',
      link: 'https://www.weather.gov',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'rec201-15',
    title: 'Project: test the packet and fix what it misses',
    minutes: 14,
    goals: [
      'Field-test your route estimates and navigation notes on a short stretch',
      'Run a what-if drill with a friend using only your packet',
      'Keep a revision log of what you found and changed',
    ],
    steps: [
      {
        say: 'Now the part most people skip: testing. Every professional plan is tested before it matters. Yours gets two tests, one outside and one at a table.',
        board: {
          title: 'REC 201 · Lesson 15: Test and improve',
          lines: [
            'Test 1: walk a short stretch with your sheet',
            'Test 2: a friend reads it cold',
            'The what-if drill',
            'The revision log',
          ],
        },
      },
      { say: 'A test is not a verdict on you. It is a way to find the mistake while it is cheap. Finding three problems today is a win.' },
      {
        say: 'Test one is a short walk. You do not need the whole route. A mile of the same kind of trail, or a park loop near you, in daylight, tells you a lot.',
        board: {
          title: 'Field test: stay safe and learn',
          lines: [
            'Walk a mile or two on an easy, marked path in daylight',
            'Tell someone where you are going and when you will be back',
            'Take water, a phone and your carry sheet',
            'Time every leg and count your paces for 100 yards',
            'Take a bearing and compare it to the map',
          ],
        },
      },
      { say: 'Keep a pocket note beside each leg: the time you left, the time you arrived and anything that confused you. Notes beat memory every time.' },
      { say: 'Stay well within your own fitness and your own limits. This is a test of paper, not of you. Cut it short if it is hot, dark or you are tired.' },
      {
        solve: {
          title: 'Compare to your table',
          prompt: 'Your table said leg 1 takes 25 minutes. You walked a mile of similar trail and it took 32 minutes. By what whole percent were you slower than the table? (Divide the difference by the table’s time.)',
          answer: 28,
          unit: 'percent',
          hints: [
            'The difference is 32 − 25 minutes. Divide by the table’s 25 minutes.',
            '7 ÷ 25 = 0.28.',
          ],
          solution: 'Difference: 32 − 25 = 7 minutes. 7 ÷ 25 = 0.28, which is 28 percent slower than the table.',
          after: 'Twenty-eight percent. That is exactly the kind of number that makes a plan honest.',
        },
      },
      { say: 'Count your paces for 100 yards on level ground and again on a slope. You will see the count climb, and you will know how much to adjust.' },
      {
        say: 'Use the number. If leg one ran 28 percent slow, the other legs probably will too. Scale them, then see whether the turnaround still works.',
        board: {
          title: 'Fixing the table',
          lines: [
            'New time = old time × (1 + the slow-down)',
            'Apply it to every leg that is similar ground',
            'Re-add the legs and check the turnaround time',
            'If it no longer fits, shorten the route or start earlier',
          ],
        },
      },
      {
        solve: {
          title: 'Scale a leg',
          prompt: 'Using the same 28 percent slow-down, leg 2 was planned at 40 minutes. What should its new time be, in minutes? (Multiply by 1.28.)',
          answer: 51.2,
          tolerance: 1,
          unit: 'minutes',
          accept: ['51', '51 minutes', '51.2 minutes'],
          hints: [
            'New time = 40 × 1.28.',
            '40 × 1 = 40, and 40 × 0.28 = 11.2.',
          ],
          solution: '40 × 1.28 = 51.2 minutes, about 51. Update leg 2 and then re-add the whole table to see if the turnaround time still holds.',
          after: 'About fifty-one minutes. A table fixed this way will be right far more often.',
        },
      },
      {
        check: {
          ask: 'Your field test shows your times are 30 percent slower than the table. What do you do?',
          replies: ['Ignore it. One day does not prove anything', 'Scale the other legs by about the same amount and re-check the turnaround time', 'Walk faster next time', 'Delete the table'],
          right: 1,
          why: 'Your own data beat a formula. Scale the table, re-add it and see whether the day still fits. If not, shorten the route or start earlier.',
        },
      },
      {
        say: 'Test two is the cold read. Give your packet to a friend who has not seen it and ask a few questions. Do not explain anything. Watch what they do.',
        board: {
          title: 'The what-if drill',
          lines: [
            'Hand over the packet and say nothing more',
            'Ask: what time do you turn around, and why?',
            'Ask: a hiker is missing at the junction. What now?',
            'Ask: thunder at 1 PM on the loop. What now?',
            'Write down where they hesitate or look confused',
          ],
        },
      },
      { say: 'If they hesitate, the page failed, not the friend. The hesitation shows you exactly where a stranger would get stuck on the trail.' },
      {
        check: {
          ask: 'What is the best way to run a cold read of your packet?',
          replies: ['Explain each page first so they understand it', 'Hand it over, say nothing and watch where they hesitate', 'Ask them whether it looks nice', 'Read it aloud to them'],
          right: 1,
          why: 'On the trail nobody will be there to explain the page. Silence shows you where a stranger would get stuck.',
        },
      },
      { say: 'Test your emergency pages hardest. A packet that is lovely on a good day and vague in an emergency has failed at its main job.' },
      {
        lab: {
          title: 'The cold read',
          at: 0,
          intro: 'Come to the demonstration table. Noor will read a sample packet cold, the way your friend will, and tell you what she does.',
          steps: [
            {
              do: 'Hand Noor the packet',
              see: 'Noor flips through it. She looks for the turnaround time and cannot find it. It is on page four, in the middle of a paragraph.',
            },
            {
              do: 'Choose the fix',
              ask: 'What is the best fix?',
              replies: ['Tell her where it is', 'Move it to page one and set it in large, bold type', 'Say nothing'],
              right: 1,
              why: 'Fix the page, not the reader. A leader needs the turnaround time at a glance, so it belongs at the top of page one.',
            },
            {
              do: 'Ask about the missing hiker',
              see: 'Noor says, “What does a leg mean? I would not know what to do if someone were missing at the junction.” Your packet uses “leg” without defining it and has no separation plan.',
            },
            {
              do: 'Choose the fix',
              ask: 'What should you add?',
              replies: ['A plain definition of “leg” and the rule: stay put and whistle', 'A longer packet', 'A glossary at the end only'],
              right: 0,
              why: 'Plain words in place and the rule that a stranger needs right at the junction. A glossary at the back is where people do not look.',
            },
            {
              do: 'Take the feedback',
              ask: 'Noor says page three is confusing, and you think it is clear. What do you do?',
              replies: ['Explain why she is wrong', 'Ask what she was trying to do and what confused her, then fix the confusion', 'Ignore it'],
              right: 1,
              why: 'Confusion is data even if you disagree. Ask, listen, and change the page so the next person does not stumble.',
            },
          ],
          record: 'In your own words: the single biggest problem a cold reader would find in your packet.',
          after: 'Well done. Notice you never defended the page. That is how leaders improve their plans.',
        },
      },
      {
        code: {
          title: 'Write your revision notes',
          kind: 'write',
          prompt: 'Write short revision notes for your packet: what the field test showed (use a number of minutes), one thing the cold read found, and what you changed. Write 50 to 140 words and do not blame anyone.',
          starter: 'The test went fine and nothing needs to change.',
          tests: [
            { name: 'uses a number of minutes', uses: '\\d+\\s*(minutes|min)\\b', flags: 'i' },
            { name: 'says what the cold read found', uses: '(cold read|friend|reader)', flags: 'i' },
            { name: 'says what changed', uses: '(changed|added|moved|fixed|scaled|updated)', flags: 'i' },
            { name: 'no blame words', lacks: '\\b(stupid|lazy|dumb|useless)\\b', flags: 'i' },
            { name: '50 to 140 words', words: [50, 140] },
          ],
          hints: [
            'Start with the field test: how many minutes it took against what the table said.',
            'Then the cold read: what your friend could not find or did not understand.',
            'End with the changes you made, one per line if you like.',
          ],
          solution: 'Field test: the first mile took 32 minutes against 25 in my table, so I scaled the other legs by 28 percent and moved the turnaround time earlier. Cold read: my friend could not find the turnaround time and did not know what a leg was. I moved the turnaround to the top of page one in large type, added a short definition of a leg, and put the separation rule at the junction note. I also added the ranger station number to page one. Next I will re-read every page as a stranger would.',
          review: 'Look for one real number from a test, one finding from the cold read, and specific changes. It should read like a log, not like an apology.',
          after: 'That log is something you can show an employer. It shows you test and improve, which is the habit that keeps groups safe.',
        },
      },
      {
        note: {
          prompt: 'Write the page of your packet you are least sure of, and the name of the person you will ask to read it cold.',
          example: 'Page three, the navigation notes. I will ask my brother, who has never used a compass.',
        },
      },
      { say: 'Make the changes the same week. Notes about problems you never fix are just a list of regrets.' },
      { pause: PAUSE },
      { say: 'Do both tests this week, and keep your notes. Next lesson you finish the packet and learn how to show it.' },
    ],
    recap: [
      'Test your packet outside on a short, easy, marked stretch in daylight, timing legs and counting paces, within your own limits.',
      'Use your own numbers: if you ran 28 percent slow, scale the other legs and re-check the turnaround.',
      'In a cold read a friend uses only the packet; hesitation shows where the page failed.',
      'Keep a revision log of what the tests found and what you changed.',
    ],
    words: [
      { term: 'field test', means: 'trying your plan outdoors on a short stretch to see whether it is right' },
      { term: 'cold read', means: 'someone using your document for the first time with no help from you' },
      { term: 'what-if drill', means: 'asking “what would you do if…?” about hazards, using only the packet' },
      { term: 'revision log', means: 'a short record of what testing found and what you changed' },
      { term: 'slow-down', means: 'how much longer a real walk took than the table, as a percentage' },
    ],
    homework: {
      deed: 'Project step 3: field-test, cold-read and revise your packet',
      how: '1. Walk a mile or two of an easy, marked path in daylight, telling someone your plan. Time each leg and count your paces for 100 yards. 2. Work out your slow-down in percent and scale your table. 3. Give your packet to a friend and run the what-if drill without helping. 4. Write a half-page revision log of what you found and changed. 5. Make the changes on the pages.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'rec201-16',
    title: 'Project: finish, brief and show your packet',
    minutes: 14,
    goals: [
      'Finish the packet with a kit and Leave No Trace page and an emergency card',
      'Give a three-minute briefing from your packet',
      'Describe the project on a résumé and in an interview, and choose what to learn next',
    ],
    steps: [
      {
        say: 'Last lesson. You have a tested packet. Today you finish it, practice using it and learn how to tell people about it truthfully and well.',
        board: {
          title: 'REC 201 · Lesson 16: Finish and show',
          lines: [
            'The finished packet: summary and emergency card',
            'The three-minute briefing',
            'On a résumé, in a portfolio, in an interview',
            'What to learn next',
          ],
        },
      },
      { say: 'Finishing is a skill. Many good projects die at ninety percent. A short checklist and a deadline get you across.' },
      {
        say: 'Add two last pieces. Page five is the Leave No Trace plan and kit list. Page six is the emergency card, one you could hand to a stranger.',
        board: {
          title: 'The finish: two last pages',
          lines: [
            'Page 5: kit list from the ten essentials, with reasons',
            'Page 5: a Leave No Trace plan, one line a principle',
            'Page 6: emergency card, nearest help and numbers',
            'The report script: who, what, where, when, need',
            'Print one copy, save one on your phone',
          ],
        },
      },
      { say: 'Put the report script on the card in your own words: who, what, where, when, what you need. Say it aloud once, slowly, before you ever need it.' },
      { say: 'Print one paper copy and keep a digital one. Batteries die and paper gets wet, so you want both, and a copy left with the person holding your plan.' },
      {
        check: {
          ask: 'You print the packet and also save it on your phone. Why keep both?',
          replies: ['It looks more professional', 'Phones die and paper gets wet, so each is the other’s backup', 'The trail may require it', 'To save weight'],
          right: 1,
          why: 'It is the same idea as map and compass backing up the GPS. A leader’s plan should survive a dead battery and a rain shower.',
        },
      },
      {
        say: 'Now use it. A leader opens every trip with a briefing. Yours takes three minutes and comes right off the packet.',
        board: {
          title: 'The three-minute briefing',
          lines: [
            '30 seconds: the plan, route and turnaround time',
            '60 seconds: the rules, buddy, pace and separation',
            '60 seconds: hazards, weather rule and what to carry',
            '30 seconds: questions, then count heads and go',
          ],
        },
      },
      {
        lab: {
          title: 'Brief a group and face an interview',
          at: 1,
          intro: 'Step onto the gym floor. Noor and two staff sit as your hikers. You brief them from your packet, and then the camp director asks you about it.',
          steps: [
            {
              do: 'Open the briefing',
              ask: 'Which opening line is best?',
              replies: ['“Okay, so, I guess we should start.”', '“Today is four miles. We turn around at 12:15, wherever we are.”', '“Has anyone hiked before?”'],
              right: 1,
              why: 'A clear plan and the turnaround time up front sets the tone. Warm-up chat can come after the important facts.',
            },
            {
              do: 'Take a question mid-brief',
              see: 'Noor asks what to do if she loses sight of the group. You flip to your page and answer: stay put, blow three whistle blasts, and the sweep will find you.',
            },
            {
              do: 'Face the interview question',
              ask: 'The director asks, “Tell me about a time you planned for safety.” Which answer is strongest?',
              replies: ['“I am a very safe person.”', '“I planned a hike for five, tested it, found my times 28 percent slow and fixed them.”', '“I read about it once.”'],
              right: 1,
              why: 'It names a real situation, what you did and the result, with a number. That is the shape interviewers listen for: situation, action, result.',
            },
            {
              do: 'Name what you would do differently',
              ask: 'The director asks what you would improve next time. What is the best reply?',
              replies: ['“Nothing, it was perfect.”', '“I would test more of the route, and with more than one friend reading it.”', '“I do not remember.”'],
              right: 1,
              why: 'Honest, specific improvements show you learn. Employers trust people who can name their own gaps.',
            },
          ],
          record: 'In your own words: the three-sentence story of your project you could say in an interview.',
          after: 'That is a strong story: real, specific and honest. Keep it ready, and tell it the same way each time.',
        },
      },
      { say: 'An interview story is just the project told in order. If you really did the work, the story tells itself, and you never need to inflate it.' },
      {
        say: 'How to show it. On a résumé, a project line works like a job line: start with a strong verb, say what you did, and give a number or result.',
        board: {
          title: 'Showing the project',
          lines: [
            'Résumé: verb + what + a number or result',
            'Portfolio: trip plan, route table, a photo, the log',
            'Interview: STAR: situation, task, action, result',
            'Be honest: say it was a practice project and who tested it',
            'Never include private names or numbers of friends',
          ],
        },
      },
      {
        check: {
          ask: 'Which résumé line is strongest?',
          replies: ['Responsible for hiking things', 'Planned a 4-mile hike for five, with a route table and risk page, tested on the trail', 'Very good at the outdoors', 'Did a project for school'],
          right: 1,
          why: 'It begins with a verb, says what was done and for whom, and gives specifics. “Responsible for” and vague claims tell an employer nothing.',
        },
      },
      { say: 'A portfolio page is short: the trip plan, the route table, a photo of the trailhead and your revision log. Leave out friends’ private details.' },
      {
        code: {
          title: 'Write your résumé lines',
          kind: 'write',
          prompt: 'Write two résumé bullet lines about your packet project. Begin each with a strong verb like Planned, Wrote, Built or Led, include a number in each, and avoid the words “responsible for”. Write 25 to 80 words.',
          starter: 'Responsible for hiking stuff.',
          tests: [
            { name: 'a bullet begins with a strong verb', uses: '^[-•*]?\\s*(Planned|Wrote|Built|Led|Designed|Created|Tested|Prepared)', flags: 'im' },
            { name: 'includes a number', uses: '\\d' },
            { name: 'no “responsible for”', lacks: 'responsible for', flags: 'i' },
            { name: 'kept to a few short lines', paragraphs: [1, 4] },
            { name: '25 to 80 words', words: [25, 80] },
          ],
          hints: [
            'Start each line with a verb: Planned, Wrote, Tested.',
            'Put a number in each: miles, people, pages or a percent.',
            'Say what the result was, such as a tested route table.',
          ],
          solution: '- Planned a 4-mile day hike for five people and wrote a six-page leader’s packet with a route table, risk assessment and emergency card.\n- Tested the route on a 1-mile stretch, found estimates ran 28 percent slow and revised every leg’s time to match.',
          review: 'Look for strong verbs, specifics a reader can picture and a number in each line. No vague claims and no “responsible for”.',
          after: 'Two lines an employer can picture. Edit the numbers to match your own project, and keep the truth in them.',
        },
      },
      { say: 'Be plain about scale. This was a practice packet, made for friends and tested on a short stretch. Saying so is honest, and it still impresses.' },
      {
        say: 'What next? The best next step for a leader is a real course. A first aid course is the one nearly every outdoor employer asks for first.',
        board: {
          title: 'What to learn next',
          lines: [
            'Wilderness First Aid course, usually about 16 to 20 hours',
            'CPR and first aid, and keep it current',
            'Leave No Trace awareness or trainer course',
            'Lead real trips with a club or camp, and log them',
            'Volunteer with a trail crew or a local parks program',
          ],
        },
      },
      {
        note: {
          prompt: 'Write the next three things you will do after this class, with a month for each.',
          example: 'Book a first aid course in March. Lead a real club hike in May. Join a trail work day in June.',
        },
      },
      { pause: PAUSE },
      { say: 'That is REC 201. You can plan, navigate, lead and care for a group, and you have a packet to prove it. Go outside, carefully, with a friend.' },
    ],
    recap: [
      'Finish pages five and six, the kit list with a Leave No Trace plan and the emergency card, and keep one paper and one phone copy.',
      'A three-minute briefing comes straight from the packet: plan and turnaround, rules, hazards and gear, then questions.',
      'Show the project with a résumé line (verb, what, number), a portfolio page and a situation-action-result interview story, all honest.',
      'Next steps: a wilderness first aid course, CPR, Leave No Trace training, and real trips logged with a club or camp.',
    ],
    words: [
      { term: 'emergency card', means: 'a page with the nearest help, key phone numbers and the report script' },
      { term: 'portfolio', means: 'a small collection of your work that you can show to an employer' },
      { term: 'STAR answer', means: 'an interview story told as situation, task, action and result' },
      { term: 'résumé bullet', means: 'a short line starting with a strong verb that says what you did and with what result' },
      { term: 'trip log', means: 'a record of trips you led, with dates, places and what you learned' },
    ],
    homework: {
      deed: 'Project step 4: finish the packet, brief a friend, write your story',
      how: '1. Add page 5, a kit list with a reason for each item and a one-line Leave No Trace plan, and page 6, an emergency card with the report script, the trailhead address and the ranger station number. 2. Print one copy and save one on your phone. 3. Give your three-minute briefing to a friend or record it on your phone. 4. Write two résumé lines about the project and a three-sentence interview story. 5. Pick one real course to take next and note the date you will sign up. Keep the finished packet.',
      link: 'https://lnt.org',
    },
  },
];

export const EXAM = [
  {
    ask: 'Your group wants to camp beside a lake. Which choice best follows Leave No Trace?',
    replies: ['Camp on the flowery meadow by the water', 'Pick a spot under the biggest tree', 'Use an established bare site at least 200 feet from the lake', 'Clear a new site to make room'],
    right: 2,
    why: 'Durable, already-used ground set back from water keeps new damage low and protects the lake. Fresh ground and meadows are fragile.',
  },
  {
    ask: 'After dinner your group has dishwater with food bits in it. What is the Leave No Trace approach?',
    replies: ['Pour it into the stream to rinse it away', 'Bury the whole pot of water in a hole', 'Strain the food out and pack it, then scatter the water 200 feet from water', 'Let it dry in the sun at the tent'],
    right: 2,
    why: 'Food scraps are trash and get packed out. Strained water is scattered widely, far from lakes and streams, so soap and food do not reach them.',
  },
  {
    ask: 'On a topographic map, one hillside has contour lines almost touching, and the next has lines far apart. What does this tell you?',
    replies: ['The first hillside is gentle and the second is steep', 'Both have the same slope', 'The first hillside is steep and the second is gentle', 'The map is wrong'],
    right: 2,
    why: 'Close contour lines mean the elevation changes quickly, so steep ground. Wide spacing means gentle ground.',
  },
  {
    ask: 'On a 1:24,000 map, two peaks are 5 inches apart. About how far apart are they on the ground?',
    replies: ['10,000 feet, almost 2 miles', '5,000 feet', '24,000 feet', '120,000 feet'],
    right: 0,
    why: 'One inch is 2,000 feet at that scale. 5 × 2,000 = 10,000 feet, which is about 1.9 miles.',
  },
  {
    ask: 'Declination in your area is 8° west. The true bearing from the map to the pass is 100°. What bearing do you set on your compass?',
    replies: ['92°', '108°', '100°', '188°'],
    right: 1,
    why: 'Magnetic = true − declination. West declination is negative, so 100 − (−8) = 108°.',
  },
  {
    ask: 'Your GPS shows your position clearly, but its battery is almost gone and you have nothing else. What went wrong in the plan?',
    replies: ['GPS was the wrong tool', 'There was no backup map and compass', 'The satellites were too far', 'The battery should have been heavier'],
    right: 1,
    why: 'Electronics fail in cold, wet and long trips. A paper map and compass need no battery, and a leader carries them as a backup.',
  },
  {
    ask: 'A group hikes at 8:00 AM, must be at the car by 6:00 PM, and keeps a one-hour margin. Going down takes as long as going up. When is the turnaround time?',
    replies: ['11:30 AM', '1:30 PM', '2:00 PM', '12:30 PM'],
    right: 3,
    why: '10 hours minus a 1-hour margin is 9 hours of travel. Half is 4.5 hours, so the turnaround is 12:30 PM.',
  },
  {
    ask: 'A group of beginners reaches a narrow, icy bridge. Which style should the leader use at this moment?',
    replies: ['Direct: give clear instructions', 'Delegate: let them decide', 'Coach: only explain afterward', 'Support: vote on how to cross'],
    right: 0,
    why: 'When skill is low and the risk is high, a leader gives clear, specific directions. Coaching and discussion can follow once everyone is safe.',
  },
  {
    ask: 'A hiker is shivering, stumbling and snapping at friends in cold rain. What is the best first step?',
    replies: ['Give a cold drink and move on', 'Get her out of the wet and wind, add dry layers and insulate her from the ground', 'Tell her to walk faster to warm up', 'Let her rest in her wet clothes'],
    right: 1,
    why: 'Early hypothermia is treated by stopping heat loss: shelter, dry layers, insulation, food and a warm sweet drink if she is alert.',
  },
  {
    ask: 'You phone 911 for an injured hiker. Which report is the most useful to a dispatcher?',
    replies: ['“Someone is hurt. Please hurry.”', '“We are lost somewhere in the woods.”', '“A hiker fell and is in pain. Send someone.”', '“Adult, broken lower leg, alert. Cedar Creek bridge, 2 miles up trail, 1 hour ago. Call me back.”'],
    right: 3,
    why: 'Rescuers need who, what, where and when, plus the patient’s condition and a callback number. Specific facts speed up the right response.',
  },
  {
    ask: 'The map’s contour interval is 40 feet. A route crosses 9 contour lines uphill and 3 downhill. What is the climb?',
    replies: ['480 feet', '120 feet', '360 feet', '840 feet'],
    right: 2,
    why: 'Count only the lines crossed uphill: 9 × 40 = 360 feet. Downhill lines do not cancel the climb your legs have already paid for.',
  },
  {
    ask: 'Using Naismith’s rule, how long does a 9-mile route with 2,000 feet of climb take a fit adult with no rests?',
    replies: ['4 hours', '3 hours', '5.5 hours', '4.5 hours'],
    right: 0,
    why: 'Distance: 9 ÷ 3 = 3 hours. Climb: 2,000 ÷ 2,000 = 1 hour. Together 4 hours, before rests and padding for a group.',
  },
  {
    ask: 'A cabin stands somewhere along a long road, and you cross woods on a compass bearing. Why aim to one side of the cabin on purpose?',
    replies: ['It makes the walk shorter', 'Compasses read slightly off', 'To avoid the cabin’s owner', 'So you know which way to turn along the road when you reach it'],
    right: 3,
    why: 'Aiming off turns a possible miss into a known direction: you will hit the road on a known side of the cabin and turn the right way.',
  },
  {
    ask: 'From where you stand, a tower is at a bearing of 130 degrees. What is the back bearing from the tower to you?',
    replies: ['50 degrees', '310 degrees', '230 degrees', '130 degrees'],
    right: 1,
    why: 'Back bearing = bearing ± 180°. Since 130 is under 180, add 180: 310°. Subtracting would give a negative number.',
  },
  {
    ask: 'You see lightning and the thunder follows 20 seconds later. About how far away is the strike, and what should a leader do?',
    replies: ['4 miles; it is already close enough to move off exposed ground', '20 miles; no action needed', '1 mile; wait for more thunder', '2 miles; wait 10 minutes and watch'],
    right: 0,
    why: 'Divide the seconds by 5: 20 ÷ 5 = 4 miles. That is close enough to be dangerous, so leave ridges and open ground and wait 30 minutes after the last thunder.',
  },
  {
    ask: 'In a SOAP note, where does “pulse 88, skin warm and dry, ankle swollen” belong?',
    replies: ['Subjective', 'Plan', 'Objective', 'Assessment'],
    right: 2,
    why: 'Objective holds what you see, feel and measure. What the patient says is Subjective, your guess is Assessment and your actions are Plan.',
  },
  {
    ask: 'A camp’s ratio is one adult per 6 youth, rounded up. Twenty youth are going. How many adults are needed?',
    replies: ['3 adults', '4 adults', '5 adults', '7 adults'],
    right: 1,
    why: '20 ÷ 6 = 3.33, rounded up to 4 adults. You cannot send a fraction of an adult, and rounding down would break the ratio.',
  },
  {
    ask: 'You are camped at 8,000 feet and boil water to make it safe. How long should the water boil at a rolling boil?',
    replies: ['3 minutes', '30 seconds', '10 seconds', '15 minutes'],
    right: 0,
    why: 'Above about 6,500 feet, boil for 3 minutes, since water boils at a lower temperature at altitude. At lower elevations, 1 minute.',
  },
  {
    ask: 'After a trip, a debrief starts with a mistake that nearly hurt someone. Which approach works best?',
    replies: ['Find who made the mistake and tell the director', 'Compare what was planned with what happened, find the cause in the system and name one change, owner and date', 'Skip it, since nobody was hurt', 'Write a long list of lessons'],
    right: 1,
    why: 'A no-blame debrief finds fixable causes and makes them happen. Blame teaches people to hide mistakes, and a long list without owners is forgotten.',
  },
  {
    ask: 'Your field test shows each leg takes 30 percent longer than your route table said. What is the best response?',
    replies: ['Ignore it, since it was one day', 'Walk faster next time', 'Scale the other legs by about 30 percent and recheck the turnaround time', 'Delete the table'],
    right: 2,
    why: 'Your own data beats a formula. Scale the table, add it up again and see if the day still fits, and shorten the route or start earlier if it does not.',
  },
];
