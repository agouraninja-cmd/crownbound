// RUSS 202 — Opinions & Plans in Russian. Professor Arkady Skvortsov, the Samovar Room,
// the Birchwood Pavilion (Manytongues, the Language Campus). The room speaks ru-RU.
// The sixth Russian class, after RUSS 201 (the past, aspect, motion, telling in order).
// Lesson 1 is the future, two ways: буду + the infinitive for a doing verb, the done verb's
// own endings (прочитаю, напишу, куплю, пойду, приду) for a finished one; быть in the future;
// words for when. Lesson 2 is the dative of persons (мне, тебе, ему, ей, нам, вам, им; Маше,
// брату): мне нравится / нравятся, мне надо / нужно, мне нужен / нужна / нужно / нужны,
// мне холодно, and было / будет for the past and future. Lesson 3 is opinions (Я думаю, что;
// по-моему; мне кажется), the sequence of tenses (Я думал, что ты дома), agreeing and
// disagreeing, and reasons. Lesson 4 is comparing (-ее, лучше, хуже, дешевле, чем), самый,
// больше всего, and если with the future after it.
// The stations: the demonstration table (0), the samovar table with Lyudmila Petrovna (1), the
// train compartment with Kostya (2). The cases (the six at a glance) are RUSS 301’s; here only the
// dative of persons is met, as a pattern.
//
// “say” lines are plain letters, the stressed syllable in capitals. Where a learner
// cannot type Cyrillic, translate steps also take romanization.

