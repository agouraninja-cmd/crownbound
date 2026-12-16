import { PATHS, PATH_ORDER } from '../../state/paths.js';
import { CAMPUSES, HALLS, RING, classesOfHall, codeRange, hallsOfCampus, hallFor } from '../../school/catalogue.js';
import { castVoice, speakLine, stopSpeaking } from '../../ui/speech.js';

// The same path houses face each other across the court. Each chapter has its
// own welcome. The errand is optional even after signing the book.
const pairs = [
  [
    ['Bellstep', 0xb63935, 'Name your dancing shoes', 'Sir Left and Dame Right', 'The Unstoppable Slippers'],
    ['Scarlet Ribbon', 0xd45360, 'Give a bow as the royal dance instructor', 'The floor is my finest pupil.', 'I teach the two-left-feet waltz.'],
  ],
  [
    ['Nightjar', 0x434da8, 'Invent a spell to find lost socks', 'Pairus Apparent!', 'Return the heel, reveal the toe!'],
    ['Blue Comet', 0x3571a5, 'Impersonate a sleepy shooting star', 'Five more centuries, please.', 'Is that my alarm comet?'],
  ],
  [
    ['Copper Cricket', 0xc27325, 'Pitch a useless invention', 'A waterproof sponge', 'A sundial for caves'],
    ['Honeycomb', 0xcc8826, 'Tell a clockwork bee joke', 'What time is it? Honey o’clock!', 'Wind me up before you pollen!'],
  ],
  [
    ['Velvet Veil', 0x693983, 'Introduce your shadow', 'Meet my understudy.', 'My silent business partner.'],
    ['Orchid Moon', 0x9e4886, 'Propose a name for the invisible cat', 'Lady Whereabouts', 'Professor Missing'],
  ],
  [
    ['Rainroot', 0x287555, 'Speak fluent frog', 'Ribbit. Ahem. Ribbit.', 'Croakity croak, old chap!'],
    ['Fern & Feather', 0x318886, 'Give a weather forecast for snails', 'Excellent sliding conditions!', 'Fog from the ankles down!'],
  ],
];

export const CHAPTERS = pairs.flatMap((pair, i) => pair.map(([name, color, dare, first, second], side) => {
  const path = PATH_ORDER[i];
  const kind = side ? 'Sorority' : 'Fraternity';
  return { id: path + '-' + kind.toLowerCase(), path, side, name, color, dare, calls: [first, second], kind, title: PATHS[path].name + ' ' + kind };
}));

