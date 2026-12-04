// CHIN 202 — Opinions & Plans in Chinese. Professor Jianhong Shangguan, the
// Teahouse Room in the Moon Gate Pavilion. The second upper Mandarin class: say
// what you think and why (我觉得, 因为 … 所以 …, 虽然 … 但是 …), compare (比,
// 跟 … 一样, 最), talk about plans and predictions (要, 会, 打算) and set a
// condition and fix a plan with a friend (如果 … 就 …). It builds on CHIN 201's
// time words and 了, 过, 没. Simplified characters, as used in mainland China.
// A `say` line gives the pinyin first, then a plain-letter respelling; the
// pinyin shows the tone changes you actually hear for 一 and 不, not for the
// third tone. Stations: 0 the demonstration table, 1 the teahouse table (Mrs.
// Qiu), 2 the newspaper board (Old Zhang). The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'chin202-1',
    title: 'I think: 我觉得, 因为 … 所以 …, 虽然 … 但是 …',
    minutes: 14,
    goals: [
      'Give an opinion with 我觉得, and agree or disagree',
      'Give a reason with 因为 … 所以 …',
      'Show a contrast with 虽然 … 但是 …',
    ],
    steps: [
      {
        say: 'Welcome back. In CHIN 201 you told stories. Today you say what you think, and why. This is where a language starts to sound like you.',
        board: {
          title: 'CHIN 202 · Opinions & Plans',
          lines: [
            '我觉得 … — I think …',
            '因为 … 所以 … — because … so …',
            '虽然 … 但是 … — although … but …',
            'Today: say what you think, and why.',
          ],
        },
      },
      { say: 'An opinion starts with three syllables: 我觉得, wǒ juéde. I think, I feel. The second syllable of 觉得 is light and quick.' },
      {
        say: 'After 觉得 you say a whole sentence. No word for “that” is needed. 我觉得今天很冷: I think it is cold today.',
        board: {
          title: '我觉得 + a whole sentence',
          lines: [
            '我觉得这个茶很好喝。',
            '   Wǒ juéde zhège chá hěn hǎohē.',
            '   I think this tea is delicious.',
            '我觉得今天很冷。 I think it is cold today.',
          ],
        },
      },
      { phrase: { text: '我觉得这个茶很好喝。', say: 'Wǒ juéde zhège chá hěn hǎohē. · woh jweh-duh juh-guh chah hun how-huh', means: 'I think this tea is delicious.' } },
      { say: 'An opinion need not be big. 我觉得很好 is a full one. Practice on small things: the food, the weather, a show. Most everyday opinions are that size.' },
      { say: 'Opinions often go with 喜欢, xǐhuan, to like. 我喜欢这个茶: I like this tea. You will use it all through this class.' },
      {
        say: 'To ask someone’s opinion: 你觉得呢？ What do you think? Or 你觉得怎么样？ How do you find it? 怎么样, zěnmeyàng, asks “how is it?”',
        board: {
          title: 'Asking for an opinion',
          lines: [
            '你觉得呢？ Nǐ juéde ne?',
            '   What do you think?',
            '你觉得怎么样？ Nǐ juéde zěnmeyàng?',
            '   How do you find it?',
          ],
        },
      },
      { phrase: { text: '你觉得怎么样？', say: 'Nǐ juéde zěnmeyàng? · nee jweh-duh dzun-muh-yahng', means: 'How do you find it?' } },
      { say: 'To agree: 对, duì, right, or 我同意, wǒ tóngyì, I agree. To disagree: 我不同意. Say it with a smile and a reason, and it sounds polite.' },
      { phrase: { text: '我同意。', say: 'Wǒ tóngyì. · woh tohng-ee', means: 'I agree.' } },
      { say: 'To say you think something is NOT so, Chinese moves the 不 inside: 我觉得不好吃, I think it is not tasty. 我不觉得好吃 is also said.' },
      {
        check: {
          ask: 'A friend says the tea is great. You agree. What do you say?',
          replies: ['我同意。', '我不同意。', '我觉得不。'],
          right: 0,
          why: '我同意 means “I agree”. 我不同意 is the opposite, and 我觉得不 is not a complete thought.',
        },
      },
      {
        say: 'An opinion is stronger with a reason. English uses “because” OR “so”. Chinese gives the pair: 因为 gives the reason, 所以 gives the result.',
        board: {
          title: '因为 … 所以 …',
          lines: [
            '因为太贵，所以我没买。',
            '   Yīnwèi tài guì, suǒyǐ wǒ méi mǎi.',
            '   Because it was too expensive, I did not buy it.',
            '因为 = reason · 所以 = result',
          ],
        },
      },
      { say: 'Reason first, result second. In casual speech you may drop one of the two words, but 因为 … 所以 … together is the standard pair. Learn it that way.' },
      { phrase: { text: '因为太贵，所以我没买。', say: 'Yīnwèi tài guì, suǒyǐ wǒ méi mǎi. · een-way tigh gway, swoh-ee woh may my', means: 'Because it was too expensive, I did not buy it.' } },
      {
        check: {
          ask: 'Which sentence says “Because it was too expensive, I did not buy it”?',
          replies: ['因为太贵，但是我没买。', '因为太贵，所以我没买。', '虽然太贵，所以我没买。'],
          right: 1,
          why: '因为 (because) pairs with 所以 (so). 但是 means but, and 虽然 means although: they do not fit this cause and effect.',
        },
      },
      {
        say: 'Now a surprise. 虽然 suīrán means although, 但是 dànshì means but. Again English uses one, and Chinese uses both: 虽然 … 但是 …',
        board: {
          title: '虽然 … 但是 …',
          lines: [
            '虽然很贵，但是很好吃。',
            '   Suīrán hěn guì, dànshì hěn hǎochī.',
            '   Although it is expensive, it is delicious.',
            '虽然 = although · 但是 = but',
          ],
        },
      },
      { phrase: { text: '虽然很贵，但是很好吃。', say: 'Suīrán hěn guì, dànshì hěn hǎochī. · sway-rahn hun gway, dahn-shrr hun how-chrr', means: 'Although it is expensive, it is delicious.' } },
      {
        check: {
          ask: 'Which sentence says “Although it is far, I like it”?',
          replies: ['虽然很远，所以我喜欢。', '因为很远，但是我喜欢。', '虽然很远，但是我喜欢。'],
          right: 2,
          why: '虽然 … 但是 … means although … but …: the second half goes against what you would expect. 所以 would make the far distance the reason you like it.',
        },
      },
      { say: 'Keep the pairs apart. 因为 and 所以 are cause and effect. 虽然 and 但是 are a surprise. If the second half is unexpected, use 虽然 and 但是.' },
      { say: 'Mrs. Qiu has poured two kinds of tea at the teahouse table. She wants your opinion of both. Give it, with reasons.' },
      {
        lab: {
          title: 'Two teas, two opinions',
          at: 1,
          intro: 'Come to the teahouse table. Mrs. Qiu has poured a green tea and a black tea, and she wants to know what you think.',
          steps: [
            { do: 'Taste the green tea', see: 'It is pale and fresh. Mrs. Qiu asks: “这是绿茶，你觉得怎么样？” Zhè shì lǜchá, nǐ juéde zěnmeyàng? This is green tea. What do you think?' },
            {
              do: 'Say you like it',
              ask: 'Which reply says “I think it is delicious”?',
              replies: ['我很好喝觉得。', '觉得我很好喝。', '我觉得很好喝。'],
              right: 2,
              why: '我觉得 + a sentence: 我觉得很好喝. The opinion words come first.',
            },
            { do: 'Taste the black tea', see: 'It is dark and strong, and a little bitter. You make a face. She laughs: “红茶有点儿苦，对吗？” Hóngchá yǒudiǎnr kǔ, duì ma? Black tea is a bit bitter, right? (红茶, “red tea”, is the Chinese name for black tea.)' },
            {
              do: 'Say you still like it',
              ask: 'Which says “Although it is a bit bitter, I like it”?',
              replies: ['因为有点儿苦，但是我喜欢。', '虽然有点儿苦，但是我喜欢。', '虽然有点儿苦，所以我喜欢。'],
              right: 1,
              why: '虽然 … 但是 … fits a surprise: it is bitter, yet you like it. The other two mix the pairs.',
            },
          ],
          record: 'Write an opinion about three things you know, each with a reason.',
          after: 'An opinion, a reason, a surprise. With those three moves you can have a real conversation.',
        },
      },
      { speak: { text: '我觉得这个茶很好喝。', say: 'Wǒ juéde zhège chá hěn hǎohē. · woh jweh-duh juh-guh chah hun how-huh', means: 'I think this tea is delicious.' } },
      { speak: { text: '因为太贵，所以我没买。', say: 'Yīnwèi tài guì, suǒyǐ wǒ méi mǎi. · een-way tigh gway, swoh-ee woh may my', means: 'Because it was too expensive, I did not buy it.' } },
      { speak: { text: '虽然很贵，但是很好吃。', say: 'Suīrán hěn guì, dànshì hěn hǎochī. · sway-rahn hun gway, dahn-shrr hun how-chrr', means: 'Although it is expensive, it is delicious.' } },
      { translate: { ask: 'Type in pinyin: I think this tea is delicious.', accept: ['Wǒ juéde zhège chá hěn hǎohē.', 'wǒ juéde zhèige chá hěn hǎohē', 'wǒ juéde zhè bēi chá hěn hǎohē', 'wǒ juéde zhè chá hěn hǎohē', '我觉得这个茶很好喝', '我觉得这杯茶很好喝', '我觉得这茶很好喝'], hint: 'I + juéde + this tea + very + delicious' } },
      { translate: { ask: 'Type in pinyin: Because it was too expensive, I did not buy it.', accept: ['Yīnwèi tài guì, suǒyǐ wǒ méi mǎi.', 'yīnwèi tài guì le suǒyǐ wǒ méi mǎi', 'yīnwèi tài guì suǒyǐ wǒ méiyǒu mǎi', 'yīnwèi tài guì le suǒyǐ wǒ méiyǒu mǎi', '因为太贵，所以我没买', '因为太贵了，所以我没买', '因为太贵，所以我没有买', '因为太贵了，所以我没有买'], hint: 'yīnwèi + too expensive, suǒyǐ + I did not buy' } },
      { translate: { ask: 'Type in pinyin: Although it is expensive, it is delicious.', accept: ['Suīrán hěn guì, dànshì hěn hǎochī.', 'suīrán guì dànshì hǎochī', 'suīrán hěn guì kěshì hěn hǎochī', '虽然很贵，但是很好吃', '虽然贵，但是好吃', '虽然很贵，可是很好吃'], hint: 'suīrán + expensive, dànshì + delicious' } },
      { listen: { text: '因为下雨，所以我没去。', ask: 'Why did the speaker not go?', replies: ['It was too expensive.', 'It was too far.', 'It was raining.'], right: 2, why: 'Yīnwèi xià yǔ, suǒyǐ wǒ méi qù. 因为下雨 is the reason: because of rain.' } },
      { listen: { text: '我觉得不好吃。', ask: 'What does the speaker think?', replies: ['It is delicious.', 'It is not tasty.', 'It is cheap.'], right: 1, why: 'Wǒ juéde bù hǎochī. 不好吃 inside the opinion: I think it is not tasty.' } },
      { note: { prompt: 'Write one 因为 … 所以 … sentence and one 虽然 … 但是 … sentence about your own week.', example: 'Yīnwèi xià yǔ, suǒyǐ wǒ méi qù. Suīrán hěn guì, dànshì wǒ hěn xǐhuan.' } },
      { pause: PAUSE },
    ],
    recap: [
      '我觉得 + a whole sentence gives an opinion. Ask with 你觉得呢？ or 你觉得怎么样？',
      '我同意 means I agree; 我不同意, I disagree. 我觉得不好 is a common way to say “I think it is not good”.',
      '因为 … 所以 … is reason and result: 因为太贵，所以我没买. Use both words.',
      '虽然 … 但是 … is “although … but …”: 虽然很贵，但是很好吃. Use both words.',
    ],
    words: [
      { term: '觉得 (juéde)', means: 'to think, to feel (that)', say: 'jweh-duh' },
      { term: '怎么样 (zěnmeyàng)', means: 'how is it?', say: 'dzun-muh-yahng' },
      { term: '喜欢 (xǐhuan)', means: 'to like', say: 'shee-hwahn' },
      { term: '同意 (tóngyì)', means: 'to agree', say: 'tohng-ee' },
      { term: '对 (duì)', means: 'right, correct', say: 'dway' },
      { term: '因为 (yīnwèi)', means: 'because', say: 'een-way' },
      { term: '所以 (suǒyǐ)', means: 'so, therefore', say: 'swoh-ee' },
      { term: '虽然 (suīrán)', means: 'although', say: 'sway-rahn' },
      { term: '但是 (dànshì)', means: 'but', say: 'dahn-shrr' },
      { term: '好喝 (hǎohē)', means: 'delicious (to drink)', say: 'how-huh' },
      { term: '好吃 (hǎochī)', means: 'delicious (to eat)', say: 'how-chrr' },
      { term: '有点儿 (yǒudiǎnr)', means: 'a bit, somewhat (often unwelcome)', say: 'yoh-dyar' },
      { term: '苦 (kǔ)', means: 'bitter', say: 'koo' },
      { term: '红茶 (hóngchá)', means: 'black tea', say: 'hohng-chah' },
    ],
    homework: {
      deed: 'Give three opinions with reasons, in Chinese',
      how: 'Pick three things from your week: a meal, a show, a place. For each, write a pinyin sentence with 我觉得 and a reason with 因为 … 所以 … or 虽然 … 但是 … (for example: 虽然很贵，但是很好吃). Say each aloud. Then ask someone 你觉得怎么样？ about one of them, in English if needed, and write their answer in Chinese.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'chin202-2',
    title: 'Comparing: A 比 B, 跟 … 一样, 最',
    minutes: 14,
    goals: [
      'Compare two things with A 比 B + adjective',
      'Say two things are the same with 跟 … 一样, and different with 不一样',
      'Pick the most with 最',
    ],
    steps: [
      {
        say: 'You have opinions. Now weigh two things against each other: bigger, colder, cheaper. English changes the word: tall, taller. Chinese does not.',
        board: {
          title: 'Comparing',
          lines: [
            'A 比 B + adjective — A is more … than B',
            '跟 … 一样 — the same as …',
            '最 — the most …',
            '好 → 更好 → 最好',
          ],
        },
      },
      { say: 'The adjective never changes. A small word in front does the work. For “more than”, that word is 比, bǐ. A 比 B, then the adjective, last.' },
      {
        say: 'Say A, then 比, then B, then the adjective. 今天比昨天冷: today is colder than yesterday. 他比我高: he is taller than I am.',
        board: {
          title: 'A 比 B + adjective',
          lines: [
            '今天比昨天冷。 Jīntiān bǐ zuótiān lěng.',
            '   Today is colder than yesterday.',
            '他比我高。 Tā bǐ wǒ gāo.',
            '   He is taller than I am.',
          ],
        },
      },
      { phrase: { text: '今天比昨天冷。', say: 'Jīntiān bǐ zuótiān lěng. · jeen-tyen bee dzwoh-tyen lung', means: 'Today is colder than yesterday.' } },
      { phrase: { text: '他比我高。', say: 'Tā bǐ wǒ gāo. · tah bee woh gow', means: 'He is taller than I am.' } },
      { say: 'No 很 here. Never say 他比我很高. 很 is for plain description, 他很高. In a comparison it is out of place. Say how much instead, or add 更, gèng, “even more”.' },
      {
        say: 'To say how much more, put the amount AFTER the adjective: 一点儿 for a little, 得多 for a lot. Or put 更 before it for “even”.',
        board: {
          title: 'How much more?',
          lines: [
            '他比我高一点儿。 a little taller',
            '他比我高得多。 much taller',
            '他比我更高。 even taller',
            '✗ 他比我很高',
          ],
        },
      },
      { phrase: { text: '他比我高一点儿。', say: 'Tā bǐ wǒ gāo yìdiǎnr. · tah bee woh gow ee-dyar', means: 'He is a little taller than I am.' } },
      {
        check: {
          ask: 'Which sentence says “This tea is much more expensive than that tea”?',
          replies: ['这个茶比那个茶很贵。', '这个茶比那个茶得多贵。', '这个茶比那个茶贵得多。'],
          right: 2,
          why: 'Adjective first, then the amount: 贵得多. 很 never goes into a 比 sentence, and 得多 sits after the adjective.',
        },
      },
      { say: 'For “not as … as”, use 没有 instead of 比. 我没有他高: I am not as tall as he is. Avoid 不比 for now: it means something else.' },
      { phrase: { text: '我没有他高。', say: 'Wǒ méiyǒu tā gāo. · woh may-yoh tah gow', means: 'I am not as tall as he is.' } },
      {
        say: 'Same? Use 跟 … 一样. 我的手机跟你的一样: my phone is the same as yours. Add an adjective for “as … as”: 他跟我一样高.',
        board: {
          title: '跟 … 一样 : the same as',
          lines: [
            '我的手机跟你的一样。',
            '   Wǒ de shǒujī gēn nǐ de yíyàng.',
            '他跟我一样高。 Tā gēn wǒ yíyàng gāo.',
            '   He is as tall as I am.',
            '不一样 bù yíyàng — not the same',
          ],
        },
      },
      { phrase: { text: '他跟我一样高。', say: 'Tā gēn wǒ yíyàng gāo. · tah gun woh ee-yahng gow', means: 'He is as tall as I am.' } },
      {
        check: {
          ask: 'Your friend’s coat and yours are different. Which sentence says so?',
          replies: ['我的跟你的没一样。', '我的跟你的不一样。', '我的比你的不一样。'],
          right: 1,
          why: '不一样 means “not the same”: 不 comes right before 一样, and 跟 stays before it. 没 does not go with 一样, and 比 is for “more than”.',
        },
      },
      { say: 'Say it carefully: bù yíyàng. Because 一样 is said yíyàng with a second tone, the 不 stays a plain bù. Say the pair slowly, then fast.' },
      {
        say: 'Last, 最, zuì: the most. It goes before an adjective or a liking verb. 我最喜欢绿茶: I like green tea best. 这家的茶最好喝: the tea here tastes best.',
        board: {
          title: '最 : the most',
          lines: [
            '我最喜欢绿茶。 Wǒ zuì xǐhuan lǜchá.',
            '   I like green tea best.',
            '这家的茶最好喝。 Zhè jiā de chá zuì hǎohē.',
            '   The tea at this shop is the best.',
          ],
        },
      },
      { phrase: { text: '我最喜欢绿茶。', say: 'Wǒ zuì xǐhuan lǜchá. · woh dzway shee-hwahn lyew-chah', means: 'I like green tea best.' } },
      { say: 'Three steps, one adjective: 好, 更好, 最好. Good, better, best. Nothing about 好 itself ever changes. A small word in front says how much.' },
      {
        check: {
          ask: 'You like three teas, but green tea most of all. Which sentence says that?',
          replies: ['我最喜欢绿茶。', '我比喜欢绿茶。', '我很最喜欢绿茶。'],
          right: 0,
          why: '最 + the verb of liking: 最喜欢. 比 needs two things to compare, and 很 does not go with 最.',
        },
      },
      { say: 'At the demonstration table I have lined up three teapots: red, blue and green. Compare them in Chinese. Mind the 很.' },
      {
        lab: {
          title: 'Three teapots',
          at: 0,
          intro: 'Come to the demonstration table. Three teapots stand in a row. Compare them with 比, 一样 and 最.',
          steps: [
            { do: 'Look at the three pots', see: 'A small red pot (红 hóng), a middle blue pot (蓝 lán) and a big green pot (绿 lǜ). The red one costs 20 yuan, the blue one 35 and the green one 50. 的 after a color means “the one”: 绿的 is the green one.' },
            {
              do: 'Compare green and blue',
              ask: 'Which sentence is right?',
              replies: ['蓝的比绿的贵。', '绿的比蓝的贵。', '绿的比蓝的很贵。'],
              right: 1,
              why: 'The green one costs 50 and the blue one 35: 绿的比蓝的贵. The last one has a 很, which does not belong.',
            },
            {
              do: 'Say green is much bigger than red',
              ask: 'Which says “The green pot is much bigger than the red one”?',
              replies: ['绿的比红的大得多。', '绿的比红的得多大。', '绿的比红的很大。'],
              right: 0,
              why: '比 and then the adjective, and the amount comes after it: 大得多. 很 does not go in a 比 sentence.',
            },
            {
              do: 'Name the most expensive',
              ask: 'Which pot is 最贵 (the most expensive)?',
              replies: ['The red pot', 'The blue pot', 'The green pot'],
              right: 2,
              why: 'The green pot costs 50, more than the blue (35) or the red (20). 最贵 means the most expensive.',
            },
            { do: 'Say red and blue differ', see: 'You say “红的跟蓝的不一样。” Hóng de gēn lán de bù yíyàng. The red one is not the same as the blue one: different size and different price.' },
          ],
          record: 'Compare two things you own, one sentence with 比 and one with 一样, in pinyin.',
          after: 'Two things, 比, and an adjective at the end. Add 最 for the winner. That is every comparison in daily Chinese.',
        },
      },
      { say: 'Now you can weigh anything: two phones, two cities, two days. The pattern never changes. Only the adjective does.' },
      { speak: { text: '今天比昨天冷。', say: 'Jīntiān bǐ zuótiān lěng. · jeen-tyen bee dzwoh-tyen lung', means: 'Today is colder than yesterday.' } },
      { speak: { text: '他跟我一样高。', say: 'Tā gēn wǒ yíyàng gāo. · tah gun woh ee-yahng gow', means: 'He is as tall as I am.' } },
      { speak: { text: '我最喜欢绿茶。', say: 'Wǒ zuì xǐhuan lǜchá. · woh dzway shee-hwahn lyew-chah', means: 'I like green tea best.' } },
      { translate: { ask: 'Type in pinyin: Today is colder than yesterday.', accept: ['Jīntiān bǐ zuótiān lěng.', '今天比昨天冷'], hint: 'today + bǐ + yesterday + cold' } },
      { translate: { ask: 'Type in pinyin: He is taller than I am.', accept: ['Tā bǐ wǒ gāo.', '他比我高', '她比我高'], hint: 'he + bǐ + me + tall' } },
      { translate: { ask: 'Type in pinyin: I am not as tall as he is.', accept: ['Wǒ méiyǒu tā gāo.', 'wǒ méi tā gāo', 'wǒ bùrú tā gāo', '我没有他高', '我没有她高', '我没他高', '我没她高', '我不如他高', '我不如她高'], hint: 'I + méiyǒu + he + tall' } },
      { listen: { text: '他比我高一点儿。', ask: 'What did she say?', replies: ['He is a little taller than I am.', 'He is much taller than I am.', 'He is as tall as I am.'], right: 0, why: 'Tā bǐ wǒ gāo yìdiǎnr. 一点儿 after the adjective: a little.' } },
      { listen: { text: '我的手机跟你的不一样。', ask: 'What does the speaker say?', replies: ['My phone is better than yours.', 'My phone is the same as yours.', 'My phone is not the same as yours.'], right: 2, why: 'Wǒ de shǒujī gēn nǐ de bù yíyàng. 不一样 means not the same.' } },
      { explain: { ask: 'Explain how to say “A is taller than B”, and the one word that must NOT be in the sentence.', look: ['比', '高', '很', 'adjective', 'last'], model: 'A 比 B then the adjective: 他比我高. Do not put 很 in it. To say how much, put 一点儿 or 得多 after the adjective, or 更 before it.' } },
      { pause: PAUSE },
    ],
    recap: [
      'A 比 B + adjective: 他比我高. Never 很 with 比. Say how much after the adjective: 高一点儿, 高得多; or 更 before it.',
      'Not as … as: A 没有 B + adjective: 我没有他高.',
      'The same: A 跟 B 一样 (+ adjective): 他跟我一样高. Not the same: 不一样.',
      '最 + adjective or verb of liking says the most: 我最喜欢绿茶. 好, 更好, 最好.',
    ],
    words: [
      { term: '比 (bǐ)', means: 'than; to compare', say: 'bee' },
      { term: '更 (gèng)', means: 'even more', say: 'gung' },
      { term: '一点儿 (yìdiǎnr)', means: 'a little', say: 'ee-dyar' },
      { term: '得多 (de duō)', means: 'much more (after an adjective)', say: 'duh dwoh' },
      { term: '一样 (yíyàng)', means: 'the same', say: 'ee-yahng' },
      { term: '最 (zuì)', means: 'most', say: 'dzway' },
      { term: '没有 (méiyǒu)', means: 'not as … as (in a comparison)', say: 'may-yoh' },
      { term: '冷 (lěng)', means: 'cold', say: 'lung' },
      { term: '高 (gāo)', means: 'tall, high', say: 'gow' },
      { term: '贵 (guì)', means: 'expensive', say: 'gway' },
      { term: '大 (dà)', means: 'big', say: 'dah' },
      { term: '红 (hóng)', means: 'red', say: 'hohng' },
      { term: '蓝 (lán)', means: 'blue', say: 'lahn' },
      { term: '绿 (lǜ)', means: 'green', say: 'lyew' },
    ],
    homework: {
      deed: 'Compare three pairs of things in Chinese',
      how: 'Choose three pairs of things at home or on your phone (two foods, two places, two people you know). For each pair write one 比 sentence and one sentence with 一样 or 没有, in pinyin. Then, of all six things, pick the one you like best with 最. Say all seven aloud, and check that no 很 slipped into a 比 sentence.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'chin202-3',
    title: 'Plans and the future: 要, 会, 打算',
    minutes: 14,
    goals: [
      'Say what you plan to do with 要 and 打算',
      'Predict what will happen with 会',
      'Say you will not, with 不想, 不打算 and 不会',
    ],
    steps: [
      {
        say: 'Now you look ahead. Like the past, the future has no verb ending. A time word sets it, and three small verbs add what you mean.',
        board: {
          title: 'Plans and the future',
          lines: [
            '明天 míngtiān — tomorrow',
            '下个星期 xià ge xīngqī — next week',
            '明年 míngnián — next year',
            '要 · 打算 · 会',
          ],
        },
      },
      {
        say: 'First, 要, yào. With a verb after it, it means to be going to, to mean to: a decision. 我明天要去超市: tomorrow I am going to the supermarket.',
        board: {
          title: '要 : going to, will',
          lines: [
            '我明天要去超市。',
            '   Wǒ míngtiān yào qù chāoshì.',
            '   Tomorrow I am going to the supermarket.',
            '要 = a decision · 想 = a wish',
          ],
        },
      },
      { phrase: { text: '我明天要去超市。', say: 'Wǒ míngtiān yào qù chāoshì. · woh ming-tyen yow chyew chow-shrr', means: 'Tomorrow I am going to the supermarket.' } },
      { say: 'You know 要 from CHIN 103, as “want”: 我要茶. Same word. 想, xiǎng, is the gentler “I would like to”. 要 is firmer, as if it is settled.' },
      { say: 'To say you will NOT, be careful with 不要. 你不要去 means “don’t go!”, and 我不要去 is a flat “I refuse”. For a plain no, use 不想, bù xiǎng, or 不打算, bù dǎsuàn.' },
      {
        check: {
          ask: 'A friend says 你不要去！ What is she telling you?',
          replies: ['You will not go.', 'You did not go.', 'Don’t go!'],
          right: 2,
          why: '不要 is a command: don’t! To say you won’t, use 不想去 (I don’t want to) or 不打算去 (I don’t plan to).',
        },
      },
      {
        say: 'Next, 打算, dǎsuàn: to plan. It is a plan you have thought about. 我打算明年去中国: next year I plan to go to China.',
        board: {
          title: '打算 : to plan',
          lines: [
            '我打算明年去中国。',
            '   Wǒ dǎsuàn míngnián qù Zhōngguó.',
            '   I plan to go to China next year.',
            '不打算 — do not plan to',
          ],
        },
      },
      { phrase: { text: '我打算明年去中国。', say: 'Wǒ dǎsuàn míngnián qù Zhōngguó. · woh dah-swahn ming-nyen chyew johng-gwoh', means: 'I plan to go to China next year.' } },
      { say: 'A time word may open the sentence or follow the subject: 明天我要去, or 我明天要去. Both are fine. Just keep it before the action, here 去.' },
      { say: 'In practice 想, 打算 and 要 overlap. Do not worry about the shades. Pick 打算 for a plan you have thought about, and 要 when it is settled.' },
      {
        say: 'Third, 会, huì. It predicts: this will happen, this is likely. It is not your decision. 明天会下雨: tomorrow it will rain.',
        board: {
          title: '会 : will (a prediction)',
          lines: [
            '明天会下雨。 Míngtiān huì xià yǔ.',
            '   It will rain tomorrow.',
            '明天不会下雨。 Míngtiān bú huì xià yǔ.',
            '   It will not rain tomorrow.',
            '明天可能会下雨。 It may rain tomorrow.',
          ],
        },
      },
      { phrase: { text: '明天会下雨。', say: 'Míngtiān huì xià yǔ. · ming-tyen hway shyah yew', means: 'It will rain tomorrow.' } },
      { phrase: { text: '明天不会下雨。', say: 'Míngtiān bú huì xià yǔ. · ming-tyen boo hway shyah yew', means: 'It will not rain tomorrow.' } },
      { say: '会 has a second job you may know: can, from learning. 我会说中文: I can speak Chinese. Context tells you which one. 可能, kěnéng, means maybe.' },
      {
        check: {
          ask: 'Which sentence is a PLAN the speaker has made?',
          replies: ['明天会下雨。', '他会说中文。', '我打算明年去中国。'],
          right: 2,
          why: '打算 is a plan: 我打算明年去中国. 会 predicts the rain, and in the second sentence 会 means “can”.',
        },
      },
      {
        say: 'One more shape: 要 … 了. When something is about to happen, put 要 before it and 了 at the end. 要下雨了: it is about to rain.',
        board: {
          title: '要 … 了 : about to',
          lines: [
            '要下雨了。 Yào xià yǔ le.',
            '   It is about to rain.',
            '明天会下雨 = a forecast',
            '要下雨了 = I can see it coming',
          ],
        },
      },
      { phrase: { text: '要下雨了。', say: 'Yào xià yǔ le. · yow shyah yew luh', means: 'It is about to rain.' } },
      {
        check: {
          ask: 'The sky has gone dark and the wind is picking up. What do you say?',
          replies: ['明天会下雨。', '要下雨了。', '我打算下雨。'],
          right: 1,
          why: '要 … 了 means about to: any minute now. 明天会下雨 is a forecast for tomorrow, and 打算 is for your own plans.',
        },
      },
      { say: 'Old Zhang has pinned a forecast and a note to the newspaper board. Read them, and tell me what will happen, and what he plans.' },
      {
        lab: {
          title: 'The forecast on the board',
          at: 2,
          intro: 'Come to the newspaper board. Old Zhang has pinned up the weather forecast, and a note about his own plans.',
          steps: [
            { do: 'Read the forecast', see: 'It reads: 天气预报 (tiānqì yùbào, weather forecast). “明天会下雨，后天不会下雨。下个星期会很冷。” Tomorrow it will rain, the day after it will not, and next week will be cold.' },
            {
              do: 'Say what happens the day after tomorrow',
              ask: 'Which sentence matches the forecast for the day after tomorrow (后天)?',
              replies: ['后天会下雨。', '后天不要下雨。', '后天不会下雨。'],
              right: 2,
              why: '不会 means “will not”, a negative prediction. 不要 would mean “don’t rain!”, a command.',
            },
            { do: 'Read his note', see: 'Old Zhang’s note says: “明天会下雨，我打算在家看报纸。” Tomorrow it will rain, and I plan to read the paper at home.' },
            {
              do: 'Say what he plans',
              ask: 'What does Old Zhang plan to do?',
              replies: ['Stay home and read the paper', 'Walk to the park', 'Read the paper at the teahouse'],
              right: 0,
              why: '打算 shows his plan: 在家看报纸, read the paper at home. 会下雨 is the forecast behind it.',
            },
            {
              do: 'Tell him your own plan',
              ask: 'You have decided to go to the supermarket tomorrow. Which verb says it is your decision, not a prediction?',
              replies: ['会', '过', '要'],
              right: 2,
              why: '要 shows a decision: 我明天要去超市. 会 predicts, and 过 is for experience.',
            },
          ],
          record: 'Write two plans for next week and one prediction, in pinyin: 要 or 打算, and 会.',
          after: 'A forecast with 会, a plan with 打算, a decision with 要. That is the future in Chinese.',
        },
      },
      { say: 'Forecast, plan, decision: three verbs, three attitudes to the future. Choose the one that matches how sure you are.' },
      { speak: { text: '我明天要去超市。', say: 'Wǒ míngtiān yào qù chāoshì. · woh ming-tyen yow chyew chow-shrr', means: 'Tomorrow I am going to the supermarket.' } },
      { speak: { text: '我打算明年去中国。', say: 'Wǒ dǎsuàn míngnián qù Zhōngguó. · woh dah-swahn ming-nyen chyew johng-gwoh', means: 'I plan to go to China next year.' } },
      { speak: { text: '明天会下雨。', say: 'Míngtiān huì xià yǔ. · ming-tyen hway shyah yew', means: 'It will rain tomorrow.' } },
      { translate: { ask: 'Type in pinyin: Tomorrow I am going to the supermarket.', accept: ['Wǒ míngtiān yào qù chāoshì.', 'míngtiān wǒ yào qù chāoshì', 'wǒ míngtiān dǎsuàn qù chāoshì', 'míngtiān wǒ dǎsuàn qù chāoshì', 'wǒ míngtiān huì qù chāoshì', 'wǒ míngtiān qù chāoshì', 'míngtiān wǒ qù chāoshì', '我明天要去超市', '明天我要去超市', '我明天打算去超市', '明天我打算去超市', '我明天会去超市', '我明天去超市', '明天我去超市'], hint: 'I + tomorrow + yào + go + supermarket' } },
      { translate: { ask: 'Type in pinyin: It will rain tomorrow.', accept: ['Míngtiān huì xià yǔ.', 'míngtiān yào xià yǔ', 'míngtiān xià yǔ', '明天会下雨', '明天要下雨', '明天下雨'], hint: 'tomorrow + huì + rain' } },
      { translate: { ask: 'Type in pinyin: I plan to go to China next year.', accept: ['Wǒ dǎsuàn míngnián qù Zhōngguó.', 'míngnián wǒ dǎsuàn qù zhōngguó', 'wǒ míngnián dǎsuàn qù zhōngguó', '我打算明年去中国', '明年我打算去中国', '我明年打算去中国'], hint: 'I + dǎsuàn + next year + go + China' } },
      { listen: { text: '明天不会下雨。', ask: 'What did she say?', replies: ['It will not rain tomorrow.', 'It will rain tomorrow.', 'It rained yesterday.'], right: 0, why: 'Míngtiān bú huì xià yǔ. 不会 means “will not”: a negative prediction.' } },
      { listen: { text: '我不想去。', ask: 'What does the speaker say?', replies: ['I cannot go.', 'I did not go.', 'I don’t want to go.'], right: 2, why: 'Wǒ bù xiǎng qù. 想 is “want”, and 不想 is “don’t want to”.' } },
      { note: { prompt: 'Write three sentences about next week: one with 要, one with 打算, one with 会.', example: 'Wǒ xīngqīliù yào qù chāoshì. Wǒ dǎsuàn … Xīngqīwǔ huì hěn lěng.' } },
      { pause: PAUSE },
    ],
    recap: [
      'The future has no verb ending: a time word (明天, 明年, 下个星期) plus 要, 打算 or 会.',
      '要 is a decision, 想 a wish, 打算 a plan: 我打算明年去中国. 要 … 了 means about to.',
      '会 predicts: 明天会下雨. It also means “can” (我会说中文). 可能 means maybe.',
      '不要 often means “don’t!”. To say you will not, use 不想, 不打算 or, for a prediction, 不会.',
    ],
    words: [
      { term: '要 (yào)', means: 'to be going to; to want', say: 'yow (falling)' },
      { term: '会 (huì)', means: 'will (a prediction); can (learned)', say: 'hway (falling)' },
      { term: '打算 (dǎsuàn)', means: 'to plan to', say: 'dah-swahn' },
      { term: '想 (xiǎng)', means: 'to want to; to think of', say: 'shyahng' },
      { term: '明天 (míngtiān)', means: 'tomorrow', say: 'ming-tyen' },
      { term: '明年 (míngnián)', means: 'next year', say: 'ming-nyen' },
      { term: '下个星期 (xià ge xīngqī)', means: 'next week', say: 'shyah guh sheeng-chee' },
      { term: '下雨 (xià yǔ)', means: 'to rain', say: 'shyah yew' },
      { term: '可能 (kěnéng)', means: 'maybe, possibly', say: 'kuh-nung' },
      { term: '天气 (tiānqì)', means: 'weather', say: 'tyen-chee' },
      { term: '天气预报 (tiānqì yùbào)', means: 'weather forecast', say: 'tyen-chee yew-bow' },
      { term: '后天 (hòutiān)', means: 'the day after tomorrow', say: 'hoh-tyen' },
    ],
    homework: {
      deed: 'Write next week’s plans and one forecast in Chinese',
      how: 'Open a weather app and look at tomorrow’s forecast. Write it in pinyin with 会 (明天会下雨 or 明天不会下雨). Then write three plans for the coming week: one with 要, one with 打算 and one with 不想 or 不打算. Say all four aloud. Add a time word to each (明天, 下个星期, 明年).',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'chin202-4',
    title: 'If … then …: 如果 … 就 …, and fixing plans with a friend',
    minutes: 14,
    goals: [
      'Set a condition with 如果 … 就 …',
      'Ask a friend if they are free and propose a time and place',
      'Decline politely and offer another time',
    ],
    steps: [
      {
        say: 'You can think, compare and predict. Now you put it to use: what will you do IF something happens, and how do you set a time with a real friend?',
        board: {
          title: 'If … then … and plans',
          lines: [
            '如果 … 就 … — if … then …',
            '你有空吗？ — are you free?',
            '我们 … 见面，好吗？ — shall we meet?',
            '不好意思，… — sorry, …',
          ],
        },
      },
      {
        say: '如果, rúguǒ, means if. 就, jiù, means then, and it sits right before the verb in the second half. 如果明天下雨，我就不去了.',
        board: {
          title: '如果 … 就 …',
          lines: [
            '如果明天下雨，我就不去了。',
            '   Rúguǒ míngtiān xià yǔ, wǒ jiù bú qù le.',
            '   If it rains tomorrow, then I won’t go.',
            '如果 = if · 就 = then',
          ],
        },
      },
      { phrase: { text: '如果明天下雨，我就不去了。', say: 'Rúguǒ míngtiān xià yǔ, wǒ jiù bú qù le. · roo-gwoh ming-tyen shyah yew, woh jyoh boo chyew luh', means: 'If it rains tomorrow, then I won’t go.' } },
      { say: 'The if-part comes first. 就 goes after the subject, before the verb: 我就, 我们就. In speech, 要是, yàoshi, also means if.' },
      { phrase: { text: '如果你有空，我们就一起去。', say: 'Rúguǒ nǐ yǒu kòng, wǒmen jiù yìqǐ qù. · roo-gwoh nee yoh kohng, woh-men jyoh ee-chee chyew', means: 'If you are free, then we will go together.' } },
      {
        check: {
          ask: 'Which sentence says “If it rains, I won’t go”?',
          replies: ['如果下雨，我就不去。', '如果下雨，所以我不去。', '如果下雨，但是我不去。'],
          right: 0,
          why: '如果 pairs with 就, which sits before the verb. 所以 and 但是 are for 因为 and 虽然, and do not fit an if-clause.',
        },
      },
      {
        say: 'You will also hear 的话, de huà, closing the if-part: 如果下雨的话，我就不去. It adds nothing new. It just says “if that happens”.',
        board: {
          title: 'The same “if”, in speech',
          lines: [
            '如果下雨的话，我就不去。',
            '要是下雨，我就不去。',
            '如果你有空，我们就一起去。',
            '就 sits before the verb',
          ],
        },
      },
      {
        say: 'Now the real use: setting a plan. First ask if the friend is free. 有空, yǒu kòng, means to have free time.',
        board: {
          title: 'Are you free?',
          lines: [
            '你这个周末有空吗？ Nǐ zhège zhōumò yǒu kòng ma?',
            '   Are you free this weekend?',
            '我星期六有空。 Wǒ xīngqīliù yǒu kòng.',
            '周末 = weekend · 星期六 = Saturday',
          ],
        },
      },
      { phrase: { text: '你这个周末有空吗？', say: 'Nǐ zhège zhōumò yǒu kòng ma? · nee juh-guh joh-moh yoh kohng mah', means: 'Are you free this weekend?' } },
      {
        say: 'A plan needs a time, a place and a yes. Time first, then place, then the verb: 我们星期六下午三点在茶馆见面. 见面, jiànmiàn, is to meet.',
        board: {
          title: 'Time, then place, then verb',
          lines: [
            '我们星期六下午三点在茶馆见面，',
            '好吗？',
            'Wǒmen xīngqīliù xiàwǔ sān diǎn zài cháguǎn jiànmiàn, hǎo ma?',
            'Shall we meet at 3 PM on Saturday at the teahouse?',
            '下午 xiàwǔ = afternoon · 见面 jiànmiàn = to meet',
          ],
        },
      },
      { phrase: { text: '我们星期六下午三点在茶馆见面，好吗？', say: 'Wǒmen xīngqīliù xiàwǔ sān diǎn zài cháguǎn jiànmiàn, hǎo ma?', means: 'Shall we meet at 3 PM on Saturday at the teahouse?' } },
      { say: 'End a plan with 好吗？ or 怎么样？ Your friend can say 好, 行 xíng (OK), or 没问题, méi wèntí, no problem. Short answers are normal and friendly.' },
      {
        say: 'Sometimes you must say no. Say sorry, give the reason in a few words, then offer another time: 不好意思，星期六我有事。星期天怎么样？',
        board: {
          title: 'A kind “no”, and another time',
          lines: [
            '不好意思，星期六我有事。',
            '   Bù hǎoyìsi, xīngqīliù wǒ yǒu shì.',
            '   Sorry, I have something on Saturday.',
            '那星期天怎么样？ How about Sunday?',
          ],
        },
      },
      { phrase: { text: '不好意思，星期六我有事。', say: 'Bù hǎoyìsi, xīngqīliù wǒ yǒu shì. · boo how-ee-suh, sheeng-chee-lyoh woh yoh shrr', means: 'Sorry, I have something on Saturday.' } },
      { say: 'Same rule as CHIN 102: time before the verb. Now place joins it, also before the verb: time, then place, then what you do.' },
      { say: '有事, yǒu shì, means “have something on”: busy. You do not have to say what. It is polite, clear, and everyone understands.' },
      {
        check: {
          ask: 'A friend suggests Saturday, but you are busy. Which reply declines and offers another day?',
          replies: ['星期六没问题。', '不好意思，星期六我有事。星期天怎么样？', '如果星期六，我就有事。'],
          right: 1,
          why: 'Sorry, a short reason, then another time: 星期天怎么样？ The first accepts, and the third is not a natural sentence.',
        },
      },
      {
        check: {
          ask: 'Where does 就 go in “If you have time, we will go together”?',
          replies: ['如果你有时间，就我们一起去。', '就如果你有时间，我们一起去。', '如果你有时间，我们就一起去。'],
          right: 2,
          why: '就 sits after the subject and before the verb in the second half: 我们就一起去.',
        },
      },
      { say: 'Mrs. Qiu would like to see you at the teahouse. She will work out a time with you. Use everything: free time, a plan, a kind no.' },
      {
        lab: {
          title: 'Fixing a time with Mrs. Qiu',
          at: 1,
          intro: 'Come to the teahouse table. Mrs. Qiu would like to meet again. Work out a time and a place with her.',
          steps: [
            { do: 'Hear her question', see: 'She asks: “这个周末你有空吗？” Zhège zhōumò nǐ yǒu kòng ma? Are you free this weekend?' },
            {
              do: 'Say you are free on Saturday',
              ask: 'Which reply says “I am free on Saturday”?',
              replies: ['我有空星期六。', '我星期六空有。', '我星期六有空。'],
              right: 2,
              why: 'Time first, then 有空: 我星期六有空. Chinese puts the time before the verb.',
            },
            {
              do: 'Propose a time and place',
              ask: 'Which says “Let’s meet at 3 PM on Saturday at the teahouse”?',
              replies: ['我们见面在茶馆星期六下午三点。', '我们星期六下午三点在茶馆见面。', '我们在茶馆见面星期六下午三点。'],
              right: 1,
              why: 'Time, then place, then verb: 星期六下午三点在茶馆见面. The place word 在 also comes before the verb.',
            },
            {
              do: 'Hear her answer',
              ask: 'She says 不好意思，星期六下午我有事。星期天怎么样？ What does she mean?',
              replies: ['Sorry, I am late. Saturday it is.', 'Sure, Saturday at three is fine.', 'Sorry, I am busy Saturday afternoon. How about Sunday?'],
              right: 2,
              why: '不好意思 is a polite sorry and 有事 means busy. 星期天怎么样？ offers Sunday, so she is saying no and suggesting another day.',
            },
            {
              do: 'Accept Sunday',
              ask: 'Which reply says “OK, see you Sunday”?',
              replies: ['不行，星期天见。', '星期天没问题不好意思。', '行，星期天见。'],
              right: 2,
              why: '行 means OK, and 见 here means “see you”: 星期天见. 不行 means “not OK”.',
            },
          ],
          record: 'Write a short text to a friend in pinyin: ask if they are free, propose a time and place.',
          after: 'Free time, a plan, a kind no and a new time. That is how friendships are kept going in any language.',
        },
      },
      { say: 'That finishes CHIN 202. You can say what you think, compare, plan and arrange. Next comes reading real Chinese, as it is printed.' },
      { speak: { text: '如果明天下雨，我就不去了。', say: 'Rúguǒ míngtiān xià yǔ, wǒ jiù bú qù le. · roo-gwoh ming-tyen shyah yew, woh jyoh boo chyew luh', means: 'If it rains tomorrow, then I won’t go.' } },
      { speak: { text: '你这个周末有空吗？', say: 'Nǐ zhège zhōumò yǒu kòng ma? · nee juh-guh joh-moh yoh kohng mah', means: 'Are you free this weekend?' } },
      { speak: { text: '不好意思，星期六我有事。', say: 'Bù hǎoyìsi, xīngqīliù wǒ yǒu shì. · boo how-ee-suh, sheeng-chee-lyoh woh yoh shrr', means: 'Sorry, I have something on Saturday.' } },
      { translate: { ask: 'Type in pinyin: If it rains tomorrow, I won’t go.', accept: ['Rúguǒ míngtiān xià yǔ, wǒ jiù bú qù.', '如果明天下雨，我就不去', 'míngtiān rúguǒ xià yǔ wǒ jiù bú qù', '明天如果下雨，我就不去', 'rúguǒ míngtiān xià yǔ wǒ jiù bú qù le', '如果明天下雨，我就不去了', 'míngtiān rúguǒ xià yǔ wǒ jiù bú qù le', '明天如果下雨，我就不去了', 'rúguǒ míngtiān xià yǔ de huà wǒ jiù bú qù', '如果明天下雨的话，我就不去', 'míngtiān rúguǒ xià yǔ de huà wǒ jiù bú qù', '明天如果下雨的话，我就不去', 'rúguǒ míngtiān xià yǔ de huà wǒ jiù bú qù le', '如果明天下雨的话，我就不去了', 'míngtiān rúguǒ xià yǔ de huà wǒ jiù bú qù le', '明天如果下雨的话，我就不去了', 'yàoshi míngtiān xià yǔ wǒ jiù bú qù', '要是明天下雨，我就不去', 'míngtiān yàoshi xià yǔ wǒ jiù bú qù', '明天要是下雨，我就不去', 'yàoshi míngtiān xià yǔ wǒ jiù bú qù le', '要是明天下雨，我就不去了', 'míngtiān yàoshi xià yǔ wǒ jiù bú qù le', '明天要是下雨，我就不去了', 'yàoshi míngtiān xià yǔ de huà wǒ jiù bú qù', '要是明天下雨的话，我就不去', 'yàoshi míngtiān xià yǔ de huà wǒ jiù bú qù le', '要是明天下雨的话，我就不去了', 'rúguǒ míngtiān xià yǔ wǒ bú qù', '如果明天下雨，我不去', 'rúguǒ míngtiān xià yǔ wǒ bú qù le', '如果明天下雨，我不去了'], hint: 'rúguǒ + tomorrow rain, I jiù + not go' } },
      { translate: { ask: 'Type in pinyin: Are you free this weekend?', accept: ['Nǐ zhège zhōumò yǒu kòng ma?', 'zhège zhōumò nǐ yǒu kòng ma', 'nǐ zhè zhōumò yǒu kòng ma', 'zhè zhōumò nǐ yǒu kòng ma', 'nǐ zhōumò yǒu kòng ma', '你这个周末有空吗', '这个周末你有空吗', '你这周末有空吗', '这周末你有空吗', '你周末有空吗'], hint: 'you + this weekend + yǒu kòng + ma' } },
      { translate: { ask: 'Type in pinyin: Sorry, I am busy on Saturday.', accept: ['Bù hǎoyìsi, xīngqīliù wǒ yǒu shì.', '不好意思，星期六我有事', 'bù hǎoyìsi xīngqīliù wǒ hěn máng', '不好意思，星期六我很忙', 'bù hǎoyìsi wǒ xīngqīliù yǒu shì', '不好意思，我星期六有事', 'bù hǎoyìsi wǒ xīngqīliù hěn máng', '不好意思，我星期六很忙', 'duìbuqǐ xīngqīliù wǒ yǒu shì', '对不起，星期六我有事', 'duìbuqǐ xīngqīliù wǒ hěn máng', '对不起，星期六我很忙', 'duìbuqǐ wǒ xīngqīliù yǒu shì', '对不起，我星期六有事', 'duìbuqǐ wǒ xīngqīliù hěn máng', '对不起，我星期六很忙'], hint: 'bù hǎoyìsi + Saturday + I + yǒu shì' } },
      { listen: { text: '如果你有空，我们就一起去。', ask: 'What does the speaker say?', replies: ['If you are free, we will go together.', 'If you go, I will be free.', 'We went together yesterday.'], right: 0, why: 'Rúguǒ nǐ yǒu kòng, wǒmen jiù yìqǐ qù. 如果 … 就 …: if you are free, then we go together.' } },
      { listen: { text: '我们星期六下午三点见面，好吗？', ask: 'What is he proposing?', replies: ['Meeting on Sunday at three', 'Meeting on Saturday at three', 'Meeting on Saturday morning'], right: 1, why: 'Wǒmen xīngqīliù xiàwǔ sān diǎn jiànmiàn, hǎo ma? Saturday, 3 PM, and he asks “shall we?”' } },
      { note: { prompt: 'Write a text exchange with a friend in pinyin: they ask if you are free, you decline kindly and offer another day.', example: 'Nǐ xīngqīliù yǒu kòng ma? — Bù hǎoyìsi, wǒ yǒu shì. Xīngqītiān zěnmeyàng?' } },
      { pause: PAUSE },
    ],
    recap: [
      '如果 … 就 …: the if-part first, and 就 right before the verb of the result. 要是 and 的话 are said too.',
      'To fix a plan: 你有空吗？ then time, place, verb, and 好吗？ 好, 行 or 没问题 says yes.',
      'Time words come before place words, and both before the verb: 星期六下午三点在茶馆见面.',
      'A kind no: 不好意思, a short reason (我有事), and another time (星期天怎么样？).',
    ],
    words: [
      { term: '如果 (rúguǒ)', means: 'if', say: 'roo-gwoh' },
      { term: '就 (jiù)', means: 'then, right away (before the verb)', say: 'jyoh (falling)' },
      { term: '要是 (yàoshi)', means: 'if (spoken)', say: 'yow-shrr' },
      { term: '的话 (de huà)', means: 'if (closes the if-part)', say: 'duh hwah' },
      { term: '有空 (yǒu kòng)', means: 'to have free time', say: 'yoh kohng' },
      { term: '周末 (zhōumò)', means: 'weekend', say: 'joh-moh' },
      { term: '星期六 (xīngqīliù)', means: 'Saturday', say: 'sheeng-chee-lyoh' },
      { term: '下午 (xiàwǔ)', means: 'afternoon', say: 'shyah-woo' },
      { term: '见面 (jiànmiàn)', means: 'to meet', say: 'jyen-myen' },
      { term: '茶馆 (cháguǎn)', means: 'teahouse', say: 'chah-gwahn' },
      { term: '行 (xíng)', means: 'OK, all right', say: 'sheeng (rising)' },
      { term: '没问题 (méi wèntí)', means: 'no problem', say: 'may wun-tee' },
      { term: '有事 (yǒu shì)', means: 'to have something on, to be busy', say: 'yoh shrr' },
      { term: '不好意思 (bù hǎoyìsi)', means: 'sorry; excuse me', say: 'boo how-ee-suh' },
    ],
    homework: {
      deed: 'Fix a plan with a friend, in Chinese',
      how: 'Choose a real plan you could make this week (coffee, a walk, a study session). Write the whole exchange in pinyin, four to six lines: ask if they are free (你有空吗？), propose a time and place, have them say no with 不好意思 and offer a new time, and accept (行 or 没问题). Add one line with 如果 … 就 … about the weather or your day. Say both parts aloud.',
    },
  },
];

export const EXAM = [
  {
    ask: 'Which sentence gives an opinion: “I think this tea is delicious”?',
    replies: ['这个茶很好喝觉得我。', '我觉得这个茶很好喝。', '觉得很好喝我这个茶。', '我这个茶觉得很好喝。'],
    right: 1,
    why: '我觉得 comes first, then a whole sentence: 我觉得这个茶很好喝.',
  },
  {
    ask: 'Which sentence says “Because it was too expensive, I did not buy it”?',
    replies: ['虽然太贵，所以我没买。', '因为太贵，但是我没买。', '虽然太贵，但是我没买。', '因为太贵，所以我没买。'],
    right: 3,
    why: '因为 (because) pairs with 所以 (so). 虽然 pairs with 但是 and expresses a contrast.',
  },
  {
    ask: 'Which sentence says “Although it is far, I like it”?',
    replies: ['虽然很远，但是我喜欢。', '因为很远，但是我喜欢。', '因为很远，所以我喜欢。', '虽然很远，所以我喜欢。'],
    right: 0,
    why: '虽然 … 但是 … expresses a contrast: far, yet liked. 所以 would make the distance the reason for liking it.',
  },
  {
    ask: 'Which sentence says “Shall we meet at the teahouse at 3 PM on Saturday?”',
    replies: ['我们见面在茶馆星期六下午三点，好吗？', '我们在茶馆见面星期六下午三点，好吗？', '我们星期六下午三点在茶馆见面，好吗？', '我们星期六见面下午三点在茶馆，好吗？'],
    right: 2,
    why: 'Time first, then the place with 在, then the verb last: 星期六下午三点在茶馆见面. Putting the time or the place after 见面 is wrong.',
  },
  {
    ask: 'Which sentence says “This tea is much more expensive than that tea”?',
    replies: ['这个茶比那个茶很贵。', '这个茶比那个茶得多贵。', '这个茶比那个茶贵得多。', '这个茶得多比那个茶贵。'],
    right: 2,
    why: 'The amount goes after the adjective: 贵得多. No 很, and 得多 does not come before the adjective.',
  },
  {
    ask: 'How do you say “I am not as tall as he is”?',
    replies: ['我没有他高。', '我不比他很高。', '我比他不高。', '我不跟他高。'],
    right: 0,
    why: 'For “not as … as” use 没有: 我没有他高. 不比 means something different.',
  },
  {
    ask: 'Your phone is the same as your friend’s. Which sentence says so?',
    replies: ['我的手机比你的一样。', '我的手机最你的一样。', '我的手机一样跟你的。', '我的手机跟你的一样。'],
    right: 3,
    why: 'A 跟 B 一样 means “A is the same as B”. 比 compares, so it does not fit here.',
  },
  {
    ask: 'A friend says 你不要去！ What does that mean?',
    replies: ['You did not go.', 'You will not go.', 'Don’t go!', 'You don’t want to go.'],
    right: 2,
    why: '不要 is a command: don’t! To say you will not, use 不想 or 不打算.',
  },
  {
    ask: 'Which sentence is a forecast, and not a plan?',
    replies: ['我打算明年去中国。', '明天会下雨。', '我明天要去超市。', '我想去中国。'],
    right: 1,
    why: '会 predicts what will happen. 打算 and 要 are about the speaker’s own plans, and 想 is a wish.',
  },
  {
    ask: 'Which sentence says “If you are free, we will go together”?',
    replies: ['如果你有空，所以我们一起去。', '如果你有空，但是我们一起去。', '如果你有空，就我们一起去。', '如果你有空，我们就一起去。'],
    right: 3,
    why: '如果 pairs with 就, which goes after the subject and before the verb: 我们就一起去.',
  },
];
