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
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'russ202-5',
    title: 'Weekend plans: picking the right future',
    minutes: 14,
    goals: [
      'Choose буду + infinitive or the done future by what you mean',
      'Spot the clues that point to time spent or to a finished result',
      'Catch and fix the usual mistakes in your own plans',
    ],
    steps: [
      {
        say: 'Здравствуйте! Unit one gave you the two futures. This unit is practice, on busier material, until you are sure of them. We start with a weekend.',
        board: {
          title: 'RUSS 202 · Practice: Plans',
          lines: [
            'The same two futures, on harder plans',
            'One weekend, many verbs',
            'Three questions before you speak',
            'The mistakes to catch in your own plans',
          ],
        },
      },
      {
        say: 'Kostya has a long weekend list, and every verb needs the right future. Before you say a plan, ask one thing: time spent, or something finished?',
        board: {
          title: 'Three questions',
          lines: [
            '1. Am I describing time spent, or a result?',
            '2. Time spent: буду + infinitive',
            '3. A result: the done verb alone',
            'Never буду + a done verb',
          ],
        },
      },
      {
        say: 'Clues for time spent: весь день, all day; каждый день, every day; долго, for a long time. They all point to буду and an infinitive.',
      },
      {
        say: 'Clues for a result: к вечеру, by evening; за час, within an hour; наконец, finally; сразу, right away. They point to a done verb.',
        board: {
          title: 'Clues in the sentence',
          lines: [
            'Time spent: весь день, каждый день, долго',
            'A result: к вечеру, за час, наконец, сразу',
            'Всю субботу я буду читать.',
            'К вечеру я прочитаю книгу.',
          ],
        },
      },
      { say: 'Start with the time word and the right future follows: Завтра, К вечеру, Через неделю. It is a good habit to put the clue first.' },
      { phrase: { text: 'Всю субботу я буду читать.', say: 'VSYOO soo-BOH-too ya BOO-doo chee-TAHT', means: 'All Saturday I will be reading.' } },
      { phrase: { text: 'К вечеру я прочитаю книгу.', say: 'k VYEH-chee-roo ya prah-chee-TAH-yoo KNEE-goo', means: 'By evening I will have read the book.' } },
      {
        say: 'Kostya’s list, worked through. Reading all day is time spent: буду читать. A letter to finish is a result: напишу. One call is позвоню.',
        board: {
          title: 'Kostya’s weekend',
          lines: [
            'В субботу: буду читать весь день.',
            'Напишу письмо Маше.',
            'Позвоню брату вечером.',
            'В воскресенье: приеду домой.',
          ],
        },
      },
      { phrase: { text: 'Я сразу позвоню Маше.', say: 'ya SRAH-zoo pahz-vah-NYOO MAH-sheh', means: 'I will call Masha right away.' } },
      {
        check: {
          ask: 'Your room will be tidy by lunch. «К обеду я ___ комнату.»',
          replies: ['буду убирать', 'убираю', 'уберу'],
          right: 2,
          why: 'By lunch names a result, so the done verb: уберу. Буду убирать would only say you will be at it.',
        },
      },
      {
        say: 'Another plan word: Я собираюсь and an infinitive means I am planning to. When you mean to finish something, the infinitive is usually a done verb.',
      },
      { phrase: { text: 'Я собираюсь прочитать эту книгу.', say: 'ya sah-bee-RAH-yoos prah-chee-TAHT EH-too KNEE-goo', means: 'I am planning to read this book.' } },
      { say: 'A visit takes к and the “to” form: Я поеду к брату, I will go to my brother’s. К Маше, к брату, к маме. The same form you met in lesson two.' },
      {
        say: 'Three mistakes to catch. Putting буду before a done verb. Using a done verb for a long stretch. And приду when you mean arriving by vehicle.',
        board: {
          title: 'Catch these',
          lines: [
            '✗ Я буду напишу письмо.',
            '✓ Я напишу письмо.',
            '✗ Я приду в Москву на поезде.',
            '✓ Я приеду в Москву на поезде.',
          ],
        },
      },
      { say: 'To check your own plan, read each verb and ask: could I add “and then it is finished”? If yes, it needs the done verb. If not, use буду.' },
      { say: 'To ask a friend about plans: Что ты будешь делать в субботу? asks about the activity. Что ты сделаешь? asks what you will get done.' },
      { speak: { text: 'Завтра я позвоню Маше.', say: 'ZAHF-trah ya pahz-vah-NYOO MAH-sheh', means: 'Tomorrow I will call Masha.' } },
      { speak: { text: 'Я приеду в воскресенье.', say: 'ya pree-YEH-doo v vahs-kree-SYEH-nyeh', means: 'I will arrive on Sunday.' } },
      { speak: { text: 'Через неделю я напишу письмо.', say: 'CHEH-rees nee-DYEH-lyoo ya nah-pee-SHOO pees-MOH', means: 'In a week I will write the letter.' } },
      {
        check: {
          ask: 'Which sentence promises that you will definitely send the email today?',
          replies: ['Я буду отправлять письмо', 'Я отправлю письмо сегодня', 'Я отправил письмо сегодня'],
          right: 1,
          why: 'A promised result needs the done future: отправлю. Буду отправлять is only being at it, and отправил is the past.',
        },
      },
      {
        lab: {
          title: 'Weekend plans with Kostya',
          at: 2,
          intro: 'Come to the train compartment. Kostya has his weekend list on his knee, and he wants help saying it right.',
          steps: [
            { do: 'Sit across from Kostya', see: 'Kostya reads his list aloud: «В субботу я буду отдыхать, а в воскресенье поеду к брату.» Rest on Saturday, go to his brother’s on Sunday.' },
            {
              do: 'He will spend all day reading',
              ask: 'Kostya says he will read all day. «Весь день я ___ эту книгу.»',
              replies: ['прочитаю', 'буду читать', 'буду прочитаю'],
              right: 1,
              why: 'All day is time spent: буду читать. Прочитаю would mean he finishes it, and буду прочитаю is not Russian.',
            },
            {
              do: 'He will arrive by train',
              ask: 'He will arrive in Moscow on Sunday, by train. Which verb?',
              replies: ['приду', 'пойду', 'приеду'],
              right: 2,
              why: 'By vehicle, so приеду. Приду is arriving on foot, and пойду means setting off on foot.',
            },
            {
              do: 'He mentions a call',
              ask: 'Kostya says «Я позвоню Маше.» Who gets the call?',
              replies: ['Masha will call him', 'Masha gets the call', 'He calls Masha every day'],
              right: 1,
              why: 'Маше is in the “to” form, so she is who he calls. Позвоню is one finished call, not every day.',
            },
          ],
          record: 'Write your own weekend plan in five Russian sentences, with the right future for each verb.',
          after: 'Kostya crosses out two items and keeps three. A good plan is a short one.',
        },
      },
      { translate: { ask: 'Write in Russian: I will call Masha tomorrow.', accept: ['Завтра я позвоню Маше', 'Я позвоню Маше завтра', 'Завтра позвоню Маше', 'Позвоню Маше завтра', 'zavtra ya pozvonyu mashe', 'ya pozvonyu mashe zavtra', 'zavtra pozvonyu mashe', 'pozvonyu mashe zavtra'], hint: 'A done future, then Маше.' } },
      { translate: { ask: 'Write in Russian: All day I will be reading.', accept: ['Весь день я буду читать', 'Я буду читать весь день', 'Весь день буду читать', 'ves den ya budu chitat', 'ya budu chitat ves den', 'ves den budu chitat'], hint: 'Time spent: буду and an infinitive.' } },
      {
        listen: {
          text: 'К вечеру я напишу письмо.',
          ask: 'What does he say?',
          replies: ['In the evening I will be writing letters', 'I wrote the letter in the evening', 'By evening I will write the letter'],
          right: 2,
          why: 'k VYEH-chee-roo ya nah-pee-SHOO pees-MOH: к вечеру is by evening, and напишу is the done future, a finished letter.',
        },
      },
      {
        explain: {
          ask: 'How do you choose between буду читать and прочитаю in a real plan? Give one example of each.',
          look: ['time', 'result', 'done', 'буду'],
          model: 'I ask whether I mean time spent or a finished result. Весь день я буду читать is time spent. К вечеру я прочитаю книгу is a result, so the done verb, with no буду.',
        },
      },
      { pause: PAUSE },
      { say: 'Next lesson: the “to me” seat again, with longer sentences, two people at once, and the three slips everyone makes.' },
    ],
    recap: [
      'Ask first: time spent or a result? Time spent takes буду and an infinitive, a result takes the done verb alone.',
      'Clues: весь день, каждый день, долго for time spent; к вечеру, за час, наконец, сразу for a result.',
      'Я собираюсь and an infinitive says what you are planning. Приеду is by vehicle, приду on foot.',
      'To check yourself, ask: could I add “and then it is finished”? If so, use the done verb.',
    ],
    words: [
      { term: 'весь день', means: 'all day', say: 'vyes dyen' },
      { term: 'к вечеру', means: 'by evening', say: 'k VYEH-chee-roo' },
      { term: 'наконец', means: 'finally', say: 'nah-kah-NYETS' },
      { term: 'сразу', means: 'right away', say: 'SRAH-zoo' },
      { term: 'я собираюсь', means: 'I am planning to', say: 'ya sah-bee-RAH-yoos' },
      { term: 'убрать, уберу', means: 'to tidy up, I will tidy', say: 'oo-BRAHT, oo-byeh-ROO' },
      { term: 'отправить', means: 'to send (finish)', say: 'aht-PRAH-veet' },
      { term: 'неделя', means: 'week', say: 'nee-DYEH-lya' },
      { term: 'воскресенье', means: 'Sunday', say: 'vahs-kree-SYEH-nyeh' },
      { term: 'комната', means: 'room', say: 'KOHM-nah-tah' },
    ],
    homework: {
      deed: 'Write a real weekend plan in Russian with the right futures',
      how: '1. List eight things you will really do this weekend. 2. Write each as a Russian sentence, using буду and an infinitive for time spent and a done verb for a result. 3. Look up each verb in Wiktionary to check its form and its pair. 4. Keep the page, and after the weekend tick off what happened.',
      link: 'https://en.wiktionary.org',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'russ202-6',
    title: 'Мне, ему, ей: likes and needs, longer sentences',
    minutes: 14,
    goals: [
      'Say what you like, dislike and love, and tell two people apart with а',
      'Say what you had to do, have to do and will have to do',
      'Check a sentence by finding the person and the thing',
    ],
    steps: [
      {
        say: 'Здравствуйте! In unit one you sat in the “to me” seat. Today you build longer sentences in it, with more than one person at a time.',
        board: {
          title: 'RUSS 202 · Practice: To Me',
          lines: [
            'The same seat, longer sentences',
            'Like, dislike, love',
            'Need, have to, will have to',
            'The slips everyone makes',
          ],
        },
      },
      {
        say: 'Compare нравится and люблю. Мне нравится чай is a taste or a first reaction. Я люблю чай is a lasting love or a habit. Люблю takes a plain я.',
        board: {
          title: 'Нравится or люблю?',
          lines: [
            'Мне нравится этот чай. (I like it)',
            'Мне не нравится кофе. (I don’t like it)',
            'Я люблю чай. (I love tea, always)',
            'Нам нравятся эти книги.',
          ],
        },
      },
      { phrase: { text: 'Мне не нравится кофе.', say: 'mnyeh nyeh NRAH-veet-sya KOH-fyeh', means: 'I don’t like coffee.' } },
      { say: 'After нравится, an infinitive names an activity: Ей нравится читать, she likes reading. The verb stays нравится: one action, one thing liked.' },
      { say: 'To set two people against each other, use а between the halves. It means “while” or “but, by contrast.” Мне нравится чай, а ей нравится кофе.' },
      { phrase: { text: 'Мне нравится чай, а ей нравится кофе.', say: 'mnyeh NRAH-veet-sya chai, ah yay NRAH-veet-sya KOH-fyeh', means: 'I like tea, while she likes coffee.' } },
      {
        check: {
          ask: 'He likes coffee, but she likes tea. «Ему нравится кофе, а ___ нравится чай.»',
          replies: ['она', 'её', 'ей'],
          right: 2,
          why: 'The person who likes it takes the “to” form: ей. Она is the plain form, and её belongs to other uses.',
        },
      },
      {
        say: 'Now needs, across time. Мне надо работать is now. For the past, add было: Мне надо было работать. For the future, add будет: Мне надо будет работать.',
        board: {
          title: 'Надо in three times',
          lines: [
            'Мне надо работать. (now)',
            'Мне надо было работать. (I had to)',
            'Мне надо будет работать. (I will have to)',
            'Always an infinitive after надо',
          ],
        },
      },
      { phrase: { text: 'Завтра мне надо будет работать.', say: 'ZAHF-trah mnyeh NAH-dah BOO-dyet rah-BOH-taht', means: 'Tomorrow I will have to work.' } },
      { say: 'For a thing, the needed word matches it: нужен, нужна, нужно, нужны. Ему нужна помощь means he needs help. Ей нужны деньги means she needs money.' },
      { phrase: { text: 'Ей нужны деньги.', say: 'yay noozh-NY DYEN-gee', means: 'She needs money.' } },
      { say: 'The seat also holds feelings: Мне холодно, мне скучно, мне интересно. Add было or будет for other days: Вчера мне было скучно.' },
      { say: 'Names and family take the same seat. Маме нужна помощь, брату нужен телефон, другу нравится музыка. The person ends in the “to” form.' },
      {
        say: 'Three slips to catch. Putting я as the subject. Matching нравится to the wrong word. Choosing нужен, нужна or нужно by the wrong gender.',
        board: {
          title: 'Catch these',
          lines: [
            '✗ Я нравится чай.   ✓ Мне нравится чай.',
            '✗ Мне нравятся чай.   ✓ Мне нравится чай.',
            '✗ Мне нужен вода.   ✓ Мне нужна вода.',
            '✗ Мне надо иду.   ✓ Мне надо идти.',
          ],
        },
      },
      { speak: { text: 'Мне надо было работать.', say: 'mnyeh NAH-dah BY-lah rah-BOH-taht', means: 'I had to work.' } },
      { speak: { text: 'Ему нужна помощь.', say: 'ee-MOO noozh-NAH POH-mahshch', means: 'He needs help.' } },
      { speak: { text: 'Нам нужно время.', say: 'nahm NOOZH-nah VRYEH-myah', means: 'We need time.' } },
      { say: 'To check any sentence: find the person, in the “to” form. Then find the thing, and make the verb or needed word match the thing, not the person.' },
      {
        check: {
          ask: 'I have to work, and you have to rest. Which sentence has every form right?',
          replies: ['Я надо работать, а ты надо отдохнуть', 'Мне надо работаю, а тебе надо отдыхать', 'Мне надо работать, а тебе надо отдохнуть'],
          right: 2,
          why: 'Both people take the “to” form (мне, тебе) and надо takes an infinitive. The other two put я or ты as the subject, or a present verb.',
        },
      },
      { say: 'To a friend ask Тебе нравится? To a stranger or an older person ask Вам нужен сахар? Вам is the polite “to you.” You will meet it again in RUSS 302.' },
      {
        lab: {
          title: 'Who needs what at the samovar',
          at: 1,
          intro: 'Come to the samovar table. Lyudmila Petrovna is serving three guests, and each likes something different.',
          steps: [
            { do: 'Watch the table', see: 'She sets out a glass, a spoon and a plate of pies. “Кому что нужно?” she says. Who needs what?' },
            {
              do: 'Her grandson wants tea',
              ask: 'Grandson Petya wants a glass of tea. «Пете нужен ___.»',
              replies: ['стакан', 'стакана', 'стакану'],
              right: 0,
              why: 'Нужен matches a masculine thing in the plain form: стакан. The person, Пете, already carries the “to” form.',
            },
            {
              do: 'Her neighbor needs a spoon',
              ask: 'Her neighbor Anna needs a spoon (ложка, feminine). «Анне ___ ложка.»',
              replies: ['нужна', 'нужен', 'нужно'],
              right: 0,
              why: 'Ложка is feminine, so нужна. The person, Анне, is in the “to” form.',
            },
            {
              do: 'Tell her what you like',
              ask: 'You like the jam, but you do not like the tea. Which pair is right?',
              replies: ['Мне нравится варенье, а чай мне не нравится', 'Я нравится варенье, а чай не нравится', 'Мне нравится варенье, а чай я не нравится'],
              right: 0,
              why: 'The person is мне and the verb follows the thing: нравится. Only the first keeps мне with нравится both times.',
            },
          ],
          record: 'Write three sentences about three real people: what each likes, needs or has to do.',
          after: 'Lyudmila Petrovna gives each guest what they need. A good hostess listens first.',
        },
      },
      { translate: { ask: 'Write in Russian: He likes coffee, and she likes tea.', accept: ['Ему нравится кофе, а ей нравится чай', 'Ему нравится кофе, а ей чай', 'Ему нравится кофе, а ей — чай', 'emu nravitsya kofe a ey nravitsya chay', 'emu nravitsya kofe a ei nravitsya chai', 'emu nravitsya kofe a ey chay', 'emu nravitsya kofe a ei chai'], hint: 'Both people take the “to” form, with а between.' } },
      { translate: { ask: 'Write in Russian: Tomorrow I will have to work.', accept: ['Завтра мне надо будет работать', 'Завтра мне нужно будет работать', 'Мне завтра надо будет работать', 'Мне надо будет работать завтра', 'zavtra mne nado budet rabotat', 'zavtra mne nuzhno budet rabotat', 'mne zavtra nado budet rabotat', 'mne nado budet rabotat zavtra'], hint: 'Мне надо, then the future word, then an infinitive.' } },
      {
        listen: {
          text: 'Ей надо отдохнуть.',
          ask: 'What does he say?',
          replies: ['She needs money', 'She has to rest', 'She will relax tomorrow'],
          right: 1,
          why: 'yay NAH-dah aht-dah-KHNOOT: ей надо, she has to, and отдохнуть, to rest.',
        },
      },
      {
        note: {
          prompt: 'Write three sentences in Russian about three different people you know: what each likes, needs or has to do.',
          example: 'Брату нравится футбол. Маме нужна помощь.',
        },
      },
      { pause: PAUSE },
      { say: 'Next lesson: opinions in practice. How to agree, disagree gently, and keep a talk going with reasons.' },
    ],
    recap: [
      'Нравится is a taste, люблю is a lasting love. Use а between two people who differ: Мне нравится чай, а ей нравится кофе.',
      'Надо and an infinitive: now, было for the past, будет for the future. Мне надо будет работать.',
      'Нужен, нужна, нужно, нужны match the thing needed. The person takes the “to” form: Ей нужны деньги.',
      'Check: find the person in the “to” form, find the thing, and match the verb to the thing.',
    ],
    words: [
      { term: 'не нравится', means: 'don’t like', say: 'nyeh NRAH-veet-sya' },
      { term: 'люблю', means: 'I love', say: 'lyoo-BLYOO' },
      { term: 'а', means: 'while, but (contrast)', say: 'ah' },
      { term: 'надо было', means: 'had to', say: 'NAH-dah BY-lah' },
      { term: 'надо будет', means: 'will have to', say: 'NAH-dah BOO-dyet' },
      { term: 'помощь', means: 'help', say: 'POH-mahshch' },
      { term: 'деньги', means: 'money', say: 'DYEN-gee' },
      { term: 'время', means: 'time', say: 'VRYEH-myah' },
      { term: 'отдохнуть', means: 'to rest (finish)', say: 'aht-dah-KHNOOT' },
      { term: 'варенье', means: 'jam', say: 'vah-RYEH-nyeh' },
    ],
    homework: {
      deed: 'Write a needs list for next week in Russian',
      how: '1. Write five things you need this coming week (Мне нужен, нужна, нужно, нужны …). 2. Write three things you will have to do (Мне надо будет …). 3. Write two things you do not like (Мне не нравится …). 4. Check each gender in Wiktionary, then read the list aloud and put it on your fridge or desk.',
      link: 'https://en.wiktionary.org',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'russ202-7',
    title: 'Opinions in practice: agree, disagree, give a reason',
    minutes: 14,
    goals: [
      'Build an opinion in order: opener, statement, reason',
      'Disagree politely and keep the talk going',
      'Keep the thought as it was after думал, even for the future',
    ],
    steps: [
      {
        say: 'Здравствуйте! You know the openers. Today you use them in a real argument, the friendly kind, with a reason and a polite way to disagree.',
        board: {
          title: 'RUSS 202 · Practice: Opinions',
          lines: [
            'Opinion, then reason, in that order',
            'Agree: Я тоже так думаю',
            'Disagree gently: не совсем согласен',
            'The talk goes on, with С одной стороны',
          ],
        },
      },
      {
        say: 'Build an opinion in three parts. An opener, then the statement, then the reason with потому что. Мне кажется, что поезд лучше, потому что там чай.',
        board: {
          title: 'Opinion in order',
          lines: [
            '1. Opener: Я думаю, что … / По-моему, …',
            '2. Statement: поезд лучше',
            '3. Reason: потому что …',
            'Я думаю, что поезд лучше, потому что …',
          ],
        },
      },
      { phrase: { text: 'Я думаю, что поезд лучше.', say: 'ya DOO-mah-yoo, shtoh POH-yest LOOCH-sheh', means: 'I think the train is better.' } },
      { say: 'To agree, say Я тоже так думаю: I think so too. Add Совершенно верно, quite right, for something you really mean. To a friend: Ты прав, you are right.' },
      { phrase: { text: 'Я тоже так думаю.', say: 'ya TOH-zheh tahk DOO-mah-yoo', means: 'I think so too.' } },
      {
        say: 'Disagreeing sounds rude if you are blunt. Soften it: Я с вами не совсем согласен, I don’t quite agree with you. Or: Возможно, но я так не думаю.',
        board: {
          title: 'Disagree gently',
          lines: [
            'Я с вами не совсем согласен / согласна.',
            'Возможно, но я так не думаю.',
            'Да, но …   (Yes, but …)',
            'Не «Вы не правы!» — too blunt',
          ],
        },
      },
      { say: 'Правда? is a whole question in one word, Really? The voice rises on the stressed syllable. Конечно! and Может быть keep both sides talking.' },
      { phrase: { text: 'Я с вами не совсем согласен.', say: 'ya s VAH-mee nyeh sahf-SYEM sahg-LAH-sen', means: 'I don’t quite agree with you. (a man speaking)' } },
      { phrase: { text: 'Возможно, но я так не думаю.', say: 'vahz-MOHZH-nah, noh ya tahk nyeh DOO-mah-yoo', means: 'Possibly, but I don’t think so.' } },
      { say: 'A good disagreement has three beats: a nod, но, then your view. Это интересно, но я думаю по-другому: interesting, but I think differently.' },
      {
        check: {
          ask: 'A host says something you doubt. You are a guest and want to be kind. What do you say?',
          replies: ['Вы не правы!', 'Я с вами не совсем согласна', 'Нет, нет, нет'],
          right: 1,
          why: 'Не совсем согласна softens the no and gives room to talk on. The other two are blunt.',
        },
      },
      { say: 'To draw out the other person ask А ты как думаешь? to a friend, А вы как думаете? to someone you respect, and Почему вы так думаете? for the reason.' },
      {
        say: 'To weigh two sides, use С одной стороны, on one hand, and С другой стороны, on the other. It shows you have thought, and it keeps the talk going.',
        board: {
          title: 'Two sides',
          lines: [
            'С одной стороны, это дорого.',
            'С другой стороны, это быстро.',
            'Поэтому … (so …)   Но … (but …)',
            'А ты как думаешь?',
          ],
        },
      },
      { speak: { text: 'С одной стороны, это дорого.', say: 's ahd-NOY stah-rah-NY, EH-tah DOH-rah-gah', means: 'On one hand, it is expensive.' } },
      { speak: { text: 'С другой стороны, это быстро.', say: 's droo-GOY stah-rah-NY, EH-tah BY-strah', means: 'On the other hand, it is fast.' } },
      { say: 'In unit one you met думал, что and the thought staying as it was. The same works for the future: Я думал, что будет дождь, I thought it would rain.' },
      { speak: { text: 'Я думал, что будет дождь.', say: 'ya DOO-mahl, shtoh BOO-dyet dohsht', means: 'I thought it would rain.' } },
      {
        check: {
          ask: 'You thought she would come. A woman is speaking. Which sentence is right?',
          replies: ['Я думала, что она придёт', 'Я думала, что она пришла', 'Я думал, что она придёт'],
          right: 0,
          why: 'A woman speaking says думала, and the thought stays in the future as she had it: придёт. Пришла would be past, and думал is a man’s form.',
        },
      },
      { say: 'Наверное means probably, and it is a good cushion: Наверное, поезд дешевле. You give a guess, not a fact, and the other person can answer freely.' },
      {
        say: 'Always give a reason after a disagreement. Не совсем согласен, потому что самолёт быстрее. A no with a reason is the start of a good conversation.',
      },
      {
        lab: {
          title: 'Trains or planes? A friendly argument',
          at: 2,
          intro: 'Come to the train compartment. Kostya thinks trains beat planes every time, and he would love to hear you argue.',
          steps: [
            { do: 'Sit across from Kostya', see: 'Kostya raises his glass in its metal holder: «Поезд — это лучше, чем самолёт. Согласны?» A train beats a plane. Do you agree?' },
            {
              do: 'You disagree, politely',
              ask: 'Which reply disagrees politely and gives a reason?',
              replies: ['Вы не правы!', 'Я не совсем согласен: самолёт быстрее', 'Я не знаю, потому что'],
              right: 1,
              why: 'Не совсем согласен softens the no, and самолёт быстрее is the reason. The first is blunt and the last has no reason.',
            },
            {
              do: 'Kostya says he thought you would agree',
              ask: 'He says «Я думал, что вы согласитесь.» What does he mean?',
              replies: ['He thinks you agree', 'He thought you would agree', 'He wants you to agree'],
              right: 1,
              why: 'Думал is the past, and согласитесь stays in the future as he thought it: I thought you would agree.',
            },
            {
              do: 'Weigh the two sides',
              ask: 'You want to say: on the other hand, it is fast. How do you begin?',
              replies: ['С другой стороны', 'С одной стороны', 'Потому что'],
              right: 0,
              why: 'С другой стороны is on the other hand. С одной стороны opens the first side.',
            },
          ],
          record: 'Write one opinion of yours with a reason, then one polite disagreement with a different view.',
          after: 'Kostya laughs and tops up both glasses. He says the best arguments end in a toast.',
        },
      },
      { translate: { ask: 'Write in Russian: I think so too.', accept: ['Я тоже так думаю', 'Я тоже думаю', 'Тоже так думаю', 'ya tozhe tak dumayu', 'ya tozhe dumayu', 'tozhe tak dumayu'], hint: 'Я тоже, then так думаю.' } },
      { translate: { ask: 'Write in Russian: I thought that it would rain.', accept: ['Я думал, что будет дождь', 'Я думала, что будет дождь', 'Думал, что будет дождь', 'Думала, что будет дождь', 'ya dumal chto budet dozhd', 'ya dumala chto budet dozhd', 'dumal chto budet dozhd', 'dumala chto budet dozhd'], hint: 'Думал, что, then the future as you thought it.' } },
      {
        listen: {
          text: 'Я с вами не согласна.',
          ask: 'What does she say?',
          replies: ['I do not agree with you', 'I agree with you', 'I did not hear you'],
          right: 0,
          why: 'ya s VAH-mee nyeh sahg-LAHS-nah: не согласна is I do not agree, and с вами is with you.',
        },
      },
      {
        note: {
          prompt: 'Write one opinion in Russian with a reason, and one polite way of disagreeing with someone who thinks the opposite.',
          example: 'Мне кажется, что зима лучше, потому что красиво.',
        },
      },
      { pause: PAUSE },
      { say: 'Next lesson: comparing and deciding, with чем, самый and если, and a real decision about a ticket.' },
    ],
    recap: [
      'Build an opinion in order: opener, statement, reason with потому что.',
      'Agree with Я тоже так думаю. Disagree gently with Я с вами не совсем согласен and a reason.',
      'С одной стороны … С другой стороны … weighs two sides and keeps the talk going.',
      'After думал, что, the thought stays as you had it, even in the future: Я думал, что будет дождь.',
    ],
    words: [
      { term: 'я тоже так думаю', means: 'I think so too', say: 'ya TOH-zheh tahk DOO-mah-yoo' },
      { term: 'не совсем', means: 'not quite', say: 'nyeh sahf-SYEM' },
      { term: 'возможно', means: 'possibly', say: 'vahz-MOHZH-nah' },
      { term: 'с одной стороны', means: 'on one hand', say: 's ahd-NOY stah-rah-NY' },
      { term: 'с другой стороны', means: 'on the other hand', say: 's droo-GOY stah-rah-NY' },
      { term: 'поезд', means: 'train', say: 'POH-yest' },
      { term: 'самолёт', means: 'airplane', say: 'sah-mah-LYOT' },
      { term: 'быстро', means: 'fast, quickly', say: 'BY-strah' },
      { term: 'дорого', means: 'expensive (it costs a lot)', say: 'DOH-rah-gah' },
      { term: 'с вами', means: 'with you (formal)', say: 's VAH-mee' },
    ],
    homework: {
      deed: 'Send or record a short Russian opinion with a reason',
      how: '1. Pick one question, such as trains or planes, summer or winter, tea or coffee. 2. Write your opinion in Russian with Я думаю, что and a reason with потому что, then one polite disagreement. 3. Send it to a friend, tutor or language-exchange partner and ask А ты как думаешь? If you have no one yet, record yourself on your phone instead. 4. Keep the message or the recording.',
      link: 'https://en.wiktionary.org',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'russ202-8',
    title: 'Comparing and deciding: чем, самый, если at work',
    minutes: 14,
    goals: [
      'Say how much more or less with намного and немного',
      'Weigh two options and name the best with самый',
      'Decide with если and the future, and check your own sentence',
    ],
    steps: [
      {
        say: 'Здравствуйте! Comparing is how you decide, and deciding is where Russian wants если and the future. Today you decide on a train ticket.',
        board: {
          title: 'RUSS 202 · Practice: Deciding',
          lines: [
            'How much more: намного, немного',
            'Weigh options: чем, самый',
            'Decide: если + future',
            'A real choice: плацкарт or купе',
          ],
        },
      },
      {
        say: 'Add a size to a comparison. Намного means much, so намного дороже is much dearer. Немного means a little, so немного дешевле is a little cheaper.',
        board: {
          title: 'How much more?',
          lines: [
            'намного дороже — much more expensive',
            'немного дешевле — a little cheaper',
            'намного лучше — much better',
            'Это намного дороже, чем там.',
          ],
        },
      },
      { phrase: { text: 'Это намного дороже.', say: 'EH-tah nah-MNOH-gah dah-ROH-zheh', means: 'This is much more expensive.' } },
      { phrase: { text: 'Здесь немного дешевле.', say: 'zdyes nee-MNOH-gah dee-SHEV-lyeh', means: 'Here it is a little cheaper.' } },
      { say: 'Prices come up in every shop. Ask Сколько стоит? Then ask for less: Есть что-нибудь дешевле? Is there anything cheaper?' },
      {
        say: 'Two words for a night train. Плацкарт is an open car of bunks, no doors, and cheaper. Купе is a closed compartment of four, and it costs more.',
        board: {
          title: 'On a Russian train',
          lines: [
            'плацкарт — open car of bunks',
            'купе — closed compartment, four bunks',
            'нижняя полка — lower bunk',
            'верхняя полка — upper bunk',
          ],
        },
      },
      { speak: { text: 'Билет в купе дороже, чем в плацкарте.', say: 'bee-LYET f koo-PEH dah-ROH-zheh, chem f plahts-KAHR-tyeh', means: 'A ticket in купе costs more than in плацкарт.' } },
      {
        solve: {
          title: 'How much more is купе?',
          prompt: 'In this example a плацкарт ticket costs 2,400 rubles and a купе ticket costs 3,600 rubles. How many rubles more does купе cost?',
          answer: 1200,
          unit: 'rubles',
          hints: ['Купе is the dearer one.', 'Subtract the cheaper price from the dearer one.'],
          solution: '3,600 − 2,400 = 1,200. Купе costs 1,200 rubles more, so купе намного дороже.',
          after: 'That gap of 1,200 rubles is what намного dearer looks like in numbers.',
        },
      },
      {
        check: {
          ask: 'One bag costs 100 rubles and another 110. Which is the right comparison?',
          replies: ['Эта сумка намного дороже', 'Эта сумка немного дороже', 'Эта сумка намного дешевле'],
          right: 1,
          why: 'Ten rubles of difference is немного. Намного would suit a big gap, and дешевле says the opposite.',
        },
      },
      { say: 'To name the best of several, use самый and an adjective that matches the noun: самый дешёвый билет. Never put самый before a comparative.' },
      { say: 'Лучше всего and больше всего work without a noun: Лучше всего ехать в купе. Best of all is to go by compartment.' },
      { phrase: { text: 'Это самый дешёвый билет.', say: 'EH-tah SAH-my dee-SHOH-vy bee-LYET', means: 'This is the cheapest ticket.' } },
      {
        say: 'Now decide. Если takes the future, as you learned. If this ticket is cheaper, I will buy it: Если билет дешевле, я куплю его. Купить, куплю: a result.',
        board: {
          title: 'Deciding with если',
          lines: [
            'Если билет дешевле, я куплю его.',
            'Если будет время, я позвоню.',
            'Если не дорого, я куплю.',
            'A comma between the halves',
          ],
        },
      },
      { say: 'То is optional after если: Если билет дешевле, то я куплю его. People say то to make the decision clear. You can leave it out.' },
      { phrase: { text: 'Если билет дешевле, я куплю его.', say: 'YEH-slee bee-LYET dee-SHEV-lyeh, ya koop-LYOO yee-VOH', means: 'If the ticket is cheaper, I will buy it.' } },
      { phrase: { text: 'Если будет время, я позвоню.', say: 'YEH-slee BOO-dyet VRYEH-myah, ya pahz-vah-NYOO', means: 'If there is time, I will call.' } },
      {
        say: 'Three mistakes to catch: no comma before чем, the present after если for a future plan, and самый with a comparative, like самый дешевле.',
        board: {
          title: 'Catch these',
          lines: [
            '✗ Чай дешевле чем кофе.   ✓ Чай дешевле, чем кофе.',
            '✗ Если идёт дождь, я останусь.',
            '✓ Если будет дождь, я останусь.',
            '✗ самый дешевле   ✓ самый дешёвый',
          ],
        },
      },
      { say: 'Если честно means to be honest, a friendly way to open a real opinion: Если честно, мне нравится плацкарт.' },
      { speak: { text: 'Это намного лучше.', say: 'EH-tah nah-MNOH-gah LOOCH-sheh', means: 'This is much better.' } },
      { speak: { text: 'Если не дорого, я куплю.', say: 'YEH-slee nyeh DOH-rah-gah, ya koop-LYOO', means: 'If it isn’t expensive, I will buy it.' } },
      {
        check: {
          ask: 'If you come tomorrow, we will drink tea. «Если вы ___ завтра, мы будем пить чай.»',
          replies: ['пришли', 'придёте', 'приходите'],
          right: 1,
          why: 'The future after если, and one arrival is a result: придёте. Пришли is the past, and приходите means coming again and again.',
        },
      },
      { say: 'Test a decision by splitting it. The если half is the condition, the other half is what you do. Each half needs its own verb, in the right future.' },
      {
        lab: {
          title: 'Choosing a ticket at the tea table',
          at: 1,
          intro: 'Come to the samovar table. Lyudmila Petrovna has two train timetables and a price for each. Help her choose.',
          steps: [
            { do: 'Read both cards', see: 'One card says: «Плацкарт, 2400 рублей.» The other: «Купе, 3600 рублей.» “Что вы думаете?” she asks. What do you think?' },
            {
              do: 'Compare the two',
              ask: '«Купе ___, чем плацкарт.»',
              replies: ['дешевле', 'дороже', 'самый'],
              right: 1,
              why: 'Купе costs more, so дороже. Дешевле would be the opposite, and самый is not a comparative.',
            },
            {
              do: 'Name the cheapest',
              ask: 'Билет is masculine. «Плацкарт — это ___ дешёвый билет.»',
              replies: ['самая', 'самый', 'самое'],
              right: 1,
              why: 'Билет is masculine, so самый, matching дешёвый билет.',
            },
            {
              do: 'Make a plan',
              ask: 'Say: if the compartment is not too dear, I will buy it.',
              replies: ['Если купе не очень дорого, я куплю', 'Если купе не очень дорого, я покупаю', 'Если купе будет дорого, я куплю'],
              right: 0,
              why: 'Если, the condition, a comma, then the done future куплю. The last option would mean the opposite.',
            },
          ],
          record: 'Write two comparisons and one if-plan about something you really want to buy.',
          after: 'Lyudmila Petrovna writes the dearer price in her notebook with a sigh. Even a samovar hostess watches the budget.',
        },
      },
      { translate: { ask: 'Write in Russian: Tea is cheaper than coffee.', accept: ['Чай дешевле, чем кофе', 'Чай дешевле кофе', 'chay deshevle chem kofe', 'chay deshevle kofe', 'chai deshevle chem kofe', 'chai deshevle kofe'], hint: 'The comparative of дешёвый, then чем.' } },
      { translate: { ask: 'Write in Russian: If there is time, I will call.', accept: ['Если будет время, я позвоню', 'Если будет время, позвоню', 'esli budet vremya ya pozvonyu', 'esli budet vremya pozvonyu'], hint: 'Если and the future будет.' } },
      {
        listen: {
          text: 'Это намного дороже.',
          ask: 'What does she say?',
          replies: ['It is a little cheaper', 'It is much more expensive', 'It is the most expensive'],
          right: 1,
          why: 'EH-tah nah-MNOH-gah dah-ROH-zheh: намного is much, and дороже is more expensive.',
        },
      },
      {
        explain: {
          ask: 'You must choose between two options. Explain how you compare them and decide, using чем and если.',
          look: ['чем', 'если', 'будет', 'дешевле'],
          model: 'I compare them with the comparative and чем: купе дороже, чем плацкарт. Then I decide with если and the future: если билет дешевле, я куплю его.',
        },
      },
      { pause: PAUSE },
      { say: 'That is unit two. Next, unit three: how people actually use these in messages, shops and meetings. Bring your phone.' },
    ],
    recap: [
      'Size a comparison with намного (much) and немного (a little): намного дороже, немного дешевле.',
      'Самый and a plain adjective names the best, matching the noun. Never put самый before a comparative.',
      'Decide with если and the future, a comma between the halves: Если билет дешевле, я куплю его.',
      'Check your sentence: comma before чем, future after если, самый with a plain adjective.',
    ],
    words: [
      { term: 'намного', means: 'much, by far', say: 'nah-MNOH-gah' },
      { term: 'немного', means: 'a little', say: 'nee-MNOH-gah' },
      { term: 'билет', means: 'ticket', say: 'bee-LYET' },
      { term: 'купе', means: 'closed train compartment', say: 'koo-PEH' },
      { term: 'плацкарт', means: 'open bunk car', say: 'plahts-KAHRT' },
      { term: 'нижняя полка', means: 'lower bunk', say: 'NEE-zhnyah-yah POHL-kah' },
      { term: 'дешёвый', means: 'cheap', say: 'dee-SHOH-vy' },
      { term: 'здесь', means: 'here', say: 'zdyes' },
      { term: 'купить, куплю', means: 'to buy, I will buy', say: 'koo-PEET, koop-LYOO' },
      { term: 'не очень', means: 'not very', say: 'nyeh OH-chen' },
    ],
    homework: {
      deed: 'Make a price comparison sheet in Russian',
      how: '1. Pick three pairs of things you could really buy (two phones, two cafés, two train or bus tickets). 2. Look up a real price for each online or in a shop, and write them down. 3. Write one Russian sentence per pair with чем and намного or немного. 4. Add one sentence with самый and two plans with если and the future. Spend nothing.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'russ202-9',
    title: 'Setting a meeting by message in Russian',
    minutes: 14,
    goals: [
      'Propose, accept and decline a time in a short message',
      'Write times on the 24-hour clock and name the time zone',
      'Tell people honestly what you still need help with',
    ],
    steps: [
      {
        say: 'Здравствуйте! From today the work is real. Your case: a colleague in Moscow writes to you, and you must answer in Russian, politely, with a time.',
        board: {
          title: 'RUSS 202 · On the Job: Meetings',
          lines: [
            'The case: a colleague in Moscow wants a call',
            'The tools: a chat app, email, a calendar',
            'Propose, accept, decline, confirm',
            'Be honest about your level',
          ],
        },
      },
      { say: 'Many people chat on Telegram or WhatsApp and use formal email for work. In both, a plan is short: a day, an hour and a polite question.' },
      {
        say: 'To suggest something to a group that includes you, use давайте and the done we-form: давайте встретимся, let’s meet. Давайте позвоним, let’s call.',
        board: {
          title: 'A proposal',
          lines: [
            'Давайте встретимся в среду.',
            'Вам удобно в три часа?',
            'Я буду свободен / свободна в четверг.',
            'Напишите мне, пожалуйста.',
          ],
        },
      },
      { phrase: { text: 'Давайте встретимся в среду.', say: 'dah-VAHY-tyeh vstree-TEE-meh-sya v SRYEH-doo', means: 'Let’s meet on Wednesday.' } },
      { phrase: { text: 'Вам удобно в три часа?', say: 'vahm oo-DOHB-nah f tree chee-SAH', means: 'Does three o’clock suit you?' } },
      {
        say: 'Schedules use the 24-hour clock: 15:00. Spoken, add a part of the day: в три часа дня, three in the afternoon. Утра is morning, вечера evening.',
        board: {
          title: 'Times',
          lines: [
            'в 9:00 — в девять утра',
            'в 15:00 — в три часа дня',
            'в 19:00 — в семь вечера',
            'по московскому времени — Moscow time',
          ],
        },
      },
      { say: 'Open a work message with Добрый день, good day, and end with Спасибо. Add the person’s first name and patronymic if you know them.' },
      { say: 'Time zones trip up real teams. Moscow time is UTC+3 all year, with no summer change. Write по московскому времени so nobody has to guess.' },
      {
        solve: {
          title: 'Moscow time to yours',
          prompt: 'A colleague proposes a call at 15:00 Moscow time (UTC+3). You are in New York in July, where the time is UTC−4. What time is the call for you, on the 24-hour clock? Type the hour only.',
          answer: 8,
          accept: ['08', '8:00', '08:00', '8 AM', '8am'],
          hints: ['Moscow is seven hours ahead of New York in July.', 'Count back seven hours from 15.'],
          solution: 'The difference is 3 − (−4) = 7 hours. 15:00 minus 7 hours is 8:00 in the morning in New York.',
          after: 'That is how a call is really agreed: one time, one zone, written clearly.',
        },
      },
      { phrase: { text: 'Мне удобно в среду утром.', say: 'mnyeh oo-DOHB-nah v SRYEH-doo OO-trahm', means: 'Wednesday morning suits me.' } },
      { say: 'Вам удобно? has a friendly answer: Мне удобно, it suits me. If it does not, do not just say нет. Say why, and offer another time.' },
      {
        say: 'To decline, start with К сожалению, unfortunately, then я не смогу, I will not be able to. Offer another time at once: Но я смогу в четверг.',
        board: {
          title: 'Declining kindly',
          lines: [
            'К сожалению, я не смогу.',
            'Но я смогу в четверг.',
            'Вам удобно в четверг?',
            'Спасибо за понимание.',
          ],
        },
      },
      { phrase: { text: 'К сожалению, я не смогу.', say: 'k sah-zhah-LYEH-nee-yoo, ya nyeh smah-GOO', means: 'Unfortunately, I will not be able to.' } },
      { say: 'Confirm with Договорились, agreed. Then repeat the time back: Значит, в среду в три. Repeating back catches the most common mix-up in any language.' },
      { speak: { text: 'Договорились, в среду в три.', say: 'dah-gah-vah-REE-lees, v SRYEH-doo f tree', means: 'Agreed, Wednesday at three.' } },
      { speak: { text: 'Я буду свободна в четверг.', say: 'ya BOO-doo svah-BOHD-nah f chet-VYERK', means: 'I will be free on Thursday. (a woman speaking)' } },
      {
        say: 'A comparative you will use at work: медленнее, more slowly. Говорите, пожалуйста, медленнее means please speak more slowly. It is honest, not rude.',
      },
      { speak: { text: 'Говорите, пожалуйста, медленнее.', say: 'gah-vah-REE-tyeh, pah-ZHAH-loo-sta, MYEHD-lyen-nee-yeh', means: 'Please speak more slowly.' } },
      { say: 'Be honest about your level: Я ещё учу русский, I am still learning Russian. And Повторите, пожалуйста, please repeat. Nobody minds, and errors drop.' },
      {
        check: {
          ask: 'Your colleague proposes Wednesday at 3, but you are busy. Which reply declines kindly and helps?',
          replies: ['Нет, я занят', 'К сожалению, я не смогу, но я смогу в четверг', 'Я не смогу в четверг'],
          right: 1,
          why: 'It begins softly, says no, and offers another day. A bare no leaves your colleague stuck.',
        },
      },
      {
        check: {
          ask: 'Which phrase stops anyone from mixing up time zones?',
          replies: ['давайте встретимся', 'в три часа', 'по московскому времени'],
          right: 2,
          why: 'По московскому времени names the zone, so the hour means one thing to everyone.',
        },
      },
      {
        lab: {
          title: 'A message on the table',
          at: 0,
          intro: 'Come to the demonstration table. A phone lies on it with a message from Moscow. Read it and answer like a colleague.',
          steps: [
            { do: 'Read the message', see: 'The screen shows a message from Dmitri: «Добрый день! Давайте созвонимся в среду в 15:00 по московскому времени. Вам удобно?» A call on Wednesday, 15:00 Moscow time.' },
            {
              do: 'Work out what he wants',
              ask: 'What does Dmitri propose?',
              replies: ['A call on Wednesday at 15:00 Moscow time', 'A meeting on Friday at three', 'To buy a ticket on Wednesday'],
              right: 0,
              why: 'Созвонимся is let’s call each other, and в среду в 15:00 is Wednesday at 15:00, in Moscow time.',
            },
            {
              do: 'You are free: accept',
              ask: 'How do you accept?',
              replies: ['К сожалению, я не смогу', 'Говорите медленнее', 'Мне удобно, договорились'],
              right: 2,
              why: 'Мне удобно says it suits you, and договорились settles it.',
            },
            {
              do: 'Repeat the time back',
              ask: 'Which line repeats it correctly?',
              replies: ['Значит, в среду в 15:00', 'Значит, в пятницу в 15:00', 'Значит, во вторник в 15:00'],
              right: 0,
              why: 'Dmitri wrote в среду, Wednesday. Repeating it exactly shows you read it right.',
            },
          ],
          record: 'Write your reply to Dmitri in Russian: accept, repeat the time, and say you are still learning.',
          after: 'The phone buzzes with a thumbs-up from Moscow. That is how real work gets arranged.',
        },
      },
      { translate: { ask: 'Write in Russian: Let’s meet on Wednesday.', accept: ['Давайте встретимся в среду', 'Давай встретимся в среду', 'davayte vstretimsya v sredu', 'davajte vstretimsya v sredu', 'davay vstretimsya v sredu', 'davaite vstretimsya v sredu'], hint: 'Давайте and a done we-form.' } },
      { translate: { ask: 'Write in Russian: Unfortunately, I will not be able to.', accept: ['К сожалению, я не смогу', 'К сожалению, не смогу', 'k sozhaleniyu ya ne smogu', 'k sozhaleniyu ne smogu', 'k sozhaleniju ya ne smogu'], hint: 'К сожалению, then the done future of мочь.' } },
      {
        listen: {
          text: 'Мне удобно в четверг.',
          ask: 'What does she say?',
          replies: ['Thursday suits me', 'I am not free on Thursday', 'Let us meet on Thursday'],
          right: 0,
          why: 'mnyeh oo-DOHB-nah f chet-VYERK: мне удобно is it suits me, and в четверг is on Thursday.',
        },
      },
      {
        note: {
          prompt: 'Write a reply in Russian to a colleague who proposed Wednesday at 3: decline, and offer Thursday morning.',
          example: 'К сожалению, я не смогу. Но я смогу в четверг утром.',
        },
      },
      { pause: PAUSE },
      { say: 'Next lesson: a group decision. Proposals, votes and who will do what.' },
    ],
    recap: [
      'Propose with давайте and the done we-form: Давайте встретимся в среду. Ask Вам удобно?',
      'Write times on the 24-hour clock and name the zone: в 15:00 по московскому времени.',
      'Decline kindly: К сожалению, я не смогу, and offer another time. Confirm with Договорились and repeat the time.',
      'Be honest: Говорите медленнее, Повторите, пожалуйста, Я ещё учу русский.',
    ],
    words: [
      { term: 'давайте', means: 'let’s (a suggestion)', say: 'dah-VAHY-tyeh' },
      { term: 'встретимся', means: 'we will meet', say: 'vstree-TEE-meh-sya' },
      { term: 'созвонимся', means: 'we will call each other', say: 'sahz-vah-NEE-meh-sya' },
      { term: 'удобно', means: 'convenient, it suits', say: 'oo-DOHB-nah' },
      { term: 'свободен, свободна', means: 'free (m, f)', say: 'svah-BOH-dyen, svah-BOHD-nah' },
      { term: 'к сожалению', means: 'unfortunately', say: 'k sah-zhah-LYEH-nee-yoo' },
      { term: 'договорились', means: 'agreed', say: 'dah-gah-vah-REE-lees' },
      { term: 'по московскому времени', means: 'by Moscow time', say: 'pah mah-SKOHF-skah-moo VRYEH-mye-nee' },
      { term: 'медленнее', means: 'more slowly', say: 'MYEHD-lyen-nee-yeh' },
      { term: 'повторите', means: 'please repeat', say: 'pahf-tah-REE-tyeh' },
    ],
    homework: {
      deed: 'Write a meeting proposal and two replies in Russian',
      how: '1. Think of a real call or meeting you might arrange with a friend, tutor or exchange partner. 2. Write a short Russian message proposing a day and time, and name your time zone. 3. Write two replies: one that accepts and repeats the time, and one that declines and offers another time. 4. Check each form in Wiktionary. Send the first message to a real contact if you have one; otherwise save all three in a note.',
      link: 'https://en.wiktionary.org',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'russ202-10',
    title: 'A group decision: proposals, votes, minutes',
    minutes: 14,
    goals: [
      'Propose, back and oppose a plan with a reason',
      'Say who will do what, with a done verb',
      'Write the result as short minutes',
    ],
    steps: [
      {
        say: 'Здравствуйте! At work and at school, most decisions are made by a group. Today you take part in one in Russian and write down the result.',
        board: {
          title: 'RUSS 202 · On the Job: Group Decisions',
          lines: [
            'The case: five people choose a place to meet',
            'The tools: a group chat and its poll (опрос)',
            'Propose, vote, decide, assign',
            'Minutes: Решили …',
          ],
        },
      },
      { say: 'A proposal begins with Я предлагаю and an infinitive: Я предлагаю встретиться в пятницу. It sounds clear and confident, never pushy.' },
      {
        say: 'To take a side, say Я за, I am for it, or Я против, I am against it. To close the discussion: Давайте проголосуем, let’s vote.',
        board: {
          title: 'Proposing and voting',
          lines: [
            'Я предлагаю встретиться в пятницу.',
            'Я за.   Я против.',
            'Давайте проголосуем.',
            'Все согласны?',
          ],
        },
      },
      { phrase: { text: 'Я предлагаю встретиться в пятницу.', say: 'ya pree-dlah-GAH-yoo vstree-TEET-sya f PYAHT-nee-tsoo', means: 'I suggest we meet on Friday.' } },
      { phrase: { text: 'Я за, а Маша против.', say: 'ya zah, ah MAH-shah PROH-teef', means: 'I am for it, but Masha is against.' } },
      { say: 'Back your vote with a reason, the way you did in lesson seven. Я за, потому что это дешевле. Я против, потому что это далеко.' },
      {
        say: 'Mix in your opinion openers when you are less sure. They fit a group well: Мне кажется, лучше в пятницу. По-моему, самый удобный день — пятница.',
        board: {
          title: 'Reasons',
          lines: [
            'Я за, потому что это дешевле.',
            'Я против, потому что это далеко.',
            'Мне кажется, лучше в пятницу.',
            'По-моему, самый удобный день — пятница.',
          ],
        },
      },
      { phrase: { text: 'Я против, потому что это далеко.', say: 'ya PROH-teef, pah-tah-MOO shtoh EH-tah dah-lee-KOH', means: 'I am against it, because it is far.' } },
      { say: 'When the chat gets long, a poll helps. An опрос lists the options and everyone taps one. Name them in Russian: в пятницу, в субботу, в воскресенье.' },
      { say: 'Someone must do the work. Say who: Я забронирую столик, I will book a table. Забронировать is a done verb: one finished booking, so no буду.' },
      { phrase: { text: 'Я забронирую столик.', say: 'ya zah-brah-NEE-roo-yoo STOH-leek', means: 'I will book a table.' } },
      { say: 'If you cannot do your part, say so early: К сожалению, я не смогу. Honesty early costs less than a surprise late.' },
      { say: 'Name a time for it: Я напишу всем сегодня вечером, I will write to everyone this evening. Всем is the “to” form of все: to everyone.' },
      { speak: { text: 'Давайте проголосуем.', say: 'dah-VAHY-tyeh prah-gah-lah-SOO-yem', means: 'Let’s vote.' } },
      { speak: { text: 'Все согласны?', say: 'fsyeh sahg-LAHS-ny', means: 'Does everyone agree?' } },
      { speak: { text: 'Тогда решили.', say: 'tahg-DAH ree-SHEE-lee', means: 'Then it is decided.' } },
      {
        say: 'The result goes in writing. Решили, we decided, opens the minutes. Then each task with its person, so anyone can see later who does what.',
        board: {
          title: 'Minutes',
          lines: [
            'Решили: мы пойдём в кафе в пятницу.',
            'Маша забронирует столик.',
            'Я напишу всем сегодня вечером.',
            'Если кто-то не сможет, напишите мне.',
          ],
        },
      },
      { say: 'Play fair. Ask the quiet ones: А ты как думаешь? Don’t decide for people who haven’t spoken. A decision everyone shares is the one that holds.' },
      {
        check: {
          ask: 'Which sentence says you will book the table, and that it will be done?',
          replies: ['Я забронирую столик', 'Я буду бронировать столик', 'Я бронировал столик'],
          right: 0,
          why: 'A finished task in the future needs the done verb: забронирую. Буду бронировать is only being at it, and бронировал is the past.',
        },
      },
      {
        check: {
          ask: 'You disagree with a plan and give a reason. «Я против, ___ это далеко.»',
          replies: ['поэтому', 'когда', 'потому что'],
          right: 2,
          why: 'Потому что introduces a reason, because. Поэтому would introduce a result, and когда is when.',
        },
      },
      {
        lab: {
          title: 'Where to go on Sunday',
          at: 1,
          intro: 'Come to the samovar table. Lyudmila Petrovna’s family is deciding on Sunday, and she wants you to help them vote.',
          steps: [
            { do: 'Listen to the plan', see: 'She says: «Я предлагаю пойти в воскресенье в парк. Кто за?» A trip to the park on Sunday. Who is for it?' },
            {
              do: 'You like the idea',
              ask: 'What do you say?',
              replies: ['Я за', 'Я против', 'Я предлагаю'],
              right: 0,
              why: 'Я за means I am for it. Я против is the opposite.',
            },
            {
              do: 'Anna objects',
              ask: 'Anna says «Я против, потому что будет дождь.» What does she mean?',
              replies: ['She is for it, because of rain', 'She is against it: rain is coming', 'She asks whether it will rain'],
              right: 1,
              why: 'Против is against, and потому что будет дождь gives the reason: there will be rain.',
            },
            {
              do: 'She asks the whole table',
              ask: 'How does she check that everyone agrees?',
              replies: ['Я не согласен', 'Все согласны?', 'Я предлагаю дождь'],
              right: 1,
              why: 'Все согласны? is does everyone agree?',
            },
            {
              do: 'Write the minutes',
              ask: 'Which line best records the decision?',
              replies: ['Решили: пойдём в парк в воскресенье', 'Решили: был дождь', 'Парк против'],
              right: 0,
              why: 'Решили and what was decided, with the day. The others record something else.',
            },
          ],
          record: 'Write the minutes of a decision from your own life: Решили, and two tasks with their people.',
          after: 'Lyudmila Petrovna writes the plan on a napkin and pins it to the samovar. Decisions in writing are kept.',
        },
      },
      { translate: { ask: 'Write in Russian: I suggest we meet on Friday.', accept: ['Я предлагаю встретиться в пятницу', 'Предлагаю встретиться в пятницу', 'ya predlagayu vstretitsya v pyatnitsu', 'predlagayu vstretitsya v pyatnitsu'], hint: 'Я предлагаю and a done infinitive.' } },
      { translate: { ask: 'Write in Russian: I am for it, because it is cheaper.', accept: ['Я за, потому что это дешевле', 'Я за, потому что дешевле', 'ya za potomu chto eto deshevle', 'ya za potomu chto deshevle'], hint: 'Я за, then a reason with the comparative.' } },
      {
        listen: {
          text: 'Я забронирую столик.',
          ask: 'What does he say?',
          replies: ['I booked a table', 'I will book a table', 'I want a table'],
          right: 1,
          why: 'ya zah-brah-NEE-roo-yoo STOH-leek: the done future забронирую, I will book, and столик, a small table.',
        },
      },
      {
        explain: {
          ask: 'Explain how a group decides something in Russian, from the proposal to the written result.',
          look: ['предлагаю', 'за', 'против', 'решили'],
          model: 'Someone proposes with Я предлагаю. People say Я за or Я против with a reason, and we vote with Давайте проголосуем. The result is written as Решили, with each task and its person.',
        },
      },
      { pause: PAUSE },
      { say: 'Next lesson: the customer’s side. Asking for advice and booking a train.' },
    ],
    recap: [
      'Propose with Я предлагаю and an infinitive. Take sides with Я за and Я против, always with потому что and a reason.',
      'Ask Все согласны? and close with Давайте проголосуем. Then Тогда решили.',
      'Name who does what with a done verb: Я забронирую столик. Маша напишет всем.',
      'Write the result as minutes: Решили, then each task and person. Ask the quiet ones first.',
    ],
    words: [
      { term: 'я предлагаю', means: 'I suggest', say: 'ya pree-dlah-GAH-yoo' },
      { term: 'я за', means: 'I am for it', say: 'ya zah' },
      { term: 'я против', means: 'I am against it', say: 'ya PROH-teef' },
      { term: 'проголосуем', means: 'we will vote', say: 'prah-gah-lah-SOO-yem' },
      { term: 'все согласны', means: 'everyone agrees', say: 'fsyeh sahg-LAHS-ny' },
      { term: 'решили', means: 'we decided', say: 'ree-SHEE-lee' },
      { term: 'забронировать', means: 'to book (finish)', say: 'zah-brah-NEE-rah-vaht' },
      { term: 'столик', means: 'a small table', say: 'STOH-leek' },
      { term: 'далеко', means: 'far', say: 'dah-lee-KOH' },
      { term: 'пятница', means: 'Friday', say: 'PYAHT-nee-tsah' },
    ],
    homework: {
      deed: 'Write the minutes of a real decision in Russian',
      how: '1. Pick a real decision from this week with other people, such as dinner, a study time or a trip. 2. In Russian, write the proposal (Я предлагаю …) and two reasons for and one against. 3. Write the minutes: Решили, then three tasks, each with a person and a done verb. 4. Check forms in Wiktionary, then post the minutes where those people can see them.',
      link: 'https://en.wiktionary.org',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'russ202-11',
    title: 'Booking a train: asking advice and reading a ticket',
    minutes: 14,
    goals: [
      'Ask for what you need and for advice, and compare the answers',
      'Read the five details of a train ticket',
      'Check names and prices before you pay',
    ],
    steps: [
      {
        say: 'Здравствуйте! Today you are the customer. You need a night train to Petersburg, you want advice, and you must read a ticket the way a clerk does.',
        board: {
          title: 'RUSS 202 · On the Job: Tickets',
          lines: [
            'The case: a night train to Petersburg',
            'The tools: a rail website, a timetable, a ticket',
            'Ask advice, compare, choose',
            'Check every detail before paying',
          ],
        },
      },
      { say: 'Say what you need: Мне нужен билет на субботу. Нужен matches билет, masculine. На and a day names the day of travel: ticket for Saturday.' },
      {
        say: 'Then ask advice. Что вы посоветуете? means what would you advise? It is the question every customer should know.',
        board: {
          title: 'Asking',
          lines: [
            'Мне нужен билет на субботу.',
            'Что вы посоветуете?',
            'Какой лучше?',
            'Есть что-нибудь дешевле?',
          ],
        },
      },
      { phrase: { text: 'Мне нужен билет в Петербург.', say: 'mnyeh NOO-zhen bee-LYET f pee-tyer-BOORK', means: 'I need a ticket to Petersburg.' } },
      { phrase: { text: 'Что вы посоветуете?', say: 'shtoh vy pah-sah-VYEH-too-yeh-tyeh', means: 'What would you advise?' } },
      { say: 'Many night trains leave late and arrive in the morning. Ask Во сколько отправление? What time does it leave? Expect a clock time, like 23:55.' },
      { phrase: { text: 'Во сколько отправление?', say: 'vah SKOHL-kah aht-prahv-LYEH-nee-yeh', means: 'What time does it leave?' } },
      { say: 'A clerk will compare. Нижняя полка удобнее, the lower bunk is more comfortable. Верхняя полка обычно дешевле, the upper is usually cheaper.' },
      {
        say: 'Your lesson-four comparatives do the work. Удобнее and дешевле are the same pattern you know. Add самый to name the best deal.',
        board: {
          title: 'Choosing',
          lines: [
            'нижняя полка — lower bunk',
            'верхняя полка — upper bunk, обычно дешевле',
            'Купе удобнее, плацкарт дешевле.',
            'Какой билет самый дешёвый?',
          ],
        },
      },
      { phrase: { text: 'Какой билет самый дешёвый?', say: 'kah-KOY bee-LYET SAH-my dee-SHOH-vy', means: 'Which ticket is the cheapest?' } },
      { speak: { text: 'Мне нужна нижняя полка.', say: 'mnyeh noozh-NAH NEE-zhnyah-yah POHL-kah', means: 'I need a lower bunk.' } },
      {
        say: 'An e-ticket names you, the date, the train, the carriage (вагон) and the place (место). Check these before paying: mistakes happen here.',
        board: {
          title: 'Check the ticket',
          lines: [
            'Имя и фамилия — exactly as in the passport',
            'Дата — day and month',
            'Поезд — the number',
            'Вагон и место — carriage and place',
          ],
        },
      },
      { say: 'The costly error is a name that does not match your passport. Copy it letter for letter, and check the carrier’s rules for foreign travelers.' },
      {
        solve: {
          title: 'The total for two tickets',
          prompt: 'In this example two tickets cost 2,850 rubles each, and the order adds one service fee of 300 rubles. What is the total in rubles?',
          answer: 6000,
          unit: 'rubles',
          accept: ['6,000', '6000 rubles'],
          hints: ['First find the price of two tickets.', 'Multiply 2,850 by 2, then add the fee once.'],
          solution: '2 × 2,850 = 5,700. Add the one fee of 300: 5,700 + 300 = 6,000 rubles.',
          after: 'Read the total before you pay, every time. It is where a fee hides.',
        },
      },
      { say: 'Privacy: never post a photo of your passport or a ticket’s code in a public chat. The code works like the ticket. Buy only from the railway itself.' },
      { say: 'Read prices twice. A clerk says 2850 as две тысячи восемьсот пятьдесят рублей. If you miss a number, ask: Повторите, пожалуйста.' },
      { speak: { text: 'Какой лучше?', say: 'kah-KOY LOOCH-sheh', means: 'Which is better?' } },
      { speak: { text: 'Есть что-нибудь дешевле?', say: 'yest shtoh-nee-BOOT dee-SHEV-lyeh', means: 'Is there anything cheaper?' } },
      { speak: { text: 'Сколько стоит билет в Петербург?', say: 'SKOHL-kah STOH-eet bee-LYET f pee-tyer-BOORK', means: 'How much is a ticket to Petersburg?' } },
      {
        check: {
          ask: 'You want to know which ticket costs least. Which question asks it?',
          replies: ['Какой билет самый дорогой?', 'Какой билет самый дешёвый?', 'Что вы посоветуете?'],
          right: 1,
          why: 'Самый дешёвый is the cheapest. Самый дорогой is the dearest, and the last asks for advice.',
        },
      },
      {
        check: {
          ask: 'Which detail on a ticket must match your passport exactly?',
          replies: ['Имя и фамилия', 'Номер вагона', 'Дата'],
          right: 0,
          why: 'Your name and surname must match the passport. A different spelling can cause trouble at boarding.',
        },
      },
      { say: 'If a clerk is quick, slow things down with a lesson-nine phrase: Говорите, пожалуйста, медленнее. A good customer asks until sure.' },
      {
        lab: {
          title: 'Reading a ticket in the compartment',
          at: 2,
          intro: 'Come to the train compartment. Kostya holds a printed ticket and asks you to read it with him, the way a conductor would.',
          steps: [
            { do: 'Look at the ticket', see: 'It reads: «Поезд 12, вагон 5, место 13, нижняя полка. Иван Орлов.» Train 12, carriage 5, place 13, lower bunk, in the name Ivan Orlov.' },
            {
              do: 'Find where to sit',
              ask: 'Which part tells you where to sit on the train?',
              replies: ['вагон и место', 'дата', 'фамилия'],
              right: 0,
              why: 'The carriage and the place: вагон 5, место 13.',
            },
            {
              do: 'Ask for a lower bunk',
              ask: 'Kostya says «Мне нужна нижняя полка.» Why нужна?',
              replies: ['Полка is feminine', 'Мне is feminine', 'Нижняя is plural'],
              right: 0,
              why: 'Полка is feminine, so the needed word is нужна. The person stays in the “to” form, мне.',
            },
            {
              do: 'The clerk compares',
              ask: 'She says «Верхняя полка дешевле.» What does she mean?',
              replies: ['The upper bunk is cheaper', 'The upper bunk is better', 'The lower bunk is cheaper'],
              right: 0,
              why: 'Верхняя is upper, and дешевле is cheaper.',
            },
            {
              do: 'Ask for a better price',
              ask: 'How do you ask if there is something cheaper?',
              replies: ['Что вы посоветуете?', 'Какой лучше?', 'Есть что-нибудь дешевле?'],
              right: 2,
              why: 'Есть что-нибудь дешевле? asks for something cheaper. The others ask for advice.',
            },
          ],
          record: 'Write the questions you would ask at a ticket window: what you need, advice, something cheaper.',
          after: 'Kostya hands the ticket back. A ticket read carefully is a trip that goes smoothly.',
        },
      },
      { translate: { ask: 'Write in Russian: I need a ticket to Petersburg.', accept: ['Мне нужен билет в Петербург', 'Мне нужен билет в Санкт-Петербург', 'mne nuzhen bilet v peterburg', 'mne nuzhen bilet v sankt-peterburg', 'mne nuzhen bilet v sankt peterburg'], hint: 'Мне нужен, then билет and the place.' } },
      { translate: { ask: 'Write in Russian: Is there anything cheaper?', accept: ['Есть что-нибудь дешевле?', 'Есть что-то дешевле?', 'est chto-nibud deshevle', 'est chto nibud deshevle', 'est chto-to deshevle', 'est chto to deshevle'], hint: 'Есть, then что-нибудь and a comparative.' } },
      {
        listen: {
          text: 'Верхняя полка дешевле.',
          ask: 'What does she say?',
          replies: ['The lower bunk is cheaper', 'The upper bunk is better', 'The upper bunk is cheaper'],
          right: 2,
          why: 'VYER-khnyah-yah POHL-kah dee-SHEV-lyeh: верхняя полка is the upper bunk, and дешевле is cheaper.',
        },
      },
      {
        note: {
          prompt: 'Write the questions you would ask at a ticket window, in Russian: what you need, advice, something cheaper, and the details to check.',
          example: 'Мне нужен билет на субботу. Что вы посоветуете?',
        },
      },
      { pause: PAUSE },
      { say: 'Next lesson: a formal email, with a plan, an opinion and a question in it.' },
    ],
    recap: [
      'Say what you need: Мне нужен билет на субботу. Ask advice: Что вы посоветуете? Какой лучше?',
      'Compare options with удобнее, дешевле and самый дешёвый, then ask Есть что-нибудь дешевле?',
      'Check five details: name as in the passport, date, train, carriage, place. Read the total before paying.',
      'Keep ticket codes and passport photos private. Buy only from the railway’s own site or a window.',
    ],
    words: [
      { term: 'билет', means: 'ticket', say: 'bee-LYET' },
      { term: 'вагон', means: 'train carriage', say: 'vah-GOHN' },
      { term: 'место', means: 'place, seat', say: 'MYEH-stah' },
      { term: 'полка', means: 'bunk, shelf', say: 'POHL-kah' },
      { term: 'нижняя, верхняя', means: 'lower, upper', say: 'NEE-zhnyah-yah, VYER-khnyah-yah' },
      { term: 'паспорт', means: 'passport', say: 'PAHS-pahrt' },
      { term: 'посоветуете', means: 'you would advise', say: 'pah-sah-VYEH-too-yeh-tyeh' },
      { term: 'удобнее', means: 'more comfortable', say: 'oo-DOHB-nee-yeh' },
      { term: 'обычно', means: 'usually', say: 'ah-BYCH-nah' },
      { term: 'Петербург', means: 'Petersburg', say: 'pee-tyer-BOORK' },
    ],
    homework: {
      deed: 'Plan a train trip in Russian without buying anything',
      how: '1. Open the Russian Railways site, or any train timetable if it does not open where you are. 2. Pick two cities and write down three trains: number, departure time and a price for each class. 3. Write three Russian comparisons (дешевле, удобнее, самый …) and say which you would choose, with Если … and the future. 4. Do not buy anything. Keep your notes or a screenshot. If no site works, use an invented timetable and say so.',
      link: 'https://www.rzd.ru',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'russ202-12',
    title: 'A formal email: a plan, an opinion and a question',
    minutes: 14,
    goals: [
      'Put an email in order: subject, greeting, body, closing',
      'Use a plan, an opinion, a comparison and если in one message',
      'Keep the tone formal, brief and honest about your level',
    ],
    steps: [
      {
        say: 'Здравствуйте! Your last case is a formal email: how you ask in writing for something from a stranger. It uses this whole class.',
        board: {
          title: 'RUSS 202 · On the Job: Email',
          lines: [
            'The case: write to a course coordinator',
            'The parts: subject, greeting, body, closing',
            'A plan, an opinion, a comparison, если',
            'Formal вы, brief, honest',
          ],
        },
      },
      { say: 'A Russian email has fixed parts: a subject line, Тема; a greeting; a short body; a closing with your name. Brief is polite.' },
      {
        say: 'Greet by first name and patronymic, like the name card on the wall: Здравствуйте, Анна Сергеевна! Use вы with a stranger.',
        board: {
          title: 'Parts of an email',
          lines: [
            'Тема: Вопрос о курсе',
            'Здравствуйте, Анна Сергеевна!',
            '(who you are, your plan, your question)',
            'С уважением, Иван Смит',
          ],
        },
      },
      { phrase: { text: 'Здравствуйте, Анна Сергеевна!', say: 'ZDRAHST-vooy-tyeh, AH-nah syer-GYEH-yev-nah', means: 'Hello, Anna Sergeyevna!' } },
      { say: 'Say who you are in one line. Меня зовут Иван, я учу русский язык. Then your plan: Я собираюсь приехать в июле, I am planning to come in July.' },
      { phrase: { text: 'Я собираюсь приехать в июле.', say: 'ya sah-bee-RAH-yoos pree-YEH-khaht v ee-YOO-lyeh', means: 'I am planning to come in July.' } },
      { say: 'Ask politely with Подскажите, пожалуйста, could you tell me. It is softer than a bare question. Подскажите, пожалуйста, сколько стоит курс?' },
      { phrase: { text: 'Подскажите, пожалуйста, сколько стоит курс?', say: 'pahd-skah-ZHEE-tyeh, pah-ZHAH-loo-sta, SKOHL-kah STOH-eet koors', means: 'Could you tell me how much the course costs?' } },
      {
        say: 'An opinion and an if make the email sound thoughtful. Мне кажется, лучше в июле, потому что тепло. Если будет место, я запишусь, I will sign up.',
        board: {
          title: 'The body',
          lines: [
            'Мне кажется, лучше в июле, потому что тепло.',
            'Если будет место, я запишусь.',
            'Июль дешевле, чем август? (a comparison)',
            'Заранее спасибо!',
          ],
        },
      },
      { phrase: { text: 'Если будет место, я запишусь.', say: 'YEH-slee BOO-dyet MYEH-stah, ya zah-pee-SHOOS', means: 'If there is a place, I will sign up.' } },
      { say: 'Add one comparison if it helps: Июль дешевле, чем август? is a fair question about price. Questions beat guesses in a first email.' },
      { say: 'Close warmly: Заранее спасибо!, thanks in advance. Then С уважением and your name: the standard formal ending, like “Sincerely.”' },
      { say: 'Be honest that you are learning: Извините за ошибки, I am sorry for the mistakes. People read effort kindly, and it makes them write back more simply.' },
      { say: 'If the answer is fast and long, do not panic. Read it twice, look up the new words, and reply short: Спасибо за ответ!' },
      {
        say: 'Check three things before you send. Names and dates are what you meant. Every plan has the right future. The tone is formal: вы, no slang, no emoji.',
        board: {
          title: 'Before you send',
          lines: [
            'Names and dates: what you meant?',
            'Every plan in the right future?',
            'Formal вы, no slang, no emoji?',
            'Read it aloud once.',
          ],
        },
      },
      { speak: { text: 'Заранее спасибо!', say: 'zah-RAH-nyeh spah-SEE-bah', means: 'Thanks in advance!' } },
      { speak: { text: 'С уважением, Иван.', say: 's oo-vah-ZHEH-nee-yem, ee-VAHN', means: 'Sincerely, Ivan.' } },
      { speak: { text: 'Извините за ошибки.', say: 'eez-vee-NEE-tyeh zah ah-SHEEB-kee', means: 'I am sorry for the mistakes.' } },
      {
        check: {
          ask: 'Which closing suits a first formal email?',
          replies: ['Пока!', 'Увидимся!', 'С уважением, Иван'],
          right: 2,
          why: 'С уважением is the standard formal ending. Пока and Увидимся are casual, for friends.',
        },
      },
      {
        check: {
          ask: 'Which sentence says that if there is a place, you will sign up?',
          replies: ['Если есть место, я записываюсь', 'Если будет место, я запишусь', 'Если был место, я записался'],
          right: 1,
          why: 'Russian puts the future after если, and signing up once is a done verb: запишусь. The others use the present or the past.',
        },
      },
      {
        lab: {
          title: 'An email cut into pieces',
          at: 0,
          intro: 'Come to the demonstration table. A printed email lies in cut-up strips. Put them back in order, as a clerk would.',
          steps: [
            { do: 'Look at the strips', see: 'Four strips: «Здравствуйте, Анна Сергеевна!», «С уважением, Иван», «Я собираюсь приехать в июле.» and «Тема: Вопрос о курсе».' },
            {
              do: 'Find the top strip',
              ask: 'Which strip goes at the very top?',
              replies: ['С уважением, Иван', 'Тема: Вопрос о курсе', 'Заранее спасибо!'],
              right: 1,
              why: 'The subject line, Тема, comes first, before the greeting.',
            },
            {
              do: 'Place the greeting',
              ask: 'Which strip goes right after the subject?',
              replies: ['Здравствуйте, Анна Сергеевна!', 'Я собираюсь приехать в июле.', 'С уважением, Иван'],
              right: 0,
              why: 'The greeting follows the subject and opens the message itself.',
            },
            {
              do: 'Find the plan',
              ask: 'Which strip is the plan?',
              replies: ['Подскажите, пожалуйста', 'Заранее спасибо', 'Я собираюсь приехать в июле'],
              right: 2,
              why: 'Я собираюсь and an infinitive says what you are planning: to come in July.',
            },
          ],
          record: 'Write the whole email in order, with all four parts and a question.',
          after: 'The strips lie in order. A clear message is half a good answer.',
        },
      },
      { translate: { ask: 'Write in Russian: I am planning to come in July.', accept: ['Я собираюсь приехать в июле', 'Собираюсь приехать в июле', 'ya sobirayus priekhat v iyule', 'sobirayus priekhat v iyule', 'ya sobirayus priehat v iyule', 'sobirayus priehat v iyule'], hint: 'Я собираюсь and a done infinitive.' } },
      { translate: { ask: 'Write in Russian: Thanks in advance.', accept: ['Заранее спасибо', 'Заранее благодарю', 'zaranee spasibo', 'zaranee blagodaryu'], hint: 'Заранее and the word for thanks.' } },
      {
        listen: {
          text: 'Извините за ошибки.',
          ask: 'What does he say?',
          replies: ['I am sorry for the mistakes', 'Thank you for the help', 'Excuse me, where is it?'],
          right: 0,
          why: 'eez-vee-NEE-tyeh zah ah-SHEEB-kee: извините is I am sorry, and ошибки are mistakes.',
        },
      },
      {
        explain: {
          ask: 'Explain the parts of a formal Russian email and what goes in each.',
          look: ['тема', 'здравствуйте', 'с уважением', 'вы'],
          model: 'It has a subject line, Тема, then a greeting with the name and patronymic, a short body with my plan, opinion and question, and a closing, С уважением, with my name. I use вы throughout.',
        },
      },
      { pause: PAUSE },
      { say: 'Next, unit four: your project. A short talk in Russian, planned, made, tested and shared.' },
    ],
    recap: [
      'An email has a subject (Тема), a greeting by name and patronymic, a short body, and a closing with your name.',
      'Say who you are, then your plan (Я собираюсь …), your opinion (Мне кажется …), your question (Подскажите, пожалуйста …).',
      'Use если and the future: Если будет место, я запишусь. Close with Заранее спасибо and С уважением.',
      'Stay formal with вы, be brief, and say honestly: Извините за ошибки.',
    ],
    words: [
      { term: 'тема', means: 'subject (of an email)', say: 'TYEH-mah' },
      { term: 'здравствуйте', means: 'hello (formal)', say: 'ZDRAHST-vooy-tyeh' },
      { term: 'с уважением', means: 'sincerely', say: 's oo-vah-ZHEH-nee-yem' },
      { term: 'заранее спасибо', means: 'thanks in advance', say: 'zah-RAH-nyeh spah-SEE-bah' },
      { term: 'извините за ошибки', means: 'sorry for the mistakes', say: 'eez-vee-NEE-tyeh zah ah-SHEEB-kee' },
      { term: 'подскажите', means: 'could you tell me', say: 'pahd-skah-ZHEE-tyeh' },
      { term: 'записаться', means: 'to sign up (finish)', say: 'zah-pee-SAHT-sya' },
      { term: 'курс', means: 'course', say: 'koors' },
      { term: 'июль', means: 'July', say: 'ee-YOOL' },
      { term: 'тепло', means: 'warm', say: 'tyep-LOH' },
    ],
    homework: {
      deed: 'Write a formal email in Russian and save it as a draft',
      how: '1. Imagine writing to a language school, a host or an office you might really contact. 2. Write it in Russian with a subject, a greeting, a plan with Я собираюсь, an opinion with потому что, one comparison, one если sentence, a polite question, and a closing. 3. Check each form in Wiktionary and read it aloud. 4. Save it as a draft or a document. Send it only to a real, willing reader, and leave out personal details.',
      link: 'https://en.wiktionary.org',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'russ202-13',
    title: 'Your project: plan a two-minute talk in Russian',
    minutes: 14,
    goals: [
      'Choose a real topic and a real or imagined listener',
      'Outline a talk in four parts that uses this whole class',
      'Write the checklist you will test your talk against',
    ],
    steps: [
      {
        say: 'Здравствуйте! For four lessons you will build one thing, and you keep it: a recorded two-minute talk in Russian. Today you plan it.',
        board: {
          title: 'RUSS 202 · Your Project: Plan It',
          lines: [
            'A two-minute talk, recorded in Russian',
            'Plans, likes and needs, opinion, if',
            'Four sittings: plan, make, check, show',
            'It is yours to keep',
          ],
        },
      },
      { say: 'Why a talk? It uses everything in this class: both futures, the “to me” seat, opinions, comparing and если. And you can play it for a real person.' },
      {
        say: 'Choose one topic from your real life, so you have something to say. A trip, a weekend, a move, a new course. Pick it today and stay with it.',
        board: {
          title: 'Choose a topic',
          lines: [
            'A train trip to see a friend',
            'Next weekend in my town',
            'Starting a new course or job',
            'A birthday I am planning',
          ],
        },
      },
      { say: 'Choose a listener too, real or imagined. Decide ты or вы now. A friend is ты, a stranger or a teacher is вы. If you are unsure, use вы.' },
      { say: 'A two-minute talk is about fifteen short sentences, if each takes you eight seconds or so. Short sentences are easier to say and to follow.' },
      {
        solve: {
          title: 'How many sentences?',
          prompt: 'Each short sentence takes you about 8 seconds to say. How many sentences fit in two minutes?',
          answer: 15,
          hints: ['Two minutes is 120 seconds.', 'Divide 120 by 8.'],
          solution: '2 minutes = 120 seconds. 120 ÷ 8 = 15 sentences.',
          after: 'Fifteen is your target. Fewer is fine, and more is too many.',
        },
      },
      {
        say: 'Outline it in four parts: your plans, what you like and need, your opinion with a comparison, then an if and a question for your listener.',
        board: {
          title: 'Four parts',
          lines: [
            '1. Plans: four sentences, the right futures',
            '2. Likes and needs: three with мне',
            '3. Opinion and comparison: four, with a reason',
            '4. If and a question: four, last one a question',
          ],
        },
      },
      { phrase: { text: 'Сначала я расскажу о планах.', say: 'SNAH-chah-lah ya rahs-skah-ZHOO ah PLAH-nahkh', means: 'First I will tell about my plans.' } },
      { phrase: { text: 'Потом я скажу, что я думаю.', say: 'pah-TOHM ya skah-ZHOO, shtoh ya DOO-mah-yoo', means: 'Then I will say what I think.' } },
      { phrase: { text: 'В конце у меня вопрос.', say: 'v kahn-TSEH oo mee-NYAH vahp-ROHS', means: 'At the end I have a question.' } },
      { phrase: { text: 'Мой план — поехать в Петербург.', say: 'moy plahn pah-YEH-khaht f pee-tyer-BOORK', means: 'My plan is to go to Petersburg.' } },
      { say: 'List ten words you will need and do not know yet. Look each up in Wiktionary and write it with its stress. Wrong stress hides a word.' },
      {
        say: 'Write your checklist now, so you can test your talk later. It should hold these items, and you will tick them in lesson fifteen.',
        board: {
          title: 'Your checklist',
          lines: [
            '☐ Two futures, chosen on purpose',
            '☐ Three sentences with мне',
            '☐ Two opinions, each with потому что',
            '☐ Two comparisons, one если, one question',
          ],
        },
      },
      { say: 'Think of your listener’s questions. What would they ask about your plan? Answering one inside the talk makes it feel like a conversation.' },
      { say: 'A plan with no date is a wish. Put the four sittings in your calendar now: plan today, make it, check it, show it. Each is about thirty minutes.' },
      { say: 'And be kind to yourself. You are not trying to sound like a native speaker. You are trying to be clear, correct and complete. That is enough.' },
      { speak: { text: 'Это мой план на июль.', say: 'EH-tah moy plahn nah ee-YOOL', means: 'This is my plan for July.' } },
      { speak: { text: 'Мне кажется, это хороший план.', say: 'mnyeh kah-ZHEH-tsya, EH-tah khah-ROH-shee plahn', means: 'I think it is a good plan.' } },
      { speak: { text: 'А ты как думаешь?', say: 'ah ty kahk DOO-mah-yesh', means: 'And what do you think?' } },
      {
        check: {
          ask: 'You have a long list of ideas for the talk. What is the best way to start?',
          replies: ['Write about everything, then cut it down', 'Pick one real topic and stay with it', 'Wait until your Russian is perfect'],
          right: 1,
          why: 'One real topic gives you something to say and keeps the talk to two minutes. Waiting for perfect Russian means never starting.',
        },
      },
      {
        check: {
          ask: 'Which sentence belongs in part four, the if and the question?',
          replies: ['Мне нужен билет на субботу', 'Я с вами не совсем согласен', 'Если ты приедешь, мы пойдём в музей. А ты как думаешь?'],
          right: 2,
          why: 'It has если with a future and ends with a question. The first belongs to likes and needs, and the second to an opinion.',
        },
      },
      {
        lab: {
          title: 'Sorting the plan cards',
          at: 0,
          intro: 'Come to the demonstration table. Four cards lie on it, one for each part of the talk, with slips of Russian to sort.',
          steps: [
            { do: 'Read the four cards', see: 'The cards say: Plans · Likes and needs · Opinion and comparison · If and a question. A pile of slips lies beside them.' },
            {
              do: 'Place the first slip',
              ask: 'The slip says «Я куплю билет в субботу.» Which card?',
              replies: ['Plans', 'Opinion and comparison', 'If and a question'],
              right: 0,
              why: 'Куплю билет is a finished action in the future: a plan.',
            },
            {
              do: 'Place the second slip',
              ask: 'The slip says «Мне нужна нижняя полка.» Which card?',
              replies: ['Opinion and comparison', 'Likes and needs', 'Plans'],
              right: 1,
              why: 'Мне нужна is the “to me” seat, and it states a need.',
            },
            {
              do: 'Place the third slip',
              ask: 'The slip says «Мне кажется, поезд лучше, чем самолёт.» Which card?',
              replies: ['Likes and needs', 'Plans', 'Opinion and comparison'],
              right: 2,
              why: 'Мне кажется opens an opinion, and лучше, чем is the comparison.',
            },
            {
              do: 'Place the last slip',
              ask: 'The slip says «Если будет дождь, мы останемся дома. А ты как думаешь?» Which card?',
              replies: ['If and a question', 'Plans', 'Likes and needs'],
              right: 0,
              why: 'It has если with the future and ends with a question to the listener.',
            },
          ],
          record: 'Write your four-part outline, with one Russian sentence for each part.',
          after: 'The cards stand in a row. A talk with four parts is a talk you can finish.',
        },
      },
      { translate: { ask: 'Write in Russian: First I will tell about my plans.', accept: ['Сначала я расскажу о планах', 'Сначала я расскажу о своих планах', 'Сначала расскажу о планах', 'snachala ya rasskazhu o planakh', 'snachala rasskazhu o planakh', 'snachala ya rasskazhu o svoikh planakh'], hint: 'Сначала, then the done future расскажу and о планах.' } },
      { translate: { ask: 'Write in Russian: At the end I have a question.', accept: ['В конце у меня вопрос', 'В конце у меня есть вопрос', 'v kontse u menya vopros', 'v kontse u menya est vopros'], hint: 'В конце, then у меня and the thing you have.' } },
      {
        listen: {
          text: 'Потом я скажу, что я думаю.',
          ask: 'What will she do next?',
          replies: ['Ask a question', 'Say goodbye', 'Tell what she thinks'],
          right: 2,
          why: 'pah-TOHM ya skah-ZHOO, shtoh ya DOO-mah-yoo: потом is then, and что я думаю is what I think.',
        },
      },
      {
        note: {
          prompt: 'Write your project plan: your topic, who will listen, and one Russian sentence for each of the four parts.',
          example: 'Тема: поездка к другу. Слушатель: Маша. Я поеду в Петербург.',
        },
      },
      { pause: PAUSE },
      { say: 'Next lesson: you write the script from this outline, practise it aloud and record take one.' },
    ],
    recap: [
      'Your project is a two-minute recorded talk in Russian, about fifteen short sentences, on a real topic from your life.',
      'Four parts: plans, likes and needs, opinion with a comparison, and an if with a question for the listener.',
      'Decide the listener and ты or вы now, list ten words with their stress, and write your checklist.',
      'Put the four sittings in your calendar. Aim to be clear, correct and complete, not to sound native.',
    ],
    words: [
      { term: 'сначала', means: 'first, at first', say: 'SNAH-chah-lah' },
      { term: 'потом', means: 'then, afterward', say: 'pah-TOHM' },
      { term: 'расскажу', means: 'I will tell', say: 'rahs-skah-ZHOO' },
      { term: 'скажу', means: 'I will say', say: 'skah-ZHOO' },
      { term: 'план', means: 'plan', say: 'plahn' },
      { term: 'в конце', means: 'at the end', say: 'v kahn-TSEH' },
      { term: 'вопрос', means: 'question', say: 'vahp-ROHS' },
      { term: 'хороший', means: 'good', say: 'khah-ROH-shee' },
      { term: 'тема', means: 'topic, subject', say: 'TYEH-mah' },
      { term: 'поехать', means: 'to go (by vehicle)', say: 'pah-YEH-khaht' },
    ],
    homework: {
      deed: 'Plan your two-minute Russian talk: topic, listener, outline',
      how: '1. Choose a topic from your real life and write it at the top of a page, in English and in Russian. 2. Name your listener, real or imagined, and decide ты or вы. 3. Write the four part headings with one Russian sentence under each. 4. Write your checklist and ten words to look up, with their stress marks. Keep the page: it is the first piece of your project.',
      link: 'https://en.wiktionary.org',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'russ202-14',
    title: 'Your project: write the script and record take one',
    minutes: 14,
    goals: [
      'Turn the outline into short sentences joined by small words',
      'Mark stress and practise the script aloud',
      'Record a first take on your phone',
    ],
    steps: [
      {
        say: 'Здравствуйте! Today you make the thing. Write the script from your outline, practise it aloud and record a first take. It will not be perfect.',
        board: {
          title: 'RUSS 202 · Your Project: Make It',
          lines: [
            'Script: short sentences, one idea each',
            'Join them: сначала, потом, но, поэтому',
            'Practise aloud, with the stress marked',
            'Record take one',
          ],
        },
      },
      { say: 'Write short sentences with one idea each. Long sentences lose a learner. Subject, verb, one more piece. If a sentence has three commas, cut it in two.' },
      {
        say: 'Join sentences with the small words you know: сначала, потом, а, но, потому что. Add поэтому, so. It gives a result, where потому что gives a reason.',
        board: {
          title: 'Small connectors',
          lines: [
            'Сначала …, потом …',
            'Мне нравится чай, а ему кофе.',
            'Дорого, но хорошо.',
            '…, потому что … (reason)   …, поэтому … (result)',
          ],
        },
      },
      { phrase: { text: 'Было холодно, поэтому я остался дома.', say: 'BY-lah KHOH-lahd-nah, pah-EH-tah-moo ya ah-STAHL-sya DOH-mah', means: 'It was cold, so I stayed home.' } },
      { phrase: { text: 'Сначала я куплю билет, потом позвоню Маше.', say: 'SNAH-chah-lah ya koop-LYOO bee-LYET, pah-TOHM pahz-vah-NYOO MAH-sheh', means: 'First I will buy a ticket, then call Masha.' } },
      { say: 'Give it a start and a finish. Start: Здравствуйте, меня зовут Иван. End: Спасибо за внимание. The ends make it a talk, not a list.' },
      { phrase: { text: 'Здравствуйте, меня зовут Иван.', say: 'ZDRAHST-vooy-tyeh, mee-NYAH zah-VOOT ee-VAHN', means: 'Hello, my name is Ivan.' } },
      { phrase: { text: 'Спасибо за внимание!', say: 'spah-SEE-bah zah vnee-MAH-nee-yeh', means: 'Thank you for your attention!' } },
      { say: 'Read your script as a listener would. Do two sentences say the same thing? Cut one. Is a word hard to say? Swap it for one you can say.' },
      { say: 'Numbers and times trip people up. Write them in words you can say: в пятницу, в три часа. Say each one twice before you go on.' },
      { say: 'Mark the stress on every word you are unsure of, in capitals or with an accent. Wiktionary shows it. Say each hard word three times first.' },
      {
        say: 'Practise aloud before recording. Say each sentence alone, then two together, then the whole script. Slow is fine. Clear beats fast.',
        board: {
          title: 'Practise in steps',
          lines: [
            'One sentence alone',
            'Two sentences together',
            'The whole script',
            'Slow is fine: clear beats fast',
          ],
        },
      },
      { say: 'Do not read flat from the page. Keep your four headings on a card and glance at it. Your voice drops after a statement and rises on a question.' },
      {
        say: 'Record on your phone in a quiet room, the phone a hand’s width from your mouth. Make a ten-second test, listen, then record the whole talk.',
        board: {
          title: 'Recording',
          lines: [
            'Quiet room, phone a hand’s width away',
            'A ten-second test, then listen',
            'One whole take, no stopping',
            'Save it with the script',
          ],
        },
      },
      { say: 'Do not stop to fix mistakes midway. Keep going to the end and note the weak places. You fix them next lesson. A first take is made to be improved.' },
      { speak: { text: 'Мне нравится этот план.', say: 'mnyeh NRAH-veet-sya EH-tot plahn', means: 'I like this plan.' } },
      { speak: { text: 'Потом я напишу Маше.', say: 'pah-TOHM ya nah-pee-SHOO MAH-sheh', means: 'Then I will write to Masha.' } },
      { speak: { text: 'Я думаю, что это хороший план.', say: 'ya DOO-mah-yoo, shtoh EH-tah khah-ROH-shee plahn', means: 'I think this is a good plan.' } },
      {
        check: {
          ask: 'Which connector gives a RESULT, as in “It was cold, so I stayed home”?',
          replies: ['потому что', 'но', 'поэтому'],
          right: 2,
          why: 'Поэтому means so, and introduces a result. Потому что gives the reason, and но means but.',
        },
      },
      {
        check: {
          ask: 'What is the best way to record take one?',
          replies: ['Stop and redo every sentence that goes wrong', 'Keep going to the end and note the weak places', 'Read as fast as you can to save time'],
          right: 1,
          why: 'Finishing a whole take shows you the real talk. Stopping at every slip keeps you from ever hearing it whole.',
        },
      },
      {
        lab: {
          title: 'Kostya hears a draft',
          at: 2,
          intro: 'Come to the train compartment. Kostya has a pencil and agrees to hear a rough draft and mark what is wrong.',
          steps: [
            { do: 'Read him your draft', see: 'Kostya listens with his head to one side. He underlines one sentence and reads it back, gently: «Завтра я буду купить билет.»' },
            {
              do: 'Find the fault',
              ask: 'What is wrong with «Завтра я буду купить билет»?',
              replies: ['Билет is feminine', 'Буду cannot go with the done verb купить', 'Завтра is the past'],
              right: 1,
              why: 'Буду goes only with the doing verb. A finished purchase needs the done future: куплю.',
            },
            {
              do: 'Fix an agreement',
              ask: 'He marks «Мне нравится эти книги.» What is the fix?',
              replies: ['Я нравятся эти книги', 'Мне нравятся эти книги', 'Мне нравится эти книгу'],
              right: 1,
              why: 'The person stays мне, and the verb follows the plural thing: нравятся.',
            },
            {
              do: 'Choose an ending',
              ask: 'Which is a better close for a talk?',
              replies: ['Пока, пока, пока', 'И всё.', 'Спасибо за внимание!'],
              right: 2,
              why: 'Спасибо за внимание is the polite, standard ending for a talk.',
            },
          ],
          record: 'Write your whole script in short sentences, then read it aloud twice.',
          after: 'Kostya hands back the pencil. A draft that is marked is a draft that is going somewhere.',
        },
      },
      { translate: { ask: 'Write in Russian: It was cold, so I stayed home.', accept: ['Было холодно, поэтому я остался дома', 'Было холодно, поэтому я осталась дома', 'Было холодно, поэтому остался дома', 'Было холодно, поэтому осталась дома', 'bylo kholodno poetomu ya ostalsya doma', 'bylo kholodno poetomu ya ostalas doma', 'bylo holodno poetomu ya ostalsya doma', 'bylo holodno poetomu ya ostalas doma', 'bylo kholodno poetomu ya ostalsia doma'], hint: 'Было холодно, then поэтому and a past verb.' } },
      { translate: { ask: 'Write in Russian: Thank you for your attention.', accept: ['Спасибо за внимание', 'spasibo za vnimanie', 'spasibo za vnimaniye'], hint: 'Спасибо за and the word for attention.' } },
      {
        listen: {
          text: 'Сначала я куплю билет.',
          ask: 'What will she do first?',
          replies: ['Call a friend', 'Buy a ticket', 'Write a letter'],
          right: 1,
          why: 'SNAH-chah-lah ya koop-LYOO bee-LYET: сначала is first, and куплю билет is I will buy a ticket.',
        },
      },
      {
        explain: {
          ask: 'Explain how you turn an outline into a script you can say aloud, and how you record a first take.',
          look: ['short', 'stress', 'aloud', 'take'],
          model: 'I write short sentences, one idea each, and join them with сначала, потом, но and поэтому. I mark the stress, practise aloud, and record a whole take without stopping to fix it.',
        },
      },
      { pause: PAUSE },
      { say: 'Next lesson: you check take one against your list, fix the mistakes that matter, ask a person for feedback and record take two.' },
    ],
    recap: [
      'Write short sentences, one idea each, and join them with сначала, потом, но, потому что (reason) and поэтому (result).',
      'Open with Здравствуйте, меня зовут … and end with Спасибо за внимание.',
      'Mark stress, practise aloud in pieces, and speak from a card of headings rather than reading flat.',
      'Record take one in a quiet room without stopping, and keep it. It is meant to be improved.',
    ],
    words: [
      { term: 'поэтому', means: 'so, therefore', say: 'pah-EH-tah-moo' },
      { term: 'но', means: 'but', say: 'noh' },
      { term: 'внимание', means: 'attention', say: 'vnee-MAH-nee-yeh' },
      { term: 'холодно', means: 'cold', say: 'KHOH-lahd-nah' },
      { term: 'остался', means: 'I stayed (m)', say: 'ah-STAHL-sya' },
      { term: 'дома', means: 'at home', say: 'DOH-mah' },
      { term: 'меня зовут', means: 'my name is', say: 'mee-NYAH zah-VOOT' },
      { term: 'потому что', means: 'because', say: 'pah-tah-MOO shtoh' },
      { term: 'куплю', means: 'I will buy', say: 'koop-LYOO' },
      { term: 'напишу', means: 'I will write (finish)', say: 'nah-pee-SHOO' },
    ],
    homework: {
      deed: 'Write the script and record take one of your Russian talk',
      how: '1. From your outline, write about fifteen short sentences in Russian, joined with сначала, потом, но and поэтому. 2. Mark the stress on the hard words with Wiktionary’s help. 3. Practise aloud three times. 4. Record take one on your phone in a quiet room, listen once, and save it with your script. Do not delete it.',
      link: 'https://en.wiktionary.org',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'russ202-15',
    title: 'Your project: check it, fix it, record take two',
    minutes: 14,
    goals: [
      'Listen back with a checklist and hunt the usual mistakes',
      'Ask one real person one useful question',
      'Fix the mistakes that matter and record take two',
    ],
    steps: [
      {
        say: 'Здравствуйте! Today you do what professionals do: check the work against a list, fix it, ask someone and make it again. Improving is most of making.',
        board: {
          title: 'RUSS 202 · Your Project: Improve It',
          lines: [
            'Listen back with your checklist',
            'Hunt the usual mistakes',
            'Ask one person one question',
            'Record take two',
          ],
        },
      },
      { say: 'First listen to take one with your checklist and a pen. Tick each item you hear. Do not judge yet. Just count what is there and what is missing.' },
      {
        say: 'Then read your script for the usual mistakes. The same four cause most trouble in this class, and you can hunt them one at a time.',
        board: {
          title: 'Mistakes to hunt',
          lines: [
            'Aspect: буду with a done verb ✗',
            'Мне: я instead of мне; нужен or нужна by gender',
            'Если with the present for a future plan ✗',
            'Comma before чем and before что',
          ],
        },
      },
      { say: 'A machine translator can help you check a word, but it can pick the wrong aspect and it ignores stress. Check names, numbers and endings yourself.' },
      { say: 'Ask one person for feedback, with one real question, not “was it good?” Try Вам всё понятно? A listener can be a friend, a tutor or a partner.' },
      { phrase: { text: 'Вам всё понятно?', say: 'vahm fsyo pah-NYAHT-nah', means: 'Is everything clear to you?' } },
      { phrase: { text: 'Что вам непонятно?', say: 'shtoh vahm nee-pah-NYAHT-nah', means: 'What is unclear to you?' } },
      { say: 'If no listener is free, let time be one. Put the recording away for a day and listen again. You hear errors you missed while it was fresh.' },
      {
        say: 'Take feedback gracefully. Say Спасибо за помощь and write down what the listener said. Do not argue. Ask Что вам непонятно? and listen.',
        board: {
          title: 'Taking feedback',
          lines: [
            'Спасибо за помощь!',
            'Что вам непонятно?',
            'Write it down. Do not argue.',
            'Fix one or two things',
          ],
        },
      },
      { phrase: { text: 'Спасибо за помощь!', say: 'spah-SEE-bah zah POH-mahshch', means: 'Thank you for your help!' } },
      { phrase: { text: 'Я исправлю ошибку.', say: 'ya ees-PRAHV-lyoo ah-SHEEB-koo', means: 'I will fix the mistake.' } },
      {
        solve: {
          title: 'How much better is take two?',
          prompt: 'Suppose your checklist has 10 items. Take one met 6 of them, and take two met 9. How many more items did take two meet?',
          answer: 3,
          hints: ['Subtract the items met in take one from take two.', 'Take two met 9, take one met 6.'],
          solution: '9 − 6 = 3. Take two met three more items, a clear gain from a few fixes.',
          after: 'Small gains add up. Three items is a real improvement.',
        },
      },
      { say: 'Sort what you found into two piles: mistakes that stop people understanding you, and small ones. Fix the first pile first.' },
      {
        say: 'Change only one or two things per take. If you fix twelve at once, you cannot tell what helped. Fix aspect first, then agreement, then the rest.',
        board: {
          title: 'One change at a time',
          lines: [
            '1. Aspect first',
            '2. Then agreement: мне, нужен, нужна',
            '3. Then the rest',
            'Record again, then compare',
          ],
        },
      },
      { say: 'Compare the two takes: same script, phone and room. Listen for a clearer ending, a steadier pace and fewer pauses before verbs.' },
      { say: 'Now record take two. Stand if you can, because a standing voice carries better. A small smile changes how you sound, and listeners can hear it.' },
      { speak: { text: 'Мне надо исправить ошибку.', say: 'mnyeh NAH-dah ees-PRAH-veet ah-SHEEB-koo', means: 'I have to fix the mistake.' } },
      { speak: { text: 'Вторая запись лучше.', say: 'ftah-RAH-yah ZAH-pees LOOCH-sheh', means: 'The second recording is better.' } },
      { speak: { text: 'Теперь это намного понятнее.', say: 'tee-PYEHR EH-tah nah-MNOH-gah pah-NYAHT-nee-yeh', means: 'Now this is much clearer.' } },
      {
        check: {
          ask: 'You hear six mistakes in take one. What is the best plan for take two?',
          replies: ['Skip fixing and send it', 'Fix all six and add ten new sentences', 'Fix the one or two that matter most, record again, compare'],
          right: 2,
          why: 'One or two fixes per take show what helped. Fixing everything at once muddles the result, and sending an unchecked take wastes the lesson.',
        },
      },
      {
        check: {
          ask: 'Which question to a listener gets the most useful feedback?',
          replies: ['Was it good?', 'Is everything clear? Where did you get lost?', 'Do you like me?'],
          right: 1,
          why: 'A specific question gets a specific answer. “Was it good?” usually gets a polite yes.',
        },
      },
      {
        lab: {
          title: 'Lyudmila Petrovna marks a draft',
          at: 1,
          intro: 'Come to the samovar table. Lyudmila Petrovna has read a rough draft and is going over it with a pencil and a glass of tea.',
          steps: [
            { do: 'Hear her read it', see: 'She reads aloud: «Завтра я буду напишу письмо. Мне нужен вода.» She shakes her head kindly and underlines two places.' },
            {
              do: 'Find the first fault',
              ask: 'What is wrong with «Я буду напишу письмо»?',
              replies: ['Письмо is feminine', 'Буду cannot go with the done verb напишу', 'Завтра needs the past'],
              right: 1,
              why: 'Буду goes with the doing verb, and напишу already is the future. Say Я напишу письмо.',
            },
            {
              do: 'Fix the second',
              ask: 'Вода is feminine. Fix «Мне нужен вода».',
              replies: ['Мне нужен воду', 'Мне нужна вода', 'Мне нужно вода'],
              right: 1,
              why: 'Вода is feminine, so the needed word is нужна.',
            },
            {
              do: 'Hear her check',
              ask: 'She asks «Вам всё понятно?» What is she checking?',
              replies: ['Whether it is cheap', 'Whether it is clear to you', 'Whether it is finished'],
              right: 1,
              why: 'Вам всё понятно? asks if everything is clear to you.',
            },
          ],
          record: 'Write two mistakes you often make and the fix for each.',
          after: 'Lyudmila Petrovna pours you more tea. A mistake found is a mistake you will not make twice.',
        },
      },
      { translate: { ask: 'Write in Russian: Is everything clear to you?', accept: ['Вам всё понятно?', 'Вам все понятно?', 'Тебе всё понятно?', 'Тебе все понятно?', 'vam vsyo ponyatno', 'vam vse ponyatno', 'tebe vsyo ponyatno', 'tebe vse ponyatno'], hint: 'Вам, then всё and the word for clear.' } },
      { translate: { ask: 'Write in Russian: Thank you for your help.', accept: ['Спасибо за помощь', 'spasibo za pomoshch', 'spasibo za pomosch', 'spasibo za pomosh'], hint: 'Спасибо за and the word for help.' } },
      {
        listen: {
          text: 'Что вам непонятно?',
          ask: 'What does she ask?',
          replies: ['What do you need?', 'What is unclear to you?', 'What do you think?'],
          right: 1,
          why: 'shtoh vahm nee-pah-NYAHT-nah: что вам непонятно is what is unclear to you.',
        },
      },
      {
        note: {
          prompt: 'Write what feedback you got, the two changes you made, and the one thing you will fix next time.',
          example: 'Мне надо исправить буду + done verb. Я исправлю нужен и нужна.',
        },
      },
      { pause: PAUSE },
      { say: 'Next, the last lesson: finish your talk, show it and learn how to name it for a résumé, a portfolio and an interview.' },
    ],
    recap: [
      'Listen to take one with your checklist, tick what you hear, then read the script for the usual mistakes.',
      'Hunt four: буду with a done verb, я for мне or нужен and нужна by the wrong gender, the present after если, and a missing comma before чем or что.',
      'Ask one real question: Вам всё понятно? Take feedback gracefully with Спасибо за помощь.',
      'Fix one or two things per take, record again with the same script, and compare the two takes.',
    ],
    words: [
      { term: 'понятно', means: 'clear, understood', say: 'pah-NYAHT-nah' },
      { term: 'непонятно', means: 'unclear', say: 'nee-pah-NYAHT-nah' },
      { term: 'помощь', means: 'help', say: 'POH-mahshch' },
      { term: 'ошибка', means: 'mistake', say: 'ah-SHEEB-kah' },
      { term: 'исправить', means: 'to fix (finish)', say: 'ees-PRAH-veet' },
      { term: 'исправлю', means: 'I will fix', say: 'ees-PRAHV-lyoo' },
      { term: 'запись', means: 'recording', say: 'ZAH-pees' },
      { term: 'вторая', means: 'second (f)', say: 'ftah-RAH-yah' },
      { term: 'теперь', means: 'now', say: 'tee-PYEHR' },
      { term: 'понятнее', means: 'clearer', say: 'pah-NYAHT-nee-yeh' },
    ],
    homework: {
      deed: 'Check your Russian talk, get feedback and record take two',
      how: '1. Listen to take one with your checklist and tick the items. Count the mistakes. 2. Fix the one or two that matter most in your script. 3. Ask one real person, such as a friend, a tutor or a partner, Вам всё понятно? and note their answer. If nobody is free, wait a day and listen again. 4. Record take two. Keep both takes and write one line on what changed.',
      link: 'https://en.wiktionary.org',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'russ202-16',
    title: 'Your project: finish, show it, and what comes next',
    minutes: 14,
    goals: [
      'Finish and share your talk with a real listener',
      'Describe the project and your level honestly in a résumé line',
      'Choose what to learn next',
    ],
    steps: [
      {
        say: 'Здравствуйте! Last lesson. Today you finish your talk, show it, and learn to describe it honestly to a school or an employer.',
        board: {
          title: 'RUSS 202 · Your Project: Show It',
          lines: [
            'Finish: record the final take',
            'Show it to a real listener',
            'Name it: résumé, portfolio, interview',
            'Choose what to learn next',
          ],
        },
      },
      { say: 'Record your final take with the script and last time’s fixes. Aim for one clean take, not a perfect one. A clear two minutes is a finished project.' },
      { say: 'Then show it. Send it to a listener who agreed to hear it: a friend, a tutor or an exchange partner. Add a line in Russian: Мне важно ваше мнение.' },
      { phrase: { text: 'Мне важно ваше мнение.', say: 'mnyeh VAHZH-nah VAH-sheh MNYEH-nee-yeh', means: 'Your opinion matters to me.' } },
      {
        say: 'Мне понравилось means I liked it. In the past, нравится becomes понравился, понравилась, понравилось or понравились, matching the thing.',
        board: {
          title: 'Giving feedback',
          lines: [
            'Мне понравилось. — I liked it.',
            'Мне понравился план. — masculine thing',
            'Мне понравилась идея. — feminine thing',
            'Мне понравились слова. — plural things',
          ],
        },
      },
      { phrase: { text: 'Мне понравилось.', say: 'mnyeh pah-NRAH-vee-lahs', means: 'I liked it.' } },
      { phrase: { text: 'Мне понравился ваш план.', say: 'mnyeh pah-NRAH-veel-sya vahsh plahn', means: 'I liked your plan.' } },
      { say: 'Now describe it for a résumé. Be exact and modest. Many schools call this level A2: simple sentences about plans, likes and opinions.' },
      {
        say: 'A résumé line states the level and names the project, nothing more. Do not claim fluency you do not have. An honest line stays true in an interview.',
        board: {
          title: 'On a résumé',
          lines: [
            'Languages: Russian — elementary (about A2)',
            'Project: recorded two-minute talk, plans and opinions',
            'Method: script, checklist, two takes, listener feedback',
            'Never claim fluency you do not have',
          ],
        },
      },
      { say: 'A portfolio page holds three things: the script, the audio, and a note on what changed between takes. The note shows you can improve your work.' },
      {
        say: 'In an interview, keep it to thirty seconds: what you made, how you checked it, what you learned. Know the four points; don’t memorize words.',
        board: {
          title: 'Thirty seconds',
          lines: [
            '1. What: a two-minute Russian talk',
            '2. How: a checklist, two takes, one listener',
            '3. Learned: aspect and agreement take practice',
            '4. Next: reading and conversation',
          ],
        },
      },
      { say: 'Privacy: share the recording only with people who agreed to hear it. Leave out your address, your workplace and anything you’d not tell a stranger.' },
      { say: 'What next? RUSS 301 is Reading Real Russian: cases, handwriting, a menu, Pushkin. RUSS 302 is Conversation and Culture: ты and вы, names, toasts.' },
      { say: 'An official exam exists, called ТРКИ or TORFL, with levels from A1 up. You need not take it, but its levels are a fair map of what to learn.' },
      { say: 'Keep a habit. Ten minutes of Russian aloud each day beats three hours once a month. Record yourself monthly and hear how far you have come.' },
      { phrase: { text: 'До свидания, и спасибо!', say: 'dah svee-DAH-nee-yah, ee spah-SEE-bah', means: 'Goodbye, and thank you!' } },
      { speak: { text: 'Это мой проект.', say: 'EH-tah moy prah-YEKT', means: 'This is my project.' } },
      { speak: { text: 'Я учу русский язык.', say: 'ya oo-CHOO ROOS-kee yah-ZYK', means: 'I am learning Russian.' } },
      { speak: { text: 'Я хочу читать по-русски.', say: 'ya khah-CHOO chee-TAHT pah-ROOS-kee', means: 'I want to read in Russian.' } },
      {
        check: {
          ask: 'How should you state your Russian level on a résumé?',
          replies: ['Fluent, since I recorded a talk', 'Native-like', 'Elementary, about A2, with the project as evidence'],
          right: 2,
          why: 'An exact, modest level with proof is trusted. Fluent or native-like would be found out in the first conversation.',
        },
      },
      {
        check: {
          ask: 'What does a portfolio page for your talk hold?',
          replies: ['Only the audio', 'The script, the audio and a note on what changed between takes', 'Your home address and a photo of your passport'],
          right: 1,
          why: 'Script, audio and the note on what you changed show the work and your learning. Personal documents never belong there.',
        },
      },
      {
        lab: {
          title: 'Kostya listens to the final talk',
          at: 2,
          intro: 'Come to the train compartment. Kostya puts in a pair of earphones to hear your finished talk, and then he gives his verdict.',
          steps: [
            { do: 'Let him listen', see: 'Kostya nods along, then pulls out an earphone. «Мне понравилось. Мне понравился конец.» He grins, and the train rolls on.' },
            {
              do: 'Work out what he said',
              ask: 'What does Kostya say?',
              replies: ['He did not understand it', 'He liked it, and he liked the ending', 'He wants to hear it again'],
              right: 1,
              why: 'Мне понравилось is I liked it, and мне понравился конец is I liked the ending, a masculine thing.',
            },
            {
              do: 'He praises the idea',
              ask: 'Идея is feminine. «Мне ___ идея.»',
              replies: ['понравился', 'понравилось', 'понравилась'],
              right: 2,
              why: 'The past of нравится matches the thing liked. Идея is feminine, so понравилась.',
            },
            {
              do: 'Thank him',
              ask: 'How do you thank him for listening?',
              replies: ['Спасибо за помощь!', 'Мне надо идти.', 'Я против.'],
              right: 0,
              why: 'Спасибо за помощь says thank you for your help. The others say something else.',
            },
            {
              do: 'He asks what comes next',
              ask: 'Kostya asks «Что вы будете делать дальше?» What next? Which reply fits?',
              replies: ['Я читал вчера', 'Я не согласен', 'Я буду читать и говорить каждый день'],
              right: 2,
              why: 'Every day is a stretch of time, so буду and infinitives: буду читать и говорить.',
            },
          ],
          record: 'Write your thirty-second description of the project in English, and one Russian sentence on what you will do next.',
          after: 'Kostya raises his glass in its metal holder. To the next stop, he says, and the next class.',
        },
      },
      { translate: { ask: 'Write in Russian: I liked it.', accept: ['Мне понравилось', 'mne ponravilos'], hint: 'Мне and the past of нравится, neuter.' } },
      { translate: { ask: 'Write in Russian: I want to read in Russian.', accept: ['Я хочу читать по-русски', 'Хочу читать по-русски', 'ya khochu chitat po-russki', 'ya khochu chitat po russki', 'ya hochu chitat po-russki', 'ya hochu chitat po russki', 'khochu chitat po-russki', 'khochu chitat po russki'], hint: 'Я хочу and an infinitive, then по-русски.' } },
      {
        listen: {
          text: 'Мне понравилась идея.',
          ask: 'What does he say?',
          replies: ['I do not have an idea', 'The idea is expensive', 'I liked the idea'],
          right: 2,
          why: 'mnyeh pah-NRAH-vee-lahs ee-DYEH-yah: мне понравилась is I liked it, and идея is the idea.',
        },
      },
      {
        explain: {
          ask: 'Explain how you would describe your two-minute talk to an employer, honestly, in thirty seconds.',
          look: ['recorded', 'checklist', 'feedback', 'A2'],
          model: 'I made a two-minute recorded talk in Russian, checked it against a list, improved it after a listener’s feedback, and my level is elementary, about A2. I say exactly that.',
        },
      },
      { pause: PAUSE },
      { say: 'That is RUSS 202. You can plan, like, need, think, compare and decide in Russian, and you have a recorded talk to prove it. До встречи in RUSS 301!' },
    ],
    recap: [
      'Record one clean final take, share it with a listener who agreed, and ask for their view: Мне важно ваше мнение.',
      'Say Мне понравилось for I liked it. The past matches the thing: понравился, понравилась, понравились.',
      'Name your level honestly (about A2) and the project, with the script, audio and a note on what changed.',
      'Next: RUSS 301 for reading, RUSS 302 for conversation, ten minutes of Russian aloud each day.',
    ],
    words: [
      { term: 'понравилось', means: 'I liked it (neuter)', say: 'pah-NRAH-vee-lahs' },
      { term: 'понравился, понравилась', means: 'liked (m, f)', say: 'pah-NRAH-veel-sya, pah-NRAH-vee-lahs' },
      { term: 'мнение', means: 'opinion', say: 'MNYEH-nee-yeh' },
      { term: 'важно', means: 'important', say: 'VAHZH-nah' },
      { term: 'проект', means: 'project', say: 'prah-YEKT' },
      { term: 'идея', means: 'idea', say: 'ee-DYEH-yah' },
      { term: 'конец', means: 'the end', say: 'kah-NYETS' },
      { term: 'дальше', means: 'next, further', say: 'DAHL-sheh' },
      { term: 'до свидания', means: 'goodbye', say: 'dah svee-DAH-nee-yah' },
      { term: 'по-русски', means: 'in Russian', say: 'pah-ROOS-kee' },
    ],
    homework: {
      deed: 'Finish and share your Russian talk, and write your résumé line',
      how: '1. Record your final take from the improved script. 2. Share it with one real listener who agreed to hear it, with the line Мне важно ваше мнение. 3. Make a portfolio page: the script, the audio, and a note on what changed between takes. 4. Write your honest résumé line (level and project) and a thirty-second interview answer. Save everything where you can find it.',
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
  {
    ask: 'Kostya will spend all Saturday reading and will finish one letter. Which sentence says both?',
    replies: ['Я прочитаю всю субботу и буду писать письмо', 'Я буду читать всю субботу и буду напишу письмо', 'Я буду читать всю субботу и напишу письмо', 'Я читал всю субботу и напишу письмо'],
    right: 2,
    why: 'All Saturday is time spent, so буду читать. One finished letter needs the done future, напишу. Буду напишу is not Russian.',
  },
  {
    ask: 'Your brother needs a phone, and your sister likes tea. Which sentence is right?',
    replies: ['Брату нужен телефон, а сестре нравится чай', 'Брат нужен телефон, а сестра нравится чай', 'Брату нужна телефон, а сестре нравятся чай', 'Брату нужен телефон, а сестру нравится чай'],
    right: 0,
    why: 'Both people take the “to” form, брату and сестре. Телефон is masculine, so нужен, and чай is one thing, so нравится.',
  },
  {
    ask: 'A guest says something you doubt, and you want to disagree kindly. Which reply does it?',
    replies: ['Вы не правы!', 'Нет, нет, нет', 'Я не знаю, потому что', 'Я с вами не совсем согласна, потому что самолёт быстрее'],
    right: 3,
    why: 'Не совсем согласна softens the no, and the reason keeps the talk going. The others are blunt or give no reason.',
  },
  {
    ask: 'A man wants to say: “I thought she would come.” Which sentence is right?',
    replies: ['Я думал, что она пришла', 'Я думал, что она придёт', 'Я думаю, что она придёт', 'Я думал, что она будет пришла'],
    right: 1,
    why: 'Russian does not shift the tense after думал, so the thought stays in the future: придёт. Думал is a man’s form.',
  },
  {
    ask: 'A плацкарт ticket costs 2,400 rubles and a купе ticket 2,500. Which sentence is right?',
    replies: ['Купе намного дороже, чем плацкарт', 'Купе дешевле, чем плацкарт', 'Купе немного дороже, чем плацкарт', 'Купе самый дешёвый билет'],
    right: 2,
    why: 'The gap is only 100 rubles, so немного дороже, a little more expensive. Намного would suit a big gap.',
  },
  {
    ask: 'Which sentence says: “If there is time tomorrow, I will call”?',
    replies: ['Если было время, я позвоню завтра', 'Если был время, я позвонил', 'Если буду время, я позвоню', 'Если завтра будет время, я позвоню'],
    right: 3,
    why: 'Russian puts the future after если: будет время. A single call is a done verb, позвоню.',
  },
  {
    ask: 'A colleague in Moscow proposes 15:00 on Wednesday, but you are not free. Which reply works best?',
    replies: ['Нет', 'К сожалению, я не смогу, но я смогу в четверг', 'Говорите медленнее', 'Давайте проголосуем'],
    right: 1,
    why: 'It declines softly and offers another day. A bare нет leaves the colleague stuck, and the others answer a different question.',
  },
  {
    ask: 'A group has voted for Friday. What word opens the minutes that record it?',
    replies: ['Решили', 'Я против', 'Подскажите', 'Заранее спасибо'],
    right: 0,
    why: 'Решили, we decided, opens the minutes, followed by what was decided and who does what.',
  },
  {
    ask: 'Which detail on a train ticket must match your passport exactly?',
    replies: ['Номер вагона', 'Дата', 'Место', 'Имя и фамилия'],
    right: 3,
    why: 'Your name and surname must match the passport. A different spelling can cause trouble at boarding.',
  },
  {
    ask: 'You hear three mistakes in take one of your talk. What is the best next step?',
    replies: ['Delete it and start over on a new topic', 'Fix every mistake at once before recording', 'Fix one or two things, record again, and compare the takes', 'Send it to a stranger without listening to it'],
    right: 2,
    why: 'One or two fixes per take show what helped. Comparing the two takes is how you see improvement.',
  },
];
