// How wheat is really farmed — what Roger the farmer teaches, and what he
// holds his hand to (The Farmer's Hand, 2026-12-12). Pure: words and rules
// only, no state, no three — it loads in plain node (scripts/bench/farming.node.mjs
// checks every line of it).
//
// The field's year is four jobs (state.js FARM_JOBS): till, sow, tend, reap.
// Each job has three RULES, and a rule is one true thing about farming: why it
// is so, how to tell, and what goes wrong. Roger teaches a rule in a LESSON —
// one new rule each time a job comes round, so a job's three are learned over
// three crops — and from then on he expects it kept.
//
// Before a job is begun the hand makes THE CALL: he is shown what is in front
// of him that day (a CASE of one of the rules he has been taught: the feel of
// the soil, the bite of a grain, the sky) and says what he will do. The signs
// differ from day to day, so the answer has to be read off them: the same rule
// says "plough" on one day and "leave it" on another.
//
//   rule: { id, job, name (the lesson's title), mistake (what Roger calls the fault: "I warned you about …"),
//           lesson: [his lines], fix: [his lines when the rule is broken: what is wrong, why, and that he
//           will put it right], cases: [ … ] }
//   case: { id, signs: [narrator's lines: what the hand finds], options: [ … ], right: [his lines when the
//           call is good], meh?: [his lines for a call that is wrong but does no harm] }
//   option: { say: the hand's words, ok: true            — the right call
//                                    rest: true          — …and the right call is to leave the field today
//                                    bad: true           — the rule broken: Roger puts it right and warns him
//                                                           once; the same rule broken again, he is turned off
//                                    (neither)           — wrong, but harmless: corrected, no warning }
//
// A line is kept within 118 letters (two rows of the speech box) and a reply
// within 64. Plain modern English; "plough" is spelled as the rest of the game
// spells it. Nothing here names a year, a century or a country, nor anything a
// farmer of the game's time could not know (he says "the goodness of the
// ground", not what it is made of). Every rule is true of wheat on a heavy
// soil worked by hand: what he teaches can be taken out of the game.

export const FARMING_JOBS = ['till', 'sow', 'tend', 'reap'];