// A pair has a conversation already in progress. Hear both sides to find a
// solution. The choice changes what the two talk about even after reloading.
export const STORIES = [
  {
    id: 'footwork', names: ['Perrin', 'Zia'], at: [25, -3, 84.5],
    chat: ['My shoes squeak in time.', 'Even when you stand still?', 'Only on the downbeat.', 'We could sell tickets.'],
    parts: ['I’m leading the footwork dance. I can count the steps, but I can’t keep a beat.', 'I play a mean drum. Unfortunately, rehearsals next door are for the silent mime society.'],
    plans: [['Use the squeaky shoes', 'Left, right, squeak!', 'Now that’s a dance.'], ['Try finger taps', 'One, two, tap!', 'Here come the mimes.']],
  },
  {
    id: 'starlight', names: ['Kit', 'Yara'], at: [32.2, -3, 93.6],
    chat: ['That one’s a dragon.', 'It looks like a teapot.', 'A dragon at tea, then.', 'With little biscuits!'],
    parts: ['I need a new constellation for the star chart. I see dragons everywhere.', 'Kit’s map is all scales and wings. I want the first years to find their way to the coffee shop.'],
    plans: [['Draw a dragon pouring tea', 'There’s the little spout!', 'Careful, it snorts steam.'], ['Draw a winged coffee cup', 'Look! A flying cup!', 'Make mine a double.']],
  },
  {
    id: 'parade', names: ['Otis', 'Nim'], at: [56.1, -3, 88.6],
    chat: ['Have you seen my duck?', 'The one with the wheels?', 'It’s entered the parade.', 'Did it tell you that?'],
    parts: ['My clockwork duck squeaks at every corner. I want it to lead the lantern parade.', 'People will follow the duck if they hear it coming. These little bells might do the trick.'],
    plans: [['Hang bells on the duck', 'Listen to it ring!', 'The duck has fans.'], ['Teach it a squeaky song', 'Squeak! Squeak! Quack!', 'That’s our school song.']],
  },
  {
    id: 'shadow', names: ['Seth', 'Ione'], at: [54, -3, 94.6],
    chat: ['Who gets the last line?', 'The moon, of course.', 'It hasn’t learned it.', 'Give it a cue card.'],
    parts: ['Our shadow play needs a big ending. I’m the moon, but I freeze up when I have to sing.', 'I can sing behind the curtain if Seth takes the bow. Or we could give the audience a part.'],
    plans: [['Make it a duet in shadow', 'Your high note was perfect.', 'I had a good moon.'], ['Teach the crowd a chorus', 'Half the crowd was late.', 'Still in perfect tune!']],
  },
  {
    id: 'seed', names: ['Tavi', 'Linn'], at: [48.5, -3, 84.2],
    chat: ['This fern needs a name.', 'Something dignified.', 'Professor Fronds?', 'It’s only a freshman.'],
    parts: ['I grew a fern from a spore for the greenhouse. The professor wants an introduction.', 'That fern gets more sun than we do. It should have a truly grand name on its pot.'],
    plans: [['Introduce the Duke of Dew', 'Your Grace, more water?', 'His leaves say yes.'], ['Try Lady Lush', 'Her Ladyship has sprouted!', 'Mind your manners.']],
  },
  {
    id: 'welcome', names: ['Ellis', 'Anya'], at: [5.5, -6, 50],
    chat: ['Did you bring the map?', 'Yes. It’s upside down.', 'That explains the clouds.', 'Ask a Dragonborn knight.'],
    parts: ['I promised to help with orientation. This is a little embarrassing. I’m lost myself.', 'I found the auditorium. It’s by the gate. We need a landmark for everyone else.'],
    plans: [['Use the gate towers', 'Meet at the towers!', 'I can spot those.'], ['Rally by the knight', 'Follow the horns!', 'He heard you, you know.']],
  },
  {
    id: 'clouds', names: ['Rio', 'Asha'], at: [-20, 172, -214],
    chat: ['Is that the ocean?', 'Yes. Or a very big bath.', 'How big is your bath?', 'About that big.'],
    parts: ['I climbed the whole way to paint that view. My canvas only fits half of it.', 'I brought a canvas too. Rio wants the whole horizon, but I love those little roofs.'],
    plans: [['Join the two canvases', 'A perfect horizon!', 'Almost. Lift your side.'], ['Paint the view and a detail', 'The roofs are tiny.', 'I painted yours gold.']],
  },
];

export const WATCH = [
  { name: 'Sir Nyros', x: -3, y: -6, z: 45, facing: 0.6, scales: 0x318979, tip: 'Welcome to Highstrand. Keep the peace everywhere outside the Student Center arena. Need a class?' },
  { name: 'Dame Kesra', x: 11, y: 0, z: -5, facing: -1, scales: 0xb55d40, tip: 'If your boots are tired, use a glowing console. It can take you to any other console. Where are you headed?' },
  { name: 'Sir Oren', x: -10, y: 0, z: -31, facing: -1.8, scales: 0x497ba1, tip: 'Looking for the library? Swim through the falls. If you need a hall, I can mark the way.' },
];

const choice = (id, label, hint) => ({ id, label, hint });
const voiceTag = 'highstrand-social';

async function directions(watch, state, guide, menu) {
  const first = hallFor(state.school);
  const title = watch.name;
  castVoice(title, { sex: title.startsWith('Dame') ? 'f' : 'm', pitch: 0.84 });
  speakLine(title, watch.tip, { tag: voiceTag });
  const district = await menu({
    kicker: 'Dragonborn · Campus watch', title, body: watch.tip,
    choices: [
      choice('first', HALLS[first].name, state.school?.major ? 'First class for my major' : 'General education'),
      ...RING.map((id) => choice(id, CAMPUSES[id].college, CAMPUSES[id].name)),
    ],
    close: 'Thanks, I know the way',
  });
  if (!district) return;
  if (district === 'first') return guide(first);
  const hall = await menu({
    kicker: title, title: CAMPUSES[district].college, body: 'Choose a hall and I’ll mark the way.',
    choices: hallsOfCampus(district).map((id) => choice(id, HALLS[id].name, codeRange(classesOfHall(id).map((c) => c.id)))),
  });
  if (hall) guide(hall);
}

