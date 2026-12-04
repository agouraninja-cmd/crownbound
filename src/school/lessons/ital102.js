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
];
