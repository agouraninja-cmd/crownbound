// A sound class file in the new shape, for the checker to be proved on
// (node scripts/lessons-check.mjs --fixtures) — and for a lesson's writer to
// read: four compact lessons and a final test, with every new kind of step in
// them. It is a FIXTURE: no class of the university, and the game never loads
// it. Its room (./index.js ROOM) speaks Spanish and has three stations, so it
// is a language class in a lab room, which lets one file hold a lab, a problem
// with a number for its answer and one with a word, the four language steps,
// a writing exercise and an EXAM.
//
// The shape of all of it is written at the top of src/school/lessons/index.js.

export const LESSONS = [
  // ───────────────────────── 1 ─────────────────────────
  {
    id: 'sample101-1',
    title: 'Hello and Goodbye',
    minutes: 10,
    goals: ['Greet someone at any time of day', 'Ask how someone is, and answer', 'Say please, thank you and goodbye'],
    steps: [
      {
        say: 'Welcome to Spanish. By the end of today you will greet people from morning to night.',
        board: { title: 'Hello and Goodbye', lines: ['Greetings by the time of day', 'How are you?', 'Please, thank you, goodbye'] },
      },
      { say: 'Spanish is spoken by about half a billion people. A few polite words open every door.' },
      { phrase: { text: 'Hola', say: 'OH-lah', means: 'Hello' } },
      { say: 'The h is silent in Spanish. Hola sounds like OH-lah, never HOH-lah.' },
      { speak: { text: 'Hola', say: 'OH-lah', means: 'Hello' } },
      {
        say: 'Spanish changes its greeting with the clock. Here are the three you need.',
        board: { title: 'Greetings by the clock', lines: ['Buenos días — good morning', 'Buenas tardes — good afternoon', 'Buenas noches — good evening, good night'] },
      },
      { phrase: { text: 'Buenos días', say: 'BWEH-nohs DEE-ahs', means: 'Good morning' } },
      { phrase: { text: 'Buenas tardes', say: 'BWEH-nahs TAR-dehs', means: 'Good afternoon' } },
      { phrase: { text: 'Buenas noches', say: 'BWEH-nahs NOH-chehs', means: 'Good evening, or good night' } },
      { say: 'Días is masculine, so it takes buenos. Tardes and noches are feminine, so they take buenas.' },
      { speak: { text: 'Buenos días', say: 'BWEH-nohs DEE-ahs', means: 'Good morning' } },
      {
        check: {
          ask: 'It is three in the afternoon. Which greeting fits?',
          replies: ['Buenos días', 'Buenas tardes', 'Buenas noches'],
          right: 1,
          why: 'Tardes means afternoons, so from noon until dark you say buenas tardes.',
        },
      },
      // a lab at the room's second station, with something seen and something asked
      {
        lab: {
          title: 'Greetings by the clock',
          at: 1,
          intro: 'Come over to the listening booth. You will hear three greetings and match each one to a time of day.',
          steps: [
            { do: 'Put on the headphones', see: 'A recorded voice says “Buenos días” brightly, the way you would at breakfast.' },
            {
              do: 'Play the second recording',
              ask: 'You hear “Buenas tardes.” When would you say it?',
              replies: ['In the morning', 'In the afternoon', 'At bedtime'],
              right: 1,
              why: 'Tardes means afternoons. From about noon until dark, it is buenas tardes.',
            },
            { do: 'Play the third recording', see: 'A sleepy voice says “Buenas noches” — good night, and also hello once it is dark.' },
          ],
          record: 'In your own words: which greeting goes with which part of the day?',
          after: 'That is how Spanish speakers greet each other all day long. Now you can too.',
        },
      },
      {
        say: 'After hello comes the question everyone asks: how are you?',
        board: { title: 'How are you?', lines: ['¿Cómo estás? — How are you?', 'Bien, gracias. — Fine, thank you.', '¿Y tú? — And you?'] },
      },
      { phrase: { text: '¿Cómo estás?', say: 'KOH-moh ehs-TAHS', means: 'How are you?' } },
      { say: 'Notice the upside-down question mark at the start. Spanish tells you a question is coming.' },
      { phrase: { text: 'Bien, gracias', say: 'BYEHN, GRAH-syahs', means: 'Fine, thank you' } },
      { speak: { text: 'Bien, gracias', say: 'BYEHN, GRAH-syahs', means: 'Fine, thank you' } },
      { translate: { ask: 'Write in Spanish: Good morning', accept: ['buenos días'], hint: 'buenos …' } },
      { say: 'Accents matter in careful writing, but while you are learning I will not mark you down for them.' },
      {
        listen: {
          text: '¿Cómo estás?',
          ask: 'What did she ask?',
          replies: ['How are you?', 'What is your name?', 'Where are you from?'],
          right: 0,
          why: '¿Cómo estás? asks how you are. The usual answer is: Bien, gracias.',
        },
      },
      { pause: 'Any questions so far? Ask me anything about these greetings.' },
      {
        say: 'A few small words make you polite in any language.',
        board: { title: 'The polite words', lines: ['Por favor — please', 'Gracias — thank you', 'De nada — you are welcome', 'Adiós — goodbye', 'Hasta luego — see you later'] },
      },
      { say: 'Por favor goes at the end of a request. Gracias gets the answer de nada — it was nothing.' },
      { translate: { ask: 'Write in Spanish: Thank you', accept: ['gracias'], hint: 'gra…' } },
      {
        check: {
          ask: 'Someone says “Gracias” to you. What do you answer?',
          replies: ['Por favor', 'De nada', 'Hola'],
          right: 1,
          why: 'De nada means “it was nothing” — you are welcome.',
        },
      },
      {
        note: {
          prompt: 'Write the three greetings and the time of day each one is for.',
          example: 'Buenos días — morning. Buenas tardes — afternoon. Buenas noches — evening and night.',
        },
      },
      { say: 'To leave, say adiós for goodbye, or hasta luego when you will see the person again soon.' },
      { say: 'That is a whole first conversation: a greeting, a question, an answer and a goodbye.' },
    ],
    recap: [
      'Hola works at any hour; buenos días, buenas tardes and buenas noches follow the clock.',
      '¿Cómo estás? asks how someone is, and Bien, gracias answers it.',
      'Por favor, gracias and de nada are the polite words. Adiós and hasta luego say goodbye.',
    ],
    words: [
      { term: 'hola', means: 'hello', say: 'OH-lah' },
      { term: 'buenos días', means: 'good morning', say: 'BWEH-nohs DEE-ahs' },
      { term: 'buenas tardes', means: 'good afternoon', say: 'BWEH-nahs TAR-dehs' },
      { term: 'buenas noches', means: 'good evening; good night', say: 'BWEH-nahs NOH-chehs' },
      { term: '¿cómo estás?', means: 'how are you?', say: 'KOH-moh ehs-TAHS' },
      { term: 'bien', means: 'fine; well', say: 'BYEHN' },
      { term: 'gracias', means: 'thank you', say: 'GRAH-syahs' },
      { term: 'por favor', means: 'please', say: 'pohr fah-BOHR' },
      { term: 'de nada', means: 'you are welcome', say: 'deh NAH-dah' },
      { term: 'adiós', means: 'goodbye', say: 'ah-DYOHS' },
      { term: 'hasta luego', means: 'see you later', say: 'AHS-tah LWEH-goh' },
    ],
    homework: {
      deed: 'Greet three people in Spanish today',
      how: 'Say “Hola”, or the right greeting for the time of day, to three real people — at home, at work, or in a message. Then say all eleven of today’s words aloud once before bed.',
    },
  },

  // ───────────────────────── 2 ─────────────────────────
  {
    id: 'sample101-2',
    title: 'Numbers One to Ten',
    minutes: 10,
    goals: ['Count from one to ten', 'Ask what something costs', 'Understand a price when you hear it'],
    steps: [
      {
        say: 'Today is numbers. With ten words you can count, pay, and say how many you want.',
        board: { title: 'Numbers One to Ten', lines: ['Count from uno to diez', 'Ask: ¿Cuánto cuesta?', 'Hear a price and understand it'] },
      },
      {
        say: 'Here are the first five. Say them with me as I point.',
        board: { title: 'One to five', lines: ['1 uno', '2 dos', '3 tres', '4 cuatro', '5 cinco'] },
      },
      { phrase: { text: 'uno, dos, tres', say: 'OO-noh, DOHS, TREHS', means: 'one, two, three' } },
      { phrase: { text: 'cuatro, cinco', say: 'KWAH-troh, SEEN-koh', means: 'four, five' } },
      { say: 'Spanish vowels never change: a is always ah, e is eh, i is ee, o is oh and u is oo.' },
      { speak: { text: 'uno, dos, tres', say: 'OO-noh, DOHS, TREHS', means: 'one, two, three' } },
      { say: 'Cuatro starts like the English word quarter, one fourth. Both go back to the Latin for four.' },
      {
        say: 'And the next five. Listen for seis and siete, which sound alike at first.',
        board: { title: 'Six to ten', lines: ['6 seis', '7 siete', '8 ocho', '9 nueve', '10 diez'] },
      },
      { phrase: { text: 'seis, siete, ocho', say: 'SEHS, SYEH-teh, OH-choh', means: 'six, seven, eight' } },
      { phrase: { text: 'nueve, diez', say: 'NWEH-beh, DYEHS', means: 'nine, ten' } },
      { say: 'The v in nueve sounds close to a soft b. That is normal in Spanish.' },
      { speak: { text: 'seis, siete, ocho', say: 'SEHS, SYEH-teh, OH-choh', means: 'six, seven, eight' } },
      {
        check: {
          ask: 'Which number is “siete”?',
          replies: ['Six', 'Seven', 'Eight'],
          right: 1,
          why: 'Siete is seven. Seis is six — one syllable shorter, one number smaller.',
        },
      },
      { say: 'A trick for ocho: an octopus has eight arms, and an octagon has eight sides.' },
      // a problem whose answer is a number: the unit is shown after the box, and a spelling is taken too
      {
        solve: {
          title: 'Bread and milk',
          prompt: 'At the market, bread costs `tres` dollars and milk costs `cuatro` dollars. How many dollars is that together? Type the number.',
          answer: 7,
          unit: 'dollars',
          accept: ['siete'],
          hints: ['`tres` is 3.', '`cuatro` is 4. Add them: 3 + 4.'],
          solution: 'tres = 3 and cuatro = 4. 3 + 4 = 7 — in Spanish, siete.',
          after: 'Siete. You just did arithmetic in another language.',
        },
      },
      {
        say: 'Now the question you will use in every shop: how much does it cost?',
        board: { title: 'Asking the price', lines: ['¿Cuánto cuesta? — How much does it cost?', 'Cuesta cinco dólares. — It costs five dollars.'] },
      },
      { phrase: { text: '¿Cuánto cuesta?', say: 'KWAHN-toh KWEHS-tah', means: 'How much does it cost?' } },
      { speak: { text: '¿Cuánto cuesta?', say: 'KWAHN-toh KWEHS-tah', means: 'How much does it cost?' } },
      { say: 'Cuánto means how much. Cuesta comes from costar, to cost — the same root as the English word.' },
      { say: 'The answer starts with cuesta, it costs, and then the number: cuesta tres dólares.' },
      {
        listen: {
          text: 'Cuesta nueve dólares.',
          ask: 'How much does it cost?',
          replies: ['Five dollars', 'Seven dollars', 'Nine dollars'],
          right: 2,
          why: 'Nueve is nine. Cuesta nueve dólares — it costs nine dollars.',
        },
      },
      { translate: { ask: 'Write in Spanish: ten', accept: ['diez'], hint: 'd…z' } },
      { translate: { ask: 'Write in Spanish: How much does it cost?', accept: ['¿Cuánto cuesta?'], hint: '¿Cuánto …?' } },
      { pause: 'Questions about the numbers, or about prices? Now is a good time.' },
      {
        check: {
          ask: 'A coffee “cuesta tres dólares” and you pay with ten. How many dollars do you get back?',
          replies: ['Seis', 'Siete', 'Ocho'],
          right: 1,
          why: 'Diez minus tres is siete: ten minus three is seven.',
        },
      },
      {
        explain: {
          ask: 'Explain how you would ask for a price in Spanish and understand the answer.',
          look: ['cuánto', 'cuesta', 'number'],
          model: 'I ask ¿Cuánto cuesta? and listen for cuesta and then a number word, like cinco. The number is the price.',
        },
      },
      { say: 'Numbers come fast in real life. The cure is to count things all day until you stop translating.' },
      { say: 'Count the stairs, the plates, the cars at a light. Ten words, used a hundred times.' },
    ],
    recap: [
      'The numbers one to ten: uno, dos, tres, cuatro, cinco, seis, siete, ocho, nueve, diez.',
      '¿Cuánto cuesta? asks the price; the answer is cuesta and a number.',
      'Spanish vowels always sound the same, which makes the numbers easy to say right.',
    ],
    words: [
      { term: 'uno', means: 'one', say: 'OO-noh' },
      { term: 'dos', means: 'two', say: 'DOHS' },
      { term: 'tres', means: 'three', say: 'TREHS' },
      { term: 'cuatro', means: 'four', say: 'KWAH-troh' },
      { term: 'cinco', means: 'five', say: 'SEEN-koh' },
      { term: 'seis', means: 'six', say: 'SEHS' },
      { term: 'siete', means: 'seven', say: 'SYEH-teh' },
      { term: 'ocho', means: 'eight', say: 'OH-choh' },
      { term: 'nueve', means: 'nine', say: 'NWEH-beh' },
      { term: 'diez', means: 'ten', say: 'DYEHS' },
      { term: '¿cuánto cuesta?', means: 'how much does it cost?', say: 'KWAHN-toh KWEHS-tah' },
      { term: 'cuesta', means: 'it costs', say: 'KWEHS-tah' },
    ],
    homework: {
      deed: 'Count ten real things aloud in Spanish',
      how: 'Pick something you can count — stairs, coins, the plates you wash — and count to ten aloud in Spanish, three times today. Then look at three price tags and say each price in Spanish.',
    },
  },

  // ───────────────────────── 3 ─────────────────────────
  {
    id: 'sample101-3',
    title: 'At the Market',
    minutes: 12,
    goals: ['Ask politely for what you want', 'Name five common foods', 'Buy something and pay, start to finish'],
    steps: [
      {
        say: 'Today you go shopping. You will ask for food, hear the price and pay — all in Spanish.',
        board: { title: 'At the Market', lines: ['Quiero … — I want …', 'Five foods', 'Buying and paying'] },
      },
      {
        say: 'One word does most of the work: quiero, I want. Add por favor and it is perfectly polite.',
        board: { title: 'I want …', lines: ['Quiero — I want', 'Quiero pan. — I want bread.', 'Quiero pan, por favor. — I want bread, please.'] },
      },
      { phrase: { text: 'Quiero', say: 'KYEH-roh', means: 'I want' } },
      { say: 'Quiero comes from querer, to want. You will hear it a hundred times a day.' },
      {
        say: 'Here are five things every market sells.',
        board: { title: 'Five foods', lines: ['una manzana — an apple', 'el pan — bread', 'el queso — cheese', 'la leche — milk', 'el agua — water'] },
      },
      { phrase: { text: 'una manzana', say: 'OO-nah mahn-SAH-nah', means: 'an apple' } },
      { phrase: { text: 'el pan y el queso', say: 'ehl PAHN ee ehl KEH-soh', means: 'bread and cheese' } },
      { phrase: { text: 'la leche y el agua', say: 'lah LEH-cheh ee ehl AH-gwah', means: 'milk and water' } },
      { say: 'Every Spanish noun is masculine or feminine. El goes with one kind and la with the other.' },
      { say: 'Agua is feminine, but it takes el in the singular because of the stressed a at its start.' },
      { speak: { text: 'Quiero una manzana, por favor', say: 'KYEH-roh OO-nah mahn-SAH-nah, pohr fah-BOHR', means: 'I want an apple, please' } },
      {
        check: {
          ask: 'How do you ask politely for bread?',
          replies: ['Quiero pan, por favor.', 'Cuesta pan.', 'Adiós, pan.'],
          right: 0,
          why: 'Quiero is “I want”, and por favor makes it polite: Quiero pan, por favor.',
        },
      },
      // a problem whose answer is a word: right letter for letter (case and spaces aside), or as `accept` spells it
      {
        solve: {
          title: 'How many apples?',
          prompt: 'You want two apples. Finish the sentence with one word: `Quiero ___ manzanas.`',
          answer: 'dos',
          accept: ['2'],
          hints: ['It is a number word.', 'Two in Spanish starts with d: d_s.'],
          solution: 'Two is dos: Quiero dos manzanas — I want two apples.',
        },
      },
      {
        say: 'Now the whole exchange, from hello to goodbye. It is only five lines.',
        board: { title: 'Buying something', lines: ['Buenos días. Quiero …, por favor.', '¿Cuánto cuesta?', 'Cuesta … dólares.', 'Aquí tiene. — Here you are.', 'Gracias. Adiós.'] },
      },
      { phrase: { text: 'Aquí tiene', say: 'ah-KEE TYEH-neh', means: 'Here you are' } },
      { speak: { text: 'Aquí tiene', say: 'ah-KEE TYEH-neh', means: 'Here you are' } },
      { say: 'Dollars are dólares. In Spain you would pay in euros, and in Mexico in pesos.' },
      // a lab at the room's third station, with no notebook prompt
      {
        lab: {
          title: 'Buying fruit at the stall',
          at: 2,
          intro: 'Come over to the market stall. You are the customer today, and you will buy one thing.',
          steps: [
            { do: 'Greet the seller', see: 'You say “Buenos días.” The seller smiles and answers, “Buenos días. ¿Qué quiere?” — what would you like?' },
            { do: 'Ask for an apple', see: 'You say “Quiero una manzana, por favor.” She puts a red apple on the scale.' },
            {
              do: 'Ask the price',
              ask: 'You ask “¿Cuánto cuesta?” and she says “Dos dólares.” How much is the apple?',
              replies: ['Two dollars', 'Ten dollars', 'Twelve dollars'],
              right: 0,
              why: 'Dos is two. Diez is ten and doce is twelve — easy to mix up at first.',
            },
            { do: 'Pay and say thank you', see: 'You hand over two dollars: “Aquí tiene.” She says “Gracias.” You answer “De nada. Adiós.”' },
          ],
          after: 'You just bought fruit in Spanish. The same five lines work in any market where Spanish is spoken.',
        },
      },
      { say: 'You say aquí tiene when you hand over the money, and the seller says it handing you the food.' },
      {
        listen: {
          text: 'Quiero leche, por favor.',
          ask: 'What does the customer want?',
          replies: ['Bread', 'Milk', 'Water'],
          right: 1,
          why: 'Leche is milk. Quiero leche, por favor — I want milk, please.',
        },
      },
      { translate: { ask: 'Write in Spanish: I want water, please', accept: ['Quiero agua, por favor', 'Quiero el agua, por favor'], hint: 'Quiero …, por favor' } },
      { translate: { ask: 'Write in English: el queso', accept: ['cheese', 'the cheese'], hint: 'You put it on bread.' } },
      { say: 'El queso, la leche: learn each food with its little word, el or la, as one piece.' },
      { pause: 'Any questions about asking, prices or paying? Ask away.' },
      { speak: { text: '¿Cuánto cuesta el pan?', say: 'KWAHN-toh KWEHS-tah ehl PAHN', means: 'How much does the bread cost?' } },
      {
        check: {
          ask: 'The seller hands you your change and says “Aquí tiene.” What does it mean?',
          replies: ['How much is it?', 'Here you are.', 'See you later.'],
          right: 1,
          why: 'Aquí tiene means “here you have it” — here you are.',
        },
      },
      {
        note: {
          prompt: 'Write the five lines of buying something, in order, for a food you like.',
          example: 'Buenos días. Quiero queso, por favor. ¿Cuánto cuesta? Aquí tiene. Gracias, adiós.',
        },
      },
      { say: 'In a real market people talk fast. If you miss the price, just ask again: ¿Cuánto cuesta?' },
      { say: 'Nobody minds a learner who tries. A greeting and a por favor go a long way.' },
    ],
    recap: [
      'Quiero …, por favor asks politely for anything.',
      'Five foods: una manzana, el pan, el queso, la leche, el agua.',
      'Buying takes five lines: a greeting, quiero, ¿cuánto cuesta?, aquí tiene, gracias.',
    ],
    words: [
      { term: 'quiero', means: 'I want', say: 'KYEH-roh' },
      { term: 'una manzana', means: 'an apple', say: 'OO-nah mahn-SAH-nah' },
      { term: 'el pan', means: 'bread', say: 'ehl PAHN' },
      { term: 'el queso', means: 'cheese', say: 'ehl KEH-soh' },
      { term: 'la leche', means: 'milk', say: 'lah LEH-cheh' },
      { term: 'el agua', means: 'water', say: 'ehl AH-gwah' },
      { term: 'aquí tiene', means: 'here you are', say: 'ah-KEE TYEH-neh' },
      { term: 'dólares', means: 'dollars', say: 'DOH-lah-rehs' },
    ],
    homework: {
      deed: 'Name five foods in your kitchen in Spanish',
      how: 'Open your kitchen and say “Quiero …” with five real foods you find there. Look up any word you do not know yet. Then act out the five lines of buying one of them, aloud, playing both parts.',
    },
  },

  // ───────────────────────── 4 ─────────────────────────
  {
    id: 'sample101-4',
    title: 'Introducing Yourself',
    minutes: 11,
    goals: ['Say your name and ask someone theirs', 'Say where you are from', 'Hold a short first conversation'],
    steps: [
      {
        say: 'The last lesson of this class is about you: who you are and where you are from.',
        board: { title: 'Introducing Yourself', lines: ['Me llamo … — My name is …', 'Soy de … — I am from …', 'Mucho gusto — Nice to meet you'] },
      },
      { phrase: { text: 'Me llamo Ana', say: 'meh YAH-moh AH-nah', means: 'My name is Ana' } },
      { say: 'Me llamo means “I call myself”. The double l sounds like the y in yes: YAH-moh.' },
      { phrase: { text: '¿Cómo te llamas?', say: 'KOH-moh teh YAH-mahs', means: 'What is your name?' } },
      { speak: { text: '¿Cómo te llamas?', say: 'KOH-moh teh YAH-mahs', means: 'What is your name?' } },
      { say: 'Te llamas is the friendly form, for someone your own age. You will learn the formal one later.' },
      {
        say: 'When you learn a name, there is one right thing to say next.',
        board: { title: 'Nice to meet you', lines: ['Mucho gusto. — Nice to meet you.', 'Igualmente. — Likewise.'] },
      },
      { phrase: { text: 'Mucho gusto', say: 'MOO-choh GOOS-toh', means: 'Nice to meet you' } },
      { speak: { text: 'Mucho gusto', say: 'MOO-choh GOOS-toh', means: 'Nice to meet you' } },
      { say: 'The other person answers igualmente, likewise — or simply mucho gusto back.' },
      {
        check: {
          ask: 'Someone says “Me llamo Luis.” What is the friendly reply?',
          replies: ['Mucho gusto.', 'De nada.', 'Cuesta diez.'],
          right: 0,
          why: 'Mucho gusto means “much pleasure” — nice to meet you.',
        },
      },
      {
        say: 'Next, where you are from. The verb is soy, I am.',
        board: { title: 'Where are you from?', lines: ['¿De dónde eres? — Where are you from?', 'Soy de Chicago. — I am from Chicago.'] },
      },
      { phrase: { text: '¿De dónde eres?', say: 'deh DOHN-deh EH-rehs', means: 'Where are you from?' } },
      { phrase: { text: 'Soy de Chicago', say: 'SOY deh chee-KAH-goh', means: 'I am from Chicago' } },
      { say: 'Soy is the “I” form of ser, to be. You will meet this verb in every lesson from now on.' },
      { speak: { text: 'Soy de Chicago', say: 'SOY deh chee-KAH-goh', means: 'I am from Chicago' } },
      { say: 'Soy de, then the place. It works for a city, a state or a country.' },
      {
        listen: {
          text: '¿De dónde eres?',
          ask: 'What is she asking you?',
          replies: ['Your name', 'Where you are from', 'How much it costs'],
          right: 1,
          why: 'De dónde means “from where”. ¿De dónde eres? — where are you from?',
        },
      },
      { translate: { ask: 'Write in Spanish: Nice to meet you', accept: ['mucho gusto'], hint: 'mucho …' } },
      { translate: { ask: 'Write in Spanish: Where are you from?', accept: ['¿De dónde eres?'], hint: '¿De dónde …?' } },
      { say: 'Questions in Spanish open with ¿ and close with ?. Exclamations do the same with ¡ and !.' },
      { pause: 'Questions about names, or about where people are from? Now is the time.' },
      // a writing exercise at the writing desk: any class may set one
      {
        code: {
          title: 'Introduce yourself',
          kind: 'write',
          prompt: 'Write two or three sentences in Spanish that say your name and where you are from. Use `Me llamo` and `Soy de`.',
          starter: '',
          tests: [
            { name: 'Says your name with “Me llamo”', uses: 'me llamo', flags: 'i' },
            { name: 'Says where you are from with “Soy de”', uses: 'soy de', flags: 'i' },
            { name: 'Two or three sentences', sentences: [2, 3] },
          ],
          hints: ['Start with a greeting and your name: Hola. Me llamo …', 'Then where you are from: Soy de … (your town or your country).'],
          solution: 'Hola. Me llamo Ana. Soy de Chicago.',
          after: 'That is you, in Spanish. Keep those sentences — you will use them for the rest of your life.',
        },
      },
      {
        say: 'Put it together and you have a real first conversation.',
        board: { title: 'A first conversation', lines: ['Hola. ¿Cómo te llamas?', 'Me llamo Ana. ¿Y tú?', 'Me llamo Luis. Mucho gusto.', '¿De dónde eres?', 'Soy de Chicago.'] },
      },
      {
        check: {
          ask: 'Which sentence says where you are from?',
          replies: ['Me llamo Ana.', 'Soy de Texas.', 'Mucho gusto.'],
          right: 1,
          why: 'Soy de means “I am from”. Me llamo gives your name.',
        },
      },
      {
        explain: {
          ask: 'Explain the difference between “Me llamo” and “Soy de”.',
          look: ['name', 'from'],
          model: 'Me llamo gives my name: Me llamo Ana. Soy de says where I am from: Soy de Chicago.',
        },
      },
      { say: 'You now have greetings, numbers, shopping and an introduction. That is a real beginning.' },
      { say: 'Use them this week with a real person. One short talk teaches more than ten pages.' },
    ],
    recap: [
      'Me llamo … gives your name; ¿Cómo te llamas? asks for someone else’s.',
      'Mucho gusto is what you say when you meet someone.',
      'Soy de … says where you are from; ¿De dónde eres? asks.',
    ],
    words: [
      { term: 'me llamo', means: 'my name is', say: 'meh YAH-moh' },
      { term: '¿cómo te llamas?', means: 'what is your name?', say: 'KOH-moh teh YAH-mahs' },
      { term: 'mucho gusto', means: 'nice to meet you', say: 'MOO-choh GOOS-toh' },
      { term: 'igualmente', means: 'likewise', say: 'ee-gwahl-MEHN-teh' },
      { term: 'soy', means: 'I am', say: 'SOY' },
      { term: 'soy de', means: 'I am from', say: 'SOY deh' },
      { term: '¿de dónde eres?', means: 'where are you from?', say: 'deh DOHN-deh EH-rehs' },
      { term: '¿y tú?', means: 'and you?', say: 'ee TOO' },
    ],
    homework: {
      deed: 'Introduce yourself in Spanish to one real person',
      how: 'Tell one real person your name and where you are from, in Spanish — a friend, someone at home, or in a voice message. Ask them “¿Y tú?” and teach them how to answer.',
    },
  },
];

