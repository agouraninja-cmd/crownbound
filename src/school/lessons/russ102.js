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
];
