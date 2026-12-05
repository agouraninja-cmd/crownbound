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
  {
    id: 'span102-5',
    title: 'Whose is whose: de, su and who is who',
    minutes: 12,
    goals: [
      'Say whose someone is with de and del, so that su is never unclear',
      'Work out how two relatives are related and say it in Spanish',
      'Check a family sentence for the three most common mistakes',
    ],
    steps: [
      {
        say: '¡Hola otra vez! In unit one you learned the family words. Today you use them until they come out on their own, and you fix the confusing su.',
        board: {
          title: 'SPAN 102 · Lesson 5: Whose is whose',
          lines: [
            'de: the owner after the thing',
            'del: de + el',
            'Older, younger, our',
            'Three mistakes to catch',
          ],
        },
      },
      {
        say: 'Family talk is mostly three things: who someone is, how old they are and how many there are. You own the words; today is about accuracy.',
      },
      {
        say: 'Su means his, her, your (usted) or their. Out of context nobody knows which. Spanish speakers fix it by naming the owner with de.',
      },
      {
        say: 'The pattern is the thing, then de, then the owner. There is no apostrophe-s in Spanish. Ana’s sister is la hermana de Ana.',
        board: {
          title: 'The owner comes after: de',
          lines: [
            'la hermana de Ana = Ana’s sister',
            'los hijos de Luis = Luis’s children',
            'el hermano de mi madre = my mother’s brother',
            'Mi tío = el hermano de mi madre',
          ],
        },
      },
      {
        say: 'The order is the reverse of English. English says Ana’s sister; Spanish says the sister of Ana. Say it in that order in your head.',
      },
      {
        phrase: {
          text: 'La hermana de Ana se llama Marta.',
          say: 'lah ehr-MAH-nah deh AH-nah seh YAH-mah MAHR-tah',
          means: 'Ana’s sister is called Marta.',
        },
      },
      {
        say: 'One small trap. De plus el melts into del: el nombre del padre, never de el. With la, los and las nothing melts: la casa de la abuela.',
        board: {
          title: 'de + el = del',
          lines: [
            'el nombre del padre (the father’s name)',
            'el hermano del profesor',
            'but: de la madre · de los padres · de las tías',
            'Only el melts. Él with an accent stays: de él',
          ],
        },
      },
      {
        say: 'You can chain them. La madre del padre de Ana is Ana’s father’s mother. Read it from the right: Ana, her father, his mother.',
      },
      {
        speak: {
          text: 'El hermano de mi madre es mi tío.',
          say: 'ehl ehr-MAH-noh deh mee MAH-dreh ehs mee TEE-oh',
          means: 'My mother’s brother is my uncle.',
        },
      },
      {
        say: 'Worked example. The card says: Rosa’s sister has two sons. I ask: what are they to Rosa’s children? Sister’s sons are cousins, so primos.',
      },
      {
        phrase: {
          text: 'Mis primos tienen doce y quince años.',
          say: 'mees PREE-mohs TYEH-nehn DOH-seh ee KEEN-seh AH-nyohs',
          means: 'My cousins are twelve and fifteen.',
        },
      },
      {
        say: 'Tener also counts people. Tengo dos hermanos and tienen tres hijos put the number first and the noun second, with no de between.',
      },
      {
        say: 'Look at the verb. Primos is plural, so it is tienen, and the possessive is mis. Subject, verb and possessive all agree.',
      },
      {
        say: 'Two more words help you place people. Mayor means older and menor means younger. They do not change for men and women.',
        board: {
          title: 'Older, younger, our',
          lines: [
            'mi hermano mayor = my older brother',
            'mi hermana menor = my younger sister',
            'nuestro, nuestra = our (one thing)',
            'nuestros, nuestras = our (many)',
          ],
        },
      },
      {
        phrase: {
          text: 'Nuestros abuelos tienen tres hijos.',
          say: 'NWEHS-trohs ah-BWEH-lohs TYEH-nehn trehs EE-hohs',
          means: 'Our grandparents have three children.',
        },
      },
      {
        phrase: {
          text: 'Mi hermano mayor tiene veinticinco años.',
          say: 'mee ehr-MAH-noh mah-YOHR TYEH-neh bayn-tee-SEEN-koh AH-nyohs',
          means: 'My older brother is twenty-five.',
        },
      },
      {
        check: {
          ask: 'You say “sus hermanas” and your listener asks “whose?” Which rewrite fixes it?',
          replies: [
            'las hermanas Carlos',
            'su hermanas de Carlos',
            'las hermanas de Carlos',
            'Carlos sus hermanas',
          ],
          right: 2,
          why: 'Name the owner after the thing with de: las hermanas de Carlos. The other versions drop the de or keep a wrong su.',
        },
      },
      {
        say: 'Now the mistakes people really make. Check every family sentence for these three, and you will catch most errors before anyone else does.',
        board: {
          title: 'Three mistakes to catch',
          lines: [
            '✗ mi hermanas   ✓ mis hermanas',
            '✗ mi madre tienes   ✓ mi madre tiene',
            '✗ soy veinte años   ✓ tengo veinte años',
            'Ask: owner, verb, number. Do they agree?',
          ],
        },
      },
      {
        say: 'When someone corrects you, do not only fix the word. Say the whole corrected sentence aloud once. Your mouth learns the pattern, not just your eye.',
      },
      {
        check: {
          ask: 'Which sentence has no mistake?',
          replies: [
            'Mi hermanas tienen veinte años.',
            'Mis hermanas tienen veinte años.',
            'Mis hermanas tiene veinte años.',
            'Mis hermanas son veinte años.',
          ],
          right: 1,
          why: 'Hermanas is plural, so mis and tienen. Age uses tener, never ser.',
        },
      },
      {
        speak: {
          text: 'Mi tío tiene cuarenta años.',
          say: 'mee TEE-oh TYEH-neh kwah-REHN-tah AH-nyohs',
          means: 'My uncle is forty years old.',
        },
      },
      {
        speak: {
          text: 'Mi hermana menor se llama Lucía.',
          say: 'mee ehr-MAH-nah meh-NOHR seh YAH-mah loo-SEE-ah',
          means: 'My younger sister is called Lucía.',
        },
      },
      {
        lab: {
          title: 'Who is who? A family puzzle',
          at: 0,
          intro: 'Come to the demonstration table. I have a card: Ana’s mother is Rosa. Rosa’s brother is Tomás. Tomás has two daughters, Eva and Mía.',
          steps: [
            {
              do: 'Read the card',
              see: 'Eva is twelve and Mía is nine. An arrow runs from Rosa to Tomás, and the label on it says “hermano”.',
            },
            {
              do: 'Name Tomás for Ana',
              ask: 'Ana says: “Tomás es ___.”',
              replies: ['mi primo', 'mi tío', 'mi padre'],
              right: 1,
              why: 'Tomás is the brother of Ana’s mother, so he is her uncle: mi tío.',
            },
            {
              do: 'Name Eva for Ana',
              ask: 'Ana says: “Eva es ___.”',
              replies: ['mi hermana', 'mi tía', 'mi prima'],
              right: 2,
              why: 'Eva is the daughter of Ana’s uncle, a girl cousin: mi prima.',
            },
            {
              do: 'Say both girls’ ages',
              ask: 'Which sentence is right?',
              replies: [
                'Eva y Mía tiene doce y nueve años.',
                'Eva y Mía tienen doce y nueve años.',
                'Eva y Mía son doce y nueve años.',
              ],
              right: 1,
              why: 'Two girls make a plural subject, so tienen. Age uses tener.',
            },
          ],
          record: 'Draw your own tree with one aunt or uncle and one cousin and write each link with de.',
          after: 'Good. Most real family talk is exactly this: who is whose, and how old.',
        },
      },
      {
        translate: {
          ask: 'Write in Spanish: Ana’s brother is my cousin.',
          accept: ['El hermano de Ana es mi primo.'],
          hint: 'el hermano de …',
        },
      },
      {
        translate: {
          ask: 'Write in Spanish: Our parents live in Ohio.',
          accept: ['Nuestros padres viven en Ohio.'],
          hint: 'nuestros, then padres.',
        },
      },
      {
        listen: {
          text: 'La hermana de Pablo tiene quince años.',
          ask: 'Who is fifteen?',
          replies: ['Pablo’s sister', 'Pablo', 'Pablo’s mother'],
          right: 0,
          why: 'La hermana de Pablo is Pablo’s sister, and she is the one who tiene quince años.',
        },
      },
      {
        note: {
          prompt: 'In your own words: when do you use de instead of su? Then write two sentences about someone else’s family with de.',
          example: 'El hermano de mi amigo se llama Leo.',
        },
      },
      {
        pause: '¿Preguntas? Any questions about de, del, mayor and menor, or the three mistakes? Hold V to talk, or type it.',
      },
    ],
    recap: [
      'Name the owner with de when su is unclear: la hermana de Ana. Spanish has no apostrophe-s.',
      'De plus el becomes del: el nombre del padre. La, los and las do not melt.',
      'Mayor is older and menor is younger. Nuestro agrees with the thing: nuestros abuelos.',
      'Check every sentence: owner, verb and number agree. Age is tener, never ser.',
    ],
    words: [
      {
        term: 'de',
        means: 'of; ’s (after the thing owned)',
        say: 'deh',
      },
      {
        term: 'del',
        means: 'of the (de + el)',
        say: 'dehl',
      },
      {
        term: 'nuestro',
        means: 'our (nuestra, nuestros, nuestras)',
        say: 'NWEHS-troh',
      },
      {
        term: 'mayor',
        means: 'older',
        say: 'mah-YOHR',
      },
      {
        term: 'menor',
        means: 'younger',
        say: 'meh-NOHR',
      },
      {
        term: 'el sobrino',
        means: 'the nephew',
        say: 'ehl soh-BREE-noh',
      },
      {
        term: 'la sobrina',
        means: 'the niece',
        say: 'lah soh-BREE-nah',
      },
      {
        term: 'el esposo',
        means: 'the husband',
        say: 'ehl ehs-POH-soh',
      },
      {
        term: 'la esposa',
        means: 'the wife',
        say: 'lah ehs-POH-sah',
      },
      {
        term: 'el nieto',
        means: 'the grandson',
        say: 'ehl NYEH-toh',
      },
    ],
    homework: {
      deed: 'Describe five relatives in Spanish with de, tener and ages',
      how: '1. Pick five relatives or friends. A TV family counts. 2. On paper, write one Spanish sentence for each: who they are to someone else, using de, and their age, using tener. 3. Check every ending against the three mistakes. 4. Read all five aloud into a voice memo on your phone and keep it.',
      link: 'https://www.spanishdict.com',
    },
  },
  {
    id: 'span102-6',
    title: 'A whole café visit, from hello to the check',
    minutes: 13,
    goals: [
      'Follow what a waiter asks you and answer in full sentences',
      'Order for two people with para mí, para ella and para él',
      'Ask for the check and work out a total from a menu',
    ],
    steps: [
      {
        say: '¡Buenas tardes! In lesson two you ordered one drink. A real visit is a short conversation, and today you take part in the whole of it.',
        board: {
          title: 'SPAN 102 · Lesson 6: A whole visit',
          lines: [
            'A table for two',
            'What the waiter asks',
            'Ordering for two',
            'The check and the total',
          ],
        },
      },
      {
        say: 'Plan the visit before you walk in: greet, get a table, order, ask for more, pay. Five moments, and each has its own short phrase.',
      },
      {
        say: 'The waiter speaks first, and he usually uses usted with a stranger. Learn to understand his five questions and the rest comes easily.',
        board: {
          title: 'What the waiter says',
          lines: [
            '¿Qué desea? = What would you like?',
            '¿Para tomar? = To drink?',
            '¿Algo más? = Anything else?',
            '¿Para llevar o aquí? = To go or here?',
          ],
        },
      },
      {
        say: 'The waiter says desea to one person and desean to two or more. Both are polite usted forms, and you only need to understand them.',
      },
      {
        phrase: {
          text: 'Buenas tardes. Una mesa para dos, por favor.',
          say: 'BWEH-nahs TAHR-dehs. OO-nah MEH-sah PAH-rah dohs, pohr fah-BOHR',
          means: 'Good afternoon. A table for two, please.',
        },
      },
      {
        say: 'To order for two, use para and a pronoun. Para mí is for me. Para él is for him and para ella is for her. Note the accent on mí.',
        board: {
          title: 'Ordering for two',
          lines: [
            'Para mí, un café solo.',
            'Para ella, un té con limón.',
            'Y para comer, una tostada.',
            'Nada más, gracias.',
          ],
        },
      },
      {
        say: 'These orders have no verb at all. Para, the item and por favor are enough. That is not rude, it is how people order every day.',
      },
      {
        phrase: {
          text: 'Para mí, un café solo. Para ella, un té.',
          say: 'PAH-rah mee, oon kah-FEH SOH-loh. PAH-rah EH-yah, oon teh',
          means: 'For me, an espresso. For her, a tea.',
        },
      },
      {
        say: 'The little word mí with an accent is me. Mi without an accent is my, as in mi madre. Same sound, and the accent tells them apart.',
      },
      {
        speak: {
          text: 'Nada más, gracias.',
          say: 'NAH-dah mahs, GRAH-syahs',
          means: 'Nothing else, thank you.',
        },
      },
      {
        say: 'If you miss what the waiter says, ask again. Say ¿Puede repetir, por favor? Asking twice is normal and polite.',
      },
      {
        phrase: {
          text: '¿Puede repetir, por favor?',
          say: 'PWEH-deh rreh-peh-TEER, pohr fah-BOHR',
          means: 'Can you repeat, please?',
        },
      },
      {
        say: 'When you finish, ask for the check with a polite request. ¿Me trae la cuenta, por favor? means Could you bring me the check, please?',
        board: {
          title: 'Asking for the check',
          lines: [
            '¿Me trae la cuenta, por favor?',
            '¿Cuánto es? = How much is it?',
            'Está muy rico. = It is very tasty.',
            'La propina = the tip',
          ],
        },
      },
      {
        say: 'Quisiera from lesson two still works. Quiero is also fine at most cafés as long as por favor comes with it.',
      },
      {
        phrase: {
          text: '¿Me trae la cuenta, por favor?',
          say: 'meh TRAH-eh lah KWEHN-tah, pohr fah-BOHR',
          means: 'Could you bring me the check, please?',
        },
      },
      {
        check: {
          ask: 'The waiter asks “¿Algo más?” and you are done. What do you say?',
          replies: [
            'Sí, la cuenta rica.',
            'Nada más, gracias.',
            'Para mí, ¿algo?',
            'No tengo cuenta.',
          ],
          right: 1,
          why: 'Algo más? asks whether you want anything else. Nada más, gracias, means nothing else, thank you.',
        },
      },
      {
        say: 'Now numbers at work. The menu says café con leche 2.20, tostada 2.80 and zumo de naranja 3.10, all in euros. Spain writes a decimal comma, 2,20.',
      },
      {
        solve: {
          title: 'The total for two',
          prompt: 'Menu prices in euros: café con leche 2.20, tostada 2.80, zumo de naranja 3.10. You order a café con leche and a tostada, and she orders a zumo. What is the total?',
          answer: 8.1,
          tolerance: 0.01,
          unit: 'euros',
          hints: [
            'Add the three prices that you ordered.',
            '2.20 + 2.80 = 5.00. Then add the juice.',
            '5.00 + 3.10 = 8.10',
          ],
          solution: 'You ordered all three items: 2.20 + 2.80 + 3.10 = 8.10 euros.',
          after: 'Right. Adding the order in your head is a skill you will use every time you eat out.',
        },
      },
      {
        say: 'One custom to know. In Spain a small tip is enough. In the U.S. and in much of Latin America a larger tip is normal. Check what the place expects.',
      },
      {
        check: {
          ask: 'You order for yourself and your friend Luis, who wants tea. Which is right?',
          replies: [
            'Para mí un café; para él un té.',
            'Para yo un café; para él un té.',
            'Para mí un café; para ella un té.',
            'Para mi un café; para él un té.',
          ],
          right: 0,
          why: 'Para takes mí, with the accent, and él for a man. Para yo is never used.',
        },
      },
      {
        speak: {
          text: 'Una mesa para dos, por favor.',
          say: 'OO-nah MEH-sah PAH-rah dohs, pohr fah-BOHR',
          means: 'A table for two, please.',
        },
      },
      {
        speak: {
          text: 'Para mí, un café con leche.',
          say: 'PAH-rah mee, oon kah-FEH kohn LEH-cheh',
          means: 'For me, a coffee with milk.',
        },
      },
      {
        speak: {
          text: 'La cuenta, por favor.',
          say: 'lah KWEHN-tah, pohr fah-BOHR',
          means: 'The check, please.',
        },
      },
      {
        lab: {
          title: 'A table for two with Joaquín',
          at: 1,
          intro: 'Come to the café table. Joaquín the waiter will take your order. Answer him as you would in Madrid.',
          steps: [
            {
              do: 'Sit down and greet him',
              see: 'Joaquín smiles: “¡Buenas tardes! ¿Qué desean?” He used desean, the plural, because there are two of you.',
            },
            {
              do: 'Order a coffee and a tea',
              ask: 'Which order is right for you and a friend (she wants tea)?',
              replies: [
                'Para mí un café; para ella un té.',
                'Yo quiero café; ella té para.',
                'Un café para ella, un té para yo.',
              ],
              right: 0,
              why: 'Para mí for you, para ella for her, the drink after. The others scramble the order or use yo after para.',
            },
            {
              do: 'Answer “¿Algo más?”',
              ask: 'You want nothing else. What do you say?',
              replies: ['Nada más, gracias.', 'Más nada, por favor.', 'No nada, adiós.'],
              right: 0,
              why: 'Nada más, gracias, is the natural way to end an order.',
            },
            {
              do: 'Ask for the check',
              see: 'Joaquín nods: “Ahora mismo.” Right away. He brings it on a small saucer.',
            },
          ],
          record: 'Write the whole conversation in six lines, his and yours, and read it aloud with a friend.',
          after: 'That was a full visit. Do it twice more at home and it will feel natural at a real café.',
        },
      },
      {
        translate: {
          ask: 'Write in Spanish: For me, a tea. For him, a coffee.',
          accept: ['Para mí, un té. Para él, un café.'],
          hint: 'para mí …',
        },
      },
      {
        translate: {
          ask: 'Write in Spanish: Nothing else, thank you.',
          accept: ['Nada más, gracias.'],
          hint: 'nada …',
        },
      },
      {
        listen: {
          text: '¿Algo más?',
          ask: 'What did the waiter ask?',
          replies: ['Anything else?', 'To go or here?', 'What time is it?'],
          right: 0,
          why: 'Algo más? means anything else. Para llevar o aquí is the to go or here question.',
        },
      },
      {
        note: {
          prompt: 'In your own words: how do you order for two people? Write the exact sentence you would say for yourself and a friend.',
          example: 'Para mí, un zumo. Para ella, un café.',
        },
      },
      {
        pause: '¿Preguntas? Any questions about para mí, the waiter’s questions or the check? Hold V to talk, or type it.',
      },
    ],
    recap: [
      'The waiter asks ¿Qué desea?, ¿Para tomar?, ¿Algo más? and ¿Para llevar o aquí? Understand these and you can answer.',
      'Order for two with para mí, para él and para ella. Para takes mí with an accent.',
      'End with nada más, gracias, and ask politely: ¿Me trae la cuenta, por favor?',
      'Check your sum before you pay. Tipping customs differ by country.',
    ],
    words: [
      {
        term: 'la mesa',
        means: 'the table',
        say: 'lah MEH-sah',
      },
      {
        term: 'la cuenta',
        means: 'the check, the bill',
        say: 'lah KWEHN-tah',
      },
      {
        term: 'la propina',
        means: 'the tip',
        say: 'lah proh-PEE-nah',
      },
      {
        term: 'para llevar',
        means: 'to go, to take away',
        say: 'PAH-rah yeh-BAHR',
      },
      {
        term: 'algo más',
        means: 'something else, anything else',
        say: 'AHL-goh mahs',
      },
      {
        term: 'nada más',
        means: 'nothing else',
        say: 'NAH-dah mahs',
      },
      {
        term: 'rico',
        means: 'tasty',
        say: 'RREE-koh',
      },
      {
        term: 'tomar',
        means: 'to drink; to take',
        say: 'toh-MAHR',
      },
      {
        term: 'el camarero',
        means: 'the waiter (la camarera, waitress)',
        say: 'ehl kah-mah-REH-roh',
      },
      {
        term: 'ahora mismo',
        means: 'right away',
        say: 'ah-OH-rah MEES-moh',
      },
    ],
    homework: {
      deed: 'Role-play a whole café visit aloud from a real Spanish menu',
      how: '1. Search online for the menu of a Spanish-language café or restaurant and pick six items. 2. Write a six-line conversation: greeting, table for two, the order for two, anything else, the check. 3. Add up the prices of what you ordered. 4. Record yourself saying your lines in a voice memo and keep the page and the memo.',
      link: 'https://www.spanishdict.com',
    },
  },
  {
    id: 'span102-7',
    title: 'Planning a week: times, days and opening hours',
    minutes: 13,
    goals: [
      'Say and read opening hours with de … a … and the 24-hour clock',
      'Say am or pm correctly with de la mañana, de la tarde and de la noche',
      'Work out how long until something starts',
    ],
    steps: [
      {
        say: '¡Buenos días! In lesson three you told the time. Today you use it for real life: when a shop opens, when class ends and how long is left.',
        board: {
          title: 'SPAN 102 · Lesson 7: Planning a week',
          lines: [
            'de lunes a viernes',
            'a las ocho de la mañana',
            'The 24-hour clock',
            'How long until…?',
          ],
        },
      },
      {
        say: 'A week is a table: seven days across, times down. Each box is a short sentence with a day, a time and what happens.',
      },
      {
        say: 'Days are masculine and have no capital letter. Los before a day means every one: los lunes is every Monday.',
      },
      {
        say: 'For a range of days or hours Spanish uses de and a. De lunes a viernes is from Monday to Friday. De nueve a cinco is from nine to five.',
        board: {
          title: 'From … to …',
          lines: [
            'de lunes a viernes = Monday to Friday',
            'de nueve a cinco = from nine to five',
            'abre = it opens · termina = it ends',
            '¿A qué hora abre? = When does it open?',
          ],
        },
      },
      {
        say: 'To ask when, say a qué hora: ¿A qué hora? To answer, use a las and the hour: a las ocho. For one o’clock it is a la una.',
      },
      {
        phrase: {
          text: '¿A qué hora abre el café?',
          say: 'ah keh OH-rah AH-breh ehl kah-FEH',
          means: 'What time does the café open?',
        },
      },
      {
        phrase: {
          text: 'Abre de lunes a viernes.',
          say: 'AH-breh deh LOO-nehs ah BYEHR-nehs',
          means: 'It opens Monday to Friday.',
        },
      },
      {
        say: 'Spanish says am and pm with a phrase. Roughly: de la mañana until noon, de la tarde until dark, and de la noche after that.',
        board: {
          title: 'Morning, afternoon, night',
          lines: [
            'las ocho de la mañana = 8 a.m.',
            'las tres de la tarde = 3 p.m.',
            'las diez de la noche = 10 p.m.',
            'mediodía = noon · medianoche = midnight',
          ],
        },
      },
      {
        say: 'For a general part of the day with no hour, say por la mañana, por la tarde or por la noche: Estudio por la tarde.',
      },
      {
        phrase: {
          text: 'Son las ocho de la mañana.',
          say: 'sohn lahs OH-choh deh lah mah-NYAH-nah',
          means: 'It is eight in the morning.',
        },
      },
      {
        say: 'Written schedules in Spain and much of Latin America often use the 24-hour clock. A sign that says 21:00 means nine at night.',
        board: {
          title: 'The 24-hour clock',
          lines: [
            '9:00 = las nueve de la mañana',
            '15:00 = las tres de la tarde',
            '21:00 = las nueve de la noche',
            'After 12, subtract 12: 21 − 12 = 9',
          ],
        },
      },
      {
        say: 'Signs also say abierto, open, and cerrado, closed. A sign that says Cerrado los domingos is plain: closed on Sundays.',
      },
      {
        check: {
          ask: 'A sign says “Abierto de 9:00 a 21:00.” When does it close?',
          replies: [
            'A las nueve de la mañana',
            'A las once de la noche',
            'A las nueve de la noche',
            'A las siete de la tarde',
          ],
          right: 2,
          why: '21 − 12 = 9, and it is dark, so nine at night: las nueve de la noche.',
        },
      },
      {
        speak: {
          text: 'Los sábados no trabajo.',
          say: 'lohs SAH-bah-dohs noh trah-BAH-hoh',
          means: 'I do not work on Saturdays.',
        },
      },
      {
        say: 'A useful pair is abre, it opens, and cierra, it closes. Cierra has a spelling change you will study later, so for now learn it as a chunk.',
      },
      {
        phrase: {
          text: 'La clase termina a las cinco y media.',
          say: 'lah KLAH-seh tehr-MEE-nah ah lahs SEEN-koh ee MEH-dyah',
          means: 'The class ends at half past five.',
        },
      },
      {
        say: 'To find out how long until something, count the minutes. From 3:45 to 5:00 is fifteen minutes to four o’clock, then sixty more.',
      },
      {
        solve: {
          title: 'How long until class?',
          prompt: 'It is 3:45 p.m. Your class starts at 5:00 p.m. How many minutes are left until it starts?',
          answer: 75,
          unit: 'minutes',
          hints: [
            'Count from 3:45 to 4:00 first.',
            '15 minutes to 4:00, then one more hour is 60.',
            '15 + 60 = 75',
          ],
          solution: '3:45 to 4:00 is 15 minutes. 4:00 to 5:00 is 60 minutes. 15 + 60 = 75 minutes.',
          after: 'Good. Say the answer in Spanish too: faltan setenta y cinco minutos.',
        },
      },
      {
        check: {
          ask: 'It is 2:30 in the afternoon. Which sentence is right?',
          replies: [
            'Son las dos y media de la mañana.',
            'Son las dos y media de la tarde.',
            'Es la una y media de la tarde.',
            'Son las dos y media de la noche.',
          ],
          right: 1,
          why: 'Two thirty in the afternoon is las dos y media de la tarde. Hours from two on use son las.',
        },
      },
      {
        speak: {
          text: 'Estudio de lunes a jueves.',
          say: 'ehs-TOO-dyoh deh LOO-nehs ah HWEH-behs',
          means: 'I study Monday to Thursday.',
        },
      },
      {
        speak: {
          text: 'La tienda abre a las nueve.',
          say: 'lah TYEHN-dah AH-breh ah lahs NWEH-beh',
          means: 'The store opens at nine.',
        },
      },
      {
        phrase: {
          text: 'Tengo una cita a las tres.',
          say: 'TEHN-goh OO-nah SEE-tah ah lahs trehs',
          means: 'I have an appointment at three.',
        },
      },
      {
        say: 'Hoy is today and mañana is tomorrow. Mañana is also morning, so alone it can be unclear. Say mañana por la mañana to be sure.',
      },
      {
        lab: {
          title: 'Reading a timetable card',
          at: 0,
          intro: 'Come to the demonstration table. I have copied the café’s hours onto a card: Monday to Saturday, 8:00 to 22:00. Sunday, 9:00 to 14:00.',
          steps: [
            {
              do: 'Read the weekday hours',
              ask: 'At what time does the café close on a Tuesday?',
              replies: [
                'A las diez de la noche',
                'A las dos de la tarde',
                'A las ocho de la noche',
              ],
              right: 0,
              why: '22:00 is 22 − 12 = 10, so las diez de la noche.',
            },
            {
              do: 'Read the Sunday hours',
              ask: 'Is it open on Sunday at 15:00?',
              replies: [
                'Yes, until 22:00',
                'No, it closed at 14:00',
                'Yes, it opens at 15:00',
              ],
              right: 1,
              why: 'On Sunday it opens at 9:00 and closes at 14:00, which is two in the afternoon.',
            },
            {
              do: 'Say the hours aloud',
              see: 'You say: Abre de lunes a sábado de ocho a diez. Los domingos abre de nueve a dos. Joaquín nods.',
            },
          ],
          record: 'Find the real hours of a place near you and write them in Spanish, with de … a ….',
          after: 'Good. Reading hours is a skill you will use in any Spanish-speaking town.',
        },
      },
      {
        translate: {
          ask: 'Write in Spanish: The store closes at six.',
          accept: ['La tienda cierra a las seis.'],
          hint: 'tienda, cierra …',
        },
      },
      {
        translate: {
          ask: 'Write in Spanish: I work from Monday to Friday.',
          accept: ['Trabajo de lunes a viernes.', 'Yo trabajo de lunes a viernes.'],
          hint: 'trabajo de …',
        },
      },
      {
        listen: {
          text: 'El banco abre a las nueve de la mañana.',
          ask: 'When does the bank open?',
          replies: [
            'At nine in the morning',
            'At nine at night',
            'At five in the afternoon',
          ],
          right: 0,
          why: 'De la mañana means a.m.; the bank opens at nine in the morning.',
        },
      },
      {
        note: {
          prompt: 'In your own words: how do you say a.m. and p.m. in Spanish, and how do you read 20:00? Write one real opening hour in Spanish.',
          example: 'La biblioteca abre de nueve a seis.',
        },
      },
      {
        pause: '¿Preguntas? Any questions about opening hours, the 24-hour clock or how long until? Hold V to talk, or type it.',
      },
    ],
    recap: [
      'Say a range with de … a …: de lunes a viernes, de nueve a cinco.',
      'Say a.m. and p.m. with de la mañana, de la tarde and de la noche. On a 24-hour sign, subtract 12.',
      'Abre is opens and termina is ends. Cierra is closes; learn it as a chunk for now.',
      'To find how long until something, count to the next hour, then add the rest.',
    ],
    words: [
      {
        term: 'abre',
        means: 'it opens',
        say: 'AH-breh',
      },
      {
        term: 'cierra',
        means: 'it closes',
        say: 'SYEH-rrah',
      },
      {
        term: 'termina',
        means: 'it ends',
        say: 'tehr-MEE-nah',
      },
      {
        term: 'la cita',
        means: 'the appointment',
        say: 'lah SEE-tah',
      },
      {
        term: 'la tienda',
        means: 'the store',
        say: 'lah TYEHN-dah',
      },
      {
        term: 'el banco',
        means: 'the bank',
        say: 'ehl BAHN-koh',
      },
      {
        term: 'el horario',
        means: 'the schedule, the hours',
        say: 'ehl oh-RAH-ryoh',
      },
      {
        term: 'de la mañana',
        means: 'in the morning (a.m.)',
        say: 'deh lah mah-NYAH-nah',
      },
      {
        term: 'de la tarde',
        means: 'in the afternoon (p.m.)',
        say: 'deh lah TAHR-deh',
      },
      {
        term: 'de la noche',
        means: 'at night (p.m.)',
        say: 'deh lah NOH-cheh',
      },
    ],
    homework: {
      deed: 'Write a real place’s opening hours in Spanish and say them aloud',
      how: '1. Find the opening hours of a real library, shop or café near you. 2. Write them in Spanish with de … a …, once in the 12-hour way (de la mañana…) and once in the 24-hour way. 3. Then write six real things in your own week with their days and times, such as: Los martes tengo clase a las nueve. 4. Say your week aloud and keep the page.',
      link: 'https://www.spanishdict.com',
    },
  },
  {
    id: 'span102-8',
    title: 'Regular verbs without the table: build, check, fix',
    minutes: 14,
    goals: [
      'Build any regular present-tense form in four steps without looking at a table',
      'Find the family and the wrong ending in a faulty sentence',
      'Use at least ten regular verbs about work, food and home',
    ],
    steps: [
      {
        say: '¡Hola! In lesson four you met the three verb families. Today you build verbs on your own, spot your own mistakes, and add ten new verbs.',
        board: {
          title: 'SPAN 102 · Lesson 8: Build, check, fix',
          lines: [
            'Four steps for any verb',
            'Ten new regular verbs',
            'Mistakes people really make',
            'A final check habit',
          ],
        },
      },
      {
        say: 'Here is a method that works for every regular verb. It takes four steps, and after a week you do it without thinking.',
        board: {
          title: 'Four steps to a verb',
          lines: [
            '1. Find the infinitive: -ar, -er or -ir',
            '2. Drop the ending: vend-',
            '3. Choose who: yo, tú, ella, nosotros…',
            '4. Add that family’s ending',
          ],
        },
      },
      {
        say: 'Each ending has its own sound, so Spanish speakers often drop the pronoun. The ending is the message: o is I, s is you, mos is we.',
      },
      {
        say: 'Try it. Vender means to sell. Drop -er and you have vend-. For ella the -er ending is -e. So: ella vende. For nosotros it is -emos: vendemos.',
      },
      {
        phrase: {
          text: 'Doña Carmen vende naranjas y tomates.',
          say: 'DOH-nyah KAHR-mehn BEHN-deh nah-RAHN-hahs ee toh-MAH-tehs',
          means: 'Doña Carmen sells oranges and tomatoes.',
        },
      },
      {
        say: 'Now ten more verbs, three families. All are regular, so you build them with the same steps. Learn them with a person in mind.',
        board: {
          title: 'Ten regular verbs',
          lines: [
            '-ar: caminar, comprar, escuchar, mirar',
            '-er: aprender, vender, correr',
            '-ir: abrir, recibir, decidir',
            'Yo camino, tú compras, ella escucha…',
          ],
        },
      },
      {
        say: 'Say each form out loud while you build it. Your ear remembers endings faster than your eye does.',
      },
      {
        phrase: {
          text: 'Escucho música por la mañana.',
          say: 'ehs-KOO-choh MOO-see-kah pohr lah mah-NYAH-nah',
          means: 'I listen to music in the morning.',
        },
      },
      {
        phrase: {
          text: 'Mis padres leen el periódico.',
          say: 'mees PAH-drehs LEH-ehn ehl peh-RYOH-dee-koh',
          means: 'My parents read the newspaper.',
        },
      },
      {
        check: {
          ask: 'Which is the correct form: “Mis padres ___ en Ohio.” (vivir)',
          replies: ['vivimos', 'vive', 'viven', 'vivo'],
          right: 2,
          why: 'Mis padres means they, so the -ir ending is -en: viven.',
        },
      },
      {
        say: 'Now the mistakes real learners make. The first is the wrong family: bebimos for bebemos. The second is the wrong person: ellos abre.',
        board: {
          title: 'Mistakes to catch',
          lines: [
            '✗ Ellos abre la tienda → ✓ abren',
            '✗ Nosotros comamos → ✓ comemos',
            '✗ Yo hablas español → ✓ hablo',
            '✗ ¿Haces trabajar? → ✓ ¿Trabajas?',
          ],
        },
      },
      {
        say: 'The third is an English habit. English says do you work. Spanish just says ¿Trabajas? with a rising voice. There is no word for do.',
      },
      {
        phrase: {
          text: 'Recibo un mensaje de mi hermano.',
          say: 'rreh-SEE-boh oon mehn-SAH-heh deh mee ehr-MAH-noh',
          means: 'I receive a message from my brother.',
        },
      },
      {
        say: 'A habit that saves you: after you write a verb, say the pronoun in your head and check the ending. Yo ends in o. Tú ends in s.',
      },
      {
        say: 'When you read, find the verb first and its ending second. The ending tells you who does it, even when the subject is hidden.',
      },
      {
        solve: {
          title: 'Build the nosotros form',
          prompt: 'Write the nosotros form of the verb beber (to drink). Type just the verb form, in Spanish.',
          answer: 'bebemos',
          hints: [
            'Beber is an -er verb. Drop the -er.',
            'The stem is beb-. The -er ending for nosotros is -emos.',
            'beb- + -emos',
          ],
          solution: 'Beber is an -er verb, the stem is beb-, and nosotros takes -emos: bebemos.',
        },
      },
      {
        solve: {
          title: 'Build the ellos form',
          prompt: 'Write the ellos form of the verb escribir (to write). Type just the verb form, in Spanish.',
          answer: 'escriben',
          hints: [
            'Escribir is an -ir verb. Drop the -ir.',
            'The stem is escrib-. Ellos takes -en for -er and -ir verbs.',
            'escrib- + -en',
          ],
          solution: 'Escribir is an -ir verb, the stem is escrib-, and ellos takes -en: escriben.',
        },
      },
      {
        speak: {
          text: 'Camino a la escuela.',
          say: 'kah-MEE-noh ah lah ehs-KWEH-lah',
          means: 'I walk to school.',
        },
      },
      {
        speak: {
          text: 'Mi hermana abre la tienda.',
          say: 'mee ehr-MAH-nah AH-breh lah TYEHN-dah',
          means: 'My sister opens the store.',
        },
      },
      {
        speak: {
          text: 'Compramos pan y fruta.',
          say: 'kohm-PRAH-mohs pahn ee FROO-tah',
          means: 'We buy bread and fruit.',
        },
      },
      {
        check: {
          ask: 'Which sentence has the wrong ending?',
          replies: [
            'Yo escribo un mensaje.',
            'Tú recibes un mensaje.',
            'Ellos abre la tienda.',
            'Nosotros vendemos pan.',
          ],
          right: 2,
          why: 'Ellos is plural, so the ending is -en: Ellos abren la tienda.',
        },
      },
      {
        phrase: {
          text: 'Aprendemos español en la universidad.',
          say: 'ah-prehn-DEH-mohs ehs-pah-NYOHL ehn lah oo-nee-behr-see-DAHD',
          means: 'We learn Spanish at the university.',
        },
      },
      {
        say: 'Ten verbs times six forms is sixty sentences, and you need no table for any of them. That is how fast this pattern pays off.',
      },
      {
        say: 'A warning. A few of the most common verbs break the pattern, like ser, estar, ir, hacer and ver. Learn them one at a time; not today.',
      },
      {
        lab: {
          title: 'Verbs at the market stall',
          at: 2,
          intro: 'Come to the market stall. Doña Carmen sells fruit and you buy. Use the right ending for each person.',
          steps: [
            {
              do: 'Listen to Doña Carmen',
              see: 'She says: “Yo vendo naranjas y tú compras naranjas.” Vendo is yo of vender; compras is tú of comprar.',
            },
            {
              do: 'Say what she does',
              ask: 'You tell a friend: “Doña Carmen ___ naranjas.”',
              replies: ['vendo', 'vende', 'venden'],
              right: 1,
              why: 'Doña Carmen is she, so the -er ending is -e: vende.',
            },
            {
              do: 'Say what you and your friend do',
              ask: '“Mi amigo y yo ___ fruta.” (comprar)',
              replies: ['compramos', 'compran', 'compra'],
              right: 0,
              why: 'Mi amigo y yo is we, so nosotros with -amos: compramos.',
            },
            {
              do: 'Say what they do',
              ask: '“Los clientes ___ el pan.” (recibir)',
              replies: ['recibimos', 'reciben', 'recibe'],
              right: 1,
              why: 'Los clientes is they, so -ir verbs take -en: reciben.',
            },
          ],
          record: 'Choose three verbs and write each for yo, tú, ella and nosotros without looking.',
          after: 'Good. If you could do those without a table, you own the pattern.',
        },
      },
      {
        translate: {
          ask: 'Write in Spanish: We read the news in the morning.',
          accept: [
            'Leemos las noticias por la mañana.',
            'Leemos las noticias en la mañana.',
          ],
          hint: 'leer, nosotros …',
        },
      },
      {
        translate: {
          ask: 'Write in Spanish: I never drink coffee at night.',
          accept: [
            'Nunca bebo café por la noche.',
            'Yo nunca bebo café por la noche.',
          ],
          hint: 'nunca before the verb.',
        },
      },
      {
        listen: {
          text: 'Comen a las dos.',
          ask: 'Who eats at two?',
          replies: ['We do', 'They do', 'You (tú) do'],
          right: 1,
          why: 'The ending -en is they, ellos or ellas. We would be comemos.',
        },
      },
      {
        note: {
          prompt: 'In your own words: how do you build a regular verb in four steps? Then write the yo, tú and nosotros forms of one verb you chose.',
          example: 'Comprar: compro, compras, compramos.',
        },
      },
      {
        pause: '¿Preguntas? Any questions about the four steps, the new verbs or the mistakes? Hold V to talk, or type it.',
      },
    ],
    recap: [
      'Build any regular verb in four steps: find the family, drop the ending, choose who, add the ending.',
      'Common mistakes: the wrong family’s ending, the wrong person and an English do.',
      'Check each verb by saying its pronoun and the ending: yo ends in o, tú in s, ellos in n.',
      'Ser, estar, ir, hacer and ver break the pattern. Learn them one at a time.',
    ],
    words: [
      {
        term: 'caminar',
        means: 'to walk',
        say: 'kah-mee-NAHR',
      },
      {
        term: 'comprar',
        means: 'to buy',
        say: 'kohm-PRAHR',
      },
      {
        term: 'escuchar',
        means: 'to listen',
        say: 'ehs-koo-CHAHR',
      },
      {
        term: 'mirar',
        means: 'to look at, to watch',
        say: 'mee-RAHR',
      },
      {
        term: 'aprender',
        means: 'to learn',
        say: 'ah-prehn-DEHR',
      },
      {
        term: 'vender',
        means: 'to sell',
        say: 'behn-DEHR',
      },
      {
        term: 'correr',
        means: 'to run',
        say: 'koh-RREHR',
      },
      {
        term: 'abrir',
        means: 'to open',
        say: 'ah-BREER',
      },
      {
        term: 'recibir',
        means: 'to receive',
        say: 'rreh-see-BEER',
      },
      {
        term: 'decidir',
        means: 'to decide',
        say: 'deh-see-DEER',
      },
    ],
    homework: {
      deed: 'Build and check a grid of nine regular verbs, then use them',
      how: '1. Pick nine regular verbs, three from each family (use today’s list). 2. On paper, write each for yo, tú, ella, nosotros and ellos without looking at a table. 3. Check every form with a conjugation tool at SpanishDict and fix your mistakes. 4. Write six real sentences about people you know using the verbs, and keep a photo of the page.',
      link: 'https://www.spanishdict.com',
    },
  },
  {
    id: 'span102-9',
    title: 'At the counter: welcoming a Spanish-speaking customer',
    minutes: 13,
    goals: [
      'Greet and serve a customer politely with usted',
      'Say a price in dollars and ask how they will pay',
      'Know when beginner Spanish is not enough and who to call',
    ],
    steps: [
      {
        say: '¡Buenos días! From today the class is about work. Our case: you serve at a bakery counter in the U.S., and a customer begins in Spanish.',
        board: {
          title: 'SPAN 102 · Lesson 9: At the counter',
          lines: [
            'Greeting with usted',
            'The order and the price',
            'Cash or card',
            'When to get help',
          ],
        },
      },
      {
        say: 'First, ask which language is easiest. Do not guess from a face or a name. ¿Prefiere inglés o español? is polite and lets the customer choose.',
        board: {
          title: 'Opening a service',
          lines: [
            '¿En qué le puedo ayudar? = How can I help?',
            '¿Prefiere inglés o español?',
            'Un momento, por favor.',
            'Que tenga un buen día.',
          ],
        },
      },
      {
        phrase: {
          text: 'Buenos días. ¿En qué le puedo ayudar?',
          say: 'BWEH-nohs DEE-ahs. ehn keh leh PWEH-doh ah-yoo-DAHR',
          means: 'Good morning. How can I help you?',
        },
      },
      {
        phrase: {
          text: '¿Prefiere inglés o español?',
          say: 'preh-FYEH-reh een-GLEHS oh ehs-pah-NYOHL',
          means: 'Do you prefer English or Spanish?',
        },
      },
      {
        say: 'At work you use usted with customers, especially older ones: tiene, quiere, prefiere. Chunks like le puedo ayudar are worth learning whole.',
      },
      {
        say: 'Tú is for friends and kids. Mixing them up is no disaster, but usted shows respect, and customers notice it.',
      },
      {
        say: 'Usted is the polite you. It takes the same verb ending as he or she. So the customer asks ¿Tiene pan? and you answer Sí, tenemos pan.',
      },
      {
        check: {
          ask: 'A man in his sixties walks up to the counter. Which greeting fits best?',
          replies: [
            '¿Qué quieres?',
            '¿En qué le puedo ayudar?',
            '¿Qué hay, amigo?',
            '¿Tú quieres algo?',
          ],
          right: 1,
          why: 'With a stranger who is older, use usted: ¿En qué le puedo ayudar? Tú forms are for friends and kids.',
        },
      },
      {
        say: 'Now the order. The customer says: Quiero un café con leche para llevar. You repeat it back to check, a habit every good server has.',
      },
      {
        say: 'Repeat the order back in short form: Una tostada y un café para llevar. If it is wrong, the customer fixes it before you ring it up.',
      },
      {
        listen: {
          text: 'Quiero un café con leche para llevar.',
          ask: 'What does the customer want?',
          replies: ['A coffee with milk to go', 'A tea here', 'An orange juice to go'],
          right: 0,
          why: 'Café con leche is a coffee with milk and para llevar means to go.',
        },
      },
      {
        say: 'Think of every sale as four beats: greet, order, price, payment. Each beat has one phrase you can say without thinking.',
        board: {
          title: 'Four beats of a sale',
          lines: [
            '1. Saludo: Buenos días',
            '2. Pedido: repeat it back',
            '3. Precio: dólares con centavos',
            '4. Pago: ¿Efectivo o tarjeta?',
          ],
        },
      },
      {
        say: 'Prices use dollars and the word con for the cents: siete dólares con cincuenta is $7.50. Pause before the cents so the customer hears both parts.',
        board: {
          title: 'Saying a price',
          lines: [
            '$7.50 = siete dólares con cincuenta',
            '$4.25 = cuatro dólares con veinticinco',
            '¿Efectivo o tarjeta? = Cash or card?',
            'El recibo = the receipt',
          ],
        },
      },
      {
        phrase: {
          text: 'Son siete dólares con cincuenta.',
          say: 'sohn SYEH-teh DOH-lah-rehs kohn seen-KWEHN-tah',
          means: 'That is $7.50.',
        },
      },
      {
        phrase: {
          text: '¿Efectivo o tarjeta?',
          say: 'eh-fehk-TEE-boh oh tahr-HEH-tah',
          means: 'Cash or card?',
        },
      },
      {
        check: {
          ask: 'How do you say “$4.25”?',
          replies: [
            'cuatro con dólares veinticinco',
            'veinticinco dólares con cuatro',
            'cuatro y veinticinco con dólares',
            'cuatro dólares con veinticinco',
          ],
          right: 3,
          why: 'Dollars first, then con, then the cents: cuatro dólares con veinticinco.',
        },
      },
      {
        say: 'Your tools are simple: a bilingual card at the counter, a menu with Spanish labels, and a pen to write the total big on a slip.',
      },
      {
        say: 'A phone translation app is fine for a menu word. It is not fine for an allergy or a safety question. There, a wrong word can hurt someone.',
      },
      {
        speak: {
          text: 'Un momento, por favor.',
          say: 'oon moh-MEHN-toh, pohr fah-BOHR',
          means: 'One moment, please.',
        },
      },
      {
        speak: {
          text: '¿Efectivo o tarjeta?',
          say: 'eh-fehk-TEE-boh oh tahr-HEH-tah',
          means: 'Cash or card?',
        },
      },
      {
        speak: {
          text: 'Que tenga un buen día.',
          say: 'keh TEHN-gah oon bwehn DEE-ah',
          means: 'Have a good day.',
        },
      },
      {
        say: 'Close every sale with thanks. Gracias is enough, and Que tenga un buen día is warmer. People remember the last thing you say.',
      },
      {
        check: {
          ask: 'A customer says she has a nut allergy, and you speak only a little Spanish. What is the right move?',
          replies: [
            'Guess from the words you know',
            'Be honest and get a manager or a qualified interpreter',
            'Say sí to be polite',
            'Use only a translation app and serve',
          ],
          right: 1,
          why: 'An allergy is a safety matter. Be honest, say un momento, and get someone who can be sure.',
        },
      },
      {
        lab: {
          title: 'Serving a customer at the counter',
          at: 1,
          intro: 'Come to the café table, which is our counter today. Joaquín will play the customer. Serve him the way you would at work.',
          steps: [
            {
              do: 'Greet him',
              see: 'Joaquín says “Buenas tardes” and looks at the pastries. You ask: ¿En qué le puedo ayudar?',
            },
            {
              do: 'Take his order',
              see: 'He says: “Quiero una tostada y un café para llevar.” You repeat it so he knows you understood.',
            },
            {
              do: 'Say the price',
              ask: 'The total is $6.75. How do you say it?',
              replies: [
                'Son seis dólares con setenta y cinco.',
                'Son seis con dólares setenta y cinco.',
                'Son setenta y cinco dólares con seis.',
              ],
              right: 0,
              why: 'Dollars first, then con and the cents: seis dólares con setenta y cinco.',
            },
            {
              do: 'Ask how he will pay',
              ask: 'Which question asks about payment?',
              replies: ['¿Efectivo o tarjeta?', '¿Para llevar o aquí?', '¿Algo más?'],
              right: 0,
              why: 'Efectivo is cash and tarjeta is card. The others ask other things.',
            },
            {
              do: 'Close the sale',
              see: 'You hand the bag over and say: Que tenga un buen día. Joaquín smiles and answers: Igualmente. You too.',
            },
          ],
          record: 'Write your own counter script in Spanish, six lines, for a place you could really work.',
          after: 'Good service in two languages is a real skill. Employers notice it.',
        },
      },
      {
        translate: {
          ask: 'Write in Spanish: One moment, please.',
          accept: ['Un momento, por favor.'],
          hint: 'un momento …',
        },
      },
      {
        translate: {
          ask: 'Write in Spanish: Do you prefer English or Spanish?',
          accept: ['¿Prefiere inglés o español?', '¿Prefieres inglés o español?'],
          hint: 'prefiere …',
        },
      },
      {
        note: {
          prompt: 'In your own words: how do you start a service, say a price, and know when to get help? Write a three-line counter script.',
          example: 'Buenos días. ¿En qué le puedo ayudar? … Son cinco dólares.',
        },
      },
      {
        pause: '¿Preguntas? Any questions about usted, prices or when to call for help? Hold V to talk, or type it.',
      },
    ],
    recap: [
      'Ask the customer’s preferred language and serve with usted: ¿En qué le puedo ayudar?',
      'Say prices as dollars con cents: siete dólares con cincuenta.',
      'Tools: a bilingual card, a labeled menu and a written total. An app is fine for a menu word only.',
      'For allergies, safety or anything serious, be honest and get a manager or qualified interpreter.',
    ],
    words: [
      {
        term: 'el cliente',
        means: 'the customer (la clienta, f.)',
        say: 'ehl klee-EHN-teh',
      },
      {
        term: 'el mostrador',
        means: 'the counter',
        say: 'ehl mohs-trah-DOHR',
      },
      {
        term: 'el pedido',
        means: 'the order',
        say: 'ehl peh-DEE-doh',
      },
      {
        term: 'ayudar',
        means: 'to help',
        say: 'ah-yoo-DAHR',
      },
      {
        term: 'el dólar',
        means: 'the dollar',
        say: 'ehl DOH-lahr',
      },
      {
        term: 'usted',
        means: 'you (formal)',
        say: 'oos-TEHD',
      },
      {
        term: 'la tarjeta',
        means: 'the card',
        say: 'lah tahr-HEH-tah',
      },
      {
        term: 'el efectivo',
        means: 'cash',
        say: 'ehl eh-fehk-TEE-boh',
      },
      {
        term: 'el recibo',
        means: 'the receipt',
        say: 'ehl rreh-SEE-boh',
      },
      {
        term: 'la alergia',
        means: 'the allergy',
        say: 'lah ah-LEHR-hyah',
      },
    ],
    homework: {
      deed: 'Make a one-page bilingual counter card for a real or pretend business',
      how: '1. Choose a real job you could do, or a pretend shop. 2. On one page, write ten phrases in English and Spanish: greeting, which language, the order, the price, cash or card, thanks, one moment. 3. Say each aloud twice. 4. Ask a Spanish speaker, a teacher or a tutor to check it if you can; otherwise check each phrase on SpanishDict. Keep the page.',
      link: 'https://www.spanishdict.com',
    },
  },
  {
    id: 'span102-10',
    title: 'The front desk: names, numbers and appointments',
    minutes: 13,
    goals: [
      'Take a caller’s name, phone number and appointment in Spanish',
      'Say a date with the day first, and the months',
      'Protect a customer’s private information',
    ],
    steps: [
      {
        say: '¡Buenas tardes! Our case today is a front desk at a small business in the U.S. A caller phones in Spanish and wants an appointment.',
        board: {
          title: 'SPAN 102 · Lesson 10: The front desk',
          lines: [
            'Name, spelling, phone',
            'Dates and months',
            'Confirming an appointment',
            'Privacy',
          ],
        },
      },
      {
        say: 'Start with the person. You need a name, how to spell it, and a phone number. Say them slowly. People forgive slow; they do not forgive a wrong number.',
        board: {
          title: 'Taking the details',
          lines: [
            '¿Cómo se llama?',
            '¿Cómo se escribe?',
            '¿Cuál es su apellido?',
            '¿Cuál es su número de teléfono?',
          ],
        },
      },
      {
        phrase: {
          text: '¿Cómo se llama? ¿Cómo se escribe?',
          say: 'KOH-moh seh YAH-mah. KOH-moh seh ehs-KREE-beh',
          means: 'What is your name? How do you spell it?',
        },
      },
      {
        phrase: {
          text: '¿Cuál es su número de teléfono?',
          say: 'kwahl ehs soo NOO-meh-roh deh teh-LEH-foh-noh',
          means: 'What is your phone number?',
        },
      },
      {
        say: 'Many Spanish speakers have two last names, the father’s and then the mother’s. Ask for both only when the form needs them.',
      },
      {
        say: 'Spanish speakers often read a phone number in pairs or in groups of three, not one digit at a time. Always read it back to confirm.',
      },
      {
        say: 'To spell a name, use the Spanish letter names from SPAN 101: a is ah, b is beh. Spelling aloud is slow, but it is very reliable.',
      },
      {
        listen: {
          text: 'Mi número es cinco cinco cinco, uno dos tres cuatro.',
          ask: 'Which digits come last?',
          replies: ['4 3 2 1', '5 5 5 1', '1 2 3 4'],
          right: 2,
          why: 'Uno dos tres cuatro is 1 2 3 4, the last four digits. The 5 5 5 comes first.',
        },
      },
      {
        say: 'Dates come with the day first. 3/4 is the third of April, not March 4. In Spanish you say el tres de abril: day, de, month.',
        board: {
          title: 'Date and months',
          lines: [
            'enero, febrero, marzo, abril, mayo, junio',
            'julio, agosto, septiembre, octubre',
            'noviembre, diciembre',
            'el catorce de marzo = March 14',
          ],
        },
      },
      {
        say: 'Times work as you learned: a las tres y media. For an appointment, add de la mañana or de la tarde if the time could be mixed up.',
      },
      {
        phrase: {
          text: 'Su cita es el catorce de marzo.',
          say: 'soo SEE-tah ehs ehl kah-TOHR-seh deh MAHR-soh',
          means: 'Your appointment is on March 14.',
        },
      },
      {
        check: {
          ask: 'In Spain and Latin America, how is 3/4 usually read as a date?',
          replies: ['March 4', 'April 3', 'March 3', 'April 4'],
          right: 1,
          why: 'The day comes first, so 3/4 is the third of April. Always check the order before you book.',
        },
      },
      {
        say: 'When you do not catch something, do not guess. Say ¿Puede repetir, por favor? You can also ask them to spell it again, letter by letter.',
      },
      {
        check: {
          ask: 'A caller gives a name you cannot hear. Which line asks politely for it again?',
          replies: [
            'No entiendo, adiós.',
            '¿Cómo repetir?',
            'Repite ahora.',
            '¿Puede repetir, por favor?',
          ],
          right: 3,
          why: 'Puede repetir, por favor? is the polite request. Repite ahora is a command and the others are not Spanish.',
        },
      },
      {
        say: 'To confirm, say the day, date, time and how early to arrive. Repeat the name. If they agree to texts, send one so it is in writing.',
        board: {
          title: 'Confirming',
          lines: [
            'Su cita es el martes a las tres y media.',
            'Necesita llegar diez minutos antes.',
            'Le mando un mensaje de texto.',
            'Gracias. Hasta el martes.',
          ],
        },
      },
      {
        say: 'End with a recap: name, day, date, time. Then say Hasta el martes, see you Tuesday, and let the customer hang up first.',
      },
      {
        phrase: {
          text: 'Necesita llegar diez minutos antes.',
          say: 'neh-seh-SEE-tah yeh-GAHR DYEHS mee-NOO-tohs AHN-tehs',
          means: 'You need to arrive ten minutes early.',
        },
      },
      {
        say: 'Privacy matters. A name, a number and a birth date belong to the customer. Do not read them aloud in a full waiting room; show the form instead.',
      },
      {
        say: 'At a clinic, the front desk takes details only. It gives no medical advice. A medical talk needs a qualified interpreter.',
      },
      {
        speak: {
          text: '¿Cuál es su apellido?',
          say: 'kwahl ehs soo ah-peh-YEE-doh',
          means: 'What is your last name?',
        },
      },
      {
        speak: {
          text: 'Su cita es el catorce de marzo.',
          say: 'soo SEE-tah ehs ehl kah-TOHR-seh deh MAHR-soh',
          means: 'Your appointment is on March 14.',
        },
      },
      {
        speak: {
          text: 'Le mando un mensaje de texto.',
          say: 'leh MAHN-doh oon mehn-SAH-heh deh TEHKS-toh',
          means: 'I am sending you a text message.',
        },
      },
      {
        solve: {
          title: 'How many appointments fit?',
          prompt: 'The office books a 30-minute appointment every half hour, starting at 9:00 a.m. The last one before noon starts at 11:30. How many appointments are there between 9:00 and noon?',
          answer: 6,
          hints: [
            'List the start times: 9:00, 9:30, 10:00…',
            'Count each half hour up to 11:30.',
            '9:00, 9:30, 10:00, 10:30, 11:00, 11:30',
          ],
          solution: 'The starts are 9:00, 9:30, 10:00, 10:30, 11:00 and 11:30. That makes six appointments.',
          after: 'Right. Counting slots is what a scheduler does all day.',
        },
      },
      {
        translate: {
          ask: 'Write in Spanish: What is your phone number?',
          accept: [
            '¿Cuál es su número de teléfono?',
            '¿Cuál es tu número de teléfono?',
          ],
          hint: 'cuál es su …',
        },
      },
      {
        translate: {
          ask: 'Write in Spanish: Your appointment is on Tuesday at nine.',
          accept: [
            'Su cita es el martes a las nueve.',
            'Tu cita es el martes a las nueve.',
          ],
          hint: 'su cita es …',
        },
      },
      {
        check: {
          ask: 'How do you say “March 14” in Spanish?',
          replies: [
            'el catorce de marzo',
            'el marzo catorce',
            'el catorce marzo de',
            'catorce el de marzo',
          ],
          right: 0,
          why: 'Spanish says the day, then de, then the month: el catorce de marzo.',
        },
      },
      {
        note: {
          prompt: 'In your own words: what four things do you collect on a call, and how do you confirm them? Write the confirmation text you would send, in Spanish.',
          example: 'Hola, Ana. Su cita es el martes a las 3:30.',
        },
      },
      {
        pause: '¿Preguntas? Any questions about taking details, dates or privacy at the front desk? Hold V to talk, or type it.',
      },
    ],
    recap: [
      'Collect a name, its spelling, a phone number and a time. Read each back to confirm.',
      'Spanish dates put the day first: el catorce de marzo. 3/4 is April 3.',
      'Ask ¿Puede repetir, por favor? instead of guessing. Send a text to confirm in writing.',
      'Names, numbers and birth dates are private. A front desk takes details; it does not give medical advice.',
    ],
    words: [
      {
        term: 'la cita',
        means: 'the appointment',
        say: 'lah SEE-tah',
      },
      {
        term: 'el nombre',
        means: 'the first name; the name',
        say: 'ehl NOHM-breh',
      },
      {
        term: 'el apellido',
        means: 'the last name',
        say: 'ehl ah-peh-YEE-doh',
      },
      {
        term: 'el teléfono',
        means: 'the telephone, phone',
        say: 'ehl teh-LEH-foh-noh',
      },
      {
        term: 'el correo electrónico',
        means: 'the email',
        say: 'ehl koh-RREH-oh eh-lehk-TROH-nee-koh',
      },
      {
        term: 'llegar',
        means: 'to arrive',
        say: 'yeh-GAHR',
      },
      {
        term: 'antes',
        means: 'before, early',
        say: 'AHN-tehs',
      },
      {
        term: 'repetir',
        means: 'to repeat',
        say: 'rreh-peh-TEER',
      },
      {
        term: 'la fecha',
        means: 'the date',
        say: 'lah FEH-chah',
      },
      {
        term: 'el mensaje',
        means: 'the message',
        say: 'ehl mehn-SAH-heh',
      },
    ],
    homework: {
      deed: 'Write three appointment confirmation texts in Spanish and spell your name',
      how: '1. Write three short texts, each with a name, a day, a date and a time, such as: Hola, Ana. Su cita es el martes 14 de marzo a las 3:30. 2. Say each aloud, with the date in Spanish. 3. Spell your own first and last name aloud in Spanish letters and record it on your phone. 4. Keep the texts and the recording.',
      link: 'https://www.spanishdict.com',
    },
  },
  {
    id: 'span102-11',
    title: 'Teamwork: shifts, schedules and a message to a coworker',
    minutes: 13,
    goals: [
      'Say your work hours and ask a coworker to cover a shift',
      'Choose tú or usted at work, and keep safety in the right hands',
      'Work out a weekly schedule’s hours',
    ],
    steps: [
      {
        say: '¡Hola! Our case today: you work in a restaurant kitchen, the schedule is in a shared spreadsheet, and a coworker, Mateo, speaks Spanish.',
        board: {
          title: 'SPAN 102 · Lesson 11: Teamwork',
          lines: [
            'My hours and my days',
            'Asking for a swap',
            'Tú or usted?',
            'Safety signs',
          ],
        },
      },
      {
        say: 'Start with your own hours. Entro a las ocho means I start at eight. Termino a las cinco means I finish at five. Both are regular verbs you can build.',
        board: {
          title: 'My shift',
          lines: [
            'Entro a las ocho y termino a las cinco.',
            'Trabajo de lunes a viernes.',
            'Hoy no puedo. = I can’t today.',
            '¿Puedes trabajar el sábado?',
          ],
        },
      },
      {
        phrase: {
          text: 'Entro a las ocho y termino a las cinco.',
          say: 'EHN-troh ah lahs OH-choh ee tehr-MEE-noh ah lahs SEEN-koh',
          means: 'I start at eight and I finish at five.',
        },
      },
      {
        say: 'To ask a coworker to cover, say ¿Puedes trabajar el sábado? The word puedes comes from poder; you will learn it later, so learn this one whole.',
      },
      {
        phrase: {
          text: '¿Puedes trabajar el sábado?',
          say: 'PWEH-dehs trah-bah-HAHR ehl SAH-bah-dohs',
          means: 'Can you work on Saturday?',
        },
      },
      {
        say: 'A polite no is just as useful as a yes. Lo siento, hoy no puedo means I am sorry, I can’t today. Then add why in one short sentence.',
        board: {
          title: 'Yes, no, thanks',
          lines: [
            'Sí, puedo. = Yes, I can.',
            'Lo siento, no puedo. = Sorry, I can’t.',
            'Gracias por tu ayuda.',
            'Mañana por la mañana = tomorrow morning',
          ],
        },
      },
      {
        say: 'Before the shift, read the schedule: which days, which start and end times. Ask about anything unclear. Guessing about hours costs real pay.',
      },
      {
        phrase: {
          text: 'Lo siento, hoy no puedo.',
          say: 'loh SYEHN-toh, oy noh PWEH-doh',
          means: 'I am sorry, I cannot today.',
        },
      },
      {
        say: 'A good shift message has three parts: who, what, when. Use it in any team chat, in any language.',
        board: {
          title: 'A good shift message',
          lines: [
            'Hola, Mateo,',
            '¿Puedes trabajar el sábado de ocho a cuatro?',
            'Gracias por tu ayuda.',
            'Who, what, when, thanks',
          ],
        },
      },
      {
        say: 'Answer quickly, even when it is a no. A fast Lo siento, no puedo lets your coworker ask someone else in time.',
      },
      {
        check: {
          ask: 'In “mañana por la mañana”, what does each mañana mean?',
          replies: [
            'Tomorrow, then morning',
            'Morning, then tomorrow',
            'Both mean tomorrow',
            'Both mean morning',
          ],
          right: 0,
          why: 'The first mañana is tomorrow, and por la mañana is in the morning. Said together they are tomorrow morning.',
        },
      },
      {
        say: 'Tú or usted? With a coworker your own age, tú is normal. With a boss or an older customer, start with usted until they say tutéame, call me tú.',
      },
      {
        say: 'Keep work chat professional: no slang you are unsure of and no jokes about accents. Be as careful in Spanish as in English.',
      },
      {
        check: {
          ask: 'Your boss, a stranger in her fifties, is at the desk. How do you ask about the schedule?',
          replies: [
            '¿Tienes el horario?',
            '¿Tiene el horario?',
            '¿Tengo el horario?',
            '¿Tienen el horario?',
          ],
          right: 1,
          why: 'For a boss you do not know, use usted. Usted takes the he/she form: ¿Tiene el horario?',
        },
      },
      {
        say: 'A team respects each coworker. Do not assume a language from a name or face, or ask a bilingual coworker to translate all day.',
      },
      {
        say: 'Safety is different. A sign like Cuidado: piso mojado, wet floor, protects people. U.S. safety rules expect training in a language workers understand.',
      },
      {
        check: {
          ask: 'A new safety sign for the kitchen needs Spanish. What is the best practice?',
          replies: [
            'Run it through a free app and post it',
            'Write it yourself with class Spanish',
            'Have a qualified translator or a fluent speaker write or check it',
            'Leave it in English only',
          ],
          right: 2,
          why: 'A wrong word on a safety sign can cause an injury. Have a qualified person write or check it.',
        },
      },
      {
        say: 'Check a schedule’s total hours before you accept it. A shift that looks short can add up, and a long one should come with a break.',
      },
      {
        solve: {
          title: 'Hours in a week',
          prompt: 'Mateo works Monday to Friday, 8:00 a.m. to 4:00 p.m., with a 30-minute unpaid break each day. How many paid hours does he work in a week?',
          answer: 37.5,
          unit: 'hours',
          hints: [
            'Find one day first: 8:00 to 4:00 is eight hours.',
            'Subtract the 30-minute break: 8 − 0.5 = 7.5 hours.',
            '7.5 × 5 days',
          ],
          solution: 'One day is 8 − 0.5 = 7.5 hours. Five days: 7.5 × 5 = 37.5 hours.',
          after: 'Good. Checking a schedule’s total is something every new employee should do.',
        },
      },
      {
        speak: {
          text: 'Entro a las ocho.',
          say: 'EHN-troh ah lahs OH-choh',
          means: 'I start at eight.',
        },
      },
      {
        speak: {
          text: '¿Puedes trabajar el sábado?',
          say: 'PWEH-dehs trah-bah-HAHR ehl SAH-bah-dohs',
          means: 'Can you work on Saturday?',
        },
      },
      {
        speak: {
          text: 'Gracias por tu ayuda.',
          say: 'GRAH-syahs pohr too ah-YOO-dah',
          means: 'Thank you for your help.',
        },
      },
      {
        phrase: {
          text: 'Gracias por tu ayuda.',
          say: 'GRAH-syahs pohr too ah-YOO-dah',
          means: 'Thank you for your help.',
        },
      },
      {
        translate: {
          ask: 'Write in Spanish: I start at eight and finish at four.',
          accept: [
            'Entro a las ocho y termino a las cuatro.',
            'Empiezo a las ocho y termino a las cuatro.',
          ],
          hint: 'entro a las …',
        },
      },
      {
        translate: {
          ask: 'Write in Spanish: Thank you for your help.',
          accept: ['Gracias por tu ayuda.', 'Gracias por su ayuda.'],
          hint: 'gracias por …',
        },
      },
      {
        listen: {
          text: 'Hoy no puedo, trabajo hasta las seis.',
          ask: 'Why can he not come?',
          replies: ['He works until six', 'He studies until six', 'He is at the bank'],
          right: 0,
          why: 'Trabajo hasta las seis means I work until six. Hasta is until.',
        },
      },
      {
        note: {
          prompt: 'In your own words: how do you tell a coworker your hours and ask them to cover a shift? Write the Spanish message you would put in the team chat.',
          example: 'Hola Mateo, ¿puedes trabajar el sábado? Gracias por tu ayuda.',
        },
      },
      {
        pause: '¿Preguntas? Any questions about hours, tú and usted at work, or safety signs? Hold V to talk, or type it.',
      },
    ],
    recap: [
      'Say your shift: Entro a las ocho y termino a las cinco. Ask for cover with ¿Puedes trabajar el sábado?',
      'Say no kindly: Lo siento, hoy no puedo. Mañana por la mañana is tomorrow morning.',
      'Use tú with peers and usted with bosses and older customers until they say otherwise.',
      'Safety signs and training must be right: have a qualified person write or check them.',
    ],
    words: [
      {
        term: 'el turno',
        means: 'the shift',
        say: 'ehl TOOR-noh',
      },
      {
        term: 'el horario',
        means: 'the schedule',
        say: 'ehl oh-RAH-ryoh',
      },
      {
        term: 'el jefe',
        means: 'the boss (la jefa, f.)',
        say: 'ehl HEH-feh',
      },
      {
        term: 'el compañero',
        means: 'the coworker, mate (la compañera, f.)',
        say: 'ehl kohm-pah-NYEH-roh',
      },
      {
        term: 'hasta',
        means: 'until, up to',
        say: 'AHS-tah',
      },
      {
        term: 'hoy',
        means: 'today',
        say: 'oy',
      },
      {
        term: 'mañana',
        means: 'tomorrow; morning',
        say: 'mah-NYAH-nah',
      },
      {
        term: 'lo siento',
        means: 'I am sorry',
        say: 'loh SYEHN-toh',
      },
      {
        term: 'la ayuda',
        means: 'the help',
        say: 'lah ah-YOO-dah',
      },
      {
        term: 'cuidado',
        means: 'careful, caution',
        say: 'kwee-DAH-doh',
      },
    ],
    homework: {
      deed: 'Build your real week as a Spanish schedule in a spreadsheet',
      how: '1. Open a free spreadsheet such as Google Sheets. 2. Put the days in Spanish across the top and hours down the side. 3. Fill in your real week: work, class, practice. Use entro and termino for starts and ends. 4. Write a message in Spanish asking a friend to swap or cover something. Do not send it unless it is real. Save the file.',
      link: 'https://www.google.com/sheets/about/',
    },
  },
  {
    id: 'span102-12',
    title: 'Putting it in writing: a notice and a short email',
    minutes: 13,
    goals: [
      'Write a short bilingual notice with opening hours',
      'Write a polite formal email in Spanish with a greeting and a closing',
      'Type Spanish letters and check a translation before it is used',
    ],
    steps: [
      {
        say: '¡Buenas tardes! Our case today: a small shop asks you for a bilingual sign for the door and to answer one email from a customer, Sr. López.',
        board: {
          title: 'SPAN 102 · Lesson 12: In writing',
          lines: [
            'A notice with hours',
            'A short formal email',
            'Typing Spanish letters',
            'Check before you post',
          ],
        },
      },
      {
        say: 'A good notice is short and clear. It says what is open, when, and when it is closed. Use abierto for open and cerrado for closed.',
        board: {
          title: 'A notice',
          lines: [
            'ABIERTO de lunes a viernes, de 8 a 5',
            'CERRADO los domingos',
            'Gracias por su visita',
            'Gracias por su paciencia',
          ],
        },
      },
      {
        say: 'Use the same plan for every notice: open or closed, the days, the hours. Add a thank-you if there is room.',
        board: {
          title: 'A plan for a notice',
          lines: [
            '1. ABIERTO or CERRADO',
            '2. The days: de lunes a viernes',
            '3. The hours: de 8 a 5',
            '4. A thank-you',
          ],
        },
      },
      {
        say: 'Keep sentences short. One idea per sentence is easier to read, easier to check and less likely to go wrong in translation.',
      },
      {
        phrase: {
          text: 'Abierto de lunes a viernes.',
          say: 'ah-BYEHR-toh deh LOO-nehs ah BYEHR-nehs',
          means: 'Open Monday to Friday.',
        },
      },
      {
        speak: {
          text: 'Cerrado los domingos.',
          say: 'seh-RRAH-doh lohs doh-MEEN-gohs',
          means: 'Closed on Sundays.',
        },
      },
      {
        say: 'A formal email follows a plan: greeting, one or two clear sentences, a closing and your name. It takes five minutes once you know it.',
        board: {
          title: 'A formal email',
          lines: [
            'Estimado Sr. López:',
            'Gracias por su mensaje.',
            'Su pedido llega el jueves.',
            'Saludos cordiales, Ana',
          ],
        },
      },
      {
        phrase: {
          text: 'Estimado señor López:',
          say: 'ehs-tee-MAH-doh seh-NYOHR LOH-pehs',
          means: 'Dear Mr. López:',
        },
      },
      {
        say: 'Estimado is dear. For a woman it is Estimada. Use Sr. for señor and Sra. for señora. After the greeting Spanish emails use a colon, not a comma.',
      },
      {
        phrase: {
          text: 'Gracias por su mensaje.',
          say: 'GRAH-syahs pohr soo mehn-SAH-heh',
          means: 'Thank you for your message.',
        },
      },
      {
        phrase: {
          text: 'Su pedido llega el jueves.',
          say: 'soo peh-DEE-doh YEH-gah ehl HWEH-behs',
          means: 'Your order arrives on Thursday.',
        },
      },
      {
        phrase: {
          text: 'Saludos cordiales.',
          say: 'sah-LOO-dohs kohr-DYAH-lehs',
          means: 'Kind regards.',
        },
      },
      {
        say: 'Use su for you in business writing, the same usted as at the counter. Tú is too casual for a customer you do not know.',
      },
      {
        speak: {
          text: 'Gracias por su mensaje.',
          say: 'GRAH-syahs pohr soo mehn-SAH-heh',
          means: 'Thank you for your message.',
        },
      },
      {
        speak: {
          text: 'Saludos cordiales.',
          say: 'sah-LOO-dohs kohr-DYAH-lehs',
          means: 'Kind regards.',
        },
      },
      {
        check: {
          ask: 'How do you open a formal email to Mr. López?',
          replies: ['Hola López,', 'Oye, López:', 'Hasta luego, López', 'Estimado Sr. López:'],
          right: 3,
          why: 'A formal greeting is Estimado Sr. López, followed by a colon.',
        },
      },
      {
        say: 'You need ñ, á, é, í, ó, ú, ¿ and ¡. On a phone, hold the letter key and pick the accented one. On a computer, add a Spanish or international keyboard.',
      },
      {
        say: 'Read it aloud before you send it. If you stumble, your reader will too. Fix long sentences and missing accents.',
      },
      {
        check: {
          ask: 'How do you type ñ and á on a phone?',
          replies: [
            'Hold the n or a key and pick the letter',
            'Type nn and aa',
            'It cannot be done',
            'Switch to all capitals',
          ],
          right: 0,
          why: 'On most phones, holding a letter key shows its accented forms. A computer keyboard can be set to Spanish or international.',
        },
      },
      {
        say: 'Machine translation helps with single words. A whole sign or email can come out wrong or rude. Have a Spanish speaker read it first.',
      },
      {
        check: {
          ask: 'A free app translates your sign. What do you do before it goes up?',
          replies: [
            'Print it at once',
            'Ask a Spanish speaker to read it',
            'Add exclamation marks',
            'Remove the accents',
          ],
          right: 1,
          why: 'Apps make mistakes a reader would spot at once. A quick check by a person is the standard.',
        },
      },
      {
        say: 'Now you write one. Reply to Sr. López as the shop would: a formal greeting, a thank-you, the delivery day and a polite closing.',
      },
      {
        say: 'Aim for about thirty words. A short email that is correct beats a long one with mistakes, and it is easier for him to read.',
      },
      {
        code: {
          title: 'Reply to Sr. López',
          kind: 'write',
          prompt: 'Write a short formal reply in Spanish to Sr. López, whose order arrives on Thursday. Greet him, thank him for his message, give the day, and close politely.',
          starter: 'Hola López,',
          tests: [
            {
              name: 'Starts formally with Estimado',
              uses: 'Estimad',
            },
            {
              name: 'Thanks him: Gracias',
              uses: 'gracias',
              flags: 'i',
            },
            {
              name: 'Says the day: jueves',
              uses: 'jueves',
              flags: 'i',
            },
            {
              name: 'Closes with Saludos',
              uses: 'Saludos|Atentamente',
            },
            {
              name: '20 to 70 words',
              words: [20, 70],
            },
          ],
          hints: [
            'Start with Estimado Sr. López: and a colon.',
            'Then: Gracias por su mensaje. Su pedido llega el …',
            'Close with Saludos cordiales and your name on a new line.',
          ],
          solution: 'Estimado Sr. López:\n\nGracias por su mensaje. Su pedido llega el jueves por la mañana. La tienda abre de lunes a viernes, de ocho a cinco. Si tiene otra pregunta, escriba a este correo.\n\nSaludos cordiales,\nAna',
          review: 'Check formal greeting with a colon, thanks, the day, a closing, usted forms (su), and no tú.',
          after: 'That is a real business email. Send one like it in Spanish at a job and people notice.',
        },
      },
      {
        translate: {
          ask: 'Write in Spanish: Open Monday to Friday.',
          accept: ['Abierto de lunes a viernes.', 'Abierto lunes a viernes.'],
          hint: 'abierto de …',
        },
      },
      {
        translate: {
          ask: 'Write in Spanish: Closed on Sundays.',
          accept: ['Cerrado los domingos.'],
          hint: 'cerrado …',
        },
      },
      {
        listen: {
          text: 'Su pedido llega el jueves.',
          ask: 'When does the order arrive?',
          replies: ['Tuesday', 'Friday', 'Thursday'],
          right: 2,
          why: 'Jueves is Thursday. Martes is Tuesday and viernes is Friday.',
        },
      },
      {
        explain: {
          ask: 'Explain in your own words how a Spanish formal email is built, from greeting to closing.',
          look: ['Estimado', 'gracias', 'saludos', 'su'],
          model: 'Start with Estimado or Estimada and a colon, thank the person, give the one clear fact, use su for you, and close with Saludos cordiales and a name.',
        },
      },
      {
        pause: '¿Preguntas? Any questions about notices, the email plan, typing accents or checking a translation? Hold V to talk, or type it.',
      },
    ],
    recap: [
      'A notice is short: abierto and cerrado with the days and hours.',
      'A formal email has a greeting with a colon, a thank-you, one fact, a closing and a name.',
      'Hold a letter key on a phone for ñ and accents; set a Spanish or international keyboard on a computer.',
      'Never post a machine translation unchecked. Have a Spanish speaker read it first.',
    ],
    words: [
      {
        term: 'abierto',
        means: 'open',
        say: 'ah-BYEHR-toh',
      },
      {
        term: 'cerrado',
        means: 'closed',
        say: 'seh-RRAH-doh',
      },
      {
        term: 'el aviso',
        means: 'the notice',
        say: 'ehl ah-BEE-soh',
      },
      {
        term: 'el cartel',
        means: 'the sign, poster',
        say: 'ehl kahr-TEHL',
      },
      {
        term: 'estimado',
        means: 'dear (estimada, f.)',
        say: 'ehs-tee-MAH-doh',
      },
      {
        term: 'saludos',
        means: 'regards, greetings',
        say: 'sah-LOO-dohs',
      },
      {
        term: 'el mensaje',
        means: 'the message',
        say: 'ehl mehn-SAH-heh',
      },
      {
        term: 'el acento',
        means: 'the accent mark',
        say: 'ehl ah-SEHN-toh',
      },
    ],
    homework: {
      deed: 'Write a bilingual notice and a four-sentence formal email in Spanish',
      how: '1. Pick a real or imaginary business. 2. Write a door notice with its opening and closing days and hours in Spanish. 3. Write a four-sentence formal reply email with a greeting, a thank-you, one fact and a closing. 4. Have a Spanish speaker or tutor read both if you can, then save them as one document or PDF.',
      link: 'https://www.spanishdict.com',
    },
  },
  {
    id: 'span102-13',
    title: 'Plan it: a two-minute Spanish introduction',
    minutes: 13,
    goals: [
      'Choose a project you can finish in four sittings and say who it is for',
      'Split it into four blocks with a sentence goal for each',
      'Set dates and decide what stays private',
    ],
    steps: [
      {
        say: '¡Hola! This is the last unit, and it is yours. Over four lessons you make one real thing: a two-minute introduction of yourself in Spanish.',
        board: {
          title: 'SPAN 102 · Lesson 13: Plan it',
          lines: [
            'The project: mi presentación',
            'Four blocks',
            'Who it is for',
            'Four sittings',
          ],
        },
      },
      {
        say: 'Your project is a recording, audio or video, with a one-page script. In it you present your family, your tastes, your week and your routine.',
        board: {
          title: 'Four blocks, four sentences each',
          lines: [
            '1. Mi familia: tener, de, mi, mis',
            '2. Me gusta: food, drinks, a café order',
            '3. Mi semana: days and times',
            '4. Mi rutina: regular verbs',
          ],
        },
      },
      {
        say: 'Each block uses what you learned: the family block uses tener and mi; the second, gustar; the third, times; the fourth, regular verbs.',
      },
      {
        say: 'Sixteen sentences, four per block, is about two minutes for a beginner. Aim for no more. A short, clean recording beats a long, messy one.',
      },
      {
        phrase: {
          text: 'Me llamo Sam y tengo veinte años.',
          say: 'meh YAH-moh sahm ee TEHN-goh BAYN-teh AH-nyohs',
          means: 'My name is Sam and I am twenty years old.',
        },
      },
      {
        phrase: {
          text: 'Esta es mi familia.',
          say: 'EHS-tah ehs mee fah-MEE-lyah',
          means: 'This is my family.',
        },
      },
      {
        say: 'Why a project? A finished thing proves you can use the language, to a teacher, an employer or yourself, and it shows your progress.',
      },
      {
        say: 'Write the sentence goals now, not the sentences. Under family: my name and age, who I live with, one relative. The words come next lesson.',
      },
      {
        say: 'Decide who it is for: a friend, a teacher, a tutor, a language partner, or just you in a year. The audience tells you how formal to be.',
        board: {
          title: 'Plan on one page',
          lines: [
            'Who is it for?',
            'Audio or video? (a phone is enough)',
            'Where will you keep it?',
            'What stays private?',
          ],
        },
      },
      {
        say: 'Choose the medium you will actually finish. Audio is easiest. Video shows your face and room, so check what is behind you first.',
      },
      {
        say: 'Never put your address, phone number, school or workplace in a recording you share. A first name and your family’s roles are plenty.',
      },
      {
        check: {
          ask: 'Which detail should NOT go in a recording you share?',
          replies: [
            'Your first name',
            'Your home address',
            'Your favorite food',
            'The days you study',
          ],
          right: 1,
          why: 'A home address is private. First names and everyday tastes are safe to share.',
        },
      },
      {
        check: {
          ask: 'Why plan four short blocks instead of one long script?',
          replies: [
            'Short blocks are easier to write, check and re-record one at a time',
            'Spanish needs four paragraphs',
            'It makes the video longer',
            'A teacher requires it',
          ],
          right: 0,
          why: 'Small blocks let you fix one part without redoing everything.',
        },
      },
      {
        say: 'Plan backward from the end. If you want it done in two weeks, your sittings are about three days apart. Put them in your calendar now.',
      },
      {
        say: 'Set a date for each sitting: plan today, write and record next, check and improve third, finish and show last. A plan with dates gets done.',
        board: {
          title: 'Your four sittings',
          lines: [
            'Today: plan, outline, choose dates',
            'Next: write the script, record take one',
            'Then: check, fix, record take two',
            'Last: finish, save, show',
          ],
        },
      },
      {
        say: 'Pick the audience before you write. For a tutor a little formal is right. For a friend you can use tú. Choose once and keep to it.',
      },
      {
        check: {
          ask: 'About how many sentences fit in a two-minute beginner recording?',
          replies: ['3', '60', '100', '12 to 16'],
          right: 3,
          why: 'A beginner speaks slowly. Twelve to sixteen short sentences is about two minutes.',
        },
      },
      {
        speak: {
          text: 'Me llamo Sam.',
          say: 'meh YAH-moh sahm',
          means: 'My name is Sam.',
        },
      },
      {
        speak: {
          text: 'Vivo con mi familia.',
          say: 'BEE-boh kohn mee fah-MEE-lyah',
          means: 'I live with my family.',
        },
      },
      {
        speak: {
          text: 'Estudio español todos los días.',
          say: 'ehs-TOO-dyoh ehs-pah-NYOHL TOH-dohs lohs DEE-ahs',
          means: 'I study Spanish every day.',
        },
      },
      {
        phrase: {
          text: 'Me gusta mucho el café con leche.',
          say: 'meh GOOS-tah MOO-choh ehl kah-FEH kohn LEH-cheh',
          means: 'I like coffee with milk a lot.',
        },
      },
      {
        phrase: {
          text: 'Los lunes estudio por la tarde.',
          say: 'lohs LOO-nehs ehs-TOO-dyoh pohr lah TAHR-deh',
          means: 'On Mondays I study in the afternoon.',
        },
      },
      {
        lab: {
          title: 'Sort the sentences into blocks',
          at: 0,
          intro: 'Come to the demonstration table. I have laid out sentence cards. Sort each card into its block: family, tastes, week or routine.',
          steps: [
            {
              do: 'Pick up the first card',
              ask: 'The card says “Tengo dos hermanos.” Which block is it?',
              replies: ['Mi semana', 'Mi familia', 'Mi rutina'],
              right: 1,
              why: 'Tengo dos hermanos is about family, so it belongs in the first block.',
            },
            {
              do: 'Pick up the second card',
              ask: 'The card says “Me gusta el café.” Which block is it?',
              replies: ['Me gusta', 'Mi familia', 'Mi semana'],
              right: 0,
              why: 'Me gusta el café says what you like, so it is a taste.',
            },
            {
              do: 'Pick up the third card',
              ask: 'The card says “Los lunes trabajo.” Which block is it?',
              replies: ['Mi familia', 'Mi rutina', 'Mi semana'],
              right: 2,
              why: 'A day and a time make it part of the week. Los lunes tells when.',
            },
            {
              do: 'Pick up the fourth card',
              see: 'It says “Camino a la escuela.” A verb about what you do each day: that is the routine block.',
            },
          ],
          record: 'Write four sentences, one per block, about your own life.',
          after: 'Good. If you can sort sentences like that, you can outline your own project.',
        },
      },
      {
        translate: {
          ask: 'Write in Spanish: I live with my parents.',
          accept: ['Vivo con mis padres.', 'Yo vivo con mis padres.'],
          hint: 'vivo con …',
        },
      },
      {
        translate: {
          ask: 'Write in Spanish: I like coffee.',
          accept: ['Me gusta el café.'],
          hint: 'me gusta …',
        },
      },
      {
        listen: {
          text: 'Tengo una hermana y dos hermanos.',
          ask: 'How many brothers and sisters does he have?',
          replies: ['One', 'Two', 'Three'],
          right: 2,
          why: 'One sister plus two brothers makes three.',
        },
      },
      {
        note: {
          prompt: 'In your own words: who is your recording for, which medium will you use and what are your four blocks? Add the dates of your four sittings.',
          example: 'Para un amigo, audio, cuatro bloques.',
        },
      },
      {
        pause: '¿Preguntas? Any questions about your project, its blocks or what to keep private? Hold V to talk, or type it.',
      },
    ],
    recap: [
      'The project is a two-minute introduction in Spanish: four blocks of about four sentences each.',
      'The blocks are family, tastes, week and routine, and they use tener, gustar, times and regular verbs.',
      'Decide the audience, the medium, where to keep it and what stays private.',
      'Set a date for each of the four sittings. A plan with dates gets finished.',
    ],
    words: [
      {
        term: 'el plan',
        means: 'the plan',
        say: 'ehl plahn',
      },
      {
        term: 'el guion',
        means: 'the script',
        say: 'ehl GYOHN',
      },
      {
        term: 'grabar',
        means: 'to record',
        say: 'grah-BAHR',
      },
      {
        term: 'el borrador',
        means: 'the draft',
        say: 'ehl boh-rrah-DOHR',
      },
      {
        term: 'la meta',
        means: 'the goal',
        say: 'lah MEH-tah',
      },
      {
        term: 'el tema',
        means: 'the topic',
        say: 'ehl TEH-mah',
      },
      {
        term: 'el mensaje de voz',
        means: 'the voice message',
        say: 'ehl mehn-SAH-heh deh bohs',
      },
      {
        term: 'practicar',
        means: 'to practice',
        say: 'prahk-tee-KAHR',
      },
    ],
    homework: {
      deed: 'Plan your two-minute Spanish introduction on one page',
      how: '1. Decide who it is for and whether it is audio or video. 2. Write four headings (family, tastes, week, routine) and four sentence ideas under each. 3. Choose a date for each of the next three sittings. 4. List five phrases or verbs from the class that you will use, and mark what stays private. Keep the page.',
      link: 'https://www.spanishdict.com',
    },
  },
  {
    id: 'span102-14',
    title: 'Do it: write the script and record a first take',
    minutes: 14,
    goals: [
      'Write sixteen short sentences from patterns you know',
      'Link your four blocks with primero, después and por último',
      'Record a rough first take and listen to it',
    ],
    steps: [
      {
        say: '¡Buenos días! Today you do the project: write the script and record a rough first take. Rough is the goal, because you will improve it next time.',
        board: {
          title: 'SPAN 102 · Lesson 14: Do it',
          lines: [
            'Write from patterns',
            'Link the blocks',
            'Record take one',
            'Listen back',
          ],
        },
      },
      {
        say: 'Write from patterns, not from English. Take a sentence you know, like Mi madre tiene cuarenta años, and change the facts.',
        board: {
          title: 'Patterns to copy',
          lines: [
            'Tengo dos hermanos. → Tengo una hermana.',
            'Mi madre se llama Rosa. → Mi tío se llama Tom.',
            'Me gusta el café. → Me gustan las fresas.',
            'Trabajo los lunes. → Estudio los martes.',
          ],
        },
      },
      {
        say: 'Do not translate English word by word. That is how mistakes appear. If you need a word, look it up and check if it is el or la.',
      },
      {
        check: {
          ask: 'You do not know whether a noun is el or la. What is the best step?',
          replies: [
            'Guess el',
            'Check a dictionary such as SpanishDict',
            'Skip the noun',
            'Always use la',
          ],
          right: 1,
          why: 'A dictionary shows the gender. Checking a word takes ten seconds and saves a mistake.',
        },
      },
      {
        say: 'Start with the easiest block, your family. You know all the words already, so it gives you a quick win and sets a clean pattern.',
      },
      {
        say: 'Now link your blocks so it sounds like a talk, not a list. Use primero for first, después for then and por último for finally.',
        board: {
          title: 'Link your blocks',
          lines: [
            'Primero, mi familia.',
            'Después, mi rutina.',
            'Por último, gracias por escuchar.',
            'Short, clear, in order',
          ],
        },
      },
      {
        phrase: {
          text: 'Primero, mi familia. Después, mi rutina.',
          say: 'pree-MEH-roh, mee fah-MEE-lyah. dehs-PWEHS, mee rroo-TEE-nah',
          means: 'First, my family. Then, my routine.',
        },
      },
      {
        phrase: {
          text: 'Por último, gracias por escuchar.',
          say: 'pohr OOL-tee-moh, GRAH-syahs pohr ehs-koo-CHAHR',
          means: 'Finally, thank you for listening.',
        },
      },
      {
        phrase: {
          text: 'Mi madre se llama Rosa y tiene cuarenta años.',
          say: 'mee MAH-dreh seh YAH-mah RROH-sah ee TYEH-neh kwah-REHN-tah AH-nyohs',
          means: 'My mother is called Rosa and she is forty.',
        },
      },
      {
        phrase: {
          text: 'Vivo con mis padres y mi hermana.',
          say: 'BEE-boh kohn mees PAH-drehs ee mee ehr-MAH-nah',
          means: 'I live with my parents and my sister.',
        },
      },
      {
        check: {
          ask: 'Which line links two blocks well?',
          replies: [
            'Familia después primero mi día.',
            'Mi familia mi día después.',
            'Y y mi familia y mi día.',
            'Primero, mi familia. Después, mi día.',
          ],
          right: 3,
          why: 'Primero and después put the blocks in order and make it sound like a talk.',
        },
      },
      {
        say: 'Keep each sentence short, eight words or fewer. A short sentence has fewer places to go wrong and is easier to say smoothly.',
      },
      {
        say: 'Write each block on its own half page. Four short sentences each. Read it aloud as you write, and change any sentence that makes you stumble.',
      },
      {
        say: 'Say each sentence out loud before you write it down. If you cannot say it smoothly, it is probably too hard for this script.',
      },
      {
        say: 'When you record, find a quiet room and hold the phone about eight inches (twenty centimeters) from your mouth. Read slowly, and pause between blocks.',
        board: {
          title: 'Recording tips',
          lines: [
            'A quiet room, a phone, no music',
            'About 20 cm from your mouth',
            'Slow is clear. Pause between blocks.',
            'Do not stop for mistakes: take one is a draft',
          ],
        },
      },
      {
        check: {
          ask: 'Why record a rough first take?',
          replies: [
            'To hear problems you cannot hear while speaking',
            'To turn it in',
            'To save time',
            'To avoid writing',
          ],
          right: 0,
          why: 'Listening back reveals pronunciation, speed and mistakes you cannot notice while talking.',
        },
      },
      {
        say: 'Name your files clearly from the start, such as presentacion-toma1 for take one. With three takes, clear names save you from confusion.',
      },
      {
        say: 'Do not stop to fix mistakes in take one. Let it run to the end. Mark the problems on the script while you listen, then fix them in the next sitting.',
      },
      {
        speak: {
          text: 'Primero, mi familia.',
          say: 'pree-MEH-roh, mee fah-MEE-lyah',
          means: 'First, my family.',
        },
      },
      {
        speak: {
          text: 'Después, mi rutina.',
          say: 'dehs-PWEHS, mee rroo-TEE-nah',
          means: 'Then, my routine.',
        },
      },
      {
        speak: {
          text: 'Gracias por escuchar.',
          say: 'GRAH-syahs pohr ehs-koo-CHAHR',
          means: 'Thank you for listening.',
        },
      },
      {
        code: {
          title: 'Write your family block',
          kind: 'write',
          prompt: 'Write the family block of your script in Spanish: three or four sentences with your name, your age, who you live with and one relative with an age.',
          starter: 'Hola.',
          tests: [
            {
              name: 'Uses tengo or tiene',
              uses: '\\b(tengo|tiene)\\b',
              flags: 'i',
            },
            {
              name: 'Uses mi or mis',
              uses: '\\b(mi|mis)\\b',
              flags: 'i',
            },
            {
              name: 'Mentions years: años',
              uses: 'años',
              flags: 'i',
            },
            {
              name: '3 to 6 sentences',
              sentences: [3, 6],
            },
            {
              name: '20 to 60 words',
              words: [20, 60],
            },
          ],
          hints: [
            'Start with Me llamo … y tengo … años.',
            'Add Vivo con mis padres. Then: Mi hermana tiene … años.',
            'Count your sentences: aim for four.',
          ],
          solution: 'Me llamo Sam y tengo veinte años. Vivo con mis padres y mi hermana. Mi madre se llama Rosa y tiene cuarenta y ocho años. Mi hermana tiene quince años.',
          review: 'Check verb endings (tengo, tiene), mi and mis agree with the noun, age with tener, and short clear sentences.',
          after: 'There is your first block, and it is yours. Write the other three the same way.',
        },
      },
      {
        say: 'Write all four blocks now, then record. If you have time, record once with the script in hand, and once from memory with only the headings.',
      },
      {
        translate: {
          ask: 'Write in Spanish: First, my family. Then, my day.',
          accept: ['Primero, mi familia. Después, mi día.'],
          hint: 'primero …',
        },
      },
      {
        translate: {
          ask: 'Write in Spanish: Thank you for listening.',
          accept: ['Gracias por escuchar.'],
          hint: 'gracias por …',
        },
      },
      {
        listen: {
          text: 'Por último, gracias por escuchar.',
          ask: 'What does the speaker do?',
          replies: ['Starts the talk', 'Ends the talk', 'Asks a question'],
          right: 1,
          why: 'Por último means finally, and thank you for listening is how a talk ends.',
        },
      },
      {
        note: {
          prompt: 'In your own words: how do you write from patterns, and what will you listen for in your first take? Write one sentence you will check.',
          example: 'Escucho los verbos y mi y mis.',
        },
      },
      {
        pause: '¿Preguntas? Any questions about writing the script, linking blocks or recording? Hold V to talk, or type it.',
      },
    ],
    recap: [
      'Write from patterns you know and change the facts. Do not translate word by word from English.',
      'Check unknown nouns for el or la in a dictionary.',
      'Link blocks with primero, después and por último, and end with thanks.',
      'Record a rough first take in a quiet room, read slowly, and listen back.',
    ],
    words: [
      {
        term: 'primero',
        means: 'first',
        say: 'pree-MEH-roh',
      },
      {
        term: 'después',
        means: 'then, afterwards',
        say: 'dehs-PWEHS',
      },
      {
        term: 'por último',
        means: 'finally',
        say: 'pohr OOL-tee-moh',
      },
      {
        term: 'despacio',
        means: 'slowly',
        say: 'dehs-PAH-syoh',
      },
      {
        term: 'la voz',
        means: 'the voice',
        say: 'lah bohs',
      },
      {
        term: 'claro',
        means: 'clear',
        say: 'KLAH-roh',
      },
      {
        term: 'el diccionario',
        means: 'the dictionary',
        say: 'ehl deek-syoh-NAH-ryoh',
      },
      {
        term: 'la grabación',
        means: 'the recording',
        say: 'lah grah-bah-SYOHN',
      },
      {
        term: 'la pausa',
        means: 'the pause',
        say: 'lah POW-sah',
      },
    ],
    homework: {
      deed: 'Write your four-block script and record a rough first take',
      how: '1. Write about 16 sentences in four blocks, using patterns from class. 2. Add primero, después and por último between blocks. 3. Check each noun’s gender in a dictionary. 4. Record one rough take on your phone, then listen once and mark every problem on the script. Save the script and the recording.',
      link: 'https://www.spanishdict.com',
    },
  },
  {
    id: 'span102-15',
    title: 'Check and improve: agreement, endings and sound',
    minutes: 13,
    goals: [
      'Run four checks on your script and fix what they find',
      'Ask a real person for specific feedback and take it well',
      'Record a better second take',
    ],
    steps: [
      {
        say: '¡Hola! You have a script and a rough take. Today you make it better, with a method professionals use: check, get feedback, fix, record again.',
        board: {
          title: 'SPAN 102 · Lesson 15: Check and improve',
          lines: ['Four checks', 'Asking for feedback', 'Sound', 'Take two'],
        },
      },
      {
        say: 'Run four checks on every sentence. They find most of the mistakes a beginner makes. Do them on paper with a pencil, one check at a time.',
        board: {
          title: 'The four checks',
          lines: [
            '1. Verb ending matches who',
            '2. mi, mis, el, la match the noun',
            '3. Accents, ¿ and ¡',
            '4. Numbers and times',
          ],
        },
      },
      {
        say: 'Check one. Find the verb and the subject. Tengo goes with yo, tiene with ella, tienen with ellos. If the ending does not fit, fix it.',
      },
      {
        say: 'Check two. Find each noun and its small word. Mi hermanas should be mis hermanas. El madre should be la madre. Plural nouns need plural words.',
      },
      {
        check: {
          ask: 'Which sentence passes all four checks?',
          replies: [
            'Mis hermano trabajan los lunes.',
            'Mi hermano trabaja los lunes.',
            'Mi hermano trabajan los lunes.',
            'Mis hermano trabaja los lunes.',
          ],
          right: 1,
          why: 'One brother, so mi hermano and trabaja. The others mix singular and plural.',
        },
      },
      {
        code: {
          title: 'Fix the paragraph',
          kind: 'write',
          prompt: 'This paragraph has four mistakes. Rewrite it correctly: mi/mis, two verb endings, and a verb that should not be an infinitive.',
          starter: 'Mi hermanas tiene quince años. Yo vivir en Denver. Nosotros trabajo los lunes.',
          tests: [
            {
              name: 'Uses Mis hermanas',
              uses: 'Mis hermanas',
            },
            {
              name: 'Uses tienen',
              uses: '\\btienen\\b',
              flags: 'i',
            },
            {
              name: 'Uses vivo',
              uses: '\\bvivo\\b',
              flags: 'i',
            },
            {
              name: 'Uses trabajamos',
              uses: '\\btrabajamos\\b',
              flags: 'i',
            },
            {
              name: 'No hermanas tiene',
              lacks: '\\bhermanas tiene\\b',
              flags: 'i',
            },
          ],
          hints: [
            'Hermanas is plural, so mis and tienen.',
            'Yo takes the -o form of vivir: vivo.',
            'Nosotros takes -amos on an -ar verb.',
          ],
          solution: 'Mis hermanas tienen quince años. Yo vivo en Denver. Nosotros trabajamos los lunes.',
          review: 'Check plural agreement, the yo form, the nosotros form, and that all three are fixed.',
          after: 'Four mistakes, four fixes. Run the checks on every sentence of your script.',
        },
      },
      {
        say: 'Fix one check at a time, not all at once. Do the verb endings first, then the small words, then the marks, then the numbers.',
      },
      {
        say: 'Check three. Look for accents and the upside-down marks: ¿Cómo estás? and ¡Hola! A missing accent can change a word: él is he, el is the.',
      },
      {
        say: 'Check four. Say each number and time out loud and read it against the digits. Son las tres y media. Tengo veinte años. Numbers are easy to mix up.',
      },
      {
        say: 'Read your script aloud slowly, with a finger under each word. You will notice a missing word or a wrong ending that your eyes skipped.',
      },
      {
        say: 'Sound matters too. Four things often go wrong: the silent h, the rolled rr, the ñ, and the vowels. Each Spanish vowel stays pure and short.',
        board: {
          title: 'Sounds to fix',
          lines: [
            'h is silent: hola = OH-lah',
            'rr is rolled: perro, carro',
            'ñ is ny: año = AH-nyoh',
            'a e i o u: five pure vowels',
          ],
        },
      },
      {
        check: {
          ask: 'Which letter is silent in Spanish?',
          replies: ['h', 'j', 'll', 'ñ'],
          right: 0,
          why: 'The h is silent: hola is OH-lah. The j sounds like an English h.',
        },
      },
      {
        say: 'Record a second take only after the script is fixed. Fix the paper first, and then your voice has something correct to say.',
      },
      {
        say: 'Now feedback. Ask a real person to listen: a Spanish speaker, a tutor, a teacher or a language partner. Ask a specific question, not just is it good.',
        board: {
          title: 'Asking well',
          lines: [
            '¿Está bien así?',
            '¿Cómo se dice esto en español?',
            'Más despacio, por favor.',
            'Gracias por la corrección.',
          ],
        },
      },
      {
        phrase: {
          text: '¿Está bien así?',
          say: 'ehs-TAH byehn ah-SEE',
          means: 'Is it right like this?',
        },
      },
      {
        phrase: {
          text: '¿Cómo se dice esto en español?',
          say: 'KOH-moh seh DEE-seh EHS-toh ehn ehs-pah-NYOHL',
          means: 'How do you say this in Spanish?',
        },
      },
      {
        phrase: {
          text: 'Gracias por la corrección.',
          say: 'GRAH-syahs pohr lah koh-rrehk-SYOHN',
          means: 'Thank you for the correction.',
        },
      },
      {
        phrase: {
          text: 'No entiendo.',
          say: 'noh ehn-TYEHN-doh',
          means: 'I do not understand.',
        },
      },
      {
        check: {
          ask: 'A Spanish speaker corrects a word in your recording. What do you do?',
          replies: [
            'Argue',
            'Thank them, fix it and re-record that part',
            'Delete the project',
            'Ignore it',
          ],
          right: 1,
          why: 'Corrections are gifts. Thank them, fix the word and say the sentence aloud again.',
        },
      },
      {
        say: 'Share only with people you trust, and keep private details out. A teacher or a free language-exchange app is fine; your address and phone are not.',
      },
      {
        speak: {
          text: '¿Está bien así?',
          say: 'ehs-TAH byehn ah-SEE',
          means: 'Is it right like this?',
        },
      },
      {
        speak: {
          text: 'Más despacio, por favor.',
          say: 'mahs dehs-PAH-syoh, pohr fah-BOHR',
          means: 'Slower, please.',
        },
      },
      {
        speak: {
          text: 'Gracias por la corrección.',
          say: 'GRAH-syahs pohr lah koh-rrehk-SYOHN',
          means: 'Thank you for the correction.',
        },
      },
      {
        translate: {
          ask: 'Write in Spanish: Is it right like this?',
          accept: ['¿Está bien así?'],
          hint: 'está bien …',
        },
      },
      {
        translate: {
          ask: 'Write in Spanish: Slower, please.',
          accept: ['Más despacio, por favor.'],
          hint: 'más …',
        },
      },
      {
        listen: {
          text: 'Tu español está muy bien.',
          ask: 'What is the compliment?',
          replies: [
            'Your Spanish is too fast',
            'Your Spanish is very loud',
            'Your Spanish is very good',
          ],
          right: 2,
          why: 'Está muy bien means it is very good.',
        },
      },
      {
        note: {
          prompt: 'In your own words: what are the four checks and who will you ask for feedback? Write one specific question you will ask them.',
          example: '¿Está bien el verbo en esta frase?',
        },
      },
      {
        pause: '¿Preguntas? Any questions about the four checks, sounds or asking for feedback? Hold V to talk, or type it.',
      },
    ],
    recap: [
      'Four checks: verb endings, small words matching nouns, accents and marks, numbers and times.',
      'Fix the sounds that often go wrong: silent h, rolled rr, ñ and pure vowels.',
      'Ask a real person a specific question. Say gracias and fix it.',
      'Record a second take with your fixes, and keep both takes to hear your progress.',
    ],
    words: [
      {
        term: 'revisar',
        means: 'to check, to review',
        say: 'rreh-bee-SAHR',
      },
      {
        term: 'mejorar',
        means: 'to improve',
        say: 'meh-hoh-RAHR',
      },
      {
        term: 'el error',
        means: 'the mistake',
        say: 'ehl eh-RROHR',
      },
      {
        term: 'la corrección',
        means: 'the correction',
        say: 'lah koh-rrehk-SYOHN',
      },
      {
        term: 'el consejo',
        means: 'the advice',
        say: 'ehl kohn-SEH-hoh',
      },
      {
        term: 'la lista',
        means: 'the list',
        say: 'lah LEES-tah',
      },
      {
        term: 'la pregunta',
        means: 'the question',
        say: 'lah preh-GOON-tah',
      },
      {
        term: 'el sonido',
        means: 'the sound',
        say: 'ehl soh-NEE-doh',
      },
    ],
    homework: {
      deed: 'Run four checks, get one person’s feedback and record take two',
      how: '1. Run the four checks on your script, one at a time, with a pencil. 2. Fix every mistake you find. 3. Ask one real person you trust (a teacher, a tutor, a friend or a language partner) one specific question about it, and write down what they say. 4. Record take two and listen to both takes. Keep the corrected script and both recordings.',
      link: 'https://www.spanishdict.com',
    },
  },
  {
    id: 'span102-16',
    title: 'Finish and show: portfolio, résumé and what comes next',
    minutes: 13,
    goals: [
      'Finish and save your project and write its portfolio entry',
      'Describe your Spanish honestly on a résumé and in an interview',
      'Choose your next step',
    ],
    steps: [
      {
        say: '¡Felicidades! This is the last lesson. Today you finish the project, write it up, and learn to talk about it with an employer or teacher.',
        board: {
          title: 'SPAN 102 · Lesson 16: Finish and show',
          lines: [
            'Finish the recording',
            'The portfolio entry',
            'A résumé line',
            'What comes next',
          ],
        },
      },
      {
        say: 'Finish means a final take you are proud of, saved with a clear name, in a folder you can find, with the script beside it. Do it today.',
      },
      {
        say: 'A portfolio entry is a short record of your work: what it is, who it is for, the tools, what you learned, and the evidence.',
        board: {
          title: 'A portfolio entry',
          lines: [
            'What: a two-minute introduction in Spanish',
            'For: a Spanish-speaking friend or tutor',
            'Tools: phone, script, dictionary',
            'Learned + evidence: the file and the script',
          ],
        },
      },
      {
        say: 'Keep every take. In a month, play take one and your final side by side. The difference is your progress, in your own voice.',
      },
      {
        say: 'Be honest about your level. The standard scale is A1 to C2. After this class you are a beginner, about A1, and that is something to be proud of.',
      },
      {
        code: {
          title: 'Your portfolio blurb',
          kind: 'write',
          prompt: 'Write three or four sentences for your portfolio: what the project is, what you can do in Spanish now, and what you will practice next. Be honest about your level.',
          starter: '',
          tests: [
            {
              name: 'Mentions Spanish',
              uses: 'Spanish',
            },
            {
              name: 'Mentions practice',
              uses: 'practice',
              flags: 'i',
            },
            {
              name: 'No overclaiming (I am fluent, bilingual, an expert)',
              lacks: '\\b(am|m) (fluent|bilingual|an expert|perfect)\\b',
              flags: 'i',
            },
            {
              name: '3 to 5 sentences',
              sentences: [3, 5],
            },
            {
              name: '30 to 100 words',
              words: [30, 100],
            },
          ],
          hints: [
            'First sentence: what you made and what it was about.',
            'Second: what you can do now, such as introduce yourself and order at a café.',
            'Last: one honest next step, such as daily practice.',
          ],
          solution: 'For this project I recorded a two-minute introduction in Spanish about my family, my favorite foods and my week. I can introduce myself, order at a café and say the time and my routine using regular verbs. I do not speak Spanish fluently yet, but I can hold a short, simple conversation. Next I will practice every day and keep improving my accuracy.',
          review: 'Check that it says what was made, what the student can do, and what comes next, and that it does not overclaim.',
          after: 'Honest and specific beats impressive every time. That blurb is ready to use.',
        },
      },
      {
        say: 'On a résumé, give your honest level: Spanish: beginner (A1), simple everyday talk. Never write fluent. Employers may test it.',
        board: {
          title: 'Résumé lines',
          lines: [
            'Good: Spanish, beginner (A1)',
            'Add what you can do: simple everyday talk',
            'Avoid: fluent, bilingual, native-level',
            'Employers may test your Spanish',
          ],
        },
      },
      {
        check: {
          ask: 'Which is the most honest résumé line for a beginner?',
          replies: [
            'Fluent in Spanish',
            'Spanish: beginner (A1); simple everyday conversation',
            'Bilingual English and Spanish',
            'Native-level Spanish',
          ],
          right: 1,
          why: 'State your real level and what you can do. Overclaiming gets found out in the first conversation.',
        },
      },
      {
        phrase: {
          text: 'Hablo un poco de español.',
          say: 'AH-bloh oon POH-koh deh ehs-pah-NYOHL',
          means: 'I speak a little Spanish.',
        },
      },
      {
        phrase: {
          text: 'Estoy aprendiendo español.',
          say: 'ehs-TOY ah-prehn-DYEHN-doh ehs-pah-NYOHL',
          means: 'I am learning Spanish.',
        },
      },
      {
        say: 'A file that proves it beats a claim. Keep the recording where you can find it, and share it only with people you trust.',
      },
      {
        say: 'In an interview you may be asked if you speak Spanish. Answer in two parts, in English or Spanish: what you can do now, and that you are learning.',
      },
      {
        check: {
          ask: 'An interviewer asks if you speak Spanish. You can order food and talk about your family. What is the best answer?',
          replies: [
            'No, never.',
            'Yes, fluently.',
            'A little: I can handle simple everyday conversation, and I am learning.',
            'Ask her to speak English.',
          ],
          right: 2,
          why: 'The honest answer states what you can do and that you are growing. It is specific and believable.',
        },
      },
      {
        phrase: {
          text: 'Gracias por su tiempo.',
          say: 'GRAH-syahs pohr soo TYEHM-poh',
          means: 'Thank you for your time.',
        },
      },
      {
        phrase: {
          text: 'Quiero practicar con usted.',
          say: 'KYEH-roh prahk-tee-KAHR kohn oos-TEHD',
          means: 'I want to practice with you.',
        },
      },
      {
        say: 'Be ready to say it in one sentence: I made a two-minute introduction in Spanish, and I learned to check my own verbs. Short is strong.',
      },
      {
        say: 'Next is SPAN 103, Getting Things Done: the market, directions, plans, and wanting, being able and having to. It builds on this class.',
      },
      {
        say: 'You have a plan for what is next. Pick one practice that fits your week and put it on your calendar today.',
        board: {
          title: 'Your next steps',
          lines: [
            'SPAN 103: Getting Things Done',
            'Ten minutes aloud, every day',
            'A language partner, once a week',
            'One thing in Spanish you enjoy',
          ],
        },
      },
      {
        say: 'Outside class, keep going a little each day: ten minutes aloud, a language partner weekly, and one Spanish thing you enjoy, like music.',
      },
      {
        check: {
          ask: 'What is a portfolio entry for?',
          replies: [
            'To show evidence of what you did and learned',
            'To list friends',
            'To hide mistakes',
            'To replace the résumé',
          ],
          right: 0,
          why: 'A portfolio entry shows real work, so a reader can see what you can do.',
        },
      },
      {
        speak: {
          text: 'Hablo un poco de español.',
          say: 'AH-bloh oon POH-koh deh ehs-pah-NYOHL',
          means: 'I speak a little Spanish.',
        },
      },
      {
        speak: {
          text: 'Estoy aprendiendo español.',
          say: 'ehs-TOY ah-prehn-DYEHN-doh ehs-pah-NYOHL',
          means: 'I am learning Spanish.',
        },
      },
      {
        speak: {
          text: 'Gracias por su tiempo.',
          say: 'GRAH-syahs pohr soo TYEHM-poh',
          means: 'Thank you for your time.',
        },
      },
      {
        translate: {
          ask: 'Write in Spanish: I speak a little Spanish.',
          accept: ['Hablo un poco de español.', 'Yo hablo un poco de español.'],
          hint: 'hablo un poco …',
        },
      },
      {
        translate: {
          ask: 'Write in Spanish: Thank you for your time.',
          accept: ['Gracias por su tiempo.', 'Gracias por tu tiempo.'],
          hint: 'gracias por …',
        },
      },
      {
        listen: {
          text: 'Estoy aprendiendo español.',
          ask: 'What is the speaker doing?',
          replies: ['Learning Spanish', 'Teaching Spanish', 'Ordering food'],
          right: 0,
          why: 'Estoy aprendiendo means I am learning, so the speaker is learning Spanish.',
        },
      },
      {
        note: {
          prompt: 'In your own words: what is in your portfolio entry, and what one line will you put on your résumé? Write both.',
          example: 'Presentación en español, A1.',
        },
      },
      {
        pause: '¿Preguntas? Any questions about finishing, the portfolio, the résumé or what comes next? Hold V to talk, or type it.',
      },
    ],
    recap: [
      'Finish with a final take, saved with a clear name and your script beside it.',
      'A portfolio entry has five parts: what, who for, tools, what you learned and the evidence.',
      'Describe your level honestly: beginner (A1), simple everyday conversation. Never write fluent.',
      'Keep practicing daily, and take SPAN 103 next.',
    ],
    words: [
      {
        term: 'el portafolio',
        means: 'the portfolio',
        say: 'ehl pohr-tah-FOH-lyoh',
      },
      {
        term: 'el currículum',
        means: 'the résumé',
        say: 'ehl koo-RREE-koo-loom',
      },
      {
        term: 'la entrevista',
        means: 'the interview',
        say: 'lah ehn-treh-BEES-tah',
      },
      {
        term: 'el nivel',
        means: 'the level',
        say: 'ehl nee-BEHL',
      },
      {
        term: 'el principiante',
        means: 'the beginner',
        say: 'ehl preen-see-PYAHN-teh',
      },
      {
        term: 'el proyecto',
        means: 'the project',
        say: 'ehl proh-YEHK-toh',
      },
      {
        term: 'el idioma',
        means: 'the language',
        say: 'ehl ee-DYOH-mah',
      },
      {
        term: 'siguiente',
        means: 'next',
        say: 'see-GYEHN-teh',
      },
    ],
    homework: {
      deed: 'Finish your Spanish introduction, write its portfolio entry and a résumé line',
      how: '1. Record your final take, name the file clearly and save it with the script in one folder. 2. Write the portfolio entry: what, who for, tools, what you learned, evidence. 3. Write one honest résumé line for your Spanish. 4. Record a 30-second spoken answer to Do you speak Spanish? Then choose your next step and write it down.',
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
  {
    ask: 'Ana’s brother is your cousin. Which sentence says it?',
    replies: [
      'El hermano de Ana es mi prima.',
      'El hermano Ana es mi primo.',
      'El hermano de Ana es mi primo.',
      'Los hermano de Ana es mi primo.',
    ],
    right: 2,
    why: 'De names the owner after the thing, and a male cousin is primo: el hermano de Ana es mi primo.',
  },
  {
    ask: 'Which line is the most honest résumé entry for a beginner in Spanish?',
    replies: [
      'Spanish: beginner (A1); simple everyday conversation',
      'Fluent in Spanish',
      'Bilingual English and Spanish',
      'Native-level Spanish',
    ],
    right: 0,
    why: 'State your real level and what you can do. Overclaiming is found out in the first conversation.',
  },
  {
    ask: 'You order for two at a café: coffee for you, tea for her. Which sentence is best?',
    replies: [
      'Para yo, un café; para ella, un té.',
      'Para mí, un café; para él, un té.',
      'Para tú, un café; para ella, un té.',
      'Para mí, un café; para ella, un té.',
    ],
    right: 3,
    why: 'Para takes mí with an accent, and ella is for a woman. Para yo is never used.',
  },
  {
    ask: 'You want the check at the end of the meal. Which request is polite?',
    replies: [
      'Dame la cuenta.',
      '¿Me trae la cuenta, por favor?',
      'La cuenta ahora.',
      'Quiero cuenta ya.',
    ],
    right: 1,
    why: 'Me trae la cuenta, por favor, is a polite request. The others are blunt or incorrect.',
  },
  {
    ask: 'A sign says “de 9:00 a 21:00.” When is the shop open?',
    replies: [
      'From 9 a.m. to 9 p.m.',
      'From 9 a.m. to 1 a.m.',
      'From 9 p.m. to 9 a.m.',
      'From 9 a.m. to 2 p.m.',
    ],
    right: 0,
    why: '21:00 minus 12 is 9, and it is evening: 9 p.m. So the shop is open from nine in the morning to nine at night.',
  },
  {
    ask: 'Fill the gap: “Mi hermana ___ el pan.” (vender, to sell)',
    replies: ['vendo', 'vendes', 'vendemos', 'vende'],
    right: 3,
    why: 'Mi hermana is she, and an -er verb takes -e for she: vende.',
  },
  {
    ask: 'Which sentence has no mistake?',
    replies: [
      'Yo escribes un mensaje.',
      'Ellos hablamos español.',
      'Tú escribes un mensaje.',
      'Nosotros come a las dos.',
    ],
    right: 2,
    why: 'Tú takes -es on an -ir verb: escribes. In the others the ending does not match the subject.',
  },
  {
    ask: 'A man in his seventies comes to your counter. Which greeting fits?',
    replies: [
      '¿Qué quieres?',
      '¿En qué le puedo ayudar?',
      '¿Qué hay, amigo?',
      '¿Tú quieres algo?',
    ],
    right: 1,
    why: 'With an older stranger, use the polite usted form: ¿En qué le puedo ayudar?',
  },
  {
    ask: 'A customer mentions a food allergy, and your Spanish is basic. What do you do?',
    replies: [
      'Guess and serve',
      'Say sí to everything',
      'Rely only on a translation app',
      'Be honest and get a manager or a qualified interpreter',
    ],
    right: 3,
    why: 'An allergy is a safety matter. A wrong word could hurt someone, so get someone who can be sure.',
  },
  {
    ask: 'Your project recording will be shared with a tutor. Which detail should stay out of it?',
    replies: [
      'Your home address',
      'Your first name',
      'Your favorite food',
      'The days you study',
    ],
    right: 0,
    why: 'A home address is private. A first name, tastes and a weekly routine are safe to share.',
  },
];
