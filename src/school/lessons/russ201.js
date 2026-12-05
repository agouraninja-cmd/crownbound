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
  {
    id: 'russ201-5',
    title: 'Practice: ещё не, уже, никогда, каждый день',
    minutes: 12,
    goals: [
      'Choose doing or done in new sentences by reading the clue words',
      'Answer Ты уже сделал …? with Да, уже … or Нет, ещё не …',
      'Spot and fix the two classic aspect mistakes',
    ],
    steps: [
      {
        say: 'Welcome back. Unit 1 gave you the tools. This unit is practice: the same skills on new sentences, until the choice feels natural.',
        board: {
          title: 'RUSS 201 · Lesson 5: Practice',
          lines: [
            'Doing: habit, process, how long (читал)',
            'Done: one result, a finish (прочитал)',
            'каждый день, часто, долго → doing',
            'наконец, сразу, за час → done',
          ],
        },
      },
      {
        say: 'First tool: ask yourself “every day, or once and finished?” If you can add “every day” or “often,” use the doing verb.',
      },
      {
        phrase: {
          text: 'Каждое утро я пил кофе.',
          say: 'KAHZH-dah-yeh OO-trah ya peel KOH-fyeh',
          means: 'Every morning I drank coffee.',
        },
      },
      {
        say: 'Learn the habit words as a set: каждый день, часто, обычно, всегда. Keep them on a card. Each one points to the doing verb.',
      },
      {
        say: 'For one finished event, use the done verb. Вчера я выпил кофе и сразу пошёл на работу. Сразу means “right away,” and it likes done verbs.',
      },
      {
        phrase: {
          text: 'Вчера я написал письмо.',
          say: 'vchee-RAH ya nah-pee-SAHL pees-MOH',
          means: 'Yesterday I wrote a letter. (finished)',
        },
      },
      {
        say: 'Put the two side by side. One picture is a habit, the other a finished event.',
        board: {
          title: 'Habit or event?',
          lines: [
            'Каждый день я писал письмо. (habit)',
            'Вчера я написал письмо. (one event)',
            'Часто я звонил домой. (habit)',
            'Вчера я позвонил домой. (one event)',
          ],
        },
      },
      {
        check: {
          ask: 'You did this every week last year. «Каждую неделю я ___ письмо.» (писать — написать)',
          replies: ['писал', 'написал', 'писать'],
          right: 0,
          why: 'Каждую неделю, every week, is a habit, so the doing verb: писал. Написал is one finished letter. Писать is the infinitive.',
        },
      },
      {
        say: 'The doing verb also sets a scene. Когда ты позвонил, я читал: when you called, I was reading. Reading was going on, and the call was the event.',
      },
      {
        phrase: {
          text: 'Когда ты позвонил, я читал.',
          say: 'kahg-DAH ty pahz-vah-NEEL, ya chee-TAHL',
          means: 'When you called, I was reading.',
        },
      },
      {
        say: 'Now two words you will use all the time. Уже means “already,” and ещё не means “not yet.” They answer the question Ты уже сделал …?',
        board: {
          title: 'Already? Not yet?',
          lines: [
            'Ты уже сделал уроки?',
            'Да, уже сделал.',
            'Нет, ещё не сделал.',
            'ещё не + done verb = not done yet',
            'никогда не + doing verb = never',
          ],
        },
      },
      {
        phrase: {
          text: 'Ты уже сделал уроки?',
          say: 'ty oo-ZHEH ZDYEH-lahl oo-ROH-kee',
          means: 'Have you already done your homework?',
        },
      },
      {
        speak: {
          text: 'Нет, ещё не сделал.',
          say: 'nyet yee-SHCHOH nyeh ZDYEH-lahl',
          means: 'No, not yet. (I haven’t done it.)',
        },
      },
      {
        say: 'Why a done verb after ещё не? The finish is still ahead. Я ещё не ел is also fine, but for весь суп use the done verb.',
      },
      {
        check: {
          ask: 'Dad has not finished the whole soup yet. «Папа ещё не ___ весь суп.»',
          replies: ['ел', 'съел', 'съела'],
          right: 1,
          why: 'Весь суп, the whole soup, is about a finished result, and ещё не asks for it: съел. Съела is feminine, and папа is a man.',
        },
      },
      {
        say: 'Never is different: it covers your whole life, not one finished act, so it takes the doing verb. Я никогда не пил квас.',
      },
      {
        speak: {
          text: 'Он никогда не пил квас.',
          say: 'ohn nee-kahg-DAH nyeh peel kvahs',
          means: 'He has never drunk kvas.',
        },
      },
      {
        listen: {
          text: 'Он никогда не пил квас.',
          ask: 'What did the speaker say?',
          replies: ['He has never drunk kvas', 'He drank kvas yesterday', 'He is drinking kvas now'],
          right: 0,
          why: 'Никогда не means “never,” and пил is the doing verb. Together: he has never drunk kvas.',
        },
      },
      {
        say: 'Two classic mistakes. One: a done verb for a habit. Two: a doing verb with a time the job finished within, like за час, “in an hour.”',
        board: {
          title: 'Catch the mistake',
          lines: [
            'Wrong: Каждый день я прочитал газету.',
            'Right: Каждый день я читал газету.',
            'Wrong: Я делал уроки за час.',
            'Right: Я сделал уроки за час.',
          ],
        },
      },
      {
        speak: {
          text: 'Я сделал уроки за час.',
          say: 'ya ZDYEH-lahl oo-ROH-kee zah chahs',
          means: 'I did my homework in an hour.',
        },
      },
      {
        say: 'To check your own work, cover the verb and say the clue out loud: habit? how long? finished? The clue word usually answers it.',
      },
      {
        lab: {
          title: 'Sort the sentence cards',
          at: 0,
          intro: 'Come to the demonstration table. Four cards lie face up, each missing a verb. Read the clue and fill the gap.',
          steps: [
            {
              do: 'Read card one',
              ask: 'Каждый вечер он ___ новости. (смотреть — посмотреть)',
              replies: ['посмотрел', 'смотрел', 'смотрели'],
              right: 1,
              why: 'Каждый вечер, every evening, is a habit: the doing verb смотрел.',
            },
            {
              do: 'Read card two',
              ask: 'Наконец она ___ письмо. (писать — написать)',
              replies: ['писала', 'написала', 'написали'],
              right: 1,
              why: 'Наконец, at last, marks a finish: написала.',
            },
            {
              do: 'Read card three',
              ask: 'Я ___ уроки два часа. (делать — сделать)',
              replies: ['делал', 'сделал', 'делали'],
              right: 0,
              why: 'Два часа says how long it went on, not that it ended: the doing verb делал.',
            },
            {
              do: 'Read card four',
              ask: 'Вчера я ___ новую книгу за вечер. (читать — прочитать)',
              replies: ['читал', 'прочитал', 'читаю'],
              right: 1,
              why: 'За вечер, in one evening, gives a time the job finished within: прочитал.',
            },
          ],
          record: 'Write one habit and one finished event from your own week, in Russian.',
          after: 'Good sorting. These are only cards, but Russians make this choice in nearly every sentence about the past.',
        },
      },
      {
        translate: {
          ask: 'Write in Russian: Every day I read the newspaper.',
          accept: [
            'Каждый день я читал газету',
            'Каждый день я читала газету',
            'Каждый день читал газету',
            'Каждый день читала газету',
            'kazhdyy den ya chital gazetu',
            'kazhdyi den ya chital gazetu',
            'kazhdyy den ya chitala gazetu',
            'kazhdyi den ya chitala gazetu',
          ],
          hint: 'Каждый день, then the doing verb and газету.',
        },
      },
      {
        translate: {
          ask: 'Write in Russian: I have not done my homework yet.',
          accept: [
            'Я ещё не сделал уроки',
            'Я ещё не сделала уроки',
            'Ещё не сделал уроки',
            'Ещё не сделала уроки',
            'ya eshche ne sdelal uroki',
            'ya yeshche ne sdelal uroki',
            'ya eshche ne sdelala uroki',
            'ya yeshche ne sdelala uroki',
          ],
          hint: 'Я ещё не, then the done verb of делать.',
        },
      },
      {
        note: {
          prompt: 'Write two sentences about last week, one habit and one finished event. Mark which verb is doing and which is done.',
          example: 'Каждое утро я пил чай. В среду я купил чай.',
        },
      },
      {
        pause: 'Вопросы? Any questions so far? Ask me anything: hold V to talk, or type it.',
      },
      {
        say: 'You now have a test for any sentence: habit or process, or one finished result? Next: verbs that break the usual past, like мог, шёл and взял.',
      },
    ],
    recap: [
      'Habit, process and how long take the doing verb. One finished result takes the done verb.',
      'Уже and ещё не answer “already?” and “not yet?”: Ты уже сделал? — Нет, ещё не сделал. Ещё не takes the done verb.',
      'Никогда не takes the doing verb: Я никогда не пил квас.',
      'The two classic mistakes: a done verb for a habit, and a doing verb with за час. Cover the verb and read the clue to check.',
    ],
    words: [
      {
        term: 'уже',
        means: 'already',
        say: 'oo-ZHEH',
      },
      {
        term: 'ещё не',
        means: 'not yet',
        say: 'yee-SHCHOH nyeh',
      },
      {
        term: 'никогда не',
        means: 'never',
        say: 'nee-kahg-DAH nyeh',
      },
      {
        term: 'сразу',
        means: 'right away',
        say: 'SRAH-zoo',
      },
      {
        term: 'за час',
        means: 'in an hour',
        say: 'zah chahs',
      },
      {
        term: 'каждое утро',
        means: 'every morning',
        say: 'KAHZH-dah-yeh OO-trah',
      },
      {
        term: 'каждый вечер',
        means: 'every evening',
        say: 'KAHZH-dy VYEH-cheer',
      },
      {
        term: 'новости',
        means: 'news',
        say: 'NOH-vah-stee',
      },
      {
        term: 'квас',
        means: 'kvas, a bread drink',
        say: 'kvahs',
      },
      {
        term: 'уроки',
        means: 'homework, lessons',
        say: 'oo-ROH-kee',
      },
    ],
    homework: {
      deed: 'Write and check twelve past-tense sentences: habit or finished',
      how: 'Write twelve sentences about last week: six habits (use каждый день, часто, обычно) and six finished events (use наконец, сразу, за час). 1. Pick the verb pair for each in Wiktionary. 2. Choose the doing or the done verb. 3. Cover the verb, read the clue, and check. 4. Fix any slip and read the twelve aloud once. Keep the page.',
      link: 'https://en.wiktionary.org',
    },
  },
  {
    id: 'russ201-6',
    title: 'Irregular pasts: мог, шёл, сел, взял, дал',
    minutes: 12,
    goals: [
      'Say the past of мочь, идти, сесть, есть, взять and дать',
      'Tell мог (was able) from смог (managed to) and сел from сидел',
      'Tell a story with шёл and пошёл: Когда я шёл домой, пошёл дождь',
    ],
    steps: [
      {
        say: 'Most pasts follow the rule: drop -ть, add -л. A few of the most common verbs do not. You have already met one, пришёл. Today we meet the family.',
        board: {
          title: 'RUSS 201 · Lesson 6: The Odd Ones',
          lines: [
            'мочь → мог, могла, могли',
            'идти → шёл, шла, шли',
            'сесть → сел, села, сели',
            'есть → ел, ела, ели',
            'взять → взял · дать → дал',
          ],
        },
      },
      {
        say: 'Идти, to walk, goes back to an old stem: шёл, шла, шло, шли. Prefixes ride on it: пришёл, ушёл, пошёл. The feminine has no ё: шла.',
      },
      {
        phrase: {
          text: 'Он шёл домой.',
          say: 'ohn SHYOL dah-MOY',
          means: 'He was walking home.',
        },
      },
      {
        phrase: {
          text: 'Она шла домой.',
          say: 'ah-NAH shlah dah-MOY',
          means: 'She was walking home.',
        },
      },
      {
        say: 'Мочь, can, gives мог, могла, могло, могли. For all but the man the stress sits on the end: мог, mohk, but могла, mah-GLAH.',
      },
      {
        say: 'Мочь has a done twin, смочь: смог, смогла. Мог says you were able; смог says you managed to, once. Не смог: you did not manage.',
        board: {
          title: 'мог or смог?',
          lines: [
            'мог: was able, could',
            'Я не мог спать. (I could not sleep.)',
            'смог: managed to',
            'Вчера я не смог прийти. (I couldn’t make it.)',
            'смог, смогла, смогли',
          ],
        },
      },
      {
        speak: {
          text: 'Вчера я не смог прийти.',
          say: 'vchee-RAH ya nyeh smohk pree-TEE',
          means: 'Yesterday I couldn’t make it.',
        },
      },
      {
        check: {
          ask: 'Anna could not sleep. «Анна не ___ спать.» (мочь)',
          replies: ['мог', 'могла', 'могли'],
          right: 1,
          why: 'Анна is a woman, so the past of мочь is могла. Мог is for a man, могли for plurals.',
        },
      },
      {
        phrase: {
          text: 'Я не мог спать.',
          say: 'ya nyeh mohk spaht',
          means: 'I could not sleep.',
        },
      },
      {
        say: 'Быть belongs to this family too: был, была, было, были. The stress pattern is the same as взял and взяла: был, but была on the end.',
      },
      {
        say: 'Сесть, to sit down, gives сел, села, сели. Сидеть, to be sitting, is regular: сидел. So Он сел is the moment he sat down, and Он сидел is the state.',
      },
      {
        phrase: {
          text: 'Он сел у окна.',
          say: 'ohn syel oo ahk-NAH',
          means: 'He sat down by the window.',
        },
      },
      {
        say: 'Есть, to eat, gives ел, ела, ели; its done twin съесть gives съел. Взять, to take: взял, взяла, взяли. Дать, to give: дал, дала, дали.',
        board: {
          title: 'Take · give · eat',
          lines: [
            'взять → взял, взяла, взяло, взяли',
            'дать → дал, дала, дало, дали',
            'есть → ел, ела · съесть → съел, съела',
            'принести → принёс, принесла',
            'Their future comes in RUSS 202.',
          ],
        },
      },
      {
        speak: {
          text: 'Она взяла чай.',
          say: 'ah-NAH vzyah-LAH chay',
          means: 'She took the tea.',
        },
      },
      {
        speak: {
          text: 'Он дал ключ.',
          say: 'ohn dahl klyooch',
          means: 'He gave the key.',
        },
      },
      {
        say: 'Stress traps. Взял and дал lean on the front, but взяла and дала lean on the end. Say those four twice: stress cannot be guessed.',
      },
      {
        check: {
          ask: 'Mom took the umbrella. «Мама ___ зонт.» (взять)',
          replies: ['взяла', 'взял', 'взяли'],
          right: 0,
          why: 'Мама is a woman, so взяла. Взял would be a man, взяли plural.',
        },
      },
      {
        say: 'To check your work with any odd verb, write four forms in a row: man, woman, neuter, plural. If one surprises you, learn that row by heart.',
      },
      {
        say: 'Now a pair that makes a story. Когда я шёл домой, пошёл дождь. Шёл, doing: I was walking. Пошёл, done, here “began”: it began to rain.',
        board: {
          title: 'Walking and raining',
          lines: [
            'Когда я шёл домой, пошёл дождь.',
            'шёл = was walking (doing)',
            'пошёл = set off, began (done)',
            'Шёл дождь. = It was raining.',
            'Пошёл дождь. = It began to rain.',
          ],
        },
      },
      {
        say: 'Russians use идти for weather: шёл дождь, шёл снег. When it starts, they use the done verb: пошёл дождь, пошёл снег.',
      },
      {
        speak: {
          text: 'Когда я шёл домой, пошёл дождь.',
          say: 'kahg-DAH ya shyol dah-MOY pah-SHYOL dohzht',
          means: 'When I was walking home, it began to rain.',
        },
      },
      {
        listen: {
          text: 'Шёл снег.',
          ask: 'What was the weather?',
          replies: ['It was snowing', 'It began to snow', 'It melted'],
          right: 0,
          why: 'Шёл is the doing verb of идти. Шёл снег is a scene: it was snowing. It began to snow would be пошёл снег.',
        },
      },
      {
        lab: {
          title: 'The packed bag',
          at: 2,
          intro: 'Come to the train compartment. Kostya is telling you what happened at the station while he packed. Pick each verb.',
          steps: [
            {
              do: 'Hear what Kostya took',
              ask: 'Я ___ чемодан и пошёл на вокзал. (взять)',
              replies: ['взяла', 'взял', 'взяли'],
              right: 1,
              why: 'Kostya is a man: взял.',
            },
            {
              do: 'Hear who sold the ticket',
              ask: 'Кассирша ___ билет. (дать)',
              replies: ['дал', 'дала', 'дали'],
              right: 1,
              why: 'Кассирша, the cashier, is a woman: дала.',
            },
            {
              do: 'Hear about the bench',
              ask: 'Потом он ___ на скамейку. (сесть)',
              replies: ['сел', 'села', 'сидел'],
              right: 0,
              why: 'A moment, he sat down: the done verb сел. Сидел would be sitting there.',
            },
            {
              do: 'Hear about the rain',
              ask: 'Когда мы ___ на вокзал, пошёл дождь. (идти; we were walking)',
              replies: ['шли', 'пошли', 'пришли'],
              right: 0,
              why: 'We were walking when it began: the doing verb шли. Пошли is set off, пришли is arrived.',
            },
          ],
          record: 'Write three sentences about what you took, gave or ate yesterday.',
          after: 'Kostya raises his tea glass. The odd verbs are the common ones, so you will hear them every day.',
        },
      },
      {
        translate: {
          ask: 'Write in Russian: He sat down by the window.',
          accept: [
            'Он сел у окна',
            'Он сел около окна',
            'Он сел возле окна',
            'on sel u okna',
            'on sel okolo okna',
            'on sel vozle okna',
          ],
          hint: 'The past of сесть, then у and окна.',
        },
      },
      {
        translate: {
          ask: 'Write in Russian: She took the umbrella.',
          accept: [
            'Она взяла зонт',
            'Она взяла зонтик',
            'Взяла зонт',
            'ona vzyala zont',
            'ona vzyala zontik',
            'vzyala zont',
          ],
          hint: 'The past of взять for a woman, then зонт.',
        },
      },
      {
        note: {
          prompt: 'Write the four past forms (man, woman, neuter, plural) of three odd verbs from today, with a sentence for each.',
          example: 'взял, взяла, взяло, взяли: Он взял книгу.',
        },
      },
      {
        pause: 'Вопросы? Any questions so far? Ask me anything: hold V to talk, or type it.',
      },
      {
        say: 'Odd verbs are common verbs, so each one you learn pays back every day. Next lesson: one trip, four verbs, and how to choose between them.',
      },
    ],
    recap: [
      'Идти, мочь, сесть, есть, взять and дать have irregular pasts: шёл, мог, сел, ел, взял, дал, each with a feminine and plural form.',
      'Смог says you managed to, once; мог says you were able. Сел is sitting down, сидел is being seated.',
      'Шёл is doing (was walking) and пошёл is done (set off, began): Когда я шёл домой, пошёл дождь.',
      'To learn an odd verb, write its four forms in a row (m, f, n, pl) and mind the stress: взял but взяла.',
    ],
    words: [
      {
        term: 'шёл, шла',
        means: 'was walking (m, f)',
        say: 'shyol, shlah',
      },
      {
        term: 'мог, могла',
        means: 'could, was able (m, f)',
        say: 'mohk, mah-GLAH',
      },
      {
        term: 'смог, смогла',
        means: 'managed to (m, f)',
        say: 'smohk, smah-GLAH',
      },
      {
        term: 'сел, села',
        means: 'sat down (m, f)',
        say: 'syel, SYEH-lah',
      },
      {
        term: 'ел, ела',
        means: 'ate (m, f)',
        say: 'yel, YEH-lah',
      },
      {
        term: 'взял, взяла',
        means: 'took (m, f)',
        say: 'vzyahl, vzyah-LAH',
      },
      {
        term: 'дал, дала',
        means: 'gave (m, f)',
        say: 'dahl, dah-LAH',
      },
      {
        term: 'принёс',
        means: 'brought',
        say: 'pree-NYOS',
      },
      {
        term: 'дождь',
        means: 'rain',
        say: 'dohzht',
      },
      {
        term: 'снег',
        means: 'snow',
        say: 'snyek',
      },
    ],
    homework: {
      deed: 'Make a table of eight odd pasts and use each in a sentence',
      how: 'On paper or in a spreadsheet, make a table with eight verbs from today or from Lesson 1 (мочь, идти, сесть, есть, взять, дать, пришёл, жить). 1. Write the four past forms in each row: man, woman, neuter, plural. 2. Mark the stressed vowel on the feminine form. 3. Add one real sentence about your own week to each row. 4. Read the table aloud twice. Keep the page.',
      link: 'https://en.wiktionary.org',
    },
  },
  {
    id: 'russ201-7',
    title: 'One way, round trip, set off: шёл, пошёл, ходил',
    minutes: 13,
    goals: [
      'Choose between шёл, пошёл, ходил and ушёл for the same trip',
      'Do the same by vehicle with ехал, поехал, ездил and уехал',
      'Say where you came from with из and с: из школы, с работы',
    ],
    steps: [
      {
        say: 'One trip, four verbs. Which you choose depends on where the camera is: on the road, at the start, back home, or still away.',
        board: {
          title: 'RUSS 201 · Lesson 7: Trips',
          lines: [
            'шёл — was walking there (doing)',
            'пошёл — set off (done)',
            'ходил — went and came back',
            'ушёл — left, is not here',
            'пришёл — arrived',
          ],
        },
      },
      {
        say: 'Шёл is the camera on the road: Я шёл на работу, I was walking to work. Nothing is said about arriving.',
      },
      {
        phrase: {
          text: 'Я шёл на работу.',
          say: 'ya shyol nah rah-BOH-too',
          means: 'I was walking to work.',
        },
      },
      {
        say: 'Пошёл is the camera at the start: He set off. Папа пошёл в магазин means Dad has set off for the shop. He may be on the way, or there.',
      },
      {
        phrase: {
          text: 'Папа пошёл в магазин.',
          say: 'PAH-pah pah-SHYOL v mah-gah-ZEEN',
          means: 'Dad has gone to the shop. (set off)',
        },
      },
      {
        say: 'Compare them. Dad left and is not here: ушёл. Dad went and is back: ходил. Same shop, different news.',
        board: {
          title: 'Where is Dad?',
          lines: [
            'Папа пошёл в магазин. (on the way, or there)',
            'Папа ушёл. (he left; not here)',
            'Папа ходил в магазин. (went and is back)',
            'Папа пришёл. (he has arrived)',
            'Папа шёл в магазин. (was walking there)',
          ],
        },
      },
      {
        check: {
          ask: 'Mom is back from the post office. What do you say? «Мама ___ на почту.»',
          replies: ['пошла', 'ходила', 'шла'],
          right: 1,
          why: 'Back again, a round trip: ходила. Пошла says she has set off, and шла says she was walking there.',
        },
      },
      {
        say: 'Vehicles work the same way. Ехал: was riding. Поехал: set off. Ездил: went and back. Уехал: left. Приехал: arrived. (Ехать, ездить: RUSS 104.)',
        board: {
          title: 'By vehicle',
          lines: [
            'ехал — was riding there',
            'поехал — set off',
            'ездил — went and came back',
            'уехал — left, is away',
            'приехал — arrived',
          ],
        },
      },
      {
        phrase: {
          text: 'Мы ездили в Казань.',
          say: 'my YEZ-dee-lee v kah-ZAHN',
          means: 'We went to Kazan (and came back).',
        },
      },
      {
        speak: {
          text: 'Он уехал вчера.',
          say: 'ohn oo-YEH-khahl vchee-RAH',
          means: 'He left yesterday (and is away).',
        },
      },
      {
        say: 'Ходил has a second job: a habit. Каждый день я ходил на работу пешком means every day I walked to work. Пешком means on foot.',
      },
      {
        speak: {
          text: 'Каждый день я ходил на работу пешком.',
          say: 'KAHZH-dy dyen ya khah-DEEL nah rah-BOH-too pyesh-KOHM',
          means: 'Every day I walked to work.',
        },
      },
      {
        say: 'Arriving and leaving have habit forms too: приходить, приезжать, уходить, уезжать. The done twins are прийти, приехать, уйти, уехать.',
        board: {
          title: 'Arrive and leave',
          lines: [
            'приходить — прийти (come on foot)',
            'приезжать — приехать (arrive by vehicle)',
            'уходить — уйти · уезжать — уехать',
            'Habit: приходил, уходил',
            'Event: пришёл, ушёл',
          ],
        },
      },
      {
        speak: {
          text: 'Он всегда приходил домой поздно.',
          say: 'ohn vseg-DAH pree-hah-DEEL dah-MOY POHZ-nah',
          means: 'He always came home late.',
        },
      },
      {
        say: 'Your verb answers the listener’s question. Is he here? Пришёл or ходил. Is he away? Ушёл. Is he on the way? Пошёл or шёл.',
      },
      {
        say: 'To check your work, ask three things: is he here, away, or on the way? Is it one trip or a habit? Is the camera on the road or at the end?',
      },
      {
        say: 'Now where from. Coming from a place takes из or с plus the genitive. A word that takes в almost always takes из, and a word that takes на takes с.',
        board: {
          title: 'Where from?',
          lines: [
            'в школу → из школы',
            'на работу → с работы',
            'на вокзал → с вокзала',
            'Я пришёл с работы.',
            'Он приехал из Москвы.',
          ],
        },
      },
      {
        check: {
          ask: 'He came from the station. «Он приехал ___ вокзала.»',
          replies: ['из', 'с', 'в'],
          right: 1,
          why: 'You go на вокзал, so you come с вокзала. Из goes with words that take в.',
        },
      },
      {
        phrase: {
          text: 'Я пришёл с работы.',
          say: 'ya pree-SHYOL s rah-BOH-ty',
          means: 'I came back from work.',
        },
      },
      {
        say: 'In a story: Я шёл с работы и встретил подругу. I was walking home from work and met a friend. Встретил is a done verb: one event.',
      },
      {
        speak: {
          text: 'Я шёл с работы и встретил подругу.',
          say: 'ya shyol s rah-BOH-ty ee VSTREH-teel pah-DROO-goo',
          means: 'I was walking home from work and met a friend.',
        },
      },
      {
        listen: {
          text: 'Папа ушёл в магазин.',
          ask: 'Where is Dad now?',
          replies: ['He left, so he is away', 'He went and is back already', 'He has not left yet'],
          right: 0,
          why: 'Ушёл means he left and is not here. If he were back, you would hear ходил.',
        },
      },
      {
        lab: {
          title: 'Where did everyone go?',
          at: 2,
          intro: 'Come to the train compartment. Kostya is checking who got on, who went out and who is back. Pick the right verb.',
          steps: [
            {
              do: 'Ask about Masha',
              ask: 'Где Маша? — Она ___ в вагон-ресторан и ещё не вернулась.',
              replies: ['ходила', 'пошла', 'шла'],
              right: 1,
              why: 'She set off and has not come back: пошла. Ходила would say she is already back.',
            },
            {
              do: 'Masha returns',
              ask: 'Теперь она вернулась. Она ___ в вагон-ресторан.',
              replies: ['пошла', 'ходила', 'ушла'],
              right: 1,
              why: 'Back again: ходила.',
            },
            {
              do: 'Ask about Kazan',
              ask: 'Они ___ в Казань три раза.',
              replies: ['поехали', 'ездили', 'ехали'],
              right: 1,
              why: 'Three times and back, repeated trips: ездили.',
            },
            {
              do: 'Ask about Moscow',
              ask: 'Мы ___ из Москвы вчера вечером. (arrived by train)',
              replies: ['приехали', 'ездили', 'пришли'],
              right: 0,
              why: 'A train is a vehicle and arrival is a result: приехали.',
            },
          ],
          record: 'Write four sentences about your last trip: one round trip, one set off, one arrival and one with из or с.',
          after: 'Kostya taps the timetable. Trips are the camera moving: start, road, end, back.',
        },
      },
      {
        translate: {
          ask: 'Write in Russian: Dad went to the shop and came back.',
          accept: [
            'Папа ходил в магазин',
            'Папа ходил в магазин и вернулся',
            'Папа ходил в магазин и пришёл',
            'papa khodil v magazin',
            'papa hodil v magazin',
            'papa khodil v magazin i vernulsya',
          ],
          hint: 'The verb that means a round trip.',
        },
      },
      {
        translate: {
          ask: 'Write in Russian: She came back from work.',
          accept: ['Она пришла с работы', 'Она вернулась с работы', 'ona prishla s raboty', 'ona vernulas s raboty'],
          hint: 'Она, a verb of coming, then с and работы.',
        },
      },
      {
        note: {
          prompt: 'Write four sentences about your last trip, using ходил or ездил, пошёл or поехал, приехал, and из or с.',
          example: 'Я ездил в горы. Мы поехали рано. Мы приехали в десять. Я пришёл домой с вокзала.',
        },
      },
      {
        pause: 'Вопросы? Any questions so far? Ask me anything: hold V to talk, or type it.',
      },
      {
        say: 'You now choose a trip verb by asking where the camera is. Next lesson: put scenes and events together into a real story.',
      },
    ],
    recap: [
      'Шёл is on the road, пошёл is set off, ходил is a round trip or a habit, ушёл is gone, пришёл is arrived.',
      'By vehicle: ехал, поехал, ездил, уехал, приехал. Habits use приходил, приезжал, уходил, уезжал.',
      'Coming from: из with words that take в (из школы), с with words that take на (с работы, с вокзала).',
      'In a story, a trip in progress is a scene (шёл с работы) and a meeting on the way is an event (встретил).',
    ],
    words: [
      {
        term: 'ушёл, ушла',
        means: 'left (m, f)',
        say: 'oo-SHYOL, oo-SHLAH',
      },
      {
        term: 'поехал, поехала',
        means: 'set off by vehicle (m, f)',
        say: 'pah-YEH-khahl, pah-YEH-khah-lah',
      },
      {
        term: 'ехал',
        means: 'was riding',
        say: 'YEH-khahl',
      },
      {
        term: 'уехал',
        means: 'left by vehicle',
        say: 'oo-YEH-khahl',
      },
      {
        term: 'пешком',
        means: 'on foot',
        say: 'pyesh-KOHM',
      },
      {
        term: 'всегда',
        means: 'always',
        say: 'vseg-DAH',
      },
      {
        term: 'поздно',
        means: 'late',
        say: 'POHZ-nah',
      },
      {
        term: 'почта',
        means: 'post office',
        say: 'POCH-tah',
      },
      {
        term: 'вокзал',
        means: 'train station',
        say: 'vahk-ZAHL',
      },
      {
        term: 'встретил',
        means: 'met (m)',
        say: 'VSTREH-teel',
      },
      {
        term: 'с работы',
        means: 'from work',
        say: 's rah-BOH-ty',
      },
    ],
    homework: {
      deed: 'Write and send a six-sentence message about where you went',
      how: 'Write a short message in Russian about last weekend. 1. Use six sentences: where you went by foot, by vehicle, a round trip, a trip you set off on, one arrival and one with из or с. 2. Check every verb ending against who did it. 3. Send it to a Russian-speaking friend, teacher or language partner, or email it to yourself. 4. Keep a screenshot or the sent email.',
      link: 'https://en.wiktionary.org',
    },
  },
  {
    id: 'russ201-8',
    title: 'Scene and events: пока, вдруг, в это время',
    minutes: 13,
    goals: [
      'Build a scene with doing verbs and events with done verbs',
      'Link them with пока, вдруг and в это время',
      'Contrast with а and но, and say it was cold or fun with было',
    ],
    steps: [
      {
        say: 'A story has a scene, where things go on, and events, where something happens. Russian shows it in the verb: doing for the scene, done for events.',
        board: {
          title: 'RUSS 201 · Lesson 8: Scene and Events',
          lines: [
            'Scene (doing): Шёл дождь. Мама готовила.',
            'Event (done): Вдруг зазвонил телефон.',
            'пока — while (doing + doing)',
            'в это время — at that time',
            'а — and, but · но — but',
          ],
        },
      },
      {
        say: 'Open with the scene. Было воскресенье. Шёл дождь. Папа читал, мама готовила обед. All doing, all background, like a painting.',
      },
      {
        phrase: {
          text: 'Было воскресенье. Шёл дождь.',
          say: 'BY-lah vahs-kree-SYEH-nyeh. shyol dohzht',
          means: 'It was Sunday. It was raining.',
        },
      },
      {
        say: 'Scenes can be long. Russians love to paint the setting: the weather, the room, who was doing what. Then one event breaks in, and the story moves.',
      },
      {
        say: 'Link two things happening together with пока, while. Both verbs are doing verbs. Пока я готовил, она читала. В это время means “at that time.”',
        board: {
          title: 'Пока: while',
          lines: [
            'Пока я готовил, она читала. (together)',
            'Пока папа читал, мама готовила.',
            'Both verbs doing: both go on at once',
            'В это время дети играли.',
            'в это время = at that time',
          ],
        },
      },
      {
        phrase: {
          text: 'В это время дети играли.',
          say: 'v EH-tah VRYEH-mya DYEH-tee ee-GRAH-lee',
          means: 'At that time the children were playing.',
        },
      },
      {
        phrase: {
          text: 'Пока я готовил, она читала.',
          say: 'pah-KAH ya gah-TOH-veel ah-NAH chee-TAH-lah',
          means: 'While I cooked, she read.',
        },
      },
      {
        say: 'Link events with the words from Lesson 4. Сначала, потом and наконец keep them in order, and each event takes a done verb.',
      },
      {
        say: 'Then something happens. Вдруг, suddenly, wants a done verb: Вдруг зазвонил телефон. The phone rang. Зазвонить is the done verb: it began to ring.',
      },
      {
        speak: {
          text: 'Вдруг зазвонил телефон.',
          say: 'vdroog zah-zvah-NEEL tyeh-lyeh-FOHN',
          means: 'Suddenly the phone rang.',
        },
      },
      {
        say: 'Two done verbs in a row are two events, one after the other. A doing verb and a done verb are a scene and an event.',
        board: {
          title: 'Order of events',
          lines: [
            'Когда я прочитал письмо, я позвонил домой.',
            '(first read, then called)',
            'Когда я читал письмо, зазвонил телефон.',
            '(reading was going on; then the call)',
            'done + done = one after the other',
          ],
        },
      },
      {
        check: {
          ask: 'The phone rang while he was reading. «Когда я ___ письмо, зазвонил телефон.»',
          replies: ['прочитал', 'читал', 'читать'],
          right: 1,
          why: 'Reading was going on when the phone rang: the doing verb читал. Прочитал would mean the phone rang after he finished.',
        },
      },
      {
        say: 'When unsure whether something is scene or event, ask: could I film it as one still picture? Then it is a scene. If it changes things, it is an event.',
      },
      {
        say: 'Contrast words. А links two different things, “and” or “but”: Я читал, а он смотрел телевизор. Но is a firm “but”: Я хотел прийти, но не смог.',
        board: {
          title: 'А and но',
          lines: [
            'Я читал, а он смотрел телевизор.',
            'Она работала, а я отдыхал.',
            'Я хотел прийти, но не смог.',
            'хотел, хотела = wanted (m, f)',
            'а = contrast, softer · но = but',
          ],
        },
      },
      {
        speak: {
          text: 'Я хотел прийти, но не смог.',
          say: 'ya khah-TYEL pree-TEE, noh nyeh smohk',
          means: 'I wanted to come, but I couldn’t.',
        },
      },
      {
        say: 'Weather and feelings in the past use было. Было холодно, it was cold. Было жарко, it was hot. Было весело, it was fun. Было never changes.',
      },
      {
        speak: {
          text: 'Было весело.',
          say: 'BY-lah VYEH-syeh-lah',
          means: 'It was fun.',
        },
      },
      {
        phrase: {
          text: 'Вчера было холодно.',
          say: 'vchee-RAH BY-lah KHOH-lahd-nah',
          means: 'Yesterday it was cold.',
        },
      },
      {
        check: {
          ask: 'It was fun at the party. «На вечеринке ___ весело.»',
          replies: ['был', 'была', 'было'],
          right: 2,
          why: 'Weather, feelings and “it was fun” use было, the neuter form, with an adverb like весело.',
        },
      },
      {
        say: 'To check a story, underline the verbs. Doing is the scene, done is the events. If events are out of order, a verb may be in the wrong aspect.',
      },
      {
        listen: {
          text: 'Пока мама готовила, папа читал.',
          ask: 'Who was doing what?',
          replies: ['Both were busy at the same time', 'Mom cooked, then Dad read', 'Dad read after dinner'],
          right: 0,
          why: 'Пока with two doing verbs means both went on at once.',
        },
      },
      {
        lab: {
          title: 'The story cards',
          at: 1,
          intro: 'Come to the samovar table. Lyudmila Petrovna is telling a story from her childhood, and each card needs the right verb.',
          steps: [
            {
              do: 'Read the scene card',
              ask: 'Было воскресенье. Шёл дождь. Мы ___ дома. (сидеть)',
              replies: ['сидели', 'сели', 'сидеть'],
              right: 0,
              why: 'A scene, no event: the doing verb сидели. Сели would be “sat down.”',
            },
            {
              do: 'Read the while card',
              ask: 'Бабушка ___ пирог, пока дедушка читал газету.',
              replies: ['приготовила', 'готовила', 'готовить'],
              right: 1,
              why: 'Пока joins two doing verbs: both went on at once.',
            },
            {
              do: 'Read the knock card',
              ask: 'Вдруг в дверь ___. (стучать — постучать)',
              replies: ['стучали', 'постучали', 'стучать'],
              right: 1,
              why: 'Вдруг, suddenly, wants the done verb: постучали, someone knocked.',
            },
            {
              do: 'Read the answer card',
              ask: 'Бабушка ___ дверь. (открывать — открыть)',
              replies: ['открывала', 'открыла', 'открывать'],
              right: 1,
              why: 'One event after the knock: открыла, she opened it.',
            },
            {
              do: 'Hear the ending',
              see: 'It was the neighbor, with a basket of apples. “Заходите!” said Grandma. Everyone laughed, and the tea got cold.',
            },
          ],
          record: 'Write a six-sentence story: two scene sentences, then three events with вдруг, потом and наконец.',
          after: 'Lyudmila Petrovna smiles. A scene, an event, an answer: that is a story in any language.',
        },
      },
      {
        translate: {
          ask: 'Write in Russian: Suddenly the phone rang.',
          accept: [
            'Вдруг зазвонил телефон',
            'Вдруг телефон зазвонил',
            'vdrug zazvonil telefon',
            'vdrug telefon zazvonil',
          ],
          hint: 'Вдруг and the done verb зазвонил.',
        },
      },
      {
        translate: {
          ask: 'Write in Russian: When I was reading, the phone rang.',
          accept: [
            'Когда я читал, зазвонил телефон',
            'Когда я читала, зазвонил телефон',
            'Когда я читал, телефон зазвонил',
            'Когда я читала, телефон зазвонил',
            'kogda ya chital zazvonil telefon',
            'kogda ya chitala zazvonil telefon',
            'kogda ya chital telefon zazvonil',
            'kogda ya chitala telefon zazvonil',
          ],
          hint: 'Когда plus the doing verb, then the event.',
        },
      },
      {
        note: {
          prompt: 'Tell a short scene and event from your own life: two scene sentences with doing verbs, then one event with вдруг and a done verb.',
          example: 'Шёл дождь. Я сидел дома. Вдруг зазвонил телефон.',
        },
      },
      {
        pause: 'Вопросы? Any questions so far? Ask me anything: hold V to talk, or type it.',
      },
      {
        say: 'You can now build a scene and drop events into it. Next unit: the same tools at work, in emails, résumés, complaints and interviews.',
      },
    ],
    recap: [
      'A scene uses doing verbs (Шёл дождь), and events use done verbs (Вдруг зазвонил телефон).',
      'Пока joins two things going on together, both doing verbs. Two done verbs in a row are events in order.',
      'А contrasts, но is a firm “but”; was, not were, with weather and feelings: Было холодно, Было весело.',
      'Check a story by underlining verbs: doing for the scene, done for the events, and in order.',
    ],
    words: [
      {
        term: 'пока',
        means: 'while',
        say: 'pah-KAH',
      },
      {
        term: 'вдруг',
        means: 'suddenly',
        say: 'vdroog',
      },
      {
        term: 'в это время',
        means: 'at that time',
        say: 'v EH-tah VRYEH-mya',
      },
      {
        term: 'а',
        means: 'and, but (contrast)',
        say: 'ah',
      },
      {
        term: 'но',
        means: 'but',
        say: 'noh',
      },
      {
        term: 'хотел, хотела',
        means: 'wanted (m, f)',
        say: 'khah-TYEL, khah-TYEH-lah',
      },
      {
        term: 'было холодно',
        means: 'it was cold',
        say: 'BY-lah KHOH-lahd-nah',
      },
      {
        term: 'было весело',
        means: 'it was fun',
        say: 'BY-lah VYEH-syeh-lah',
      },
      {
        term: 'зазвонил',
        means: 'rang, began to ring',
        say: 'zah-zvah-NEEL',
      },
      {
        term: 'постучали',
        means: 'knocked',
        say: 'pah-stoo-CHAH-lee',
      },
      {
        term: 'открыла',
        means: 'opened (she)',
        say: 'aht-KRY-lah',
      },
      {
        term: 'дождь',
        means: 'rain',
        say: 'dohzht',
      },
    ],
    homework: {
      deed: 'Write a ten-sentence story with a scene and three events',
      how: 'Write a short true or invented story in Russian. 1. Open with a scene: weather and what people were doing (doing verbs, было, пока). 2. Add three events with вдруг, потом and наконец (done verbs). 3. Underline every verb and mark it doing or done. 4. Check each ending against who did it. 5. Read it aloud and keep the page.',
      link: 'https://en.wiktionary.org',
    },
  },
  {
    id: 'russ201-9',
    title: 'Work update: сделано, в работе, ещё не',
    minutes: 13,
    goals: [
      'Report a task as done, in progress or not yet, in a short Russian message',
      'Write a work email in Russian: greeting, three facts, sign-off',
      'Use the real work verbs отправил, подписал, получил, закончил',
    ],
    steps: [
      {
        say: 'Welcome to the working world. Imagine your boss, Ольга Ивановна, wants a status. A status sheet has three columns, each a verb choice you know.',
        board: {
          title: 'RUSS 201 · Lesson 9: Work Update',
          lines: [
            'Сделано = done: Я отправил отчёт.',
            'В работе = in progress: Я готовил презентацию.',
            'Ещё не = not yet: Я ещё не получил счёт.',
            'Three columns of a task sheet',
          ],
        },
      },
      {
        say: 'Done tasks take done verbs. Я отправил отчёт. Я подписал договор. Я получил счёт. Each is a finished result you can point to.',
      },
      {
        phrase: {
          text: 'Я отправил отчёт.',
          say: 'ya aht-PRAH-veel aht-CHYOT',
          means: 'I sent the report.',
        },
      },
      {
        phrase: {
          text: 'Я подписал договор.',
          say: 'ya pahd-pee-SAHL dah-gah-VOHR',
          means: 'I signed the contract.',
        },
      },
      {
        say: 'In progress takes the doing verb. Весь день я готовил презентацию: all day I was preparing the presentation. No finish yet, and that is the point.',
        board: {
          title: 'The task sheet',
          lines: [
            'Сделано: отправил отчёт · подписал договор',
            'В работе: готовил презентацию',
            'Ещё не: ещё не получил счёт',
            'Done verb → finished · doing verb → going on',
            'ещё не + done verb → not yet',
          ],
        },
      },
      {
        speak: {
          text: 'Весь день я готовил презентацию.',
          say: 'vyes dyen ya gah-TOH-veel pree-zeen-TAH-tsee-yoo',
          means: 'All day I was preparing the presentation.',
        },
      },
      {
        say: 'The done verb of готовить, to prepare, is подготовить: подготовил, prepared. Use it when the presentation is ready to show.',
      },
      {
        check: {
          ask: 'The report is finished and in your boss’s inbox. «Я ___ отчёт.»',
          replies: ['отправлял', 'отправил', 'отправлять'],
          right: 1,
          why: 'Sent, finished, in the inbox: the done verb отправил. Отправлял would suggest repeated or unfinished sending.',
        },
      },
      {
        say: 'Now the email. A Russian work email opens with a name and patronymic, gives short facts, and closes with a formal sign-off.',
        board: {
          title: 'The email',
          lines: [
            'Тема: Отчёт',
            'Здравствуйте, Ольга Ивановна!',
            'Facts: сделано, в работе, ещё не',
            'Спасибо!',
            'С уважением, Иван',
          ],
        },
      },
      {
        phrase: {
          text: 'Здравствуйте, Ольга Ивановна!',
          say: 'ZDRAHST-vooy-tyeh, OHL-gah ee-VAH-nahv-nah',
          means: 'Hello, Olga Ivanovna!',
        },
      },
      {
        phrase: {
          text: 'С уважением, Иван',
          say: 's oo-vah-ZHEH-nee-yem ee-VAHN',
          means: 'Best regards, Ivan',
        },
      },
      {
        say: 'Keep it short: three or four facts, one per sentence, the most important first. Dates help: вчера, сегодня утром, в понедельник.',
      },
      {
        speak: {
          text: 'Сегодня утром я получил счёт.',
          say: 'see-VOHD-nya OO-trahm ya pah-loo-CHEEL shchyot',
          means: 'This morning I received the invoice.',
        },
      },
      {
        speak: {
          text: 'Договор ещё не подписали.',
          say: 'dah-gah-VOHR yee-SHCHOH nyeh pahd-pee-SAH-lee',
          means: 'The contract has not been signed yet.',
        },
      },
      {
        say: 'See that last one? Russians say “they signed” in the plural when nobody in particular did it. Договор подписали means “the contract has been signed.”',
      },
      {
        check: {
          ask: 'Say the contract is not signed yet, nobody named. «Договор ещё не ___.»',
          replies: ['подписали', 'подписывали', 'подписать'],
          right: 0,
          why: 'Ещё не plus the done verb says the result has not come, and the plural names no doer: подписали.',
        },
      },
      {
        say: 'Here are the work verbs of this lesson as done verbs. Each has a doing twin: отправлять, подписывать, получать, заканчивать, готовить.',
        board: {
          title: 'Work verbs',
          lines: [
            'отправить — отправил (sent)',
            'подписать — подписал (signed)',
            'получить — получил (received)',
            'закончить — закончил (finished)',
            'подготовить — подготовил (prepared)',
          ],
        },
      },
      {
        say: 'At the end of each day, move one task from “in progress” to “done.” It is satisfying, and it keeps your boss calm and you honest.',
      },
      {
        say: 'A tip for the email: a woman writes and signs with feminine endings, Я отправила, Я подписала. Check yours before you send it, every time.',
      },
      {
        say: 'Read it aloud once before sending. An error in an ending is the most common slip, and your ear often hears what your eye skips.',
      },
      {
        check: {
          ask: 'Which line goes in the “in progress” column?',
          replies: ['Я отправил отчёт', 'Весь день я готовил презентацию', 'Я ещё не получил счёт'],
          right: 1,
          why: 'Весь день and the doing verb: the work went on and is not marked finished. The first line is done, the third is not yet.',
        },
      },
      {
        listen: {
          text: 'Я ещё не получил договор.',
          ask: 'What is the status?',
          replies: ['He has not received the contract yet', 'He signed the contract', 'He lost the contract'],
          right: 0,
          why: 'Ещё не plus the done verb получил: not received yet.',
        },
      },
      {
        lab: {
          title: 'The status sheet',
          at: 0,
          intro: 'Come to the demonstration table. A printed task sheet lies there: three columns, six tasks. Each task needs its sentence.',
          steps: [
            {
              do: 'Task: write the letter',
              ask: 'Task done. «Я ___ письмо.» (писать — написать)',
              replies: ['писал', 'написал', 'писать'],
              right: 1,
              why: 'The task is finished: написал.',
            },
            {
              do: 'Task: the presentation',
              ask: 'Three hours so far, not done. «Три часа я ___ презентацию.»',
              replies: ['подготовил', 'готовил', 'готовить'],
              right: 1,
              why: 'Три часа says how long it went on, with no finish: готовил.',
            },
            {
              do: 'Task: the contract',
              ask: 'Waiting on the other side. «Мы ещё не ___ договор.» (получить)',
              replies: ['получали', 'получили', 'получить'],
              right: 1,
              why: 'Ещё не plus a done verb: not yet received: получили.',
            },
            {
              do: 'Sort a task',
              ask: 'Which column does «Мы закончили отчёт» go in?',
              replies: ['Сделано (done)', 'В работе (in progress)', 'Ещё не (not yet)'],
              right: 0,
              why: 'Закончили is a done verb: the finished column.',
            },
            {
              do: 'Write the status email',
              see: 'You type three lines under the greeting: what is done, what is in progress, what is not yet. Olga Ivanovna can read it in ten seconds.',
            },
          ],
          record: 'Make your own three-column sheet with six real tasks, in Russian.',
          after: 'A status sheet is a real tool. Project teams use one in every language.',
        },
      },
      {
        translate: {
          ask: 'Write in Russian: I have not received the invoice yet.',
          accept: [
            'Я ещё не получил счёт',
            'Я ещё не получила счёт',
            'Ещё не получил счёт',
            'Ещё не получила счёт',
            'ya eshche ne poluchil schyot',
            'ya eshche ne poluchil schet',
            'ya eshche ne poluchila schet',
            'ya yeshche ne poluchil schet',
          ],
          hint: 'Я ещё не, then the done verb of получать.',
        },
      },
      {
        translate: {
          ask: 'Write in Russian: We signed the contract.',
          accept: ['Мы подписали договор', 'Договор подписали', 'my podpisali dogovor', 'dogovor podpisali'],
          hint: 'The done verb подписать in the plural, and договор.',
        },
      },
      {
        note: {
          prompt: 'Write a three-line status update for something real in your week: one done, one in progress, one not yet.',
          example: 'Я отправил письмо. Я весь вечер готовил проект. Я ещё не получил ответ.',
        },
      },
      {
        pause: 'Вопросы? Any questions so far? Ask me anything: hold V to talk, or type it.',
      },
      {
        say: 'A status update is something you can write at work in any language. Next: your own history on paper, the résumé.',
      },
    ],
    recap: [
      'A task sheet has three columns: done (done verb), in progress (doing verb) and not yet (ещё не plus a done verb).',
      'A work email has a greeting with name and patronymic, three or four short facts, the key one first, and С уважением.',
      'Plural without a doer, Договор подписали, is a handy way to say “has been signed.”',
      'Feminine endings for a woman writer: Я отправила, Я подписала. Read it aloud before you send.',
    ],
    words: [
      {
        term: 'отправил',
        means: 'sent (m)',
        say: 'aht-PRAH-veel',
      },
      {
        term: 'подписал',
        means: 'signed (m)',
        say: 'pahd-pee-SAHL',
      },
      {
        term: 'получил',
        means: 'received (m)',
        say: 'pah-loo-CHEEL',
      },
      {
        term: 'закончил',
        means: 'finished (m)',
        say: 'zah-KOHN-cheel',
      },
      {
        term: 'отчёт',
        means: 'report',
        say: 'aht-CHYOT',
      },
      {
        term: 'договор',
        means: 'contract',
        say: 'dah-gah-VOHR',
      },
      {
        term: 'счёт',
        means: 'invoice, bill',
        say: 'shchyot',
      },
      {
        term: 'презентация',
        means: 'presentation',
        say: 'pree-zeen-TAH-tsee-yah',
      },
      {
        term: 'С уважением',
        means: 'best regards',
        say: 's oo-vah-ZHEH-nee-yem',
      },
      {
        term: 'сделано',
        means: 'done',
        say: 'ZDYEH-lah-nah',
      },
    ],
    homework: {
      deed: 'Build a Russian status sheet and write a four-line status email',
      how: 'Choose a real project from your week (a class, a job search, a chore list). 1. In a spreadsheet or on paper make three columns: Сделано, В работе, Ещё не. 2. Put six tasks in them, each as a Russian sentence in the right verb form. 3. Write a four-line email under Здравствуйте and close it with С уважением. 4. Check every ending, read it aloud, and keep the file.',
      link: 'https://www.google.com/sheets/about/',
    },
  },
  {
    id: 'russ201-10',
    title: 'A résumé in Russian: опыт работы, обязанности',
    minutes: 13,
    goals: [
      'Write a work-experience entry in Russian with duties and results',
      'Use doing verbs for duties and done verbs for achievements',
      'Describe your own level of Russian honestly: A2, изучаю',
    ],
    steps: [
      {
        say: 'A résumé, резюме, is a story about the past. Jobs are listed newest first, each with dates, a place, a role and what you did.',
        board: {
          title: 'RUSS 201 · Lesson 10: Résumé',
          lines: [
            'Опыт работы — work experience',
            'Обязанности — duties (doing verbs)',
            'Достижения — achievements (done verbs)',
            'Образование · Навыки · Языки',
            'Newest job first',
          ],
        },
      },
      {
        say: 'The big idea: duties repeated, so they take doing verbs. Achievements each finished, so they take done verbs. Работал в кафе. Принимал заказы.',
      },
      {
        phrase: {
          text: 'Работал в кафе.',
          say: 'rah-BOH-tahl v kah-FEH',
          means: 'Worked at a café.',
        },
      },
      {
        phrase: {
          text: 'Принимал заказы.',
          say: 'pree-nee-MAHL zah-KAH-zy',
          means: 'Took orders.',
        },
      },
      {
        say: 'Achievements are finished, countable things. Организовал вечер. Подготовил отчёты. Увеличил продажи. Women write the same with -ла.',
        board: {
          title: 'Résumé verbs',
          lines: [
            'Duties: работал, принимал, обслуживал',
            'обслуживал клиентов — served customers',
            'Results: организовал, подготовил, увеличил',
            'Women: работала, организовала, увеличила',
            'One duty or result per line',
          ],
        },
      },
      {
        speak: {
          text: 'Обслуживал клиентов.',
          say: 'ahb-SLOO-zhee-vahl klee-YEN-tahv',
          means: 'Served customers.',
        },
      },
      {
        speak: {
          text: 'Организовал вечер.',
          say: 'ahr-gah-nee-zah-VAHL VYEH-cheer',
          means: 'Organized an evening event.',
        },
      },
      {
        check: {
          ask: 'A woman writes a résumé line. «Я ___ в магазине и обслуживала клиентов.»',
          replies: ['работал', 'работала', 'работали'],
          right: 1,
          why: 'The second verb, обслуживала, shows a woman is writing, so the first agrees: работала.',
        },
      },
      {
        phrase: {
          text: 'Я работала официанткой.',
          say: 'ya rah-BOH-tah-lah ah-fee-tsee-AHNT-koy',
          means: 'I worked as a waitress. (a woman)',
        },
      },
      {
        say: 'Dates and places. Write the years with a dash, 2022–2024, then the place, then the position, должность. Keep each job to three or four lines.',
        board: {
          title: 'One entry',
          lines: [
            '2022–2024 · Кафе «Лето»',
            'Должность: официант',
            'Принимал заказы. Обслуживал клиентов.',
            'Организовал вечер.',
          ],
        },
      },
      {
        say: 'After your experience come education, skills and languages: short lines, no full sentences. Skills are things you can show.',
        board: {
          title: 'The rest of the page',
          lines: [
            'Образование: университет, 2023–',
            'Навыки: Excel, Google Docs',
            'Языки: английский — родной',
            'Русский — A2, изучаю',
          ],
        },
      },
      {
        say: 'Aim for one page. Employers read quickly, so cut what does not help the job you want. Use -л or -ла the same way all through.',
      },
      {
        say: 'Honesty matters. Do not claim a level you do not have. A fair line says Русский — A2, изучаю: Russian, level A2, studying.',
      },
      {
        say: 'A2 is a real step on the European scale, but a teacher or test must say you are there. Unsure? Write Русский — начальный уровень, изучаю.',
      },
      {
        phrase: {
          text: 'Английский — родной.',
          say: 'ahn-GLEE-skeey rahd-NOHY',
          means: 'English: native.',
        },
      },
      {
        speak: {
          text: 'Русский — A2, изучаю.',
          say: 'ROO-skeey ah dvah, ee-zoo-CHAH-yoo',
          means: 'Russian: A2, studying.',
        },
      },
      {
        check: {
          ask: 'Which belongs under «Обязанности» (duties), not «Достижения»?',
          replies: ['Принимал заказы', 'Организовал вечер', 'Увеличил продажи'],
          right: 0,
          why: 'Taking orders repeated every shift: a doing verb, a duty. The other two are single results.',
        },
      },
      {
        say: 'Read the whole résumé aloud once. If a line makes you stumble, it is probably too long, or it has a wrong ending.',
      },
      {
        say: 'Where do people post a résumé? On job sites. In Russia, hh.ru is one of the biggest. Check any site’s current rules first.',
      },
      {
        say: 'Privacy: keep a home address, passport or ID numbers off a public résumé. Names of employers and the years are enough.',
      },
      {
        listen: {
          text: 'Я работала официанткой два года.',
          ask: 'What is she saying?',
          replies: ['She worked as a waitress for two years', 'She is a waitress now', 'She will be a waitress'],
          right: 0,
          why: 'Работала is a woman’s past, официанткой says “as a waitress,” and два года is two years.',
        },
      },
      {
        lab: {
          title: 'Fix the résumé',
          at: 1,
          intro: 'Come to the samovar table. Lyudmila Petrovna’s niece Katya wrote a résumé draft, and it needs your help.',
          steps: [
            {
              do: 'Fix her first line',
              ask: 'Katya is a woman. «Я ___ продавцом в магазине.»',
              replies: ['работал', 'работала', 'работали'],
              right: 1,
              why: 'Katya is a woman: работала. Продавцом is “as a salesperson.”',
            },
            {
              do: 'Fix her duties line',
              ask: '«___ клиентов и принимала заказы.» (обслуживать)',
              replies: ['Обслужила', 'Обслуживала', 'Обслуживать'],
              right: 1,
              why: 'A repeated duty takes the doing verb: обслуживала.',
            },
            {
              do: 'Fix her result line',
              ask: 'One event, done once. «___ вечер.» (организовывать — организовать)',
              replies: ['Организовывала', 'Организовала', 'Организовать'],
              right: 1,
              why: 'A single finished result: организовала.',
            },
            {
              do: 'Fix her language line',
              ask: 'Which is honest for a student at A2?',
              replies: ['Русский — свободно', 'Русский — A2, изучаю', 'Русский — родной'],
              right: 1,
              why: 'Fair and checkable: A2, still studying. Свободно means fluently, and родной means native.',
            },
          ],
          record: 'Write three résumé lines about your own real experience, in Russian.',
          after: 'Katya’s draft is ready to print. A good résumé is short, honest and easy to read.',
        },
      },
      {
        translate: {
          ask: 'Write in Russian: I worked in a café.',
          accept: [
            'Я работал в кафе',
            'Я работала в кафе',
            'Работал в кафе',
            'Работала в кафе',
            'ya rabotal v kafe',
            'ya rabotala v kafe',
            'rabotal v kafe',
            'rabotala v kafe',
          ],
          hint: 'The past of работать, then в кафе.',
        },
      },
      {
        translate: {
          ask: 'Write in Russian: I prepared the reports.',
          accept: [
            'Я подготовил отчёты',
            'Я подготовила отчёты',
            'Подготовил отчёты',
            'Подготовила отчёты',
            'ya podgotovil otchyoty',
            'ya podgotovil otchety',
            'ya podgotovila otchety',
            'podgotovil otchety',
          ],
          hint: 'The done verb подготовить, then отчёты.',
        },
      },
      {
        note: {
          prompt: 'Write one résumé entry from your own life, a job, a club or volunteering, with a duty and a result.',
          example: 'Работал в клубе. Принимал новых участников. Организовал встречу.',
        },
      },
      {
        pause: 'Вопросы? Any questions so far? Ask me anything: hold V to talk, or type it.',
      },
      {
        say: 'Now your past is on paper and in Russian. Next lesson: when something goes wrong, tell it in order and ask politely.',
      },
    ],
    recap: [
      'A résumé lists jobs newest first, with dates, a place, a role, duties and results.',
      'Duties repeat, so they take doing verbs (принимал, обслуживал). Results finish, so they take done verbs (организовал, увеличил).',
      'A woman writes the same lines with feminine endings: работала, организовала.',
      'Claim your Russian level honestly: Русский — A2, изучаю. Keep addresses and ID numbers off a public résumé.',
    ],
    words: [
      {
        term: 'резюме',
        means: 'résumé',
        say: 'ree-zyoo-MEH',
      },
      {
        term: 'опыт работы',
        means: 'work experience',
        say: 'OH-pyt rah-BOH-ty',
      },
      {
        term: 'обязанности',
        means: 'duties',
        say: 'ah-BYAH-zahn-nah-stee',
      },
      {
        term: 'достижения',
        means: 'achievements',
        say: 'dah-stee-ZHEH-nee-yah',
      },
      {
        term: 'образование',
        means: 'education',
        say: 'ahb-rah-zah-VAH-nee-yeh',
      },
      {
        term: 'навыки',
        means: 'skills',
        say: 'NAH-vy-kee',
      },
      {
        term: 'работал',
        means: 'worked (m)',
        say: 'rah-BOH-tahl',
      },
      {
        term: 'организовал',
        means: 'organized (m)',
        say: 'ahr-gah-nee-zah-VAHL',
      },
      {
        term: 'обслуживал',
        means: 'served (m)',
        say: 'ahb-SLOO-zhee-vahl',
      },
      {
        term: 'клиенты',
        means: 'customers, clients',
        say: 'klee-YEN-ty',
      },
      {
        term: 'родной',
        means: 'native',
        say: 'rahd-NOHY',
      },
    ],
    homework: {
      deed: 'Write a Russian work-experience entry for two real roles',
      how: 'Choose two real experiences: a job, a club, volunteering or a project. 1. For each write the years, the place and your role. 2. Add two duty lines with doing verbs and one result line with a done verb. 3. Add Образование and Языки lines, with your Russian level honestly as A2 or lower. 4. Check every ending against who you are, read it aloud and save it as a page or PDF.',
      link: 'https://hh.ru',
    },
  },
  {
    id: 'russ201-11',
    title: 'A message about a problem: прошу …, никто не ответил',
    minutes: 13,
    goals: [
      'Tell a problem in order: what you did, what you found, what you ask',
      'Tell звонил (tries) from позвонил (one call) and say никто не ответил',
      'Write a polite, factual request with прошу',
    ],
    steps: [
      {
        say: 'Imagine you rented an apartment for a trip and it was a mess. A short, calm, factual message gets results. Russian has set phrases for exactly this.',
        board: {
          title: 'RUSS 201 · Lesson 11: A Problem',
          lines: [
            'Who you are, when you came',
            'What happened, in order',
            'What you tried (звонил, писал)',
            'What you ask: Прошу + infinitive',
          ],
        },
      },
      {
        say: 'Start with the facts and the date. Здравствуйте! Мы приехали в пятницу вечером. Then what you found, with doing verbs and было.',
      },
      {
        phrase: {
          text: 'Мы приехали в пятницу вечером.',
          say: 'my pree-YEH-khah-lee f PYAHT-nee-tsoo VYEH-chee-rahm',
          means: 'We arrived on Friday evening.',
        },
      },
      {
        say: 'Then the problem, in the past: not there, not working. Не было горячей воды. Интернет не работал. Не работал is a doing verb: out of order.',
        board: {
          title: 'The problem',
          lines: [
            'Не было горячей воды.',
            'Интернет не работал.',
            'Кондиционер не работал.',
            'не было + genitive — there was no',
            'не работал — it was not working',
          ],
        },
      },
      {
        speak: {
          text: 'Не было горячей воды.',
          say: 'NYEH BY-lah gah-RYAH-chey vah-DY',
          means: 'There was no hot water.',
        },
      },
      {
        speak: {
          text: 'Интернет не работал.',
          say: 'een-ter-NET nyeh rah-BOH-tahl',
          means: 'The internet was not working.',
        },
      },
      {
        say: 'Three words name most problems: не было, there was none; не работал, it was out of order; опоздал, was late. Pick the one that fits.',
      },
      {
        phrase: {
          text: 'Поезд опоздал.',
          say: 'POH-yezd ah-pahz-DAHL',
          means: 'The train was late.',
        },
      },
      {
        say: 'Now the tries. A doing verb can show you tried and it did not work out. Я звонил три раза: I called three times. No result, and that is the point.',
      },
      {
        phrase: {
          text: 'Я звонил три раза.',
          say: 'ya zvah-NEEL tree RAH-zah',
          means: 'I called three times.',
        },
      },
      {
        say: 'The result of a try: никто не ответил, nobody answered. Никто is “nobody” and needs не before the verb. One call that happened takes позвонил.',
        board: {
          title: 'Tries and results',
          lines: [
            'Я звонил три раза. (tries)',
            'Я позвонил в субботу. (one call)',
            'Никто не ответил. (nobody answered)',
            'Никто не пришёл. (nobody came)',
            'никто, ничего + не + verb',
          ],
        },
      },
      {
        phrase: {
          text: 'Никто не ответил.',
          say: 'neek-TOH nyeh aht-VYEH-teel',
          means: 'Nobody answered.',
        },
      },
      {
        check: {
          ask: 'You called the host three times, to no result. «Я ___ три раза.»',
          replies: ['позвонил', 'звонил', 'звонить'],
          right: 1,
          why: 'Three tries with no result: the doing verb звонил. Позвонил is one call that happened.',
        },
      },
      {
        say: 'The request. Прошу plus an infinitive means “I ask you to”: Прошу ответить. Прошу вернуть деньги. Polite but firm, standard in formal messages.',
      },
      {
        speak: {
          text: 'Прошу вернуть деньги.',
          say: 'prah-SHOO vyer-NOOT DYEN-gee',
          means: 'I ask you to return the money.',
        },
      },
      {
        speak: {
          text: 'Прошу ответить.',
          say: 'prah-SHOO aht-VYEH-teet',
          means: 'I ask you to reply.',
        },
      },
      {
        say: 'Keep it factual. Stay calm, give dates, name what is missing, say what you ask. No insults or threats. Keep screenshots and receipts.',
      },
      {
        say: 'Do not exaggerate. Write what happened, not how it felt. Dates and amounts are what a reader can act on.',
      },
      {
        say: 'Before sending, check you named the date, the place, what was wrong and what you want. If one is missing, add a line.',
      },
      {
        say: 'Put it together in order: the facts, the tries, the request, a thank-you, and your name. A reader should find the whole case in five lines.',
        board: {
          title: 'The message',
          lines: [
            'Здравствуйте!',
            'Мы приехали в пятницу. Не было горячей воды.',
            'Я звонил три раза. Никто не ответил.',
            'Прошу вернуть деньги за одну ночь.',
            'Спасибо. С уважением, Иван',
          ],
        },
      },
      {
        check: {
          ask: 'Which line is a polite request?',
          replies: ['Прошу ответить', 'Никто не ответил', 'Не было воды'],
          right: 0,
          why: 'Прошу plus an infinitive is the polite, firm request. The other two are facts.',
        },
      },
      {
        listen: {
          text: 'Мы приехали, а ключа не было.',
          ask: 'What was the problem?',
          replies: ['There was no key', 'The key broke', 'The key was lost on the way'],
          right: 0,
          why: 'Не было plus the genitive, ключа: there was no key.',
        },
      },
      {
        lab: {
          title: 'Kostya’s lost bag',
          at: 2,
          intro: 'Come to the train compartment. Kostya’s bag did not arrive, and he is writing to the railway’s help desk. Help him tell it.',
          steps: [
            {
              do: 'Order the message',
              ask: 'Which comes first in a good message?',
              replies: ['Поезд опоздал', 'Прошу вернуть деньги', 'Я звонил три раза'],
              right: 0,
              why: 'Facts come first, then the tries, then the request.',
            },
            {
              do: 'Tell the tries',
              ask: 'He rang the help desk twice, no result. «Я два раза ___ в службу.»',
              replies: ['позвонил', 'звонил', 'звонить'],
              right: 1,
              why: 'Tries with no result take the doing verb: звонил.',
            },
            {
              do: 'Tell what was missing',
              ask: 'His bag was not in the carriage. «В вагоне не ___ чемодана.»',
              replies: ['был', 'была', 'было'],
              right: 2,
              why: 'Не было plus the genitive: не было чемодана.',
            },
            {
              do: 'Make the request',
              ask: '«___ найти чемодан.»',
              replies: ['Прошу', 'Просил', 'Просить'],
              right: 0,
              why: 'Прошу plus an infinitive: I ask you to find the suitcase.',
            },
            {
              do: 'Add the subject line',
              see: 'He types the subject line: «Тема: Потерянный чемодан». Anyone at the desk can see the case at a glance.',
            },
          ],
          record: 'Write a four-line message: what happened, what you tried, what you ask.',
          after: 'Kostya presses send. A calm, ordered message is hard to ignore.',
        },
      },
      {
        translate: {
          ask: 'Write in Russian: I called three times, and nobody answered.',
          accept: [
            'Я звонил три раза, и никто не ответил',
            'Я звонила три раза, и никто не ответил',
            'Я звонил три раза, но никто не ответил',
            'Я звонила три раза, но никто не ответил',
            'ya zvonil tri raza i nikto ne otvetil',
            'ya zvonila tri raza i nikto ne otvetil',
            'ya zvonil tri raza no nikto ne otvetil',
            'ya zvonila tri raza no nikto ne otvetil',
          ],
          hint: 'Three tries take the doing verb, then никто не and a done verb.',
        },
      },
      {
        translate: {
          ask: 'Write in Russian: The air conditioner was not working.',
          accept: ['Кондиционер не работал', 'konditsioner ne rabotal'],
          hint: 'Кондиционер, then не and the doing verb.',
        },
      },
      {
        note: {
          prompt: 'Write the first three lines of a message about a real problem you once had with a service, in order.',
          example: 'Мы приехали в пятницу. Не было ключа. Я звонил два раза.',
        },
      },
      {
        pause: 'Вопросы? Any questions so far? Ask me anything: hold V to talk, or type it.',
      },
      {
        say: 'You can now report a problem in order, with the tries, the missing result and a polite request. Next: say your own history out loud, in an interview.',
      },
    ],
    recap: [
      'A good message tells the facts and the date first, then the tries, then the request. Stay calm and factual.',
      'Звонил three times with no result is tries; позвонил is one call. Никто не ответил: nobody answered.',
      'Не было plus the genitive for what was missing; не работал for what was out of order.',
      'Прошу plus an infinitive is the polite, firm request: Прошу вернуть деньги.',
    ],
    words: [
      {
        term: 'прошу',
        means: 'I ask (formal)',
        say: 'prah-SHOO',
      },
      {
        term: 'никто не',
        means: 'nobody',
        say: 'neek-TOH nyeh',
      },
      {
        term: 'звонил',
        means: 'called, was calling (m)',
        say: 'zvah-NEEL',
      },
      {
        term: 'ответил',
        means: 'answered (m)',
        say: 'aht-VYEH-teel',
      },
      {
        term: 'не работал',
        means: 'was not working',
        say: 'nyeh rah-BOH-tahl',
      },
      {
        term: 'горячая вода',
        means: 'hot water',
        say: 'gah-RYAH-chah-yah vah-DAH',
      },
      {
        term: 'деньги',
        means: 'money',
        say: 'DYEN-gee',
      },
      {
        term: 'ключ',
        means: 'key',
        say: 'klyooch',
      },
      {
        term: 'чемодан',
        means: 'suitcase',
        say: 'chyeh-mah-DAHN',
      },
      {
        term: 'вернуть',
        means: 'to return, give back',
        say: 'vyer-NOOT',
      },
      {
        term: 'поезд опоздал',
        means: 'the train was late',
        say: 'POH-yest ah-pahz-DAHL',
      },
    ],
    homework: {
      deed: 'Write a six-line Russian message about a problem with a service',
      how: 'Think of a real or imagined problem: a late delivery, a noisy room, a broken appliance. 1. Write six lines in Russian: Здравствуйте, the facts and date, what was missing (не было), what did not work (не работал), your tries (звонил) with никто не ответил, and Прошу plus an infinitive. 2. Close with Спасибо and С уважением. 3. Check each ending, read it aloud and keep the page. Send it only if the problem is real and the recipient reads Russian.',
      link: 'https://en.wiktionary.org',
    },
  },
  {
    id: 'russ201-12',
    title: 'Interview: расскажите о себе, где вы работали',
    minutes: 13,
    goals: [
      'Answer Расскажите о себе and Где вы работали? in the past',
      'Describe duties with doing verbs and one result with a done verb',
      'Say honestly how much Russian you speak: на базовом уровне',
    ],
    steps: [
      {
        say: 'An interview is a story told to someone with a pen. They ask about the past, so use your choice: doing for duties, done for results.',
        board: {
          title: 'RUSS 201 · Lesson 12: The Interview',
          lines: [
            'Расскажите о себе. — Tell me about yourself.',
            'Где вы работали? — Where did you work?',
            'Что вы делали? — What did you do?',
            'Что вы сделали за год? — What did you get done?',
          ],
        },
      },
      {
        say: 'Three kinds of question. Where did you work: a place. What were your duties: doing verbs. What did you get done: done verbs.',
        board: {
          title: 'Three questions',
          lines: [
            'Где вы работали? — a place',
            'Какие у вас были обязанности? — doing verbs',
            'Что вы сделали? — one result, a done verb',
            'Plural обязанности takes были',
          ],
        },
      },
      {
        phrase: {
          text: 'Расскажите о себе.',
          say: 'rahs-skah-ZHEE-tyeh ah syeh-BYEH',
          means: 'Tell me about yourself.',
        },
      },
      {
        phrase: {
          text: 'Где вы работали раньше?',
          say: 'gdyeh vy rah-BOH-tah-lee RAHN-sheh',
          means: 'Where did you work before?',
        },
      },
      {
        phrase: {
          text: 'Какие у вас были обязанности?',
          say: 'kah-KEE-yeh oo vahs BY-lee ah-BYAH-zahn-nah-stee',
          means: 'What were your duties?',
        },
      },
      {
        say: 'Listen to the question for its verb. Что вы делали? asks for duties, doing. Что вы сделали? asks for a result, done. One prefix tells you which.',
      },
      {
        say: 'Answer the way you wrote your résumé, but in speech. Я работал в магазине два года. One verb carries the whole period.',
      },
      {
        speak: {
          text: 'Я работал в магазине два года.',
          say: 'ya rah-BOH-tahl v mah-gah-ZEE-nyeh dvah GOH-dah',
          means: 'I worked in a shop for two years.',
        },
      },
      {
        speak: {
          text: 'Я отвечал на звонки.',
          say: 'ya aht-vyeh-CHAHL nah zvahn-KEE',
          means: 'I answered the phone.',
        },
      },
      {
        say: 'Duties with doing verbs: Я принимал заказы и обслуживал клиентов. Those repeated, shift after shift. Now the result, with a done verb.',
      },
      {
        say: 'A result comes with a time frame, за год, in a year. За год я увеличил продажи. It is one finished outcome you can name.',
        board: {
          title: 'One result',
          lines: [
            'За год я увеличил продажи.',
            'За месяц я подготовил отчёт.',
            'за + time + done verb = result',
            'Doing verbs: duties · done verbs: results',
            'Say a number if you have one',
          ],
        },
      },
      {
        speak: {
          text: 'За год я увеличил продажи.',
          say: 'zah goht ya oo-vee-LEE-cheel prah-DAH-zhee',
          means: 'In a year I increased sales.',
        },
      },
      {
        say: 'Give the interviewer a shape: where, what you did, one result. Three sentences are enough, and short answers win.',
        board: {
          title: 'Three sentences',
          lines: [
            'Я работал в кафе два года.',
            'Я принимал заказы и обслуживал клиентов.',
            'За год я организовал два вечера.',
            'Where · what I did · one result',
          ],
        },
      },
      {
        check: {
          ask: 'Your duty repeated every shift. «Я ___ заказы.» (принимать — принять)',
          replies: ['принял', 'принимал', 'принимать'],
          right: 1,
          why: 'A repeated duty takes the doing verb: принимал. Принял is one single acceptance.',
        },
      },
      {
        check: {
          ask: 'You name one clear result. «За год я ___ продажи.» (увеличивать — увеличить)',
          replies: ['увеличивал', 'увеличил', 'увеличивать'],
          right: 1,
          why: 'За год plus one named result takes the done verb: увеличил.',
        },
      },
      {
        say: 'They may ask about your Russian. Say what is true: Я говорю по-русски на базовом уровне. Then add: Я учу русский язык.',
      },
      {
        speak: {
          text: 'Я говорю по-русски на базовом уровне.',
          say: 'ya gah-vah-RYOO pah-ROO-skee nah BAH-zah-vahm OO-rahv-nyeh',
          means: 'I speak Russian at a basic level.',
        },
      },
      {
        phrase: {
          text: 'Я учу русский язык.',
          say: 'ya oo-CHOO ROO-skeey yah-ZYK',
          means: 'I am learning Russian.',
        },
      },
      {
        say: 'If you do not understand, say so: Повторите, пожалуйста. Please repeat. That beats guessing, and every interviewer has heard it.',
      },
      {
        say: 'Prepare three stories before any interview: a duty, a result, and a mistake you fixed. Between them they answer most questions.',
      },
      {
        say: 'Honest is strong. An employer can test your Russian in a minute, and a fair claim is believed. An inflated one is not.',
      },
      {
        listen: {
          text: 'Что вы сделали за год?',
          ask: 'What does the interviewer ask?',
          replies: ['What you got done in a year', 'Where you worked', 'What your duties were'],
          right: 0,
          why: 'Сделали is a done verb and за год means in a year: what you accomplished.',
        },
      },
      {
        lab: {
          title: 'Mock interview over tea',
          at: 1,
          intro: 'Come to the samovar table. Lyudmila Petrovna plays the interviewer, with a notebook and a glass of tea. Answer her.',
          steps: [
            {
              do: '«Где вы работали?»',
              ask: 'You worked in a shop for two years. Your answer:',
              replies: ['Я работал в магазине два года', 'Я пошёл в магазин два года', 'Я был работал в магазине'],
              right: 0,
              why: 'The past of работать, then в магазине for the place.',
            },
            {
              do: '«Какие у вас были обязанности?»',
              ask: 'Your answer, a repeated duty:',
              replies: ['Я принимал заказы', 'Я принял заказы', 'Я принимать заказы'],
              right: 0,
              why: 'A duty repeated: the doing verb принимал.',
            },
            {
              do: '«Что вы сделали за год?»',
              ask: 'Your answer, one result:',
              replies: ['Я увеличивал продажи', 'Я увеличил продажи', 'Я увеличить продажи'],
              right: 1,
              why: 'A named result: the done verb увеличил.',
            },
            {
              do: '«Вы говорите по-русски?»',
              ask: 'The honest answer for a beginner:',
              replies: ['Да, свободно', 'Да, на базовом уровне', 'Нет, это мой родной язык'],
              right: 1,
              why: 'На базовом уровне: at a basic level. Свободно would be a boast, родной a claim of being native.',
            },
            {
              do: 'Hear her verdict',
              see: 'She nods and writes «надёжный» in the margin: “reliable.” That is the word you want on that page.',
            },
          ],
          record: 'Say your three-sentence answer aloud and time it.',
          after: 'Lyudmila Petrovna closes the notebook. Three clear sentences beat a long, nervous speech.',
        },
      },
      {
        translate: {
          ask: 'Write in Russian: I worked in a café for a year.',
          accept: [
            'Я год работал в кафе',
            'Я работал в кафе год',
            'Я год работала в кафе',
            'Я работала в кафе год',
            'Я работал в кафе один год',
            'Я работала в кафе один год',
            'ya god rabotal v kafe',
            'ya rabotal v kafe god',
            'ya god rabotala v kafe',
            'ya rabotala v kafe god',
            'ya rabotal v kafe odin god',
            'ya rabotala v kafe odin god',
          ],
          hint: 'The past of работать, в кафе, then the word for year.',
        },
      },
      {
        translate: {
          ask: 'Write in Russian: In a month I prepared the report.',
          accept: [
            'За месяц я подготовил отчёт',
            'За месяц я подготовила отчёт',
            'za mesyats ya podgotovil otchyot',
            'za mesyats ya podgotovil otchet',
            'za mesyats ya podgotovila otchet',
          ],
          hint: 'За месяц, then я and the done verb подготовить.',
        },
      },
      {
        note: {
          prompt: 'Write your three-sentence interview answer: where you worked, what you did, one result.',
          example: 'Я работал в клубе год. Я принимал новых участников. За год я организовал две встречи.',
        },
      },
      {
        pause: 'Вопросы? Any questions so far? Ask me anything: hold V to talk, or type it.',
      },
      {
        say: 'You can now talk about your past work out loud, honestly. Next unit: one real project, from plan to finished product.',
      },
    ],
    recap: [
      'Interviewers ask about the past: where you worked, your duties, what you got done. Doing verbs for duties, done verbs for results.',
      'За год, за месяц plus a done verb names a result: За год я увеличил продажи.',
      'Answer in a shape: where, what you did, one result. Three sentences are enough.',
      'Be honest about your level: Я говорю по-русски на базовом уровне, and add Я учу русский язык.',
    ],
    words: [
      {
        term: 'расскажите о себе',
        means: 'tell me about yourself',
        say: 'rahs-skah-ZHEE-tyeh ah syeh-BYEH',
      },
      {
        term: 'работали',
        means: 'worked (you)',
        say: 'rah-BOH-tah-lee',
      },
      {
        term: 'обязанности',
        means: 'duties',
        say: 'ah-BYAH-zahn-nah-stee',
      },
      {
        term: 'за год',
        means: 'in a year',
        say: 'zah goht',
      },
      {
        term: 'за месяц',
        means: 'in a month',
        say: 'zah MYEH-syets',
      },
      {
        term: 'увеличил',
        means: 'increased (m)',
        say: 'oo-vee-LEE-cheel',
      },
      {
        term: 'продажи',
        means: 'sales',
        say: 'prah-DAH-zhee',
      },
      {
        term: 'на базовом уровне',
        means: 'at a basic level',
        say: 'nah BAH-zah-vahm OO-rahv-nyeh',
      },
      {
        term: 'учу',
        means: 'I am learning, teach',
        say: 'oo-CHOO',
      },
      {
        term: 'надёжный',
        means: 'reliable',
        say: 'nah-DYOZH-nyy',
      },
    ],
    homework: {
      deed: 'Record a 60-second Russian answer to “tell me about yourself”',
      how: 'Prepare and record your interview answer. 1. Write three to five sentences in Russian: where you worked or studied, your duties (doing verbs) and one result (a done verb), and an honest line about your Russian. 2. Practice twice, then record about 60 seconds with your phone’s voice recorder. 3. Play it back and mark where you stumbled. 4. Fix the script and keep both the script and the recording.',
      link: 'https://en.wiktionary.org',
    },
  },
  {
    id: 'russ201-13',
    title: 'Project, step 1: plan your Russian photo story',
    minutes: 13,
    goals: [
      'Choose a real day or trip you can tell in ten steps',
      'Make a storyboard: a photo, a scene and an event for each step',
      'List the doing and done verbs you will need',
    ],
    steps: [
      {
        say: 'For four lessons you build one thing: a photo story in Russian, ten slides, about a real day of yours, ending with your voice. It is yours to keep.',
        board: {
          title: 'RUSS 201 · Lesson 13: Plan',
          lines: [
            'Project: ten photos, ten slides',
            'Each slide: a scene and an event',
            'Then: your own voice recording',
            'Four sittings: plan · write · check · show',
          ],
        },
      },
      {
        say: 'Today is the plan. Choose a day you can tell in order: a trip, a hike, a birthday, a day on campus. It needs a start, a middle and an end.',
      },
      {
        phrase: {
          text: 'Это моя история.',
          say: 'EH-tah mah-YAH ees-TOH-ree-yah',
          means: 'This is my story.',
        },
      },
      {
        say: 'Why ten? Ten is enough to tell a day, and few enough to finish. A short story done well beats a long one left half written.',
      },
      {
        say: 'Photos do half the telling. Pick ones where something is going on: a road, a meal, a view. Then your Russian only says what the photo cannot.',
      },
      {
        phrase: {
          text: 'Было тепло.',
          say: 'BY-lah tyep-LOH',
          means: 'It was warm.',
        },
      },
      {
        say: 'Keep it safe. Use photos you took. Leave out other people’s faces unless they said yes, and leave out addresses, numbers and anything private.',
      },
      {
        say: 'Make the storyboard: ten rows. Each has the photo, the scene (a doing verb), the event (a done verb) and a link word.',
        board: {
          title: 'A storyboard row',
          lines: [
            'Photo 1 · Scene: Шёл дождь.',
            'Event: Мы пошли в парк.',
            'Link: сначала / потом / когда / вдруг',
            'Doing = scene · Done = event',
            'One slide: two or three sentences',
          ],
        },
      },
      {
        speak: {
          text: 'Сначала мы пошли в парк.',
          say: 'SNAH-chah-lah my pah-SHLEE v PAHRK',
          means: 'First we went to the park.',
        },
      },
      {
        speak: {
          text: 'Потом пошёл дождь.',
          say: 'pah-TOHM pah-SHYOL dohzht',
          means: 'Then it began to rain.',
        },
      },
      {
        say: 'Pick your link words now: сначала, потом, когда, пока, вдруг, наконец, потому что. Ten slides, seven link words: you will not run out.',
      },
      {
        say: 'Then the verb list. Write the pair you need for each slide. Wiktionary labels verbs imperfective (doing) or perfective (done) and gives the pair.',
        board: {
          title: 'The verb list',
          lines: [
            'смотреть — посмотреть',
            'гулять — погулять',
            'покупать — купить',
            'Doing first, done second',
            'Check each pair in Wiktionary',
          ],
        },
      },
      {
        phrase: {
          text: 'Мы гуляли весь день.',
          say: 'my goo-LYAH-lee vyes dyen',
          means: 'We walked around all day.',
        },
      },
      {
        check: {
          ask: 'Slide 3: nothing happens yet, the weather is just going on. «Шёл дождь.» Which part is this?',
          replies: ['A scene, a doing verb', 'An event, a done verb', 'A link word'],
          right: 0,
          why: 'Шёл is a doing verb, and a scene is what is going on. An event would use a done verb like пошёл.',
        },
      },
      {
        check: {
          ask: 'Slide 4: something happens once. «Вдруг ___ телефон.»',
          replies: ['звонил', 'зазвонил', 'звонить'],
          right: 1,
          why: 'Вдруг, suddenly, wants the done verb: зазвонил.',
        },
      },
      {
        say: 'Plan your time too: four sittings of about thirty minutes. Put them on your calendar now, so the project does not drift.',
        board: {
          title: 'The four sittings',
          lines: [
            '1 Plan: photos, table, verbs',
            '2 Write: ten slides',
            '3 Check: five points, a reader',
            '4 Show: record, name it',
          ],
        },
      },
      {
        speak: {
          text: 'Наконец мы приехали.',
          say: 'nah-kah-NYETS my pree-YEH-khah-lee',
          means: 'At last we arrived.',
        },
      },
      {
        phrase: {
          text: 'Мы пошли в парк.',
          say: 'my pah-SHLEE v PAHRK',
          means: 'We went to the park.',
        },
      },
      {
        say: 'Your reader decides your words. For a friend, plain words; for a teacher, show your best verbs. Either way, keep every sentence checkable.',
      },
      {
        say: 'Last, choose your reader: a friend, a teacher, a language partner. Writing for a real person keeps your Russian simple and clear.',
      },
      {
        check: {
          ask: 'Which photo is the better choice for your story?',
          replies: [
            'A park bench by a lake',
            'Your front door with its house number',
            'A screenshot of a friend’s chat',
          ],
          right: 0,
          why: 'A bench shows nothing private. Doors, numbers and other people’s messages are better left out.',
        },
      },
      {
        listen: {
          text: 'Сначала мы пошли в парк, потом пошёл дождь.',
          ask: 'What happened second?',
          replies: ['It began to rain', 'They went to the park', 'They went home'],
          right: 0,
          why: 'Потом, then, introduces the second event: пошёл дождь, it began to rain.',
        },
      },
      {
        lab: {
          title: 'The storyboard table',
          at: 0,
          intro: 'Come to the demonstration table. A storyboard lies half filled in. Help sort it before you make your own.',
          steps: [
            {
              do: 'Photo 2: a sunny beach',
              ask: 'Nothing is happening yet. Which sentence belongs?',
              replies: ['Было тепло.', 'Вдруг зазвонил телефон.', 'Наконец мы приехали.'],
              right: 0,
              why: 'Было тепло describes the scene. The others are events.',
            },
            {
              do: 'Photo 3: the station',
              ask: 'You arrive by train. Which sentence?',
              replies: ['Мы приехали на вокзал.', 'Мы ехали на вокзал.', 'Мы ездили на вокзал.'],
              right: 0,
              why: 'A single arrival by vehicle: приехали.',
            },
            {
              do: 'Photo 4: a café',
              ask: 'You sat there all afternoon. «Мы ___ там весь день.» (сидеть)',
              replies: ['сидели', 'сели', 'сесть'],
              right: 0,
              why: 'Весь день, a state going on: сидели. Сели would be sat down.',
            },
            {
              do: 'Photo 5: a link word',
              ask: 'Which link word says “at last”?',
              replies: ['наконец', 'потому что', 'пока'],
              right: 0,
              why: 'Наконец means at last. Потому что is because and пока is while.',
            },
            {
              do: 'Look at the table',
              see: 'It fills up: ten photos, ten scenes, ten events. It looks like a lot, but each row is only two short sentences.',
            },
          ],
          record: 'Sketch your own table: ten photos, a scene and an event for each.',
          after: 'A plan is half the work. With the table done, the writing is only filling in.',
        },
      },
      {
        translate: {
          ask: 'Write in Russian: We walked around all day.',
          accept: ['Мы гуляли весь день', 'Мы весь день гуляли', 'my gulyali ves den', 'my ves den gulyali'],
          hint: 'The doing verb гулять in the plural, and весь день.',
        },
      },
      {
        translate: {
          ask: 'Write in Russian: At last we arrived.',
          accept: [
            'Наконец мы приехали',
            'Наконец мы пришли',
            'Мы наконец приехали',
            'Мы наконец пришли',
            'nakonets my priekhali',
            'nakonets my priyekhali',
            'nakonets my prishli',
            'my nakonets priekhali',
          ],
          hint: 'Наконец and a done verb of arriving.',
        },
      },
      {
        note: {
          prompt: 'Write a one-sentence summary of your story and name its reader.',
          example: 'Это история о нашей поездке. Читатель — мой друг Том.',
        },
      },
      {
        pause: 'Вопросы? Any questions so far? Ask me anything: hold V to talk, or type it.',
      },
      {
        say: 'You have a plan: a day, ten photos, a table, a verb list and a reader. Next lesson: the writing itself.',
      },
    ],
    recap: [
      'The project: a ten-slide photo story in Russian about a real day, ending with your voice. Plan, write, check, show.',
      'Choose a day with a start, a middle and an end, and photos you took with nothing private in them.',
      'A storyboard row has a photo, a scene (doing verb), an event (done verb) and a link word.',
      'List a verb pair for each slide, and check each pair in Wiktionary.',
    ],
    words: [
      {
        term: 'история',
        means: 'story',
        say: 'ees-TOH-ree-yah',
      },
      {
        term: 'фото',
        means: 'photo',
        say: 'FOH-toh',
      },
      {
        term: 'слайд',
        means: 'slide',
        say: 'slahyd',
      },
      {
        term: 'сначала',
        means: 'first',
        say: 'snah-CHAH-lah',
      },
      {
        term: 'потом',
        means: 'then',
        say: 'pah-TOHM',
      },
      {
        term: 'наконец',
        means: 'at last',
        say: 'nah-kah-NYETS',
      },
      {
        term: 'вдруг',
        means: 'suddenly',
        say: 'vdroog',
      },
      {
        term: 'гулять',
        means: 'to walk, stroll',
        say: 'goo-LYAHT',
      },
      {
        term: 'читатель',
        means: 'reader',
        say: 'chee-TAH-tyel',
      },
      {
        term: 'весь день',
        means: 'all day',
        say: 'vyes dyen',
      },
    ],
    homework: {
      deed: 'Plan your Russian photo story: ten photos and a storyboard table',
      how: 'Plan your project. 1. Pick a real day or trip you can tell in order, and a reader who will see it. 2. Gather ten photos you took, in order, in one album or folder (no private details, no faces without permission). 3. On paper or in a spreadsheet make ten rows: photo, scene, event, link word, verb pair. 4. Check every verb pair in Wiktionary. 5. Save the table: you use it in Lesson 14.',
      link: 'https://en.wiktionary.org',
    },
  },
  {
    id: 'russ201-14',
    title: 'Project, step 2: write it, ten slides in Russian',
    minutes: 13,
    goals: [
      'Turn each storyboard row into two or three Russian sentences',
      'Type Russian on your own device',
      'Use a dictionary to check pairs and endings, not a machine to write for you',
    ],
    steps: [
      {
        say: 'Today you write. Short sentences you can check are worth more than long ones you cannot. A good photo story is ten slides of two or three sentences.',
        board: {
          title: 'RUSS 201 · Lesson 14: Write It',
          lines: [
            'Ten slides · two or three sentences each',
            'Scene first (doing), then event (done)',
            'Short sentences you control',
            'Dictionary yes, whole-text translator no',
          ],
        },
      },
      {
        say: 'Set up Russian typing. On a phone, add Russian in keyboard settings. On a computer, add the Russian layout or an on-screen keyboard.',
      },
      {
        say: 'You can type е for ё. Everyone does. Stress marks are not written in ordinary Russian, so you will not need them.',
      },
      {
        phrase: {
          text: 'Мы встали рано.',
          say: 'my VSTAH-lee RAH-nah',
          means: 'We got up early.',
        },
      },
      {
        speak: {
          text: 'Было ещё темно.',
          say: 'BY-lah yee-SHCHOH tyem-NOH',
          means: 'It was still dark.',
        },
      },
      {
        say: 'A model slide. Slide 1: Было воскресенье. Было ещё темно. Мы встали рано. Scene, scene, event: three sentences, past tense, nothing fancy.',
        board: {
          title: 'Slide 1',
          lines: [
            'Было воскресенье. (scene)',
            'Было ещё темно. (scene)',
            'Мы встали рано. (event)',
            'Three sentences · past tense',
            'No fancy words',
          ],
        },
      },
      {
        say: 'Slide 2 might be: Сначала мы поехали на вокзал. Мы ехали полчаса. Там мы купили билеты. A set-off, a stretch of road, a purchase.',
      },
      {
        speak: {
          text: 'Сначала мы поехали на вокзал.',
          say: 'SNAH-chah-lah my pah-YEH-khah-lee nah vahk-ZAHL',
          means: 'First we set off for the station.',
        },
      },
      {
        phrase: {
          text: 'Мы ехали полчаса.',
          say: 'my YEH-khah-lee pahl-chah-SAH',
          means: 'We rode for half an hour.',
        },
      },
      {
        say: 'Rules of the road. One idea per sentence, a verb in every sentence. If you do not know a word, use a simpler one you know.',
      },
      {
        say: 'Never paste a whole paragraph from a translator: it hides your mistakes and teaches you nothing. A dictionary checks one choice at a time.',
      },
      {
        check: {
          ask: 'Which is the better way to use a dictionary?',
          replies: [
            'Look up one verb pair and check its endings',
            'Paste the story in and copy the result',
            'Skip words you do not know',
          ],
          right: 0,
          why: 'A dictionary checks single choices. Pasting a whole story hides the mistakes you need to find.',
        },
      },
      {
        say: 'Keep a checklist beside you while you write. Put it on a sticky note.',
        board: {
          title: 'While you write',
          lines: [
            'Verb ending agrees: -л, -ла, -ли',
            'Habit or process → doing',
            'One finished result → done',
            'не было + genitive',
            'в → из · на → с',
          ],
        },
      },
      {
        speak: {
          text: 'Там мы купили билеты.',
          say: 'tahm my koo-PEE-lee bee-LYEH-ty',
          means: 'There we bought tickets.',
        },
      },
      {
        check: {
          ask: 'A friend wrote «Мы читали книгу за час.» What should change?',
          replies: ['Читали should be прочитали', 'Книгу should be книга', 'Nothing is wrong'],
          right: 0,
          why: 'За час, in an hour, wants the done verb: прочитали.',
        },
      },
      {
        say: 'Aim for variety without risk. Use five link words across the slides, both doing and done verbs, and once each было, не было and с plus a person.',
      },
      {
        say: 'When a sentence will not come, write it in English first, then simplify it until you can say it with words you know.',
        board: {
          title: 'Simplify',
          lines: [
            'Too hard: a long sentence with three verbs',
            'Split it: two short sentences',
            'Мы приехали. Мы пошли в парк.',
            'Each sentence: one idea, one verb',
            'Simple Russian is correct Russian',
          ],
        },
      },
      {
        phrase: {
          text: 'Мы купили воду.',
          say: 'my koo-PEE-lee VOH-doo',
          means: 'We bought water.',
        },
      },
      {
        phrase: {
          text: 'Мы пришли домой.',
          say: 'my pree-SHLEE dah-MOY',
          means: 'We came home.',
        },
      },
      {
        say: 'Write in order, slide by slide, and do not stop to polish. A rough draft on all ten slides beats a perfect first slide. You will fix it in Lesson 15.',
      },
      {
        listen: {
          text: 'Мы встали рано, и было ещё темно.',
          ask: 'What was it like when they got up?',
          replies: ['Still dark', 'Already sunny', 'Raining'],
          right: 0,
          why: 'Было ещё темно: it was still dark.',
        },
      },
      {
        lab: {
          title: 'A draft in the train',
          at: 2,
          intro: 'Come to the train compartment. Kostya read your draft over your shoulder and has three questions. Answer as the author.',
          steps: [
            {
              do: 'Kostya points at a line',
              ask: '«Мы купили билеты.» “Why a done verb?”',
              replies: ['Buying happened once and finished', 'Buying went on all day', 'It is a habit'],
              right: 0,
              why: 'One purchase, finished: the done verb купили.',
            },
            {
              do: 'Kostya points at another',
              ask: '«Мы ___ в поезде весь день.» (ехать)',
              replies: ['поехали', 'ехали', 'ездили'],
              right: 1,
              why: 'Весь день, a process on the road: ехали.',
            },
            {
              do: 'Kostya points at the end',
              ask: 'You arrived in Kazan by train. Which verb?',
              replies: ['пришли', 'приехали', 'ходили'],
              right: 1,
              why: 'A train is a vehicle, and arriving is a result: приехали.',
            },
            {
              do: 'Hear his verdict',
              see: 'Kostya reads aloud and nods. «Понятно!» (Clear!) The story reads smoothly.',
            },
          ],
          record: 'Write a rough draft of slides 1 and 2.',
          after: 'Kostya hands back the page. A rough draft is the first real step.',
        },
      },
      {
        translate: {
          ask: 'Write in Russian: It was still dark.',
          accept: [
            'Было ещё темно',
            'Ещё было темно',
            'Было еще темно',
            'bylo eshche temno',
            'eshche bylo temno',
            'bylo yeshche temno',
          ],
          hint: 'Было, then ещё and темно.',
        },
      },
      {
        translate: {
          ask: 'Write in Russian: We rode for half an hour.',
          accept: [
            'Мы ехали полчаса',
            'my ehali polchasa',
            'my yekhali polchasa',
            'my ekhali polchasa',
            'my yehali polchasa',
          ],
          hint: 'The doing verb ехать in the plural, then полчаса.',
        },
      },
      {
        note: {
          prompt: 'Write the three sentences for your slide 1, scene then event, and underline each verb.',
          example: 'Было воскресенье. Было тепло. Мы встали рано.',
        },
      },
      {
        pause: 'Вопросы? Any questions so far? Ask me anything: hold V to talk, or type it.',
      },
      {
        say: 'You have a draft: ten slides of simple Russian you can check. Next lesson: check it and make it better, with a real reader.',
      },
    ],
    recap: [
      'Write ten slides of two or three simple sentences: scene first with doing verbs, then the event with a done verb.',
      'Type real Cyrillic; е for ё is fine and stress marks are not needed.',
      'Use a dictionary to check single choices. Do not paste a whole text into a translator.',
      'Write a rough draft all the way through before you polish.',
    ],
    words: [
      {
        term: 'встали',
        means: 'got up (pl)',
        say: 'VSTAH-lee',
      },
      {
        term: 'рано',
        means: 'early',
        say: 'RAH-nah',
      },
      {
        term: 'темно',
        means: 'dark (it is dark)',
        say: 'tyem-NOH',
      },
      {
        term: 'воскресенье',
        means: 'Sunday',
        say: 'vahs-kree-SYEH-nyeh',
      },
      {
        term: 'полчаса',
        means: 'half an hour',
        say: 'pahl-chah-SAH',
      },
      {
        term: 'билеты',
        means: 'tickets',
        say: 'bee-LYEH-ty',
      },
      {
        term: 'вокзал',
        means: 'train station',
        say: 'vahk-ZAHL',
      },
      {
        term: 'купили',
        means: 'bought (pl)',
        say: 'koo-PEE-lee',
      },
      {
        term: 'ехали',
        means: 'were riding',
        say: 'YEH-khah-lee',
      },
      {
        term: 'понятно',
        means: 'clear, understood',
        say: 'pah-NYAHT-nah',
      },
    ],
    homework: {
      deed: 'Write the ten slides of your Russian photo story',
      how: 'Write your draft. 1. Open Google Slides or PowerPoint, make ten slides, and put one photo on each. 2. Under each photo type two or three Russian sentences in the past: scene first, then event. 3. Use at least five link words, and both doing and done verbs. 4. Check each verb pair and ending with Wiktionary, not a translator. 5. Save the file as draft 1.',
      link: 'https://www.google.com/slides/about/',
    },
  },
  {
    id: 'russ201-15',
    title: 'Project, step 3: check it and improve it',
    minutes: 13,
    goals: [
      'Check a draft against a five-point list and fix what it finds',
      'Read your draft aloud and mark where you stumble',
      'Get a real reader’s corrections and learn from them',
    ],
    steps: [
      {
        say: 'A draft is not finished until it is checked. Real writers check in passes, one thing at a time. You have a five-point list, and today you use it.',
        board: {
          title: 'RUSS 201 · Lesson 15: Check It',
          lines: [
            '1 Endings agree (-л, -ла, -ли)',
            '2 Doing or done?',
            '3 Было / не было + genitive',
            '4 в/на and из/с',
            '5 с + instrumental: с другом',
          ],
        },
      },
      {
        say: 'Pass one: endings. Underline every past verb and the person doing it. Man or woman, one or many. Fix the ending.',
      },
      {
        say: 'Here is a draft with one mistake per line. Try to find each before I say.',
        board: {
          title: 'The draft',
          lines: [
            'Вчера я делал уроки за час.',
            'Мы пошли с друг в парк.',
            'Было дождь.',
            'Он приехал с Москвы.',
            'Каждый день я прочитал газету.',
          ],
        },
      },
      {
        say: 'Line one: за час wants the done verb. Line two: с другом. Line three: Шёл дождь. Line four: из Москвы. Line five: читал.',
      },
      {
        check: {
          ask: 'Fix «Мы пошли с друг в парк.»',
          replies: ['с другом', 'с друга', 'с другу'],
          right: 0,
          why: 'С asks for the instrumental: с другом.',
        },
      },
      {
        check: {
          ask: 'Fix «Он приехал с Москвы.»',
          replies: ['из Москвы', 'в Москву', 'на Москве'],
          right: 0,
          why: 'You go в Москву, so you come из Москвы.',
        },
      },
      {
        say: 'Pass two: read aloud, slowly. Mark every place you stumble. Stumbling often means a wrong ending or a sentence that is too long. Cut it in two.',
      },
      {
        speak: {
          text: 'Я читал вслух.',
          say: 'ya chee-TAHL vslookh',
          means: 'I read aloud.',
        },
      },
      {
        speak: {
          text: 'Я проверил каждое предложение.',
          say: 'ya prah-VYEH-reel KAHZH-dah-yeh preed-lah-ZHEH-nee-yeh',
          means: 'I checked every sentence.',
        },
      },
      {
        say: 'Pass three: a tool. LanguageTool is a free checker that knows Russian spelling and some grammar. It catches typos and some agreement slips.',
      },
      {
        say: 'It often misses doing-or-done slips, since they depend on your picture. Use it as a second pair of eyes, and paste only the story.',
      },
      {
        say: 'Pass four: wait a day, then read it again. Fresh eyes catch what tired ones skip. Even ten minutes away from a draft helps.',
        board: {
          title: 'The five passes',
          lines: ['1 Endings', '2 Read aloud', '3 A checker', '4 A day later', '5 A real reader'],
        },
      },
      {
        say: 'Pass five: a real reader. Send the draft to someone who reads Russian: a teacher, a tutor, a language-exchange partner. Ask for specific help.',
        board: {
          title: 'Ask the reader',
          lines: [
            'Please mark any wrong ending.',
            'Is a verb wrong: doing or done?',
            'Which sentence sounds odd?',
            'Please do not rewrite it all.',
            'Thank them and keep the notes',
          ],
        },
      },
      {
        phrase: {
          text: 'Проверьте, пожалуйста.',
          say: 'prah-VYEH-ryeet-yeh pah-ZHAH-loo-stah',
          means: 'Please check it.',
        },
      },
      {
        phrase: {
          text: 'Вот моя история.',
          say: 'voht mah-YAH ees-TOH-ree-yah',
          means: 'Here is my story.',
        },
      },
      {
        say: 'Do not chase perfect. The goal is a clear story with few slips, not none. A few corrected mistakes show you are learning.',
      },
      {
        phrase: {
          text: 'Спасибо за помощь.',
          say: 'spah-SEE-bah zah POH-mahshch',
          means: 'Thank you for the help.',
        },
      },
      {
        phrase: {
          text: 'Я нашёл ошибку.',
          say: 'ya nah-SHYOL ah-SHEEP-koo',
          means: 'I found a mistake.',
        },
      },
      {
        speak: {
          text: 'Я исправил ошибку.',
          say: 'ya ees-PRAH-veel ah-SHEEP-koo',
          means: 'I fixed the mistake.',
        },
      },
      {
        say: 'When corrections come back, ask for each: which rule is it? Write the rule beside it. After five, you will see your own pattern.',
      },
      {
        check: {
          ask: 'Which correction teaches you the most?',
          replies: ['One where you write down the rule you broke', 'One you copy without reading', 'One you ignore'],
          right: 0,
          why: 'Writing the rule turns a fix into a lesson, and you will make that mistake less often.',
        },
      },
      {
        listen: {
          text: 'Я прочитал книгу за час.',
          ask: 'What did he do?',
          replies: ['Finished the book within an hour', 'Read for an hour without finishing', 'Never read the book'],
          right: 0,
          why: 'За час plus the done verb прочитал means he finished within an hour.',
        },
      },
      {
        lab: {
          title: 'Mark the draft',
          at: 1,
          intro: 'Come to the samovar table. Lyudmila Petrovna has marked a draft in red pencil. Say which rule each mark shows.',
          steps: [
            {
              do: 'First mark',
              ask: 'She circled «читали» in «Папа читали газету». Which rule?',
              replies: ['Ending must agree with who did it', 'Aspect', 'Prepositions'],
              right: 0,
              why: 'Папа is one man: читал.',
            },
            {
              do: 'Second mark',
              ask: 'She circled «читал» in «Вчера я читал письмо за минуту».',
              replies: ['За минуту needs the done verb', 'Letter should be plural', 'Nothing is wrong'],
              right: 0,
              why: 'За минуту, within a minute, wants the done verb: прочитал.',
            },
            {
              do: 'Third mark',
              ask: 'She circled «в Москва» in «Мы приехали в Москва». Fix:',
              replies: ['в Москву', 'из Москвы', 'с Москвой'],
              right: 0,
              why: 'Where to takes the accusative: в Москву.',
            },
            {
              do: 'Fourth mark',
              ask: 'She wrote over «Не было вода». The fix is:',
              replies: ['Не было воды', 'Нет вода', 'Не была вода'],
              right: 0,
              why: 'Не было plus the genitive: не было воды.',
            },
          ],
          record: 'Check one paragraph of your own draft against the five points.',
          after: 'The red pencil marks are the best teacher you will have. Keep them.',
        },
      },
      {
        translate: {
          ask: 'Write in Russian: Please check my story.',
          accept: [
            'Проверьте, пожалуйста, мою историю',
            'Проверьте мою историю, пожалуйста',
            'Пожалуйста, проверьте мою историю',
            'proverte pozhaluysta moyu istoriyu',
            'proverte moyu istoriyu pozhaluysta',
            'pozhaluysta proverte moyu istoriyu',
            'proverte pozhaluista moyu istoriyu',
          ],
          hint: 'Проверьте, then пожалуйста and мою историю.',
        },
      },
      {
        translate: {
          ask: 'Write in Russian: We came back from work.',
          accept: ['Мы пришли с работы', 'Мы вернулись с работы', 'my prishli s raboty', 'my vernulis s raboty'],
          hint: 'Мы, a verb of coming back, then с работы.',
        },
      },
      {
        note: {
          prompt: 'List the five mistakes you find most often in your own writing, with the rule for each.',
          example: 'Ending with я: читал or читала? Rule: it agrees with me.',
        },
      },
      {
        pause: 'Вопросы? Any questions so far? Ask me anything: hold V to talk, or type it.',
      },
      {
        say: 'Your draft has been through four passes. Next lesson: record it, show it, and say what it proves.',
      },
    ],
    recap: [
      'Check in passes: endings, doing or done, было and не было, prepositions (в/из, на/с), and с plus the instrumental.',
      'Read aloud and mark where you stumble; cut long sentences in two.',
      'A checker like LanguageTool catches typos but often misses aspect: use it as a second pair of eyes.',
      'Ask a real reader for specific help, and write the rule beside each correction.',
    ],
    words: [
      {
        term: 'проверил',
        means: 'checked (m)',
        say: 'prah-VYEH-reel',
      },
      {
        term: 'предложение',
        means: 'sentence',
        say: 'preed-lah-ZHEH-nee-yeh',
      },
      {
        term: 'вслух',
        means: 'aloud',
        say: 'vslookh',
      },
      {
        term: 'ошибка',
        means: 'mistake',
        say: 'ah-SHEEP-kah',
      },
      {
        term: 'правило',
        means: 'rule',
        say: 'PRAH-vee-lah',
      },
      {
        term: 'пожалуйста',
        means: 'please',
        say: 'pah-ZHAH-loo-stah',
      },
      {
        term: 'проверьте',
        means: 'check (please)',
        say: 'prah-VYEH-ryeet-yeh',
      },
      {
        term: 'исправил',
        means: 'fixed (m)',
        say: 'ees-PRAH-veel',
      },
      {
        term: 'с другом',
        means: 'with a friend',
        say: 's DROO-gahm',
      },
      {
        term: 'из Москвы',
        means: 'from Moscow',
        say: 'eez mahsk-VY',
      },
    ],
    homework: {
      deed: 'Check your Russian photo story and get a real reader’s notes',
      how: 'Check and improve your draft. 1. Go through the five-point list slide by slide and fix each slip in a different color. 2. Read the story aloud and fix every place you stumbled. 3. Optional: paste only the story text into LanguageTool and take only the fixes you understand. 4. Send it to a real reader (a teacher, tutor, language partner or Russian-speaking friend) with the three questions. 5. Save it as draft 2 and list five changes, before and after.',
      link: 'https://languagetool.org',
    },
  },
  {
    id: 'russ201-16',
    title: 'Project, step 4: finish it, show it, name it',
    minutes: 13,
    goals: [
      'Record a clear 90-second Russian narration of your story',
      'Name the project honestly on a résumé, in a portfolio and in an interview',
      'Choose what to learn next',
    ],
    steps: [
      {
        say: 'This is the last lesson of the project, and of the class. You finish it, you show it, and you say what it proves. Three steps.',
        board: {
          title: 'RUSS 201 · Lesson 16: Finish',
          lines: [
            'Record: read slowly, slide by slide',
            'Export: PDF plus the audio',
            'Name it honestly: résumé · portfolio',
            'Say it in Russian in an interview',
            'Next: RUSS 202, daily practice',
          ],
        },
      },
      {
        say: 'First, the recording. Use your phone’s voice recorder. Read your ten slides slowly, about nine seconds a slide. Slow and clear beats fast and wrong.',
      },
      {
        say: 'Do one practice run, then record. If you stumble on a slide, record just that slide again and keep the best take.',
      },
      {
        speak: {
          text: 'Здравствуйте! Это моя история.',
          say: 'ZDRAHST-vooy-tyeh. EH-tah mah-YAH ees-TOH-ree-yah',
          means: 'Hello! This is my story.',
        },
      },
      {
        speak: {
          text: 'Спасибо за внимание!',
          say: 'spah-SEE-bah zah vnee-MAH-nee-yeh',
          means: 'Thank you for your attention!',
        },
      },
      {
        say: 'Export it. Save the slides as a PDF and keep the audio file beside it in one folder. A folder you can open in one click is a portfolio piece.',
        board: {
          title: 'The folder',
          lines: [
            'story.pdf (ten slides)',
            'story.m4a (your voice, 90 seconds)',
            'notes.txt (the five changes)',
            'Clear names, no private details',
          ],
        },
      },
      {
        say: 'Now show it to someone: a teacher, a partner, or a friend who does not speak Russian but can see and hear. Ask: what was clear?',
      },
      {
        say: 'Keep your marked drafts too. In a year, put draft 1 beside your final and you will see how much your Russian grew.',
        board: {
          title: 'Keep it all',
          lines: [
            'draft 1 and draft 2',
            'The reader’s notes',
            'The final PDF and audio',
            'A note: what was hard',
            'Open it again in a year',
          ],
        },
      },
      {
        phrase: {
          text: 'Это был хороший день.',
          say: 'EH-tah byl khah-ROH-sheey dyen',
          means: 'It was a good day.',
        },
      },
      {
        phrase: {
          text: 'Было очень красиво.',
          say: 'BY-lah OH-cheen krah-SEE-vah',
          means: 'It was very beautiful.',
        },
      },
      {
        phrase: {
          text: 'Мы много гуляли.',
          say: 'my MNOH-gah goo-LYAH-lee',
          means: 'We walked a lot.',
        },
      },
      {
        say: 'Name it honestly. On a résumé: one line under Projects, and your real level under Languages.',
        board: {
          title: 'Résumé lines',
          lines: [
            'Projects: Russian-language photo story',
            '10 slides + voice recording, past tense',
            'Languages: Russian, basic level (studying)',
            'Claim only what you can show',
          ],
        },
      },
      {
        check: {
          ask: 'Which résumé line is honest for a student who has finished this class?',
          replies: ['Russian: fluent', 'Russian: basic level, studying', 'Russian: native'],
          right: 1,
          why: 'Basic level, studying is what a teacher or test could back up. If you have taken a placement test, you may add its level. Fluent and native are claims the project does not support.',
        },
      },
      {
        say: 'Portfolio: link the folder only to people you choose. Interview: say what you made, what was hard, what you learned.',
      },
      {
        say: 'And in Russian, in one breath: Я написал и записал историю. I wrote and recorded a story. It is a true sentence, and now you can say it.',
      },
      {
        speak: {
          text: 'Я написал и записал историю.',
          say: 'ya nah-pee-SAHL ee zah-pee-SAHL ees-TOH-ree-yoo',
          means: 'I wrote and recorded a story.',
        },
      },
      {
        phrase: {
          text: 'Это было трудно, но интересно.',
          say: 'EH-tah BY-lah TROOD-nah, noh een-tyeh-RYES-nah',
          means: 'It was hard but interesting.',
        },
      },
      {
        say: 'What next? RUSS 202 gives you the future (буду читать, прочитаю), likes and needs, and opinions. RUSS 302 gives you ты and вы, and soft requests.',
      },
      {
        say: 'Between classes, give Russian fifteen minutes a day: a headline, a song, a few flashcards. Small and daily beats big and rare.',
      },
      {
        check: {
          ask: 'Where does the project go after today?',
          replies: [
            'In a folder you can show, and on your résumé honestly',
            'Nowhere; it was only homework',
            'Online with your home address',
          ],
          right: 0,
          why: 'A finished piece is worth keeping and showing, without private details.',
        },
      },
      {
        listen: {
          text: 'Это было трудно, но интересно.',
          ask: 'How did the speaker feel about it?',
          replies: ['It was hard but interesting', 'It was easy and boring', 'It was impossible'],
          right: 0,
          why: 'Было трудно, но интересно: hard but interesting. Было plus an adverb.',
        },
      },
      {
        lab: {
          title: 'Tell the story over tea',
          at: 1,
          intro: 'Come to the samovar table. Lyudmila Petrovna wants to hear your story over tea. Tell it well.',
          steps: [
            {
              do: '«Что вы сделали?»',
              ask: 'Answer in one sentence about your project:',
              replies: ['Я написал и записал историю', 'Я пишу историю', 'Я был история'],
              right: 0,
              why: 'Past tense, both finished: написал и записал.',
            },
            {
              do: '«Было трудно?»',
              ask: 'Your honest answer:',
              replies: ['Да, но интересно', 'Нет, никогда', 'Я не мог'],
              right: 0,
              why: 'Да, но интересно: yes, but interesting. It answers her question and adds a view.',
            },
            {
              do: '«Почему вы выбрали этот день?»',
              ask: 'Choose the answer that gives a reason:',
              replies: ['Потому что это был хороший день', 'Поэтому я выбрал', 'Когда я выбрал'],
              right: 0,
              why: 'Why asks for потому что, because.',
            },
            {
              do: 'She raises a glass',
              ask: '«За вас!» What is she saying?',
              replies: ['To you!', 'To us!', 'Good night!'],
              right: 0,
              why: 'За вас is a toast: to you.',
            },
            {
              do: 'Hear her verdict',
              see: 'She claps. «Молодец!» (Well done!) The samovar hisses, and the jam goes round.',
            },
          ],
          record: 'Say your three sentences about the project aloud once more.',
          after: 'Lyudmila Petrovna pours another glass. A story told in your own voice is yours to keep.',
        },
      },
      {
        translate: {
          ask: 'Write in Russian: I wrote a story.',
          accept: [
            'Я написал историю',
            'Я написала историю',
            'Написал историю',
            'Написала историю',
            'ya napisal istoriyu',
            'ya napisala istoriyu',
            'napisal istoriyu',
            'napisala istoriyu',
          ],
          hint: 'The done verb of писать, then историю.',
        },
      },
      {
        translate: {
          ask: 'Write in Russian: We were in the park all day.',
          accept: [
            'Мы весь день были в парке',
            'Мы были в парке весь день',
            'Весь день мы были в парке',
            'my ves den byli v parke',
            'my byli v parke ves den',
            'ves den my byli v parke',
          ],
          hint: 'Мы, были, в парке and весь день.',
        },
      },
      {
        note: {
          prompt: 'Write the résumé line, the portfolio sentence and the Russian sentence about your project.',
          example: 'Projects: Russian-language photo story. Я написал и записал историю.',
        },
      },
      {
        pause: 'Вопросы? Any questions so far? Ask me anything: hold V to talk, or type it.',
      },
      {
        say: 'You have a story in Russian, in your voice, and you can say what it proves. That is the end of RUSS 201. Finish your tea.',
      },
    ],
    recap: [
      'Record about nine seconds a slide, slowly and clearly; re-record a slide if you stumble.',
      'Keep a folder with the PDF, the audio and your notes, with no private details; show it to a real person.',
      'Name it honestly: a Projects line, and Languages: Russian, basic level (studying). In Russian: Я написал и записал историю.',
      'Next steps: RUSS 202 for the future and opinions, and fifteen minutes of Russian every day.',
    ],
    words: [
      {
        term: 'записал',
        means: 'recorded, wrote down (m)',
        say: 'zah-pee-SAHL',
      },
      {
        term: 'за внимание',
        means: 'for the attention',
        say: 'zah vnee-MAH-nee-yeh',
      },
      {
        term: 'трудно',
        means: 'hard, difficult',
        say: 'TROOD-nah',
      },
      {
        term: 'интересно',
        means: 'interesting',
        say: 'een-tyeh-RYES-nah',
      },
      {
        term: 'молодец',
        means: 'well done',
        say: 'mah-lah-DYETS',
      },
      {
        term: 'выбрал',
        means: 'chose (m)',
        say: 'VY-brahl',
      },
      {
        term: 'за вас',
        means: 'to you (a toast)',
        say: 'zah vahs',
      },
      {
        term: 'хороший день',
        means: 'a good day',
        say: 'khah-ROH-sheey dyen',
      },
      {
        term: 'потому что',
        means: 'because',
        say: 'pah-tah-MOO shtoh',
      },
      {
        term: 'понятно',
        means: 'clear',
        say: 'pah-NYAHT-nah',
      },
    ],
    homework: {
      deed: 'Record, finish and show your Russian photo story',
      how: 'Finish the project. 1. Record about 90 seconds of narration on your phone, reading slowly, slide by slide, and keep your best take. 2. Export the slides as a PDF and put it with the audio and your notes in one folder with a clear name. 3. Show or send it to one real person and ask what was clear. 4. Write three lines: a résumé Projects line, an honest Languages line, and one sentence in Russian. Save them in the folder. 5. Optional: start a free flashcard deck of this class’s words in Anki, and review it for five minutes a day.',
      link: 'https://apps.ankiweb.net',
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
  {
    ask: 'Your boss asks for the status. The report is finished and sent. Which sentence do you write?',
    replies: ['Я отправлял отчёт', 'Я ещё не отправил отчёт', 'Я отправил отчёт', 'Я отправлять отчёт'],
    right: 2,
    why: 'Finished and sent: the done verb отправил. Ещё не отправил would say it is not sent yet.',
  },
  {
    ask: 'On a status sheet you want to say “not yet received the contract.” Which line fits?',
    replies: ['Я ещё не получил договор', 'Я получал договор', 'Я не получать договор', 'Я никогда получил договор'],
    right: 0,
    why: 'Ещё не plus the done verb says the result has not come: ещё не получил. The other lines do not make a sentence.',
  },
  {
    ask: 'A woman writes a résumé line. Which one agrees with who is writing?',
    replies: ['Я работал в банке', 'Я работали в банке', 'Я работало в банке', 'Я работала в банке'],
    right: 3,
    why: 'A woman’s past takes -ла: работала. Работал is for a man, работало for a neuter word and работали for a plural.',
  },
  {
    ask: 'On a résumé, which verb best fits a duty that repeated every shift?',
    replies: ['принял заказы', 'принимал заказы', 'принять заказы', 'принёс заказы'],
    right: 1,
    why: 'A repeated duty takes the doing verb: принимал. Принял would be one single acceptance.',
  },
  {
    ask: 'You want to name one finished result, a thing you can point to, in an interview. Which sentence fits?',
    replies: [
      'За год я увеличил продажи',
      'За год я увеличивал продажи',
      'Всегда я увеличил продажи',
      'За год продажи увеличить',
    ],
    right: 0,
    why: 'A named outcome in a time frame takes the done verb: за год я увеличил продажи.',
  },
  {
    ask: 'You called a host three times and got no result. Which sentence tells it well?',
    replies: ['Я позвонил три раза', 'Я звонить три раза', 'Я звонил три раза', 'Я позвонили три раза'],
    right: 2,
    why: 'Tries with no result take the doing verb: звонил. Позвонил is one call that happened.',
  },
  {
    ask: 'Which line is the polite, firm request in a formal message about a problem?',
    replies: ['Никто не ответил', 'Не было воды', 'Интернет не работал', 'Прошу вернуть деньги'],
    right: 3,
    why: 'Прошу plus an infinitive means “I ask you to.” The other lines are facts about what went wrong.',
  },
  {
    ask: 'Which sentence says there was no hot water?',
    replies: ['Не было горячей воды', 'Нет горячей воды вчера', 'Не была горячая вода', 'Горячая вода не было'],
    right: 0,
    why: 'Absence in the past is не было plus the genitive: не было горячей воды.',
  },
  {
    ask: 'In your photo story, slide 3 describes the weather as the scene. Which sentence fits?',
    replies: ['Вдруг пошёл дождь', 'Шёл дождь', 'Дождь пошёл вчера', 'Потом дождь пришёл'],
    right: 1,
    why: 'A scene uses a doing verb: Шёл дождь, it was raining. Вдруг пошёл дождь is an event, it began to rain.',
  },
  {
    ask: 'Your draft says «Мы читали книгу за час». What should you change?',
    replies: [
      'Нужно прочитали вместо читали',
      'Нужно книга вместо книгу',
      'Нужно за час вместо за часа',
      'Ничего не нужно менять',
    ],
    right: 0,
    why: 'За час, in an hour, wants the done verb: прочитали. Doing verbs do not go with a time the job finished within.',
  },
];
