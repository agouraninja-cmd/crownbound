import { CONFIG } from '../state/config.js';

// What the householders say (src/folk/households.js says who they are): one
// entry a villager, by their house's id. householdTalk.js turns an entry into
// the speech box's scripts; this file is only the words, so that all of them
// can be read — and checked — in one place (it loads in plain node).
//
// Their speech is plain "you", as the other folk's is, and plain modern
// English — no thee, thou or old words (2026-12-02, the owner: "cut the old
// english vocabulary turn it to modern, its too confusing"; the narrator's
// toasts in householdTalk.js too). A craft word a reader may not know (a
// quern, a skep, the pinfold…) is said with what it is the first time it comes. Nothing here may name a year, a century or a
// country, nor anything they could not have. A line is kept to about 118
// letters — two rows of the speech box — whatever his name ({you}: his name,
// or "neighbor"; {You}: the same with a capital).
//
//   place   where they are to be found, as the well-wife would send him there
//   first   their first words to a stranger (the box calls them by their trade until they have named themselves)
//   reply   what he says back — it tells them who he is, and asks who they are
//   self    who they are — said once they are named
//   hello   a friend greeted: at their work · at their ease
//   work    what they are about, by the station they are found at (households.js `stations`, in order)
//   ease    …and at their ease by the door
//   ask     the one question that is theirs alone (ANSWERS, below, is what they say to it)
//   news    the village's news as they tell it: one a day
//   bye     their word after him as he goes
//   abed    their answer to a knock, through a shut door

