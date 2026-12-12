// ITAL 301 — Reading Real Things. Professor Leandro Quattrocchi, the Trattoria
// Room, the Italian House (Manytongues, the Language Campus). The room speaks it-IT.
// The first advanced Italian class: reading what Italians really read. Signs,
// notices, opening hours and a whole menu from antipasto to dolce; the news —
// headlines, cognates and the false friends (falsi amici) that trip English
// speakers; text messages, ads and a formal email, with a reply the student
// writes; and a page of a story, where the passato remoto, the past tense of
// novels and fairy tales, is met and read (not yet spoken). It builds on ITAL
// 201's past tenses and ITAL 202's futuro, conditional and opinions. The stations:
// the demonstration table (0), the newsstand with Signor Tullio (1), the trattoria
// table with Fiammetta (2).
//
// Pronunciation lines ("say") follow ITAL 101–104, 201 and 202: the stressed syllable
// in capitals; ah eh ee oh oo; ch as in "chin", j as in "jam", sh for sc before e and
// i, ky, ny, ly; a doubled consonant is held, so it is written doubled. The shape of
// all of it is in ./index.js.

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'ital301-1',
    title: 'Signs, notices and a menu, antipasto to dolce',
    minutes: 14,
    goals: [
      'Read common signs and notices, from vietato to chiuso per ferie',
      'Read opening hours and the dates on a notice',
      'Read a whole menu, course by course, and order from it',
    ],
    steps: [
      {
        say: 'Buongiorno! Welcome to ITAL 301. Until now you mostly spoke. Today you read: the words Italy puts in front of you on every door and table.',
        board: {
          title: 'ITAL 301 · Lesson 1: Signs and a menu',
          lines: [
            'Signs that give orders: vietato, spingere, tirare',
            'Open or closed: chiuso per ferie, the hours',
            'The menu in four courses, plus coperto',
            'How a dish name tells you what is in it',
          ],
        },
      },
      { say: 'Reading is kinder than listening. Nobody hurries you, and you can look twice. Signs are short, and they repeat. Learn a dozen and you read a street.' },
      {
        say: 'A sign speaks to nobody, so it has no “you.” It uses the bare infinitive or the word vietato, “forbidden.” Here are the orders you meet every day.',
        board: {
          title: 'Signs that give orders',
          lines: [
            'Spingere = push · Tirare = pull (on a door)',
            'Vietato fumare = no smoking',
            'Vietato l’ingresso = no entry',
            'Divieto di sosta = no parking',
            'Attenzione · Pericolo = caution · danger',
          ],
        },
      },
      { phrase: { text: 'Vietato fumare.', say: 'vyeh-TAH-toh foo-MAH-reh', means: 'No smoking.' } },
      { say: 'Tirare and spingere are on nearly every shop door. A recipe does the same: Aggiungere sale, “add salt.” The infinitive is the public order.' },
      { phrase: { text: 'Spingere. Tirare.', say: 'SPEEN-jeh-reh. tee-RAH-reh', means: 'Push. Pull.' } },
      {
        check: {
          ask: 'You walk up to a shop door. The glass says TIRARE. What do you do?',
          replies: ['Push it', 'Pull it', 'Knock and wait', 'Walk away: it is closed'],
          right: 1,
          why: 'Tirare means pull. Spingere, push, is usually printed on the other side. A sign with an infinitive is an order to everybody.',
        },
      },
      {
        say: 'Now the hours. Many small shops close at lunch and open again in the afternoon. A notice tells you exactly when, and when not.',
        board: {
          title: 'Open, closed, and the hours',
          lines: [
            'Aperto = open · Chiuso = closed',
            'Chiuso per ferie = closed for the holidays',
            'Orario: lun–ven 9–13 e 15–19 · sab 9–13',
            'lun mar mer gio ven sab dom = the week',
            'feriale = weekday · festivo = Sunday or holiday',
          ],
        },
      },
      { phrase: { text: 'Chiuso per ferie dal 10 al 25 agosto.', say: 'KYOO-zoh pehr FEH-ryeh dahl DYEH-chee ahl vehn-tee-CHEEN-kweh ah-GOH-stoh', means: 'Closed for the holidays from August 10 to 25.' } },
      { speak: { text: 'Chiuso la domenica.', say: 'KYOO-zoh lah doh-MEH-nee-kah', means: 'Closed on Sundays.' } },
      {
        check: {
          ask: 'A notice says: “Orario: lun–ven 9–13 e 15–19, sab 9–13.” It is Saturday, 4 PM. Is the shop open?',
          replies: ['No: on Saturday it is open only 9 to 1', 'Yes, until 7 PM', 'Yes, it reopens at 3 on Saturdays'],
          right: 0,
          why: 'After sab you read only 9–13. The 15–19 afternoon hours belong to Monday through Friday.',
        },
      },
      { say: 'Let me show you some real notices at the demonstration table. I have photographs from a street in town.' },
      {
        lab: {
          title: 'Four signs from the street',
          at: 0,
          intro: 'Come to the demonstration table. These photographs came from one street. Read each notice before you read my help.',
          steps: [
            { do: 'Read the sign on the glass door', see: 'It says SPINGERE in red letters. You push. Italian doors often print both words, one on each side, so you always know.' },
            {
              do: 'Read the notice in the shop window',
              ask: '“Chiuso per ferie dal 10 al 25 agosto. Riapriamo lunedì 26.” When does the shop reopen?',
              replies: ['August 10', 'August 25', 'August 26'],
              right: 2,
              why: 'Riapriamo means “we reopen.” It reopens on Monday the 26th. The 10th and the 25th are the first and last closed days.',
            },
            {
              do: 'Read the sign at the park gate',
              ask: '“Vietato l’ingresso ai cani.” Who may not come in?',
              replies: ['Dogs', 'Children', 'Cars'],
              right: 0,
              why: 'Cani is dogs: think “canine.” Vietato l’ingresso means entry forbidden.',
            },
            { do: 'Read the yellow sign by the wet floor', see: '“Attenzione: pavimento scivoloso.” Pavimento is floor, like English “pavement,” and scivoloso means slippery. Caution: slippery floor.' },
          ],
          record: 'Write the Italian for no smoking, push, pull and closed on Sundays, from memory.',
          after: 'Four signs, four orders. A foreign street is much less foreign now.',
        },
      },
      {
        say: 'Now the menu. A real Italian meal comes in courses, and the menu follows the order of the meal. Nobody has to eat every course.',
        board: {
          title: 'The menu in order',
          lines: [
            'Antipasto: a small start (bruschetta, ham and melon)',
            'Primo: pasta, rice or soup',
            'Secondo: meat or fish · Contorno: a side dish, apart',
            'Dolce: dessert · then il caffè, last',
            'Piatto del giorno = dish of the day',
          ],
        },
      },
      {
        say: 'Each dish tells you how it is made. Alla, al, ai and alle mean “in the style of” or “with.” The cooking word is often at the end.',
        board: {
          title: 'Reading a dish name',
          lines: [
            'spaghetti alle vongole = with clams',
            'risotto ai funghi = with mushrooms',
            'cotoletta alla milanese = breaded, Milan style',
            'al forno = baked · alla griglia = grilled · fritto = fried',
            'in umido = stewed · al sugo = with sauce',
          ],
        },
      },
      { phrase: { text: 'Spaghetti alle vongole.', say: 'spah-GHEHT-tee AHL-leh VOHN-goh-leh', means: 'Spaghetti with clams.' } },
      { say: 'Many places chalk a piatto del giorno on a board. It is not on the printed menu, so ask the waiter: “Che cosa c’è oggi?”' },
      {
        say: 'At the bottom of a menu watch for il coperto. It is a small charge for each person at the table, for the cloth and the bread. It is not a tip.',
        board: {
          title: 'At the bottom of the menu',
          lines: [
            'Il coperto = a charge for each person at the table',
            'Il servizio = service (check if it is included)',
            'Acqua naturale = still · acqua frizzante = fizzy',
            'Vino della casa = house wine',
            'Il conto, per favore = the bill, please',
          ],
        },
      },
      {
        check: {
          ask: 'On a menu, a fish secondo and a contorno each have their own price. What does that mean?',
          replies: ['The side dish comes free with the fish', 'The side dish is a dessert', 'You order and pay for the side dish separately'],
          right: 2,
          why: 'A contorno is a side dish ordered apart: potatoes, a salad, spinach. It is not included in the secondo’s price.',
        },
      },
      { say: 'Tipping is different from the U.S. Check the bill for coperto and servizio first. If the service was good, a little change on the table is plenty.' },
      {
        lab: {
          title: 'The chalkboard menu',
          at: 2,
          intro: 'Come to the trattoria table. Fiammetta has the chalkboard in front of her: four courses, prices in euros, and a coperto of two. Read it with her.',
          steps: [
            { do: 'Read the antipasti', see: 'Bruschetta al pomodoro is toasted bread with tomato. Prosciutto e melone is cured ham with melon. Fiammetta asks: “Per cominciare?” (To start?)' },
            {
              do: 'Find the dish with clams',
              ask: 'Which primo has clams?',
              replies: ['Risotto ai funghi', 'Spaghetti alle vongole', 'Lasagne al forno'],
              right: 1,
              why: 'Vongole are clams. Funghi are mushrooms, and al forno means baked in the oven.',
            },
            {
              do: 'Read the secondi',
              ask: 'Which secondo is cooked on a grill?',
              replies: ['Cotoletta alla milanese', 'Pesce spada alla griglia'],
              right: 1,
              why: 'Alla griglia is on the grill. A cotoletta alla milanese is breaded and fried, and pesce spada is swordfish.',
            },
            {
              do: 'Add up a simple meal',
              ask: 'Spaghetti alle vongole 12, insalata mista 4, coperto 2. What do you pay before drinks?',
              replies: ['16 euros', '18 euros', '20 euros'],
              right: 1,
              why: '12 + 4 + 2 = 18. The coperto counts for one person. Remember to add it.',
            },
            { do: 'Order aloud', see: 'You say: “Per primo gli spaghetti alle vongole, poi la cotoletta, e un’acqua frizzante.” Fiammetta nods: “Ottima scelta!” (Excellent choice!) and pours the water.' },
          ],
          record: 'Plan your own four-course meal from this menu: one dish for each course, in Italian.',
          after: 'You just read a real menu and ordered from it. Italian menus have very few surprises now.',
        },
      },
      { translate: { ask: 'Write in Italian: No smoking.', accept: ['Vietato fumare', 'vietato fumare', 'vietato il fumo', 'divieto di fumo', 'non fumare'], hint: 'vietato + the infinitive of “to smoke”' } },
      { translate: { ask: 'Write in Italian: Closed on Mondays.', accept: ['Chiuso il lunedì', 'chiuso il lunedì', 'chiuso il lunedi', 'chiuso lunedì', 'chiuso di lunedì', 'chiuso tutti i lunedì', 'chiuso ogni lunedì'], hint: 'chiuso + il + the day' } },
      { speak: { text: 'Il conto, per favore.', say: 'eel KOHN-toh pehr fah-VOH-reh', means: 'The bill, please.' } },
      { speak: { text: 'Per secondo, la cotoletta alla milanese.', say: 'pehr seh-KOHN-doh lah koh-toh-LEHT-tah AHL-lah mee-lah-NEH-zeh', means: 'For my main course, the Milan-style cutlet.' } },
      {
        listen: {
          text: 'Il coperto è due euro a persona.',
          ask: 'What is the speaker explaining?',
          replies: ['A drink costs two euros', 'The tip is two euros', 'There is a two-euro charge for each person'],
          right: 2,
          why: 'Il coperto is the per-person table charge. A persona means “per person,” so two people pay four euros.',
        },
      },
      {
        note: {
          prompt: 'In your own words, put the courses of an Italian meal in order and write one dish you would choose for each.',
          example: 'Antipasto: bruschetta. Primo: risotto ai funghi. Secondo: pesce spada alla griglia. Contorno: insalata. Dolce: tiramisù.',
        },
      },
      { pause: 'Domande? Any questions about signs, hours or the menu? Ask me, hold V to talk or type it.' },
      { say: 'Next time you read the news. The headlines have their own tricks, and so do the words that look English but are not.' },
    ],
    recap: [
      'Signs use the bare infinitive or vietato: spingere, tirare, vietato fumare. Read chiuso, aperto and per ferie before you walk to a door.',
      'Hours: lun–ven 9–13 e 15–19 means the lunch break is closed. Feriale is a weekday, festivo is a Sunday or holiday.',
      'A menu runs antipasto, primo, secondo with a separate contorno, dolce. Alla, al and ai tell you how it is made or what it comes with.',
      'Il coperto is a per-person table charge, not a tip. Check coperto and servizio on the bill.',
    ],
    words: [
      { term: 'vietato', means: 'forbidden', say: 'vyeh-TAH-toh' },
      { term: 'chiuso', means: 'closed', say: 'KYOO-zoh' },
      { term: 'aperto', means: 'open', say: 'ah-PEHR-toh' },
      { term: 'spingere', means: 'to push (on a door)', say: 'SPEEN-jeh-reh' },
      { term: 'tirare', means: 'to pull (on a door)', say: 'tee-RAH-reh' },
      { term: 'orario', means: 'hours, timetable', say: 'oh-RAH-ryoh' },
      { term: 'ferie', means: 'holidays (time off)', say: 'FEH-ryeh' },
      { term: 'primo', means: 'first course (pasta, rice, soup)', say: 'PREE-moh' },
      { term: 'secondo', means: 'second course (meat or fish)', say: 'seh-KOHN-doh' },
      { term: 'contorno', means: 'side dish', say: 'kohn-TOHR-noh' },
      { term: 'dolce', means: 'dessert', say: 'DOHL-cheh' },
      { term: 'il coperto', means: 'per-person table charge', say: 'eel koh-PEHR-toh' },
      { term: 'al forno', means: 'baked in the oven', say: 'ahl FOHR-noh' },
      { term: 'alla griglia', means: 'grilled', say: 'AHL-lah GREE-lyah' },
    ],
    homework: {
      deed: 'Read a real Italian menu and plan a four-course meal',
      how: 'Search for the menu of any restaurant in an Italian city. Pick one dish for each course. Before you look anything up, write what you think each dish contains from its name. Then check the words you could not guess. Add up your total, including the coperto.',
      link: 'https://www.wordreference.com/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'ital301-2',
    title: 'The news: headlines, cognates and falsi amici',
    minutes: 14,
    goals: [
      'Decode a headline and say who did what',
      'Use cognate patterns to guess words, and avoid the false friends',
      'Pull the main points out of a short article',
    ],
    steps: [
      {
        say: 'Ciao! Signor Tullio’s newsstand is behind you. Today you read the news in Italian, and you will see how much of it you already know.',
        board: {
          title: 'ITAL 301 · Lesson 2: The news',
          lines: [
            'The paper and its sections',
            'Headlines: a shorthand with rules',
            'Cognates: words that match English',
            'Falsi amici: words that only look the same',
            'Skimming an article for its main points',
          ],
        },
      },
      { say: 'The newsstand is l’edicola. A daily paper is un quotidiano. The front page is la prima pagina, and the big words on it are i titoli, the headlines.' },
      { phrase: { text: 'Compro il giornale all’edicola.', say: 'KOHM-proh eel johr-NAH-leh ahl-leh-DEE-koh-lah', means: 'I buy the paper at the newsstand.' } },
      {
        say: 'A paper is divided into sections. Knowing them tells you what a story is about before you read a line.',
        board: {
          title: 'The sections',
          lines: [
            'Cronaca = local news and crime',
            'Politica · Esteri (foreign news) · Economia',
            'Cultura · Spettacoli (shows and films)',
            'Sport · Meteo (weather)',
            'La notizia = a piece of news',
          ],
        },
      },
      {
        say: 'A headline is written in shorthand. It drops small words, and it bends the tenses. Learn five rules and you can read almost any of them.',
        board: {
          title: 'Headline shorthand',
          lines: [
            'Present tense = recent news: Il governo approva la legge.',
            'A lone participle says it was done: Approvata la nuova legge.',
            'A colon splits topic from news: Sciopero: treni fermi',
            'Short words rule: stop, via libera (green light), boom',
            'Few small words: Treni fermi, caos in stazione.',
          ],
        },
      },
      { say: 'Italian headlines love English words like stop and boom. Those are loanwords: Italian borrowed them, and you already know them.' },
      { phrase: { text: 'Il governo approva la legge.', say: 'eel goh-VEHR-noh ahp-PROH-vah lah LEHJ-jeh', means: 'The government passes the law.' } },
      { phrase: { text: 'Sciopero dei treni: ritardi in tutta Italia.', say: 'SHOH-peh-roh day TREH-nee: ree-TAHR-dee een TOOT-tah ee-TAH-lyah', means: 'Train strike: delays across Italy.' } },
      {
        check: {
          ask: 'A headline reads: “Approvata la nuova legge sul lavoro.” What happened?',
          replies: ['A new law about work was passed', 'A new law about work was canceled', 'Someone approved a new job', 'A strike was announced'],
          right: 0,
          why: 'A participle alone, approvata, says the thing was done. Legge is law and lavoro is work. The words match the pattern: a new law was passed.',
        },
      },
      {
        say: 'Here is the good news. English and Italian share thousands of words from Latin. A few endings turn English into Italian almost every time.',
        board: {
          title: 'Cognate patterns',
          lines: [
            '-tion → -zione: informazione, situazione',
            '-ty → -tà: città, università, qualità',
            '-ous → -oso: famoso, nervoso',
            '-ly → -mente: finalmente, probabilmente',
            '-ment → -mento: momento, documento',
          ],
        },
      },
      { speak: { text: 'La situazione è importante.', say: 'lah seet-wah-TSYOH-neh EH eem-pohr-TAHN-teh', means: 'The situation is important.' } },
      {
        check: {
          ask: 'You see “finalmente” in a headline. Which English word does the pattern give you?',
          replies: ['finale', 'fine', 'finally', 'financial'],
          right: 2,
          why: 'The ending -mente is English -ly, so finalmente is finally. The other words share a root but not the pattern.',
        },
      },
      {
        say: 'Now the traps. Some words look English and are not. They are falsi amici, false friends, and they are the most common mistake in reading.',
        board: {
          title: 'Falsi amici',
          lines: [
            'parenti = relatives (parents are genitori)',
            'camera = room (a camera is una macchina fotografica)',
            'libreria = bookstore (a library is una biblioteca)',
            'morbido = soft, not morbid',
            'attualmente = at present, not “actually” (in realtà)',
          ],
        },
      },
      { say: 'More traps: eventualmente means possibly, not eventually. Simpatico is nice, rumore is noise, and educato means polite, not educated.' },
      {
        check: {
          ask: 'Which sentence is translated correctly?  “Chiamo i miei parenti a Natale.”',
          replies: ['I call my parents at Christmas', 'I call my relatives at Christmas', 'I call my neighbors at Christmas'],
          right: 1,
          why: 'Parenti are relatives, all your family. For your mother and father you need genitori. English “parents” is the trap.',
        },
      },
      {
        say: 'Last tool: how to read an article. You do not need every word. Read the headline, then the first paragraph, then hunt the numbers and names.',
        board: {
          title: 'Skimming an article',
          lines: [
            '1. Headline: what is the topic?',
            '2. First paragraph: chi, che cosa, dove, quando',
            '3. Numbers and names: the facts',
            '4. Unknown word? Guess from its root, read on',
            '5. Never translate word for word',
          ],
        },
      },
      { phrase: { text: 'Chi, che cosa, dove, quando?', say: 'KEE, keh KOH-zah, DOH-veh, KWAHN-doh', means: 'Who, what, where, when?' } },
      { say: 'News also quotes people. A verb like dice, “says,” or ha dichiarato, “declared,” tells you who is speaking. Spot the speaker first.' },
      { say: 'Signor Tullio has today’s paper open on a story. Go to the newsstand and read it his way.' },
      {
        lab: {
          title: 'The newsstand: a strike in the news',
          at: 1,
          intro: 'Come to the newsstand. Signor Tullio has a story marked with a pencil. Read it the way a quick reader does: headline, first paragraph, numbers.',
          steps: [
            { do: 'Read the headline', see: 'Tullio taps: “Sciopero dei treni: venerdì stop di 24 ore.” Sciopero is a strike. Stop, the English word, is common in Italian headlines.' },
            {
              do: 'Find the when',
              ask: 'The text says “Venerdì prossimo i treni si fermeranno.” When will the trains stop?',
              replies: ['Next Friday', 'Next Monday', 'Today'],
              right: 0,
              why: 'Venerdì prossimo is next Friday. Si fermeranno is the futuro of fermarsi, “to stop,” from ITAL 202.',
            },
            {
              do: 'Find the number',
              ask: 'It says “per ventiquattro ore.” How long will the trains stop?',
              replies: ['Four hours', 'Two days', 'Twenty-four hours'],
              right: 2,
              why: 'Ventiquattro is 24, and ore are hours. A day’s worth of trains, stopped.',
            },
            {
              do: 'Beware a false friend',
              ask: 'A box says “Attualmente il servizio è regolare.” What does it say?',
              replies: ['Actually, the service is regular', 'At the moment the service is running normally', 'Eventually the service will be regular'],
              right: 1,
              why: 'Attualmente means at present, not “actually.” The trains run normally for now, until the strike.',
            },
            {
              do: 'Read the advice',
              ask: '“I viaggiatori sono invitati a controllare gli orari sul sito.” What are travelers asked to do?',
              replies: ['Check the timetable on the website', 'Stay home all week', 'Call the union'],
              right: 0,
              why: 'Controllare gli orari is check the timetable. Sito is website, and viaggiatori are travelers: a cognate.',
            },
          ],
          record: 'Write the story’s who, what, where and when in English, in one sentence.',
          after: 'You pulled the whole story out of a headline and a few lines. That is what real readers do every morning.',
        },
      },
      { translate: { ask: 'Write in Italian: the newsstand', accept: ['l’edicola', 'l\'edicola', 'ledicola', 'edicola', 'un’edicola', 'un\'edicola'], hint: 'e-di-co-la, with l’ in front' } },
      { translate: { ask: 'Write in Italian: my relatives (not parents!)', accept: ['i miei parenti', 'miei parenti', 'i parenti', 'parenti'], hint: 'not genitori: the false friend' } },
      { speak: { text: 'Gli esteri e lo sport sono le mie sezioni preferite.', say: 'lyee EH-steh-ree eh loh SPOHRT SOH-noh leh MEE-eh seh-TSYOH-nee preh-feh-REE-teh', means: 'Foreign news and sport are my favorite sections.' } },
      { speak: { text: 'Attualmente il servizio è regolare.', say: 'aht-too-ahl-MEHN-teh eel sehr-VEE-tsyoh EH reh-goh-LAH-reh', means: 'At the moment the service is normal.' } },
      {
        listen: {
          text: 'Maltempo al Nord: allerta per le piogge.',
          ask: 'What is the headline about?',
          replies: ['Sunny weather in the north', 'Bad weather and rain warnings in the north', 'A strike in the south'],
          right: 1,
          why: 'Maltempo is bad weather, allerta an alert, and piogge rain. Al Nord means in the north.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why is “parenti” a trap for an English speaker, and how do you say “parents” in Italian?',
          look: ['relatives', 'parents', 'genitori', 'false friend'],
          model: 'Parenti looks like “parents,” but it means relatives, the whole family. Parents, mother and father, are genitori. It is a false friend, a falso amico.',
        },
      },
      { pause: 'Domande? Any questions about headlines, cognates or false friends? Ask me, hold V to talk or type it.' },
      { say: 'Next time you read what people send each other: text messages, ads and the formal email. Different register, same Italian.' },
    ],
    recap: [
      'Headlines use the present for recent news, a lone participle for something done, and a colon between topic and news.',
      'Cognate patterns: -tion is -zione, -ty is -tà, -ous is -oso, -ly is -mente, -ment is -mento. They let you guess a lot.',
      'False friends: parenti is relatives, camera is room, libreria is a bookstore, attualmente is at present.',
      'To skim an article: headline, first paragraph for who, what, where and when, then numbers and names. Do not translate word for word.',
    ],
    words: [
      { term: 'il giornale', means: 'the newspaper', say: 'eel johr-NAH-leh' },
      { term: 'l’edicola', means: 'the newsstand', say: 'leh-DEE-koh-lah' },
      { term: 'il titolo', means: 'the headline, the title', say: 'eel TEE-toh-loh' },
      { term: 'il quotidiano', means: 'the daily paper', say: 'eel kwoh-tee-DYAH-noh' },
      { term: 'lo sciopero', means: 'the strike', say: 'loh SHOH-peh-roh' },
      { term: 'la notizia', means: 'a piece of news', say: 'lah noh-TEET-syah' },
      { term: 'i parenti', means: 'relatives', say: 'ee pah-REHN-tee' },
      { term: 'i genitori', means: 'parents', say: 'ee jeh-nee-TOH-ree' },
      { term: 'la camera', means: 'room', say: 'lah KAH-meh-rah' },
      { term: 'la libreria', means: 'bookstore', say: 'lah lee-breh-REE-ah' },
      { term: 'la biblioteca', means: 'library', say: 'lah bee-blyoh-TEH-kah' },
      { term: 'attualmente', means: 'at present', say: 'aht-too-ahl-MEHN-teh' },
      { term: 'in realtà', means: 'actually', say: 'een reh-ahl-TAH' },
    ],
    homework: {
      deed: 'Read ten real Italian headlines and decode five of them',
      how: 'Open an Italian news site. Copy ten headlines. For five of them write who did what, where and when in English. Circle every cognate you recognized and write down one word you guessed from its root. If you meet a possible false friend, check it in a dictionary.',
      link: 'https://www.ansa.it/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'ital301-3',
    title: 'Texts, ads and a formal email',
    minutes: 14,
    goals: [
      'Read text messages, their shorthand and their sign-offs',
      'Read ads and notices such as affittasi and cercasi',
      'Read a formal email, and answer it with Gentile … Cordiali saluti',
    ],
    steps: [
      {
        say: 'Ciao! Today you read three kinds of writing in one lesson: a friend’s text, an ad, and a formal email. They sound like three different languages.',
        board: {
          title: 'ITAL 301 · Lesson 3: Texts, ads, email',
          lines: [
            'Text messages: shorthand and sign-offs',
            'Ads: offerta, saldi, affittasi, cercasi',
            'The formal email: Gentile … Cordiali saluti',
            'Writing a reply with Lei',
          ],
        },
      },
      { say: 'Texts are written the way people talk: short, quick, with tu, and with shorthand that is not in the dictionary. Fiammetta has her phone on the table.' },
      {
        say: 'Italians shorten words when they text. Learn these five. They are informal, so never use them in an email to a professor.',
        board: {
          title: 'Text shorthand',
          lines: [
            'x favore = per favore',
            'cmq = comunque (anyway)',
            'nn = non · xké = perché (why, because)',
            'tvb = ti voglio bene (love you, to friends and family)',
            'a dopo · a stasera = see you later · tonight',
          ],
        },
      },
      { say: 'Ti voglio bene is warm affection, for friends and family. Ti amo is romantic love and much stronger, so do not say it lightly.' },
      { phrase: { text: 'Ci vediamo stasera, ok?', say: 'chee veh-DYAH-moh stah-SEH-rah, OH-kay', means: 'See you tonight, OK?' } },
      {
        say: 'Here are the phrases you meet in nearly every chat. Most use verbs you already know, in the present.',
        board: {
          title: 'Words in texts',
          lines: [
            'Sono in ritardo, arrivo tra dieci minuti.',
            'Sono sotto casa. = I’m downstairs, outside.',
            'Tranquillo! · Figurati! = No worries · Don’t mention it',
            'Dai! = Come on! · Ci sentiamo = we’ll talk',
            'Baci · Un abbraccio = kisses · a hug (to friends)',
          ],
        },
      },
      { speak: { text: 'Sono in ritardo, arrivo tra dieci minuti.', say: 'SOH-noh een ree-TAHR-doh, ahr-REE-voh trah DYEH-chee mee-NOO-tee', means: 'I’m late, I’ll be there in ten minutes.' } },
      {
        check: {
          ask: 'Giulia texts: “Scusa, sono in ritardo, arrivo tra dieci minuti!” What does she mean?',
          replies: ['She is outside your door', 'She is running late and will arrive in ten minutes', 'She has canceled'],
          right: 1,
          why: 'Sono in ritardo is I’m late, and arrivo tra dieci minuti is I’ll be there in ten minutes. Sono sotto casa would mean she is outside.',
        },
      },
      {
        say: 'Now the ads. Ads and notices use a short, official style. A very common trick is a verb plus si at the end: affittasi, vendesi, cercasi.',
        board: {
          title: 'Ads and notices',
          lines: [
            'Offerta = special offer · Sconto = discount',
            'Saldi = the seasonal sales',
            'Affittasi = for rent · Vendesi = for sale',
            'Cercasi = wanted',
            'arredato = furnished · spese incluse = bills included',
          ],
        },
      },
      { say: 'Affittasi means “is rented,” vendesi “is sold,” cercasi “is sought.” It is the passive si, as in si parla italiano, “Italian is spoken.”' },
      { phrase: { text: 'Affittasi camera arredata, 400 euro al mese.', say: 'ahf-FEET-tah-zee KAH-meh-rah ahr-reh-DAH-tah, kwaht-troh-CHEHN-toh EH-oo-roh ahl MEH-zeh', means: 'Furnished room for rent, 400 euros a month.' } },
      {
        check: {
          ask: 'An ad says: “Vendesi bicicletta, 80 euro, come nuova.” What is advertised?',
          replies: ['A bicycle to rent', 'A bicycle wanted', 'A bicycle for sale'],
          right: 2,
          why: 'Vendesi is for sale. For rent would be affittasi, and wanted would be cercasi. Come nuova means like new.',
        },
      },
      {
        say: 'Last, the formal email. It is written to Lei, with titles and fixed phrases. The pattern is the same every time, so you can copy it.',
        board: {
          title: 'The formal email',
          lines: [
            'Oggetto: Iscrizione al corso (the subject line)',
            'Gentile Signor Neri, · Gentile Dottoressa Bianchi,',
            'Le scrivo per… · La ringrazio per… · In allegato trova…',
            'Resto in attesa di una Sua risposta.',
            'Cordiali saluti, (or the very formal Distinti saluti,)',
          ],
        },
      },
      { phrase: { text: 'Le scrivo per chiedere un’informazione.', say: 'leh SKREE-voh pehr KYEH-deh-reh oon een-fohr-mah-TSYOH-neh', means: 'I am writing to ask for some information.' } },
      { phrase: { text: 'La ringrazio per la Sua richiesta.', say: 'lah reen-GRAHT-syoh pehr lah SOO-ah ree-KYEH-stah', means: 'Thank you for your request.' } },
      { say: 'Gentile means kind. It is the standard opening: Gentile, title, surname. Egregio is older and stiff. Buongiorno also works for a quick email.' },
      { say: 'In a formal letter, Lei words are often written with a capital letter: Le, La, Sua. It is a courtesy. In a text nobody does it.' },
      { say: 'The language school has sent an email to Mr. Neri, and there is a printed copy at the demonstration table. Read it, then answer it.' },
      {
        lab: {
          title: 'Reading and answering a formal email',
          at: 0,
          intro: 'Come to the demonstration table. This email came from a language school. Read it line by line, and then you will write the reply.',
          steps: [
            { do: 'Read the subject and greeting', see: 'It says: “Oggetto: Iscrizione al corso di italiano. Gentile signor Neri, La ringrazio per la Sua richiesta.” Signed Chiara Bellini, secretary.' },
            {
              do: 'Read the schedule',
              ask: '“Le lezioni sono il lunedì e il mercoledì dalle 18 alle 20.” When are the lessons?',
              replies: ['Mondays and Wednesdays, 6 to 8 PM', 'Mondays and Fridays, 6 to 8 AM', 'Every day at 8 PM'],
              right: 0,
              why: 'Il lunedì e il mercoledì is Mondays and Wednesdays. Dalle 18 alle 20 is 6 to 8 PM.',
            },
            {
              do: 'Read what he must do',
              ask: '“Le chiedo di compilare il modulo entro venerdì.” (modulo = form) What must he do by Friday?',
              replies: ['Pay the fee', 'Call the school', 'Fill in the form'],
              right: 2,
              why: 'Compilare is to fill in, a form, and entro means by or before. The sender asks for the form by Friday.',
            },
            {
              do: 'Look at the capital letter',
              ask: 'The email says “la Sua richiesta,” with a capital S. Why?',
              replies: ['It starts a sentence', 'It is a name', 'It is the polite Lei: “your”'],
              right: 2,
              why: 'Sua with a capital is the polite “your,” used for someone addressed as Lei. Lowercase sua is just his or her.',
            },
            {
              do: 'Choose the sign-off',
              ask: 'Which closing fits a reply to the school’s secretary?',
              replies: ['Ciao e baci,', 'A dopo!', 'Cordiali saluti,'],
              right: 2,
              why: 'Cordiali saluti is the standard polite closing. Ciao e baci and a dopo are for friends.',
            },
          ],
          record: 'Write the email’s four parts in English: subject, greeting, request, closing.',
          after: 'You read a formal email from top to bottom. Now answer it.',
        },
      },
      {
        code: {
          title: 'Reply to the school',
          kind: 'write',
          prompt: 'Write the reply as Mr. Neri to the secretary, Chiara Bellini. Greet her formally, thank her, say you will send the form (il modulo) by Friday, and close politely. Use Lei.',
          starter: 'Gentile dottoressa Bellini,\n\n',
          tests: [
            { name: 'Between 25 and 90 words', words: [25, 90] },
            { name: 'Opens with Gentile', uses: '^\\s*Gentile', flags: 'i' },
            { name: 'Thanks her (ringrazio or grazie)', uses: 'ringrazi|grazie', flags: 'i' },
            { name: 'Mentions the form (modulo)', uses: 'modulo', flags: 'i' },
            { name: 'Gives the day: venerdì', uses: 'venerd[ìi]', flags: 'i' },
            { name: 'Closes with Cordiali saluti or Distinti saluti', uses: '(Cordiali|Distinti) saluti', flags: 'i' },
            { name: 'At least three sentences', sentences: [3, 8] },
          ],
          hints: [
            'Start with “Gentile dottoressa Bellini,” then thank her: “La ringrazio per la Sua email.”',
            'Say what you will do: “Compilerò il modulo di iscrizione e lo manderò entro venerdì.”',
            'End with “Resto a Sua disposizione per qualsiasi domanda.” and then “Cordiali saluti,” and your name.',
          ],
          solution: 'Gentile dottoressa Bellini,\n\nLa ringrazio per la Sua email e per le informazioni sul corso. Compilerò il modulo di iscrizione e lo manderò entro venerdì. Resto a Sua disposizione per qualsiasi domanda.\n\nCordiali saluti,\nMarco Neri',
          review: 'A good reply is formal and complete: Gentile + title + surname, thanks, the one thing promised by a day, a polite closing, and Lei throughout.',
          after: 'Gentile, ringrazio, the day, the closing. That is a real formal email, and you can reuse the frame forever.',
        },
      },
      { translate: { ask: 'Write in Italian: Dear Mrs. Verdi (the email opening)', accept: ['Gentile signora Verdi', 'gentile signora verdi', 'gentilissima signora verdi', 'egregia signora verdi', 'gentile sig.ra verdi'], hint: 'Gentile + signora + the surname' } },
      { translate: { ask: 'Write in Italian: Best regards (the formal closing)', accept: ['Cordiali saluti', 'cordiali saluti', 'distinti saluti', 'cordialmente'], hint: 'two words: cordiali …' } },
      { speak: { text: 'Gentile signora Verdi, La ringrazio per la Sua email.', say: 'jehn-TEE-leh seen-YOH-rah VEHR-dee, lah reen-GRAHT-syoh pehr lah SOO-ah EE-mayl', means: 'Dear Mrs. Verdi, thank you for your email.' } },
      { speak: { text: 'Cordiali saluti.', say: 'kohr-DYAH-lee sah-LOO-tee', means: 'Best regards.' } },
      {
        listen: {
          text: 'Cercasi cameriere per ristorante in centro.',
          ask: 'What is this ad?',
          replies: ['A waiter is wanted for a downtown restaurant', 'A restaurant is for sale downtown', 'A table is free tonight'],
          right: 0,
          why: 'Cercasi is wanted, cameriere is a waiter, and in centro is downtown. It is a job ad.',
        },
      },
      {
        note: {
          prompt: 'Write a three-line text to a friend in Italian: say you are late, when you will arrive, and sign off with a friendly closing.',
          example: 'Scusa, sono in ritardo! Arrivo tra venti minuti. A dopo, un abbraccio!',
        },
      },
      { pause: 'Domande? Any questions about texts, ads or the email? Ask me, hold V to talk or type it.' },
      { say: 'Next time you leave the page: a real story, with a new tense, the passato remoto. The one your fairy tales were written in.' },
    ],
    recap: [
      'Texts are short and use tu. Shorthand: x, cmq, nn, xké, tvb. Common bits: sono in ritardo, a dopo, tranquillo, figurati, baci.',
      'Ads use a verb plus si: affittasi (for rent), vendesi (for sale), cercasi (wanted). Offerta, sconto and saldi mean offer, discount and sales.',
      'A formal email: Oggetto, Gentile + title + surname, Le scrivo per, La ringrazio, in allegato, then Cordiali saluti.',
      'In a formal email Lei, Le, La and Sua may take capitals. In a text, never use the shorthand with a professor.',
    ],
    words: [
      { term: 'oggetto', means: 'subject (of an email)', say: 'ohd-JEHT-toh' },
      { term: 'gentile', means: 'dear, kind', say: 'jehn-TEE-leh' },
      { term: 'in allegato', means: 'attached', say: 'een ahl-leh-GAH-toh' },
      { term: 'cordiali saluti', means: 'best regards', say: 'kohr-DYAH-lee sah-LOO-tee' },
      { term: 'la ringrazio', means: 'thank you (Lei)', say: 'lah reen-GRAHT-syoh' },
      { term: 'affittasi', means: 'for rent', say: 'ahf-FEET-tah-zee' },
      { term: 'vendesi', means: 'for sale', say: 'VEHN-deh-zee' },
      { term: 'cercasi', means: 'wanted', say: 'CHEHR-kah-zee' },
      { term: 'lo sconto', means: 'discount', say: 'loh SKOHN-toh' },
      { term: 'i saldi', means: 'the seasonal sales', say: 'ee SAHL-dee' },
      { term: 'arredato', means: 'furnished', say: 'ahr-reh-DAH-toh' },
      { term: 'a dopo', means: 'see you later', say: 'ah DOH-poh' },
      { term: 'figurati', means: 'don’t mention it', say: 'fee-GOO-rah-tee' },
    ],
    homework: {
      deed: 'Write a formal Italian email asking a hotel for a room',
      how: 'Write an email in Italian to an imagined hotel in Italy. Include Oggetto, Gentile…, Le scrivo per chiedere se avete una camera doppia dal… al…, a question about the price, a thank-you, and Cordiali saluti. Check each part against today’s frame. You do not have to send it. Read it aloud once.',
      link: 'https://www.wordreference.com/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'ital301-4',
    title: 'A page of a story: meeting the passato remoto',
    minutes: 14,
    goals: [
      'Recognize the passato remoto by its endings',
      'Read a page of a story, telling events from background',
      'Know the key irregular forms: fu, ebbe, disse, fece, vide, venne',
    ],
    steps: [
      {
        say: 'Buongiorno! Dante is on the wall, and he would be proud. Today you open a story, the kind Italians read as children and as adults.',
        board: {
          title: 'ITAL 301 · Lesson 4: A page of a story',
          lines: [
            'The passato remoto: what it is and where you meet it',
            'How to recognize it: -ò, -ì, -rono',
            'The irregulars: fu, ebbe, disse, fece',
            'Reading a fairy tale: events and background',
          ],
        },
      },
      { say: 'Open any Italian novel and the past looks strange. It is not ho mangiato. It is mangiò. The new tense is the passato remoto, the remote past.' },
      {
        say: 'Where do you meet it? In books, fairy tales and history. In speech it depends on the place, and you should say it much less than you read it.',
        board: {
          title: 'Where you meet the passato remoto',
          lines: [
            'Novels, fairy tales and history books',
            'Spoken: more in the South and Tuscany',
            'In the North, people say the passato prossimo',
            'You will read it a lot. You will say it little.',
            'Everybody understands ho mangiato',
          ],
        },
      },
      {
        say: 'Recognize it by the endings. Here are two models. Notice the accents: they fall on the end for lui and lei, and the loro form ends in -rono.',
        board: {
          title: 'Passato remoto: regular forms',
          lines: [
            'parlare → parlai · parlasti · parlò',
            '         parlammo · parlaste · parlarono',
            'dormire → dormii · dormisti · dormì',
            '         dormimmo · dormiste · dormirono',
            '-ere: credei · credesti · credé · crederono (or credettero)',
          ],
        },
      },
      { phrase: { text: 'Il re parlò, e tutti ascoltarono.', say: 'eel REH pahr-LOH, eh TOOT-tee ahs-kohl-TAH-roh-noh', means: 'The king spoke, and everyone listened.' } },
      { say: 'Two cues are enough. An accented -ò or -ì at the end means he or she did it. -rono, or -ero in the irregulars, means they did it. Look for them first.' },
      { say: 'Beware: parlò is he spoke, and parlerò is I will speak. They look close, so read the whole word and the context.' },
      {
        check: {
          ask: 'Which sentence is in the passato remoto?',
          replies: ['Maria ha aperto la porta.', 'Maria apriva la porta.', 'Maria aprì la porta.'],
          right: 2,
          why: 'Aprì is the passato remoto of aprire, lui or lei. Ha aperto is the passato prossimo, and apriva is the imperfetto.',
        },
      },
      {
        say: 'Common verbs are irregular mostly in io, lui or lei, and loro. Tu, noi and voi are regular (except essere: fosti, fummo, foste). Learn lui and loro.',
        board: {
          title: 'Irregulars: lui/lei and loro',
          lines: [
            'essere → fu, furono · avere → ebbe, ebbero',
            'fare → fece, fecero · dire → disse, dissero',
            'vedere → vide, videro · venire → venne, vennero',
            'prendere → prese, presero · volere → volle, vollero',
            'io: fui, ebbi, feci, dissi, vidi, venni, presi, volli',
          ],
        },
      },
      { phrase: { text: 'La principessa aprì la porta ed entrò.', say: 'lah preen-chee-PEHS-sah ah-PREE lah POHR-tah ehd ehn-TROH', means: 'The princess opened the door and went in.' } },
      { say: 'Andare is regular: andò, andarono. You will see fu a lot: Fu una notte lunga. And ebbe paura, he was afraid, appears in every fairy tale.' },
      { phrase: { text: 'Fu una notte lunga, e il re ebbe paura.', say: 'foo OO-nah NOHT-teh LOON-gah, eh eel REH EHB-beh PAH-oo-rah', means: 'It was a long night, and the king was afraid.' } },
      {
        check: {
          ask: 'What is the passato remoto of “dire,” for lui or lei?',
          replies: ['disse', 'ha detto', 'diceva', 'dirà'],
          right: 0,
          why: 'Dire is irregular: disse for lui or lei, dissero for loro. Ha detto is the passato prossimo, diceva the imperfetto, and dirà the futuro.',
        },
      },
      {
        say: 'Same logic as ITAL 201. Events, one after another, take the remoto. The scene stays in the imperfetto. Only the prossimo becomes the remoto.',
        board: {
          title: 'A story uses two tenses',
          lines: [
            'Remoto: what happened (events, one after another)',
            'Imperfetto: what it was like (scene, habits)',
            'C’era una volta = once upon a time',
            'E vissero felici e contenti = and they lived happily ever after',
            'Same logic as ITAL 201: prossimo becomes remoto',
          ],
        },
      },
      { say: 'Now a real page. I wrote it for you in the style of a fairy tale. At the lectern, read it a sentence at a time. Look for events first.' },
      {
        lab: {
          title: 'A page of a fairy tale',
          at: 0,
          intro: 'Come to the demonstration table. A book lies open on the lectern, a fairy tale. Read it a sentence at a time and sort the tenses.',
          steps: [
            { do: 'Read the first sentence', see: '“C’era una volta un mugnaio che aveva tre figli.” C’era and aveva are imperfetto: the scene. A mugnaio is a miller, a man who grinds flour.' },
            {
              do: 'Find the events',
              ask: '“Quando morì, lasciò al più giovane soltanto un gatto.” Which two verbs are the events?',
              replies: ['morì and lasciò', 'era and aveva', 'soltanto and gatto'],
              right: 0,
              why: 'Morì and lasciò end in accented -ì and -ò: the passato remoto, from morire and lasciare. The miller died, then he left a cat.',
            },
            { do: 'Read what the cat says', see: '“Il ragazzo era triste, ma il gatto gli disse: «Non preoccuparti. Dammi un paio di stivali e vedrai.»” Era describes the mood; disse, from dire, is the event. Stivali are boots.' },
            {
              do: 'Find the infinitive',
              ask: 'In “il gatto partì verso il castello,” what is the infinitive of partì?',
              replies: ['partare', 'partire', 'parlare'],
              right: 1,
              why: 'An accented -ì at the end belongs to an -ire verb: partì comes from partire. An -are verb would end in -ò.',
            },
            {
              do: 'Separate scene from event',
              ask: 'Which sentence is background, not an event?',
              replies: ['Il ragazzo era triste.', 'Il ragazzo comprò gli stivali.', 'Il gatto partì verso il castello.'],
              right: 0,
              why: 'Era triste describes how the boy felt: imperfetto, background. Comprò and partì are events, in the passato remoto.',
            },
          ],
          record: 'Copy three passato remoto verbs from the page and write each one’s infinitive.',
          after: 'You read a page of a story and kept the events and the scene apart. That is what a reader of Italian does.',
        },
      },
      { say: 'In conversation, use the passato prossimo, as in ITAL 201. Keep the remoto for reading, and for tales told in the South or in Tuscany.' },
      { phrase: { text: 'Il gatto partì verso il castello.', say: 'eel GAHT-toh pahr-TEE VEHR-soh eel kah-STEHL-loh', means: 'The cat set off toward the castle.' } },
      { translate: { ask: 'Write in Italian: Once upon a time there was a king.', accept: ['C’era una volta un re.', 'c’era una volta un re', 'c\'era una volta un re', 'cera una volta un re'], hint: 'c’era + una volta + un re' } },
      { translate: { ask: 'Write the passato remoto of “andare” for lui or lei:', accept: ['andò', 'ando'], hint: 'andare is regular: andai, andasti, …' } },
      { translate: { ask: 'Write the passato remoto of “essere” for loro (they were):', accept: ['furono'], hint: 'it starts with fu-' } },
      { speak: { text: 'C’era una volta un mugnaio.', say: 'CHEH-rah OO-nah VOHL-tah oon moo-NYAH-yoh', means: 'Once upon a time there was a miller.' } },
      { speak: { text: 'E vissero felici e contenti.', say: 'eh VEES-seh-roh feh-LEE-chee eh kohn-TEHN-tee', means: 'And they lived happily ever after.' } },
      { speak: { text: 'Il gatto disse: «Non preoccuparti.»', say: 'eel GAHT-toh DEES-seh: nohn preh-ohk-koo-PAHR-tee', means: 'The cat said: “Don’t worry.”' } },
      {
        listen: {
          text: 'Il cavaliere arrivò al castello e vide un drago.',
          ask: 'What did the knight see?',
          replies: ['A castle', 'A king', 'A dragon'],
          right: 2,
          why: 'Vide is the passato remoto of vedere, and drago is a dragon. Arrivò and vide are the two events.',
        },
      },
      {
        explain: {
          ask: 'In your own words: when would you use the passato remoto, and when the passato prossimo?',
          look: ['stories', 'books', 'speech', 'prossimo'],
          model: 'The passato remoto is for reading: novels, fairy tales, history. In speech, especially in the North, people use the passato prossimo. In some places in the South and in Tuscany the remoto is spoken too.',
        },
      },
      { pause: 'Domande? Any questions about the passato remoto or the story? Ask me, hold V to talk or type it.' },
      { say: 'That finishes ITAL 301. You can now read signs, menus, news, texts, emails and a page of a story. Next, ITAL 302: talking.' },
    ],
    recap: [
      'The passato remoto is the tense of books, fairy tales and history. In speech use the passato prossimo, unless the remoto is local.',
      'Recognize it: an accented -ò or -ì at the end is lui or lei, and -rono is loro. Parlò, dormì, parlarono, dormirono.',
      'The key irregulars: fu, furono, ebbe, fece, disse, vide, venne, prese, volle.',
      'In a story, events go in the remoto and the scene stays in the imperfetto. C’era una volta starts it, and e vissero felici e contenti ends it.',
    ],
    words: [
      { term: 'il passato remoto', means: 'the remote past (storybook tense)', say: 'eel pahs-SAH-toh reh-MOH-toh' },
      { term: 'la favola', means: 'the fairy tale, the fable', say: 'lah FAH-voh-lah' },
      { term: 'il romanzo', means: 'the novel', say: 'eel roh-MAHN-dzoh' },
      { term: 'c’era una volta', means: 'once upon a time', say: 'CHEH-rah OO-nah VOHL-tah' },
      { term: 'fu', means: 'was (remoto)', say: 'FOO' },
      { term: 'ebbe', means: 'had (remoto)', say: 'EHB-beh' },
      { term: 'disse', means: 'said (remoto)', say: 'DEES-seh' },
      { term: 'fece', means: 'did, made (remoto)', say: 'FEH-cheh' },
      { term: 'vide', means: 'saw (remoto)', say: 'VEE-deh' },
      { term: 'venne', means: 'came (remoto)', say: 'VEHN-neh' },
      { term: 'vissero', means: 'they lived (remoto)', say: 'VEES-seh-roh' },
      { term: 'il mugnaio', means: 'the miller', say: 'eel moo-NYAH-yoh' },
      { term: 'gli stivali', means: 'the boots', say: 'lyee stee-VAH-lee' },
    ],
    homework: {
      deed: 'Find ten passato remoto verbs in a real Italian story',
      how: 'Read a page of a real Italian fairy tale or of Pinocchio, free online. Copy ten verbs in the passato remoto. For each write its infinitive and what it means. Mark every imperfetto verb you also see. Read the page aloud once.',
      link: 'https://it.wikisource.org/',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'ital301-5',
    title: 'A menu you have never seen: guess, check, pay',
    minutes: 14,
    goals: [
      'Guess an unknown dish from its parts, then check your guess',
      'Read allergen lines and ask about them clearly',
      'Check a bill line by line and catch a mistake politely',
    ],
    steps: [
      {
        say: 'Bentornato! In lesson 1 you learned the courses. Today the menu is longer and stranger, and you must work out dishes you have never seen.',
        board: {
          title: 'ITAL 301 · Lesson 5: A menu you have never seen',
          lines: [
            'Guess a dish from its parts, then check',
            'Allergens and diets: what to read, what to ask',
            'The bill, line by line',
            'Your own checks before you order',
          ],
        },
      },
      { say: 'Nobody knows every dish. Even Italians meet unknown names in another region. The skill is not knowing. It is guessing well, then checking.' },
      {
        say: 'Use the same four steps every time: find the ingredient you know, the cooking word, the shape or place, and then guess. Try it on one dish.',
        board: {
          title: 'Guess from the parts',
          lines: [
            'tagliolini al limone e gamberi',
            'tagliolini = a thin pasta · limone = lemon',
            'gamberi = prawns (shrimp)',
            'So: thin pasta with lemon and prawns',
            'Still unsure? Ask: Che cosa c’è dentro?',
          ],
        },
      },
      { phrase: { text: 'Che cosa c’è dentro?', say: 'keh KOH-zah cheh DEHN-troh', means: 'What is in it?' } },
      { say: 'Notice the order. The word you know comes first and the unknown word can wait, because a guess built on two known words is usually right.' },
      { say: 'Small words change a dish. Con is with, senza is without, ripieno di is stuffed with. They matter most when you eat something you cannot have.' },
      {
        say: 'Here are the little phrases that decide what lands on your plate. Read them slowly, because one word flips the meaning.',
        board: {
          title: 'Words that change the dish',
          lines: [
            'con = with · senza = without',
            'ripieno di = stuffed with',
            'in bianco = plain, with no tomato sauce',
            'al burro e salvia = in butter and sage',
            'in crosta = in a pastry or salt crust',
          ],
        },
      },
      {
        check: {
          ask: 'The menu says “Ravioli ripieni di ricotta e spinaci.” What are the ravioli stuffed with?',
          replies: ['Meat and cheese', 'Ricotta and spinach', 'Fish and lemon'],
          right: 1,
          why: 'Ripieni di means stuffed with. Ricotta is a soft cheese and spinaci is spinach. Meat would be carne and fish would be pesce.',
        },
      },
      { phrase: { text: 'Senza glutine, per favore.', say: 'SEHN-tsah GLOO-tee-neh pehr fah-VOH-reh', means: 'Gluten-free, please.' } },
      { say: 'In the European Union, restaurants must tell you about the main allergens. You may see them listed, or marked with a number or a star.' },
      {
        say: 'Learn the allergen words before you need them. If a word is not on this board, do not guess. Ask the waiter in plain Italian.',
        board: {
          title: 'Allergens and diets',
          lines: [
            'Contiene = contains',
            'Può contenere tracce di = may contain traces of',
            'glutine = gluten · latte = milk · uova = eggs',
            'arachidi = peanuts · frutta a guscio = tree nuts',
            'vegetariano = vegetarian · vegano = vegan',
          ],
        },
      },
      { phrase: { text: 'Sono allergico alle arachidi.', say: 'SOH-noh ahl-LEHR-jee-koh AHL-leh ah-RAH-kee-dee', means: 'I am allergic to peanuts. (A woman says allergica.)' } },
      { phrase: { text: 'Contiene frutta a guscio?', say: 'kohn-TYEH-neh FROOT-tah ah GOO-shoh', means: 'Does it contain tree nuts?' } },
      {
        check: {
          ask: 'The waiter says: “Questo piatto contiene uova.” What does a person with an egg allergy do?',
          replies: ['Eat it: it is only a little', 'Avoid it: it contains eggs', 'Ask for it without salt'],
          right: 1,
          why: 'Contiene means contains, so eggs are in the recipe, not just traces. Uova is eggs. Choose another dish.',
        },
      },
      { speak: { text: 'C’è glutine in questo piatto?', say: 'cheh GLOO-tee-neh een KWEH-stoh PYAHT-toh', means: 'Is there gluten in this dish?' } },
      { say: 'Real allergies are serious. Your Italian is for asking a clear question, not for settling it alone. If the answer is unclear, choose another dish.' },
      { say: 'Three things move a bill: the coperto for each person, the servizio if it is not included, and drinks. Add them yourself, not just the total.' },
      { say: 'Now come to the trattoria table. Fiammetta has a chalkboard menu with the specials, and the bill from a table that just left. Read both.' },
      {
        lab: {
          title: 'The specials and the bill',
          at: 2,
          intro: 'Sit at the checked cloth. The chalkboard has today’s specials and a note below them. Read everything before you answer.',
          steps: [
            { do: 'Read the chalkboard', see: 'Oggi: tagliolini al limone e gamberi, 14 euro. Spigola al forno con patate, 18 euro. A note says: “Può contenere tracce di frutta a guscio.”' },
            {
              do: 'Pick the baked dish',
              ask: 'Which special is cooked in the oven?',
              replies: ['Tagliolini al limone e gamberi', 'Spigola al forno con patate'],
              right: 1,
              why: 'Al forno is baked in the oven. Spigola is sea bass, and the patate are potatoes. The tagliolini are boiled pasta.',
            },
            {
              do: 'Read the allergen note',
              ask: 'You are allergic to walnuts. The note says “Può contenere tracce di frutta a guscio.” What do you do?',
              replies: ['Order it: it is only traces', 'Ask the waiter: walnuts are tree nuts', 'Ask for a discount'],
              right: 1,
              why: 'Frutta a guscio means tree nuts, and walnuts are tree nuts. Traces can still hurt an allergic person, so ask before you order.',
            },
            { do: 'Read the bill', see: '2 primi 24,00 · 1 secondo 18,00 · 1 contorno 5,00 · acqua 3,00 · coperto 2 x 2,00 · servizio incluso.' },
            {
              do: 'Add it up',
              ask: 'What is the total on the bill?',
              replies: ['50 euros', '54 euros', '56 euros'],
              right: 1,
              why: '24 + 18 + 5 + 3 = 50, and the coperto is 2 x 2 = 4, so the total is 54. Servizio incluso means no extra service charge.',
            },
            {
              do: 'Catch a mistake',
              ask: 'A second bill says “coperto 3 x 2,00,” but you were two. What do you say?',
              replies: ['Nothing: pay it', 'Siamo in due, non in tre', 'Il servizio è incluso'],
              right: 1,
              why: 'Siamo in due, non in tre means we are two, not three. Say it calmly and the waiter will fix it. Calm and clear works in any language.',
            },
          ],
          record: 'Write in Italian the question you would ask about an allergen you cannot eat.',
          after: 'You guessed a dish, checked an allergen and caught a bill error. That is what reading a menu is for.',
        },
      },
      { translate: { ask: 'Write in Italian: I am allergic to peanuts.', accept: ['Sono allergico alle arachidi', 'Sono allergica alle arachidi', 'Ho un’allergia alle arachidi'], hint: 'sono + allergico + a + the peanuts' } },
      { translate: { ask: 'Write in Italian: Is the service included?', accept: ['Il servizio è incluso?', 'Il servizio è compreso?', 'È incluso il servizio?', 'È compreso il servizio?'], hint: 'il servizio + è + one word for “included”' } },
      { speak: { text: 'Siamo in due, non in tre.', say: 'SYAH-moh een DOO-eh nohn een TREH', means: 'We are two, not three.' } },
      { speak: { text: 'Il servizio è incluso?', say: 'eel sehr-VEE-tsyoh EH een-KLOO-zoh', means: 'Is the service included?' } },
      {
        listen: {
          text: 'Può contenere tracce di latte e uova.',
          ask: 'What is the waiter warning you about?',
          replies: ['The dish may hold traces of milk and eggs', 'Milk and eggs are free today', 'The dish is sold out'],
          right: 0,
          why: 'Può contenere tracce di means may contain traces of. Latte is milk and uova is eggs. It is a warning, not a menu offer.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how do you work out a dish you have never seen on a menu?',
          look: ['ingredient', 'cooking', 'guess', 'check', 'ask'],
          model: 'I look for a word I know, the ingredient or the cooking word like al forno, and guess what the dish is. Then I check the words I could not guess, and I ask the waiter when it matters, for example for an allergy.',
        },
      },
      { pause: 'Domande? Any questions about guessing dishes, allergens or the bill? Ask me, hold V to talk or type it.' },
      { say: 'Next time the page becomes a news article. You will pull the facts out of it, line by line, like a reporter.' },
    ],
    recap: [
      'Guess a dish in four steps: the ingredient you know, the cooking word, the shape or place, then a guess. Check anything you could not guess.',
      'Con and senza decide what you eat. For allergens read contiene and può contenere tracce di, and ask in plain Italian when unsure.',
      'On a bill add every line, count the coperto per person and check it against the number of diners. Ask calmly: Siamo in due.',
    ],
    words: [
      { term: 'ripieno di', means: 'stuffed with', say: 'ree-PYEH-noh dee' },
      { term: 'senza', means: 'without', say: 'SEHN-tsah' },
      { term: 'in bianco', means: 'plain, with no tomato sauce', say: 'een BYAHN-koh' },
      { term: 'contiene', means: 'contains', say: 'kohn-TYEH-neh' },
      { term: 'tracce', means: 'traces', say: 'TRAHT-cheh' },
      { term: 'frutta a guscio', means: 'tree nuts', say: 'FROOT-tah ah GOO-shoh' },
      { term: 'arachidi', means: 'peanuts', say: 'ah-RAH-kee-dee' },
      { term: 'allergico', means: 'allergic', say: 'ahl-LEHR-jee-koh' },
      { term: 'il servizio', means: 'service (charge)', say: 'eel sehr-VEE-tsyoh' },
      { term: 'il totale', means: 'the total', say: 'eel toh-TAH-leh' },
    ],
    homework: {
      deed: 'Decode five unknown dishes from a real Italian menu and check the bill',
      how: '1. Find a real Italian restaurant menu online with a long list. 2. Pick five dishes you do not know. For each, write your guess from its parts (ingredient, cooking word, place). 3. Check the words you could not guess in a dictionary and fix your guesses. 4. Plan a meal for two, then write the bill with the coperto and add it up. Keep the page as your proof.',
      link: 'https://www.wordreference.com/iten/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'ital301-6',
    title: 'A short article, line by line: the five questions',
    minutes: 13,
    goals: [
      'Pull who, what, where, when and why out of a short article',
      'Read numbers, dates and percentages as Italian papers print them',
      'Spot more falsi amici before they change the story',
    ],
    steps: [
      {
        say: 'Buongiorno! In lesson 2 you read headlines and met the false friends. Today you read a whole short article, and you read it like a reporter.',
        board: {
          title: 'ITAL 301 · Lesson 6: A short article',
          lines: [
            'The five questions: chi, che cosa, dove, quando, perché',
            'Italian numbers: 1.200 and 3,5',
            'Dates and percentages in print',
            'More falsi amici',
          ],
        },
      },
      { say: 'A news article answers five questions in its first lines. Find the answers first. Details can wait. If you have the five, you have the story.' },
      {
        say: 'You know these question words from conversation. In a paper they become your checklist, and a good reader checks them off in order.',
        board: {
          title: 'The five questions',
          lines: [
            'Chi? = who? · Che cosa? = what?',
            'Dove? = where? · Quando? = when?',
            'Perché? = why? (and also because)',
            'The place and day often come in the first line',
          ],
        },
      },
      { phrase: { text: 'Che cosa è successo?', say: 'keh KOH-zah EH soo-CHEHS-soh', means: 'What happened?' } },
      { phrase: { text: 'Le lezioni riprendono giovedì.', say: 'leh leht-TSYOH-nee ree-PREHN-doh-noh joh-veh-DEE', means: 'Lessons resume on Thursday.' } },
      { say: 'Chi can be a person or a group: a school, the police, the mayor. Name it first, because the rest of the sentence hangs on it.' },
      { say: 'Numbers trip up English readers. In Italian print the dot separates thousands and the comma is the decimal point. It is the other way round.' },
      {
        say: 'Mila means thousands, so dodicimila is twelve thousand. Percentages are written per cento, and the day comes before the month.',
        board: {
          title: 'Numbers in print',
          lines: [
            '1.200 euro = one thousand two hundred euros',
            '3,5% = tre virgola cinque per cento (3.5%)',
            '12 mila = 12,000 · un milione = 1,000,000',
            'il 5 marzo = March 5 (day first)',
          ],
        },
      },
      { say: 'Check a number twice. Read the figure, then say it aloud in Italian: 1.200 is mille duecento. If it sounds like a year or a price, you read it right.' },
      { phrase: { text: 'Il costo è di mille duecento euro.', say: 'eel KOH-stoh EH dee MEEL-leh doo-eh-CHEHN-toh EH-oo-roh', means: 'The cost is 1,200 euros.' } },
      {
        check: {
          ask: 'An article says “La riparazione costa 1.500 euro.” How much is that?',
          replies: ['1.5 euros', '1,500 euros', '150 euros'],
          right: 1,
          why: 'The dot is the thousands mark in Italian print, so 1.500 is one thousand five hundred. A decimal would be written with a comma.',
        },
      },
      {
        say: 'You met a few false friends already. Here are five more that change a story. A word-by-word guess gets them wrong, and so can a careless translation.',
        board: {
          title: 'Falsi amici, round two',
          lines: [
            'attualmente = currently (not actually)',
            'eventualmente = if need be (not eventually)',
            'sensibile = sensitive (not sensible)',
            'fabbrica = factory (not fabric)',
            'pretendere = to demand (not pretend)',
          ],
        },
      },
      { phrase: { text: 'Attualmente la palestra è chiusa.', say: 'aht-too-ahl-MEHN-teh lah pah-LEH-strah EH KYOO-zah', means: 'Currently the gym is closed.' } },
      { say: 'For actually say in effetti or in realtà. For eventually say alla fine, or prima o poi. Keep those in your pocket for your own writing.' },
      {
        check: {
          ask: 'A notice says: “Il museo apre alle 9. Eventualmente telefoni prima.” What does eventualmente mean here?',
          replies: ['In the end', 'If need be, if you want', 'Immediately'],
          right: 1,
          why: 'Eventualmente means possibly, if need be. So the notice says: if you need to, call first. It does not mean eventually.',
        },
      },
      { say: 'Now try a real one. Signor Tullio keeps the local paper by the newsstand. Come over and read the short piece on the front page.' },
      {
        lab: {
          title: 'A school in the paper',
          at: 1,
          intro: 'Signor Tullio taps the page. Read the short article under the picture, then answer the five questions like a reporter.',
          steps: [
            { do: 'Read the first lines', see: 'Torino, chiusa per due giorni una scuola elementare. Ieri mattina una tubatura si è rotta e l’acqua ha allagato la palestra. Nessun ferito.' },
            {
              do: 'Find the cause',
              ask: 'Why was the school closed?',
              replies: ['A pipe broke and flooded the gym', 'A teacher was ill', 'There was a fire'],
              right: 0,
              why: 'Tubatura is a pipe, si è rotta is broke, and ha allagato is flooded. There is no fire or illness in the text.',
            },
            { do: 'Read the second part', see: 'Le lezioni riprendono giovedì. Il Comune ha stanziato dodicimila euro per la riparazione. Attualmente la palestra è inagibile.' },
            {
              do: 'Read the amount',
              ask: 'How much money has the town council set aside?',
              replies: ['12 euros', '12,000 euros', '12 million euros'],
              right: 1,
              why: 'Dodicimila is twelve thousand. Stanziare means to set money aside for something. Il Comune is the town council.',
            },
            {
              do: 'Catch the false friend',
              ask: 'What does “Attualmente la palestra è inagibile” tell you about the gym?',
              replies: ['It is actually fine', 'It is currently unusable', 'It will eventually close'],
              right: 1,
              why: 'Attualmente is currently, and inagibile means unusable. Read it with the English “actually” and you get the story upside down.',
            },
            { do: 'Say it in one line', see: 'You say: “Ieri una tubatura si è rotta e ha allagato la palestra. Le lezioni riprendono giovedì.” Signor Tullio: “Bravo, ecco la notizia!”' },
          ],
          record: 'Answer in English: who, what, where, when and why for this article.',
          after: 'Five questions, one short story. A real reporter would sign it.',
        },
      },
      { say: 'Notice what you did. You did not translate every word. You hunted for the five answers, and that is how people read a language they do not own yet.' },
      { translate: { ask: 'Write in Italian: Currently the school is closed.', accept: ['Attualmente la scuola è chiusa', 'Al momento la scuola è chiusa', 'Adesso la scuola è chiusa'], hint: 'the false friend for “currently” starts with att-' } },
      { translate: { ask: 'Write in Italian: Nobody was injured.', accept: ['Nessun ferito', 'Nessuno è rimasto ferito', 'Nessuno è stato ferito', 'Non ci sono feriti', 'Non ci sono stati feriti'], hint: 'nessun + the word for “injured”' } },
      { speak: { text: 'Dove e quando è successo?', say: 'DOH-veh eh KWAHN-doh EH soo-CHEHS-soh', means: 'Where and when did it happen?' } },
      { speak: { text: 'Nessun ferito, solo qualche danno.', say: 'nehs-SOON feh-REE-toh SOH-loh KWAHL-keh DAHN-noh', means: 'Nobody hurt, only some damage.' } },
      { speak: { text: 'Ieri mattina una tubatura si è rotta.', say: 'YEH-ree maht-TEE-nah OO-nah too-bah-TOO-rah see EH ROHT-tah', means: 'Yesterday morning a pipe broke.' } },
      {
        listen: {
          text: 'Il Comune ha stanziato dodicimila euro.',
          ask: 'What did the town council do?',
          replies: ['It set aside 12,000 euros', 'It charged 12 euros', 'It closed the school'],
          right: 0,
          why: 'Ha stanziato means has set aside, and dodicimila is twelve thousand. It is the same sum as in the paper, now heard.',
        },
      },
      {
        note: {
          prompt: 'Write the five questions in Italian, then answer them in English for one real or invented news item.',
          example: 'Chi? A school. Che cosa? A pipe burst. Dove? In Turin. Quando? Yesterday morning. Perché? Old pipes.',
        },
      },
      { pause: 'Domande? Any questions about the five questions, the numbers or the false friends? Ask me, hold V to talk or type it.' },
      { say: 'Next time you read people, not papers: texts and emails, where tone matters as much as meaning.' },
    ],
    recap: [
      'Ask the five questions first: chi, che cosa, dove, quando, perché. If you can answer them, you have the story.',
      'In Italian print the dot marks thousands and the comma marks decimals: 1.200 is twelve hundred and 3,5 is three and a half. Mila means thousands.',
      'Attualmente is currently, eventualmente is if need be, sensibile is sensitive. Check a false friend before you trust a translation.',
    ],
    words: [
      { term: 'chi', means: 'who', say: 'KEE' },
      { term: 'dove', means: 'where', say: 'DOH-veh' },
      { term: 'quando', means: 'when', say: 'KWAHN-doh' },
      { term: 'ferito', means: 'injured', say: 'feh-REE-toh' },
      { term: 'la tubatura', means: 'the pipe, the plumbing', say: 'lah too-bah-TOO-rah' },
      { term: 'il Comune', means: 'the town council, city hall', say: 'eel koh-MOO-neh' },
      { term: 'stanziare', means: 'to set money aside', say: 'stahn-TSYAH-reh' },
      { term: 'attualmente', means: 'currently', say: 'aht-too-ahl-MEHN-teh' },
      { term: 'eventualmente', means: 'if need be', say: 'eh-vehn-too-ahl-MEHN-teh' },
      { term: 'mila', means: 'thousands', say: 'MEE-lah' },
    ],
    homework: {
      deed: 'Answer the five questions for a real Italian news article',
      how: '1. Open the Italian news agency ANSA and pick a short item, about eight lines, on any topic. 2. Write the five questions in Italian and answer them in English, one line each. 3. Copy every number and date as printed and write what it means. 4. Find one word that looks English and check whether it is a false friend. Save the page.',
      link: 'https://www.ansa.it/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'ital301-7',
    title: 'Texts and emails at speed: tone and a clean reply',
    minutes: 13,
    goals: [
      'Tell a warm message from a formal one at a glance',
      'Reply in the same register, tu or Lei, all the way through',
      'Check your own reply with a short list before you send it',
    ],
    steps: [
      {
        say: 'Ciao! In lesson 3 you met texts, ads and emails. Today you put them to work: read fast, choose the tone, and write a clean reply.',
        board: {
          title: 'ITAL 301 · Lesson 7: Tone and a clean reply',
          lines: [
            'Which register? tu or Lei',
            'The four-point check before you send',
            'The slips people really make',
            'A reply to an ad, line by line',
          ],
        },
      },
      { say: 'Italian has two levels of address and one wrong choice can sound cold or rude. The greeting tells you which one the writer expects from you.' },
      {
        say: 'Look at the first word of the message. It sets the register, and your reply should match it unless you have a good reason not to.',
        board: {
          title: 'Which register?',
          lines: [
            'Ciao Marta, · Caro Luca, = friends, tu',
            'Buongiorno, · Gentile Signora Rossi, = formal, Lei',
            'Salve, = neutral, a safe middle',
            'In doubt, start with Lei. Let them offer tu.',
          ],
        },
      },
      { phrase: { text: 'Gentile Signora Bianchi,', say: 'jehn-TEE-leh seen-YOH-rah BYAHN-kee', means: 'Dear Mrs. Bianchi,' } },
      { say: 'If a stranger writes to you with tu, you may answer with tu. Until then, the one who is younger or lower in rank waits for the other to offer it.' },
      { say: 'A message to a firm uses the plural: Gentili Signori, or Spettabile ditta. A single person gets Gentile with a title and the surname.' },
      {
        check: {
          ask: 'You write to a bank manager you have never met. Which greeting is right?',
          replies: ['Ciao Signor Neri!', 'Gentile Signor Neri,', 'Caro Neri,'],
          right: 1,
          why: 'Gentile plus title and surname is the formal opening. Ciao and Caro are for friends, and Caro with a bare surname sounds odd.',
        },
      },
      {
        say: 'Before you send anything, run four checks. They take thirty seconds and they catch most of the mistakes a reader would notice.',
        board: {
          title: 'The four-point check',
          lines: [
            '1 The greeting fits who they are',
            '2 Tu or Lei, the same all the way through',
            '3 One clear question or answer',
            '4 The closing fits the greeting',
          ],
        },
      },
      { say: 'Point four matters. Cordiali saluti follows Gentile. A bare Ciao! or Baci follows Ciao. Mixing them is the sign of a rushed message.' },
      {
        check: {
          ask: 'Which closing fits an email that opens with “Gentile Dottoressa Conti,”?',
          replies: ['Baci e abbracci', 'A presto, ciao!', 'Cordiali saluti'],
          right: 2,
          why: 'Cordiali saluti is the standard formal closing. Baci e abbracci and A presto, ciao are for friends and family.',
        },
      },
      {
        say: 'Now the slips. These five show up in real emails by learners, and in rushed ones by Italians too. Learn to see them in your own writing.',
        board: {
          title: 'The common slips',
          lines: [
            'Ti scrivo to a stranger → Le scrivo',
            'è (is) is not e (and): È ancora disponibile',
            'perché and più need their accent',
            'Gentili Signori = a firm · Gentile Signor = one man',
            'Caro Marco to a boss: too warm',
          ],
        },
      },
      { say: 'Accents are not decoration. È is a verb and e is and. A missing accent on perché is a spelling mistake, and readers notice it in a formal email.' },
      {
        check: {
          ask: 'Which line has a slip in a formal email?',
          replies: ['Le scrivo per l’annuncio.', 'Ti scrivo per l’annuncio.', 'La ringrazio.'],
          right: 1,
          why: 'Ti is the tu form. In a formal email it is Le scrivo and La ringrazio, from Lei. The other two are correct.',
        },
      },
      {
        say: 'Here is a short real-life reply, for a room you saw advertised. Each line does one job: say why you write, ask, propose, thank, close.',
        board: {
          title: 'A reply to an ad',
          lines: [
            'Gentile Signora Bianchi,',
            'Le scrivo in merito all’annuncio della camera.',
            'È ancora disponibile? Potrei vederla sabato?',
            'La ringrazio. Cordiali saluti, Anna Verdi',
          ],
        },
      },
      { say: 'Each line has a job. If a line has no job, cut it. A short formal email is not rude in Italian: it is normal and it is read faster.' },
      { phrase: { text: 'Le scrivo in merito all’annuncio.', say: 'leh SKREE-voh een MEH-ree-toh ahl-lahn-NOON-tsyoh', means: 'I am writing about the ad.' } },
      { phrase: { text: 'È ancora disponibile?', say: 'EH ahn-KOH-rah dee-spoh-NEE-bee-leh', means: 'Is it still available?' } },
      { phrase: { text: 'Resto a disposizione.', say: 'REH-stoh ah dee-spoh-zee-TSYOH-neh', means: 'I remain at your disposal.' } },
      { speak: { text: 'Potrei vedere la camera sabato?', say: 'poh-TREH-ee veh-DEH-reh lah KAH-meh-rah SAH-bah-toh', means: 'Could I see the room on Saturday?' } },
      { speak: { text: 'Grazie mille, a presto!', say: 'GRAH-tsyeh MEEL-leh ah PREH-stoh', means: 'Thanks a lot, see you soon!' } },
      { speak: { text: 'Cordiali saluti.', say: 'kohr-DYAH-lee sah-LOO-tee', means: 'Kind regards.' } },
      { translate: { ask: 'Write in Italian, to a stranger: I am writing about the ad.', accept: ['Le scrivo in merito all’annuncio', 'Le scrivo per l’annuncio', 'Le scrivo riguardo all’annuncio', 'Le scrivo a proposito dell’annuncio'], hint: 'Lei form: Le scrivo …' } },
      { translate: { ask: 'Write in Italian: Is the room still available?', accept: ['La camera è ancora disponibile?', 'È ancora disponibile la camera?', 'La stanza è ancora disponibile?', 'È ancora libera la camera?'], hint: 'la camera + è + ancora + disponibile' } },
      {
        listen: {
          text: 'Ciao! La camera è libera, puoi venire sabato alle dieci?',
          ask: 'What does she offer, and in which register?',
          replies: ['A visit Saturday at ten, informally (tu)', 'A visit Saturday at ten, formally (Lei)', 'A visit on Sunday at ten'],
          right: 0,
          why: 'Puoi is the tu form of potere, so she is writing informally. Sabato alle dieci is Saturday at ten.',
        },
      },
      {
        explain: {
          ask: 'In your own words: what do you check before you send an Italian email?',
          look: ['greeting', 'Lei', 'closing', 'accent', 'clear'],
          model: 'I check that the greeting fits the person, that I use Lei all the way through, that I ask one clear thing, that the accents are right and that the closing matches the greeting.',
        },
      },
      { pause: 'Domande? Any questions about tone, tu and Lei, or the checks? Ask me, hold V to talk or type it.' },
      { say: 'Next time you read a longer page of story, with the verbs that only novels use.' },
    ],
    recap: [
      'The greeting sets the register. Gentile + title + surname means Lei and Cordiali saluti. Ciao means tu. In doubt, start with Lei.',
      'Check four things before you send: the greeting fits, tu or Lei all the way through, one clear request, a closing that matches.',
      'Common slips: Ti scrivo to a stranger, è and e mixed up, a missing accent on perché or più, Caro to a boss.',
    ],
    words: [
      { term: 'gentile', means: 'kind; dear (formal greeting)', say: 'jehn-TEE-leh' },
      { term: 'l’annuncio', means: 'the ad', say: 'lahn-NOON-tsyoh' },
      { term: 'in merito a', means: 'regarding', say: 'een MEH-ree-toh ah' },
      { term: 'disponibile', means: 'available', say: 'dee-spoh-NEE-bee-leh' },
      { term: 'resto a disposizione', means: 'I remain at your disposal', say: 'REH-stoh ah dee-spoh-zee-TSYOH-neh' },
      { term: 'cordiali saluti', means: 'kind regards', say: 'kohr-DYAH-lee sah-LOO-tee' },
      { term: 'salve', means: 'hello (neutral)', say: 'SAHL-veh' },
      { term: 'grazie mille', means: 'thanks a lot', say: 'GRAH-tsyeh MEEL-leh' },
      { term: 'a presto', means: 'see you soon', say: 'ah PREH-stoh' },
      { term: 'la camera', means: 'the room', say: 'lah KAH-meh-rah' },
    ],
    homework: {
      deed: 'Write a formal Italian reply to a real ad and check it with the list',
      how: '1. Find a real Italian ad for a room, a bike or a class on an Italian classifieds site. 2. Write a reply in Italian, five lines: Gentile…, Le scrivo in merito…, a question, a thank you, Cordiali saluti. 3. Run the four-point check and mark every fix. 4. Read it aloud once. Do NOT send it. Keep the checked page as proof.',
      link: 'https://www.subito.it/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'ital301-8',
    title: 'A longer page of story: irregular remoto, events and scene',
    minutes: 14,
    goals: [
      'Recognize eleven common irregular verbs in the passato remoto',
      'Sort the sentences of a story page into events and scene',
      'Retell a page in two sentences and check yourself against it',
    ],
    steps: [
      {
        say: 'Bentornato! In lesson 4 you met the passato remoto and its regular endings. Today you read a longer page, and the common verbs refuse to be regular.',
        board: {
          title: 'ITAL 301 · Lesson 8: A longer page of story',
          lines: [
            'The irregular remoto of lui and lei',
            'Events or scene? Sorting a page',
            'Reading for the plot',
            'Retelling it in two sentences',
          ],
        },
      },
      { say: 'The irregular ones are the most common verbs in any story: be, have, make, say, come. You will see them on every page, so learn them by sight.' },
      {
        say: 'Here are the first five, in the form for lui or lei. Say each aloud. You do not need the whole table yet, only these forms.',
        board: {
          title: 'Irregular remoto, part 1',
          lines: [
            'essere → fu (furono: they were)',
            'avere → ebbe (ebbero)',
            'fare → fece · dire → disse',
            'venire → venne · volere → volle',
          ],
        },
      },
      { say: 'Five more. Prendere and mettere swap their stem for an s-form: prese, mise. Scrivere, rimanere and nascere change stem too.' },
      {
        say: 'You will meet these constantly in fairy tales and books. The odd stem shows in three forms only: io, lui and loro, as in scrisse, scrissero.',
        board: {
          title: 'Irregular remoto, part 2',
          lines: [
            'prendere → prese · mettere → mise',
            'scrivere → scrisse',
            'rimanere → rimase',
            'nascere → nacque (was born)',
          ],
        },
      },
      {
        check: {
          ask: 'What is the infinitive of “venne” in “Il re venne al mattino”?',
          replies: ['venire', 'vedere', 'vendere'],
          right: 0,
          why: 'Venne is the passato remoto of venire, to come. Vedere would give vide, and vendere would give vendé or vendette.',
        },
      },
      { phrase: { text: 'Il pescatore ebbe pietà.', say: 'eel peh-skah-TOH-reh EHB-beh pyeh-TAH', means: 'The fisherman took pity.' } },
      {
        say: 'Now sort the sentences. Events move the story on and take the remoto. The scene says how things were and takes the imperfetto.',
        board: {
          title: 'Events or scene?',
          lines: [
            'Event: prese, disse, tornò (one step)',
            'Scene: era, c’era, aveva (a state)',
            'Event clues: un giorno, poi, all’improvviso',
            'Scene clues: sempre, ogni giorno, di solito',
          ],
        },
      },
      {
        check: {
          ask: 'Which sentence sets the scene instead of telling an event?',
          replies: ['Il re era vecchio e stanco.', 'Il re prese la spada.', 'Il re disse di sì.'],
          right: 0,
          why: 'Era vecchio e stanco says what the king was like: imperfetto, scene. Prese and disse are single events in the remoto.',
        },
      },
      { say: 'Notice how speech is marked: «…». Right before the quote there is often disse, the remoto of dire, as in a hundred fairy tales.' },
      { say: 'Here is a page of a story. It has six sentences. Read it once for the plot, and do not stop at a word you cannot guess.' },
      {
        say: 'A poor fisherman finds a golden fish. Read the first three sentences and find the scene and the first event.',
        board: {
          title: 'A page of a story · part 1',
          lines: [
            'C’era una volta un pescatore povero, in riva al mare.',
            'Un mattino tirò su la rete e trovò un pesce d’oro.',
            'Il pesce disse: «Lasciami andare e avrai ciò che vuoi».',
          ],
        },
      },
      {
        say: 'Now what he does, and what his wife does. Look for the events and for the one verb that gives a feeling.',
        board: {
          title: 'A page of a story · part 2',
          lines: [
            'Il pescatore ebbe pietà e lo rimise in acqua.',
            'Tornò a casa e raccontò tutto alla moglie.',
            'La donna non fu contenta e volle subito un palazzo.',
          ],
        },
      },
      { say: 'Come to the trattoria table. Fiammetta loves this kind of tale. She will read the page aloud and ask you what is what.' },
      {
        lab: {
          title: 'Fiammetta reads the page',
          at: 2,
          intro: 'Fiammetta pours the water and opens the book. Listen to her read, follow the page, and answer what she asks.',
          steps: [
            { do: 'Hear the first line', see: 'Fiammetta reads: “C’era una volta un pescatore povero, in riva al mare.” C’era is the imperfetto: it sets the scene before anything happens.' },
            {
              do: 'Find the first event',
              ask: 'Which verb is the first event?',
              replies: ['c’era', 'tirò su', 'povero'],
              right: 1,
              why: 'Tirò su is the remoto of tirare su, to pull up: the fisherman pulls up the net. C’era only sets the scene, and povero is an adjective.',
            },
            {
              do: 'Name the infinitive',
              ask: 'What is the infinitive of “volle” in “La donna volle un palazzo”?',
              replies: ['volare', 'volere', 'vollere'],
              right: 1,
              why: 'Volle is the remoto of volere, to want. Volare, to fly, would give volò. She wanted a palace, she did not fly to one.',
            },
            {
              do: 'Read a feeling',
              ask: 'The fisherman “ebbe pietà.” What did he feel?',
              replies: ['He took pity', 'He was hungry', 'He was afraid'],
              right: 0,
              why: 'Avere pietà means to take pity. Ebbe is the remoto of avere, so the pity came at that moment, and he set the fish free.',
            },
            { do: 'Retell it', see: 'You say: “Un pescatore trovò un pesce d’oro e lo liberò. La moglie volle un palazzo.” Fiammetta: “Perfetto. Hai preso l’essenziale!”' },
          ],
          record: 'Write the nine verbs of the page that are in the remoto, with their infinitives.',
          after: 'You sorted events from scene and retold a page. That is how novels get read: for the plot first.',
        },
      },
      { phrase: { text: 'C’era una volta un pescatore povero.', say: 'CHEH-rah OO-nah VOHL-tah oon peh-skah-TOH-reh POH-veh-roh', means: 'Once upon a time there was a poor fisherman.' } },
      { phrase: { text: 'Il pesce disse: «Lasciami andare».', say: 'eel PEH-sheh DEES-seh LAH-shah-mee ahn-DAH-reh', means: 'The fish said: “Let me go.”' } },
      { phrase: { text: 'La donna volle un palazzo.', say: 'lah DOHN-nah VOHL-leh oon pah-LAHT-tsoh', means: 'The woman wanted a palace.' } },
      { speak: { text: 'Un mattino trovò un pesce d’oro.', say: 'oon maht-TEE-noh troh-VOH oon PEH-sheh DOH-roh', means: 'One morning he found a golden fish.' } },
      { speak: { text: 'Tornò a casa e raccontò tutto.', say: 'tohr-NOH ah KAH-zah eh rahk-kohn-TOH TOOT-toh', means: 'He went home and told everything.' } },
      { speak: { text: 'La donna non fu contenta.', say: 'lah DOHN-nah nohn FOO kohn-TEHN-tah', means: 'The woman was not happy.' } },
      { translate: { ask: 'Write the passato remoto of “fare” for lui or lei:', accept: ['fece'], hint: 'it starts with fe- and has a c' } },
      { translate: { ask: 'Write the passato remoto of “prendere” for lui or lei:', accept: ['prese'], hint: 'pre- plus -se' } },
      {
        listen: {
          text: 'La principessa scrisse una lettera e la mise nella scatola.',
          ask: 'What did the princess do?',
          replies: ['Wrote a letter and put it in the box', 'Read a letter and opened the box', 'Sent a letter by post'],
          right: 0,
          why: 'Scrisse is the remoto of scrivere, to write, and mise of mettere, to put. Una lettera is a letter and la scatola is the box.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how do you tell the events from the scene on a page of a story?',
          look: ['remoto', 'imperfetto', 'event', 'scene', 'era'],
          model: 'Events are single steps in the passato remoto, like prese or disse. The scene, how things were, is in the imperfetto, like era or c’era. Words such as un giorno signal an event.',
        },
      },
      { pause: 'Domande? Any questions about the irregular verbs or the page? Ask me, hold V to talk or type it.' },
      { say: 'The next unit takes you to work. You will read what people read on the job: a guest’s email, a label, a news brief and a form.' },
    ],
    recap: [
      'The common irregular remoto forms for lui and lei: fu, ebbe, fece, disse, venne, volle, prese, mise, scrisse, rimase, nacque.',
      'Events are single steps in the remoto. The scene, how things were, is in the imperfetto. Un giorno and poi mark events.',
      'Read a page for the plot first. Find the events, then retell it in two sentences. If you can retell it, you understood it.',
    ],
    words: [
      { term: 'venne', means: 'came (remoto of venire)', say: 'VEHN-neh' },
      { term: 'prese', means: 'took (remoto of prendere)', say: 'PREH-zeh' },
      { term: 'mise', means: 'put (remoto of mettere)', say: 'MEE-zeh' },
      { term: 'volle', means: 'wanted (remoto of volere)', say: 'VOHL-leh' },
      { term: 'scrisse', means: 'wrote (remoto of scrivere)', say: 'SKREES-seh' },
      { term: 'rimase', means: 'stayed (remoto of rimanere)', say: 'ree-MAH-zeh' },
      { term: 'nacque', means: 'was born (remoto of nascere)', say: 'NAHK-kweh' },
      { term: 'il pescatore', means: 'the fisherman', say: 'eel peh-skah-TOH-reh' },
      { term: 'la rete', means: 'the net', say: 'lah REH-teh' },
      { term: 'la pietà', means: 'pity', say: 'lah pyeh-TAH' },
    ],
    homework: {
      deed: 'Read the first page of a real Italian story and list its remoto verbs',
      how: '1. Open the first chapter of Collodi’s “Le avventure di Pinocchio”, free on Italian Wikisource. 2. Read the first page for the plot and write it in two English sentences. 3. List eight verbs in the passato remoto with their infinitives. 4. Mark three sentences as scene (imperfetto). Keep the list.',
      link: 'https://it.wikisource.org/',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'ital301-9',
    title: 'At the hotel desk: a guest’s email in Italian',
    minutes: 14,
    goals: [
      'Read a booking request and pull out dates, guests and extras',
      'Fill a booking sheet without guessing',
      'Answer the guest in a short, polite formal email',
    ],
    steps: [
      {
        say: 'Buongiorno! Now we go to work. Imagine you work the front desk of a small hotel. An email in Italian arrives, and you are the one who can read it.',
        board: {
          title: 'ITAL 301 · Lesson 9: At the hotel desk',
          lines: [
            'The case: a guest’s booking request',
            'What to pull out: dates, guests, room, extras',
            'The booking sheet you fill',
            'The reply: confirm, price, close',
          ],
        },
      },
      { say: 'This is real work. Small hotels and bed-and-breakfasts get emails from Italian-speaking guests every week, and a clear answer wins the booking.' },
      {
        say: 'A booking request has the same parts every time. Learn to spot them and you can read any of them in a minute, even with new words.',
        board: {
          title: 'What a booking request says',
          lines: [
            'vorrei prenotare = I would like to book',
            'dal 12 al 15 giugno = from June 12 to 15',
            'camera doppia / matrimoniale / singola',
            'due adulti e un bambino = two adults and a child',
            'colazione inclusa = breakfast included',
          ],
        },
      },
      { phrase: { text: 'Vorrei prenotare una camera doppia.', say: 'vohr-REH-ee preh-noh-TAH-reh OO-nah KAH-meh-rah DOHP-pyah', means: 'I would like to book a double room.' } },
      { say: 'Count nights, not days. From the 12th to the 15th is three nights: the 12th, 13th and 14th. The guest leaves on the 15th.' },
      {
        say: 'Room words are a trap. Matrimoniale is one double bed. Doppia is a room for two, and the beds may be two singles. Ask which the guest wants.',
        board: {
          title: 'Rooms and times',
          lines: [
            'singola = one person · doppia = two people',
            'matrimoniale = one double bed',
            'letti separati = twin, two separate beds',
            'check-in dalle 15 · check-out entro le 11',
          ],
        },
      },
      { phrase: { text: 'Il check-out è entro le undici.', say: 'eel chehk-AH-oot EH EHN-troh leh OON-dee-chee', means: 'Check-out is by eleven.' } },
      {
        check: {
          ask: 'A guest writes “dal 10 al 13 luglio.” How many nights is that?',
          replies: ['Two', 'Three', 'Four'],
          right: 1,
          why: 'Count the nights: the 10th, 11th and 12th. The guest leaves on the 13th. Always count nights, not the days you see written.',
        },
      },
      {
        say: 'Now put it on the booking sheet. A sheet means you never trust your memory. Use a spreadsheet, or a form from the booking system.',
        board: {
          title: 'The booking sheet',
          lines: [
            'Nome · Arrivo · Partenza · Notti',
            'Camera: doppia / matrimoniale / singola',
            'Ospiti: adulti e bambini (age)',
            'Colazione: sì / no · Arrivo previsto: 18:00',
            'Prezzo · Note',
          ],
        },
      },
      { say: 'The guest wrote “verso le 18.” That is about six in the evening. Put it on the sheet so the person at the desk that night is ready.' },
      {
        check: {
          ask: 'Which column of the sheet holds “verso le 18”?',
          replies: ['Prezzo', 'Arrivo previsto', 'Camera'],
          right: 1,
          why: 'Arrivo previsto is expected arrival time. Verso le means around. The night desk needs to know when to expect the guest.',
        },
      },
      { say: 'Two matters of care. Dates in Italy are day first: 12/06 is the 12th of June. And a guest’s name and details are private. Keep them on the sheet only.' },
      {
        say: 'Your reply has four parts: thanks, the facts repeated back, the price and conditions, and a closing. Repeating the facts catches mistakes early.',
        board: {
          title: 'The reply, in four parts',
          lines: [
            '1 La ringrazio per la Sua richiesta.',
            '2 Confermo: camera doppia, dal 12 al 15 giugno.',
            '3 Il prezzo è di … euro, colazione inclusa.',
            '4 Resto a disposizione. Cordiali saluti.',
          ],
        },
      },
      { say: 'Come to the demonstration table. I have a real-style email on it, as a guest would send it. Read it and fill the sheet with me.' },
      {
        lab: {
          title: 'A guest’s email, and the sheet',
          at: 0,
          intro: 'Read the guest’s email on the table. Then fill the booking sheet row by row, and choose what to write back.',
          steps: [
            { do: 'Read the email', see: 'Gentile direttore, vorrei prenotare una camera doppia dal 12 al 15 giugno per due adulti e un bambino di cinque anni. Colazione inclusa, per favore. Arriveremo verso le 18. Può confermare il prezzo? Paolo Ferri' },
            {
              do: 'Count the nights',
              ask: 'How many nights does Signor Ferri want?',
              replies: ['Two', 'Three', 'Four'],
              right: 1,
              why: 'From the 12th to the 15th is three nights. He arrives on the 12th and leaves on the 15th.',
            },
            {
              do: 'List the guests',
              ask: 'Who is coming?',
              replies: ['Two adults', 'Two adults and a five-year-old', 'Three adults'],
              right: 1,
              why: 'Due adulti e un bambino di cinque anni. The age matters for the bed and sometimes for the price.',
            },
            {
              do: 'Find the extra',
              ask: 'Which extra does the family ask for?',
              replies: ['Dinner included', 'Breakfast included', 'A parking space'],
              right: 1,
              why: 'Colazione inclusa is breakfast included. Vorrei prenotare opened the email: it is a polite request.',
            },
            { do: 'Fill the sheet', see: 'Ferri · 12/06 · 15/06 · 3 notti · doppia · 2 adulti + 1 bambino (5) · colazione sì · arrivo verso le 18 · prezzo da confermare.' },
            {
              do: 'Choose the open line',
              ask: 'He closes with “Può confermare il prezzo?” What must your reply include?',
              replies: ['The weather forecast', 'The price, and what it covers', 'A map of the city'],
              right: 1,
              why: 'Confermare il prezzo is to confirm the price. Say the price and what it covers, for example breakfast, and tell him of any tourist tax.',
            },
          ],
          record: 'Write the sheet’s row for this guest in your own words, in English or Italian.',
          after: 'Dates, guests, extras and a price: that is a booking. You could do this at a real front desk.',
        },
      },
      { say: 'Notice the habit: you wrote the facts down before you replied. A clear sheet beats a good memory, especially at a busy desk.' },
      { phrase: { text: 'Dal dodici al quindici giugno.', say: 'dahl DOH-dee-chee ahl keen-DEE-chee JOON-yoh', means: 'From June 12 to 15.' } },
      { phrase: { text: 'La colazione è inclusa.', say: 'lah koh-lah-TSYOH-neh EH een-KLOO-zah', means: 'Breakfast is included.' } },
      { speak: { text: 'Abbiamo una camera matrimoniale libera.', say: 'ahb-BYAH-moh OO-nah KAH-meh-rah mah-tree-moh-NYAH-leh LEE-beh-rah', means: 'We have a double room free.' } },
      { speak: { text: 'La colazione è dalle sette alle dieci.', say: 'lah koh-lah-TSYOH-neh EH DAHL-leh SEHT-teh AHL-leh DYEH-chee', means: 'Breakfast is from seven to ten.' } },
      { speak: { text: 'Resto a disposizione. Cordiali saluti.', say: 'REH-stoh ah dee-spoh-zee-TSYOH-neh kohr-DYAH-lee sah-LOO-tee', means: 'I remain at your disposal. Kind regards.' } },
      { translate: { ask: 'Write in Italian: The room is for three nights.', accept: ['La camera è per tre notti', 'Camera per tre notti', 'La camera è prenotata per tre notti'], hint: 'per + tre + the word for “nights”' } },
      { translate: { ask: 'Write in Italian: Breakfast is included.', accept: ['La colazione è inclusa', 'La colazione è compresa', 'Colazione inclusa', 'Colazione compresa'], hint: 'la colazione + è + one word for “included”' } },
      {
        listen: {
          text: 'Il check-out è entro le undici.',
          ask: 'When must the guest leave the room?',
          replies: ['By eleven o’clock', 'After eleven o’clock', 'At eleven at night'],
          right: 0,
          why: 'Entro means by, no later than. Le undici is eleven o’clock. The guest has until eleven to check out.',
        },
      },
      {
        note: {
          prompt: 'Write in English the four parts of a reply to a booking request, and one thing in it that stops a mistake.',
          example: 'Thanks, confirm the dates and room, give the price and what is included, close politely. Repeating the dates catches mistakes.',
        },
      },
      { pause: 'Domande? Any questions about the booking, the sheet or the reply? Ask me, hold V to talk or type it.' },
      { say: 'Next time another counter, with another kind of document: the label on a box of food, and what a customer may ask about it.' },
    ],
    recap: [
      'Pull out the same parts of every booking request: dates, guests and ages, room type, extras, arrival time. Count nights, not days.',
      'Matrimoniale is one double bed, doppia a room for two. Ask about letti separati. Dates are day first.',
      'Reply in four parts: thanks, the facts back, price and conditions, a formal closing. Keep a guest’s details private and on the sheet only.',
    ],
    words: [
      { term: 'prenotare', means: 'to book', say: 'preh-noh-TAH-reh' },
      { term: 'la camera', means: 'the room', say: 'lah KAH-meh-rah' },
      { term: 'matrimoniale', means: 'with one double bed', say: 'mah-tree-moh-NYAH-leh' },
      { term: 'doppia', means: 'for two people', say: 'DOHP-pyah' },
      { term: 'la notte', means: 'the night', say: 'lah NOHT-teh' },
      { term: 'la colazione', means: 'breakfast', say: 'lah koh-lah-TSYOH-neh' },
      { term: 'inclusa', means: 'included', say: 'een-KLOO-zah' },
      { term: 'verso le 18', means: 'around six PM', say: 'VEHR-soh leh dee-CHOHT-toh' },
      { term: 'confermare', means: 'to confirm', say: 'kohn-fehr-MAH-reh' },
      { term: 'entro', means: 'by, within', say: 'EHN-troh' },
    ],
    homework: {
      deed: 'Fill a booking sheet and write a reply for a pretend Italian guest',
      how: '1. Invent a short guest email in Italian, five lines, with dates, guests and an extra. 2. Make a booking sheet in a spreadsheet or on paper with the columns from the board. 3. Fill it in from your own email and count the nights. 4. Write the four-part reply in Italian, with a price you invent. Keep the sheet and the reply.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'ital301-10',
    title: 'Food labels and a supplier’s price list',
    minutes: 13,
    goals: [
      'Read an Italian food label: ingredients, dates, storage and claims',
      'Answer a customer’s allergy and date question honestly',
      'Write a short Italian email to a supplier for what you do not know',
    ],
    steps: [
      {
        say: 'Buongiorno! Now a different counter. You work at a café or a shop that sells Italian food, and a box of pasta arrives with a label in Italian only.',
        board: {
          title: 'ITAL 301 · Lesson 10: Food labels and a price list',
          lines: [
            'The case: a box of Italian pasta, and a customer',
            'Reading the label: ingredients, dates, storage',
            'Traces, claims and honesty',
            'The supplier’s price list, and an email to ask',
          ],
        },
      },
      { say: 'Customers ask three things: what is in it, is it safe for me, and how long will it keep. A label answers all three, if you can read it.' },
      {
        say: 'A label is in a standard order. Ingredients are listed by weight, biggest first. Allergens are usually in bold or capitals.',
        board: {
          title: 'Reading a label',
          lines: [
            'Ingredienti: = what is in it, biggest first',
            'Peso netto 500 g = net weight',
            'Prodotto in Italia = made in Italy',
            'Conservare in luogo fresco e asciutto = store cool, dry',
          ],
        },
      },
      { phrase: { text: 'Conservare in luogo fresco e asciutto.', say: 'kohn-sehr-VAH-reh een LWOH-goh FREH-skoh eh ah-SHOOT-toh', means: 'Store in a cool, dry place.' } },
      { say: 'The two date lines look alike and mean different things. One is about safety and the other is about quality. Mixing them up is a real mistake.' },
      {
        say: 'On a food that spoils, like fresh meat or fresh pasta, the date is a use-by. On dry pasta, the date is usually a best-before.',
        board: {
          title: 'The dates',
          lines: [
            'da consumarsi entro = use by (safety)',
            'da consumarsi preferibilmente entro = best before',
            'scadenza = expiry date',
            'lotto = batch number (for a recall)',
          ],
        },
      },
      {
        check: {
          ask: 'A label says “Da consumarsi entro il 3 maggio.” A customer asks if it is fine on 5 May. What do you say?',
          replies: ['Yes, it is only about quality', 'No: it is a use-by date, a safety date', 'Yes, if it is frozen'],
          right: 1,
          why: 'Da consumarsi entro, without preferibilmente, is a use-by date. After it the food may be unsafe, so do not sell it or serve it.',
        },
      },
      { say: 'Dry pasta keeps for a long time, but the date is there for a reason. Selling food past a use-by date risks real harm to someone.' },
      { phrase: { text: 'Può contenere tracce di soia.', say: 'pwoh kohn-teh-NEH-reh TRAHT-cheh dee SOH-yah', means: 'May contain traces of soy.' } },
      {
        say: 'Now traces and claims. Contiene is in the recipe. Può contenere tracce di means it is made where the allergen is also handled.',
        board: {
          title: 'Traces and claims',
          lines: [
            'contiene = contains · tracce di = traces of',
            'senza glutine = gluten-free (a legal claim)',
            'biologico = organic · vegano = vegan',
            'Allergen unclear? Do not guess. Ask the maker.',
          ],
        },
      },
      {
        check: {
          ask: 'A customer with an egg allergy asks about a pasta that says “Può contenere tracce di uova.” What do you tell her?',
          replies: ['It is safe, it is only traces', 'It may contain traces of egg: say so, and let her decide', 'Nothing: labels are not important'],
          right: 1,
          why: 'Tell the truth and show the label. You are not the doctor and she decides. If you are unsure, tell her you will ask the maker.',
        },
      },
      { say: 'The honest line for a worker is simple: say what the label says, no more, no less. If you do not know, say you will find out, and then do it.' },
      {
        say: 'The supplier’s price list is the other document. It has its own words. The most important one is IVA, the sales tax, because it changes the price.',
        board: {
          title: 'The price list',
          lines: [
            'listino prezzi = price list',
            'IVA esclusa / inclusa = tax not in / in the price',
            'per cartone = per carton · prezzo al kg',
            'ordine minimo = minimum order',
            'consegna in 7 giorni = delivery in 7 days',
          ],
        },
      },
      {
        check: {
          ask: 'The price list says “12,00 euro al cartone, IVA esclusa.” What does that mean?',
          replies: ['12 euros a carton, with tax added on top', '12 euros a carton, tax already in it', '12 euros for the whole order'],
          right: 0,
          why: 'IVA esclusa means the tax is not yet in the price: it will be added. Per cartone means per carton.',
        },
      },
      { say: 'When the label or the list does not tell you what you need, ask the supplier. A short email in Italian is polite and usually answered fast.' },
      {
        say: 'Write to a firm in the plural, as you did in lesson 7. We are the shop, so the verbs are in noi: vorremmo, ringraziamo.',
        board: {
          title: 'An email to a supplier',
          lines: [
            'Gentili Signori,',
            'vorremmo sapere se il prodotto contiene tracce di soia.',
            'Potete inviarci la scheda tecnica?',
            'Ringraziamo e porgiamo cordiali saluti.',
          ],
        },
      },
      { phrase: { text: 'Potete inviarci la scheda tecnica?', say: 'poh-TEH-teh een-vee-AHR-chee lah SKEH-dah TEHK-nee-kah', means: 'Can you send us the spec sheet?' } },
      { phrase: { text: 'Peso netto cinquecento grammi.', say: 'PEH-zoh NEHT-toh cheen-kweh-CHEHN-toh GRAHM-mee', means: 'Net weight five hundred grams.' } },
      { speak: { text: 'Contiene uova?', say: 'kohn-TYEH-neh WOH-vah', means: 'Does it contain eggs?' } },
      { speak: { text: 'Vorremmo ordinare dieci cartoni.', say: 'vohr-REHM-moh ohr-dee-NAH-reh DYEH-chee kahr-TOH-nee', means: 'We would like to order ten cartons.' } },
      { speak: { text: 'Il prezzo è IVA esclusa.', say: 'eel PREHT-tsoh EH EE-vah eh-SKLOO-zah', means: 'The price is without tax.' } },
      { translate: { ask: 'Write in Italian: Store in a cool, dry place.', accept: ['Conservare in luogo fresco e asciutto', 'Conservare in un luogo fresco e asciutto', 'Conservare in un luogo fresco e secco'], hint: 'it starts with the infinitive “conservare”' } },
      { translate: { ask: 'Write in Italian, to a supplier: Can you send us the spec sheet?', accept: ['Potete inviarci la scheda tecnica', 'Potreste inviarci la scheda tecnica', 'Ci potete inviare la scheda tecnica', 'Potete mandarci la scheda tecnica', 'Potreste mandarci la scheda tecnica', 'Ci potete mandare la scheda tecnica'], hint: 'start with Potete … (you, plural)' } },
      {
        listen: {
          text: 'Da consumarsi preferibilmente entro la fine di marzo.',
          ask: 'What does the label say?',
          replies: ['Best before the end of March', 'Use by March 1', 'Made in March'],
          right: 0,
          why: 'Preferibilmente entro is best before, a quality date. La fine di marzo is the end of March.',
        },
      },
      {
        explain: {
          ask: 'In your own words: what is the difference between a use-by date and a best-before date on an Italian label?',
          look: ['entro', 'preferibilmente', 'safety', 'quality', 'use'],
          model: 'Da consumarsi entro is a use-by date, about safety: after it the food may be unsafe. Da consumarsi preferibilmente entro is best before, about quality: after it the food may be less good but is usually still safe.',
        },
      },
      { pause: 'Domande? Any questions about labels, allergens or the price list? Ask me, hold V to talk or type it.' },
      { say: 'Next time you are no longer at a counter but at a desk: the morning news brief you write for a team.' },
    ],
    recap: [
      'Read a label in order: ingredienti, peso netto, the date line, storage. Da consumarsi entro is a safety date, preferibilmente entro is quality.',
      'Contiene means it is in the recipe, può contenere tracce di means it may be. Tell a customer what the label says, and ask the maker if unsure.',
      'On a price list check IVA esclusa or inclusa and the minimum order. To ask a firm, write Gentili Signori and a short, clear question.',
    ],
    words: [
      { term: 'ingredienti', means: 'ingredients', say: 'een-greh-DYEHN-tee' },
      { term: 'peso netto', means: 'net weight', say: 'PEH-zoh NEHT-toh' },
      { term: 'conservare', means: 'to store, to keep', say: 'kohn-sehr-VAH-reh' },
      { term: 'asciutto', means: 'dry', say: 'ah-SHOOT-toh' },
      { term: 'la scadenza', means: 'expiry date', say: 'lah skah-DEHN-tsah' },
      { term: 'il lotto', means: 'batch number', say: 'eel LOHT-toh' },
      { term: 'il listino', means: 'the price list', say: 'eel lee-STEE-noh' },
      { term: 'IVA', means: 'sales tax (VAT)', say: 'EE-vah' },
      { term: 'la scheda tecnica', means: 'spec sheet', say: 'lah SKEH-dah TEHK-nee-kah' },
      { term: 'ordinare', means: 'to order', say: 'ohr-dee-NAH-reh' },
    ],
    homework: {
      deed: 'Read a real Italian product label and write a one-page sheet for staff',
      how: '1. Find a product with an Italian label: in your kitchen, a shop, or photos on an Italian shop’s site. 2. Write its ingredients, net weight, date line (use-by or best-before?), storage and any allergen line. 3. Write two honest lines you could say to a customer. 4. Write a two-line Italian email asking the maker one thing the label does not say. Do not send it. Keep the sheet.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'ital301-11',
    title: 'The morning news brief: Italian news for a team',
    minutes: 14,
    goals: [
      'Find real Italian news on a topic and say who said what',
      'Write a five-line brief with a source and a date',
      'Use a translator as a first draft and check what it gets wrong',
    ],
    steps: [
      {
        say: 'Buongiorno! Picture a manager who says: “Can you check what the Italian papers say about this? Send me five lines by nine.” You can do that now.',
        board: {
          title: 'ITAL 301 · Lesson 11: The morning news brief',
          lines: [
            'The case: five lines for a manager',
            'Where to read: agency, papers, TV news',
            'Who says it: facts, claims and quotes',
            'The brief, and the honest use of a translator',
          ],
        },
      },
      { say: 'This job exists in trade, tourism, shipping, law and journalism: someone reads the local news in the local language and tells the team what matters.' },
      {
        say: 'Start with sources people trust. The agency gives short, factual items. The big papers give more detail and their own point of view.',
        board: {
          title: 'Where to read',
          lines: [
            'ANSA = the news agency: short, factual',
            'Il Post, Corriere della Sera, la Repubblica = papers',
            'RAI News = news from Italian public TV',
            'Search in Italian: sciopero treni, not train strike',
          ],
        },
      },
      { phrase: { text: 'Ultime notizie.', say: 'OOL-tee-meh noh-TEE-tsyeh', means: 'Latest news.' } },
      { say: 'Italian articles carry attribution all the time. Who says it is half the story, and a good brief keeps the claim with the person who made it.' },
      {
        say: 'Read these little words with care. They tell you whether something is a fact or only a claim, and your brief must keep that difference.',
        board: {
          title: 'Who says it',
          lines: [
            'secondo i sindacati = according to the unions',
            'ha dichiarato che… = declared that…',
            'il portavoce = the spokesperson',
            'pare che… · sembra che… = it seems that… (not sure)',
          ],
        },
      },
      {
        check: {
          ask: 'An article says: “Il ministro ha dichiarato che il piano costa due milioni.” Which line belongs in your brief?',
          replies: ['The plan costs 2 million.', 'The minister said the plan costs 2 million.', 'The plan may cost 2 million.'],
          right: 1,
          why: 'Ha dichiarato che means declared that. Keep the claim with the person, because the paper does not say the number is proven.',
        },
      },
      { phrase: { text: 'Secondo i sindacati aderisce il sessanta per cento.', say: 'seh-KOHN-doh ee seen-dah-KAH-tee ah-deh-REE-sheh eel sehs-SAHN-tah pehr CHEHN-toh', means: 'According to the unions, sixty percent are joining.' } },
      { say: 'One more rule: never pass a rumor as news. If only one source says it, write that in your brief, and name that source.' },
      { say: 'Now the tool everybody uses. A translator is a good first draft. It is not an authority, and it makes the same mistakes as a hurried reader.' },
      {
        say: 'Always check names, numbers, dates and the small words. Keep the Italian in quotes when the exact words matter.',
        board: {
          title: 'The honest use of a translator',
          lines: [
            'Use it for a first draft, never the last word',
            'Check numbers: 1.200 means twelve hundred',
            'Check false friends: attualmente = currently',
            'Keep key phrases in Italian, in quotes',
            'Summarize in your own words and name the source',
          ],
        },
      },
      {
        check: {
          ask: 'A translator turns “Attualmente il porto è chiuso” into “Actually the port is closed.” What do you do?',
          replies: ['Keep it: it is close enough', 'Change it to “Currently the port is closed”', 'Delete the word'],
          right: 1,
          why: 'Attualmente means currently, so “actually” is a false friend and changes the meaning. Fix it before it reaches your manager.',
        },
      },
      { say: 'The brief itself is short and in the same order every time. Here it is. Five lines let a busy person decide in thirty seconds.' },
      {
        say: 'Put the source and the date at the end. A brief with no source is a rumor, and your manager cannot go back to check it.',
        board: {
          title: 'A five-line brief',
          lines: [
            '1 What happened, in one sentence',
            '2 Who says what, with the source named',
            '3 Numbers and dates, checked',
            '4 What we do not know yet',
            '5 Source, link and the date you read it',
          ],
        },
      },
      { say: 'Let me show you one. Go to the newsstand. Signor Tullio has a short item about a train strike. Read it like an analyst, not a tourist.' },
      {
        lab: {
          title: 'A strike, and who says what',
          at: 1,
          intro: 'Signor Tullio hands you the page. Read the item, separate the facts from the claims, then write your brief line.',
          steps: [
            { do: 'Read the item', see: 'Sciopero dei treni giovedì dalle 9 alle 17. Secondo i sindacati aderirà il 60 per cento del personale; l’azienda parla invece del 30 per cento. Garantiti i treni regionali nelle fasce di garanzia.' },
            {
              do: 'Find the source of 60 percent',
              ask: 'Who says 60 percent will join?',
              replies: ['The unions', 'The company', 'The government'],
              right: 0,
              why: 'Secondo i sindacati means according to the unions. The company gives a different number, 30 percent.',
            },
            {
              do: 'Fact or claim?',
              ask: 'Is “aderirà il 60 per cento” a fact the paper confirms?',
              replies: ['Yes, it is confirmed', 'No: it is the unions’ claim', 'No: it is the paper’s opinion'],
              right: 1,
              why: 'The paper reports it with secondo i sindacati. The company disagrees, so your brief gives both numbers and names both sources.',
            },
            {
              do: 'Work out the hours',
              ask: 'How long does the strike last on Thursday?',
              replies: ['Four hours', 'Eight hours', 'All day'],
              right: 1,
              why: 'Dalle 9 alle 17 is from nine in the morning to five in the afternoon: eight hours. The strike has a start and an end.',
            },
            {
              do: 'Find what is guaranteed',
              ask: 'Which trains are still guaranteed?',
              replies: ['Regional trains in the protected hours', 'All trains', 'No trains'],
              right: 0,
              why: 'Garantiti i treni regionali nelle fasce di garanzia: regional trains still run in the protected time bands, outside the strike hours.',
            },
            { do: 'Write the brief line', see: 'You write: “Thursday 9 to 17: rail strike. Unions say 60% will join, the company says 30%. Regional trains guaranteed in the protected hours. Source: the paper or agency, date read.”' },
          ],
          record: 'Write the “what we do not know” line of the brief in English.',
          after: 'Facts, claims, hours and a source. Your manager can plan around that.',
        },
      },
      { phrase: { text: 'Garantiti i treni regionali.', say: 'gah-rahn-TEE-tee ee TREH-nee reh-joh-NAH-lee', means: 'Regional trains are guaranteed.' } },
      { phrase: { text: 'Non ci sono ancora conferme.', say: 'nohn chee SOH-noh ahn-KOH-rah kohn-FEHR-meh', means: 'There is no confirmation yet.' } },
      { phrase: { text: 'L’azienda parla del trenta per cento.', say: 'lahd-DZYEHN-dah PAHR-lah dehl TREHN-tah pehr CHEHN-toh', means: 'The company speaks of thirty percent.' } },
      { speak: { text: 'Secondo la polizia, nessun ferito.', say: 'seh-KOHN-doh lah poh-lee-TSEE-ah nehs-SOON feh-REE-toh', means: 'According to the police, nobody hurt.' } },
      { speak: { text: 'Lo sciopero dura dalle nove alle diciassette.', say: 'loh SHOH-peh-roh DOO-rah DAHL-leh NOH-veh AHL-leh dee-chahs-SEHT-teh', means: 'The strike lasts from nine to five.' } },
      { speak: { text: 'Pare che il servizio riprenda domani.', say: 'PAH-reh keh eel sehr-VEE-tsyoh ree-PREHN-dah doh-MAH-nee', means: 'It seems service resumes tomorrow.' } },
      { translate: { ask: 'Write in Italian: According to the unions, 60 percent will take part.', accept: ['Secondo i sindacati aderirà il 60 per cento', 'Secondo i sindacati aderirà il sessanta per cento', 'Secondo i sindacati aderisce il 60 per cento', 'Secondo i sindacati parteciperà il 60 per cento', 'Secondo i sindacati il 60 per cento aderirà'], hint: 'start with Secondo i sindacati …' } },
      { translate: { ask: 'Write in Italian: There is no confirmation yet.', accept: ['Non c’è ancora conferma', 'Non ci sono ancora conferme', 'Non c’è ancora nessuna conferma', 'Ancora nessuna conferma'], hint: 'non + ancora + the word for “confirmation”' } },
      {
        listen: {
          text: 'Secondo l’azienda, i treni regionali sono garantiti.',
          ask: 'Who says the regional trains are guaranteed?',
          replies: ['The company', 'The unions', 'The passengers'],
          right: 0,
          why: 'Secondo l’azienda is according to the company. Sono garantiti means they are guaranteed. Always note who says it.',
        },
      },
      {
        note: {
          prompt: 'Write your own five-line brief in English for any one item from today’s Italian news, with the source named.',
          example: '1 A port strike. 2 Unions say… 3 Nine to five. 4 Unknown: how long it lasts. 5 Source: ANSA, today.',
        },
      },
      { pause: 'Domande? Any questions about sources, attribution or the brief? Ask me, hold V to talk or type it.' },
      { say: 'Next time the document is a form. Italian paperwork has its own habits, and getting a form right is worth learning.' },
    ],
    recap: [
      'Read the agency first (ANSA), then the papers. Search in Italian. Secondo… and ha dichiarato che… tell you who says it.',
      'A five-line brief: what happened, who says what, checked numbers and dates, what is not known, source and date read.',
      'A translator gives a first draft. Check names, numbers, dates and false friends yourself, and summarize in your own words with the source named.',
    ],
    words: [
      { term: 'le ultime notizie', means: 'the latest news', say: 'leh OOL-tee-meh noh-TEE-tsyeh' },
      { term: 'secondo', means: 'according to', say: 'seh-KOHN-doh' },
      { term: 'ha dichiarato', means: 'declared, stated', say: 'ah dee-kyah-RAH-toh' },
      { term: 'il portavoce', means: 'the spokesperson', say: 'eel pohr-tah-VOH-cheh' },
      { term: 'lo sciopero', means: 'the strike', say: 'loh SHOH-peh-roh' },
      { term: 'il sindacato', means: 'the union', say: 'eel seen-dah-KAH-toh' },
      { term: 'aderire', means: 'to join in, take part', say: 'ah-deh-REE-reh' },
      { term: 'garantito', means: 'guaranteed', say: 'gah-rahn-TEE-toh' },
      { term: 'pare che', means: 'it seems that', say: 'PAH-reh keh' },
      { term: 'la fonte', means: 'the source', say: 'lah FOHN-teh' },
    ],
    homework: {
      deed: 'Write a real five-line brief from one Italian news article',
      how: '1. Choose a topic you care about, such as a company, a sport or a city. 2. Find one Italian article on it from ANSA or a major paper, at least eight lines. 3. Write the five-line brief in English, with one exact Italian quote and who said it. 4. List one thing a translator got wrong or you checked yourself. Add the link and the date you read it.',
      link: 'https://www.ansa.it/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'ital301-12',
    title: 'A form and a notice from the town: getting it right',
    minutes: 13,
    goals: [
      'Fill an Italian form field by field without inventing anything',
      'Read a notice and find what it asks and when',
      'Send a completed form with a short formal email',
    ],
    steps: [
      {
        say: 'Buongiorno! Last case in the unit. Italian life runs on paper: forms, notices from the town, and the email that sends them back. Read them right.',
        board: {
          title: 'ITAL 301 · Lesson 12: A form and a notice',
          lines: [
            'The case: enrolling, with a form and an ID',
            'Fields, dates and what each one wants',
            'A notice from the town, and the privacy line',
            'The email that sends it back',
          ],
        },
      },
      { say: 'You may help a friend, enroll in a class, or join a library in Italy. The same few words appear on every form, and they repeat.' },
      {
        say: 'Fields come with a label, not a question. Learn what each label wants. Cognome comes before nome, and that surprises many learners.',
        board: {
          title: 'Fields on a form',
          lines: [
            'Cognome = surname · Nome = first name',
            'Luogo e data di nascita = place and date of birth',
            'Residenza = address: via, numero, CAP (postcode), città',
            'Telefono · E-mail · Documento (tipo e numero)',
            'Firma = signature · Data = date',
          ],
        },
      },
      { phrase: { text: 'Cognome e nome.', say: 'kohn-YOH-meh eh NOH-meh', means: 'Surname and first name.' } },
      { say: 'A date on a form is day, month, year. So 04/05/2000 is the fourth of May, not the fifth of April. Write it the Italian way.' },
      {
        check: {
          ask: 'A form asks “Data di nascita” and you were born on 7 March 1999. How do you write it?',
          replies: ['03/07/1999', '07/03/1999', '1999/03/07'],
          right: 1,
          why: 'Italian forms use day, month, year: 07/03/1999. In the U.S. order, 03/07 would be read as 3 July.',
        },
      },
      {
        say: 'Now the instructions. A form tells you how to fill it, often in the formal style with si prega di, “please.” Read these before you write.',
        board: {
          title: 'What the form tells you',
          lines: [
            'Si prega di compilare in stampatello = block letters, please',
            'Campo obbligatorio (*) = required field',
            'facoltativo = optional',
            'Allegare copia del documento = attach a copy of your ID',
          ],
        },
      },
      { phrase: { text: 'Si prega di compilare in stampatello.', say: 'see PREH-gah dee kohm-pee-LAH-reh een stahm-pah-TEHL-loh', means: 'Please fill in block letters.' } },
      {
        check: {
          ask: 'A field has a star and says “campo obbligatorio.” What is it?',
          replies: ['A field you may skip', 'A field you must fill in', 'A field for the clerk'],
          right: 1,
          why: 'Obbligatorio means required. Facoltativo is optional. A form with a required field left empty is often sent back.',
        },
      },
      {
        say: 'You will also see a privacy line. A form that collects your data should tell you what happens to it. You may be asked to agree by checking a box.',
        board: {
          title: 'The privacy line',
          lines: [
            'Informativa sulla privacy = the privacy notice',
            'Acconsento al trattamento dei dati personali',
            '= I agree to the processing of my personal data',
            'Read it. Check the box only if you agree.',
          ],
        },
      },
      { say: 'The rule for any form: never invent data. If a field does not apply, or you lack the item it asks for, ask the office. Do not fill it with a guess.' },
      {
        check: {
          ask: 'A form asks for a codice fiscale, an Italian tax number, and you do not have one. What do you do?',
          replies: ['Invent a number so it looks complete', 'Leave it, and ask the office how to fill it', 'Copy a friend’s number'],
          right: 1,
          why: 'Never invent or borrow an official number. A wrong number can cause trouble. Ask the office or the school how people without one should fill the form.',
        },
      },
      { say: 'Next, a notice from the town. It uses the same formal voice and a few words that mean work or interruption. Read it for what, when and who.' },
      {
        say: 'Here is a typical one, the kind posted at a door: it tells you what stops, when, and what to do about it.',
        board: {
          title: 'A notice',
          lines: [
            'AVVISO ALLA CITTADINANZA',
            'Giovedì dalle 9 alle 13: interruzione dell’acqua.',
            'Si prega di fare scorta d’acqua.',
            'Per informazioni: ufficio tecnico del Comune.',
          ],
        },
      },
      { phrase: { text: 'Giovedì dalle nove alle tredici, niente acqua.', say: 'joh-veh-DEE DAHL-leh NOH-veh AHL-leh TREH-dee-chee NYEHN-teh AHK-kwah', means: 'Thursday from nine to one, no water.' } },
      { say: 'The 24-hour clock is common on notices. Alle tredici is 13:00, one in the afternoon. Subtract twelve and you have it.' },
      { speak: { text: 'In allegato trova il modulo compilato.', say: 'een ahl-leh-GAH-toh TROH-vah eel moh-DOO-loh kohm-pee-LAH-toh', means: 'Attached is the completed form.' } },
      { speak: { text: 'Allego copia del documento.', say: 'ahl-LEH-goh KOH-pyah dehl doh-koo-MEHN-toh', means: 'I attach a copy of the ID.' } },
      { speak: { text: 'Il campo è obbligatorio.', say: 'eel KAHM-poh EH ohb-blee-gah-TOH-ryoh', means: 'The field is required.' } },
      {
        say: 'When the form is ready you send it with a short email. Use the formal pattern from lesson 7, and say what is attached so nothing is missed.',
        board: {
          title: 'The email that sends it back',
          lines: [
            'Gentile Segreteria,',
            'in allegato trova il modulo compilato.',
            'Allego anche copia del documento.',
            'Resto a disposizione. Cordiali saluti, Nome Cognome',
          ],
        },
      },
      { phrase: { text: 'Luogo e data di nascita.', say: 'LWOH-goh eh DAH-tah dee NAH-shee-tah', means: 'Place and date of birth.' } },
      { phrase: { text: 'Acconsento al trattamento dei dati personali.', say: 'ahk-kohn-SEHN-toh ahl traht-tah-MEHN-toh day DAH-tee pehr-soh-NAH-lee', means: 'I agree to the processing of my personal data.' } },
      { translate: { ask: 'Write in Italian: Place and date of birth.', accept: ['Luogo e data di nascita'], hint: 'luogo + e + data + di + the word for “birth”' } },
      { translate: { ask: 'Write in Italian: Please fill in block letters.', accept: ['Si prega di compilare in stampatello', 'Compilare in stampatello', 'Si prega di scrivere in stampatello', 'Scrivere in stampatello'], hint: 'start with Si prega di …' } },
      {
        listen: {
          text: 'L’acqua sarà interrotta giovedì dalle nove alle tredici.',
          ask: 'What happens on Thursday?',
          replies: ['No water from 9 AM to 1 PM', 'No water from 9 PM to 1 AM', 'No gas all day'],
          right: 0,
          why: 'Sarà interrotta means will be cut off. Dalle nove alle tredici is from 9:00 to 13:00. Tredici is thirteen: one in the afternoon.',
        },
      },
      {
        explain: {
          ask: 'In your own words: what do you do when a form field is unclear or asks for something you do not have?',
          look: ['ask', 'office', 'not', 'invent', 'guess'],
          model: 'I do not guess and I do not invent anything. I ask the office or the person who gave me the form how to fill that field, and I write down their answer.',
        },
      },
      { pause: 'Domande? Any questions about forms, dates, notices or the email? Ask me, hold V to talk or type it.' },
      { say: 'Unit four is yours. You will build one real project from Italian sources, over four lessons, and keep it. Think about a town you would like to know.' },
    ],
    recap: [
      'Fields are labels: cognome before nome, luogo e data di nascita, residenza. Dates run day, month, year. Obbligatorio is required.',
      'Si prega di… is a formal please. Read the privacy line and check the box only if you agree. Never invent or borrow an official number: ask the office.',
      'Send a form with a formal email: Gentile…, in allegato trova…, cordiali saluti. Notices say what, when and who: check the 24-hour times.',
    ],
    words: [
      { term: 'il cognome', means: 'surname', say: 'eel kohn-YOH-meh' },
      { term: 'il nome', means: 'first name', say: 'eel NOH-meh' },
      { term: 'la residenza', means: 'home address', say: 'lah reh-zee-DEHN-tsah' },
      { term: 'la firma', means: 'signature', say: 'lah FEER-mah' },
      { term: 'compilare', means: 'to fill in', say: 'kohm-pee-LAH-reh' },
      { term: 'in stampatello', means: 'in block letters', say: 'een stahm-pah-TEHL-loh' },
      { term: 'obbligatorio', means: 'required', say: 'ohb-blee-gah-TOH-ryoh' },
      { term: 'allegare', means: 'to attach', say: 'ahl-leh-GAH-reh' },
      { term: 'l’avviso', means: 'the notice', say: 'lahv-VEE-zoh' },
      { term: 'l’interruzione', means: 'the interruption, cut-off', say: 'leen-tehr-roo-TSYOH-neh' },
    ],
    homework: {
      deed: 'Fill a real Italian form with pretend data and write the sending email',
      how: '1. Find a real Italian form online, such as a library or gym enrollment form. 2. Fill it with PRETEND details and write ESEMPIO across the top. Never use your real ID numbers. 3. Mark each field as required or optional. 4. Write the formal email that would send it, in Italian, four lines. Do not submit anything. Keep the form and the email.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'ital301-13',
    title: 'Your project, step 1: choose a town and plan the reading',
    minutes: 13,
    goals: [
      'Choose one Italian town and three or more real Italian sources',
      'List the sections of a visitor’s guide in Italian',
      'Keep a source log so every fact can be traced back',
    ],
    steps: [
      {
        say: 'Buongiorno! Unit four is one project, four lessons, and it is yours to keep: a visitor’s guide to one Italian town, built from Italian sources.',
        board: {
          title: 'ITAL 301 · Lesson 13: Your project, step 1',
          lines: [
            'The project: a two-page visitor’s guide to one town',
            'Built only from Italian-language sources',
            'Step 1 today: choose, plan, start a source log',
            'Steps 2, 3, 4: read and write, check, finish and show',
          ],
        },
      },
      { say: 'Why this project? It uses the whole class: signs and hours, news, formal pages and the past tense for history. And it is useful.' },
      { say: 'At the end you will have a real guide, with sources, that you read in Italian and wrote up yourself. It is not a translation exercise.' },
      {
        say: 'First choose the town. Choose a place you could find at least three Italian pages about. A small town is easier than Rome, and more interesting.',
        board: {
          title: 'Choosing your town',
          lines: [
            'A real town you are curious about',
            'At least three Italian pages exist about it',
            'Small or medium: a borgo is perfect (a small old town)',
            'One town only: depth beats a long list',
          ],
        },
      },
      { phrase: { text: 'Che cosa c’è da vedere?', say: 'keh KOH-zah cheh dah veh-DEH-reh', means: 'What is there to see?' } },
      { say: 'Next, the sources. The best are official: the town’s own site, il Comune, and the tourist office. Local papers and museums add detail.' },
      {
        say: 'Not every page is equal. Rate each source as you log it. An official page updated this year beats an old blog every time.',
        board: {
          title: 'The source log',
          lines: [
            'Fonte = the source (name and address)',
            'Tipo: ufficiale / giornale / museo / privato',
            'Data = when the page was updated',
            'Letta il = the day you read it',
            'Fidata? sì / no / da controllare',
          ],
        },
      },
      {
        check: {
          ask: 'You need a museum’s opening hours. Which source do you trust first?',
          replies: ['A forum post from years ago', 'The museum’s own official page', 'A friend’s memory'],
          right: 1,
          why: 'The official page is closest to the source and is most likely to be current. Check its date, and look for a second source before you trust it.',
        },
      },
      { say: 'Keep the log in a plain file or a spreadsheet. A log nobody can find again is useless, and so is a fact with no source beside it.' },
      { phrase: { text: 'Il sito ufficiale del Comune.', say: 'eel SEE-toh oof-fee-CHAH-leh dehl koh-MOO-neh', means: 'The official site of the town council.' } },
      {
        say: 'Now the shape of the guide. Five sections are enough for two pages. Each one is a question a visitor asks, and each has an Italian name.',
        board: {
          title: 'The sections of the guide',
          lines: [
            'Cosa vedere = what to see',
            'Come arrivare = how to get there',
            'Orari e biglietti = hours and tickets',
            'Dove mangiare = where to eat',
            'Eventi = events',
          ],
        },
      },
      { say: 'Reading with a purpose saves hours. Skim to find the right page: titles, headings, the first lines. Then scan the page for numbers, days and names.' },
      {
        check: {
          ask: 'You want the ticket price of a castle. How do you read its page?',
          replies: ['Read every word slowly from the top', 'Scan for numbers and the word euro', 'Skip the page'],
          right: 1,
          why: 'Scan when you look for one fact. Your eyes hunt for numbers and euro, then you read just that sentence closely.',
        },
      },
      { phrase: { text: 'Come si arriva in centro?', say: 'KOH-meh see ahr-REE-vah een CHEHN-troh', means: 'How do you get to the center?' } },
      { say: 'The plan is four sittings. Today you plan. Then you read and write up the facts. Then you check them. Then you finish and show it.' },
      {
        say: 'Here is the plan on one board. Keep it on your wall or in your notes. Each lesson’s homework is one of these steps, done in real life.',
        board: {
          title: 'The plan: four sittings',
          lines: [
            '13 Plan: town, sources, sections, source log',
            '14 Do: read, pull out facts, write in your own words',
            '15 Check: a second source, then your own Italian',
            '16 Finish: one page to show, a résumé line',
          ],
        },
      },
      { phrase: { text: 'Orari e biglietti.', say: 'oh-RAH-ree eh beel-LYEHT-tee', means: 'Hours and tickets.' } },
      { speak: { text: 'Vorrei visitare il castello.', say: 'vohr-REH-ee vee-zee-TAH-reh eel kah-STEHL-loh', means: 'I would like to visit the castle.' } },
      { speak: { text: 'A che ora apre il museo?', say: 'ah keh OH-rah AH-preh eel moo-ZEH-oh', means: 'What time does the museum open?' } },
      { speak: { text: 'L’ufficio turistico è in piazza.', say: 'loof-FEE-choh too-REE-stee-koh EH een PYAHT-tsah', means: 'The tourist office is in the square.' } },
      { translate: { ask: 'Write in Italian: What is there to see?', accept: ['Che cosa c’è da vedere?', 'Cosa c’è da vedere?', 'Che c’è da vedere?'], hint: 'start with Che cosa …' } },
      { translate: { ask: 'Write in Italian: How do you get to the center?', accept: ['Come si arriva in centro?', 'Come si arriva al centro?', 'Come arrivo in centro?', 'Come arrivo al centro?'], hint: 'come + the verb arrivare + in centro' } },
      {
        listen: {
          text: 'L’ufficio turistico è aperto dalle nove alle diciassette.',
          ask: 'When is the tourist office open?',
          replies: ['From 9 AM to 5 PM', 'From 5 PM to 9 PM', 'Only at nine'],
          right: 0,
          why: 'Dalle nove alle diciassette is from 9:00 to 17:00, which is five in the afternoon. Aperto is open.',
        },
      },
      {
        note: {
          prompt: 'Write the town you chose and why, in English, and two Italian questions you want your sources to answer.',
          example: 'Town: Assisi, because I like old towns. Questions: Come si arriva? A che ora apre la basilica?',
        },
      },
      { pause: 'Domande? Any questions about the project, the town or the plan? Ask me, hold V to talk or type it.' },
      { say: 'Next time you start reading: opening hours, prices and the facts a visitor needs, pulled out of real pages.' },
    ],
    recap: [
      'The project is a two-page visitor’s guide to one Italian town, built only from Italian sources, over four sittings: plan, do, check, finish.',
      'Choose a town with at least three Italian pages. Trust official sources first: the Comune’s site and the tourist office. Check the date on the page.',
      'Keep a source log: fonte, tipo, data, letta il. Five sections: cosa vedere, come arrivare, orari e biglietti, dove mangiare, eventi.',
    ],
    words: [
      { term: 'il borgo', means: 'a small old town or village', say: 'eel BOHR-goh' },
      { term: 'la fonte', means: 'the source', say: 'lah FOHN-teh' },
      { term: 'ufficiale', means: 'official', say: 'oof-fee-CHAH-leh' },
      { term: 'l’ufficio turistico', means: 'the tourist office', say: 'loof-FEE-choh too-REE-stee-koh' },
      { term: 'cosa vedere', means: 'what to see', say: 'KOH-zah veh-DEH-reh' },
      { term: 'come arrivare', means: 'how to get there', say: 'KOH-meh ahr-ree-VAH-reh' },
      { term: 'gli orari', means: 'the hours, timetable', say: 'lyee oh-RAH-ree' },
      { term: 'il biglietto', means: 'the ticket', say: 'eel beel-LYEHT-toh' },
      { term: 'il centro', means: 'the center, downtown', say: 'eel CHEHN-troh' },
      { term: 'la piazza', means: 'the square', say: 'lah PYAHT-tsah' },
    ],
    homework: {
      deed: 'Project step 1: choose your town and build the source log and plan',
      how: '1. Pick one real Italian town and write why. 2. Find at least three Italian-language pages about it: the Comune’s site, the tourist office or a local museum, and one more. 3. Make a source log with fonte, tipo, data, letta il and fidata? for each. 4. Write the five section headings in Italian and one question under each. Save the file; you need it for lesson 14.',
      link: 'https://www.italia.it/it',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'ital301-14',
    title: 'Your project, step 2: read, pull out facts, write them up',
    minutes: 14,
    goals: [
      'Pull hours, prices and conditions out of an Italian page',
      'Write each fact in your own short Italian sentence',
      'Keep a word log of what you guessed and what you checked',
    ],
    steps: [
      {
        say: 'Bentornato! You have a town and a source log. Today you do the real work: read your pages and turn them into facts you can use.',
        board: {
          title: 'ITAL 301 · Lesson 14: Your project, step 2',
          lines: [
            'Extract: hours, prices, address, conditions',
            'Write each fact in your own words',
            'The present tense of a guide',
            'A word log: guess, check, keep',
          ],
        },
      },
      { say: 'The rule of this step: read first, then write from memory. If you copy a sentence, you have not understood it, and the guide will not be yours.' },
      {
        say: 'Visitors need the same few facts about any place. These are the words that carry them on Italian pages, so you can find them fast.',
        board: {
          title: 'Words for facts',
          lines: [
            'aperto dal martedì alla domenica = open Tuesday to Sunday',
            'ingresso gratuito = free entry',
            'biglietto intero = full price · ridotto = reduced',
            'prenotazione obbligatoria = booking required',
            'chiuso il lunedì = closed on Mondays',
          ],
        },
      },
      { say: 'Numbers deserve a second look. Read each one aloud in Italian and say what it is: a price, a time, an age or a date.' },
      { phrase: { text: 'Aperto dal martedì alla domenica.', say: 'ah-PEHR-toh dahl mahr-teh-DEE ahl-lah doh-MEH-nee-kah', means: 'Open Tuesday to Sunday.' } },
      { say: 'Watch the range words. Dal lunedì al venerdì means Monday through Friday, both included. It does not mean only Monday and Friday.' },
      {
        check: {
          ask: 'A page says “Aperto dal lunedì al venerdì.” Which days is it open?',
          replies: ['Monday and Friday only', 'Monday through Friday', 'Every day except Monday and Friday'],
          right: 1,
          why: 'Dal … al … is from … to …, and both days count. So the place is open Monday, Tuesday, Wednesday, Thursday and Friday.',
        },
      },
      { say: 'Do not translate word by word. Find the fact first, then say it in your own simple Italian sentence. Simple sentences are easier to check.' },
      { phrase: { text: 'Il biglietto intero costa otto euro.', say: 'eel beel-LYEHT-toh een-TEH-roh KOH-stah OHT-toh EH-oo-roh', means: 'The full ticket costs eight euros.' } },
      {
        say: 'Then write each fact as a short sentence in the present, because a guide speaks of now. Short and plain is better than clever.',
        board: {
          title: 'The present tense of a guide',
          lines: [
            'Il museo apre alle 10.',
            'È chiuso il lunedì.',
            'Il biglietto costa 8 euro.',
            'I bambini entrano gratis.',
          ],
        },
      },
      { say: 'To write in your own words, use a simple method. Read a paragraph. Cover it. Write what you remember. Then uncover it and check the numbers.' },
      {
        check: {
          ask: 'Why write the facts in your own words instead of copying the page?',
          replies: ['Copying hides what you did not understand, and it is not your work', 'Copying is faster and just as good', 'Italian pages cannot be copied'],
          right: 0,
          why: 'Writing it yourself proves you understood it. Copying also passes off someone else’s sentences as yours. Name the source and write your own words.',
        },
      },
      { say: 'Keep a word log as you go. Write the word, your guess, and what the dictionary said. After a week you will know which words you really learned.' },
      {
        say: 'Here is the log. Two columns are enough: what you guessed and what you found. Over time the first column gets shorter.',
        board: {
          title: 'The word log',
          lines: [
            'Parola · Indovinata (my guess) · Controllata (checked)',
            'ridotto · cheaper? · reduced fare',
            'gratuito · free? · free of charge',
            'Keep only the words that surprised you',
          ],
        },
      },
      { say: 'Now let me give you a page to practice on. It is a museum page, written like a real one. Go to the newsstand and read it with Signor Tullio.' },
      {
        lab: {
          title: 'A museum page, and its facts',
          at: 1,
          intro: 'Signor Tullio has printed a museum’s information page. Read it, pull out the facts, and write them in your own words.',
          steps: [
            { do: 'Read the page', see: 'Il museo civico è aperto dal martedì alla domenica, dalle 10 alle 18. Il lunedì è chiuso. Biglietto intero 8 euro, ridotto 5 euro. Ingresso gratuito per i bambini sotto i 6 anni. Prenotazione obbligatoria per i gruppi.' },
            {
              do: 'Find the closed day',
              ask: 'On which day is the museum closed?',
              replies: ['Sunday', 'Monday', 'Tuesday'],
              right: 1,
              why: 'Il lunedì è chiuso: it is closed on Monday. It opens Tuesday through Sunday.',
            },
            {
              do: 'Work out the hours',
              ask: 'How many hours a day is it open?',
              replies: ['Six', 'Eight', 'Ten'],
              right: 1,
              why: 'From 10 to 18, which is 10:00 to 6 PM, is eight hours.',
            },
            {
              do: 'Read the price',
              ask: 'A five-year-old visits with a ticket-holding adult. What does the child pay?',
              replies: ['Nothing', '5 euros', '8 euros'],
              right: 0,
              why: 'Ingresso gratuito per i bambini sotto i 6 anni means free entry for children under six. A five-year-old is under six.',
            },
            {
              do: 'Read the condition',
              ask: 'A school group wants to come. What must the group do?',
              replies: ['Book ahead', 'Pay in advance in cash', 'Nothing'],
              right: 0,
              why: 'Prenotazione obbligatoria means booking required. The group must book before it comes.',
            },
            { do: 'Write it up', see: 'You write: “Aperto da martedì a domenica, 10–18. Chiuso il lunedì. Biglietto 8 euro, ridotto 5. Bambini sotto i 6 anni gratis. Gruppi: prenotare.”' },
          ],
          record: 'Add to your word log two words from this page that you had to check.',
          after: 'Hours, prices and a condition, in your own words and short. That is a guide’s entry.',
        },
      },
      { phrase: { text: 'Ingresso gratuito per i bambini.', say: 'een-GREHS-soh grah-too-EE-toh pehr ee bahm-BEE-nee', means: 'Free entry for children.' } },
      { phrase: { text: 'Prenotazione obbligatoria per i gruppi.', say: 'preh-noh-tah-TSYOH-neh ohb-blee-gah-TOH-ryah pehr ee GROOP-pee', means: 'Booking required for groups.' } },
      { speak: { text: 'Il museo è chiuso il lunedì.', say: 'eel moo-ZEH-oh EH KYOO-zoh eel loo-neh-DEE', means: 'The museum is closed on Monday.' } },
      { speak: { text: 'Il biglietto ridotto costa cinque euro.', say: 'eel beel-LYEHT-toh ree-DOHT-toh KOH-stah CHEEN-kweh EH-oo-roh', means: 'The reduced ticket costs five euros.' } },
      { speak: { text: 'Si può prenotare online.', say: 'see PWOH preh-noh-TAH-reh ohn-LAH-een', means: 'You can book online.' } },
      { translate: { ask: 'Write in Italian: The museum is closed on Monday.', accept: ['Il museo è chiuso il lunedì', 'Il museo è chiuso lunedì', 'Il museo è chiuso di lunedì', 'Il museo è chiuso tutti i lunedì'], hint: 'il museo + è + chiuso + the day' } },
      { translate: { ask: 'Write in Italian: Free entry for children.', accept: ['Ingresso gratuito per i bambini', 'Ingresso gratuito ai bambini', 'Ingresso libero per i bambini', 'Entrata gratuita per i bambini'], hint: 'ingresso + the word for “free of charge”' } },
      {
        listen: {
          text: 'Il biglietto intero costa otto euro e il ridotto cinque.',
          ask: 'How much is a reduced ticket?',
          replies: ['5 euros', '8 euros', 'It is free'],
          right: 0,
          why: 'The full ticket, intero, costs eight and the ridotto costs five. Ridotto is the reduced fare, for students or seniors for example.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how do you turn a paragraph of an Italian page into your own facts?',
          look: ['read', 'cover', 'remember', 'own words', 'check'],
          model: 'I read a paragraph, cover it, and write the facts I remember in short sentences of my own. Then I uncover it and check every number, day and name against the page.',
        },
      },
      { pause: 'Domande? Any questions about pulling out facts or the word log? Ask me, hold V to talk or type it.' },
      { say: 'Next time you check your work: a second source, and your own Italian, line by line.' },
    ],
    recap: [
      'Look for the words that carry facts: aperto dal… al…, chiuso il…, intero and ridotto, gratuito, prenotazione obbligatoria. Dal… al… counts both days.',
      'Read a paragraph, cover it, write what you remember in short present-tense sentences, then check every number against the page.',
      'Keep a word log with your guess and the checked meaning. Name each source, and write in your own words rather than copy.',
    ],
    words: [
      { term: 'aperto dal… al…', means: 'open from… to…', say: 'ah-PEHR-toh dahl… ahl…' },
      { term: 'chiuso il lunedì', means: 'closed on Mondays', say: 'KYOO-zoh eel loo-neh-DEE' },
      { term: 'intero', means: 'full price, whole', say: 'een-TEH-roh' },
      { term: 'ridotto', means: 'reduced fare', say: 'ree-DOHT-toh' },
      { term: 'gratuito', means: 'free of charge', say: 'grah-too-EE-toh' },
      { term: 'il bambino', means: 'the child', say: 'eel bahm-BEE-noh' },
      { term: 'il gruppo', means: 'the group', say: 'eel GROOP-poh' },
      { term: 'prenotare', means: 'to book', say: 'preh-noh-TAH-reh' },
      { term: 'obbligatorio', means: 'required', say: 'ohb-blee-gah-TOH-ryoh' },
      { term: 'il museo civico', means: 'the town museum', say: 'eel moo-ZEH-oh CHEE-vee-koh' },
    ],
    homework: {
      deed: 'Project step 2: pull out 15 facts from your sources and write them up',
      how: '1. Open your source log from lesson 13. 2. Read your pages and, for each of the five sections, pull out about three facts: hours, prices, days, directions. 3. Write each fact as one short Italian sentence in your own words, and put the source beside it. 4. Start the word log with 15 words: your guess and the checked meaning. Save the notes.',
      link: 'https://www.wordreference.com/iten/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'ital301-15',
    title: 'Your project, step 3: check a second source and your Italian',
    minutes: 13,
    goals: [
      'Cross-check a fact with a second source and decide which to trust',
      'Catch false friends, number slips and wrong dates in your own draft',
      'Correct your own Italian with a short checklist and a dictionary',
    ],
    steps: [
      {
        say: 'Buongiorno! You have facts and sentences. Today you try to break them. A guide that is wrong about the hours is worse than no guide at all.',
        board: {
          title: 'ITAL 301 · Lesson 15: Your project, step 3',
          lines: [
            'Cross-check each fact with a second source',
            'Seasons and dates: winter hours, summer hours',
            'Check your own Italian: five points',
            'Past and present in a town’s story',
          ],
        },
      },
      { say: 'Checking is the step people skip. It is also what separates a careful reader from a hopeful one, and any employer can see the difference.' },
      {
        say: 'The method is simple. Find a second, independent source for each fact that matters most: hours, prices, and how to get there.',
        board: {
          title: 'Cross-check a fact',
          lines: [
            'Find a second, independent source',
            'They agree? Keep the fact, note both sources',
            'They differ? Trust the official, newest page',
            'Still unsure? Write: da verificare (to check)',
          ],
        },
      },
      { phrase: { text: 'Le fonti non sono d’accordo.', say: 'leh FOHN-tee nohn SOH-noh dahk-KOHR-doh', means: 'The sources do not agree.' } },
      { say: 'Hours change with the season. Many Italian pages say so in small print, and a fact without its season can be wrong half the year.' },
      {
        say: 'Look for these words near the hours. They tell you the fact has a season, or that it may change without notice.',
        board: {
          title: 'Dates and seasons',
          lines: [
            'orario invernale / estivo = winter / summer hours',
            'salvo variazioni = subject to change',
            'aggiornato al… = updated on…',
            'chiuso nei giorni festivi = closed on holidays',
          ],
        },
      },
      {
        check: {
          ask: 'Two pages give different closing times. One is the museum’s own site, updated last month, and the other a blog from years ago. Which do you use?',
          replies: ['The blog: it is more detailed', 'The museum’s site: it is official and recent', 'The average of the two'],
          right: 1,
          why: 'Official and recent wins. Note the other as an old source, and if the dates or season still do not match, write da verificare.',
        },
      },
      { say: 'Fix the biggest problems first. A wrong hour matters far more than a missing accent, though a careful guide has neither.' },
      { phrase: { text: 'Orario invernale, salvo variazioni.', say: 'oh-RAH-ryoh een-vehr-NAH-leh SAHL-voh vah-ryah-TSYOH-nee', means: 'Winter hours, subject to change.' } },
      { say: 'Now your own Italian. Read your sentences as a stranger would. These five checks find nearly every mistake a learner makes in a short text.' },
      {
        say: 'Do them one at a time, with a finger under each word. Use a dictionary when you doubt, and trust it over your ear.',
        board: {
          title: 'Check your own Italian',
          lines: [
            '1 Il or la? Endings agree: la chiesa antica',
            '2 Accents: è (is) · e (and) · città · più · perché',
            '3 Apostrophe: un’ora (f) but un amico (m)',
            '4 Preposition + article: nel castello, della città',
            '5 Double letters: piazza, palazzo, castello',
          ],
        },
      },
      {
        check: {
          ask: 'Spot the error: “Il castello e molto bello.”',
          replies: ['Missing accent: it should be è', 'Wrong article: it should be la', 'Nothing is wrong'],
          right: 0,
          why: 'È with an accent is the verb is, while e without one is the word and. The sentence should read: Il castello è molto bello.',
        },
      },
      {
        check: {
          ask: 'Which is correct?',
          replies: ['un ora', 'una ora', 'un’ora'],
          right: 2,
          why: 'Ora is feminine, so it is una ora, and before a vowel una shortens with an apostrophe: un’ora. Un amico is masculine, so there is no apostrophe.',
        },
      },
      { say: 'Last, the past. A guide mostly speaks in the present, but a town has a history, and you now know the right tenses for it.' },
      {
        say: 'The remoto is for single events in history, the imperfetto for how things were, and the present for what the visitor sees today.',
        board: {
          title: 'Past and present in a town’s story',
          lines: [
            'Il castello fu costruito nel Medioevo. (a single event)',
            'Allora la città era piccola. (the scene)',
            'Oggi il castello è un museo. (what you see now)',
            'Never invent a date: copy it from a source',
          ],
        },
      },
      { say: 'A dictionary is a tool, not a test. Treccani and WordReference give meanings, examples and the gender of each noun. Use them often.' },
      { phrase: { text: 'Il castello fu costruito nel Medioevo.', say: 'eel kah-STEHL-loh FOO koh-STROO-ee-toh nehl meh-dyoh-EH-voh', means: 'The castle was built in the Middle Ages.' } },
      { phrase: { text: 'Oggi il castello è un museo.', say: 'OHD-jee eel kah-STEHL-loh EH oon moo-ZEH-oh', means: 'Today the castle is a museum.' } },
      { speak: { text: 'Controllo un’altra fonte.', say: 'kohn-TROHL-loh oon-AHL-trah FOHN-teh', means: 'I check another source.' } },
      { speak: { text: 'Qui c’è un errore.', say: 'kwee CHEH oon ehr-ROH-reh', means: 'There is a mistake here.' } },
      { speak: { text: 'L’orario è da verificare.', say: 'loh-RAH-ryoh EH dah veh-ree-fee-KAH-reh', means: 'The hours need checking.' } },
      { translate: { ask: 'Write in Italian: Winter hours, subject to change.', accept: ['Orario invernale, salvo variazioni', 'Orario invernale salvo variazioni'], hint: 'orario + the word for “winter” + salvo …' } },
      { translate: { ask: 'Write in Italian: Today the castle is a museum.', accept: ['Oggi il castello è un museo', 'Il castello oggi è un museo', 'Il castello è oggi un museo', 'Il castello è un museo oggi'], hint: 'oggi + il castello + è + un museo' } },
      {
        listen: {
          text: 'Attenzione: l’orario è cambiato, controlla il sito.',
          ask: 'What is the warning?',
          replies: ['The hours changed: check the site', 'The site is closed', 'The museum is free'],
          right: 0,
          why: 'L’orario è cambiato means the hours have changed. Controlla il sito is check the site. Always check before you travel.',
        },
      },
      {
        note: {
          prompt: 'Write your own checklist for checking a fact and a sentence of Italian, in your own words, in English.',
          example: 'Second source for hours and prices. Check season and date. Then è/e, accents, il/la, apostrophes, double letters.',
        },
      },
      { pause: 'Domande? Any questions about checking sources or your Italian? Ask me, hold V to talk or type it.' },
      { say: 'Last step next time. You will finish your guide, and learn to describe it truthfully on a résumé and in an interview.' },
    ],
    recap: [
      'Cross-check each key fact with a second, independent source. If they differ, trust the official, newest page, and write da verificare if still unsure.',
      'Look for orario invernale or estivo, salvo variazioni and aggiornato al. A fact without its season can be wrong half the year.',
      'Check your Italian: il or la, accents (è and e), apostrophes (un’ora), preposition plus article, double letters. Remoto for events, present for today.',
    ],
    words: [
      { term: 'd’accordo', means: 'in agreement', say: 'dahk-KOHR-doh' },
      { term: 'verificare', means: 'to check, to verify', say: 'veh-ree-fee-KAH-reh' },
      { term: 'orario invernale', means: 'winter hours', say: 'oh-RAH-ryoh een-vehr-NAH-leh' },
      { term: 'orario estivo', means: 'summer hours', say: 'oh-RAH-ryoh eh-STEE-voh' },
      { term: 'salvo variazioni', means: 'subject to change', say: 'SAHL-voh vah-ryah-TSYOH-nee' },
      { term: 'aggiornato', means: 'updated', say: 'ahd-johr-NAH-toh' },
      { term: 'l’errore', means: 'the mistake', say: 'lehr-ROH-reh' },
      { term: 'il Medioevo', means: 'the Middle Ages', say: 'eel meh-dyoh-EH-voh' },
      { term: 'costruito', means: 'built', say: 'koh-stroo-EE-toh' },
      { term: 'controllare', means: 'to check', say: 'kohn-trohl-LAH-reh' },
    ],
    homework: {
      deed: 'Project step 3: check your facts with second sources and fix your Italian',
      how: '1. Open your notes from lesson 14 and draft the guide: about 120 words of Italian, five short sections. 2. For the five facts that matter most (hours, prices, directions), find a second source and mark each as agree, differ or da verificare. 3. Run the five-point Italian check on your draft and mark every fix with a pen. 4. Check three doubtful words in a dictionary. Save the marked draft.',
      link: 'https://www.treccani.it/vocabolario/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'ital301-16',
    title: 'Your project, step 4: finish it, show it, name it honestly',
    minutes: 13,
    goals: [
      'Finish the guide as one clean page with its sources',
      'Describe your Italian reading honestly on a résumé',
      'Say what the project shows in an interview, and plan what to learn next',
    ],
    steps: [
      {
        say: 'Bentornato! Last lesson of the class. You have a checked draft. Today you finish it, learn to show it, and decide where your Italian goes next.',
        board: {
          title: 'ITAL 301 · Lesson 16: Your project, step 4',
          lines: [
            'Finish: one clean page, sources at the bottom',
            'Show it to a real reader and listen',
            'Name it honestly: résumé line, interview answer',
            'What to read and learn next',
          ],
        },
      },
      { say: 'Finishing is a skill of its own. A guide that is good but messy will not be read. A guide that is clear, short and sourced will be.' },
      {
        say: 'Lay it out like a real visitor’s page. A short welcome in Italian, your five sections, and a list of sources with the date you read each.',
        board: {
          title: 'Finish the guide',
          lines: [
            'Title and a short welcome in Italian',
            'Five sections, two or three lines each',
            'English beside it, if you like, so friends can read',
            'Fonti: your sources, with the dates you read them',
          ],
        },
      },
      { phrase: { text: 'Benvenuti! Questa è una piccola guida.', say: 'behn-veh-NOO-tee KWEH-stah EH OO-nah PEEK-koh-lah GWEE-dah', means: 'Welcome! This is a small guide.' } },
      { say: 'Put the sources at the bottom with the title of each page and the date you read it. It shows you did the work, and it lets the reader check you.' },
      {
        check: {
          ask: 'Why list your sources at the bottom of a guide?',
          replies: ['To fill space', 'So the reader can check you, and to show you did the work', 'Because Italian pages require it'],
          right: 1,
          why: 'Sources make the guide trustworthy and let anyone verify a fact. They are also part of an honest piece of work, like a student’s citations.',
        },
      },
      { phrase: { text: 'Le fonti sono elencate in fondo.', say: 'leh FOHN-tee SOH-noh eh-lehn-KAH-teh een FOHN-doh', means: 'The sources are listed at the bottom.' } },
      { say: 'Do not oversell. If your guide has gaps, say so on the page with da verificare. Honesty makes the rest of it more believable.' },
      { say: 'Show it to one real reader. A friend, a teacher, or someone who has been to the town. Ask only: what is unclear, and what is missing?' },
      { say: 'Then fix what they tell you. One round of feedback improves nearly any short document, and it is a habit that any workplace values.' },
      { say: 'Now naming it. Be honest about your level. This class gives you real reading skill, but it is not fluency. Say what you can do, and say it plainly.' },
      {
        say: 'On a résumé, a short true line beats a big vague one. If a real certificate matters, there are official Italian exams: CELI, CILS and PLIDA.',
        board: {
          title: 'On a résumé',
          lines: [
            'Italian: reading, intermediate (self-assessed)',
            'Project: visitor’s guide to [town], from Italian sources',
            'Read and summarized menus, news, forms and emails',
            'A certificate? CELI, CILS or PLIDA are real exams',
          ],
        },
      },
      {
        check: {
          ask: 'Which résumé line is honest for someone who has just finished this class?',
          replies: ['Italian: fluent', 'Italian: reading, intermediate (self-assessed)', 'Italian: professional translator'],
          right: 1,
          why: 'Say what is true: reading skill at an intermediate level, and you assessed yourself. Fluency and translating are claims you cannot back up yet.',
        },
      },
      {
        say: 'In an interview, tell it as a short story: what you did, what you found, what you checked. Here are two sentences in Italian you can say.',
        board: {
          title: 'In an interview',
          lines: [
            'Ho preparato una guida di una città italiana.',
            'Ho usato fonti in italiano e le ho controllate.',
            'So leggere articoli, e-mail e menu.',
            'Cerco di migliorare ogni giorno.',
          ],
        },
      },
      { phrase: { text: 'Ho preparato una guida in due lingue.', say: 'oh preh-pah-RAH-toh OO-nah GWEE-dah een DOO-eh LEEN-gweh', means: 'I prepared a guide in two languages.' } },
      { phrase: { text: 'Leggo l’italiano ogni giorno.', say: 'LEHG-goh lee-tahl-YAH-noh OHN-yee JOHR-noh', means: 'I read Italian every day.' } },
      { speak: { text: 'So leggere articoli, e-mail e menu.', say: 'soh LEHJ-jeh-reh ahr-TEE-koh-lee EE-mehl eh meh-NOO', means: 'I can read articles, emails and menus.' } },
      { speak: { text: 'Cerco di migliorare ogni giorno.', say: 'CHEHR-koh dee meel-yoh-RAH-reh OHN-yee JOHR-noh', means: 'I try to improve every day.' } },
      { speak: { text: 'Mi piacerebbe parlare di più.', say: 'mee pyah-cheh-REHB-beh pahr-LAH-reh dee PYOO', means: 'I would like to speak more.' } },
      {
        say: 'What next? Read a little every day, as Signor Tullio says. And start speaking: ITAL 302 is next, and it is all conversation.',
        board: {
          title: 'What to learn next',
          lines: [
            'A little reading daily: ANSA, Il Post',
            'Look up words in Treccani or WordReference',
            'Listen with subtitles: RaiPlay, Italian TV',
            'Find a language-exchange partner and talk',
            'ITAL 302: conversation and culture',
          ],
        },
      },
      { translate: { ask: 'Write in Italian: I can read emails and menus.', accept: ['So leggere e-mail e menu', 'So leggere email e menu', 'Posso leggere email e menu', 'Riesco a leggere email e menu', 'So leggere le email e i menu'], hint: 'start with So leggere …' } },
      { translate: { ask: 'Write in Italian: The sources are listed at the bottom.', accept: ['Le fonti sono elencate in fondo', 'Le fonti sono in fondo', 'Le fonti sono indicate in fondo', 'Le fonti sono elencate in fondo alla pagina'], hint: 'le fonti + sono + elencate + in fondo' } },
      {
        listen: {
          text: 'Ho letto tre articoli e due siti ufficiali.',
          ask: 'What did the speaker read?',
          replies: ['Three articles and two official sites', 'Two articles and three sites', 'Three books'],
          right: 0,
          why: 'Ho letto is I read, from leggere. Tre articoli is three articles and due siti ufficiali is two official sites.',
        },
      },
      {
        explain: {
          ask: 'In your own words: what does your project show an employer or a teacher about your Italian?',
          look: ['read', 'sources', 'check', 'own words', 'honest'],
          model: 'It shows that I can find facts in real Italian sources, check them against a second source, and write them up clearly in my own words. It also shows I describe my level honestly.',
        },
      },
      { pause: 'Domande? Any last questions about finishing, showing or naming your project? Ask me, hold V to talk or type it.' },
      { say: 'Congratulazioni. You began by reading signs and menus, and you finish with a guide made from real Italian pages. Questa è lettura vera.' },
    ],
    recap: [
      'Finish the guide as one clean page: a welcome in Italian, five short sections, and Fonti at the bottom with the dates you read them.',
      'Show it to a real reader and fix what they say. Describe your level honestly: reading, intermediate, self-assessed. CELI, CILS, PLIDA are real exams.',
      'In an interview tell what you did, found and checked. Read daily, use a dictionary, listen with subtitles, find a partner, then take ITAL 302.',
    ],
    words: [
      { term: 'benvenuti', means: 'welcome (to several people)', say: 'behn-veh-NOO-tee' },
      { term: 'la guida', means: 'the guide', say: 'lah GWEE-dah' },
      { term: 'elencato', means: 'listed', say: 'eh-lehn-KAH-toh' },
      { term: 'in fondo', means: 'at the bottom, at the end', say: 'een FOHN-doh' },
      { term: 'ho preparato', means: 'I prepared', say: 'oh preh-pah-RAH-toh' },
      { term: 'ho letto', means: 'I read (past)', say: 'oh LEHT-toh' },
      { term: 'migliorare', means: 'to improve', say: 'meel-yoh-RAH-reh' },
      { term: 'il curriculum', means: 'the résumé, CV', say: 'eel koor-REEK-oo-loom' },
      { term: 'il colloquio', means: 'the interview', say: 'eel kohl-LOH-kwyoh' },
      { term: 'congratulazioni', means: 'congratulations', say: 'kohn-grah-too-lah-TSYOH-nee' },
    ],
    homework: {
      deed: 'Project step 4: finish the guide, get feedback, write your résumé line',
      how: '1. Make the final one-page guide from your checked draft: title, a short Italian welcome, five sections, Fonti with dates. 2. Show it to one real person and ask what is unclear and what is missing; fix one thing. 3. Write one honest résumé line and a two-sentence interview answer in English. 4. Say your answer aloud in Italian and record 30 seconds on your phone. Keep the guide, the line and the recording.',
      link: 'https://europass.europa.eu/',
    },
  },
];

export const EXAM = [
  {
    ask: 'A shop notice says: “Chiuso la domenica e nei giorni festivi.” When can you NOT shop there?',
    replies: ['Only on Sundays', 'On Sundays and on holidays', 'On weekdays', 'Only in the evening'],
    right: 1,
    why: 'Festivi are the holidays, the days off. So the shop is closed on Sundays and holidays.',
  },
  {
    ask: 'Which verb form is the passato remoto of “vedere,” for lui?',
    replies: ['vedeva', 'ha visto', 'vedrà', 'vide'],
    right: 3,
    why: 'Vide is the passato remoto of vedere. Vedeva is the imperfetto, ha visto the passato prossimo, and vedrà the futuro.',
  },
  {
    ask: 'A menu says “Tagliatelle ai funghi.” What is the dish?',
    replies: ['Ribbon pasta with mushrooms', 'Ribbon pasta baked in the oven', 'Ribbon pasta with clams', 'Mushrooms as a side dish'],
    right: 0,
    why: 'Ai funghi means with mushrooms. Al forno would be baked, and alle vongole would be with clams.',
  },
  {
    ask: 'On the bill: “Coperto 2,00,” for two diners. What is it?',
    replies: ['A tip for the waiter', 'A discount for two', 'A charge for each person at the table', 'A tax on wine'],
    right: 2,
    why: 'Il coperto is a charge per person for the table and the bread. It is not a tip, so check it before you add one.',
  },
  {
    ask: 'A headline reads: “Approvata la legge sul riciclo.” What happened?',
    replies: ['The recycling law was passed', 'The recycling law was canceled', 'A man recycled the law', 'Recycling is forbidden'],
    right: 0,
    why: 'A participle alone says it was done: approvata, passed. Legge is law and riciclo is recycling.',
  },
  {
    ask: 'Which pair of a false friend and its meaning is right?',
    replies: ['libreria = library', 'camera = camera', 'parenti = relatives', 'morbido = morbid'],
    right: 2,
    why: 'Parenti are relatives. A library is a biblioteca, a camera is a macchina fotografica, and morbido means soft.',
  },
  {
    ask: 'An ad reads: “Cercasi cameriere.” What does the restaurant want?',
    replies: ['To sell a waiter', 'To rent a room', 'A free table', 'A waiter: it is a job ad'],
    right: 3,
    why: 'Cercasi means wanted, so the restaurant is looking for a waiter. For sale is vendesi and for rent is affittasi.',
  },
  {
    ask: 'A friend ends a text with “tvb.” What does it mean?',
    replies: ['Thanks very much', 'Ti voglio bene: love you, to a friend or family', 'Tell me when you arrive', 'Be there at five'],
    right: 1,
    why: 'Tvb stands for ti voglio bene, a warm closing for friends and family. Ti amo is the stronger, romantic one.',
  },
  {
    ask: 'You write to a professor you have never met. Which opening is right?',
    replies: ['Ciao professore!', 'Ehi Rossi,', 'Gentile professor Rossi,', 'Caro amico,'],
    right: 2,
    why: 'Gentile plus the title and surname is the standard formal opening. The others are far too casual for a first email to a professor.',
  },
  {
    ask: 'In a fairy tale you read: “Il re disse: «Vieni!» E furono felici.” Which tense are disse and furono?',
    replies: ['Passato remoto', 'Passato prossimo', 'Imperfetto', 'Futuro'],
    right: 0,
    why: 'Disse and furono are the passato remoto of dire and essere. It is the tense of stories and fairy tales.',
  },
  {
    ask: 'An Italian form asks “Data di nascita” and you write 07/03/1999. Which date does it mean?',
    replies: ['July 3, 1999', 'March 7, 1999', 'July 7, 1999', 'March 3, 1999'],
    right: 1,
    why: 'Italian forms use day, month, year, so 07/03/1999 is the seventh of March. In U.S. order the same digits would read as July 3.',
  },
  {
    ask: 'A bill for two shows: 2 primi 20,00; 1 secondo 15,00; acqua 3,00; coperto 2 x 2,00. What is the total?',
    replies: ['39 euros', '40 euros', '42 euros', '44 euros'],
    right: 2,
    why: '20 + 15 + 3 = 38, and the coperto is 2 x 2 = 4. The total is 42 euros. Forgetting the coperto gives 38.',
  },
  {
    ask: 'An article says “Il costo è di 3.500 euro.” What does it cost?',
    replies: ['3.5 euros', 'Thirty-five euros', 'Three and a half million euros', 'Three thousand five hundred euros'],
    right: 3,
    why: 'In Italian print the dot separates thousands. So 3.500 is three thousand five hundred. A decimal would use a comma.',
  },
  {
    ask: 'What does “Attualmente il ponte è chiuso” say?',
    replies: ['Currently the bridge is closed', 'Actually the bridge is closed', 'Eventually the bridge will close', 'The bridge was closed'],
    right: 0,
    why: 'Attualmente means currently. “Actually” is a false friend: the Italian for actually is in effetti or davvero.',
  },
  {
    ask: 'You write a first email to a company’s office, with no contact name. Which opening is right?',
    replies: ['Ciao a tutti!', 'Caro amico,', 'Ehi ragazzi,', 'Gentili Signori,'],
    right: 3,
    why: 'Gentili Signori is the plural formal opening for a firm. Ciao, Caro and Ehi are for friends.',
  },
  {
    ask: 'In “Il bambino era stanco, ma prese il libro e lesse,” which verbs are events in the remoto?',
    replies: ['Only era', 'Era and prese', 'Prese and lesse', 'All three'],
    right: 2,
    why: 'Prese (from prendere) and lesse (from leggere) are single events in the remoto. Era stanco describes how he was: the imperfetto, the scene.',
  },
  {
    ask: 'A guest writes “dal 10 al 13 luglio” and asks for a room. How many nights is that?',
    replies: ['Two', 'Three', 'Four', 'Thirteen'],
    right: 1,
    why: 'Count the nights: the 10th, 11th and 12th. The guest leaves on the 13th, so it is three nights.',
  },
  {
    ask: 'A label says “Da consumarsi preferibilmente entro la fine di marzo.” What does that mean?',
    replies: ['Best before the end of March: a quality date', 'Use by the end of March: a safety date', 'Made at the end of March', 'Price valid until March'],
    right: 0,
    why: 'Preferibilmente entro is best before, a quality date. Without preferibilmente, da consumarsi entro would be a use-by safety date.',
  },
  {
    ask: 'A paper says “Secondo i sindacati aderirà il 60 per cento.” How do you report it in a brief?',
    replies: ['Sixty percent will join.', 'The company says 60 percent will join.', 'The strike is confirmed at 60 percent.', 'The unions say 60 percent will join.'],
    right: 3,
    why: 'Secondo i sindacati means according to the unions. Keep the claim with the people who made it, since the company may give another number.',
  },
  {
    ask: 'Your two sources give different opening hours for a museum. What should you do?',
    replies: ['Use the shorter hours', 'Check which page is official and newest, and note it if you are still unsure', 'Write the average of the two', 'Leave the hours out'],
    right: 1,
    why: 'Prefer the official, most recent source and write da verificare if still unsure. Averaging or guessing would put a false fact in your guide.',
  },
];
