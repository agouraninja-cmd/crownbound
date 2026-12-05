// ITAL 102 — Everyday Life. Professor Ginevra Tagliaferri, the Piazza Room, the
// Italian House (Manytongues, the Language Campus). The room speaks it-IT.
// The second Italian class: your family with avere and il / la / l’ with mio and
// mia, ordering at the bar with vorrei, the right article and how Italians eat,
// the time and the days of the week, and the present tense of regular -are,
// -ere and -ire verbs for a daily routine. The stations: the demonstration
// table (0), the espresso bar with Beppe the barista (1), the market stall with
// Signora Ornella (2).
//
// Pronunciation lines ("say") follow ITAL 101: the stressed syllable in
// capitals; ah eh ee oh oo; ch as in "chin", j as in "jam", ky, ny, ly; a
// doubled consonant is held, so it is written doubled. Italian s between two
// vowels is written z (casa = KAH-zah). The shape of all of it is in ./index.js.

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'ital102-1',
    title: 'La mia famiglia: avere, il and la, mio and mia',
    minutes: 13,
    goals: [
      'Say what and who you have with the verb avere',
      'Choose il, la or l’ (and un or una) for a noun',
      'Talk about your family with mio and mia',
    ],
    steps: [
      {
        say: 'Buongiorno! Welcome back. Today we talk about the people closest to you: your family. For that you need one of the two most important verbs, avere.',
        board: {
          title: 'ITAL 102 · Lesson 1: La mia famiglia',
          lines: [
            'Avere: to have',
            'Il, la, l’ and un, una',
            'Family words',
            'Mio and mia: my',
          ],
        },
      },
      { say: 'Last class you met essere, to be. Now avere, to have. It is irregular too, and the h is silent, as you know: ho is just OH.' },
      {
        say: 'Learn avere as a set of six. Say it aloud a few times, and you will hear the pattern.',
        board: {
          title: 'Avere: to have',
          lines: [
            'io ho         I have        noi abbiamo   we have',
            'tu hai        you have      voi avete     you (all) have',
            'lui/lei ha    he/she has    loro hanno    they have',
            'Lei ha        you have (formal)',
            'Ho una sorella.  Non ho fratelli.',
          ],
        },
      },
      { phrase: { text: 'Ho una sorella.', say: 'oh OO-nah soh-REHL-lah', means: 'I have a sister.' } },
      { phrase: { text: 'Hai fratelli o sorelle?', say: 'AH-ee frah-TEHL-lee oh soh-REHL-leh', means: 'Do you have brothers or sisters?' } },
      { speak: { text: 'Ho una sorella e un fratello.', say: 'oh OO-nah soh-REHL-lah eh oon frah-TEHL-loh', means: 'I have a sister and a brother.' } },
      {
        say: 'A tiny warning: hanno, they have, and anno, a year, sound the same. Only the spelling tells them apart: the h in hanno is silent.',
      },
      {
        say: 'Every Italian noun is masculine or feminine. Nouns in -o are usually masculine, nouns in -a usually feminine, and nouns in -e can be either.',
        board: {
          title: 'The, a: the singular',
          lines: [
            'il fratello   (the brother)    un fratello',
            'la sorella    (the sister)     una sorella',
            'l’amico / l’amica   before a vowel, for both genders',
            'il padre · la madre · il cane (dog) · la casa',
            'Learn each noun with its il or la.',
          ],
        },
      },
      { say: 'Il goes before most masculine nouns that start with a consonant (lo zio is an exception, next class). La goes before feminine ones. L’ before a vowel.' },
      {
        check: {
          ask: 'Which is correct: the friend (a woman), the dog, the house?',
          replies: ['la amica, il cane, la casa', 'l’amica, il cane, la casa', 'l’amica, la cane, il casa'],
          right: 1,
          why: 'Amica starts with a vowel, so l’amica. Cane is masculine, so il cane, and casa is feminine, so la casa.',
        },
      },
      {
        say: 'Now the family. Here are the words you will use most. Notice that the plural of an -o noun ends in -i, and of an -a noun in -e.',
        board: {
          title: 'La famiglia',
          lines: [
            'il padre / il papà     la madre / la mamma',
            'il fratello (i fratelli)   la sorella (le sorelle)',
            'il nonno   la nonna   i nonni (grandparents)',
            'lo zio   la zia   il cugino   la cugina',
            'il figlio   la figlia   il marito   la moglie   i genitori',
          ],
        },
      },
      { say: 'Check the plurals before you move on: il fratello becomes i fratelli, la sorella becomes le sorelle, and il nonno becomes i nonni.' },
      { phrase: { text: 'i miei genitori', say: 'ee MYEH-ee jeh-nee-TOH-ree', means: 'my parents' } },
      { say: 'False friend alert: genitori are your parents. Parenti means relatives. If you say “i miei parenti,” you mean the whole extended family.' },
      {
        say: 'Now my. Mio and mia match the noun, not you. With one family member you drop the article: mia sorella. Mamma and papà usually keep it.',
        board: {
          title: 'Mio and mia: my',
          lines: [
            'mio fratello · mia sorella · mio padre · mia madre',
            'With a family member, singular: no article',
            'il mio cane · la mia casa · il mio amico',
            'Plural: i miei fratelli · le mie sorelle',
            'tuo, tua = your · suo, sua = his, her',
          ],
        },
      },
      { say: 'You can also ask about anyone’s family. Take the question you know, Hai fratelli?, and change the person: Ha fratelli?, with Lei, for a stranger.' },
      { phrase: { text: 'Mia madre si chiama Laura.', say: 'MEE-ah MAH-dreh see KYAH-mah LAH-oo-rah', means: 'My mother’s name is Laura.' } },
      { speak: { text: 'Mia madre si chiama Laura.', say: 'MEE-ah MAH-dreh see KYAH-mah LAH-oo-rah', means: 'My mother’s name is Laura.' } },
      { speak: { text: 'Mio fratello ha ventidue anni.', say: 'MEE-oh frah-TEHL-loh ah vehn-tee-DOO-eh AHN-nee', means: 'My brother is 22 years old.' } },
      {
        check: {
          ask: 'You want to say “my sister.” Which is right?',
          replies: ['la mia sorella', 'mia sorella', 'mio sorella'],
          right: 1,
          why: 'A single family member takes no article: mia sorella. Sorella is feminine, so mia. Mio would be for a masculine noun.',
        },
      },
      {
        lab: {
          title: 'The family album',
          at: 0,
          intro: 'Come over to the demonstration table. I have my family’s album open. Let me tell you about the people in it, and you tell me what you see.',
          steps: [
            { do: 'Look at the first photo', see: 'A man in a hat and an apron: “Questo è mio nonno, Giuseppe. Ha ottant’anni.” “This is my grandfather, Giuseppe. He is eighty.” No article before nonno.' },
            {
              do: 'Look at the second photo',
              ask: 'She says “Questa è la mia mamma.” Why does she use la here?',
              replies: ['Mamma is an exception that keeps the article', 'Because Italians always add the article'],
              right: 0,
              why: 'Mamma and papà usually keep the article (la mia mamma, il mio papà), while madre and padre drop it: mia madre.',
            },
            { do: 'Look at the third photo', see: '“Ecco i miei cugini, Marco e Sara.” Ecco is “here are.” Cousins, plural, so the article comes back: i miei cugini. The plural always has it.' },
            {
              do: 'Ask her: “Ha fratelli?”',
              ask: 'She says “Ho due sorelle ma non ho fratelli.” What does she have?',
              replies: ['Two sisters and no brothers', 'Two brothers and no sisters', 'One of each'],
              right: 0,
              why: 'Ho due sorelle is “I have two sisters” and non ho fratelli is “I have no brothers.” Non goes before the verb.',
            },
          ],
          record: 'Write three sentences about your own family in Italian, using ho, mio or mia, and one number.',
          after: 'Benissimo! That is a real family conversation, and you can carry it on in any Italian kitchen.',
        },
      },
      { translate: { ask: 'Write in Italian: I have a brother.', accept: ['Ho un fratello.', 'io ho un fratello'], hint: 'ho + un + …' } },
      { translate: { ask: 'Write in Italian: my sister', accept: ['mia sorella'], hint: 'No article before a single family member.' } },
      {
        listen: {
          text: 'Mio padre ha cinquant’anni.',
          ask: 'What did she say?',
          replies: ['My father is fifty years old.', 'My brother is fifteen.', 'My grandfather has a car.'],
          right: 0,
          why: 'Padre is father, ha is he has, and cinquant’anni is fifty years. In Italian you “have” your years.',
        },
      },
      {
        explain: {
          ask: 'Explain when you use the article with mio or mia, and when you leave it out.',
          look: ['family', 'singular', 'article'],
          model: 'With a single family member (mia sorella, mio padre) there is no article. With the plural (i miei fratelli) or a non-family noun (il mio cane), the article stays.',
        },
      },
      { pause: 'Domande? Any questions about avere, the articles or the family? Ask me.' },
      { say: 'Next time we go to the bar. Before that, say the names of your family in Italian out loud, with mio or mia.' },
    ],
    recap: [
      'Avere: ho, hai, ha, abbiamo, avete, hanno. The h is silent, and you “have” your years: Ho venti anni.',
      'Il / la / l’ means “the”; un / una means “a.” Learn each noun with its article.',
      'Plurals: -o becomes -i, and -a becomes -e (fratelli, sorelle). Genitori are parents, parenti are relatives.',
      'Mio / mia match the noun. A singular family member takes no article (mia sorella); plurals do (i miei fratelli).',
    ],
    words: [
      { term: 'ho, hai, ha', means: 'I have, you have, he/she has', say: 'OH, AH-ee, AH' },
      { term: 'abbiamo', means: 'we have', say: 'ahb-BYAH-moh' },
      { term: 'la famiglia', means: 'the family', say: 'lah fah-MEE-lyah' },
      { term: 'il padre / la madre', means: 'father / mother', say: 'eel PAH-dreh / lah MAH-dreh' },
      { term: 'il fratello', means: 'brother', say: 'eel frah-TEHL-loh' },
      { term: 'la sorella', means: 'sister', say: 'lah soh-REHL-lah' },
      { term: 'il nonno / la nonna', means: 'grandfather / grandmother', say: 'eel NOHN-noh / lah NOHN-nah' },
      { term: 'lo zio / la zia', means: 'uncle / aunt', say: 'loh TSEE-oh / lah TSEE-ah' },
      { term: 'il figlio / la figlia', means: 'son / daughter', say: 'eel FEE-lyoh / lah FEE-lyah' },
      { term: 'i genitori', means: 'the parents', say: 'ee jeh-nee-TOH-ree' },
      { term: 'mio, mia', means: 'my (masc., fem.)', say: 'MEE-oh, MEE-ah' },
      { term: 'il cane', means: 'the dog', say: 'eel KAH-neh' },
    ],
    homework: {
      deed: 'Describe your family in six Italian sentences, and say them aloud',
      how: 'Write six sentences: who is in your family, their ages, and one thing about each, using ho / ha, mio / mia and numbers. Check each noun’s gender in a dictionary. Say them aloud to a friend or record a voice note, then listen back for held double letters.',
      link: 'https://www.wordreference.com/iten/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'ital102-2',
    title: 'Al bar: vorrei un caffè, and how Italians eat',
    minutes: 13,
    goals: [
      'Order a coffee, a drink or a pastry at an Italian bar politely',
      'Use un, uno, una, un’ and the plural articles for what you order',
      'Know how an Italian day of eating works, and what a bar is for',
    ],
    steps: [
      {
        say: 'Buongiorno! Today, the bar. In Italy a bar is not mainly for alcohol. It is where you go for coffee, standing up, several times a day.',
        board: {
          title: 'ITAL 102 · Lesson 2: Al bar',
          lines: [
            'Vorrei… and per favore',
            'What to order: caffè, cappuccino, cornetto',
            'The articles: un, uno, una, un’ · lo, gli, le',
            'How Italians eat',
          ],
        },
      },
      { say: 'To order politely, use vorrei: “I would like.” It is a polite form of the verb volere, to want, and you can use it for anything.' },
      { phrase: { text: 'Vorrei un caffè, per favore.', say: 'vohr-REH-ee oon kahf-FEH, pehr fah-VOH-reh', means: 'I would like a coffee, please.' } },
      {
        say: 'Here is what you can order. A caffè is an espresso. Do not ask for an “espresso” as if it were extra: just say un caffè.',
        board: {
          title: 'At the bar',
          lines: [
            'un caffè (espresso) · un caffè macchiato',
            'un cappuccino · un caffè lungo · un decaffeinato',
            'un cornetto (a croissant-like pastry)',
            'un’acqua naturale / frizzante (still / sparkling)',
            'una birra · un succo di frutta · un panino',
          ],
        },
      },
      { phrase: { text: 'Un cappuccino e un cornetto.', say: 'oon kahp-poot-CHEE-noh eh oon kor-NEHT-toh', means: 'A cappuccino and a pastry.' } },
      { speak: { text: 'Vorrei un caffè e un’acqua frizzante.', say: 'vohr-REH-ee oon kahf-FEH eh oon-AHK-kwah freet-TSAHN-teh', means: 'I would like a coffee and a sparkling water.' } },
      {
        say: 'There are two more forms of “a.” Uno goes before s plus a consonant, or z. And un’ goes before a feminine noun that starts with a vowel.',
        board: {
          title: 'A and the: the full set',
          lines: [
            'un caffè · uno zucchero · una birra · un’acqua',
            'il caffè · lo zucchero · la birra · l’acqua',
            'lo/uno: before s + consonant, z, gn, ps (lo spritz)',
            'Plural: i caffè · gli zuccheri · le birre',
            'gli: plural of lo and of masculine l’ · l’amica → le amiche',
          ],
        },
      },
      { say: 'Notice amiche: to keep the c hard, as in your first class, its plural adds an h. And caffè never changes in the plural: due caffè.' },
      {
        check: {
          ask: 'You want a sugar, uno zucchero, and two beers. How do you order the beers?',
          replies: ['due birri', 'due birre', 'due birra'],
          right: 1,
          why: 'Birra is feminine and ends in -a, so its plural is -e: due birre. After a number the noun is plural.',
        },
      },
      {
        say: 'Now how Italians eat. The day has a shape. Breakfast, colazione, is sweet and quick: a cappuccino and a cornetto, usually at the bar, standing.',
        board: {
          title: 'The Italian day of eating',
          lines: [
            'colazione: sweet, at the bar',
            'pranzo: lunch, the main meal for many',
            'cena: dinner, often around eight or later',
            'aperitivo: a drink and snacks before dinner',
            'Cappuccino: a morning drink, rarely after a meal',
          ],
        },
      },
      { say: 'After lunch or dinner, Italians drink a caffè, not a cappuccino. Asking for milk coffee late in the day is not a crime, but a waiter may smile.' },
      {
        lab: {
          title: 'Ordering at the bar',
          at: 1,
          intro: 'Come to the espresso bar. Beppe is ready, and the machine is hot. You will order a breakfast the Italian way.',
          steps: [
            { do: 'Say “Buongiorno!” to Beppe', see: 'Beppe answers, “Buongiorno! Mi dica.” That is “tell me,” his way of asking what you want. Now it is your turn.' },
            {
              do: 'Order your drink',
              ask: 'Which order is polite and natural?',
              replies: ['Vorrei un cappuccino, per favore.', 'Io voglio un cappuccino!', 'Cappuccino. Subito.'],
              right: 0,
              why: 'Vorrei, “I would like,” plus per favore is polite. Voglio is blunt, and a bare command is rude.',
            },
            { do: 'Add a pastry', see: 'You say “e un cornetto.” Beppe slides a pastry onto a plate with the coffee. At the counter, a coffee costs less than at a table.' },
            {
              do: 'Ask for the bill',
              ask: 'At a table, how do you ask for it?',
              replies: ['Il conto, per favore.', 'Mi dica!', 'Vorrei il caffè.'],
              right: 0,
              why: 'Il conto is the bill. At a standing bar you may pay at the cassa first, or after, and nobody carries a bill to you.',
            },
          ],
          record: 'Write what you would order for a breakfast and for a coffee after lunch, in Italian.',
          after: 'That is a perfect breakfast order. And if you stand at the counter, you also pay less than at a table.',
        },
      },
      { say: 'Three little words keep a bar running. Prego means “go ahead” or “you’re welcome.” Grazie is thanks. And scusi is the polite “excuse me.”' },
      { say: 'A real tip: in busy bars you pay at the cassa first, then show the receipt, the scontrino, at the counter. In small bars you pay after.' },
      { phrase: { text: 'Quant’è?', say: 'kwahn-TEH', means: 'How much is it?' } },
      { say: 'In a restaurant, a small cover charge, the coperto, is common and listed on the menu. Tipping is not expected the way it is in the U.S.' },
      { phrase: { text: 'Prendo un panino.', say: 'PREHN-doh oon pah-NEE-noh', means: 'I’ll have a sandwich.' } },
      { speak: { text: 'Un cappuccino e un cornetto, per favore.', say: 'oon kahp-poot-CHEE-noh eh oon kor-NEHT-toh, pehr fah-VOH-reh', means: 'A cappuccino and a pastry, please.' } },
      { speak: { text: 'Il conto, per favore.', say: 'eel KOHN-toh, pehr fah-VOH-reh', means: 'The bill, please.' } },
      {
        check: {
          ask: 'It is 3 p.m., after a big lunch. Which order would an Italian most likely make?',
          replies: ['Un cappuccino', 'Un caffè', 'Un cornetto con panna'],
          right: 1,
          why: 'After a meal, Italians drink a small caffè. Cappuccino is a morning drink, and ordering it late is not wrong, but it stands out.',
        },
      },
      { translate: { ask: 'Write in Italian: I would like a water, please.', accept: ['Vorrei un’acqua, per favore.', 'vorrei un’acqua per favore', 'vorrei un acqua per favore', 'vorrei acqua per favore'], hint: 'vorrei + un’… + per favore' } },
      { translate: { ask: 'Write in Italian: two coffees', accept: ['due caffè', 'due caffe'], hint: 'caffè does not change in the plural.' } },
      {
        listen: {
          text: 'Che cosa prende?',
          ask: 'What did the waiter ask?',
          replies: ['What will you have? (formal)', 'Where are you from?', 'How much is it?'],
          right: 0,
          why: 'Che cosa prende? is the formal “what are you having?” Prende is the he/she form, so it is Lei. Beppe says “Mi dica” for the same thing.',
        },
      },
      {
        note: {
          prompt: 'Write how you would order your favorite drink and food at an Italian bar, and say whether you would stand or sit.',
          example: 'Buongiorno! Vorrei un caffè e un cornetto, per favore. I would stand at the counter.',
        },
      },
      { pause: 'Domande? Any questions about ordering or about the articles? Ask me.' },
      { say: 'You now know enough to survive any Italian breakfast: greet, order with vorrei, pay, say grazie, say arrivederci. That is the whole routine.' },
      { say: 'Next time we count the hours. Between now and then, order something in Italian, at a café or just in your kitchen.' },
    ],
    recap: [
      'Order with Vorrei… and per favore; Prendo… also works, and a caffè is an espresso.',
      'Un / uno / una / un’ mean “a”; uno and lo go before s + consonant or z. Plurals are i, gli, le.',
      'Nouns that end in an accented vowel, like caffè, do not change in the plural: due caffè. Amica becomes amiche.',
      'Colazione is sweet and quick; cappuccino is a morning drink; at the bar the counter is cheaper than a table.',
    ],
    words: [
      { term: 'vorrei', means: 'I would like', say: 'vohr-REH-ee' },
      { term: 'per favore', means: 'please', say: 'pehr fah-VOH-reh' },
      { term: 'un caffè', means: 'an espresso', say: 'oon kahf-FEH' },
      { term: 'un cappuccino', means: 'a cappuccino', say: 'oon kahp-poot-CHEE-noh' },
      { term: 'un cornetto', means: 'a croissant-type pastry', say: 'oon kor-NEHT-toh' },
      { term: 'l’acqua', means: 'water', say: 'LAHK-kwah' },
      { term: 'la birra', means: 'beer', say: 'lah BEER-rah' },
      { term: 'il panino', means: 'sandwich', say: 'eel pah-NEE-noh' },
      { term: 'il conto', means: 'the bill', say: 'eel KOHN-toh' },
      { term: 'prendo', means: 'I’ll have, I take', say: 'PREHN-doh' },
      { term: 'la colazione', means: 'breakfast', say: 'lah koh-lah-TSYOH-neh' },
      { term: 'il pranzo, la cena', means: 'lunch, dinner', say: 'eel PRAHN-dzoh, lah CHEH-nah' },
    ],
    homework: {
      deed: 'Order a full Italian breakfast in Italian, aloud, then write the order',
      how: 'Make or buy a coffee, and say your order in Italian before you take it: Vorrei un caffè, per favore, plus one thing to eat. Write your order out with the right articles (un / uno / una / un’). Then look up a real Italian bar menu online and find three items you can now read.',
      link: 'https://www.wordreference.com/iten/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'ital102-3',
    title: 'Che ore sono? Time, days and the week',
    minutes: 13,
    goals: [
      'Ask and tell the time on the hour, the half hour and the quarters',
      'Say at what time something happens, with a and the right article',
      'Name the days of the week and say when you do things',
    ],
    steps: [
      {
        say: 'Buongiorno! Today, time. You will ask “what time is it,” tell it to someone, and say when things happen. It is a tool you will use daily.',
        board: {
          title: 'ITAL 102 · Lesson 3: Che ore sono?',
          lines: [
            'Che ore sono? / Che ora è?',
            'Sono le tre. È l’una.',
            'e un quarto · e mezza · meno',
            'The days of the week',
          ],
        },
      },
      { say: 'To ask the time, say Che ore sono? Literally, “what hours are they?” So the answer is plural: Sono le tre, “they are the three.”' },
      {
        say: 'There is one exception. For one o’clock, midday and midnight, the answer is singular: È l’una. È mezzogiorno. È mezzanotte.',
        board: {
          title: 'On the hour',
          lines: [
            'Che ore sono?  What time is it?',
            'È l’una.  It is one o’clock.',
            'Sono le due, le tre, le quattro, le cinque…',
            'È mezzogiorno (noon) · È mezzanotte (midnight)',
            'Noon: è mezzogiorno, or sono le dodici',
          ],
        },
      },
      { phrase: { text: 'Che ore sono?', say: 'keh OH-reh SOH-noh', means: 'What time is it?' } },
      { phrase: { text: 'Sono le tre.', say: 'SOH-noh leh TREH', means: 'It is three o’clock.' } },
      { phrase: { text: 'È l’una.', say: 'EH LOO-nah', means: 'It is one o’clock.' } },
      { speak: { text: 'Sono le otto. È mezzogiorno.', say: 'SOH-noh leh OHT-toh. EH mehd-dzoh-JOR-noh', means: 'It is eight. It is noon.' } },
      {
        say: 'For minutes, add e, which is “and.” A quarter is un quarto, and half is mezza. Past the half hour, you can subtract with meno, “less.”',
        board: {
          title: 'Minutes, quarters and halves',
          lines: [
            'le tre e dieci    3:10',
            'le tre e un quarto    3:15',
            'le tre e mezza    3:30',
            'le quattro meno dieci    3:50',
            'le quattro meno un quarto    3:45',
          ],
        },
      },
      { say: 'So 3:45 is “four less a quarter.” You can also say it plainly, le tre e quarantacinque. Both are understood, and the plain one is safer at first.' },
      {
        check: {
          ask: 'Your phone says 6:30. How do you say it?',
          replies: ['Sono le sei e mezza.', 'Sono le sei meno mezza.', 'È le sei e mezza.'],
          right: 0,
          why: 'Sono le sei is six, and e mezza adds the half. Meno would subtract. And È is only used for one o’clock, noon and midnight.',
        },
      },
      { say: 'For trains and shop hours, Italians use the 24-hour clock: le quattordici e trenta is 2:30 p.m. In daily talk they say di mattina or di sera.' },
      {
        say: 'To say at what time, use a: Alle otto, “at eight.” One o’clock takes all’una, and noon takes a mezzogiorno. A che ora? asks “at what time?”',
        board: {
          title: 'At what time?',
          lines: [
            'A che ora?   At what time?',
            'Alle otto.   At eight.  · All’una.   At one.',
            'A mezzogiorno · a mezzanotte',
            'Alle otto di mattina · alle otto di sera',
            'del pomeriggio (afternoon) · di notte (at night)',
          ],
        },
      },
      {
        lab: {
          title: 'The clock on the table',
          at: 0,
          intro: 'Come to the demonstration table. I have a brass clock here with hands I can turn. I will set the time, and you will say it in Italian.',
          steps: [
            { do: 'Watch me set the clock to 9:00', see: 'The short hand points at nine and the long hand straight up. She says: “Sono le nove.” Plural, because nine takes le.' },
            {
              do: 'She sets the hands to 1:00',
              ask: 'How do you say it?',
              replies: ['Sono le una.', 'È l’una.', 'È le una.'],
              right: 1,
              why: 'One o’clock is the exception. It is singular: È l’una. Le una would mean “the one,” and it is never said.',
            },
            { do: 'She turns it to 5:15', see: 'The minute hand points to three. “Sono le cinque e un quarto.” A quarter past, because it is a quarter of the way around.' },
            {
              do: 'She sets it to 7:45',
              ask: 'Which of these is 7:45?',
              replies: ['Le otto meno un quarto', 'Le sette e un quarto', 'Le sette e mezza'],
              right: 0,
              why: 'Seven forty-five is eight less a quarter: le otto meno un quarto. Le sette e un quarto is 7:15.',
            },
          ],
          record: 'Write the time right now in Italian, two ways: plain and with meno or e mezza if it fits.',
          after: 'Perfetto! You can now tell the time in a station or a shop, and it will get easier every day.',
        },
      },
      {
        say: 'Now the week. The Italian week starts on Monday on a wall calendar. Days are not capitalized, and five of the seven end in -dì.',
        board: {
          title: 'I giorni della settimana',
          lines: [
            'lunedì  martedì  mercoledì  giovedì',
            'venerdì  sabato  domenica',
            'oggi (today) · domani (tomorrow) · ieri (yesterday)',
            'Che giorno è oggi? Oggi è martedì.',
            'il fine settimana · il weekend',
          ],
        },
      },
      { say: 'Say each day with the stress on the last syllable of the -dì ones: lunedì, martedì. Then venerdì, and the two without it: SA-ba-to, do-ME-ni-ca.' },
      { phrase: { text: 'lunedì, martedì, mercoledì', say: 'loo-neh-DEE, mahr-teh-DEE, mehr-koh-leh-DEE', means: 'Monday, Tuesday, Wednesday' } },
      { phrase: { text: 'giovedì, venerdì, sabato, domenica', say: 'joh-veh-DEE, veh-nehr-DEE, SAH-bah-toh, doh-MEH-nee-kah', means: 'Thursday, Friday, Saturday, Sunday' } },
      { speak: { text: 'Oggi è giovedì. Domani è venerdì.', say: 'OHD-jee EH joh-veh-DEE. doh-MAH-nee EH veh-nehr-DEE', means: 'Today is Thursday. Tomorrow is Friday.' } },
      { say: 'To say “on Monday,” say just lunedì. For “every Monday,” add il: il lunedì. Domenica is feminine: la domenica. Ogni lunedì works too.' },
      {
        check: {
          ask: 'You study every Tuesday evening. How do you say “every Tuesday”?',
          replies: ['il martedì', 'martedì', 'la martedì'],
          right: 0,
          why: 'Il martedì, with the article, means every Tuesday. Martedì alone means this coming Tuesday.',
        },
      },
      { speak: { text: 'Che ore sono? Sono le tre e mezza.', say: 'keh OH-reh SOH-noh? SOH-noh leh TREH eh MEHD-dzah', means: 'What time is it? It’s three thirty.' } },
      { say: 'Practice with real life. Every time you look at your phone this week, say the time in Italian. Do it until it is automatic.' },
      { translate: { ask: 'Write in Italian: It is two thirty.', accept: ['Sono le due e mezza.', 'sono le due e trenta', 'sono le 2 e mezza', 'sono le due e mezzo'], hint: 'sono le … e …' } },
      { translate: { ask: 'Write in Italian: Today is Monday.', accept: ['Oggi è lunedì.', 'oggi e lunedi', 'oggi è lunedi'], hint: 'oggi è + the day, not capitalized' } },
      { translate: { ask: 'Write in Italian: At eight', accept: ['alle otto', 'alle 8'], hint: 'a + le + the number' } },
      {
        listen: {
          text: 'Alle sette e mezza.',
          ask: 'At what time is the meeting?',
          replies: ['At 7:30', 'At 7:15', 'At 6:30'],
          right: 0,
          why: 'Alle sette is “at seven” and e mezza adds thirty minutes: 7:30.',
        },
      },
      {
        explain: {
          ask: 'Explain why one o’clock is “È l’una” but three o’clock is “Sono le tre.”',
          look: ['singular', 'plural', 'una'],
          model: 'The question is plural, “what hours,” so most answers say sono le + number. One o’clock, noon and midnight are singular, so they use è: è l’una, è mezzogiorno.',
        },
      },
      { pause: 'Domande? Any questions about the time or the days? Ask me.' },
      { say: 'Next time you will use verbs to describe your day, with times and days of your own. Collect a few daily things you do, in English, for it.' },
    ],
    recap: [
      'Che ore sono? Sono le tre. But È l’una, È mezzogiorno, È mezzanotte are singular.',
      'Add minutes with e (le tre e dieci); e un quarto, e mezza; subtract with meno (le quattro meno dieci).',
      'At what time: A che ora? Alle otto, all’una, a mezzogiorno. Use the 24-hour clock for schedules.',
      'Days are not capitalized: lunedì … domenica. Lunedì is “on Monday”; il lunedì is “every Monday.”',
    ],
    words: [
      { term: 'che ore sono?', means: 'what time is it?', say: 'keh OH-reh SOH-noh' },
      { term: 'l’una', means: 'one o’clock', say: 'LOO-nah' },
      { term: 'mezzogiorno', means: 'noon', say: 'mehd-dzoh-JOR-noh' },
      { term: 'mezzanotte', means: 'midnight', say: 'mehd-dzah-NOHT-teh' },
      { term: 'un quarto', means: 'a quarter', say: 'oon KWAHR-toh' },
      { term: 'mezza', means: 'half (past)', say: 'MEHD-dzah' },
      { term: 'meno', means: 'less, minus', say: 'MEH-noh' },
      { term: 'a che ora?', means: 'at what time?', say: 'ah keh OH-rah' },
      { term: 'oggi', means: 'today', say: 'OHD-jee' },
      { term: 'domani', means: 'tomorrow', say: 'doh-MAH-nee' },
      { term: 'ieri', means: 'yesterday', say: 'YEH-ree' },
      { term: 'lunedì', means: 'Monday', say: 'loo-neh-DEE' },
      { term: 'sabato', means: 'Saturday', say: 'SAH-bah-toh' },
      { term: 'domenica', means: 'Sunday', say: 'doh-MEH-nee-kah' },
    ],
    homework: {
      deed: 'Say the time and the day in Italian every hour for one afternoon',
      how: 'Set a phone timer or watch for four hours today. Each hour, say the time aloud in Italian, and write it down both ways: plain and with meno or e mezza. Finish by writing your weekly schedule for Monday to Sunday in Italian, three lines at most per day.',
      link: 'https://www.wordreference.com/iten/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'ital102-4',
    title: 'La mia giornata: -are, -ere and -ire in the present',
    minutes: 14,
    goals: [
      'Conjugate a regular -are, -ere or -ire verb in the present tense',
      'Describe your day with times and how often you do things',
      'Use andare, fare and the reflexive mi sveglio as ready-made phrases',
    ],
    steps: [
      {
        say: 'Buongiorno! Today we use verbs to describe your day. Italian verbs change their endings, so you will learn three families, and each is a pattern.',
        board: {
          title: 'ITAL 102 · Lesson 4: La mia giornata',
          lines: [
            'Three families: -are, -ere, -ire',
            'The six endings',
            'Daily phrases: mi sveglio, vado, faccio',
            'How often: sempre, spesso, mai',
          ],
        },
      },
      { say: 'Each infinitive ends in -are, -ere or -ire. Drop that ending, and you have the stem. Then add the ending that matches who is acting.' },
      {
        say: 'Start with -are, the biggest family. Parlare, to speak. The stem is parl-, and the endings are o, i, a, iamo, ate, ano.',
        board: {
          title: 'Parlare: to speak (-are)',
          lines: [
            'io parlo        noi parliamo',
            'tu parli        voi parlate',
            'lui/lei parla   loro parlano',
            'Stress: PAR-lo, par-LIA-mo, PAR-la-no',
            'The same endings: lavorare, studiare, mangiare',
          ],
        },
      },
      { phrase: { text: 'Io lavoro. Tu studi. Lei mangia.', say: 'EE-oh lah-VOH-roh. too STOO-dee. LEH-ee MAHN-jah', means: 'I work. You study. She eats.' } },
      { speak: { text: 'Parlo italiano. Studio e lavoro.', say: 'PAHR-loh ee-tah-LYAH-noh. STOO-dyoh eh lah-VOH-roh', means: 'I speak Italian. I study and work.' } },
      { say: 'Two notes. Verbs in -care and -gare add an h before i, to keep the sound hard: cerco, cerchi. And mangiare keeps one i, not two: mangio, mangi.' },
      {
        say: 'Next, -ere. Scrivere, to write. The endings are o, i, e, iamo, ete, ono. Compared with -are, a, ate and ano become e, ete and ono.',
        board: {
          title: 'Scrivere: to write (-ere)',
          lines: [
            'io scrivo       noi scriviamo',
            'tu scrivi       voi scrivete',
            'lui/lei scrive  loro scrivono',
            'Also: leggere (leggo), vedere, prendere',
            'Stress: SCRI-vo-no, not scri-VO-no',
          ],
        },
      },
      {
        say: 'And -ire. Dormire, to sleep, is like -ere, but with an i in voi: dormite. Many -ire verbs add -isc- in four forms, like finisco.',
        board: {
          title: 'Dormire: to sleep (-ire)',
          lines: [
            'io dormo        noi dormiamo',
            'tu dormi        voi dormite',
            'lui/lei dorme   loro dormono',
            'Finire: finisco, finisci, finisce, finiamo, finite, finiscono',
            'capire, preferire, pulire work like finire',
          ],
        },
      },
      {
        check: {
          ask: 'Which is right for “Marco writes an email”?',
          replies: ['Marco scrivo un’email.', 'Marco scrive un’email.', 'Marco scrivi un’email.'],
          right: 1,
          why: 'Marco is he, so the -ere verb ends in -e: scrive. Scrivo is for I, and scrivi is for you.',
        },
      },
      {
        say: 'Two irregular verbs to memorize: andare, to go, and fare, to do or make. Al and all’ mean “to the,” as in vado al lavoro. ITAL 103 says more.',
        board: {
          title: 'Two you must memorize',
          lines: [
            'andare: vado, vai, va, andiamo, andate, vanno',
            'fare: faccio, fai, fa, facciamo, fate, fanno',
            'Vado al lavoro. Faccio colazione.',
            'Mi sveglio alle sette. (I wake up at seven.)',
            'Mi alzo · mi lavo · mi vesto: reflexive, learn as phrases',
          ],
        },
      },
      { say: 'Reflexive verbs, like mi sveglio, “I wake myself,” add a little word: mi, ti, si. For now, learn them as phrases and trust the pattern later.' },
      { phrase: { text: 'Mi sveglio alle sette.', say: 'mee ZVEH-lyoh AHL-leh SEHT-teh', means: 'I wake up at seven.' } },
      { phrase: { text: 'Faccio colazione al bar.', say: 'FAHT-choh koh-lah-TSYOH-neh ahl BAHR', means: 'I have breakfast at the bar.' } },
      { phrase: { text: 'Vado all’università.', say: 'VAH-doh ahl-loo-nee-vehr-see-TAH', means: 'I go to the university.' } },
      { speak: { text: 'Vado all’università e studio.', say: 'VAH-doh ahl-loo-nee-vehr-see-TAH eh STOO-dyoh', means: 'I go to the university and study.' } },
      { speak: { text: 'Mi sveglio alle sette e faccio colazione.', say: 'mee ZVEH-lyoh AHL-leh SEHT-teh eh FAHT-choh koh-lah-TSYOH-neh', means: 'I wake up at seven and have breakfast.' } },
      {
        lab: {
          title: 'A day at the market',
          at: 2,
          intro: 'Come to the market stall. Signora Ornella will tell you how her day goes, and you can listen for the verb endings.',
          steps: [
            { do: 'Ask: “Che cosa fa durante il giorno?”', see: 'Ornella says: “Mi sveglio alle cinque e vado al mercato.” She wakes at five and goes to the market. Both are first person, io.' },
            {
              do: 'She says: “Lavoro fino alle due.”',
              ask: 'Who is working?',
              replies: ['She is (io, I)', 'You are (tu)', 'They are (loro)'],
              right: 0,
              why: 'Lavoro ends in -o, so it is io (fino alle due is “until two”). For you it would be lavori, and for they, lavorano.',
            },
            { do: 'Ask about her afternoon', see: '“Pranzo a casa, dormo un po’ e poi leggo il giornale.” She eats lunch at home, sleeps a bit, then reads the paper: -are, -ire, -ere in a row, all io.' },
            {
              do: 'She asks: “E Lei, a che ora mangia?”',
              ask: 'She uses Lei. Which verb form matches her question?',
              replies: ['mangia', 'mangio', 'mangiano'],
              right: 0,
              why: 'Lei, formal you, uses the he/she form, so mangia. Mangio is for I, and mangiano is for they.',
            },
          ],
          record: 'Write five lines about your day, in Italian, with a time in each, using verbs from today.',
          after: 'Ottimo! You described a whole day. Italians will find that very natural and warm.',
        },
      },
      { say: 'How often: sempre, always; spesso, often; di solito, usually; a volte, sometimes; ogni giorno, every day. These words never change.' },
      { say: 'Negatives work as before: put non in front of the verb. Non lavoro il sabato means “I don’t work on Saturdays.” Never is non … mai: non lavoro mai.' },
      { phrase: { text: 'Di solito pranzo a mezzogiorno.', say: 'dee SOH-lee-toh PRAHN-dzoh ah mehd-dzoh-JOR-noh', means: 'I usually have lunch at noon.' } },
      {
        check: {
          ask: 'Which is right for “We finish at five”?',
          replies: ['Finisciamo alle cinque.', 'Finiamo alle cinque.', 'Finisco alle cinque.'],
          right: 1,
          why: 'Only io, tu, lui/lei and loro take -isc-; noi and voi do not. So “we finish” is finiamo.',
        },
      },
      { translate: { ask: 'Write in Italian: I work every day.', accept: ['Lavoro ogni giorno.', 'io lavoro ogni giorno', 'lavoro tutti i giorni'], hint: 'lavorare, first person' } },
      { translate: { ask: 'Write in Italian: She sleeps at eleven.', accept: ['Dorme alle undici.', 'lei dorme alle undici', 'lei dorme alle 11', 'dorme alle 11'], hint: 'dormire, he/she form' } },
      { translate: { ask: 'Write in Italian: We eat dinner at eight.', accept: ['Ceniamo alle otto.', 'noi ceniamo alle otto', 'ceniamo alle 8', 'mangiamo alle otto', 'noi mangiamo alle otto'], hint: 'cenare, noi form, ending -iamo' } },
      {
        listen: {
          text: 'Studiamo il lunedì e il giovedì.',
          ask: 'When do they study?',
          replies: ['Every Monday and Thursday', 'Monday and Friday', 'Every day'],
          right: 0,
          why: 'Studiamo is “we study,” and il lunedì e il giovedì are every Monday and every Thursday.',
        },
      },
      {
        explain: {
          ask: 'Explain how you build the present of a regular Italian verb, and give one example.',
          look: ['stem', 'ending', 'o', 'i'],
          model: 'Drop -are, -ere or -ire to get the stem, then add the ending for the person: for parlare, parlo, parli, parla, parliamo, parlate, parlano.',
        },
      },
      { pause: 'Domande? Any questions about the three verb families? Ask me.' },
      { say: 'The present tense does more: it also says what you are doing now and what you will do soon. Domani lavoro means “tomorrow I work.”' },
      { say: 'That is the end of the class. You can now introduce yourself, order, tell the time and describe your day. Bravo!' },
    ],
    recap: [
      'Regular present: drop -are / -ere / -ire and add o, i, a/e, iamo, ate/ete/ite, ano/ono.',
      'Andare (vado) and fare (faccio) are irregular; mi sveglio, mi alzo are reflexive phrases you can learn as chunks.',
      'Many -ire verbs add -isc- (finisco, finisce); verbs in -care and -gare add h before i (cerchi).',
      'Sempre, spesso, di solito, a volte and non … mai say how often. The subject pronoun is usually left out.',
    ],
    words: [
      { term: 'parlare', means: 'to speak', say: 'pahr-LAH-reh' },
      { term: 'lavorare', means: 'to work', say: 'lah-voh-RAH-reh' },
      { term: 'studiare', means: 'to study', say: 'stoo-DYAH-reh' },
      { term: 'mangiare', means: 'to eat', say: 'mahn-JAH-reh' },
      { term: 'scrivere', means: 'to write', say: 'SKREE-veh-reh' },
      { term: 'leggere', means: 'to read', say: 'LEHD-jeh-reh' },
      { term: 'dormire', means: 'to sleep', say: 'dor-MEE-reh' },
      { term: 'finire', means: 'to finish', say: 'fee-NEE-reh' },
      { term: 'andare', means: 'to go', say: 'ahn-DAH-reh' },
      { term: 'fare', means: 'to do, to make', say: 'FAH-reh' },
      { term: 'mi sveglio', means: 'I wake up', say: 'mee ZVEH-lyoh' },
      { term: 'sempre', means: 'always', say: 'SEHM-preh' },
      { term: 'spesso', means: 'often', say: 'SPEHS-soh' },
      { term: 'di solito', means: 'usually', say: 'dee SOH-lee-toh' },
    ],
    homework: {
      deed: 'Write and say your day in Italian: ten sentences with times',
      how: 'Write ten sentences about a normal weekday, each with a verb from today and a time (Mi sveglio alle sette…). Check each verb’s ending against the six forms. Then read them aloud, listening for the stress on third-person plurals, and ask a friend or a voice recording to catch anything unclear.',
      link: 'https://www.wordreference.com/conj/ItVerbs.aspx',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'ital102-5',
    title: 'Practice: your family, gender and plurals',
    minutes: 12,
    goals: [
      'Describe a family photo with the right article, mio or mia, and plurals',
      'Catch the five slips people make with family words',
      'Check your own sentences with a short routine',
    ],
    steps: [
      {
        say: 'Buongiorno! Unit one gave you the tools. Now we practice, and practice means doing it, making slips and catching them. Today: your family.',
        board: {
          title: 'ITAL 102 · Lesson 5: Practice',
          lines: [
            'Describing a photo',
            'Five slips to hunt',
            'Suo and sua',
            'A routine to check yourself',
          ],
        },
      },
      {
        say: 'First a worked case. A student wrote a caption for a family photo. Read it slowly. Every word was chosen on purpose, and I will show you why.',
        board: {
          title: 'A worked caption',
          lines: [
            'Nella foto ci sono i miei nonni e i miei genitori.',
            'Mia madre si chiama Laura. Mio padre ha cinquant’anni.',
            'Ho due sorelle, ma non ho fratelli.',
            'Le mie sorelle si chiamano Anna e Sara.',
            'ci sono = there are · nella foto = in the photo',
          ],
        },
      },
      { say: 'Ci sono means “there are.” For now, learn it as one chunk, and so is nella foto. You will see the grammar behind them in ITAL 103.' },
      { phrase: { text: 'Nella foto ci sono i miei nonni.', say: 'NEHL-lah FOH-toh chee SOH-noh ee MYEH-ee NOHN-nee', means: 'In the photo there are my grandparents.' } },
      { say: 'Notice ma, “but,” too. It joins two short ideas after a comma: Ho due sorelle, ma non ho fratelli. Joined this way, simple sentences sound natural.' },
      { say: 'Why i miei nonni? It is plural, so the article comes back and mio becomes miei. But mia madre has no article: one relative, singular.' },
      { phrase: { text: 'Le mie sorelle si chiamano Anna e Sara.', say: 'leh MEE-eh soh-REHL-leh see KYAH-mah-noh AHN-nah eh SAH-rah', means: 'My sisters are called Anna and Sara.' } },
      { speak: { text: 'Ho due sorelle, ma non ho fratelli.', say: 'oh DOO-eh soh-REHL-leh, mah nohn oh frah-TEHL-lee', means: 'I have two sisters, but I have no brothers.' } },
      {
        say: 'Now the slips. These are the mistakes teachers see again and again. Learn to spot them in your own writing, because you will make some.',
        board: {
          title: 'Slips to hunt',
          lines: [
            '1 la mia sorella → mia sorella (one relative: no article)',
            '2 mia sorelle → le mie sorelle (plural: article + mie)',
            '3 Check the ending: -o → -i, -a → -e',
            '4 Suo and sua follow the noun, not the owner',
            '5 genitori = parents · parenti = relatives',
          ],
        },
      },
      { say: 'Slip five matters in real life. I miei parenti brings in cousins, aunts and everyone. If you mean your mother and father, say i miei genitori.' },
      {
        check: {
          ask: 'How do you say “my aunts” in Italian?',
          replies: ['mia zie', 'le mie zie', 'i miei zie'],
          right: 1,
          why: 'Zia is feminine, so the plural is zie. Plurals bring the article back: le mie zie. “Mia zie” mixes singular and plural.',
        },
      },
      { say: 'One more twist. If a family word gets a little ending, like fratellino, “little brother,” the article comes back: il mio fratellino, la mia sorellina.' },
      { phrase: { text: 'Il mio fratellino ha cinque anni.', say: 'eel MEE-oh frah-tehl-LEE-noh ah CHEEN-kweh AHN-nee', means: 'My little brother is five years old.' } },
      {
        say: 'Now suo and sua. They mean “his” or “her,” and they agree with the thing owned. Marco’s sister is sua sorella. Anna’s brother is suo fratello.',
        board: {
          title: 'Suo and sua: his, her',
          lines: [
            'Marco parla con sua sorella. (his sister)',
            'Anna parla con suo fratello. (her brother)',
            'Sorella is feminine → sua. Fratello is masculine → suo.',
            'Not clear whose? la sorella di lui · la sorella di lei',
            'Formal you: il Suo, la Sua (often capitalized)',
          ],
        },
      },
      { phrase: { text: 'Marco parla con sua sorella.', say: 'MAHR-koh PAHR-lah kohn SOO-ah soh-REHL-lah', means: 'Marco talks with his sister.' } },
      {
        check: {
          ask: 'Anna is talking about her brother Luca. Which fits: “Anna parla con ___ fratello”?',
          replies: ['sua', 'suo', 'mio'],
          right: 1,
          why: 'Suo matches fratello, which is masculine. It does not matter that Anna is a woman: suo and sua follow the noun, not the owner.',
        },
      },
      {
        lab: {
          title: 'The family tree',
          at: 0,
          intro: 'Come to the demonstration table. I have drawn a family tree on a big sheet. Let us put the right words on each branch.',
          steps: [
            { do: 'Read the tree', see: 'At the top, Giuseppe and Rosa. Below them, their daughter Laura, married to Paolo. Below those, three children: Anna, Sara and Luca.' },
            {
              do: 'Laura points at Rosa',
              ask: 'How does Laura say it?',
              replies: ['Rosa è la mia madre.', 'Rosa è mia madre.', 'Rosa è mio madre.'],
              right: 1,
              why: 'One relative, singular: no article. Madre is feminine, so mia. Rosa è mia madre.',
            },
            {
              do: 'Luca points at Giuseppe and Rosa',
              ask: 'How does Luca say “Giuseppe and Rosa are my grandparents”?',
              replies: ['Giuseppe e Rosa sono miei nonni.', 'Giuseppe e Rosa sono i miei nonni.', 'Giuseppe e Rosa sono mio nonni.'],
              right: 1,
              why: 'It is plural, so the article is back and mio becomes miei: i miei nonni.',
            },
            {
              do: 'Paolo points at Anna and Sara',
              ask: 'How does Paolo say “Anna and Sara are my daughters”?',
              replies: ['Anna e Sara sono le mie figlie.', 'Anna e Sara sono i miei figlie.', 'Anna e Sara sono mie figlie.'],
              right: 0,
              why: 'Figlie is feminine plural, so le mie. Use i miei figli only for sons, or for sons and daughters together.',
            },
          ],
          record: 'Draw your own family tree, real or invented, and write one sentence under each name.',
          after: 'Bravissimo! A tree like this is the fastest way to spot gender and number mistakes.',
        },
      },
      { say: 'Use that trick on forms and exams: draw the family first, then write. The picture does the gender and number work for you.' },
      {
        solve: {
          title: 'Counting a family',
          prompt: 'Mia ha due sorelle e tre fratelli. Quanti fratelli e sorelle ha in tutto? (How many brothers and sisters does she have in all?)',
          answer: 5,
          unit: 'siblings',
          hints: ['Sorelle means sisters and fratelli means brothers.', 'Add the two numbers: due + tre.'],
          solution: 'Due sorelle = 2 and tre fratelli = 3. In tutto means in all: 2 + 3 = 5.',
          after: 'Esatto! Cinque. Notice you can say fratelli for brothers and, in general, for brothers and sisters.',
        },
      },
      {
        say: 'Here is the routine I want you to use whenever you write about people. Four questions, always in this order. It takes five seconds.',
        board: {
          title: 'The four-question check',
          lines: [
            '1 What is the noun, and is it masculine or feminine?',
            '2 One or more than one?',
            '3 One relative, singular? No article. Otherwise: article.',
            '4 Then choose mio / mia / miei / mie, or suo / sua.',
            'Last: read it aloud and listen for held double letters.',
          ],
        },
      },
      { say: 'Try it on “my cousin,” a girl. Cugina: feminine, one, one relative, so no article. The answer is mia cugina. Four questions, four seconds.' },
      { translate: { ask: 'Write in Italian: My grandparents have a dog.', accept: ['I miei nonni hanno un cane.'], hint: 'Plural: article + miei. They have = hanno.' } },
      { translate: { ask: 'Write in Italian: My brother is twenty.', accept: ['Mio fratello ha venti anni.', 'Mio fratello ha vent’anni.'], hint: 'No article. Italians “have” their years.' } },
      {
        listen: {
          text: 'I miei zii hanno tre figli.',
          ask: 'What did she say?',
          replies: ['My uncle and aunt have three children.', 'My uncles have three dogs.', 'My cousins have three uncles.'],
          right: 0,
          why: 'Zii can mean uncle and aunt together. Figli are children (sons, or sons and daughters), and hanno is they have.',
        },
      },
      { speak: { text: 'Mia nonna ha settantacinque anni.', say: 'MEE-ah NOHN-nah ah seht-tahn-tah-CHEEN-kweh AHN-nee', means: 'My grandmother is seventy-five years old.' } },
      { speak: { text: 'I miei genitori hanno due figli.', say: 'ee MYEH-ee jeh-nee-TOH-ree AHN-noh DOO-eh FEE-lyee', means: 'My parents have two children.' } },
      {
        check: {
          ask: 'One of these four sentences has a slip. Which one?',
          replies: ['Mia madre ha quarant’anni.', 'Le mie zie hanno due figli.', 'La mia sorella ha dieci anni.', 'I miei nonni hanno un cane.'],
          right: 2,
          why: 'A single relative takes no article: Mia sorella ha dieci anni. The other three are correct.',
        },
      },
      {
        note: {
          prompt: 'Write five sentences about your family using mio, mia, miei and mie, then run the four-question check on each.',
          example: 'Mio fratello ha ventidue anni. I miei nonni hanno un cane. Le mie zie …',
        },
      },
      { pause: 'Domande? Anything unclear about the article rule, plurals or suo and sua? Ask me now.' },
      { say: 'Next time: the bar again, but now with real prices, a bill to add up and the change to count back.' },
    ],
    recap: [
      'One singular relative takes no article (mia sorella). Plurals and little forms bring it back: i miei nonni, il mio fratellino.',
      'Check -o → -i and -a → -e. Genitori are parents; parenti are relatives; zii can mean uncle and aunt.',
      'Suo and sua agree with the noun owned, not with the owner. Unclear? Say di lui or di lei.',
      'The four-question check: gender, number, article or not, then mio / mia / miei / mie.',
    ],
    words: [
      { term: 'ci sono', means: 'there are', say: 'chee SOH-noh' },
      { term: 'nella foto', means: 'in the photo', say: 'NEHL-lah FOH-toh' },
      { term: 'ma', means: 'but', say: 'mah' },
      { term: 'suo, sua', means: 'his, her (agrees with the noun)', say: 'SOO-oh, SOO-ah' },
      { term: 'il fratellino', means: 'little brother', say: 'eel frah-tehl-LEE-noh' },
      { term: 'la sorellina', means: 'little sister', say: 'lah soh-rehl-LEE-nah' },
      { term: 'gli zii', means: 'uncle(s) and aunt(s)', say: 'lyee DZEE-ee' },
      { term: 'i parenti', means: 'relatives', say: 'ee pah-REHN-tee' },
      { term: 'in tutto', means: 'in all', say: 'een TOOT-toh' },
    ],
    homework: {
      deed: 'Draw a family tree and write eight checked Italian sentences about it',
      how: '1. Draw a tree on paper with at least six people. Use your own family or an invented or TV family if you prefer privacy. 2. Under each person write one sentence with ho, mio, mia, miei, mie or suo, sua. 3. Run the four-question check on every sentence and fix slips in a different color. 4. Photograph the page, then read it aloud once.',
      link: 'https://www.wordreference.com/iten/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'ital102-6',
    title: 'Practice: the menu, the articles and the bill',
    minutes: 12,
    goals: [
      'Order from a price list with the right article and plural',
      'Say prices in euros and add up a bill',
      'Count back the change and say it',
    ],
    steps: [
      {
        say: 'Buongiorno! Back at the bar. You learned to order in unit one. Today you do it from a price list, with arithmetic, and no slips with articles.',
        board: {
          title: 'ITAL 102 · Lesson 6: Practice',
          lines: [
            'The price list: il listino',
            'The right article, every time',
            'Euros, the bill, il resto',
            'Check your order',
          ],
        },
      },
      {
        say: 'Here is a price list on the wall, a listino. This one is invented, so do not take the prices to Italy. We will use it all lesson.',
        board: {
          title: 'Il listino',
          lines: [
            'un caffè — 1 euro',
            'un cappuccino — 2 euro',
            'un cornetto — 2 euro',
            'un tramezzino — 3 euro',
            'una spremuta d’arancia — 4 euro',
          ],
        },
      },
      { say: 'Notice euro never changes: un euro, due euro, venti euro. For cents you say e and the number: due euro e cinquanta. Cents are centesimi.' },
      { phrase: { text: 'Un cappuccino e un cornetto: due più due.', say: 'oon kahp-poot-CHEE-noh eh oon kor-NEHT-toh: DOO-eh pyoo DOO-eh', means: 'A cappuccino and a pastry: two plus two.' } },
      { say: 'Read the list aloud once before you order. Hold the doubled letters in cappuccino and cornetto, as in unit one, and the barista will follow you.' },
      {
        say: 'Now the articles. Ask three things: is the noun masculine or feminine, does it start with a vowel, and does it start with s plus a consonant, or z?',
        board: {
          title: 'Which article?',
          lines: [
            'un caffè · un cornetto · un tramezzino',
            'una spremuta · una birra · una pizzetta',
            'un’aranciata · un’acqua (feminine + vowel)',
            'uno spritz · uno zucchero (s + consonant, z)',
            'Plural: due cornetti · due spremute · due caffè · due toast',
          ],
        },
      },
      {
        check: {
          ask: 'You want an orange soda, an aranciata. Which order is right?',
          replies: ['Vorrei uno aranciata.', 'Vorrei un’aranciata.', 'Vorrei un aranciata.'],
          right: 1,
          why: 'Aranciata is feminine and starts with a vowel, so it takes un’ with an apostrophe, never a plain un.',
        },
      },
      { say: 'The apostrophe in un’aranciata replaces the final vowel of una, so there is no space after it. Say it as one word: oon-ah-ran-CHAH-tah.' },
      { say: 'Plurals follow the rule you know: -o becomes -i, and -a becomes -e. But caffè, with its accented vowel, and borrowed words like toast stay the same.' },
      { say: 'Italians often skip “I want.” At a busy counter the item plus per favore is a polite order: Un cappuccino, per favore. Vorrei is gentler still.' },
      { phrase: { text: 'Due caffè e due cornetti, per favore.', say: 'DOO-eh kahf-FEH eh DOO-eh kor-NEHT-tee, pehr fah-VOH-reh', means: 'Two coffees and two pastries, please.' } },
      {
        check: {
          ask: 'You order two sandwiches, from tramezzino. How do you say it?',
          replies: ['due tramezzini', 'due tramezzine', 'due tramezzino'],
          right: 0,
          why: 'Tramezzino ends in -o, so the plural is -i: due tramezzini.',
        },
      },
      {
        lab: {
          title: 'Taking the bill',
          at: 1,
          intro: 'Come to the espresso bar. Beppe has your order ready and the till open. Let us follow the money from the first word to the last coin.',
          steps: [
            { do: 'Order a coffee and a pastry', see: 'You say, “Un caffè e un cornetto, per favore.” Beppe taps the till and nods.' },
            {
              do: 'Listen to the price',
              ask: 'Beppe says “Sono tre euro.” Does that match the list?',
              replies: ['Yes: 1 + 2 = 3 euros', 'No: it should be 4 euros', 'No: it should be 2 euros'],
              right: 0,
              why: 'Un caffè is 1 euro and un cornetto is 2 euros, so sono tre euro is right. Always check the total before you pay.',
            },
            { do: 'Order one more coffee', see: 'You say, “Un altro caffè, per favore.” Altro means other, so un altro caffè is “another coffee.” Beppe says, “Subito!” which means right away.' },
            {
              do: 'Beppe asks “Altro?”',
              ask: 'You are finished. What do you say?',
              replies: ['Prego!', 'Nient’altro, grazie.', 'Buongiorno!'],
              right: 1,
              why: 'Nient’altro means “nothing else.” Prego means “go ahead” or “you’re welcome,” which would be the wrong answer here.',
            },
          ],
          record: 'Write the bar conversation you just had, in Italian, with both your lines and Beppe’s.',
          after: 'Perfetto! That is the whole transaction, and it takes a native speaker about fifteen seconds.',
        },
      },
      { say: 'Now the arithmetic. At a busy bar nobody waits while you count, so add the bill in your head as you order and compare it with the price you hear.' },
      {
        solve: {
          title: 'The bill',
          prompt: 'Using the listino: due caffè, un cappuccino e un tramezzino. Quanto fa in tutto? (Caffè 1, cappuccino 2, tramezzino 3.)',
          answer: 7,
          unit: 'euros',
          hints: ['Count each item and its price, two coffees are two times 1.', '2 + 2 + 3'],
          solution: 'Due caffè = 2 × 1 = 2. Un cappuccino = 2. Un tramezzino = 3. Total: 2 + 2 + 3 = 7 euro.',
          after: 'Sette euro. Quanto fa? is a common way to ask “how much is it?” too.',
        },
      },
      { say: 'You added item by item. A faster way is to group: the coffees together, then everything else. Grouping stops you losing an item.' },
      {
        say: 'Now the change, il resto. You pay with a note, the barista hands back the difference, and you can say what you expect: Il resto è …',
        board: {
          title: 'Paying and the change',
          lines: [
            'Quant’è? / Quanto fa?   How much is it?',
            'Sono sette euro.   It comes to seven euros.',
            'Ecco venti euro.   Here is twenty.',
            'Ecco il resto.   Here is your change.',
            'Da portare via   to take away',
          ],
        },
      },
      {
        solve: {
          title: 'The change',
          prompt: 'Ordini un cappuccino, tre cornetti e una spremuta d’arancia e paghi con venti euro. Quanto è il resto? (Cappuccino 2, cornetto 2, spremuta 4.)',
          answer: 8,
          unit: 'euros',
          hints: ['First add the order: 2 + three times 2 + 4.', 'The order is 12 euros. Change = 20 minus the total.'],
          solution: 'Cappuccino 2 + tre cornetti 3 × 2 = 6 + spremuta 4 = 12. Resto = 20 − 12 = 8 euro.',
          after: 'Otto euro. You checked the total and the change: that is how people avoid being short-changed.',
        },
      },
      { phrase: { text: 'Ecco venti euro. Il resto, grazie.', say: 'EHK-koh vehn-tee EH-oo-roh. eel REH-stoh, GRAH-tsyeh', means: 'Here is twenty euros. The change, thank you.' } },
      { phrase: { text: 'Un caffè da portare via.', say: 'oon kahf-FEH dah pohr-TAH-reh VEE-ah', means: 'A coffee to take away.' } },
      { speak: { text: 'Vorrei un tramezzino e un’aranciata.', say: 'vohr-REH-ee oon trah-mehd-dzee-NOH eh oon-ah-rahn-CHAH-tah', means: 'I would like a sandwich and an orange soda.' } },
      { speak: { text: 'Sono cinque euro e cinquanta.', say: 'SOH-noh CHEEN-kweh EH-oo-roh eh cheen-KWAHN-tah', means: 'It comes to five euros fifty.' } },
      { speak: { text: 'Nient’altro, grazie.', say: 'nyehnt-AHL-troh, GRAH-tsyeh', means: 'Nothing else, thank you.' } },
      { translate: { ask: 'Write in Italian: Two cappuccinos and an orange soda, please.', accept: ['Due cappuccini e un’aranciata, per favore.', 'Vorrei due cappuccini e un’aranciata, per favore.', 'due cappuccini e un aranciata per favore', 'vorrei due cappuccini e un aranciata per favore'], hint: 'Plural of cappuccino. Orange soda needs un’.' } },
      { translate: { ask: 'Write in Italian: It comes to five euros fifty.', accept: ['Sono cinque euro e cinquanta.', 'Fanno cinque euro e cinquanta.', 'Fa cinque euro e cinquanta.'], hint: 'euro does not change. Add e and the cents.' } },
      {
        listen: {
          text: 'Un caffè e due cornetti: sono cinque euro.',
          ask: 'What total does the barista say, and is it right on our listino?',
          replies: ['Three euros, and it is right', 'Seven euros, and it is wrong', 'Five euros, and it is right'],
          right: 2,
          why: 'Cinque euro: 1 + 2 + 2 = 5, so it matches the listino. Checking by ear is a real skill.',
        },
      },
      {
        explain: {
          ask: 'Explain how you decide between un, uno, una and un’ before you order, with one example of each.',
          look: ['feminine', 'vowel', 'z', 'consonant'],
          model: 'Masculine: un caffè, but uno before z or s plus a consonant (uno zucchero). Feminine: una birra, but un’ before a vowel (un’aranciata).',
        },
      },
      { pause: 'Domande? Anything about prices, plurals or the change? Ask me now.' },
      { say: 'One habit to take with you: say your order aloud before you leave the house, so the first time is not at the counter with a queue behind you.' },
      { say: 'Next time: time again, on a shop sign, with opening hours, the 24-hour clock and minutes left on the clock.' },
    ],
    recap: [
      'Pick the article by gender, then first sound: un / una, but uno before z or s + consonant, and un’ before a feminine vowel.',
      'Plurals: -o → -i, -a → -e; words in an accented vowel (caffè) and borrowed words (toast) do not change.',
      'Euro never changes. Cents come after e: due euro e cinquanta. Quanto fa? and Quant’è? ask the price.',
      'Always check the total, then the change: il resto = what you paid minus the bill.',
    ],
    words: [
      { term: 'il listino', means: 'price list', say: 'eel lees-TEE-noh' },
      { term: 'la spremuta', means: 'fresh juice', say: 'lah spreh-MOO-tah' },
      { term: 'l’aranciata', means: 'orange soda', say: 'lah-rahn-CHAH-tah' },
      { term: 'il tramezzino', means: 'sandwich', say: 'eel trah-mehd-dzee-NOH' },
      { term: 'il resto', means: 'the change', say: 'eel REH-stoh' },
      { term: 'altro', means: 'other, else', say: 'AHL-troh' },
      { term: 'nient’altro', means: 'nothing else', say: 'nyehnt-AHL-troh' },
      { term: 'da portare via', means: 'to take away', say: 'dah pohr-TAH-reh VEE-ah' },
      { term: 'quanto fa?', means: 'how much is it?', say: 'KWAHN-toh FAH' },
      { term: 'subito', means: 'right away', say: 'SOO-bee-toh' },
    ],
    homework: {
      deed: 'Make a price list in Italian and role-play three orders aloud',
      how: '1. On paper or in a file, write a six-item listino for an imaginary bar, with prices in whole euros. 2. Write three orders for yourself and a friend, with the right article for each item and a total. 3. Say each order aloud, then the bill and the change from a 20-euro note. 4. Check every article with the three questions and keep the page.',
      link: 'https://www.wordreference.com/iten/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'ital102-7',
    title: 'Practice: the clock, opening hours and the 24-hour day',
    minutes: 12,
    goals: [
      'Read an Italian opening-hours sign with dalle and alle',
      'Turn the 24-hour clock into everyday time and back',
      'Work out how long a place is open and how long is left',
    ],
    steps: [
      {
        say: 'Buongiorno! Today the clock goes to work. The most useful thing you can read in Italy is a sign with opening hours, so that is our practice.',
        board: {
          title: 'ITAL 102 · Lesson 7: Practice',
          lines: [
            'An opening-hours sign',
            'Dalle … alle …',
            'The 24-hour clock',
            'How long? How much is left?',
          ],
        },
      },
      {
        say: 'Here is a sign on a shop door, a cartello. Read it line by line. Some words are new, but you can guess most of them from what you know.',
        board: {
          title: 'Orario del negozio',
          lines: [
            'lunedì–venerdì: 8:30–13:00 e 16:00–19:30',
            'sabato: 8:30–13:00',
            'domenica: chiuso',
            'Il negozio apre alle otto e mezza.',
            'Chiude per pranzo dalle tredici alle sedici.',
          ],
        },
      },
      { say: 'Apre is opens, from aprire, an -ire verb. Chiude is closes, from chiudere, an -ere verb. Aperto means open, chiuso means closed.' },
      { say: 'Dalle … alle … means “from … to …” for hours. Dalle otto alle tredici is from eight to one. One o’clock is dall’una and all’una.' },
      { phrase: { text: 'Il negozio apre alle otto e mezza.', say: 'eel neh-GOHT-tsyoh AH-preh AHL-leh OHT-toh eh MEHD-dzah', means: 'The shop opens at eight thirty.' } },
      { phrase: { text: 'È chiuso la domenica.', say: 'EH KYOO-zoh lah doh-MEH-nee-kah', means: 'It is closed on Sundays.' } },
      { phrase: { text: 'Aperto dalle nove alle tredici.', say: 'ah-PEHR-toh DAHL-leh NOH-veh AHL-leh TREH-dee-chee', means: 'Open from nine to thirteen.' } },
      {
        say: 'Days matter as much as hours. La domenica, with the article, means every Sunday. And dal lunedì al venerdì means Monday through Friday.',
        board: {
          title: 'Days and hours on a sign',
          lines: [
            'dal lunedì al venerdì   Monday to Friday',
            'il sabato = every Saturday · sabato = this Saturday',
            'tutti i giorni   every day',
            'aperto / chiuso   open / closed',
            'chiuso per pranzo   closed for lunch',
          ],
        },
      },
      { say: 'Some small shops close for lunch, and a few close one afternoon in the week. Read the whole sign before you cross town.' },
      {
        say: 'Signs use the 24-hour clock, so subtract twelve for the afternoon. Tredici is thirteen: 13 minus 12 is 1, so all’una. Sedici is 16, so alle quattro.',
        board: {
          title: 'The 24-hour clock',
          lines: [
            '13 tredici → 1 p.m.   16 sedici → 4 p.m.',
            '18 diciotto → 6 p.m.   19 diciannove → 7 p.m.',
            '20 venti → 8 p.m.   21 ventuno → 9 p.m.',
            '19:30 le diciannove e trenta = le sette e mezza',
            'Spoken: di mattina · del pomeriggio · di sera · di notte',
          ],
        },
      },
      {
        check: {
          ask: 'Which says 18:45 as “a quarter to seven”?',
          replies: ['le sei meno un quarto', 'le sette meno un quarto', 'le sei e un quarto'],
          right: 1,
          why: '18:45 is 6:45 p.m., which is a quarter to seven: le sette meno un quarto. Le sei meno un quarto would be 5:45.',
        },
      },
      {
        check: {
          ask: 'Which is correct for 1:10?',
          replies: ['Sono l’una e dieci.', 'È l’una e dieci.', 'Sono le una e dieci.'],
          right: 1,
          why: 'One o’clock is singular: È l’una. So 1:10 is È l’una e dieci. Every other hour is plural: Sono le due e dieci.',
        },
      },
      { say: 'Two traps. One: È l’una, never sono le una. Two: alle already means “at,” so you never add another a. You say alle otto, not a alle otto.' },
      {
        lab: {
          title: 'The market sign',
          at: 2,
          intro: 'Come to the market stall. Signora Ornella has hung her sign, and she will help you read it, the way a shopper really would.',
          steps: [
            { do: 'Read the sign at the stall', see: 'The sign says, “Il mercato è aperto il martedì e il sabato, dalle sette alle tredici.” Il martedì, with the article, means every Tuesday.' },
            {
              do: 'Work out the hours',
              ask: 'Dalle sette alle tredici: how long is the market open?',
              replies: ['Six hours', 'Seven hours', 'Thirteen hours'],
              right: 0,
              why: 'Tredici is 13, so from 7 to 13 is six hours. Subtract the opening time from the closing time on the 24-hour clock.',
            },
            { do: 'Ask: “A che ora chiude?”', see: 'Ornella answers, “Chiudo alle tredici.” She closes at thirteen o’clock, which is one in the afternoon.' },
            {
              do: 'Say it the everyday way',
              ask: 'How do you say alle tredici in daily talk?',
              replies: ['alle tre', 'all’una', 'a mezzogiorno'],
              right: 1,
              why: '13 minus 12 is 1, and one o’clock takes all’una. In daily talk you can add del pomeriggio.',
            },
          ],
          record: 'Write the opening hours of a real shop you know, in Italian, using dalle and alle.',
          after: 'Ottimo! You can now read the sign on any Italian door and know when to come back.',
        },
      },
      {
        solve: {
          title: 'Hours open',
          prompt: 'Il negozio è aperto dalle 8:30 alle 13:00 e dalle 16:00 alle 19:30. Quante ore è aperto in un giorno? (How many hours a day is it open?)',
          answer: 8,
          unit: 'hours',
          hints: ['Do the two parts separately: morning, then afternoon.', '8:30 to 13:00 is 4 hours 30. 16:00 to 19:30 is 3 hours 30.'],
          solution: 'Morning: 8:30 to 13:00 = 4 h 30. Afternoon: 16:00 to 19:30 = 3 h 30. Together: 4:30 + 3:30 = 8 hours.',
          after: 'Otto ore. And now you know why Italians eat a long lunch: the shop is closed for three hours!',
        },
      },
      {
        solve: {
          title: 'Minutes left',
          prompt: 'Sono le dodici e quaranta. Il negozio chiude per pranzo alle tredici. Quanti minuti mancano? (How many minutes are left?)',
          answer: 20,
          unit: 'minutes',
          hints: ['From 12:40 to 13:00.', 'Count to the next hour: 60 minus 40.'],
          solution: 'From 12:40 to 13:00 is 60 − 40 = 20 minutes. Mancano venti minuti.',
          after: 'Venti minuti. Mancano is how you say “are missing” or “are left.”',
        },
      },
      { speak: { text: 'Il mercato è aperto dalle sette alle tredici.', say: 'eel mehr-KAH-toh EH ah-PEHR-toh DAHL-leh SEHT-teh AHL-leh TREH-dee-chee', means: 'The market is open from seven to thirteen.' } },
      { speak: { text: 'Sono le diciotto e quindici.', say: 'SOH-noh leh dee-CHOHT-toh eh KWEEN-dee-chee', means: 'It is eighteen fifteen.' } },
      { speak: { text: 'La domenica siamo chiusi.', say: 'lah doh-MEH-nee-kah SYAH-moh KYOO-zee', means: 'On Sundays we are closed.' } },
      { say: 'To read hours fast, do two things: spot a number above twelve and subtract twelve, then spot dalle and alle and subtract opening from closing.' },
      { phrase: { text: 'A che ora chiude?', say: 'ah keh OH-rah KYOO-deh', means: 'What time does it close?' } },
      { translate: { ask: 'Write in Italian: The shop opens at eight thirty.', accept: ['Il negozio apre alle otto e mezza.', 'Il negozio apre alle otto e trenta.', 'Il negozio apre alle 8:30.'], hint: 'aprire, he/she form. Alle + the number.' } },
      { translate: { ask: 'Write in Italian: We close at seven every Saturday.', accept: ['Chiudiamo alle sette il sabato.', 'Il sabato chiudiamo alle sette.', 'Ogni sabato chiudiamo alle sette.', 'Chiudiamo alle sette ogni sabato.', 'Chiudiamo alle diciannove il sabato.'], hint: 'chiudere, noi form. Every Saturday: il sabato.' } },
      {
        listen: {
          text: 'Chiudiamo alle diciannove e trenta.',
          ask: 'When do they close?',
          replies: ['6:30 p.m.', '9:30 p.m.', '7:30 p.m.'],
          right: 2,
          why: 'Diciannove is 19, which is 7 p.m. Add trenta, thirty minutes: 7:30 p.m.',
        },
      },
      {
        check: {
          ask: 'Which verb form completes “Il negozio ___ alle nove”?',
          replies: ['apro', 'aprono', 'apre'],
          right: 2,
          why: 'Il negozio is a single thing, he/she/it, so the -ire verb ends in -e: apre. Apro is for io, and aprono is for plural subjects.',
        },
      },
      {
        note: {
          prompt: 'Write the opening hours of a real place you know in Italian: days, dalle … alle …, and when it is closed.',
          example: 'La biblioteca è aperta dal lunedì al venerdì, dalle nove alle diciassette. Il sabato è chiusa.',
        },
      },
      { say: 'Count the length the same way for any sign. From dalle nove alle tredici is 13 minus 9, four hours. Opening from closing, and you have it.' },
      { pause: 'Domande? Anything about the 24-hour clock, dalle and alle, or the arithmetic? Ask me now.' },
      { say: 'Practice by reading the hours of any shop, bank or pharmacy near you, aloud and in Italian, for a week. Real signs are the best exercises there are.' },
      { say: 'Next time: verbs again, with the slips Italian learners make most, so you can find them in your own sentences.' },
    ],
    recap: [
      'Read hours with dalle … alle …, apre and chiude, aperto and chiuso. Il sabato means every Saturday.',
      'On the 24-hour clock subtract 12 after noon: tredici = all’una, diciannove e trenta = le sette e mezza.',
      'One o’clock is singular (È l’una), all other hours plural (Sono le due). Apre is for one subject, aprono for several.',
      'To find how long, subtract the opening from the closing time. To find what is left, count to the next hour.',
    ],
    words: [
      { term: 'l’orario', means: 'the schedule, hours', say: 'loh-RAH-ryoh' },
      { term: 'aprire, apre', means: 'to open, it opens', say: 'ah-PREE-reh, AH-preh' },
      { term: 'chiudere, chiude', means: 'to close, it closes', say: 'KYOO-deh-reh, KYOO-deh' },
      { term: 'aperto, aperta', means: 'open', say: 'ah-PEHR-toh, ah-PEHR-tah' },
      { term: 'chiuso, chiusa', means: 'closed', say: 'KYOO-zoh, KYOO-zah' },
      { term: 'dalle … alle …', means: 'from … to … (hours)', say: 'DAHL-leh … AHL-leh' },
      { term: 'il negozio', means: 'the shop', say: 'eel neh-GOHT-tsyoh' },
      { term: 'il pomeriggio', means: 'the afternoon', say: 'eel poh-meh-REED-joh' },
      { term: 'mancano', means: 'are left, are missing', say: 'MAHN-kah-noh' },
    ],
    homework: {
      deed: 'Write the hours of three real places in Italian and convert them',
      how: '1. Pick three places you know (a shop, a library, a gym). 2. Look up their hours online or on their door. 3. Write each place’s hours in Italian with dalle … alle …, once in the 24-hour clock and once in everyday time. 4. For each, write how many hours it is open in a day and say one sentence aloud.',
      link: 'https://www.wordreference.com/iten/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'ital102-8',
    title: 'Practice: regular verbs without slips',
    minutes: 13,
    goals: [
      'Conjugate -are, -ere and -ire verbs quickly and correctly',
      'Spot and fix the five most common verb slips',
      'Use reflexive verbs for your morning in all six persons',
    ],
    steps: [
      {
        say: 'Buongiorno! Verbs are where beginners lose the most points, and the slips are always the same few. Today we find them, so you can catch them yourself.',
        board: {
          title: 'ITAL 102 · Lesson 8: Practice',
          lines: [
            'The four-step verb check',
            'Five slips to hunt',
            'Reflexive verbs: mi sveglio',
            'An error clinic',
          ],
        },
      },
      {
        say: 'Here is a check you can run in your head on any verb. It takes a few seconds, and it works for every regular verb you will ever meet.',
        board: {
          title: 'The four-step verb check',
          lines: [
            '1 Who is acting? io, tu, lui/lei, noi, voi, loro',
            '2 Which family? -are, -ere or -ire',
            '3 Stem + the ending for that person',
            '4 Any spelling flag? -care/-gare, -iare, -isc-',
            'Then say it aloud and listen for where the stress falls.',
          ],
        },
      },
      {
        say: 'Now the five slips that fill most beginners’ pages. Read each pair: the wrong form on the left of the arrow, the right one on the right.',
        board: {
          title: 'Five slips to hunt',
          lines: [
            'scrivano → scrivono (-ere, loro: -ono)',
            'finiscimo → finiamo (no -isc- for noi, voi)',
            'cerci → cerchi (add h to keep the c hard)',
            'mangii → mangi (the stem’s i drops before the ending i)',
            'io fai → io faccio (fare is irregular)',
          ],
        },
      },
      { say: 'Notice what the slips share: each is a rule used in the wrong place. Learn the rule and also where it stops.' },
      { phrase: { text: 'Loro scrivono e leggono.', say: 'LOH-roh SKREE-voh-noh eh LEHD-joh-noh', means: 'They write and read.' } },
      {
        check: {
          ask: 'Which is right for “you (all) write”?',
          replies: ['scrivete', 'scrivite', 'scrivono'],
          right: 0,
          why: 'Voi takes -ete for an -ere verb: scrivete. Scrivite does not exist, and scrivono is for loro.',
        },
      },
      { say: 'Unsure whether an -ire verb takes -isc-? Ask a dictionary. WordReference’s conjugator lists every form of finire and dormire.' },
      { phrase: { text: 'Lui finisce alle cinque.', say: 'LOO-ee fee-NEE-sheh AHL-leh CHEEN-kweh', means: 'He finishes at five.' } },
      {
        check: {
          ask: 'Which is right for “he prefers coffee,” from preferire?',
          replies: ['Lui preferisci il caffè.', 'Lui preferise il caffè.', 'Lui preferisce il caffè.'],
          right: 2,
          why: 'Preferire is an -isc- verb: preferisco, preferisci, preferisce. Lui takes preferisce. Preferisci is the tu form.',
        },
      },
      {
        say: 'Now the reflexives, because your morning is full of them. The little word before the verb changes with the person, and the verb is a normal -are verb.',
        board: {
          title: 'Svegliarsi: to wake up',
          lines: [
            'io mi sveglio        noi ci svegliamo',
            'tu ti svegli         voi vi svegliate',
            'lui/lei si sveglia   loro si svegliano',
            'mi alzo (I get up) · mi lavo (I wash) · mi vesto (I dress)',
            'Mia sorella si sveglia alle sei.',
          ],
        },
      },
      { say: 'The pronoun goes before the verb: mi lavo, ti lavi. In a negative, non goes before the pronoun: non mi alzo presto, “I don’t get up early.”' },
      { say: 'Also remember that the subject pronoun is usually dropped. Lavoro already means “I work,” so io lavoro adds emphasis.' },
      { phrase: { text: 'Tu ti svegli alle sei.', say: 'too tee ZVEH-lyee AHL-leh SEH-ee', means: 'You wake up at six.' } },
      { phrase: { text: 'Mia sorella si sveglia alle sei.', say: 'MEE-ah soh-REHL-lah see ZVEH-lyah AHL-leh SEH-ee', means: 'My sister wakes up at six.' } },
      {
        lab: {
          title: 'The error clinic',
          at: 0,
          intro: 'Come to the demonstration table. I have five sentences written by a student, each with one slip. You are the teacher today, and you must mark them.',
          steps: [
            {
              do: 'Read: “Noi finiscimo alle cinque.”',
              ask: 'What is the fix?',
              replies: ['Noi finiamo alle cinque.', 'Noi finisco alle cinque.', 'Noi finiscono alle cinque.'],
              right: 0,
              why: 'Noi never takes -isc-. Finire gives finiamo. The slip was forcing the -isc- pattern into a form that does not use it.',
            },
            {
              do: 'Read: “Tu cerci il bar.”',
              ask: 'What is the fix?',
              replies: ['Tu cerchi il bar.', 'Tu cercchi il bar.', 'Tu cerce il bar.'],
              right: 0,
              why: 'To keep the c hard before i, add an h: cerchi. Without it, cerci would be said CHEHR-chee.',
            },
            {
              do: 'Read: “Io fai la spesa.”',
              ask: 'What is the fix?',
              replies: ['Io fa la spesa.', 'Io faccio la spesa.', 'Io facio la spesa.'],
              right: 1,
              why: 'Fare is irregular: io faccio, tu fai. Fai belongs to tu, not io. La spesa is the shopping.',
            },
            {
              do: 'Read: “Loro scrivano una lettera.”',
              ask: 'What is the fix?',
              replies: ['Loro scrivono una lettera.', 'Loro scrive una lettera.', 'Loro scrivete una lettera.'],
              right: 0,
              why: 'Scrivere is an -ere verb, so loro takes -ono: scrivono. The -ano ending is for -are verbs.',
            },
          ],
          record: 'Write a sentence with each of the four slips you just fixed, then write it right.',
          after: 'Bravo! Marking mistakes is the best way to stop making them.',
        },
      },
      { say: 'Notice the clinic used the four-step check. If you can name the step that failed, you are much less likely to repeat the slip.' },
      {
        solve: {
          title: 'Counting -isc- forms',
          prompt: 'Nel presente di finire, quante delle sei forme hanno -isc-? (In the present of finire, how many of the six forms have -isc-?)',
          answer: 4,
          unit: 'forms',
          hints: ['Write all six: finisco, finisci, finisce, finiamo, finite, finiscono.', 'Count the ones with -isc-. Noi and voi do not have it.'],
          solution: 'Finisco, finisci, finisce, finiscono have -isc-: that is 4. Finiamo and finite do not.',
          after: 'Quattro. A good picture to remember: the -isc- forms make a boot shape on the table.',
        },
      },
      { speak: { text: 'Io non lavoro il sabato.', say: 'EE-oh nohn lah-VOH-roh eel SAH-bah-toh', means: 'I do not work on Saturdays.' } },
      { speak: { text: 'Noi finiamo alle cinque e poi mangiamo.', say: 'noy fee-NYAH-moh AHL-leh CHEEN-kweh eh POH-ee mahn-JAH-moh', means: 'We finish at five and then we eat.' } },
      { speak: { text: 'Mia sorella si sveglia alle sei.', say: 'MEE-ah soh-REHL-lah see ZVEH-lyah AHL-leh SEH-ee', means: 'My sister wakes up at six.' } },
      {
        check: {
          ask: 'Which sentence has no slip?',
          replies: ['Io mangii alle otto.', 'Tu ti sveglio alle sette.', 'Loro finiscono alle sei.'],
          right: 2,
          why: 'Finiscono is correct for loro. Mangii has two i’s (it is mangio), and ti sveglio mixes tu’s word with io’s verb.',
        },
      },
      { translate: { ask: 'Write in Italian: My sister wakes up at six.', accept: ['Mia sorella si sveglia alle sei.'], hint: 'si sveglia, no article before mia.' } },
      { translate: { ask: 'Write in Italian: They do not read the newspaper.', accept: ['Non leggono il giornale.', 'Loro non leggono il giornale.'], hint: 'leggere, loro form. Non goes before the verb.' } },
      {
        listen: {
          text: 'Lui finisce alle cinque e poi dorme.',
          ask: 'What does he do after five?',
          replies: ['He sleeps', 'He works', 'He eats dinner'],
          right: 0,
          why: 'Poi means “then.” Dorme is the he/she form of dormire: he sleeps.',
        },
      },
      {
        note: {
          prompt: 'Write the checks you will run on every verb you write this week, in your own words. Keep them short.',
          example: 'Who? Which family? Stem + ending? Any flag: h, -isc-, one i, irregular?',
        },
      },
      { pause: 'Domande? Any verb you still trip on? Ask me now, and we will work it out.' },
      { say: 'When you write, circle every verb. Any circled verb you cannot check, look up. A minute with a conjugation table beats ten blind guesses.' },
      { say: 'The ear helps too: you learn -ono and -iamo faster by hearing them than by reading them. Listen to Italian for ten minutes a day.' },
      { say: 'Next unit we leave the classroom: Italian at work, in the places where people use it to serve, write and fill in forms.' },
    ],
    recap: [
      'Run the four-step check: who, which family, stem + ending, any spelling flag.',
      'The five slips: -ano on an -ere verb, -isc- in noi and voi, no h in cerchi, a doubled i in mangi, fai for faccio.',
      'Reflexives take mi, ti, si, ci, vi, si before a normal verb: mi sveglio, ti svegli, si sveglia.',
      'Read your own sentences aloud. The ear often catches what the eye misses.',
    ],
    words: [
      { term: 'svegliarsi', means: 'to wake up', say: 'zveh-LYAHR-see' },
      { term: 'alzarsi', means: 'to get up', say: 'ahl-TSAHR-see' },
      { term: 'lavarsi', means: 'to wash (oneself)', say: 'lah-VAHR-see' },
      { term: 'vestirsi', means: 'to get dressed', say: 'veh-STEER-see' },
      { term: 'preferire', means: 'to prefer', say: 'preh-feh-REE-reh' },
      { term: 'cercare', means: 'to look for', say: 'chehr-KAH-reh' },
      { term: 'poi', means: 'then', say: 'POH-ee' },
      { term: 'il giornale', means: 'the newspaper', say: 'eel johr-NAH-leh' },
      { term: 'la spesa', means: 'the shopping, groceries', say: 'lah SPEH-zah' },
    ],
    homework: {
      deed: 'Write a ten-line morning routine in Italian and mark your own slips',
      how: '1. Write ten sentences about a normal morning, with at least three reflexive verbs, two -ere or -ire verbs and one time in each line. 2. Underline each verb and run the four-step check on it. 3. Fix slips in a different color and count them. 4. Read the corrected page aloud and record it as a voice memo.',
      link: 'https://www.wordreference.com/conj/ItVerbs.aspx',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'ital102-9',
    title: 'On the job: serving at an Italian bar',
    minutes: 13,
    goals: [
      'Serve a customer with the five moves, in formal Italian',
      'Handle a receipt, the bill and the change',
      'Answer an allergy question safely and write a short shift note',
    ],
    steps: [
      {
        say: 'Buongiorno! Until now you were the customer. Today you stand behind the counter, the way people who work in Italian cafés do all day.',
        board: {
          title: 'ITAL 102 · Lesson 9: On the job',
          lines: [
            'Serving at a bar',
            'The five moves',
            'Allergies and safety',
            'A shift note',
          ],
        },
      },
      {
        say: 'A morning rush is the same five moves, over and over. If you do them in this order, you are fast, polite and almost never wrong.',
        board: {
          title: 'Five moves of service',
          lines: [
            '1 Greet: Buongiorno! Desidera?',
            '2 Repeat: Un caffè e un cornetto, giusto?',
            '3 Price: Sono tre euro.',
            '4 Receipt and change: Ecco lo scontrino. Ecco il resto.',
            '5 Close: Grazie, buona giornata!',
          ],
        },
      },
      { say: 'You speak to strangers with Lei, the formal “you,” so your verbs are he/she forms. Desidera? and Che cosa prende? both mean “what would you like?”' },
      { phrase: { text: 'Buongiorno! Desidera?', say: 'bwohn-JOR-noh deh-ZEE-deh-rah', means: 'Good morning! What would you like?' } },
      { phrase: { text: 'Un cappuccino e un cornetto, giusto?', say: 'oon kahp-poot-CHEE-noh eh oon kor-NEHT-toh, JOO-stoh', means: 'A cappuccino and a pastry, right?' } },
      { say: 'Repeating the order with giusto?, “right?”, is more than polite. On a loud morning it is how a barista catches a wrong order before it is made.' },
      { say: 'Now money. In Italy a business gives the customer a receipt, uno scontrino. In many busy bars you pay at the cassa first, then show it at the counter.' },
      { phrase: { text: 'Ecco lo scontrino.', say: 'EHK-koh loh skohn-TREE-noh', means: 'Here is your receipt.' } },
      {
        check: {
          ask: 'You serve an older customer you do not know. Which question fits?',
          replies: ['Che cosa prende?', 'Che cosa prendi?', 'Che cosa prendo?'],
          right: 0,
          why: 'A stranger gets Lei, which takes the he/she form: prende. Prendi is for tu, a friend, and prendo is what you would say about yourself.',
        },
      },
      {
        say: 'Safety next, because it matters more than speed. Some customers cannot eat certain things, and a wrong answer can make them seriously ill.',
        board: {
          title: 'Allergies: what to say',
          lines: [
            'Contiene latte? · glutine? · uova? · arachidi?',
            'frutta a guscio = tree nuts (noci, mandorle)',
            'Sono allergico al latte. (a man) · allergica (a woman)',
            'Se non so: Non lo so, controllo. (I do not know, I check)',
            'Chiedo al titolare. (I ask the owner)',
          ],
        },
      },
      { say: 'In the EU, a food business must be able to tell customers about common allergens: milk, gluten, eggs, nuts. A customer who asks is not being fussy.' },
      { phrase: { text: 'Contiene latte?', say: 'kohn-TYEH-neh LAHT-teh', means: 'Does it contain milk?' } },
      {
        check: {
          ask: 'A customer says “Sono allergica al latte” and asks about a cornetto. You are not sure what is in it. What do you do?',
          replies: ['Say it has no milk, to be kind', 'Say you will check, and ask the owner or read the label', 'Offer the cappuccino instead'],
          right: 1,
          why: 'Never guess about an allergy. Say Non lo so, controllo, then check the label or ask the titolare. A cappuccino is milk.',
        },
      },
      {
        lab: {
          title: 'The morning rush',
          at: 1,
          intro: 'Come behind the espresso bar with Beppe. It is eight in the morning, the line is long and you have the apron on. Serve the customers well.',
          steps: [
            {
              do: 'A stranger steps up',
              ask: 'Which greeting fits a customer you do not know?',
              replies: ['Ciao, che vuoi?', 'Buongiorno! Desidera?', 'Che fai?'],
              right: 1,
              why: 'Buongiorno plus Desidera? is polite and standard for a stranger. The other two are casual or rude.',
            },
            { do: 'She orders: “Un cappuccino e un cornetto”', see: 'You repeat it back, “Un cappuccino e un cornetto, giusto?” She nods. Beppe is already steaming the milk.' },
            {
              do: 'She adds: “Sono allergica al latte”',
              ask: 'The cappuccino is made with milk. What is the safe move?',
              replies: ['Make the cappuccino anyway', 'Tell her the cappuccino has milk and offer a caffè', 'Say that the milk is only a little'],
              right: 1,
              why: 'Tell the truth at once: the cappuccino contains milk. A plain caffè has none. Never say “only a little” about an allergy.',
            },
            { do: 'Take the money', see: 'She pays at the till. You say, “Ecco lo scontrino. Grazie, buona giornata!” She smiles and says, “Altrettanto!” which means “the same to you.”' },
          ],
          record: 'Write your own five moves as a short script, in Italian, for one customer.',
          after: 'Bravo! That was a real service: greeting, check, price, receipt and a kind goodbye.',
        },
      },
      { say: 'After the rush, nobody remembers every detail, so good workers write things down. You will see how, in a minute, with a shift note.' },
      { say: 'Tone matters as much as grammar. Look up, smile and answer a customer’s buongiorno with your own. In a bar that is part of the job.' },
      { phrase: { text: 'Ecco il resto. Buona giornata!', say: 'EHK-koh eel REH-stoh. BWOH-nah johr-NAH-tah', means: 'Here is your change. Have a good day!' } },
      { speak: { text: 'Buongiorno! Che cosa prende?', say: 'bwohn-JOR-noh! keh KOH-zah PREHN-deh', means: 'Good morning! What are you having?' } },
      { speak: { text: 'Sono tre euro e cinquanta.', say: 'SOH-noh treh EH-oo-roh eh cheen-KWAHN-tah', means: 'It comes to three euros fifty.' } },
      { speak: { text: 'Grazie, buona giornata!', say: 'GRAH-tsyeh, BWOH-nah johr-NAH-tah', means: 'Thank you, have a good day!' } },
      {
        solve: {
          title: 'Change at the till',
          prompt: 'Un cliente ordina un caffè (1 euro), un cornetto (2 euro) e una spremuta (4 euro) e paga con dieci euro. Quanto è il resto?',
          answer: 3,
          unit: 'euros',
          hints: ['Add the order first: 1 + 2 + 4.', 'The order is 7 euros. Change = 10 minus 7.'],
          solution: 'Caffè 1 + cornetto 2 + spremuta 4 = 7 euro. Resto = 10 − 7 = 3 euro.',
          after: 'Tre euro. Count the change aloud as you hand it back, and the customer can follow you.',
        },
      },
      {
        say: 'A good worker leaves a note for the next shift. Notes are short, in the present tense, and each line says one thing, with a time if there is one.',
        board: {
          title: 'Nota di turno',
          lines: [
            'Apro alle sei e mezza.',
            'Preparo i caffè e i cornetti.',
            'Alle dieci arriva il latte.',
            'Manca lo zucchero.',
            'Pulisco il banco e chiudo alle quindici.',
          ],
        },
      },
      { say: 'Look at the verbs. Apro is -ire, preparo is -are, pulisco is -ire with -isc-, and chiudo is -ere. All of unit two is in this note.' },
      { translate: { ask: 'Write in Italian: Good morning! What would you like?', accept: ['Buongiorno! Desidera?', 'Buongiorno! Che cosa prende?', 'Buongiorno, che cosa prende?', 'Buongiorno, desidera?'], hint: 'A stranger: Lei. Desidera? is one way.' } },
      { translate: { ask: 'Write in Italian: We are out of sugar.', accept: ['Manca lo zucchero.', 'Lo zucchero è finito.', 'Non abbiamo più zucchero.'], hint: 'The verb mancare, he/she form. Uno zucchero takes lo.' } },
      {
        listen: {
          text: 'Contiene latte? Sono allergico.',
          ask: 'What does the customer need to know?',
          replies: ['The price of the drink', 'Whether the food has milk in it', 'What time the bar closes'],
          right: 1,
          why: 'Contiene latte? means “does it contain milk?” and sono allergico says he is allergic. Take it seriously and check.',
        },
      },
      {
        check: {
          ask: 'A note says “Manca il latte.” What does it tell the next shift?',
          replies: ['The milk is on the way', 'We are out of milk', 'The milk is in the fridge'],
          right: 1,
          why: 'Manca means “is missing, is lacking.” The note says there is no milk and someone must get some. Alle dieci arriva il latte is the one that says it comes.',
        },
      },
      {
        note: {
          prompt: 'Write a four-line shift note in Italian for a bar you imagine, with a time in each line.',
          example: 'Apro alle sette. Preparo i cornetti. Alle nove arriva il latte. Chiudo alle quindici.',
        },
      },
      { pause: 'Domande? Anything about the five moves, the allergy words or the shift note? Ask me now.' },
      { say: 'Next time: you leave the counter and write to a hotel in Italy, with a formal greeting, your dates and a clear request.' },
    ],
    recap: [
      'Serving is five moves: greet with Lei, repeat the order, say the price, give the receipt and change, close kindly.',
      'In the EU a food business must be able to give allergen information. With an allergy: never guess; say Non lo so, controllo and check.',
      'Lo scontrino is the receipt; il resto is the change. Count the change aloud.',
      'A shift note is short present-tense lines with a time where needed: apro alle sei e mezza, manca lo zucchero.',
    ],
    words: [
      { term: 'desidera?', means: 'what would you like? (formal)', say: 'deh-ZEE-deh-rah' },
      { term: 'giusto?', means: 'right? correct?', say: 'JOO-stoh' },
      { term: 'lo scontrino', means: 'the receipt', say: 'loh skohn-TREE-noh' },
      { term: 'la cassa', means: 'the till, the cash desk', say: 'lah KAHS-sah' },
      { term: 'contiene', means: 'it contains', say: 'kohn-TYEH-neh' },
      { term: 'allergico, allergica', means: 'allergic', say: 'ahl-LEHR-jee-koh, ahl-LEHR-jee-kah' },
      { term: 'controllo', means: 'I check', say: 'kohn-TROHL-loh' },
      { term: 'il titolare', means: 'the owner, manager', say: 'eel tee-toh-LAH-reh' },
      { term: 'manca', means: 'is missing, we are out of', say: 'MAHN-kah' },
      { term: 'buona giornata', means: 'have a good day', say: 'BWOH-nah johr-NAH-tah' },
    ],
    homework: {
      deed: 'Write a service script for a bar and role-play it aloud twice',
      how: '1. Write a one-page script in Italian with the five moves and at least eight phrases from today, plus one allergy question and answer. 2. Role-play it twice, once as customer and once as barista, alone aloud or with a friend. 3. Time it: a real service takes about a minute. 4. Write a four-line shift note and keep both pages.',
      link: 'https://www.wordreference.com/iten/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'ital102-10',
    title: 'On the job: a booking message to an Italian host',
    minutes: 13,
    goals: [
      'Write a formal booking message with a greeting, request and closing',
      'Read a host’s reply for times, days and rules',
      'Share personal details safely when booking',
    ],
    steps: [
      {
        say: 'Buongiorno! Today you write the message a hotel desk or a B&B host reads many times a day. A clear, polite one gets a fast, kind answer.',
        board: {
          title: 'ITAL 102 · Lesson 10: On the job',
          lines: [
            'A formal message',
            'Reading the host’s reply',
            'Dates, days and hours',
            'Sharing details safely',
          ],
        },
      },
      {
        say: 'Here is a short booking message from a guest. It is formal, because you are writing to a stranger, and every line does one job.',
        board: {
          title: 'Un messaggio di prenotazione',
          lines: [
            'Gentile Signora Rossi,',
            'vorrei prenotare una camera doppia per due notti.',
            'Siamo due persone. Arriviamo domenica alle diciotto.',
            'Grazie mille.',
            'Cordiali saluti, Sam Miller',
          ],
        },
      },
      { say: 'Gentile means “kind” and opens a formal message: Gentile Signora Rossi for a woman, Gentile Signor Rossi for a man. Cordiali saluti is “kind regards.”' },
      { phrase: { text: 'Gentile Signora Rossi,', say: 'jehn-TEE-leh seen-YOH-rah ROHS-see', means: 'Dear Mrs. Rossi,' } },
      { say: 'Prenotare means to book. Camera is room, doppia is double and singola is single. Notte is feminine, so two nights is due notti.' },
      { phrase: { text: 'Vorrei prenotare una camera doppia.', say: 'vohr-REH-ee preh-noh-TAH-reh OO-nah KAH-meh-rah DOHP-pyah', means: 'I would like to book a double room.' } },
      { phrase: { text: 'Siamo due persone.', say: 'SYAH-moh DOO-eh pehr-SOH-neh', means: 'There are two of us.' } },
      { say: 'Persone, “people,” is feminine even when the people are men. Siamo is “we are,” from essere, and it gives your group’s size.' },
      {
        say: 'For days, da venerdì a domenica means “from Friday to Sunday.” A day with no article means the next one coming, which is what you want when you book.',
        board: {
          title: 'Dates and days in a message',
          lines: [
            'da venerdì a domenica   from Friday to Sunday',
            'Arriviamo domenica alle diciotto.',
            'due notti · una notte   two nights · one night',
            'la colazione   breakfast · il check-in   check-in',
            'Siamo tre persone.   There are three of us.',
          ],
        },
      },
      {
        check: {
          ask: 'You write to a man, Mr. Bianchi, at a hotel. Which opening is right?',
          replies: ['Ciao Bianchi!', 'Gentile Signor Bianchi,', 'Ehi, Signore!'],
          right: 1,
          why: 'Gentile Signor Bianchi, is the standard formal opening. Signor loses its final e before a name. The others are far too casual.',
        },
      },
      {
        lab: {
          title: 'The host’s reply',
          at: 0,
          intro: 'Come to the demonstration table. The host, Signora Rossi, has answered, and her message is spread out here. Let us read it as a guest would.',
          steps: [
            { do: 'Read the first lines', see: '“Gentile Signor Miller, la camera è pronta dalle quindici. La colazione è dalle sette alle dieci. A domenica! Cordiali saluti, Giulia Rossi.” Pronta means ready.' },
            {
              do: 'Check-in time',
              ask: 'The room is ready “dalle quindici.” From what time, in everyday talk?',
              replies: ['From 3 p.m.', 'From 5 p.m.', 'From 1 p.m.'],
              right: 0,
              why: 'Quindici is 15, and 15 − 12 = 3. The room is ready from three in the afternoon.',
            },
            {
              do: 'Breakfast',
              ask: 'Your plan is to wake up at 10:30. Will you get breakfast?',
              replies: ['Yes, it goes until 11:30', 'No: it ends at ten', 'Yes, it starts at ten thirty'],
              right: 1,
              why: 'Dalle sette alle dieci is from seven to ten, so breakfast ends at ten, before you wake up. Plan around it.',
            },
            { do: 'Read the last line', see: '“A domenica!” means “see you Sunday!” Italians often end with a to say when: A presto, see you soon; a domani, see you tomorrow.' },
          ],
          record: 'Write a two-line reply in Italian: thank the host and say you will arrive on Sunday.',
          after: 'Ottimo! Reading for the times and days is the skill that saves a trip.',
        },
      },
      { say: 'The reply gave two numbers and a day. Real messages do that: find the numbers, change the 24-hour ones, and check them against your plan.' },
      {
        solve: {
          title: 'Nights and cost',
          prompt: 'Prenoti una camera doppia da venerdì a domenica a 80 euro a notte. Quante notti sono e quanto costano in tutto? Scrivi il totale in euro.',
          answer: 160,
          unit: 'euros',
          hints: ['Friday to Sunday: Friday night and Saturday night.', 'Two nights times 80 euros.'],
          solution: 'From Friday to Sunday you sleep two nights: Friday and Saturday. 2 × 80 = 160 euro.',
          after: 'Centosessanta euro. Always count nights, not days: you leave on the third day.',
        },
      },
      { speak: { text: 'Mi chiamo Sam e sono americano.', say: 'mee KYAH-moh SAHM eh SOH-noh ah-meh-ree-KAH-noh', means: 'My name is Sam and I am American.' } },
      { speak: { text: 'Vorrei una camera per due notti.', say: 'vohr-REH-ee OO-nah KAH-meh-rah pehr DOO-eh NOHT-tee', means: 'I would like a room for two nights.' } },
      { speak: { text: 'Arriviamo domenica alle diciotto.', say: 'ahr-ree-VYAH-moh doh-MEH-nee-kah AHL-leh dee-CHOHT-toh', means: 'We arrive on Sunday at six in the evening.' } },
      { say: 'Keep a message short. One request, the numbers, a thanks. A host who reads six lines answers faster than one who reads sixteen.' },
      { say: 'Repeat the key facts at the end, in your own words: the days, the time and the number of people. It catches slips before the trip.' },
      { phrase: { text: 'Cordiali saluti.', say: 'kor-DYAH-lee sah-LOO-tee', means: 'Kind regards.' } },
      {
        say: 'Now safety and privacy. Hosts in Italy must record the ID of every guest, so expect to show your passport at check-in. That is normal and required.',
        board: {
          title: 'Sharing details safely',
          lines: [
            'Use the booking site’s own message box when you can.',
            'Send your passport only if the host asks.',
            'Never post a photo of your ID in a public place.',
            'Check the name of the property and its address.',
            'Never pay outside the booking site if asked out of the blue.',
          ],
        },
      },
      {
        check: {
          ask: 'A message asks you to send a photo of your credit card by email to “secure” your room. What is the right response?',
          replies: ['Send it, to keep the room', 'Do not send it; contact the property through the booking site', 'Send half of the card number'],
          right: 1,
          why: 'Real hosts do not ask for a card photo by email. Check with the property through the booking site or its official number.',
        },
      },
      { say: 'A dictionary like WordReference helps one word at a time. A translator can draft, but you check every line, as lesson twelve shows.' },
      { translate: { ask: 'Write in Italian: Dear Mrs. Rossi,', accept: ['Gentile Signora Rossi,', 'Gentile Signora Rossi'], hint: 'Gentile + Signora + the name.' } },
      { translate: { ask: 'Write in Italian: We arrive on Sunday at six in the evening.', accept: ['Arriviamo domenica alle diciotto.', 'Arriviamo domenica alle sei di sera.', 'Domenica arriviamo alle diciotto.', 'Domenica arriviamo alle sei di sera.', 'Arriviamo domenica alle 18.'], hint: 'arrivare, noi form. Six in the evening can also be diciotto.' } },
      {
        listen: {
          text: 'La colazione è dalle sette alle dieci.',
          ask: 'When is breakfast?',
          replies: ['From 7 to 9', 'From 7 to 10', 'From 8 to 10'],
          right: 1,
          why: 'Dalle sette alle dieci is from seven to ten.',
        },
      },
      {
        explain: {
          ask: 'Explain in your own words how to open and close a formal message in Italian, and why you use Lei.',
          look: ['gentile', 'cordiali', 'saluti', 'lei'],
          model: 'Open with Gentile Signora or Signor plus the surname and close with Cordiali saluti and your name. Lei is the formal you, used with strangers, and takes the he/she verb form.',
        },
      },
      { pause: 'Domande? Anything about the greeting, the dates or staying safe when you book? Ask me now.' },
      { say: 'Next time: a form, with your name, your date of birth and the days you can come, and how to read it back aloud.' },
    ],
    recap: [
      'A formal message: Gentile Signora or Signor + surname, the request with vorrei, who and when, Grazie mille, Cordiali saluti.',
      'Da venerdì a domenica is two nights. Read a reply for the numbers, convert the 24-hour ones and check them against your plan.',
      'Hosts in Italy record guests’ ID, so showing your passport at check-in is normal. Never send card details or ID photos on a request out of the blue.',
      'Use Lei, the he/she form, with strangers. Siamo plus a number gives the size of your group.',
    ],
    words: [
      { term: 'gentile', means: 'kind, dear (opens a formal message)', say: 'jehn-TEE-leh' },
      { term: 'cordiali saluti', means: 'kind regards', say: 'kor-DYAH-lee sah-LOO-tee' },
      { term: 'prenotare', means: 'to book', say: 'preh-noh-TAH-reh' },
      { term: 'la camera', means: 'the room', say: 'lah KAH-meh-rah' },
      { term: 'doppia, singola', means: 'double, single', say: 'DOHP-pyah, SEEN-goh-lah' },
      { term: 'la notte', means: 'the night', say: 'lah NOHT-teh' },
      { term: 'siamo', means: 'we are', say: 'SYAH-moh' },
      { term: 'le persone', means: 'the people', say: 'leh pehr-SOH-neh' },
      { term: 'pronto, pronta', means: 'ready', say: 'PROHN-toh, PROHN-tah' },
      { term: 'a domenica', means: 'see you Sunday', say: 'ah doh-MEH-nee-kah' },
    ],
    homework: {
      deed: 'Write a formal booking message in Italian and check it line by line',
      how: '1. Pick an imaginary trip: two nights, two people, a day and an arrival time. 2. Write a message with a greeting, a request, who and when, a thanks and a closing. 3. Check each verb ending and each time against the lessons. 4. Read it aloud, then show it to a friend or tutor. Do not send it to a real property unless you really mean to book.',
      link: 'https://www.wordreference.com/iten/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'ital102-11',
    title: 'On the job: filling in a form and spelling your name',
    minutes: 13,
    goals: [
      'Read and fill in the basic fields of an Italian sign-up form',
      'Write dates, days and hours the Italian way',
      'Spell a name aloud with the Italian city alphabet',
    ],
    steps: [
      {
        say: 'Buongiorno! A form is the most ordinary document in the world. Every language school, gym or office in Italy hands you one, and now you can read it.',
        board: {
          title: 'ITAL 102 · Lesson 11: On the job',
          lines: [
            'Reading a form: la scheda',
            'Dates, days and hours',
            'Spelling your name aloud',
            'Privacy: read before you sign',
          ],
        },
      },
      {
        say: 'This is a sign-up form for an Italian course, the kind a school office keeps. Read the fields: most are close to English, and the rest you know.',
        board: {
          title: 'Scheda di iscrizione',
          lines: [
            'Cognome: ____   Nome: ____',
            'Data di nascita: ../../....   (gg/mm/aaaa)',
            'Indirizzo: ____   Telefono: ____   E-mail: ____',
            'Professione: ____   Lingua madre: ____',
            'Giorni preferiti: ____   Orario: mattina / pomeriggio / sera',
          ],
        },
      },
      { say: 'Cognome is your surname, and nome is your given name. Italian forms often put the surname first, so read twice before you write.' },
      { phrase: { text: 'Il mio cognome è Rossi.', say: 'eel MEE-oh kohn-YOH-meh EH ROHS-see', means: 'My surname is Rossi.' } },
      { say: 'Dates go day, month, year. So 05/11/2004 is the fifth of November, not May. Gg, mm, aaaa mean giorno, mese, anno: day, month, year.' },
      {
        check: {
          ask: 'An Italian form shows Data di nascita: 05/11/2004. What is it?',
          replies: ['May 11, 2004', 'November 5, 2004', 'May 11, 2005'],
          right: 1,
          why: 'Italian dates start with the day, so 05/11/2004 is 5 November 2004. The U.S. order puts the month first and confuses many visitors.',
        },
      },
      {
        say: 'Now days and hours, as you would write them for a class. Use the words you know, and put the time of day last.',
        board: {
          title: 'Days, hours and jobs',
          lines: [
            'Preferisco la sera.   I prefer the evening.',
            'dal lunedì al giovedì   Monday to Thursday',
            'dalle diciotto alle venti   from six to eight p.m.',
            'Sono studente / studentessa.   I am a student.',
            'Lavoro il sabato.   I work on Saturdays.',
          ],
        },
      },
      { say: 'Professione is your work or study. A student writes studente or studentessa. Between jobs, you can write the field you work or study in.' },
      { phrase: { text: 'Preferisco la sera.', say: 'preh-feh-REE-skoh lah SEH-rah', means: 'I prefer the evening.' } },
      { phrase: { text: 'Dal lunedì al giovedì.', say: 'dahl loo-neh-DEE ahl joh-veh-DEE', means: 'From Monday to Thursday.' } },
      {
        say: 'Spelling is the hardest part on the phone. Italians spell with the names of cities: R come Roma, O come Otranto. Come means “like,” “as in.”',
        board: {
          title: 'Spelling with cities',
          lines: [
            'A Ancona · B Bologna · C Como · D Domodossola',
            'E Empoli · F Firenze · G Genova · I Imola',
            'L Livorno · M Milano · N Napoli · O Otranto',
            'P Padova · R Roma · S Savona · T Torino · V Venezia',
            'Rossi: R Roma, O Otranto, S Savona, S Savona, I Imola',
          ],
        },
      },
      { phrase: { text: 'R come Roma, O come Otranto.', say: 'EHR-reh KOH-meh ROH-mah, OH KOH-meh oh-TRAHN-toh', means: 'R as in Roma, O as in Otranto.' } },
      { say: 'When a letter doubles, say the city twice: Rossi has two S, so S come Savona, S come Savona. And ask “Come si scrive?” to hear how a word is spelled.' },
      {
        lab: {
          title: 'The enrollment desk',
          at: 0,
          intro: 'Come to the demonstration table. I am the clerk at a language school, and you are signing up for a course. Let us do the form together.',
          steps: [
            {
              do: 'Read the first line',
              ask: 'The form says Cognome and Nome. Which goes where for a man named Sam Miller?',
              replies: ['Cognome: Sam, Nome: Miller', 'Cognome: Miller, Nome: Sam', 'Cognome: Sam Miller'],
              right: 1,
              why: 'Cognome is the surname, Miller, and nome is the given name, Sam.',
            },
            {
              do: 'The clerk asks you to spell the surname “Rossi”',
              ask: 'Which spelling is right?',
              replies: ['R come Roma, O come Otranto, S come Savona, I come Imola', 'R come Roma, O come Otranto, S come Savona, S come Savona, I come Imola', 'R come Roma, O come Otranto, S come Savona, S come Savona'],
              right: 1,
              why: 'Rossi has five letters, R-O-S-S-I, so you say five cities with Savona twice.',
            },
            { do: 'Choose your days', see: 'You write “dal lunedì al giovedì, dalle diciotto alle venti.” The clerk checks her calendar and says, “Perfetto. Il giovedì la classe finisce alle venti.”' },
            {
              do: 'Read the box at the bottom',
              ask: 'A long paragraph headed “Consenso al trattamento dei dati personali” has a box to tick. What do you do?',
              replies: ['Tick it without reading', 'Read it, or ask what it means, before you tick', 'Leave the form and walk out'],
              right: 1,
              why: 'It asks your permission to handle your personal data. Read it or ask first. Never sign what you do not understand.',
            },
          ],
          record: 'Write your own enrollment details in Italian: surname, name, day and time, profession, and spell your surname with cities.',
          after: 'Ottimo! A form like this takes five minutes once you know the words.',
        },
      },
      {
        solve: {
          title: 'Reading a date',
          prompt: 'Su un modulo italiano leggi “Data: 05/11/2024”. Qual è il numero del mese? (Which month number is it?)',
          answer: 11,
          hints: ['Italian forms put the day first.', 'The order is gg / mm / aaaa: the middle number is the month.'],
          solution: 'Italian order is day / month / year. 05 is the day, 11 is the month (November), 2024 is the year.',
          after: 'Undici, novembre. Always check which country’s order a form uses.',
        },
      },
      {
        solve: {
          title: 'Counting class days',
          prompt: 'Il corso è dal lunedì al giovedì, compresi tutti e due i giorni. Quanti giorni a settimana è? (Counting both Monday and Thursday.)',
          answer: 4,
          unit: 'days',
          hints: ['List them: lunedì, martedì, mercoledì, giovedì.', 'Count the list.'],
          solution: 'Monday, Tuesday, Wednesday, Thursday: four days.',
          after: 'Quattro giorni. Dal … al … includes both the first and the last day.',
        },
      },
      { say: 'Italian forms often come as a PDF to print or a web page. Either way, fill in capitals for names and numbers so the clerk can read them.' },
      { say: 'Say a phone number slowly, digit by digit or in pairs, and let the clerk read it back. You know your numbers from ITAL 101, so use them.' },
      { speak: { text: 'Mi chiamo Sam. Ho vent’anni.', say: 'mee KYAH-moh SAHM. oh vehn-TAHN-nee', means: 'My name is Sam. I am twenty.' } },
      { speak: { text: 'Sono studente e lavoro il sabato.', say: 'SOH-noh stoo-DEHN-teh eh lah-VOH-roh eel SAH-bah-toh', means: 'I am a student and I work on Saturdays.' } },
      { speak: { text: 'S come Savona, A come Ancona, M come Milano.', say: 'EHS-seh KOH-meh sah-VOH-nah, AH KOH-meh ahn-KOH-nah, EHM-meh KOH-meh mee-LAH-noh', means: 'S as in Savona, A as in Ancona, M as in Milano.' } },
      {
        say: 'On privacy: give a school only what the form needs. A name, phone and email are normal. A document number or bank details are not for a sign-up sheet.',
        board: {
          title: 'Forms: read before you sign',
          lines: [
            'Il consenso: your permission to handle your data',
            'La firma: your signature, at the bottom',
            'Read it or ask before you tick or sign.',
            'Give only what the form needs.',
            'Keep a copy, una copia, when you can.',
          ],
        },
      },
      {
        check: {
          ask: 'The clerk asks, “Come si scrive il cognome?” What is she asking?',
          replies: ['Where do you live?', 'How do you spell your surname?', 'What time is it?'],
          right: 1,
          why: 'Come si scrive? means “how is it written?” You answer by spelling it, letter by letter, with cities.',
        },
      },
      { translate: { ask: 'Write in Italian: My surname is Bianchi.', accept: ['Il mio cognome è Bianchi.', 'Il mio cognome e Bianchi.'], hint: 'Cognome is masculine: il mio cognome.' } },
      { translate: { ask: 'Write in Italian: I am a student and I work on Saturdays.', accept: ['Sono studente e lavoro il sabato.', 'Sono studentessa e lavoro il sabato.', 'Sono uno studente e lavoro il sabato.', 'Sono una studentessa e lavoro il sabato.'], hint: 'Essere for what you are, lavorare for what you do.' } },
      {
        listen: {
          text: 'Come si scrive il cognome?',
          ask: 'What did the clerk ask?',
          replies: ['What is your phone number?', 'How do you spell the surname?', 'Where do you live?'],
          right: 1,
          why: 'Come si scrive il cognome? means “how is the surname written?”',
        },
      },
      {
        note: {
          prompt: 'Write your own spelling line: your first name spelled with Italian cities, then say it aloud.',
          example: 'S come Savona, A come Ancona, M come Milano.',
        },
      },
      { pause: 'Domande? Anything about the form, the date order or the spelling? Ask me now.' },
      { say: 'Next time: the editor’s job. You take a rough text and fix it, checking gender, endings and times.' },
    ],
    recap: [
      'Cognome is your surname and nome your given name. Dates run day / month / year: 05/11/2004 is 5 November.',
      'Say days and hours the way you know: dal lunedì al giovedì, dalle diciotto alle venti, preferisco la sera.',
      'To spell a name, say a city for each letter: R come Roma, O come Otranto. Double letters get the city twice.',
      'Read the consent box before you tick it, give only the details a form needs, and keep a copy.',
    ],
    words: [
      { term: 'il cognome', means: 'the surname', say: 'eel kohn-YOH-meh' },
      { term: 'il nome', means: 'the given name', say: 'eel NOH-meh' },
      { term: 'la data di nascita', means: 'the date of birth', say: 'lah DAH-tah dee NAH-shee-tah' },
      { term: 'l’indirizzo', means: 'the address', say: 'leen-dee-REET-tsoh' },
      { term: 'studente, studentessa', means: 'student (m., f.)', say: 'stoo-DEHN-teh, stoo-dehn-TEHS-sah' },
      { term: 'come si scrive?', means: 'how do you spell it?', say: 'KOH-meh see SKREE-veh' },
      { term: 'la firma', means: 'the signature', say: 'lah FEER-mah' },
      { term: 'il consenso', means: 'consent, permission', say: 'eel kohn-SEHN-soh' },
      { term: 'preferisco', means: 'I prefer', say: 'preh-feh-REE-skoh' },
    ],
    homework: {
      deed: 'Fill in a practice sign-up form in Italian and record your spelling',
      how: '1. Copy the fields from the board onto a page: cognome, nome, data di nascita, professione, giorni preferiti, orario. 2. Fill them in with your own name and days, but invent the address and phone number. 3. Spell your surname with Italian cities and record it as a voice memo. 4. Check the date order and read the consent line aloud once.',
      link: 'https://www.wordreference.com/iten/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'ital102-12',
    title: 'On the job: checking a machine translation',
    minutes: 13,
    goals: [
      'Edit a rough Italian draft with a five-pass check',
      'Use a dictionary and a translator as tools, not as the final word',
      'Know when a text needs a certified translator',
    ],
    steps: [
      {
        say: 'Buongiorno! Today you are the editor. A bar owner has a notice translated by a free tool, and asks you whether it is right. This is a real job.',
        board: {
          title: 'ITAL 102 · Lesson 12: On the job',
          lines: [
            'The editor’s five passes',
            'Tools of the trade',
            'When to call a professional',
            'Reporting what you changed',
          ],
        },
      },
      {
        say: 'Free translators do well on simple sentences, yet still miss gender, formality and small words. So the editor always checks the same few things.',
        board: {
          title: 'The editor’s five passes',
          lines: [
            '1 Who? Person and verb ending',
            '2 Gender: article, mio / mia, endings',
            '3 Time and days: alle, dalle, 24-hour',
            '4 Register: Lei or tu',
            '5 Read it aloud, then back into English',
          ],
        },
      },
      { say: 'Here is the English the owner wants: “My sister works at the bar. She opens at seven and closes at two thirty. Breakfast is from seven to ten.”' },
      {
        say: 'And here is the rough Italian draft. It has five errors, and you already know every rule that finds them. Do not fix them yet. Just read.',
        board: {
          title: 'The draft: la bozza',
          lines: [
            'Il mia sorella lavora al bar.',
            'Lei apre alle le sette e chiudo alle due e mezzo.',
            'La colazione è dal sette alle dieci.',
            '(Five errors. Find them with the five passes.)',
          ],
        },
      },
      { phrase: { text: 'Mia sorella lavora al bar.', say: 'MEE-ah soh-REHL-lah lah-VOH-rah ahl BAHR', means: 'My sister works at the bar.' } },
      {
        check: {
          ask: 'The draft says “Il mia sorella.” Which pass finds this slip, and what is the fix?',
          replies: ['Gender and article: Mia sorella', 'Time: Alle sorella', 'Register: Lei sorella'],
          right: 0,
          why: 'A single relative takes no article, and il is masculine while sorella is feminine. The fix is Mia sorella. That is pass two.',
        },
      },
      { say: 'Next: “chiudo” says I close, but the sentence is about her. Pass one, who? The fix is chiude. And “alle le sette” has le twice: alle already holds it.' },
      { phrase: { text: 'Lei apre alle sette e chiude alle due e mezza.', say: 'LEH-ee AH-preh AHL-leh SEHT-teh eh KYOO-deh AHL-leh DOO-eh eh MEHD-dzah', means: 'She opens at seven and closes at two thirty.' } },
      { say: '“Due e mezzo” is heard, but the standard form is e mezza, agreeing with ora. Last, “dal sette” becomes dalle sette: the hour needs le.' },
      {
        say: 'Now the tools. An editor uses a few good ones and knows what each is for. None of them is the final word. You are.',
        board: {
          title: 'Tools of the trade',
          lines: [
            'WordReference: dictionary, conjugations, forum',
            'Reverso Context: real sentences in context',
            'Treccani vocabolario: an Italian dictionary of Italian',
            'A free translator: a draft, never the last word',
            'Your own ear: read it aloud',
          ],
        },
      },
      {
        lab: {
          title: 'Editing the draft',
          at: 0,
          intro: 'Come to the demonstration table. The draft is laid out, with a red pencil beside it. Fix each error, one at a time, and say which pass found it.',
          steps: [
            {
              do: 'Fix “Il mia sorella lavora al bar”',
              ask: 'Which version is right?',
              replies: ['La mia sorella lavora al bar.', 'Mia sorella lavora al bar.', 'Il mio sorella lavora al bar.'],
              right: 1,
              why: 'One singular relative, no article: Mia sorella lavora al bar. This was pass two, gender and article.',
            },
            {
              do: 'Fix “e chiudo alle due”',
              ask: 'The sentence is about her. What is the verb?',
              replies: ['chiudo', 'chiude', 'chiudono'],
              right: 1,
              why: 'Lei, she, takes the he/she form: chiude. Chiudo is io. This was pass one, who is acting.',
            },
            {
              do: 'Fix “due e mezzo”',
              ask: 'Which is the standard form for two thirty?',
              replies: ['le due e mezzo', 'le due e mezza', 'le due mezza'],
              right: 1,
              why: 'Mezza agrees with ora, a feminine word, so e mezza is the standard form. You may hear e mezzo in speech, but an editor uses mezza. Pass three, time.',
            },
            {
              do: 'Fix “dal sette alle dieci”',
              ask: 'How do you say “from seven to ten”?',
              replies: ['dal sette alle dieci', 'dalle sette alle dieci', 'dalle sette a dieci'],
              right: 1,
              why: 'Both hours use le: dalle sette alle dieci. A second pass-three catch.',
            },
          ],
          record: 'Write the corrected three lines in full, and next to each one the pass that found its error.',
          after: 'Bravo! Five errors found with five simple passes. That is what an editor earns a living by.',
        },
      },
      {
        solve: {
          title: 'The 24-hour time',
          prompt: 'La bozza dice “chiudiamo alle quattordici e trenta”. Che ora è, da uno a dodici, nel linguaggio di tutti i giorni? (Which hour, 1 to 12?)',
          answer: 2,
          hints: ['Subtract 12 from the hour.', '14 minus 12.'],
          solution: 'Quattordici is 14, and 14 − 12 = 2. So it is due e mezza, two thirty in the afternoon.',
          after: 'Due. And trenta minutes is e mezza.',
        },
      },
      {
        say: 'Some texts must not be left to you or a machine. A contract, a medical paper or an official record needs a certified translator, a traduttore giurato.',
        board: {
          title: 'When to call a professional',
          lines: [
            'Contracts, court and legal papers',
            'Medical and health records',
            'Official documents: birth, marriage, diplomas',
            'These need a certified (sworn) translator.',
            'Never paste private data into a free tool.',
          ],
        },
      },
      {
        check: {
          ask: 'A friend asks you to “just check” the machine translation of a lease. What is the right answer?',
          replies: ['Fix it yourself and say it is certified', 'Say a lease needs a professional translator', 'Say all machine translations are perfect'],
          right: 1,
          why: 'A lease is a legal document. Say so plainly, and send your friend to a certified translator. You can still help with simple questions.',
        },
      },
      { say: 'Reading aloud is the cheapest check there is. Your ear catches a wrong ending, a missing le or a stumble in the rhythm that your eye slid past.' },
      { speak: { text: 'Controllo il testo ad alta voce.', say: 'kohn-TROHL-loh eel TEH-stoh ahd AHL-tah VOH-cheh', means: 'I check the text aloud.' } },
      { speak: { text: 'Mia sorella apre alle sette.', say: 'MEE-ah soh-REHL-lah AH-preh AHL-leh SEHT-teh', means: 'My sister opens at seven.' } },
      { speak: { text: 'Lei chiude alle due e mezza.', say: 'LEH-ee KYOO-deh AHL-leh DOO-eh eh MEHD-dzah', means: 'She closes at two thirty.' } },
      { phrase: { text: 'Dalle sette alle dieci.', say: 'DAHL-leh SEHT-teh AHL-leh DYEH-chee', means: 'From seven to ten.' } },
      { phrase: { text: 'Correggo la bozza.', say: 'kohr-REHD-goh lah BOHT-tsah', means: 'I correct the draft.' } },
      { say: 'Finally, report what you did. A good editor tells the owner what was changed and why in a few lines, so the owner can trust the page.' },
      { say: 'The last pass, translating it back into English, checks meaning. If the English that comes back sounds odd, the Italian probably is too.' },
      { translate: { ask: 'Write in Italian: My brother works here.', accept: ['Mio fratello lavora qui.'], hint: 'No article before mio fratello.' } },
      { translate: { ask: 'Write in Italian: She closes at two thirty.', accept: ['Chiude alle due e mezza.', 'Lei chiude alle due e mezza.', 'Chiude alle due e trenta.', 'Lei chiude alle due e trenta.', 'Chiude alle quattordici e trenta.'], hint: 'chiudere, he/she form. Mezza, not mezzo.' } },
      {
        listen: {
          text: 'Mia sorella apre alle sette e chiude alle due e mezza.',
          ask: 'When does she close?',
          replies: ['At 2:15', 'At 7:30', 'At 2:30'],
          right: 2,
          why: 'Alle due e mezza is two thirty. She opens at seven (alle sette).',
        },
      },
      {
        note: {
          prompt: 'Write a three-line note to the owner in English: what you changed, which passes found it, and what you could not check.',
          example: 'I fixed five slips: article, verb ending, “alle le,” mezza and dalle. I did not check the legal notice.',
        },
      },
      { pause: 'Domande? Anything about the passes, the tools or when to call a professional? Ask me now.' },
      { say: 'Next unit, a project of your own: a two-minute Italian introduction, written, recorded and sent to a real person.' },
    ],
    recap: [
      'Edit in five passes: who, gender and article, time and days, register, then read it aloud and back into English.',
      'Tools: WordReference, Reverso Context, Treccani and a free translator for a first draft. You make the final decision.',
      'Contracts, medical and official documents need a certified translator. Do not paste private data into a free tool.',
      'Report your changes in a few lines: what you fixed, which pass found it, and what you did not check.',
    ],
    words: [
      { term: 'la bozza', means: 'the draft', say: 'lah BOHT-tsah' },
      { term: 'il testo', means: 'the text', say: 'eel TEH-stoh' },
      { term: 'la traduzione', means: 'the translation', say: 'lah trah-doo-TSYOH-neh' },
      { term: 'correggere', means: 'to correct', say: 'kohr-REHD-jeh-reh' },
      { term: 'controllare', means: 'to check', say: 'kohn-trohl-LAH-reh' },
      { term: 'l’errore', means: 'the error', say: 'ehr-ROH-reh' },
      { term: 'il dizionario', means: 'the dictionary', say: 'eel dee-tsyoh-NAH-ryoh' },
      { term: 'ad alta voce', means: 'aloud', say: 'ahd AHL-tah VOH-cheh' },
      { term: 'traduttore giurato', means: 'sworn translator', say: 'trah-doot-TOH-reh joo-RAH-toh' },
    ],
    homework: {
      deed: 'Translate a short text with a free tool, then edit it with five passes',
      how: '1. Write five short English sentences about yourself: family, day, a time. No ID numbers, no address. 2. Put them through a free translator. 3. Run the five passes on the Italian and mark every change. 4. Write a three-line note listing the changes. 5. Read the final version aloud once.',
      link: 'https://www.wordreference.com/iten/',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'ital102-13',
    title: 'Project: plan your two-minute Italian introduction',
    minutes: 12,
    goals: [
      'Choose a listener and a goal for your project',
      'Outline a two-minute introduction in five parts',
      'Plan the time, the words and what is safe to share',
    ],
    steps: [
      {
        say: 'Buongiorno! This is the start of your project. Over four lessons you will make one real thing and keep it. Today, the plan.',
        board: {
          title: 'ITAL 102 · Lesson 13: Project',
          lines: [
            'The project',
            'The listener',
            'The outline',
            'Safe to share',
          ],
        },
      },
      {
        say: 'You will write and record a two-minute introduction to yourself, in Italian, and send it to a real person. I call it Una giornata con me.',
        board: {
          title: 'Una giornata con me',
          lines: [
            'Write: about 130 to 160 words',
            'Say: record about two minutes',
            'Include: family, your day with times, a bar order',
            'Send it to a real person',
            'Keep: the page, the recording, your corrections',
          ],
        },
      },
      { say: 'Why this project? It uses the whole class: avere and mio for family, the clock for your day, verbs for what you do, and the bar for a scene.' },
      { say: 'Start with the listener, because a real person changes how you write. Choose one: a language partner, a tutor, a library group or a friend who learns.' },
      { say: 'Apps like Tandem and HelloTalk match learners with speakers of the language they want. Read each app’s rules and stay in its own chat at first.' },
      {
        say: 'Now the outline. Five parts, each one or two sentences. If you can say each part aloud today, the recording will be easy.',
        board: {
          title: 'The outline: five parts',
          lines: [
            'Saluto and io: Ciao! Mi chiamo … Ho … anni.',
            'La famiglia: Ho … Mia madre si chiama …',
            'La mia giornata: three times, three verbs',
            'Al bar: one real order in your own voice',
            'Chiusura: Grazie e a presto!',
          ],
        },
      },
      { phrase: { text: 'Ciao! Mi chiamo Sam.', say: 'CHAH-oh! mee KYAH-moh SAHM', means: 'Hello! My name is Sam.' } },
      { phrase: { text: 'Ecco la mia famiglia.', say: 'EHK-koh lah MEE-ah fah-MEE-lyah', means: 'Here is my family.' } },
      { say: 'Next, what is safe to share. You will send this to someone you may never meet, and a recording is hard to take back once it is sent.' },
      {
        say: 'Share what a new friend would learn first, and nothing a stranger could use. When in doubt, leave it out.',
        board: {
          title: 'Safe to share',
          lines: [
            'Yes: your first name, your age if you like',
            'Yes: your family, your day, your coffee',
            'No: your home address and phone number',
            'No: your school or workplace by name',
            'Use the app’s own chat, not your email, at first.',
          ],
        },
      },
      {
        check: {
          ask: 'Which sentence is safe to put in a recording for a new online partner?',
          replies: ['Abito in Via Roma 12, e il mio telefono è…', 'Mi chiamo Sam e ho vent’anni.', 'Lavoro all’ufficio postale di Boston.'],
          right: 1,
          why: 'A first name and an age are fine. An address, a phone number and a named workplace tell a stranger where to find you.',
        },
      },
      { say: 'Now the clock. Two minutes is 120 seconds, and a beginner speaks slowly. Plan on about 70 words a minute, so about 140 words in all.' },
      { say: 'Plan four sittings, one for each lesson: plan, write, check and record, then finish and send. Put them in your calendar now, with a time and a place.' },
      { say: 'Decide what “done” means: a page of Italian, a recording under two and a half minutes, and a message sent to a real person. Nothing more.' },
      {
        lab: {
          title: 'The planning table',
          at: 0,
          intro: 'Come to the demonstration table. I have cards laid out for your plan: listeners, outline parts and a stopwatch. Let us sort them.',
          steps: [
            {
              do: 'Pick your listener',
              ask: 'You are new and a bit shy. Which first listener is safest?',
              replies: ['A stranger in a public chat room', 'A tutor, a teacher or a friend who learns', 'Anyone who replies first'],
              right: 1,
              why: 'Start with someone you can trust, or a learner’s app with its own rules. A public chat room with strangers is the least safe.',
            },
            {
              do: 'Sort a sentence',
              ask: 'Which sentence belongs in “La mia giornata”?',
              replies: ['Mi sveglio alle sette e faccio colazione.', 'Ho una sorella.', 'Ciao! Mi chiamo Sam.'],
              right: 0,
              why: 'It has a time (alle sette) and verbs of your day. The other two belong to the family and the greeting.',
            },
            { do: 'Read the first three parts with the stopwatch', see: 'The stopwatch shows 55 seconds. That leaves about a minute for your day, the bar and the goodbye.' },
            {
              do: 'Find the missing part',
              ask: 'Your outline has a greeting, a family and a day, but no bar scene. What do you add?',
              replies: ['A second greeting', 'Your phone number', 'One real order: Vorrei un caffè, per favore.'],
              right: 2,
              why: 'The bar scene is the part everyone remembers. One simple, real order is enough.',
            },
          ],
          record: 'Write your five-part outline in English or Italian, one line each.',
          after: 'Bravo! A plan on one page is half of the project already done.',
        },
      },
      {
        solve: {
          title: 'The time budget',
          prompt: 'Hai 120 secondi. Saluto: 10, io: 20, famiglia: 30, giornata: 40, bar: 15. Quanti secondi restano per la chiusura?',
          answer: 5,
          unit: 'seconds',
          hints: ['Add the five parts first: 10 + 20 + 30 + 40 + 15.', 'They total 115. Take that from 120.'],
          solution: '10 + 20 + 30 + 40 + 15 = 115 seconds. 120 − 115 = 5 seconds for the closing: Grazie e a presto!',
          after: 'Cinque secondi. Just enough for a goodbye.',
        },
      },
      {
        solve: {
          title: 'How many words?',
          prompt: 'Se parli a circa 70 parole al minuto, quante parole stanno in due minuti?',
          answer: 140,
          unit: 'words',
          hints: ['Two minutes is two times one minute.', '2 × 70'],
          solution: '70 words a minute × 2 minutes = 140 words. That is your target length.',
          after: 'Centoquaranta. Write about 130 to 160 and you will land near two minutes.',
        },
      },
      { phrase: { text: 'Alle sette faccio colazione.', say: 'AHL-leh SEHT-teh FAHT-choh koh-lah-TSYOH-neh', means: 'At seven I have breakfast.' } },
      { phrase: { text: 'Di solito vado al bar.', say: 'dee SOH-lee-toh VAH-doh ahl BAHR', means: 'I usually go to the bar.' } },
      { speak: { text: 'Ciao! Mi chiamo Sam e ho vent’anni.', say: 'CHAH-oh! mee KYAH-moh SAHM eh oh vehn-TAHN-nee', means: 'Hello! My name is Sam and I am twenty.' } },
      { speak: { text: 'Ecco la mia giornata.', say: 'EHK-koh lah MEE-ah johr-NAH-tah', means: 'Here is my day.' } },
      { speak: { text: 'Grazie e a presto!', say: 'GRAH-tsyeh eh ah PREH-stoh', means: 'Thank you and see you soon!' } },
      {
        check: {
          ask: 'Your five parts take 140 seconds, but you want two minutes. What is the best fix?',
          replies: ['Speak much faster', 'Cut the weakest sentence in a long part', 'Drop the greeting and the goodbye'],
          right: 1,
          why: 'Cut a sentence you cannot say well. Speaking faster ruins clarity, and the greeting and goodbye are short and polite.',
        },
      },
      { translate: { ask: 'Write in Italian: Hello! My name is Sam. I am twenty.', accept: ['Ciao! Mi chiamo Sam. Ho venti anni.', 'Ciao! Mi chiamo Sam. Ho vent’anni.', 'Ciao, mi chiamo Sam. Ho venti anni.', 'Ciao, mi chiamo Sam. Ho vent’anni.', 'Buongiorno! Mi chiamo Sam. Ho venti anni.', 'Buongiorno! Mi chiamo Sam. Ho vent’anni.', 'ciao mi chiamo sam ho vent anni'], hint: 'mi chiamo, and ho + number + anni.' } },
      { translate: { ask: 'Write in Italian: I have two brothers and a sister.', accept: ['Ho due fratelli e una sorella.'], hint: 'ho + due fratelli e + una sorella.' } },
      {
        listen: {
          text: 'Ciao! Mi chiamo Anna e ho ventidue anni.',
          ask: 'How old is Anna?',
          replies: ['Twelve', 'Twenty-two', 'Twenty'],
          right: 1,
          why: 'Ventidue is 22. Venti is twenty and due is two.',
        },
      },
      {
        check: {
          ask: 'Which is the right order for the five parts?',
          replies: ['Bar, family, greeting, day, goodbye', 'Greeting, family, day, bar, goodbye', 'Day, greeting, goodbye, family, bar'],
          right: 1,
          why: 'It follows how a real conversation goes: hello, who you are, your family, your day, a small scene, goodbye.',
        },
      },
      {
        note: {
          prompt: 'Write your plan in your own words: who you will send it to, the five parts, and the day of each of your four sittings.',
          example: 'To my tutor. Five parts… Sittings: Tuesday 7 p.m., Thursday 7 p.m., Saturday 10 a.m., Sunday 5 p.m.',
        },
      },
      { pause: 'Domande? Anything about the plan, the listener or what is safe to share? Ask me now.' },
      { say: 'Next time: you write the first draft, and you will see how much of it you can build from sentences you already know.' },
    ],
    recap: [
      'The project is one real thing: a two-minute introduction in Italian, written, recorded and sent to a real person.',
      'Plan it in five parts: greeting and you, family, your day with times, one bar order, a goodbye.',
      'Budget the time: about 70 words a minute, so about 140 words. Cut a weak sentence rather than speak faster.',
      'Share a first name and your day, never an address, phone number or named workplace. Define “done” before you begin.',
    ],
    words: [
      { term: 'il progetto', means: 'the project', say: 'eel proh-JEHT-toh' },
      { term: 'la presentazione', means: 'the introduction, presentation', say: 'lah preh-zehn-tah-TSYOH-neh' },
      { term: 'ecco', means: 'here is, here are', say: 'EHK-koh' },
      { term: 'a presto', means: 'see you soon', say: 'ah PREH-stoh' },
      { term: 'la giornata', means: 'the day (as it unfolds)', say: 'lah johr-NAH-tah' },
      { term: 'il saluto', means: 'the greeting', say: 'eel sah-LOO-toh' },
      { term: 'l’insegnante', means: 'the teacher', say: 'leen-sehn-YAHN-teh' },
      { term: 'la chiusura', means: 'the closing, the end', say: 'lah kyoo-ZOO-rah' },
    ],
    homework: {
      deed: 'Write your project plan: listener, five-part outline and four sittings',
      how: '1. Choose your listener: a tutor, a teacher, a friend who learns, a library conversation group, or a language-exchange app such as Tandem. 2. Write the five parts, one or two sentences each. 3. List three times for your day. 4. Put your four sittings in your calendar. 5. Check the safe-to-share list and keep the page.',
      link: 'https://www.tandem.net/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'ital102-14',
    title: 'Project: write your first draft',
    minutes: 13,
    goals: [
      'Turn your outline into a first draft of about 130 to 160 words',
      'Join sentences with e, ma, poi, anche and time words',
      'Keep to language you can say aloud',
    ],
    steps: [
      {
        say: 'Buongiorno! Your plan is made. Today you write the first draft. The rule for a first draft is simple: get it down, and fix it next time.',
        board: {
          title: 'ITAL 102 · Lesson 14: Project',
          lines: [
            'From outline to sentences',
            'Link your sentences',
            'Keep it simple',
            'Write the draft',
          ],
        },
      },
      {
        say: 'Look at how one part of the outline becomes a few sentences, built from patterns you already own. Nothing here is new grammar.',
        board: {
          title: 'From outline to sentences',
          lines: [
            'Saluto: Ciao! Mi chiamo Sam. Ho venti anni.',
            'Famiglia: Ho una sorella. Mia sorella si chiama Anna.',
            'Giornata: Mi sveglio alle sette. Faccio colazione.',
            'Bar: Vorrei un caffè e un cornetto.',
            'Chiusura: Grazie e a presto!',
          ],
        },
      },
      { say: 'Use only language you can say aloud today. If you cannot say it, do not write it. The recording is the real test, so simple beats grand.' },
      {
        say: 'Short linking words turn a list into speech. E is “and,” ma is “but,” poi is “then,” anche is “also,” prima is “first,” and dopo is “after.”',
        board: {
          title: 'Link your sentences',
          lines: [
            'e = and · ma = but · anche = also',
            'Prima faccio colazione, poi vado al lavoro.',
            'Dopo il lavoro studio italiano.',
            'Di solito = usually · ogni giorno = every day',
            'Put the time word first: Di solito mi sveglio alle sette.',
          ],
        },
      },
      { phrase: { text: 'Prima faccio colazione, poi vado al lavoro.', say: 'PREE-mah FAHT-choh koh-lah-TSYOH-neh, POH-ee VAH-doh ahl lah-VOH-roh', means: 'First I have breakfast, then I go to work.' } },
      { say: 'Keep events in a true order. Prima and poi tell the listener what comes first, so check that your day runs in a sensible sequence.' },
      { phrase: { text: 'Anche mia sorella lavora.', say: 'AHN-keh MEE-ah soh-REHL-lah lah-VOH-rah', means: 'My sister works too.' } },
      { say: 'You have only the present tense so far, and that is fine: it covers a daily routine, which is exactly what you are describing.' },
      { say: 'Here, vado al lavoro uses al, which means “to the.” You have met it before, and ITAL 103 will teach the whole family of these little words.' },
      {
        check: {
          ask: 'Which word joins “I like coffee” and “I do not like tea,” with the sense of “but”?',
          replies: ['e', 'ma', 'poi'],
          right: 1,
          why: 'Ma means “but.” E is “and,” and poi is “then.” Each one changes the meaning of what comes next.',
        },
      },
      {
        say: 'A word on size. Aim for six to twelve sentences, between 130 and 160 words. If you run over, cut the sentence you say least smoothly.',
        board: {
          title: 'The size of the draft',
          lines: [
            '6 to 12 sentences',
            '130 to 160 words',
            'About two minutes aloud',
            'Present tense only',
            'One real order at the bar',
          ],
        },
      },
      {
        solve: {
          title: 'How much to cut',
          prompt: 'La tua bozza ha 150 parole, ma in due minuti a 70 parole al minuto ne dici 140. Quante parole devi tagliare?',
          answer: 10,
          unit: 'words',
          hints: ['Two minutes at 70 words a minute: 2 × 70.', 'You can say 140. You have 150. Subtract.'],
          solution: '2 × 70 = 140 words fit. 150 − 140 = 10 words to cut. A single short sentence is enough.',
          after: 'Dieci parole. One short sentence, and you are inside the time.',
        },
      },
      {
        code: {
          title: 'Write the draft: family and day',
          kind: 'write',
          prompt: 'Write the middle of your introduction in Italian: your name and age, your family, and two things you do at set times. Replace every blank and add your own sentences.',
          starter: 'Ciao! Mi chiamo ___ e ho ___ anni.\n\nHo ___. Mia sorella si chiama ___.\n\nMi sveglio alle ___ e faccio ___. Di solito lavoro dalle ___ alle ___.',
          tests: [
            { name: 'Between 45 and 110 words', words: [45, 110] },
            { name: 'Between 6 and 14 sentences', sentences: [6, 14] },
            { name: 'Says Mi chiamo', uses: 'Mi chiamo', flags: 'i' },
            { name: 'Uses ho (I have)', uses: '\\bho\\b', flags: 'i' },
            { name: 'Uses mio, mia, miei or mie', uses: '\\b(mio|mia|miei|mie)\\b', flags: 'i' },
            { name: 'Gives at least two times with alle', count: '\\balle\\b', min: 2, flags: 'i' },
            { name: 'No blanks left', lacks: '___' },
          ],
          hints: [
            'Start with the greeting and your name: Ciao! Mi chiamo … e ho … anni.',
            'For the family use ho + a number or un, una, and mia sorella or mio fratello with no article.',
            'For the day use times with alle: Mi sveglio alle sette. Finish with Grazie e a presto!',
          ],
          solution: 'Ciao! Mi chiamo Sam e ho venti anni. Ho una sorella e un fratello. Mia sorella si chiama Anna e mio fratello si chiama Luca. Mi sveglio alle sette e faccio colazione al bar. Di solito lavoro dalle nove alle cinque. Poi studio italiano. Il sabato non lavoro. Grazie e a presto!',
          review: 'Look for: a greeting, name and age, the family with mio or mia and no article before a single relative, times with alle, verbs that match their subjects, and a goodbye. Mention one thing to improve.',
          after: 'Bene! That is a real draft. Keep it as version one: next time you will make version two.',
        },
      },
      { say: 'While you draft, mark any word you are unsure of with a question mark and keep going. Looking up every word kills your flow. Fix them next time.' },
      { speak: { text: 'Prima faccio colazione, poi lavoro.', say: 'PREE-mah FAHT-choh koh-lah-TSYOH-neh, POH-ee lah-VOH-roh', means: 'First I have breakfast, then I work.' } },
      { speak: { text: 'Anche mio fratello studia.', say: 'AHN-keh MEE-oh frah-TEHL-loh STOO-dyah', means: 'My brother studies too.' } },
      { speak: { text: 'Di solito mi sveglio alle sette.', say: 'dee SOH-lee-toh mee ZVEH-lyoh AHL-leh SEHT-teh', means: 'I usually wake up at seven.' } },
      { phrase: { text: 'Dopo il lavoro studio italiano.', say: 'DOH-poh eel lah-VOH-roh STOO-dyoh ee-tah-LYAH-noh', means: 'After work I study Italian.' } },
      { phrase: { text: 'Vorrei un caffè e un cornetto.', say: 'vohr-REH-ee oon kahf-FEH eh oon kor-NEHT-toh', means: 'I would like a coffee and a pastry.' } },
      { say: 'Add one small detail that is only yours: a favorite food, a pet, a place you like. One detail is what a listener remembers.' },
      { say: 'Read your whole draft aloud once before you stop. Your tongue will find the sentence your eyes accepted and your mouth cannot say.' },
      { translate: { ask: 'Write in Italian: First I have breakfast, then I go to work.', accept: ['Prima faccio colazione, poi vado al lavoro.', 'Prima faccio colazione e poi vado al lavoro.'], hint: 'prima … poi …, fare and andare.' } },
      { translate: { ask: 'Write in Italian: I usually work until five.', accept: ['Di solito lavoro fino alle cinque.', 'Di solito lavoro fino alle 17.', 'Di solito lavoro fino alle diciassette.'], hint: 'di solito, lavoro, fino alle + the hour.' } },
      {
        listen: {
          text: 'Prima studio, poi lavoro, e dopo vado al bar.',
          ask: 'What does she do last?',
          replies: ['Studies', 'Goes to the bar', 'Works'],
          right: 1,
          why: 'Prima is first, poi is then, and dopo is after. Last comes dopo: she goes to the bar.',
        },
      },
      {
        check: {
          ask: 'You are unsure how to say a word while drafting. What is the best move?',
          replies: ['Stop and look up every word before going on', 'Put a question mark by it and keep writing', 'Delete the sentence'],
          right: 1,
          why: 'Mark it and keep going. A draft is for getting your ideas down. You check marked words in the next pass.',
        },
      },
      {
        explain: {
          ask: 'Explain how you decide what to keep and what to cut in your draft, in your own words.',
          look: ['say', 'aloud', 'cut', 'simple'],
          model: 'Keep sentences I can say aloud smoothly, and cut the ones I cannot say or that make the draft too long. Simple sentences beat grand ones.',
        },
      },
      { pause: 'Domande? Anything about the draft, the linking words or the size? Ask me now.' },
      { say: 'Save it as version one. Next time you will check it, fix it and record it, and you will want to see both.' },
    ],
    recap: [
      'Build the draft from the outline: each part becomes a few sentences of patterns you already know.',
      'Join sentences with e, ma, poi, anche, prima and dopo, and open with a time word like di solito.',
      'Write only what you can say aloud, 130 to 160 words, six to twelve sentences. Cut the weakest sentence when too long.',
      'Mark unsure words with a question mark and keep going. Save this as version one.',
    ],
    words: [
      { term: 'prima', means: 'first, before', say: 'PREE-mah' },
      { term: 'poi', means: 'then', say: 'POH-ee' },
      { term: 'dopo', means: 'after, afterwards', say: 'DOH-poh' },
      { term: 'anche', means: 'also, too', say: 'AHN-keh' },
      { term: 'ma', means: 'but', say: 'mah' },
      { term: 'di solito', means: 'usually', say: 'dee SOH-lee-toh' },
      { term: 'ogni giorno', means: 'every day', say: 'OHN-yee JOR-noh' },
      { term: 'fino a', means: 'until', say: 'FEE-noh ah' },
      { term: 'la bozza', means: 'the draft', say: 'lah BOHT-tsah' },
    ],
    homework: {
      deed: 'Write the whole first draft of your introduction, 130 to 160 words',
      how: '1. Open your plan from last time. 2. Write all five parts in Italian, using only sentences you can say aloud. 3. Use at least four linking words and three times with alle. 4. Mark any unsure word with a question mark. 5. Count the words, read it aloud once and save it as version one.',
      link: 'https://www.wordreference.com/iten/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'ital102-15',
    title: 'Project: check it, fix it and say it',
    minutes: 13,
    goals: [
      'Check your own draft with the five passes',
      'Record two takes and choose the better one',
      'Ask a real person for one useful correction',
    ],
    steps: [
      {
        say: 'Buongiorno! A first draft is never finished. Today you check yours, fix it, record it, and ask a real person to listen.',
        board: {
          title: 'ITAL 102 · Lesson 15: Project',
          lines: [
            'The five-pass check',
            'Spot the slips',
            'Record it',
            'Ask a real person',
          ],
        },
      },
      {
        say: 'You know the passes from lesson twelve. Now they check your own page. Take them one at a time, with a pencil, marking only that kind of slip.',
        board: {
          title: 'The checklist',
          lines: [
            '1 Who: does each verb match its subject?',
            '2 Gender: article, mio / mia, endings',
            '3 Times: alle, dalle, 24-hour or everyday',
            '4 Register: tu with a friend, Lei with a stranger',
            '5 Aloud: can I say every sentence smoothly?',
          ],
        },
      },
      { say: 'Why one kind at a time? Your eye holds one question well. A sweep for verbs, then gender, then times, catches more than one read for everything.' },
      {
        say: 'Here are three lines from a student’s draft. Each has a slip, and you can already name which pass finds it. Look before I tell you.',
        board: {
          title: 'Spot the slips',
          lines: [
            'Mi svegli alle sette.',
            'Ho una sorella e la mia sorella lavora al bar.',
            'Alle otto lavori.',
          ],
        },
      },
      { say: 'Do each pass on paper if you can. Print the draft or copy it out, and mark slips with a pencil. Corrections you can see are ones you remember.' },
      { phrase: { text: 'Controllo i verbi.', say: 'kohn-TROHL-loh ee VEHR-bee', means: 'I check the verbs.' } },
      { phrase: { text: 'Leggo ad alta voce.', say: 'LEHG-goh ahd AHL-tah VOH-cheh', means: 'I read aloud.' } },
      {
        check: {
          ask: 'The student means “I wake up at seven” but wrote “Mi svegli alle sette.” What is the slip?',
          replies: ['Svegli is the tu form, but the subject is io: mi sveglio', 'Alle sette should be a sette', 'Mi should be ti'],
          right: 0,
          why: 'Svegli belongs to tu. With io the form is sveglio. This is pass one: who is acting. The other two lines slip on la mia sorella (pass two) and lavori (pass one).',
        },
      },
      {
        say: 'Recording is a skill of its own. A quiet room, a phone close to you, and clear speech will beat any fancy equipment. Aim for clear, never fast.',
        board: {
          title: 'Recording tips',
          lines: [
            'A quiet room, the phone close',
            'Read slowly: clear beats fast',
            'Hold double letters: cappuccino, sorella',
            'Two or three takes; keep the best',
            'Do not erase your first take: it shows your progress.',
          ],
        },
      },
      { phrase: { text: 'Registro un messaggio vocale.', say: 'reh-JEE-stroh oon mehs-SAHD-joh voh-KAH-leh', means: 'I record a voice message.' } },
      { phrase: { text: 'Parlo lentamente.', say: 'PAHR-loh lehn-tah-MEHN-teh', means: 'I speak slowly.' } },
      { say: 'Now feedback. Ask a real person to listen once and mark one kind of thing, like verbs or pronunciation. Too many corrections overwhelm you.' },
      { say: 'A tutor, a teacher or a language partner will do. In exchange apps, people usually correct you if you ask. Say thanks and change what you agree with.' },
      {
        lab: {
          title: 'Beppe listens',
          at: 1,
          intro: 'Come to the espresso bar. Beppe has agreed to listen to your recording, as a native speaker would. Let us hear what he says.',
          steps: [
            { do: 'Play your recording for Beppe', see: 'Beppe listens twice with his eyes closed. Then he says, “Bene! Ho capito tutto.” That means “Good! I understood everything.” Then he asks you to say cappuccino again.' },
            {
              do: 'Say “cappuccino”',
              ask: 'Which version holds the double letters properly?',
              replies: ['kah-poo-CHEE-noh', 'kahp-poot-CHEE-noh', 'kah-poot-chee-NOH'],
              right: 1,
              why: 'The double p and the double c are held a little longer: kahp-poot-CHEE-noh. A held double can change a word, as in unit one.',
            },
            { do: 'Ask him for one correction', see: 'Beppe says, “Una cosa sola: leggi più lentamente.” It means: one thing only, read more slowly. He asked for just one, as you did.' },
            {
              do: 'Plan the fix',
              ask: 'Beppe wants you to read more slowly. What is the best way?',
              replies: ['Pause after each sentence', 'Cut half the sentences', 'Read faster with fewer breaths'],
              right: 0,
              why: 'A short pause after each sentence slows you down naturally and gives the listener time to follow.',
            },
          ],
          record: 'Write the one correction you will ask a real person for, and the one thing you will change after hearing it.',
          after: 'Bravo! One correction at a time is how real learners improve.',
        },
      },
      {
        code: {
          title: 'Fix the draft',
          kind: 'write',
          prompt: 'This draft has three slips: an article, and two verb forms that do not match their subject. Rewrite it with every slip fixed and keep it natural.',
          starter: 'Ciao! Mi chiamo Sam. Ho una sorella e la mia sorella lavora al bar. Mi svegli alle sette e faccio colazione. Alle otto lavori. Di solito finisco alle cinque. Grazie e a presto!',
          tests: [
            { name: 'Between 20 and 60 words', words: [20, 60] },
            { name: 'No article before mia sorella', lacks: 'la mia sorella', flags: 'i' },
            { name: 'Mia sorella is there', uses: 'mia sorella', flags: 'i' },
            { name: 'Says mi sveglio (I wake up)', uses: 'mi sveglio', flags: 'i' },
            { name: 'No “svegli” left', lacks: 'svegli\\b', flags: 'i' },
            { name: 'No “lavori” left', lacks: 'lavori\\b', flags: 'i' },
            { name: 'Says lavoro (I work)', uses: '\\blavoro\\b', flags: 'i' },
          ],
          hints: [
            'One relative, singular: mia sorella, with no article.',
            'The subject is I (io), so the verb forms are mi sveglio and lavoro.',
            'Keep the rest: Ciao, mi chiamo, faccio colazione, finisco and Grazie e a presto.',
          ],
          solution: 'Ciao! Mi chiamo Sam. Ho una sorella e mia sorella lavora al bar. Mi sveglio alle sette e faccio colazione. Alle otto lavoro. Di solito finisco alle cinque. Grazie e a presto!',
          review: 'Look for: no article before mia sorella, mi sveglio and lavoro for io, and the rest unchanged. Say which pass found each slip.',
          after: 'Esatto! Three slips, three passes. Now run the same passes on your own page.',
        },
      },
      { speak: { text: 'Controllo i verbi e i tempi.', say: 'kohn-TROHL-loh ee VEHR-bee eh ee TEHM-pee', means: 'I check the verbs and the times.' } },
      { speak: { text: 'Registro un messaggio vocale.', say: 'reh-JEE-stroh oon mehs-SAHD-joh voh-KAH-leh', means: 'I record a voice message.' } },
      { speak: { text: 'Parlo lentamente e chiaramente.', say: 'PAHR-loh lehn-tah-MEHN-teh eh kyah-rah-MEHN-teh', means: 'I speak slowly and clearly.' } },
      { translate: { ask: 'Write in Italian: I wake up at seven and I have breakfast.', accept: ['Mi sveglio alle sette e faccio colazione.', 'Io mi sveglio alle sette e faccio colazione.'], hint: 'mi sveglio, then fare for breakfast.' } },
      { translate: { ask: 'Write in Italian: My parents work every Saturday.', accept: ['I miei genitori lavorano il sabato.', 'I miei genitori lavorano ogni sabato.', 'I miei genitori lavorano tutti i sabati.'], hint: 'Plural: i miei genitori, lavorano.' } },
      {
        listen: {
          text: 'Mi sveglio alle sette e poi faccio colazione al bar.',
          ask: 'What does he do after waking up?',
          replies: ['Goes to work', 'Has breakfast at the bar', 'Studies Italian'],
          right: 1,
          why: 'Poi means then, and faccio colazione al bar is “I have breakfast at the bar.”',
        },
      },
      {
        check: {
          ask: 'Why record two or three takes and keep the first one too?',
          replies: ['To fill the phone’s memory', 'To choose the best and see your progress', 'Because the first take is always worse'],
          right: 1,
          why: 'Several takes let you pick the clearest, and the first one shows how far you have come.',
        },
      },
      { say: 'After feedback, change only what you agree with, and keep a short list of what you changed and why. That list is the best part of this project.' },
      { say: 'Keep version one in one file and version two in another, so you can compare them at the end. The difference is your progress.' },
      { say: 'Make version two now. Do not chase perfect. A clear, honest recording that a person can understand is exactly what we want.' },
      {
        note: {
          prompt: 'List the slips you found in your own draft, by pass, in your own words. If you found none, check pass one again.',
          example: 'Pass 1: sveglio, not svegli. Pass 2: mia sorella, no article. Pass 3: alle sette.',
        },
      },
      { pause: 'Domande? Anything about the five passes, recording or asking for feedback? Ask me now.' },
      { say: 'Next time is the last: you finish, send it, and learn to name what you have done on a résumé or in an interview.' },
    ],
    recap: [
      'Check your own draft in five passes: who, gender and article, times, register, then aloud. Mark one kind of slip at a time.',
      'Record in a quiet room, slowly and clearly. Hold double letters. Keep two or three takes, including the first.',
      'Ask a real person to mark one thing only. Say thank you, change what you agree with and list what you changed.',
      'Make a version two. A clear, honest version beats a perfect one that never gets sent.',
    ],
    words: [
      { term: 'controllare', means: 'to check', say: 'kohn-trohl-LAH-reh' },
      { term: 'registrare', means: 'to record', say: 'reh-jee-STRAH-reh' },
      { term: 'il messaggio vocale', means: 'the voice message', say: 'eel mehs-SAHD-joh voh-KAH-leh' },
      { term: 'lentamente', means: 'slowly', say: 'lehn-tah-MEHN-teh' },
      { term: 'chiaramente', means: 'clearly', say: 'kyah-rah-MEHN-teh' },
      { term: 'ad alta voce', means: 'aloud', say: 'ahd AHL-tah VOH-cheh' },
      { term: 'ho capito', means: 'I understood', say: 'oh kah-PEE-toh' },
      { term: 'la correzione', means: 'the correction', say: 'lah kohr-reh-TSYOH-neh' },
      { term: 'una cosa sola', means: 'just one thing', say: 'OO-nah KOH-zah SOH-lah' },
    ],
    homework: {
      deed: 'Check your draft with five passes, record two takes and ask for one correction',
      how: '1. Run the five passes on your draft, one at a time, marking each slip in a different color. 2. Write version two. 3. Record two takes on your phone and keep both. 4. Send the better take, or the page, to one real person and ask for one kind of correction only. 5. Write down what they said and what you changed.',
      link: 'https://www.wordreference.com/iten/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'ital102-16',
    title: 'Project: finish it, show it and what comes next',
    minutes: 13,
    goals: [
      'Finish and send your project with a short covering message',
      'Name the work honestly on a résumé or portfolio',
      'Say what you did in an interview, and plan what to learn next',
    ],
    steps: [
      {
        say: 'Buongiorno! This is the last lesson of the class. You have a page and a recording. Today you finish them, send them, and learn to name the work.',
        board: {
          title: 'ITAL 102 · Lesson 16: Project',
          lines: [
            'Finish and send',
            'On a résumé',
            'In an interview',
            'What comes next',
          ],
        },
      },
      {
        say: 'Before you send, run one last check. It guards against the three slips that hurt most: a missed typo, a private detail and a bad file.',
        board: {
          title: 'Final check before sending',
          lines: [
            'The page: five passes done, no blanks',
            'The recording: under 2:30, clear, one clean take',
            'No address, phone number or named workplace',
            'A short message to go with it',
            'Names: version 1, version 2, final',
          ],
        },
      },
      {
        say: 'Send it with a short covering message. With a peer you use tu. With a teacher or someone older you use Lei. Here is a message to a language partner.',
        board: {
          title: 'The covering message',
          lines: [
            'Ciao Marta! Mi chiamo Sam.',
            'Sono un principiante e imparo l’italiano.',
            'Ecco il mio messaggio: una giornata con me.',
            'Grazie dei consigli! A presto!',
            '(dei consigli = for the advice, a set phrase)',
          ],
        },
      },
      { phrase: { text: 'Ecco il mio messaggio.', say: 'EHK-koh eel MEE-oh mehs-SAHD-joh', means: 'Here is my message.' } },
      { phrase: { text: 'Grazie dei consigli!', say: 'GRAH-tsyeh DEH-ee kohn-SEE-lyee', means: 'Thanks for the advice!' } },
      { say: 'One person, one message. Do not wait for perfect. Learners improve by being heard. When the reply comes, read it slowly: each correction is a gift.' },
      { say: 'Now naming the work. The standard scale is the CEFR: A1 beginner, A2, B1, B2, C1 and C2. A1 means simple, slow exchanges about yourself.' },
      {
        say: 'On a résumé, language goes in a short section, and projects get one line. Be honest: employers test, and an honest beginner is believed.',
        board: {
          title: 'On a résumé',
          lines: [
            'Languages: English (native) · Italian (beginner, A1)',
            'Project: recorded a two-minute Italian introduction',
            'Portfolio: script, recording, list of corrections',
            'Never write “fluent” for beginner Italian.',
            'Say A1 only if you can do what A1 lists.',
          ],
        },
      },
      { say: 'For a certificate, three Italian exams are widely recognized: CILS, CELI and PLIDA, each with an A1 level. A résumé line does not need one.' },
      {
        check: {
          ask: 'After two beginner classes, which résumé line is honest?',
          replies: ['Italian: fluent', 'Italian: beginner (A1)', 'Italian: native-level'],
          right: 1,
          why: 'A beginner line is true, and it is believed. “Fluent” and “native-level” fall apart in the first conversation.',
        },
      },
      {
        say: 'In an interview, say it in two sentences: what you did and what you learned. Keep it simple and true, with one detail they can ask you about.',
        board: {
          title: 'Two sentences for an interview',
          lines: [
            '“I wrote and recorded a two-minute introduction',
            'in Italian and sent it to a language partner.',
            'I learned to check my own verbs and times,',
            'and to ask for one correction at a time.”',
            'Be ready to say a line aloud in Italian.',
          ],
        },
      },
      { say: 'What next? ITAL 103 comes after this: markets, places, directions and plans. Between classes, ten minutes a day aloud beats an hour once a week.' },
      {
        solve: {
          title: 'A practice plan',
          prompt: 'Vuoi praticare 15 minuti al giorno, 5 giorni a settimana, per 8 settimane. Quante ore sono in tutto?',
          answer: 10,
          unit: 'hours',
          hints: ['First the minutes: 15 × 5 × 8.', '15 × 5 = 75 minutes a week; 75 × 8 = 600 minutes. Divide by 60.'],
          solution: '15 × 5 = 75 minutes a week. 75 × 8 = 600 minutes. 600 ÷ 60 = 10 hours.',
          after: 'Dieci ore. A small habit adds up to a real amount.',
        },
      },
      { say: 'A portfolio is just a folder: your script, your recording and your list of changes, with dates. Keep it online or on your computer and add to it.' },
      { say: 'Be ready for one question: “Can you say something in Italian?” Have a sentence ready, like Parlo un po’ di italiano e studio ogni giorno.' },
      { speak: { text: 'Parlo un po’ di italiano e studio ogni giorno.', say: 'PAHR-loh oon POH dee ee-tah-LYAH-noh eh STOO-dyoh OHN-yee JOR-noh', means: 'I speak a little Italian and study every day.' } },
      { speak: { text: 'Ecco la mia presentazione.', say: 'EHK-koh lah MEE-ah preh-zehn-tah-TSYOH-neh', means: 'Here is my introduction.' } },
      { speak: { text: 'Grazie e a presto!', say: 'GRAH-tsyeh eh ah PREH-stoh', means: 'Thank you and see you soon!' } },
      { phrase: { text: 'Parlo un po’ di italiano.', say: 'PAHR-loh oon POH dee ee-tah-LYAH-noh', means: 'I speak a little Italian.' } },
      { phrase: { text: 'Studio italiano ogni giorno.', say: 'STOO-dyoh ee-tah-LYAH-noh OHN-yee JOR-noh', means: 'I study Italian every day.' } },
      { translate: { ask: 'Write in Italian: Thank you, goodbye and see you soon!', accept: ['Grazie, arrivederci e a presto!', 'Grazie, arrivederci, a presto!', 'Grazie, arrivederci e a presto'], hint: 'Three set phrases in a row, joined by e.' } },
      { translate: { ask: 'Write in Italian: I speak a little Italian.', accept: ['Parlo un po’ di italiano.', 'Parlo un poco di italiano.', 'Parlo un po di italiano.'], hint: 'parlare + un po’ di.' } },
      {
        listen: {
          text: 'Parlo un po’ di italiano e studio ogni giorno.',
          ask: 'What does she say?',
          replies: ['She speaks fluent Italian', 'She speaks a little Italian and studies daily', 'She teaches Italian every day'],
          right: 1,
          why: 'Un po’ di is “a little of,” and ogni giorno is “every day.” She is a beginner who practices.',
        },
      },
      {
        check: {
          ask: 'You message your teacher, Professor Rossi. Which closing fits?',
          replies: ['Ciao ciao!', 'Cordiali saluti, Sam', 'A presto, bella!'],
          right: 1,
          why: 'With a teacher you use formal Italian, and Cordiali saluti is the formal “kind regards.” A presto is for a friend.',
        },
      },
      {
        note: {
          prompt: 'Write your two interview sentences about the project, in English, and one line you could say aloud in Italian.',
          example: 'I recorded a two-minute Italian introduction and sent it to a partner. I learned to check my verbs. “Parlo un po’ di italiano.”',
        },
      },
      { pause: 'Domande? Anything about sending, naming the work, or what comes next? Ask me now.' },
      { say: 'Bravo! You began this class with ciao. Now you can describe your family, order, tell the time and describe your day, and you made something real.' },
    ],
    recap: [
      'Before you send, check the page, the recording and your privacy, add a short covering message and name your versions.',
      'The CEFR scale runs A1 to C2. Write “Italian, beginner (A1)” honestly, and list the project as a line and a portfolio.',
      'In an interview say what you did and what you learned in two sentences, and be ready to say a line aloud.',
      'Keep a small habit: ten minutes a day aloud. ITAL 103 comes next.',
    ],
    words: [
      { term: 'il principiante', means: 'the beginner', say: 'eel preen-chee-PYAHN-teh' },
      { term: 'imparare', means: 'to learn', say: 'eem-pah-RAH-reh' },
      { term: 'il messaggio', means: 'the message', say: 'eel mehs-SAHD-joh' },
      { term: 'il consiglio', means: 'the advice', say: 'eel kohn-SEE-lyoh' },
      { term: 'la presentazione', means: 'the introduction', say: 'lah preh-zehn-tah-TSYOH-neh' },
      { term: 'un po’ di', means: 'a little of', say: 'oon POH dee' },
      { term: 'ogni giorno', means: 'every day', say: 'OHN-yee JOR-noh' },
      { term: 'a presto', means: 'see you soon', say: 'ah PREH-stoh' },
      { term: 'il livello', means: 'the level', say: 'eel lee-VEHL-loh' },
    ],
    homework: {
      deed: 'Send your project to a real person and add it to your résumé or portfolio',
      how: '1. Run the final check: page, recording and privacy. 2. Write a three-line covering message in Italian and send it with your page or recording to your chosen listener. 3. Add a project line and an honest language line to your résumé or a portfolio page. 4. Write your two interview sentences. 5. Choose your next step: ITAL 103, or ten minutes of Italian a day.',
      link: 'https://www.coe.int/en/web/common-european-framework-reference-languages',
    },
  },
];

export const EXAM = [
  {
    ask: 'Your friend asks if you have siblings, and you have one sister and no brothers. Which answer is right?',
    replies: ['Ho una sorella e non ho fratelli.', 'Ho una sorella e non hai fratelli.', 'Sono una sorella e non ho fratelli.', 'Ha una sorella e non ho fratelli.'],
    right: 0,
    why: 'Ho is I have, una sorella is a sister, and non ho fratelli is I have no brothers. Sono is to be, not to have.',
  },
  {
    ask: 'Which phrase correctly says “my brother” and “my dog”?',
    replies: ['il mio fratello, il mio cane', 'mio fratello, il mio cane', 'mio fratello, mio cane', 'il mio fratello, mio cane'],
    right: 1,
    why: 'A single family member takes no article (mio fratello), but a non-family noun keeps it (il mio cane).',
  },
  {
    ask: 'What does “i miei genitori” mean?',
    replies: ['my relatives', 'my parents', 'my grandparents', 'my children'],
    right: 1,
    why: 'Genitori are parents. Relatives are parenti, a false friend of the English word.',
  },
  {
    ask: 'You want a sugar for your coffee. Which is correct?',
    replies: ['un zucchero', 'una zucchero', 'uno zucchero', 'il zucchero'],
    right: 2,
    why: 'Z is one of the sounds that needs uno and lo (also s + consonant, gn, ps): uno zucchero, lo zucchero.',
  },
  {
    ask: 'At the bar you want to order a coffee politely. Which sounds best?',
    replies: ['Voglio un caffè!', 'Un caffè. Presto.', 'Vorrei un caffè, per favore.', 'Dammi un caffè.'],
    right: 2,
    why: 'Vorrei, “I would like,” and per favore is the polite, standard way. The others are blunt or commanding.',
  },
  {
    ask: 'The clock reads 4:15. How do you say it?',
    replies: ['Sono le quattro meno un quarto.', 'Sono le quattro e mezza.', 'È le quattro e un quarto.', 'Sono le quattro e un quarto.'],
    right: 3,
    why: 'Sono le quattro and e un quarto add a quarter of an hour. Meno would subtract, and mezza is the half hour.',
  },
  {
    ask: 'You are told the class is “alle otto e mezza.” When does it start?',
    replies: ['At 8:30', 'At 7:30', 'At 8:15', 'At 8:45'],
    right: 0,
    why: 'Alle otto is at eight, and e mezza adds the half hour: 8:30. Alle otto meno un quarto would be 7:45.',
  },
  {
    ask: 'Which way do you say that you go to class every Monday?',
    replies: ['Vado a lezione lunedì oggi.', 'Vado a lezione ieri.', 'Vado a lezione domani.', 'Vado a lezione il lunedì.'],
    right: 3,
    why: 'Il lunedì, with the article, means every Monday. Lunedì alone means on a particular Monday.',
  },
  {
    ask: 'How do you say “They work in a café” with a regular -are verb?',
    replies: ['Lavoriamo in un caffè.', 'Lavorano in un caffè.', 'Lavorate in un caffè.', 'Lavora in un caffè.'],
    right: 1,
    why: 'Loro (they) takes -ano for an -are verb: lavorano. Lavoriamo is we, lavorate is you all, and lavora is he or she.',
  },
  {
    ask: 'Which verb form completes “Tu ___ la lettera” (you write the letter) correctly?',
    replies: ['scrivo', 'scrive', 'scrivono', 'scrivi'],
    right: 3,
    why: 'Tu takes the ending -i in all three families: scrivi. Scrivo is io, scrive is he or she, and scrivono is they.',
  },
  {
    ask: 'Anna is talking about her brother Luca. Which completes “Anna parla con ___ fratello”?',
    replies: ['sua', 'suo', 'mio', 'il suo'],
    right: 1,
    why: 'Suo and sua agree with the noun owned, not with the owner. Fratello is masculine, so suo, with no article before a single relative.',
  },
  {
    ask: 'You want two orange sodas, from aranciata. Which is right?',
    replies: ['due aranciata', 'due aranciati', 'due aranciate', 'due un’aranciate'],
    right: 2,
    why: 'Aranciata is feminine and ends in -a, so the plural is -e: due aranciate. After a number the noun is plural, and un’ disappears.',
  },
  {
    ask: 'A caffè costs 1 euro and a cornetto costs 2. You order a caffè and two cornetti and pay with a 20-euro note. What is your change?',
    replies: ['5 euros', '10 euros', '18 euros', '15 euros'],
    right: 3,
    why: 'The order is 1 + 2 × 2 = 5 euros. The change is 20 − 5 = 15 euros: il resto.',
  },
  {
    ask: 'A shop sign says “aperto dalle nove alle tredici.” How long is the shop open?',
    replies: ['Four hours', 'Thirteen hours', 'Nine hours', 'Two hours'],
    right: 0,
    why: 'Tredici is 13 on the 24-hour clock, so from 9 to 13 is four hours.',
  },
  {
    ask: 'Which verb phrase correctly says “My sister wakes up at six”?',
    replies: ['Mia sorella mi sveglio alle sei.', 'Mia sorella ti svegli alle sei.', 'Mia sorella si sveglia alle sei.', 'Mia sorella si svegliano alle sei.'],
    right: 2,
    why: 'Mia sorella is she, so the reflexive word is si and the verb is sveglia. The others use the wrong person.',
  },
  {
    ask: 'You are behind a bar counter. A customer says “Sono allergica al latte” and asks about a cornetto you are not sure of. What is the right response?',
    replies: ['Check the label or ask the owner before you answer', 'Say there is no milk, to be kind', 'Recommend a cappuccino instead', 'Serve it and hope for the best'],
    right: 0,
    why: 'Never guess about an allergy. Say Non lo so, controllo, then check. A cappuccino is made with milk.',
  },
  {
    ask: 'You write to Mrs. Rossi at a hotel to book a room. Which opening fits?',
    replies: ['Ciao Rossi!', 'Gentile Signora Rossi,', 'Ehi, Signora!', 'Salve a tutti,'],
    right: 1,
    why: 'Gentile Signora Rossi, is the standard formal opening for a woman you do not know. The others are too casual.',
  },
  {
    ask: 'An Italian form shows “Data di nascita: 05/11/2004.” What date is that?',
    replies: ['May 11, 2004', 'November 5, 2004', 'May 11, 2005', 'November 5, 2005'],
    right: 1,
    why: 'Italian dates run day, month, year: 05/11/2004 is 5 November 2004.',
  },
  {
    ask: 'A machine translation gives “Il mia sorella lavora qui.” What is the right fix?',
    replies: ['Mia sorella lavora qui.', 'Il mio sorella lavora qui.', 'La mia sorella lavora qui.', 'Il mia sorelle lavora qui.'],
    right: 0,
    why: 'A single relative takes no article, and mia matches the feminine sorella: Mia sorella lavora qui.',
  },
  {
    ask: 'You are recording a self-introduction to send to a new online language partner. Which detail should you leave out?',
    replies: ['Your first name', 'Your home address and phone number', 'Your family', 'Your coffee order'],
    right: 1,
    why: 'An address and a phone number let a stranger find you. A first name, your family and your day are fine to share.',
  },
];
