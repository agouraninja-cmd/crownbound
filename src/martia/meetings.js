// Conversations and playable instruments in Martia's three meeting places.
// A room's tricks are local. None of them spend a day, mint coins or change a save.
export const residents = {
  wizard1: {
    name: 'Nessa Flint', seed: 3187, woman: true, coat: 0xad2520, hood: 0xe5ad3c, hair: 0x5c2715,
    line: 'I tried to catch a shooting star in a spoon once. That’s why the ceiling has a hole.',
    questions: ['What goes in the pot?', 'Can I play the chimes?'],
    answers: ['Two colors. Gold and blue will give you a little of the sky. Double a color to make it sing.',
      'They play a tune first. Strike the glass in the same order, and listen for a fourth note.'],
  },
  wizard2: {
    name: 'Perrin Vale', seed: 9893, woman: false, coat: 0xcd841e, hood: 0x901718, hair: 0x918472,
    line: 'I keep the planets moving down here. The clock above us does its best to keep up.',
    questions: ['Can I move the planets?', 'Who built this place?'],
    answers: ['Try the model in the middle. Red for a rush, gold for a dance, blue to turn the sky backward.',
      'The old clockmaker. She wanted a quiet place to think between the ticks. We ruined the quiet.'],
  },
  dragic1: {
    name: 'Venn', seed: 4722, woman: false, coat: 0x271a39, hood: 0x643d8d, hair: 0x251919, chore: 'fold',
    line: 'I felt you reach for the smith. The hammer missed a beat.',
    questions: ['Why his fingerprint?', 'Can you hear my thoughts?'],
    answers: ['We tried a password. In a room full of mind readers it lasted about a minute.',
      'Only the loud ones. You were trying very hard to think of nothing.'],
  },
  dragic2: {
    name: 'Maud Wisp', seed: 6734, woman: true, coat: 0x541c79, hood: 0x1a1322, hair: 0x685d66,
    line: 'See that mirror? It remembers every move you make. For a little while, anyway.',
    questions: ['What can it do?', 'How do I leave?'],
    answers: ['Tell your double to follow you. Walk away and turn around. It will be right where you stood.',
      'The way you came in. No print needed from this side.'],
  },
  meric1: {
    name: 'Ona Reed', seed: 6211, woman: true, coat: 0x22785a, hood: 0x97cf9c, hair: 0x723821,
    line: 'Welcome to the Stillwater. Catch a drop of rain on its way back up.',
    questions: ['Why am I so light?', 'How do I get home?'],
    answers: ['Here the sky pulls almost as hard as the ground. Try jumping. The spring can make you lighter still.',
      'Press V again. You’ll land on the very stone in Martia where you cast the spell.'],
  },
  meric2: {
    name: 'Fen Alder', seed: 5938, woman: false, coat: 0x215759, hood: 0xc1954d, hair: 0x422719,
    line: 'I’m listening for my garden. On a quiet day I can hear the roots growing in Martia.',
    questions: ['What are you growing?', 'Where does the river go?'],
    answers: ['Pears. My first tree grew upside down, and all the fruit fell into the sky.',
      'Follow the drops up to the islands. They fill the pools there, then find their way back as mist.'],
  },
  meric3: {
    name: 'Ivy Ash', seed: 7389, woman: true, coat: 0x497863, hood: 0xa4daaf, hair: 0x312820, chore: 'fold',
    line: 'You made it! I was halfway through Mending a cracked pot when I first slipped across.',
    questions: ['Can anyone come here?', 'What happens at the spring?'],
    answers: ['Any Meric who knows a spell. We come here from all over the city. No two of us took the same road.',
      'You can change which way the water falls. Set it rising and see how long you can stay in the air.'],
  },
};

export function greet(ctx, room, id) {
  const actor = room.actors[id];
  const { name, line, questions, answers } = residents[id];
  return ctx.talkTo(actor, () => ctx.runTalk(async t => {
    let choice = await t.say(name, line, { replies: [...questions, 'See you later.'] });
    while (choice === 0 || choice === 1) {
      const other = 1 - choice;
      const next = await t.say(name, answers[choice], { replies: [questions[other], 'See you later.'] });
      if (next !== 0) return;
      choice = other;
    }
  }, { onVoice: (who, on) => actor.say(who === name && on) }));
}

const colors = ['Red', 'Gold', 'Blue'];
const recipes = [
  ['Ember fizz', 'Bottled sunrise', 'Storm cloud'],
  ['Bottled sunrise', 'Singing honey', 'Summer sky'],
  ['Storm cloud', 'Summer sky', 'Frost bubbles'],
];

export function activity(ctx, room, target) {
  const { id } = target;
  const notes = (n, first) => {
    ctx.sfx.glassNote(n);
    room.play(id, n, first);
  };
  return ctx.talkTo(target, () => ctx.runTalk(async t => {
    const ask = (who, line, replies) => t.say(who, line, { replies, deliberate: true });
    if (id === 'chimes') {
      const length = 3 + Math.min(3, room.round ?? 0);
      const tune = Array.from({ length }, () => Math.floor(Math.random() * 3));
      await ask('Glass chimes', 'Listen to the tune, then play it back.', ['Play the tune.']);
      for (const n of tune) {
        notes(n);
        await t.say('Glass chimes', colors[n], { until: new Promise(done => ctx.later(0.85, done)) });
      }
      for (let i = 0; i < length; i++) {
        const n = await ask('Glass chimes', 'Note ' + (i + 1) + ' of ' + length + '. Which glass?', colors);
        notes(n);
        if (n !== tune[i]) {
          await t.say('Glass chimes', 'Nearly! The tune was ' + tune.map(k => colors[k]).join(' · ') + '.');
          return;
        }
      }
      room.round = (room.round ?? 0) + 1;
      ctx.sfx.learned();
      room.actors.wizard1.clap();
      await t.say('Glass chimes', length < 6 ? 'Perfect. Next time, one more note.' : 'Six for six. The tower rings with your tune.');
    } else if (id === 'cauldron') {
      const a = await ask('Copper cauldron', 'Pick a first ingredient.', ['Red pepper', 'Golden pollen', 'Blue mist']);
      notes(a);
      const b = await ask('Copper cauldron', 'Stir in one more.', ['Ember dust', 'Honey', 'Ice']);
      notes(b, a);
      room.brews ??= new Set();
      room.brews.add(recipes[a][b]);
      ctx.sfx.art('cast', 0.7);
      await t.say('Copper cauldron', recipes[a][b] + '! You’ve found ' + room.brews.size + ' of the six recipes tonight.');
    } else if (id === 'orrery') {
      const n = await ask('Brass orrery', 'Which sky will you set in motion?', ['Red · a year in a breath', 'Gold · the slow dance', 'Blue · turn back time']);
      notes(n);
    } else if (id === 'mirror') {
      const n = await ask('Black glass', 'A second shadow stirs behind the glass.', ['Send it after me.', 'Call it back.']);
      room.play(id, n);
      ctx.sfx.art('cast', 0.8);
    } else if (id === 'spring') {
      const n = await ask('The spring', 'Which way should the river run?', ['Up to the islands', 'Down to the roots', 'Hold the drops still']);
      ctx.player.gravityScale = [0.2, 0.62, 0.34][n];
      room.play(id, n);
      ctx.sfx.art('cast', 0.8);
      ctx.toast(['The sky pulls harder.', 'The ground feels close again.', 'The river hangs in the air.'][n], 'gold');
    }
  }));
}
