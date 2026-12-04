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
];