export const WORDS = {
  reeve: {
    place: 'the reeve, in the long white house on the knoll',
    first: 'So you’re the one in the old hovel. I’d have come to you by the end of the week — I come to everyone.',
    reply: 'You come to everyone? Then you’d be the reeve.',
    self: ['Gilbert. Reeve of this village — the lord’s foreman. I see his work done, and the village’s with it.', 'Keep your fences, pay what’s owed, and you’ll find me easy company, {you}. Most do.'],
    hello: ['{You}. Good — a man who shows his face. Half my work is finding the ones who don’t.', 'Evening, {you}. The day’s accounted for. Stand easy.'],
    work: [
      'Tally sticks. Every man’s days owed on the lord’s land, a notch a day. The sticks never forget; men do.',
      'Measuring grain by the bushel, leveled off at the top. What’s owed is measured with this, and nothing else.',
      'Checking the pen. That pony is the lord’s, not mine — so she’s fed before I am.',
      'Forking hay off the stack. I ask no man to fork what I won’t fork myself.',
    ],
    ease: 'Cutting fresh tally sticks. A reeve’s rest: the same notches, on a softer seat.',
    ask: 'What does a reeve look for in a man?',
    news: [
      'My brother has asked the widow at the flax garth to marry him — twice. I told him: a woman who says no twice means it.',
      'The hayward shut my own cow in the pinfold, the pen for strays. I paid the penny. A reeve can’t stand above the pen.',
      'The lord’s steward comes each fall, at Michaelmas, for the accounts. I sleep badly until he’s gone.',
    ],
    bye: 'Good day to you. Keep your fences.',
    abed: 'The reeve keeps no hours after dark. Come by day.',
  },

  alewife: {
    place: 'the alewife, up on the knoll — look for the bush on a pole',
    first: 'A new face at my door! I wondered when the hovel’s new man would find it. They all do.',
    reply: 'I followed the bush on the pole. Whose door have I found?',
    self: ['Alice. I brew for the village — when the bush hangs on that pole, the ale is ready.', 'You’re welcome any day, {you}. A village is only folk who know each other’s names.'],
    hello: ['{You}! Mind the vat — it’s hotter than it looks.', 'Evening, {you}. The brew is sleeping. Talk low.'],
    work: [
      'Stirring the mash. Malt, hot water and patience. Leave it lumpy and the ale comes thin.',
      'Wiping the jugs. Folk forgive weak ale sooner than a dirty cup.',
      'Sweeping my step. When the bush goes up the whole village comes, and they all look down first.',
    ],
    ease: 'Resting. The brew works on without me — that’s the best thing about ale.',
    ask: 'Is there ale for me?',
    news: [
      'Roger the farmer has a jug of mine on his bench in the evening, and says one thing an hour. Always worth the hour.',
      'When the new house has its hearth, young Tom marries the goose-wife’s Cecily. I’m brewing for it already.',
      'The ale-taster comes around unannounced to test it. Mine has never failed him. Ask anyone but the potter.',
    ],
    bye: 'Come back thirsty!',
    abed: 'The bush is up, but the alewife is in bed! Tomorrow, neighbor.',
  },

  potter: {
    place: 'the potter, out along the road past the knoll — follow the kiln smoke',
    first: 'Watch your feet — broken pots. …A new face. Come to buy, or come to look? Looking is free.',
    reply: 'To look, today. I’ve taken the hovel by the green.',
    self: ['Osbert. I’m the potter. Every crock and jug in this village is mine — the cracked ones too.', 'Come by when you like, {you}. Only touch nothing that’s wet.'],
    hello: ['{You}. Don’t lean on anything — half of it’s wet.', '{You}. The kiln is banked; I can hear myself think.'],
    work: [
      'Feeding the kiln. A day and a night she burns, and I’m out to her twice before dawn. Open her early: shards.',
      'Setting the pots to dry. Fire a wet pot and it bursts — and takes its neighbors with it.',
      'Digging clay. The good seam is a spade down. Everything a man wants is a spade deeper than he’d like.',
      'Looking over the last firing. Rap one with your knuckle: a true pot sings, a cracked one clacks.',
    ],
    ease: 'Letting my back straighten. The wheel bends a man like a pot-hook.',
    ask: 'What becomes of the pots that crack?',
    news: [
      'The carter takes my pots to market packed in straw. He’s broken two in ten years, and talks of both.',
      'The alewife says my jugs sweat. Her ale would sweat through stone.',
      'The clay here digs gray and fires red. At Hollin Cross they call it our ware. I call it Tuesday’s digging.',
    ],
    bye: 'Watch the broken pots on your way out.',
    abed: 'I’m in bed. Unless the kiln has cracked, it can wait till morning.',
  },

  wright: {
    place: 'the wright, among the birches — you will hear his axe',
    first: 'A moment — let me finish the stroke. …There. Now. What do you need made?',
    reply: 'Nothing yet. I’m new here — I took the hovel by the green.',
    self: ['Adam. I’m the wright — a carpenter and wheelmaker. If it’s oak, and it stands or rolls, I likely made it.', 'Come and watch any day, {you}. Folk say I’m no talker, but I’ll answer what I’m asked.'],
    hello: ['{You}. Stand upwind of the chips.', 'Evening, {you}. The axe can stay in the beam till morning. Ask me anything but to lift.'],
    work: [
      'Hewing a beam square. Follow the line and take off what isn’t beam. It’s all in not hurrying the last inch.',
      'Fitting felloes — rim pieces — to a wheel. Two more and she’s round. A wheel nearly round is a cart that nearly goes.',
      'Splitting pegs. Oak, split along the grain, never sawn — a split peg holds when the house is older than its builder.',
      'Turning the drying planks — around the cat. Green oak warps: stack it, wait a year, see what it becomes.',
    ],
    ease: 'Marking a rod for tomorrow. Measure at night, cut by day: you measure better with no axe in your hand.',
    ask: 'How do you know where to cut?',
    news: [
      'The new house’s frame is mine, every joint. The lad daubs the walls himself, and badly. I say nothing; he should.',
      'The ploughman’s beam cracked at the spring ploughing. I’ve a new one drying out. He asks about it daily.',
      'The reeve wants his barn doors rehung before harvest. The reeve wants many things before harvest.',
    ],
    bye: 'Take care. Watch the wood chips.',
    abed: 'It’s dark, and I’ve an edge to keep tomorrow. Come by day.',
  },

  turfhut: {
    place: 'the old cottar in the turf hut, just across my lane',
    first: 'Eh? Who’s that? …Not one of ours. Wait — the hovel. You’re the one who lit the old fire again.',
    reply: 'I am. You’ve lived here a long while, I think?',
    self: ['Godwin. I was born in this hut, and so was my father. It’s turf, and it’s dry, and it’s mine.', 'You’ll want something, being young. Come and tell me what, {you}. I’ve time. It’s all I’ve got.'],
    hello: ['Eh? Oh — {you}. Come closer, my ears are older than the rest of me.', '{You}. Still light enough to see you by. Just.'],
    work: [
      'Hoeing. The same patch these fifty years. The weeds know me by name.',
      'Seeing to the goat. She’s all the family I’ve got left, and the worst-tempered of the lot.',
      'Drawing water. The goodwife lets me use her well. I knew her mother. I knew her mother’s mother.',
    ],
    ease: 'Standing. At my age it is work enough.',
    ask: 'What do you see when you look at me?',
    news: [
      'The turf of this hut has been cut fresh a dozen times. The smoke finds the same way out through it.',
      'The herb-wife and I are the last who remember the oak lane before its oaks were worth the name.',
      'The young ones run everywhere. I walk to the well and back, and see more than they do.',
    ],
    bye: 'Go on, lad. I’ll be here. I’m always here.',
    abed: 'Eh? Who’s there? …I’m in bed, lad. So should you be.',
  },

  wellhouse: {
    place: 'the goodwife by the well, in the stone house',
    first: 'Ah, here he is at last. I’ve heard about you at this well since the day you came.',
    reply: 'All of it good, I hope. And who is it I’m speaking with?',
    self: ['Edith. The well is mine, and was my mother’s. The whole village fills its pails here.', 'So I hear everything, {you}. Come and ask me who’s who, any day.'],
    hello: ['{You}! Come for water, or for news? I’ve both.', 'Evening, {you}. The well is quiet. So am I, nearly.'],
    work: [
      'Drawing water. Forty pulls before breakfast. Every pail in the village fills here, so I hear it all.',
      'Filling the trough. Every animal led past drinks here — the carter’s pony most of all.',
      'Pulling leeks for the pot. A well, a leek bed and a sound roof: I’ve wanted nothing else since I was a girl.',
      'Sweeping. The whole village tramps mud to my well and leaves half of it at my door.',
    ],
    ease: 'Spinning. The hands can work while the tongue rests — or the other way around.',
    ask: 'Who should I know in this village?',
    news: [
      'The old cottar comes across the lane for water and stays for the talk. I let him think it’s the water.',
      'The goose-wife’s girl is marrying young Tom. She fills her pail here and blushes if you so much as say “daub”.',
      'This well has never failed, not in the dry year. My mother said the same, and hers before her.',
    ],
    bye: 'Take care — and tell me what you hear!',
    abed: 'The well is open; I am not. Good night to you.',
  },

  newhouse: {
    place: 'the young builder, at the new house by the birches',
    first: 'You took the old hovel! So mine isn’t the only house being made a home. Good. It was lonely work.',
    reply: 'You’re building this yourself?',
    self: ['Tom. The ploughman’s son. Mine, every peg — or it will be, when the daub on the walls is done and the hearth laid.', 'Come and see her grow, {you}. Someone should, besides me.'],
    hello: ['{You}! Come to see how she’s coming along? Mind the daub pit.', 'Evening, {you}. I’ve stopped. My arms have, anyway.'],
    work: [
      'Mixing daub. Clay, straw, dung and water. You turn it with a spade, and then you tread it. Nobody tells you.',
      'Daubing. Press it into the woven sticks and smooth it before it dries. The wright only watches. I know that look.',
      'Trimming the spare rails. What the frame didn’t want will fence the garden. Nothing here is bought twice.',
      'Gathering straw for the daub. It holds the clay together. Without it the wall cracks by winter.',
    ],
    ease: 'Only looking at it. A year ago this was nettles. Some days I come out just to look.',
    ask: 'When will your house be finished?',
    news: [
      'Cecily and I marry when the hearth is laid. Her mother counts the days louder than we do.',
      'My father says a house built slow stands long. He says it mostly when I ask him for help.',
      'The straw on my roof came off Roger the farmer’s own rick, and he wouldn’t take a coin for it. I owe him ale.',
    ],
    bye: 'Come and see her when the hearth is in!',
    abed: 'Tomorrow! I’ve daub in my hair and no strength left.',
  },

  goosewife: {
    place: 'the goose-wife, down the oak lane — by the pond',
    first: 'Stand still and let the gander look at you. …There, he’s decided. You may come in at the gate.',
    reply: 'I’m honored. I’m the new man at the hovel — and you are?',
    self: ['Maud. The geese are mine. So is the pond, the mud, and a daughter of marrying age.', 'You’ve passed the gander, {you}. That is more than the hayward has.'],
    hello: ['{You}. Walk slow — the gander is watching you.', 'Evening, {you}. They won’t come in off the pond till dark. I’ve counted twice.'],
    work: [
      'Feeding the geese. They’d sooner bite the hand, but they know whose hand it is.',
      'Turning the washing on the hedge. Sun and thorn do the work; I only move it about.',
      'Feeding the one on the nest. She sits on her eggs, and has opinions about everyone who comes by.',
      'Hoeing the leeks. The geese would weed them for me, and eat the leeks for wages.',
    ],
    ease: 'Spinning, and watching the pond. A goose-wife never quite sits down.',
    ask: 'Do the rats trouble your geese?',
    news: [
      'My Cecily marries Tom when his hearth is laid. I’ve a goose fattening for it that doesn’t know yet.',
      'The hayward shut two of my geese in his pen for straying in the lord’s wheat. A penny each! They ate less.',
      'My goose quills go to the clerk for his pens. He pays fair, and counts the quills twice.',
    ],
    bye: 'Walk slow past the gander.',
    abed: 'Hush — you’ll set the geese off! Come by day.',
  },

  oxhouse: {
    place: 'the ploughman, in the long house down the oak lane',
    first: 'Whoa — not you. The ox. …You’ve hands that have worked, I see. The newcomer?',
    reply: 'The same. Those are fine beasts. Yours?',
    self: ['Stephen. I plough the lord’s land, and my own after. The oxen live under my roof and eat better than I do.', 'You’ve the look of a man who’d work, {you}. Good. This village has talkers enough.'],
    hello: ['{You}. Mind the oxen’s feet; they won’t mind yours.', 'Evening, {you}. The beasts are fed. Now it’s my turn.'],
    work: [
      'Feeding the oxen. Feed them before yourself and they’ll pull till dark. The other way around, they won’t.',
      'Mending the plough. The share — its blade — needs setting before every season. A dull share ploughs the ploughman.',
      'Splitting wood for winter. The barn end stays warm from the beasts; the house end needs a fire.',
      'Forking hay for the barn. Come winter this haystack is all that stands between two oxen and their ribs.',
    ],
    ease: 'Leaning. My oxen rest standing up; I’ve learned it off them.',
    ask: 'How do you plough a straight furrow?',
    news: [
      'Tom is my boy. He’s raising his house by the birches, slow as an ox and as sure. I don’t tell him I’m proud.',
      'The wright is drying out a new plough beam for me. A year, he says. The oak doesn’t care that I’m waiting.',
      'My oxen are Bran and Broad — the black and the red. Bran leads. Broad thinks he does.',
    ],
    bye: 'Go on, then. Work won’t do itself.',
    abed: 'The oxen are asleep and so am I. Morning, neighbor.',
  },

  cruckhouse: {
    place: 'the goodwife of the orchard, down the oak lane',
    first: 'Mind your head — they drop without asking. Are you lost, or are you my new neighbor?',
    reply: 'Your new neighbor, from the hovel. Are these all your trees?',
    self: ['Joan. My grandfather planted these trees; I pick up after them.', 'Come by in the morning, {you} — the whole lane smells of apples then.'],
    hello: ['{You}! Mind your head — they fall when they’ve a mind to.', 'Evening, {you}. The trees are quiet. Listen — you can hear them drop.'],
    work: [
      'Picking up windfalls before the pig does. She’s faster, but I’m up earlier.',
      'Seeing what’s ripe. A plum comes away in your hand when it’s ready. If you have to pull, it isn’t.',
      'Sweeping the leaves off my step. Under an orchard you sweep twice a day, or not at all.',
      'Sorting the baskets. Bruised ones for the pig, sound ones for the loft, the best for whoever asks kindly.',
    ],
    ease: 'Spinning in sight of my own trees. My grandfather planted them; I only watch them drop.',
    ask: 'How long before a tree bears?',
    news: [
      'That pig under my trees is the swineherd’s, strayed again. He says it fattens on my windfalls. So it’s half mine.',
      'The two great timbers of this house were one oak, split down the middle. You won’t find one like it now.',
      'The beekeeper’s bees work my blossom every spring. I get apples, he gets honey, and nobody pays a penny.',
    ],
    bye: 'Mind your head under the trees!',
    abed: 'In bed, neighbor. The apples will wait, and so must you.',
  },

  dairy: {
    place: 'the dairymaid, at the white dairy down the oak lane',
    first: 'A stranger in my yard, and you didn’t startle the cow? You’ve a quiet step. The hovel’s new man?',
    reply: 'I am. And you keep the dairy?',
    self: ['Margery. I keep the dairy — the butter, and the cheeses under the eave.', 'You’ve quiet feet, {you}. She likes that. So do I.'],
    hello: ['{You}. Wipe your feet — no, you’re outside. Wipe them anyway.', 'Evening, {you}. The milk is set, and so am I.'],
    work: [
      'Churning. It comes when it comes — an hour, some days. Stop to rest and you start again from nothing.',
      'Turning the cheeses. Every day, or they sweat on one side and spoil. Cheese is mostly remembering.',
      'Seeing to the cow. She gives her milk to a quiet hand. Shout at her and you’ll churn water.',
      'Limewashing the walls. A dairy must be white and clean. Sour walls make sour butter.',
      'Turning the cheese-cloths on the hedge. Boiled and sun-dried, or the next cheese tastes of the last.',
    ],
    ease: 'Spinning a little. Up at first light with the cow — by evening my arms are butter themselves.',
    ask: 'Where do you get the strength for it?',
    news: [
      'The reeve takes the lord’s cheeses at Lammas, in August. He picks the best, and thinks I’ve hidden none better.',
      'The baker bakes and I churn. Her bread and my butter have been married longer than most folk here.',
      'The red cow is Rose. She kicked the hayward once. I gave her extra hay.',
    ],
    bye: 'Quietly as you go — for the cow.',
    abed: 'I milk at first light. Whatever it is, tell me then.',
  },

  cottar: {
    place: 'the cottar, at the cob house down the oak lane',
    first: 'Good day to you. You’ve taken the hovel, haven’t you? It stood empty a long while. I’m glad of the smoke.',
    reply: 'Thank you. I don’t yet know anyone’s name here.',
    self: ['Emma. I have this cottage and its garden, and three days a week on the lord’s land pays for them.', 'Folk here are kinder than they look, {you}. Give them time.'],
    hello: ['{You}. Mind the leeks — they’re the rent.', 'Evening, {you}. The day’s done, near enough.'],
    work: [
      'Hoeing the leeks. Four acres of nothing and a garden of something — the garden is what feeds us.',
      'Feeding the hens. I know which one isn’t laying. She knows I know.',
      'Looking over the onions. Hung dry under the eaves they keep till spring. One soft one spoils the rope.',
    ],
    ease: 'Spinning wool for the flax-wife. Her own hands are full of flax; she pays by the skein of yarn — and fairly.',
    ask: 'Is it a hard living?',
    news: [
      'Three days a week I work the lord’s land for this cottage. The other four I work for the pot.',
      'The widow at the flax garth buys my wool yarn, and pays on the day. There aren’t many who do.',
      'My walls are cob — mud and straw, trodden. Warm in winter, cool in summer, and gone if the thatch fails.',
    ],
    bye: 'God bless you, neighbor.',
    abed: 'We’re in bed. Come by in the daytime, and welcome.',
  },

  beekeeper: {
    place: 'the beekeeper, east of the green — mind the straw hives',
    first: 'Slowly, friend. They don’t know you yet. …Stand a moment. Let them take your measure.',
    reply: 'I’ll stand. I’m from the hovel by the green. And you keep these?',
    self: ['Simon. I keep the bees — or they keep me; we’ve never settled which.', 'They’ve had a look at you now, {you}. They’ll know you next time.'],
    hello: ['{You}. Walk gently. They know a hurried man.', 'Evening, {you}. They’re all home. Hear that hum? That is content.'],
    work: [
      'Watching the skeps — the straw hives. You don’t tend bees; you watch, and keep out of their way. They do the rest.',
      'Weeding the bee plot. Marigold, borage, hyssop: plant what they love, and they don’t stray far.',
      'Looking over the spare skeps. A swarm comes when it likes; best to have a house ready for it.',
    ],
    ease: 'Plaiting a skep. Straw rope, coiled and stitched — a hive is a basket that a swarm agrees to live in.',
    ask: 'How much honey does a hive make?',
    news: [
      'When a keeper dies you must tell the bees, or they leave. I told mine about my wife. They stayed.',
      'My bees fly the orchard at blossom-time. The goodwife there thinks the apples are her doing.',
      'The wax goes to Whitwold Abbey for candles. The honey goes to whoever’s coughing — the herb-wife sends them.',
    ],
    bye: 'Go gently.',
    abed: 'Softly. The bees are asleep. So was I.',
  },

  shepherd: {
    place: 'the shepherd, east of the green, by the sheepfold',
    first: 'You’re the one with the fire by the old hovel. I’ve watched it at night. Some nights it’s low.',
    reply: 'Some nights it is. Who is it that’s watching?',
    self: ['Hob. Shepherd. These are mine, and the dog’s — he’d say mostly the dog’s.', 'A man who keeps a fire in is worth a nod, {you}. I’ll look for yours at night.'],
    hello: ['{You}. Stand still a moment — you’ll set them running.', '{You}. Evening. The pen is shut; all counted.'],
    work: [
      'Counting them — yan, tan, tethera, the old way. Count at dawn and dusk, or one morning you count a wolf’s leavings.',
      'Forking hay into the pen. Grass is thin this side of the wood; they need filling before the frost.',
      'Sorting fleece. The long wool goes to the spinners; the rest stuffs a saddle. Nothing off a sheep is waste.',
      'Seeing to the dog. He is half my flock’s wits. The other half is mine, and that’s a worry.',
    ],
    ease: 'Leaning on my crook and watching the sky. A shepherd’s whole trade is looking up.',
    ask: 'What will the weather do?',
    news: [
      'Coldbrook men run their sheep on the moor and call ours hedge-sheep. Ours are fatter.',
      'A ewe of mine got into the cottar’s leeks. The hayward had her in his pen before I’d even missed her.',
      'The wool goes to Saltmouth and over the sea. Someone far off is warm on my ewes, and has never heard of me.',
    ],
    bye: 'Fair weather to you.',
    abed: 'If it’s not a wolf, it can wait till morning.',
  },

  carter: {
    place: 'the carter, east of the green — where the cart stands tipped',
    first: 'Now there’s a face I’ve not passed on any road. The hovel’s new man! I heard of you at Hollin Cross.',
    reply: 'At Hollin Cross? Who’s been carrying tales?',
    self: ['Jordan. I’m the carter. What this village makes, I take out; what it lacks, I bring home.', 'Anything you want to know about the roads, {you}, ask. I’ve been down all of them twice.'],
    hello: ['{You}! You’re in the road — no, I’m joking. Nobody is in my road today.', 'Evening, {you}. Pony’s fed, cart’s greased. I’m free.'],
    work: [
      'Feeding the pony. She pulls on oats and opinions, and she’s never short of either.',
      'Knocking the linchpin home, and grease on the axle after. A dry axle screams, then it burns, then you walk.',
      'Knocking a spoke home. The wright built the wheel; the road shakes it loose; I knock it back. That’s carting.',
    ],
    ease: 'Standing still. A carter’s holiday.',
    ask: 'Where do the roads go?',
    news: [
      'I carry the potter’s pots, the dairy’s cheeses and the collier’s charcoal. None will ride beside the others.',
      'Hollin Cross has a market cross as high as a house. I’ve passed it a hundred times and never read it.',
      'The west road is bad past the ford. Whoever keeps the Marches doesn’t keep the road.',
    ],
    bye: 'Good road to you!',
    abed: 'On the road at dawn — let a carter sleep!',
  },

  widow: {
    place: 'the old herb-wife, in the leaning house east of the green',
    first: 'Who’s there? Closer — my eyes are old. …No, I never brought you into the world. A stranger, then.',
    reply: 'A stranger till now. I’ve taken the hovel by the green.',
    self: ['Sibyl. I grow the herbs, and I’ve doctored this village since before you had teeth.', 'You look healthy enough, {you}. Stay that way. Come to me before you’re ill, not after.'],
    hello: ['Who’s that? {You}. Come where I can see you. Closer. There.', '{You}. Out in the evening damp? It gets in the chest.'],
    work: [
      'Cutting thyme and hyssop. Best picked once the dew is off, while the strength is still in the leaf.',
      'Hanging bunches to dry. In the smoke under the eaves they’ll keep a year, if the mice are kind.',
      'Sorting what’s dry. Comfrey for a break, yarrow for a cut — and for most ills, a night’s sleep.',
      'Turning my washing on the hedge. Two cloths. At my age that is a full hedge.',
    ],
    ease: 'Spinning. My eyes are going, but the fingers remember.',
    ask: 'Do you have a remedy for me?',
    news: [
      'I brought half this village into the world, the reeve among them. He was a loud baby. It has lasted.',
      'The old cottar and I are the last of the old ones. He says he’ll outlive me. He’s said it thirty years.',
      'They call my house crooked. It was straight when I was; we have only kept each other company.',
    ],
    bye: 'Sleep well tonight. I’ll know if you don’t.',
    abed: 'Is someone dying? No? Then come when it’s light.',
  },

  ovenwife: {
    place: 'the baker, east of the green — follow your nose',
    first: 'So you’re the one! Any loaf you’ve had off the peddler’s cart was mine. Did nobody tell you?',
    reply: 'Nobody did. Then I know who to thank.',
    self: ['Lettice. I bake for the village — and for the peddler’s basket.', 'Now you know whose loaf it is, {you}. Come and tell me if one is ever short.'],
    hello: ['{You}! Mind the oven’s mouth — it bites.', '{You}. The oven is cooling, and so am I.'],
    work: [
      'Drawing the batch. You know it by the knock: rap the bottom of a loaf, and done bread sounds hollow.',
      'Setting the loaves to cool. Cut one hot and it’s paste. Bread wants its patience, like everything.',
      'Grinding a little at my quern, a hand mill. Don’t tell the miller — by rights every grain goes through his stones.',
    ],
    ease: 'Done for the day at last. I’ve been up since before the birds, firing the oven.',
    ask: 'Is it your bread the peddler sells?',
    news: [
      'The dairymaid’s butter on my bread — there is the best thing in this village, and I’ll fight the alewife over it.',
      'Half the village brings its dough to my oven on Saturdays. I know every household by its loaves.',
      'Bake short weight and the reeve fines you. I have never been fined. I have been tempted.',
    ],
    bye: 'Don’t go hungry!',
    abed: 'I’m up before the birds to fire the oven. Good night!',
  },

  swineherd: {
    place: 'the swineherd, under the oak east of the green',
    first: 'They won’t hurt you. Mostly. …You don’t hold your nose. Most do, the first time.',
    reply: 'I’ve smelled worse. I’m new — from the hovel by the green.',
    self: ['Edric. The pigs are mine — mine, the lord’s and half the village’s, by the time it’s all counted.', 'Come by when you like, {you}. Upwind, if you’re wise.'],
    hello: ['{You}. Don’t mind the smell. I don’t.', 'Evening, {you}. They’re bedded down. The quietest they’ll be till morning.'],
    work: [
      'Slopping the pigs. Whey, parings, brewer’s grains — a pig turns what nobody wants into what everybody does.',
      'Acorns for the old sow. Come fall I drive them all into the Brackenwood to root for more — a penny a pig.',
      'Hoeing the leeks. Let one pig into a garden and you’ve a ploughed field by noon.',
      'Turning the muck heap. A pig is a clean beast, given the choice. Mostly he isn’t given it.',
    ],
    ease: 'Leaning on my stick, as I do all day in the wood. Pigs mind themselves, mostly.',
    ask: 'Could you fight off a boar?',
    news: [
      'A young sow of mine is under the orchard trees again. The goodwife says she’s half hers now. The pig agrees.',
      'At Martinmas, in November, we kill and salt. Till then I know every one by name — a mistake I make each year.',
      'One of my wall panels fell out in the spring. I look at it every day. That’s as far as I have got.',
    ],
    bye: 'Mind where you step.',
    abed: 'In bed. And don’t wake the pigs — they’ll want feeding.',
  },

  hayward: {
    place: 'the hayward, by the field lane — at the pinfold, the pen for strays',
    first: 'Stand a moment. I like to know who walks my boundaries. …No beast with you? Then you’re welcome.',
    reply: 'No beast. Only the new man from the hovel.',
    self: ['Piers. Hayward — I guard the fields: hedges, fences, the pinfold for strays, and the grain till it’s cut.', 'Keep your feet on the path and out of the wheat, {you}, and we’ll never quarrel.'],
    hello: ['{You}. Keep to the path, and we’ll stay friends.', 'Evening, {you}. Nothing has strayed today. It makes me uneasy.'],
    work: [
      'Minding the pinfold, the pen for strays. That cow got into the wheat. Her owner pays a penny, or she eats my hay.',
      'Walking the boundaries. The hedges, the fences and whatever gets through them are mine to answer for.',
      'Watching the wheat. From sowing to harvest nothing four-footed sets hoof in it. Nor two-footed, without permission.',
    ],
    ease: 'Whittling pegs for the hurdles. A hayward mends fences sitting down, when he can.',
    ask: 'How does the wheat field look?',
    news: [
      'I penned the reeve’s own cow a while back. He paid his penny like any man. I’ll say that for him.',
      'The goose-wife’s geese think the lord’s wheat is theirs. I think not. We’ve discussed it, the geese and I.',
      'That horn by my door: three blasts means animals in the wheat. You’ll hear it at harvest. Everyone runs.',
    ],
    bye: 'Keep to the path.',
    abed: 'Has something strayed? No? Then good night.',
  },

  collier: {
    place: 'the collier, up at the wood’s edge — follow the smoke',
    first: 'Stay off the turf — it’s fire underneath. …Few walk up this far. You’ll be wanting something.',
    reply: 'Only to know my neighbors. I’ve the hovel by the green.',
    self: ['Grim. Collier. I burn wood to charcoal out here, where the smoke offends nobody but me.', 'Not many walk up this far, {you}. Come again. The fire is poor company.'],
    hello: ['{You}. Stay off the turf — she’s hot under there.', '{You}. Sit upwind. Unless you like the smoke; I’ve stopped noticing.'],
    work: [
      'Minding the clamp, my charcoal mound. Five days she burns under turf, watched hourly. She must smolder, never flame.',
      'Shoveling the last burn. Knock two pieces together: good charcoal rings like a bell.',
      'Filling the panniers for the carter. Black to the elbows, I am, and it never washes out.',
      'Stacking wood for the next burn. Oak and hazel, cut a year. Green wood makes smoke and nothing else.',
    ],
    ease: 'Watching her smoke. Blue smoke is good. White smoke, and I’m up all night.',
    ask: 'How do you keep a fire in so long?',
    news: [
      'My charcoal goes to the smith, away in the town. He says none burns hotter. He says it to keep my price down.',
      'I sit by the clamp till midnight when she’s lit. The woodward thinks I’m half wild. He is half right.',
      'Folk say colliers are strange. Sit five nights alone with a fire, and see how you come out.',
    ],
    bye: 'Keep your fire in.',
    abed: 'Let a man sleep while his fire lets him.',
  },

  woodward: {
    place: 'the woodward, up at the wood’s edge — by the pollard ash',
    first: 'Over the open hill, not through the wood. Good. A man who keeps out of my coppice — the young trees — I can talk to.',
    reply: 'I’m new here — the hovel by the green. Whose wood is it?',
    self: ['Ralph. Woodward — I keep the lord’s trees. Every one that’s felled, I’ve marked.', 'Take dead wood and welcome, {you}. Cut living wood without permission, and we’ll talk differently.'],
    hello: ['{You}. Over the hill again, and not through my coppice? Good man.', 'Evening, {you}. The wood is putting itself to bed.'],
    work: [
      'Weaving a hurdle. Hazel rods, in and out, and a twist at each end so it can’t spring. Sheep-proof by supper.',
      'Stacking the lord’s wood: four feet long, four high. Every stack is on my tally, and I answer for it.',
      'Lopping the pollard. Cut a tree back above a cow’s reach and it grows again. This ash has been cut a hundred years.',
      'Bundling bark. The tanner pays for it by the load. Nothing off a tree is wasted but the shade.',
    ],
    ease: 'Notching my tally of the lord’s timber. Every oak in the Brackenwood is on a stick somewhere.',
    ask: 'How long does an oak take to grow?',
    news: [
      'The collier takes my coppice wood for his clamp and pays in charcoal. Neither of us has seen the other’s coin.',
      'The lord’s steward counts the oaks each spring. I count them each week. We have never yet agreed.',
      'The wright wants curved oak for roof crucks, straight for beams. The wood grows as it likes; I walk till I find it.',
    ],
    bye: 'Go around the wood, not through it.',
    abed: 'The wood keeps till morning. So will your errand.',
  },
};

