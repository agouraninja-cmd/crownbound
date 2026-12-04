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
];