export const RULES = [
  // ---------------------------------------------------------------- tilling
  {
    id: 'wet',
    job: 'till',
    name: 'Never plough wet ground',
    mistake: 'ploughing wet ground',
    lesson: [
      'First rule of the plough: never work wet ground. Before anything else, take up a handful of earth and squeeze it.',
      'If it breaks apart when you poke it, the ground is fit. If it holds like potter’s clay and shines, leave it be.',
      'A plough in wet clay smears it shut. It dries as hard as a hearthstone, and no root gets through it all year.',
      'A day lost waiting costs you a day. A field ploughed wet is lost till next year. So: feel the ground first.',
    ],
    fix: [
      'Stop! Feel that ground. Squeeze it. It’s wet where the plough runs, and you were about to smear it shut.',
      'Leave it. I’ll rake out what you’ve pressed before it dries like brick. Wet ground waits. Always.',
    ],
    cases: [
      {
        id: 'sodden',
        signs: ['It rained hard in the night, and water stands in the furrows.', 'You squeeze a handful of earth. It holds its shape and shines, and your thumb leaves a smear in it.'],
        options: [
          { say: 'Leave it. The ground is too wet to plough today.', ok: true, rest: true },
          { say: 'Plough anyway. The rain has stopped.', bad: true },
          { say: 'Plough it deep, to let the water down.', bad: true },
        ],
        right: ['Good. You felt it before you touched it. Leave it to the wind, and we’ll look again tomorrow.'],
      },
      {
        id: 'fit',
        signs: ['Two dry days and a steady wind. The furrows are empty.', 'You squeeze a handful of earth. It holds for a moment, then breaks apart at a poke of your finger.'],
        options: [
          { say: 'Plough. The ground is fit.', ok: true },
          { say: 'Leave it one more day, to be safe.' },
        ],
        right: ['It crumbles. That’s as fit as ground gets. Go on, then.'],
        meh: ['No. It crumbles: that’s fit. A dry day wasted is a day you don’t get back. Go and plough it.'],
      },
      {
        id: 'crust',
        signs: ['A drying wind since yesterday’s rain. The tops of the ridges are pale and dusty.', 'You dig down a hand’s depth with your fingers. Underneath, the earth is dark and cold, and sticks to your knuckles.'],
        options: [
          { say: 'Plough. The top is dry.', bad: true },
          { say: 'Leave it. It’s still wet where the plough will run.', ok: true, rest: true },
        ],
        right: ['You dug down. Good. Dry on top means nothing: the plough runs a hand deep. Tomorrow, maybe.'],
      },
    ],
  },
  {
    id: 'across',
    job: 'till',
    name: 'Along the ridge, never across',
    mistake: 'filling the furrows',
    lesson: [
      'See how the field lies in ridges, with a furrow between each two? That isn’t for looks. Those are the drains.',
      'Rain runs off the ridge into the furrow, and the furrow carries it off the field. Wheat can’t stand wet feet.',
      'So you plough along the ridge, always, and turn the earth up toward the crown: the top of it. That keeps it high.',
      'Plough across, or throw the earth down into the furrows, and the first wet month the wheat drowns where it stands.',
    ],
    fix: [
      'No, no. Along the ridge, and up to the crown! You were filling the furrows, and those are this field’s drains.',
      'I’ll open them again with a spade. Water has to have a road off this field, or nothing grows on it.',
    ],
    cases: [
      {
        id: 'slope',
        signs: ['The field falls away gently toward the far fence, and the old ridges run the same way, straight down the slope.'],
        options: [
          { say: 'Along the ridges, turning the earth up to the crown.', ok: true },
          { say: 'Across the ridges, to level the field off.', bad: true },
          { say: 'Along them, turning the earth down into the furrows.', bad: true },
        ],
        right: ['Along, and up to the crown. Keep the ridges high and the furrows open, and the field drains itself.'],
      },
      {
        id: 'slumped',
        signs: ['One ridge by the gate has slumped. Its furrow is half filled where the cart cut across at harvest.'],
        options: [
          { say: 'Plough along it and throw the earth up, to rebuild the crown.', ok: true },
          { say: 'Fill that furrow level. It will be easier to cross.', bad: true },
          { say: 'Leave that ridge flat and plough the rest.', bad: true },
        ],
        right: ['That’s it. Build the crown back up and the furrow opens itself. A flat ridge is a pond by midwinter.'],
      },
    ],
  },
  {
    id: 'deep',
    job: 'till',
    name: 'Turn the dark earth, and no deeper',
    mistake: 'ploughing up the dead clay',
    lesson: [
      'Look at the earth as it turns. The top of the ground is dark: that’s where the goodness is. A hand deep, about.',
      'Under it lies the yellow clay. Nothing lives in it. Wheat sown in it comes up thin and pale, if it comes at all.',
      'So keep the share shallow: turn the dark earth and no more. If yellow comes up, you’re too deep. Lift.',
      'Deeper is not better. A man who ploughs up the clay has buried his field under its own cellar.',
    ],
    fix: [
      'Lift, lift! That’s yellow clay you’re turning up. Dead ground. No seed will thank you for it.',
      'I’ll turn it back under. Dark earth on top, where the seed can find it. Shallow, from now on.',
    ],
    cases: [
      {
        id: 'yellow',
        signs: ['You turn over the first stretch of earth. It comes up dark on top, with a pale, sticky yellow beneath.'],
        options: [
          { say: 'Work shallower. It’s cutting too deep.', ok: true },
          { say: 'Keep on. Deeper ploughing is better ploughing.', bad: true },
          { say: 'Go deeper still, to break up the yellow clay.', bad: true },
        ],
        right: ['You saw the yellow. Good. Lift a little, and turn only what’s dark.'],
      },
      {
        id: 'dark',
        signs: ['You turn over the first stretch of earth. It is dark all the way through, and crumbles, with old roots in it.'],
        options: [
          { say: 'Good. Keep to this depth.', ok: true },
          { say: 'Go a hand deeper, to do a proper job.', bad: true },
        ],
        right: ['Dark all through. That’s the depth. Hold it there to the far fence.'],
      },
    ],
  },
  // ----------------------------------------------------------------- sowing
  {
    id: 'rate',
    job: 'sow',
    name: 'Sow even: a handful to two steps',
    mistake: 'sowing in heaps and bare patches',
    lesson: [
      'Wheat is sown by hand, broadcast. Walk straight, and cast one handful wide in front of you at every second step.',
      'The same handful, the same swing, the whole way down. The seed should fall like rain, not like spilled peas.',
      'Sow too thick and the plants crowd each other: thin straw, small ears, and the first wind lays them flat.',
      'Sow too thin and the weeds take the gaps. And every grain wasted is a grain nobody ate. Even and steady.',
    ],
    fix: [
      'Whoa. Look behind you. Heaps and bare patches. That isn’t sowing, that’s feeding the birds.',
      'I’ll rake it level. One handful, two steps, the same swing every time. Count it out loud if you have to.',
    ],
    cases: [
      {
        id: 'sound',
        signs: ['The seed basket is full of plump, hard grain, and the whole field is waiting for it.'],
        options: [
          { say: 'One handful every second step, cast wide and even.', ok: true },
          { say: 'Two handfuls a step. More seed, more wheat.', bad: true },
          { say: 'A pinch here and there, to make the seed last.', bad: true },
        ],
        right: ['One handful, two steps. Keep your eye on the far fence and your arm will do the rest.'],
      },
      {
        id: 'weak',
        signs: ['This sack got damp in the barn. Roger tried it: of ten grains kept in a wet cloth, only seven sprouted.'],
        options: [
          { say: 'Sow a little thicker than usual, to make up for the dead seed.', ok: true },
          { say: 'Sow the usual handful. A rule is a rule.' },
          { say: 'Sow twice as thick, to be safe.', bad: true },
        ],
        right: ['Now you’re thinking. Three in ten are dead, so give the ground a little more. A rule has a reason.'],
        meh: ['Think. Three grains in ten are dead. Sow the usual and a third of my field stays bare. A little thicker.'],
      },
    ],
  },
  {
    id: 'cover',
    job: 'sow',
    name: 'Seed is not sown till it is covered',
    mistake: 'leaving seed on top of the ground',
    lesson: [
      'Seed lying on top of the ground is not sown. It’s breakfast for every rook and pigeon for a mile around.',
      'So the harrow follows the seed, the same day: that frame set with pegs. It rakes the earth over the grain.',
      'A thumb’s depth of earth over it, no more. Covered, it keeps damp, it roots, and the birds can’t find it.',
      'Never sow more than you can cover before dark. Sown and not harrowed is seed thrown away.',
    ],
    fix: [
      'And who covers it? Look at the trees. Those rooks are counting your grains already.',
      'I’ll go over it with the harrow before they come down. Sown is not done. Sown and covered is done.',
    ],
    cases: [
      {
        id: 'rooks',
        signs: ['The seed is ready, but the day is short, and rooks are gathering in the trees along the lane.'],
        options: [
          { say: 'Sow the field, then harrow it all in before I leave.', ok: true },
          { say: 'Sow today, and harrow tomorrow when I’m fresh.', bad: true },
          { say: 'Sow it and leave it. The rain will wash the seed in.', bad: true },
        ],
        right: ['Sow it and cover it, the same day. Let the rooks go hungry.'],
      },
      {
        id: 'broken',
        signs: ['Two of the harrow’s pegs are broken. It will still cover the seed, but slowly.'],
        options: [
          { say: 'Use it as it is. Slow cover is better than no cover.', ok: true },
          { say: 'Sow now, and harrow when the pegs are mended.', bad: true },
          { say: 'Bury the seed deep with the hoe instead.', bad: true },
        ],
        right: ['Slow is still covered. I’ll mend the pegs tonight. And never bury it deep: a thumb’s depth is all it can climb.'],
      },
    ],
  },
  {
    id: 'seed',
    job: 'sow',
    name: 'Sow your best grain',
    mistake: 'sowing bad seed',
    lesson: [
      'What you sow is what you reap. So we sow the best grain we have, never the sweepings.',
      'Good seed is plump and hard. Bite one: it should crack. Smell the sack: it should smell of dry dust, nothing else.',
      'Tip a handful into a bucket of water. Sound grain sinks. The light, dead grains float. Skim them off.',
      'And look for weed seed in it. Sow weeds with your wheat and you’ve planted next summer’s work yourself.',
    ],
    fix: [
      'Smell that grain. Go on. Musty grain is dead grain, or sick, and sickness spreads through a whole crop.',
      'I’ll tip it out for the pigs and fill your basket from the good sack. Seed is not the place to save.',
    ],
    cases: [
      {
        id: 'musty',
        signs: ['Two sacks stand in the barn. The first is fuller, but it smells of must, and some of its grains are dark and soft.', 'The second is smaller. Its grain is plump and hard, and smells of dry dust.'],
        options: [
          { say: 'The second sack: sound, dry grain.', ok: true },
          { say: 'The first sack. There is more of it.', bad: true },
          { say: 'Mix the two, to stretch the good seed.', bad: true },
        ],
        right: ['The small sack. Less of it, and all of it alive. That’s the one.'],
      },
      {
        id: 'floats',
        signs: ['You tip a handful from each of two sacks into the water bucket.', 'From the first, a few grains float. From the second, nearly half of them do.'],
        options: [
          { say: 'The first sack. Its grain sinks: it is sound.', ok: true },
          { say: 'The second. Light grain will cast further.', bad: true },
          { say: 'Either one. Wet grain all looks the same.', bad: true },
        ],
        right: ['What sinks is alive. Skim off the floaters and sow the rest.'],
      },
    ],
  },
  // ---------------------------------------------------------------- weeding
  {
    id: 'root',
    job: 'tend',
    name: 'Know the weed, and take its root',
    mistake: 'leaving weeds rooted in the wheat',
    lesson: [
      'Now you learn to tell them apart. Wheat: narrow blades, straight up, a tuft from one spot. Those you leave.',
      'Dock: broad leaves, and a root like a carrot. Thistle: prickles. Charlock: rough leaves and yellow flowers.',
      'Cut a dock off at the ground and it laughs at you. It grows back from the root, twice as strong.',
      'So loosen it with the hoe and draw out the whole root. A weed isn’t dead until its root is lying in the sun.',
    ],
    fix: [
      'Look what you’ve left standing. A weed with its root in the ground is a weed still growing.',
      'I’ll dig them out, roots and all. Know the weed, take the whole root, or you’ve done nothing.',
    ],
    cases: [
      {
        id: 'dock',
        signs: ['Among the shoots stands a plant with broad, wavy leaves and a thick stalk veined with red.'],
        options: [
          { say: 'Dock. Loosen it and draw out the whole root.', ok: true },
          { say: 'Slice it off at the ground and move on.', bad: true },
          { say: 'It is wheat with wide leaves. Leave it.', bad: true },
        ],
        right: ['Dock, and you want the whole root. A piece left behind is a new dock by the next moon.'],
      },
      {
        id: 'charlock',
        signs: ['A patch of rough-leaved plants with small yellow flowers has come up thick along one furrow.'],
        options: [
          { say: 'Charlock. Hoe it out before it sets seed.', ok: true },
          { say: 'Leave it. Yellow flowers do the wheat no harm.', bad: true },
          { say: 'Young wheat. It will turn green later.', bad: true },
        ],
        right: ['Charlock. Out with it before those flowers turn to seed. It will choke a crop if you let it.'],
      },
    ],
  },
  {
    id: 'thistle',
    job: 'tend',
    name: 'Thistles: cut them in bud',
    mistake: 'cutting thistles at the wrong time',
    lesson: [
      'Thistles are different, and there’s a rhyme for them. Cut them in May, they grow in a day.',
      'Cut them in June, that is too soon. Cut them in July, then they will die.',
      'It means this. A young thistle keeps its strength in its root. Cut it early and it comes back three for one.',
      'Wait till it stands tall with its buds about to open. The root is spent by then. Cut it, and it dies.',
      'But never wait past that. Let it flower and the down flies. One year’s seeding is seven years’ weeding.',
    ],
    fix: [
      'Did you hear the rhyme or not? Too young, and every root sends up three more. Too late, and it seeds the field.',
      'I’ll deal with them myself, the slow way. Tall, and in bud: that is the day you cut a thistle. No other.',
    ],
    cases: [
      {
        id: 'young',
        signs: ['Thistles are showing in the wheat: low, flat rosettes of prickly leaves. No stalk yet, and no bud.'],
        options: [
          { say: 'Leave the thistles for now. Take the dock and the charlock.', ok: true },
          { say: 'Hoe the thistles off now, while they are small.', bad: true },
          { say: 'Too early to weed at all. Leave everything.' },
        ],
        right: ['Leave them till they stand up. Their turn comes. The dock and the charlock go today.'],
        meh: ['The thistles can wait. The dock can’t. Take everything else and leave me the thistles. Go on.'],
      },
      {
        id: 'bud',
        signs: ['The thistles stand as tall as the wheat now, and their purple buds are swollen, about to open.'],
        options: [
          { say: 'Cut them now, before they flower and seed.', ok: true },
          { say: 'Leave them. Cutting a thistle only makes it spread.', bad: true },
          { say: 'Wait until the down flies. Then they are surely spent.', bad: true },
        ],
        right: ['Today’s the day. In bud, with the root spent. Cut every one of them before a single flower opens.'],
      },
    ],
  },
  {
    id: 'damp',
    job: 'tend',
    name: 'The hoe only kills on a dry day',
    mistake: 'hoeing weeds in the wet',
    lesson: [
      'One more thing about the hoe. It only kills in dry weather.',
      'On a dry day you cut the weed, leave it lying, and the sun finishes it by evening.',
      'Hoe in the wet and all you’ve done is move it. It roots again where it falls, before you’re home.',
      'So on a wet day, pull them by hand and carry them off the field. Or wait for the sun.',
    ],
    fix: [
      'In the wet? Every weed you cut is rooting again where it lies. You’re planting them out for me.',
      'I’ll gather them up and carry them off. Wet ground: by hand, and off the field. Dry ground: the hoe.',
    ],
    cases: [
      {
        id: 'drizzle',
        signs: ['A soft rain has been falling since morning. The earth is dark with it, and the weeds stand fat and green.'],
        options: [
          { say: 'Pull the weeds by hand and carry them off the field.', ok: true },
          { say: 'Hoe them down and leave them lying, as usual.', bad: true },
          { say: 'Hoe them and tread them into the mud.', bad: true },
        ],
        right: ['By hand, and off the field. Slow work, but a weed in a basket can’t root.'],
      },
      {
        id: 'dry',
        signs: ['A hot sun and a dry wind. The earth is pale and crumbling along the tops of the ridges.'],
        options: [
          { say: 'Hoe the weeds off and leave them to wither in the sun.', ok: true },
          { say: 'Hoe them, then carry every one off the field.' },
          { say: 'Water the ridges first, to soften the ground.', bad: true },
        ],
        right: ['Cut them and leave them lying. On a day like this the sun does half your work.'],
        meh: ['No need, on a day like this. The sun will kill them where they lie. Save your back for the hoe.'],
      },
    ],
  },
  // ---------------------------------------------------------------- reaping
  {
    id: 'ripe',
    job: 'reap',
    name: 'The tooth decides, not the eye',
    mistake: 'misjudging the grain',
    lesson: [
      'The eye will fool you. Gold straw doesn’t mean ripe grain. Rub an ear out in your palm and bite a grain.',
      'If it bursts white and milky, it isn’t ready. Cut it now and it shrivels to nothing in the sheaf.',
      'If your thumbnail dents it but it won’t squash, firm like hard cheese, cut it. It finishes ripening in the sheaf.',
      'If it cracks like a pebble and the ears hang down, you’re late. Cut it that day, gently, or it sheds on the ground.',
    ],
    fix: [
      'Bite a grain. Go on, bite one. Does that feel like what you told me? The tooth decides, not the eye.',
      'I’ll save what I can of it. Milky: wait. Firm: cut. Hard and hanging: cut today. There is no fourth way.',
    ],
    cases: [
      {
        id: 'milky',
        signs: ['From the gate the field looks gold.', 'You rub out an ear and bite a grain. It bursts between your teeth, soft and milky white.'],
        options: [
          { say: 'Not ripe. Leave it standing a few days more.', ok: true, rest: true },
          { say: 'Reap it. The straw is gold, and that is ripe enough.', bad: true },
          { say: 'Reap half today, in case the weather turns.', bad: true },
        ],
        right: ['Milk. You bit it, and you believed your tooth over your eye. Leave it standing. We’ll bite another tomorrow.'],
      },
      {
        id: 'firm',
        signs: ['You rub out an ear and bite a grain. It is firm. Your thumbnail dents it, but it does not squash.'],
        options: [
          { say: 'It is ready. Reap it.', ok: true },
          { say: 'Wait until it is hard as a pebble, to be sure.' },
        ],
        right: ['Firm as cheese. That’s the day. It will finish in the sheaf.'],
        meh: ['No. Firm is ready. Wait for hard, and a storm lays it flat or it sheds on the ground. Cut it today.'],
      },
      {
        id: 'hard',
        signs: ['The ears hang over like hooks. You bite a grain and it cracks like a pebble.', 'A few grains already lie on the ground under the straw.'],
        options: [
          { say: 'Dead ripe. Reap it today, and handle it gently.', ok: true },
          { say: 'It will keep. Leave it for a better day.', bad: true },
          { say: 'Beat the ears as I go, to see how ripe they are.', bad: true },
        ],
        right: ['Late, but not lost. Cut it today and lay it down like eggs. Every knock is grain on the ground.'],
      },
    ],
  },
  {
    id: 'dew',
    job: 'reap',
    name: 'Cut dry, bind dry',
    mistake: 'cutting wheat wet',
    lesson: [
      'Wheat is cut dry and bound dry. Not in the rain, and not in the dew.',
      'A wet sheaf can’t dry in its middle. It heats, it goes gray with mold, and the grain sprouts in the ear.',
      'So you wait until the sun has the wet off. Run your hand up the ears: when they’re dry, they rustle.',
      'An hour lost sitting on the headland saves a rotten stack in winter. Dry to cut, dry to bind.',
    ],
    fix: [
      'Feel that ear. It’s wet. Bind it like that and it rots from the middle: heat, mold, sprouted grain.',
      'I’ll open what you’ve bound and stand it to the wind. Wait for the rustle. Dry to cut, dry to bind.',
    ],
    cases: [
      {
        id: 'beaded',
        signs: ['The wheat is ripe. But the ears are beaded with wet, and they bend without a sound under your hand.'],
        options: [
          { say: 'Wait on the headland until the ears rustle dry, then reap.', ok: true },
          { say: 'Start now. An early start is half the harvest.', bad: true },
          { say: 'Cut it wet, and spread the sheaves out to dry.', bad: true },
        ],
        right: ['Sit down, then. When they rustle, you cut. Not before.'],
      },
      {
        id: 'rustle',
        signs: ['The wheat is ripe. The sun is on it, and the ears rustle like dry leaves when you run your hand up them.'],
        options: [
          { say: 'Dry and ready. Reap it.', ok: true },
          { say: 'Wait until evening, when it is cooler.' },
        ],
        right: ['Hear that? That’s the sound of a field asking to be cut.'],
        meh: ['Cooler, and the dew coming down on it. No. It’s dry now, so you cut now.'],
      },
      {
        id: 'shower',
        signs: ['A shower has just blown over. The sun is out again, but water still runs off the ears onto your sleeve.'],
        options: [
          { say: 'Wait until sun and wind have dried the ears, then reap.', ok: true },
          { say: 'Reap now, before the next shower comes.', bad: true },
        ],
        right: ['Let the wind have it a while. Wheat that’s standing dries in no time. Wheat in a wet sheaf never does.'],
      },
    ],
  },
  {
    id: 'stook',
    job: 'reap',
    name: 'Stand the sheaves the same day',
    mistake: 'leaving sheaves to rot',
    lesson: [
      'Cut wheat left lying is wheat lost. The damp comes up from the ground, and the grain sprouts or rots.',
      'So we bind it in sheaves and stand them up the same day, in stooks: pairs leaned head to head, ears up.',
      'Butts apart, heads together, a row of them down the ridge. The wind blows through and the rain runs off.',
      'And never heap them. A heap of fresh sheaves heats like a dung pile. They dry standing. Then they’re carted.',
    ],
    fix: [
      'No. Lying or heaped, they rot: damp from below, or heat from inside. A week’s rain and it’s pig feed.',
      'I’ll come behind you and stand them myself, this once. Pairs, heads together, ears up, the same day.',
    ],
    cases: [
      {
        id: 'tonight',
        signs: ['Before you start, think it through to the end: how will the cut wheat be left tonight?'],
        options: [
          { say: 'Bound, and standing in stooks: pairs, ears up, along the ridge.', ok: true },
          { say: 'Lying flat in rows, to dry on the stubble.', bad: true },
          { say: 'In one big heap by the gate, ready for the cart.', bad: true },
        ],
        right: ['Standing, ears up, where the wind can get through them. Then it can rain if it wants to.'],
      },
      {
        id: 'clouds',
        signs: ['Clouds are building in the west. If rain comes, you may not finish the whole field today.'],
        options: [
          { say: 'Stook each ridge as I cut it. What is down is then safe.', ok: true },
          { say: 'Cut the whole field first, and stook it all at the end.', bad: true },
          { say: 'Cut it, and cover the sheaves with loose straw.', bad: true },
        ],
        right: ['Ridge by ridge. Then if the rain catches you, it catches standing stooks and standing wheat. Nothing lying.'],
      },
    ],
  },
];

