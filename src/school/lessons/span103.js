// SPAN 103 — Getting Things Done. Professor Soledad Villaseñor, the Patio Room,
// the Spanish House (Manytongues, the Language Campus). The room speaks es-ES.
// The third Spanish class, Spanish for errands: prices and big numbers, colors
// and sizes, paying; estar, places and directions, hay; ir and ir a + infinitive
// for plans, dates and invitations; and querer, poder and tener que (the "boot"
// verbs). The stations: the demonstration table (0), the café table with Joaquín
// the waiter (1), the market stall with Doña Carmen (2).
//
// Pronunciation lines ("say") follow SPAN 101 and 102: the stressed syllable in
// capitals, ah eh ee oh oo for the vowels, rr for a rolled r, the s sound for c
// and z, and b for both b and v. The shape of all of it is in ./index.js.

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'span103-1',
    title: 'En el mercado: ¿cuánto cuesta? and big numbers',
    minutes: 14,
    goals: [
      'Ask a price and understand the answer, from tens to thousands',
      'Describe an item by color and size, with the adjective agreeing with the noun',
      'Ask for an amount, say you will take it and pay',
    ],
    steps: [
      {
        say: '¡Buenos días! Last class was about your life. This one is about getting things done, and a market is the best place to start.',
        board: {
          title: 'SPAN 103 · Lesson 1: En el mercado',
          lines: [
            '¿Cuánto cuesta? Asking the price',
            'Los cientos y los miles: big numbers',
            'Colors and sizes',
            'Paying: me lo llevo',
          ],
        },
      },
      { say: 'At a market you do three things: ask the price, say what you want and pay. One question unlocks everything. Say it with me.' },
      { phrase: { text: '¿Cuánto cuesta? ¿Cuánto cuestan?', say: 'KWAHN-toh KWEHS-tah? KWAHN-toh KWEHS-tahn', means: 'How much does it cost? How much do they cost?' } },
      {
        say: 'Cuesta is for one thing, cuestan for several. The verb agrees with what you are asking about.',
        board: {
          title: '¿Cuánto cuesta?',
          lines: [
            '¿Cuánto cuesta el queso?    Cuesta tres euros.',
            '¿Cuánto cuestan las fresas? Cuestan cinco euros.',
            'one thing → cuesta · several → cuestan',
            '¿Cuánto es? = how much is it (all together)',
            'Son ocho euros. (that is eight euros)',
          ],
        },
      },
      { speak: { text: '¿Cuánto cuestan los tomates?', say: 'KWAHN-toh KWEHS-tahn lohs toh-MAH-tehs', means: 'How much are the tomatoes?' } },
      { say: 'You know the numbers up to one hundred from SPAN 101. Prices go higher, so here are the hundreds and the thousands.' },
      {
        say: 'The hundreds are built from the units, with -cientos. But three of them are irregular, and I will point them out.',
        board: {
          title: 'Los cientos y los miles',
          lines: [
            'cien 100 · ciento uno 101 · ciento veinte 120',
            'doscientos 200 · trescientos 300 · cuatrocientos 400',
            'quinientos 500 · seiscientos 600 · setecientos 700',
            'ochocientos 800 · novecientos 900',
            'mil 1000 · dos mil 2000 · un millón 1 000 000',
          ],
        },
      },
      { say: 'Three traps. One hundred exactly is cien, but ciento before more. And 500, 700 and 900 are quinientos, setecientos, novecientos, not cincocientos.' },
      { say: 'Third trap: y, and, goes only between tens and units. So 235 is doscientos treinta y cinco, and 120 is ciento veinte, no y.' },
      { phrase: { text: 'Cuesta quinientos euros.', say: 'KWEHS-tah kee-NYEHN-tohs eh-OO-rohs', means: 'It costs five hundred euros.' } },
      {
        check: {
          ask: 'A jacket costs 500 euros. Which phrase is right?',
          replies: ['cincocientos euros', 'quinientos euros', 'cienco euros'],
          right: 1,
          why: 'Five hundred is irregular: quinientos. It is one of three to memorize, with setecientos (700) and novecientos (900).',
        },
      },
      { say: 'Hundreds agree with gender: doscientas casas. Mil never changes: dos mil euros. A year is one number: 2026 is dos mil veintiséis.' },
      { phrase: { text: 'Son mil doscientos euros.', say: 'sohn MEEL dohs-SYEHN-tohs eh-OO-rohs', means: 'That is twelve hundred (1,200) euros.' } },
      { say: 'Money: Spain uses euros. Mexico, Argentina and Colombia each use pesos. A few countries, like Ecuador and El Salvador, use the U.S. dollar.' },
      { say: 'Spain writes 2,50 € with a comma. Mexico writes $2.50 with a point, like the U.S. Always check the receipt before you assume.' },
      {
        say: 'Now describe what you are buying. Colors are adjectives, so they come after the noun and agree with it.',
        board: {
          title: 'Colores',
          lines: [
            'rojo · amarillo · blanco · negro (change o/a/os/as)',
            'azul · verde · gris · marrón (no -o/-a change)',
            'una camisa roja · un pantalón negro',
            'unos zapatos blancos · una falda verde',
            'camisas rojas · zapatos negros (plural: add -s)',
          ],
        },
      },
      { say: 'Rojo changes: roja, rojos, rojas. Verde, azul and gris do not change for gender, but they take -s or -es in the plural.' },
      {
        check: {
          ask: 'How do you say “a white shirt”? Camisa is feminine.',
          replies: ['una camisa blanco', 'una camisa blanca', 'un camisa blanca'],
          right: 1,
          why: 'Camisa is feminine, so the article is una and the color comes after and matches: blanca. Una camisa blanca.',
        },
      },
      { phrase: { text: '¿Tiene una talla más grande?', say: 'TYEH-neh OO-nah TAH-yah mahs GRAHN-deh', means: 'Do you have a bigger size?' } },
      { say: 'Más grande means bigger. Learn it as a chunk now; SPAN 104 explains comparing. Sizes differ by country, so always try the thing on.' },
      { say: 'Size words are adjectives too: pequeño, mediano, grande. They agree like colors: una camisa pequeña, un abrigo mediano, unos zapatos grandes.' },
      {
        say: 'Now the amount and the payment. You buy food by the kilo, and you can pay in cash or by card.',
        board: {
          title: 'Comprar y pagar',
          lines: [
            'Un kilo de tomates, por favor. · Medio kilo.',
            '¿Algo más? — Nada más, gracias.',
            '¿Puedo pagar con tarjeta? · en efectivo (cash)',
            'Me lo llevo = I’ll take it (a feminine thing: me la llevo)',
            'El cambio = the change',
          ],
        },
      },
      { speak: { text: 'Un kilo de tomates, por favor.', say: 'oon KEE-loh deh toh-MAH-tehs, pohr fah-BOHR', means: 'A kilo of tomatoes, please.' } },
      { speak: { text: 'Me lo llevo.', say: 'meh loh YEH-boh', means: 'I’ll take it.' } },
      {
        lab: {
          title: 'Buying from Doña Carmen',
          at: 2,
          intro: 'Come to the market stall. Doña Carmen’s card says: tomatoes 3 euros a kilo, oranges 2 euros a kilo, strawberries 5 euros a box.',
          steps: [
            { do: 'Ask the price of tomatoes', see: 'You say “¿Cuánto cuestan los tomates?” She answers “Cuestan tres euros el kilo.” Tomates is plural, so you used cuestan.' },
            {
              do: 'Order two kilos of tomatoes',
              ask: 'Which order is correct?',
              replies: ['Dos kilo tomates, por favor.', 'Dos kilos de tomates, por favor.', 'Quisiera dos de kilos tomates.'],
              right: 1,
              why: 'The amount comes first, then de and the thing: dos kilos de tomates. Kilos is plural with dos.',
            },
            { do: 'Add a kilo of oranges', see: 'You say “Y un kilo de naranjas.” She bags them. “¿Algo más?” You answer: “Nada más, gracias.”' },
            {
              do: 'Ask for the total',
              ask: 'Two kilos of tomatoes at 3 euros, plus one kilo of oranges at 2. She says “Son…”',
              replies: ['seis euros', 'ocho euros', 'diez euros'],
              right: 1,
              why: 'Tomatoes: 2 × 3 = 6. Oranges: 2. Together 8: son ocho euros.',
            },
            {
              do: 'Pay with a ten-euro bill',
              ask: 'She says “Y dos euros de cambio.” What is the cambio?',
              replies: ['The change you get back', 'A discount', 'The bag'],
              right: 0,
              why: 'El cambio is the change, the money you get back. Ten minus eight leaves two euros.',
            },
          ],
          record: 'Write a shopping list in Spanish with three items, an amount and a price for each.',
          after: 'Muy bien. You asked, ordered, added up and paid, all in Spanish. Carmen says you can come back anytime.',
        },
      },
      { translate: { ask: 'Write in Spanish: How much does it cost?', accept: ['¿Cuánto cuesta?', 'cuánto cuesta', '¿cuánto es?', 'cuánto es'], hint: '¿Cuánto …?' } },
      { translate: { ask: 'Write in Spanish: a green shirt', accept: ['una camisa verde', 'la camisa verde', 'camisa verde'], hint: 'Color after the noun.' } },
      { translate: { ask: 'Write in Spanish: five hundred euros', accept: ['quinientos euros', 'quinientos'], hint: 'Irregular: not cincocientos.' } },
      {
        listen: {
          text: 'Son trescientos cincuenta euros.',
          ask: 'How much is it?',
          replies: ['315 euros', '350 euros', '530 euros'],
          right: 1,
          why: 'Trescientos is 300 and cincuenta is 50, so 350. Quinientos treinta would be 530.',
        },
      },
      { explain: { ask: 'Explain the three traps when you say a number over one hundred.', look: ['cien', 'quinientos', 'y'], model: 'One hundred alone is cien, but ciento before more. 500, 700 and 900 are irregular. And y goes only between tens and units.' } },
      { pause: '¿Preguntas? Any questions about prices, big numbers or colors? Ask me — hold V to talk, or type it.' },
      { say: 'Next time you are in any shop, read the price aloud in Spanish before you pay. Your numbers will thank you.' },
    ],
    recap: [
      '¿Cuánto cuesta? for one thing, ¿cuánto cuestan? for several. ¿Cuánto es? is the total.',
      'Cien is exactly 100, ciento is 101–199. Quinientos, setecientos and novecientos are irregular. Mil never takes -s.',
      'Colors follow the noun and agree: una camisa roja. Verde, azul and gris stay the same for gender.',
      'Say an amount like this: un kilo de tomates. Me lo llevo means I’ll take it. Cambio is the change.',
    ],
    words: [
      { term: '¿cuánto cuesta?', means: 'how much does it cost?', say: 'KWAHN-toh KWEHS-tah' },
      { term: 'cuestan', means: 'they cost', say: 'KWEHS-tahn' },
      { term: 'cien', means: 'one hundred', say: 'SYEHN' },
      { term: 'ciento', means: 'a hundred (before more)', say: 'SYEHN-toh' },
      { term: 'quinientos', means: 'five hundred', say: 'kee-NYEHN-tohs' },
      { term: 'mil', means: 'one thousand', say: 'MEEL' },
      { term: 'el kilo', means: 'the kilo', say: 'ehl KEE-loh' },
      { term: 'la talla', means: 'the size (clothes)', say: 'lah TAH-yah' },
      { term: 'rojo', means: 'red', say: 'RROH-hoh' },
      { term: 'verde', means: 'green', say: 'BEHR-deh' },
      { term: 'azul', means: 'blue', say: 'ah-SOOL' },
      { term: 'blanco', means: 'white', say: 'BLAHN-koh' },
      { term: 'negro', means: 'black', say: 'NEH-groh' },
      { term: 'me lo llevo', means: 'I’ll take it', say: 'meh loh YEH-boh' },
    ],
    homework: {
      deed: 'Read eight real prices aloud in Spanish, then write them as words',
      how: 'Pick a grocery flyer, a store site or a menu. Choose eight prices, including two over 100 and one over 1,000. Say each aloud in Spanish, “doscientos cincuenta dólares,” then write the words. Check any you are unsure of with a number converter at SpanishDict.',
      link: 'https://www.spanishdict.com',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'span103-2',
    title: '¿Dónde está? Estar, places and directions',
    minutes: 14,
    goals: [
      'Use estar to say where something is',
      'Name common places and say near, far, next to and across from',
      'Ask the way and follow simple directions',
    ],
    steps: [
      {
        say: '¡Hola! Today you learn to find things in a new town: ask where, understand the answer, and give directions yourself.',
        board: {
          title: 'SPAN 103 · Lesson 2: ¿Dónde está?',
          lines: [
            'estar: where things are',
            'The places in a town',
            'Right, left, near, far, next to',
            'Directions: siga, gire, cruce',
          ],
        },
      },
      { say: 'You already used estar in SPAN 101: ¿Cómo estás? Estar says where something is and how it is right now. Today it is where.' },
      {
        say: 'Estar is irregular in the yo form, estoy, and it has written accents on four forms: estás, está, estáis, están. Learn the set.',
        board: {
          title: 'estar — to be (where, how)',
          lines: [
            'yo estoy            nosotros estamos',
            'tú estás            vosotros estáis (Spain)',
            'él, ella, usted está',
            'ellos, ellas, ustedes están',
            '¿Dónde está el banco? · Estoy en casa.',
          ],
        },
      },
      { phrase: { text: '¿Dónde está el banco?', say: 'DOHN-deh ehs-TAH ehl BAHN-koh', means: 'Where is the bank?' } },
      { phrase: { text: 'El banco está en la calle Mayor.', say: 'ehl BAHN-koh ehs-TAH ehn lah KAH-yeh mah-YOHR', means: 'The bank is on Main Street.' } },
      { say: 'The question has the shape ¿Dónde está + the place? If the place is plural, the verb is plural: ¿Dónde están los baños?' },
      { speak: { text: '¿Dónde está la farmacia?', say: 'DOHN-deh ehs-TAH lah fahr-MAH-syah', means: 'Where is the pharmacy?' } },
      {
        say: 'Here are the places you will ask about first. Learn each with its article, so you know whether it is el or la.',
        board: {
          title: 'Los lugares',
          lines: [
            'el banco · la farmacia · el supermercado',
            'la estación · el hotel · el hospital',
            'el parque · la plaza · la iglesia',
            'la panadería (bakery) · la biblioteca (library)',
            'el baño (bathroom) · Correos (post office in Spain)',
          ],
        },
      },
      { phrase: { text: 'Perdone, ¿dónde está el baño?', say: 'pehr-DOH-neh, DOHN-deh ehs-TAH ehl BAH-nyoh', means: 'Excuse me, where is the bathroom?' } },
      { speak: { text: 'Perdone, ¿dónde está el baño?', say: 'pehr-DOH-neh, DOHN-deh ehs-TAH ehl BAH-nyoh', means: 'Excuse me, where is the bathroom?' } },
      { say: 'Start with perdone or disculpe, excuse me, when you stop a stranger. It is the polite way into any question for help.' },
      {
        say: 'Now say where it is. Many of these little words take de when a noun follows.',
        board: {
          title: '¿Dónde? Right, left, near…',
          lines: [
            'a la derecha = to the right · a la izquierda = to the left',
            'todo recto = straight ahead',
            'cerca de = near · lejos de = far from',
            'al lado de = next to · enfrente de = across from',
            'entre = between · detrás de = behind',
          ],
        },
      },
      {
        say: 'One spelling rule. De + el always becomes del, and a + el becomes al. With la, los and las nothing changes.',
        board: {
          title: 'del and al',
          lines: [
            'de + el = del      al lado del banco',
            'de + la stays      al lado de la farmacia',
            'cerca del parque · cerca de la plaza',
            'a + el = al        a + la stays',
            'Never “de el” or “a el”.',
          ],
        },
      },
      {
        check: {
          ask: 'Fill the gap: “La farmacia está al lado ___ banco.”',
          replies: ['de', 'del', 'de el'],
          right: 1,
          why: 'De and el always join into del: al lado del banco. Before la it stays de la: al lado de la farmacia.',
        },
      },
      { say: 'To ask whether something exists, use hay: there is, there are. ¿Hay una farmacia por aquí? Hay never changes, for one thing or many.' },
      { phrase: { text: '¿Hay una farmacia cerca de aquí?', say: 'eye OO-nah fahr-MAH-syah SEHR-kah deh ah-KEE', means: 'Is there a pharmacy near here?' } },
      {
        check: {
          ask: 'You have no idea whether this village has any pharmacy. Which question fits?',
          replies: ['¿Dónde está la farmacia?', '¿Hay una farmacia por aquí?', '¿Cómo está la farmacia?'],
          right: 1,
          why: '¿Hay …? asks whether one exists. ¿Dónde está la farmacia? assumes a particular pharmacy you both know about.',
        },
      },
      {
        say: 'Now the answer you will hear. These are polite commands to usted. For now, just understand them. SPAN 301 teaches how they are built.',
        board: {
          title: 'Las direcciones',
          lines: [
            'Siga todo recto. = Go straight on.',
            'Gire a la izquierda. = Turn left.',
            'Cruce la calle. = Cross the street.',
            'Tome la segunda calle a la derecha.',
            'Está a cinco minutos a pie. = Five minutes on foot.',
          ],
        },
      },
      { say: 'Ordinals count the streets: la primera calle, la segunda, la tercera. Turn into the second street on the right, then you are close.' },
      { say: 'Todo recto is common in Spain. In much of Latin America you hear todo derecho or siga derecho. Same meaning: straight on.' },
      { phrase: { text: 'Siga todo recto y gire a la derecha.', say: 'SEE-gah TOH-doh RREHK-toh ee HEE-reh ah lah deh-REH-chah', means: 'Go straight and turn right.' } },
      { speak: { text: 'Está a cinco minutos a pie.', say: 'ehs-TAH ah SEEN-koh mee-NOO-tohs ah PYEH', means: 'It is five minutes on foot.' } },
      {
        lab: {
          title: 'The town on the table',
          at: 0,
          intro: 'Come to the demonstration table. I built a little town on it: a plaza, a church, a bank, a pharmacy and a park. You are the traveler.',
          steps: [
            { do: 'Look at the plaza', see: 'The church stands on one side of the plaza. The bank stands on the opposite side, directly across. The pharmacy is right beside the bank.' },
            {
              do: 'Place the bank',
              ask: 'Where is the bank in relation to the church?',
              replies: ['Al lado de la iglesia.', 'Enfrente de la iglesia.', 'Detrás de la iglesia.'],
              right: 1,
              why: 'The bank is on the opposite side of the plaza: enfrente de la iglesia, across from the church.',
            },
            {
              do: 'Place the pharmacy',
              ask: 'Where is the pharmacy?',
              replies: ['Al lado de la banco.', 'Enfrente del banco.', 'Al lado del banco.'],
              right: 2,
              why: 'It is right beside the bank: al lado del banco, with de + el = del. Banco is masculine, so never de la banco.',
            },
            { do: 'Follow the directions', see: 'A small figure stands in the plaza. A voice says “Siga todo recto por la calle Mayor.” The figure walks down the long street, and two side streets open on its right.' },
            {
              do: 'Turn where you are told',
              ask: 'Next the voice says: “Tome la segunda calle a la derecha.” Where does the figure turn?',
              replies: ['Into the first street on the left', 'Into the second street on the right', 'Straight on to the end'],
              right: 1,
              why: 'Tome is take, segunda is second and a la derecha is on the right. It counts the streets and takes the second one on the right.',
            },
            { do: 'Ask if it is far', see: 'At the end is the park. “¿Está lejos?” you ask. “No, está a cinco minutos a pie,” says the voice. Five minutes on foot is close.' },
          ],
          record: 'Write directions in Spanish from your front door to a place nearby, with at least three of today’s phrases.',
          after: 'That is the whole skill: ask, understand, and check. Real towns are bigger, but the sentences are the same.',
        },
      },
      { translate: { ask: 'Write in Spanish: Where is the bank?', accept: ['¿Dónde está el banco?', 'dónde está el banco'], hint: '¿Dónde está …?' } },
      { translate: { ask: 'Write in Spanish: The hotel is on the left.', accept: ['El hotel está a la izquierda.', 'está a la izquierda el hotel'], hint: 'a la …' } },
      { translate: { ask: 'Write in Spanish: The pharmacy is next to the bank.', accept: ['La farmacia está al lado del banco.'], hint: 'al lado de + el = ?' } },
      {
        listen: {
          text: 'Siga todo recto y gire a la derecha.',
          ask: 'What did she tell you to do?',
          replies: ['Go straight, then turn right', 'Turn left, then stop', 'Cross the street, then turn left'],
          right: 0,
          why: 'Siga todo recto means go straight on, and gire a la derecha means turn right. Izquierda would be left.',
        },
      },
      { note: { prompt: 'In your own words: when do you say ¿dónde está? and when do you say ¿hay…? Give one example of each.', example: '¿Dónde está el banco? ¿Hay un banco por aquí?' } },
      { pause: '¿Preguntas? Any questions about estar, del and al, or the directions? Ask me — hold V to talk, or type it.' },
      { say: 'Practice on a real map. Spain’s streets are written calle, and plaza, avenida and paseo are on every sign. You can read your way around now.' },
    ],
    recap: [
      'Estar says where: estoy, estás, está, estamos, estáis, están. ¿Dónde está el banco? Plural: ¿dónde están…?',
      'Cerca de, lejos de, al lado de, enfrente de, a la derecha, a la izquierda, todo recto. De + el = del; a + el = al.',
      '¿Hay…? asks whether something exists. ¿Dónde está…? asks for one you know.',
      'Siga todo recto, gire, cruce, tome la segunda calle: polite directions. A cinco minutos a pie.',
    ],
    words: [
      { term: 'estar', means: 'to be (where, how)', say: 'ehs-TAHR' },
      { term: '¿dónde?', means: 'where?', say: 'DOHN-deh' },
      { term: 'el banco', means: 'the bank', say: 'ehl BAHN-koh' },
      { term: 'la farmacia', means: 'the pharmacy', say: 'lah fahr-MAH-syah' },
      { term: 'la plaza', means: 'the square', say: 'lah PLAH-sah' },
      { term: 'a la derecha', means: 'to the right', say: 'ah lah deh-REH-chah' },
      { term: 'a la izquierda', means: 'to the left', say: 'ah lah ees-KYEHR-dah' },
      { term: 'todo recto', means: 'straight ahead', say: 'TOH-doh RREHK-toh' },
      { term: 'cerca de', means: 'near', say: 'SEHR-kah deh' },
      { term: 'lejos de', means: 'far from', say: 'LEH-hohs deh' },
      { term: 'al lado de', means: 'next to', say: 'ahl LAH-doh deh' },
      { term: 'enfrente de', means: 'across from', say: 'ehn-FREHN-teh deh' },
      { term: 'hay', means: 'there is, there are', say: 'eye' },
      { term: 'perdone', means: 'excuse me', say: 'pehr-DOH-neh' },
    ],
    homework: {
      deed: 'Write and say directions in Spanish for a real route near you',
      how: 'Choose a real route: your home to the closest pharmacy, or your classroom to the library. Write at least eight sentences of directions in Spanish, using estar, near/far, left/right and a command like siga. Then say them aloud while following the route on a map.',
      link: 'https://www.spanishdict.com',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'span103-3',
    title: 'Voy a…: plans, dates and invitations',
    minutes: 14,
    goals: [
      'Say where you are going and what you are going to do with ir',
      'Say a date, with the day first, and use the months',
      'Invite someone, accept, and decline politely with a reason',
    ],
    steps: [
      {
        say: '¡Hola! Plans are the future made easy. In Spanish, you build them with ir, the verb to go. Same trick as English: going to.',
        board: {
          title: 'SPAN 103 · Lesson 3: Voy a…',
          lines: [
            'ir: to go',
            'voy a + a verb: what I am going to do',
            'Months and dates',
            'Inviting, accepting, declining',
          ],
        },
      },
      {
        say: 'Ir is very irregular, so learn the forms by heart. Notice that none of them looks like the infinitive.',
        board: {
          title: 'ir — to go',
          lines: [
            'yo voy              nosotros vamos',
            'tú vas              vosotros vais (Spain)',
            'él, ella, usted va',
            'ellos, ellas, ustedes van',
            'Voy al parque. · ¿Adónde vas?',
          ],
        },
      },
      { phrase: { text: 'Voy al parque. Voy a la plaza.', say: 'boy ahl PAHR-keh. boy ah lah PLAH-sah', means: 'I am going to the park. I am going to the square.' } },
      { say: 'With a place, ir takes a: a la plaza, a los bancos. And a + el always joins into al. Voy al parque, never voy a el parque.' },
      {
        check: {
          ask: 'Fill the gap: “Voy ___ banco.”',
          replies: ['a el', 'al', 'a la'],
          right: 1,
          why: 'A and el join into al. A la is for feminine nouns, and a el is never written.',
        },
      },
      { say: 'To ask where someone is going, say ¿adónde vas? It is one word, adónde, because ir takes a: you go to somewhere.' },
      { speak: { text: '¿Adónde vas? Voy al cine.', say: 'ah-DOHN-deh bahs? boy ahl SEE-neh', means: 'Where are you going? I am going to the cinema.' } },
      {
        say: 'Now the trick for plans. Ir a plus an infinitive means going to. The little a is required.',
        board: {
          title: 'ir a + infinitive',
          lines: [
            'Voy a comer a las dos.      I am going to eat at two.',
            'Mañana vamos a trabajar.    Tomorrow we are going to work.',
            'No voy a estudiar hoy.      No goes before voy.',
            'Vamos a comer. = Let’s eat! (to a friend)',
            'The a is always there: voy a comer, not voy comer',
          ],
        },
      },
      { phrase: { text: '¿Qué vas a hacer el sábado?', say: 'keh bahs ah ah-SEHR ehl SAH-bah-doh', means: 'What are you going to do on Saturday?' } },
      { say: 'Hacer means to do or to make. For now learn it as a chunk. The answer uses voy a plus a verb you already know.' },
      { speak: { text: 'El sábado voy a estudiar.', say: 'ehl SAH-bah-doh boy ah ehs-too-DYAHR', means: 'On Saturday I am going to study.' } },
      {
        check: {
          ask: 'Which sentence says “I am going to study tomorrow”?',
          replies: ['Voy estudiar mañana.', 'Estudiar voy mañana.', 'Voy a estudiar mañana.'],
          right: 2,
          why: 'Going to is voy a + infinitive. Without the a, the sentence is wrong, and the verb stays in its infinitive form.',
        },
      },
      { say: 'Spanish also uses the plain present for a near plan: mañana voy al cine. Both are normal, but voy a + infinitive is the one to learn.' },
      {
        say: 'Plans need times. Here are the words that point to the future. Some you know from SPAN 102.',
        board: {
          title: 'Cuándo',
          lines: [
            'hoy · mañana · pasado mañana (day after tomorrow)',
            'esta tarde · esta noche',
            'el sábado · el fin de semana',
            'la semana que viene = next week',
            'el año que viene = next year',
          ],
        },
      },
      { phrase: { text: 'Mañana por la noche vamos a cenar.', say: 'mah-NYAH-nah pohr lah NOH-cheh BAH-mohs ah seh-NAHR', means: 'Tomorrow night we are going to have dinner.' } },
      {
        say: 'Dates need the months. Like days, they are not capitalized. A date is el + the number + de + the month.',
        board: {
          title: 'Los meses y las fechas',
          lines: [
            'enero · febrero · marzo · abril · mayo · junio',
            'julio · agosto · septiembre · octubre · noviembre · diciembre',
            'el cinco de mayo · el doce de marzo',
            'el primero de junio = June first',
            '¿Qué fecha es hoy? Hoy es el cinco de mayo.',
          ],
        },
      },
      { say: 'Careful: the day comes first in Spanish. So 3/4 means the third of April, not March fourth. Spain and Latin America almost always use this order.' },
      {
        check: {
          ask: 'A Spanish invitation says the party is on 7/11. Which date is that?',
          replies: ['November 7', 'July 11', 'November 11'],
          right: 0,
          why: 'The day comes first, then the month: 7/11 is el siete de noviembre, November 7. It is not July 11.',
        },
      },
      { phrase: { text: '¿Cuándo es tu cumpleaños? Es el doce de marzo.', say: 'KWAHN-doh ehs too koom-pleh-AH-nyohs? ehs ehl DOH-seh deh MAHR-soh', means: 'When is your birthday? It is March 12.' } },
      {
        say: 'Now invite someone. Estar, from the last lesson, gives you a good opener: are you free? Here is a whole invitation.',
        board: {
          title: 'Invitar',
          lines: [
            '¿Estás libre el sábado? · ¿Vamos al cine?',
            '¡Claro! · ¡Vale! (Spain) · ¡Buena idea!',
            'Lo siento, el sábado voy a trabajar.',
            '¿A qué hora quedamos? = What time shall we meet?',
            '¡Hasta el sábado! = See you Saturday!',
          ],
        },
      },
      { phrase: { text: '¿Estás libre el sábado?', say: 'ehs-TAHS LEE-breh ehl SAH-bah-doh', means: 'Are you free on Saturday?' } },
      { speak: { text: 'Lo siento, el sábado voy a trabajar.', say: 'loh SYEHN-toh, ehl SAH-bah-doh boy ah trah-bah-HAHR', means: 'Sorry, on Saturday I am going to work.' } },
      { say: 'A polite no gives a reason: lo siento, plus what you are going to do. That is easier than saying you cannot, which comes in the next lesson.' },
      {
        lab: {
          title: 'Making plans with Joaquín',
          at: 1,
          intro: 'Come to the café table. Joaquín has an agenda by the register, and he wants to go to the cinema with you.',
          steps: [
            { do: 'Read his agenda', see: 'Joaquín opens it: “El viernes voy a trabajar. El sábado estoy libre. El domingo voy a comer con mi familia.” Busy on Friday, free on Saturday, family on Sunday.' },
            {
              do: 'Invite him',
              ask: 'Which question invites him on the right day?',
              replies: ['¿Estás libre el sábado?', '¿Estás libre el viernes?', '¿Vas a trabajar el sábado?'],
              right: 0,
              why: 'His agenda shows he is free on Saturday, so ask: ¿Estás libre el sábado? Friday he works.',
            },
            { do: 'Hear his answer', see: 'He grins: “¡Claro! ¿Vamos al cine?” You answer “¡Buena idea!” In Spain you might also hear “¡Vale!”' },
            {
              do: 'Set the time',
              ask: 'Joaquín asks: “¿A qué hora quedamos?” What is he asking?',
              replies: ['Where is the cinema?', 'What time shall we meet?', 'What time does the film end?'],
              right: 1,
              why: 'Quedamos is we meet up, we arrange to meet. ¿A qué hora quedamos? asks what time to meet.',
            },
            {
              do: 'Learn his birthday',
              ask: 'He says “Mi cumpleaños es el doce de julio.” When is it?',
              replies: ['December 7', 'July 12', 'July 2'],
              right: 1,
              why: 'El doce is the twelfth and julio is July. Spanish gives the day first: July 12.',
            },
          ],
          record: 'Write an invitation in Spanish: what you want to do, which day and what time.',
          after: 'Perfecto. Asking a person out, any way, is a skill. Now you can do it in two languages.',
        },
      },
      { translate: { ask: 'Write in Spanish: I am going to the park.', accept: ['Voy al parque.', 'yo voy al parque'], hint: 'a + el = ?' } },
      { translate: { ask: 'Write in Spanish: We are going to eat at two.', accept: ['Vamos a comer a las dos.', 'nosotros vamos a comer a las dos'], hint: 'vamos a + infinitive' } },
      { translate: { ask: 'Write in Spanish: My birthday is on March 12.', accept: ['Mi cumpleaños es el doce de marzo.', 'mi cumpleaños es el 12 de marzo'], hint: 'el doce de …' } },
      {
        listen: {
          text: 'El sábado vamos a comer con mi familia.',
          ask: 'What is the plan?',
          replies: ['A trip on Sunday', 'Work on Saturday', 'A family meal on Saturday'],
          right: 2,
          why: 'El sábado is Saturday, vamos a comer is we are going to eat, and con mi familia is with my family.',
        },
      },
      { explain: { ask: 'Explain how to say what you are going to do, and what to avoid.', look: ['voy', 'a', 'infinitive'], model: 'Use the right form of ir, then a, then the infinitive: voy a comer. Never leave out the a, and never conjugate the second verb.' } },
      { pause: '¿Preguntas? Any questions about ir, dates or invitations? Ask me — hold V to talk, or type it.' },
      { say: 'This week, make one real plan with someone, and say it in Spanish. Even a text message counts.' },
    ],
    recap: [
      'Ir: voy, vas, va, vamos, vais, van. With a place it needs a, and a + el is al: voy al parque.',
      'Voy a + infinitive means I am going to. The a is required. Vamos a + infinitive can mean let’s.',
      'A date is el + number + de + month, with the day first: 3/4 is the third of April. Months are lowercase.',
      'Invite with ¿Estás libre…? ¿Vamos…? Accept with ¡Claro! or ¡Vale! Decline with lo siento + a reason.',
    ],
    words: [
      { term: 'ir', means: 'to go', say: 'eer' },
      { term: 'voy a', means: 'I am going to', say: 'boy ah' },
      { term: 'vamos', means: 'we go; let’s go', say: 'BAH-mohs' },
      { term: 'pasado mañana', means: 'the day after tomorrow', say: 'pah-SAH-doh mah-NYAH-nah' },
      { term: 'la semana que viene', means: 'next week', say: 'lah seh-MAH-nah keh BYEH-neh' },
      { term: 'el cumpleaños', means: 'the birthday', say: 'ehl koom-pleh-AH-nyohs' },
      { term: '¿qué fecha es hoy?', means: 'what is the date today?', say: 'keh FEH-chah ehs OY' },
      { term: 'el cine', means: 'the cinema', say: 'ehl SEE-neh' },
      { term: 'estás libre', means: 'you are free', say: 'ehs-TAHS LEE-breh' },
      { term: '¡claro!', means: 'of course!', say: 'KLAH-roh' },
      { term: '¡vale!', means: 'okay! (Spain)', say: 'BAH-leh' },
      { term: 'lo siento', means: 'I am sorry', say: 'loh SYEHN-toh' },
      { term: 'quedar', means: 'to meet up, to arrange to meet', say: 'keh-DAHR' },
    ],
    homework: {
      deed: 'Invite a real person to something in Spanish, with a day, a date and a time',
      how: 'Write a short message in Spanish inviting a friend, classmate or language partner to do something real: a day, the date as el … de …, a time, and a place. Send it to a real person, or read it aloud if you do not know a Spanish speaker. Then write what they might answer.',
      link: 'https://www.spanishdict.com',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'span103-4',
    title: 'Querer, poder, tener que: want, can, must',
    minutes: 14,
    goals: [
      'Say what you want, can and must do with querer, poder and tener que',
      'Conjugate the “boot” verbs, changing the stem in four forms but not nosotros',
      'Put the three together to accept, refuse or explain',
    ],
    steps: [
      {
        say: '¡Buenos días! Three little verbs run most conversations: what you want, what you can do and what you have to do.',
        board: {
          title: 'SPAN 103 · Lesson 4: Querer, poder, tener que',
          lines: [
            'querer: to want',
            'poder: can, to be able',
            'tener que: have to, must',
            'The boot: a stem change in four forms',
          ],
        },
      },
      {
        say: 'Start with querer, to want. Its stem vowel e becomes ie in most forms. Look at the shape the changed forms make on the board.',
        board: {
          title: 'querer — to want (e → ie)',
          lines: [
            'yo quiero           nosotros queremos',
            'tú quieres          vosotros queréis (Spain)',
            'él, ella, usted quiere',
            'ellos, ellas, ustedes quieren',
            'queremos and queréis keep the e: outside the boot',
          ],
        },
      },
      { say: 'Draw a boot around yo, tú, él and ellos. Those four forms change the stem. Nosotros and vosotros stay outside the boot, regular.' },
      { phrase: { text: 'Quiero un café. ¿Qué quieres hacer?', say: 'KYEH-roh oon kah-FEH. keh KYEH-rehs ah-SEHR', means: 'I want a coffee. What do you want to do?' } },
      { say: 'After querer you can put a noun, quiero un café, or an infinitive, quiero comer. Unlike ir a, there is no a in between.' },
      {
        check: {
          ask: 'Which sentence says “I want to eat”?',
          replies: ['Quiero a comer.', 'Quiero comer.', 'Quieres comer.'],
          right: 1,
          why: 'Quiero is yo, and the infinitive follows directly: quiero comer. There is no a, and quieres would be you.',
        },
      },
      {
        say: 'Poder, can or to be able to, has the same boot, but its stem vowel o turns into ue. Once you see the boot, the rest is automatic.',
        board: {
          title: 'poder — can (o → ue)',
          lines: [
            'yo puedo            nosotros podemos',
            'tú puedes           vosotros podéis (Spain)',
            'él, ella, usted puede',
            'ellos, ellas, ustedes pueden',
            '¿Puedo…? = May I…? · No puedo ir. = I can’t go.',
          ],
        },
      },
      { phrase: { text: '¿Puedo pagar con tarjeta?', say: 'PWEH-doh pah-GAHR kohn tahr-HEH-tah', means: 'Can I pay by card?' } },
      { phrase: { text: '¿Puede ayudarme, por favor?', say: 'PWEH-deh ah-yoo-DAHR-meh, pohr fah-BOHR', means: 'Can you help me, please? (formal)' } },
      { speak: { text: 'No puedo ir el sábado.', say: 'noh PWEH-doh eer ehl SAH-bah-doh', means: 'I can’t go on Saturday.' } },
      {
        check: {
          ask: 'Fill the gap: “Nosotros ___ ir mañana.” (poder)',
          replies: ['puedemos', 'podemos', 'puedo'],
          right: 1,
          why: 'Nosotros is outside the boot, so the stem stays: podemos. Puedemos is a very common mistake.',
        },
      },
      {
        say: 'Third, tener que plus an infinitive means have to. You met tener in SPAN 102. It is a boot verb too, with tengo as its odd yo.',
        board: {
          title: 'tener que — have to',
          lines: [
            'tengo que     tenemos que',
            'tienes que    tenéis que (Spain)',
            'tiene que',
            'tienen que',
            'Tengo que trabajar. · ¿Tienes que trabajar?',
          ],
        },
      },
      { phrase: { text: 'Tengo que trabajar el sábado.', say: 'TEHN-goh keh trah-bah-HAHR ehl SAH-bah-doh', means: 'I have to work on Saturday.' } },
      { speak: { text: 'Tenemos que salir ahora.', say: 'teh-NEH-mohs keh sah-LEER ah-OH-rah', means: 'We have to leave now.' } },
      { say: 'For a general rule that applies to anyone, use hay que plus an infinitive: hay que pagar en la caja. You have to pay at the register.' },
      { say: 'Poder also asks for a favor. ¿Puede repetir, por favor? means can you repeat that? It is the most useful sentence in any class.' },
      { speak: { text: '¿Puede repetir, por favor?', say: 'PWEH-deh reh-peh-TEER, pohr fah-BOHR', means: 'Can you repeat that, please?' } },
      { say: 'Querer also works for people: te quiero means I love you, among family, friends and partners. Te amo is stronger and mostly romantic.' },
      {
        check: {
          ask: 'Which sentence says “I have to work and I can’t go”?',
          replies: ['Quiero trabajar y no tengo ir.', 'Tengo que trabajar y no puedo ir.', 'Puedo trabajar y no quiero ir.'],
          right: 1,
          why: 'Tengo que + infinitive is have to, and no puedo + infinitive is can’t. The other replies mix up the verbs.',
        },
      },
      { say: 'Other boot verbs use the same shape: preferir, prefiero; dormir, duermo; volver, vuelvo. You will meet them as you go.' },
      { say: 'Put them together and you have a very useful sentence: quiero ir, pero tengo que trabajar. I want to go, but I have to work.' },
      {
        lab: {
          title: 'The boot of stem changes',
          at: 0,
          intro: 'Come to the demonstration table. I chalked the forms of querer and drew a boot around the ones whose stem changes.',
          steps: [
            { do: 'Look at the chalk boot', see: 'Inside the boot: quiero, quieres, quiere, quieren. Outside it stand queremos and queréis. The same boot works on poder and tener.' },
            {
              do: 'Find the form outside the boot',
              ask: 'Which form of querer stays plain?',
              replies: ['queremos', 'quieres', 'quieren'],
              right: 0,
              why: 'Nosotros is outside the boot, so the stem keeps its e: queremos, and its cousin queréis.',
            },
            {
              do: 'Complete a sentence',
              ask: 'Complete: “Ellos ___ viajar a México.” (querer)',
              replies: ['queren', 'queremos', 'quieren'],
              right: 2,
              why: 'Ellos is inside the boot, so e becomes ie: quieren. Queren is the mistake of forgetting the boot.',
            },
            {
              do: 'Refuse politely',
              ask: 'Complete: “Yo no ___ ir hoy.” (poder)',
              replies: ['podo', 'puedo', 'puede'],
              right: 1,
              why: 'Yo is inside the boot, so o becomes ue: puedo. Puede would be he, she or you formal.',
            },
            {
              do: 'Say what you must do',
              ask: 'Which says “We have to work”?',
              replies: ['Tenemos trabajar.', 'Tengo que trabajar.', 'Tenemos que trabajar.'],
              right: 2,
              why: 'Nosotros is tenemos, and tener que takes que before the infinitive. Tengo que would be I.',
            },
            { do: 'Chalk the whole sentence', see: 'You write on the board: “Quiero ir, pero tengo que trabajar.” Want and must in one sentence, the favorite line of every busy person.' },
          ],
          record: 'Write three sentences about your own week: one thing you want, one you can’t do and one you have to do.',
          after: 'The boot is the one shape you need for dozens of verbs: preferir, dormir, volver and more. You will meet them again.',
        },
      },
      { translate: { ask: 'Write in Spanish: I want a coffee.', accept: ['Quiero un café.', 'yo quiero un café'], hint: 'querer, yo form' } },
      { translate: { ask: 'Write in Spanish: Can I pay by card?', accept: ['¿Puedo pagar con tarjeta?', 'puedo pagar con tarjeta'], hint: '¿Puedo + infinitive …?' } },
      { translate: { ask: 'Write in Spanish: We have to work on Saturday.', accept: ['Tenemos que trabajar el sábado.', 'el sábado tenemos que trabajar'], hint: 'tenemos que + infinitive' } },
      {
        listen: {
          text: 'Quiero ir, pero tengo que trabajar.',
          ask: 'What is the speaker saying?',
          replies: ['I can’t work, so I will go', 'I want to go, but I have to work', 'I have to go, but I want to work'],
          right: 1,
          why: 'Quiero ir is I want to go, and pero tengo que trabajar is but I have to work. The want and the must are in the right order.',
        },
      },
      { explain: { ask: 'Explain which forms of querer and poder change their stem, and which do not.', look: ['boot', 'nosotros', 'change'], model: 'In yo, tú, él and ellos the stem changes: e to ie, o to ue. Nosotros and vosotros stay outside the boot, with the stem unchanged.' } },
      { pause: '¿Preguntas? Any questions about the boot or about tener que? Ask me — hold V to talk, or type it.' },
      { say: 'Want, can and must: now you can say yes, no, or not now, and why. Next class takes you to a station and a hotel.' },
    ],
    recap: [
      'Querer: quiero, quieres, quiere, queremos, queréis, quieren. Poder: puedo, puedes, puede, podemos, podéis, pueden.',
      'Four forms change the stem and nosotros does not: the boot. Querer is e to ie, poder is o to ue.',
      'Tener que + infinitive means have to: tengo que trabajar. Hay que is a general rule for anyone.',
      'An infinitive follows directly: quiero comer, puedo ir, tengo que trabajar. No a in between.',
    ],
    words: [
      { term: 'querer', means: 'to want; to love', say: 'keh-REHR' },
      { term: 'quiero', means: 'I want', say: 'KYEH-roh' },
      { term: 'quieres', means: 'you want', say: 'KYEH-rehs' },
      { term: 'poder', means: 'can, to be able', say: 'poh-DEHR' },
      { term: 'puedo', means: 'I can', say: 'PWEH-doh' },
      { term: 'puedes', means: 'you can', say: 'PWEH-dehs' },
      { term: 'tener que', means: 'to have to', say: 'teh-NEHR keh' },
      { term: 'tengo que', means: 'I have to', say: 'TEHN-goh keh' },
      { term: 'hay que', means: 'one has to', say: 'eye keh' },
      { term: 'ahora', means: 'now', say: 'ah-OH-rah' },
      { term: 'pero', means: 'but', say: 'PEH-roh' },
      { term: 'ayudar', means: 'to help', say: 'ah-yoo-DAHR' },
    ],
    homework: {
      deed: 'Write and say ten sentences using want, can and must about your real week',
      how: 'Write ten sentences about your real week in Spanish: four with quiero or quieres, three with puedo or no puedo, and three with tengo que. At least two must use a plural form (queremos, podemos, tenemos que). Read them aloud, then check each stem against a conjugation table.',
      link: 'https://www.spanishdict.com',
    },
  },
];

export const EXAM = [
  {
    ask: 'A jacket costs 500 euros. How does the seller say it?',
    replies: ['cincocientos euros', 'quinientas euros', 'quinientos euros', 'quininientos euros'],
    right: 2,
    why: 'Five hundred is irregular: quinientos. Euros is masculine, so quinientos, not quinientas.',
  },
  {
    ask: 'You are at a shop and want to ask permission to pay by card. Which question is right?',
    replies: ['¿Puedo pagar con tarjeta?', '¿Podo pagar con tarjeta?', '¿Puedemos pagar con tarjeta?', '¿Quiero pagar a tarjeta?'],
    right: 0,
    why: '¿Puedo + infinitive? asks permission: may I? Podo and puedemos are boot-verb mistakes, and quiero is a statement of what you want.',
  },
  {
    ask: 'Which phrase is correct for “two red shirts”? Camisa is feminine.',
    replies: ['dos camisas rojos', 'dos camisa roja', 'dos camisas rojo', 'dos camisas rojas'],
    right: 3,
    why: 'The color follows the noun and matches it in gender and number: camisas rojas.',
  },
  {
    ask: 'You want to ask how much the strawberries (las fresas) cost. Which question is right?',
    replies: ['¿Cuánto cuesta las fresas?', '¿Cuánto cuestan las fresas?', '¿Cuántos cuestan las fresas?', '¿Cuánto son costar las fresas?'],
    right: 1,
    why: 'Fresas is plural, so the verb is plural: ¿Cuánto cuestan las fresas? Cuesta is for one thing.',
  },
  {
    ask: 'Fill the gap: “La farmacia está al lado ___ banco.”',
    replies: ['de', 'del', 'de el', 'al'],
    right: 1,
    why: 'De and el always join into del: al lado del banco.',
  },
  {
    ask: 'You wonder whether there is any bakery near this street. Which question fits?',
    replies: ['¿Hay una panadería por aquí?', '¿Dónde está una panadería?', '¿Estás una panadería?', '¿Cómo está la panadería?'],
    right: 0,
    why: '¿Hay …? asks whether something exists. ¿Dónde está? asks where a particular thing is.',
  },
  {
    ask: 'A passerby says: “Tome la primera calle a la izquierda y cruce la plaza.” What do you do?',
    replies: ['Take the first street on the right, then stop', 'Take the second street on the left', 'Cross the plaza, then take the first street on the right', 'Take the first street on the left, then cross the plaza'],
    right: 3,
    why: 'Tome la primera calle a la izquierda is take the first street on the left, and cruce la plaza is cross the square.',
  },
  {
    ask: 'Which sentence says “We are going to eat at two”?',
    replies: ['Vamos comer a las dos.', 'Voy a comer a las dos.', 'Vamos a comer a las dos.', 'Vamos a comemos a las dos.'],
    right: 2,
    why: 'We are going to is vamos a, followed by the infinitive: vamos a comer. Voy would be I, and the a cannot be left out.',
  },
  {
    ask: 'A Spanish invitation says the dinner is on 3/9. Which date is that?',
    replies: ['March 9', 'September 3', 'March 3', 'September 9'],
    right: 1,
    why: 'The day comes first in Spanish dates: 3/9 is el tres de septiembre, September 3.',
  },
  {
    ask: 'How do you say “I want to go, but I have to work”?',
    replies: ['Quiero ir, pero tengo trabajar.', 'Quiero a ir, pero tener que trabajar.', 'Quiero ir, pero tengo que trabajar.', 'Quieres ir, pero tengo que trabajo.'],
    right: 2,
    why: 'Quiero + infinitive is I want to go, and tengo que + infinitive is I have to work. The que cannot be dropped.',
  },
];
