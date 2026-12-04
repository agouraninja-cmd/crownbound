// RUSS 201 — Telling Stories in Russian (the past). Professor Arkady Skvortsov, the
// Samovar Room, the Birchwood Pavilion (Manytongues, the Language Campus). The room speaks ru-RU.
// The fifth Russian class and the first of the intermediate ones: the past tense and the
// choice of aspect. Lesson 1 is the past (infinitive minus -ть plus -л / -ла / -ло / -ли), was and
// there was (был, была, было, были; не было + the genitive from RUSS 103). Lesson 2 is aspect,
// the “doing” verb and the “done” verb, in pairs (читал / прочитал), the clue words, and
// the two questions Ты читал? / Ты прочитал?. Lesson 3 is went, came, arrived (пошёл, пришёл,
// приехал; ходил / ездил for a round trip; из + genitive; с + the instrumental). Lesson 4 is
// telling it in order (сначала, потом, наконец, когда, потому что, почему, поэтому).
// The future of the done verbs and the dative (мне нравится) are left to RUSS 202.
// The stations: the demonstration table (0), the samovar table with Lyudmila Petrovna (1), the
// train compartment with Kostya (2).
//
// “say” lines are plain letters, the stressed syllable in capitals. Where a learner
// cannot type Cyrillic, translate steps also take romanization.