// where the three who came first are to be found (the well-wife sends him to them too)
export const ELDER_PLACES = {
  flaxwife: 'the widow at the flax garth, who sews at her door',
  clerkwife: 'the clerk’s wife, at the house with the rose on the knoll',
  farmer: 'the farmer, at the farmhouse by the wheat field’s gate',
};

// ---------- small tools for their answers ----------

const NUMBERS = ['no', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve'];
// a count in words, as they would say it
export const count = (n) => NUMBERS[n] ?? String(n);
const Cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
// a deed's words, cut short enough to be said back to him inside a line
export function brief(text, max = 30) {
  const t = String(text ?? '').replace(/\s+/g, ' ').trim();
  return t.length <= max ? t : `${t.slice(0, max - 1).trimEnd()}…`;
}

// what each virtue is, in a villager's mouth
const VIRTUE_WORDS = { ath: 'your strength', int: 'your judgment', wis: 'your learning', inf: 'your way with folk' };
const JOB_DOING = { sow: 'sowing', tend: 'weeding', reap: 'reaping' };
const JOB_DONE = { till: 'tilled', sow: 'sown', tend: 'weeded', reap: 'reaped' };

// ---------- the one question that is theirs alone ----------
//
// Each answer reads how he stands — his own day, as the game keeps it — and
// says it back to him in the villager's own terms: the weekly bounty to a
// reeve who counts a week's work, the day's fire to a man who keeps one
// burning. `f` is the facts of the moment (householdTalk.js `facts()` gathers
// them from the save and the world):
//
//   weekly, monthly  { text, done }        epic     { text, pct }
//   deedsDone        today's deeds done    waiting  [{ text, plan }] today's deeds not yet done
//   leftOver         deeds left undone, waiting to be settled
//   stats            { ath, int, wis, inf } each level + the part of the next won
//   met, unmet       how many of the village he knows · the ids of those he does not (not the speaker)
//   days             days he has played    rats     rats killed today
//   job              the wheat field's job owed him today (null: done, or he is no hand of the farmer's) · ridges, rows: done of how many
//   hand             how he stands with the farmer: 'stranger' | 'hand' | 'fired'
//   coins, cudgel    his purse · what the cudgel costs
//   saved            put into savings this month    loaves   in the chest's larder
//   dummy            he has struck the dummy today
//   wounded, hour    · night, moonLit (0..1), waxing — the sky
//   slept            'dawn' | 'late' | null: last night against his sleep plan (journal) — kept, or not
//   cart             'early' | 'open' | 'gone': the chapwoman's day
//   sleepHours       a night's rest, in hours (config)
//
// An answer is one line or a list of them. Never the streak's count.
export const ANSWERS = {
  reeve: (f) => {
    if (f.weekly.text && !f.weekly.done) return [`One who finishes his week. You’ve a bounty written in your journal — “${brief(f.weekly.text)}”.`, 'See it done before the week turns, and you’ll have my good word. I don’t give many.'];
    if (f.weekly.text) return 'One who finishes his week — and you have: your bounty is done. Half my ploughmen can’t say as much.';
    return ['One who finishes his week. You’ve no weekly bounty in your journal.', 'A week with no aim is a field with no furrow. Post one. I would.'];
  },
  alewife: (f) => {
    if (f.deedsDone >= 3) return 'Three deeds and more in one day? You’ll shame us all. Ale tastes best to a tired man — you’ve earned the taste.';
    if (f.deedsDone >= 1) return 'For a man with a deed done today — and you’ve the look of one — always. That is when ale tastes of something.';
    return 'For a man who has done his day’s deed, always. Have you? …No. Then it’ll taste all the better when you have.';
  },
  potter: (f) => [
    'Onto the heap, and I throw another. One pot in five cracks, and no potter alive can say which.',
    f.leftOver ? 'You’ve a deed left over from yesterday, I hear. Same cure: make it smaller, and fire it again.' : 'So you make five. The heap is no shame — it’s the price of the other four.',
  ],
  wright: (f) => {
    const planned = f.waiting.find((d) => d.plan);
    if (planned) return [`I mark a line first. So have you — “${brief(planned.text, 26)}”: ${brief(planned.plan, 34)}.`, 'That’s your line scribed — marked out. Now cut to it, and don’t look up till it’s done.'];
    if (f.waiting.length) return ['I scribe a line — mark where to cut — before I lift the axe. A cut with no line wanders.', 'That deed in your journal — give it an hour and a place. Then it’s scribed.'];
    return ['Mark the line, then cut to it. No line, no cut.', 'You’ve nothing waiting in your journal today, so I won’t preach. Post something worth the oak.'];
  },
  turfhut: (f) => {
    const keys = Object.keys(VIRTUE_WORDS);
    const best = keys.reduce((a, b) => (f.stats[b] > f.stats[a] ? b : a));
    const worst = keys.reduce((a, b) => (f.stats[b] < f.stats[a] ? b : a));
    if (f.stats[best] - f.stats[worst] < 0.5) return ['A man all of a piece, so far: strength, judgment, learning and your way with folk stand level.', 'Something will pull ahead. It always does. Watch what — and mind the one it leaves behind.'];
    return [`I’ve watched men seventy years. In you, ${VIRTUE_WORDS[best]} runs ahead — and ${VIRTUE_WORDS[worst]} lags.`, 'A stool with one short leg still stands. But you feel it every time you sit. Mend the short one.'];
  },
  wellhouse: (f) => {
    if (!f.unmet.length) return `You know every door in ${CONFIG.realm.village} now. That’s more than the reeve can say — half of them shut when he comes.`;
    const next = f.unmet[f.day % f.unmet.length];
    const where = WORDS[next]?.place ?? ELDER_PLACES[next];
    return [`You know ${count(f.met)} of us by name, and there ${f.unmet.length === 1 ? 'is one' : `are ${count(f.unmet.length)}`} yet to greet.`, `Go and see ${where}.`];
  },
  newhouse: (f) =>
    f.days <= 2
      ? ['When the hearth is laid. You’ve only just come yourself — we’re both at the footings.', 'Ask me again when we’ve each got a wall up.']
      : ['When the hearth is laid. I count the days built, not the days left.', `You’ve ${f.days >= 100 ? 'well over a hundred' : count(f.days)} days in this village now, and look what you’ve raised. We’re both still building.`],
  goosewife: (f) =>
    f.rats > 0
      ? `Fewer than this morning — you’ve killed ${count(f.rats)}, the miller says. My geese thank you. They’ll still bite.`
      : ['They’re after the eggs, the brutes. They breed in the granary and raid from there.', 'The miller pays for tails. Thin them out, and you’ll have my blessing on top of his coin.'],
  oxhouse: (f) => {
    if (f.hand !== 'hand') return ['Fix your eye on a mark at the far end, and never look at your feet.', f.hand === 'fired' ? 'I hear Roger turned you off his field. He’ll take a man back who has learned the thing. Ask him, when he’s cooled.' : 'Want a field to practice on? Ask Roger the farmer for work. He teaches a hand properly. I learned from his father.'];
    if (f.job === 'till') return ['Fix your eye on a mark at the far end, and never look at your feet.', 'Roger’s field wants tilling today, and his plough is by the gate. Use it. A hoe is for gardens.'];
    if (f.job) return ['Fix your eye on a mark at the far end, and never look at your feet.', `Roger’s field wants ${JOB_DOING[f.job]} today. A day missed there costs only the day — but it does cost the day.`];
    return ['Eye on the far mark, never on your feet.', 'The field wants nothing more of you today; I saw. That’s how a field gets done: not by strength. By days.'];
  },
  cruckhouse: (f) => {
    if (f.monthly.text && !f.monthly.done) return ['Seven years, an apple. You plant for a season you can’t see yet.', `Your month’s campaign — “${brief(f.monthly.text)}” — is the same. Tend it like a graft: a little, often.`];
    if (f.monthly.text) return 'Seven years, an apple. But you’ve finished this month’s campaign, so you know already: slow fruit is still fruit.';
    return ['Seven years, an apple. So you plant early.', 'You’ve no campaign posted for the month. That’s a tree not planted — and today is the best day to plant it.'];
  },
  dairy: (f) =>
    f.deedsDone >= 1
      ? 'From the churn. Strength is made by spending it. You’ve done your day’s deed — you stand like a man with more to give.'
      : ['From the churn. Strength is made by spending it — that’s the whole secret.', 'You look half-spent yourself. Do your day’s deed: you’ll find there was more in you than you thought.'],
  cottar: (f) =>
    f.coins >= f.cudgel
      ? ['Hard enough. You’ve coin in your purse, I hear — good. Spend it on what pleases you.', 'But I’ve seen coin buy a soft bed, and never once a better man. That part is still done by hand.']
      : ['Hard, and honest. Your purse is light too, I think. There’s no shame in that.', 'Work makes the man; coin only feeds him. The peddler would say otherwise — she has a cart to empty.'],
  beekeeper: (f) => [
    'A drop a bee, a crock a summer. No bee ever carried more than a drop.',
    f.saved > 0 ? 'You’ve put something aside this month yourself. That’s a bee home with her load. It is always enough.' : 'Put a little aside this month, however little. The clerk’s wife will mark it down for you.',
  ],
  shepherd: (f) => {
    const turn = f.waxing ? 'growing' : 'shrinking';
    if (f.night) {
      if (f.moonLit > 0.85) return 'Clear. And the moon is full tonight — you’ll walk home by her, and so will the fox. I’ll sleep light.';
      if (f.moonLit < 0.12) return 'No moon tonight. Black as the inside of a ewe. Mind your feet going home, and keep to the path.';
      return `Fair till morning. The moon is ${turn} — light enough to see a wolf by, if you’re looking.`;
    }
    if (f.moonLit > 0.85) return 'Fair, by the wool on the hedge. Full moon tonight: a bright night, and a restless flock.';
    if (f.moonLit < 0.12) return 'Fair for now. No moon tonight, though — be home before dark, or carry a light.';
    return `Fair till evening, by the wool on the hedge. The moon is ${turn}: each night a little ${f.waxing ? 'brighter' : 'darker'}.`;
  },
  carter: (f) => [
    'East to Hollin Cross and on to Kingsholt; west to the Marches. Unroll a map sometime — it’s all there.',
    f.cart === 'open'
      ? 'The peddler came up the east road this morning. She’s at her stall by the path now, till late afternoon.'
      : f.cart === 'early'
        ? 'The peddler comes up the east road each morning. She’s not in yet today — watch for the mule.'
        : 'The peddler comes up the east road each morning, and is gone west before evening. You’ve missed her today.',
  ],
  widow: (f) => {
    if (f.wounded) return ['For that hurt? Bread and rest — I’ve nothing in the garden to beat them.', 'There’s a loaf in your chest, if you’ve been wise. Eat it. And keep out of the rats’ yard a day.'];
    if (f.slept === 'dawn') return 'You kept to your hours last night — I see it in your eyes. There’s the remedy. I’ve nothing in the garden to match it.';
    if (f.slept === 'late') return ['Your night went astray, didn’t it? No herb mends that.', `To bed at the hour you wrote down, tonight, and up when it’s light. ${Cap(count(f.sleepHours))} hours: the one medicine I’d give everyone.`];
    return [`Sleep. ${Cap(count(f.sleepHours))} hours of it, and up with the light.`, 'Write down in that journal of yours when you mean to sleep, and keep to it. The medicine nobody takes.'];
  },
  ovenwife: (f) => [
    'It is. She takes a basket of mine every morning.',
    f.loaves > 0
      ? `You’ve ${count(f.loaves)} of mine in your chest, I bet. Don’t save ${f.loaves === 1 ? 'it' : 'them'} for a feast — eat when you’re hurt. Bread heals.`
      : 'You’ve none in your chest, though. Keep a loaf by you: when you’re hurt, it’s bread that heals.',
  ],
  swineherd: (f) => [
    'With a stick? I’d climb a tree. A boar opens a man like a sack.',
    f.dummy ? 'But I saw you at the straw man today, hitting hard. Keep at it. Strike a thing daily and you learn where it’s soft.' : 'You’ve a straw man by your fire who has not felt you today. Start with him. He doesn’t hit back.',
  ],
  hayward: (f) => {
    if (f.hand === 'fired') return ['Roger’s wheat? It looks better since he took it back in his own hands, if you’ll forgive my saying it.', 'He turned you off for the same mistake twice. Learn the rule, let him cool, and ask him again. He’s hard, not unfair.'];
    if (f.hand !== 'hand') return ['Roger’s wheat? Ten ridges, and the best-kept in the village. I count them from the fence.', 'No hand touches it without his say. If you want the work, ask him: he’s at his fence most of the day.'];
    if (!f.job) return 'Nothing more for you on it today — I counted. Come back tomorrow. Wheat grows at night, when nobody is looking at it.';
    if (f.ridges === 0) return [`Roger’s? Not a ridge of the ${count(f.rows)} ${JOB_DONE[f.job]} yet. I count them from the fence.`, 'Start at one end and go ridge by ridge. Nothing spoils if you stop — but he pays only when all are done.'];
    return [`Roger’s? ${Cap(count(f.ridges))} of the ${count(f.rows)} ridges ${JOB_DONE[f.job]} so far. I count them from the fence.`, 'Finish the rest and he pays. Leave them, and they’ll wait for you — a field is patient.'];
  },
  collier: (f) => [
    'Feed it a little, often, and never let it blaze. That’s all the craft there is.',
    f.deedsDone >= 1 ? 'Your own fire has caught today, I see — a deed done. Do the same tomorrow. A fire is kept, not made.' : `Your own fire is burning low by the hovel — it wants its deed. Feed it before ${f.night ? 'you sleep' : 'dark'}.`,
  ],
  woodward: (f) => {
    if (!f.epic.text) return ['A hundred years to a beam. So somebody has to start.', 'You’ve named no great work in your journal. The oak you never plant is the one that never grows.'];
    const stands = f.epic.pct >= 100 ? 'is done, they say. Then plant another.' : f.epic.pct > 0 ? `stands at ${f.epic.pct} out of a hundred. It grows while you’re not looking.` : 'is still an acorn. Every oak was one.';
    return ['A hundred years to a beam. You plant an oak for somebody else.', `Your own great work — “${brief(f.epic.text, 26)}” — ${stands}`];
  },
};