const PAUSE = 'Вопросы? Any questions so far? Ask me anything: hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'russ202-1',
    title: 'The future, two ways: буду читать and прочитаю',
    minutes: 14,
    goals: [
      'Make the doing future with буду, будешь, будет and an infinitive',
      'Make the done future from a done verb: прочитаю, напишу, куплю',
      'Choose between them, and say when with завтра, через час, в субботу',
    ],
    steps: [
      {
        say: 'Здравствуйте! Last class you chose читал or прочитал. Today the same choice looks forward, and Russian gives you two futures.',
        board: {
          title: 'RUSS 202 · Lesson 1: The Future',
          lines: [
            'Doing: буду читать (I will be reading)',
            'Done: прочитаю (I will read it through)',
            'The same pairs as in RUSS 201',
            'Never буду + a done verb',
          ],
        },
      },
      {
        say: 'For a doing verb, take the future of быть and add the infinitive: Я буду читать. That is “I will be reading,” and it mirrors English.',
        board: {
          title: 'Быть in the future',
          lines: [
            'я буду   ты будешь   он, она будет',
            'мы будем   вы будете   они будут',
            'Я буду читать.   Мы будем работать.',
            'Что ты будешь делать завтра?',
          ],
        },
      },
      { phrase: { text: 'Завтра я буду работать.', say: 'ZAHF-trah ya BOO-doo rah-BOH-taht', means: 'Tomorrow I will be working.' } },
      { phrase: { text: 'Мы будем работать вместе.', say: 'my BOO-dyem rah-BOH-taht VMYES-tyeh', means: 'We will work together.' } },
      { phrase: { text: 'Что ты будешь делать?', say: 'shtoh ty BOO-dyesh DYEH-laht', means: 'What will you be doing?' } },
      {
        say: 'A done verb has no буду. It already carries the endings of the present, but they point to the future: прочитать gives прочитаю, прочитаешь.',
        board: {
          title: 'Done verbs: the future',
          lines: [
            'прочитать → я прочитаю, ты прочитаешь',
            'он прочитает, мы прочитаем',
            'вы прочитаете, они прочитают',
            'The endings of читаю, читаешь … with про-',
          ],
        },
      },
      { say: 'Быть has a present, too, but Russian leaves it out: Я дома. Only the past and the future bring it back, as you saw with был and now with буду.' },
      { say: 'The meaning follows the pair. Завтра я буду читать: I will spend time reading. Завтра я прочитаю книгу: I will read it through and finish.' },
      {
        check: {
          ask: 'By tonight the letter will be written and sent. Which sentence says that?',
          replies: ['Я буду писать письмо', 'Я напишу письмо', 'Я написал письмо'],
          right: 1,
          why: 'A finished result in the future needs the done verb: напишу. Буду писать only says I will be at it. Написал is the past.',
        },
      },
      {
        say: 'Some done verbs twist in the stem: купить, позвонить, выпить, написать. Сделать is regular. Learn these five as they are.',
        board: {
          title: 'Done futures to know',
          lines: [
            'купить → куплю, купишь … купят',
            'позвонить → позвоню, позвонишь … позвонят',
            'выпить → выпью, выпьешь … выпьют',
            'сделать → сделаю … сделают',
            'написать → напишу, напишешь … напишут',
          ],
        },
      },
      { say: 'Say the twisted ones aloud until they feel natural. Куплю, позвоню, напишу: in each, the stress lands on the very last syllable.' },
      { speak: { text: 'Я позвоню завтра.', say: 'ya pahz-vah-NYOO ZAHF-trah', means: 'I will call tomorrow.' } },
      {
        say: 'The verbs of motion have their done futures too. Пойти gives пойду, прийти gives приду, поехать gives поеду, приехать gives приеду.',
        board: {
          title: 'Going, in the future',
          lines: [
            'пойти → я пойду, ты пойдёшь, они пойдут',
            'прийти → я приду, ты придёшь, они придут',
            'поехать → я поеду, ты поедешь',
            'приехать → я приеду, ты приедешь',
          ],
        },
      },
      { phrase: { text: 'Я напишу письмо завтра.', say: 'ya nah-pee-SHOO pees-MOH ZAHF-trah', means: 'I will write the letter tomorrow.' } },
      { phrase: { text: 'Завтра я пойду в кино.', say: 'ZAHF-trah ya pahy-DOO f kee-NOH', means: 'Tomorrow I will go to the cinema.' } },
      {
        say: 'Words for when: завтра, tomorrow; послезавтра, the day after; сегодня вечером, this evening; через час, in an hour; в субботу, Saturday; скоро, soon.',
        board: {
          title: 'When?',
          lines: [
            'завтра — tomorrow   послезавтра — day after',
            'сегодня вечером — this evening',
            'через час — in an hour   через неделю — in a week',
            'в субботу — on Saturday   скоро — soon',
          ],
        },
      },
      { say: 'A useful pair for plans: Я приду, I will come on foot, and Я приеду, I will come by vehicle. Same prefix idea as пришёл and приехал last class.' },
      { speak: { text: 'Через час я приеду.', say: 'CHEH-rees chahs ya pree-YEH-doo', means: 'I will arrive in an hour.' } },
      { say: 'Быть is its own future: Завтра я буду дома. Завтра будет дождь means tomorrow there will be rain. Past or future, быть is never skipped.' },
      { speak: { text: 'Завтра будет дождь.', say: 'ZAHF-trah BOO-dyet dohsht', means: 'Tomorrow it will rain.' } },
      {
        check: {
          ask: 'Which one is NOT correct Russian?',
          replies: ['Я буду читать', 'Я прочитаю', 'Мы будем работать', 'Я буду прочитаю'],
          right: 3,
          why: 'Буду goes only with an infinitive of a doing verb. A done verb makes its future alone: прочитаю, not буду прочитаю.',
        },
      },
      {
        lab: {
          title: 'Kostya’s plans for Moscow',
          at: 2,
          intro: 'Come to the train compartment. Kostya has a ticket in one hand and a long list of plans in the other. Help him say them.',
          steps: [
            { do: 'Sit across from Kostya', see: 'The train hums along. Kostya taps his ticket: “Что вы будете делать в Москве?” What will you do in Moscow?' },
            {
              do: 'You will read all day',
              ask: 'You will spend the whole day reading. «Завтра я весь день ___.»',
              replies: ['буду читать', 'прочитаю', 'прочитал'],
              right: 0,
              why: 'Весь день, all day, is a stretch of time, so the doing future: буду читать.',
            },
            {
              do: 'You will make one phone call',
              ask: 'One call tonight, and that will be that. «Сегодня вечером я ___.»',
              replies: ['буду звонить', 'позвоню', 'позвонил'],
              right: 1,
              why: 'One finished action: позвоню, the done future of звонить.',
            },
            {
              do: 'You arrive in an hour',
              ask: 'You will arrive in an hour. «Я приеду ___ час.»',
              replies: ['за', 'через', 'в'],
              right: 1,
              why: 'An hour from now is через час. За час says how long something takes, not when it happens.',
            },
            {
              do: 'You will be home on Saturday',
              ask: '«В субботу я ___ дома.»',
              replies: ['был', 'буду', 'была'],
              right: 1,
              why: 'Быть in the future: я буду. Был and была are the past.',
            },
          ],
          record: 'Write four sentences about tomorrow: two with буду and an infinitive, two with a done verb.',
          after: 'Plans are verbs with a clock on them. You have both futures now.',
        },
      },
      { translate: { ask: 'Write in Russian: Tomorrow I will be working.', accept: ['Завтра я буду работать', 'Я буду работать завтра', 'Завтра буду работать', 'zavtra ya budu rabotat', 'ya budu rabotat zavtra', 'zavtra budu rabotat', 'ya zavtra budu rabotat', 'Я завтра буду работать'], hint: 'Завтра + я + буду + the infinitive.' } },
      { translate: { ask: 'Write in Russian: I will call tomorrow.', accept: ['Завтра я позвоню', 'Я позвоню завтра', 'Завтра позвоню', 'Позвоню завтра', 'zavtra ya pozvonyu', 'ya pozvonyu zavtra', 'zavtra pozvonyu', 'pozvonyu zavtra', 'ya zavtra pozvonyu', 'Я завтра позвоню'], hint: 'A done future: no буду.' } },
      {
        listen: {
          text: 'Завтра будет дождь.',
          ask: 'What does she say?',
          replies: ['Tomorrow it will rain', 'Yesterday it rained', 'Tomorrow I will stay home'],
          right: 0,
          why: 'ZAHF-trah BOO-dyet dohsht: завтра, tomorrow, and будет дождь, there will be rain.',
        },
      },
      {
        explain: {
          ask: 'Explain the two ways to make the future in Russian, and when you use each.',
          look: ['буду', 'infinitive', 'done', 'finished'],
          model: 'For a doing verb the future is буду, будешь … and the infinitive: буду читать. A done verb makes its future alone, with present endings: прочитаю. The first means I will be at it; the second means I will finish it.',
        },
      },
      { pause: PAUSE },
      { say: 'Next lesson: what you like and what you need, in a pattern where Russian puts you in the “to me” seat.' },
    ],
    recap: [
      'Doing future: быть plus an infinitive, Я буду читать. Быть: буду, будешь, будет, будем, будете, будут.',
      'Done future: the done verb with present endings, Я прочитаю. Never буду and a done verb.',
      'Learn the twists: куплю, позвоню, выпью, напишу; and пойду, приду, поеду, приеду.',
      'When: завтра, послезавтра, через час, в субботу, скоро. Завтра будет дождь: tomorrow it will rain.',
    ],
    words: [
      { term: 'буду, будешь, будет', means: 'will be (I, you, he)', say: 'BOO-doo, BOO-dyesh, BOO-dyet' },
      { term: 'будем, будете, будут', means: 'will be (we, you, they)', say: 'BOO-dyem, BOO-dyet-yeh, BOO-doot' },
      { term: 'завтра', means: 'tomorrow', say: 'ZAHF-trah' },
      { term: 'послезавтра', means: 'the day after tomorrow', say: 'pohs-lee-ZAHF-trah' },
      { term: 'через час', means: 'in an hour', say: 'CHEH-rees chahs' },
      { term: 'скоро', means: 'soon', say: 'SKOH-rah' },
      { term: 'дождь', means: 'rain', say: 'dohsht' },
      { term: 'прочитаю', means: 'I will read (finish)', say: 'prah-chee-TAH-yoo' },
      { term: 'напишу', means: 'I will write (finish)', say: 'nah-pee-SHOO' },
      { term: 'куплю', means: 'I will buy', say: 'koop-LYOO' },
      { term: 'позвоню', means: 'I will call', say: 'pahz-vah-NYOO' },
      { term: 'пойду, приду', means: 'I will go, I will come', say: 'pahy-DOO, pree-DOO' },
    ],
    homework: {
      deed: 'Write tomorrow’s plan in six sentences, two futures',
      how: 'Write six sentences about tomorrow: three with буду and an infinitive (what you will be doing) and three with a done verb (what you will get finished). Check each verb’s form in Wiktionary, then say the plan aloud.',
      link: 'https://en.wiktionary.org',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'russ202-2',
    title: 'Likes and needs with мне: мне нравится, мне надо',
    minutes: 14,
    goals: [
      'Say what you like with Мне нравится and Мне нравятся',
      'Say what you have to do or need with Мне надо, нужно, нужен',
      'Use мне, тебе, ему, ей, нам, вам, им, and names like Маше and брату',
    ],
    steps: [
      {
        say: 'English says “I like tea.” Russian puts you in the “to me” seat: Мне нравится чай. Tea is pleasing to me. Today you meet that pattern.',
        board: {
          title: 'RUSS 202 · Lesson 2: To Me',
          lines: [
            'Мне нравится чай. — I like tea.',
            'Мне надо идти. — I have to go.',
            'Russian says “to me”: the dative case',
            'мне, тебе, ему, ей, нам, вам, им',
          ],
        },
      },
      {
        say: 'The person who likes or needs is in a form called the dative, the “to or for” case. For pronouns, the forms are short and worth memorizing.',
        board: {
          title: 'To me, to you …',
          lines: [
            'я → мне        мы → нам',
            'ты → тебе      вы → вам',
            'он → ему       она → ей',
            'они → им',
          ],
        },
      },
      { phrase: { text: 'Мне нравится чай.', say: 'mnyeh NRAH-veet-sya chai', means: 'I like tea.' } },
      {
        say: 'The verb agrees with the thing you like. One thing: нравится. Several things: нравятся. And if you like an action, use нравится and an infinitive.',
        board: {
          title: 'нравится or нравятся?',
          lines: [
            'Мне нравится чай. (one thing)',
            'Мне нравятся пирожки. (several)',
            'Мне нравится читать. (an action)',
            'Тебе нравится Москва?',
          ],
        },
      },
      { say: 'Пирожки are small baked pies, like those on Lyudmila Petrovna’s table. The thing you like is the subject, so it gives the verb its ending.' },
      { speak: { text: 'Тебе нравится Москва?', say: 'tee-BYEH NRAH-veet-sya mahsk-VAH', means: 'Do you like Moscow?' } },
      {
        say: 'Names and nouns can take the seat, too. Feminine -а or -я becomes -е, and masculine words add -у. So Маше нравится чай, and брату нравятся книги.',
        board: {
          title: 'Names in the dative',
          lines: [
            'Маша → Маше   мама → маме',
            'Катя → Кате   сестра → сестре',
            'брат → брату   Борис → Борису',
            'Маме нравится чай. Брату нравятся книги.',
          ],
        },
      },
      {
        check: {
          ask: 'Your sister likes tea. «___ нравится чай.»',
          replies: ['Сестра', 'Сестре', 'Сестру'],
          right: 1,
          why: 'The person who likes it takes the dative: сестре. Сестра is the plain form, and сестру is the accusative.',
        },
      },
      {
        say: 'Now needs. Мне надо and an infinitive means I have to. Нужно means nearly the same. Тебе надо отдохнуть: you need to rest.',
        board: {
          title: 'I have to …',
          lines: [
            'Мне надо идти. — I have to go.',
            'Тебе нужно отдохнуть. — You need to rest.',
            'Ей надо работать. — She has to work.',
            'Нам надо купить хлеб. — We need to buy bread.',
          ],
        },
      },
      { say: 'Notice the person is never the subject in these sentences, and the verb does not change with я, ты or он. Only the little word for the person changes.' },
      { phrase: { text: 'Ей надо работать.', say: 'yay NAH-dah rah-BOH-taht', means: 'She has to work.' } },
      { phrase: { text: 'Мне надо идти.', say: 'mnyeh NAH-dah eet-TEE', means: 'I have to go.' } },
      {
        say: 'To need a thing, use нужен, нужна, нужно or нужны, matching the thing. It is the “needed” word. The person still takes the dative.',
        board: {
          title: 'Needing a thing',
          lines: [
            'Мне нужен телефон. (masculine)',
            'Мне нужна вода. (feminine)',
            'Мне нужно время. (neuter)',
            'Мне нужны деньги. (plural)',
          ],
        },
      },
      { phrase: { text: 'Нам нужны деньги.', say: 'nahm noozh-NY DYEN-gee', means: 'We need money.' } },
      { speak: { text: 'Мне нужна вода.', say: 'mnyeh noozh-NAH vah-DAH', means: 'I need water.' } },
      {
        check: {
          ask: 'I need a pen. Ручка, a pen, is feminine. «Мне ___ ручка.»',
          replies: ['нужен', 'нужно', 'нужна'],
          right: 2,
          why: 'Ручка is feminine, so the needed word is нужна. Нужен is for masculine things and нужно for neuter ones.',
        },
      },
      {
        say: 'The same seat serves feelings. Мне холодно: I am cold. Мне жарко: I am hot. Мне скучно: I am bored. Мне интересно: it interests me.',
      },
      { say: 'These are handy in a Russian home. If you are chilly, you can honestly say Мне холодно, and your host will find you a blanket or more tea.' },
      { say: 'For the past, add было: Мне было холодно, I was cold. Мне надо было идти, I had to go. For the future, add будет: Мне будет скучно.' },
      { speak: { text: 'Мне было холодно.', say: 'mnyeh BY-lah KHOH-lahd-nah', means: 'I was cold.' } },
      {
        lab: {
          title: 'Tea at the samovar',
          at: 1,
          intro: 'Come over to the samovar table. Lyudmila Petrovna has a full tray, and she wants to know what you like and what you need.',
          steps: [
            { do: 'Take the glass she offers', see: 'She pours a little strong tea and thins it with hot water from the samovar’s tap. “Вам нравится чай?” she asks. Do you like the tea?' },
            {
              do: 'Tell her you like it',
              ask: 'How do you say it?',
              replies: ['Я нравится чай', 'Мне нравится чай', 'Мне нравятся чай'],
              right: 1,
              why: 'The person takes мне, and the thing is the subject: Мне нравится чай. One thing means нравится.',
            },
            {
              do: 'She holds out a plate of pies',
              ask: '«Вам ___ пирожки?»',
              replies: ['нравится', 'нравятся'],
              right: 1,
              why: 'Пирожки are plural, so нравятся.',
            },
            {
              do: 'Ask for a spoon',
              ask: 'Ложка, a spoon, is feminine. Which sentence is right?',
              replies: ['Мне нужен ложка', 'Мне нужно ложка', 'Мне нужна ложка'],
              right: 2,
              why: 'Ложка is feminine, so нужна. The person stays мне.',
            },
            {
              do: 'Listen to what she says about her grandson',
              ask: 'She says «Пете нравится варенье.» What does it say?',
              replies: ['Petya is making jam', 'Petya likes the jam', 'Petya has some jam'],
              right: 1,
              why: 'Пете is the person who likes it, in the dative. Варенье, jam, is the thing that pleases him.',
            },
          ],
          record: 'Write three things you like and three you need today, each with мне.',
          after: 'Lyudmila Petrovna wraps two pies in a napkin for you. Politeness in Russian is mostly generosity.',
        },
      },
      { translate: { ask: 'Write in Russian: I like tea.', accept: ['Мне нравится чай', 'mne nravitsya chay', 'mne nravitsya chai', 'mne nravitsa chay', 'mne nravitsia chay'], hint: 'Мне + нравится + the thing.' } },
      { translate: { ask: 'Write in Russian: I need water.', accept: ['Мне нужна вода', 'mne nuzhna voda'], hint: 'Мне + нужна, because вода is feminine.' } },
      {
        listen: {
          text: 'Мне надо идти домой.',
          ask: 'What does he say?',
          replies: ['I have to go home', 'I want to stay at home', 'I live at home'],
          right: 0,
          why: 'mnyeh NAH-dah eet-TEE dah-MOY: мне надо, I have to, and идти домой, to go home.',
        },
      },
      {
        note: {
          prompt: 'Write three things you like and three things you have to do this week, in Russian, using мне.',
          example: 'Мне нравится кофе. Мне надо работать.',
        },
      },
      { pause: PAUSE },
      { say: 'Next lesson: say what you think. The seat is the same, so мне кажется will feel familiar.' },
    ],
    recap: [
      'Russian says “to me”: Мне нравится чай. The person takes the dative (мне, тебе, ему, ей, нам, вам, им), and the thing is the subject.',
      'Нравится goes with one thing or an action, and нравятся with several: Мне нравятся пирожки.',
      'Мне надо or нужно and an infinitive: I have to. Мне нужен, нужна, нужно, нужны and a thing: I need it.',
      'The same seat shows feelings: Мне холодно. Past: было. Future: будет. Names in the dative: Маше, брату.',
    ],
    words: [
      { term: 'мне, тебе', means: 'to me, to you', say: 'mnyeh, tee-BYEH' },
      { term: 'ему, ей', means: 'to him, to her', say: 'ee-MOO, yay' },
      { term: 'нам, вам, им', means: 'to us, to you, to them', say: 'nahm, vahm, eem' },
      { term: 'нравится', means: 'pleases (one thing), I like', say: 'NRAH-veet-sya' },
      { term: 'нравятся', means: 'please (several things)', say: 'NRAH-vyaht-sya' },
      { term: 'надо', means: 'have to, must', say: 'NAH-dah' },
      { term: 'нужно', means: 'need to, necessary', say: 'NOOZH-nah' },
      { term: 'нужен, нужна', means: 'needed (m, f)', say: 'NOO-zhen, noozh-NAH' },
      { term: 'нужны', means: 'needed (plural)', say: 'noozh-NY' },
      { term: 'холодно', means: 'cold, it is cold', say: 'KHOH-lahd-nah' },
      { term: 'жарко', means: 'hot, it is hot', say: 'ZHAHR-kah' },
      { term: 'скучно', means: 'boring, bored', say: 'SKOOSH-nah' },
      { term: 'интересно', means: 'interesting', say: 'een-tee-RYEHS-nah' },
    ],
    homework: {
      deed: 'Interview someone and write what they like and need',
      how: 'Ask a friend or a family member (in English is fine) three things they like and three things they need or have to do. Write each as a Russian sentence with the right dative: Брату нравится кофе, Маме надо работать. Check forms in Wiktionary and read all six aloud.',
      link: 'https://en.wiktionary.org',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'russ202-3',
    title: 'I think that …: Я думаю, что; по-моему; мне кажется',
    minutes: 14,
    goals: [
      'Give an opinion with Я думаю, что …, по-моему and мне кажется',
      'Agree and disagree politely: Я согласен, Ты прав, Конечно',
      'Give a reason with потому что, and ask Как ты думаешь?',
    ],
    steps: [
      {
        say: 'Russians love a good discussion. Today you get the phrases that let you step into one and say what you think.',
        board: {
          title: 'RUSS 202 · Lesson 3: Opinions',
          lines: [
            'Я думаю, что … — I think that …',
            'По-моему, … — In my opinion, …',
            'Мне кажется, что … — It seems to me that …',
            'А ты как думаешь? — And what do you think?',
          ],
        },
      },
      {
        say: 'Start with Я думаю, что, and then any normal sentence. A comma always goes before что. The sentence after it stands just as it would alone.',
        board: {
          title: 'Я думаю, что …',
          lines: [
            'Я думаю, что Москва красивая.',
            'Я думаю, что он дома.',
            'Как ты думаешь? — What do you think?',
            'A comma before что, always',
          ],
        },
      },
      { phrase: { text: 'Я думаю, что это интересно.', say: 'ya DOO-mah-yoo, shtoh EH-tah een-tee-RYEHS-nah', means: 'I think that it is interesting.' } },
      { say: 'The word что here means that, not what. It joins two sentences, like the English “that,” which English often drops and Russian never does.' },
      { say: 'Here is a surprise for English speakers. After a past verb of thinking, Russian does not shift the tense. It keeps what the thought was.' },
      {
        say: 'Я думал, что он дома: I thought he was at home, literally “he is at home.” Я думала, что ты придёшь: I thought you would come.',
        board: {
          title: 'No shift of tense',
          lines: [
            'Я думаю, что он дома.',
            'Я думал, что он дома. — I thought he was home.',
            'Я думала, что ты придёшь. — I thought you’d come.',
            'The thought stays as you had it.',
          ],
        },
      },
      { phrase: { text: 'Я думала, что ты придёшь.', say: 'ya DOO-mah-lah, shtoh ty pree-DYOSH', means: 'I thought you would come. (a woman speaking)' } },
      { speak: { text: 'Я думал, что ты дома.', say: 'ya DOO-mahl, shtoh ty DOH-mah', means: 'I thought you were at home.' } },
      {
        say: 'A shorter opener is по-моему, in my opinion. No что is needed, just a comma after it. You can also say по-твоему, in your opinion.',
        board: {
          title: 'Short openers',
          lines: [
            'По-моему, это правда. — I think it’s true.',
            'По-твоему? — In your opinion?',
            'Мне кажется, что он прав. — It seems he’s right.',
            'Мне кажется, он устал. — He seems tired.',
          ],
        },
      },
      { say: 'Мне кажется is the “to me” seat from last lesson: to me, it seems. It is softer than я думаю. Use it when you are not quite sure.' },
      { say: 'Small words keep a talk going: Может быть, maybe. Правда? Really? Конечно, of course. Use them between opinions, as you would in English.' },
      { say: 'Kostya’s line from the train was По-моему, в поезде чай вкуснее. You will say the end of it, вкуснее, in the last lesson of this class.' },
      { phrase: { text: 'Мне кажется, он устал.', say: 'mnyeh kah-ZHEH-tsya, ohn oo-STAHL', means: 'It seems to me he is tired.' } },
      {
        check: {
          ask: 'You are not sure, and want to sound modest. Which opener fits?',
          replies: ['Я знаю, что … (I know that)', 'Конечно, … (of course)', 'Мне кажется, что … (it seems to me)'],
          right: 2,
          why: 'Мне кажется is a soft, careful opener. Я знаю and конечно sound certain.',
        },
      },
      {
        check: {
          ask: 'Which sentence is right? You are telling Anna that you thought she was at home at that moment.',
          replies: ['Я думал, что ты была дома', 'Я думал, что ты дома', 'Я думаю, что ты была дома'],
          right: 1,
          why: 'After a past think, Russian keeps the thought as it was: ты дома. Ты была дома would mean you thought she had been home earlier.',
        },
      },
      {
        say: 'To agree or disagree you need a few small words. Согласен and согласна have a gender. Прав and права do too.',
        board: {
          title: 'Agreeing and disagreeing',
          lines: [
            'Я согласен / согласна — I agree (m / f)',
            'Я не согласен / согласна — I disagree',
            'Ты прав / Ты права — You are right (m / f)',
            'Конечно! Правда? Может быть.',
          ],
        },
      },
      { phrase: { text: 'Я с тобой согласна.', say: 'ya s tah-BOY sahg-LAHS-nah', means: 'I agree with you. (a woman speaking)' } },
      { phrase: { text: 'Ты прав.', say: 'ty prahf', means: 'You are right. (to a man)' } },
      { speak: { text: 'Я не согласен.', say: 'ya nyeh sahg-LAH-sen', means: 'I disagree. (a man speaking)' } },
      {
        say: 'An opinion wants a reason, and потому что from RUSS 201 supplies it. A friendly question to draw one out: Почему ты так думаешь? Why do you think so?',
        board: {
          title: 'Opinion and reason',
          lines: [
            'Мне нравится зима, потому что красиво.',
            'Я не согласен, потому что это дорого.',
            'Почему ты так думаешь? — Why do you think so?',
            'Потому что … — Because …',
          ],
        },
      },
      { speak: { text: 'Мне нравится зима, потому что красиво.', say: 'mnyeh NRAH-veet-sya zee-MAH, pah-tah-MOO shtoh krah-SEE-vah', means: 'I like winter because it is beautiful.' } },
      {
        lab: {
          title: 'A debate over tea',
          at: 2,
          intro: 'Come to the train compartment. Kostya wants an argument about tea. A friendly one, of course.',
          steps: [
            { do: 'Take the glass from Kostya', see: 'He lifts it in its metal holder: «По-моему, в поезде чай вкуснее. А вы как думаете?» (I think tea tastes better on a train. And you?)' },
            {
              do: 'Anna, who is also in the compartment, agrees',
              ask: 'What does Anna say?',
              replies: ['Я согласен', 'Я согласна', 'Мне согласна'],
              right: 1,
              why: 'A woman says согласна. Согласен is a man’s form.',
            },
            {
              do: 'Kostya asks why',
              ask: 'He says «Почему?» Which way of beginning gives a reason?',
              replies: ['Потому что здесь красиво', 'Поэтому здесь красиво', 'Когда здесь красиво'],
              right: 0,
              why: 'Потому что introduces a reason, because. Поэтому would introduce a result.',
            },
            {
              do: 'Kostya recalls what he thought earlier',
              ask: 'He says «Я думал, что ты едешь в Москву.» What does he mean?',
              replies: ['He thought you were going to Moscow', 'He thinks you are going to Moscow', 'He wants to go to Moscow'],
              right: 0,
              why: 'Russian does not shift the tense: думал is the past, and едешь stays as he thought it: you are going.',
            },
            {
              do: 'Kostya says you are right',
              ask: 'Kostya is talking to a man, Boris. What does Kostya say?',
              replies: ['Ты права', 'Ты прав', 'Ты согласна'],
              right: 1,
              why: 'To a man: ты прав. To a woman it would be ты права.',
            },
          ],
          record: 'Write one opinion about trains, tea or travel, with a reason: Я думаю, что … потому что …',
          after: 'Kostya clinks your glass. A good talk, he says, is the best part of any trip.',
        },
      },
      { translate: { ask: 'Write in Russian: I think that it is interesting.', accept: ['Я думаю, что это интересно', 'Я думаю что это интересно', 'Думаю, что это интересно', 'ya dumayu chto eto interesno', 'dumayu chto eto interesno'], hint: 'Я думаю, then что and это интересно.' } },
      { translate: { ask: 'Write in Russian: I do not agree.', accept: ['Я не согласен', 'Я не согласна', 'Не согласен', 'Не согласна', 'ya ne soglasen', 'ya ne soglasna', 'ne soglasen', 'ne soglasna'], hint: 'Я не + согласен or согласна.' } },
      {
        listen: {
          text: 'По-моему, это правда.',
          ask: 'What does she say?',
          replies: ['In my opinion, it is true', 'I think it is expensive', 'It seems to me it is late'],
          right: 0,
          why: 'pah-MOH-yeh-moo, EH-tah PRAHV-dah: по-моему, in my opinion, and это правда, it is true.',
        },
      },
      {
        explain: {
          ask: 'Explain how you give an opinion in Russian, and how to make it softer or stronger.',
          look: ['думаю', 'по-моему', 'кажется', 'потому что'],
          model: 'Я думаю, что and по-моему give an opinion plainly. Мне кажется is softer, for when I am not sure. I support it with потому что and a reason.',
        },
      },
      { pause: PAUSE },
      { say: 'Next, the opinions you will use most: this is better, that is cheaper, the best of all, and what happens if.' },
    ],
    recap: [
      'Я думаю, что … needs a comma before что. По-моему, … is a short opener with no что.',
      'Мне кажется is softer: it seems to me. The “to me” seat again.',
      'Russian does not shift tense after a past think: Я думал, что он дома.',
      'Agree with согласен / согласна and прав / права, add потому что for a reason, and ask А ты как думаешь?',
    ],
    words: [
      { term: 'думать', means: 'to think', say: 'DOO-maht' },
      { term: 'я думаю, что', means: 'I think that', say: 'ya DOO-mah-yoo shtoh' },
      { term: 'по-моему', means: 'in my opinion', say: 'pah-MOH-yeh-moo' },
      { term: 'мне кажется', means: 'it seems to me', say: 'mnyeh kah-ZHEH-tsya' },
      { term: 'согласен, согласна', means: 'agree (m, f)', say: 'sahg-LAH-sen, sahg-LAHS-nah' },
      { term: 'прав, права', means: 'right (m, f)', say: 'prahf, prah-VAH' },
      { term: 'правда', means: 'truth, really?', say: 'PRAHV-dah' },
      { term: 'конечно', means: 'of course', say: 'kah-NYESH-nah' },
      { term: 'может быть', means: 'maybe', say: 'MOH-zhet byt' },
      { term: 'как ты думаешь?', means: 'what do you think?', say: 'kahk ty DOO-mah-yesh' },
      { term: 'почему', means: 'why', say: 'pah-chee-MOO' },
      { term: 'потому что', means: 'because', say: 'pah-tah-MOO shtoh' },
    ],
    homework: {
      deed: 'Write six opinions with reasons, and say them aloud',
      how: 'Write six opinions on everyday topics (food, weather, a film, a place), each with a reason: three starting Я думаю, что and three starting По-моему. Add потому что. Say each aloud, and ask a friend or classmate Как ты думаешь?',
      link: 'https://en.wiktionary.org',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'russ202-4',
    title: 'Better and best: лучше, дешевле, чем; самый; если',
    minutes: 14,
    goals: [
      'Compare things with -ее, лучше, хуже, дешевле and чем',
      'Name the best or the biggest with самый, самая, самое, самые',
      'Say what depends on what with если, using the future after it',
    ],
    steps: [
      {
        say: 'Last lesson of the class. You can say what you think. Now you can say what is better, what is best, and what happens if.',
        board: {
          title: 'RUSS 202 · Lesson 4: Better and Best',
          lines: [
            'Чай вкуснее, чем кофе. — tastier than',
            'самый вкусный чай — the tastiest tea',
            'Если будет дождь, я останусь дома.',
            'лучше, хуже, дешевле, дороже',
          ],
        },
      },
      {
        say: 'To compare, most adjectives take a short form in -ее that never changes. Вкусный becomes вкуснее, интересный becomes интереснее.',
        board: {
          title: 'Comparing: -ее',
          lines: [
            'вкусный → вкуснее   интересный → интереснее',
            'красивый → красивее   быстрый → быстрее',
            'It never changes: no gender, no plural',
            'Чай вкуснее, чем кофе. (чем = than)',
          ],
        },
      },
      { say: 'Больше and меньше are the comparatives of большой and маленький, and also mean more and less: Мне нужно больше времени. I need more time.' },
      { say: 'Than is чем, with a comma before it. Чай вкуснее, чем кофе. Москва больше, чем Тверь. What comes after чем is just the plain form.' },
      { phrase: { text: 'Чай вкуснее, чем кофе.', say: 'chai vkoos-NYEH-yeh, chem KOH-feh', means: 'Tea is tastier than coffee.' } },
      {
        say: 'A few comparatives are irregular, and you simply memorize them. The most useful is лучше, better, and its partner хуже, worse.',
        board: {
          title: 'Irregular ones',
          lines: [
            'хороший → лучше   плохой → хуже',
            'большой → больше   маленький → меньше',
            'дорогой → дороже   дешёвый → дешевле',
            'старый → старше   молодой → моложе',
          ],
        },
      },
      { say: 'Say the comparative, then the чем. The comma is a small pause in speech too: Чай вкуснее… чем кофе. It helps your listener follow.' },
      { phrase: { text: 'Это дешевле, чем там.', say: 'EH-tah dee-SHEV-lyeh, chem tahm', means: 'This is cheaper than there.' } },
      { speak: { text: 'Лучше поздно, чем никогда.', say: 'LOOCH-sheh POHZ-nah, chem nee-kahg-DAH', means: 'Better late than never.' } },
      { say: 'Лучше also means “it is better to”: Лучше пойти домой. And Мне лучше means I feel better: the “to me” seat from Lesson 2.' },
      {
        check: {
          ask: 'Tea costs 100 rubles and coffee costs 200. «Чай ___, чем кофе.»',
          replies: ['дороже', 'дешевле', 'вкуснее'],
          right: 1,
          why: 'Tea costs less, so дешевле. Дороже would be more expensive, and вкуснее is about taste, not price.',
        },
      },
      {
        say: 'For the best, use самый and an adjective. Самый changes like the adjective: самый, самая, самое, самые.',
        board: {
          title: 'самый + adjective',
          lines: [
            'самый вкусный чай (masculine)',
            'самая красивая улица (feminine)',
            'самое большое окно (neuter)',
            'самые интересные книги (plural)',
          ],
        },
      },
      { phrase: { text: 'Это самая красивая улица.', say: 'EH-tah SAH-mah-yah krah-SEE-vah-yah OO-lee-tsah', means: 'This is the most beautiful street.' } },
      { speak: { text: 'Москва — самый большой город России.', say: 'mahsk-VAH SAH-my bahl-SHOY GOH-raht rah-SEE-ee', means: 'Moscow is the biggest city in Russia.' } },
      { say: 'Both words agree with the noun: самая красивая улица, самые интересные книги. Never pair самый with a feminine noun.' },
      { say: 'And “most of all”? Больше всего: Больше всего я люблю чай. Best of all is лучше всего. Little phrases like these make you sound natural.' },
      { speak: { text: 'Больше всего я люблю чай.', say: 'BOHL-sheh vsee-VOH ya lyoo-BLYOO chai', means: 'Most of all I love tea.' } },
      {
        check: {
          ask: 'Which one means “the most interesting book”?',
          replies: ['самая интересная книга', 'самый интересная книга', 'самое интересная книга'],
          right: 0,
          why: 'Книга is feminine, so both words are feminine: самая интересная. Самый and самое are masculine and neuter.',
        },
      },
      {
        say: 'Now if. Russian uses the future after если, even where English uses the present. “If it rains tomorrow” is “if there will be rain tomorrow.”',
        board: {
          title: 'Если + the future',
          lines: [
            'Если будет дождь, я останусь дома.',
            'Если ты придёшь, я буду рад. (m) / рада (f)',
            'Если можно. — If it is possible.',
            'A comma between the two halves',
          ],
        },
      },
      { phrase: { text: 'Если будет дождь, я останусь дома.', say: 'YEH-slee BOO-dyet dohsht, ya ah-STAH-noos DOH-mah', means: 'If it rains, I will stay at home.' } },
      {
        check: {
          ask: 'If it rains tomorrow, we stay home. «Если завтра ___ дождь, мы останемся дома.»',
          replies: ['буду', 'был', 'будет'],
          right: 2,
          why: 'Russian puts the future after если: будет дождь. Дождь is the subject, so будет, not буду. Был would be the past.',
        },
      },
      {
        lab: {
          title: 'Prices, flavors and “if” at the tea table',
          at: 1,
          intro: 'Come over to the samovar table. Lyudmila Petrovna has a price list on a card and some opinions, as always.',
          steps: [
            { do: 'Read the price card', see: 'The card says: чёрный чай, 150 рублей; зелёный чай, 250 рублей. “Чёрный чай,” says Lyudmila Petrovna, “всегда был дешёвый.” (Black tea has always been cheap.)' },
            {
              do: 'Compare the two teas',
              ask: '«Зелёный чай ___, чем чёрный.»',
              replies: ['дешевле', 'дороже'],
              right: 1,
              why: 'Green costs 250 and black costs 150, so green is more expensive: дороже.',
            },
            {
              do: 'Tell her what you like most',
              ask: '“Most of all I like tea.” «___ я люблю чай.»',
              replies: ['Больше всего', 'Самый', 'Лучше чем'],
              right: 0,
              why: 'Most of all is больше всего.',
            },
            {
              do: 'She invites you tomorrow',
              ask: '«Если вы ___ завтра, мы будем пить чай.»',
              replies: ['пришли', 'придёте', 'приходили'],
              right: 1,
              why: 'The future after если: придёте. Пришли and приходили are past forms.',
            },
            {
              do: 'Look at the biggest glass',
              ask: 'Стакан is masculine. «Это ___ большой стакан.»',
              replies: ['самый', 'самая', 'самое'],
              right: 0,
              why: 'Стакан is masculine, so самый.',
            },
            {
              do: 'Give her your opinion',
              ask: 'Choose the whole opinion that says tea is tastier than coffee.',
              replies: ['По-моему, чай вкусный, чем кофе', 'По-моему, чай самый кофе', 'По-моему, чай вкуснее, чем кофе'],
              right: 2,
              why: 'Вкуснее, чем кофе is tastier than coffee. Вкусный is not a comparative, and самый needs a noun.',
            },
          ],
          record: 'Write three comparisons about things in your own life, using -ее or лучше and чем.',
          after: 'Lyudmila Petrovna nods and tops up your glass. Opinions go best with tea.',
        },
      },
      { translate: { ask: 'Write in Russian: Tea is cheaper than coffee.', accept: ['Чай дешевле, чем кофе', 'Чай дешевле кофе', 'chay deshevle chem kofe', 'chay deshevle kofe', 'chai deshevle chem kofe', 'chai deshevle kofe'], hint: 'Чай + the comparative of дешёвый + чем + кофе.' } },
      { translate: { ask: 'Write in Russian: If it rains tomorrow, I will stay home.', accept: ['Если завтра будет дождь, я останусь дома', 'Если будет дождь, я останусь дома', 'Если завтра будет дождь, останусь дома', 'esli zavtra budet dozhd ya ostanus doma', 'esli budet dozhd ya ostanus doma', 'esli zavtra budet dozhd ostanus doma'], hint: 'Если, then the future будет, then я останусь дома.' } },
      {
        listen: {
          text: 'Это самая красивая улица в городе.',
          ask: 'What does he say?',
          replies: ['It is the most beautiful street in the city', 'It is a nicer street than the one in the city', 'The street is in the beautiful city'],
          right: 0,
          why: 'EH-tah SAH-mah-yah krah-SEE-vah-yah OO-lee-tsah v GOH-rah-dyeh: самая красивая, the most beautiful, and в городе, in the city.',
        },
      },
      {
        note: {
          prompt: 'Write three comparisons and one if-sentence about your own life, in Russian: …вкуснее, чем …; …дешевле …; Если …, я …',
          example: 'Если завтра будет тепло, я пойду в парк.',
        },
      },
      { pause: PAUSE },
      { say: 'You can now say what you will do, like, need and think, and what is best. That is real conversation. Next, you will read real Russian.' },
    ],
    recap: [
      'Compare with -ее (вкуснее, интереснее) or an irregular form (лучше, хуже, дешевле, дороже, больше, меньше), and чем for “than”, with a comma.',
      'Самый, самая, самое, самые and an adjective gives “the most”: самая красивая улица. Больше всего is “most of all”.',
      'Если takes the future: Если будет дождь, я останусь дома. A comma separates the halves.',
      'Лучше and the dative: Мне лучше, I feel better. Лучше and an infinitive: it is better to.',
    ],
    words: [
      { term: 'лучше', means: 'better', say: 'LOOCH-sheh' },
      { term: 'хуже', means: 'worse', say: 'KHOO-zheh' },
      { term: 'дешевле', means: 'cheaper', say: 'dee-SHEV-lyeh' },
      { term: 'дороже', means: 'more expensive', say: 'dah-ROH-zheh' },
      { term: 'больше, меньше', means: 'bigger, more; smaller, less', say: 'BOHL-sheh, MYEN-sheh' },
      { term: 'вкуснее', means: 'tastier', say: 'vkoos-NYEH-yeh' },
      { term: 'быстрее', means: 'faster', say: 'by-STRYEH-yeh' },
      { term: 'чем', means: 'than', say: 'chem' },
      { term: 'самый, самая', means: 'the most (m, f)', say: 'SAH-my, SAH-mah-yah' },
      { term: 'самое, самые', means: 'the most (n, plural)', say: 'SAH-mah-yeh, SAH-my-yeh' },
      { term: 'больше всего', means: 'most of all', say: 'BOHL-sheh vsee-VOH' },
      { term: 'если', means: 'if', say: 'YEH-slee' },
      { term: 'остаться', means: 'to stay (done verb)', say: 'ah-STAHT-sya' },
    ],
    homework: {
      deed: 'Compare three things and write three if-plans in Russian',
      how: 'Pick three pairs of things you know well (two cafés, two phone plans, two cities) and write a comparison for each with чем. Then write three plans with если and the future, such as Если будет тепло, я пойду в парк. Say them all aloud.',
      link: 'https://en.wiktionary.org',
    },
  },
];

export const EXAM = [
  {
    ask: 'Which sentence says you will read the whole book through tomorrow and finish it?',
    replies: ['Завтра я буду читать эту книгу', 'Завтра я прочитаю эту книгу', 'Завтра я буду прочитаю эту книгу', 'Завтра я читал эту книгу'],
    right: 1,
    why: 'A finished result in the future needs the done verb: прочитаю. Буду читать says I will be at it, and буду прочитаю is not Russian.',
  },
  {
    ask: 'Which completes this sentence? «Если завтра ___ дождь, я останусь дома.»',
    replies: ['был', 'буду', 'будет', 'будем'],
    right: 2,
    why: 'Russian puts the future after если, and дождь is the subject: будет. Был is the past, and буду and будем do not match дождь.',
  },
  {
    ask: 'I need a phone. Телефон is masculine. Which sentence is right?',
    replies: ['Мне нужна телефон', 'Мне нужно телефон', 'Мне нужны телефон', 'Мне нужен телефон'],
    right: 3,
    why: 'I in the dative is мне, and the needed word matches a masculine thing: нужен.',
  },
  {
    ask: 'Which sentence says “I like these books”?',
    replies: ['Мне нравится эти книги', 'Мне нравятся эти книги', 'Я нравятся эти книги', 'Мне нравятся эта книга'],
    right: 1,
    why: 'Мне for the person, and the verb agrees with the plural books: нравятся.',
  },
  {
    ask: 'How do you say “I have to go home”?',
    replies: ['Мне надо идти домой', 'Я надо идти домой', 'Меня надо идти домой', 'Мне надо иду домой'],
    right: 0,
    why: 'The person takes the dative, мне, then надо and an infinitive: идти.',
  },
  {
    ask: 'You are not sure, but it seems to you that he is tired. What is the best opening?',
    replies: ['Конечно, он устал', 'Я точно знаю, что он устал', 'Мне кажется, что он устал', 'Мне нужно, что он устал'],
    right: 2,
    why: 'Мне кажется is the soft opener for when you are not certain. Конечно and я точно знаю sound sure.',
  },
  {
    ask: 'What does «Я думал, что ты дома» mean?',
    replies: ['I think you were at home', 'I will think you are at home', 'I thought you went home', 'I thought you were at home'],
    right: 3,
    why: 'Russian does not shift the tense after думал: ты дома stays as you thought it, and in English it becomes “you were at home.”',
  },
  {
    ask: 'Kostya says something true, and Anna agrees, speaking to Boris. Which sentence is right for her to say to Boris?',
    replies: ['Ты права', 'Ты прав', 'Я согласен', 'Мне согласна'],
    right: 1,
    why: 'To a man, прав. Права is said to a woman, and я согласен is a man’s own form.',
  },
  {
    ask: 'Tea costs 100 rubles and coffee costs 250. «Чай ___, чем кофе.»',
    replies: ['дороже', 'хуже', 'дешевле', 'больше'],
    right: 2,
    why: 'Tea costs less, so дешевле. Чем introduces what it is compared with, with a comma before it.',
  },
  {
    ask: 'Which means “the biggest city”? Город is masculine.',
    replies: ['самый большой город', 'самая большой город', 'больше город', 'самое большой город'],
    right: 0,
    why: 'Самый and the adjective agree with a masculine noun: самый большой город. The other forms do not agree.',
  },
];