async function visitHouse(house, book, { save, menu, toast, mark }) {
  const chapter = book.chapters[house.id];
  const errand = CHAPTERS.find((c) => c.id === book.errand);
  const pending = errand?.id === house.id;
  const friend = STORY_FOR_PATH[house.path];
  const name = friend.names[house.side];
  const direction = friend.at[0] < 40 ? 'west' : 'east';
  const hint = 'Find ' + name + ' on the ' + direction + ' side of the court and make them laugh.';
  const find = () => {
    mark?.(studentPlace(friend, house.side), name + ' · Welcome joke');
    toast(house.dare + '. ' + hint, 'gold');
  };
  const base = { kicker: house.title, title: house.name };
  const pick = await menu({ ...base,
    body: PATHS[house.path].line + '\n' + (chapter ? 'Your name is in the book.' : 'Sign the guest book to join. All paths are welcome.') +
      (chapter === 'cheer' ? ' You earned a gold pennant!' : '\nOptional welcome joke · ' + house.dare + '.'),
    choices: [
      ...(!chapter ? [choice('join', 'Join without a joke')] : []),
      ...(pending ? [choice('find', 'Find ' + name, hint), choice('cancel', 'Skip the joke and stay a member')] : []),
      ...(!pending && chapter !== 'cheer' ? [choice('dare', chapter ? 'Try the welcome joke' : 'Join and try the joke', errand ? 'Replaces your joke for ' + errand.name : hint)] : []),
      ...(chapter ? [choice('leave', 'Leave this house')] : []),
    ],
  });
  if (!pick) return;
  if (pick === 'find') return find();
  if (pick === 'dare') book.errand = house.id;
  else if (pending) delete book.errand;
  if (pick === 'leave') delete book.chapters[house.id];
  else book.chapters[house.id] = 'member';
  save();
  if (pick === 'dare') return find();
  toast(pick === 'leave' ? 'You left ' + house.name + '.' : 'Welcome to ' + house.name + '!', 'gold');
}

export function studentPlace(story, side) {
  const [x, y, z] = story.at;
  return { x: x + (side ? 0.919 : -0.919), y, z };
}

async function talk(spot, book, context) {
  const { state, save, menu, toast } = context;
  const { story, side } = spot;
  const [name, other] = [story.names[side], story.names[1 - side]];
  const house = CHAPTERS.find((h) => h.id === book.errand && h.side === side && STORY_FOR_PATH[h.path] === story);
  const memo = book.friends[story.id] ?? { heard: [false, false] };
  const together = story.plans[memo.choice];
  const both = memo.heard.every(Boolean);
  const body = together ? 'Good to see you, ' + (state.name || 'friend') + '! Remember your idea? “' + together[0] + '.” We still talk about that.' :
    !both ? story.parts[side] : 'Now you’ve heard us both. What do you think we ought to do?';
  castVoice(name, { sex: side ? 'f' : 'm', age: 'young' });
  speakLine(name, body, { tag: voiceTag });
  const options = [];
  if (house) options.push(choice('joke', house.dare, house.name + ' · Welcome joke'));
  if (!memo.heard[side]) options.push(choice('listen', 'Offer to help', memo.heard[1 - side] ? 'Bring your friends together' : 'Hear ' + other + '’s side next'));
  else if (!both) options.push(choice('find', 'Where is ' + other + '?'));
  if (both && !together) options.push(...story.plans.map(([plan], i) => choice(String(i), plan)));
  const pick = await menu({ title: name, kicker: together ? 'Friend · Highstrand' : 'Highstrand student', body, choices: options, close: 'See you around' });
  if (pick === 'joke') {
    const call = await menu({ title: house.dare, kicker: house.name, body: name + ' leans in to hear your joke.', choices: house.calls.map((c, i) => choice(String(i), c)) });
    if (call === null) return;
    book.chapters[house.id] = 'cheer';
    delete book.errand;
    save();
    toast(name + ' bursts out laughing. A gold pennant now flies at ' + house.name + '!', 'gold');
    return { joke: house.calls[call], side };
  }
  if (pick === 'find') return toast(other + ' is right beside ' + name + '.', '');
  if (pick === 'listen') {
    memo.heard[side] = true;
    book.friends[story.id] = memo;
    save();
    if (!memo.heard[1 - side]) return toast('Talk to ' + other + ' beside ' + name + ' to hear the other side.', '');
    return talk(spot, book, context);
  }
  if (!both || !story.plans[pick]) return;
  memo.choice = Number(pick);
  save();
  toast(name + ' and ' + other + ' are now your friends!', 'gold');
}

export const STORY_FOR_PATH = Object.fromEntries(PATH_ORDER.map((path, i) => [path, STORIES[i]]));

// No enrollment, coins or levels are needed. These optional fields belong
// to the same save as the character and do not touch academic records.
export async function socialAction(spot, context) {
  const { state, guide, menu } = context;
  try {
    if (spot.watch) return await directions(spot.watch, state, guide, menu);
    const book = state.campusLife ??= {};
    book.chapters ??= {};
    book.friends ??= {};
    if (spot.house) return await visitHouse(spot.house, book, context);
    if (spot.story) return await talk(spot, book, context);
  } finally {
    stopSpeaking(voiceTag);
  }
}
