// RUSS 102 — Everyday Life in Russian. Professor Vera Ryabinina, the Azbuka Room,
// the Birchwood Pavilion (Manytongues, the Language Campus). The room speaks ru-RU.
// The second Russian class: noun gender and мой, моя, моё; family and "I have"
// (у меня есть); present-tense verbs for я, ты, он, она, мы, вы, они; and
// adjectives that agree, with люблю. The stations: the demonstration table (0),
// the alphabet blocks with Dasha (1), the market kiosk with Aunt Zina (2).
//
// "say" lines are plain letters, the stressed syllable in capitals. Cases other
// than the nominative are RUSS 103's: after люблю the lessons use only a verb, or
// a thing (inanimate) that is masculine, neuter or plural, so no accusative is needed; the
// negative "нет" with the genitive is left to RUSS 103 as well. Where a learner
// cannot type Cyrillic, translate steps also take romanization.

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'russ102-1',
    title: 'He, she, it: noun gender and мой, моя, моё',
    minutes: 13,
    goals: [
      'Tell a noun’s gender from its ending: стол, книга, окно',
      'Say он, она and оно for “it,” and match мой, моя, моё to the noun',
      'Build a first sentence: Это мой дом',
    ],
    steps: [
      {
        say: 'Привет! You can read Russian now. Today you build sentences, and sentences start with a surprise: every noun has a gender.',
        board: {
          title: 'RUSS 102 · Lesson 1: He, she, it',
          lines: [
            'Every noun is masculine, feminine or neuter',
            'The ending tells you which',
            'он, она, оно = he, she, it',
            'мой, моя, моё = my',
          ],
        },
      },
      { say: 'Russian has no “a” and no “the.” Дом means a house or the house. And there is no “is” in the present tense: Это дом is “this is a house.”' },
      { phrase: { text: 'Это дом.', say: 'EH-tah dohm', means: 'This is a house.' } },
      { say: 'You already know the sounds. Now the grammar of a sentence, in small pieces: gender first, then he, she and it, then “my.”' },
      { say: 'Это points at things and never changes: Это стол. Это книга. Ask Кто это? for a person, “who is this?”, and Что это? for a thing, “what is this?”' },
      {
        say: 'A table is masculine. A book is feminine. A window is neuter. Not because of anything in the object: it is just how the word ends.',
        board: {
          title: 'Gender by ending',
          lines: [
            'Masculine: a consonant or -й   стол, дом, чай',
            'Feminine: -а or -я           книга, комната',
            'Neuter: -о or -е              окно, молоко',
            'Soft sign -ь: learn each word   день m · дверь f',
            'Men with -а: папа, дедушка are masculine',
          ],
        },
      },
      { say: 'Most nouns follow these endings, so you can guess a gender from the word itself. Learn each noun with its gender, and you will rarely go wrong.' },
      { phrase: { text: 'стол, книга, окно', say: 'stohl, KNEE-gah, ahk-NOH', means: 'a table, a book, a window' } },
      { speak: { text: 'стол, книга, окно', say: 'stohl, KNEE-gah, ahk-NOH', means: 'a table, a book, a window' } },
      {
        check: {
          ask: 'What gender is the noun стол, “a table”?',
          replies: ['Masculine', 'Feminine', 'Neuter'],
          right: 0,
          why: 'It ends in a consonant, so it is masculine. Книга ends in -а (feminine) and окно in -о (neuter).',
        },
      },
      {
        say: 'Gender matters because other words follow it. Replace a noun with a pronoun: он for masculine, она for feminine, оно for neuter.',
        board: {
          title: 'He, she, it',
          lines: [
            'Вот стол. Он тут.   = Here is a table. It is here.',
            'Вот книга. Она тут.   = Here is a book. It is here.',
            'Вот окно. Оно тут.   = Here is a window. It is here.',
            'они = they (any gender)',
          ],
        },
      },
      { say: 'So Russians say “he” of a table and “she” of a book. One trap: кофе ends in -е but is masculine: мой кофе. (Casual talk may say моё кофе.)' },
      { phrase: { text: 'Вот книга. Она тут.', say: 'voht KNEE-gah. ah-NAH toot', means: 'Here is a book. It is here.' } },
      { speak: { text: 'Вот стол. Он тут.', say: 'voht stohl. ohn toot', means: 'Here is a table. It is here.' } },
      {
        say: 'Now “my.” Мой, моя, моё: one for each gender. Plural is мои. Твой, твоя, твоё are the same, for “your,” said to a friend.',
        board: {
          title: 'My: мой, моя, моё, мои',
          lines: [
            'мой стол       (masculine)',
            'моя книга      (feminine)',
            'моё окно       (neuter)',
            'мои книги      (plural)',
            'твой · твоя · твоё · твои = your (to a friend)',
          ],
        },
      },
      { say: 'Мама is feminine, so моя мама. Папа is masculine, so мой папа, even though the word ends in -а. The people win over the ending.' },
      { phrase: { text: 'Это мой дом.', say: 'EH-tah moy dohm', means: 'This is my house.' } },
      { phrase: { text: 'Это моя комната.', say: 'EH-tah mah-YAH KOHM-nah-tah', means: 'This is my room.' } },
      { speak: { text: 'Это моё окно.', say: 'EH-tah mah-YOH ahk-NOH', means: 'This is my window.' } },
      {
        check: {
          ask: 'Which word fits? «___ книга» (my book)',
          replies: ['мой', 'моё', 'моя'],
          right: 2,
          why: 'Книга is feminine, so моя. Мой goes with стол and дом, and моё with окно.',
        },
      },
      { say: 'Time to practice. Dasha has been sorting nouns all morning, and she likes company.' },
      {
        lab: {
          title: 'Sorting the nouns into three trays',
          at: 1,
          intro: 'Come over to the alphabet blocks. Dasha has three trays: он, она and оно. Help her sort each block into the right one.',
          steps: [
            {
              do: 'Pick up the block СТОЛ',
              ask: 'Which tray?',
              replies: ['он, masculine', 'она, feminine', 'оно, neuter'],
              right: 0,
              why: 'A noun ending in a consonant is masculine. Стол goes in the он tray.',
            },
            {
              do: 'Pick up the block КНИГА',
              ask: 'Which tray?',
              replies: ['он, masculine', 'она, feminine', 'оно, neuter'],
              right: 1,
              why: 'It ends in -а, so it is feminine. Книга goes in the она tray.',
            },
            {
              do: 'Pick up the block ЧАЙ',
              ask: 'It ends in -й. Which tray?',
              replies: ['оно, neuter', 'она, feminine', 'он, masculine'],
              right: 2,
              why: 'A final -й counts as a consonant, so tea is masculine: он.',
            },
            {
              do: 'Pick up the block ОКНО',
              ask: 'Which tray?',
              replies: ['оно, neuter', 'она, feminine', 'он, masculine'],
              right: 0,
              why: 'It ends in -о, so it is neuter: the оно tray.',
            },
            {
              do: 'Pick up the block ПАПА',
              ask: 'It ends in -а. Which tray?',
              replies: ['она, feminine', 'он, masculine, because it is a man', 'оно, neuter'],
              right: 1,
              why: 'Папа is a man, so he is masculine even though the word ends in -а. Meaning beats the ending for people.',
            },
            { do: 'Match the little labels', see: 'Dasha sticks мой on стол, моя on книга and моё on окно. “See,” she says. “The little word copies the noun’s gender.”' },
          ],
          record: 'Write the three endings and a noun for each gender, with мой, моя or моё.',
          after: 'Dasha claps: «Молодец!» Three trays, three endings. That is the whole system, except for the odd exception.',
        },
      },
      { translate: { ask: 'Write in Russian: my book', accept: ['моя книга', 'moya kniga', 'moia kniga', 'moja kniga'], hint: 'Feminine: use моя.' } },
      { translate: { ask: 'Write in Russian: This is my house.', accept: ['Это мой дом.', 'eto moy dom', 'eto moi dom', 'eto moj dom'], hint: 'Это + мой + the noun. No word for “is.”' } },
      {
        listen: {
          text: 'моё окно',
          ask: 'What did you hear?',
          replies: ['my window', 'my book', 'my table'],
          right: 0,
          why: 'mah-YOH ahk-NOH is “my window.” Моё tells you the noun is neuter.',
        },
      },
      {
        explain: {
          ask: 'Explain how you can tell a Russian noun’s gender, and name one trap.',
          look: ['ending', 'а', 'папа', 'ь'],
          model: 'Consonant or й is masculine, -а or -я is feminine, -о or -е is neuter. Traps: папа is masculine, and words ending in a soft sign must be learned.',
        },
      },
      { pause: 'Вопросы? Any questions about gender? Ask me — hold V to talk, or type it.' },
      { say: 'When you learn a noun, learn its gender with it: мой стол, моя книга. Then every other word you need is already in your ear.' },
    ],
    recap: [
      'Russian has no “a” or “the” and no “is” in the present: Это дом, “this is a house.”',
      'Gender by ending: a consonant or -й masculine, -а or -я feminine, -о or -е neuter. Men like папа stay masculine.',
      'он, она, оно replace nouns of each gender, and они is “they.”',
      'мой, моя, моё, мои (and твой, твоя, твоё, твои) copy the noun’s gender.',
    ],
    words: [
      { term: 'стол', means: 'table', say: 'stohl' },
      { term: 'дом', means: 'house', say: 'dohm' },
      { term: 'книга', means: 'book', say: 'KNEE-gah' },
      { term: 'комната', means: 'room', say: 'KOHM-nah-tah' },
      { term: 'окно', means: 'window', say: 'ahk-NOH' },
      { term: 'кофе', means: 'coffee (masculine)', say: 'KOH-fyeh' },
      { term: 'папа', means: 'dad (masculine)', say: 'PAH-pah' },
      { term: 'он, она, оно', means: 'he, she, it', say: 'ohn, ah-NAH, ah-NOH' },
      { term: 'мой, моя, моё', means: 'my', say: 'moy, mah-YAH, mah-YOH' },
      { term: 'твой, твоя, твоё', means: 'your (to a friend)', say: 'tvoy, tvah-YAH, tvah-YOH' },
      { term: 'это', means: 'this is, that is', say: 'EH-tah' },
      { term: 'вот', means: 'here is', say: 'voht' },
      { term: 'кто', means: 'who', say: 'ktoh' },
      { term: 'что', means: 'what', say: 'shtoh' },
    ],
    homework: {
      deed: 'Label ten things at home in Russian with their gender',
      how: 'Pick ten objects around you. Look up each in Wiktionary, which shows gender as m, f or n, and write its Russian name on a sticky note with the right мой, моя or моё. Stick them on. Say each aloud: «Это мой стол. Это моя книга.» Check your guess of the gender before you look.',
      link: 'https://en.wiktionary.org',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'russ102-2',
    title: 'Family and “I have”: у меня есть брат, сестра',
    minutes: 13,
    goals: [
      'Name the people in a family: брат, сестра, бабушка, дедушка and more',
      'Say what you have, and ask what someone else has, with у меня есть …',
      'Say his, her and their with его, её and их',
    ],
    steps: [
      {
        say: 'Здравствуйте! Today we talk about people: your family, your friends, and who has what. First a surprise about “I have.”',
        board: {
          title: 'RUSS 102 · Lesson 2: Family and “I have”',
          lines: [
            'The family: мама, папа, брат, сестра …',
            'у меня есть … = I have …',
            'у тебя есть …? = do you have …?',
            'его, её, их = his, her, their',
          ],
        },
      },
      { say: 'Russian does not say “I have a brother.” It says “at me there is a brother”: У меня есть брат. The thing you have stays in its ordinary form.' },
      {
        say: 'The word “at” is у, and the person after it changes: меня, тебя, него, неё, нас, вас, них. You learn them as chunks.',
        board: {
          title: 'У меня есть … = I have …',
          lines: [
            'у меня есть брат   = I have a brother',
            'у тебя есть …?   = do you have …? (friend)',
            'у вас есть …?   = do you have …? (formal)',
            'у него · у неё   = he has · she has',
            'у нас · у них   = we have · they have',
          ],
        },
      },
      { say: 'Why меня and not я? Because after “at,” Russian changes the little word. That is a case, which RUSS 103 explains. For now, learn the chunk.' },
      { phrase: { text: 'У меня есть брат.', say: 'oo mee-NYAH yest braht', means: 'I have a brother.' } },
      { phrase: { text: 'У тебя есть сестра?', say: 'oo tee-BYAH yest sees-TRAH', means: 'Do you have a sister?' } },
      { speak: { text: 'У меня есть сестра.', say: 'oo mee-NYAH yest sees-TRAH', means: 'I have a sister.' } },
      {
        say: 'To ask a yes-or-no question, change nothing. Raise your voice at the key word. У тебя есть сестра? Да, есть: “yes, I do.”',
      },
      { say: 'To say you do not have something Russian changes the noun too. That belongs to RUSS 103. For now, say only what you do have.' },
      {
        say: 'Now the family. Learn each with мой, моя or моё, because the gender shows. Бабушка is feminine. Дедушка ends in -а but is masculine, like папа.',
        board: {
          title: 'The family: моя семья',
          lines: [
            'мама · папа · родители (parents)',
            'брат · сестра · сын (son) · дочь (daughter)',
            'бабушка · дедушка · муж · жена',
            'друг (m) · подруга (f) = a friend',
            'моя семья = my family',
          ],
        },
      },
      { say: 'Бабушка and дедушка are warm words, said with love. Use them for your own grandparents, not for strangers. Мой дедушка, моя бабушка.' },
      { phrase: { text: 'бабушка, дедушка', say: 'BAH-boo-shkah, DYEH-doo-shkah', means: 'grandmother, grandfather' } },
      { phrase: { text: 'родители, семья', say: 'rah-DEE-tee-lee, see-MYAH', means: 'parents, family' } },
      { speak: { text: 'Это моя семья.', say: 'EH-tah mah-YAH see-MYAH', means: 'This is my family.' } },
      {
        check: {
          ask: 'How do you say “I have a sister”?',
          replies: ['Я есть сестра', 'У меня есть сестра', 'Меня есть сестра'],
          right: 1,
          why: 'Russian says “at me there is a sister”: У меня есть сестра. There is no verb meaning “have” here.',
        },
      },
      {
        say: 'Now “his,” “her” and “their.” They never change: его брат, его сестра, её брат, её сестра, их брат, их сестра. Easy.',
        board: {
          title: 'His, hers, theirs: they never change',
          lines: [
            'его брат · его сестра   (his)',
            'её брат · её сестра     (her)',
            'их брат · их сестра     (their)',
            'but мой · моя · мои change with the noun',
            'мои родители = my parents',
          ],
        },
      },
      { say: 'Names come with зовут, as in Меня зовут. Его зовут Антон: “they call him Anton.” Её зовут Анна. Here его and её mean him and her.' },
      { say: 'A spelling trap: the г in его is said like a v, so его is yee-VOH. The ё in её is said yo: yee-YOH.' },
      { phrase: { text: 'Его зовут Антон.', say: 'yee-VOH zah-VOOT ahn-TOHN', means: 'His name is Anton.' } },
      { phrase: { text: 'Её зовут Анна.', say: 'yee-YOH zah-VOOT AH-nah', means: 'Her name is Anna.' } },
      { speak: { text: 'Это мой брат. Его зовут Антон.', say: 'EH-tah moy braht. yee-VOH zah-VOOT ahn-TOHN', means: 'This is my brother. His name is Anton.' } },
      { say: 'Put it together: Это мой брат. Его зовут Антон. У него есть сестра. A tiny story from three sentences you can already build.' },
      {
        check: {
          ask: 'Which means “her brother”?',
          replies: ['её брат', 'его брат', 'моя брат'],
          right: 0,
          why: 'Её is “her,” and it never changes. Его is “his.” Моя cannot go with брат, because брат is masculine.',
        },
      },
      {
        lab: {
          title: 'Family photos at the demonstration table',
          at: 0,
          intro: 'Come over to the demonstration table. I have set out some photos of my family. Tell me who is who, in Russian.',
          steps: [
            { do: 'Look at the first photo', see: 'Professor Ryabinina: «Это мой брат.» She says мой because брат is masculine. «Его зовут Антон.»' },
            {
              do: 'Look at the second photo',
              ask: 'She says «Это ___ сестра.» My sister. Which fits?',
              replies: ['мой', 'моё', 'моя'],
              right: 2,
              why: 'Сестра ends in -а, so it is feminine: моя сестра.',
            },
            { do: 'Ask her «У вас есть брат?»', see: 'She nods: «Да, у меня есть брат и сестра. А у вас?» You have just asked her a question politely, with вас.' },
            {
              do: 'Point at her friend’s photo: a boy with his sister',
              ask: 'You say «Это ___ сестра.» (his). Which fits?',
              replies: ['её', 'моя', 'его'],
              right: 2,
              why: 'Его is “his.” The sister belongs to the boy, so его сестра.',
            },
            {
              do: 'Ask about the parents in the photo',
              ask: 'Which means “my parents”?',
              replies: ['мой родители', 'мои родители', 'моя родители'],
              right: 1,
              why: 'Родители is plural, so it takes мои: мои родители.',
            },
          ],
          record: 'Write five people in your family in Russian, using мой or моя.',
          after: 'You described a whole family in Russian. That is more than most tourists ever do.',
        },
      },
      { translate: { ask: 'Write in Russian: I have a brother.', accept: ['У меня есть брат.', 'u menya yest brat', 'u menya est brat', 'u menia est brat'], hint: 'У + меня + есть + the noun.' } },
      { translate: { ask: 'Write in Russian: Do you have a sister? (to a friend)', accept: ['У тебя есть сестра?', 'u tebya yest sestra', 'u tebya est sestra', 'u tebia est sestra'], hint: 'Same as I have, with тебя for “you.”' } },
      { translate: { ask: 'Write in Russian: His name is Anton.', accept: ['Его зовут Антон.', 'yego zovut anton', 'ego zovut anton', 'evo zovut anton', 'yevo zovut anton'], hint: 'его + зовут + the name.' } },
      {
        listen: {
          text: 'У меня есть сестра.',
          ask: 'What did you hear?',
          replies: ['I have a sister', 'I have a brother', 'Do you have a sister?'],
          right: 0,
          why: 'oo mee-NYAH yest sees-TRAH is “I have a sister.” Брат, a brother, would be a different word, and a question would be said with a lifted voice.',
        },
      },
      {
        note: {
          prompt: 'Write your own family in Russian: five people and one sentence with “У меня есть …”.',
          example: 'У меня есть брат. Это мой брат. Его зовут Антон.',
        },
      },
      { pause: 'Вопросы? Any questions about family or “I have”? Ask me — hold V to talk, or type it.' },
      { say: 'Now you can say who is in your life. Next time you will say what each of them, and you, do all day.' },
    ],
    recap: [
      'Russian says “at me there is”: У меня есть брат. Ask with the same words and a lifted voice.',
      'Chunks: у меня, у тебя, у вас, у него, у неё, у нас, у них, then есть and the thing you have.',
      'Family: мама, папа, брат, сестра, сын, дочь, бабушка, дедушка, муж, жена, родители, семья.',
      'Его, её and их (his, her, their) never change. Мой, моя, мои copy the noun.',
    ],
    words: [
      { term: 'брат', means: 'brother', say: 'braht' },
      { term: 'сестра', means: 'sister', say: 'sees-TRAH' },
      { term: 'сын', means: 'son', say: 'sihn' },
      { term: 'дочь', means: 'daughter', say: 'dohch' },
      { term: 'муж', means: 'husband', say: 'moosh' },
      { term: 'жена', means: 'wife', say: 'zhih-NAH' },
      { term: 'бабушка', means: 'grandmother', say: 'BAH-boo-shkah' },
      { term: 'дедушка', means: 'grandfather', say: 'DYEH-doo-shkah' },
      { term: 'родители', means: 'parents', say: 'rah-DEE-tee-lee' },
      { term: 'семья', means: 'family', say: 'see-MYAH' },
      { term: 'подруга', means: 'friend (a woman)', say: 'pahd-ROO-gah' },
      { term: 'у меня есть', means: 'I have', say: 'oo mee-NYAH yest' },
      { term: 'у тебя есть', means: 'you have (to a friend)', say: 'oo tee-BYAH yest' },
      { term: 'его, её', means: 'his, her', say: 'yee-VOH, yee-YOH' },
    ],
    homework: {
      deed: 'Draw your family tree with every person labeled in Russian',
      how: 'Draw a family tree on paper with at least six people. Label each in Russian (мама, брат, бабушка …). Then say five sentences aloud, such as «У меня есть брат. Его зовут … Это моя бабушка.» Do it once more from memory, and record it if you can. Ten minutes is enough.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'russ102-3',
    title: 'Verbs of your day: читаю, читаешь; говорю, говоришь',
    minutes: 14,
    goals: [
      'Use the present tense for я, ты, он/она, мы, вы and они',
      'Tell the two patterns apart: читаю, читаешь and говорю, говоришь',
      'Say what you do, do not understand, and speak: Я не понимаю, Я говорю по-русски',
    ],
    steps: [
      {
        say: 'Добрый день! Today you learn to say what people do. Russian does it with one present tense. No “am reading,” no “do read.” Just читаю.',
        board: {
          title: 'RUSS 102 · Lesson 3: Verbs of your day',
          lines: [
            'One present tense: я читаю = I read = I am reading',
            'Six endings, one for each person',
            'Two patterns: читать and говорить',
            'не = not: Я не понимаю',
          ],
        },
      },
      { say: 'First the six persons: я, ты, он or она, мы, вы and они. You know я and вы from before. Ты is the casual “you,” and вы the polite or plural.' },
      {
        say: 'Most verbs in the dictionary end in -ть, like читать, “to read.” Drop that, add endings. Pattern one is читать: -ю, -ешь, -ет, -ем, -ете, -ют.',
        board: {
          title: 'Pattern one: читать (to read)',
          lines: [
            'я читаю        мы читаем',
            'ты читаешь     вы читаете',
            'он, она читает    они читают',
            'делать → я делаю · знать → я знаю',
            'работать → я работаю · гулять → я гуляю',
          ],
        },
      },
      { say: 'The stem чита- never changes. Learn it and six endings, and you know the verb. The stress stays put: chee-TAH-yoo, chee-TAH-yesh.' },
      { phrase: { text: 'Я читаю. Ты читаешь.', say: 'yah chee-TAH-yoo. tih chee-TAH-yesh', means: 'I read. You read.' } },
      { say: 'Four verbs of your day in pattern one: я читаю, я слушаю, я гуляю, я работаю. Same six endings for all of them.' },
      { phrase: { text: 'Что ты делаешь?', say: 'shtoh tih DYEH-lah-yesh', means: 'What are you doing?' } },
      { speak: { text: 'Я читаю. Ты читаешь.', say: 'yah chee-TAH-yoo. tih chee-TAH-yesh', means: 'I read. You read.' } },
      {
        check: {
          ask: 'Which means “you (a friend) read”?',
          replies: ['читаю', 'читает', 'читаешь'],
          right: 2,
          why: 'For ты the ending is -ешь: читаешь. Читаю is “I read” and читает is “he reads.”',
        },
      },
      {
        say: 'Pattern two holds most -ить verbs, like говорить, “to speak.” The endings take an и: -ю, -ишь, -ит, -им, -ите, -ят.',
        board: {
          title: 'Pattern two: говорить (to speak)',
          lines: [
            'я говорю        мы говорим',
            'ты говоришь     вы говорите',
            'он, она говорит    они говорят',
            'The stress sits on the ending: gah-vah-REET',
          ],
        },
      },
      { phrase: { text: 'Я говорю по-русски.', say: 'yah gah-vah-RYOO pah-ROOS-kee', means: 'I speak Russian.' } },
      { phrase: { text: 'Он говорит.', say: 'ohn gah-vah-REET', means: 'He speaks.' } },
      { speak: { text: 'Я говорю по-русски.', say: 'yah gah-vah-RYOO pah-ROOS-kee', means: 'I speak Russian.' } },
      { say: 'A useful question: Вы говорите по-английски? Do you speak English? Use вы with a stranger, and ты говоришь with a friend.' },
      { say: 'To say no, put не before the verb: Я не понимаю, I do not understand. It may be the most useful sentence in this course.' },
      { phrase: { text: 'Я не понимаю.', say: 'yah nee pah-nee-MAH-yoo', means: 'I do not understand.' } },
      { speak: { text: 'Я не понимаю.', say: 'yah nee pah-nee-MAH-yoo', means: 'I do not understand.' } },
      {
        check: {
          ask: 'Which means “he speaks”?',
          replies: ['он говорю', 'он говорит', 'он говорят'],
          right: 1,
          why: 'For он, она the ending is -ит: говорит. Говорю is “I speak” and говорят is “they speak.”',
        },
      },
      { say: 'In quick, casual talk Russians often drop я and ты, since the ending says who it is: Читаю. Что делаешь? As a learner, keep the pronoun.' },
      { say: 'One form covers “I read” and “I am reading.” Add каждый день, “every day,” to mean the habit: Я читаю каждый день.' },
      {
        say: 'One more verb to preview: любить, “to love, to like.” It is a pattern-two verb, with an extra л in я: люблю, любишь, любит, любим, любите, любят.',
        board: {
          title: 'A verb to keep: любить',
          lines: [
            'я люблю        мы любим',
            'ты любишь      вы любите',
            'он, она любит    они любят',
            'я не люблю = I do not like',
          ],
        },
      },
      {
        lab: {
          title: 'Building verbs with the alphabet blocks',
          at: 1,
          intro: 'Come over to the alphabet blocks. Dasha has stem blocks and ending blocks. Snap an ending onto a stem, and read your verb.',
          steps: [
            { do: 'Snap -Ю onto ЧИТА-', see: 'читаю: chee-TAH-yoo. I read. The stem ЧИТА- stays the same; only the end changes for each person.' },
            { do: 'Swap in -ЕШЬ', see: 'читаешь: chee-TAH-yesh. You read, to a friend. Dasha: “Every ты ending ends in -шь.”' },
            {
              do: 'Make “they read”',
              ask: 'Which ending do you snap on?',
              replies: ['читаем', 'читаете', 'читают'],
              right: 2,
              why: 'They is они, and the ending is -ют: читают. Читаем is “we read” and читаете is “you (formal) read.”',
            },
            { do: 'New stem ГОВОР-, with -Ю and then -ИШЬ', see: 'говорю, говоришь. This stem takes и where читать took е: -ишь, -ит, -им, -ите, -ят. Different pattern, same idea.' },
            {
              do: 'Make “we speak”',
              ask: 'Which one?',
              replies: ['говорим', 'говорите', 'говорят'],
              right: 0,
              why: 'We is мы, and the ending is -им: говорим. Говорите is “you (formal) speak,” and говорят is “they speak.”',
            },
            {
              do: 'Make “you (formal) speak”',
              ask: 'Which one?',
              replies: ['говоришь', 'говорит', 'говорите'],
              right: 2,
              why: 'Вы takes -ите: говорите. Говоришь is for ты, and говорит is for он and она.',
            },
          ],
          record: 'Write the six forms of читать in a row, then the six of говорить under them.',
          after: 'You built twelve verb forms. Most verbs follow one of these two patterns. The odd ones, like хотеть, you learn one by one.',
        },
      },
      { translate: { ask: 'Write in Russian: I read', accept: ['Я читаю.', 'читаю', 'chitayu', 'ya chitayu', 'chitaiu', 'ya chitaiu', 'ia chitaiu'], hint: 'Stem читА- plus the ending for я.' } },
      { translate: { ask: 'Write in Russian: I do not understand.', accept: ['Я не понимаю.', 'не понимаю', 'ya ne ponimayu', 'ne ponimayu', 'ya ne ponimaiu', 'ia ne ponimaiu', 'ne ponimaiu'], hint: 'не goes before the verb понимаю.' } },
      { translate: { ask: 'Write in Russian: We work.', accept: ['Мы работаем.', 'работаем', 'my rabotayem', 'my rabotaem', 'my rabotaiem', 'rabotayem', 'rabotaem'], hint: 'мы + работать with the -ем ending.' } },
      {
        listen: {
          text: 'Он говорит по-русски.',
          ask: 'What did she say?',
          replies: ['He speaks Russian', 'I speak Russian', 'They speak Russian'],
          right: 0,
          why: 'Он говорит is “he speaks.” Я говорю would be “I speak,” and они говорят “they speak.”',
        },
      },
      {
        explain: {
          ask: 'Explain how to make the я, ты and они forms of a verb like читать.',
          look: ['читать', 'ю', 'ешь', 'ют'],
          model: 'Take the stem чита- and add -ю for я (читаю), -ешь for ты (читаешь) and -ют for они (читают). Говорить uses -ю, -ишь and -ят instead.',
        },
      },
      { pause: 'Вопросы? Any questions about the verbs? Ask me — hold V to talk, or type it.' },
      { say: 'Every day this week say five things you do: Я читаю. Я работаю. Я говорю по-русски. Real use is the only thing that makes endings stick.' },
    ],
    recap: [
      'Russian has one present tense: я читаю is “I read” and “I am reading.”',
      'Pattern one: -ю, -ешь, -ет, -ем, -ете, -ют (читаю). Pattern two: -ю, -ишь, -ит, -им, -ите, -ят (говорю).',
      'Put не before the verb to negate: Я не понимаю. In casual talk you may drop я or ты.',
      'Use ты for a friend, вы for politeness or for more than one person.',
    ],
    words: [
      { term: 'читать', means: 'to read', say: 'chee-TAHT' },
      { term: 'говорить', means: 'to speak', say: 'gah-vah-REET' },
      { term: 'делать', means: 'to do, to make', say: 'DYEH-laht' },
      { term: 'работать', means: 'to work', say: 'rah-BOH-taht' },
      { term: 'знать', means: 'to know', say: 'znaht' },
      { term: 'понимать', means: 'to understand', say: 'pah-nee-MAHT' },
      { term: 'слушать', means: 'to listen', say: 'SLOO-shaht' },
      { term: 'гулять', means: 'to take a walk', say: 'goo-LYAHT' },
      { term: 'любить', means: 'to love, to like', say: 'lyoo-BEET' },
      { term: 'я не понимаю', means: 'I do not understand', say: 'yah nee pah-nee-MAH-yoo' },
      { term: 'по-русски', means: 'in Russian', say: 'pah-ROOS-kee' },
      { term: 'что ты делаешь?', means: 'what are you doing?', say: 'shtoh tih DYEH-lah-yesh' },
      { term: 'ты, вы', means: 'you (casual), you (polite or plural)', say: 'tih, vih' },
    ],
    homework: {
      deed: 'Say ten sentences about your day using Russian verbs',
      how: 'Choose five verbs from today: читать, говорить, делать, работать, слушать, гулять, знать, понимать. For each, say one sentence with я and one with ты, он or они, for example «Я работаю. Они работают.» Write them down, then check the endings in Wiktionary’s conjugation table for each verb.',
      link: 'https://en.wiktionary.org',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'russ102-4',
    title: 'Describing and liking: новый, новая, новое; я люблю',
    minutes: 13,
    goals: [
      'Describe a thing with an adjective that matches its gender and number',
      'Say what you love and do not love: Я люблю чай, Я не люблю кофе',
      'Ask “Do you like it?” and answer: Ты любишь …? Да, люблю.',
    ],
    steps: [
      {
        say: 'Привет! Today you describe things and say what you like. Adjectives in Russian copy the noun: they change with its gender.',
        board: {
          title: 'RUSS 102 · Lesson 4: Describing and liking',
          lines: [
            'Adjectives match the noun: новый, новая, новое',
            'Before the noun, or after it',
            'Я люблю … = I love, I like …',
            'Ты любишь …? = do you like …?',
          ],
        },
      },
      {
        say: 'In Lesson 1 you learned that “my” changes: мой, моя, моё. Adjectives do the same. Learn the endings as a little set.',
        board: {
          title: 'Adjectives copy the noun',
          lines: [
            'masculine -ый / -ой    новый дом',
            'feminine  -ая          новая книга',
            'neuter    -ое          новое окно',
            'plural    -ые          новые книги',
          ],
        },
      },
      { phrase: { text: 'новый дом, новая книга', say: 'NOH-vih dohm, NOH-vah-yah KNEE-gah', means: 'a new house, a new book' } },
      { phrase: { text: 'новое окно, новые книги', say: 'NOH-vah-yeh ahk-NOH, NOH-vih-yeh KNEE-gee', means: 'a new window, new books' } },
      { speak: { text: 'Это новая книга.', say: 'EH-tah NOH-vah-yah KNEE-gah', means: 'This is a new book.' } },
      {
        say: 'Learn a few adjectives. Some end in -ой when the stress falls on the ending. Большой is “big,” and its feminine is большая.',
        board: {
          title: 'Words to describe things',
          lines: [
            'новый · большой · маленький = new · big · small',
            'красивый · вкусный · интересный = pretty · tasty · interesting',
            'хороший · холодный · чёрный = good · cold · black',
            'хороший, хорошая, хорошее: learn as a set',
          ],
        },
      },
      {
        check: {
          ask: 'Окно is neuter. Which fits? «Окно ___» (big)',
          replies: ['большой', 'большая', 'большое'],
          right: 2,
          why: 'Neuter nouns take -ое: большое. Большой is masculine and большая is feminine.',
        },
      },
      { say: 'Say вкусный as FKOOS-nih. The в sounds like ф before к, the way a final б sounds like п. You still write the в.' },
      { say: 'Очень means “very.” Очень вкусный хлеб is “very tasty bread.” It goes in front of the adjective and never changes.' },
      { say: 'Чёрный чай is black tea, and чёрный кофе is black coffee. Чёрный is masculine here, because both nouns are, even кофе.' },
      { say: 'Position tells the job. Новый дом is “a new house.” Дом новый is “the house is new.” Russian skips the word for “is.”' },
      { phrase: { text: 'Дом большой.', say: 'dohm bahl-SHOY', means: 'The house is big.' } },
      { speak: { text: 'Книга интересная.', say: 'KNEE-gah een-tee-RYES-nah-yah', means: 'The book is interesting.' } },
      { say: 'To turn an adjective around, add не: вкусный is tasty and невкусный is not tasty. It is written together as one word.' },
      { say: 'Хороший, “good,” and маленький, “small,” spell some endings with и or е: хороший, хорошее, хорошие; маленький, маленькие. Learn them as sets.' },
      {
        say: 'Now liking. Я люблю is “I love” and “I like.” Use a verb or a plural or masculine or neuter thing: чай, молоко, книги. Others change: RUSS 103.',
        board: {
          title: 'I love … : Я люблю …',
          lines: [
            'Я люблю чай. · Я люблю кофе.',
            'Я люблю читать. = I like to read.',
            'Я не люблю хлеб. = I do not like bread.',
            'Ты любишь молоко? — Да, люблю. / Нет, не люблю.',
          ],
        },
      },
      { phrase: { text: 'Я люблю чай.', say: 'yah lyoob-LYOO chigh', means: 'I like tea.' } },
      { phrase: { text: 'Ты любишь кофе?', say: 'tih LYOO-beesh KOH-fyeh', means: 'Do you like coffee?' } },
      { speak: { text: 'Да, я люблю кофе.', say: 'dah, yah lyoob-LYOO KOH-fyeh', means: 'Yes, I like coffee.' } },
      { speak: { text: 'Я люблю читать.', say: 'yah lyoob-LYOO chee-TAHT', means: 'I like to read.' } },
      {
        check: {
          ask: 'How do you say “I like coffee”?',
          replies: ['Я люблю кофе', 'Я любишь кофе', 'Я любит кофе'],
          right: 0,
          why: 'With я the form is люблю. Любишь goes with ты and любит with он and она.',
        },
      },
      { say: 'A tiny dialog to say aloud: Ты любишь чай? Да, очень люблю. Чёрный? Да, чёрный. Say both parts.' },
      { say: 'A three-step check for any adjective: find the noun’s gender, choose the matching ending, then say it. Aunt Zina will test you.' },
      {
        lab: {
          title: 'Tasting at the market kiosk',
          at: 2,
          intro: 'Come over to the kiosk. Aunt Zina wants you to taste everything. Describe each thing as she hands it over.',
          steps: [
            { do: 'Taste the bread', see: 'Aunt Zina: «Это вкусный хлеб!» Хлеб is masculine, so вкусный. “Tasty bread.” She beams.' },
            {
              do: 'Look at the jar of pickles',
              ask: 'Огурцы (pickled cucumbers) is plural. «Огурцы ___» (tasty). Which?',
              replies: ['вкусная', 'вкусные', 'вкусный'],
              right: 1,
              why: 'A plural noun takes -ые: вкусные. Вкусный is masculine and вкусная is feminine.',
            },
            {
              do: 'Pour a glass of milk',
              ask: 'Молоко is neuter. «Молоко ___» (cold). Which?',
              replies: ['холодный', 'холодная', 'холодное'],
              right: 2,
              why: 'Neuter nouns take -ое: холодное. Холодный is masculine and холодная is feminine.',
            },
            {
              do: 'Drink some water',
              ask: 'Вода is feminine. «Вода ___» (cold). Which?',
              replies: ['холодная', 'холодный', 'холодное'],
              right: 0,
              why: 'Вода ends in -а, so it is feminine and takes -ая: холодная вода.',
            },
            { do: 'Tell her what you like', see: 'You say «Я люблю чай.» Aunt Zina laughs: «А я люблю кофе!» Чай and кофе stay just as they are after люблю.' },
          ],
          record: 'Write three things you like and two you do not like, in Russian, with one adjective.',
          after: 'Aunt Zina pats the counter: «Приходите ещё!» Come again! You described and chose, in Russian.',
        },
      },
      { translate: { ask: 'Write in Russian: a new book', accept: ['новая книга', 'novaya kniga', 'novaia kniga'], hint: 'Книга is feminine, so новая.' } },
      { translate: { ask: 'Write in Russian: I like tea.', accept: ['Я люблю чай.', 'люблю чай', 'ya lyublyu chay', 'ya lyublyu chai', 'lyublyu chay', 'lyublyu chai', 'ya liubliu chai', 'liubliu chai'], hint: 'я люблю + the noun.' } },
      { translate: { ask: 'Write in Russian: The window is big.', accept: ['Окно большое.', 'okno bolshoe', 'okno bolshoye', 'okno bolshoie'], hint: 'Окно is neuter, so the adjective ends -ое.' } },
      {
        listen: {
          text: 'Это красивая книга.',
          ask: 'What did she say?',
          replies: ['This is a pretty book', 'This is a new book', 'This is a big house'],
          right: 0,
          why: 'Красивая is “pretty,” and книга is “book.” The -ая ending shows the noun is feminine.',
        },
      },
      {
        note: {
          prompt: 'Write three things you like and two you do not, in Russian, each with Я люблю or Я не люблю.',
          example: 'Я люблю чай. Я люблю читать. Я не люблю хлеб.',
        },
      },
      { pause: 'Вопросы? Any questions about describing and liking? Ask me — hold V to talk, or type it.' },
      { say: 'You can now say who you are, who is in your family, what you do and what you like. Next class, RUSS 103, you ask for things and get them.' },
    ],
    recap: [
      'Adjectives copy the noun: новый (m), новая (f), новое (n), новые (plural).',
      'Before its noun, an adjective describes it (новый дом); after it, it is the statement (дом новый, “the house is new”).',
      'Я люблю is “I like” and “I love.” Use it with a verb, or a thing that is masculine, neuter or plural: чай, молоко, книги.',
      'Ask Ты любишь …? and answer Да, люблю or Нет, не люблю.',
    ],
    words: [
      { term: 'новый, новая, новое', means: 'new', say: 'NOH-vih, NOH-vah-yah, NOH-vah-yeh' },
      { term: 'большой', means: 'big', say: 'bahl-SHOY' },
      { term: 'маленький', means: 'small', say: 'MAH-leen-kee' },
      { term: 'красивый', means: 'pretty, beautiful', say: 'krah-SEE-vih' },
      { term: 'вкусный', means: 'tasty', say: 'FKOOS-nih' },
      { term: 'интересный', means: 'interesting', say: 'een-tee-RYES-nih' },
      { term: 'хороший', means: 'good', say: 'khah-ROH-shih' },
      { term: 'холодный', means: 'cold', say: 'khah-LOHD-nih' },
      { term: 'чёрный', means: 'black', say: 'CHYOR-nih' },
      { term: 'очень', means: 'very', say: 'OH-chyen' },
      { term: 'я люблю', means: 'I like, I love', say: 'yah lyoob-LYOO' },
      { term: 'ты любишь', means: 'you like (to a friend)', say: 'tih LYOO-beesh' },
      { term: 'я не люблю', means: 'I do not like', say: 'yah nee lyoob-LYOO' },
    ],
    homework: {
      deed: 'Describe ten things in your room and say five likes in Russian',
      how: 'Pick ten objects in your room or kitchen. For each, say it with a describing word and its right ending, such as «новая книга» or «большое окно». Then say five sentences with «Я люблю …» or «Я не люблю …» (use a verb, or a thing that is masculine, neuter or plural, such as чай, хлеб, молоко or книги). Write them down and read them aloud twice.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'russ102-5',
    title: 'Gender without guessing: -ь, кино, метро',
    minutes: 12,
    goals: [
      'Sort soft-sign nouns and borrowed words by gender',
      'Check any noun’s gender in a dictionary in ten seconds',
      'Match мой, моя, моё and он, она, оно on harder nouns',
    ],
    steps: [
      {
        say: 'Привет! In Lesson 1 you sorted easy nouns. Today you meet the hard ones: soft signs, borrowed words and a few that break the rules.',
        board: {
          title: 'RUSS 102 · Lesson 5: Gender without guessing',
          lines: [
            'Soft sign -ь: masculine or feminine?',
            'Borrowed words: кино, метро, такси',
            'Check a gender in ten seconds',
          ],
        },
      },
      { say: 'The endings from Lesson 1 cover most nouns. This lesson is about the rest, and about how to be sure when you are not.' },
      {
        say: 'A noun that ends in a soft sign can be either gender, and nothing in the word tells you. You learn each one with its gender, like a phone number.',
        board: {
          title: 'Soft sign: learn each one',
          lines: [
            'masculine: день, словарь, учитель',
            'feminine: дверь, ночь, тетрадь, площадь',
            'день = day · словарь = dictionary',
            'дверь = door · ночь = night',
          ],
        },
      },
      { say: 'Two patterns help. Nouns in -тель, like учитель, “teacher,” are almost always masculine. Nouns ending in -ость, like новость, “news,” are feminine.' },
      { phrase: { text: 'Это моя дверь.', say: 'EH-tah mah-YAH dvyehr', means: 'This is my door.' } },
      { phrase: { text: 'Это мой словарь.', say: 'EH-tah moy slah-VAHR', means: 'This is my dictionary.' } },
      { say: 'One more pattern: nouns ending in -чь, like ночь, “night,” and дочь, “daughter,” are feminine. These are guides, not laws, so check when it matters.' },
      {
        say: 'Now borrowed words. Foreign nouns that end in a vowel, such as кино, метро, такси and кафе, are almost always neuter. They never change.',
        board: {
          title: 'Borrowed words are neuter',
          lines: [
            'кино = cinema, movies',
            'метро = metro',
            'такси = taxi · кафе = café',
            'Exception: кофе is masculine',
          ],
        },
      },
      { speak: { text: 'Это хорошее кино.', say: 'EH-tah khah-ROH-sheh-yeh kee-NOH', means: 'This is a good movie.' } },
      {
        check: {
          ask: 'Which of these nouns is masculine?',
          replies: ['дверь', 'ночь', 'день'],
          right: 2,
          why: 'День, “day,” is masculine. Дверь and ночь are feminine. A soft sign does not tell you, so learn the gender with the word.',
        },
      },
      { speak: { text: 'Мой день хороший.', say: 'moy dyehn khah-ROH-shih', means: 'My day is good.' } },
      { say: 'Say each one aloud with its little word. Gender is a habit of the ear, and an ear learns by repetition more than by rules.' },
      {
        say: 'Two more groups with fixed gender. Words in -мя, like имя, “name,” are neuter. Words in -ие, like здание, “building,” are neuter too.',
        board: {
          title: 'More endings with a gender',
          lines: [
            '-мя neuter: имя, время',
            '-ие neuter: здание, сообщение',
            '-ия feminine: фамилия, история',
            'Men with -а stay masculine: папа',
          ],
        },
      },
      { phrase: { text: 'Это моё имя.', say: 'EH-tah mah-YOH EE-myah', means: 'This is my name.' } },
      { phrase: { text: 'Моя фамилия Смит.', say: 'mah-YAH fah-MEE-lee-yah smeet', means: 'My family name is Smith.' } },
      { say: 'To give your name in conversation, say Меня зовут Майк. Моё имя is for talking about the name itself, like on a form: “My name” as a label.' },
      { speak: { text: 'Это новая тетрадь.', say: 'EH-tah NOH-vah-yah tee-TRAHT', means: 'This is a new notebook.' } },
      {
        check: {
          ask: 'Which fits? «___ метро» (my metro)',
          replies: ['моё', 'моя', 'мой'],
          right: 0,
          why: 'Метро is a borrowed word ending in -о, so it is neuter: моё метро. Borrowed vowel-ending words never change.',
        },
      },
      {
        say: 'How do you check a gender you do not know? Look the word up. Wiktionary and good dictionaries mark it: m for masculine, f for feminine, n for neuter.',
        board: {
          title: 'The ten-second check',
          lines: [
            '1. Guess from the ending',
            '2. Look the word up: m, f or n?',
            '3. Write it with мой, моя or моё',
            '4. Say it aloud three times',
          ],
        },
      },
      { say: 'Guess first, then check. The guess trains your ear, and every miss teaches you more than a hit does. Now try it with Dasha.' },
      {
        lab: {
          title: 'The tricky nouns, sorted',
          at: 1,
          intro: 'Come over to the alphabet blocks. Dasha has a pile of hard nouns. Put each into the right tray: он, она or оно.',
          steps: [
            {
              do: 'Pick up the block ДЕНЬ',
              ask: 'It ends in a soft sign. Which tray?',
              replies: ['оно, neuter', 'он, masculine', 'она, feminine'],
              right: 1,
              why: 'День is masculine. A soft sign gives no clue, so you learn it: мой день.',
            },
            {
              do: 'Pick up the block ДВЕРЬ',
              ask: 'Also a soft sign. Which tray?',
              replies: ['она, feminine', 'он, masculine', 'оно, neuter'],
              right: 0,
              why: 'Дверь, “door,” is feminine: моя дверь. It looks like день, but the gender is different.',
            },
            {
              do: 'Pick up the block КИНО',
              ask: 'A borrowed word ending in -о. Which tray?',
              replies: ['он, masculine', 'она, feminine', 'оно, neuter'],
              right: 2,
              why: 'It ends in -о, so it is neuter: оно, моё кино.',
            },
            {
              do: 'Pick up the block ИМЯ',
              ask: 'It ends in -мя. Which tray?',
              replies: ['оно, neuter', 'она, feminine', 'он, masculine'],
              right: 0,
              why: 'Words in -мя are neuter, even though -я usually means feminine. Моё имя.',
            },
            {
              do: 'Pick up the block ФАМИЛИЯ',
              ask: 'It ends in -ия. Which tray?',
              replies: ['он, masculine', 'она, feminine', 'оно, neuter'],
              right: 1,
              why: 'Words in -ия are feminine: моя фамилия. Compare -ие, which is neuter.',
            },
            { do: 'Add the little labels', see: 'Dasha sticks мой on день, моя on дверь and фамилия, моё on кино and имя. “Now you can see the pattern,” she says.' },
          ],
          record: 'List the five groups you met: -ь, -тель and -ость, borrowed vowels, -мя and -ие, -ия.',
          after: 'Dasha nods: «Хорошо!» You did not memorize a list. You learned where the rules are and where to look.',
        },
      },
      { translate: { ask: 'Write in Russian: my door', accept: ['моя дверь', 'moya dver', 'moia dver', 'moja dver'], hint: 'Дверь is feminine, so моя.' } },
      { translate: { ask: 'Write in Russian: This is my dictionary.', accept: ['Это мой словарь.', 'eto moy slovar', 'eto moi slovar', 'eto moj slovar'], hint: 'Словарь is masculine, so мой.' } },
      { translate: { ask: 'Write in Russian: my name (the thing itself)', accept: ['моё имя', 'мое имя', 'moyo imya', 'moe imya', 'moye imya', 'moio imia'], hint: 'Имя is neuter, so моё.' } },
      {
        listen: {
          text: 'Это моя тетрадь.',
          ask: 'What did you hear?',
          replies: ['This is my notebook', 'This is my dictionary', 'This is my door'],
          right: 0,
          why: 'Тетрадь is “notebook.” Моя tells you it is feminine, even though it ends in a soft sign.',
        },
      },
      {
        explain: {
          ask: 'Explain how you find out the gender of a Russian noun you have never seen.',
          look: ['ending', 'dictionary', 'm', 'f', 'n'],
          model: 'First guess from the ending: consonant masculine, -а or -я feminine, -о or -е neuter. Then check a dictionary, which marks m, f or n, especially for soft signs.',
        },
      },
      { pause: 'Вопросы? Any questions about gender? Ask me — hold V to talk, or type it.' },
      { say: 'Next time you meet a noun, say it with its little word: моя дверь, мой день, моё кино. That habit saves you every time.' },
    ],
    recap: [
      'A soft sign tells you nothing: день is masculine, дверь and ночь are feminine. Learn each one with its gender.',
      '-тель is masculine, -ость and -чь are feminine, -мя and -ие are neuter, and -ия is feminine.',
      'Borrowed words in a vowel (кино, метро, такси, кафе) are neuter; кофе is the exception.',
      'When in doubt, look it up. A dictionary marks m, f or n.',
    ],
    words: [
      { term: 'день', means: 'day (masculine)', say: 'dyehn' },
      { term: 'дверь', means: 'door (feminine)', say: 'dvyehr' },
      { term: 'ночь', means: 'night (feminine)', say: 'nohch' },
      { term: 'словарь', means: 'dictionary (masculine)', say: 'slah-VAHR' },
      { term: 'тетрадь', means: 'notebook (feminine)', say: 'tee-TRAHT' },
      { term: 'кино', means: 'cinema, movie (neuter)', say: 'kee-NOH' },
      { term: 'метро', means: 'metro (neuter)', say: 'meet-ROH' },
      { term: 'имя', means: 'name (neuter)', say: 'EE-myah' },
      { term: 'фамилия', means: 'family name (feminine)', say: 'fah-MEE-lee-yah' },
    ],
    homework: {
      deed: 'Guess, then check, the gender of 20 Russian nouns',
      how: '1. Write down 20 Russian nouns you can find at home or in your notes, with at least four ending in a soft sign. 2. Next to each, write your guess: m, f or n. 3. Look each one up in Wiktionary or any dictionary and mark ✓ or ✗. 4. Copy your misses onto a new list with мой, моя or моё in front, and say that list aloud twice. Keep the page.',
      link: 'https://en.wiktionary.org',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'russ102-6',
    title: 'Who has what: a family tree in sentences',
    minutes: 13,
    goals: [
      'Say what he, she, we and they have with у него, у неё, у нас, у них',
      'Introduce each person in a family with его зовут, её зовут',
      'Catch the common mistakes in “I have” sentences',
    ],
    steps: [
      {
        say: 'Здравствуйте! You know у меня есть. Today you use it for everybody in a family, and you build a whole family tree in sentences.',
        board: {
          title: 'RUSS 102 · Lesson 6: Who has what',
          lines: [
            'у него · у неё · у нас · у них + есть',
            'Его зовут … · Её зовут …',
            'Mistakes to catch',
          ],
        },
      },
      { say: 'Remember the pattern: у, a changed little word, then есть, then the thing in its plain form. The little words: меня, тебя, него, неё, нас, них.' },
      {
        say: 'Here is Ольга. Look at what she says about her family, and notice that the things she has never change: брат, сестра, собака.',
        board: {
          title: 'Ольга’s family',
          lines: [
            'Это Ольга. У неё есть брат и сестра.',
            'Её брат — Иван. Её сестра — Катя.',
            'Это мой брат Иван. У него есть собака.',
            'Это моя сестра Катя. У неё есть кошка.',
          ],
        },
      },
      { say: 'Ольга calls them “my brother” and “my sister.” For what they have, she says у него and у неё, never у меня, because the owner is not her.' },
      { phrase: { text: 'У неё есть брат.', say: 'oo nee-YOH yest braht', means: 'She has a brother.' } },
      { phrase: { text: 'У него есть собака.', say: 'oo nee-VOH yest sah-BAH-kah', means: 'He has a dog.' } },
      {
        say: 'Add we and they. Notice that нас means “us” and них means “them,” but in this pattern you just learn the chunk: у нас есть, у них есть.',
        board: {
          title: 'All six “I have” chunks',
          lines: [
            'у меня есть · у тебя есть · у него, у неё есть',
            'у нас есть · у вас есть · у них есть',
            'У нас есть кошка. = We have a cat.',
            'У них есть машина. = They have a car.',
          ],
        },
      },
      { phrase: { text: 'У нас есть кошка.', say: 'oo nahs yest KOHSH-kah', means: 'We have a cat.' } },
      { phrase: { text: 'У них есть машина.', say: 'oo neekh yest mah-SHEE-nah', means: 'They have a car.' } },
      {
        check: {
          ask: 'How do you say “He has a car”?',
          replies: ['Он есть машина', 'У него есть машина', 'У меня есть машина'],
          right: 1,
          why: 'For “he has,” use у него есть. Он есть would not say “has” at all, and у меня есть is “I have.”',
        },
      },
      {
        say: 'To name people, Russians say “him they call.” Его зовут Иван. Её зовут Катя. You already know Меня зовут and Как тебя зовут?',
        board: {
          title: 'Names: зовут',
          lines: [
            'Меня зовут Майк. = I am called Mike.',
            'Его зовут Иван. = He is called Ivan.',
            'Её зовут Катя. = She is called Katya.',
            'Как его зовут? · Как её зовут?',
          ],
        },
      },
      { say: 'Russians drop есть when a description follows: У меня большая семья. With a bare thing, keep есть: У меня есть брат. That is always correct.' },
      { speak: { text: 'У меня есть собака.', say: 'oo mee-NYAH yest sah-BAH-kah', means: 'I have a dog.' } },
      { speak: { text: 'Его зовут Иван.', say: 'yee-VOH zah-VOOT ee-VAHN', means: 'His name is Ivan.' } },
      { speak: { text: 'Её зовут Катя.', say: 'yee-YOH zah-VOOT KAH-tyah', means: 'Her name is Katya.' } },
      { say: 'You already know most of the family words from Lesson 2, so use them freely. Aim to say every sentence smoothly, not to make it long.' },
      { say: 'Between two nouns, Russian often writes a dash where English says “is”: Иван — мой брат. You say nothing for the dash. It is only a mark on the page.' },
      {
        say: 'Now the mistakes people really make. First: Я есть сестра. Wrong. Second: мой сестра. Wrong gender. Third: mixing up мой брат and его брат.',
        board: {
          title: 'Three common mistakes',
          lines: [
            'Я есть брат ✗ → У меня есть брат ✓',
            'мой сестра ✗ → моя сестра ✓',
            'мой брат = my brother · его брат = his brother',
            'Check: who has it? what gender is it?',
          ],
        },
      },
      {
        check: {
          ask: 'Which one is correct?',
          replies: ['Это моя сестра', 'Это мой сестра', 'Это моё сестра'],
          right: 0,
          why: 'Сестра ends in -а, so it is feminine and takes моя. Мой and моё are the wrong genders.',
        },
      },
      { say: 'To catch a mistake, ask two questions of every sentence: who has it, and what gender is the thing. The answers pick the little words.' },
      {
        check: {
          ask: 'Which means “her sister”?',
          replies: ['его сестра', 'её сестра', 'моя сестра'],
          right: 1,
          why: 'Её means “her” and does not change: её сестра. Его сестра would be “his sister,” and моя is “my.”',
        },
      },
      { translate: { ask: 'Write in Russian: I have a dog.', accept: ['У меня есть собака.', 'u menya est sobaka', 'u menia est sobaka', 'u menja est sobaka'], hint: 'у меня есть + the thing you have.' } },
      { translate: { ask: 'Write in Russian: She has a brother.', accept: ['У неё есть брат.', 'У нее есть брат.', 'u neyo est brat', 'u nee est brat', 'u neio est brat'], hint: 'She = у неё.' } },
      { translate: { ask: 'Write in Russian: Do you have a phone? (to a friend)', accept: ['У тебя есть телефон?', 'u tebya est telefon', 'u tebia est telefon', 'u tebja est telefon'], hint: 'To a friend: у тебя есть …?' } },
      {
        listen: {
          text: 'У них есть кошка.',
          ask: 'Who has a cat?',
          replies: ['They do', 'I do', 'He does'],
          right: 0,
          why: 'У них есть is “they have.” You would hear у меня for “I” and у него for “he.”',
        },
      },
      {
        note: {
          prompt: 'Write three sentences about your family: two with у меня есть, and one with у него or у неё есть.',
          example: 'У меня есть сестра. У меня есть собака. У неё есть работа.',
        },
      },
      { pause: 'Вопросы? Any questions about “I have” and names? Ask me — hold V to talk, or type it.' },
      { say: 'Draw a family tree of people you know, or invent one. Under each person, write one sentence with у него or у неё есть. That is your homework.' },
    ],
    recap: [
      'Six chunks for “has”: у меня, у тебя, у него, у неё, у нас, у них, then есть and the plain thing.',
      'Его зовут Иван, Её зовут Катя: names with зовут. Его and её never change.',
      'Never say Я есть брат. Say У меня есть брат. And check the gender of the little word: моя сестра.',
    ],
    words: [
      { term: 'у него есть', means: 'he has', say: 'oo nee-VOH yest' },
      { term: 'у неё есть', means: 'she has', say: 'oo nee-YOH yest' },
      { term: 'у нас есть', means: 'we have', say: 'oo nahs yest' },
      { term: 'у них есть', means: 'they have', say: 'oo neekh yest' },
      { term: 'собака', means: 'dog', say: 'sah-BAH-kah' },
      { term: 'кошка', means: 'cat', say: 'KOHSH-kah' },
      { term: 'машина', means: 'car', say: 'mah-SHEE-nah' },
      { term: 'телефон', means: 'phone', say: 'tee-lee-FOHN' },
      { term: 'работа', means: 'work, job', say: 'rah-BOH-tah' },
      { term: 'его зовут', means: 'he is called', say: 'yee-VOH zah-VOOT' },
      { term: 'её зовут', means: 'she is called', say: 'yee-YOH zah-VOOT' },
    ],
    homework: {
      deed: 'Draw a family tree and write eight Russian sentences about it',
      how: '1. On paper, draw a tree of six people: real family or invented. Write first names only. 2. Under each person, write one sentence with у него есть or у неё есть (a pet, a car, a job, a phone). 3. Add two with у меня есть. 4. For each noun, say its gender and its мой, моя or моё, then read all eight aloud. Keep the page.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'russ102-7',
    title: 'Drilling the verbs: six endings, two patterns',
    minutes: 14,
    goals: [
      'Fit new verbs into the two patterns: смотреть, отдыхать, учить',
      'Spot and fix wrong endings, like “Он читаю” and “Мы смотрю”',
      'Use a one-line check for who does the verb',
    ],
    steps: [
      {
        say: 'Добрый день! Lesson 3 gave you the two patterns. Today you drill them on new verbs until you are sure, and you learn to catch your own mistakes.',
        board: {
          title: 'RUSS 102 · Lesson 7: Drilling the verbs',
          lines: [
            'Each person has its own ending',
            'New verbs: отдыхать, смотреть, учить',
            'A spelling rule: учу, not учю',
            'Fix-it practice',
          ],
        },
      },
      {
        say: 'Here is the whole table in one line. Learn it as a song: я -ю or -у, ты -шь, он -т, мы -м, вы -те, они -т. It works for both patterns.',
        board: {
          title: 'Which ending for whom?',
          lines: [
            'я: -ю (-у)     ты: -шь',
            'он, она: -т    мы: -м',
            'вы: -те        они: -ют, -ят (-ут, -ат)',
            'читаю · читаешь · читает · читаем · читаете · читают',
          ],
        },
      },
      { say: 'Try отдыхать, “to rest.” It is pattern one, like читать: отдыхаю, отдыхаешь, отдыхает, отдыхаем, отдыхаете, отдыхают.' },
      { phrase: { text: 'Я отдыхаю.', say: 'yah aht-dih-KHAH-yoo', means: 'I am resting.' } },
      { phrase: { text: 'Мы не отдыхаем.', say: 'mih nee aht-dih-KHAH-yeem', means: 'We are not resting.' } },
      {
        say: 'Now смотреть, “to watch, to look.” It ends in -еть but follows pattern two: смотрю, смотришь, смотрит, смотрим, смотрите, смотрят. Look at the stress.',
        board: {
          title: 'Pattern two: смотреть (to watch)',
          lines: [
            'я смотрю        мы смотрим',
            'ты смотришь     вы смотрите',
            'он, она смотрит    они смотрят',
            'Stress: смотрЮ but смОтришь, смОтрят',
            'Я смотрю фильм. = I watch a film.',
          ],
        },
      },
      { say: 'The stress moves in this verb: on the ending in смотрю, on the stem in the other forms. Wiktionary marks stress with an accent. Always check.' },
      { speak: { text: 'Ты смотришь фильм?', say: 'tih SMOH-treesh feelm', means: 'Are you watching a film?' } },
      { speak: { text: 'Мы смотрим фильм.', say: 'mih SMOH-treem feelm', means: 'We are watching a film.' } },
      {
        check: {
          ask: 'Which verb form fits? «Мы ___ фильм» (watch)',
          replies: ['смотрю', 'смотрим', 'смотрят'],
          right: 1,
          why: 'For мы the ending is -им: смотрим. Смотрю is for я and смотрят is for они.',
        },
      },
      {
        say: 'One more, учить, “to study, to learn.” It has a spelling rule: after ч, ш, щ and ж you write у and а, not ю and я. So я учу, and они учат.',
        board: {
          title: 'Spelling rule: ч ш щ ж',
          lines: [
            'я учу (not учю)     мы учим',
            'ты учишь            вы учите',
            'он, она учит    они учат (not учят)',
            'Я учу русский язык.',
          ],
        },
      },
      { speak: { text: 'Я учу русский язык.', say: 'yah oo-CHOO ROOS-kee yah-ZIHK', means: 'I study Russian.' } },
      { phrase: { text: 'Они учат русский язык.', say: 'ah-NEE OO-chaht ROOS-kee yah-ZIHK', means: 'They study Russian.' } },
      { say: 'Notice язык keeps its plain form after учу. Masculine nouns for things do that. Other nouns change here, and RUSS 103 explains how.' },
      { phrase: { text: 'Он смотрит фильм.', say: 'ohn SMOH-treet feelm', means: 'He is watching a film.' } },
      {
        say: 'Now catching mistakes. The usual four: the wrong person’s ending, the wrong pattern, a missing не, and a forgotten spelling rule.',
        board: {
          title: 'Four common mistakes',
          lines: [
            'Он читаю ✗ → Он читает ✓ (wrong person)',
            'Он говорет ✗ → Он говорит ✓ (wrong pattern)',
            'Я понимаю ✗ (you do not) → Я не понимаю ✓',
            'Они учят ✗ → Они учат ✓ (spelling)',
          ],
        },
      },
      {
        check: {
          ask: 'Which sentence is correct?',
          replies: ['Они учят русский язык', 'Они учат русский язык', 'Они учит русский язык'],
          right: 1,
          why: 'After ч you write а, not я, so учат is right. Учят breaks the spelling rule, and учит is the он form.',
        },
      },
      { say: 'Always keep не in front of the verb: Я не смотрю, Мы не учим. The ending still follows the person, with or without не.' },
      { say: 'Say each wrong sentence aloud before you fix it. If it sounds off to your ear, the ear is already learning.' },
      { say: 'The one-line check: look at the subject, then the ending. For они, the verb ends in -ют, -ят, -ут or -ат, and it is always -т at the end.' },
      {
        lab: {
          title: 'Fix the verbs, Dasha’s way',
          at: 1,
          intro: 'Come over to the alphabet blocks. Dasha has made a few mistakes on purpose, and she wants you to find them and fix them.',
          steps: [
            {
              do: 'Read the first card: «Он читаю.»',
              ask: 'How do you fix it?',
              replies: ['Он читаю → Он читают', 'Он читаю → Он читает', 'Он читаю → Он читаешь'],
              right: 1,
              why: 'Он needs the -ет ending: читает. Читаю is “I read.”',
            },
            {
              do: 'Read the second card: «Мы смотрю фильм.»',
              ask: 'How do you fix it?',
              replies: ['Мы смотрим фильм', 'Мы смотрит фильм', 'Мы смотрят фильм'],
              right: 0,
              why: 'Мы takes -им in this pattern: смотрим.',
            },
            {
              do: 'Read the third card: «Они говорит.»',
              ask: 'How do you fix it?',
              replies: ['Они говорим', 'Они говорит', 'Они говорят'],
              right: 2,
              why: 'Они in pattern two takes -ят: говорят.',
            },
            {
              do: 'Read the fourth card: «Ты учу русский язык.»',
              ask: 'How do you fix it?',
              replies: ['Ты учишь русский язык', 'Ты учит русский язык', 'Ты учат русский язык'],
              right: 0,
              why: 'Ты always ends in -шь: учишь.',
            },
            { do: 'Hand Dasha a check', see: 'Dasha: «Молодец!» She reads each card aloud with the right stress. “The ear catches most of what the eye misses,” she says.' },
          ],
          record: 'Write three wrong sentences of your own, then fix each one and name the mistake.',
          after: 'Every mistake you fix on paper is one you will not make aloud. That is the whole idea of practice.',
        },
      },
      { translate: { ask: 'Write in Russian: We are watching a film.', accept: ['Мы смотрим фильм.', 'my smotrim film', 'my smotrim fil’m', 'mi smotrim film'], hint: 'мы + смотреть with -им.' } },
      { translate: { ask: 'Write in Russian: She studies Russian.', accept: ['Она учит русский язык.', 'ona uchit russkiy yazyk', 'ona uchit russkij yazyk', 'ona uchit russkii iazyk', 'ona uchit russkiy yazik'], hint: 'она + учит, then русский язык.' } },
      { translate: { ask: 'Write in Russian: They are not resting.', accept: ['Они не отдыхают.', 'oni ne otdykhayut', 'oni ne otdykhaiut', 'oni ne otdyhayut', 'oni ne otdyhaut'], hint: 'не before the verb, and -ют for they.' } },
      {
        listen: {
          text: 'Ты смотришь фильм?',
          ask: 'What did she ask?',
          replies: ['Are you watching a film?', 'Am I watching a film?', 'Are they watching a film?'],
          right: 0,
          why: 'Ты and смотришь go together: “you (a friend) watch.” Они would be смотрят and я would be смотрю.',
        },
      },
      {
        explain: {
          ask: 'Explain how you decide which ending a Russian verb needs.',
          look: ['person', 'pattern', 'ending'],
          model: 'First find who does it: я, ты, он, мы, вы or они. Then take the verb’s pattern, -ешь or -ишь, and add that person’s ending. After ч, ш, щ, ж write у and а.',
        },
      },
      { pause: 'Вопросы? Any questions about the endings? Ask me — hold V to talk, or type it.' },
      { say: 'Try to say five things you do today with five different people: Я смотрю. Мы учим. Она отдыхает. The endings stick when the person is real.' },
    ],
    recap: [
      'One line to learn: я -ю or -у, ты -шь, он -т, мы -м, вы -те, они -т (-ют, -ят, -ут, -ат).',
      'Смотреть follows pattern two (смотрю, смотришь) with moving stress; отдыхать follows pattern one; учить takes у and а after ч.',
      'To catch a mistake, look at the subject first, then the ending.',
    ],
    words: [
      { term: 'отдыхать', means: 'to rest', say: 'aht-dih-KHAHT' },
      { term: 'смотреть', means: 'to watch, to look', say: 'smaht-RYEHT' },
      { term: 'учить', means: 'to study, to learn', say: 'oo-CHEET' },
      { term: 'русский язык', means: 'the Russian language', say: 'ROOS-kee yah-ZIHK' },
      { term: 'фильм', means: 'film', say: 'feelm' },
      { term: 'я не отдыхаю', means: 'I am not resting', say: 'yah nee aht-dih-KHAH-yoo' },
      { term: 'они учат', means: 'they study', say: 'ah-NEE OO-chaht' },
      { term: 'ты смотришь', means: 'you watch (a friend)', say: 'tih SMOH-treesh' },
    ],
    homework: {
      deed: 'Make a verb card and record five things you do today',
      how: '1. Pick three verbs from Lessons 3 and 7, one from each pattern. 2. On a card, write all six forms of each, with the stressed vowel marked. 3. Write five sentences about today, like Я работаю. Мы смотрим фильм. 4. Record yourself reading the card and the five sentences on your phone, and listen back once. Keep the card and the recording.',
      link: 'https://en.wiktionary.org',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'russ102-8',
    title: 'Putting it together: describe, like and say no',
    minutes: 13,
    goals: [
      'Put gender, a verb and an adjective into one short paragraph',
      'Join ideas with и, а, но and тоже, and soften with не очень',
      'Use a four-step check on your own sentences',
    ],
    steps: [
      {
        say: 'Привет! Unit one gave you the pieces. Today you put them into one paragraph, and you learn a four-step check that finds your own mistakes.',
        board: {
          title: 'RUSS 102 · Lesson 8: Putting it together',
          lines: [
            'Describe, like, and say no',
            'и, а, но, тоже, не очень',
            'The four-step check',
          ],
        },
      },
      {
        say: 'First, a model. Here is a short paragraph about a room. Read it slowly and notice that every adjective matches its noun and every verb its person.',
        board: {
          title: 'A model paragraph',
          lines: [
            'Это моя комната. Она маленькая.',
            'Окно большое. Стол новый.',
            'Я читаю и слушаю. Я люблю читать.',
            'Она = комната (feminine)',
          ],
        },
      },
      { say: 'Russian paragraphs are short. Each sentence has one idea, so each is easy to check. Write that way and you will make fewer mistakes.' },
      { say: 'Notice that the second sentence says она, not “it” by name. Она stands for комната, which is feminine. The pronoun copies the noun’s gender.' },
      { phrase: { text: 'Моя комната маленькая.', say: 'mah-YAH KOHM-nah-tah MAH-leen-kah-yah', means: 'My room is small.' } },
      {
        say: 'Four little words join ideas. И is “and.” А is “and, while,” for a contrast. Но is “but.” Тоже is “also, too.” Learn them as a set.',
        board: {
          title: 'Four joining words',
          lines: [
            'и = and          Я читаю и слушаю.',
            'а = and, while   Я люблю чай, а ты любишь кофе.',
            'но = but         Чай вкусный, но холодный.',
            'тоже = also      Я тоже люблю чай.',
          ],
        },
      },
      { phrase: { text: 'Я тоже люблю чай.', say: 'yah TOH-zheh lyoob-LYOO chigh', means: 'I like tea too.' } },
      { phrase: { text: 'Я люблю чай, а ты любишь кофе.', say: 'yah lyoob-LYOO chigh, ah tih LYOO-beesh KOH-fyeh', means: 'I like tea, and you like coffee.' } },
      { say: 'Do not worry about sounding simple. A clear, correct short sentence is better than a long one with three errors.' },
      { say: 'To soften a dislike, use не очень, “not very.” Кофе не очень вкусный is gentler than Кофе невкусный. Russians soften a lot in daily talk.' },
      { speak: { text: 'Кофе не очень вкусный.', say: 'KOH-fyeh nee OH-chyen FKOOS-nih', means: 'The coffee is not very tasty.' } },
      {
        check: {
          ask: 'Which says “The milk is very cold”?',
          replies: ['Молоко очень холодный', 'Молоко очень холодное', 'Молоко очень холодная'],
          right: 1,
          why: 'Молоко is neuter, so the adjective ends in -ое: холодное. Очень comes before it and never changes.',
        },
      },
      {
        say: 'Now a four-step check for any sentence: the noun and its gender, the little words, the adjective, then the verb. Do it in that order.',
        board: {
          title: 'The four-step check',
          lines: [
            '1. Find the noun and its gender',
            '2. Match мой, моя, моё and он, она, оно',
            '3. Match the adjective: -ый, -ая, -ое, -ые',
            '4. Match the verb to the person, then add не',
          ],
        },
      },
      { say: 'Try it on «Это красивый книга.» The noun is книга, feminine, so красивый must be красивая. There is no verb. Fixed: Это красивая книга.' },
      { phrase: { text: 'Мой друг любит читать.', say: 'moy drook LYOO-beet chee-TAHT', means: 'My friend likes to read.' } },
      { say: 'Фильм is masculine, so the adjective is интересный. After любит you can also put a verb, like читать, or a thing like чай.' },
      { speak: { text: 'Это интересный фильм.', say: 'EH-tah een-tee-RYES-nih feelm', means: 'This is an interesting film.' } },
      { speak: { text: 'Мы любим гулять.', say: 'mih LYOO-beem goo-LYAHT', means: 'We like to walk.' } },
      {
        check: {
          ask: 'Which verb fits? «Мой друг ___ читать» (likes to read)',
          replies: ['люблю', 'любишь', 'любит'],
          right: 2,
          why: 'Мой друг is “he,” so the verb is любит. Люблю is for я and любишь is for ты.',
        },
      },
      { say: 'Now you try. Think of your own desk or room. Say two things about it, one thing you do there, and one thing you like. Four sentences, then check each.' },
      {
        note: {
          prompt: 'Write four sentences about your desk or room: two descriptions, one thing you do, one thing you like. Then run the four-step check.',
          example: 'Мой стол большой. Окно маленькое. Я читаю. Я люблю чай.',
        },
      },
      {
        check: {
          ask: 'Which word joins two different likes? «Я люблю чай, ___ он любит кофе»',
          replies: ['а', 'тоже', 'очень'],
          right: 0,
          why: 'А shows a contrast: I like tea, while he likes coffee. Тоже means “also” and очень means “very.”',
        },
      },
      { translate: { ask: 'Write in Russian: I also like coffee.', accept: ['Я тоже люблю кофе.', 'ya tozhe lyublyu kofe', 'ya tozhe lyublyu kofye', 'ia tozhe liubliu kofe'], hint: 'я + тоже + люблю + кофе.' } },
      { translate: { ask: 'Write in Russian: The room is small.', accept: ['Комната маленькая.', 'komnata malenkaya', 'komnata malenkaia'], hint: 'Комната is feminine: -ая.' } },
      { translate: { ask: 'Write in Russian: He likes to read.', accept: ['Он любит читать.', 'on lyubit chitat', 'on liubit chitat'], hint: 'он любит + читать.' } },
      {
        listen: {
          text: 'Книга не очень интересная.',
          ask: 'What did she say?',
          replies: ['The book is not very interesting', 'The book is very interesting', 'The book is new'],
          right: 0,
          why: 'Не очень means “not very,” and интересная is the feminine adjective for книга.',
        },
      },
      { pause: 'Вопросы? Any questions about putting it together? Ask me — hold V to talk, or type it.' },
      { say: 'You can now describe a place, say what you do and what you like, and check your own sentences. Unit three puts this to work in real situations.' },
    ],
    recap: [
      'Use pronouns that copy the gender of the noun: она for комната, он for стол.',
      'Join with и, а, но and тоже; soften with не очень.',
      'Four-step check: noun, gender, little words and adjective, then verb and не.',
    ],
    words: [
      { term: 'и', means: 'and', say: 'ee' },
      { term: 'а', means: 'and, while (contrast)', say: 'ah' },
      { term: 'но', means: 'but', say: 'noh' },
      { term: 'тоже', means: 'also, too', say: 'TOH-zheh' },
      { term: 'не очень', means: 'not very', say: 'nee OH-chyen' },
      { term: 'друг', means: 'friend (a man)', say: 'drook' },
      { term: 'гулять', means: 'to take a walk', say: 'goo-LYAHT' },
      { term: 'слушать', means: 'to listen', say: 'SLOO-shaht' },
    ],
    homework: {
      deed: 'Write ten sentences about your room and likes, then check each',
      how: '1. Write ten sentences in Russian about your room and what you like: describe two things, say what you do, and use и, а, но or тоже at least twice. 2. Under each sentence, tick the four steps from the board: noun, gender, adjective, verb. 3. Fix any step that fails and rewrite that sentence. 4. Read the final page aloud once. Keep the page with your ticks.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'russ102-9',
    title: 'The video call: introducing yourself to a colleague',
    minutes: 12,
    goals: [
      'Greet and introduce yourself politely to someone you do not know',
      'Say what you do and how much Russian you speak',
      'Ask someone to repeat when you do not understand',
    ],
    steps: [
      {
        say: 'Здравствуйте! Imagine this: you join a video call, and a new colleague, Anton, speaks Russian. You have two minutes to make a good first impression.',
        board: {
          title: 'RUSS 102 · Lesson 9: The video call',
          lines: [
            'Greet, name, “nice to meet you”',
            'Use вы with someone new',
            'Я студент · Я работаю · Я немного говорю',
            'Повторите, пожалуйста',
          ],
        },
      },
      { say: 'People who work in a new language prepare four or five sentences and say them well. They do not try to say much. That is what you do now.' },
      {
        say: 'Here is the script. You are Майк, a student. Anton works as an engineer. Listen to how short and polite each line is.',
        board: {
          title: 'The call, line by line',
          lines: [
            'Вы: Здравствуйте! Меня зовут Майк.',
            'Антон: Здравствуйте, Майк! Очень приятно.',
            'Вы: Очень приятно. Я студент.',
            'Антон: Вы говорите по-русски?',
            'Вы: Да, немного. Я учу русский язык.',
          ],
        },
      },
      { say: 'Use вы with anyone you do not know, and with colleagues at work. Ты is for friends, family and children. When in doubt, вы is never rude.' },
      { phrase: { text: 'Здравствуйте! Меня зовут Майк.', say: 'ZDRAH-stvooy-tyeh! mee-NYAH zah-VOOT mayk', means: 'Hello! My name is Mike.' } },
      { phrase: { text: 'Очень приятно.', say: 'OH-chyen pree-YAHT-nah', means: 'Nice to meet you.' } },
      { speak: { text: 'Здравствуйте! Меня зовут Майк.', say: 'ZDRAH-stvooy-tyeh! mee-NYAH zah-VOOT mayk', means: 'Hello! My name is Mike.' } },
      {
        say: 'Next, what you do. Say Я студент if you are a man and Я студентка if you are a woman. Many job words, like инженер and врач, are the same for both.',
        board: {
          title: 'Who you are, at work or school',
          lines: [
            'Я студент. (man) · Я студентка. (woman)',
            'Я инженер. · Я врач. (men and women)',
            'Я работаю. = I work.',
            'Я учу русский язык.',
          ],
        },
      },
      {
        check: {
          ask: 'You are a woman, and a student. What do you say?',
          replies: ['Я студент', 'Я студентка', 'Я студентки'],
          right: 1,
          why: 'A woman says студентка. A man says студент. Many job words, like инженер, do not change, but this one does.',
        },
      },
      { say: 'Smile and speak slowly. A short sentence said clearly beats a long one said fast, in any language, and a colleague will notice your effort.' },
      { say: 'Now the honest sentence that earns you patience: Я немного говорю по-русски, “I speak a little Russian.” It tells Anton to speak simply and slowly.' },
      { phrase: { text: 'Я немного говорю по-русски.', say: 'yah nee-MNOH-gah gah-vah-RYOO pah-ROOS-kee', means: 'I speak a little Russian.' } },
      { phrase: { text: 'Вы говорите по-английски?', say: 'vih gah-vah-REE-tyeh pah-ahn-GLEE-skee', means: 'Do you speak English?' } },
      {
        say: 'When Anton speaks too fast, do not nod and hope. Say it plainly: Я не понимаю. Повторите, пожалуйста. “I do not understand. Please repeat.”',
        board: {
          title: 'When you are lost',
          lines: [
            'Я не понимаю. = I do not understand.',
            'Повторите, пожалуйста. = Please repeat.',
            'To a friend: Повтори, пожалуйста.',
            'Ask once, then keep going.',
          ],
        },
      },
      { phrase: { text: 'Повторите, пожалуйста.', say: 'pahf-tah-REE-tyeh, pah-ZHAHL-stah', means: 'Please repeat.' } },
      { speak: { text: 'Я не понимаю. Повторите, пожалуйста.', say: 'yah nee pah-nee-MAH-yoo. pahf-tah-REE-tyeh, pah-ZHAHL-stah', means: 'I do not understand. Please repeat.' } },
      {
        check: {
          ask: 'You did not catch Anton’s sentence. What is the best move?',
          replies: ['Say “Да” and hope', 'Stay silent', 'Я не понимаю. Повторите, пожалуйста.'],
          right: 2,
          why: 'Asking for a repeat is normal and polite. Answering “yes” without understanding can lead to real mistakes at work.',
        },
      },
      { say: 'Habits of people who do this for a living: check the time zone, test your sound, and keep your script on a sticky note beside the camera.' },
      { speak: { text: 'Я студент.', say: 'yah stoo-DYEHNT', means: 'I am a student (a man says this).' } },
      { say: 'If a sentence goes wrong, do not stop the call. Smile, say Извините, “sorry,” and say it again. Colleagues care about trying, not about perfection.' },
      { say: 'Two points of ethics. If you want to record the call, ask first. And give only your first name and your job. Your address and phone stay private.' },
      { say: 'After the call, send Спасибо! До свидания!, “Thank you! Goodbye!” Add a line in English for your team on what you learned. That is your handoff.' },
      {
        check: {
          ask: 'Anton is a colleague you have never met. Which “you” do you use?',
          replies: ['ты', 'вы'],
          right: 1,
          why: 'Вы is the polite “you.” It is the safe choice with a new colleague, and Anton will tell you if ты is fine.',
        },
      },
      { translate: { ask: 'Write in Russian: Nice to meet you.', accept: ['Очень приятно.', 'ochen priyatno', 'ochen priiatno', 'ochen’ priyatno'], hint: 'Two words: очень …' } },
      { translate: { ask: 'Write in Russian: Please repeat.', accept: ['Повторите, пожалуйста.', 'povtorite pozhaluysta', 'povtorite pozhalujsta', 'povtorite pozhaluista'], hint: 'повторите + пожалуйста.' } },
      { translate: { ask: 'Write in Russian: I speak a little Russian.', accept: ['Я немного говорю по-русски.', 'ya nemnogo govoryu po-russki', 'ya nemnogo govoriu po russki', 'ia nemnogo govoriu po russki'], hint: 'я немного говорю + по-русски.' } },
      {
        listen: {
          text: 'Вы говорите по-английски?',
          ask: 'What did Anton ask?',
          replies: ['Do you speak English?', 'Do you speak Russian?', 'What is your name?'],
          right: 0,
          why: 'По-английски is “in English.” He asked whether you speak it, with the polite вы.',
        },
      },
      {
        note: {
          prompt: 'Write your own four-line call script in Russian: greeting and name, what you do, how much Russian you speak, and a thank-you.',
          example: 'Здравствуйте! Меня зовут Майк. Я студент. Я немного говорю по-русски. Спасибо!',
        },
      },
      { pause: 'Вопросы? Any questions about the call? Ask me — hold V to talk, or type it.' },
    ],
    recap: [
      'Greet with Здравствуйте, give your name, and say Очень приятно. Use вы with someone new.',
      'Я студент or Я студентка: a student’s word follows the speaker’s gender; engineers and doctors say Я инженер, Я врач.',
      'Я немного говорю по-русски and Повторите, пожалуйста keep a call easy for both people.',
      'Prepare four or five sentences, ask before recording, share only your first name, and send a short thank-you after.',
    ],
    words: [
      { term: 'здравствуйте', means: 'hello (polite)', say: 'ZDRAH-stvooy-tyeh' },
      { term: 'очень приятно', means: 'nice to meet you', say: 'OH-chyen pree-YAHT-nah' },
      { term: 'немного', means: 'a little', say: 'nee-MNOH-gah' },
      { term: 'повторите', means: 'please repeat (polite)', say: 'pahf-tah-REE-tyeh' },
      { term: 'пожалуйста', means: 'please, you are welcome', say: 'pah-ZHAHL-stah' },
      { term: 'студент', means: 'student (man)', say: 'stoo-DYEHNT' },
      { term: 'студентка', means: 'student (woman)', say: 'stoo-DYEHNT-kah' },
      { term: 'инженер', means: 'engineer', say: 'een-zhee-NYEHR' },
      { term: 'врач', means: 'doctor', say: 'vrahch' },
      { term: 'спасибо', means: 'thank you', say: 'spah-SEE-bah' },
      { term: 'до свидания', means: 'goodbye', say: 'dah svee-DAH-nee-yah' },
    ],
    homework: {
      deed: 'Write and record a 30-second introduction for a video call',
      how: '1. Write your own script in Russian, five sentences: greeting and name, nice to meet you, what you do, how much Russian you speak, a question for them. 2. Mark gender: студент or студентка. 3. Record yourself saying it on your phone, looking at the camera. 4. Listen back once and note one word to fix. Keep the script and the recording. Share only your first name if you share it.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'russ102-10',
    title: 'The registration form: names, phone and email',
    minutes: 13,
    goals: [
      'Read the common fields of a Russian form: Фамилия, Имя, Телефон',
      'Say your phone number and email aloud, including the @',
      'Write a Russian date and fill a field the right way',
    ],
    steps: [
      {
        say: 'Добрый день! Your next case: a sign-up form for a Russian-language club. People who work in a Russian-speaking office fill these in every day.',
        board: {
          title: 'RUSS 102 · Lesson 10: The registration form',
          lines: [
            'Фамилия · Имя · Отчество',
            'Телефон · Электронная почта',
            'Пол · Дата · Подпись',
            'Your: ваш, ваша, ваше',
          ],
        },
      },
      {
        say: 'Look at the fields. A form uses plain nouns, so you already know the grammar. Фамилия is feminine, имя neuter, and телефон masculine.',
        board: {
          title: 'The fields of a form',
          lines: [
            'Фамилия = family name (often listed first)',
            'Имя = first name',
            'Отчество = patronymic (father’s name)',
            'Телефон · Электронная почта = phone · email',
          ],
        },
      },
      { say: 'Most form words are plain nouns in their dictionary form, and you read them with no new grammar. A short list of words opens nearly every form.' },
      { say: 'Note the order: many Russian forms put the family name first, then the first name, then the отчество, which comes from the father’s first name.' },
      { say: 'Most foreigners have no отчество. Forms say “if there is one”: если есть. You know есть, so you can read it. Leave it empty, or ask staff.' },
      {
        say: 'Forms ask “your name” with ваш, the polite “your.” It works like мой: ваш (masculine), ваша (feminine), ваше (neuter).',
        board: {
          title: 'Your, in the polite form',
          lines: [
            'ваш телефон (m)',
            'ваша фамилия (f)',
            'ваше имя (n)',
            'Как ваша фамилия? · Как ваше имя?',
          ],
        },
      },
      { phrase: { text: 'Как ваша фамилия?', say: 'kahk VAH-shah fah-MEE-lee-yah', means: 'What is your family name?' } },
      { phrase: { text: 'Это моя электронная почта.', say: 'EH-tah mah-YAH eh-leek-TROHN-nah-yah POHCH-tah', means: 'This is my email.' } },
      { phrase: { text: 'Как ваше имя?', say: 'kahk VAH-sheh EE-myah', means: 'What is your first name?' } },
      { phrase: { text: 'Ваш телефон?', say: 'vahsh tee-lee-FOHN', means: 'Your phone number?' } },
      { speak: { text: 'Это моя фамилия.', say: 'EH-tah mah-YAH fah-MEE-lee-yah', means: 'This is my family name.' } },
      { speak: { text: 'Это мой телефон.', say: 'EH-tah moy tee-lee-FOHN', means: 'This is my phone.' } },
      {
        check: {
          ask: 'Which fits? «___ фамилия?» (your, polite)',
          replies: ['ваш', 'ваше', 'ваша'],
          right: 2,
          why: 'Фамилия is feminine, so ваша, like моя. Ваш goes with телефон and ваше with имя.',
        },
      },
      { say: 'To say an email aloud: the @ is called собака, “dog,” by many Russians. The dot is точка. So ivan@mail.ru is “ivan собака mail точка ru.”' },
      {
        say: 'Phone numbers in Russia begin with the country code +7. Say the digits in pairs or groups. And dates put the day first: 07.04.2026 is 7 April.',
        board: {
          title: 'Numbers and dates on forms',
          lines: [
            'Phone: +7 (495) 123-45-67',
            'Date: day.month.year  07.04.2026',
            '= 7 April 2026, not 4 July',
            'Пол: М (male) · Ж (female)',
          ],
        },
      },
      {
        check: {
          ask: 'A form shows the date 05.03.2026. Which date is it?',
          replies: ['May 3, 2026', 'March 5, 2026', 'March 20, 2005'],
          right: 1,
          why: 'Russian dates run day, month, year: 5 March 2026. The same numbers read as May 3 in a U.S. date.',
        },
      },
      { say: 'Many forms say Печатными буквами, “in print letters.” Write each letter apart, in capitals, never in cursive, so staff read it at a glance.' },
      { say: 'Care: fill a form only for a group you trust, and use made-up details when you practice. Never put a passport number or address on a practice form.' },
      { speak: { text: 'Меня зовут Майк.', say: 'mee-NYAH zah-VOOT mayk', means: 'My name is Mike.' } },
      { say: 'Before you hand a form in, read every box once from the top. A missing signature or a swapped name is the usual reason a form comes back.' },
      { say: 'The result is the form itself. A neat, complete form is what an employer or a club needs, and it tells them you took care.' },
      {
        lab: {
          title: 'Aunt Zina’s sign-up sheet',
          at: 2,
          intro: 'Come over to the kiosk. Aunt Zina keeps a clipboard for her regular customers, and today she needs your help to fill in the first page.',
          steps: [
            {
              do: 'Read the first field: «Фамилия»',
              ask: 'What goes in this box?',
              replies: ['Your family name', 'Your first name', 'Your phone number'],
              right: 0,
              why: 'Фамилия is the family name. Имя is the first name.',
            },
            {
              do: 'Read the next field: «Имя»',
              ask: 'What goes in this box?',
              replies: ['Your family name', 'Your phone number', 'Your first name'],
              right: 2,
              why: 'Имя is your first name, the one you give with Меня зовут.',
            },
            {
              do: 'Read the field: «Отчество (если есть)»',
              ask: 'You have no patronymic. What do you do?',
              replies: ['Leave it empty or ask', 'Write your phone number', 'Write your mother’s name'],
              right: 0,
              why: 'Если есть means “if there is one.” Most foreigners leave it empty or ask the person at the desk.',
            },
            {
              do: 'Read the field: «Дата: 07.04.2026»',
              ask: 'Which month is that?',
              replies: ['July', 'April', 'March'],
              right: 1,
              why: 'Day comes first, so 07.04 is 7 April.',
            },
            { do: 'Say the email aloud', see: 'You read «ivan собака mail точка ru» aloud. Aunt Zina grins: «Правильно!» Right! “Собака” makes everyone smile.' },
          ],
          record: 'Write down the fields of the form in Russian and what each one asks for.',
          after: 'Aunt Zina stamps the sheet: «Спасибо!» A form is not scary once you know its eight or ten words.',
        },
      },
      { translate: { ask: 'Write in Russian: Your family name (polite)', accept: ['Ваша фамилия', 'vasha familiya', 'vasha familia', 'vasha familija'], hint: 'Фамилия is feminine: ваша.' } },
      { translate: { ask: 'Write in Russian: my phone', accept: ['мой телефон', 'moy telefon', 'moi telefon', 'moj telefon'], hint: 'Телефон is masculine: мой.' } },
      { translate: { ask: 'Write in Russian: my email', accept: ['моя электронная почта', 'moya elektronnaya pochta', 'moia elektronnaia pochta'], hint: 'Электронная почта is feminine: моя.' } },
      {
        listen: {
          text: 'Ваша фамилия?',
          ask: 'What did the clerk ask for?',
          replies: ['Your first name', 'Your family name', 'Your phone number'],
          right: 1,
          why: 'Ваша фамилия is your family name. For the first name she would say ваше имя.',
        },
      },
      {
        explain: {
          ask: 'Explain two ways a Russian form differs from one in English: the order of names and the way dates are written.',
          look: ['family', 'first', 'day', 'month'],
          model: 'Many Russian forms ask the family name first, then the first name, then the patronymic. Dates are written day, month, year, with dots: 07.04.2026 is 7 April.',
        },
      },
      { pause: 'Вопросы? Any questions about forms? Ask me — hold V to talk, or type it.' },
    ],
    recap: [
      'A form uses plain nouns: Фамилия (f), Имя (n), Отчество, Телефон (m), Электронная почта (f).',
      'Ваш, ваша, ваше are the polite “your,” and they match the noun like мой, моя, моё.',
      'Say @ as собака and the dot as точка; dates run day.month.year; write in print letters.',
    ],
    words: [
      { term: 'фамилия', means: 'family name', say: 'fah-MEE-lee-yah' },
      { term: 'отчество', means: 'patronymic', say: 'OHT-chees-tvah' },
      { term: 'телефон', means: 'phone', say: 'tee-lee-FOHN' },
      { term: 'электронная почта', means: 'email', say: 'eh-leek-TROHN-nah-yah POHCH-tah' },
      { term: 'пол', means: 'sex (on a form)', say: 'pohl' },
      { term: 'дата', means: 'date', say: 'DAH-tah' },
      { term: 'подпись', means: 'signature', say: 'POHD-pees' },
      { term: 'ваш, ваша, ваше', means: 'your (polite)', say: 'vahsh, VAH-shah, VAH-sheh' },
      { term: 'собака', means: '@ (also: dog)', say: 'sah-BAH-kah' },
      { term: 'точка', means: 'dot, period', say: 'TOHCH-kah' },
      { term: 'если есть', means: 'if there is one', say: 'YEHS-lee yest' },
    ],
    homework: {
      deed: 'Fill in a practice Russian form twice, once with made-up data',
      how: '1. On paper, draw a form with these fields: Фамилия, Имя, Отчество (если есть), Пол, Дата, Телефон, Электронная почта, Подпись. 2. Fill it in print letters with a made-up person, using the date format day.month.year. 3. Fill a second copy with just your first name and the rest left empty. 4. Say the email address aloud in Russian, with собака and точка. Keep both pages. Never write real passport numbers or an address.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'russ102-11',
    title: 'The first message to a language partner',
    minutes: 12,
    goals: [
      'Write a friendly first message in Russian in five or six sentences',
      'Type Russian and proofread gender and verb endings',
      'Stay safe and polite on a language-exchange app',
    ],
    steps: [
      {
        say: 'Привет! Today’s case is a real one: you find a language partner on an app and write the first message. Most people send too much or too little.',
        board: {
          title: 'RUSS 102 · Lesson 11: The first message',
          lines: [
            'Привет! Меня зовут …',
            'Who you are · what you like',
            'End with a question: А ты?',
            'Type it, proofread it, stay safe',
          ],
        },
      },
      { say: 'Language-exchange apps, like Tandem and HelloTalk, match people who learn each other’s language. Tutoring sites, like italki, are a paid way to do it.' },
      {
        say: 'A good first message has four parts: a greeting, who you are, two things you like, and a question back. It is short enough to read in ten seconds.',
        board: {
          title: 'A first message that works',
          lines: [
            'Привет! Меня зовут Майк.',
            'Я студент. Я учу русский язык.',
            'Я люблю читать и смотреть фильмы.',
            'А ты? У тебя есть собака?',
          ],
        },
      },
      { say: 'Your partner is learning English, so offer help in return. Say, in English, that you will correct their messages too. A fair trade lasts longer.' },
      { say: 'Why ты here? On exchange apps, people your age usually use ты. If the partner is older or writes with вы, answer with вы. Follow their lead.' },
      { phrase: { text: 'Привет! Как дела?', say: 'pree-VYEHT! kahk dee-LAH', means: 'Hi! How are you?' } },
      { phrase: { text: 'Хорошо, а у тебя?', say: 'khah-rah-SHOH, ah oo tee-BYAH', means: 'Fine, and you?' } },
      { speak: { text: 'Привет! Меня зовут Майк.', say: 'pree-VYEHT! mee-NYAH zah-VOOT mayk', means: 'Hi! My name is Mike.' } },
      { say: 'Notice А у тебя? It uses the pattern from Lesson 2, “at you,” to ask “and how about you?” It is much more natural than just repeating the question.' },
      { phrase: { text: 'Я люблю смотреть фильмы.', say: 'yah lyoob-LYOO smaht-RYEHT FEEL-mih', means: 'I like to watch films.' } },
      {
        say: 'Now typing. Add a Russian keyboard in your settings. A phonetic layout puts each Cyrillic letter on the English key that sounds alike.',
        board: {
          title: 'Typing and proofreading',
          lines: [
            'Add a Russian keyboard in settings',
            'Phonetic layout: ф on F, м on M',
            'Proofread: gender, verb ending, name',
            'Read it aloud before you send',
          ],
        },
      },
      { say: 'A translation tool can help you check, but never let one write your message. It misses gender, like Я студент from a woman, and hides your mistakes.' },
      {
        check: {
          ask: 'A translation tool gives “Я студент” for a woman writing about herself. What do you fix?',
          replies: ['Nothing, it is fine', 'Change it to Я студентка', 'Change it to Я студентов'],
          right: 1,
          why: 'A woman says студентка. The tool does not know who you are, so you check gender yourself.',
        },
      },
      { phrase: { text: 'Я учу русский язык.', say: 'yah oo-CHOO ROOS-kee yah-ZIHK', means: 'I study Russian.' } },
      { say: 'Write in simple present sentences. They are easy to read and easy to answer, and your partner will correct you gently. That is what the app is for.' },
      { say: 'Safety first. Keep chats in the app. Never share your address, school, passport or bank details, and never send money. If someone pushes, block them.',
        board: {
          title: 'Stay safe online',
          lines: [
            'Keep the chat inside the app',
            'First name only',
            'No address, school, passport or bank details',
            'Never send money · block and report',
          ],
        } },
      { speak: { text: 'Я учу русский язык.', say: 'yah oo-CHOO ROOS-kee yah-ZIHK', means: 'I study Russian.' } },
      { say: 'Do not panic if the reply comes in fast Russian. Read it slowly, look up one word at a time, and answer in short sentences. Nobody expects more.' },
      { say: 'Be kind and clear. Answer their questions, and offer to help with your language too. A good partner is a trade: you give English, they give Russian.' },
      {
        check: {
          ask: 'Which belongs in a first message to a new partner?',
          replies: ['Your home address', 'Your name, two likes and a question back', 'Your phone number'],
          right: 1,
          why: 'Keep it friendly and light: name, a little about you, and a question. Private details stay private.',
        },
      },
      { speak: { text: 'А ты?', say: 'ah tih', means: 'And you?' } },
      { translate: { ask: 'Write in Russian: And you? (to a friend)', accept: ['А ты?', 'a ty', 'a tyi', 'a ti'], hint: 'Just two short words.' } },
      { translate: { ask: 'Write in Russian: I like to read.', accept: ['Я люблю читать.', 'ya lyublyu chitat', 'ya liubliu chitat'], hint: 'я люблю + читать.' } },
      { translate: { ask: 'Write in Russian: Do you have a dog? (to a friend)', accept: ['У тебя есть собака?', 'u tebya est sobaka', 'u tebia est sobaka', 'u tebja est sobaka'], hint: 'у тебя есть + собака.' } },
      {
        listen: {
          text: 'Привет! Как дела?',
          ask: 'What is she asking?',
          replies: ['What is your name?', 'How are you?', 'Do you have a dog?'],
          right: 1,
          why: 'Как дела? is “how are things?” A short answer is Хорошо, or Нормально, then А у тебя?',
        },
      },
      {
        note: {
          prompt: 'Write your own first message in Russian: greeting, name, two likes, and a question back. Five or six sentences, no more.',
          example: 'Привет! Меня зовут Майк. Я студент. Я люблю читать. А ты?',
        },
      },
      { pause: 'Вопросы? Any questions about writing to a partner? Ask me — hold V to talk, or type it.' },
    ],
    recap: [
      'A first message: greeting, who you are, two likes, a question back. Short enough to read in ten seconds.',
      'On exchange apps, follow your partner’s lead on ты and вы; А у тебя? is a natural way to ask back.',
      'Proofread gender and endings yourself; never let a translation tool write for you.',
      'Keep chats in the app and keep private details private.',
    ],
    words: [
      { term: 'привет', means: 'hi', say: 'pree-VYEHT' },
      { term: 'как дела?', means: 'how are things?', say: 'kahk dee-LAH' },
      { term: 'хорошо', means: 'fine, well', say: 'khah-rah-SHOH' },
      { term: 'нормально', means: 'okay, so-so', say: 'nahr-MAHL-nah' },
      { term: 'а у тебя?', means: 'and you? (to a friend)', say: 'ah oo tee-BYAH' },
      { term: 'а ты?', means: 'and you?', say: 'ah tih' },
      { term: 'смотреть фильмы', means: 'to watch films', say: 'smaht-RYEHT FEEL-mih' },
      { term: 'русский', means: 'Russian', say: 'ROOS-kee' },
      { term: 'английский', means: 'English', say: 'ahn-GLEE-skee' },
    ],
    homework: {
      deed: 'Write and proofread a first message to a language partner',
      how: '1. Write a first message in Russian with six sentences: greeting, name, what you do, two likes, a question back. 2. Add a Russian keyboard and type it, not paste it. 3. Proofread with the four-step check from Lesson 8: gender, adjective, verb, не. 4. Read it aloud once. You do not have to send it; if you do, use an app’s own chat and share only your first name. Keep the file.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'russ102-12',
    title: 'Running a 15-minute session with a tutor',
    minutes: 13,
    goals: [
      'Plan a short practice session so you speak most of the time',
      'Ask for slower speech, a repeat or a meaning in Russian',
      'Log your mistakes and send a thank-you message after',
    ],
    steps: [
      {
        say: 'Добрый день! Case four: you have booked a first lesson with a tutor, fifteen minutes. Language learners call it a trial lesson. Make it count.',
        board: {
          title: 'RUSS 102 · Lesson 12: A session with a tutor',
          lines: [
            'Plan · Speak · Ask · Log',
            'Говорите медленно, пожалуйста',
            'Что это значит?',
            'Спасибо за урок!',
          ],
        },
      },
      {
        say: 'Plan before you start. One page, with three goals and the sentences you want to say. A tutor can only help if you give them something to work on.',
        board: {
          title: 'A one-page plan',
          lines: [
            'Goal 1: introduce myself',
            'Goal 2: describe my family',
            'Goal 3: say what I like',
            'Questions I want to ask',
          ],
        },
      },
      { say: 'Ask your tutor to correct only one kind of mistake at a time. Say, in English, “please fix gender today.” Too many corrections can bury you.' },
      { say: 'During the lesson, aim to speak about two thirds of the time. A tutor should not be your audience. You are the one who needs the practice.' },
      {
        say: 'You need a few survival phrases. Говорите медленно, пожалуйста means “please speak slowly.” Что это значит? means “what does this mean?”',
        board: {
          title: 'Survival phrases',
          lines: [
            'Говорите медленно, пожалуйста.',
            'Что это значит?',
            'Как по-русски “book”?',
            'Я не знаю.',
          ],
        },
      },
      { phrase: { text: 'Говорите медленно, пожалуйста.', say: 'gah-vah-REE-tyeh MYEHD-lyeh-nah, pah-ZHAHL-stah', means: 'Please speak slowly.' } },
      { phrase: { text: 'Что это значит?', say: 'shtoh EH-tah ZNAH-cheet', means: 'What does this mean?' } },
      { speak: { text: 'Говорите медленно, пожалуйста.', say: 'gah-vah-REE-tyeh MYEHD-lyeh-nah, pah-ZHAHL-stah', means: 'Please speak slowly.' } },
      { phrase: { text: 'Как по-русски “book”?', say: 'kahk pah-ROOS-kee book', means: 'How do you say “book” in Russian?' } },
      { speak: { text: 'Я не знаю.', say: 'yah nee ZNAH-yoo', means: 'I do not know.' } },
      {
        check: {
          ask: 'The tutor speaks very fast, and you are lost. What do you say?',
          replies: ['Говорите медленно, пожалуйста', 'Я студентка', 'Очень приятно'],
          right: 0,
          why: 'You ask them to slow down. Я студентка and Очень приятно are fine phrases, but they do not help here.',
        },
      },
      { speak: { text: 'Что это значит?', say: 'shtoh EH-tah ZNAH-cheet', means: 'What does this mean?' } },
      { phrase: { text: 'Спасибо за урок!', say: 'spah-SEE-bah zah oo-ROHK', means: 'Thank you for the lesson!' } },
      { say: 'Silence is fine. If you need a moment to think, say Минутку, “just a minute.” Professionals do this, and nobody minds.' },
      { say: 'Keep a notebook open for the whole session. Write each new word with its gender, and each correction exactly as the tutor says it.' },
      {
        say: 'After the lesson, build an error log: what you said, what is right, and the rule. A log turns a mistake into a note you will not need twice.',
        board: {
          title: 'Your error log',
          lines: [
            'I said: Я студент (I am a woman)',
            'Right: Я студентка',
            'Rule: a woman says студентка',
            'Review it before your next lesson',
          ],
        },
      },
      { say: 'For a paid lesson, book and pay inside the platform that lists the tutor, be on time, and ask before you record. Never move money outside the site.' },
      { say: 'Review your log the next morning, not a week later. Ten minutes of reading it aloud makes the corrections stick far better than nothing.' },
      { say: 'A good tutor listens for patterns. If you keep missing gender, say so, and ask for a few short drills at the start of the next lesson.' },
      { say: 'End kindly. Say Спасибо за урок! and send a short message with your next goal. Tutors remember students who say what they want to practice.' },
      {
        check: {
          ask: 'Where should you pay for a booked lesson?',
          replies: ['By private transfer to the tutor', 'In cash at their door', 'Inside the platform that lists the tutor'],
          right: 2,
          why: 'A site’s payment system protects you and the tutor. Paying outside it removes that protection.',
        },
      },
      {
        lab: {
          title: 'A practice session at the demonstration table',
          at: 0,
          intro: 'Come over to the demonstration table. The professor has set out a tutor’s notebook, a small timer and a page for your error log.',
          steps: [
            {
              do: 'Start the timer and hear a very fast sentence',
              ask: 'What is your first move?',
              replies: ['Говорите медленно, пожалуйста', 'Say nothing', 'Спасибо за урок'],
              right: 0,
              why: 'Ask them to slow down. You are there to learn, not to guess.',
            },
            {
              do: 'Hear an unknown word',
              ask: 'How do you ask what it means?',
              replies: ['Что это значит?', 'Я не знаю', 'Как дела?'],
              right: 0,
              why: 'Что это значит? is “what does this mean?” Я не знаю is “I do not know.”',
            },
            { do: 'Write the word in your notebook', see: 'You write it with its gender and one example sentence. The professor nods: “A word with a sentence stays with you.”' },
            {
              do: 'Fill in the error log',
              ask: 'You said «У меня есть мой брат» and your tutor fixed it. What goes in the rule column?',
              replies: ['Short: У меня есть брат, no мой needed', 'Nothing, it is fine', 'Use ты'],
              right: 0,
              why: 'After есть you say the plain thing: У меня есть брат. Мой is for Это мой брат.',
            },
          ],
          record: 'Write your first three error-log entries from this week in Russian practice.',
          after: 'Fifteen minutes, one page, one log. That is how professionals learn a language on a schedule.',
        },
      },
      { translate: { ask: 'Write in Russian: Please speak slowly.', accept: ['Говорите медленно, пожалуйста.', 'govorite medlenno pozhaluysta', 'govorite medlenno pozhalujsta', 'govorite medlenno pozhaluista'], hint: 'говорите + медленно + пожалуйста.' } },
      { translate: { ask: 'Write in Russian: What does this mean?', accept: ['Что это значит?', 'chto eto znachit', 'shto eto znachit'], hint: 'что + это + значит.' } },
      { translate: { ask: 'Write in Russian: Thank you for the lesson.', accept: ['Спасибо за урок!', 'spasibo za urok', 'spasibo za urok!'], hint: 'спасибо + за + урок.' } },
      {
        listen: {
          text: 'Что вы делаете?',
          ask: 'What did the tutor ask?',
          replies: ['What are you doing?', 'What is your name?', 'What does this mean?'],
          right: 0,
          why: 'Что вы делаете? is “what are you doing?” in the polite form. Делаете is the вы form of делать.',
        },
      },
      {
        explain: {
          ask: 'Explain how you plan and review a short session with a tutor so you learn the most.',
          look: ['plan', 'ask', 'log', 'speak'],
          model: 'Make a one-page plan with goals and sentences. In the lesson, speak most of the time and ask for slower speech or meanings. Afterwards keep an error log and send a thank-you.',
        },
      },
      { pause: 'Вопросы? Any questions about lessons with a tutor? Ask me — hold V to talk, or type it.' },
    ],
    recap: [
      'Plan one page with goals; speak about two thirds of the time.',
      'Говорите медленно, пожалуйста; Что это значит?; Как по-русски …? keep a session moving.',
      'Keep an error log: what you said, what is right, and the rule.',
      'Pay inside the platform, be on time, ask before recording, and thank the tutor.',
    ],
    words: [
      { term: 'говорите', means: 'speak (polite command)', say: 'gah-vah-REE-tyeh' },
      { term: 'медленно', means: 'slowly', say: 'MYEHD-lyeh-nah' },
      { term: 'что это значит?', means: 'what does this mean?', say: 'shtoh EH-tah ZNAH-cheet' },
      { term: 'как по-русски …?', means: 'how do you say … in Russian?', say: 'kahk pah-ROOS-kee' },
      { term: 'я не знаю', means: 'I do not know', say: 'yah nee ZNAH-yoo' },
      { term: 'урок', means: 'lesson', say: 'oo-ROHK' },
      { term: 'слово', means: 'word', say: 'SLOH-vah' },
      { term: 'ошибка', means: 'mistake', say: 'ah-SHIP-kah' },
      { term: 'спасибо за урок', means: 'thanks for the lesson', say: 'spah-SEE-bah zah oo-ROHK' },
    ],
    homework: {
      deed: 'Hold a 10-minute practice talk and write five error-log entries',
      how: '1. Write a one-page plan with three goals and your sentences. 2. Talk for ten minutes with a real partner, a classmate or a tutor you booked on a trusted site; if you have none, talk out loud alone and record yourself. 3. Use Говорите медленно, пожалуйста or Что это значит? at least once. 4. Afterwards write five error-log entries: what you said, what is right, the rule. Keep the plan and the log.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'russ102-13',
    title: 'Your project, step one: plan your “About me” page',
    minutes: 12,
    goals: [
      'Choose who your Russian profile is for and which “you” to use',
      'List ten facts about yourself and match each to a sentence frame',
      'Mark the gender of each noun before you write a word',
    ],
    steps: [
      {
        say: 'Привет! Unit four is one project, carried through four lessons: a one-page profile in Russian that you write, check, record and show.',
        board: {
          title: 'RUSS 102 · Lesson 13: Plan it',
          lines: [
            'Project: a one-page “About me” in Russian',
            '13 plan · 14 write · 15 check · 16 show',
            'Ten facts, ten sentences',
            'Plan first, then write',
          ],
        },
      },
      { say: 'The page is called Обо мне, “about me.” You do not need to learn how that phrase is built yet. Treat it as a title, like a label on a folder.' },
      {
        say: 'Real people use a page like this: on an exchange app, in a tutor’s intro form, or in a first email to a class. Pick one reader, real or imagined.',
        board: {
          title: 'Who is it for?',
          lines: [
            'A language partner on an app (ты)',
            'A tutor you will book (вы)',
            'A class or a club (вы)',
            'Choose one and keep to its “you”',
          ],
        },
      },
      {
        say: 'Now the facts. Choose ten about yourself, simple ones, each of which you can say with what you already know. Here is the list to draw from.',
        board: {
          title: 'Ten facts to choose from',
          lines: [
            'Your name · what you do or study',
            'Languages you speak · Russian you are learning',
            'Family · a pet · your room or home',
            'Two things you like · a question back',
          ],
        },
      },
      { say: 'Write the facts in plain English first, one line each. Do not translate whole sentences. Pick a Russian frame instead, and fill it in.' },
      {
        say: 'A frame is a sentence with a gap. You have met them all. You copy the frame and change one word, and the grammar comes with it.',
        board: {
          title: 'Frames you already know',
          lines: [
            'Меня зовут …  ·  Я студент(ка).  ·  Я работаю.',
            'Я учу русский язык.  ·  Я немного говорю по-…',
            'У меня есть …  ·  Это мой / моя / моё …',
            'Я люблю …  ·  Моя комната …  ·  А ты?',
          ],
        },
      },
      { phrase: { text: 'Меня зовут Майк. Я студент.', say: 'mee-NYAH zah-VOOT mayk. yah stoo-DYEHNT', means: 'My name is Mike. I am a student.' } },
      { phrase: { text: 'Я учу русский язык.', say: 'yah oo-CHOO ROOS-kee yah-ZIHK', means: 'I study Russian.' } },
      { phrase: { text: 'У меня есть сестра.', say: 'oo mee-NYAH yest sees-TRAH', means: 'I have a sister.' } },
      { phrase: { text: 'Я люблю читать и гулять.', say: 'yah lyoob-LYOO chee-TAHT ee goo-LYAHT', means: 'I like to read and to walk.' } },
      { say: 'Next, a trick that saves most mistakes: mark each noun’s gender before you write. Put m, f or n beside it, and the little words are decided.' },
      {
        check: {
          ask: 'Which fact goes with the frame “Я люблю …”?',
          replies: ['My sister is called Katya', 'I like to read', 'I have a cat'],
          right: 1,
          why: 'Я люблю … is for what you like or love: Я люблю читать. My sister’s name needs зовут, and “I have” needs у меня есть.',
        },
      },
      {
        check: {
          ask: 'Why do you mark each noun’s gender before you write?',
          replies: ['It picks мой/моя/моё and the adjective ending', 'Every Russian form asks for it', 'It makes sentences longer'],
          right: 0,
          why: 'Once you know the gender, the little words and the adjective ending follow. The mark is a note to yourself.',
        },
      },
      {
        say: 'Last, how you will know it is done: ten or eleven short sentences, none failing the four-step check, a real reader, and a sixty-second recording.',
        board: {
          title: 'Done means',
          lines: [
            '10–11 short sentences',
            'No fail on the four-step check',
            'One real reader looked at it',
            'A 60-second recording',
          ],
        },
      },
      { say: 'Keep each fact small and true. “I have a sister” is a fine fact. You are not writing a speech, only a few lines that sound like you.' },
      { say: 'The privacy rule holds: first name only. No address, school, phone or passport on a page someone else will read. A profile is public to its reader.' },
      { say: 'Set aside four short sittings, one for each lesson of this unit. Twenty to thirty minutes a time is enough, and a small step each day beats a big one.' },
      { say: 'Also stay inside what you know. If you cannot yet say something, leave it out. A simple correct page beats an ambitious wrong one.' },
      {
        lab: {
          title: 'Matching facts to frames',
          at: 0,
          intro: 'Come over to the demonstration table. The professor has put a fact card and three frame cards on it. Pick the frame that fits.',
          steps: [
            {
              do: 'Read the fact card: “I have a sister.”',
              ask: 'Which frame?',
              replies: ['У меня есть сестра', 'Я есть сестра', 'Мой сестра'],
              right: 0,
              why: 'For “I have,” use у меня есть and then the plain thing: сестра.',
            },
            {
              do: 'Read the fact card: “I like tea.”',
              ask: 'Which frame?',
              replies: ['Я любит чай', 'Я любишь чай', 'Я люблю чай'],
              right: 2,
              why: 'With я the verb is люблю. Любит is for он and любишь for ты.',
            },
            {
              do: 'Read the fact card: “I am a student” (a woman)',
              ask: 'Which frame?',
              replies: ['Я студентка', 'Я студент', 'Я студентов'],
              right: 0,
              why: 'A woman says студентка. Marking the gender in the plan catches this one early.',
            },
            { do: 'Tick the three cards', see: 'The professor ticks each: “Frames in, facts out. Your page is half written already, and you have not typed a letter.”' },
          ],
          record: 'Write your ten facts in English, with the Russian frame beside each one.',
          after: 'A plan like this is how professionals work in a new language: facts first, frames second, writing last.',
        },
      },
      { translate: { ask: 'Write in Russian: I have a sister.', accept: ['У меня есть сестра.', 'u menya est sestra', 'u menia est sestra', 'u menja est sestra'], hint: 'у меня есть + сестра.' } },
      { translate: { ask: 'Write in Russian: I study Russian.', accept: ['Я учу русский язык.', 'ya uchu russkiy yazyk', 'ya uchu russkij yazyk', 'ia uchu russkii iazyk'], hint: 'я учу + русский язык.' } },
      { speak: { text: 'У меня есть собака.', say: 'oo mee-NYAH yest sah-BAH-kah', means: 'I have a dog.' } },
      { speak: { text: 'Я студентка.', say: 'yah stoo-DYEHNT-kah', means: 'I am a student (a woman says this).' } },
      { speak: { text: 'Моя комната маленькая.', say: 'mah-YAH KOHM-nah-tah MAH-leen-kah-yah', means: 'My room is small.' } },
      {
        listen: {
          text: 'Я люблю читать и гулять.',
          ask: 'What does she like?',
          replies: ['To read and to walk', 'To read and to watch films', 'To walk and to sleep'],
          right: 0,
          why: 'Читать is “to read” and гулять is “to walk.” И joins them.',
        },
      },
      {
        note: {
          prompt: 'List your ten facts in English and write the Russian frame beside each. Mark m, f or n on every noun you plan to use.',
          example: 'I have a sister → У меня есть сестра (f). I like to read → Я люблю читать.',
        },
      },
      { pause: 'Вопросы? Any questions about the plan? Ask me — hold V to talk, or type it.' },
    ],
    recap: [
      'The project is a one-page “About me” in Russian: plan, write, check, show.',
      'Pick one reader and keep to its “you,” then choose ten simple facts and match each to a frame.',
      'Mark every noun’s gender before writing, and keep private details off the page.',
    ],
    words: [
      { term: 'проект', means: 'project', say: 'prah-YEHKT' },
      { term: 'план', means: 'plan', say: 'plahn' },
      { term: 'страница', means: 'page', say: 'strah-NEE-tsah' },
      { term: 'предложение', means: 'sentence', say: 'preed-lah-ZHEH-nee-yeh' },
      { term: 'обо мне', means: 'about me (a title)', say: 'OH-bah mnyeh' },
      { term: 'факт', means: 'fact', say: 'fahkt' },
      { term: 'список', means: 'list', say: 'SPEE-sahk' },
      { term: 'слово', means: 'word', say: 'SLOH-vah' },
    ],
    homework: {
      deed: 'Plan your Russian “About me”: ten facts and ten frames',
      how: '1. Decide who your page is for and whether you will use ты or вы with them. 2. Write ten facts about yourself in plain English, one per line, using only things you can say with what you know. 3. Beside each, write the Russian frame from the board and mark the gender (m, f or n) of every noun. 4. Write your done-list: 10 sentences, a four-step check, one reader, a 60-second recording. Keep the plan page.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'russ102-14',
    title: 'Your project, step two: write ten sentences',
    minutes: 13,
    goals: [
      'Draft each sentence by copying a frame and changing one word',
      'Type Russian, mark the stress, and read each sentence aloud',
      'Avoid the common drafting traps',
    ],
    steps: [
      {
        say: 'Здравствуйте! Today you write the first draft of your page. Here is a model by Майк, our student, so you can see the size and the shape.',
        board: {
          title: 'RUSS 102 · Lesson 14: Write it',
          lines: [
            'Привет! Меня зовут Майк.',
            'Я студент. Я учу русский язык.',
            'Я немного говорю по-русски.',
            'У меня есть сестра. Она работает.',
          ],
        },
      },
      {
        say: 'The second half of Майк’s page. Notice how plain it is: every sentence does one job, and every one uses a frame you know.',
        board: {
          title: 'Майк, part two',
          lines: [
            'У меня есть собака.',
            'Я люблю читать и гулять.',
            'Моя комната маленькая.',
            'А ты?',
          ],
        },
      },
      { say: 'Write in the order of Майк’s page. Name first, a question back last. A reader meets you in the same order a person would in a short talk.' },
      { say: 'Count them: ten or eleven short sentences. Name, study, languages, family, a pet, likes, the room, a question back. Your page can have this shape.' },
      { phrase: { text: 'Я немного говорю по-русски.', say: 'yah nee-MNOH-gah gah-vah-RYOO pah-ROOS-kee', means: 'I speak a little Russian.' } },
      { phrase: { text: 'Моя комната маленькая.', say: 'mah-YAH KOHM-nah-tah MAH-leen-kah-yah', means: 'My room is small.' } },
      { phrase: { text: 'У меня есть сестра. Она работает.', say: 'oo mee-NYAH yest sees-TRAH. ah-NAH rah-BOH-tah-yeht', means: 'I have a sister. She works.' } },
      {
        say: 'Draft by frame. Take a fact from your plan, copy its frame, swap in your own word, and set the verb ending for the person. Four steps each time.',
        board: {
          title: 'Drafting, sentence by sentence',
          lines: [
            '1. Copy the frame',
            '2. Swap in your word, with its gender',
            '3. Check the verb ending for the person',
            '4. Read it aloud',
          ],
        },
      },
      { phrase: { text: 'Привет! А ты?', say: 'pree-VYEHT! ah tih', means: 'Hi! And you?' } },
      { say: 'Type it, do not paste. Use your Russian keyboard: typing is practice with the letters too. Write one sentence a line, to check them one by one.' },
      { say: 'For each new word, look up its stress. Wiktionary marks it with an accent. Write the stressed vowel in capitals in the margin, for reading aloud.' },
      { speak: { text: 'Я люблю читать и гулять.', say: 'yah lyoob-LYOO chee-TAHT ee goo-LYAHT', means: 'I like to read and to walk.' } },
      { speak: { text: 'У меня есть собака.', say: 'oo mee-NYAH yest sah-BAH-kah', means: 'I have a dog.' } },
      { speak: { text: 'Привет! Меня зовут Майк.', say: 'pree-VYEHT! mee-NYAH zah-VOOT mayk', means: 'Hi! My name is Mike.' } },
      {
        check: {
          ask: 'Which is the better sentence for a beginner’s page?',
          replies: ['A long one copied from a translation tool', 'A short one you built and can say yourself', 'One with words you have not met'],
          right: 1,
          why: 'A short sentence you built is yours, and you can say it. Copied or unfamiliar words hide mistakes you cannot see.',
        },
      },
      {
        say: 'Four traps for first drafts. Я есть for “I have.” The wrong gender after Это. A man’s студент on a woman’s page. And sentences too long to say.',
        board: {
          title: 'Four drafting traps',
          lines: [
            'Я есть брат ✗ → У меня есть брат ✓',
            'Это мой комната ✗ → Это моя комната ✓',
            'Я студент (woman) ✗ → Я студентка ✓',
            'Too long to say aloud → cut it in two',
          ],
        },
      },
      {
        check: {
          ask: 'You wrote «Это мой комната». What is the fix?',
          replies: ['Это моя комната', 'Это моё комната', 'Это мои комната'],
          right: 0,
          why: 'Комната ends in -а, so it is feminine: моя комната. Мой is masculine and моё is neuter.',
        },
      },
      { say: 'Some sentences will be easy and some will take three tries. That is normal. A first draft is only a draft, and the next lesson is for fixing it.' },
      { say: 'Read each sentence aloud right after you write it. If it is hard to say, it is probably too long, or an ending is off. Shorten it and say it again.' },
      { say: 'Mark any sentence you doubt with a question mark. Nothing is lost: those sentences go to the check in the next lesson, where doubts get answered.' },
      { say: 'Do not let a tool write for you. If you must look something up, look up one word or one ending, never a whole sentence. The page must be your Russian.' },
      {
        check: {
          ask: 'How do you find where the stress falls in a new word?',
          replies: ['It is always on the first syllable', 'It is always on the last syllable', 'A dictionary like Wiktionary marks it'],
          right: 2,
          why: 'Russian stress moves from word to word, so there is no rule to rely on. A dictionary shows it with an accent mark.',
        },
      },
      { translate: { ask: 'Write in Russian: She works.', accept: ['Она работает.', 'ona rabotaet', 'ona rabotayet', 'ona rabotaiet'], hint: 'она + работает.' } },
      { translate: { ask: 'Write in Russian: My friend likes to walk.', accept: ['Мой друг любит гулять.', 'moy drug lyubit gulyat', 'moi drug liubit guliat', 'moj drug ljubit guljat'], hint: 'мой друг + любит + гулять.' } },
      { translate: { ask: 'Write in Russian: I like to read and to walk.', accept: ['Я люблю читать и гулять.', 'ya lyublyu chitat i gulyat', 'ya liubliu chitat i guliat', 'ia liubliu chitat i guliat'], hint: 'я люблю + читать и гулять.' } },
      {
        listen: {
          text: 'У меня есть сестра. Она работает.',
          ask: 'What did she say?',
          replies: ['I have a sister. She works.', 'I have a brother. He works.', 'I have a sister. She reads.'],
          right: 0,
          why: 'Сестра is “sister,” она is “she” and работает is “works.”',
        },
      },
      {
        explain: {
          ask: 'Explain the steps you will follow to draft each sentence of your page.',
          look: ['frame', 'gender', 'ending', 'aloud'],
          model: 'Copy a frame, swap in my own word with its gender, check the verb ending for the person, and read the sentence aloud. Doubts get a question mark for the check.',
        },
      },
      { pause: 'Вопросы? Any questions about drafting? Ask me — hold V to talk, or type it.' },
    ],
    recap: [
      'Draft each sentence by frame: copy it, swap in your word with its gender, fix the verb ending, read it aloud.',
      'Type, do not paste; look up stress in a dictionary; mark doubts with a question mark.',
      'Avoid Я есть, wrong-gender little words, a man’s студент on a woman’s page, and sentences too long to say.',
    ],
    words: [
      { term: 'черновик', means: 'a draft', say: 'chehr-nah-VEEK' },
      { term: 'ударение', means: 'stress (in a word)', say: 'oo-dah-RYEH-nee-yeh' },
      { term: 'клавиатура', means: 'keyboard', say: 'klah-vee-ah-TOO-rah' },
      { term: 'вслух', means: 'aloud', say: 'fslookh' },
      { term: 'страница', means: 'page', say: 'strah-NEE-tsah' },
      { term: 'сестра', means: 'sister', say: 'sees-TRAH' },
      { term: 'собака', means: 'dog', say: 'sah-BAH-kah' },
      { term: 'комната', means: 'room', say: 'KOHM-nah-tah' },
    ],
    homework: {
      deed: 'Write the full ten-sentence draft of your Russian page',
      how: '1. Open your plan from Lesson 13. 2. Write all ten or eleven sentences on a document or paper, one per line, using your frames, typed on a Russian keyboard if you can. 3. Beside each new word, write its stress in capitals from a dictionary. 4. Read each sentence aloud once and put a question mark by any you doubt. Save the draft; do not use a tool to write it.',
      link: 'https://en.wiktionary.org',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'russ102-15',
    title: 'Your project, step three: check and improve it',
    minutes: 13,
    goals: [
      'Check a whole page with the four-step method and read it aloud',
      'Ask a real reader for the right kind of help',
      'Keep a change log so each correction teaches you something',
    ],
    steps: [
      {
        say: 'Привет! A first draft is never the end. Writers in every language check and revise, and so do you. Today your page gets better.',
        board: {
          title: 'RUSS 102 · Lesson 15: Check it',
          lines: [
            'Four-step check on a whole page',
            'Read aloud · look things up',
            'Ask a real reader',
            'Keep a change log',
          ],
        },
      },
      {
        say: 'You know the four-step check from Lesson 8. Now you run it on every sentence of the page, in order, with a pen in hand.',
        board: {
          title: 'The check, every sentence',
          lines: [
            '1. Underline the noun; write m, f or n',
            '2. Check мой, моя, моё and он, она, оно',
            '3. Check the adjective ending',
            '4. Circle the verb; match it to the person',
          ],
        },
      },
      { say: 'Leave your pen on the page as you read, and put a dot above any word you stumble over. After the pass, the dots show you where to look again.' },
      { say: 'Then read the whole page aloud, slowly. A stumble usually hides a problem: a long sentence, an ending you doubt, or a word with the wrong stress.' },
      {
        say: 'Mistakes hide in a few places. Look at these four first, because you will make them most.',
        board: {
          title: 'Where mistakes hide',
          lines: [
            'Я студент on a woman’s page',
            'Little words that do not match the noun',
            'A verb ending that does not match the person',
            'учу, not учю',
          ],
        },
      },
      { say: 'Give your draft a night’s rest before you check it. Mistakes you could not see yesterday often jump out in the morning.' },
      { say: 'For each doubt, look it up. Wiktionary shows a noun’s gender, a word’s stress and a verb’s whole table of forms. You learn the rule, not only the fix.' },
      { phrase: { text: 'Это правильно?', say: 'EH-tah PRAH-veel-nah', means: 'Is this correct?' } },
      { phrase: { text: 'Это моя комната.', say: 'EH-tah mah-YAH KOHM-nah-tah', means: 'This is my room.' } },
      {
        say: 'Next, a real reader. A tutor can check a page in ten minutes, and a partner on an app often helps for free. They find what you cannot.',
        board: {
          title: 'Ask your reader well',
          lines: [
            'Send one page, not ten',
            'Say what to look for: gender and verbs',
            'Ask in Russian: Это правильно?',
            'Thank them: Спасибо!',
          ],
        },
      },
      { speak: { text: 'Это правильно?', say: 'EH-tah PRAH-veel-nah', means: 'Is this correct?' } },
      { phrase: { text: 'Мы работаем.', say: 'mih rah-BOH-tah-yeem', means: 'We work.' } },
      { phrase: { text: 'Она студентка.', say: 'ah-NAH stoo-DYEHNT-kah', means: 'She is a student.' } },
      { speak: { text: 'Мы работаем.', say: 'mih rah-BOH-tah-yeem', means: 'We work.' } },
      { speak: { text: 'Окно большое.', say: 'ahk-NOH bahl-SHOH-yeh', means: 'The window is big.' } },
      { say: 'Never feel bad about a correction. Every one is a rule you now own, and a page without any is a page that was not checked hard enough.' },
      { say: 'When corrections come back, do not just copy them. Write each into a change log: before, after, rule. In a week you will see your two or three habits.' },
      {
        check: {
          ask: 'Your tutor corrects «Окно большая». Which change-log entry is right?',
          replies: ['Окно большое: neuter nouns take -ое', 'Окно большая: окно is feminine', 'Окно большие: окно is plural'],
          right: 0,
          why: 'Окно is neuter, so the adjective ends in -ое. The log keeps the rule so you can use it again.',
        },
      },
      { say: 'Check in two passes. First only gender and little words, then only verbs. One kind of mistake at a time is much easier to see.' },
      { say: 'A translation or AI tool is useful like a spell-checker. Ask it why, not for the whole page. Your name is on the page, so the words must be yours.' },
      {
        check: {
          ask: 'What is the best way to ask a tutor to look at your page?',
          replies: ['Send ten pages and wait', 'Ask them to write it again', 'Send one page and ask them to check gender and verbs'],
          right: 2,
          why: 'One page and one clear request gets useful help. Too much, or a request to rewrite it, teaches you nothing.',
        },
      },
      {
        lab: {
          title: 'Dasha’s marking desk',
          at: 1,
          intro: 'Come over to the alphabet blocks. Dasha has a sample page by a student, with a few mistakes on purpose. Help her mark them.',
          steps: [
            {
              do: 'Read the sentence: «Это мой комната.»',
              ask: 'What is the fix?',
              replies: ['Это моя комната', 'Это моё комната', 'Это мои комната'],
              right: 0,
              why: 'Комната is feminine, so моя. Step two of the check caught it.',
            },
            {
              do: 'Read the sentence: «Я читает каждый день.»',
              ask: 'What is the fix?',
              replies: ['Я читаешь каждый день', 'Я читаю каждый день', 'Я читают каждый день'],
              right: 1,
              why: 'Я goes with -ю: читаю. Step four of the check caught it.',
            },
            {
              do: 'Read the sentence: «Она студент.»',
              ask: 'The writer is describing a woman. What is the fix?',
              replies: ['Она студентка', 'Она студентов', 'Она студента'],
              right: 0,
              why: 'A woman is студентка. A man is студент.',
            },
            {
              do: 'Read the sentence: «Мы работаю.»',
              ask: 'What is the fix?',
              replies: ['Мы работает', 'Мы работаем', 'Мы работают'],
              right: 1,
              why: 'Мы takes -ем in this pattern: работаем.',
            },
            { do: 'Write the four fixes in the change log', see: 'Dasha writes: «Это моя комната: feminine.» «Я читаю: я takes -ю.» She smiles: «Молодец!» You have a log with four rules in it.' },
          ],
          record: 'Write three changes you made to your own draft, in the form: before, after, rule.',
          after: 'That is a real review: check, ask, log. People who edit for a living do just that.',
        },
      },
      { translate: { ask: 'Write in Russian: Is this correct?', accept: ['Это правильно?', 'eto pravilno', 'eto pravil’no'], hint: 'это + правильно.' } },
      { translate: { ask: 'Write in Russian: She is a student. (a woman)', accept: ['Она студентка.', 'ona studentka'], hint: 'A woman says студентка.' } },
      { translate: { ask: 'Write in Russian: We work.', accept: ['Мы работаем.', 'my rabotaem', 'my rabotayem', 'mi rabotaem'], hint: 'мы + работаем.' } },
      {
        listen: {
          text: 'Это правильно. Молодец!',
          ask: 'What did the tutor say?',
          replies: ['It is correct. Well done!', 'It is wrong.', 'Please repeat.'],
          right: 0,
          why: 'Правильно is “correct” and молодец is “well done.” Dasha says it too.',
        },
      },
      {
        check: {
          ask: 'What goes in a change log?',
          replies: ['Only the new version', 'The tutor’s name', 'Before, after and the rule'],
          right: 2,
          why: 'The rule is what you keep. A log of before, after and rule shows your patterns.',
        },
      },
      {
        explain: {
          ask: 'Explain how you check a page of Russian that you have written.',
          look: ['gender', 'verb', 'aloud'],
          model: 'Run the four-step check on each sentence: noun and gender, little words, adjective, verb. Read the page aloud, look up doubts, ask a real reader and write each fix in a change log.',
        },
      },
      { pause: 'Вопросы? Any questions about checking? Ask me — hold V to talk, or type it.' },
    ],
    recap: [
      'Run the four-step check on every sentence, then read the page aloud; stumbles point to problems.',
      'Look up doubts in a dictionary; ask one real reader to check one page for gender and verbs.',
      'Keep a change log of before, after and rule, and use tools to ask why, not to write.',
    ],
    words: [
      { term: 'правильно', means: 'correct, correctly', say: 'PRAH-veel-nah' },
      { term: 'неправильно', means: 'wrong, wrongly', say: 'nee-PRAH-veel-nah' },
      { term: 'ошибка', means: 'mistake', say: 'ah-SHIP-kah' },
      { term: 'проверка', means: 'check', say: 'prah-VYEHR-kah' },
      { term: 'изменение', means: 'change', say: 'eez-mee-NYEH-nee-yeh' },
      { term: 'молодец', means: 'well done', say: 'mah-lah-DYEHTS' },
      { term: 'страница', means: 'page', say: 'strah-NEE-tsah' },
      { term: 'слово', means: 'word', say: 'SLOH-vah' },
    ],
    homework: {
      deed: 'Check your Russian page, fix it, and keep a change log',
      how: '1. Run the four-step check on every sentence of your draft and tick each step. 2. Read the page aloud and mark places where you stumble. 3. Look up every doubt in a dictionary. 4. Ask one real reader, a tutor or an exchange partner, to look at the page for gender and verb endings; if you have none, check each word again yourself. 5. Write at least five changes in a log: before, after, rule. Keep the revised page and the log.',
      link: 'https://en.wiktionary.org',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'russ102-16',
    title: 'Your project, step four: record, show and name it',
    minutes: 13,
    goals: [
      'Record a clear sixty-second reading of your page',
      'Describe the project honestly on a résumé or in an interview',
      'Choose what to learn next',
    ],
    steps: [
      {
        say: 'Здравствуйте! Today your page becomes something you can show: a clean copy, a recording, and honest words for a résumé or an interview.',
        board: {
          title: 'RUSS 102 · Lesson 16: Show it',
          lines: [
            'Clean copy · recording · share it',
            'A résumé line, honestly',
            'An interview story',
            'What to learn next',
          ],
        },
      },
      { say: 'First, a clean copy. Retype it with your changes in, one sentence per line, with your first name at the top. Save it with the date in the file name.' },
      {
        say: 'Now the recording. Use your phone’s voice memo in a quiet room, at a steady pace, for about a minute. Pause at each full stop. Take it a few times.',
        board: {
          title: 'Recording tips',
          lines: [
            'Quiet room · phone a hand from your mouth',
            'Steady pace, stop at each full stop',
            'Two or three takes, not twenty',
            'Listen back with the text beside you',
          ],
        },
      },
      { phrase: { text: 'Это мой проект.', say: 'EH-tah moy prah-YEHKT', means: 'This is my project.' } },
      { say: 'Name the file clearly, such as “russian-about-me-2026.” An employer or a tutor who finds a clear name knows at once what it is and when it was made.' },
      { say: 'Look at where you started in RUSS 101: a few letters and greetings. Now you have a page of sentences in your own voice. Notice that.' },
      { phrase: { text: 'Спасибо! До свидания!', say: 'spah-SEE-bah! dah svee-DAH-nee-yah', means: 'Thank you! Goodbye!' } },
      { phrase: { text: 'Вот моя страница.', say: 'voht mah-YAH strah-NEE-tsah', means: 'Here is my page.' } },
      { phrase: { text: 'Вы понимаете?', say: 'vih pah-nee-MAH-yee-tyeh', means: 'Do you understand?' } },
      { say: 'Do not worry about an accent. Your voice only has to be clear. Clear stress and finished words matter more than sounding like a native speaker.' },
      { say: 'Listen back and mark any word you stumbled on. Say it five times, slowly, then record a final take. Done is better than perfect.' },
      { speak: { text: 'Меня зовут Майк. Я студент.', say: 'mee-NYAH zah-VOOT mayk. yah stoo-DYEHNT', means: 'My name is Mike. I am a student.' } },
      { speak: { text: 'Я немного говорю по-русски.', say: 'yah nee-MNOH-gah gah-vah-RYOO pah-ROOS-kee', means: 'I speak a little Russian.' } },
      {
        say: 'Then share it with someone who knows Russian, or with a friend. Ask one question: “Did you understand me?” That is the only test that counts.',
        board: {
          title: 'Where the project lives',
          lines: [
            'A folder: “Russian — About me”',
            'Inside: clean page, recording, change log',
            'Date it. Add a new version each term',
            'Share only with people you choose',
          ],
        },
      },
      {
        check: {
          ask: 'What is a real test of your recording?',
          replies: ['You like how it sounds', 'It lasts exactly sixty seconds', 'Someone who knows Russian understands it'],
          right: 2,
          why: 'Understanding is the point of speech. Another person who understands you is the best test there is.',
        },
      },
      {
        say: 'On a résumé, be plain and honest: name the language and the level, “Russian, elementary, studying.” LinkedIn’s own label is Elementary proficiency.',
        board: {
          title: 'A résumé or portfolio line',
          lines: [
            'Languages: English (native); Russian (elementary, studying)',
            'Project: wrote and recorded a one-page “About me” in Russian',
            'Checked with a tutor; kept a log of corrections',
            'Never claim a level you have not reached',
          ],
        },
      },
      { say: 'Levels share a scale: the CEFR runs from A1 to C2, and A1 is the first step. These classes aim toward A1, but only a real exam is a certificate.' },
      {
        say: 'In an interview, tell it in three beats: what you made, how you checked it, what you learned. Say it in English, then add one Russian sentence.',
        board: {
          title: 'Your interview story',
          lines: [
            'What: a Russian profile and a recording',
            'How: the four-step check, a real reader, a log',
            'Learned: gender, endings and asking for a repeat',
            'Then: say one sentence from the page',
          ],
        },
      },
      {
        check: {
          ask: 'Which résumé line is honest for you now?',
          replies: ['Russian: fluent', 'Russian: elementary, studying', 'Russian: native level'],
          right: 1,
          why: 'Honest, plain words build trust. Elementary, studying is exactly where you are after a few weeks.',
        },
      },
      { say: 'And what next? RUSS 103 teaches you to ask for things and to use numbers and prices. Keep this page, because you will rewrite it with what you learn.' },
      { translate: { ask: 'Write in Russian: This is my project.', accept: ['Это мой проект.', 'eto moy proekt', 'eto moi proekt', 'eto moj proekt'], hint: 'Проект is masculine: мой.' } },
      { translate: { ask: 'Write in Russian: Thank you! Goodbye!', accept: ['Спасибо! До свидания!', 'spasibo do svidaniya', 'spasibo do svidanya', 'spasibo do svidaniia'], hint: 'Two short phrases.' } },
      { translate: { ask: 'Write in Russian: We study Russian.', accept: ['Мы учим русский язык.', 'my uchim russkiy yazyk', 'my uchim russkij jazyk', 'my uchim russkii iazyk'], hint: 'мы + учим.' } },
      { speak: { text: 'Спасибо! До свидания!', say: 'spah-SEE-bah! dah svee-DAH-nee-yah', means: 'Thank you! Goodbye!' } },
      {
        listen: {
          text: 'Вы понимаете?',
          ask: 'What did she ask?',
          replies: ['Do you understand?', 'Do you speak English?', 'Do you work?'],
          right: 0,
          why: 'Понимаете is the вы form of понимать, “to understand.”',
        },
      },
      {
        check: {
          ask: 'In an interview, what do you say first about your project?',
          replies: ['An apology for your level', 'What you made', 'Your whole life story'],
          right: 1,
          why: 'Start with what you made. Then say how you checked it and what you learned.',
        },
      },
      {
        explain: {
          ask: 'In two or three sentences, say what you made, how you checked it and what you learned.',
          look: ['page', 'checked', 'learned'],
          model: 'I wrote and recorded a one-page profile in Russian. I checked each sentence for gender and verb endings and asked a reader. I learned that gender and endings need steady care.',
        },
      },
      { pause: 'Вопросы? Any questions about showing your project? Ask me — hold V to talk, or type it.' },
    ],
    recap: [
      'Finish with a clean copy, a sixty-second recording and one question to a real listener: did you understand me?',
      'Keep the page, recording and log in one dated folder, and share only with people you choose.',
      'Describe it honestly: Russian, elementary, studying; tell it as what, how and learned.',
      'Next is RUSS 103: asking for things, numbers and prices.',
    ],
    words: [
      { term: 'проект', means: 'project', say: 'prah-YEHKT' },
      { term: 'запись', means: 'recording', say: 'ZAH-pees' },
      { term: 'уровень', means: 'level', say: 'OO-rah-vyehn' },
      { term: 'резюме', means: 'résumé (neuter)', say: 'ree-zyoo-MEH' },
      { term: 'портфолио', means: 'portfolio (neuter)', say: 'pahrt-FOH-lee-oh' },
      { term: 'интервью', means: 'interview (neuter)', say: 'een-tehr-VYOO' },
      { term: 'вы понимаете?', means: 'do you understand?', say: 'vih pah-nee-MAH-yee-tyeh' },
      { term: 'до свидания', means: 'goodbye', say: 'dah svee-DAH-nee-yah' },
    ],
    homework: {
      deed: 'Finish, record and share your Russian “About me” project',
      how: '1. Retype your revised page cleanly, with your first name and the date at the top. 2. Record a sixty-second reading on your phone, two or three takes, and keep the best. 3. Put the page, the recording and your change log in a folder named “Russian — About me.” 4. Send the page and recording to a tutor, a partner or a friend and ask: did you understand me? 5. Write one honest résumé or portfolio line and one three-beat interview answer. Share only your first name.',
      link: 'https://en.wikipedia.org/wiki/Common_European_Framework_of_Reference_for_Languages',
    },
  },
];

export const EXAM = [
  {
    ask: 'What gender is the Russian noun окно, “a window”?',
    replies: ['Masculine', 'Neuter', 'Feminine', 'It has none'],
    right: 1,
    why: 'A noun ending in -о is neuter. Masculine nouns end in a consonant, and feminine nouns in -а or -я.',
  },
  {
    ask: 'Which word fits? «___ комната» (my room)',
    replies: ['мой', 'моё', 'моя', 'мои'],
    right: 2,
    why: 'Комната ends in -а, so it is feminine and takes моя. Мой is masculine, моё neuter and мои plural.',
  },
  {
    ask: 'How do you say “I have a brother”?',
    replies: ['Я есть брат', 'Меня брат есть', 'У я есть брат', 'У меня есть брат'],
    right: 3,
    why: 'Russian says “at me there is a brother”: У меня есть брат. There is no verb “to have” in this sentence.',
  },
  {
    ask: 'Which means “her sister”?',
    replies: ['её сестра', 'его сестра', 'моя сестра', 'их сестра'],
    right: 0,
    why: 'Её is “her” and never changes. Его is “his,” моя is “my” and их is “their.”',
  },
  {
    ask: 'Which ending goes with ты in a verb like читать?',
    replies: ['-ют', '-ет', '-ешь', '-ем'],
    right: 2,
    why: 'For ты the ending is -ешь: читаешь. For они it is -ют, for он -ет and for мы -ем.',
  },
  {
    ask: 'Which means “we speak”?',
    replies: ['мы говорит', 'мы говорю', 'мы говорят', 'мы говорим'],
    right: 3,
    why: 'For мы the ending is -им: говорим. Говорю is for я, говорит for он and говорят for они.',
  },
  {
    ask: 'How does Russian say “I am reading” right now?',
    replies: ['Я есть читаю', 'Я читаю', 'Я читать', 'Я быть читаю'],
    right: 1,
    why: 'Russian has one present tense: Я читаю means both “I read” and “I am reading.” There is no word for “am.”',
  },
  {
    ask: 'Which fits? «Это ___ книга» (interesting)',
    replies: ['интересная', 'интересный', 'интересное', 'интересные'],
    right: 0,
    why: 'Книга is feminine, so the adjective ends in -ая: интересная. Интересный is masculine.',
  },
  {
    ask: 'Which sentence says “I like tea”?',
    replies: ['Я любишь чай', 'Я любит чай', 'Я любят чай', 'Я люблю чай'],
    right: 3,
    why: 'With я the form is люблю. Любишь is for ты, любит for он and она and любят for они.',
  },
  {
    ask: 'Which says “The window is big”?',
    replies: ['Окно большая', 'Окно большой', 'Окно большое', 'Окно большие'],
    right: 2,
    why: 'Окно is neuter, so the adjective ends in -ое: большое. Russian skips the word for “is.”',
  },
  {
    ask: 'Which of these nouns is feminine?',
    replies: ['словарь', 'кино', 'день', 'ночь'],
    right: 3,
    why: 'Ночь, “night,” is feminine, like most words ending in -чь. Словарь and день are masculine, and кино is a borrowed neuter word.',
  },
  {
    ask: 'Which sentence says “She has a dog”?',
    replies: ['Она есть собака', 'У неё есть собака', 'У него есть собака', 'У меня есть она собака'],
    right: 1,
    why: 'For “she has,” use у неё есть. У него is “he has,” and Она есть собака does not say “has” at all.',
  },
  {
    ask: 'Which is correct? «Мы ___ фильм» (watch)',
    replies: ['смотрю', 'смотришь', 'смотрим', 'смотрят'],
    right: 2,
    why: 'For мы the ending is -им: смотрим. Смотрю is я, смотришь is ты and смотрят is они.',
  },
  {
    ask: 'Which is correct? «Мои родители ___ по-английски» (speak)',
    replies: ['говорю', 'говорит', 'говорим', 'говорят'],
    right: 3,
    why: 'Мои родители means “they,” and the они form of говорить is говорят.',
  },
  {
    ask: 'Which says “My room is small”?',
    replies: ['Моя комната маленький', 'Моя комната маленькая', 'Моя комната маленькое', 'Мой комната маленькая'],
    right: 1,
    why: 'Комната is feminine, so both моя and the adjective маленькая are feminine.',
  },
  {
    ask: 'On a video call, a new colleague asks if you speak English. Which question does he use?',
    replies: ['Вы говорите по-английски?', 'Ты говоришь по-английски?', 'Я говорю по-английски?', 'Они говорят по-английски?'],
    right: 0,
    why: 'Вы is the polite “you” for someone new. Ты is for friends, and я and они are the wrong people.',
  },
  {
    ask: 'A Russian form asks for a date: 07.04.2026. Which date is it?',
    replies: ['July 4, 2026', 'April 20, 2007', 'April 7, 2026', 'July 4, 2006'],
    right: 2,
    why: 'Russian dates run day, month, year. So 07.04.2026 is 7 April 2026.',
  },
  {
    ask: 'Your tutor speaks too fast. What do you say?',
    replies: ['Спасибо за урок', 'Я студентка', 'Говорите медленно, пожалуйста', 'Очень приятно'],
    right: 2,
    why: 'Говорите медленно, пожалуйста means “please speak slowly.” The other phrases are fine but do not slow anyone down.',
  },
  {
    ask: 'A woman checks her page with the four-step method. Which sentence fails?',
    replies: ['Я студентка', 'Я работаю', 'Я студент', 'Меня зовут Анна'],
    right: 2,
    why: 'A woman says студентка. Я студент is for a man, and the check’s gender step catches it.',
  },
  {
    ask: 'A stranger on a language-exchange app asks for your home address. What do you do?',
    replies: ['Send it, they are friendly', 'Keep chatting in the app and do not share it', 'Send your phone number instead', 'Send a photo of your passport'],
    right: 1,
    why: 'Keep chats in the app and keep addresses, passports and bank details private. If the person pushes, block them.',
  },
];
