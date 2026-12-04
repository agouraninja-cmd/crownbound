// CHIN 104 — Getting Around in Chinese. Professor Meilin Ouyang, the Four Tones
// Room in the Moon Gate Pavilion. The fourth Mandarin class: where things are
// (在, 哪儿, 上, 下, 里, 旁边), asking the way (怎么走, 往前走, 左拐, 右拐),
// subway, bus, taxi and train (坐, 从 … 到 …, 多长时间), and the signs a
// traveler must read (出口, 入口, 地铁站, 东 南 西 北). Simplified characters, as
// used in mainland China. A `say` line gives the pinyin first, then a
// plain-letter respelling; pinyin shows the tone changes you actually hear for
// 一 and 不, not for the third tone. The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'chin104-1',
    title: 'Where is it? 在, 哪儿 and 上, 下, 里, 旁边',
    minutes: 14,
    goals: [
      'Say where something is with 在',
      'Ask “where?” with 哪儿',
      'Use 上, 下, 里 and 旁边 to place things',
    ],
    steps: [
      {
        say: 'Welcome back. You can order, count and bargain. Today you find things and places. Next time you ask the way. First: where is it?',
        board: {
          title: 'CHIN 104 · Getting Around',
          lines: [
            '在 zài — to be at, in or on',
            '哪儿 nǎr — where?',
            '上 下 里 旁边 — on, under, in, beside',
            'Today: find things. Next: find your way.',
          ],
        },
      },
      {
        say: '在 zài means to be at a place. Say the thing, then 在, then where. 我在家: I am at home. 在 is a verb, so there is no 是 before it.',
        board: {
          title: 'Thing + 在 + place',
          lines: [
            '我在家。 Wǒ zài jiā.  I am at home.',
            '洗手间在那儿。 Xǐshǒujiān zài nàr.',
            '   The restroom is over there.',
            '这儿 zhèr here · 那儿 nàr there',
            'No 是: not 我是在家',
          ],
        },
      },
      { say: 'Point as you say it. 这儿, zhèr, is “here”, close to you. 那儿, nàr, is “there”, far from you. Chinese speakers point when they say them.' },
      { phrase: { text: '我在这儿。', say: 'Wǒ zài zhèr. · wuh dzigh jar', means: 'I am here.' } },
      {
        say: 'To ask where, put 哪儿 nǎr where the answer will go, just as 什么 stayed in place. Some people say 哪里, nǎlǐ. It means the same.',
        board: {
          title: '哪儿 nǎr — where?',
          lines: [
            '洗手间在哪儿？ Xǐshǒujiān zài nǎr?',
            '   Where is the restroom?',
            '在那儿。 Zài nàr.  Over there.',
            '哪儿 nǎr = 哪里 nǎlǐ',
            '哪 nǎ (low) asks · 那 nà (falling) points',
          ],
        },
      },
      { phrase: { text: '洗手间在哪儿？', say: 'Xǐshǒujiān zài nǎr? · shee-show-jyen dzigh nar', means: 'Where is the restroom?' } },
      { speak: { text: '洗手间在哪儿？', say: 'Xǐshǒujiān zài nǎr? · shee-show-jyen dzigh nar', means: 'Where is the restroom?' } },
      {
        check: {
          ask: 'You hear a low, dipping nǎr in a question. Which word was it?',
          replies: ['那儿 nàr, over there', '哪儿 nǎr, where', '这儿 zhèr, here'],
          right: 1,
          why: 'The low dipping nǎ is “which” or “where”, so it asks. 那 nà falls sharply and points: “that” or “there”.',
        },
      },
      { say: 'You will ask 哪儿 all day in a Chinese city. Where is the bank, where is the exit, where is my friend. It is the first word to master.' },
      { say: 'Sing the pair. Nǎr? Nàr. Question low and dipping, answer sharp and falling. If you keep them apart in your ear, the asking stays easy.' },
      {
        say: 'To say on, in or under, put 上, 里 or 下 AFTER the place. English puts “on” first. Chinese puts it last.',
        board: {
          title: 'Place words go after the noun',
          lines: [
            '桌子上 zhuōzi shàng — on the table',
            '书包里 shūbāo lǐ — in the backpack',
            '桌子下 zhuōzi xià — under the table',
            '银行旁边 yínháng pángbiān — beside the bank',
            '上 up, on · 下 down, under · 里 inside',
          ],
        },
      },
      { say: 'In everyday speech 里 is often light, almost “li”. And 旁边 is beside, next to. It stands as it is, with no extra word.' },
      { phrase: { text: '手机在桌子上。', say: 'Shǒujī zài zhuōzi shàng. · show-jee dzigh jwoh-dzuh shahng', means: 'The phone is on the table.' } },
      { phrase: { text: '超市在银行旁边。', say: 'Chāoshì zài yínháng pángbiān. · chow-shrr dzigh een-hahng pahng-byen', means: 'The supermarket is beside the bank.' } },
      { say: 'These are the building blocks of every direction you will hear. Say the pair of place words slowly: shàng, xià. Up and down, high and low.' },
      { speak: { text: '手机在书包里。', say: 'Shǒujī zài shūbāo lǐ. · show-jee dzigh shoo-bow lee', means: 'The phone is in the backpack.' } },
      { speak: { text: '超市在银行旁边。', say: 'Chāoshì zài yínháng pángbiān. · chow-shrr dzigh een-hahng pahng-byen', means: 'The supermarket is beside the bank.' } },
      {
        check: {
          ask: 'Which sentence says “The phone is in the backpack”?',
          replies: ['手机在书包里。', '手机里在书包。', '手机在里书包。'],
          right: 0,
          why: 'Thing + 在 + place + 里: 手机在书包里. The place word 里 always comes after the noun it belongs to.',
        },
      },
      {
        say: 'There is a second pattern, the other way round. Start with the place, then 有: 桌子上有一本书. On the table there is a book.',
        board: {
          title: '在 or 有?',
          lines: [
            '书在桌子上。 The book is on the table.',
            '   (you both know which book)',
            '桌子上有一本书。 On the table: a book.',
            '   (a new thing you notice)',
            '在: thing + 在 + place · 有: place + 有 + thing',
          ],
        },
      },
      {
        check: {
          ask: 'You walk in and notice a book on the table you did not know about. Which fits?',
          replies: ['书在桌子上。', '桌子上有书在。', '桌子上有一本书。'],
          right: 2,
          why: 'A new thing in a place: place + 有 + thing. 书在桌子上 is for a book you both already know about.',
        },
      },
      { say: '有 you know from CHIN 102: to have. Here it also means “there is”. Chinese uses one verb where English uses two.' },
      { say: 'Let me show you. At the demonstration table I have put things in different places. Tell me where each one is, in Chinese.' },
      {
        lab: {
          title: 'Where is everything?',
          at: 0,
          intro: 'Come to the demonstration table. A book, a phone and a backpack are in different places. Say where each one is.',
          steps: [
            { do: 'Look at the table', see: 'A book lies on top of the table. A backpack sits under it. A phone is tucked inside the backpack. A cup stands next to the book.' },
            {
              do: 'Say where the book is',
              ask: 'Where is the book?',
              replies: ['书在桌子下。', '书在桌子上。', '书在书包里。'],
              right: 1,
              why: 'The book lies on top: 桌子上. Under the table is where the backpack is, and the phone is inside it.',
            },
            {
              do: 'Say where the phone is',
              ask: 'Where is the phone?',
              replies: ['手机在书包里。', '手机在桌子上。', '手机在书旁边。'],
              right: 0,
              why: 'The phone is tucked inside the backpack: 书包里. 里 means inside.',
            },
            {
              do: 'Ask where the backpack is',
              ask: 'Which question asks where the backpack is?',
              replies: ['书包有哪儿？', '书包是哪儿？', '书包在哪儿？'],
              right: 2,
              why: 'Thing + 在 + 哪儿: 书包在哪儿？ The answer goes where 哪儿 stood: 在桌子下.',
            },
            { do: 'Point at the cup', see: 'You point beside the book and say “杯子在书旁边”. 杯子 (cup) is a new word, but 旁边 works after any noun you know.' },
          ],
          record: 'Pick three things in the room you are in and write where each one is, in pinyin.',
          after: 'Thing, 在, place, and the place word last. That one pattern finds almost anything.',
        },
      },
      { say: 'Good. You described a scene without once saying “is”. Chinese leans on 在 and 有 to do all the work.' },
      { note: { prompt: 'Write five things in your room and where each is: X zài … shàng / lǐ / xià / pángbiān.', example: 'shǒujī zài zhuōzi shàng; shūbāo zài zhuōzi xià' } },
      { translate: { ask: 'Type in pinyin: The restroom is over there.', accept: ['Xǐshǒujiān zài nàr.', 'xishoujian zai nar', 'xǐshǒujiān zài nàlǐ', '洗手间在那儿', '洗手间在那里'], hint: 'restroom + zài + over there' } },
      { translate: { ask: 'Type in pinyin: The phone is on the table.', accept: ['Shǒujī zài zhuōzi shàng.', 'shouji zai zhuozi shang', '手机在桌子上', 'shǒujī zài zhuōzishang', 'shǒujī zài zhuōzi shàngmian', '手机在桌子上面'], hint: 'phone + zài + table + shàng' } },
      { translate: { ask: 'Type in pinyin: Where is the bank?', accept: ['Yínháng zài nǎr?', 'yinhang zai nar', 'yínháng zài nǎlǐ', '银行在哪儿', '银行在哪里'], hint: 'bank + zài + where' } },
      { listen: { text: '超市在银行旁边。', ask: 'Where is the supermarket?', replies: ['In the bank', 'Under the bank', 'Beside the bank'], right: 2, why: 'Chāoshì zài yínháng pángbiān: the supermarket is beside the bank. 旁边 is beside.' } },
      { listen: { text: '手机在书包里。', ask: 'Where is the phone?', replies: ['On the backpack', 'In the backpack', 'Under the table'], right: 1, why: 'Shǒujī zài shūbāo lǐ: the phone is in the backpack. 里 is inside.' } },
      { pause: PAUSE },
    ],
    recap: [
      'Thing + 在 + place says where it is: 洗手间在那儿. No 是.',
      '哪儿 asks where, and the answer goes in its place: 银行在哪儿？ 在那儿.',
      'Place words come after the noun: 桌子上, 书包里, 桌子下; 旁边 means beside.',
      '在 is for something known; place + 有 is for something new: 桌子上有一本书.',
    ],
    words: [
      { term: '在 (zài)', means: 'to be at, in or on', say: 'dzigh (falling)' },
      { term: '哪儿 (nǎr)', means: 'where', say: 'nar (low)' },
      { term: '这儿 (zhèr)', means: 'here', say: 'jar (falling)' },
      { term: '那儿 (nàr)', means: 'there', say: 'nar (falling)' },
      { term: '上 (shàng)', means: 'on; up', say: 'shahng (falling)' },
      { term: '下 (xià)', means: 'under; down', say: 'shyah (falling)' },
      { term: '里 (lǐ)', means: 'inside; in', say: 'lee (low, often light)' },
      { term: '旁边 (pángbiān)', means: 'beside, next to', say: 'pahng-byen' },
      { term: '桌子 (zhuōzi)', means: 'table', say: 'jwoh-dzuh' },
      { term: '书包 (shūbāo)', means: 'backpack, school bag', say: 'shoo-bow' },
      { term: '手机 (shǒujī)', means: 'mobile phone', say: 'show-jee' },
      { term: '洗手间 (xǐshǒujiān)', means: 'restroom', say: 'shee-show-jyen' },
      { term: '银行 (yínháng)', means: 'bank', say: 'een-hahng' },
      { term: '超市 (chāoshì)', means: 'supermarket', say: 'chow-shrr' },
    ],
    homework: {
      deed: 'Say where ten things in your home are, in Chinese',
      how: 'Walk around your room and write ten sentences with 在 and 上, 下, 里 or 旁边, such as 手机在桌子上. Then put a sticky note on three objects with their pinyin (for example zhuōzi on the table). Say all ten sentences aloud, pointing at each thing as you go.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'chin104-2',
    title: 'Asking the way: 怎么走?, 往前走, 左拐, 右拐',
    minutes: 14,
    goals: [
      'Ask how to get somewhere with 去 … 怎么走？',
      'Follow directions: go straight, turn left, turn right',
      'Repeat directions back to check them',
    ],
    steps: [
      {
        say: 'This is the most useful sentence on any trip: how do I get there? In Chinese: 去 and the place, then 怎么走. Always start with 请问.',
        board: {
          title: 'Asking the way',
          lines: [
            '去 qù — to go (to)',
            '怎么走？ zěnme zǒu? — how do I get there?',
            '请问，去银行怎么走？',
            '   Qǐngwèn, qù yínháng zěnme zǒu?',
            '   Excuse me, how do I get to the bank?',
          ],
        },
      },
      { phrase: { text: '请问，去银行怎么走？', say: 'Qǐngwèn, qù yínháng zěnme zǒu? · cheeng-wun, chyew een-hahng dzun-muh dzoh', means: 'Excuse me, how do I get to the bank?' } },
      { speak: { text: '请问，去银行怎么走？', say: 'Qǐngwèn, qù yínháng zěnme zǒu? · cheeng-wun, chyew een-hahng dzun-muh dzoh', means: 'Excuse me, how do I get to the bank?' } },
      { say: '怎么 zěnme means how. Like 什么 and 哪儿, it sits where the answer goes. 走 zǒu is to walk, to go along a route. It also means to leave.' },
      {
        say: 'The answer comes in short pieces. Four moves cover most of what people will tell you. Listen for them, and ignore the rest.',
        board: {
          title: 'The way: four moves',
          lines: [
            '往前走 wǎng qián zǒu — go straight ahead',
            '一直走 yìzhí zǒu — keep going straight',
            '左拐 zuǒ guǎi — turn left (往左拐)',
            '右拐 yòu guǎi — turn right (往右拐)',
            '往 wǎng = toward · 拐 guǎi = to turn',
          ],
        },
      },
      { say: 'Keep left and right apart by ear. 左 zuǒ dips low, and 右 yòu drops sharply. Two low tones in a row, as in 左拐, make the first rise: zuó guǎi.' },
      { say: 'If someone points instead of speaking, that is normal. Look where the hand goes, then say the direction aloud, as in 往前走, to confirm it.' },
      { say: 'You will also hear 转, zhuǎn, “turn”, as in 左转. Phone maps use it, and so do many people. 拐 is just as common in speech.' },
      { phrase: { text: '一直往前走。', say: 'Yìzhí wǎng qián zǒu. · ee-jrr wahng chyen dzoh', means: 'Keep going straight ahead.' } },
      { phrase: { text: '往左拐。', say: 'Wǎng zuǒ guǎi. · wahng dzwoh gwigh', means: 'Turn left.' } },
      { phrase: { text: '往右拐。', say: 'Wǎng yòu guǎi. · wahng yoh gwigh', means: 'Turn right.' } },
      { speak: { text: '往左拐。', say: 'Wǎng zuǒ guǎi. · wahng dzwoh gwigh', means: 'Turn left.' } },
      { speak: { text: '往右拐。', say: 'Wǎng yòu guǎi. · wahng yoh gwigh', means: 'Turn right.' } },
      {
        check: {
          ask: 'A helper says 往右拐. Which way do you turn?',
          replies: ['Left', 'Right', 'Straight on'],
          right: 1,
          why: '右 yòu is right and 左 zuǒ is left. A trick: raise your right hand as you say yòu, and your left as you say zuǒ.',
        },
      },
      {
        say: 'Give landmarks. 路口 lùkǒu is an intersection. 红绿灯 hónglǜdēng is the traffic light. 到 dào means to reach. First reach it, then turn.',
        board: {
          title: 'Landmarks and “reach”',
          lines: [
            '到红绿灯，往左拐。 Dào hónglǜdēng, wǎng zuǒ guǎi.',
            '   At the traffic light, turn left.',
            '到路口，往右拐。 Dào lùkǒu, wǎng yòu guǎi.',
            '   At the intersection, turn right.',
            '到了。 Dào le.  You’re there.',
          ],
        },
      },
      { phrase: { text: '到红绿灯，往左拐。', say: 'Dào hónglǜdēng, wǎng zuǒ guǎi. · dow hong-lyew-dung, wahng dzwoh gwigh', means: 'At the traffic light, turn left.' } },
      { speak: { text: '到路口，往右拐。', say: 'Dào lùkǒu, wǎng yòu guǎi. · dow loo-koh, wahng yoh gwigh', means: 'At the intersection, turn right.' } },
      {
        say: 'Notice the order. Chinese tells you the steps in the order you do them: reach the light, then turn. Hear it in order, and you can walk it in order.',
        board: {
          title: 'A full set of directions',
          lines: [
            '请问，去地铁站怎么走？',
            '一直往前走，到红绿灯，往右拐。',
            '不远，很近。 对吗？  对！',
            'Ask · go straight · turn at the light · check',
          ],
        },
      },
      { say: 'After the turn, people often finish with 就到了, jiù dào le: “and you’re there”. You do not need to say it. Just recognize it when you hear it.' },
      { say: 'How far? 远 yuǎn is far, and 近 jìn is near. Ask 远不远？ That is the A-not-A question from last class. Answer 不远, or 很近: very near.' },
      {
        check: {
          ask: 'You ask 远不远？ and she says 不远，很近。 What does she mean?',
          replies: ['It is very far.', 'It is not far, very near.', 'It is closed.'],
          right: 1,
          why: '远 is far, and 不远 is not far. 很近 adds that it is very near. 远不远 is an A-not-A question: far or not?',
        },
      },
      { say: 'Repeating back is polite. It shows you listened, and it gives the helper a chance to fix a mistake. Native speakers do it too, with 对吗？' },
      { say: 'Come to the demonstration table. I have drawn a little town on a map, with a token for you. We will walk it one instruction at a time.' },
      {
        lab: {
          title: 'Walking the town map',
          at: 0,
          intro: 'Come to the demonstration table. A small town map lies here, and a token for you. Walk it as I give directions.',
          steps: [
            { do: 'Put the token at the bottom of the map', see: 'The map shows one street running north. At the first crossing is a traffic light, with a bank down the cross street to the left, a supermarket to the right, and the subway station at the end of the main street.' },
            {
              do: 'Hear: 一直往前走，到红绿灯，往左拐。',
              ask: 'You reach the light and turn left. What do you reach?',
              replies: ['The bank', 'The supermarket', 'Back where you began'],
              right: 0,
              why: 'The bank is down the cross street on the left, so 往左拐 takes you there. The supermarket is on the right.',
            },
            {
              do: 'Hear: 到红绿灯，往右拐。',
              ask: 'You do that. Where do you end up?',
              replies: ['The subway station', 'The supermarket', 'The bank'],
              right: 1,
              why: 'Turn right at the light, and the supermarket is down the cross street on the right.',
            },
            {
              do: 'Plan your own words',
              ask: 'How do you say “Turn left at the light”?',
              replies: ['往左拐，到红绿灯。', '到红绿灯，往左拐。', '红绿灯往左到拐。'],
              right: 1,
              why: 'Steps come in the order you do them: reach the light (到红绿灯), then turn (往左拐).',
            },
            { do: 'Repeat the route back', see: 'You say: 一直往前走，到红绿灯，往左拐，对吗？ She nods: “对！” Repeating the directions back is the safest habit in any language.' },
          ],
          record: 'Write the directions from your front door to the nearest corner, in pinyin, in three short pieces.',
          after: 'Short pieces, in order. You listen for the turns and repeat them back. That is the whole skill.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how do you ask the way, and how do you check the answer?',
          look: ['请问', '怎么走', '往', '拐', '对吗', 'repeat'],
          model: 'Start with 请问, then 去 + the place + 怎么走. Listen for 往前走, 左拐 and 右拐, then repeat the directions back and ask 对吗？',
        },
      },
      { translate: { ask: 'Type in pinyin: Excuse me, how do I get to the bank?', accept: ['Qǐngwèn, qù yínháng zěnme zǒu?', 'qingwen qu yinhang zenme zou', '请问去银行怎么走'], hint: 'qǐngwèn + go + bank + how + walk' } },
      { translate: { ask: 'Type in pinyin: Turn left.', accept: ['Wǎng zuǒ guǎi.', 'zuǒ guǎi', 'wang zuo guai', '往左拐', '左拐', 'zuǒ zhuǎn', 'wǎng zuǒ zhuǎn'], hint: 'toward + left + turn' } },
      { translate: { ask: 'Type in pinyin: Go straight ahead.', accept: ['Wǎng qián zǒu.', 'yìzhí wǎng qián zǒu', 'yìzhí zǒu', 'wang qian zou', '往前走', '一直走', '一直往前走'], hint: 'toward + front + walk' } },
      { listen: { text: '到红绿灯，往右拐。', ask: 'What should you do?', replies: ['Turn left at the light', 'Go straight past the light', 'Turn right at the light'], right: 2, why: 'Dào hónglǜdēng, wǎng yòu guǎi: reach the traffic light, then turn right. 右 yòu is right.' } },
      { listen: { text: '不远，很近。', ask: 'What did she say?', replies: ['It is very far', 'It is not far, very near', 'Take a taxi'], right: 1, why: 'Bù yuǎn, hěn jìn: not far, very near.' } },
      { pause: PAUSE },
    ],
    recap: [
      'Ask: 请问，去 + place + 怎么走？ Start with 请问 and end with 谢谢.',
      'Listen for four moves: 往前走, 一直走, 左拐, 右拐; steps come in the order you do them.',
      'To = 到, a landmark = 红绿灯 or 路口: 到红绿灯，往左拐.',
      'Repeat the route back and ask 对吗？ To ask how far: 远不远？',
    ],
    words: [
      { term: '怎么 (zěnme)', means: 'how', say: 'dzun-muh' },
      { term: '走 (zǒu)', means: 'to walk; to go; to leave', say: 'dzoh (low)' },
      { term: '去 (qù)', means: 'to go (to)', say: 'chyew (falling)' },
      { term: '往 (wǎng)', means: 'toward', say: 'wahng (low)' },
      { term: '近 (jìn)', means: 'near, close', say: 'jeen (falling)' },
      { term: '左 (zuǒ)', means: 'left', say: 'dzwoh (low)' },
      { term: '右 (yòu)', means: 'right', say: 'yoh (falling)' },
      { term: '拐 (guǎi)', means: 'to turn', say: 'gwigh (low)' },
      { term: '一直 (yìzhí)', means: 'straight on, all the way', say: 'ee-jrr' },
      { term: '红绿灯 (hónglǜdēng)', means: 'traffic light', say: 'hong-lyew-dung' },
      { term: '路口 (lùkǒu)', means: 'intersection', say: 'loo-koh' },
      { term: '到 (dào)', means: 'to reach, to arrive', say: 'dow (falling)' },
      { term: '远 (yuǎn)', means: 'far', say: 'ywen (low)' },
      { term: '对 (duì)', means: 'right, correct', say: 'dway (falling)' },
    ],
    homework: {
      deed: 'Give directions to a place you know, in Chinese, out loud',
      how: 'Choose a route you know well, such as your front door to the nearest shop. Write four or five steps in pinyin using 请问, 往前走, 到 … 往左 or 右拐, and 到了. Walk the route while saying it aloud, or read it to a friend who follows it by pointing on a map.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'chin104-3',
    title: 'Subway, bus, taxi and train: 坐, 从 … 到 …, 多长时间',
    minutes: 14,
    goals: [
      'Say how you travel with 坐',
      'Say where from and to with 从 … 到 …',
      'Ask and answer how long it takes with 多长时间',
    ],
    steps: [
      {
        say: 'Now, how will you go? In Chinese you do not “take” a vehicle, you “sit” it. 坐 zuò means to sit, and also to ride.',
        board: {
          title: '坐 zuò — to ride',
          lines: [
            '坐地铁 zuò dìtiě — take the subway',
            '坐公交车 zuò gōngjiāochē — take the bus',
            '坐出租车 zuò chūzūchē — take a taxi',
            '坐火车 zuò huǒchē — take a train',
            '坐高铁 zuò gāotiě — take a high-speed train',
          ],
        },
      },
      { phrase: { text: '我坐地铁。', say: 'Wǒ zuò dìtiě. · wuh dzwoh dee-tyeh', means: 'I take the subway.' } },
      { phrase: { text: '我坐出租车去机场。', say: 'Wǒ zuò chūzūchē qù jīchǎng. · wuh dzwoh choo-dzoo-chuh chyew jee-chahng', means: 'I take a taxi to the airport.' } },
      { speak: { text: '我坐出租车去机场。', say: 'Wǒ zuò chūzūchē qù jīchǎng. · wuh dzwoh choo-dzoo-chuh chyew jee-chahng', means: 'I take a taxi to the airport.' } },
      { say: 'High-speed trains, 高铁 gāotiě, connect most big Chinese cities. To buy a train ticket there you show your passport, because tickets carry a name.' },
      {
        say: 'To say where you travel from and to, use 从 cóng for “from” and 到 dào for “to”. First the starting point, then the end.',
        board: {
          title: 'From … to …',
          lines: [
            '从 cóng — from · 到 dào — to, until',
            '从家到银行 cóng jiā dào yínháng',
            '   from home to the bank',
            '从这儿到机场，我坐出租车。',
            '   From here to the airport, I take a taxi.',
          ],
        },
      },
      { say: 'Nothing here is hard to say, but order is everything. Chinese puts the starting point first and the ending point second, then the way you go.' },
      { say: 'Same rule as CHIN 102, where time came before the verb. Setting first, action last: from where, to where, then what you do.' },
      { phrase: { text: '从这儿到机场，我坐出租车。', say: 'Cóng zhèr dào jīchǎng, wǒ zuò chūzūchē. · tsong jar dow jee-chahng, wuh dzwoh choo-dzoo-chuh', means: 'From here to the airport, I take a taxi.' } },
      { speak: { text: '从家到银行', say: 'Cóng jiā dào yínháng · tsong jyah dow een-hahng', means: 'From home to the bank' } },
      {
        check: {
          ask: 'What does 从机场到火车站 mean?',
          replies: ['From the train station to the airport', 'From the airport to the train station', 'Between the airport and a bus'],
          right: 1,
          why: '从 marks where you start, and 到 where you end. 机场 is the airport and 火车站 the train station.',
        },
      },
      {
        say: 'How long does it take? 要多长时间？ Here 要 means “takes” or “needs”. It is the same 要 that meant “want” in CHIN 103.',
        board: {
          title: '要多长时间？ How long does it take?',
          lines: [
            '要多长时间？ Yào duō cháng shíjiān?',
            '要二十分钟。 Yào èrshí fēnzhōng.  Twenty minutes.',
            '要一个小时。 Yào yí gè xiǎoshí.  An hour.',
            '要两个小时。 Yào liǎng gè xiǎoshí.  Two hours.',
            '半个小时 bàn gè xiǎoshí — half an hour',
          ],
        },
      },
      { say: '分钟 fēnzhōng, minutes, takes no measure word. 小时 xiǎoshí, hours, is usually counted with 个: 一个小时, 两个小时. Say 两, not 二.' },
      {
        check: {
          ask: 'How do you say “one hour” in Chinese?',
          replies: ['一分钟', '一个小时', '一个分钟', '两个小时'],
          right: 1,
          why: '小时 is counted with 个, so 一个小时. 一分钟 is one minute, and 分钟 takes no measure word. 两个小时 would be two hours.',
        },
      },
      { phrase: { text: '从这儿到机场要多长时间？', say: 'Cóng zhèr dào jīchǎng yào duō cháng shíjiān? · tsong jar dow jee-chahng yow dwoh chahng shrr-jyen', means: 'How long does it take from here to the airport?' } },
      { speak: { text: '要四十分钟。', say: 'Yào sìshí fēnzhōng. · yow suh-shrr fun-jong', means: 'It takes forty minutes.' } },
      {
        solve: {
          title: 'Journey time',
          prompt: 'The subway to the airport takes 二十分钟 (20 minutes). The ride back by taxi takes 四十分钟 (40 minutes). How many minutes is the round trip?',
          answer: 60,
          unit: 'minutes',
          accept: ['六十', 'liùshí', 'liushi', '一个小时', '60 minutes'],
          hints: ['Add the two journeys together.', '20 + 40.'],
          solution: 'Going takes 20 minutes and coming back takes 40. 20 + 40 = 60 minutes, which is 一个小时, yí gè xiǎoshí: one hour.',
          after: 'Sixty minutes, 一个小时. Notice how quickly the numbers come now.',
        },
      },
      {
        say: 'On a bus or in a taxi you need two more words. 上车 shàng chē is to get on, and 下车 xià chē is to get off. You know 上 and 下 from last lesson.',
        board: {
          title: 'Getting on and off',
          lines: [
            '上车 shàng chē — get on (a vehicle)',
            '下车 xià chē — get off',
            '师傅，我去机场。 Shīfu, wǒ qù jīchǎng.',
            '   Driver, I’m going to the airport.',
            '师傅，我在这儿下车。 Shīfu, wǒ zài zhèr xià chē.',
          ],
        },
      },
      { phrase: { text: '师傅，我在这儿下车。', say: 'Shīfu, wǒ zài zhèr xià chē. · shrr-foo, wuh dzigh jar shyah chuh', means: 'Driver, I’ll get off here.' } },
      { speak: { text: '师傅，我去机场。', say: 'Shīfu, wǒ qù jīchǎng. · shrr-foo, wuh chyew jee-chahng', means: 'Driver, I’m going to the airport.' } },
      { say: '师傅 shīfu is a respectful way to address a driver or a skilled worker. In most big cities there is a security check at the subway entrance.' },
      { say: 'Subways and buses: many cities take a transit card or a phone code, and ticket machines often offer English. Watch the person ahead of you.' },
      { say: 'Taxis in China are metered. Most drivers use the meter, and many people hail one with an app. Say 师傅 first, and the rest is easy.' },
      { say: 'Let’s plan a trip. At the demonstration table I have laid out a subway map, a train card, and a taxi sign. You are the traveler.' },
      {
        lab: {
          title: 'Planning a trip to the airport',
          at: 0,
          intro: 'Come to the demonstration table. A map, a trip card and a taxi sign are laid out. Plan your journey to the airport.',
          steps: [
            { do: 'Read the trip card', see: 'The card says 从火车站到机场. From the train station to the airport. The map shows a subway line linking them with eight stops.' },
            {
              do: 'Choose how to go',
              ask: 'You decide to ride the subway. How do you say it?',
              replies: ['我在地铁。', '我从地铁。', '我坐地铁。'],
              right: 2,
              why: 'Riding a vehicle is 坐: 我坐地铁. 在 means to be at a place, and 从 means from.',
            },
            {
              do: 'Read the travel time on the map',
              ask: 'It says 要四十分钟. How long is the ride?',
              replies: ['Four minutes', 'Fourteen minutes', 'Forty minutes'],
              right: 2,
              why: 'Sìshí is four-ten, forty. 四 alone would be four, and 十四 would be fourteen.',
            },
            {
              do: 'Pretend you take a taxi instead',
              ask: 'You get in and want the airport. What do you say?',
              replies: ['师傅，我去机场。', '师傅，我坐机场。', '师傅，到我机场。'],
              right: 0,
              why: '去 is to go to a place: 我去机场. 坐 is for the vehicle you ride, not the place.',
            },
            { do: 'Tell the driver where to stop', see: 'You say 师傅，我在这儿下车 as the taxi pulls up. The driver nods. Often the meter shows the fare, and you pay by phone or in cash.' },
          ],
          record: 'Write a trip you take often: from where to where, how you go, and how long it takes.',
          after: 'From, to, how, how long: those four pieces carry any trip anywhere.',
        },
      },
      { note: { prompt: 'Write a trip you take often. Use 从 … 到 …, 坐 … and 要 … in pinyin.', example: 'Cóng jiā dào xuéxiào, wǒ zuò gōngjiāochē, yào sānshí fēnzhōng.' } },
      { translate: { ask: 'Type in pinyin: I take the subway.', accept: ['Wǒ zuò dìtiě.', 'wo zuo ditie', '我坐地铁'], hint: 'wǒ + ride + subway' } },
      { translate: { ask: 'Type in pinyin: From here to the airport takes forty minutes.', accept: ['Cóng zhèr dào jīchǎng yào sìshí fēnzhōng.', 'cong zher dao jichang yao sishi fenzhong', '从这儿到机场要四十分钟', 'cóng zhèlǐ dào jīchǎng yào sìshí fēnzhōng'], hint: 'from here to airport + takes + forty + minutes' } },
      { translate: { ask: 'Type in pinyin: How long does it take?', accept: ['Yào duō cháng shíjiān?', 'duō cháng shíjiān', 'yao duo chang shijian', '要多长时间', 'yào duōjiǔ', '多长时间'], hint: 'takes + how long + time' } },
      { listen: { text: '要两个小时。', ask: 'How long is the trip?', replies: ['Two hours', 'Twenty minutes', 'Half an hour'], right: 0, why: 'Yào liǎng gè xiǎoshí: it takes two hours. 小时 is hour, and 两 is two before a measure word.' } },
      { listen: { text: '师傅，我在这儿下车。', ask: 'What is she about to do?', replies: ['Get on', 'Get off here', 'Buy a ticket'], right: 1, why: '下车 is to get off, and 在这儿 is here. She is asking the driver to stop.' } },
      { pause: PAUSE },
    ],
    recap: [
      '坐 + vehicle: 坐地铁, 坐公交车, 坐出租车, 坐火车, 坐高铁.',
      'From and to: 从 + start + 到 + end, then what you do: 从这儿到机场，我坐出租车.',
      'How long: 要多长时间？ Answer 要 + number + 分钟, or 个小时.',
      'In a taxi: 师傅，我去 + place, and 我在这儿下车 to stop.',
    ],
    words: [
      { term: '坐 (zuò)', means: 'to ride; to sit', say: 'dzwoh (falling)' },
      { term: '地铁 (dìtiě)', means: 'subway', say: 'dee-tyeh' },
      { term: '公交车 (gōngjiāochē)', means: 'bus', say: 'gong-jyow-chuh' },
      { term: '出租车 (chūzūchē)', means: 'taxi', say: 'choo-dzoo-chuh' },
      { term: '火车 (huǒchē)', means: 'train', say: 'hwoh-chuh' },
      { term: '高铁 (gāotiě)', means: 'high-speed train', say: 'gow-tyeh' },
      { term: '从 (cóng)', means: 'from', say: 'tsong (rising)' },
      { term: '多长时间 (duō cháng shíjiān)', means: 'how long (time)', say: 'dwoh chahng shrr-jyen' },
      { term: '小时 (xiǎoshí)', means: 'hour', say: 'shyow-shrr' },
      { term: '分钟 (fēnzhōng)', means: 'minute', say: 'fun-jong' },
      { term: '机场 (jīchǎng)', means: 'airport', say: 'jee-chahng' },
      { term: '师傅 (shīfu)', means: 'driver; master (respectful)', say: 'shrr-foo' },
      { term: '上车 (shàng chē)', means: 'to get on (a vehicle)', say: 'shahng chuh' },
      { term: '下车 (xià chē)', means: 'to get off (a vehicle)', say: 'shyah chuh' },
    ],
    homework: {
      deed: 'Plan a real trip in Chinese: from, to, how, and how long',
      how: 'Pick a trip you could really make, such as your home to a city landmark. Look up the route in a map app and write it in pinyin or characters: 从 … 到 …, 我坐 …, 要 … 分钟. If your map app can switch to Chinese, do it for ten minutes and find the name of one subway line.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'chin104-4',
    title: 'Signs you must read: 出口, 入口, 地铁站, 东 南 西 北',
    minutes: 14,
    goals: [
      'Read 出口, 入口 and 地铁站 on a real sign',
      'Know 东, 南, 西 and 北 and use them to give directions',
      'Spot the restroom signs 洗手间, 男 and 女',
    ],
    steps: [
      {
        say: 'Time to read the signs you will depend on. In a Chinese city you will see these ten times a day. Learn them and you can find your way.',
        board: {
          title: 'Signs you must read',
          lines: [
            '出口 chūkǒu — exit',
            '入口 rùkǒu — entrance',
            '地铁站 dìtiězhàn — subway station',
            '东 南 西 北 — east, south, west, north',
            'Bonus: 洗手间, 男, 女',
          ],
        },
      },
      {
        say: 'You already know 口, mouth, from CHIN 102. A doorway is a mouth of a building. 出 is out and 入 is in, so 出口 is “out mouth”: the exit.',
        board: {
          title: '口 + 出 / 入',
          lines: [
            '口 kǒu — mouth, opening',
            '出 chū — to go out',
            '入 rù — to go in',
            '出口 chūkǒu — out + opening = exit',
            '入口 rùkǒu — in + opening = entrance',
          ],
        },
      },
      { phrase: { text: '出口在哪儿？', say: 'Chūkǒu zài nǎr? · choo-koh dzigh nar', means: 'Where is the exit?' } },
      { phrase: { text: '入口在那儿。', say: 'Rùkǒu zài nàr. · roo-koh dzigh nar', means: 'The entrance is over there.' } },
      { speak: { text: '出口在哪儿？', say: 'Chūkǒu zài nǎr? · choo-koh dzigh nar', means: 'Where is the exit?' } },
      { say: 'Signs are written big and short. That is good news. A sign is usually just a word or two, and the same ones repeat in every city.' },
      { say: 'Watch out: 入 (go in) looks very like 人 (person). 入口 is an entrance, but 人口 rénkǒu means population. Check which one you see.' },
      {
        check: {
          ask: 'You are on a subway platform and want to leave. Which sign do you follow?',
          replies: ['出口', '入口', '地铁站'],
          right: 0,
          why: '出口 is the exit. 入口 would take you into the station, and 地铁站 just names the station.',
        },
      },
      {
        say: 'Now 地铁站. 地铁, dìtiě, is the subway: “ground” plus “iron”. 站 zhàn is a station or stop. Names of stops end in 站.',
        board: {
          title: '地铁站 dìtiězhàn',
          lines: [
            '地 dì ground · 铁 tiě iron → 地铁 dìtiě subway',
            '站 zhàn — station, stop',
            '地铁站 dìtiězhàn — subway station',
            '火车站 huǒchēzhàn — train station',
            '人民广场站 — People’s Square station, a stop name',
          ],
        },
      },
      { phrase: { text: '地铁站在哪儿？', say: 'Dìtiězhàn zài nǎr? · dee-tyeh-jahn dzigh nar', means: 'Where is the subway station?' } },
      { speak: { text: '地铁站在哪儿？', say: 'Dìtiězhàn zài nǎr? · dee-tyeh-jahn dzigh nar', means: 'Where is the subway station?' } },
      { say: 'Many subway exits have letters. A口 and B口 are Exit A and Exit B; you may also see A出口. Pick the exit nearest the place you want.' },
      {
        say: 'The four compass points. Chinese often lists them clockwise, starting at sunrise: east, south, west, north. 东南西北.',
        board: {
          title: '东 南 西 北',
          lines: [
            '东 dōng — east (old form 東: sun in a tree)',
            '南 nán — south',
            '西 xī — west (you met it in CHIN 101)',
            '北 běi — north (two people back to back)',
            'Add 边 biān, side: 东边 dōngbian, east side',
          ],
        },
      },
      { say: 'Use the compass words in two ways: 东边, “east side”, to say where something is, and 往东, “toward the east”, to say where to walk.' },
      { say: 'In northern cities like Beijing, people often give directions by compass, 往东走, as well as by left and right. Learn both.' },
      { phrase: { text: '地铁站在银行北边。', say: 'Dìtiězhàn zài yínháng běibian. · dee-tyeh-jahn dzigh een-hahng bay-byen', means: 'The subway station is north of the bank.' } },
      { speak: { text: '往东走。', say: 'Wǎng dōng zǒu. · wahng dong dzoh', means: 'Walk east.' } },
      { speak: { text: '往北走，到地铁站。', say: 'Wǎng běi zǒu, dào dìtiězhàn. · wahng bay dzoh, dow dee-tyeh-jahn', means: 'Walk north, to the subway station.' } },
      {
        check: {
          ask: 'The sign says 地铁站在银行东边. Where is the station?',
          replies: ['West of the bank', 'North of the bank', 'East of the bank'],
          right: 2,
          why: '东 dōng is east, and 边 is side. 东边 is the east side, so the station is east of the bank.',
        },
      },
      {
        say: 'One last set, the restroom signs. 洗手间 you know by ear now. 女 is “woman” from CHIN 102. 男 is the other one: “field” plus “strength”.',
        board: {
          title: 'Restroom signs',
          lines: [
            '洗手间 xǐshǒujiān — restroom',
            '男 nán — man, male (田 field + 力 strength)',
            '女 nǚ — woman, female',
            '安全出口 ānquán chūkǒu — emergency exit',
            '男 nán, “male”, sounds like 南 nán, “south”',
          ],
        },
      },
      { say: 'Yes, 男 and 南 sound exactly alike: both are nán, second tone. Only the characters tell them apart. Learn the shapes, and context does the rest.' },
      { say: 'Restroom signs vary. Besides 洗手间 you will see 卫生间 wèishēngjiān and 厕所 cèsuǒ. All mean restroom. Look for 男 and 女 on the doors.' },
      { say: 'Let’s practice with real writing. At the brush desk Xiaoyu has written the signs out in ink. Read each one like a traveler.' },
      {
        lab: {
          title: 'Reading Xiaoyu’s signs',
          at: 1,
          intro: 'Come to the brush desk. Xiaoyu has written signs in ink on paper. Read each like a traveler.',
          steps: [
            {
              do: 'Read the first sign: 入口',
              ask: 'Where does this sign lead?',
              replies: ['Out of the station', 'Into the station', 'To the airport'],
              right: 1,
              why: '入口 is the entrance. 入 is to go in and 口 is the opening.',
            },
            {
              do: 'Read the second sign: 地铁站',
              ask: 'What does it tell you?',
              replies: ['A subway station is here', 'The restroom is here', 'Do not enter'],
              right: 0,
              why: '地铁站 dìtiězhàn: the subway station. 站 is station, and 地铁 is the subway.',
            },
            {
              do: 'Read the third sign: 往北 with an arrow',
              ask: 'You want to go north. Do you follow the arrow?',
              replies: ['Yes, 北 is north', 'No, 北 is south', 'No, 北 means exit'],
              right: 0,
              why: '北 běi is north, and 往 is toward. 往北 is “toward the north”.',
            },
            { do: 'Spot the restroom', see: 'Xiaoyu writes 洗手间 and below it two doors, 男 and 女. You know 女 from CHIN 102: woman. So 男 is the other.' },
            { do: 'Write 出口 yourself', see: 'Xiaoyu guides your hand with the brush: 出口, then 入口 below. Slow strokes, even pressure: two signs you will see in every station in China.' },
          ],
          record: 'Choose three signs from this lesson and write what each means in your own words.',
          after: 'You can now read the signs that matter most. Signs are short, and they repeat. That is what makes them good to learn.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how would you find your way out of a subway station, using signs and words from this class?',
          look: ['出口', '地铁站', '东', '往', '怎么走'],
          model: 'Follow the 出口 signs, pick the exit letter nearest where I am going, and if I am lost, ask: 请问，出口在哪儿？ Then follow 往东走 or 往左拐.',
        },
      },
      { translate: { ask: 'Type in pinyin: Where is the exit?', accept: ['Chūkǒu zài nǎr?', 'chukou zai nar', '出口在哪儿', 'chūkǒu zài nǎlǐ'], hint: 'exit + zài + where' } },
      { translate: { ask: 'Type in pinyin: The subway station is east of the bank.', accept: ['Dìtiězhàn zài yínháng dōngbian.', 'dìtiězhàn zài yínháng dōng biān', 'ditiezhan zai yinhang dongbian', '地铁站在银行东边'], hint: 'subway station + zài + bank + east side' } },
      { translate: { ask: 'Type in pinyin or characters: entrance.', accept: ['rùkǒu', 'rukou', '入口'], hint: 'in + opening' } },
      { listen: { text: '入口在北边。', ask: 'Where is the entrance?', replies: ['On the south side', 'On the north side', 'On the east side'], right: 1, why: 'Rùkǒu zài běibian: the entrance is on the north side. 北 is north.' } },
      { listen: { text: '往南走，到地铁站。', ask: 'Which way, and to where?', replies: ['North, to the train station', 'South, to the exit', 'South, to the subway station'], right: 2, why: 'Wǎng nán zǒu, dào dìtiězhàn: walk south, to the subway station.' } },
      { pause: PAUSE },
    ],
    recap: [
      '出口 is the exit and 入口 the entrance: 口 is the opening, 出 out and 入 in. Don’t mistake 入 for 人.',
      '地铁站 is the subway station; 站 ends most stop names.',
      '东 南 西 北: east, south, west, north; add 边 for a side: 东边, 北边. 往东走 means walk east.',
      '洗手间 is the restroom, with 男 and 女 on the doors.',
    ],
    words: [
      { term: '出口 (chūkǒu)', means: 'exit', say: 'choo-koh' },
      { term: '入口 (rùkǒu)', means: 'entrance', say: 'roo-koh' },
      { term: '出 (chū)', means: 'to go out', say: 'choo (high, level)' },
      { term: '入 (rù)', means: 'to go in; to enter', say: 'roo (falling)' },
      { term: '地铁站 (dìtiězhàn)', means: 'subway station', say: 'dee-tyeh-jahn' },
      { term: '站 (zhàn)', means: 'station; stop', say: 'jahn (falling)' },
      { term: '东 (dōng)', means: 'east', say: 'dong (high, level)' },
      { term: '南 (nán)', means: 'south', say: 'nahn (rising)' },
      { term: '西 (xī)', means: 'west', say: 'shee (high, level)' },
      { term: '北 (běi)', means: 'north', say: 'bay (low)' },
      { term: '洗手间 (xǐshǒujiān)', means: 'restroom', say: 'shee-show-jyen' },
      { term: '男 (nán)', means: 'man, male', say: 'nahn (rising)' },
      { term: '女 (nǚ)', means: 'woman, female', say: 'nyew (low)' },
    ],
    homework: {
      deed: 'Label your room with Chinese signs: 出口, 入口 and the four directions',
      how: 'Write 出口 and 入口 on paper signs, with the pinyin underneath, and tape them to your door: 出口 on the inside, 入口 on the outside. Use a compass app to find north, then label the four walls 东, 南, 西 and 北. For five days, say each sign aloud as you pass it.',
    },
  },
];

export const EXAM = [
  {
    ask: 'What is the difference between 哪儿 (nǎr) and 那儿 (nàr)?',
    replies: ['They are the same word.', '哪儿 asks where; 那儿 means there.', '哪儿 means here; 那儿 means there.', '那儿 asks where; 哪儿 means there.'],
    right: 1,
    why: '哪 nǎ (low, dipping) asks “which” or “where”. 那 nà (falling) points: “that” or “there”.',
  },
  {
    ask: 'Which sentence says “The phone is in the backpack”?',
    replies: ['手机里在书包。', '手机在里书包。', '手机书包在里。', '手机在书包里。'],
    right: 3,
    why: 'Thing + 在 + place + 里: 手机在书包里. The place word comes after the noun.',
  },
  {
    ask: 'You walk in and notice a book on the table you did not know about. Which sentence fits?',
    replies: ['桌子上有一本书。', '书在桌子上有。', '书有桌子上。', '有桌子书在上。'],
    right: 0,
    why: 'A new thing in a place: place + 有 + thing. 书在桌子上 is for a book you both already know about.',
  },
  {
    ask: 'A helper says 到红绿灯，往右拐. What do you do?',
    replies: ['Turn left at the light', 'Keep going straight', 'Turn right at the light', 'Stop at the light'],
    right: 2,
    why: '到红绿灯 is reach the traffic light, and 往右拐 is turn right. 右 yòu is right and 左 zuǒ is left.',
  },
  {
    ask: 'Which asks “Excuse me, how do I get to the airport?”',
    replies: ['请问，机场在怎么走？', '请问，去机场怎么走？', '请问，机场怎么是？', '去机场请问怎么？'],
    right: 1,
    why: '请问 opens it, then 去 + place + 怎么走. 怎么 sits where the answer will go.',
  },
  {
    ask: 'Which means “From here to the airport takes forty minutes”?',
    replies: ['到这儿从机场要四十分钟。', '从这儿机场要四十个分钟。', '从这儿到机场要四十分钟。', '从机场到这儿四十要分钟。'],
    right: 2,
    why: 'From first, then to, then 要 + the time. And 分钟 takes no measure word.',
  },
  {
    ask: 'Which sentence means “I take the subway to the train station”?',
    replies: ['我坐地铁去火车站。', '我在地铁去火车站。', '我从地铁火车站。', '我去地铁坐火车站。'],
    right: 0,
    why: 'You “sit” a vehicle: 坐地铁, then 去 + the place. 在 would say you are at the subway.',
  },
  {
    ask: 'The taxi is at your stop and you want to get out. What do you say to the driver?',
    replies: ['师傅，我去这儿上车。', '师傅，我坐这儿下车。', '师傅，我在这儿下车。', '师傅，我从这儿机场。'],
    right: 2,
    why: '在这儿 is here, and 下车 is to get off: 师傅，我在这儿下车.',
  },
  {
    ask: 'You are on a subway platform and want to leave the station. Which sign do you follow?',
    replies: ['入口', '地铁站', '洗手间', '出口'],
    right: 3,
    why: '出口 is the exit. 入口 is an entrance, and 地铁站 only names the station.',
  },
  {
    ask: 'A sign says 地铁站在银行北边. Where is the station?',
    replies: ['North of the bank', 'South of the bank', 'East of the bank', 'West of the bank'],
    right: 0,
    why: '北 běi is north and 边 is side. 北边 is the north side, so the station is north of the bank.',
  },
];
