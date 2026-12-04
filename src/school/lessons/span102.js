// SPAN 102 — Everyday Life. Professor Soledad Villaseñor, the Patio Room, the
// Spanish House (Manytongues, the Language Campus). The room speaks es-ES.
// The second Spanish class: family with tener, el/la and mi/tu/su; ordering at a
// café with quisiera, para mí and gustar; the time and the days of the week; and
// the present tense of regular -ar, -er and -ir verbs for a daily routine. The
// stations: the demonstration table (0), the café table with Joaquín the waiter
// (1), the market stall with Doña Carmen (2).
//
// Pronunciation lines ("say") follow SPAN 101: the stressed syllable in capitals,
// ah eh ee oh oo for the vowels, rr for a rolled r, and the s sound for c and z
// as in Latin America and the U.S. The shape of all of it is in ./index.js.

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'span102-1',
    title: 'Mi familia: tener, el and la, and whose is whose',
    minutes: 13,
    goals: [
      'Say who is in your family with tener and the family words',
      'Choose el, la, los, las, un and una to match the noun',
      'Use mi, tu and su so that they agree with the thing owned',
    ],
    steps: [
      {
        say: '¡Hola otra vez! Welcome back to the Patio Room. Today you talk about the people closest to you: your family.',
        board: {
          title: 'SPAN 102 · Lesson 1: Mi familia',
          lines: [
            'tener: to have',
            'The family words',
            'el, la, los, las · un, una',
            'mi, tu, su: whose is whose',
          ],
        },
      },
      { say: 'The verb you need is tener, to have. You met it in SPAN 101 with ages: tengo veinte años. It is irregular, so learn the forms as a set.' },
      {
        say: 'Look at the board. The yo form is tengo, with a g. Most of the others change the e to ie. Only nosotros and vosotros stay plain.',
        board: {
          title: 'tener — to have',
          lines: [
            'yo tengo            nosotros tenemos',
            'tú tienes           vosotros tenéis (Spain)',
            'él, ella, usted tiene',
            'ellos, ellas, ustedes tienen',
            'Tengo dos hermanos. · ¿Tienes hijos?',
          ],
        },
      },
      { phrase: { text: 'Tengo dos hermanos.', say: 'TEHN-goh dohs ehr-MAH-nohs', means: 'I have two brothers (or siblings).' } },
      { speak: { text: 'Tengo dos hermanos.', say: 'TEHN-goh dohs ehr-MAH-nohs', means: 'I have two brothers (or siblings).' } },
      { say: 'Spanish also uses tener for age: tengo veinte años, literally I have twenty years. Do not use ser for age; soy veinte años is wrong.' },
      { phrase: { text: '¿Cuántos años tienes? Tengo veinte años.', say: 'KWAHN-tohs AH-nyohs TYEH-nehs. TEHN-goh BAYN-teh AH-nyohs', means: 'How old are you? I am twenty.' } },
      { speak: { text: 'Tengo veinte años.', say: 'TEHN-goh BAYN-teh AH-nyohs', means: 'I am twenty years old.' } },
      {
        check: {
          ask: 'Fill the gap: “Mi madre ___ cuarenta y ocho años.”',
          replies: ['tengo', 'tienes', 'tiene', 'tenemos'],
          right: 2,
          why: 'Mi madre is she, so the verb is tiene. Tengo is I, tienes is you (tú), and tenemos is we.',
        },
      },
      {
        say: 'Now the people. Spanish has a word for each, and most pairs change only the last letter: o for a man, a for a woman.',
        board: {
          title: 'La familia',
          lines: [
            'el padre · la madre        los padres = parents',
            'el hermano · la hermana    los hermanos = siblings',
            'el hijo · la hija          los hijos = children',
            'el abuelo · la abuela      el tío · la tía',
            'el primo · la prima        (cousins)',
          ],
        },
      },
      { phrase: { text: 'Mi madre se llama Rosa.', say: 'mee MAH-dreh seh YAH-mah RROH-sah', means: 'My mother’s name is Rosa.' } },
      { say: 'Notice se llama, from SPAN 101: my mother is called Rosa. And los hermanos can mean brothers or brothers and sisters together.' },
      { say: 'Mamá and papá are the everyday words for mom and dad. Madre and padre are a little more formal, and they are what you see on forms.' },
      { phrase: { text: '¿Tienes hermanos?', say: 'TYEH-nehs ehr-MAH-nohs', means: 'Do you have brothers or sisters?' } },
      { say: 'A question is just a statement with ¿ and ? and a rising voice. No extra word needed.' },
      { speak: { text: 'No tengo hermanos. Soy hijo único.', say: 'noh TEHN-goh ehr-MAH-nohs. soy EE-hoh OO-nee-koh', means: 'I have no siblings. I am an only child (a man).' } },
      {
        say: 'Every Spanish noun is masculine or feminine, and the little word before it must match. That word is the article.',
        board: {
          title: 'el, la, un, una',
          lines: [
            'the:  el (masc.)  la (fem.)  los (masc. pl.)  las (fem. pl.)',
            'a:    un (masc.)  una (fem.)',
            'el padre · los padres · la tía · las tías',
            'Mostly -o is masculine and -a is feminine.',
            'Plural: add -s after a vowel, -es after a consonant',
          ],
        },
      },
      {
        check: {
          ask: 'Which one means “the sisters”?',
          replies: ['los hermanas', 'las hermanas', 'las hermano', 'la hermanas'],
          right: 1,
          why: 'Hermanas is feminine and plural, so the article is las, and everything matches: las hermanas.',
        },
      },
      { say: 'Careful with one tiny mark. El without an accent is the. Él with an accent is he. Tu without an accent is your; tú with one is you.' },
      {
        say: 'To say whose, use mi, tu and su. They match the thing owned, not the owner: mi hermano, but mis hermanos when there is more than one.',
        board: {
          title: 'Whose is whose',
          lines: [
            'mi, mis = my          mi madre · mis padres',
            'tu, tus = your        tu hermano · tus tíos',
            'su, sus = his, her, your (usted), their',
            'nuestro, nuestra = our   nuestra familia',
            'The word agrees with the thing: su hermana, sus hermanas',
          ],
        },
      },
      {
        check: {
          ask: 'María talks about her sisters. How does she say “her sisters”?',
          replies: ['su hermanas', 'sus hermano', 'sus hermanas', 'tus hermanas'],
          right: 2,
          why: 'Su has no gender, but it adds -s when the thing owned is plural, and hermanas is plural: sus hermanas. Tus would mean your sisters.',
        },
      },
      { say: 'Nuestro and nuestra mean our, and they match the thing owned too: nuestro padre, nuestra familia. If su is unclear, say de él or de ella.' },
      {
        lab: {
          title: 'Reading a family tree',
          at: 0,
          intro: 'Come to the demonstration table. I have drawn a family tree on a card: Rosa and Luis, and their children Pablo and Lucía.',
          steps: [
            { do: 'Read the top of the tree', see: 'Rosa and Luis are the parents. Under them hang Pablo, nineteen, and Lucía, fifteen. Beside Luis stands his own mother, Elena.' },
            {
              do: 'Say who Rosa is to Pablo',
              ask: 'Pablo points at Rosa and says: “Rosa es ___.”',
              replies: ['mi hermana', 'mi madre', 'mi abuela'],
              right: 1,
              why: 'Rosa is Pablo’s mother: Rosa es mi madre. He is the one speaking, so he says mi.',
            },
            {
              do: 'Say who Lucía is to Pablo',
              ask: 'Pablo points at Lucía and says: “Lucía es ___.”',
              replies: ['mi hermana', 'mi hermano', 'su hermana'],
              right: 0,
              why: 'Lucía is a girl, so hermana, and Pablo speaks about his own sister, so mi. Su hermana would be someone else’s sister.',
            },
            {
              do: 'Say who Elena is to Lucía',
              ask: 'Lucía points at Luis’s mother and says: “Elena es ___.”',
              replies: ['mi tía', 'mi madre', 'mi abuela'],
              right: 2,
              why: 'Elena is her father’s mother: mi abuela. The tree shows it from Lucía’s side.',
            },
            {
              do: 'Ask Luis about children',
              ask: 'Luis is older and a stranger to you. Which question is polite?',
              replies: ['¿Tienes hijos?', '¿Tiene hijos?', '¿Tengo hijos?'],
              right: 1,
              why: 'A polite question to an older stranger uses usted, and usted takes tiene: ¿Tiene hijos?',
            },
          ],
          record: 'Draw your own family tree and label each person with mi madre, mi hermano and so on.',
          after: 'Good. A family tree is how Spanish speakers often start a long conversation. Now you can too.',
        },
      },
      { translate: { ask: 'Write in Spanish: I have two sisters.', accept: ['Tengo dos hermanas.', 'Yo tengo dos hermanas.'], hint: 'tener, yo form, then dos …' } },
      { translate: { ask: 'Write in Spanish: my brothers', accept: ['mis hermanos'], hint: 'Plural, so mis.' } },
      {
        listen: {
          text: 'Mi abuela tiene setenta años.',
          ask: 'Who is seventy years old?',
          replies: ['My grandmother', 'My mother', 'My aunt'],
          right: 0,
          why: 'Abuela is grandmother, and tiene setenta años says she is seventy. Madre is mother and tía is aunt.',
        },
      },
      { note: { prompt: 'In your own words: how do tengo, mi and la madre show who and what? Then write two sentences about your own family.', example: 'Tengo una hermana. Mi madre se llama Ana.' } },
      { pause: '¿Preguntas? Any questions about family words, el and la, or mi and su? Ask me — hold V to talk, or type it.' },
      { say: 'Say your family aloud tonight, even to the wall. Tengo, tienes, tiene: a verb you use every day.' },
    ],
    recap: [
      'Tener is irregular: tengo, tienes, tiene, tenemos, tenéis, tienen. It also says age: tengo veinte años.',
      'Family words change -o to -a for women: hermano, hermana. Los hermanos can mean siblings.',
      'Articles match the noun: el, la, los, las; un, una. Plural adds -s or -es.',
      'Mi, tu, su agree with the thing owned: mi hermano, mis hermanos, su hermana, sus hermanas.',
    ],
    words: [
      { term: 'tener', means: 'to have', say: 'teh-NEHR' },
      { term: 'tengo', means: 'I have', say: 'TEHN-goh' },
      { term: 'tiene', means: 'he, she has; you (formal) have', say: 'TYEH-neh' },
      { term: 'la familia', means: 'the family', say: 'lah fah-MEE-lyah' },
      { term: 'la madre', means: 'the mother', say: 'lah MAH-dreh' },
      { term: 'el padre', means: 'the father', say: 'ehl PAH-dreh' },
      { term: 'los padres', means: 'the parents', say: 'lohs PAH-drehs' },
      { term: 'el hermano', means: 'the brother', say: 'ehl ehr-MAH-noh' },
      { term: 'la hermana', means: 'the sister', say: 'lah ehr-MAH-nah' },
      { term: 'el abuelo', means: 'the grandfather', say: 'ehl ah-BWEH-loh' },
      { term: 'la abuela', means: 'the grandmother', say: 'lah ah-BWEH-lah' },
      { term: 'el tío', means: 'the uncle', say: 'ehl TEE-oh' },
      { term: 'la prima', means: 'the female cousin', say: 'lah PREE-mah' },
    ],
    homework: {
      deed: 'Introduce your family out loud in Spanish to someone or something',
      how: 'On paper, draw your family tree with at least six people. Under each, write one sentence in Spanish: “Mi tío se llama Tom. Tiene cuarenta años.” Then say the whole tree aloud, to a friend, a pet or a mirror, and check each family word and article on SpanishDict.',
      link: 'https://www.spanishdict.com',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'span102-2',
    title: 'En el café: para mí…, me gusta and the menu',
    minutes: 13,
    goals: [
      'Order a drink and a bite politely, for yourself and for someone else',
      'Say what you like and do not like with me gusta and me gustan',
      'Read a short café menu and ask for the check',
    ],
    steps: [
      {
        say: '¡Buenas tardes! Today we go to the café. Ordering is one of the first things a traveler does, and one of the easiest to get right.',
        board: {
          title: 'SPAN 102 · Lesson 2: En el café',
          lines: [
            'Ordering politely',
            'Para mí… · para ti · para él',
            'Me gusta, me gustan: what you like',
            'The menu, and the check',
          ],
        },
      },
      {
        say: 'Here is a small menu. You will see it, with small differences, in cafés in every Spanish-speaking country.',
        board: {
          title: 'El menú',
          lines: [
            'un café solo (espresso) · un café con leche',
            'un té · un zumo de naranja · un vaso de agua',
            'un bocadillo (sandwich) · una tostada (toast)',
            'una tortilla (in Spain: a potato omelet) · un helado',
            'Latin America: jugo for zumo, sándwich for bocadillo',
          ],
        },
      },
      { say: 'Careful with tortilla. In Spain it is a thick potato omelet. In Mexico it is a thin flat bread for tacos. Same word, two foods.' },
      { phrase: { text: 'Quisiera un café con leche, por favor.', say: 'kee-SYEH-rah oon kah-FEH kohn LEH-cheh, pohr fah-BOHR', means: 'I would like a coffee with milk, please.' } },
      { say: 'Quisiera means I would like. It is softer and more polite than quiero, I want. Learn it as one chunk; its grammar can wait.' },
      { speak: { text: 'Quisiera un café con leche, por favor.', say: 'kee-SYEH-rah oon kah-FEH kohn LEH-cheh, pohr fah-BOHR', means: 'I would like a coffee with milk, please.' } },
      {
        check: {
          ask: 'The waiter asks what you want. Which answer is a polite order?',
          replies: ['Me gusta un té.', 'Dame un té.', 'Quisiera un té, por favor.'],
          right: 2,
          why: 'Quisiera … por favor is polite. Dame is a bare command, and me gusta says you like tea but does not order it.',
        },
      },
      {
        say: 'To order for a group, use para plus a pronoun. Mí has an accent here. It is a different word from mi, my, and the accent keeps them apart.',
        board: {
          title: 'Para mí, para ti, para él',
          lines: [
            'para mí = for me          para nosotros = for us',
            'para ti = for you         para ella = for her',
            'para él = for him         para usted = for you (formal)',
            'Para mí, un café. Para ella, un té.',
            'Gracias → De nada (you’re welcome)',
          ],
        },
      },
      { phrase: { text: 'Para mí, un café solo. Para ella, un té.', say: 'PAH-rah MEE, oon kah-FEH SOH-loh. PAH-rah EH-yah, oon TEH', means: 'For me, an espresso. For her, a tea.' } },
      { phrase: { text: '¿Qué desea?', say: 'keh deh-SEH-ah', means: 'What would you like? (formal)' } },
      { say: 'A waiter says ¿Qué desea? to a stranger and ¿Qué te pongo? to someone he knows. Both mean what can I get you? Answer either one the same way.' },
      { speak: { text: 'La cuenta, por favor.', say: 'lah KWEHN-tah, pohr fah-BOHR', means: 'The check, please.' } },
      { say: 'In Spain, solo is black espresso, cortado has a little milk, and con leche is about half milk. Other countries name their coffees differently.' },
      {
        say: 'Now what you like. Spanish does not say I like coffee. It says the coffee pleases me: me gusta el café.',
        board: {
          title: 'Me gusta, me gustan',
          lines: [
            'me gusta el café          (one thing: gusta)',
            'me gustan las tostadas    (many things: gustan)',
            'me gusta cantar           (a verb: always gusta)',
            'te gusta = you like · le gusta = he, she likes',
            'No me gusta el té. · ¿Te gusta el helado?',
          ],
        },
      },
      { say: 'The thing you like is the subject, so gusta or gustan depends on that thing, not on you. One thing, gusta. Two or more, gustan.' },
      { say: 'Say me gusta el café, not me gusta café. For a thing you like in general, Spanish keeps the article: el, la, los or las.' },
      { speak: { text: 'Me gusta el café, pero no me gusta el té.', say: 'meh GOOS-tah ehl kah-FEH, PEH-roh noh meh GOOS-tah ehl TEH', means: 'I like coffee, but I do not like tea.' } },
      { say: 'Check tipping before you travel. In Spain a small tip is optional. In many Latin American countries about ten percent is usual. Ask locally.' },
      { phrase: { text: 'Me gustan las tostadas. A mí también.', say: 'meh GOOS-tahn lahs tohs-TAH-dahs. ah MEE tahm-BYEHN', means: 'I like toast. Me too.' } },
      {
        check: {
          ask: 'Fill the gap: “Me ___ los helados.”',
          replies: ['gusta', 'gustan', 'gusto', 'gustas'],
          right: 1,
          why: 'Los helados is plural, so the verb is gustan. Gusto and gustas are not the right forms with me here.',
        },
      },
      {
        lab: {
          title: 'Ordering with Joaquín',
          at: 1,
          intro: 'Come to the café table. Joaquín is wiping it down with a towel. Order a drink, then pay. Use what we just learned.',
          steps: [
            { do: 'Sit down at the table', see: 'Joaquín flips his towel over his shoulder: “¡Hola, buenas! ¿Qué te pongo?” That means: what can I get you?' },
            {
              do: 'Order a coffee with milk',
              ask: 'Which is the best way to order it?',
              replies: ['Dame un café con leche.', 'Quisiera un café con leche, por favor.', 'Me gusta un café con leche.'],
              right: 1,
              why: 'Quisiera … por favor is polite. Dame is too blunt, and me gusta tells him a fact instead of ordering.',
            },
            {
              do: 'Order for your friend',
              ask: 'Your friend wants tea. Joaquín says “¿Y para él?” You answer:',
              replies: ['Para mí, un té.', 'Para él, un té.', 'Para él, una té.'],
              right: 1,
              why: 'Para él means for him. Té is masculine, so un té. Para mí would be for you.',
            },
            { do: 'Answer his question about food', see: 'Joaquín asks: “¿Te gustan las tostadas?” You say “Sí, me gustan.” Tostadas is plural, so both question and answer use gustan.' },
            { do: 'Ask for the check', see: 'You say “La cuenta, por favor.” He nods: “Enseguida,” which means right away. You say “Gracias” and he answers “De nada.”' },
          ],
          record: 'Write your own café order: one drink, one thing to eat, and one thing on the menu you do not like.',
          after: 'That is a whole café visit. The same few phrases work in a hundred cafés. Joaquín says you are a regular already.',
        },
      },
      { translate: { ask: 'Write in Spanish: I like the coffee.', accept: ['Me gusta el café.'], hint: 'me gusta + el café' } },
      { translate: { ask: 'Write in Spanish: A coffee with milk, please.', accept: ['Un café con leche, por favor.', 'Un café con leche por favor.', 'Un café con leche.'], hint: 'un … con … , por favor' } },
      {
        listen: {
          text: '¿Qué desea?',
          ask: 'What is the waiter asking?',
          replies: ['What would you like?', 'How much is it?', 'Where is the check?'],
          right: 0,
          why: '¿Qué desea? is the formal way to ask what you would like. It is what a waiter says as he arrives at your table.',
        },
      },
      { explain: { ask: 'Explain how you decide between me gusta and me gustan.', look: ['thing', 'plural', 'subject'], model: 'The thing you like is the subject. One thing, or a verb like cantar, takes gusta. Two or more things take gustan.' } },
      { pause: '¿Preguntas? Any questions about the menu, quisiera or gustar? Ask me — hold V to talk, or type it.' },
      { say: 'Next time you are in a café, order in Spanish even if the waiter answers in English. That is how it sticks.' },
    ],
    recap: [
      'Order politely: Quisiera un café con leche, por favor. Say gracias, and answer thanks with de nada.',
      'Para mí, para ti, para él, para ella: mí has an accent to tell it from mi, my.',
      'Me gusta + one thing or a verb; me gustan + more than one thing. The thing liked decides.',
      'Tortilla means a potato omelet in Spain and a flat bread in Mexico. Zumo and jugo both mean juice.',
    ],
    words: [
      { term: 'quisiera', means: 'I would like', say: 'kee-SYEH-rah' },
      { term: 'por favor', means: 'please', say: 'pohr fah-BOHR' },
      { term: 'para mí', means: 'for me', say: 'PAH-rah MEE' },
      { term: 'me gusta', means: 'I like it (it pleases me)', say: 'meh GOOS-tah' },
      { term: 'me gustan', means: 'I like them', say: 'meh GOOS-tahn' },
      { term: 'el café con leche', means: 'coffee with milk', say: 'ehl kah-FEH kohn LEH-cheh' },
      { term: 'el té', means: 'tea', say: 'ehl TEH' },
      { term: 'el zumo', means: 'juice (Spain)', say: 'ehl SOO-moh' },
      { term: 'el bocadillo', means: 'sandwich (Spain)', say: 'ehl boh-kah-DEE-yoh' },
      { term: 'la tostada', means: 'toast', say: 'lah tohs-TAH-dah' },
      { term: 'el helado', means: 'ice cream', say: 'ehl eh-LAH-doh' },
      { term: 'la cuenta', means: 'the check, the bill', say: 'lah KWEHN-tah' },
      { term: 'de nada', means: 'you’re welcome', say: 'deh NAH-dah' },
    ],
    homework: {
      deed: 'Order a drink in Spanish, out loud, with the full polite phrase',
      how: 'Pick a real place: a café, or just your own kitchen with a friend playing waiter. Order one drink and one snack with “Quisiera … por favor.” Then write six “me gusta” or “me gustan” sentences about foods you really like and dislike, and check each with SpanishDict.',
      link: 'https://www.spanishdict.com',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'span102-3',
    title: '¿Qué hora es? Hours, days and the week',
    minutes: 13,
    goals: [
      'Tell the time on the hour, the quarter, the half and in between',
      'Ask when something happens and say it with a las',
      'Name the seven days of the week and say on Monday or on Mondays',
    ],
    steps: [
      {
        say: '¡Buenos días! Time is a fine place to practice your numbers. Today you say what time it is, and what day.',
        board: {
          title: 'SPAN 102 · Lesson 3: ¿Qué hora es?',
          lines: [
            'Es la una · Son las dos',
            'y cuarto · y media · menos cuarto',
            'A las ocho: when things happen',
            'The seven days',
          ],
        },
      },
      { say: 'To ask the time, say ¿Qué hora es? Hora is feminine, and that gives you the little word before each hour: la or las.' },
      { phrase: { text: '¿Qué hora es?', say: 'keh OH-rah ehs', means: 'What time is it?' } },
      {
        say: 'One o’clock is singular, so it is es la una. Every other hour is plural: son las dos, las tres, las cuatro.',
        board: {
          title: 'On the hour',
          lines: [
            'Es la una.            (1:00)',
            'Son las dos.          (2:00)',
            'Son las doce.         (12:00)',
            'en punto = exactly: Son las tres en punto.',
            'el mediodía = noon · la medianoche = midnight',
          ],
        },
      },
      { phrase: { text: 'Es la una. Son las dos.', say: 'ehs lah OO-nah. sohn lahs DOHS', means: 'It is one o’clock. It is two o’clock.' } },
      { speak: { text: 'Son las cinco en punto.', say: 'sohn lahs SEEN-koh ehn POON-toh', means: 'It is five o’clock sharp.' } },
      {
        say: 'Minutes after the hour use y, and. Minutes before the next hour use menos, minus. The quarter and the half have their own words.',
        board: {
          title: 'Minutes',
          lines: [
            'Son las tres y cuarto.        3:15',
            'Son las tres y media.         3:30',
            'Son las cuatro menos cuarto.  3:45',
            'Son las tres y diez.          3:10',
            'Son las cuatro menos veinte.  3:40',
          ],
        },
      },
      { say: 'Think of it as a clock face. Up to the half, y plus the minutes. After the half, the next hour menos what is missing.' },
      { say: 'It is y media, not y medio, because media agrees with hora, which is feminine. Cuarto means quarter, and stays the same.' },
      { phrase: { text: 'Son las nueve menos cuarto.', say: 'sohn lahs NWEH-beh MEH-nohs KWAHR-toh', means: 'It is a quarter to nine (8:45).' } },
      {
        check: {
          ask: 'It is 1:30. Which sentence is right?',
          replies: ['Son la una y media.', 'Es la una y media.', 'Son las unas y media.'],
          right: 1,
          why: 'One o’clock is singular, so the whole phrase is singular: Es la una y media. Everything from two on is son las.',
        },
      },
      {
        say: 'To say when something happens, use a las, at. The class is at ten: la clase es a las diez. You can add the part of the day.',
        board: {
          title: 'When? A las…',
          lines: [
            '¿A qué hora es la clase?   (At what time is class?)',
            'La clase es a las diez.    · a la una (at one)',
            'de la mañana = a.m. · de la tarde = p.m. · de la noche',
            'Tengo clase a las nueve de la mañana.',
            'Spain uses the 24-hour clock for timetables.',
          ],
        },
      },
      { phrase: { text: '¿A qué hora es la clase?', say: 'ah keh OH-rah ehs lah KLAH-seh', means: 'What time is the class?' } },
      { speak: { text: 'La clase es a las diez de la mañana.', say: 'lah KLAH-seh ehs ah lahs DYEHS deh lah mah-NYAH-nah', means: 'The class is at ten in the morning.' } },
      { say: 'De la mañana is until noon. De la tarde runs to dusk, and de la noche after dark. The small hours, one to five, are de la madrugada.' },
      {
        say: 'Now the days. They are not capitalized in Spanish, and they are all masculine. The week begins on Monday on most Spanish calendars.',
        board: {
          title: 'Los días de la semana',
          lines: [
            'lunes · martes · miércoles · jueves',
            'viernes · sábado · domingo',
            'el fin de semana = the weekend',
            'hoy es lunes · mañana es martes',
            '¿Qué día es hoy?',
          ],
        },
      },
      { phrase: { text: 'Hoy es martes. Mañana es miércoles.', say: 'oy ehs MAHR-tehs. mah-NYAH-nah ehs MYEHR-koh-lehs', means: 'Today is Tuesday. Tomorrow is Wednesday.' } },
      { speak: { text: '¿Qué día es hoy? Hoy es sábado.', say: 'keh DEE-ah ehs OY. oy ehs SAH-bah-doh', means: 'What day is it today? Today is Saturday.' } },
      { say: 'Mañana means both tomorrow and morning. Mañana por la mañana is tomorrow morning. The words around it tell you which one you mean.' },
      { say: 'For on a day, use el: el lunes is one particular Monday, usually the next. For every Monday, use los: los lunes. Lunes to viernes do not change.' },
      {
        check: {
          ask: 'You go to the gym every Wednesday. How do you say “on Wednesdays”?',
          replies: ['el miércoles', 'los miércoles', 'a los miércoles'],
          right: 1,
          why: 'Every Wednesday is los miércoles. El miércoles is one particular Wednesday, usually the next one.',
        },
      },
      {
        lab: {
          title: 'The brass clock',
          at: 0,
          intro: 'Come to the demonstration table. This brass clock has movable hands. I set a time, and you say it in Spanish.',
          steps: [
            { do: 'Set the clock to 1:00', see: 'The hands point to one. Only this hour is singular, so you say: “Es la una.” Every other hour is plural: son las dos, son las tres.' },
            {
              do: 'Set it to 3:15',
              ask: 'What time is it?',
              replies: ['Son las tres y cuarto.', 'Son las cuatro y cuarto.', 'Es la tres y cuarto.'],
              right: 0,
              why: 'The minute hand is on the quarter after three: Son las tres y cuarto. Plural, because it is three.',
            },
            {
              do: 'Set it to 7:30',
              ask: 'What time is it?',
              replies: ['Son las ocho y media.', 'Son las siete y media.', 'Son las siete menos media.'],
              right: 1,
              why: 'Half past seven is Son las siete y media. Media is half, and you never use menos with it.',
            },
            {
              do: 'Set it to 8:45',
              ask: 'Which sentence matches the clock?',
              replies: ['Son las ocho y cuarto.', 'Son las ocho menos cuarto.', 'Son las nueve menos cuarto.'],
              right: 2,
              why: 'At 8:45 there is a quarter hour missing before nine: Son las nueve menos cuarto. (Ocho y cuarenta y cinco is also understood.)',
            },
            { do: 'Ask when the class begins', see: 'The professor taps the schedule: “La clase es a las diez de la mañana.” For an event you say a las, not son las: a las diez.' },
          ],
          record: 'Write your own day in Spanish: three things you do and the time of each, using a las.',
          after: 'Now you can read any clock and make any appointment. That alone opens a lot of Spanish.',
        },
      },
      { translate: { ask: 'Write in Spanish: It is three thirty.', accept: ['Son las tres y media.', 'Son las tres y treinta.'], hint: 'son las … y media' } },
      { translate: { ask: 'Write in Spanish: Today is Friday.', accept: ['Hoy es viernes.'], hint: 'hoy es …' } },
      {
        listen: {
          text: 'Son las cinco y cuarto.',
          ask: 'What time is it?',
          replies: ['4:45', '5:15', '5:45'],
          right: 1,
          why: 'Cinco is five, and y cuarto adds a quarter hour: 5:15. A quarter to five would be las cinco menos cuarto.',
        },
      },
      { explain: { ask: 'Explain when you say es la and when you say son las.', look: ['one', 'singular', 'plural'], model: 'Es la is only for one o’clock, which is singular: es la una. Every other hour is plural: son las dos, son las tres.' } },
      { pause: '¿Preguntas? Any questions about the clock or the days? Ask me — hold V to talk, or type it.' },
      { say: 'Say the time aloud every time you look at a clock today. In a week you will do it without thinking.' },
    ],
    recap: [
      'Es la una is singular. Every other hour is plural: son las dos, son las tres.',
      'After the hour use y; before the next hour use menos. Cuarto is a quarter, media a half.',
      'Say when with a las: la clase es a las diez. Add de la mañana, de la tarde or de la noche.',
      'Days are lowercase and masculine. El lunes is one Monday; los lunes is every Monday.',
    ],
    words: [
      { term: 'la hora', means: 'the hour; the time', say: 'lah OH-rah' },
      { term: 'y cuarto', means: 'quarter past', say: 'ee KWAHR-toh' },
      { term: 'y media', means: 'half past', say: 'ee MEH-dyah' },
      { term: 'menos cuarto', means: 'quarter to', say: 'MEH-nohs KWAHR-toh' },
      { term: 'en punto', means: 'on the dot', say: 'ehn POON-toh' },
      { term: 'lunes', means: 'Monday', say: 'LOO-nehs' },
      { term: 'martes', means: 'Tuesday', say: 'MAHR-tehs' },
      { term: 'miércoles', means: 'Wednesday', say: 'MYEHR-koh-lehs' },
      { term: 'jueves', means: 'Thursday', say: 'HWEH-behs' },
      { term: 'viernes', means: 'Friday', say: 'BYEHR-nehs' },
      { term: 'sábado', means: 'Saturday', say: 'SAH-bah-doh' },
      { term: 'domingo', means: 'Sunday', say: 'doh-MEEN-goh' },
      { term: 'el fin de semana', means: 'the weekend', say: 'ehl feen deh seh-MAH-nah' },
    ],
    homework: {
      deed: 'Write and say your own weekly schedule in Spanish',
      how: 'Take a sheet of paper and write the seven days of the week in Spanish. Under each day, write one real thing you do and its time: “Los martes tengo clase a las nueve.” Then say your week aloud, and check the days and numbers against SpanishDict.',
      link: 'https://www.spanishdict.com',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'span102-4',
    title: 'Mi día: the present tense of -ar, -er and -ir verbs',
    minutes: 14,
    goals: [
      'Build the present tense of any regular -ar, -er or -ir verb',
      'Talk about your daily routine with common verbs and times of day',
      'Say what you do not do, and how often, with no, siempre and nunca',
    ],
    steps: [
      {
        say: '¡Hola! Today is the key lesson of the class. You learn the pattern that makes most Spanish verbs work. Learn it once and you have hundreds.',
        board: {
          title: 'SPAN 102 · Lesson 4: Mi día',
          lines: [
            'Three families: -ar, -er, -ir',
            'Drop the ending, add a new one',
            'The routine: mornings, meals, work',
            'No, siempre, nunca',
          ],
        },
      },
      { say: 'A Spanish verb is named by its infinitive: hablar, to speak. To use it you drop the -ar, and add an ending that says who is acting.' },
      {
        say: 'Here is the biggest family, the -ar verbs. Take hablar. Drop -ar and you have habl-. Then add the endings.',
        board: {
          title: 'hablar — to speak (-ar)',
          lines: [
            'yo hablo           nosotros hablamos',
            'tú hablas          vosotros habláis (Spain)',
            'él, ella, usted habla',
            'ellos, ellas, ustedes hablan',
            'Endings: -o  -as  -a  -amos  -áis  -an',
          ],
        },
      },
      { phrase: { text: 'Hablo español. ¿Hablas inglés?', say: 'AH-bloh ehs-pah-NYOHL. AH-blahs een-GLEHS', means: 'I speak Spanish. Do you speak English?' } },
      { say: 'You can usually drop the pronoun. Hablo already means I speak, because the ending o says yo. Use yo only for emphasis.' },
      { say: 'Spanish has one present tense for what English splits in two. Hablo means I speak and also I am speaking. And ¿Hablas inglés? needs no do.' },
      { speak: { text: 'Trabajo por la mañana. Estudio por la noche.', say: 'trah-BAH-hoh pohr lah mah-NYAH-nah. ehs-TOO-dyoh pohr lah NOH-cheh', means: 'I work in the morning. I study at night.' } },
      {
        say: 'Second family: -er verbs. Take comer, to eat. Drop -er, add the -er endings. The yo form is still -o.',
        board: {
          title: 'comer — to eat (-er)',
          lines: [
            'yo como            nosotros comemos',
            'tú comes           vosotros coméis (Spain)',
            'él, ella, usted come',
            'ellos, ellas, ustedes comen',
            'Endings: -o  -es  -e  -emos  -éis  -en',
          ],
        },
      },
      {
        say: 'Third family: -ir verbs. Take vivir, to live. They match the -er verbs everywhere except nosotros and vosotros.',
        board: {
          title: 'vivir — to live (-ir)',
          lines: [
            'yo vivo            nosotros vivimos',
            'tú vives           vosotros vivís (Spain)',
            'él, ella, usted vive',
            'ellos, ellas, ustedes viven',
            'Endings: -o  -es  -e  -imos  -ís  -en',
          ],
        },
      },
      { phrase: { text: 'Vivimos en Chicago. ¿Dónde vives?', say: 'bee-BEE-mohs ehn chee-KAH-goh. DOHN-deh BEE-behs', means: 'We live in Chicago. Where do you live?' } },
      { phrase: { text: '¿Dónde trabajas? Trabajo en una tienda.', say: 'DOHN-deh trah-BAH-hahs. trah-BAH-hoh ehn OO-nah TYEHN-dah', means: 'Where do you work? I work in a store.' } },
      { say: 'In Spain, friends use vosotros for you all. In Latin America everyone says ustedes instead, with the same verb ending as ellos: ustedes hablan.' },
      { say: 'Try the same pattern on beber, to drink, leer, to read, and escribir, to write: bebo, leo, escribo. All three are regular.' },
      {
        check: {
          ask: 'Fill the gap: “Nosotros ___ a las dos.” (comer, to eat)',
          replies: ['como', 'comemos', 'comen'],
          right: 1,
          why: 'Nosotros takes -emos on an -er verb: comemos. Como is I, and comen is they.',
        },
      },
      {
        say: 'To make a sentence negative, put no before the verb. No trabajo los domingos. And add how often with a short word.',
        board: {
          title: 'No · and how often',
          lines: [
            'No trabajo los domingos.         (no before the verb)',
            'siempre = always · nunca = never',
            'a veces = sometimes',
            'todos los días = every day',
            'Siempre desayuno a las siete.',
          ],
        },
      },
      { say: 'Now the daily routine. These regular verbs describe most days. In Spain, lunch is often at two or three and dinner around nine or ten.' },
      {
        say: 'Here is a day. Read it as a story and notice the endings. Each sentence has one regular verb with a time.',
        board: {
          title: 'Mi día',
          lines: [
            'Desayuno a las siete. (desayunar: -ar)',
            'Trabajo de nueve a cinco.',
            'Como a las dos. (comer: -er)',
            'Estudio español por la noche.',
            'Ceno a las nueve. (cenar: -ar)',
          ],
        },
      },
      { phrase: { text: '¿A qué hora desayunas?', say: 'ah keh OH-rah deh-sah-YOO-nahs', means: 'What time do you have breakfast?' } },
      { speak: { text: 'Desayuno a las siete y como a las dos.', say: 'deh-sah-YOO-noh ah lahs SYEH-teh ee KOH-moh ah lahs DOHS', means: 'I have breakfast at seven and I eat at two.' } },
      { speak: { text: 'Siempre como a las dos. Nunca ceno tarde.', say: 'SYEHM-preh KOH-moh ah lahs DOHS. NOON-kah SEH-noh TAHR-deh', means: 'I always eat at two. I never have dinner late.' } },
      { say: 'One more chunk for the morning: me levanto a las siete, I get up at seven. It has a me in front. You will see why in later classes. Use it as is.' },
      {
        check: {
          ask: 'Which sentence is correct? You do not work on Sundays.',
          replies: ['Trabajo no los domingos.', 'No trabajo los domingos.', 'Nunca no trabajo los domingos.'],
          right: 1,
          why: 'No goes right before the verb: No trabajo los domingos. Nunca trabajo means I never work. Before the verb, nunca already makes it negative, so no “no” is added.',
        },
      },
      {
        lab: {
          title: 'Doña Carmen’s day',
          at: 2,
          intro: 'Come to the market stall. Doña Carmen is stacking crates, and she will tell you about her day. Listen for the endings.',
          steps: [
            { do: 'Ask when she opens', see: 'She sets down a crate: “Abro el puesto a las ocho de la mañana.” El puesto is the stall. Abrir is an -ir verb, and the yo form ends in -o: abro.' },
            {
              do: 'Listen to her about her family',
              ask: 'She says: “Mi hijo y yo trabajamos aquí.” Which ending shows “we”?',
              replies: ['-an', '-amos', '-as'],
              right: 1,
              why: '-amos is the nosotros ending for an -ar verb: trabajamos. Her son and she are we.',
            },
            {
              do: 'Hear about her sisters',
              ask: 'She says: “Mis hermanas ___ a las dos.” (comer) Which form?',
              replies: ['come', 'comes', 'comen'],
              right: 2,
              why: 'Mis hermanas is plural, they, so the verb takes -en: comen. Come is for one person.',
            },
            {
              do: 'Tell her what you study',
              ask: 'You say: “Yo ___ español.” (estudiar) Which form?',
              replies: ['estudias', 'estudio', 'estudia'],
              right: 1,
              why: 'Yo takes -o on every regular verb: estudio. Estudias is tú, and estudia is él or ella.',
            },
            { do: 'Ask where she lives', see: '“¿Dónde vive usted?” you ask. She answers: “Vivo cerca de la plaza.” You used vive for usted, and she used vivo for herself.' },
          ],
          record: 'Write five sentences about your own day: a verb in each of the -ar, -er and -ir families, with a time.',
          after: 'Carmen says: you speak like someone who has lived here a month. The pattern does the work for you.',
        },
      },
      { translate: { ask: 'Write in Spanish: I eat at two.', accept: ['Como a las dos.', 'Yo como a las dos.'], hint: 'comer, yo form, a las …' } },
      { translate: { ask: 'Write in Spanish: We live in Chicago.', accept: ['Vivimos en Chicago.', 'Nosotros vivimos en Chicago.'], hint: 'vivir, nosotros form' } },
      {
        listen: {
          text: 'Mi hermana estudia por la noche.',
          ask: 'When does the speaker’s sister study?',
          replies: ['In the morning', 'At night', 'In the afternoon'],
          right: 1,
          why: 'Por la noche is at night, and estudia is the she form of estudiar. It is the speaker’s sister who studies at night.',
        },
      },
      { note: { prompt: 'In your own words: how do you make a regular verb say who is acting? Give one example from each family.', example: 'hablar → hablo. comer → como. vivir → vivo.' } },
      { pause: '¿Preguntas? Any questions about the endings, or the routine verbs? Ask me — hold V to talk, or type it.' },
      { say: 'This pattern is the engine of Spanish. In the next class you use it for plans and errands.' },
    ],
    recap: [
      'Drop -ar, -er or -ir and add the ending that says who: -o for yo in all three.',
      '-ar: -o -as -a -amos -áis -an. -er: -o -es -e -emos -éis -en. -ir: like -er, but -imos and -ís.',
      'The ending shows the person, so drop the pronoun. No goes before the verb: No trabajo.',
      'Siempre, nunca, a veces and todos los días say how often. Por la mañana says when.',
    ],
    words: [
      { term: 'hablar', means: 'to speak, to talk', say: 'ah-BLAHR' },
      { term: 'trabajar', means: 'to work', say: 'trah-bah-HAHR' },
      { term: 'estudiar', means: 'to study', say: 'ehs-too-DYAHR' },
      { term: 'desayunar', means: 'to have breakfast', say: 'deh-sah-yoo-NAHR' },
      { term: 'cenar', means: 'to have dinner', say: 'seh-NAHR' },
      { term: 'comer', means: 'to eat', say: 'koh-MEHR' },
      { term: 'beber', means: 'to drink', say: 'beh-BEHR' },
      { term: 'leer', means: 'to read', say: 'leh-EHR' },
      { term: 'vivir', means: 'to live', say: 'bee-BEER' },
      { term: 'escribir', means: 'to write', say: 'ehs-kree-BEER' },
      { term: 'siempre', means: 'always', say: 'SYEHM-preh' },
      { term: 'nunca', means: 'never', say: 'NOON-kah' },
      { term: 'a veces', means: 'sometimes', say: 'ah BEH-sehs' },
    ],
    homework: {
      deed: 'Write and say ten sentences about your real daily routine in Spanish',
      how: 'Write ten sentences about a normal day of yours, at least two with each of the -ar, -er and -ir families, and give each a time or a day. Use siempre, nunca or a veces in three. Read them aloud, then check every ending with a conjugation table at SpanishDict.',
      link: 'https://www.spanishdict.com',
    },
  },
];

export const EXAM = [
  {
    ask: 'Which sentence says “She has two brothers”?',
    replies: ['Ella tienes dos hermanos.', 'Ella tiene dos hermanos.', 'Ella tengo dos hermanos.', 'Ella tenemos dos hermanos.'],
    right: 1,
    why: 'Ella takes tiene. Tienes is for tú, tengo for yo, and tenemos for nosotros.',
  },
  {
    ask: 'You talk about María’s parents. Which phrase means “her parents”?',
    replies: ['sus padres', 'su padres', 'sus padre', 'tus padres'],
    right: 0,
    why: 'Su becomes sus when the thing owned is plural, and padres is plural: sus padres. Tus padres would be your parents.',
  },
  {
    ask: 'Which phrase is correct for “the sisters”?',
    replies: ['los hermanas', 'la hermanas', 'las hermano', 'las hermanas'],
    right: 3,
    why: 'Hermanas is feminine and plural, so every word matches: las hermanas.',
  },
  {
    ask: 'At a café in Madrid you want to order a tea politely. Which sentence fits best?',
    replies: ['Dame un té.', 'Me gusta un té.', 'Quisiera un té, por favor.', 'Yo tengo un té.'],
    right: 2,
    why: 'Quisiera … por favor is the polite way to order. Dame is blunt, me gusta only says you like it, and tengo means you already have one.',
  },
  {
    ask: 'Fill the gap: “Me ___ las fresas.” (I like strawberries.)',
    replies: ['gustan', 'gusta', 'gustas', 'gusto'],
    right: 0,
    why: 'Las fresas is plural, so the verb is gustan. The thing you like decides, not you.',
  },
  {
    ask: 'It is a quarter to nine, 8:45. Which sentence is right?',
    replies: ['Son las ocho y cuarto.', 'Son las nueve menos cuarto.', 'Es la nueve menos cuarto.', 'Son las ocho menos cuarto.'],
    right: 1,
    why: 'A quarter hour is missing before nine: Son las nueve menos cuarto. Hours from two on use son las.',
  },
  {
    ask: 'It is 1:20. Which sentence is right?',
    replies: ['Son la una y veinte.', 'Son las una y veinte.', 'Es la una y veinte.', 'Es las una y veinte.'],
    right: 2,
    why: 'One o’clock is singular, so the phrase is singular too: Es la una y veinte.',
  },
  {
    ask: 'You work every Monday. How do you say “I work on Mondays”?',
    replies: ['Trabajo en lunes.', 'Trabajo los lunes.', 'Trabajo a los lunes.', 'Trabajo por lunes.'],
    right: 1,
    why: 'Los lunes means every Monday. Spanish uses no preposition before a day: trabajo los lunes.',
  },
  {
    ask: 'Fill the gap: “Nosotros ___ en Chicago.” (vivir, to live)',
    replies: ['vivo', 'vive', 'viven', 'vivimos'],
    right: 3,
    why: 'Nosotros takes -imos on an -ir verb: vivimos. Vivo is I, vive is he or she, and viven is they.',
  },
  {
    ask: 'Which sentence is correct? You do not work on Sundays.',
    replies: ['Trabajo no los domingos.', 'Trabajo los domingos no.', 'No trabajo los domingos.', 'No yo trabajo los domingos.'],
    right: 2,
    why: 'No goes right before the verb: No trabajo los domingos.',
  },
];
