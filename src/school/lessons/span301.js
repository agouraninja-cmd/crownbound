// SPAN 301 — Reading Real Things. Professor Octavio Belmonte, the Tertulia
// Room, the Spanish House (Manytongues, the Language Campus). The room speaks
// es-ES. Reading the Spanish people actually read: signs, notices and menus
// (infinitive, usted and tú commands, impersonal and passive se); the news
// (headlines, cognate patterns, false friends, the lead); messages, ads and a
// formal email (the formal frame, le = to you); and a very short story, read
// without a dictionary (word parts, context, scene and action, the dash of
// dialogue). The stations: the demonstration table (0), the newsstand with Don
// Anselmo (1), the tertulia table with Rosalía (2).
//
// Pronunciation lines ("say") are plain letters an English speaker can read: the
// stressed syllable in capitals, ah eh ee oh oo for the five vowels, rr for a
// rolled r, h for Spanish j, y for ll, and the s sound for c (before e, i) and
// z, as in Latin America and the U.S. The stories, headlines, ads and emails
// are written for the class: invented, plain and true to how such texts read.
// The same-room neighbours: SPAN 202 gave the subjunctive (the polite command
// is that form), SPAN 302 takes tú / usted / vos and speech itself. The shape
// of all of it is in ./index.js.

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'span301-1',
    title: 'Signs, notices and menus: commands and se',
    minutes: 14,
    goals: [
      'Read the commands on signs and in ads: the infinitive, usted and tú forms',
      'Read se vende, se alquila and se habla and know what they mean',
      'Read opening hours and a full menu, including how a dish is cooked',
    ],
    steps: [
      {
        say: '¡Bienvenido! Until now you spoke. Today you read the Spanish on doors, walls and menus. Every street is a free teacher.',
        board: {
          title: 'SPAN 301 · Lesson 1: Carteles y menús',
          lines: [
            'Signs speak in the infinitive: Prohibido fumar',
            'Polite orders with usted: Empuje, Tire',
            'Se + verb: Se vende, Se habla inglés',
            'The menu: la carta and el menú del día',
          ],
        },
      },
      {
        say: 'Most signs speak to everybody at once, so they use the plain infinitive. Nobody has to be “you.”',
        board: {
          title: 'Carteles',
          lines: [
            'Prohibido fumar = No smoking',
            'Prohibido el paso = No entry',
            'No pisar el césped = Keep off the grass',
            'Salida de emergencia = Emergency exit',
            'Cerrado por vacaciones = Closed for vacation',
          ],
        },
      },
      { phrase: { text: 'Prohibido fumar.', say: 'proh-ee-BEE-doh foo-MAHR', means: 'No smoking.' } },
      {
        say: 'Other signs talk straight to you, politely, with an usted command. To build one: take the yo form, drop the -o, and flip the vowel.',
        board: {
          title: 'El mandato con usted',
          lines: [
            'yo empujo → empuje (-ar verbs: o becomes e)',
            'yo tiro → tire · yo espero → espere',
            'yo como → coma (-er, -ir verbs: o becomes a)',
            'yo abro → abra · yo escribo → escriba',
            'Add no to ban it: No fume · No pase · No toque',
          ],
        },
      },
      { speak: { text: 'Empuje la puerta.', say: 'ehm-POO-heh lah PWEHR-tah', means: 'Push the door.' } },
      { say: 'Does that shape look familiar? It is the subjunctive from SPAN 202. A polite command is a subjunctive in uniform.' },
      { say: 'Watch the spelling. Tocar gives toque, so the c keeps its k sound. In the same way, pagar gives pague and sacar gives saque.' },
      {
        check: {
          ask: 'A shop door has a sign that says “Tire.” You are standing outside. What do you do?',
          replies: ['Push the door', 'Pull the door', 'Knock on the door'],
          right: 1,
          why: 'Tire is the usted command of tirar, to pull. It is a false friend of English “tire.” The opposite sign is Empuje, from empujar, to push.',
        },
      },
      { say: 'Ads and friends use tú commands instead. For most verbs a tú command is just the él form: habla, come, escribe. A few are short and irregular.' },
      { say: 'The irregular ones: ven, haz, di, ten, pon, sal, ve and sé. Say them aloud. You will see ven and pon on posters all over town.' },
      { phrase: { text: 'Ven y prueba nuestro café.', say: 'behn ee PRWEH-bah NWEHS-troh kah-FEH', means: 'Come and try our coffee.' } },
      {
        say: 'Now se. Put se before a verb and nobody does the action: it just gets done. Se vende is “is sold,” so “for sale.” The verb matches the thing.',
        board: {
          title: 'Se + verbo',
          lines: [
            'Se vende casa. = House for sale.',
            'Se alquilan habitaciones. = Rooms for rent.',
            'Se habla inglés. = English spoken here.',
            'Se necesita camarero. = Waiter wanted.',
            'One thing: se vende · several things: se venden',
          ],
        },
      },
      {
        check: {
          ask: 'A shop window offers several bicycles for sale. Which sign is correct?',
          replies: ['Se vende bicicletas', 'Se venden bicicletas', 'Se vendes bicicletas'],
          right: 1,
          why: 'Se acts like “are sold,” so the verb agrees with the thing sold. Bicycles are plural, so se venden. Se vende would be for one bicycle.',
        },
      },
      { phrase: { text: 'Se habla inglés.', say: 'seh AH-blah eeng-GLEHS', means: 'English spoken here.' } },
      { speak: { text: 'Se necesita camarero.', say: 'seh neh-seh-SEE-tah kah-mah-REH-roh', means: 'Waiter wanted.' } },
      { say: 'Shops post hours on a 24-hour clock. “De 9 a 14 h” means nine to two. Many small shops in Spain close at midday and reopen at five.' },
      {
        check: {
          ask: 'A sign says “Lunes a viernes: 9–14 h y 17–20 h.” It is Tuesday, 3 PM. What is the shop doing?',
          replies: ['Open until 8 PM', 'Closed for the midday break', 'Closed for the weekend'],
          right: 1,
          why: '3 PM is 15 h, which falls between 14 and 17. That is the midday break. The shop reopens at 17 h, which is 5 PM.',
        },
      },
      {
        say: 'Now the menu. La carta is the full list. El menú del día is a fixed lunch in Spain: a first, a second, dessert, bread and a drink, one price.',
        board: {
          title: 'La carta y el menú del día',
          lines: [
            'Primeros = first courses (soups, salads)',
            'Segundos = main dishes',
            'Postre = dessert · Bebida = drink',
            'Pan y bebida incluidos · IVA incluido (tax included)',
            '13 € = the whole lunch, not each dish',
          ],
        },
      },
      {
        say: 'Learn the cooking words and you can read any menu. They tell you how the dish is made, and that is half of what it is.',
        board: {
          title: 'Cómo está hecho',
          lines: [
            'a la plancha = grilled on a hot flat plate',
            'al horno = baked · frito = fried',
            'al ajillo = with garlic',
            'casero = homemade · de la casa = the house’s own',
            'sin gluten = gluten-free · vegetariano',
          ],
        },
      },
      { phrase: { text: 'La cuenta, por favor.', say: 'lah KWEHN-tah pohr fah-BOHR', means: 'The check, please.' } },
      { speak: { text: 'Pollo al ajillo, por favor.', say: 'POH-yoh ahl ah-HEE-yoh pohr fah-BOHR', means: 'Chicken with garlic, please.' } },
      {
        lab: {
          title: 'The menu of the day',
          at: 2,
          intro: 'Come over to the tertulia table. Rosalía has the café’s lunch menu in her hand and a friend is joining her. Help them read it.',
          steps: [
            { do: 'Read the menu', see: 'MENÚ DEL DÍA. Primeros: gazpacho · ensalada mixta · lentejas. Segundos: merluza a la plancha · pollo al ajillo · tortilla española. Postre: flan casero o fruta. Pan y bebida incluidos. 13 € IVA incluido.' },
            {
              do: 'Help the vegetarian friend',
              ask: 'Her friend eats no meat or fish. Which main dish can she have?',
              replies: ['Pollo al ajillo', 'Merluza a la plancha', 'Tortilla española'],
              right: 2,
              why: 'Pollo is chicken, and merluza is hake, a fish. Tortilla española is eggs and potato, so it is the one without meat or fish.',
            },
            {
              do: 'Check what the price covers',
              ask: 'Rosalía asks if the drink costs extra (aparte). What do you tell her?',
              replies: ['Yes, the drink is extra', 'Only the dessert is extra', 'No, bread and drink are included'],
              right: 2,
              why: 'The menu says “Pan y bebida incluidos.” Incluidos means included, so the 13 € covers both.',
            },
            {
              do: 'Decode a dish',
              ask: 'What is “pollo al ajillo”?',
              replies: ['Chicken soup', 'Chicken with garlic', 'Chicken pie'],
              right: 1,
              why: 'Al ajillo means cooked with garlic (ajo is garlic, -illo is small). So it is chicken with garlic.',
            },
            { do: 'Order for the table', see: 'You say: “Para mí, la tortilla y el flan, por favor.” Rosalía adds: “Y a mí, el gazpacho y la merluza.” The waiter writes it all down and nods.' },
          ],
          record: 'Write a three-course lunch in Spanish: un primero, un segundo and un postre, with at least one cooking word like a la plancha or al horno.',
          after: 'You just read a real menu word by word, with no dictionary. That is the whole skill.',
        },
      },
      { translate: { ask: 'Write in Spanish: Do not smoke. (polite command, usted)', accept: ['No fume.', 'no fume', 'no fume aquí', 'no fume por favor', 'por favor no fume', 'prohibido fumar'], hint: 'no + the usted command of fumar' } },
      { translate: { ask: 'Write in Spanish: Close the door, please. (usted)', accept: ['Cierre la puerta, por favor.', 'cierre la puerta por favor', 'por favor, cierre la puerta', 'cierre usted la puerta', 'cierre usted la puerta, por favor', 'cierre la puerta'], hint: 'cerrar → yo cierro → cierre' } },
      { translate: { ask: 'Write in Spanish: Rooms for rent.', accept: ['Se alquilan habitaciones.', 'se alquilan cuartos', 'habitaciones en alquiler', 'cuartos en alquiler', 'habitaciones se alquilan'], hint: 'se + alquilar, plural' } },
      {
        listen: {
          text: 'Espere su turno, por favor.',
          ask: 'What does the clerk ask you to do?',
          replies: ['Wait for your turn', 'Come back tomorrow', 'Pay at the counter'],
          right: 0,
          why: 'Espere is the usted command of esperar, to wait. Su turno is your turn. Esperar also means to hope, but here it is wait.',
        },
      },
      {
        note: {
          prompt: 'Find three signs or labels in English around you. Write each one as it would read in Spanish: infinitive, command or se.',
          example: 'No fumar. · Empuje. · Se alquila habitación.',
        },
      },
      { pause: '¿Preguntas? Any questions about commands, se or the menu? Ask me. Hold V to talk, or type it.' },
      { say: 'Remember: you do not have to understand every word on a sign. You have to understand what it wants from you.' },
    ],
    recap: [
      'A sign speaks in the infinitive (no fumar) or gives a polite usted command: yo form, drop the -o, flip the vowel. Tire is pull, empuje is push.',
      'Ads and friends use tú commands: the él form (come, habla) and the short ones (ven, haz, di, ten, pon, sal, ve, sé).',
      'Se + verb says what is done to a thing: se vende, se alquilan. The verb agrees with the thing. Se habla inglés: English spoken here.',
      'A menu is first, second, dessert, bread and drink. Read the cooking words: a la plancha, al horno, frito, al ajillo, casero.',
    ],
    words: [
      { term: 'prohibido', means: 'forbidden', say: 'proh-ee-BEE-doh' },
      { term: 'empuje', means: 'push (polite command)', say: 'ehm-POO-heh' },
      { term: 'tire', means: 'pull (polite command)', say: 'TEE-reh' },
      { term: 'se vende', means: 'for sale', say: 'seh BEHN-deh' },
      { term: 'se alquila', means: 'for rent', say: 'seh ahl-KEE-lah' },
      { term: 'la salida', means: 'the exit', say: 'lah sah-LEE-dah' },
      { term: 'cerrado', means: 'closed', say: 'seh-RRAH-doh' },
      { term: 'abierto', means: 'open', say: 'ah-BYEHR-toh' },
      { term: 'el menú del día', means: 'the fixed-price lunch', say: 'ehl meh-NOO dehl DEE-ah' },
      { term: 'a la plancha', means: 'grilled on a flat plate', say: 'ah lah PLAHN-chah' },
      { term: 'al horno', means: 'baked', say: 'ahl OHR-noh' },
      { term: 'el postre', means: 'dessert', say: 'ehl POHS-treh' },
      { term: 'la cuenta', means: 'the check, the bill', say: 'lah KWEHN-tah' },
    ],
    homework: {
      deed: 'Read a real Spanish menu and sign, and decode every dish',
      how: 'Search for the online menu of a restaurant in Spain or Mexico, or visit a Spanish-language page. Read it once through, then list ten words you worked out without a dictionary: cooking words, dishes and prices. Check your guesses and write what you got wrong.',
      link: 'https://www.spanishdict.com',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'span301-2',
    title: 'The news: headlines, cognates and false friends',
    minutes: 14,
    goals: [
      'Read a headline and say what happened, even with a word you do not know',
      'Turn Spanish words into English with the cognate patterns (-ción, -dad, -oso)',
      'Spot the false friends that make news and menus lie to you',
    ],
    steps: [
      {
        say: 'Newspapers are written in a code of their own. Learn the code and a whole page of Spanish opens, even with words you do not know.',
        board: {
          title: 'SPAN 301 · Lesson 2: Las noticias',
          lines: [
            'Headlines: short, present tense, no extra words',
            'The lead answers who, what, where, when',
            'Cognates: -ción = -tion, -dad = -ty, -oso = -ous',
            'False friends: words that look right and are not',
          ],
        },
      },
      {
        say: 'Headlines save space. They use the present tense even for yesterday’s news, and the verb often comes before its subject.',
        board: {
          title: 'Titulares',
          lines: [
            'El Gobierno aprueba una ley. = Govt approves a law.',
            'Suben los precios del pan. = Bread prices go up.',
            'Bajan las temperaturas. = Temperatures drop.',
            'Cierra una fábrica en el norte. = A factory closes.',
            'subir = go up · bajar = go down',
          ],
        },
      },
      { say: 'Quotes get special treatment. A headline may put the words after a colon: El alcalde: «Habrá más árboles». Read the colon as “said.”' },
      { phrase: { text: '¿Qué dice el titular?', say: 'keh DEE-seh ehl tee-too-LAHR', means: 'What does the headline say?' } },
      { speak: { text: '¿Qué dice el titular?', say: 'keh DEE-seh ehl tee-too-LAHR', means: 'What does the headline say?' } },
      {
        say: 'Under the headline comes the lead, the first sentence. It answers the big questions. Read it and you already have the news.',
        board: {
          title: 'La entradilla (the lead)',
          lines: [
            '¿Qué pasó? ¿Quién? ¿Dónde? ¿Cuándo? ¿Por qué?',
            'Un incendio destruyó ayer una fábrica del norte.',
            'qué = un incendio · cuándo = ayer',
            'dónde = una fábrica del norte',
            'según los bomberos = according to the firefighters',
          ],
        },
      },
      {
        say: 'Half the news you can already read. Spanish and English share thousands of words from Latin, and they follow patterns.',
        board: {
          title: 'Cognados',
          lines: [
            '-ción = -tion: información, nación, situación',
            '-dad = -ty: ciudad, universidad, realidad',
            '-oso = -ous: famoso, curioso, generoso',
            '-ico = -ic: económico, político, histórico',
            '-mente = -ly: rápidamente, finalmente',
          ],
        },
      },
      { say: 'Two small notes. The -ción words are feminine: la información, la nación. And -ente and -ante stay close to English: importante, presidente.' },
      {
        check: {
          ask: 'Use the patterns. What does “la oportunidad” mean?',
          replies: ['The opposition', 'The operation', 'The opportunity'],
          right: 2,
          why: '-dad is -ty, so oportunidad is opportunity. Opposition is oposición and operation is operación: they only start alike.',
        },
      },
      {
        say: 'Now the traps. Some words look like English and are not. They are called falsos amigos, false friends, and the news is full of them.',
        board: {
          title: 'Falsos amigos',
          lines: [
            'actual = current · actualmente = currently',
            'asistir a = to attend (to assist is ayudar)',
            'librería = bookstore (library = biblioteca)',
            'éxito = success (exit = salida)',
            'largo = long (large = grande)',
          ],
        },
      },
      { say: 'Two more, because they cost people dearly. Embarazada means pregnant, not embarrassed. Constipado usually means having a cold.' },
      {
        check: {
          ask: 'A headline says “La crisis actual afecta a todos.” What kind of crisis is it?',
          replies: ['The actual, real crisis', 'A crisis in the future', 'The current crisis'],
          right: 2,
          why: 'Actual means current, going on now. For “actual” in English, Spanish says real or verdadero. The crisis affects everyone right now.',
        },
      },
      { say: 'Reporters name their source with según: según el alcalde, according to the mayor. They also use dijo, afirmó and anunció: said, stated, announced.' },
      { phrase: { text: 'Según el periódico, los precios suben.', say: 'seh-GOON ehl peh-RYOH-dee-koh lohs PREH-syohs SOO-behn', means: 'According to the paper, prices are going up.' } },
      { say: 'Notice how little you needed. A headline, a lead and a few patterns gave you the news. The words you skipped were not the news.' },
      { phrase: { text: 'Es una noticia muy importante.', say: 'ehs OO-nah noh-TEE-syah mwee eem-pohr-TAHN-teh', means: 'It is very important news.' } },
      { phrase: { text: 'Actualmente los precios bajan.', say: 'ahk-twahl-MEHN-teh lohs PREH-syohs BAH-hahn', means: 'Currently prices are going down.' } },
      { say: 'Say that one slowly: actualmente is currently. Not “actually.” Reporters write it all day. If you said “actually,” you would say en realidad.' },
      { speak: { text: 'No hace falta entender cada palabra.', say: 'noh AH-seh FAHL-tah ehn-tehn-DEHR KAH-dah pah-LAH-brah', means: 'You do not need to understand every word.' } },
      { speak: { text: 'Me gustaría comprar este periódico.', say: 'meh goos-tah-REE-ah kohm-PRAHR EHS-teh peh-RYOH-dee-koh', means: 'I would like to buy this newspaper.' } },
      {
        lab: {
          title: 'The front page',
          at: 1,
          intro: 'Come over to the newsstand. Don Anselmo has today’s front pages up. Let’s read them like a reporter, one headline at a time.',
          steps: [
            {
              do: 'Read the first headline',
              ask: 'Headline: “Suben los precios del pan un 5 %.” What happened?',
              replies: ['Bread got 5% cheaper', 'Bread prices rose 5%', 'Bakeries closed'],
              right: 1,
              why: 'Suben is the verb subir, to go up, put first, as headlines do. Los precios del pan is bread prices. They rose 5%.',
            },
            {
              do: 'Read the lead',
              ask: 'Lead: “Un incendio destruyó ayer una fábrica del norte. No hubo heridos (injured), según los bomberos.” Was anyone hurt?',
              replies: ['Several people', 'No one', 'It is not known'],
              right: 1,
              why: 'No hubo heridos means there were no injured. Según los bomberos says the firefighters are the source.',
            },
            {
              do: 'Use a cognate pattern',
              ask: 'Headline: “La situación económica preocupa a los ciudadanos.” What is the story about?',
              replies: ['A worrying economic situation', 'A stationary economy', 'Citizens celebrating'],
              right: 0,
              why: 'Situación is situation, económica is economic, and ciudadanos comes from ciudad, city: citizens. Preocupa is “worries,” a cousin of preoccupy.',
            },
            {
              do: 'Catch the false friend',
              ask: 'Headline: “El actor asistió al estreno.” What did the actor do at the premiere?',
              replies: ['He assisted the director', 'He attended it', 'He missed it'],
              right: 1,
              why: 'Asistir a is to attend. To help someone is ayudar. So the actor attended the premiere.',
            },
            { do: 'Hear Don Anselmo’s advice', see: 'Don Anselmo taps the page: “No hace falta entender cada palabra para entender la noticia.” You do not need every word to understand the news.' },
          ],
          record: 'Pick a real headline from a Spanish news site. Write what happened in one English sentence and list the cognates and the guessed word.',
          after: 'That is how a reader works: the headline, the lead, the patterns, and a calm guess at the rest.',
        },
      },
      { translate: { ask: 'Write in Spanish: What does the headline say?', accept: ['¿Qué dice el titular?', 'qué dice el titular', '¿qué dice el titular de hoy?'], hint: 'qué dice + el titular' } },
      { translate: { ask: 'Write in Spanish: Prices are going up.', accept: ['Los precios suben.', 'suben los precios', 'los precios están subiendo', 'los precios aumentan', 'aumentan los precios', 'los precios están aumentando', 'los precios van subiendo'], hint: 'precios + subir' } },
      { translate: { ask: 'Write in Spanish: the university', accept: ['la universidad', 'universidad'], hint: '-ty is -dad' } },
      {
        listen: {
          text: 'Los precios bajan este mes.',
          ask: 'What does the radio report?',
          replies: ['Prices fall this month', 'Prices rise this month', 'Prices stay the same'],
          right: 0,
          why: 'Bajan is bajar, to go down: the opposite of suben. Los precios bajan este mes is prices fall this month.',
        },
      },
      {
        explain: {
          ask: 'You open a Spanish news page and know few words. Explain how you would work out what happened.',
          look: ['headline', 'lead', 'cognates', 'guess', 'false friends'],
          model: 'I read the headline first and look for the verb. Then I read the lead for who, what, where and when. I use cognate patterns like -ción and -dad, watch for false friends like actual, and skip the words I cannot guess.',
        },
      },
      { pause: '¿Preguntas? Any questions about headlines, cognates or false friends? Hold V to talk, or type it.' },
      { say: 'Read one front page a day for a month and you will not recognize your own Spanish. That is not a promise. It is what happened to me.' },
    ],
    recap: [
      'Headlines use the present tense and put the verb first: Suben los precios. Then read the lead for who, what, where and when.',
      'Cognate patterns turn Spanish into English: -ción = -tion, -dad = -ty, -oso = -ous, -ico = -ic, -mente = -ly.',
      'False friends lie: actual is current, asistir is to attend, librería is a bookstore, éxito is success, embarazada is pregnant.',
      'Según plus a name gives the source. You do not need every word to understand the news.',
    ],
    words: [
      { term: 'el titular', means: 'the headline', say: 'ehl tee-too-LAHR' },
      { term: 'la noticia', means: 'a piece of news', say: 'lah noh-TEE-syah' },
      { term: 'el periódico', means: 'the newspaper', say: 'ehl peh-RYOH-dee-koh' },
      { term: 'según', means: 'according to', say: 'seh-GOON' },
      { term: 'subir', means: 'to go up', say: 'soo-BEER' },
      { term: 'bajar', means: 'to go down', say: 'bah-HAHR' },
      { term: 'actual', means: 'current (not actual)', say: 'ahk-TWAHL' },
      { term: 'asistir a', means: 'to attend', say: 'ah-sees-TEER ah' },
      { term: 'el éxito', means: 'success', say: 'ehl EHK-see-toh' },
      { term: 'la universidad', means: 'the university', say: 'lah oo-nee-behr-see-DAHD' },
      { term: 'la información', means: 'the information', say: 'lah een-fohr-mah-SYOHN' },
      { term: 'el falso amigo', means: 'the false friend', say: 'ehl FAHL-soh ah-MEE-goh' },
    ],
    homework: {
      deed: 'Read a Spanish news front page and summarize three stories in English',
      how: 'Open a Spanish-language news site. For three stories, read the headline and the lead, then write one English sentence each. Underline every cognate you used and write down any false friend you nearly fell for. Look up only three words.',
      link: 'https://www.bbc.com/mundo',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'span301-3',
    title: 'Messages, ads and a formal email',
    minutes: 14,
    goals: [
      'Read a text message and its shortcuts',
      'Read an ad, including the words hasta, desde and the fine print',
      'Read and answer a formal email with the right opening and closing',
    ],
    steps: [
      {
        say: 'Today you read what people send each other: a text from a friend, an ad that wants your money, and a formal email that wants a job done.',
        board: {
          title: 'SPAN 301 · Lesson 3: Mensajes y correos',
          lines: [
            'Texts: short words and shortcuts',
            'Ads: tú commands, deals and fine print',
            'The formal email: usted and a set frame',
            'Answering: the reply you send back',
          ],
        },
      },
      {
        say: 'Spanish texts shorten words, just as English does. You will see these every day. Learn them once.',
        board: {
          title: 'Mensajes',
          lines: [
            'q = que · xq or pq = porque or por qué',
            'tb = también · xfa = por favor',
            'salu2 = saludos · besos',
            'jaja = haha (Spanish h is silent, so a laugh is jaja)',
            '¿Quedamos? = Shall we meet? · Avisa = Let me know',
          ],
        },
      },
      { say: 'Quedar is the word for making plans to meet: ¿Quedamos mañana? Shall we meet tomorrow? Quedamos a las ocho means let’s meet at eight.' },
      { phrase: { text: '¿Quedamos mañana a las cinco?', say: 'keh-DAH-mohs mah-NYAH-nah ah lahs SEEN-koh', means: 'Shall we meet tomorrow at five?' } },
      {
        check: {
          ask: 'A friend texts: “xq no vienes? tb viene Ana. jaja.” What is she saying?',
          replies: ['Why don’t you come? Ana is coming too. Haha.', 'Please come. Ana is not coming. Haha.', 'You are coming, so Ana comes too.'],
          right: 0,
          why: 'Xq is por qué, a question here. Tb is también, “also.” Jaja is the laugh. So: why don’t you come? Ana is coming too.',
        },
      },
      {
        say: 'Ads talk to you with tú commands and exclamation marks, and they hide the catch in the small print. Always read the small print.',
        board: {
          title: 'Anuncios',
          lines: [
            'Descubre · Compra · Prueba · Suscríbete · Ahorra',
            '¡Rebajas hasta el 50 %! · Solo hoy · 2x1',
            'Envío gratis desde 30 € = free shipping from 30 €',
            'Hasta agotar existencias = while supplies last',
            'Consulta condiciones = see the terms',
          ],
        },
      },
      { say: 'Always check the date too. Ads say “Oferta válida hasta el 31 de diciembre.” Válida is valid, so the deal ends that day.' },
      { say: 'Mind desde and hasta. “Desde 30 €” means from thirty euros up. “Hasta el 50 %” means up to fifty percent. Hasta is a ceiling and desde is a floor.' },
      {
        check: {
          ask: 'An ad says “Hasta el 50 % de descuento.” What can you count on?',
          replies: ['Everything is half price', 'Some items may be 50% off, none more', 'Everything is at least 50% off'],
          right: 1,
          why: 'Hasta is a ceiling: up to 50%. Some items may be less. If the ad wanted to promise a floor, it would say desde.',
        },
      },
      {
        say: 'Now the formal email. Spanish keeps a strict frame, and that is good news: you can copy it every time.',
        board: {
          title: 'El correo formal',
          lines: [
            'Asunto: Información sobre el curso',
            'Estimada señora Ruiz: · Estimado señor López:',
            'Le escribo para pedir información sobre…',
            'Adjunto mi currículum. · Quedo a la espera de su respuesta.',
            'Un cordial saludo · Atentamente',
          ],
        },
      },
      { say: 'Estimado is “dear,” and it agrees: estimado for a man, estimada for a woman, estimados for a group. The greeting ends in a colon.' },
      { say: 'Le escribo: le is “to you” when the person is usted. Everything stays in usted: su respuesta, su tiempo. No tú, no tu, no te.' },
      { phrase: { text: 'Le escribo para pedir información.', say: 'leh ehs-KREE-boh PAH-rah peh-DEER een-fohr-mah-SYOHN', means: 'I am writing to ask for information.' } },
      { speak: { text: 'Quedo a la espera de su respuesta.', say: 'KEH-doh ah lah ehs-PEH-rah deh soo rrehs-PWEHS-tah', means: 'I look forward to your reply.' } },
      { say: 'Answering is simple: thank them, then answer. “Gracias por su mensaje. Le confirmo que el curso empieza el lunes.” Le confirmo: I confirm to you.' },
      { phrase: { text: 'Adjunto mi currículum.', say: 'ahd-HOON-toh mee koo-RREE-koo-loom', means: 'I attach my résumé.' } },
      {
        check: {
          ask: 'You are writing to your professor. Which closing fits?',
          replies: ['Chao, nos vemos', 'Un cordial saludo', 'Besos y abrazos'],
          right: 1,
          why: 'Un cordial saludo is a warm but formal closing. Chao and besos are for friends and family.',
        },
      },
      { phrase: { text: 'Un cordial saludo.', say: 'oon kohr-DYAHL sah-LOO-doh', means: 'Kind regards.' } },
      { say: 'A rule for the end of a formal email: say what you want, say thanks and sign off. One short line each. Formal does not mean long.' },
      { speak: { text: 'Un cordial saludo.', say: 'oon kohr-DYAHL sah-LOO-doh', means: 'Kind regards.' } },
      { speak: { text: '¿Quedamos mañana a las cinco?', say: 'keh-DAH-mohs mah-NYAH-nah ah lahs SEEN-koh', means: 'Shall we meet tomorrow at five?' } },
      {
        lab: {
          title: 'The notice board',
          at: 1,
          intro: 'Come over to the newsstand. Don Anselmo keeps a board of ads, notes and letters. Let’s read three of them, from the friendliest to the most formal.',
          steps: [
            {
              do: 'Read the ad',
              ask: 'Ad: “¡Rebajas! Hasta el 50 % en libros. Solo hoy. Envío gratis desde 30 €.” What do you need for free shipping?',
              replies: ['Spend at least 30 €', 'Buy only today', 'Nothing at all'],
              right: 0,
              why: 'Desde 30 € means from thirty euros up. Solo hoy only describes how long the sale lasts.',
            },
            {
              do: 'Read the message',
              ask: 'Note: “¡Hola! ¿Quedamos mañana a las 5? Tb viene Ana. Avisa.” What does she want?',
              replies: ['To cancel tomorrow', 'To meet tomorrow at five, and for you to reply', 'To invite Ana to your house'],
              right: 1,
              why: 'Quedamos mañana a las 5 is a proposal to meet at five. Avisa, the tú command of avisar, asks you to let her know.',
            },
            {
              do: 'Read the formal email',
              ask: 'Email: “Estimada señora Ruiz: Le escribo para pedir información sobre el curso de cocina. Atentamente.” What is the writer doing?',
              replies: ['Canceling a class', 'Thanking her', 'Asking for information about a cooking class'],
              right: 2,
              why: 'Le escribo para pedir información is “I am writing to ask for information.” Curso de cocina is a cooking course.',
            },
            {
              do: 'Choose the reply',
              ask: 'The class starts Monday. Which reply is right?',
              replies: ['Gracias por su mensaje. Le confirmo que el curso empieza el lunes.', 'Vale, tío, el lunes. Chao.', 'Gracias por tu mensaje. Te confirmo el lunes.'],
              right: 0,
              why: 'The first stays in usted all the way: su mensaje, le confirmo. The second is slang and the third slips into tú, which does not fit Estimada señora.',
            },
            { do: 'Show Don Anselmo your frame', see: 'You write: Asunto, Estimado, Le escribo para…, Quedo a la espera, Un cordial saludo. Don Anselmo nods: “Así se escribe un correo. Ya es medio trabajo hecho.”' },
          ],
          record: 'Write a formal email to a business asking for information. Use Estimado/a, Le escribo para…, and a formal closing.',
          after: 'You can now read all three voices: friend, advertiser, official. And you can answer in the right one.',
        },
      },
      { translate: { ask: 'Write in Spanish: Dear Mr. López:', accept: ['Estimado señor López:', 'estimado sr. lópez', 'estimado señor lopez'], hint: 'estimado + señor + the surname' } },
      { translate: { ask: 'Write in Spanish: I attach my résumé.', accept: ['Adjunto mi currículum.', 'adjunto mi curriculum', 'adjunto mi currículo', 'adjunto mi currículum vítae', 'adjunto mi cv'], hint: 'adjuntar → adjunto' } },
      { translate: { ask: 'Write in Spanish: Kind regards. (formal closing)', accept: ['Un cordial saludo.', 'saludos cordiales', 'atentamente', 'cordialmente'], hint: 'un cordial …' } },
      {
        listen: {
          text: 'Quedamos a las cinco en la plaza.',
          ask: 'What do the friends agree on?',
          replies: ['They will eat in the plaza at five', 'They will meet in the plaza at five', 'They will leave the plaza at five'],
          right: 1,
          why: 'Quedamos a las cinco en la plaza means we meet at five in the plaza. Quedar is the verb for arranging to meet.',
        },
      },
      {
        note: {
          prompt: 'Draft the first two lines of a formal email in Spanish: the greeting and the sentence that says why you write.',
          example: 'Estimado señor García: Le escribo para pedir información sobre el alquiler del apartamento.',
        },
      },
      { pause: '¿Preguntas? Any questions about texts, ads or the formal email? Ask me. Hold V to talk, or type it.' },
      { say: 'Casual or formal, the rule is the same: know who is on the other end, then pick the voice. Next, we read a story.' },
    ],
    recap: [
      'Texts shorten words: q, xq, tb, xfa, salu2, jaja. Quedar is how you arrange to meet: ¿Quedamos mañana a las cinco?',
      'Ads use tú commands and hide limits in small words: hasta el 50 % is a ceiling, desde 30 € is a floor. Always read the fine print.',
      'A formal email: Asunto, Estimado/a …:, Le escribo para…, Adjunto…, Quedo a la espera de su respuesta, Un cordial saludo. Stay in usted all the way.',
      'Answer by thanking first, then giving the answer: Gracias por su mensaje. Le confirmo que…',
    ],
    words: [
      { term: 'estimado', means: 'dear (in a formal letter)', say: 'ehs-tee-MAH-doh' },
      { term: 'le escribo para', means: 'I am writing to you to', say: 'leh ehs-KREE-boh PAH-rah' },
      { term: 'adjunto', means: 'I attach / attached', say: 'ahd-HOON-toh' },
      { term: 'el currículum', means: 'the résumé', say: 'ehl koo-RREE-koo-loom' },
      { term: 'quedo a la espera', means: 'I look forward to', say: 'KEH-doh ah lah ehs-PEH-rah' },
      { term: 'un cordial saludo', means: 'kind regards', say: 'oon kohr-DYAHL sah-LOO-doh' },
      { term: 'quedar', means: 'to arrange to meet', say: 'keh-DAHR' },
      { term: 'avisar', means: 'to let someone know', say: 'ah-bee-SAHR' },
      { term: 'el descuento', means: 'the discount', say: 'ehl dehs-KWEHN-toh' },
      { term: 'el envío', means: 'shipping, delivery', say: 'ehl ehn-BEE-oh' },
      { term: 'hasta agotar existencias', means: 'while supplies last', say: 'AHS-tah ah-goh-TAHR ehk-sees-TEHN-syahs' },
      { term: 'el asunto', means: 'the subject line', say: 'ehl ah-SOON-toh' },
    ],
    homework: {
      deed: 'Write and send one formal email in Spanish (or save it as a draft)',
      how: 'Choose a real reason: ask a Spanish-speaking school or business for information, or write to a language partner as if they were a professor. Use Asunto, Estimado/a, Le escribo para…, a closing and usted all the way. Reread it for tú slips and tb or xq, which do not belong in a formal email.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'span301-4',
    title: 'A very short story: reading without a dictionary',
    minutes: 14,
    goals: [
      'Read a short story from start to finish without stopping for a dictionary',
      'Guess new words from the context and from word parts like -ería',
      'Read dialogue that starts with a dash and tell the scene from the action',
    ],
    steps: [
      {
        say: 'Today you read a story, a whole one, in Spanish. It is short. You will not stop for the dictionary. I promise you do not need it.',
        board: {
          title: 'SPAN 301 · Lesson 4: Un cuento muy corto',
          lines: [
            'Read once to the end, without stopping',
            'Guess new words from context and word parts',
            'Scene = imperfect · action = preterite',
            'Dialogue starts with a dash (—)',
          ],
        },
      },
      { say: 'The secret of reading without a dictionary: you do not need every word. Even in English you skip words you only half know, and the story still works.' },
      {
        say: 'Here are five habits. They are how every reader does it.',
        board: {
          title: 'Cinco hábitos del lector',
          lines: [
            '1. Read to the end once. Do not stop.',
            '2. Ask: who? where? what happens?',
            '3. Guess: a cognate, the context, a word family',
            '4. Skip words that do not change the story',
            '5. Reread, then look up three words, no more',
          ],
        },
      },
      {
        say: 'Word parts are a big help. Pan is bread, so panadería is where bread is made and sold. The ending -ería often means a shop.',
        board: {
          title: 'Piezas de palabras',
          lines: [
            'pan → panadería · libro → librería · zapato → zapatería',
            '-ero/-era = the person: panadero (baker)',
            '-ito/-ita = small: casa → casita',
            'des- = opposite: hacer → deshacer',
            're- = again: leer → releer',
          ],
        },
      },
      {
        check: {
          ask: 'You see the word “frutería.” Using the word parts, what is it?',
          replies: ['A fruit shop', 'A fruit tree', 'A small fruit'],
          right: 0,
          why: 'Fruta is fruit and -ería is a shop, as in panadería. A small fruit would be frutita, and a fruit tree is a frutal.',
        },
      },
      { say: 'A story has a skeleton: scene, then action. The imperfect paints the scene: era, llovía. The preterite moves the plot: vio, fue, dio.' },
      { say: 'Stories also use signposts: había una vez, once upon a time. De repente, suddenly. Entonces, then. Por fin, at last. Al día siguiente, the next day.' },
      { phrase: { text: 'Había una vez…', say: 'ah-BEE-ah OO-nah behs', means: 'Once upon a time there was…' } },
      { say: 'Each of these signposts tells you what kind of sentence is coming. De repente warns of an action. Había una vez promises a scene.' },
      { phrase: { text: 'De repente…', say: 'deh rreh-PEHN-teh', means: 'Suddenly…' } },
      {
        say: 'Dialogue uses a long dash, la raya, not quotation marks. A dash opens the speech, and another closes it before the “he said.”',
        board: {
          title: 'El diálogo',
          lines: [
            '—Buenos días —dijo Marta—. Encontré esta llave.',
            'First dash: a person starts speaking.',
            'Second dash: speech stops, “dijo Marta” begins.',
            'Third dash: Marta goes on speaking.',
          ],
        },
      },
      {
        check: {
          ask: 'In “—Hola —dijo Ana—. ¿Estás bien?” who says “¿Estás bien?”',
          replies: ['Someone else', 'The narrator', 'Ana'],
          right: 2,
          why: 'The third dash returns to the speaker’s voice. Dijo Ana sits between two dashes, and then Ana keeps talking.',
        },
      },
      {
        say: 'Now the story. Its title is “La llave.” Read the first part once, quietly.',
        board: {
          title: 'La llave (1)',
          lines: [
            'Era una tarde de lluvia.',
            'Marta volvía a casa con un paraguas viejo.',
            'Debajo de un banco vio una llave pequeña.',
            'La llave tenía un número: 14.',
          ],
        },
      },
      {
        say: 'And the second part. Watch for the dash, and for the baker.',
        board: {
          title: 'La llave (2)',
          lines: [
            'Al día siguiente, Marta fue a la panadería de la esquina.',
            '—Buenos días —dijo—. Encontré esta llave.',
            '—¡Es mi llave! —exclamó el panadero—. La perdí ayer.',
            'El panadero le dio una barra de pan caliente.',
            'Marta salió contenta. Ya no llovía.',
          ],
        },
      },
      { speak: { text: 'Al día siguiente, Marta fue a la panadería.', say: 'ahl DEE-ah see-GYEHN-teh MAHR-tah fweh ah lah pah-nah-deh-REE-ah', means: 'The next day, Marta went to the bakery.' } },
      {
        check: {
          ask: 'In the story, which verb moves the plot forward with a single action?',
          replies: ['Era', 'Volvía', 'Vio'],
          right: 2,
          why: 'Vio is the preterite, a single moment: she saw a key. Era and volvía are the imperfect and paint the scene.',
        },
      },
      {
        lab: {
          title: 'Guessing without a dictionary',
          at: 0,
          intro: 'Come over to the demonstration table. We will read “La llave” the way a real reader does: guess, do not look up.',
          steps: [
            {
              do: 'Guess “paraguas”',
              ask: 'Marta walks home on a rainy afternoon (lluvia) with a paraguas. What is a paraguas?',
              replies: ['An umbrella', 'A shopping bag', 'A bus ticket'],
              right: 0,
              why: 'The context says rain, and a paraguas is what she carries in the rain. It is an umbrella: para (stops) + aguas (waters).',
            },
            {
              do: 'Guess “banco”',
              ask: 'She sees a key debajo de un banco on the street. What is a banco here?',
              replies: ['A bank', 'A bench', 'A bed'],
              right: 1,
              why: 'Banco can mean bank or bench. On a street, with a key lying under it, it is a bench. Context picks the meaning.',
            },
            {
              do: 'Break up “panadería”',
              ask: 'The next day, Marta goes to the panadería. What is it?',
              replies: ['A pharmacy', 'A school', 'A bakery'],
              right: 2,
              why: 'Pan is bread and -ería is a shop. Besides, the baker gives her a barra de pan at the end.',
            },
            {
              do: 'Follow the dialogue',
              ask: 'Who found the key, and who lost it?',
              replies: ['Marta found it; the baker lost it', 'The baker found it; Marta lost it', 'Marta found it and lost it'],
              right: 0,
              why: '“Encontré esta llave,” says Marta: I found it. The baker says “Es mi llave… la perdí ayer”: It is my key, I lost it yesterday.',
            },
            { do: 'Look at the old novel on its stand', see: 'It opens at the first line of Don Quixote: “En un lugar de la Mancha, de cuyo nombre no quiero acordarme…” In a place in La Mancha, whose name I do not care to remember… You can read most of it already.' },
          ],
          record: 'Write one word you guessed from context in this story, and how you guessed it: a cognate, a word part, or the situation.',
          after: 'Four hundred years apart, and you can read both. That is what the habits give you.',
        },
      },
      { translate: { ask: 'Write in Spanish: What does this word mean?', accept: ['¿Qué significa esta palabra?', 'qué significa esta palabra', '¿qué quiere decir esta palabra?', 'qué quiere decir esta palabra'], hint: 'qué significa …' } },
      { translate: { ask: 'Write in Spanish: It was a rainy afternoon.', accept: ['Era una tarde de lluvia.', 'era una tarde lluviosa', 'era una tarde con lluvia'], hint: 'era = it was (the scene)' } },
      { translate: { ask: 'Write in Spanish: The next day', accept: ['al día siguiente', 'el día siguiente', 'al otro día', 'al día después', 'el día después'], hint: 'al día …' } },
      { say: 'While reading you can also ask a person. Keep this question in your pocket, and use it only after you have guessed once.' },
      { phrase: { text: '¿Qué significa esta palabra?', say: 'keh seeg-nee-FEE-kah EHS-tah pah-LAH-brah', means: 'What does this word mean?' } },
      { speak: { text: '¿Qué significa esta palabra?', say: 'keh seeg-nee-FEE-kah EHS-tah pah-LAH-brah', means: 'What does this word mean?' } },
      { speak: { text: 'No entiendo todas las palabras, pero entiendo la historia.', say: 'noh ehn-TYEHN-doh TOH-dahs lahs pah-LAH-brahs PEH-roh ehn-TYEHN-doh lah ees-TOH-ryah', means: 'I do not understand every word, but I understand the story.' } },
      { phrase: { text: 'Al día siguiente…', say: 'ahl DEE-ah see-GYEHN-teh', means: 'The next day…' } },
      {
        listen: {
          text: 'De repente, Marta vio una llave.',
          ask: 'What happened?',
          replies: ['Marta lost a key', 'Suddenly, Marta saw a key', 'Marta opened a door'],
          right: 1,
          why: 'De repente is suddenly, and vio is the preterite of ver: she saw. Una llave is a key.',
        },
      },
      {
        explain: {
          ask: 'A friend says she cannot read Spanish without a dictionary. Tell her what to do instead.',
          look: ['once', 'guess', 'context', 'skip', 'reread'],
          model: 'Read the whole text once without stopping. Ask who, where and what happens. Guess new words from the context, from cognates and from word parts like -ería. Skip words that do not matter, and reread, looking up only a few.',
        },
      },
      { pause: '¿Preguntas? Any questions about the story, the dash or guessing words? Ask me. Hold V to talk, or type it.' },
      { say: 'One last thing from an old radio man. A language is learned like this story was: one guessed word at a time. Keep reading.' },
    ],
    recap: [
      'Read once to the end, without stopping. Ask who, where and what happens. Guess from cognates, the context and word parts. Skip what does not matter.',
      'Word parts help: -ería is a shop (panadería), -ero is the person, -ito is small, des- is the opposite, re- is again.',
      'In a story the imperfect paints the scene (era, llovía) and the preterite moves the plot (vio, fue, dio). Signposts: de repente, al día siguiente.',
      'Dialogue starts with a dash: —Hola —dijo Ana—. ¿Estás bien? The second dash closes the speech, and a third returns to it.',
    ],
    words: [
      { term: 'el cuento', means: 'the short story', say: 'ehl KWEHN-toh' },
      { term: 'la palabra', means: 'the word', say: 'lah pah-LAH-brah' },
      { term: 'significar', means: 'to mean', say: 'seeg-nee-fee-KAHR' },
      { term: 'adivinar', means: 'to guess', say: 'ah-dee-bee-NAHR' },
      { term: 'la llave', means: 'the key', say: 'lah YAH-beh' },
      { term: 'el paraguas', means: 'the umbrella', say: 'ehl pah-RAH-gwahs' },
      { term: 'el banco', means: 'the bench; the bank', say: 'ehl BAHN-koh' },
      { term: 'la panadería', means: 'the bakery', say: 'lah pah-nah-deh-REE-ah' },
      { term: 'había una vez', means: 'once upon a time there was', say: 'ah-BEE-ah OO-nah behs' },
      { term: 'de repente', means: 'suddenly', say: 'deh rreh-PEHN-teh' },
      { term: 'al día siguiente', means: 'the next day', say: 'ahl DEE-ah see-GYEHN-teh' },
      { term: 'por fin', means: 'at last', say: 'pohr feen' },
    ],
    homework: {
      deed: 'Read one short Spanish story without a dictionary, then retell it',
      how: 'Find a short story or a children’s tale in Spanish online. Read it to the end without stopping. Then write or say a five-sentence summary in English or Spanish. Mark the five words you guessed and how you guessed each: cognate, word part, or context. Check them at the end, no sooner.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'span301-5',
    title: 'Practice: notices, tickets and labels',
    minutes: 14,
    goals: [
      'Read a longer notice and find what you must do and when',
      'Read a food label: ingredients, warnings and the date',
      'Catch the usual misreadings: counting days and day-first dates',
    ],
    steps: [
      {
        say: '¡Buenas! Unit 1 gave you the pieces. Now you practice on longer, real notices and labels, and you check yourself as you go.',
        board: {
          title: 'SPAN 301 · Lesson 5: Avisos y etiquetas',
          lines: [
            'Real notices are a few short sentences',
            'Read once for the point, again for what to do',
            'Dates and numbers need a second look',
            'Check every guess before you trust it',
          ],
        },
      },
      { say: 'Here is a notice from a train station. Read it once, fast. What is the news? Then read it again and find what you have to do.' },
      {
        say: 'Aviso a los viajeros. Notice the command in the middle. It is an usted command from Lesson 1.',
        board: {
          title: 'Aviso a los viajeros',
          lines: [
            'Por obras, el tren no para en Sol del 3 al 10 de mayo.',
            'Utilice el autobús sustitutivo.',
            'Los billetes siguen siendo válidos.',
            'Disculpen las molestias.',
          ],
        },
      },
      { phrase: { text: 'Utilice el autobús sustitutivo.', say: 'oo-tee-LEE-seh ehl ow-toh-BOOS soos-tee-too-TEE-boh', means: 'Use the replacement bus.' } },
      {
        say: 'Words that repeat on notices are worth learning once. Por obras means because of roadwork. Se ruega means please, and a plain request follows.',
        board: {
          title: 'Palabras de aviso',
          lines: [
            'por obras = because of roadwork',
            'se ruega + infinitive = please (do or do not)',
            'disculpen las molestias = sorry for the trouble',
            'válido hasta = valid until',
            'a partir de = starting from',
          ],
        },
      },
      { say: 'Notice how polite it is. Utilice is the usted command: use. The station talks to every stranger the way you talk to a clerk.' },
      { phrase: { text: 'Disculpen las molestias.', say: 'dees-KOOL-pehn lahs moh-LEHS-tyahs', means: 'Sorry for the inconvenience.' } },
      { speak: { text: 'Se ruega silencio.', say: 'seh RRWEH-gah see-LEHN-syoh', means: 'Silence, please.' } },
      { speak: { text: 'Los billetes siguen siendo válidos.', say: 'lohs bee-YEH-tehs SEE-gehn SYEHN-doh BAH-lee-dohs', means: 'The tickets are still valid.' } },
      { say: 'Los billetes siguen siendo válidos is a useful line: siguen siendo means they continue to be. Your ticket is still good. Nothing to refund.' },
      {
        check: {
          ask: 'Using the notice: you plan to get off at Sol on May 12. What does the notice mean for you?',
          replies: ['The train will not stop at Sol', 'Take the replacement bus', 'No problem: the roadwork ended on May 10'],
          right: 2,
          why: 'The roadwork runs from the 3rd to the 10th of May. May 12 is after it, so the train stops at Sol again. Always compare your date with the range.',
        },
      },
      { say: 'Now count like a clerk. From the 3rd to the 10th, with both days included, is eight days. A common slip is to subtract and say seven.' },
      {
        solve: {
          title: 'How long is the roadwork?',
          prompt: 'The notice says the train does not stop at Sol “del 3 al 10 de mayo,” both days included. For how many days does it not stop?',
          answer: 8,
          unit: 'days',
          hints: ['List the days: 3, 4, 5 and so on.', 'The 10th is included, so the last day on your list is 10.'],
          solution: '10 − 3 = 7, but both the first and the last day count, so add one: 7 + 1 = 8 days (3, 4, 5, 6, 7, 8, 9, 10).',
          after: 'Eight days. Counting both ends is the most common slip with a range of dates.',
        },
      },
      {
        say: 'Now a label. Labels are written in a very fixed way, so what you learn from one yogurt helps with every box in the store.',
        board: {
          title: 'Etiqueta de un yogur',
          lines: [
            'Ingredientes: leche, azúcar, fermentos lácticos',
            'Puede contener trazas de frutos secos',
            'Conservar en frío',
            'Consumir preferentemente antes del 12/05/2027',
            'Peso neto: 125 g',
          ],
        },
      },
      { phrase: { text: 'Peso neto: 125 gramos.', say: 'PEH-soh NEH-toh SYEHN-toh behn-tee-SEEN-koh GRAH-mohs', means: 'Net weight: 125 grams.' } },
      { phrase: { text: 'Conservar en frío.', say: 'kohn-sehr-BAHR ehn FREE-oh', means: 'Keep refrigerated.' } },
      { say: 'Most of the Spanish-speaking world writes the day first. In the U.S. we write the month first. The same digits mean a different date.' },
      {
        check: {
          ask: 'A label says “Consumir preferentemente antes del 12/05/2027.” Read the Spanish way, which date is it?',
          replies: ['December 5, 2027', 'May 12, 2027', 'May 12, 2026'],
          right: 1,
          why: 'In Spanish the day comes first, so 12/05 is the 12th of May. The year is 2027. Reading it the U.S. way would give December 5, which is wrong.',
        },
      },
      { speak: { text: 'Puede contener trazas de frutos secos.', say: 'PWEH-deh kohn-teh-NEHR TRAH-sahs deh FROO-tohs SEH-kohs', means: 'May contain traces of nuts.' } },
      {
        check: {
          ask: 'A friend with a serious nut allergy reads “Puede contener trazas de frutos secos.” What is the right reading?',
          replies: ['It is safe: nuts are not an ingredient', 'It is a warning: avoid it', 'It means the box is clean'],
          right: 1,
          why: 'Trazas are traces: tiny amounts from the same factory. “May contain” is a warning label, not a promise. Do not let a guess about a word decide an allergy.',
        },
      },
      { say: 'Ingredients come in order, from the most to the least. If leche comes first, the product is mostly milk. That tells you a lot about it.' },
      { say: 'Two habits cause most misreadings. You stop at the first word you know, and you never test your guess. Fix both: put the guess back into the line.' },
      {
        lab: {
          title: 'A notice and a label',
          at: 0,
          intro: 'Come to the demonstration table. I laid out a notice from a swimming pool and a jar label. Read each one twice.',
          steps: [
            { do: 'Read the pool notice', see: 'PISCINA MUNICIPAL. Abierta del 1 de junio al 15 de septiembre. Se ruega ducharse antes de entrar. Horario: de 11 a 20 h. Prohibido correr.' },
            {
              do: 'Check the season',
              ask: 'It is September 20. Is the pool open?',
              replies: ['Yes, until 20 h', 'No, it closed on September 15', 'Yes, from June'],
              right: 1,
              why: 'The pool is open from June 1 to September 15. September 20 is after that, so it is closed for the season.',
            },
            {
              do: 'Find the request',
              ask: 'What does “Se ruega ducharse antes de entrar” ask you to do?',
              replies: ['Shower before going in', 'Swim in the shower', 'Pay before going in'],
              right: 0,
              why: 'Se ruega means please, and the infinitive ducharse is to shower. Antes de entrar is before going in.',
            },
            { do: 'Read the jar label', see: 'MERMELADA DE FRESA. Ingredientes: fresa, azúcar, zumo de limón. Una vez abierto, conservar en frío y consumir en 30 días.' },
            {
              do: 'Plan the jar',
              ask: 'You open the jar today. What should you do?',
              replies: ['Keep it refrigerated and finish it within 30 days', 'Keep it in the sun for 30 days', 'Throw it away after one day'],
              right: 0,
              why: 'Una vez abierto means once opened. Conservar en frío is keep refrigerated, and consumir en 30 días is use it within 30 days.',
            },
          ],
          record: 'Write the one line on each text that a person must act on, and which word told you.',
          after: 'Good. You read each text twice and tested your guesses. That is how you stay accurate.',
        },
      },
      { speak: { text: 'Conservar en frío.', say: 'kohn-sehr-BAHR ehn FREE-oh', means: 'Keep refrigerated.' } },
      { translate: { ask: 'Write in Spanish: Please do not touch.', accept: ['Se ruega no tocar.', 'se ruega no tocar', 'por favor, no toque', 'no toque, por favor', 'no tocar', 'no toque'], hint: 'se ruega + no + infinitive' } },
      { translate: { ask: 'Write in Spanish: Keep refrigerated.', accept: ['Conservar en frío.', 'conservar refrigerado', 'mantener en frío', 'mantener refrigerado', 'conservar en refrigeración', 'consérvese en frío'], hint: 'conservar + en + cold' } },
      {
        listen: {
          text: 'El tren no para en esta estación.',
          ask: 'What does the announcement say?',
          replies: ['The train does not stop at this station', 'The train is late', 'The station is closed'],
          right: 0,
          why: 'No para is does not stop, from parar. Para also means for, but here it follows the subject and a no, so it is the verb to stop.',
        },
      },
      {
        note: {
          prompt: 'Find one real notice or label with a date or a warning. Copy the line a person must act on and say it in English.',
          example: 'Conservar en frío = keep refrigerated.',
        },
      },
      { pause: '¿Preguntas? Anything about dates, ranges or labels? Ask me. Hold V to talk, or type it.' },
      { say: 'A notice is written to be acted on. If you can say what it wants, and by when, you have read it.' },
    ],
    recap: [
      'Read a notice twice: once for the news, once for what you must do and when. Learn the repeat words: por obras, se ruega, a partir de.',
      'A range of dates counts both ends: del 3 al 10 is eight days. Compare your own date with the range before you decide.',
      'Spanish dates put the day first: 12/05/2027 is May 12. In the U.S. the same digits would be December 5.',
      'Puede contener trazas is a warning, not a promise. Test each guess by putting it back into the line.',
    ],
    words: [
      { term: 'el aviso', means: 'the notice', say: 'ehl ah-BEE-soh' },
      { term: 'por obras', means: 'because of roadwork', say: 'pohr OH-brahs' },
      { term: 'se ruega', means: 'please (a request)', say: 'seh RRWEH-gah' },
      { term: 'las molestias', means: 'the inconvenience', say: 'lahs moh-LEHS-tyahs' },
      { term: 'válido hasta', means: 'valid until', say: 'BAH-lee-doh AHS-tah' },
      { term: 'a partir de', means: 'starting from', say: 'ah pahr-TEER deh' },
      { term: 'las trazas', means: 'the traces', say: 'lahs TRAH-sahs' },
      { term: 'los frutos secos', means: 'nuts and dried fruit', say: 'lohs FROO-tohs SEH-kohs' },
      { term: 'conservar', means: 'to keep, to store', say: 'kohn-sehr-BAHR' },
      { term: 'una vez abierto', means: 'once opened', say: 'OO-nah behs ah-BYEHR-toh' },
    ],
    homework: {
      deed: 'Decode a real Spanish notice or label and check your dates',
      how: '1. Find a Spanish notice or label: a product package at home (many U.S. products print Spanish too), a transit notice online, or a pool or park notice online. 2. Copy it. 3. Underline every command, se phrase, number and date. 4. Write in English what it asks and by when. 5. Check each date: day first or month first? Save your page.',
      link: 'https://dle.rae.es',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'span301-6',
    title: 'Practice: a news story, detail by detail',
    minutes: 14,
    goals: [
      'Read a short news story for who, what, where, when and the source',
      'Read numbers and quote marks the Spanish way',
      'Spot false friends in a story and say it in one line',
    ],
    steps: [
      {
        say: 'Bienvenido a la sala de prensa. In Lesson 2 you read headlines. Today you read the whole story, and you check your numbers.',
        board: {
          title: 'SPAN 301 · Lesson 6: Una noticia entera',
          lines: [
            'Headline, lead, then the details',
            'Who said it? Look for según',
            'Numbers: 1.500 is not 1,5',
            'Quote marks look like « »',
          ],
        },
      },
      { say: 'Here is a short story from a local paper. Read the headline and lead first. Then ask: who, what, where and when?' },
      { say: 'The lead is the first sentence, and it holds most of the news. If you only have thirty seconds, read the headline and the lead and stop.' },
      {
        say: 'This is the front of the story. Note ayer in the lead. It means yesterday, so the paper’s date matters.',
        board: {
          title: 'Abre una nueva biblioteca en San Pedro',
          lines: [
            'La alcaldesa inauguró ayer la biblioteca del barrio.',
            'Tiene 20.000 libros y salas de estudio.',
            'El proyecto costó 2,5 millones de euros.',
            'Abre de lunes a sábado, de 9 a 21 h.',
            'Los carnés son gratuitos.',
          ],
        },
      },
      { phrase: { text: 'La alcaldesa inauguró la biblioteca.', say: 'lah ahl-kahl-DEH-sah ee-nah-oo-goo-ROH lah bee-blyoh-TEH-kah', means: 'The mayor opened the library.' } },
      {
        say: 'Numbers need care. Spain and many countries use a period for thousands and a comma for decimals. Mexico and a few others write it the English way.',
        board: {
          title: 'Los números en la prensa',
          lines: [
            '20.000 libros = 20,000 books',
            '2,5 millones = 2.5 million',
            'un millón, dos millones (accent only on millón)',
            'el 40 % de los vecinos = 40 percent of neighbors',
            'Check the country before you decide',
          ],
        },
      },
      { say: 'The word millón gets an accent. Un millón is one million, dos millones is two million, and de comes after it: un millón de euros.' },
      { phrase: { text: 'Dos millones y medio de euros.', say: 'dohs mee-YOH-nehs ee MEH-dyoh deh eh-OO-rohs', means: 'Two and a half million euros.' } },
      {
        check: {
          ask: 'A Spanish paper says “El proyecto costó 2,5 millones de euros.” How much was it?',
          replies: ['About 2.5 million euros', '25 million euros', 'Two thousand five hundred euros'],
          right: 0,
          why: 'In Spain the comma is the decimal mark, so 2,5 is two and a half. Millones tells you it is millions, so it is 2.5 million euros.',
        },
      },
      { phrase: { text: 'El proyecto costó un millón de euros.', say: 'ehl proh-YEHK-toh kohs-TOH oon mee-YOHN deh eh-OO-rohs', means: 'The project cost one million euros.' } },
      { say: 'Watch for false friends. Gratuito does not mean a tip. It means free of charge. And un carné is a card, like a library card or an ID.' },
      { speak: { text: 'Los carnés son gratuitos.', say: 'lohs kahr-NEHS sohn grah-too-EE-tohs', means: 'The cards are free.' } },
      {
        check: {
          ask: 'The story says “Los carnés son gratuitos.” What does that tell a reader?',
          replies: ['Cards require a tip', 'Cards are optional', 'Cards cost nothing'],
          right: 2,
          why: 'Gratuito means free of charge, a false friend of gratuity. Carné is a card, so the library cards are free.',
        },
      },
      {
        say: 'A reporter must tell you where a claim comes from. Según plus a name is the usual way. Read the claim and the source together.',
        board: {
          title: 'Quién lo dice',
          lines: [
            'según la policía = according to the police',
            'dijo / afirmó / aseguró = said / stated / assured',
            'Fuentes oficiales = official sources',
            'Una opinión is not a fact: ask who says it',
          ],
        },
      },
      { phrase: { text: 'Según la policía, hubo dos heridos.', say: 'seh-GOON lah poh-lee-SEE-ah OO-boh dohs eh-REE-dohs', means: 'According to the police, there were two injured.' } },
      { speak: { text: 'Según la alcaldesa, el proyecto fue un éxito.', say: 'seh-GOON lah ahl-kahl-DEH-sah ehl proh-YEHK-toh fweh oon EHK-see-toh', means: 'According to the mayor, the project was a success.' } },
      {
        check: {
          ask: 'A story says “Según la policía, hubo dos heridos.” Who is the source of the claim?',
          replies: ['The police', 'The reporter, who saw it', 'Two wounded people'],
          right: 0,
          why: 'Según la policía means according to the police. The reporter is repeating what the police say. Heridos means injured people.',
        },
      },
      { speak: { text: 'La biblioteca abre de lunes a sábado.', say: 'lah bee-blyoh-TEH-kah AH-breh deh LOO-nehs ah SAH-bah-doh', means: 'The library opens Monday to Saturday.' } },
      { say: 'Spanish quotes use angle marks: «Queremos que todos lean», dijo. The words inside are the speaker’s own. Everything else is the reporter’s.' },
      { phrase: { text: '«Queremos que todos lean», dijo.', say: 'keh-REH-mohs keh TOH-dohs LEH-ahn DEE-hoh', means: '“We want everyone to read,” she said.' } },
      {
        lab: {
          title: 'The front page at the newsstand',
          at: 1,
          intro: 'Come to the newsstand. Don Anselmo has today’s paper, dated June 14. Read the library story and tell me the facts.',
          steps: [
            { do: 'Read the story', see: 'ABRE UNA NUEVA BIBLIOTECA EN SAN PEDRO. La alcaldesa, Marta Ruiz, inauguró ayer la biblioteca del barrio. Tiene 20.000 libros. Según la alcaldesa, «es un sueño hecho realidad». Abre de lunes a sábado.' },
            {
              do: 'Find the date',
              ask: 'The paper is dated June 14. When was the library opened?',
              replies: ['June 13', 'June 14', 'June 15'],
              right: 0,
              why: 'Ayer means yesterday. If the paper is dated June 14, yesterday was June 13.',
            },
            {
              do: 'Count the books',
              ask: 'How many books does the library have?',
              replies: ['20', '20,000', '2 million'],
              right: 1,
              why: 'In Spanish 20.000 uses a period for thousands. So it is twenty thousand books.',
            },
            {
              do: 'Separate fact and opinion',
              ask: '“Es un sueño hecho realidad.” Whose words are these?',
              replies: ['The mayor’s', 'The reporter’s', 'The library’s'],
              right: 0,
              why: 'The marks « » and según la alcaldesa show it is a quote. It is her opinion, not a fact the reporter checked.',
            },
            { do: 'Say it in one line', see: 'You tell Don Anselmo: “A new library opened yesterday in San Pedro, with 20,000 books, open Monday to Saturday.” He nods and wraps your paper.' },
          ],
          record: 'Write one English line that gives who, what, where and when for the story.',
          after: 'You read the whole story with no dictionary, and you checked the date and the number. Good reporters do the same.',
        },
      },
      { say: 'Let me test one more number. Libraries keep hours, and a reader has to be able to add them up.' },
      { say: 'Hours are on the 24-hour clock in most Spanish notices, so 21 h is 9 PM. Subtract the two times, then count the days.' },
      {
        solve: {
          title: 'Hours a week',
          prompt: 'The library opens “de lunes a sábado, de 9 a 21 h.” How many hours a week is it open?',
          answer: 72,
          unit: 'hours',
          hints: ['From 9 to 21 h is how many hours in one day?', 'Lunes a sábado is Monday through Saturday: six days.'],
          solution: '21 − 9 = 12 hours a day. Monday to Saturday is 6 days. 12 × 6 = 72 hours.',
          after: 'Seventy-two hours. Notice that sábado is included.',
        },
      },
      { translate: { ask: 'Write in Spanish: The cards are free.', accept: ['Los carnés son gratuitos.', 'los carnets son gratuitos', 'los carnés son gratis', 'los carnets son gratis', 'los carnés son gratuitos'], hint: 'los carnés + son + free' } },
      { translate: { ask: 'Write in Spanish: According to the mayor, it is a dream.', accept: ['Según la alcaldesa, es un sueño.', 'según la alcaldesa es un sueño', 'según el alcalde es un sueño', 'según el alcalde, es un sueño'], hint: 'según + the mayor' } },
      {
        listen: {
          text: 'La biblioteca abrió ayer.',
          ask: 'You hear a news anchor. When did the library open?',
          replies: ['Tomorrow', 'Yesterday', 'Today'],
          right: 1,
          why: 'Ayer is yesterday. Abrió is the past, and ayer agrees. A reader must remember that the news is about the day before.',
        },
      },
      {
        note: {
          prompt: 'Write the who, what, where and when for any short news story you find, then mark the line that has a source.',
          example: 'Who: the mayor. What: opened a library. Where: San Pedro. When: yesterday. Source: según la alcaldesa.',
        },
      },
      { pause: '¿Preguntas? Questions about numbers, quotes or sources? Ask me. Hold V to talk, or type it.' },
      { say: 'A news story is a bundle of facts and a few quoted opinions. When you can sort them, you can read any paper in the Spanish world.' },
    ],
    recap: [
      'Read a story for who, what, where and when. Ayer means the day before the paper’s date.',
      'In many countries 20.000 is twenty thousand and 2,5 is two and a half. In Mexico the English way is used, so check where it comes from.',
      'Según plus a name tells you the source. Quote marks « » hold a speaker’s own words, which may be an opinion.',
      'Gratuito means free of charge and carné means card. Count both ends of a range, as in lunes a sábado.',
    ],
    words: [
      { term: 'la alcaldesa', means: 'the mayor (woman)', say: 'lah ahl-kahl-DEH-sah' },
      { term: 'inaugurar', means: 'to open officially', say: 'ee-nah-oo-goo-RAHR' },
      { term: 'ayer', means: 'yesterday', say: 'ah-YEHR' },
      { term: 'el barrio', means: 'the neighborhood', say: 'ehl BAH-rryoh' },
      { term: 'gratuito', means: 'free of charge', say: 'grah-too-EE-toh' },
      { term: 'el carné', means: 'the card, ID card', say: 'ehl kahr-NEH' },
      { term: 'según', means: 'according to', say: 'seh-GOON' },
      { term: 'el herido', means: 'the injured person', say: 'ehl eh-REE-doh' },
      { term: 'el millón', means: 'the million', say: 'ehl mee-YOHN' },
      { term: 'el sueño', means: 'the dream, the sleep', say: 'ehl SWEH-nyoh' },
    ],
    homework: {
      deed: 'Read one real Spanish news story and write its five facts',
      how: '1. Open the home page of a Spanish-language paper and pick a short local story. 2. Read it once without stopping. 3. Write who, what, where, when and the source. 4. Circle one number and say how it is written. 5. List two words you guessed. Save the page.',
      link: 'https://www.rtve.es/noticias/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'span301-7',
    title: 'Practice: messages, ads and fine print',
    minutes: 14,
    goals: [
      'Read an ad’s fine print and work out what you would really pay',
      'Read a rental flyer and know what is extra',
      'Spot a message that is trying to trick you',
    ],
    steps: [
      {
        say: '¡Hola! In Lesson 3 you read messages and ads. Today the fine print gets harder, because that is where the money and the traps are.',
        board: {
          title: 'SPAN 301 · Lesson 7: La letra pequeña',
          lines: [
            'The big words sell. The small words decide',
            'Gastos de envío = shipping cost',
            'No acumulable = cannot be combined',
            'A message that rushes you is a warning',
          ],
        },
      },
      { say: 'Let us read an ad the way a careful shopper does. First the offer, then every small word under it.' },
      {
        say: 'Here is a shop’s promotion. Read the big line first. Then read the lines that limit it.',
        board: {
          title: 'Oferta: camisetas 2×1',
          lines: [
            'Camisetas a 10 € cada una. Lleve dos, pague una.',
            'Válido hasta el 30 de junio o hasta fin de existencias.',
            'No acumulable con otras ofertas.',
            'Gastos de envío: 5 € (gratis a partir de 40 €).',
          ],
        },
      },
      { phrase: { text: 'Lleve dos, pague una.', say: 'YEH-veh dohs PAH-geh OO-nah', means: 'Take two, pay for one.' } },
      {
        say: 'Learn the small words and the ad opens up. Existencias are the items in stock. A partir de means starting from, so it is a floor.',
        board: {
          title: 'La letra pequeña',
          lines: [
            'hasta fin de existencias = while supplies last',
            'no acumulable = cannot be combined with other offers',
            'gastos de envío = shipping costs',
            'a partir de 40 € = from 40 € up',
            'IVA incluido = tax included',
          ],
        },
      },
      { say: 'The word cada means each. Cada una is each one, and cada día is every day. It turns up in every price: 10 € cada una.' },
      { phrase: { text: 'Diez euros cada una.', say: 'dyehs eh-OO-rohs KAH-dah OO-nah', means: 'Ten euros each.' } },
      { phrase: { text: 'Gastos de envío incluidos.', say: 'GAHS-tohs deh ehn-BEE-oh een-kloo-EE-dohs', means: 'Shipping included.' } },
      { speak: { text: 'Válido hasta fin de existencias.', say: 'BAH-lee-doh AHS-tah feen deh ehk-sees-TEHN-syahs', means: 'Valid while supplies last.' } },
      { speak: { text: 'No acumulable con otras ofertas.', say: 'noh ah-koo-moo-LAH-bleh kohn OH-trahs oh-FEHR-tahs', means: 'Cannot be combined with other offers.' } },
      { say: 'Hasta and desde are the two edges of a limit. Hasta 50 % is a ceiling. Desde 30 € is a floor. A partir de is a floor too.' },
      {
        check: {
          ask: 'The ad says shipping is free “a partir de 40 €.” You buy 25 € of goods. What do you pay for shipping?',
          replies: ['Nothing: it is always free', 'The 5 € shipping, because 25 is under 40', 'Nothing, because you bought two'],
          right: 1,
          why: 'A partir de 40 € means shipping is free only from 40 € and up. At 25 € you are under the line, so you pay the 5 € charge.',
        },
      },
      { say: 'Now the math. 2×1 means two for the price of one. If you take four shirts, you pay for two. Then add shipping if you are under the line.' },
      {
        solve: {
          title: 'The real price',
          prompt: 'Shirts cost 10 € each under the 2×1 offer. You take four. Shipping is 5 €, free when what you pay is 40 € or more. What do you pay in all?',
          answer: 25,
          unit: 'euros',
          hints: ['Four shirts at 2×1: you pay for how many?', 'Two shirts is 20 €. Is that 40 € or more?'],
          solution: 'Two of the four are free, so you pay for 2: 2 × 10 = 20 €. 20 is under 40, so add 5 € shipping: 25 €.',
          after: '25 euros. Many people forget the shipping line, and that is exactly what it is for.',
        },
      },
      { say: 'Now a message to a friend about a flat. A flyer for a place to rent has its own small words. Rosalía has one on the table.' },
      {
        lab: {
          title: 'A flyer for a flat',
          at: 2,
          intro: 'Come to the tertulia table. Rosalía has a flyer for a flat. Her friend wants it. Help her read what the move would cost.',
          steps: [
            { do: 'Read the flyer', see: 'SE ALQUILA PISO LUMINOSO. 2 habitaciones. 650 € al mes, gastos aparte. Fianza: un mes. No se admiten mascotas. Llamar al 6XX XXX XXX por las tardes.' },
            {
              do: 'Find the extras',
              ask: 'What does “gastos aparte” mean for the monthly price?',
              replies: ['Utilities and bills are extra', 'The rent is half price', 'Parties are not allowed'],
              right: 0,
              why: 'Gastos are expenses, such as water, power and fees. Aparte means separate. So the 650 € does not include them.',
            },
            {
              do: 'Count the deposit',
              ask: '“Fianza: un mes.” How much is the deposit?',
              replies: ['One month’s rent: 650 €', '650 € a year', 'No deposit'],
              right: 0,
              why: 'La fianza is the security deposit. Un mes means one month, and the rent is 650 €, so the deposit is 650 €.',
            },
            {
              do: 'Check the rules',
              ask: 'Her friend has a dog. What does “No se admiten mascotas” say?',
              replies: ['Pets are welcome', 'No pets are allowed', 'Pets cost extra'],
              right: 1,
              why: 'No se admiten is se with a no: pets are not admitted. Mascotas are pets. The dog would be a problem.',
            },
            { do: 'Tell the friend', see: 'You say: “Rent is 650 a month plus bills. The deposit is one month. No pets. Call in the afternoons.” Rosalía writes the number on her hand.' },
          ],
          record: 'Write the total you would pay before you move in, and the rule that could stop you.',
          after: 'You read every small word on a flyer. That is how people avoid a bad surprise.',
        },
      },
      { say: 'Landlords and shops also write by message. The tone is shorter: “¿Sigue disponible el piso?” means is the flat still available?' },
      { say: 'One more skill. Some messages are not what they seem. Read this one, and look for the signs of a trick.' },
      {
        say: 'This is a typical false alarm. Look at the rush, the link and the demand for your data. Real banks do not write like this.',
        board: {
          title: 'Un mensaje sospechoso',
          lines: [
            'Su cuenta será bloqueada hoy.',
            'Haga clic aquí para verificar sus datos.',
            'Tiene 24 horas.',
            'Los bancos no piden su clave por mensaje.',
          ],
        },
      },
      { phrase: { text: 'Haga clic aquí.', say: 'AH-gah kleek ah-KEE', means: 'Click here.' } },
      {
        check: {
          ask: 'A text says “Su cuenta será bloqueada hoy. Haga clic aquí.” What is the safest move?',
          replies: ['Click fast and enter your data', 'Reply with your password', 'Ignore the link and go to the bank’s real site or app'],
          right: 2,
          why: 'The rush, the link and the demand for data are warning signs. Never click. Open your bank’s own app or site, or call the number on your card.',
        },
      },
      { speak: { text: '¿Sigue disponible el piso?', say: 'SEE-geh dees-poh-NEE-bleh ehl PEE-soh', means: 'Is the flat still available?' } },
      { speak: { text: 'No hago clic en enlaces sospechosos.', say: 'noh AH-goh kleek ehn ehn-LAH-sehs sohs-peh-CHOH-sohs', means: 'I do not click suspicious links.' } },
      { phrase: { text: 'El piso sigue disponible.', say: 'ehl PEE-soh SEE-geh dees-poh-NEE-bleh', means: 'The flat is still available.' } },
      { translate: { ask: 'Write in Spanish: Shipping is free.', accept: ['El envío es gratis.', 'el envío es gratuito', 'envío gratis', 'envío gratuito', 'los gastos de envío son gratis', 'gastos de envío gratis'], hint: 'envío + gratis' } },
      { translate: { ask: 'Write in Spanish: No pets allowed.', accept: ['No se admiten mascotas.', 'no se admiten animales', 'no se aceptan mascotas', 'prohibido mascotas', 'no mascotas'], hint: 'no se admiten + pets' } },
      {
        listen: {
          text: 'Gastos aparte.',
          ask: 'You hear a landlord on the phone. What is she telling you?',
          replies: ['Bills are extra', 'Everything is included', 'The flat is far'],
          right: 0,
          why: 'Gastos aparte means the expenses are separate. They are not in the rent price, so ask how much they usually are.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how do you read an ad or a flyer so that you are not surprised by the cost?',
          look: ['small', 'read', 'extra', 'shipping', 'total'],
          model: 'Read the big offer, then every small line that limits it: deadlines, no acumulable, shipping, deposits and what is extra. Then add up the real total before you decide.',
        },
      },
      { pause: '¿Preguntas? Anything about fine print or suspicious messages? Ask me. Hold V to talk, or type it.' },
      { say: 'The big words sell, and the small words decide. Read both, and read the small ones twice.' },
    ],
    recap: [
      'Read an ad in two passes: the offer, then every limit under it. A partir de is a floor and hasta fin de existencias is a deadline.',
      'Add up the real price: two for the price of one, the shipping, the tax, the deposit. Gastos aparte means extra bills.',
      'A message that rushes you, shows a link and asks for your data is a trick. Go to the real site yourself and never click.',
      'For a flat, read the rent, the fianza and the rules, such as no se admiten mascotas.',
    ],
    words: [
      { term: 'la oferta', means: 'the offer, the sale', say: 'lah oh-FEHR-tah' },
      { term: 'los gastos de envío', means: 'shipping costs', say: 'lohs GAHS-tohs deh ehn-BEE-oh' },
      { term: 'las existencias', means: 'the stock, the supplies', say: 'lahs ehk-sees-TEHN-syahs' },
      { term: 'acumulable', means: 'can be combined', say: 'ah-koo-moo-LAH-bleh' },
      { term: 'el piso', means: 'the flat, the apartment (Spain)', say: 'ehl PEE-soh' },
      { term: 'la fianza', means: 'the security deposit', say: 'lah FYAHN-sah' },
      { term: 'aparte', means: 'separate, extra', say: 'ah-PAHR-teh' },
      { term: 'la mascota', means: 'the pet', say: 'lah mahs-KOH-tah' },
      { term: 'el enlace', means: 'the link', say: 'ehl ehn-LAH-seh' },
      { term: 'bloqueado', means: 'blocked', say: 'bloh-keh-AH-doh' },
    ],
    homework: {
      deed: 'Read a real Spanish ad and work out the true total in euros or dollars',
      how: '1. Find a Spanish-language ad with fine print, such as an online store or a flyer for a rental. 2. Copy the offer and each small line that limits it. 3. Write in English what each limit means. 4. Work out what you would really pay for one case. 5. Mark any line that looks like a trap. Save the page. Do not buy or sign anything: this is reading practice.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'span301-8',
    title: 'Practice: a story page, and checking yourself',
    minutes: 14,
    goals: [
      'Read a short story page and guess new words from context and parts',
      'Tell the story back in a few sentences',
      'Check your reading so a wrong guess does not stick',
    ],
    steps: [
      {
        say: '¡Bienvenido otra vez! This is the last practice day. You will read a story page, then check yourself. Reading is only useful if it is right.',
        board: {
          title: 'SPAN 301 · Lesson 8: Una página de cuento',
          lines: [
            'Read once, no stopping',
            'Guess from the scene, the parts and cognates',
            'Tell the story back in your words',
            'Then check what you guessed',
          ],
        },
      },
      { say: 'Here is a very short story. Do not stop for words. Read to the end, then I will ask you to tell it back.' },
      {
        say: 'First half of the page. The scene is painted with the imperfect, so llovía is raining. Then the plot moves.',
        board: {
          title: 'La estación (1)',
          lines: [
            'Marta llegó a la estación a las seis. Llovía mucho.',
            'El tren no salía. Se sentó en un banco.',
            'Sacó el móvil, pero no tenía batería.',
            'De repente, un anciano le ofreció su paraguas.',
          ],
        },
      },
      { say: 'Before the second half, note how the dashes work. A dash opens a speech, and a name with dijo returns you to the story.' },
      {
        say: 'Second half of the page. Look at the dashes: this is a dialogue. The old man uses usted, so he is polite, and the command is in Lesson 1’s shape.',
        board: {
          title: 'La estación (2)',
          lines: [
            '—Gracias, no hace falta —dijo ella.',
            '—Tómelo —insistió él—. Yo ya no tengo prisa.',
            'Marta sonrió. Cuando levantó la vista,',
            'el anciano ya no estaba, pero el paraguas',
            'seguía en su mano.',
          ],
        },
      },
      { phrase: { text: 'Marta llegó a la estación a las seis.', say: 'MAHR-tah yeh-GOH ah lah ehs-tah-SYOHN ah lahs SEH-ees', means: 'Marta arrived at the station at six.' } },
      { phrase: { text: 'Llovía mucho.', say: 'yoh-BEE-ah MOO-choh', means: 'It was raining a lot.' } },
      { phrase: { text: 'Un anciano le ofreció su paraguas.', say: 'oon ahn-SYAH-noh leh oh-freh-SYOH soo pah-RAH-gwahs', means: 'An old man offered her his umbrella.' } },
      { phrase: { text: 'El tren no salía.', say: 'ehl trehn noh sah-LEE-ah', means: 'The train was not leaving.' } },
      { say: 'Notice the two clocks of the story. Llegó and ofreció are the preterite: they move the plot. Llovía and salía are the imperfect: they paint the scene.' },
      { say: 'When you read the story the first time, did you hear it like a picture or like a list of words? Aim for the picture.' },
      { say: 'Which new words did you meet? Banco, anciano, paraguas, batería. Let us test the ways to guess them, one at a time.' },
      {
        check: {
          ask: '“Se sentó en un banco.” Marta is in a train station in the rain. Is banco a bench or a bank?',
          replies: ['A bank, to get money', 'A bench, to sit on', 'A ticket office'],
          right: 1,
          why: 'Se sentó is she sat down, and she is waiting for a train. Context says bench. Banco means both bench and bank, so context decides.',
        },
      },
      { speak: { text: 'Marta sacó el móvil.', say: 'MAHR-tah sah-KOH ehl MOH-beel', means: 'Marta took out her phone.' } },
      { speak: { text: 'Gracias, no hace falta.', say: 'GRAH-syahs noh AH-seh FAHL-tah', means: 'Thanks, there is no need.' } },
      { say: 'Word parts help too. Paraguas is para plus aguas: it stops the waters. In a rainy scene, what do you think it is?' },
      {
        check: {
          ask: 'Para means “stops” and aguas means “waters.” In a rainy scene, what is a paraguas?',
          replies: ['A pond', 'A raincoat', 'An umbrella'],
          right: 2,
          why: 'It stops the rain: an umbrella. The scene says llovía mucho, so the parts and the context agree.',
        },
      },
      { say: 'Look at tómelo. It is tomar plus lo, the polite command with the object attached. The accent keeps the stress where the command had it.' },
      { speak: { text: 'Tómelo, por favor.', say: 'TOH-meh-loh pohr fah-BOHR', means: 'Take it, please.' } },
      {
        check: {
          ask: 'The old man says “Tómelo.” Whose form is it, and what does it mean?',
          replies: ['An usted command: take it', 'A tú command: take it', 'A question: did she take it?'],
          right: 0,
          why: 'Tomar gives yo tomo, so the usted command is tome. With lo attached, it is tómelo. He speaks politely to an adult he does not know.',
        },
      },
      {
        say: 'Now the checking habit. After you read, say the story in three plain sentences. If you cannot, you did not read it yet. You only passed over it.',
        board: {
          title: 'Cómo revisar tu lectura',
          lines: [
            '1. Tell it in three sentences',
            '2. List each guess and its clue',
            '3. Check the guesses in a dictionary',
            '4. Keep a list of the ones you got wrong',
            '5. Read the page again in a week',
          ],
        },
      },
      {
        lab: {
          title: 'Three words from the page',
          at: 0,
          intro: 'Come to the demonstration table. I wrote three words from the story on cards, with the sentence each came from. Guess, then check.',
          steps: [
            { do: 'Read the first card', see: 'Card 1: “De repente, un anciano le ofreció su paraguas.” The old man is polite, patient and has no hurry. He is offering something against the rain.' },
            {
              do: 'Guess anciano',
              ask: 'From the scene, who is an “anciano”?',
              replies: ['An old man', 'A child', 'A police officer'],
              right: 0,
              why: 'Yo ya no tengo prisa is a hint: someone with time to spare. Together with the polite, patient manner, it points to an old man.',
            },
            {
              do: 'Read the second card',
              see: 'Card 2: “Sacó el móvil, pero no tenía batería.” After the word pero, the phone is no use.',
            },
            {
              do: 'Guess batería',
              ask: 'The phone is useless. Which meaning of batería fits?',
              replies: ['Battery', 'Drum set', 'Kitchen'],
              right: 0,
              why: 'Batería is a cognate of battery. A phone without a battery is useless, so the guess fits. Batería also means a drum set, but the scene says no.',
            },
            { do: 'Check with the keeper', see: 'You say your three guesses aloud. Don Anselmo checks them in a dictionary and smiles: all three fit. You note the one that surprised you.' },
          ],
          record: 'Write the three guesses and the clue that gave each one away.',
          after: 'Good. A guess with a clue is a reading. A guess with no clue is a gamble.',
        },
      },
      {
        code: {
          title: 'Tell the story back',
          kind: 'write',
          prompt: 'In English, in three or four sentences, tell what happens in “La estación”: who, what the problem was, who helped, and how it ends.',
          starter: '',
          tests: [
            { name: 'Three to five sentences', sentences: [3, 5] },
            { name: 'Between 25 and 80 words', words: [25, 80] },
            { name: 'Names the umbrella', uses: 'umbrella', flags: 'i' },
            { name: 'Names Marta', uses: 'Marta' },
          ],
          hints: [
            'First sentence: who is where, and what is wrong.',
            'Second sentence: who helps, and with what. Last sentence: how it ends.',
          ],
          solution: 'Marta waits for a train at a station in the rain. Her phone has no battery. An old man offers her his umbrella and tells her to take it. When she looks up again, he is gone, but the umbrella is still in her hand.',
          review: 'The professor looks for: who, what, the helper and the ending, all in your own words, with no copy of the Spanish.',
          after: 'That is a clear retelling. If you can do this, you read the page.',
        },
      },
      { translate: { ask: 'Write in Spanish: It was raining a lot.', accept: ['Llovía mucho.', 'llovía mucho', 'llovía muchísimo', 'estaba lloviendo mucho'], hint: 'the imperfect of llover' } },
      { translate: { ask: 'Write in Spanish: I am not in a hurry.', accept: ['No tengo prisa.', 'no tengo prisa', 'yo no tengo prisa', 'no tengo ninguna prisa'], hint: 'tener prisa' } },
      {
        listen: {
          text: 'El anciano ya no estaba.',
          ask: 'What happened to the old man?',
          replies: ['He sat down', 'He was gone', 'He took the umbrella'],
          right: 1,
          why: 'Ya no estaba means he was no longer there. Ya no is no longer. The surprise ending depends on that small phrase.',
        },
      },
      {
        note: {
          prompt: 'Find a short passage of Spanish you like. Write the three-sentence retelling, then list the two words you checked afterward.',
          example: 'Retelling: … Checked: banco = bench; paraguas = umbrella.',
        },
      },
      { pause: '¿Preguntas? Any questions about guessing words or checking your reading? Ask me. Hold V to talk, or type it.' },
      { say: 'You can read now. Next, we use it for work, where somebody is counting on you to be right.' },
    ],
    recap: [
      'Read a story page to the end first. Then tell it back in three sentences. If you cannot, read it again.',
      'Guess new words with the scene, the word parts (para + aguas) and cognates (batería). A word like banco has two meanings, so context decides.',
      'Tómelo is tomar plus lo as an usted command: take it. The accent keeps the stress.',
      'Always check your guesses afterward in a dictionary and keep a list of the ones you got wrong.',
    ],
    words: [
      { term: 'el banco', means: 'the bench, the bank', say: 'ehl BAHN-koh' },
      { term: 'el anciano', means: 'the old man', say: 'ehl ahn-SYAH-noh' },
      { term: 'el paraguas', means: 'the umbrella', say: 'ehl pah-RAH-gwahs' },
      { term: 'la batería', means: 'the battery', say: 'lah bah-teh-REE-ah' },
      { term: 'llover', means: 'to rain', say: 'yoh-BEHR' },
      { term: 'sacar', means: 'to take out', say: 'sah-KAHR' },
      { term: 'de repente', means: 'suddenly', say: 'deh rreh-PEHN-teh' },
      { term: 'la prisa', means: 'the hurry', say: 'lah PREE-sah' },
      { term: 'sonreír', means: 'to smile', say: 'sohn-reh-EER' },
      { term: 'seguir', means: 'to continue, to keep', say: 'seh-GEER' },
    ],
    homework: {
      deed: 'Read a short Spanish story and retell it in three sentences',
      how: '1. Find a short story or a children’s story in Spanish online, up to one page. 2. Read it once to the end without stopping. 3. Write three sentences in English that tell it. 4. List four words you guessed and the clue for each. 5. Check them in a dictionary and mark the ones you got wrong.',
      link: 'https://www.cervantesvirtual.com',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'span301-9',
    title: 'On the job: answering a customer’s message',
    minutes: 14,
    goals: [
      'Sort a customer’s Spanish email into what is asked, when and how many',
      'Write a polite usted reply that answers every request',
      'Know what not to promise and when to ask someone else',
    ],
    steps: [
      {
        say: 'Bienvenido al trabajo. Imagine you work at a small café in the U.S. A customer writes in Spanish. Today you read it and answer it well.',
        board: {
          title: 'SPAN 301 · Lesson 9: El correo de un cliente',
          lines: [
            'The job: read it, sort it, answer it',
            'Find what is asked, when and how many',
            'Reply in usted, thanks first',
            'Promise only what you know',
          ],
        },
      },
      { say: 'This is the email. It is short, polite and has three requests hiding in it. Read it once for the gist before the board.' },
      { say: 'Read it like a customer service worker: the customer does not write to practice Spanish. She wants an answer she can act on.' },
      {
        say: 'Here is Laura Méndez’s message. Notice quisiera: it is a polite “I would like.” Encargar means to order something to be made.',
        board: {
          title: 'Un correo de una clienta',
          lines: [
            'Asunto: Pedido para el sábado',
            'Estimados señores:',
            'Quisiera encargar 24 empanadas para el sábado a las 14 h.',
            'Somos seis y una persona es alérgica a los frutos secos.',
            '¿Podrían confirmarme si es posible y cuánto costaría?',
          ],
        },
      },
      { phrase: { text: 'Quisiera encargar 24 empanadas.', say: 'kee-SYEH-rah ehn-kahr-GAHR BEHN-tee-KWAH-troh ehm-pah-NAH-dahs', means: 'I would like to order 24 empanadas.' } },
      {
        check: {
          ask: 'Laura writes “Quisiera encargar 24 empanadas para el sábado.” What is she doing?',
          replies: ['Asking for a discount', 'Placing an order', 'Complaining about one'],
          right: 1,
          why: 'Quisiera is a polite “I would like,” and encargar is to order something to be made. She wants 24 empanadas for Saturday.',
        },
      },
      {
        say: 'Professionals sort a message before they answer it. Ask three things: what is requested, when, and how many. Write the answers in a line each.',
        board: {
          title: 'Ordenar el mensaje',
          lines: [
            'What: 24 empanadas, price, and is it possible',
            'When: Saturday at 2 PM (14 h)',
            'How many: 6 people, 1 allergy (nuts)',
            'Tone: formal, so reply with usted',
            'Missing: her phone number? ask if needed',
          ],
        },
      },
      { say: 'The café’s list gives empanadas at $2.50 each. A customer from Spain may write 2,50 for the same price: the comma is a decimal mark. Know both ways.' },
      {
        solve: {
          title: 'The price for the reply',
          prompt: 'Empanadas cost $2.50 each (a Spanish reader would write 2,50). Laura wants 24. What is the total in dollars?',
          answer: 60,
          unit: 'dollars',
          hints: ['Two and a half times twenty-four.', '2 × 24 = 48, and half of 24 is 12.'],
          solution: '2.50 × 24 = 60. (2 × 24 = 48, and 0.50 × 24 = 12, so 48 + 12 = 60.)',
          after: 'Sixty. Say the total clearly in your reply, so she can say yes or no.',
        },
      },
      { speak: { text: 'El precio total es de sesenta dólares.', say: 'ehl PREH-syoh toh-TAHL ehs deh seh-SEHN-tah DOH-lah-rehs', means: 'The total price is sixty dollars.' } },
      {
        say: 'Now the reply. Thank her first, then answer each request in the order she asked, and end formally. Everything stays in usted.',
        board: {
          title: 'La respuesta',
          lines: [
            'Estimada Laura:',
            'Gracias por su mensaje. Podemos preparar las 24 empanadas…',
            'El precio total es de… Sobre la alergia, consultaré con…',
            'Quedo a la espera de su respuesta.',
            'Un cordial saludo, + your name',
          ],
        },
      },
      { phrase: { text: 'Gracias por su mensaje.', say: 'GRAH-syahs pohr soo mehn-SAH-heh', means: 'Thank you for your message.' } },
      { phrase: { text: 'Podemos preparar las empanadas para el sábado.', say: 'poh-DEH-mohs preh-pah-RAHR lahs ehm-pah-NAH-dahs PAH-rah ehl SAH-bah-doh', means: 'We can prepare the empanadas for Saturday.' } },
      { say: 'Notice she says podrían, the conditional. It is a polite request, from SPAN 202: could you. Match her politeness with yours.' },
      { phrase: { text: 'Le confirmo el pedido.', say: 'leh kohn-FEER-moh ehl peh-DEE-doh', means: 'I confirm your order.' } },
      { say: 'The allergy is the part that matters most. A café cannot promise “no nuts” unless the kitchen has checked. Never promise it from the front desk.' },
      {
        check: {
          ask: 'Laura says one guest has a nut allergy. You do not know how the kitchen works. What do you write?',
          replies: ['“We promise there are no nuts.”', '“Do not worry, it is only a detail.”', '“I will check with the kitchen and confirm.”'],
          right: 2,
          why: 'A false promise about an allergy can hurt someone. Say what you know, say you will check with the kitchen, and answer when you are sure.',
        },
      },
      { speak: { text: 'Consultaré con la cocina.', say: 'kohn-sool-tah-REH kohn lah koh-SEE-nah', means: 'I will check with the kitchen.' } },
      { speak: { text: 'Le confirmaré mañana.', say: 'leh kohn-feer-mah-REH mah-NYAH-nah', means: 'I will confirm to you tomorrow.' } },
      { say: 'Always close with what happens next: who does what, and when. Le confirmaré mañana tells her exactly when she will hear from you.' },
      { say: 'Two rules of the trade. A translation tool is a second opinion, not a first. And do not paste a customer’s name and address into a public site.' },
      {
        check: {
          ask: 'You do not know one word in Laura’s email. What is the best step?',
          replies: ['Look it up in a dictionary, and if you are still unsure, ask her to clarify', 'Guess and reply anyway', 'Reply in English only and hope she understands'],
          right: 0,
          why: 'Look the word up, check it in context, and ask politely if you are still unsure. A short question costs far less than a wrong order.',
        },
      },
      {
        code: {
          title: 'Write the reply',
          kind: 'write',
          prompt: 'Write Carlos’s reply to Laura in Spanish, in usted: thank her, confirm Saturday at 14 h and the 24 empanadas, give the total of 60 dólares, say you will check the allergy with the kitchen, and close formally.',
          starter: '',
          tests: [
            { name: 'Opens with Estimada', uses: 'Estimada', flags: 'i' },
            { name: 'Thanks her', uses: 'gracias', flags: 'i' },
            { name: 'Names Saturday', uses: 's[aá]bado', flags: 'i' },
            { name: 'Gives the number 24 and the total 60', uses: '(24[\\s\\S]*60|60[\\s\\S]*24)' },
            { name: 'Closes with saludo', uses: 'saludo', flags: 'i' },
            { name: 'Stays in usted, not tú', lacks: '(^|\\s)t[uú]([\\s,.;!?]|$)|\\b(tienes|puedes|quieres|eres)\\b', flags: 'i' },
            { name: 'Between 35 and 110 words', words: [35, 110] },
          ],
          hints: [
            'Start: Estimada Laura: then Gracias por su mensaje.',
            'Then: Podemos preparar las 24 empanadas para el sábado a las 14 h. El precio total es de 60 dólares.',
            'Then the allergy: consultaré con la cocina y le confirmaré mañana. End: Un cordial saludo, and your name.',
          ],
          solution: 'Estimada Laura:\n\nGracias por su mensaje. Podemos preparar las 24 empanadas para el sábado a las 14 h. El precio total es de 60 dólares. Sobre la alergia, consultaré con la cocina y le confirmaré mañana si podemos evitar los frutos secos.\n\nUn cordial saludo,\nCarlos',
          review: 'The professor looks for: a polite formal frame, every request answered (possible, price, allergy), usted all the way, and no false promise about the allergy.',
          after: 'That is an email an employer would send. Polite, complete and honest.',
        },
      },
      { translate: { ask: 'Write in Spanish: Thank you for your message.', accept: ['Gracias por su mensaje.', 'gracias por su mensaje', 'muchas gracias por su mensaje', 'le agradezco su mensaje'], hint: 'gracias + por + su mensaje' } },
      { translate: { ask: 'Write in Spanish: I will check with the kitchen.', accept: ['Consultaré con la cocina.', 'consultaré con la cocina', 'voy a consultar con la cocina', 'hablaré con la cocina', 'preguntaré en la cocina', 'lo consultaré con la cocina'], hint: 'consultar + con + la cocina' } },
      {
        listen: {
          text: 'Quisiera cambiar mi pedido.',
          ask: 'A customer calls. What does she want?',
          replies: ['To cancel the café', 'To change her order', 'To pay the bill'],
          right: 1,
          why: 'Quisiera is a polite “I would like,” and cambiar mi pedido is change my order. Notice that the polite frame is the same as in her email.',
        },
      },
      {
        note: {
          prompt: 'Write three sentences you could reuse in replies to Spanish-speaking customers, in usted.',
          example: 'Gracias por su mensaje. · Le confirmo que… · Quedo a su disposición.',
        },
      },
      { pause: '¿Preguntas? Anything about the reply, the allergy or the formal frame? Ask me. Hold V to talk, or type it.' },
      { say: 'A good reply is complete, polite and honest. Employers notice all three.' },
    ],
    recap: [
      'Sort a message first: what is asked, when, how many. Then answer each request in order, thanks first, in usted.',
      'Gracias por su mensaje, Le confirmo que…, Quedo a la espera de su respuesta and Un cordial saludo make the frame.',
      'Never promise what you do not know, above all about allergies. Say you will check with the kitchen and confirm.',
      'A translation tool is a second opinion. Do not paste a customer’s private details into a public site, and ask when a word is unclear.',
    ],
    words: [
      { term: 'encargar', means: 'to order (made to order)', say: 'ehn-kahr-GAHR' },
      { term: 'el pedido', means: 'the order', say: 'ehl peh-DEE-doh' },
      { term: 'quisiera', means: 'I would like (polite)', say: 'kee-SYEH-rah' },
      { term: 'la empanada', means: 'the turnover pastry', say: 'lah ehm-pah-NAH-dah' },
      { term: 'alérgico', means: 'allergic', say: 'ah-LEHR-hee-koh' },
      { term: 'la cocina', means: 'the kitchen', say: 'lah koh-SEE-nah' },
      { term: 'consultar', means: 'to check with, to consult', say: 'kohn-sool-TAHR' },
      { term: 'confirmar', means: 'to confirm', say: 'kohn-feer-MAHR' },
      { term: 'el precio total', means: 'the total price', say: 'ehl PREH-syoh toh-TAHL' },
      { term: 'un cordial saludo', means: 'kind regards', say: 'oon kohr-DYAHL sah-LOO-doh' },
    ],
    homework: {
      deed: 'Build a ten-line Spanish reply bank for a customer job',
      how: '1. Open a spreadsheet or a sheet of paper with three columns: situation, Spanish, English. 2. Add ten rows a shop or café could use: thanks, confirming an order, saying you will check, apologizing for a delay, asking a question, closing. 3. Write every line in usted. 4. Check each word in a dictionary. 5. Read each line aloud once. Save the sheet.',
      link: 'https://www.wordreference.com',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'span301-10',
    title: 'On the job: forms, labels and instructions',
    minutes: 14,
    goals: [
      'Read a registration form and what each box asks for',
      'Read a safety label and pass on exactly what it says',
      'Know when a form or a label needs a qualified person',
    ],
    steps: [
      {
        say: 'Bienvenido otra vez al trabajo. Today you are at the front desk of a community center. Spanish-speaking visitors fill out forms, and you help.',
        board: {
          title: 'SPAN 301 · Lesson 10: Formularios y etiquetas',
          lines: [
            'The job: read forms and labels for others',
            'Pass on exactly what they say',
            'Dates and names do not match the U.S. way',
            'Know when to call a qualified person',
          ],
        },
      },
      { say: 'Real forms use usted commands and short nouns. It is the same Spanish you read on signs, only arranged in boxes with blanks.' },
      { say: 'A form is a list of boxes, and every box is a question. If you know the question words, you can guide anyone through it.' },
      {
        say: 'This is the top of a registration form. Notice nombre y apellidos. In Spain and much of Latin America a person has two surnames.',
        board: {
          title: 'Formulario de inscripción',
          lines: [
            'Nombre y apellidos: Luis Ortega Ruiz',
            'Fecha de nacimiento: 04/09/1990',
            'Domicilio: Calle Sol 12, Madrid',
            'Teléfono · Correo electrónico',
            'Firma: ____________  Fecha: ______',
          ],
        },
      },
      {
        say: 'Learn the words that repeat on forms. The commands are usted commands again: rellene, escriba, marque, firme.',
        board: {
          title: 'Palabras de formularios',
          lines: [
            'nombre = first name · apellidos = surnames',
            'domicilio = home address · firma = signature',
            'Rellene = fill in · Escriba = write',
            'Marque con una X = mark with an X',
            'en letras mayúsculas = in capital letters',
          ],
        },
      },
      { phrase: { text: 'Rellene este formulario, por favor.', say: 'rreh-YEH-neh EHS-teh fohr-moo-LAH-ryoh pohr fah-BOHR', means: 'Please fill in this form.' } },
      { phrase: { text: 'Escriba su nombre y apellidos.', say: 'ehs-KREE-bah soo NOHM-breh ee ah-peh-YEE-dohs', means: 'Write your first name and surnames.' } },
      {
        check: {
          ask: 'The form says “Nombre y apellidos: Luis Ortega Ruiz.” What are his surnames?',
          replies: ['Luis', 'Ortega Ruiz, both', 'Ruiz only'],
          right: 1,
          why: 'Apellidos is surnames, in the plural. In Spanish naming a person usually has two: the father’s first, then the mother’s. Luis is the first name.',
        },
      },
      { say: 'Ask a visitor to read a box aloud if you are unsure. People know their own papers, and asking is polite, not weak.' },
      { say: 'Teléfono and correo electrónico are the contact boxes. Never read out or share a visitor’s details with anyone who has no need of them.' },
      { say: 'Now the dates. The form wrote 04/09/1990, day first. Our U.S. system wants month first. This is the single most common form mistake.' },
      {
        solve: {
          title: 'Fix the date for our system',
          prompt: 'The form says “Fecha de nacimiento: 04/09/1990,” written day first. Our U.S. system wants month/day/year. Type it as month/day/year with two digits each.',
          answer: '09/04/1990',
          accept: ['9/4/1990'],
          hints: ['In the Spanish form the first number is the day: 04 is the 4th.', 'The month is 09. In our order the month goes first.'],
          solution: 'The Spanish form reads day/month/year: 4 September 1990. Our system reads month/day/year, so type 09/04/1990.',
          after: 'Right. If you left it as 04/09, our system would say April 9 and his date of birth would be wrong.',
        },
      },
      { speak: { text: 'Firme aquí, por favor.', say: 'FEER-meh ah-KEE pohr fah-BOHR', means: 'Sign here, please.' } },
      { speak: { text: 'Escriba en letras mayúsculas.', say: 'ehs-KREE-bah ehn LEH-trahs mah-YOOS-koo-lahs', means: 'Write in capital letters.' } },
      {
        check: {
          ask: 'The form says “Rellene en letras mayúsculas.” What should the visitor do?',
          replies: ['Fill it in with lowercase letters', 'Read it aloud', 'Fill it in with capital letters'],
          right: 2,
          why: 'Rellene is the usted command to fill in, and letras mayúsculas are capital letters. A machine may read the form, so follow it.',
        },
      },
      { speak: { text: 'Marque con una X.', say: 'MAHR-keh kohn OO-nah EH-keh', means: 'Mark it with an X.' } },
      { say: 'The same skill reads labels at work. A cleaning product has a label with a hazard word. Here is one. Read each line before the board is wiped.' },
      {
        say: 'This is a label on a cleaning product. Read it the way you read a menu: word by word, then the whole. Do not guess at safety.',
        board: {
          title: 'Etiqueta de un limpiador',
          lines: [
            'PELIGRO · Mantener fuera del alcance de los niños',
            'No mezclar con otros productos',
            'Usar en lugares ventilados',
            'En caso de contacto con los ojos, lavar con agua',
            'Hoja de datos de seguridad disponible',
          ],
        },
      },
      { phrase: { text: 'Mantener fuera del alcance de los niños.', say: 'mahn-teh-NEHR FWEH-rah dehl ahl-KAHN-seh deh lohs NEE-nyohs', means: 'Keep out of the reach of children.' } },
      { phrase: { text: 'Hoja de datos de seguridad.', say: 'OH-hah deh DAH-tohs deh seh-goo-ree-DAHD', means: 'Safety data sheet (also called ficha de datos de seguridad).' } },
      {
        say: 'Your job is to read it, not to add advice. U.S. safety rules expect workers to be trained in a language they understand.',
        board: {
          title: 'Reglas del trabajo',
          lines: [
            'Pass on exactly what the label says',
            'Do not add medical or safety advice of your own',
            'Medical or legal talk: a qualified interpreter',
            'Keep the visitor’s details private',
            'When in doubt, ask your supervisor',
          ],
        },
      },
      {
        check: {
          ask: 'A coworker reads “No mezclar con otros productos” on a label and asks: can I mix it with bleach? What do you say?',
          replies: ['No: the label says do not mix it with other products', 'Yes, if the room is ventilated', 'Yes, it is safe with water'],
          right: 0,
          why: 'No mezclar con otros productos means do not mix with other products. Mixing cleaners can make dangerous gases, so follow the label.',
        },
      },
      {
        lab: {
          title: 'A form and a label at the desk',
          at: 0,
          intro: 'Come to the demonstration table. I set out a form from a visitor and a label from the supply room. Read them for a coworker.',
          steps: [
            { do: 'Read the form', see: 'FORMULARIO. Nombre y apellidos. Fecha de nacimiento (día/mes/año). Domicilio. Teléfono. Marque con una X: ☐ Acepto recibir mensajes. Firma.' },
            {
              do: 'Find the address',
              ask: 'Which box asks for the home address?',
              replies: ['Domicilio', 'Firma', 'Teléfono'],
              right: 0,
              why: 'Domicilio is the place where a person lives, the home address. Firma is the signature and teléfono is the phone number.',
            },
            {
              do: 'Read the empty box',
              ask: 'Mr. Ortega leaves the “Acepto recibir mensajes” box empty. What does that mean?',
              replies: ['He agrees to get messages', 'He has not agreed to get messages', 'He did not read the form'],
              right: 1,
              why: 'The box says Acepto, I accept. He marked no X, so he has not accepted. Do not sign him up, and do not guess.',
            },
            { do: 'Read the label', see: 'LIMPIADOR MULTIUSOS. PELIGRO. Mantener fuera del alcance de los niños. Usar en lugares ventilados. No mezclar con otros productos.' },
            {
              do: 'Pass it on',
              ask: 'A coworker asks where to store the cleaner. What does the label support?',
              replies: ['Out of children’s reach', 'On the kitchen counter', 'Next to the sink'],
              right: 0,
              why: 'Mantener fuera del alcance de los niños is keep out of the reach of children. That is the one instruction about storage on the label.',
            },
          ],
          record: 'Write a three-line handoff to your supervisor: what the form said, one thing you fixed, and what the label asks.',
          after: 'That is the work. You read the paper, you passed it on exactly, and you did not guess.',
        },
      },
      { translate: { ask: 'Write in Spanish: Sign here, please.', accept: ['Firme aquí, por favor.', 'firme aquí por favor', 'por favor, firme aquí', 'firme aquí'], hint: 'firmar: yo firmo → firme' } },
      { translate: { ask: 'Write in Spanish: Write your name in capital letters. (usted)', accept: ['Escriba su nombre en letras mayúsculas.', 'escriba su nombre con letras mayúsculas', 'escriba su nombre en mayúsculas', 'escriba su nombre con mayúsculas'], hint: 'escribir → escriba' } },
      {
        listen: {
          text: 'Rellene todos los campos.',
          ask: 'What does the form ask the visitor to do?',
          replies: ['Fill in every field', 'Sign at the bottom', 'Bring a pen'],
          right: 0,
          why: 'Rellene is the usted command to fill in. Todos los campos is all the fields, the boxes of the form.',
        },
      },
      {
        note: {
          prompt: 'Write the three form words you would need most at a front desk and what each asks.',
          example: 'domicilio = home address · firma = signature · nombre y apellidos = first name and surnames.',
        },
      },
      { pause: '¿Preguntas? Anything about forms, dates or labels? Ask me. Hold V to talk, or type it.' },
      { say: 'Forms and labels are written to be followed exactly. Read exactly, pass it on exactly, and ask when you are unsure.' },
    ],
    recap: [
      'Learn the form words: nombre y apellidos, domicilio, firma, rellene, escriba, marque con una X, en letras mayúsculas.',
      'Spanish dates are day first, so 04/09/1990 is 4 September. Convert to the order the system needs before you type it.',
      'A label’s words are a command. Mantener fuera del alcance de los niños and No mezclar con otros productos are said exactly as written.',
      'Pass on only what the paper says. For medical or legal matters, a qualified interpreter or professional is needed.',
    ],
    words: [
      { term: 'el formulario', means: 'the form', say: 'ehl fohr-moo-LAH-ryoh' },
      { term: 'los apellidos', means: 'the surnames', say: 'lohs ah-peh-YEE-dohs' },
      { term: 'el domicilio', means: 'the home address', say: 'ehl doh-mee-SEE-lyoh' },
      { term: 'la firma', means: 'the signature', say: 'lah FEER-mah' },
      { term: 'rellene', means: 'fill in (polite command)', say: 'rreh-YEH-neh' },
      { term: 'marque', means: 'mark (polite command)', say: 'MAHR-keh' },
      { term: 'mayúsculas', means: 'capital letters', say: 'mah-YOOS-koo-lahs' },
      { term: 'el peligro', means: 'the danger', say: 'ehl peh-LEE-groh' },
      { term: 'mezclar', means: 'to mix', say: 'mehs-KLAHR' },
      { term: 'los niños', means: 'the children', say: 'lohs NEE-nyohs' },
    ],
    homework: {
      deed: 'Read a Spanish form and a label, then write a three-line handoff',
      how: '1. Find a blank Spanish-language form online (a library card, a school or a clinic form) or a Spanish label on a product you own. 2. Without a dictionary, write what each box or line asks. 3. Check each with a dictionary. 4. Convert one date from day first to month first. 5. Write a three-line handoff to a made-up supervisor. Use a made-up person, never real personal data, and do not submit the form.',
      link: 'https://dle.rae.es',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'span301-11',
    title: 'On the job: a news brief for your manager',
    minutes: 14,
    goals: [
      'Separate fact, claim, opinion and advertising in Spanish news',
      'Keep a source log of what you read',
      'Write a short English brief that says who said what',
    ],
    steps: [
      {
        say: 'Bienvenido a la redacción. Your manager asks: “What is the Spanish press saying about the bus strike in Valencia?” You have an hour.',
        board: {
          title: 'SPAN 301 · Lesson 11: El resumen de prensa',
          lines: [
            'The job: read, sort, report back',
            'Fact, claim, opinion, advertising',
            'Keep a log: date, source, line',
            'A brief says who said what',
          ],
        },
      },
      { say: 'Start by finding the date and the paper’s name. A story with no date is not yet a source you can use.' },
      { say: 'Media monitoring is a real job. Companies read the press of the places where they work, and somebody writes a short brief for them.' },
      {
        say: 'Here is the story you found. Read it twice. Mark every según and every claim, because they are your sources.',
        board: {
          title: 'Huelga de autobuses en Valencia',
          lines: [
            'Los conductores de autobús harán huelga el jueves.',
            'Según el sindicato, el 80 % del personal parará.',
            'Según la empresa, funcionará un servicio mínimo del 50 %.',
            'El sindicato pide mejores horarios y más personal.',
            'La empresa dice que las negociaciones siguen abiertas.',
          ],
        },
      },
      { phrase: { text: 'Los conductores harán huelga el jueves.', say: 'lohs kohn-dook-TOH-rehs ah-RAHN WEHL-gah ehl HWEH-behs', means: 'The drivers will strike on Thursday.' } },
      { phrase: { text: 'Según el sindicato, el ochenta por ciento parará.', say: 'seh-GOON ehl seen-dee-KAH-toh ehl oh-CHEHN-tah pohr SYEHN-toh pah-rah-RAH', means: 'According to the union, eighty percent will stop.' } },
      {
        check: {
          ask: 'The union says 80 % will strike. The company says 50 % of service will run. How do you read the two numbers?',
          replies: ['Both are facts', 'Each is a claim by its own side', 'The company’s is the true one'],
          right: 1,
          why: 'Según tells you who says it. Each side has a reason to give its own number, so report both as claims, and do not pick one as fact.',
        },
      },
      {
        say: 'A newsroom sorts what it prints. You should too. Look at the section label, the byline and the small words like publicidad.',
        board: {
          title: 'Hecho, cita, opinión, publicidad',
          lines: [
            'Hecho: something checked (the strike is Thursday)',
            'Cita: what someone said, with según or « »',
            'Opinión / Editorial: the writer’s view',
            'Publicidad / patrocinado = advertising',
            'Report each one as what it is',
          ],
        },
      },
      { speak: { text: 'Es una opinión, no un hecho.', say: 'ehs OO-nah oh-pee-NYOHN noh oon EH-choh', means: 'It is an opinion, not a fact.' } },
      {
        check: {
          ask: 'A page is headed “Opinión” and signed by a columnist. How do you use it in your brief?',
          replies: ['As a news report of facts', 'As proof the strike will fail', 'As the writer’s view, and say so'],
          right: 2,
          why: 'Opinión means a view piece. It can be useful, but it belongs in a brief as one person’s opinion, not as a fact.',
        },
      },
      { say: 'Look at the verbs. Harán, parará and funcionará are the future, from SPAN 202. In news they say what is planned, not what has happened.' },
      { say: 'Next, keep a log as you read. A source log is a spreadsheet with a row for each item. It lets you answer “where did you get that?”' },
      {
        say: 'Here are the columns of a source log. Keep it simple, and fill it as you read, not later when you have forgotten.',
        board: {
          title: 'Tu registro de fuentes',
          lines: [
            'Date | Source | Headline',
            'One line in English',
            'Claim by (según…)',
            'How sure: fact / claim / opinion',
            'Link or page',
          ],
        },
      },
      { speak: { text: 'La noticia es del martes.', say: 'lah noh-TEE-syah ehs dehl MAHR-tehs', means: 'The news is from Tuesday.' } },
      { phrase: { text: 'La empresa ofrece un servicio mínimo.', say: 'lah ehm-PREH-sah oh-FREH-seh oon sehr-BEE-syoh MEE-nee-moh', means: 'The company offers a minimum service.' } },
      { phrase: { text: 'Las negociaciones siguen abiertas.', say: 'lahs neh-goh-syah-SYOH-nehs SEE-gehn ah-BYEHR-tahs', means: 'The negotiations remain open.' } },
      {
        check: {
          ask: 'The paper is dated Tuesday and says “harán huelga el jueves.” Which Thursday is that?',
          replies: ['The coming Thursday, two days later', 'Last Thursday', 'Every Thursday'],
          right: 0,
          why: 'Harán is the future, so it is a coming day. A news story points to the next Thursday after its own date. Always check the date of the paper.',
        },
      },
      { say: 'Put the date and the section on each row. “Opinión, 12 March” and “Noticias, 12 March” are two different kinds of source.' },
      { say: 'Do not copy long pieces of the story. Say it in your own words and quote only a short line, with « » and the source.' },
      { speak: { text: 'Según la empresa, funcionará la mitad.', say: 'seh-GOON lah ehm-PREH-sah foon-syoh-nah-RAH lah mee-TAHD', means: 'According to the company, half will run.' } },
      { say: 'The brief itself is short: the bottom line first, then what is known, then who claims what, then what to watch. Three or four sentences.' },
      {
        lab: {
          title: 'Sort three clippings at the newsstand',
          at: 1,
          intro: 'Come to the newsstand. Don Anselmo laid out three clippings about the strike. Sort them before you write anything.',
          steps: [
            { do: 'Read the clippings', see: 'A: «Huelga de autobuses el jueves», sección Noticias. B: «Opinión: La huelga es injusta», por Pedro Gil. C: «Viaja en tren este jueves», contenido patrocinado.' },
            {
              do: 'Find the advertising',
              ask: 'Which clipping is advertising?',
              replies: ['A', 'B', 'C'],
              right: 2,
              why: 'Contenido patrocinado is sponsored content, which is advertising. It sells something and is not a report of the strike.',
            },
            {
              do: 'Find the opinion',
              ask: 'Which clipping is one person’s view?',
              replies: ['A', 'B', 'C'],
              right: 1,
              why: 'It is headed Opinión and has the author’s name. It is what Pedro Gil thinks, so a brief names it as his opinion.',
            },
            {
              do: 'Choose the base for facts',
              ask: 'Which clipping do you use for the facts of the strike?',
              replies: ['A, the news report', 'B, the opinion piece', 'C, the ad'],
              right: 0,
              why: 'The news report is where the facts and the claims with their sources are. The opinion and the ad are not sources for facts.',
            },
            { do: 'Log it', see: 'You fill a row: Tue · the paper’s name · Huelga de autobuses · Drivers strike Thursday · Claim by: union 80 %, company 50 % · How sure: claims. Don Anselmo nods at the tidy page.' },
          ],
          record: 'Write the log row for clipping B, including how sure you are of it.',
          after: 'That is how a monitoring job begins: sort first, then write.',
        },
      },
      {
        code: {
          title: 'Write the brief',
          kind: 'write',
          prompt: 'Write the brief for your manager, in English, from the Valencia story: the strike day, what the union says, what the company says and what you will watch. Three to five sentences.',
          starter: '',
          tests: [
            { name: 'Three to six sentences', sentences: [3, 6] },
            { name: 'Between 35 and 100 words', words: [35, 100] },
            { name: 'Names the union', uses: 'union', flags: 'i' },
            { name: 'Names the company', uses: 'company', flags: 'i' },
            { name: 'Says who said it', uses: '(according to|says|said)', flags: 'i' },
            { name: 'Gives the day', uses: 'Thursday', flags: 'i' },
            { name: 'Keeps your own opinion out', lacks: '\\bI think\\b|\\bin my opinion\\b|\\bI believe\\b', flags: 'i' },
          ],
          hints: [
            'Start with the bottom line: Bus drivers in Valencia plan to strike on Thursday.',
            'Then give each side its number with according to or says. Finish with what you will watch.',
          ],
          solution: 'Bus drivers in Valencia plan to strike on Thursday. According to the union, 80 percent of staff will stop work, while the company says it will run a minimum service of 50 percent. The union wants better schedules and more staff, and the company says talks are still open. Our Thursday deliveries there may be delayed, so I will check again tomorrow.',
          review: 'The professor looks for: the bottom line first, each side’s number tied to its source, no opinion of your own, and one thing to watch.',
          after: 'Clear, sourced and short. A manager can act on that.',
        },
      },
      { translate: { ask: 'Write in Spanish: According to the union.', accept: ['Según el sindicato.', 'según el sindicato', 'según el sindicato,', 'de acuerdo con el sindicato'], hint: 'según + el sindicato' } },
      { translate: { ask: 'Write in Spanish: It is an opinion, not a fact.', accept: ['Es una opinión, no un hecho.', 'es una opinión y no un hecho', 'es una opinión, no un dato', 'es una opinión no un hecho', 'es opinión, no un hecho'], hint: 'una opinión, no un hecho' } },
      {
        listen: {
          text: 'La huelga empieza el jueves.',
          ask: 'You hear the radio. When does the strike start?',
          replies: ['Thursday', 'Tuesday', 'This weekend'],
          right: 0,
          why: 'Empieza is it starts, and el jueves is Thursday. Always write the day in your log, because dates travel badly by memory.',
        },
      },
      {
        note: {
          prompt: 'List three places you would look for news about one topic in Spanish, and what each is good for.',
          example: 'A newspaper’s site: facts. A union’s page: its claim. A columnist: an opinion.',
        },
      },
      { pause: '¿Preguntas? Anything about sources, opinion pieces or the brief? Ask me. Hold V to talk, or type it.' },
      { say: 'The best brief does not say what you think. It says who said what, and how sure the reader can be.' },
    ],
    recap: [
      'Sort what you read: fact, claim (según…), opinion (Opinión, Editorial) and advertising (publicidad, patrocinado).',
      'Keep a source log: date, source, headline, one line, claim by, how sure. A log lets you answer where you got something.',
      'Check the date of the paper. A future verb in a news story points to the next day it names.',
      'A brief puts the bottom line first, gives each side its own claim, leaves out your opinion and ends with what to watch.',
    ],
    words: [
      { term: 'la huelga', means: 'the strike', say: 'lah WEHL-gah' },
      { term: 'el sindicato', means: 'the union', say: 'ehl seen-dee-KAH-toh' },
      { term: 'la empresa', means: 'the company', say: 'lah ehm-PREH-sah' },
      { term: 'el conductor', means: 'the driver', say: 'ehl kohn-dook-TOHR' },
      { term: 'el servicio mínimo', means: 'the minimum service', say: 'ehl sehr-BEE-syoh MEE-nee-moh' },
      { term: 'la negociación', means: 'the negotiation', say: 'lah neh-goh-syah-SYOHN' },
      { term: 'la opinión', means: 'the opinion', say: 'lah oh-pee-NYOHN' },
      { term: 'el hecho', means: 'the fact', say: 'ehl EH-choh' },
      { term: 'la publicidad', means: 'the advertising', say: 'lah poo-blee-see-DAHD' },
      { term: 'patrocinado', means: 'sponsored', say: 'pah-troh-see-NAH-doh' },
    ],
    homework: {
      deed: 'Make a three-item source log and write a brief in English',
      how: '1. Pick one news topic that interests you and find three Spanish items about it: a news report, an opinion piece and one more. 2. Fill a log row for each: date, source, headline, one line, claim by, how sure. 3. Mark each as fact, claim, opinion or advertising. 4. Write a three-sentence brief that gives the bottom line and says who said what. Save the log and the brief.',
      link: 'https://news.google.com',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'span301-12',
    title: 'On the job: where your reading stops',
    minutes: 14,
    goals: [
      'Sort what you read into clear, probable and not sure',
      'Read a short contract clause and its key words',
      'Hand off honestly, and know when a professional is needed',
    ],
    steps: [
      {
        say: 'Bienvenido a la última lección del trabajo. A coworker hands you a Spanish lease and asks: “What does this say?” Today you learn to answer honestly.',
        board: {
          title: 'SPAN 301 · Lesson 12: Hasta dónde llegas',
          lines: [
            'Reading well includes knowing your limits',
            'Sort: clear, probable, not sure',
            'Never sign off on legal or medical text',
            'Hand it to the right person',
          ],
        },
      },
      { say: 'Reading for yourself and reading for someone who will act on it are two different jobs. The second needs more care.' },
      { say: 'Professional translators have a code: be accurate, keep things private, and stay inside what you can do well. You can follow the same code.' },
      {
        say: 'Here is a clause from the lease. It is formal Spanish: long words, fixed phrases. Read it for the gist first.',
        board: {
          title: 'Una cláusula del contrato',
          lines: [
            'El arrendatario deberá abonar la renta',
            'dentro de los cinco primeros días de cada mes.',
            'La falta de pago podrá dar lugar a la rescisión',
            'del contrato.',
          ],
        },
      },
      { phrase: { text: 'El arrendatario debe pagar la renta.', say: 'ehl ah-rrehn-dah-TAH-ryoh DEH-beh pah-GAHR lah RREHN-tah', means: 'The tenant must pay the rent.' } },
      {
        say: 'Legal words are mostly Latin cousins. Some you can guess, and some you cannot. Look up the ones that matter, in a real dictionary.',
        board: {
          title: 'Palabras de contrato',
          lines: [
            'arrendatario = tenant · arrendador = landlord',
            'abonar = to pay (in a contract)',
            'la renta = the rent',
            'la rescisión = ending of the contract',
            'la cláusula = the clause',
          ],
        },
      },
      { say: 'False friends: demanda is usually a lawsuit or claim. Abonar can also mean to fertilize. And abonar can also mean to fertilize, but not in a lease.' },
      {
        check: {
          ask: 'In the clause, “deberá abonar la renta” means what?',
          replies: ['Must fertilize the rent', 'Must pay the rent', 'May subscribe to the rent'],
          right: 1,
          why: 'Abonar has several meanings, and in a contract it is to pay. Deberá is the future of deber: must. So the tenant must pay the rent.',
        },
      },
      { phrase: { text: 'Esto es una cláusula del contrato.', say: 'EHS-toh ehs OO-nah KLOW-soo-lah dehl kohn-TRAH-toh', means: 'This is a clause of the contract.' } },
      { speak: { text: 'No estoy seguro de esta palabra.', say: 'noh ehs-TOY seh-GOO-roh deh EHS-tah pah-LAH-brah', means: 'I am not sure of this word.' } },
      { phrase: { text: 'Necesita un traductor profesional.', say: 'neh-seh-SEE-tah oon trah-dook-TOHR proh-feh-syoh-NAHL', means: 'You need a professional translator.' } },
      { say: 'When you are not sure, say so out loud and early. “No estoy seguro” is one of the most useful sentences a reader can learn.' },
      {
        say: 'Here is the habit that protects you: three buckets. Everything you read goes into one. Be strict, and say which bucket in your note.',
        board: {
          title: 'Tres cubos',
          lines: [
            'Claro: I am sure what it says',
            'Probable: I think so, but a word could change it',
            'No lo sé: I am not sure, so do not rely on me',
            'Legal, medical, immigration: ask a professional',
            'Say it plainly in your handoff',
          ],
        },
      },
      { phrase: { text: 'Lo entiendo en general.', say: 'loh ehn-TYEHN-doh ehn heh-neh-RAHL', means: 'I understand it in general.' } },
      {
        check: {
          ask: 'The clause says late payment “podrá dar lugar a la rescisión del contrato.” Which sentence is honest and useful?',
          replies: ['“They will evict you tomorrow.”', '“It is only a warning, ignore it.”', '“Late rent could lead to the contract being ended, but a lawyer should explain how.”'],
          right: 2,
          why: 'Podrá is “may” or “could,” not “will.” You can say what the words say, and you should leave the legal consequences to a lawyer or housing counselor.',
        },
      },
      { speak: { text: 'No puedo darle consejo legal.', say: 'noh PWEH-doh DAHR-leh kohn-SEH-hoh leh-GAHL', means: 'I cannot give you legal advice.' } },
      { speak: { text: 'Le recomiendo hablar con un abogado.', say: 'leh rreh-koh-MYEHN-doh ah-BLAHR kohn oon ah-boh-GAH-doh', means: 'I recommend talking to a lawyer.' } },
      { say: 'Health is the same. If a neighbor asks you to translate a doctor’s instructions, the safest move is a qualified medical interpreter or the pharmacist.' },
      {
        check: {
          ask: 'A neighbor asks you to translate a doctor’s instructions about her medicine. What is the best move?',
          replies: ['Help find a qualified medical interpreter, or ask the pharmacist', 'Translate it from what you can guess', 'Tell her to follow the label and not worry'],
          right: 0,
          why: 'Medicine instructions need exact words. A qualified interpreter or the pharmacist can give them. A guess could hurt her.',
        },
      },
      { say: 'Say it kindly. A good handoff is helpful: here is what I read, here is where I stop, and here is the person who can finish it.' },
      { say: 'Official offices, such as U.S. immigration offices, often require a full translation signed by a competent translator. Ask the office what it needs.' },
      {
        lab: {
          title: 'Read the clause in three buckets',
          at: 0,
          intro: 'Come to the demonstration table. The lease clause is laid out with a pencil. Sort each part into a bucket.',
          steps: [
            { do: 'Read the clause', see: 'El arrendatario deberá abonar la renta dentro de los cinco primeros días de cada mes. La falta de pago podrá dar lugar a la rescisión del contrato.' },
            {
              do: 'Find who pays',
              ask: 'Who has to pay the rent?',
              replies: ['The landlord', 'The tenant', 'A neighbor'],
              right: 1,
              why: 'Arrendatario is the tenant, the person who rents. Abonar la renta is to pay the rent. So the tenant pays.',
            },
            {
              do: 'Find the deadline',
              ask: 'By when must the rent be paid?',
              replies: ['By the 15th', 'Within the first five days of each month', 'Within five days of a bill'],
              right: 1,
              why: 'Dentro de los cinco primeros días de cada mes means within the first five days of every month. It is a monthly deadline.',
            },
            {
              do: 'Mark the doubtful part',
              ask: 'Which part belongs in “No lo sé,” where you need a professional’s help?',
              replies: ['What the late-payment clause really leads to under the law', 'That the clause is about rent', 'That a month has days'],
              right: 0,
              why: 'The words podrá dar lugar a la rescisión say it could lead to the contract ending. What the law then allows is a legal question, so hand it off.',
            },
            { do: 'Write the handoff', see: 'You note: Clear — tenant pays within the first five days. Probable — late payment could end the contract. Not sure — legal steps. Ask a lawyer or housing counselor.' },
          ],
          record: 'Write which of the three buckets each sentence of the clause belongs in.',
          after: 'That is an honest reading. You did the part you can do, and you named the part you cannot.',
        },
      },
      {
        code: {
          title: 'Write the handoff note',
          kind: 'write',
          prompt: 'In English, write a note to your coworker about the lease clause: what you are sure of, what you are not sure of, and who should check it before anyone signs or answers. Three to six sentences.',
          starter: '',
          tests: [
            { name: 'Three to eight sentences', sentences: [3, 8] },
            { name: 'Between 40 and 110 words', words: [40, 110] },
            { name: 'Says what you are sure of', uses: '(sure that|clear|certain that|understand)', flags: 'i' },
            { name: 'Says what you are not sure of', uses: '(not sure|unsure|unclear|not certain)', flags: 'i' },
            { name: 'Names the rent', uses: 'rent', flags: 'i' },
            { name: 'Names who should check', uses: '(lawyer|attorney|professional|translator|housing counselor)', flags: 'i' },
          ],
          hints: [
            'Say what the clause clearly says: who pays and by when.',
            'Name the part you are not sure of, and say who should check it before anyone signs.',
          ],
          solution: 'I read the lease clause for the gist. I am sure that the tenant must pay the rent within the first five days of each month. I am fairly sure that late payment could lead to the contract being ended, but I am not sure what the legal steps are. This is a legal question, so please ask a lawyer or a housing counselor before you sign or answer.',
          review: 'The professor looks for: honest buckets (sure, probable, not sure), the key facts in plain words, and a named professional for the legal part.',
          after: 'That note is honest and useful. It will protect your coworker and you.',
        },
      },
      { translate: { ask: 'Write in Spanish: I am not sure about this word.', accept: ['No estoy seguro de esta palabra.', 'no estoy segura de esta palabra', 'no estoy seguro de esa palabra', 'no estoy seguro de esta palabra', 'no estoy segura de esa palabra'], hint: 'no estoy seguro de + this word' } },
      { translate: { ask: 'Write in Spanish: I recommend talking to a lawyer. (usted)', accept: ['Le recomiendo hablar con un abogado.', 'le recomiendo que hable con un abogado', 'le recomiendo consultar a un abogado', 'recomiendo hablar con un abogado', 'le recomiendo consultar con un abogado'], hint: 'le recomiendo + hablar con un abogado' } },
      {
        listen: {
          text: 'La falta de pago puede terminar el contrato.',
          ask: 'What does the clerk tell you?',
          replies: ['Late payment could end the contract', 'Payment is not needed', 'The contract is free'],
          right: 0,
          why: 'La falta de pago is lack of payment, so not paying. Puede terminar is can end. Note the word can: a possibility, not a certainty.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why do you sort what you read into clear, probable and not sure before you pass it on?',
          look: ['honest', 'sure', 'professional', 'mistake', 'rely'],
          model: 'Because a wrong reading can hurt someone who relies on it. Telling what is clear, what is probable and what I am not sure of lets the other person know how much to trust me, and when to ask a lawyer or another professional.',
        },
      },
      { pause: '¿Preguntas? Anything about limits, contracts or handing off? Ask me. Hold V to talk, or type it.' },
      { say: 'Knowing where your reading stops is part of reading well. A good colleague says: here is what I know, and here is who knows the rest.' },
    ],
    recap: [
      'Sort what you read into three buckets: claro, probable and no lo sé. Say which bucket in your note.',
      'Contract words repeat: arrendatario, abonar, la renta, la rescisión, la cláusula. Look up the ones that matter, and beware false friends like demanda.',
      'Legal, medical and immigration texts need a professional: a lawyer, a qualified interpreter or a certified translation.',
      'A good handoff says what you are sure of, what you are not and who should check it. Never promise what a clause leads to.',
    ],
    words: [
      { term: 'el arrendatario', means: 'the tenant', say: 'ehl ah-rrehn-dah-TAH-ryoh' },
      { term: 'el arrendador', means: 'the landlord', say: 'ehl ah-rrehn-dah-DOHR' },
      { term: 'abonar', means: 'to pay', say: 'ah-boh-NAHR' },
      { term: 'la renta', means: 'the rent', say: 'lah RREHN-tah' },
      { term: 'la rescisión', means: 'the ending of a contract', say: 'lah rrehs-see-SYOHN' },
      { term: 'la cláusula', means: 'the clause', say: 'lah KLOW-soo-lah' },
      { term: 'el abogado', means: 'the lawyer', say: 'ehl ah-boh-GAH-doh' },
      { term: 'el traductor', means: 'the translator', say: 'ehl trah-dook-TOHR' },
      { term: 'la demanda', means: 'the lawsuit, the claim', say: 'lah deh-MAHN-dah' },
      { term: 'en general', means: 'in general', say: 'ehn heh-neh-RAHL' },
    ],
    homework: {
      deed: 'Sort one real Spanish paragraph into clear, probable and not sure',
      how: '1. Find a public Spanish paragraph with formal wording: the terms of a website or app in Spanish, or a sample lease. 2. Copy one paragraph of five to eight sentences. 3. Put each sentence in a bucket: claro, probable or no lo sé. 4. Look up two words in a dictionary. 5. Write a short note, in English, saying who you would ask about the unclear part. Save it. Do not give anyone legal advice.',
      link: 'https://dle.rae.es',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'span301-13',
    title: 'Project: plan your Spanish reading pack',
    minutes: 14,
    goals: [
      'Choose four real Spanish texts that suit your level and your interests',
      'Set up a log and a schedule you can really keep',
      'Say what “done” will look like before you start',
    ],
    steps: [
      {
        say: '¡Bienvenido al proyecto! For four lessons you will build one thing and keep it: your Spanish Reading Pack. Today we plan it.',
        board: {
          title: 'SPAN 301 · Lesson 13: Tu paquete de lectura',
          lines: [
            'The project: four real Spanish texts, read and logged',
            'Lesson 13: plan · 14: read · 15: check · 16: show',
            'Each lesson’s homework is that step, in real life',
            'You keep it: for a résumé, a portfolio or yourself',
          ],
        },
      },
      { say: 'A good project is small enough to finish. Four short texts is plenty. Finished and honest beats long and abandoned every time.' },
      {
        say: 'Here is the shape of the pack. One text of each kind you learned to read. Pick every one from a topic you already like.',
        board: {
          title: 'Los cuatro textos',
          lines: [
            '1. A notice, sign, label or menu',
            '2. A short news story',
            '3. An ad, a message or a formal email',
            '4. A story page or a short article',
            'All about one interest: soccer, food, music…',
          ],
        },
      },
      { say: 'You do not need a grand topic. A restaurant’s menu, a band’s page or a game’s patch notes all count, if they are real and in Spanish.' },
      { phrase: { text: 'Voy a leer cuatro textos.', say: 'boy ah leh-EHR KWAH-troh TEHKS-tohs', means: 'I am going to read four texts.' } },
      {
        say: 'Choose texts you can win. Aim for about a hundred and fifty words, and for texts where you already know most of the words, around nine in ten.',
        board: {
          title: 'Elegir un texto',
          lines: [
            'Short: 100 to 200 words',
            'You know about 9 of every 10 words',
            'A topic you like, so you keep going',
            'A public page you can link to',
            'Never a private message or a stranger’s photo',
          ],
        },
      },
      {
        check: {
          ask: 'Which text is the best first choice for the pack?',
          replies: ['A legal contract with long words', 'A 3,000-word novel chapter', 'A 150-word notice about your hobby, mostly words you know'],
          right: 2,
          why: 'A short text on a topic you like, with mostly known words, is one you can finish and learn from. Too hard a text just stops you.',
        },
      },
      { say: 'Notice that you choose the topic. A project about something you care about gets finished. One picked to look good usually does not.' },
      { phrase: { text: 'Mi proyecto es un paquete de lectura.', say: 'mee proh-YEHK-toh ehs oon pah-KEH-teh deh lehk-TOO-rah', means: 'My project is a reading pack.' } },
      { speak: { text: 'Elijo textos cortos.', say: 'eh-LEE-hoh TEHKS-tohs KOHR-tohs', means: 'I choose short texts.' } },
      { phrase: { text: 'Quiero leer noticias sobre fútbol.', say: 'KYEH-roh leh-EHR noh-TEE-syahs SOH-breh FOOT-bohl', means: 'I want to read news about soccer.' } },
      { say: 'Now the log. Every text gets one row. The log is also your proof, and it is the part a future employer or teacher can see.' },
      {
        say: 'Keep it simple. A few columns, and a row takes about three minutes. Use a spreadsheet or a page of paper.',
        board: {
          title: 'El registro',
          lines: [
            'Text # and kind · Link and date read',
            'One line in English: what it says',
            'Up to five words learned, and how you guessed each',
            'One thing you got wrong or were unsure of',
            'How long it took',
          ],
        },
      },
      {
        check: {
          ask: 'Why does each row ask for one line in English about the text?',
          replies: ['If you cannot say it in one line, you have not understood it yet', 'It saves paper', 'It practices English grammar'],
          right: 0,
          why: 'Saying the text in one line is a test of understanding. If you cannot, you only passed your eyes over it. The log makes you find out.',
        },
      },
      { say: 'Write the date you will read each text next to its name. A date on the page is a promise to yourself, and it is easy to check.' },
      { phrase: { text: 'Termino el proyecto este mes.', say: 'tehr-MEE-noh ehl proh-YEHK-toh EHS-teh mehs', means: 'I finish the project this month.' } },
      { say: 'Next, the clock. Plan the time before you read, so the project never depends on a good mood. Twenty minutes at a time is enough.' },
      {
        solve: {
          title: 'The time budget',
          prompt: 'Lesson 14’s homework fits in 45 minutes. Reading and logging one text takes about 10 minutes, and setting up the log takes 5. How many minutes do four texts take, with the setup?',
          answer: 45,
          unit: 'minutes',
          hints: ['Four texts at 10 minutes each.', 'Then add the 5 minutes to set up.'],
          solution: '4 × 10 = 40 minutes of reading and logging, plus 5 minutes of setup = 45 minutes, exactly one sitting.',
          after: 'Forty-five. It fits, with no spare time, so protect the hour.',
        },
      },
      {
        say: 'Now “done.” Before you begin, write what finished looks like: four rows in the log, a word list, a short note and a one-page summary.',
        board: {
          title: 'Cuatro sesiones',
          lines: [
            'Lesson 13: plan, choose texts, set up the log',
            'Lesson 14: read the four texts, fill the log',
            'Lesson 15: test yourself, fix what is wrong',
            'Lesson 16: one page to show, and what is next',
            'Done = four rows, ten words, one page',
          ],
        },
      },
      {
        check: {
          ask: 'Which source is best to use for one of your four texts?',
          replies: ['A private chat from a friend, copied in', 'A public page, linked, with at most a line or two quoted', 'A whole book chapter copied in full'],
          right: 1,
          why: 'Use a public page, keep the link, and quote only a line or two. Private messages belong to the people who wrote them, and copying whole works is not fair to the author.',
        },
      },
      { speak: { text: 'Leo veinte minutos al día.', say: 'LEH-oh BEHN-teh mee-NOO-tohs ahl DEE-ah', means: 'I read twenty minutes a day.' } },
      { speak: { text: 'Empiezo hoy.', say: 'ehm-PYEH-soh OY', means: 'I start today.' } },
      {
        code: {
          title: 'Write your plan',
          kind: 'write',
          prompt: 'In English, write your plan in four to eight sentences: your topic, the four texts you will read, how long each will be, and when you will finish.',
          starter: '',
          tests: [
            { name: 'Four to eight sentences', sentences: [4, 8] },
            { name: 'Between 40 and 120 words', words: [40, 120] },
            { name: 'Names the four texts', uses: '(four|4)', flags: 'i' },
            { name: 'Includes a notice, sign, label or menu', uses: '(sign|label|menu|notice)', flags: 'i' },
            { name: 'Includes a news story', uses: 'news', flags: 'i' },
            { name: 'Includes a story page', uses: 'story', flags: 'i' },
            { name: 'Says when you will finish', uses: '(finish|done|by the end|by )', flags: 'i' },
          ],
          hints: [
            'First say your topic: my pack is about soccer, food, music or something you love.',
            'Then name the four texts, one per kind, and how long each is.',
            'End with when you will finish, and how you will keep the log.',
          ],
          solution: 'My Spanish reading pack is about soccer. I will read four texts: a sign from a stadium, a news report on a match, a message from a team’s page, and a one-page story. Each text will be about 150 to 200 words. I will read for twenty minutes at a time and finish by the end of the month. I will log each one in a sheet with one English line for it.',
          review: 'The professor looks for: a topic you like, four texts of the right kinds, a size you can finish, and a date to be done.',
          after: 'That is a real plan. It is small, it is yours, and it can be finished.',
        },
      },
      { translate: { ask: 'Write in Spanish: I am going to read four texts.', accept: ['Voy a leer cuatro textos.', 'voy a leer cuatro textos', 'voy a leer 4 textos', 'leeré cuatro textos', 'voy a leer cuatro lecturas'], hint: 'voy a + leer' } },
      { translate: { ask: 'Write in Spanish: I read twenty minutes a day.', accept: ['Leo veinte minutos al día.', 'leo veinte minutos cada día', 'leo 20 minutos al día', 'leo veinte minutos diarios', 'leo veinte minutos por día'], hint: 'leer → leo' } },
      {
        listen: {
          text: 'Voy a leer un texto cada semana.',
          ask: 'How often does he plan to read a text?',
          replies: ['Every week', 'Every day', 'Once a year'],
          right: 0,
          why: 'Cada semana is every week, and cada día is every day. One text a week is a good small pace for a project.',
        },
      },
      {
        note: {
          prompt: 'Write your finish line in one sentence: what you will have, and by what date.',
          example: 'Four logged texts, ten words and a one-page summary, by the 30th.',
        },
      },
      { pause: '¿Preguntas? Anything about choosing texts, the log or the plan? Ask me. Hold V to talk, or type it.' },
      { say: 'A plan you can finish is half of the project. Next lesson, you read.' },
    ],
    recap: [
      'The project is the Spanish Reading Pack: four short real texts, one of each kind, on a topic you like, with a log. Small and finished beats big.',
      'Choose texts of 100 to 200 words where you know about nine words in ten, from public pages you can link to. Never copy private messages.',
      'The log has one row a text: the link and date, one line in English, up to five words and how you guessed them, and one thing you got wrong.',
      'Plan the time and write what done looks like before you start: four rows, ten words and one page.',
    ],
    words: [
      { term: 'el proyecto', means: 'the project', say: 'ehl proh-YEHK-toh' },
      { term: 'el texto', means: 'the text', say: 'ehl TEHKS-toh' },
      { term: 'elegir', means: 'to choose', say: 'eh-leh-HEER' },
      { term: 'el registro', means: 'the log, the record', say: 'ehl rreh-HEES-troh' },
      { term: 'la meta', means: 'the goal', say: 'lah MEH-tah' },
      { term: 'terminar', means: 'to finish', say: 'tehr-mee-NAHR' },
      { term: 'cada semana', means: 'every week', say: 'KAH-dah seh-MAH-nah' },
      { term: 'el nivel', means: 'the level', say: 'ehl nee-BEHL' },
      { term: 'la fuente', means: 'the source', say: 'lah FWEHN-teh' },
      { term: 'corto', means: 'short', say: 'KOHR-toh' },
    ],
    homework: {
      deed: 'Plan your Spanish Reading Pack: pick four texts and set up the log',
      how: '1. Pick one interest. 2. Find four public Spanish texts of 100 to 200 words, one of each kind: a notice or label, a news story, an ad or message, a story page. 3. Open a spreadsheet or paper log with the log’s columns and paste in only the four links. 4. Write the four dates you will read them. 5. Write your finish line in one sentence. Save the page.',
      link: 'https://www.rtve.es/noticias/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'span301-14',
    title: 'Project: read your four texts and log them',
    minutes: 14,
    goals: [
      'Read a text in three passes: gist, detail, check',
      'Fill a log row with a summary, words and one error',
      'Avoid the habits that make reading slow and tiring',
    ],
    steps: [
      {
        say: 'Hoy leemos. Your plan is made. Now you do the project: read four texts, one at a time, and log each.',
        board: {
          title: 'SPAN 301 · Lesson 14: Leer y anotar',
          lines: [
            'Three passes: gist, detail, check',
            'Guess first, dictionary last',
            'Fill the row while it is fresh',
            'Ten minutes a text is enough',
          ],
        },
      },
      { say: 'Most people read a foreign text badly. They stop at every unknown word. The three-pass method fixes that, and it is what real readers do.' },
      {
        say: 'Pass one is the gist. Read straight through, no stopping, even when you are lost. Three to five minutes. Ask only who, where and what.',
        board: {
          title: 'Tres pasadas',
          lines: [
            '1. Gist: read to the end without stopping',
            '2. Detail: underline unknown words, guess with a clue',
            '3. Check: look up only the five that block you',
            'Then fill the log row',
            'Never translate word by word',
          ],
        },
      },
      { phrase: { text: 'Primero leo todo el texto.', say: 'pree-MEH-roh LEH-oh TOH-doh ehl TEHKS-toh', means: 'First I read the whole text.' } },
      { say: 'Do the first pass with a timer running. If a word stops you, the timer keeps going. It trains you to move on when something is strange.' },
      { speak: { text: 'Leo sin parar.', say: 'LEH-oh seen pah-RAHR', means: 'I read without stopping.' } },
      {
        check: {
          ask: 'What do you do in pass one?',
          replies: ['Stop at every unknown word and look it up', 'Read straight to the end without stopping, for the gist', 'Translate each sentence aloud'],
          right: 1,
          why: 'Pass one is for the shape of the text. Stopping breaks the meaning that would help you guess. You read it all, then you go back.',
        },
      },
      { say: 'Pass two is the detail. Go back and underline the words that blocked you. Beside each, write a guess and the clue that gave it.' },
      { phrase: { text: 'Subrayo las palabras nuevas.', say: 'soo-BRAH-yoh lahs pah-LAH-brahs NWEH-bahs', means: 'I underline the new words.' } },
      { say: 'Your guess needs a clue: the scene, a word part or a cognate. A guess with no clue is only a gamble. Write the clue next to the word.' },
      { phrase: { text: 'Adivino por el contexto.', say: 'ah-dee-BEE-noh pohr ehl kohn-TEHKS-toh', means: 'I guess from the context.' } },
      { phrase: { text: 'Busco solo cinco palabras.', say: 'BOOS-koh SOH-loh SEEN-koh pah-LAH-brahs', means: 'I look up only five words.' } },
      { say: 'Pass three is the check. Open a dictionary only for the five words that still block the meaning. Five is the limit, and it keeps you reading.' },
      {
        check: {
          ask: 'You looked up 25 words in a 150-word text. What does this tell you?',
          replies: ['The text may be too hard, or you are looking up too much', 'That is ideal', 'You should have looked up more'],
          right: 0,
          why: 'A text where you need 25 words in 150 is too hard for now, or you checked words you could have guessed. Pick an easier text, and guess before you look up.',
        },
      },
      {
        say: 'Now one row of the log. Look at what it holds. It is short, specific and honest, and it includes one thing you got wrong.',
        board: {
          title: 'Una fila del registro',
          lines: [
            'Text 1 · notice · link · read March 12 · 8 minutes',
            'Says: the shop is closed for repairs and reopens Jan 5',
            'Words: reformas = repairs (guessed from reform)',
            'Wrong: I thought de nuevo meant new',
            'It means again',
          ],
        },
      },
      { say: 'Write the one-line summary first, from memory, and only then look back at the text. If you cannot, do pass one again.' },
      { say: 'Log the time too. Ten minutes is the target. If a text takes twenty, note it and choose a shorter next one.' },
      { speak: { text: 'Anoto lo que no entiendo.', say: 'ah-NOH-toh loh keh noh ehn-TYEHN-doh', means: 'I note what I do not understand.' } },
      { speak: { text: 'Escribo un resumen corto.', say: 'ehs-KREE-boh oon rreh-SOO-mehn KOHR-toh', means: 'I write a short summary.' } },
      {
        say: 'Three habits slow people down. Word-by-word translating. Looking up everything. And skipping the log. Each one makes reading feel hard.',
        board: {
          title: 'Errores comunes',
          lines: [
            'Word-by-word translating loses the meaning',
            'Looking up everything kills the pace',
            'Skipping the log: you forget what you learned',
            'Reading when tired: ten minutes, no more',
            'Copying whole texts instead of summarizing',
          ],
        },
      },
      {
        check: {
          ask: 'What goes in your log from a text found online?',
          replies: ['The whole text, copied in', 'Only the headline', 'The link, the date, your own summary and at most one short quote'],
          right: 2,
          why: 'Your log holds your own work: a link to the source, the date, your one-line summary and at most a short quote. It is honest, small and fair to the author.',
        },
      },
      {
        lab: {
          title: 'Three passes on a notice',
          at: 1,
          intro: 'Come to the newsstand. A shop sent Don Anselmo a notice. Read it in three passes the way you will read your own texts.',
          steps: [
            { do: 'Pass one: read it straight', see: 'CERRADO POR REFORMAS. Abrimos de nuevo el 5 de enero. Disculpen las molestias. Gracias por su comprensión.' },
            {
              do: 'Get the gist',
              ask: 'What is the main point of the notice?',
              replies: ['The shop is open longer', 'The shop is closed for repairs and reopens January 5', 'The shop is for sale'],
              right: 1,
              why: 'Cerrado is closed, abrimos is we open, and the 5 de enero is the date. The shop is closed and reopens on January 5.',
            },
            {
              do: 'Pass two: guess',
              ask: 'You underline “reformas.” Which guess has a clue?',
              replies: ['Reforms, in the sense of repairs, because the shop is closed', 'A kind of sale, because it is a notice', 'Holidays, because of January'],
              right: 0,
              why: 'Reformas looks like reforms, and a closed shop points to repairs. The guess has a clue from the word and from the scene.',
            },
            {
              do: 'Pass three: choose what to look up',
              ask: 'You have time to check one thing. Which?',
              replies: ['de nuevo', 'enero', 'gracias'],
              right: 0,
              why: 'Enero is January and gracias is thanks, both known. De nuevo looks like “new,” but it is a fixed phrase meaning again, so it is the one to check.',
            },
            { do: 'Fill the row', see: 'You write: Says: the shop is closed for repairs and reopens Jan 5. Words: reformas = repairs. Wrong: de nuevo, I guessed new, it means again. Don Anselmo stamps your page.' },
          ],
          record: 'Write the log row for this notice, with one thing you got wrong or were unsure of.',
          after: 'You read, guessed with clues, looked up only one word and wrote one honest row. That is the method.',
        },
      },
      {
        code: {
          title: 'Write one log entry',
          kind: 'write',
          prompt: 'Write a log entry in English for the notice “Cerrado por reformas. Abrimos de nuevo el 5 de enero. Disculpen las molestias.” Use four labels: Source, Summary, Words and Wrong.',
          starter: '',
          tests: [
            { name: 'Has a Source line', uses: 'Source', flags: 'i' },
            { name: 'Has a Summary line', uses: 'Summary', flags: 'i' },
            { name: 'Has a Words line', uses: 'Words?', flags: 'i' },
            { name: 'Has a Wrong or unsure line', uses: '(Wrong|Unsure)', flags: 'i' },
            { name: 'Mentions repairs or renovations', uses: '(repair|renovation|reform)', flags: 'i' },
            { name: 'Between 20 and 90 words', words: [20, 90] },
          ],
          hints: [
            'Source: say where the notice was (a shop door, a web page) and when you read it.',
            'Summary: one English sentence. Words: one or two words with how you guessed. Wrong: one thing you misread.',
          ],
          solution: 'Source: shop door notice, found online, read March 12.\nSummary: The shop is closed for repairs and reopens on January 5, and it apologizes.\nWords: reformas = repairs (guessed from reform).\nWrong: I thought de nuevo meant new, but it means again.',
          review: 'The professor looks for: all four labels, a one-line summary in your own words, a word with its clue, and one honest error.',
          after: 'Good. A row like that, four times, is your project.',
        },
      },
      { translate: { ask: 'Write in Spanish: I read without stopping.', accept: ['Leo sin parar.', 'leo sin parar', 'leo sin detenerme', 'leo sin pararme', 'leo de un tirón'], hint: 'leer → leo + sin parar' } },
      { translate: { ask: 'Write in Spanish: I guess from the context.', accept: ['Adivino por el contexto.', 'adivino por el contexto', 'adivino según el contexto', 'deduzco por el contexto', 'lo adivino por el contexto'], hint: 'adivinar + por el contexto' } },
      {
        listen: {
          text: 'Cerrado por reformas.',
          ask: 'You hear this over a speaker at a store. What does it say?',
          replies: ['Open all day', 'Closed for repairs', 'Closed for lunch'],
          right: 1,
          why: 'Cerrado is closed, and por reformas is for repairs or renovations. The passes are the same by ear.',
        },
      },
      {
        note: {
          prompt: 'Write your own rule for pass three in one line: how many words you may look up, and which ones.',
          example: 'Five words at most: only those that block the main point.',
        },
      },
      { pause: '¿Preguntas? Anything about the three passes, the log or the time? Ask me. Hold V to talk, or type it.' },
      { say: 'Read, guess, check, log. Four times. That is the project.' },
    ],
    recap: [
      'Read in three passes: gist without stopping, detail with a guess and a clue, check with at most five words in a dictionary.',
      'Fill a log row at once: link and date, a one-line summary, up to five words and how you guessed them, and one thing you got wrong.',
      'Avoid word-by-word translating, looking up everything, skipping the log and copying whole texts.',
      'Ten minutes a text is enough. A log row from a public text holds your own words, a link, and at most a short quote.',
    ],
    words: [
      { term: 'leer', means: 'to read', say: 'leh-EHR' },
      { term: 'la pasada', means: 'the pass, the run-through', say: 'lah pah-SAH-dah' },
      { term: 'subrayar', means: 'to underline', say: 'soo-brah-YAHR' },
      { term: 'adivinar', means: 'to guess', say: 'ah-dee-bee-NAHR' },
      { term: 'el contexto', means: 'the context', say: 'ehl kohn-TEHKS-toh' },
      { term: 'el resumen', means: 'the summary', say: 'ehl rreh-SOO-mehn' },
      { term: 'anotar', means: 'to note down', say: 'ah-noh-TAHR' },
      { term: 'sin parar', means: 'without stopping', say: 'seen pah-RAHR' },
      { term: 'la reforma', means: 'the repair, the renovation', say: 'lah rreh-FOHR-mah' },
      { term: 'la comprensión', means: 'the understanding', say: 'lah kohm-prehn-SYOHN' },
    ],
    homework: {
      deed: 'Read your four texts in three passes and fill the four log rows',
      how: '1. Set a timer for ten minutes a text. 2. For each, read straight through once, then underline and guess, then look up at most five words. 3. Fill the log row at once: link and date, one English line, up to five words with how you guessed them, and one thing you got wrong. 4. Write down how long each took. Save the log.',
      link: 'https://www.wordreference.com',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'span301-15',
    title: 'Project: check and improve your reading',
    minutes: 14,
    goals: [
      'Test yourself with a cover test, a re-read and a tool check',
      'Turn wrong guesses into a short list of traps',
      'Say what to change before you show the work',
    ],
    steps: [
      {
        say: 'Revisamos. You have four rows in your log. Now we find out what you really learned, and what only looked learned.',
        board: {
          title: 'SPAN 301 · Lesson 15: Revisar y mejorar',
          lines: [
            'Three tests: cover, re-read, tool',
            'A wrong guess is useful information',
            'Keep a traps list',
            'Improve before you show',
          ],
        },
      },
      { say: 'Real workers check their work before they hand it in. Doctors, pilots and editors all do. You are going to do the same with your reading.' },
      {
        say: 'Test one is the cover test. Cover the English column of your word list. Say each meaning from the Spanish. Score yourself honestly.',
        board: {
          title: 'Tres pruebas',
          lines: [
            '1. Cover test: cover the English, say the meaning',
            '2. Re-read: read your first text again, timed',
            '3. Tool check: compare with a translator afterward',
            'Mark every difference in your log',
            'A tool checks you. It does not read for you',
          ],
        },
      },
      { say: 'Be fair to yourself. A mistake on a first pass does not mean you read badly. It shows where your next rule belongs.' },
      { phrase: { text: 'Comprobé mis respuestas.', say: 'kohm-proh-BEH mees rrehs-PWEHS-tahs', means: 'I checked my answers.' } },
      { speak: { text: 'Releo el texto.', say: 'rreh-LEH-oh ehl TEHKS-toh', means: 'I reread the text.' } },
      {
        solve: {
          title: 'Score the cover test',
          prompt: 'You guessed 15 words while reading, and the dictionary check shows 12 were right. What percent of your guesses were right?',
          answer: 80,
          unit: 'percent',
          hints: ['Divide the right guesses by all the guesses.', '12 ÷ 15.'],
          solution: '12 ÷ 15 = 0.8, which is 80 percent. The 3 wrong guesses are the ones to study.',
          after: 'Eighty percent is a good reader. The three wrong ones are where you learn the most.',
        },
      },
      {
        check: {
          ask: 'You got 12 of 15 guesses right. What is the best conclusion?',
          replies: ['You are reading well, so study the three wrong ones for a pattern', 'You are failing', 'Stop guessing and look up everything'],
          right: 0,
          why: 'Twelve of fifteen is strong. The three misses are the useful part: if they share a cause, you have found a rule to fix.',
        },
      },
      { say: 'You will test yourself again about a week later. Memory fades fastest just after learning, and meeting a word a second time makes it last far longer.' },
      { say: 'Test two is the re-read. Read your first text again, and time it. It should be easier now. Note what you understand that you missed before.' },
      {
        solve: {
          title: 'How much faster?',
          prompt: 'The first reading of your text took 10 minutes. The re-read took 6 minutes. By what percent was the re-read faster?',
          answer: 40,
          unit: 'percent',
          hints: ['How many minutes did you save?', 'Divide the minutes saved by the original 10.'],
          solution: '10 − 6 = 4 minutes saved. 4 ÷ 10 = 0.4, which is 40 percent faster.',
          after: 'Forty percent faster. That is real progress you can measure, so write it down.',
        },
      },
      {
        say: 'Here is what to do with each mistake. Name it, find the pattern, write one rule and keep it short. Five rules at most is a list you will use.',
        board: {
          title: 'Cómo mejorar',
          lines: [
            'Name the mistake and the missed clue',
            'Find the pattern: false friend, number, date',
            'Write one rule for each pattern',
            'Keep five rules at most',
            'Re-read one text in a week',
          ],
        },
      },
      { say: 'A friend or tutor can be a fourth test. Read one public text together and compare your one-line summaries. Never share private messages.' },
      { say: 'Keep every test honest. Write the score in the log, even when it is low. A low score today is a clear target for next week.' },
      { say: 'Test three is the tool check. After you finish your own reading, put the text in a translator and compare. Never before. Mark every difference.' },
      {
        say: 'Now a table of traps. When your guess was wrong, write the word, your guess, the truth and the clue you missed.',
        board: {
          title: 'Mi tabla de errores',
          lines: [
            'banco: I said bank · bench · scene: she sat down',
            'actual: I said actual · current · false friend',
            'embarazada: I said embarrassed · pregnant',
            'Look for a pattern: false friends? numbers? dates?',
            'One rule for each pattern',
          ],
        },
      },
      {
        check: {
          ask: 'After the tool check, your guess “banco = bank” differs from “bench.” What do you do?',
          replies: ['Decide the tool is wrong', 'Put it in the traps table with the clue you missed', 'Delete the word from your log'],
          right: 1,
          why: 'A difference is information. Log the word, the true meaning and the clue that would have told you, here the scene of someone sitting down.',
        },
      },
      { phrase: { text: 'Aprendí algo nuevo.', say: 'ah-prehn-DEE AHL-goh NWEH-boh', means: 'I learned something new.' } },
      { phrase: { text: 'Me equivoqué en esta palabra.', say: 'meh eh-kee-boh-KEH ehn EHS-tah pah-LAH-brah', means: 'I made a mistake with this word.' } },
      { phrase: { text: 'Esa palabra es un falso amigo.', say: 'EH-sah pah-LAH-brah ehs oon FAHL-soh ah-MEE-goh', means: 'That word is a false friend.' } },
      { speak: { text: 'Mejoro poco a poco.', say: 'meh-HOH-roh POH-koh ah POH-koh', means: 'I improve little by little.' } },
      { speak: { text: 'Tengo una lista de errores.', say: 'TEHN-goh OO-nah LEES-tah deh eh-RROH-rehs', means: 'I have a list of mistakes.' } },
      {
        check: {
          ask: 'Why test yourself again about a week later?',
          replies: ['To use up the project', 'To learn new grammar', 'To see what really stuck, since new words fade quickly'],
          right: 2,
          why: 'New words fade fast unless you meet them again. A test a week later shows what is truly yours and what needs another look.',
        },
      },
      {
        lab: {
          title: 'The cover test with Rosalía',
          at: 2,
          intro: 'Come to the tertulia table. Rosalía keeps a table of guesses from a reader. She covers the right column. Can you do the cover test?',
          steps: [
            { do: 'Read the table', see: 'banco: bank (wrong) · actual: actual (wrong) · embarazada: embarrassed (wrong) · paraguas: umbrella (right) · batería: battery (right).' },
            {
              do: 'Cover and say',
              ask: 'Rosalía covers the right column. What does “actual” really mean?',
              replies: ['Actual', 'Current', 'Active'],
              right: 1,
              why: 'Actual means current, as in the news of the moment. It is a classic false friend of English actual.',
            },
            {
              do: 'Say the next',
              ask: 'What does “embarazada” really mean?',
              replies: ['Embarrassed', 'Pregnant', 'Surprised'],
              right: 1,
              why: 'Embarazada means pregnant. It is one of the most famous false friends, so put it on your traps list.',
            },
            {
              do: 'Find the pattern',
              ask: 'What do two of the wrong guesses, actual and embarazada, have in common?',
              replies: ['They are both false friends', 'They are both numbers', 'They are both verbs'],
              right: 0,
              why: 'Both look like English words and mean something different. When a word looks too much like English, check it against the scene.',
            },
            { do: 'Write the rule', see: 'You write: Rule: when a word looks like English, check the scene before I trust it. Rosalía adds it to the wall of false friends and wishes you luck.' },
          ],
          record: 'Write your own traps list: the words you got wrong and one rule that would have prevented them.',
          after: 'A rule from your own mistakes is worth more than any list from a book.',
        },
      },
      {
        code: {
          title: 'Write your improvement note',
          kind: 'write',
          prompt: 'In English, write a short note about your reading: two guesses that were wrong, the clue you missed, and the rule you will use next time.',
          starter: '',
          tests: [
            { name: 'Between 30 and 90 words', words: [30, 90] },
            { name: 'Names a wrong guess or mistake', uses: '(wrong|mistake|misread)', flags: 'i' },
            { name: 'Names the clue', uses: '(clue|because|since)', flags: 'i' },
            { name: 'Gives a rule for next time', uses: '(rule|next time|will)', flags: 'i' },
          ],
          hints: [
            'Say which two guesses were wrong and what they really meant.',
            'Say which clue you missed, then end with the rule you will use.',
          ],
          solution: 'Two of my guesses were wrong: I read actual as actual, but it means current, and I read banco as bank when the story needed a bench. The clue I missed was the scene: she sat down, so it had to be a bench. My new rule is to check every word that looks like English against the story before I trust it, and to add it to my traps list.',
          review: 'The professor looks for: specific wrong guesses, the clue that would have helped, and a rule that follows from them.',
          after: 'That is how reading improves: one honest mistake, one rule.',
        },
      },
      { translate: { ask: 'Write in Spanish: I made a mistake.', accept: ['Me equivoqué.', 'me equivoqué', 'cometí un error', 'me he equivocado', 'tuve un error', 'me equivoqué.'], hint: 'equivocarse' } },
      { translate: { ask: 'Write in Spanish: I am getting better little by little.', accept: ['Mejoro poco a poco.', 'mejoro poco a poco', 'voy mejorando poco a poco', 'estoy mejorando poco a poco'], hint: 'mejorar + poco a poco' } },
      {
        listen: {
          text: 'Me equivoqué con esta palabra.',
          ask: 'What does the reader say?',
          replies: ['She made a mistake with this word', 'She likes this word', 'She cannot read'],
          right: 0,
          why: 'Me equivoqué is I made a mistake, from equivocarse. Saying it out loud is the first step to fixing it.',
        },
      },
      {
        note: {
          prompt: 'Write the one rule you will keep after this project, in your own words.',
          example: 'Check every word that looks like English against the scene before I trust it.',
        },
      },
      { pause: '¿Preguntas? Anything about the three tests, your traps or the rule? Ask me. Hold V to talk, or type it.' },
      { say: 'You fixed your mistakes before anyone else saw them. That is what makes a project trustworthy.' },
    ],
    recap: [
      'Test yourself three ways: cover the English and say the meanings, re-read a text and time it, then compare with a translator afterward.',
      'Score honestly: 12 of 15 is 80 percent. The wrong guesses are where the learning is, so write each in a traps table.',
      'Look for a pattern in the traps, such as false friends, numbers or dates, and write one rule for each.',
      'Meet new words again about a week later. What still sticks is yours.',
    ],
    words: [
      { term: 'comprobar', means: 'to check', say: 'kohm-proh-BAHR' },
      { term: 'releer', means: 'to reread', say: 'rreh-leh-EHR' },
      { term: 'equivocarse', means: 'to make a mistake', say: 'eh-kee-boh-KAHR-seh' },
      { term: 'el error', means: 'the mistake', say: 'ehl eh-RROHR' },
      { term: 'mejorar', means: 'to improve', say: 'meh-hoh-RAHR' },
      { term: 'poco a poco', means: 'little by little', say: 'POH-koh ah POH-koh' },
      { term: 'el falso amigo', means: 'the false friend', say: 'ehl FAHL-soh ah-MEE-goh' },
      { term: 'la regla', means: 'the rule', say: 'lah RREH-glah' },
      { term: 'la prueba', means: 'the test', say: 'lah PRWEH-bah' },
      { term: 'la lista', means: 'the list', say: 'lah LEES-tah' },
    ],
    homework: {
      deed: 'Test your pack: cover test, re-read, tool check, then your traps list',
      how: '1. Make a list of your 15 or so guessed words with their meanings. Cover the meanings and say each; score your percent. 2. Re-read your first text and time it; write the percent faster. 3. Put each text into a translator only now, and mark every difference in your log. 4. Write a traps table: word, your guess, the truth and the clue. 5. Write one rule. Save the page.',
      link: 'https://www.wordreference.com',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'span301-16',
    title: 'Project: finish it, show it and what is next',
    minutes: 14,
    goals: [
      'Put your pack on one page you can show',
      'Name it honestly on a résumé and in an interview',
      'Choose what to read next',
    ],
    steps: [
      {
        say: '¡Ya casi terminas! You planned, read and checked. Now you finish it, and you learn to show it without overclaiming.',
        board: {
          title: 'SPAN 301 · Lesson 16: Mostrar tu trabajo',
          lines: [
            'One page that shows the whole pack',
            'A résumé line that is true',
            'A sentence for an interview',
            'What to read next',
          ],
        },
      },
      { say: 'Work that no one can see does not help you. A single clear page is worth more than a folder of notes. So we make the page.' },
      {
        say: 'Here is the page. It is short on purpose. Someone should understand it in one minute, so keep it clean and in your own words.',
        board: {
          title: 'Tu hoja final',
          lines: [
            'Title: My Spanish Reading Pack, and the topic',
            'The four texts: kind, link, one line each',
            'Your ten best words, and your traps list',
            'Three sentences: what I learned',
            'Date, and your name',
          ],
        },
      },
      { phrase: { text: 'Leí cuatro textos reales.', say: 'leh-EE KWAH-troh TEHKS-tohs rreh-AH-lehs', means: 'I read four real texts.' } },
      { phrase: { text: 'Aquí está mi trabajo.', say: 'ah-KEE ehs-TAH mee trah-BAH-hoh', means: 'Here is my work.' } },
      {
        check: {
          ask: 'Which belongs on a public page you share?',
          replies: ['A friend’s private message you translated', 'A company’s internal memo you saw at work', 'Your own summaries and links to public texts'],
          right: 2,
          why: 'Share only what is yours to share: your own words and links to public pages. Private messages and work documents belong to other people.',
        },
      },
      { say: 'Ask one real person to read your page before you share it: a friend, a teacher, a tutor. Ask one question: what was unclear?' },
      { say: 'Now the résumé. Employers read fast and they mistrust big claims. Say what you can really do, in the level you really have.' },
      {
        say: 'Many courses use the levels A1 to C2. A careful learner who reads with a dictionary says intermediate, and shows the work.',
        board: {
          title: 'En un currículum',
          lines: [
            'Languages: Spanish, reading, (your honest level)',
            'Project: read and summarized four real Spanish texts',
            'Skills: notices, news, messages, a short story',
            'Never “fluent” unless you are',
            'Link to your page, if you have one',
          ],
        },
      },
      {
        check: {
          ask: 'Which résumé line is best for someone who reads menus, news and emails with a dictionary?',
          replies: ['Fluent in Spanish', 'Spanish: reading, intermediate; completed a four-text reading project', 'Native Spanish speaker'],
          right: 1,
          why: 'It is true, specific and shows work. Fluent or native would be an overclaim, and an interviewer who tests it will notice at once.',
        },
      },
      { say: 'Overclaiming is the quickest way to lose trust. A modest, true line with a page behind it is stronger than a big claim with nothing.' },
      { speak: { text: 'Mi nivel es intermedio.', say: 'mee nee-BEHL ehs een-tehr-MEH-dyoh', means: 'My level is intermediate.' } },
      { speak: { text: 'Puedo leer menús y correos.', say: 'PWEH-doh leh-EHR meh-NOOS ee koh-RREH-ohs', means: 'I can read menus and emails.' } },
      {
        say: 'In an interview, show, do not tell. If they ask about your Spanish, say one clear sentence and then open your page.',
        board: {
          title: 'En una entrevista',
          lines: [
            '“I can read news, emails and menus in Spanish.”',
            'Puedo leer noticias, correos y menús en español.',
            '“Here is a project I did: four real texts.”',
            'Name one mistake and what you learned from it',
            'Say what you will do next',
          ],
        },
      },
      { phrase: { text: 'Puedo leer noticias en español.', say: 'PWEH-doh leh-EHR noh-TEE-syahs ehn ehs-pah-NYOHL', means: 'I can read news in Spanish.' } },
      {
        check: {
          ask: 'An interviewer says, “Show me your Spanish.” What is the best move?',
          replies: ['Open your one-page pack and walk through one entry', 'Say you are too busy', 'Read the whole log aloud'],
          right: 0,
          why: 'One clear page and one entry, told in a minute, shows real work. Reading everything aloud loses the listener.',
        },
      },
      { say: 'Save the page as a PDF and keep the log. Put a date in the file name, such as reading-pack-march, so you can keep the old version too.' },
      { phrase: { text: 'Sigo aprendiendo.', say: 'SEE-goh ah-prehn-DYEHN-doh', means: 'I keep learning.' } },
      { say: 'Last, what is next. Reading is a habit, not a project. Ten minutes a day of real Spanish will do more than any single course.' },
      {
        say: 'Good next steps are below. Real exams, such as the Instituto Cervantes’s DELE, exist if you need a certificate. Check what is offered now.',
        board: {
          title: 'Y ahora, ¿qué?',
          lines: [
            'Ten minutes a day of news in Spanish',
            'Short stories: the Biblioteca Virtual Miguel de Cervantes',
            'A graded reader at your level',
            'SPAN 302: conversation and culture, next door',
            'The DELE exams, if you need a certificate',
          ],
        },
      },
      {
        code: {
          title: 'Write your résumé lines',
          kind: 'write',
          prompt: 'Write two résumé lines in English about your Spanish reading and your pack, then one sentence in Spanish for an interview. Be honest: do not say fluent or native.',
          starter: '',
          tests: [
            { name: 'Mentions Spanish', uses: 'Spanish', flags: 'i' },
            { name: 'Says reading', uses: '(read|reading)', flags: 'i' },
            { name: 'Mentions four texts', uses: '(four|4)', flags: 'i' },
            { name: 'Does not claim to be fluent or native', lacks: '(fluent|native)', flags: 'i' },
            { name: 'Has a Spanish sentence', uses: '(puedo leer|leo|sé leer)', flags: 'i' },
            { name: 'Between 25 and 90 words', words: [25, 90] },
          ],
          hints: [
            'Line one: Spanish: reading, intermediate, then what you can read.',
            'Line two: the project, with four texts. Then a sentence in Spanish, such as Puedo leer…',
          ],
          solution: 'Spanish: reading, intermediate (can read signs, news, messages and short stories with a dictionary).\nProject: Spanish Reading Pack, four real texts read and summarized with a log of words and mistakes.\nPuedo leer noticias, correos y menús en español.',
          review: 'The professor looks for: an honest level, a specific project with a number, and a correct sentence in Spanish.',
          after: 'Honest, specific and real. An employer will trust that.',
        },
      },
      { speak: { text: 'Muchas gracias por su tiempo.', say: 'MOO-chahs GRAH-syahs pohr soo TYEHM-poh', means: 'Thank you very much for your time.' } },
      { translate: { ask: 'Write in Spanish: I can read the news in Spanish.', accept: ['Puedo leer las noticias en español.', 'puedo leer noticias en español', 'sé leer las noticias en español', 'puedo leer las noticias en español', 'puedo leer la prensa en español'], hint: 'puedo + leer' } },
      { translate: { ask: 'Write in Spanish: I keep learning.', accept: ['Sigo aprendiendo.', 'sigo aprendiendo', 'continúo aprendiendo', 'continuo aprendiendo', 'sigo aprendiendo.'], hint: 'seguir + aprendiendo' } },
      {
        listen: {
          text: 'Muéstreme su trabajo, por favor.',
          ask: 'What does the interviewer ask?',
          replies: ['To see your work', 'To leave the room', 'To sign a form'],
          right: 0,
          why: 'Muéstreme is the usted command of mostrar with me attached: show me. You already know this shape from Lesson 8.',
        },
      },
      {
        note: {
          prompt: 'Write your own next step: what you will read, how often, and for how long.',
          example: 'Ten minutes of a Spanish news site each morning, for the next month.',
        },
      },
      { pause: '¿Preguntas? Anything about your page, your résumé line or what to read next? Ask me. Hold V to talk, or type it.' },
      { say: 'You can now read real Spanish and show it honestly. Next door, in SPAN 302, you start speaking it with the culture around it. ¡Felicidades!' },
    ],
    recap: [
      'Finish on one clean page: the four texts with a line each, your ten best words, your traps list and three sentences about what you learned.',
      'Name it honestly: Spanish, reading, intermediate, with a project and a number. Never claim fluent or native unless it is true.',
      'In an interview, say one clear sentence and then show the page. Name one mistake and what it taught you.',
      'Reading is a habit: ten minutes a day, short stories, a graded reader, SPAN 302. Official exams like the DELE exist if you need a certificate.',
    ],
    words: [
      { term: 'terminar', means: 'to finish', say: 'tehr-mee-NAHR' },
      { term: 'mostrar', means: 'to show', say: 'mohs-TRAHR' },
      { term: 'el currículum', means: 'the résumé', say: 'ehl koo-RREE-koo-loom' },
      { term: 'la entrevista', means: 'the interview', say: 'lah ehn-treh-BEES-tah' },
      { term: 'el nivel', means: 'the level', say: 'ehl nee-BEHL' },
      { term: 'intermedio', means: 'intermediate', say: 'een-tehr-MEH-dyoh' },
      { term: 'el trabajo', means: 'the work, the job', say: 'ehl trah-BAH-hoh' },
      { term: 'seguir', means: 'to continue, to keep going', say: 'seh-GEER' },
      { term: 'aprender', means: 'to learn', say: 'ah-prehn-DEHR' },
      { term: 'la lectura', means: 'the reading', say: 'lah lehk-TOO-rah' },
    ],
    homework: {
      deed: 'Finish your Reading Pack on one page and write your résumé line',
      how: '1. On one page (a document or paper), write the title, the four texts with one line each and links, your ten best words and your traps list. 2. Add three sentences about what you learned. 3. Write one honest résumé line and one sentence in Spanish for an interview. 4. Show the page to one real person if you can, and ask what was clear. 5. Choose your next step and write it down. Save the page as a PDF or a printout.',
      link: 'https://www.cervantes.es',
    },
  },
];

export const EXAM = [
  {
    ask: 'Which is the polite usted command from the verb esperar, to wait, as you would see on a sign?',
    replies: ['Espera', 'Espere', 'Esperas', 'Esperó'],
    right: 1,
    why: 'An usted command takes the yo form (espero), drops the -o and flips the vowel: espere. Espera is the tú command.',
  },
  {
    ask: 'A shop window offers eggs for sale. Which sign is correct?',
    replies: ['Se vende huevos', 'Se vendes huevos', 'Se vendo huevos', 'Se venden huevos'],
    right: 3,
    why: 'Se works like “are sold,” so the verb agrees with the thing sold. Huevos is plural, so se venden.',
  },
  {
    ask: 'In “—Vamos —dijo Luis—. Es tarde.” who says “Es tarde”?',
    replies: ['Luis', 'The narrator', 'Someone not named', 'Nobody'],
    right: 0,
    why: 'The dash after dijo Luis returns to the speaker’s own words. Luis says both Vamos and Es tarde.',
  },
  {
    ask: 'On a menu you read “pescado a la plancha.” What is that?',
    replies: ['Fish baked in the oven', 'Fish soup', 'Fish grilled on a flat plate', 'Fish with garlic'],
    right: 2,
    why: 'A la plancha means grilled on a hot flat plate. Al horno is baked, and al ajillo is with garlic.',
  },
  {
    ask: 'Use the patterns. What does “la responsabilidad” mean?',
    replies: ['The response', 'The responsibility', 'The resolution', 'The respite'],
    right: 1,
    why: '-dad is -ty, so responsabilidad is responsibility. The other words start the same and are different words.',
  },
  {
    ask: 'A headline says “El director asistió a la reunión.” What did the director do?',
    replies: ['Helped at the meeting', 'Assisted the staff', 'Led the meeting alone', 'Attended the meeting'],
    right: 3,
    why: 'Asistir a is to attend. To help is ayudar. It is a classic false friend of English “assist.”',
  },
  {
    ask: 'A headline says “Bajan las temperaturas en el norte.” What is the news?',
    replies: ['Temperatures are dropping in the north', 'Temperatures are rising in the north', 'It will snow in the north', 'The north is closed'],
    right: 0,
    why: 'Bajan is bajar, to go down, put first as headlines do. The temperatures are dropping.',
  },
  {
    ask: 'Which is the right start of a formal email to a woman named Pérez?',
    replies: ['Hola Pérez,', 'Querida Pérez!', 'Estimada señora Pérez:', 'Estimado Pérez:'],
    right: 2,
    why: 'Estimada agrees with a woman, señora adds respect and the colon is the formal punctuation. The others are casual or do not agree.',
  },
  {
    ask: 'An ad says “Envío gratis desde 40 €.” You spend 25 €. What happens?',
    replies: ['Shipping is free', 'You pay for shipping', 'You get 15 € back', 'The order is refused'],
    right: 1,
    why: 'Desde 40 € means from forty euros up. Spending only 25 € is below that floor, so shipping is not free.',
  },
  {
    ask: 'In “Hacía frío. De repente, alguien llamó a la puerta,” which verb is the action?',
    replies: ['Hacía', 'Llamó', 'Frío', 'Alguien'],
    right: 1,
    why: 'Llamó is the preterite, a single event that moves the story. Hacía is the imperfect and paints the scene.',
  },
  {
    ask: 'A notice says the train does not stop at a station “del 3 al 10 de mayo,” both days included. For how many days does it not stop?',
    replies: ['10 days', '7 days', '3 days', '8 days'],
    right: 3,
    why: 'Both the first and the last day count: 3, 4, 5, 6, 7, 8, 9, 10 is eight days. Subtracting gives seven, which misses one end.',
  },
  {
    ask: 'A Spanish label says “Consumir preferentemente antes del 03/08/2026.” Which date is it?',
    replies: ['March 8, 2026', 'August 3, 2026', 'August 30, 2026', 'March 8, 2062'],
    right: 1,
    why: 'Spanish dates put the day first, so 03/08 is the 3rd of August. A U.S. reader would wrongly see March 8.',
  },
  {
    ask: 'A Spanish paper writes “El estadio costó 3,5 millones de euros.” How much did it cost?',
    replies: ['3.5 million euros', '35 million euros', '3,500 euros', '350,000 euros'],
    right: 0,
    why: 'In Spain the comma is the decimal mark, so 3,5 is three and a half. With millones, that is 3.5 million euros.',
  },
  {
    ask: 'Mugs cost 8 € each under a 2×1 offer. You take six. How much do you pay for the mugs?',
    replies: ['48 €', '16 €', '24 €', '32 €'],
    right: 2,
    why: 'Two for the price of one means you pay for half of them: three mugs at 8 € is 24 €. Always add shipping or fees after.',
  },
  {
    ask: 'At a café a customer asks whether a dish is nut-free. You are not the cook. What is the best reply?',
    replies: ['“Yes, I promise there are no nuts.”', '“I will check with the kitchen and confirm.”', '“Nuts are a small detail.”', '“Ask the next person.”'],
    right: 1,
    why: 'A false promise about an allergy can hurt someone. Say that you will check with the kitchen, and answer only when you are sure.',
  },
  {
    ask: 'A form written in Spanish says birth date 07/11/2000, day first. Our U.S. system wants month/day/year. What do you type?',
    replies: ['07/11/2000', '11/17/2000', '07/11/2002', '11/07/2000'],
    right: 3,
    why: 'The Spanish form reads 7 November 2000. In month-first order that is 11/07/2000. Leaving it as is would read as July 11.',
  },
  {
    ask: 'A story says “Según el sindicato, el 80 % parará. Según la empresa, funcionará el 50 %.” Which sentence belongs in a brief?',
    replies: ['The strike will involve 80 percent.', 'The strike will involve 50 percent.', 'The union says 80 percent will strike; the company says half of the service will run.', 'Nobody knows what is happening.'],
    right: 2,
    why: 'Each number is a claim by one side. A brief names who says what and does not choose between them as fact.',
  },
  {
    ask: 'A lease says late rent “podrá dar lugar a la rescisión del contrato.” Which handoff to a coworker is honest?',
    replies: ['Late rent could lead to the contract being ended; a lawyer should explain the steps.', 'You will be evicted tomorrow.', 'It is only a warning, so ignore it.', 'It means the rent is cancelled.'],
    right: 0,
    why: 'Podrá is “may,” so it is a possibility, not a certainty. Say what the words say and leave the legal steps to a lawyer.',
  },
  {
    ask: 'In the first pass over a Spanish text for your project, what do you do?',
    replies: ['Look up every unknown word', 'Read straight to the end without stopping, for the gist', 'Translate each sentence aloud', 'Skip to the last line'],
    right: 1,
    why: 'Pass one is for the shape of the text. Stopping at each word breaks the meaning that would help you guess. You go back for details after.',
  },
  {
    ask: 'Which résumé line is best for a learner who can read news and emails in Spanish with a dictionary?',
    replies: ['Fluent in Spanish', 'Native Spanish speaker', 'Spanish: reading, intermediate; completed a four-text reading project', 'Reads all Spanish perfectly'],
    right: 2,
    why: 'It is honest, specific and shows work. Fluent, native and perfectly are overclaims that an interviewer can test in a minute.',
  },
];