export const ruleById = (id) => RULES.find((r) => r.id === id) ?? null;
export const rulesOf = (job) => RULES.filter((r) => r.job === job);
export const caseOf = (rule, id) => rule?.cases.find((c) => c.id === id) ?? null;
const isTaught = (taught, id) => !!taught && Object.hasOwn(taught, id) && !!taught[id];

// The lesson Roger owes before `job` is begun: the first of the job's rules not
// yet taught — but only one new rule each time the job comes round, so a hand
// who has brought in `crops` harvests has been taught at most crops + 1 of them.
export function lessonDue(job, taught, crops = 0) {
  const rules = rulesOf(job);
  const known = rules.filter((r) => isTaught(taught, r.id)).length;
  if (known >= rules.length || known > crops) return null;
  return rules.find((r) => !isTaught(taught, r.id)) ?? null;
}

// a small steady hash of a string: the same day gives the same case on every load
function hash(text) {
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return (h >>> 0) / 4294967296;
}

// The call for `job` on `date` ('YYYY-MM-DD'): which rule, and which case of it.
//   taught   { rule id: day taught } — only a rule he has been taught is ever asked of him
//   crops    harvests brought in (it turns the dice from crop to crop)
//   rested   the field was left yesterday on a call of his (so today's is not another "leave it")
// A rule taught TODAY is the one asked (the lesson, then "now show me"). Null: nothing taught for this job.
export function drawCall(job, { taught = {}, date = '', crops = 0, rested = false } = {}) {
  const known = rulesOf(job).filter((r) => isTaught(taught, r.id));
  if (!known.length) return null;
  const fresh = known.filter((r) => taught[r.id] === date);
  const pool = [];
  for (const rule of fresh.length ? fresh : known) {
    for (const kase of rule.cases) {
      if (rested && kase.options.some((o) => o.ok && o.rest)) continue;
      pool.push({ rule, kase });
    }
  }
  if (!pool.length) return null;
  return pool[Math.floor(hash(`${date}|${job}|${crops}`) * pool.length) % pool.length];
}

// What an answer comes to: 'right' | 'meh' (wrong, harmless) | 'bad' (the rule broken) — and whether the
// field is left alone today (`rest`: the right call was to leave it, whatever he answered).
export function judgeCall(rule, kase, pick) {
  const o = kase?.options[pick];
  if (!rule || !o) return null;
  const rest = kase.options.some((x) => x.ok && x.rest);
  return { result: o.ok ? 'right' : o.bad ? 'bad' : 'meh', rest };
}

// what each job is called in his mouth
export const JOB_WORDS = {
  till: { name: 'ploughing', doing: 'ploughing', the: 'the ploughing' },
  sow: { name: 'sowing', doing: 'sowing', the: 'the sowing' },
  tend: { name: 'weeding', doing: 'weeding', the: 'the weeding' },
  reap: { name: 'reaping', doing: 'reaping', the: 'the harvest' },
};
