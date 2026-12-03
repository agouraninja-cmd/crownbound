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
];