const PAUSE = 'Вопросы? Any questions so far? Ask me anything: hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'russ201-1',
    title: 'The past tense: был, была, было, были; читал, читала',
    minutes: 13,
    goals: [
      'Make the past tense from the infinitive: читать → читал, читала, читали',
      'Match the verb to who did it, and use был, была, было, были',
      'Say what happened yesterday, and that something was or was not there',
    ],
    steps: [
      {
        say: 'Здравствуйте! Sit down, have some tea. Good news: the Russian past is the easiest tense you will meet. One ending, changing only for gender.',
        board: {
          title: 'RUSS 201 · Lesson 1: The Past',
          lines: [
            'читать → читал (he)   читала (she)',
            'читало (it)   читали (they)',
            'No я / ты / он forms: only who did it',
            'быть → был, была, было, были',
          ],
        },
      },
      {
        say: 'The recipe: take the infinitive, drop -ть, and add -л. Читать becomes читал. Делать becomes делал. Говорить becomes говорил.',
        board: {
          title: 'Making the past',
          lines: [
            'читать → читал      делать → делал',
            'работать → работал  говорить → говорил',
            'Drop -ть, add -л (he did it)',
            'She adds -ла: читала, делала, говорила',
          ],
        },
      },
      { phrase: { text: 'Вчера я работал.', say: 'vchee-RAH ya rah-BOH-tahl', means: 'Yesterday I worked. (a man speaking)' } },
      {
        say: 'The ending shows who did it. A woman adds -ла. A neuter word adds -ло. Plurals take -ли. There is no separate я, ты or он form.',
        board: {
          title: 'Gender and number',
          lines: [
            'он читал    она читала    оно читало',
            'мы / вы / они читали',
            'Я читал (a man)   Я читала (a woman)',
            'Вы читали: -ли, even to one person (polite)',
          ],
        },
      },
      { say: 'Yes, even я has a gender. A man says Я работал, a woman says Я работала. And polite вы takes -ли, even when you speak to one person.' },
      { phrase: { text: 'Она читала.', say: 'ah-NAH chee-TAH-lah', means: 'She was reading. / She read.' } },
      {
        check: {
          ask: 'Anna says what she did yesterday. «Вчера я ___ дома.» (работать)',
          replies: ['работал', 'работала', 'работали'],
          right: 1,
          why: 'Anna is a woman, so the verb takes -ла: работала. A man would say работал. Plural работали is for we or they.',
        },
      },
      {
        say: 'Now the key verb: быть, to be. In the present Russian skips it. In the past it comes back: был, была, было, были.',
        board: {
          title: 'Быть in the past',
          lines: [
            'Я был в Москве. (m)   Я была в Москве. (f)',
            'Он был дома.   Она была дома.',
            'Письмо было на столе. (neuter)',
            'Мы были в парке.   Вы были дома?',
          ],
        },
      },
      { say: 'Быть is the odd one for stress. Был and было lean on the front, but была leans on the end: by-LAH. Say it out loud once or twice.' },
      { phrase: { text: 'Вчера я был дома.', say: 'vchee-RAH ya byl DOH-mah', means: 'Yesterday I was at home. (a man speaking)' } },
      {
        say: 'Был also gives “there was” and “I had.” You know У меня есть брат. In the past it is У меня был брат. The verb agrees with the thing.',
        board: {
          title: 'There was · I had',
          lines: [
            'У меня есть брат → У меня был брат',
            'У меня есть сестра → У меня была сестра',
            'Здесь раньше был магазин.',
            'The verb agrees with the thing: был / была / было / были',
          ],
        },
      },
      { say: 'To ask about the past, the same endings do the work, with no helper word. Что ты делал вчера? What did you do yesterday? Где ты был? Where were you?' },
      { phrase: { text: 'Что ты делал вчера?', say: 'shtoh ty DYEH-lahl vchee-RAH', means: 'What did you do yesterday? (to a friend, a man)' } },
      { speak: { text: 'У меня была собака.', say: 'oo mee-NYAH by-LAH sah-BAH-kah', means: 'I had a dog.' } },
      {
        check: {
          ask: 'The letter was on the table. Письмо is neuter. «Письмо ___ на столе.»',
          replies: ['был', 'была', 'было'],
          right: 2,
          why: 'Письмо is a neuter word, so the past of быть is было. Был goes with masculine words, была with feminine ones.',
        },
      },
      {
        say: 'Something that was not there? Say не было and put the thing in the genitive, as in RUSS 103. Нет воды in the past becomes Не было воды.',
        board: {
          title: 'There was no …',
          lines: [
            'Есть вода → Вчера была вода.',
            'Нет воды → Вчера не было воды.',
            'Не было билетов. (There were no tickets.)',
            'Не было + genitive. The form never changes.',
          ],
        },
      },
      { speak: { text: 'Вчера не было воды.', say: 'vchee-RAH NYEH by-lah vah-DY', means: 'Yesterday there was no water.' } },
      { say: 'Words that tell when: вчера, yesterday; вчера вечером, last night; сегодня утром, this morning; раньше, before; давно, long ago.' },
      { say: 'One verb has a trick. Жить, to live, is regular in its endings, but the stress moves: жил, жила, жило, жили. Раньше мы жили в Москве.' },
      { speak: { text: 'Раньше мы жили в Москве.', say: 'RAHN-sheh my ZHEE-lee v mahsk-VYEH', means: 'We used to live in Moscow.' } },
      {
        check: {
          ask: 'There was no bread yesterday. «Вчера ___ хлеба.»',
          replies: ['не было', 'нет', 'не была'],
          right: 0,
          why: 'Absence in the past is не было plus the genitive: не было хлеба. Нет is for the present.',
        },
      },
      {
        lab: {
          title: 'The photograph album',
          at: 1,
          intro: 'Come over to the samovar table. Lyudmila Petrovna has an album open and needs help with her past tense.',
          steps: [
            { do: 'Look at the photo of her brother', see: 'A boy of about ten stands with a guitar. “Это мой брат Саша,” says Lyudmila Petrovna. “Он очень любил музыку.” (He loved music very much.)' },
            {
              do: 'Say what Sasha did',
              ask: 'Саша ___ на гитаре. (играть, to play)',
              replies: ['играл', 'играла', 'играли'],
              right: 0,
              why: 'Sasha is a boy, so the verb is the masculine one: играл.',
            },
            {
              do: 'Look at the photo of the girls',
              ask: 'Девочки ___ в парке. (быть, to be)',
              replies: ['была', 'были', 'было'],
              right: 1,
              why: 'Девочки is plural, so the past of быть is были.',
            },
            {
              do: 'Look at the old kitchen',
              ask: 'Там ___ большой стол. (быть)',
              replies: ['была', 'было', 'был'],
              right: 2,
              why: 'Стол is masculine, so был: Там был большой стол.',
            },
            {
              do: 'Look at the empty corner',
              ask: 'There was no dog then. «У нас ___ собаки.»',
              replies: ['не была', 'не было', 'нет'],
              right: 1,
              why: 'Not there, in the past: не было, followed by the genitive: собаки.',
            },
          ],
          record: 'Write three sentences about what you did yesterday, in the past tense.',
          after: 'Lyudmila Petrovna laughs and pushes the jam toward you. The past tense is small, but it opens every story.',
        },
      },
      { translate: { ask: 'Write in Russian: I was at home.', accept: ['Я был дома', 'Я была дома', 'Был дома', 'Была дома', 'ya byl doma', 'ya byla doma', 'byl doma', 'byla doma'], hint: 'Я + the past of быть + дома.' } },
      { translate: { ask: 'Write in Russian: There was no water.', accept: ['Не было воды', 'Воды не было', 'ne bylo vody', 'vody ne bylo', 'nye bylo vody', 'vody nye bylo'], hint: 'Не было + the genitive of вода.' } },
      {
        listen: {
          text: 'Мама была на работе.',
          ask: 'Where was Mom?',
          replies: ['At work', 'At home', 'At school'],
          right: 0,
          why: 'MAH-mah by-LAH nah rah-BOH-tyeh: была, a woman’s past, and на работе, at work.',
        },
      },
      {
        explain: {
          ask: 'Explain how to make the past tense, and how the ending shows who did it.',
          look: ['-л', 'gender', 'masculine', 'feminine'],
          model: 'Drop -ть from the infinitive and add -л for a man, -ла for a woman, -ло for a neuter word and -ли for plurals: читал, читала, читали. The verb agrees with who did it.',
        },
      },
      { pause: PAUSE },
      { say: 'Now you can say what happened, who did it, and what was there. Next lesson: the big question of Russian. Was the thing in progress, or was it done?' },
    ],
    recap: [
      'The past is the infinitive without -ть plus -л, -ла, -ло, -ли: читал, читала, читало, читали.',
      'The verb agrees with who did it: a man says читал, a woman читала. Plurals and polite вы take -ли.',
      'Быть returns in the past: был, была, было, были. It also says “there was” and “I had”: У меня была собака.',
      '“There was no …” is не было plus the genitive: Не было воды.',
    ],
    words: [
      { term: 'был, была', means: 'was (m, f)', say: 'byl, by-LAH' },
      { term: 'было, были', means: 'was (n), were', say: 'BY-lah, BY-lee' },
      { term: 'не было', means: 'there was no', say: 'NYEH BY-lah' },
      { term: 'читал, читала', means: 'read, was reading', say: 'chee-TAHL, chee-TAH-lah' },
      { term: 'делал', means: 'was doing, did', say: 'DYEH-lahl' },
      { term: 'работал', means: 'worked', say: 'rah-BOH-tahl' },
      { term: 'жил, жила', means: 'lived (m, f)', say: 'zhyl, zhee-LAH' },
      { term: 'вчера', means: 'yesterday', say: 'vchee-RAH' },
      { term: 'вчера вечером', means: 'last night', say: 'vchee-RAH VYEH-chee-rahm' },
      { term: 'раньше', means: 'before, earlier', say: 'RAHN-sheh' },
      { term: 'давно', means: 'a long time ago', say: 'dahv-NOH' },
      { term: 'собака', means: 'dog', say: 'sah-BAH-kah' },
    ],
    homework: {
      deed: 'Write eight sentences about yesterday in the past tense',
      how: 'Write eight sentences about yesterday: four about yourself, four about other people (a woman, a man, two people). Check that every verb has the right ending for who did it, and look up any infinitive in Wiktionary. Then read the eight aloud.',
      link: 'https://en.wiktionary.org',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'russ201-2',
    title: 'Doing or done? Verb pairs: читал / прочитал',
    minutes: 14,
    goals: [
      'Tell the “doing” verb (читал) from the “done” verb (прочитал)',
      'Use clue words such as долго, каждый день, наконец and за час to choose',
      'Ask and answer Ты читал? and Ты прочитал?',
    ],
    steps: [
      {
        say: 'Here is the big idea of Russian grammar. Most verbs come in pairs: one for the doing, and one for getting it done. Today you meet both.',
        board: {
          title: 'RUSS 201 · Lesson 2: Doing or Done?',
          lines: [
            'читал — was reading, used to read (doing)',
            'прочитал — read it through (done)',
            'Doing: the process, how long, how often',
            'Done: one finished action, a result',
          ],
        },
      },
      { say: 'Think of a film. Doing is the camera running: I was reading, I read for an hour, I used to read nightly. Done is the last frame: I finished.' },
      { phrase: { text: 'Я читал книгу.', say: 'ya chee-TAHL KNEE-goo', means: 'I was reading the book. (not necessarily finished)' } },
      { phrase: { text: 'Я прочитал книгу.', say: 'ya prah-chee-TAHL KNEE-goo', means: 'I read the book through. (finished)' } },
      {
        say: 'Often the done verb is the doing verb with a prefix: читать and прочитать. Sometimes the whole ending changes. You learn each pair as a pair.',
        board: {
          title: 'Verb pairs (doing — done)',
          lines: [
            'читать — прочитать (read)',
            'писать — написать (write)',
            'делать — сделать (do, make)',
            'смотреть — посмотреть (watch, look)',
            'пить — выпить (drink)',
          ],
        },
      },
      {
        say: 'More pairs: есть and съесть, to eat. Покупать and купить, to buy. Звонить and позвонить, to call. Готовить and приготовить, to cook.',
        board: {
          title: 'More pairs',
          lines: [
            'есть — съесть (eat)',
            'покупать — купить (buy)',
            'звонить — позвонить (call)',
            'готовить — приготовить (cook, prepare)',
            'The done verb: same past endings, -л / -ла / -ли',
          ],
        },
      },
      { say: 'A done verb makes its past just as in Lesson 1: прочитал, прочитала, прочитали. It has no present tense; next class you meet its future.' },
      {
        check: {
          ask: 'Anna finished the book last night. «Вчера Анна ___ книгу.»',
          replies: ['читала', 'прочитала', 'прочитали'],
          right: 1,
          why: 'She finished it, so the done verb: прочитала. Читала would only say she was reading it. Прочитали is plural.',
        },
      },
      {
        say: 'Clues help. Долго, every day, often: doing. Наконец, вдруг (suddenly), за час (it took an hour): done. Уже, already, often means done, not always.',
        board: {
          title: 'Clue words',
          lines: [
            'Doing: долго, весь вечер, каждый день',
            'Doing: часто, обычно, раньше',
            'Done: наконец (at last), вдруг (suddenly)',
            'Done: за час (it took an hour)',
            'Often done: уже (already)',
          ],
        },
      },
      { speak: { text: 'Я долго читал.', say: 'ya DOHL-gah chee-TAHL', means: 'I read for a long time.' } },
      { say: 'Aspect is not about time, it is about the picture. Both verbs are in the past, but one shows the action as a process and one as a finished whole.' },
      { say: 'Test yourself. Я писал письмо: was the letter sent? Unknown. Я написал письмо: it is written. Same letter, different news.' },
      { speak: { text: 'Наконец я прочитал книгу.', say: 'nah-kah-NYETS ya prah-chee-TAHL KNEE-goo', means: 'At last I finished the book.' } },
      {
        say: 'Two questions. Ты читал эту книгу? asks: have you read it at all? Ты прочитал книгу? asks: did you finish it? Эту is the accusative of эта, this.',
        board: {
          title: 'Two questions, two answers',
          lines: [
            'Ты читал эту книгу? — Have you read it?',
            'Ты прочитал книгу? — Did you finish it?',
            'Я не читал. — I haven’t read it at all.',
            'Я не прочитал. — I didn’t read it through.',
          ],
        },
      },
      {
        check: {
          ask: 'You have never read this book, not a page of it. How do you say it? «Я ___ эту книгу.»',
          replies: ['не читал', 'не прочитал', 'прочитал'],
          right: 0,
          why: 'Never, at all: the doing verb, не читал. Не прочитал means you did not manage to read it through.',
        },
      },
      {
        say: 'Food shows it well. Я пил чай: I was having tea. Я выпил чай: I drank it all up. Весь means all. Мы съели весь суп: we ate it all.',
        board: {
          title: 'Eating and drinking',
          lines: [
            'Я пил чай. — I was having tea.',
            'Я выпил чай. — I drank up the tea.',
            'Мы ели суп. — We were eating soup.',
            'Мы съели весь суп. — We ate all the soup.',
          ],
        },
      },
      { say: 'Notice that чай and суп do not change after the verb: they are masculine things, and the accusative is the same as the plain form. Книга became книгу.' },
      { phrase: { text: 'Я выпил весь чай.', say: 'ya VY-peel vyes chai', means: 'I drank all the tea.' } },
      { phrase: { text: 'Мы съели весь суп.', say: 'my s-YEH-lee vyes soop', means: 'We ate all the soup.' } },
      {
        lab: {
          title: 'On the night train',
          at: 2,
          intro: 'Come to the train compartment. Kostya has been traveling all night and will tell you what he did. You choose the verb.',
          steps: [
            { do: 'Sit on the lower bunk', see: 'The train rocks. Kostya hands you a glass in its metal holder: «Чай? Я весь вечер пил чай!» He drank tea all evening.' },
            {
              do: 'Ask about his book',
              ask: 'He says «Я читал эту книгу всю дорогу.» (all the way) Does he say he finished it?',
              replies: ['Not necessarily: читал is the doing verb', 'Yes, he reached the last page', 'No, he never opened it'],
              right: 0,
              why: 'Читал is the camera running. It tells how he spent the trip, not whether the last page came.',
            },
            {
              do: 'He turns the last page',
              ask: 'Now he says: «Наконец я ___ эту книгу!»',
              replies: ['читал', 'прочитал'],
              right: 1,
              why: 'Наконец and a finished result call for the done verb: прочитал.',
            },
            {
              do: 'He points at his empty bowl',
              ask: 'Он сказал: «Я ___ суп за пять минут.» (is it eating or eaten up?)',
              replies: ['съел', 'ел'],
              right: 0,
              why: 'За пять минут, in five minutes, marks a finished action: съел.',
            },
            {
              do: 'Ask about his letters',
              ask: 'Каждый день он ___ письма. (писать / написать)',
              replies: ['написал', 'писал'],
              right: 1,
              why: 'Каждый день, every day, is repetition, so the doing verb: писал.',
            },
          ],
          record: 'Write two pairs of sentences about your own day: one with a doing verb and one with its done verb.',
          after: 'Kostya raises his glass. “Doing is the road. Done is the station.” You will hear that rule again.',
        },
      },
      { speak: { text: 'Я выпил весь чай.', say: 'ya VY-peel vyes chai', means: 'I drank all the tea.' } },
      { translate: { ask: 'Write in Russian: I read the book. (I finished it.)', accept: ['Я прочитал книгу', 'Я прочитала книгу', 'Я прочитал эту книгу', 'Я прочитала эту книгу', 'Прочитал книгу', 'Прочитала книгу', 'ya prochital knigu', 'ya prochitala knigu', 'prochital knigu', 'prochitala knigu'], hint: 'You finished it, so the done verb: про- plus читал.' } },
      { translate: { ask: 'Write in Russian: We were drinking tea.', accept: ['Мы пили чай', 'my pili chay', 'my pili chai'], hint: 'The doing verb: пить in the plural past.' } },
      {
        listen: {
          text: 'Я уже съел весь суп.',
          ask: 'What does he say?',
          replies: ['He has already eaten all the soup', 'He is eating soup now', 'He never eats soup'],
          right: 0,
          why: 'ya oo-ZHEH s-YEL vyes soop: уже, already, and съел, the done verb. Весь is all.',
        },
      },
      {
        explain: {
          ask: 'Explain the difference between читал and прочитал, and when you would use each.',
          look: ['doing', 'done', 'finished', 'result'],
          model: 'Читал is the doing verb: I was reading, or read for a while, or used to read. Прочитал is the done verb: I read it through and finished. I use clues like долго for the first and наконец or за час for the second.',
        },
      },
      { pause: PAUSE },
      { say: 'Good. The pairs are the heart of Russian. Next lesson we will put them to work telling about trips: who went, who came, who arrived.' },
    ],
    recap: [
      'Most verbs come in pairs. The doing verb (читал) gives the process, repetition or length. The done verb (прочитал) gives one finished action.',
      'Clues: долго, каждый день, часто point to doing. Наконец, вдруг, за час point to done; уже often does.',
      'Ты читал эту книгу? asks if you have read it at all. Ты прочитал книгу? asks if you finished it.',
      'The done verb has the same past endings (-л, -ла, -ли) and no present tense.',
    ],
    words: [
      { term: 'читать / прочитать', means: 'to read (doing / done)', say: 'chee-TAHT / prah-chee-TAHT' },
      { term: 'писать / написать', means: 'to write', say: 'pee-SAHT / nah-pee-SAHT' },
      { term: 'делать / сделать', means: 'to do, make', say: 'DYEH-laht / ZDYEH-laht' },
      { term: 'пить / выпить', means: 'to drink', say: 'peet / VY-peet' },
      { term: 'есть / съесть', means: 'to eat', say: 'yest / s-YEST' },
      { term: 'покупать / купить', means: 'to buy', say: 'pah-koo-PAHT / koo-PEET' },
      { term: 'звонить / позвонить', means: 'to call', say: 'zvah-NEET / pahz-vah-NEET' },
      { term: 'уже', means: 'already', say: 'oo-ZHEH' },
      { term: 'наконец', means: 'at last', say: 'nah-kah-NYETS' },
      { term: 'долго', means: 'for a long time', say: 'DOHL-gah' },
      { term: 'весь, вся, всё', means: 'all, whole', say: 'vyes, vsya, vsyoh' },
      { term: 'каждый день', means: 'every day', say: 'KAHZH-dy dyen' },
    ],
    homework: {
      deed: 'Write a doing and a done sentence for five verb pairs',
      how: 'Pick five pairs from today’s boards. For each, write two sentences about your own week: one with the doing verb and one with its done verb, with a clue word. Check each ending (gender) and say all ten aloud.',
      link: 'https://en.wiktionary.org',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'russ201-3',
    title: 'Went, came, arrived: пошёл, пришёл, приехал; с другом',
    minutes: 14,
    goals: [
      'Say went, came and arrived: пошёл, пришёл, приехал, ходил',
      'Tell “set off” from “went and came back”, and say where from with из',
      'Say who with, using с and the instrumental ending: с другом, с сестрой, со мной',
    ],
    steps: [
      {
        say: 'RUSS 104 gave you идти and ехать for going right now. Today the past: where did you go, who came, and who were you with?',
        board: {
          title: 'RUSS 201 · Lesson 3: Went, Came, Arrived',
          lines: [
            'идти → шёл, шла, шли',
            'пойти → пошёл (set off)',
            'прийти → пришёл (arrived on foot)',
            'приехать → приехал (arrived by vehicle)',
          ],
        },
      },
      {
        say: 'Идти has an odd past: шёл, шла, шло, шли. Put a prefix on it and it keeps that shape: пошёл, пришёл. Ехать is regular: ехал, ехала.',
        board: {
          title: 'Going, in the past',
          lines: [
            'идти: он шёл   она шла   они шли',
            'пойти: он пошёл   она пошла   они пошли',
            'прийти: он пришёл   она пришла   они пришли',
            'ехать: ехал, ехала   приехать: приехал, приехала',
          ],
        },
      },
      {
        say: 'The prefixes tell the story. По- means set off. При- means arrive, come here. У- means leave. On foot it is -шёл; by vehicle it is -ехал.',
        board: {
          title: 'Prefixes of motion',
          lines: [
            'по- : set off (пошёл, поехал)',
            'при- : arrived, came (пришёл, приехал)',
            'у- : left, went away (ушёл, уехал)',
            'On foot: -шёл   By vehicle: -ехал',
          ],
        },
      },
      { say: 'A quick test: is the person still on the way (шёл), did they get there (пришёл), or are they back (ходил)? Each answer has its own verb.' },
      { phrase: { text: 'Он пришёл домой.', say: 'ohn pree-SHYOL dah-MOY', means: 'He came home. (on foot)' } },
      { phrase: { text: 'Мы приехали в Москву.', say: 'my pree-YEH-khah-lee v mahsk-VOO', means: 'We arrived in Moscow. (by vehicle)' } },
      {
        check: {
          ask: 'He traveled by train and arrived in Moscow. «Он ___ в Москву.»',
          replies: ['пришёл', 'приехал', 'пошёл'],
          right: 1,
          why: 'A train is a vehicle, and he arrived: приехал. Пришёл is for arriving on foot, and пошёл only says he set off.',
        },
      },
      {
        say: 'Where from? Откуда? The answer is из and the genitive, the case of рубля and воды. Lyudmila Petrovna asks it of every guest: Откуда вы приехали?',
        board: {
          title: 'Where from? Откуда?',
          lines: [
            'Москва → из Москвы     Россия → из России',
            'Америка → из Америки   Нью-Йорк → из Нью-Йорка',
            'Я приехал из Америки. (m)',
            'Она приехала из России. (f)',
          ],
        },
      },
      { say: 'A reminder from RUSS 104: идти is on foot, ехать by vehicle, each one way. Today’s ходить and ездить cover round trips.' },
      { speak: { text: 'Мы приехали из Америки.', say: 'my pree-YEH-khah-lee eez ah-MEH-ree-kee', means: 'We came from America.' } },
      {
        say: 'Round trips. Ходить and ездить go back and forth. Я ходил в магазин: I went to the shop, and I am back. Я ездил в Москву: I went and returned.',
        board: {
          title: 'Round trip or set off?',
          lines: [
            'Я ходил в магазин. — went and came back',
            'Он пошёл в магазин. — set off, is out now',
            'Я ездил в Москву. — went and came back',
            'Я был в Москве. — I was in Moscow (same idea)',
          ],
        },
      },
      { say: 'Where is Dad? Он пошёл в магазин: he set off, and he is out. Dad is back? Папа ходил в магазин: he went and returned. Ходил looks at the whole trip.' },
      { say: 'The same idea: Я был в Москве, I was in Moscow, and Я ездил в Москву both say you went there and are back. Russians use them almost alike.' },
      { phrase: { text: 'Я ездил в Москву.', say: 'ya YEZ-deel v mahsk-VOO', means: 'I went to Moscow (and came back).' } },
      {
        check: {
          ask: 'Dad went to the shop. Now he is home. «Папа ___ в магазин. Теперь он дома.»',
          replies: ['пошёл', 'пришёл', 'ходил'],
          right: 2,
          why: 'He is back, so the round trip: ходил. Пошёл says only that he set off. Пришёл says he arrived, not that he came back.',
        },
      },
      {
        say: 'Who with? Use с and the instrumental. Masculine words take -ом, feminine -ой, but Катя takes -ей. And “with me” is special: со мной.',
        board: {
          title: 'With whom? с + instrumental',
          lines: [
            'друг → с другом     брат → с братом',
            'мама → с мамой      сестра → с сестрой',
            'Катя → с Катей       Маша → с Машей',
            'со мной · с тобой · с ним, с ней · с нами · с вами',
          ],
        },
      },
      { say: 'Also: с is the little word for with, and it joins to the next word. С сестрой is said s-sees-TROY, with the s hanging on the front.' },
      { phrase: { text: 'Я ходил в кино с другом.', say: 'ya khah-DEEL f kee-NOH s DROO-gahm', means: 'I went to the cinema with a friend.' } },
      { speak: { text: 'Она пошла в парк с сестрой.', say: 'ah-NAH pahsh-LAH f PAHRK s sees-TROY', means: 'She went to the park with her sister.' } },
      { speak: { text: 'Она пошла со мной.', say: 'ah-NAH pahsh-LAH sah MNOY', means: 'She went with me.' } },
      {
        lab: {
          title: 'Kostya’s questions',
          at: 2,
          intro: 'Back to the train compartment. Kostya likes questions. Answer him, and the train keeps rolling.',
          steps: [
            { do: 'Sit by the window as the train pulls out', see: 'Kostya leans over: «Откуда вы приехали?» He asks it the way Lyudmila Petrovna did in the Samovar Room.' },
            {
              do: 'Tell him you came from Chicago',
              ask: 'How do you answer? (Чикаго never changes.)',
              replies: ['Я приехал из Чикаго', 'Я приехал в Чикаго', 'Я пошёл из Чикаго'],
              right: 0,
              why: 'From a place: из and the genitive. A woman says приехала. Чикаго does not decline.',
            },
            {
              do: 'He asks who you came with',
              ask: 'You came with your sister. «Я приехал с ___.»',
              replies: ['сестра', 'сестрой', 'сестру'],
              right: 1,
              why: 'After с, feminine words take -ой: с сестрой.',
            },
            {
              do: 'He asks where you were last night',
              ask: 'You went to the cinema and came back. «Вчера я ___ в кино.»',
              replies: ['пришёл', 'ходил', 'приехал'],
              right: 1,
              why: 'A whole trip, there and back: ходил. Пришёл and приехал mean arrived somewhere.',
            },
            {
              do: 'The train stops and a passenger cries out',
              ask: 'She says «Мы ___!» as the train reaches the station. Which verb?',
              replies: ['пришли', 'приехали', 'шли'],
              right: 1,
              why: 'A train is a vehicle, so -ехали: мы приехали, we have arrived.',
            },
          ],
          record: 'Write four sentences: where you went last weekend, who with, and how you got there.',
          after: 'Now you can say where you went, who came, and who you were with. That is half of every story.',
        },
      },
      { translate: { ask: 'Write in Russian: We went to the park with a friend.', accept: ['Мы пошли в парк с другом', 'Мы ходили в парк с другом', 'Мы с другом пошли в парк', 'Мы с другом ходили в парк', 'Мы пошли с другом в парк', 'Мы ходили с другом в парк', 'my s drugom poshli v park', 'my s drugom khodili v park', 'my poshli v park s drugom', 'my khodili v park s drugom', 'my hodili v park s drugom'], hint: 'Мы + пошли or ходили + в парк, then с + a friend (друг).' } },
      { translate: { ask: 'Write in Russian: He arrived from Moscow.', accept: ['Он приехал из Москвы', 'Он пришёл из Москвы', 'Приехал из Москвы', 'on prishyol iz moskvy', 'on prishel iz moskvy', 'on priyekhal iz moskvy', 'on priekhal iz moskvy', 'on priehal iz moskvy', 'on priyehal iz moskvy'], hint: 'Он приехал, then из and the genitive of Москва.' } },
      {
        listen: {
          text: 'Она пришла с братом.',
          ask: 'What does she say?',
          replies: ['She came with her brother', 'She came with her sister', 'She left with her brother'],
          right: 0,
          why: 'ah-NAH pree-SHLAH s BRAH-tahm: пришла, she came, and с братом, with her brother (-ом for masculine).',
        },
      },
      {
        explain: {
          ask: 'Explain how ходил, пошёл and пришёл differ, and how you say who you went with.',
          look: ['round trip', 'set off', 'arrived', 'с'],
          model: 'Ходил is a round trip: I went and came back. Пошёл means he set off. Пришёл means he arrived on foot, and приехал by vehicle. To say who with, use с and the instrumental: с другом, с сестрой, со мной.',
        },
      },
      { pause: PAUSE },
      { say: 'Next lesson ties it all together: telling a whole story in order, with когда and потому что.' },
    ],
    recap: [
      'Past of going: шёл, шла, шли; пошёл (set off), пришёл (arrived on foot), приехал (arrived by vehicle), ушёл (left).',
      'Ходил and ездил are round trips: Я ходил в магазин, I went and came back. Пошёл says he set off.',
      'Откуда? is answered with из and the genitive: Я приехал из Америки.',
      'С and the instrumental says who with: с другом, с сестрой, со мной.',
    ],
    words: [
      { term: 'пошёл, пошла', means: 'set off, went (m, f)', say: 'pah-SHYOL, pah-SHLAH' },
      { term: 'пришёл, пришла', means: 'came, arrived (m, f)', say: 'pree-SHYOL, pree-SHLAH' },
      { term: 'приехал, приехала', means: 'arrived by vehicle (m, f)', say: 'pree-YEH-khahl, pree-YEH-khah-lah' },
      { term: 'ушёл, ушла', means: 'left (m, f)', say: 'oo-SHYOL, oo-SHLAH' },
      { term: 'ходил', means: 'went and came back (on foot)', say: 'khah-DEEL' },
      { term: 'ездил', means: 'went and came back (by vehicle)', say: 'YEZ-deel' },
      { term: 'откуда', means: 'where from', say: 'aht-KOO-dah' },
      { term: 'из', means: 'from, out of', say: 'eez' },
      { term: 'с', means: 'with', say: 's' },
      { term: 'с другом', means: 'with a friend', say: 's DROO-gahm' },
      { term: 'со мной', means: 'with me', say: 'sah MNOY' },
      { term: 'домой', means: 'home (going)', say: 'dah-MOY' },
      { term: 'кино', means: 'cinema', say: 'kee-NOH' },
    ],
    homework: {
      deed: 'Write six sentences about trips and who was with you',
      how: 'Write six sentences about places you went in the past two weeks: where, how (on foot or by vehicle), and who with. Use пошёл / пошла or ходил, приехал or ездил, and с with the instrumental ending. Say them aloud and check endings in Wiktionary.',
      link: 'https://en.wiktionary.org',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'russ201-4',
    title: 'Telling it in order: сначала, потом, когда, потому что',
    minutes: 14,
    goals: [
      'Tell events in order with сначала, потом and наконец',
      'Say when with когда and why with потому что, почему and поэтому',
      'Tell a short story of your morning, using done verbs for the events',
    ],
    steps: [
      {
        say: 'A story is events in order, and a reason now and then. Today you get the little words that hold it together.',
        board: {
          title: 'RUSS 201 · Lesson 4: Telling It in Order',
          lines: [
            'сначала — first',
            'потом — then, later      наконец — at last',
            'когда — when',
            'потому что — because   поэтому — so, that’s why',
          ],
        },
      },
      { say: 'Each step of a story that happens in turn is a done verb. That is Lesson 2 at work: the last frame of each little picture, one after another.' },
      {
        say: 'Listen to this morning. Four done verbs in a row, like beats. Notice -ся on проснулся: a man’s form; a woman says проснулась.',
        board: {
          title: 'A story in order',
          lines: [
            'Сначала я проснулся.',
            'Потом я выпил чай.',
            'Потом я пошёл на работу.',
            'Наконец я приехал.',
          ],
        },
      },
      { phrase: { text: 'Наконец я приехал.', say: 'nah-kah-NYETS ya pree-YEH-khahl', means: 'At last I arrived.' } },
      { say: 'Let us hear it again slowly. Сначала, потом, наконец: those three little words are the skeleton, and the verbs are the flesh.' },
      { phrase: { text: 'Сначала я проснулся.', say: 'snah-CHAH-lah ya prahs-NOOL-sya', means: 'First I woke up. (a man speaking)' } },
      { phrase: { text: 'Потом я выпил чай.', say: 'pah-TOHM ya VY-peel chai', means: 'Then I drank tea.' } },
      { speak: { text: 'Потом я пошёл на работу.', say: 'pah-TOHM ya pahsh-YOL nah rah-BOH-too', means: 'Then I went to work.' } },
      { say: 'The -ся ending stays at the very end, and after a vowel it becomes -сь: проснулся, проснулась, проснулись. Вернуться, to come back, works the same.' },
      { say: 'To connect the steps: потом is then, а потом is and then, and наконец is at last. Say them like a person telling it aloud, not reading a list.' },
      {
        check: {
          ask: 'You begin the story of your morning. «___ я проснулся.»',
          replies: ['Потом', 'Наконец', 'Сначала'],
          right: 2,
          why: 'Сначала means first, so it opens the story. Потом is then, and наконец is the end of it.',
        },
      },
      {
        say: 'Когда means when. Notice what the two verbs do: the done verb is the event, and the doing verb is the background. Когда я пришёл, мама готовила обед.',
        board: {
          title: 'Event and background',
          lines: [
            'Когда я пришёл, мама готовила обед.',
            'пришёл — done: the moment I arrived',
            'готовила — doing: what was going on',
            'A comma separates the two parts',
          ],
        },
      },
      { say: 'Another small word: потом is then, but also later. Потом! on its own means Later!' },
      { say: 'In English we say “was cooking” for the background, and “arrived” for the event. Russian does the same job with aspect, so your sense of it will grow.' },
      { phrase: { text: 'Когда я пришёл, мама готовила обед.', say: 'kahg-DAH ya pree-SHYOL, MAH-mah gah-TOH-vee-lah ah-BYET', means: 'When I arrived, Mom was cooking dinner.' } },
      {
        say: 'Why? Почему is the question, and потому что is the answer. Почему ты не пришёл? Потому что я устал. Устал means I got tired, I am tired.',
        board: {
          title: 'Why? Because',
          lines: [
            'Почему? — Why?',
            'Потому что … — Because …',
            'Я не пришёл, потому что устал.',
            'Поэтому … — That is why …, so …',
          ],
        },
      },
      { speak: { text: 'Почему ты не пришёл?', say: 'pah-chee-MOO ty nyeh pree-SHYOL', means: 'Why didn’t you come?' } },
      { speak: { text: 'Я не пришёл, потому что устал.', say: 'ya nyeh pree-SHYOL, pah-tah-MOO shtoh oo-STAHL', means: 'I didn’t come because I was tired.' } },
      {
        say: 'Reason or result? Same two facts, opposite order. Я пошёл домой, потому что устал. Я устал, поэтому пошёл домой. Поэтому gives the result.',
        board: {
          title: 'Reason or result?',
          lines: [
            'Я пошёл домой, потому что устал. (reason)',
            'Я устал, поэтому пошёл домой. (result)',
            'потому что = because',
            'поэтому = so',
          ],
        },
      },
      {
        check: {
          ask: 'Anna answers «Потому что я устала.» Which question did she hear?',
          replies: ['Почему ты не пришла?', 'Куда ты пошла?', 'Когда ты пришла?'],
          right: 0,
          why: 'Потому что answers почему, why. Куда asks where to, and когда asks when.',
        },
      },
      {
        check: {
          ask: 'Fill the gap. «Я устал, ___ пошёл домой.»',
          replies: ['потому что', 'поэтому', 'почему'],
          right: 1,
          why: 'Поэтому introduces the result: I was tired, so I went home. Потому что would give the reason instead.',
        },
      },
      { speak: { text: 'Я пошёл домой, потому что было поздно.', say: 'ya pahsh-YOL dah-MOY, pah-tah-MOO shtoh BY-lah POHZ-nah', means: 'I went home because it was late.' } },
      {
        lab: {
          title: 'The story on cards',
          at: 1,
          intro: 'Come to the samovar table. Lyudmila Petrovna has a story on four cards, shuffled, and she wants it told in order.',
          steps: [
            { do: 'Turn the four cards face up', see: 'The cards read: Она купила хлеб. Она пошла в магазин. Она вернулась домой. Она проснулась. They lie in no order at all.' },
            {
              do: 'Choose the card that comes first',
              ask: 'Which card opens the story?',
              replies: ['Она проснулась.', 'Она купила хлеб.', 'Она вернулась домой.'],
              right: 0,
              why: 'She has to wake up before anything else: проснулась.',
            },
            {
              do: 'Join the next two with a word',
              ask: '«Сначала она пошла в магазин, ___ купила хлеб.»',
              replies: ['потому что', 'потом', 'когда'],
              right: 1,
              why: 'Потом, then, joins events in order. First she went, then she bought.',
            },
            {
              do: 'Close the story',
              ask: '«___ она вернулась домой.»',
              replies: ['Почему', 'Сначала', 'Наконец'],
              right: 2,
              why: 'Наконец, at last, ends the story: finally she came home.',
            },
            {
              do: 'Give her reason',
              ask: '«Она купила хлеб, ___ дома не было хлеба.»',
              replies: ['почему', 'потому что', 'поэтому'],
              right: 1,
              why: 'The reason: because there was no bread at home. Поэтому would reverse the logic, and почему is a question.',
            },
          ],
          record: 'Write four sentences telling your morning in order, with сначала, потом and наконец.',
          after: 'Lyudmila Petrovna lines up the cards. A story in four steps, in order: that is all a story is.',
        },
      },
      { translate: { ask: 'Write in Russian: First I woke up, then I drank tea.', accept: ['Сначала я проснулся, потом выпил чай', 'Сначала я проснулась, потом выпила чай', 'Сначала я проснулся, потом я выпил чай', 'Сначала я проснулась, потом я выпила чай', 'snachala ya prosnulsya potom vypil chay', 'snachala ya prosnulas potom vypila chay', 'snachala ya prosnulsya potom ya vypil chay', 'snachala ya prosnulas potom ya vypila chay'], hint: 'Сначала … , потом … with two done verbs.' } },
      { translate: { ask: 'Write in Russian: I did not come because I was tired.', accept: ['Я не пришёл, потому что устал', 'Я не пришла, потому что устала', 'Я не пришёл, потому что я устал', 'Я не пришла, потому что я устала', 'ya ne prishyol potomu chto ustal', 'ya ne prishel potomu chto ustal', 'ya ne prishla potomu chto ustala'], hint: 'Я не пришёл, then потому что and a done verb.' } },
      {
        listen: {
          text: 'Когда я пришёл, мама готовила обед.',
          ask: 'What was Mom doing when he got home?',
          replies: ['Cooking dinner', 'Eating dinner', 'Reading'],
          right: 0,
          why: 'Готовила is the doing verb of готовить, to cook: she was cooking while he came in.',
        },
      },
      {
        note: {
          prompt: 'Write a short story of your own morning in the past: first, then, at last. Say which verbs are done and which are doing, and why.',
          example: 'Сначала я проснулся. Потом я выпил чай. Наконец я пошёл на работу.',
        },
      },
      { pause: PAUSE },
      { say: 'Now you can tell a story. Aspect gives it shape: done verbs for events, doing verbs for the scene. Next class we look ahead, to plans and opinions.' },
    ],
    recap: [
      'Сначала, потом, а потом and наконец put events in order. Each event of the story is a done verb.',
      'Когда, when: a done verb is the event, a doing verb is the background. Когда я пришёл, мама готовила обед.',
      'Почему asks why. Потому что gives the reason, and поэтому gives the result: so, that is why.',
      'Reflexive verbs keep -ся or -сь at the end: проснулся, проснулась, вернулся.',
    ],
    words: [
      { term: 'сначала', means: 'first, at first', say: 'snah-CHAH-lah' },
      { term: 'потом', means: 'then, later', say: 'pah-TOHM' },
      { term: 'наконец', means: 'at last, finally', say: 'nah-kah-NYETS' },
      { term: 'когда', means: 'when', say: 'kahg-DAH' },
      { term: 'потому что', means: 'because', say: 'pah-tah-MOO shtoh' },
      { term: 'почему', means: 'why', say: 'pah-chee-MOO' },
      { term: 'поэтому', means: 'so, that is why', say: 'pah-EH-tah-moo' },
      { term: 'проснулся, проснулась', means: 'woke up (m, f)', say: 'prahs-NOOL-sya, prahs-NOO-lahs' },
      { term: 'вернулся, вернулась', means: 'came back (m, f)', say: 'vyer-NOOL-sya, vyer-NOO-lahs' },
      { term: 'устал, устала', means: 'got tired, is tired (m, f)', say: 'oo-STAHL, oo-STAH-lah' },
      { term: 'обед', means: 'dinner, the midday meal', say: 'ah-BYET' },
      { term: 'хлеб', means: 'bread', say: 'khlyep' },
    ],
    homework: {
      deed: 'Write and say a story of your day in ten sentences',
      how: 'Write ten sentences about a day last week, in order, using сначала, потом, когда, наконец and at least one потому что. Mark each verb as done or doing. Say the story aloud, or record it, and play it back.',
      link: 'https://en.wiktionary.org',
    },
  },
];

export const EXAM = [
  {
    ask: 'Anna is telling what she did yesterday. Which sentence is right?',
    replies: ['Вчера я делал уроки', 'Вчера я делало уроки', 'Вчера я делала уроки', 'Вчера я делали уроки'],
    right: 2,
    why: 'Anna is a woman, so the past takes -ла: делала. Делал is for a man, -ло for a neuter word and -ли for plurals.',
  },
  {
    ask: 'The letter was on the table. Письмо is a neuter word. Which is right?',
    replies: ['Письмо был на столе', 'Письмо была на столе', 'Письмо были на столе', 'Письмо было на столе'],
    right: 3,
    why: 'The past of быть agrees with the thing: neuter письмо takes было.',
  },
  {
    ask: 'Which sentence says “I read the whole book,” finished?',
    replies: ['Я читал всю книгу', 'Я прочитал всю книгу', 'Я читаю всю книгу', 'Я не читал книгу'],
    right: 1,
    why: 'A finished result needs the done verb: прочитал. Читал only says reading went on.',
  },
  {
    ask: 'Dad did not manage to read the book through. Which sentence fits best?',
    replies: ['Папа не прочитал эту книгу', 'Папа не читали эту книгу', 'Папа не читала эту книгу', 'Папа не был эту книгу'],
    right: 0,
    why: 'Не прочитал says he did not get it read through. The other forms do not agree with Папа, or use the wrong verb.',
  },
  {
    ask: 'Which clue word points to the done verb, such as прочитал?',
    replies: ['каждый день', 'весь вечер', 'наконец', 'обычно'],
    right: 2,
    why: 'Наконец, at last, marks a finished result. Каждый день, весь вечер and обычно point to the doing verb.',
  },
  {
    ask: 'You want to say “to buy” as a doing verb and a done verb. Which pair is right?',
    replies: ['покупать — купить', 'пить — выпить', 'есть — съесть', 'писать — написать'],
    right: 0,
    why: 'Покупать is the doing verb, купить the done verb. The others are drink, eat and write.',
  },
  {
    ask: 'Kostya took the train from Saint Petersburg and arrived. «Он ___ из Петербурга.»',
    replies: ['пришёл', 'приехал', 'ушёл', 'пошёл'],
    right: 1,
    why: 'A train is a vehicle, and he arrived: приехал. Из and the genitive say where from.',
  },
  {
    ask: 'Maria went to the cinema with her sister. «Мария пошла в кино с ___.»',
    replies: ['сестра', 'сестрой', 'сестру', 'сестре'],
    right: 1,
    why: 'After с, a feminine word takes -ой: с сестрой. The other forms are other cases.',
  },
  {
    ask: 'Dad went to the shop and is back home now. Which sentence says that?',
    replies: ['Папа пошёл в магазин', 'Папа пришёл в магазин', 'Папа ходил в магазин', 'Папа шёл в магазин'],
    right: 2,
    why: 'A round trip: ходил. Пошёл says he set off, шёл says he was walking there, and пришёл means he arrived.',
  },
  {
    ask: 'You were tired, so you went home. Which sentence says it?',
    replies: ['Я устал, когда пошёл домой', 'Я пошёл домой, почему устал', 'Я устал, потому что пошёл домой', 'Я устал, поэтому пошёл домой'],
    right: 3,
    why: 'Поэтому introduces the result: I was tired, so I went home. Когда would say I got tired while going home, потому что would turn the order around, and почему is a question.',
  },
];