// The final test: ten questions on the whole class, four replies each, the
// right ones spread over the four places.
export const EXAM = [
  {
    ask: 'It is nine in the morning. How do you greet a neighbor?',
    replies: ['Buenas noches', 'Buenos días', 'Buenas tardes', 'Hasta luego'],
    right: 1,
    why: 'Días is for the morning: buenos días, good morning.',
  },
  {
    ask: 'What does “¿Cómo estás?” mean?',
    replies: ['How are you?', 'What is your name?', 'How much is it?', 'Where are you from?'],
    right: 0,
    why: '¿Cómo estás? asks how someone is. A usual answer: Bien, gracias.',
  },
  {
    ask: 'Someone thanks you with “Gracias.” What is the usual reply?',
    replies: ['Por favor', 'Adiós', 'De nada', 'Hola'],
    right: 2,
    why: 'De nada — “it was nothing” — is how you say you are welcome.',
  },
  {
    ask: 'Which number is “ocho”?',
    replies: ['Five', 'Six', 'Seven', 'Eight'],
    right: 3,
    why: 'Ocho is eight, like the eight arms of an octopus.',
  },
  {
    ask: 'How do you ask what something costs?',
    replies: ['¿Cómo te llamas?', '¿De dónde eres?', '¿Cuánto cuesta?', '¿Cómo estás?'],
    right: 2,
    why: 'Cuánto is how much and cuesta is it costs: ¿Cuánto cuesta?',
  },
  {
    ask: 'A seller says “Cuesta siete dólares.” How much do you pay?',
    replies: ['Six dollars', 'Seven dollars', 'Nine dollars', 'Ten dollars'],
    right: 1,
    why: 'Siete is seven. Seis is six, nueve is nine and diez is ten.',
  },
  {
    ask: 'Which sentence politely asks for bread?',
    replies: ['Me llamo pan.', 'Soy de pan.', 'Cuesta pan.', 'Quiero pan, por favor.'],
    right: 3,
    why: 'Quiero means I want, and por favor makes it polite.',
  },
  {
    ask: 'What is “la leche”?',
    replies: ['Milk', 'Cheese', 'Water', 'An apple'],
    right: 0,
    why: 'La leche is milk. Cheese is el queso and water is el agua.',
  },
  {
    ask: 'You hand your money to the seller. What do you say?',
    replies: ['Mucho gusto.', 'Igualmente.', 'Aquí tiene.', 'Buenas noches.'],
    right: 2,
    why: 'Aquí tiene — here you are — goes with handing something over.',
  },
  {
    ask: 'How do you say where you are from?',
    replies: ['Soy de …', 'Me llamo …', 'Quiero …', 'Cuesta …'],
    right: 0,
    why: 'Soy de means I am from: Soy de Chicago.',
  },
];
