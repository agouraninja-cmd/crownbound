// Manytongues, the Language Campus — the College of World Languages: Spanish,
// French, Italian, Portuguese and German. (languages-b.js holds Japanese,
// Chinese, Korean, Hindi, Arabic and Russian.)
//
// THE AIM IS REAL: to read the language and to speak it. Each language is a
// major of eight classes that climb from a first hello to an independent
// speaker (about CEFR A1 to B1+), each class needing the one before it:
//   101 First Words                  sounds, greetings, introductions, numbers
//   102 Everyday Life                family, food, the time, the present tense
//   103 Getting Things Done          shopping, directions, plans, want / can / must
//   104 Getting Around               travel, health, describing people and places
//   201 Telling Stories (the past)   the past tenses, apart and then together
//   202 Opinions, Plans & Feelings   the future, the conditional, the subjunctive
//   301 Reading Real Things          signs, menus, the news, messages, a story
//   302 Conversation & Culture       register, fillers and idioms, the homelands, a real talk
// The eight titles are the same in every language (the code tells them apart:
// SPAN 101 · First Words); what is under a title is that language's own —
// German's cases and its verb at the end, Portuguese's future subjunctive, the
// book-only past tenses of French and Italian. A degree is the eight; a minor
// is 101–104 and 201.
//
// Each language has a house of its own (the hall's id is the major's id),
// built in the manner of its homelands, with two classrooms on the ground
// floor: the first professor teaches 101–104, the second 201–302. Every room
// is a language lab (lab: 'language') and says the language it speaks (`lang`,
// BCP 47: the lessons' speaking and listening follow it). Its stations are
// small stages for role-play: the first room's for errands (a café table, a
// market stall, a bakery counter, a ticket window), the second's for reading
// and talk (a newsstand, and the table where that country sits down to talk —
// a tertulia, a dinner, a trattoria, a boteco, a Stammtisch).
//
// Portuguese is taught as Brazil speaks it (lang 'pt-BR'): its classes say
// so, and PORT 302 sets it beside Portugal's. Spanish is Spain's (es-ES), with
// Latin America named wherever the two part ways.
//
// THREE FIELDS BEYOND THE FORMAT written at the top of ../catalogue.js:
//   a class's `outline`   the titles of its four lessons, in teaching order
//   a room's `exhibits`   what is displayed there to walk up to and read about: { name, text }
//   a room's `people`     who else is in the room, at which station (`at`: an index into
//                         `stations`) and what they say: { name, title, woman, at, lines }
// The people here are conversation partners: each of their lines is in the
// room's language, with the English after it in parentheses. In the French
// lines the space before ! ? and : and inside « » is a no-break space
// (written \u00a0), as French is printed.
//
// SHARED CLASSES: none on this peak. Nothing here is in the registry, and no
// degree here names a class from another file.
//
// The shape of a data file, and the rules every one keeps to, are written at
// the top of ../catalogue.js; `node scripts/catalogue-check.mjs languages-a`
// checks this file.

export const CAMPUS = 'languages';

// Five houses round the plaza of flags, each in the manner of its homelands.
// `also` is the house's name in its own language.
export const HALLS = {
  spanish: {
    name: 'the Spanish House', short: 'the Spanish House', subject: 'Spanish', also: 'la Casa Hispánica',
    look: 'A whitewashed courtyard house under red clay tiles: an arched gateway, blue-and-yellow tilework, black iron balconies full of geraniums, and orange trees round a fountain in its patio.',
  },
  french: {
    name: 'the French House', short: 'the French House', subject: 'French', also: 'la Maison française',
    look: 'A pale limestone town house under a steep gray slate mansard roof with dormers: tall shuttered windows, iron balconies, plane trees, and a café terrace of round tables under a striped awning.',
  },
  italian: {
    name: 'the Italian House', short: 'the Italian House', subject: 'Italian', also: 'la Casa Italiana',
    look: 'An ochre villa under a low terracotta roof: an arcaded loggia on slim columns, green shutters, a square bell tower, tall cypresses, and a little piazza with a stone fountain.',
  },
  portuguese: {
    name: 'the Portuguese House', short: 'the Portuguese House', subject: 'Portuguese', also: 'a Casa Portuguesa',
    look: 'A white house trimmed in bright yellow, its front faced with blue-and-white painted tiles: a deep veranda hung with hammocks, palms, and a wave-patterned pavement of black and white stones.',
  },
  german: {
    name: 'the German House', short: 'the German House', subject: 'German', also: 'das Deutsche Haus',
    look: 'A half-timbered house, dark oak beams over white plaster, under steep red gables: window boxes of geraniums, a little bell turret, and a linden tree with a bench round its trunk.',
  },
};

// The classrooms and who teaches in each: two a house, both on the ground
// floor. The first is where a beginner runs errands, the second where a
// speaker reads and talks. `subject` is what the professor teaches (the AI
// professor's charge follows it: src/ai/teacher.js).
export const ROOMS = {
  // ---- the Spanish House ----
  villasenor: {
    name: 'the Patio Room',
    hall: 'spanish',
    floor: 0,
    lang: 'es-ES',
    lab: 'language',
    labNote: 'A tiled patio brought indoors: a café table with its waiter, a market stall heaped with oranges, tomatoes and peppers with its seller, potted geraniums, and a wall map of the Spanish-speaking world.',
    stations: ['the demonstration table', 'the café table', 'the market stall'],
    teacher: { name: 'Professor Soledad Villaseñor', short: 'Professor Villaseñor', woman: true, subject: 'Spanish',
      about: 'Teaches the first four Spanish classes. As a girl she translated for her grandmother at the market, and she still holds that a language is learned out loud, one small errand at a time.',
      hello: '¡Hola, buenos días! I teach your first Spanish classes. I grew up bargaining beside my grandmother, so here we learn out loud, one errand at a time.' },
    exhibits: [
      { name: 'the map of twenty countries', text: 'Spanish is the official language of twenty countries, and nearly 500 million people grew up speaking it. Only Mandarin Chinese has more native speakers. In the United States, more than 40 million people speak Spanish at home.' },
      { name: 'the upside-down marks', text: 'Spanish opens a question with ¿ and an exclamation with ¡, so a reader knows how to say a sentence before it starts. The Royal Spanish Academy called for them in 1754, and almost no other language uses them.' },
      { name: 'the letter ñ', text: 'The ñ began as shorthand. Scribes copying books by hand saved space by writing a small n on top of another n, and the top one flattened into the wavy tilde. It is a letter of its own, after n in the alphabet: año, a year, was once anno.' },
    ],
    people: [
      { name: 'Joaquín', title: 'the waiter', woman: false, at: 1, lines: [
        '¡Hola, buenas! ¿Qué te pongo? (Hi there! What can I get you?)',
        'Aquí se aprende pidiendo. Prueba: «Un café con leche, por favor». (Here you learn by ordering. Try: “A coffee with milk, please.”)',
        'No pasa nada si te equivocas. Así se aprende. (It’s fine if you make a mistake. That is how you learn.)',
      ] },
      { name: 'Doña Carmen', title: 'the fruit seller', woman: true, at: 2, lines: [
        '¡Buenos días! Hoy tengo naranjas, tomates y fresas. (Good morning! Today I have oranges, tomatoes and strawberries.)',
        'Pregúntame «¿cuánto cuesta?» y practicamos los números. (Ask me “how much is it?” and we will practice numbers.)',
        'En el mercado se habla con todo el mundo. (At the market you talk with everyone.)',
      ] },
    ],
  },
  belmonte: {
    name: 'the Tertulia Room',
    hall: 'spanish',
    floor: 0,
    lang: 'es-ES',
    lab: 'language',
    labNote: 'A café corner made for talk: a newsstand hung with papers and magazines with its keeper, a round marble table with a regular mid-argument, bookshelves, and an old illustrated novel on a stand.',
    stations: ['the demonstration table', 'the newsstand', 'the tertulia table'],
    teacher: { name: 'Professor Octavio Belmonte', short: 'Professor Belmonte', woman: false, subject: 'Spanish',
      about: 'Teaches storytelling in the past, the subjunctive, real reading and conversation. Hosted a late-night radio show in Spanish for years, collects proverbs, and cannot end a class without telling one story.',
      hello: 'I teach the past tenses, the subjunctive and real conversation. I talked on the radio for years. Now I would rather listen to you. ¿Empezamos?' },
    exhibits: [
      { name: 'the first modern novel', text: 'Don Quixote, published in two parts in 1605 and 1615, is often called the first modern novel. Spanish is nicknamed “the language of Cervantes,” and April 23, the date tied to his death in 1616, is the United Nations’ Spanish Language Day.' },
      { name: 'the three ways to say you', text: 'Spanish has a friendly you, tú, and a respectful one, usted. In Argentina, Uruguay and much of Central America people say vos instead of tú. Spain says vosotros to a group of friends; Latin America says ustedes to any group.' },
      { name: 'the wall of false friends', text: 'Embarazada means pregnant, not embarrassed. Éxito is success, not an exit, and la ropa is clothing, not rope. Words that look alike in two languages but mean different things are called false friends — learn these few early.' },
    ],
    people: [
      { name: 'Don Anselmo', title: 'the newsstand keeper', woman: false, at: 1, lines: [
        'Aquí tienes los periódicos de hoy. Empieza por los titulares. (Here are today’s papers. Start with the headlines.)',
        'No hace falta entender cada palabra para entender la noticia. (You don’t need every word to understand the story.)',
      ] },
      { name: 'Rosalía', title: 'the tertulia regular', woman: true, at: 2, lines: [
        'Siéntate con nosotros. Hoy hablamos de cine. (Sit with us. Today we are talking about movies.)',
        'En una tertulia nadie tiene prisa: se opina, se discute y se ríe. (At a tertulia nobody is in a hurry: we give opinions, argue and laugh.)',
        '¿Y tú qué opinas? Aquí tu opinión cuenta. (And what do you think? Here your opinion counts.)',
      ] },
    ],
  },

  // ---- the French House ----
  beauchene: {
    name: 'the Café Room',
    hall: 'french',
    floor: 0,
    lang: 'fr-FR',
    lab: 'language',
    labNote: 'A corner of a Paris street indoors: a round café table with a waiter in a long apron, a bakery counter of baguettes and croissants with its baker, a chalkboard menu, and a wall map.',
    stations: ['the demonstration table', 'the café table', 'the bakery counter'],
    teacher: { name: 'Professor Gaspard Beauchêne', short: 'Professor Beauchêne', woman: false, subject: 'French',
      about: 'Teaches the first four French classes. Grew up over his family’s bakery, where every customer got a bonjour before anything else, and has believed in small courtesies ever since.',
      hello: 'Bonjour! I teach your first French classes. I grew up over a bakery, so my first rule is simple: always say bonjour before anything else.' },
    exhibits: [
      { name: 'the map of five continents', text: 'About 320 million people speak French, on five continents, and more than half of those who use it every day live in Africa. It is one of the two working languages of the United Nations Secretariat, beside English.' },
      { name: 'the chart of accent marks', text: 'French has five accent marks, seen here on é, è, ê, ë and ç. The cedilla makes a c soft, as in français. The circumflex often marks an s that dropped out long ago: forêt is forest, hôpital is hospital, île is isle.' },
      { name: 'the numbers past sixty', text: 'Past sixty, French counts by adding and by twenties: 70 is soixante-dix, sixty-ten; 80 is quatre-vingts, four twenties; 99 is quatre-vingt-dix-neuf. In Belgium and Switzerland people say septante for 70 and nonante for 90 instead.' },
    ],
    people: [
      { name: 'Bastien', title: 'the waiter', woman: false, at: 1, lines: [
        'Bonjour\u00a0! Vous désirez\u00a0? (Hello! What would you like?)',
        'Un café, un croissant… et on dit toujours «\u00a0s’il vous plaît\u00a0». (A coffee, a croissant… and we always say “please.”)',
        'Prenez votre temps. Au café, personne n’est pressé. (Take your time. At a café, nobody is in a hurry.)',
      ] },
      { name: 'Madame Odile', title: 'the baker', woman: true, at: 2, lines: [
        'Bonjour\u00a0! Chez nous, on dit bonjour en entrant, toujours. (Hello! Here we say hello as we walk in, always.)',
        'Une baguette\u00a0? Ça fait un euro vingt, s’il vous plaît. (A baguette? That’s one euro twenty, please.)',
        'Les chiffres, c’est comme le pain\u00a0: il en faut tous les jours. (Numbers are like bread: you need them every day.)',
      ] },
    ],
  },
  kouyate: {
    name: 'the Salon',
    hall: 'french',
    floor: 0,
    lang: 'fr-FR',
    lab: 'language',
    labNote: 'A book-lined salon: a riverside bookseller’s green box of old books with its seller, a long dinner table laid for six with one guest already seated, armchairs, and portraits of writers.',
    stations: ['the demonstration table', 'the bookstall', 'the dinner table'],
    teacher: { name: 'Professor Aïssatou Kouyaté', short: 'Professor Kouyaté', woman: true, subject: 'French',
      about: 'Teaches the past tenses, the subjunctive, real reading and conversation. Comes from a long line of storytellers, and holds that French belongs to everyone who tells a good story in it.',
      hello: 'I teach the past, the subjunctive and conversation. My family has told stories for generations, so in here you will tell me yours. En français.' },
    exhibits: [
      { name: 'the forty immortals', text: 'The Académie française has watched over the French language since 1635. Its forty members are called les immortels, and their great task is a dictionary: they finished its ninth edition in 2024, nearly ninety years after the eighth.' },
      { name: 'the little prince', text: 'Le Petit Prince by Antoine de Saint-Exupéry, first printed in 1943, is among the most translated books ever written, in more than 500 languages and dialects. Its short, clear sentences make it a favorite first real book for learners.' },
      { name: 'the green book boxes', text: 'About 900 dark-green boxes of secondhand books line the banks of the Seine in Paris, a trade more than four hundred years old. Parisians like to say the Seine is the only river in the world that runs between two bookshelves.' },
    ],
    people: [
      { name: 'Monsieur Lucien', title: 'the bookseller', woman: false, at: 1, lines: [
        'Feuilletez, feuilletez\u00a0! Un livre, ça se choisit avec les mains. (Browse, browse! You choose a book with your hands.)',
        'Lisez d’abord le titre et la première page. Le reste viendra. (Read the title and the first page first. The rest will come.)',
      ] },
      { name: 'Maëlle', title: 'the dinner guest', woman: true, at: 2, lines: [
        'Asseyez-vous\u00a0! Chez nous, un bon dîner dure des heures. (Sit down! With us, a good dinner lasts for hours.)',
        'Vous n’êtes pas d’accord\u00a0? Tant mieux, la conversation commence. (You disagree? Good — now the conversation begins.)',
        'On peut se tutoyer, si vous voulez. Mais ça se demande\u00a0! (We can say “tu” if you like. But one asks first!)',
      ] },
    ],
  },

  // ---- the Italian House ----
  tagliaferri: {
    name: 'the Piazza Room',
    hall: 'italian',
    floor: 0,
    lang: 'it-IT',
    lab: 'language',
    labNote: 'A little piazza indoors: a marble espresso bar with a brass machine and its barista, a market stall of tomatoes, lemons and basil with its seller, a wall map, and a stand of sheet music.',
    stations: ['the demonstration table', 'the espresso bar', 'the market stall'],
    teacher: { name: 'Professor Ginevra Tagliaferri', short: 'Professor Tagliaferri', woman: true, subject: 'Italian',
      about: 'Teaches the first four Italian classes. Sang opera in her native Italian before she turned to teaching, and still coaches pronunciation the way she learned an aria: slowly, out loud, and with feeling.',
      hello: 'Buongiorno! I teach your first Italian classes. I was a singer once, so we learn each sound the way you learn a song: slowly, and out loud.' },
    exhibits: [
      { name: 'the map of the boot', text: 'About 65 million people speak Italian as a first language, in Italy, southern Switzerland, San Marino and Vatican City. When Italy became one country in 1861, most Italians spoke a regional language at home; school and television spread Italian to all.' },
      { name: 'the double letters', text: 'In Italian a doubled consonant is held longer, and it changes the word: pala is a shovel and palla a ball; nono is ninth and nonno is grandfather. Italian spelling is honest — nearly every letter you see is said.' },
      { name: 'the language of music', text: 'Musicians everywhere read Italian: piano is soft, forte is loud, allegro is lively, crescendo is growing. The piano’s full name is pianoforte, “soft-loud,” because unlike the harpsichord it could play both.' },
    ],
    people: [
      { name: 'Beppe', title: 'the barista', woman: false, at: 1, lines: [
        'Buongiorno! Un caffè? (Good morning! A coffee?)',
        'Al banco il caffè costa meno che al tavolo. (At the bar, coffee costs less than at a table.)',
        'Qui si impara parlando: saluta, ordina, ringrazia. (Here you learn by talking: say hello, order, say thank you.)',
      ] },
      { name: 'Signora Ornella', title: 'the greengrocer', woman: true, at: 2, lines: [
        'Buongiorno! Che cosa le do oggi? (Good morning! What can I get you today?)',
        'Un chilo di pomodori? Subito! Altro? (A kilo of tomatoes? Right away! Anything else?)',
        'Al mercato la frutta non si tocca: si chiede. (At the market you don’t touch the fruit: you ask.)',
      ] },
    ],
  },
  quattrocchi: {
    name: 'the Trattoria Room',
    hall: 'italian',
    floor: 0,
    lang: 'it-IT',
    lab: 'language',
    labNote: 'A trattoria corner: a newsstand of papers and magazines with its newsagent, a long table with a checked cloth, bread and a carafe where a diner waits for company, and a chalked menu in four courses.',
    stations: ['the demonstration table', 'the newsstand', 'the trattoria table'],
    teacher: { name: 'Professor Leandro Quattrocchi', short: 'Professor Quattrocchi', woman: false, subject: 'Italian',
      about: 'Teaches storytelling in the past, opinions, real reading and conversation. Reads the paper aloud at breakfast, argues about soccer and recipes with equal heat, and expects his students to argue back.',
      hello: 'I teach the past, opinions and conversation. My name means “four eyes,” and to talk a quattr’occhi is to talk face to face. So let us talk.' },
    exhibits: [
      { name: 'the father of the language', text: 'Dante Alighieri wrote the Divine Comedy in the everyday speech of Florence instead of Latin, finishing it around 1320. His Tuscan became the model for written Italian — which is why Italians today can still read lines seven hundred years old.' },
      { name: 'the hands that talk', text: 'Italians speak with their hands, and the gestures have meanings. Fingertips pinched together and bobbed up and down ask what you want, or what on earth you are saying. A finger twisted into the cheek means the food is delicious.' },
      { name: 'the menu in four courses', text: 'An Italian menu runs in order: antipasto, then a primo of pasta, rice or soup, then a secondo of meat or fish with a contorno, a side dish, ordered separately, then dolce. Nobody has to order every course, and coffee comes last.' },
    ],
    people: [
      { name: 'Signor Tullio', title: 'the newsagent', woman: false, at: 1, lines: [
        'Ecco i giornali di oggi. Cominci dai titoli. (Here are today’s papers. Start with the headlines.)',
        'Chi legge un po’ ogni giorno impara senza accorgersene. (Whoever reads a little every day learns without noticing.)',
      ] },
      { name: 'Fiammetta', title: 'the dinner companion', woman: true, at: 2, lines: [
        'Siediti, siediti! A tavola non si invecchia. (Sit, sit! At the table, nobody grows old.)',
        'Raccontami la tua giornata. Com’è andata? (Tell me about your day. How did it go?)',
        'Parla anche con le mani: qui lo facciamo tutti. (Talk with your hands too: we all do it here.)',
      ] },
    ],
  },

  // ---- the Portuguese House (the Portuguese of Brazil) ----
  vasconcelos: {
    name: 'the Veranda Room',
    hall: 'portuguese',
    floor: 0,
    lang: 'pt-BR',
    lab: 'language',
    labNote: 'A breezy veranda indoors: a juice bar piled with mangoes, pineapples and passion fruit with its maker, a bus-station ticket window with a clerk and a board of departures, a hammock, and a wall map.',
    stations: ['the demonstration table', 'the juice bar', 'the ticket window'],
    teacher: { name: 'Professor Thaís Vasconcelos', short: 'Professor Vasconcelos', woman: true, subject: 'Portuguese',
      about: 'Teaches the first four Portuguese classes, in the Portuguese of Brazil. Grew up in a house where someone was always singing, and teaches the sounds of the language by rhythm before rules.',
      hello: 'Oi, tudo bem? I teach your first Portuguese classes, as Brazil speaks it. My house was always full of singing, so we start with the music.' },
    exhibits: [
      { name: 'the map of nine countries', text: 'About 260 million people speak Portuguese, and four out of five of them live in Brazil. It is the official language of nine countries on four continents, from Portugal to Angola, Mozambique and East Timor.' },
      { name: 'the bread and the stick', text: 'The wavy tilde on ã and õ sends the sound through your nose: pão is bread, mãe is mother, não is no. Leave the nose out and pão becomes pau, a stick — so learners practice this one before they go to the bakery.' },
      { name: 'the numbered weekdays', text: 'Portuguese is the only major Romance language that numbers its weekdays: Monday is segunda-feira, “second,” on through sexta-feira, “sixth.” A sixth-century bishop, Martin of Braga, urged the change to stop naming days after pagan gods.' },
    ],
    people: [
      { name: 'Jussara', title: 'the juice maker', woman: true, at: 1, lines: [
        'Oi, tudo bem? Vai querer suco de quê? (Hi, how are you? What kind of juice would you like?)',
        'Tem maracujá, manga, abacaxi e goiaba. (We have passion fruit, mango, pineapple and guava.)',
        'Pedir um suco é a melhor primeira aula de português. (Ordering a juice is the best first Portuguese lesson.)',
      ] },
      { name: 'Seu Raimundo', title: 'the ticket clerk', woman: false, at: 2, lines: [
        'Boa tarde! Passagem para onde? (Good afternoon! A ticket to where?)',
        'O ônibus sai às oito e chega ao meio-dia. (The bus leaves at eight and gets in at noon.)',
        'No Brasil a gente viaja de ônibus e conversa a viagem inteira. (In Brazil we travel by bus and chat the whole way.)',
      ] },
    ],
  },
  mascarenhas: {
    name: 'the Bate-Papo Room',
    hall: 'portuguese',
    floor: 0,
    lang: 'pt-BR',
    lab: 'language',
    labNote: 'A street corner in Brazil indoors: a newsstand of papers, magazines and comics with its keeper, a small bar table and stools where a friend waits to chat, a guitar on the wall, and painted tiles.',
    stations: ['the demonstration table', 'the newsstand', 'the boteco table'],
    teacher: { name: 'Professor Amílcar Mascarenhas', short: 'Professor Mascarenhas', woman: false, subject: 'Portuguese',
      about: 'Teaches storytelling in the past, the subjunctive, real reading and conversation. Grew up speaking Portuguese on one shore of the ocean and has taught it on the other, so he hears each accent as a different music.',
      hello: 'I teach the past, the subjunctive, reading and conversation. I have lived on both shores of this language, and I love how each one sings.' },
    exhibits: [
      { name: 'the word saudade', text: 'Saudade is the loving ache for someone or something far away or gone. Portuguese speakers call it their most untranslatable word, and Brazil keeps a Dia da Saudade, a day of saudade, every January 30.' },
      { name: 'the ocean between accents', text: 'Brazil and Portugal share a language the way the United States and Britain do. A train is trem in Brazil and comboio in Portugal; breakfast is café da manhã or pequeno-almoço. A 1990 agreement brought the two spellings closer.' },
      { name: 'the little endings', text: 'Brazilians shrink words to warm them up: a coffee becomes a cafezinho, a moment um minutinho, a kiss um beijinho. The ending -inho or -inha is usually about affection, not size.' },
    ],
    people: [
      { name: 'Dona Zuleide', title: 'the newsstand keeper', woman: true, at: 1, lines: [
        'Bom dia! Tem jornal, revista e gibi. Pode olhar à vontade. (Good morning! Papers, magazines and comics. Look all you like.)',
        'Comece pelas manchetes: são curtas e dizem o principal. (Start with the headlines: they are short and say the main thing.)',
      ] },
      { name: 'Caetano', title: 'the friend at the table', woman: false, at: 2, lines: [
        'Senta aí! Aqui a gente bate um papo sem pressa. (Have a seat! Here we chat with no hurry.)',
        'E aí, o que você acha? Pode discordar, viu? (So, what do you think? You can disagree, you know.)',
        'Errou? Não tem problema. A gente se entende. (Made a mistake? No problem. We understand each other.)',
      ] },
    ],
  },

  // ---- the German House ----
  tiedemann: {
    name: 'the Linden Room',
    hall: 'german',
    floor: 0,
    lang: 'de-DE',
    lab: 'language',
    labNote: 'A small-town corner indoors: a bakery counter of dark loaves, rolls and pretzels with its baker, a railway ticket window with a clerk, a station clock and a departures board, and a wall map.',
    stations: ['the demonstration table', 'the bakery counter', 'the ticket window'],
    teacher: { name: 'Professor Henrike Tiedemann', short: 'Professor Tiedemann', woman: true, subject: 'German',
      about: 'Teaches the first four German classes. A train conductor’s daughter who read timetables for fun as a child, she is never late, never in a hurry, and fond of a well-built sentence.',
      hello: 'Guten Tag! I teach your first German classes. My father was a train conductor, so we start on time. German is more regular than it looks.' },
    exhibits: [
      { name: 'the map of six countries', text: 'German is the most spoken native language in the European Union, the mother tongue of more than 90 million people. It is an official language of Germany, Austria, Switzerland, Liechtenstein, Luxembourg and Belgium.' },
      { name: 'the capital letters', text: 'German writes every noun with a capital letter, not only names: der Hund, die Stadt, das Brot. It is the only major language that still does, and it helps a reader: find the capitals and you have found the things in the sentence.' },
      { name: 'the long words', text: 'German builds new words by joining old ones: Hand and Schuh, “hand-shoe,” make Handschuh, a glove, and Kühlschrank, “cool-cupboard,” is a refrigerator. The last piece names the thing and decides whether it is der, die or das.' },
    ],
    people: [
      { name: 'Frau Meinert', title: 'the baker', woman: true, at: 1, lines: [
        'Guten Morgen! Was darf es sein? (Good morning! What will it be?)',
        'Zwei Brötchen und ein Brot? Das macht vier Euro zehn. (Two rolls and a loaf? That comes to four euros ten.)',
        'In Deutschland gibt es über dreitausend Brotsorten! (In Germany there are more than three thousand kinds of bread!)',
      ] },
      { name: 'Herr Petersen', title: 'the ticket clerk', woman: false, at: 2, lines: [
        'Guten Tag! Wohin möchten Sie fahren? (Hello! Where would you like to go?)',
        'Ihr Zug fährt um vierzehn Uhr dreißig von Gleis drei ab. (Your train leaves at 2:30 p.m. from platform three.)',
        'Üben Sie bei mir die Uhrzeit. Bei der Bahn zählt jede Minute. (Practice telling time with me. On the railway, every minute counts.)',
      ] },
    ],
  },
  aydemir: {
    name: 'the Stammtisch Room',
    hall: 'german',
    floor: 0,
    lang: 'de-DE',
    lab: 'language',
    labNote: 'A wood-paneled inn parlor: a rack of newspapers on wooden holders with a reader beside it, a big round regulars’ table under a brass sign with one regular seated, and shelves of fairy-tale books.',
    stations: ['the demonstration table', 'the newspaper rack', 'the stammtisch table'],
    teacher: { name: 'Professor Emre Aydemir', short: 'Professor Aydemir', woman: false, subject: 'German',
      about: 'Teaches storytelling in the past, opinions, real reading and conversation. Spoke one language at home and German everywhere else, so he knows where learners trip and how good it feels to belong in a second language.',
      hello: 'I teach the past, opinions, reading and conversation. I grew up between two languages, so I know every place you will trip. I will catch you.' },
    exhibits: [
      { name: 'the fairy-tale brothers', text: 'Jacob and Wilhelm Grimm published their first fairy tales in 1812, but they were language scholars first. In 1838 they began a great German dictionary; they reached the letter F, and later scholars finished it in 1961.' },
      { name: 'the borrowed words', text: 'English took kindergarten, rucksack, wanderlust and angst straight from German. Other words still have no English match: Feierabend is the free evening after work, and Fernweh is an ache for faraway places.' },
      { name: 'the newspapers on sticks', text: 'In a Viennese coffeehouse the day’s newspapers hang on wooden holders, and a guest may read for hours over a single coffee. Since 2011 this coffeehouse culture has been on Austria’s national list of intangible cultural heritage.' },
    ],
    people: [
      { name: 'Frau Seidel', title: 'the newspaper reader', woman: true, at: 1, lines: [
        'Nehmen Sie sich eine Zeitung! Für den Anfang reichen die Überschriften. (Take a newspaper! The headlines are enough to start.)',
        'Das Verb steht oft ganz am Ende. Also: immer bis zum Punkt lesen! (The verb often comes at the very end. So: always read to the period!)',
      ] },
      { name: 'Uwe', title: 'the stammtisch regular', woman: false, at: 2, lines: [
        'Setz dich zu uns! Am Stammtisch sagen wir alle du. (Come sit with us! At the regulars’ table we all say du.)',
        'Hier wird erzählt, gestritten und gelacht – alles auf Deutsch. (Here we tell stories, argue and laugh — all in German.)',
        'Fehler? Egal! Hauptsache, du redest mit. (Mistakes? Who cares! The main thing is that you join in.)',
      ] },
    ],
  },
};

// Eight classes a language, each needing the one before. `outline` is the
// class's four lessons, in teaching order: no lesson anywhere in a language
// covers the ground of another.
export const CLASSES = [
  // ---- Spanish ----
  {
    id: 'span101', code: 'SPAN 101', title: 'First Words', level: 'basic', room: 'villasenor', needs: [],
    blurb: 'Your first Spanish class. The five pure vowels and an alphabet you can trust, greetings for any hour, introducing yourself with ser and me llamo, and the numbers to 100.',
    learn: ['Pronounce any Spanish word from its spelling', 'Greet people and say goodbye, formally and casually', 'Introduce yourself and ask someone’s name and where they are from', 'Count to 100 and give your age and phone number'],
    world: 'Spanish is the official language of twenty countries and the second language of the United States. A greeting and your name, said well, start every friendship and every sale.',
    outline: ['Five vowels and the alphabet: say what you see', 'Hola and adiós: greetings for every hour', 'Me llamo…: introducing yourself with ser', 'Los números 0–100: ages, phones and prices'],
  },
  {
    id: 'span102', code: 'SPAN 102', title: 'Everyday Life', level: 'basic', room: 'villasenor', needs: ['span101'],
    blurb: 'Talk about your own life: your family with tener, food and ordering at a café, the time and the days of the week, and the present tense of regular verbs for your daily routine.',
    learn: ['Describe your family with tener and mi, tu, su', 'Order food and drink politely', 'Tell the time and say when things happen', 'Use regular -ar, -er and -ir verbs in the present'],
    world: 'Most real talk is about ordinary things: who you live with, what you eat, when you work. After this class you can have that talk in Spanish.',
    outline: ['Mi familia: tener, el and la, and whose is whose', 'En el café: para mí…, me gusta and the menu', '¿Qué hora es? Hours, days and the week', 'Mi día: the present tense of -ar, -er and -ir verbs'],
  },
  {
    id: 'span103', code: 'SPAN 103', title: 'Getting Things Done', level: 'basic', room: 'villasenor', needs: ['span102'],
    blurb: 'Spanish for errands: shopping and prices, asking the way with estar, making plans with ir a, and querer, poder and tener que to say what you want, can and have to do.',
    learn: ['Ask prices, sizes and colors, and pay', 'Ask for directions and follow them', 'Make plans and invitations with voy a + a verb', 'Say what you want, can and have to do'],
    world: 'Buying, finding and arranging things is what a traveler or a new neighbor does all day. This is the Spanish for doing it without switching to English.',
    outline: ['En el mercado: ¿cuánto cuesta? and big numbers', '¿Dónde está? Estar, places and directions', 'Voy a…: plans, dates and invitations', 'Querer, poder, tener que: want, can, must'],
  },
  {
    id: 'span104', code: 'SPAN 104', title: 'Getting Around', level: 'basic', room: 'villasenor', needs: ['span103'],
    blurb: 'Travel and the unexpected: tickets, stations and a hotel desk, saying what hurts at a pharmacy, describing people and places — the real difference between ser and estar — and the weather.',
    learn: ['Buy a ticket, check in to a hotel and ask about times', 'Say what hurts and ask for help at a pharmacy', 'Describe people and places, choosing ser or estar', 'Talk about the weather and compare things with más… que'],
    world: 'This class gets you through a bus station, a hotel desk and a bad cold in another country — and lets you help a Spanish speaker through the same in yours.',
    outline: ['En la estación: tickets, timetables and a hotel', 'Me duele…: the body, the pharmacy, the doctor', '¿Ser o estar? Describing people and places', 'Weather, seasons and comparing: más… que'],
  },
  {
    id: 'span201', code: 'SPAN 201', title: 'Telling Stories (the past)', level: 'intermediate', room: 'belmonte', needs: ['span104'],
    blurb: 'The past tenses Spanish uses to tell any story: the preterite for what happened, its common irregulars, the imperfect for how things used to be, and the two woven together.',
    learn: ['Say what you did yesterday with the preterite', 'Use the irregular preterites: fui, hice, tuve, dije', 'Describe how things used to be with the imperfect', 'Tell a story that mixes both tenses correctly'],
    world: 'Nearly everything people tell each other has already happened. With the past tenses you can tell your weekend, your childhood and your side of the story.',
    outline: ['Ayer…: the preterite of regular verbs', 'Fui, hice, tuve: the irregular preterites', 'Cuando era niño: the imperfect', 'Preterite or imperfect? Telling a whole story'],
  },
  {
    id: 'span202', code: 'SPAN 202', title: 'Opinions, Plans & Feelings', level: 'intermediate', room: 'belmonte', needs: ['span201'],
    blurb: 'Say what you think and what you hope: opinions with creo que, the future and the conditional, and the present subjunctive — the mood Spanish uses after wishes, doubts and feelings.',
    learn: ['Give an opinion, agree and disagree politely', 'Talk about the future and make predictions', 'Make polite requests and say what you would do', 'Use the subjunctive after quiero que, espero que and no creo que'],
    world: 'Opinions, hopes and polite requests are what make people want to keep talking to you — and the subjunctive is how Spanish says most of them.',
    outline: ['Creo que…: opinions, agreeing and disagreeing', 'The future tense: plans and predictions', 'Me gustaría…: the conditional and being polite', 'Espero que…: the subjunctive for wishes and doubts'],
  },
  {
    id: 'span301', code: 'SPAN 301', title: 'Reading Real Things', level: 'advanced', room: 'belmonte', needs: ['span202'],
    blurb: 'Read what Spanish speakers really read: signs and menus, news headlines and a short article, messages and ads, and a very short story — with the habits that carry you past words you do not know.',
    learn: ['Read signs, notices and a full menu', 'Get the main points of a news article', 'Read messages, ads and a formal email, and answer them', 'Read a short story, guessing new words from context'],
    world: 'Once you can read real Spanish, the news, the web and the bookshelves of twenty countries become your free teachers for life.',
    outline: ['Signs, notices and menus: commands and se', 'The news: headlines, cognates and false friends', 'Messages, ads and a formal email', 'A very short story: reading without a dictionary'],
  },
  {
    id: 'span302', code: 'SPAN 302', title: 'Conversation & Culture', level: 'advanced', room: 'belmonte', needs: ['span301'],
    blurb: 'Sound like yourself in Spanish: tú, usted and vos and when each is right, the filler words and idioms of real talk, how Spanish changes from Spain to Mexico to Argentina, and one long real conversation.',
    learn: ['Choose tú or usted and switch gracefully', 'Use fillers and idioms like pues, o sea and vale', 'Understand the main differences between Spain and Latin America', 'Hold a ten-minute conversation and recover when you get stuck'],
    world: 'Grammar gets you understood; register and culture get you trusted. This is the Spanish for a job, a clinic, a classroom or a family dinner.',
    outline: ['Tú, usted, vos: choosing the right you', 'Pues, o sea, vale: fillers and idioms', 'One language, twenty countries: Spain to Argentina', 'A real conversation: an evening at the tertulia'],
  },

  // ---- French ----
  {
    id: 'fren101', code: 'FREN 101', title: 'First Words', level: 'basic', room: 'beauchene', needs: [],
    blurb: 'Your first French class. The sounds English lacks and the letters French does not say, greetings with tu and vous, introducing yourself with être and je m’appelle, and the numbers to 100.',
    learn: ['Pronounce French from its spelling: nasal vowels, u, r and silent endings', 'Greet people politely, choosing salut or bonjour, tu or vous', 'Introduce yourself and ask someone’s name and where they are from', 'Count to 100, soixante-dix and quatre-vingts included'],
    world: 'In France, a bonjour before anything else is the difference between cold service and a warm welcome. Good pronunciation from the first day saves years of fixing it later.',
    outline: ['The sounds of French: nasal vowels, u, r, silent letters', 'Bonjour, salut, au revoir: tu or vous?', 'Je m’appelle…: introducing yourself with être', 'Les nombres 0–100: soixante-dix and quatre-vingts'],
  },
  {
    id: 'fren102', code: 'FREN 102', title: 'Everyday Life', level: 'basic', room: 'beauchene', needs: ['fren101'],
    blurb: 'Talk about your own life: your family with avoir, food and ordering at a café with un, une and du, the time and the days of the week, and the present tense of -er verbs for your daily routine.',
    learn: ['Describe your family with avoir and mon, ma, mes', 'Order food and drink with je voudrais and the right article', 'Tell the time and say when things happen', 'Use regular -er verbs and a few key irregulars in the present'],
    world: 'A café order, family talk and the time of day are the first French a visitor needs. You will use all three on your first morning in Paris, Montreal or Dakar.',
    outline: ['Ma famille: avoir, le and la, mon and ma', 'Au café: je voudrais, un, une and du', 'Quelle heure est-il? Time, days and the week', 'Ma journée: -er verbs in the present'],
  },
  {
    id: 'fren103', code: 'FREN 103', title: 'Getting Things Done', level: 'basic', room: 'beauchene', needs: ['fren102'],
    blurb: 'French for errands: shopping at the bakery and the market, asking the way and following directions, making plans with aller and a verb, and vouloir, pouvoir and devoir to say what you want, can and must do.',
    learn: ['Ask prices and quantities, and pay', 'Ask for directions and follow them', 'Make plans and invitations with je vais + a verb', 'Say what you want, can and must do'],
    world: 'Shops, streets and plans: with this class you can run a day of errands in a French-speaking city on your own, from the bakery to the meeting place.',
    outline: ['À la boulangerie: combien? and big numbers', 'Où est…? Places, prepositions and directions', 'Je vais…: the near future, dates and invitations', 'Vouloir, pouvoir, devoir: want, can, must'],
  },
  {
    id: 'fren104', code: 'FREN 104', title: 'Getting Around', level: 'basic', room: 'beauchene', needs: ['fren103'],
    blurb: 'Travel and the unexpected: train and métro tickets and a hotel room, saying what hurts at the pharmacy, describing people and places with adjectives that agree, and the weather.',
    learn: ['Buy a ticket, book a room and ask about times', 'Say what hurts with j’ai mal à and ask for help at a pharmacy', 'Describe people and places, making adjectives agree', 'Talk about the weather and compare things with plus… que'],
    world: 'Stations, hotels and pharmacies are where a traveler needs the language most and expects to least. This class makes those moments calm instead of frantic.',
    outline: ['À la gare: tickets, timetables and a hotel room', 'J’ai mal à…: the body, the pharmacy, the doctor', 'Il est grand, elle est petite: adjectives that agree', 'Il fait beau: weather, seasons and comparing'],
  },
  {
    id: 'fren201', code: 'FREN 201', title: 'Telling Stories (the past)', level: 'intermediate', room: 'kouyate', needs: ['fren104'],
    blurb: 'The past tenses French uses to tell any story: the passé composé with avoir, the verbs that take être, the imparfait for how things used to be, and the two woven together.',
    learn: ['Say what you did with the passé composé', 'Know which verbs take être, and make them agree', 'Describe how things used to be with the imparfait', 'Tell a story that mixes both tenses correctly'],
    world: 'Choosing between the passé composé and the imparfait is the heart of French storytelling. Get it right and you can tell anyone what happened to you.',
    outline: ['Hier, j’ai…: the passé composé with avoir', 'Je suis allé: the verbs that take être', 'Quand j’étais petit: the imparfait', 'Passé composé or imparfait? Telling a whole story'],
  },
  {
    id: 'fren202', code: 'FREN 202', title: 'Opinions, Plans & Feelings', level: 'intermediate', room: 'kouyate', needs: ['fren201'],
    blurb: 'Say what you think and what you hope: opinions with je pense que, the futur simple and the conditional, and the present subjunctive after il faut que, je veux que and feelings.',
    learn: ['Give an opinion, agree and disagree politely', 'Talk about the future with the futur simple', 'Make polite requests and say what you would do', 'Use the subjunctive after il faut que and je veux que'],
    world: 'French conversation runs on opinion: people expect you to have one and to defend it. This class gives you the tenses and the mood to do it politely.',
    outline: ['Je pense que…: opinions, agreeing and disagreeing', 'The futur simple: plans and predictions', 'Je voudrais, j’aimerais: the conditional and si', 'Il faut que…: the subjunctive for needs and wishes'],
  },
  {
    id: 'fren301', code: 'FREN 301', title: 'Reading Real Things', level: 'advanced', room: 'kouyate', needs: ['fren202'],
    blurb: 'Read what French speakers really read: signs and menus, news headlines and a short article, text messages and a formal letter, and a page of a real story — with the passé simple, the past tense that lives only in books.',
    learn: ['Read signs, notices and a full menu', 'Get the main points of a news article', 'Read text messages, ads and a formal letter, and answer them', 'Recognize the passé simple and read a page of a story'],
    world: 'Reading real French opens one of the world’s great literatures and the daily press of five continents — and the passé simple stops being a wall.',
    outline: ['Signs, notices and menus: défense de…', 'The news: headlines, cognates and faux amis', 'Texts, ads and a formal letter', 'A page of a story: meeting the passé simple'],
  },
  {
    id: 'fren302', code: 'FREN 302', title: 'Conversation & Culture', level: 'advanced', room: 'kouyate', needs: ['fren301'],
    blurb: 'Sound like yourself in French: tu and vous and how to switch, the dropped ne and the filler words of real talk, everyday idioms, French beyond France, and one long real conversation.',
    learn: ['Choose tu or vous and switch gracefully', 'Follow spoken French: the dropped ne, on for nous, bah and du coup', 'Use common idioms and understand a little slang', 'Hold a ten-minute conversation and recover when you get stuck'],
    world: 'Textbook French and street French are two different things. This class closes the gap, so that work, study or a dinner in French feels natural.',
    outline: ['On se tutoie? Moving from vous to tu', 'Spoken French: no ne, on for nous, bah and du coup', 'Idioms, and French beyond France', 'A real conversation: a dinner where everyone argues'],
  },

  // ---- Italian ----
  {
    id: 'ital101', code: 'ITAL 101', title: 'First Words', level: 'basic', room: 'tagliaferri', needs: [],
    blurb: 'Your first Italian class. Spelling that tells you exactly how to say a word — c and g, gli and gn, double letters — greetings from ciao to buonasera, introducing yourself with essere and mi chiamo, and the numbers to 100.',
    learn: ['Pronounce any Italian word from its spelling, double letters included', 'Greet people and say goodbye, choosing ciao or buongiorno', 'Introduce yourself and ask someone’s name and where they are from', 'Count to 100 and give your age and phone number'],
    world: 'Italian is the language of food, music, art and design, and Italians light up when a visitor tries it. Say it as it is spelled and you will be understood.',
    outline: ['C, g, gli, gn and double letters: say what you see', 'Ciao, buongiorno, arrivederci: tu or Lei?', 'Mi chiamo…: introducing yourself with essere', 'I numeri 0–100: ages, phones and prices'],
  },
  {
    id: 'ital102', code: 'ITAL 102', title: 'Everyday Life', level: 'basic', room: 'tagliaferri', needs: ['ital101'],
    blurb: 'Talk about your own life: your family with avere, coffee and food ordered the Italian way, the time and the days of the week, and the present tense of -are, -ere and -ire verbs for your daily routine.',
    learn: ['Describe your family with avere and il mio, la mia', 'Order at a bar or a trattoria with vorrei and the right article', 'Tell the time and say when things happen', 'Use regular -are, -ere and -ire verbs in the present'],
    world: 'Coffee, family and the daily round are where Italian life happens. With this class you can stand at any bar in Italy and belong there for five minutes.',
    outline: ['La mia famiglia: avere, il and la, mio and mia', 'Al bar: vorrei un caffè, and how Italians eat', 'Che ore sono? Time, days and the week', 'La mia giornata: -are, -ere and -ire in the present'],
  },
  {
    id: 'ital103', code: 'ITAL 103', title: 'Getting Things Done', level: 'basic', room: 'tagliaferri', needs: ['ital102'],
    blurb: 'Italian for errands: shopping at the market and paying, asking the way and following directions, making plans — Italian uses the plain present for the near future — and volere, potere and dovere.',
    learn: ['Ask prices and quantities, and pay', 'Ask for directions and follow them', 'Make plans and invitations, using the present for the future', 'Say what you want, can and must do with volere, potere, dovere'],
    world: 'Markets, streets and plans: the Italian for a day of errands in Rome or Bologna, done on your own and with a little style.',
    outline: ['Al mercato: quanto costa? and big numbers', 'Dov’è…? Places, prepositions and directions', 'Domani vado…: plans, dates and invitations', 'Volere, potere, dovere: want, can, must'],
  },
  {
    id: 'ital104', code: 'ITAL 104', title: 'Getting Around', level: 'basic', room: 'tagliaferri', needs: ['ital103'],
    blurb: 'Travel and the unexpected: train tickets, stamping them, and a hotel room, saying what hurts at the pharmacy, describing people and places with adjectives that agree, and the weather.',
    learn: ['Buy and stamp a train ticket, book a room and ask about times', 'Say what hurts with mi fa male and ask for help at a pharmacy', 'Describe people and places, making adjectives agree', 'Talk about the weather and compare things with più… di'],
    world: 'Trains, hotels and pharmacies are where a trip goes right or wrong. This class gets you through all three, and lets you describe what you saw on the way.',
    outline: ['Alla stazione: tickets, stamping them, and a hotel', 'Mi fa male…: the body, the pharmacy, the doctor', 'Com’è? Adjectives that agree: alto, alta, alti, alte', 'Che tempo fa? Weather, seasons and comparing'],
  },
  {
    id: 'ital201', code: 'ITAL 201', title: 'Telling Stories (the past)', level: 'intermediate', room: 'quattrocchi', needs: ['ital104'],
    blurb: 'The past tenses Italian uses to tell any story: the passato prossimo with avere, the verbs that take essere, the imperfetto for how things used to be, and the two woven together.',
    learn: ['Say what you did with the passato prossimo', 'Know which verbs take essere, and make them agree', 'Describe how things used to be with the imperfetto', 'Tell a story that mixes both tenses correctly'],
    world: 'Italians tell stories at the table for hours. With the passato prossimo and the imperfetto, you can finally tell yours.',
    outline: ['Ieri ho…: the passato prossimo with avere', 'Sono andato: the verbs that take essere', 'Da bambino…: the imperfetto', 'Passato prossimo or imperfetto? A whole story'],
  },
  {
    id: 'ital202', code: 'ITAL 202', title: 'Opinions, Plans & Feelings', level: 'intermediate', room: 'quattrocchi', needs: ['ital201'],
    blurb: 'Say what you think and what you hope: opinions with secondo me, the future and the conditional, and the present subjunctive that follows penso che, spero che and voglio che.',
    learn: ['Give an opinion, agree and disagree politely', 'Talk about the future, and guess with it, in the futuro', 'Make polite requests and say what you would do', 'Use the subjunctive after penso che and spero che'],
    world: 'Italians love a good argument about food, soccer and politics. The subjunctive follows every “I think” — and it is how careful Italian sounds.',
    outline: ['Secondo me…: opinions, agreeing and disagreeing', 'The futuro: plans, predictions and guesses', 'Vorrei, potrei: the conditional and being polite', 'Penso che sia…: the subjunctive after che'],
  },
  {
    id: 'ital301', code: 'ITAL 301', title: 'Reading Real Things', level: 'advanced', room: 'quattrocchi', needs: ['ital202'],
    blurb: 'Read what Italians really read: signs and menus, news headlines and a short article, text messages and a formal email, and a page of a real story — with the passato remoto, the past tense of novels and fairy tales.',
    learn: ['Read signs, notices and a full menu, course by course', 'Get the main points of a news article', 'Read text messages, ads and a formal email, and answer them', 'Recognize the passato remoto and read a page of a story'],
    world: 'Reading opens Italy’s newspapers, recipes, museum labels and novels — and the passato remoto, the tense every fairy tale and history book is written in.',
    outline: ['Signs, notices and a menu, antipasto to dolce', 'The news: headlines, cognates and falsi amici', 'Texts, ads and a formal email', 'A page of a story: meeting the passato remoto'],
  },
  {
    id: 'ital302', code: 'ITAL 302', title: 'Conversation & Culture', level: 'advanced', room: 'quattrocchi', needs: ['ital301'],
    blurb: 'Sound like yourself in Italian: tu and Lei and how to switch, the filler words and idioms of real talk, what the gestures mean, how Italy changes from north to south, and one long real conversation.',
    learn: ['Choose tu or Lei and switch gracefully', 'Use fillers and idioms like allora, cioè, boh and in bocca al lupo', 'Read common gestures and regional differences', 'Hold a ten-minute conversation and recover when you get stuck'],
    world: 'The right tu or Lei, a well-placed allora and a hand gesture do more for you in Italy than perfect grammar. This is the Italian people actually speak.',
    outline: ['Diamoci del tu: moving from Lei to tu', 'Allora, cioè, boh: fillers and idioms', 'Gestures, regions and dialects: Italy north to south', 'A real conversation: a long dinner at the trattoria'],
  },

  // ---- Portuguese (as Brazil speaks it) ----
  {
    id: 'port101', code: 'PORT 101', title: 'First Words', level: 'basic', room: 'vasconcelos', needs: [],
    blurb: 'Your first Portuguese class, in the Portuguese of Brazil. Nasal vowels, the soft d and t, and what a final o and e really sound like; greetings; introducing yourself with ser; and the numbers to 100.',
    learn: ['Pronounce Brazilian Portuguese from its spelling, nasal vowels included', 'Greet people with oi, bom dia and tudo bem?', 'Introduce yourself and ask someone’s name and where they are from', 'Count to 100 and give your age and phone number'],
    world: 'Brazil is the largest country in Latin America, and few visitors learn its language. Even a simple oi, tudo bem? in a good accent earns you a friend.',
    outline: ['Nasal vowels, soft d and t: the sounds of Brazil', 'Oi, tudo bem? Greetings for every hour', 'Meu nome é…: introducing yourself with ser', 'Os números 0–100: ages, phones and prices'],
  },
  {
    id: 'port102', code: 'PORT 102', title: 'Everyday Life', level: 'basic', room: 'vasconcelos', needs: ['port101'],
    blurb: 'Talk about your own life: your family with ter, food and ordering at a juice bar, the time and the days of the week — Portuguese numbers them, segunda to sexta — and the present tense for your daily routine.',
    learn: ['Describe your family with ter and meu, minha', 'Order food and drink with eu queria and por favor', 'Tell the time and name the days, segunda-feira to domingo', 'Use regular -ar, -er and -ir verbs in the present'],
    world: 'Family, food and the hours of the day are what Brazilians talk about first. With this class you can order lunch, meet the family and show up on the right day.',
    outline: ['Minha família: ter, o and a, meu and minha', 'Na lanchonete: eu queria um suco, por favor', 'Que horas são? Time, and segunda to domingo', 'Meu dia: the present tense of -ar, -er and -ir verbs'],
  },
  {
    id: 'port103', code: 'PORT 103', title: 'Getting Things Done', level: 'basic', room: 'vasconcelos', needs: ['port102'],
    blurb: 'Brazilian Portuguese for errands: shopping at the street market and paying in reais, asking the way, the contractions no, na, do and da, making plans with ir and a verb, and querer, poder and ter que.',
    learn: ['Ask prices and quantities, and pay in reais', 'Ask for directions with onde fica and follow them', 'Make plans and invitations with vou + a verb', 'Say what you want, can and have to do'],
    world: 'Street markets, directions and plans: the Portuguese for running your own day in São Paulo or Salvador without a guide.',
    outline: ['Na feira: quanto custa? and big numbers', 'Onde fica…? No, na, do, da, and directions', 'Vou viajar: plans, dates and invitations', 'Querer, poder, ter que: want, can, must'],
  },
  {
    id: 'port104', code: 'PORT 104', title: 'Getting Around', level: 'basic', room: 'vasconcelos', needs: ['port103'],
    blurb: 'Travel and the unexpected: bus and plane tickets and a hotel room, saying what hurts at the pharmacy, describing people and places — the real difference between ser and estar — and the weather.',
    learn: ['Buy a ticket, book a room and ask about times', 'Say what hurts with estou com dor de and ask for help at a pharmacy', 'Describe people and places, choosing ser or estar', 'Talk about the weather and compare things with mais… do que'],
    world: 'Brazil is the size of a continent, and people cross it by bus and by plane. This class gets you a ticket, a room, and help when you feel sick.',
    outline: ['Na rodoviária: bus tickets, flights and a hotel', 'Estou com dor…: the body, the pharmacy, the doctor', 'Ser ou estar? Describing people and places', 'Weather, seasons and comparing: mais… do que'],
  },
  {
    id: 'port201', code: 'PORT 201', title: 'Telling Stories (the past)', level: 'intermediate', room: 'mascarenhas', needs: ['port104'],
    blurb: 'The past tenses Portuguese uses to tell any story: the pretérito perfeito for what happened, its common irregulars, the imperfeito for how things used to be, and the two woven together.',
    learn: ['Say what you did yesterday with the pretérito perfeito', 'Use the irregular pasts: fui, fiz, tive, disse', 'Describe how things used to be with the imperfeito', 'Tell a story that mixes both tenses correctly'],
    world: 'Brazilians are storytellers. With the two past tenses you can tell what happened on your trip, how you grew up, and why you came.',
    outline: ['Ontem eu…: the pretérito perfeito', 'Fui, fiz, tive: the irregular pasts', 'Quando eu era criança: the imperfeito', 'Perfeito or imperfeito? Telling a whole story'],
  },
  {
    id: 'port202', code: 'PORT 202', title: 'Opinions, Plans & Feelings', level: 'intermediate', room: 'mascarenhas', needs: ['port201'],
    blurb: 'Say what you think and what you hope: opinions with eu acho que, the future and the conditional, and the subjunctive — including the future subjunctive, which Portuguese still uses every day after se and quando.',
    learn: ['Give an opinion with acho que, agree and disagree politely', 'Talk about the future as people speak it (vou) and write it (-rei)', 'Make polite requests and say what you would do', 'Use the subjunctive after espero que and tomara que, and after se and quando'],
    world: 'Portuguese uses the subjunctive every day — after se and quando, in every plan and every hope. With it you sound like a person, not a phrase book.',
    outline: ['Eu acho que…: opinions, agreeing and disagreeing', 'Vou, farei, gostaria: the future and the conditional', 'Tomara que…: the subjunctive for hopes and doubts', 'Se você quiser: the future subjunctive'],
  },
  {
    id: 'port301', code: 'PORT 301', title: 'Reading Real Things', level: 'advanced', room: 'mascarenhas', needs: ['port202'],
    blurb: 'Read what Brazilians really read: signs and menus, news headlines and a short article, text messages full of abbreviations, and a crônica — the short, witty newspaper essay that Brazil made its own.',
    learn: ['Read signs, notices and a full menu', 'Get the main points of a news article', 'Read text messages and ads, abbreviations like vc and tb included', 'Read a crônica, guessing new words from context'],
    world: 'Reading opens Brazil’s newspapers, song lyrics and crônicas, and the press of Portugal, Angola and Mozambique. Each one teaches you while you enjoy it.',
    outline: ['Signs, notices and a lunch menu', 'The news: headlines, cognates and falsos amigos', 'Texts, ads and a formal email: vc, tb, att.', 'A crônica: a real page without a dictionary'],
  },
  {
    id: 'port302', code: 'PORT 302', title: 'Conversation & Culture', level: 'advanced', room: 'mascarenhas', needs: ['port301'],
    blurb: 'Sound like yourself in Portuguese: você, tu and o senhor and when each is right, the fillers, diminutives and idioms of real talk, how Brazil’s Portuguese differs from Portugal’s, and one long real conversation.',
    learn: ['Choose você, tu or o senhor for the person in front of you', 'Use fillers and diminutives like né, então and um minutinho', 'Understand the main differences between Brazil and Portugal', 'Hold a ten-minute conversation and recover when you get stuck'],
    world: 'Brazilian warmth lives in small things: a né, an -inho, the right você or senhor. Get those right and work, travel and friendship in Portuguese open up.',
    outline: ['Você, tu, o senhor: choosing the right you', 'Né, então, -inho: fillers, diminutives and idioms', 'Brazil and Portugal: one language, two musics', 'A real conversation: a bate-papo with no hurry'],
  },

  // ---- German ----
  {
    id: 'germ101', code: 'GERM 101', title: 'First Words', level: 'basic', room: 'tiedemann', needs: [],
    blurb: 'Your first German class. The sounds of ä, ö, ü, ch and ß and spelling you can trust, greetings with du and Sie, introducing yourself with sein and ich heiße, and the numbers to 100 — where 21 is one-and-twenty.',
    learn: ['Pronounce German from its spelling: umlauts, ch, ei and ie', 'Greet people and say goodbye, choosing du or Sie', 'Introduce yourself and ask someone’s name and where they are from', 'Count to 100 and give your age and phone number'],
    world: 'German is the most spoken native language in the European Union and a language of science, engineering and music. English is its cousin, so you start with hundreds of half-known words.',
    outline: ['Ä, ö, ü, ch and ß: say what you see', 'Hallo, guten Tag, tschüss: du or Sie?', 'Ich heiße…: introducing yourself with sein', 'Die Zahlen 0–100: einundzwanzig, one-and-twenty'],
  },
  {
    id: 'germ102', code: 'GERM 102', title: 'Everyday Life', level: 'basic', room: 'tiedemann', needs: ['germ101'],
    blurb: 'Talk about your own life: your family, the three genders and the verb haben, ordering food with your first accusative, the time and the days of the week, and present-tense sentences with the verb in second place.',
    learn: ['Describe your family with haben and mein, meine', 'Use der, die and das, and order with ich möchte and the accusative', 'Tell the time, halb drei included, and name the days', 'Build present-tense sentences with the verb in second place'],
    world: 'Family, food and the time of day are the first German anyone needs. Learn der, die or das with each noun from the start and everything later gets easier.',
    outline: ['Meine Familie: haben, and der, die, das', 'Beim Bäcker: ich möchte… and the accusative', 'Wie spät ist es? Halb drei, days and the week', 'Mein Tag: verb second, and aufstehen'],
  },
  {
    id: 'germ103', code: 'GERM 103', title: 'Getting Things Done', level: 'basic', room: 'tiedemann', needs: ['germ102'],
    blurb: 'German for errands: shopping and paying, asking the way with the dative case, making plans — German uses the present with a time word — and the modal verbs that send the second verb to the end.',
    learn: ['Ask prices and quantities, and pay', 'Ask for directions and say where things are with the dative', 'Make plans and invitations with the present and a time word', 'Use können, müssen, wollen and möchten, the second verb at the end'],
    world: 'Shops, streets and appointments: the German for running a day of errands in Berlin, Vienna or Zurich — where people will gladly let you try.',
    outline: ['Einkaufen: was kostet das? and big numbers', 'Wo ist…? Directions and the dative case', 'Am Samstag gehe ich…: plans, dates, invitations', 'Können, müssen, wollen: the modal verbs'],
  },
  {
    id: 'germ104', code: 'GERM 104', title: 'Getting Around', level: 'basic', room: 'tiedemann', needs: ['germ103'],
    blurb: 'Travel and the unexpected: train tickets, platforms and a hotel room, saying what hurts at the pharmacy, describing and comparing people, places and the weather, and wohin or wo — the choice between accusative and dative.',
    learn: ['Buy a ticket, find the platform, book a room and ask about times', 'Say what hurts and ask for help at a pharmacy', 'Describe and compare people, places and the weather: groß, größer als', 'Say where you are going and where you are: in die Stadt, in der Stadt'],
    world: 'Germany, Austria and Switzerland run on trains. This class gets you a ticket, the right platform, a room, and help at the pharmacy.',
    outline: ['Am Bahnhof: tickets, platforms and a hotel room', 'Mein Kopf tut weh: the body, the pharmacy, the doctor', 'Groß, größer: describing, comparing and the weather', 'Wohin? Wo? In die Stadt, in der Stadt'],
  },
  {
    id: 'germ201', code: 'GERM 201', title: 'Telling Stories (the past)', level: 'intermediate', room: 'aydemir', needs: ['germ104'],
    blurb: 'The past tenses German uses to tell any story: the Perfekt with haben for conversation, the verbs that take sein, war and hatte, and the Präteritum — the written past of news and fairy tales.',
    learn: ['Say what you did with the Perfekt, the participle at the end', 'Know which verbs take sein, and the common irregular participles', 'Use war, hatte and the modal verbs in the simple past', 'Read and tell a story in the Präteritum'],
    world: 'Spoken German tells the past with the Perfekt; books and news use the Präteritum. With both you can tell your own story and read everyone else’s.',
    outline: ['Gestern habe ich…: the Perfekt with haben', 'Ich bin gefahren: the verbs that take sein', 'War, hatte, konnte: the simple past you speak', 'Es war einmal…: the Präteritum and a whole story'],
  },
  {
    id: 'germ202', code: 'GERM 202', title: 'Opinions, Plans & Feelings', level: 'intermediate', room: 'aydemir', needs: ['germ201'],
    blurb: 'Say what you think and what you hope: opinions with dass and weil, which send the verb to the end, the future with werden, and würde, hätte and wäre for wishes, polite requests and if.',
    learn: ['Give an opinion and a reason with dass and weil', 'Talk about the future with werden, and what you look forward to', 'Make polite requests with könnten Sie and ich hätte gern', 'Say what you would do with würde, wäre and wenn'],
    world: 'Germans say what they think and give their reasons. With weil, dass and the polite forms hätte and könnte, you can disagree clearly and still be courteous.',
    outline: ['Ich finde, dass…: opinions, weil and the verb last', 'Werden, and ich freue mich auf…: the future', 'Ich hätte gern, könnten Sie…: polite German', 'Wenn ich Zeit hätte…: wishes, feelings and if'],
  },
  {
    id: 'germ301', code: 'GERM 301', title: 'Reading Real Things', level: 'advanced', room: 'aydemir', needs: ['germ202'],
    blurb: 'Read what German speakers really read: signs and notices, news headlines and a short article with its passives and long compound nouns, messages and a formal email, and a Grimm fairy tale in the original.',
    learn: ['Read signs, notices and a menu, and take long compound nouns apart', 'Get the main points of a news article, passives included', 'Read messages, ads and a formal email, and answer them', 'Read a short fairy tale in the Präteritum'],
    world: 'Reading opens German news, manuals, contracts and literature — and the long words stop being frightening once you know where to cut them.',
    outline: ['Signs, notices and menus: taking long words apart', 'The news: headlines, the passive, the verb at the end', 'Messages, ads and a formal email: Sehr geehrte…', 'A Grimm fairy tale in the original'],
  },
  {
    id: 'germ302', code: 'GERM 302', title: 'Conversation & Culture', level: 'advanced', room: 'aydemir', needs: ['germ301'],
    blurb: 'Sound like yourself in German: du and Sie and how the switch is offered, the little words doch, mal, ja and halt that make speech natural, idioms, how German differs in Germany, Austria and Switzerland, and one long real conversation.',
    learn: ['Choose du or Sie, and offer or accept the du', 'Use the particles doch, mal, ja and halt, and common idioms', 'Understand how German differs in Germany, Austria and Switzerland', 'Hold a ten-minute conversation and recover when you get stuck'],
    world: 'The right du or Sie and a well-placed doch make you sound at home in German. This is the class for work, study and friendship in three countries.',
    outline: ['Wollen wir uns duzen? Offering and accepting the du', 'Doch, mal, ja, halt: the little words, and idioms', 'Germany, Austria, Switzerland: three homes of German', 'A real conversation: an evening at the Stammtisch'],
  },
];

// A degree is the language's eight classes, in order; its minor is the first
// five — everything up to telling a story in the past, which is where a
// learner becomes a speaker. Every language likes words and people; the third
// mark leans toward where the language most often leads (Spanish to care
// work, French to the arts, Italian to design, Portuguese to music and the
// stage, German to science), so that a counselor's questions can tell one
// language from another.
export const MAJORS = [
  { id: 'spanish', name: 'Spanish', hallId: 'spanish', open: true,
    about: 'Read and speak Spanish, from a first hola to a real conversation: the language of twenty countries and of more than 40 million people in the U.S.',
    likes: ['words', 'people', 'care'],
    degree: ['span101', 'span102', 'span103', 'span104', 'span201', 'span202', 'span301', 'span302'],
    minor: ['span101', 'span102', 'span103', 'span104', 'span201'],
    careers: ['Spanish teacher', 'Medical interpreter', 'Court interpreter', 'Translator', 'Bilingual case manager'] },
  { id: 'french', name: 'French', hallId: 'french', open: true,
    about: 'Read and speak French, from a first bonjour to a real conversation: a language of five continents, of diplomacy, film, food and fashion.',
    likes: ['words', 'people', 'create'],
    degree: ['fren101', 'fren102', 'fren103', 'fren104', 'fren201', 'fren202', 'fren301', 'fren302'],
    minor: ['fren101', 'fren102', 'fren103', 'fren104', 'fren201'],
    careers: ['French teacher', 'Translator', 'Conference interpreter', 'Foreign Service officer', 'International program coordinator'] },
  { id: 'italian', name: 'Italian', hallId: 'italian', open: true,
    about: 'Read and speak Italian, from a first ciao to a real conversation: the language of music, art, design and the long, talkative dinner.',
    likes: ['words', 'people', 'design'],
    degree: ['ital101', 'ital102', 'ital103', 'ital104', 'ital201', 'ital202', 'ital301', 'ital302'],
    minor: ['ital101', 'ital102', 'ital103', 'ital104', 'ital201'],
    careers: ['Italian teacher', 'Translator', 'Tour director', 'Study abroad advisor', 'Import-export coordinator'] },
  { id: 'portuguese', name: 'Portuguese', hallId: 'portuguese', open: true,
    about: 'Read and speak Portuguese as Brazil speaks it, from a first oi to a real conversation: the language of nine countries and 260 million people.',
    likes: ['words', 'people', 'perform'],
    degree: ['port101', 'port102', 'port103', 'port104', 'port201', 'port202', 'port301', 'port302'],
    minor: ['port101', 'port102', 'port103', 'port104', 'port201'],
    careers: ['Translator', 'Interpreter', 'International trade specialist', 'Localization specialist', 'Portuguese teacher'] },
  { id: 'german', name: 'German', hallId: 'german', open: true,
    about: 'Read and speak German, from a first hallo to a real conversation: the most spoken native language in the European Union, and a language of science.',
    likes: ['words', 'people', 'why'],
    degree: ['germ101', 'germ102', 'germ103', 'germ104', 'germ201', 'germ202', 'germ301', 'germ302'],
    minor: ['germ101', 'germ102', 'germ103', 'germ104', 'germ201'],
    careers: ['German teacher', 'Technical translator', 'Localization project manager', 'International sales representative', 'Interpreter'] },
];

// Two roads that begin on this peak: the profession a language leads to, and
// the honest road to speaking one at all. U.S. practice; the five exams
// `fluent` names are these five languages' own (the other six languages'
// exams are languages-b.js's to tell).
export const PATHS = [
  { id: 'interpreter', title: 'How to become a certified translator or interpreter', steps: [
    'Know the two jobs: translators work in writing, interpreters out loud. The U.S. has no general license for either, but certification opens the best work.',
    'Get truly strong in both languages: about CEFR C1, or ACTFL Advanced High to Superior, in your second language — and polish your English just as hard.',
    'Earn a bachelor’s degree in the language or in a field you want to work in, such as law, health or engineering, and spend real time living in the language.',
    'Train for the craft itself: a certificate or master’s program in translation or interpreting. Medical interpreters need at least 40 hours of training.',
    'Translators: pass the American Translators Association (ATA) exam — three hours, one language pair, one direction. Fewer than one in five pass.',
    'Medical interpreters: earn the CHI from CCHI or the CMI from the National Board (NBCMI) — a written exam, then an oral one in languages such as Spanish.',
    'Court interpreters: pass your state’s written and oral exams. Most states use the National Center for State Courts’ tests, but rules differ: check your state.',
    'For Spanish in federal court, pass the two-part Federal Court Interpreter Certification Examination. Most credentials are then kept up by continuing education.',
  ] },
  { id: 'fluent', title: 'How to become fluent in a language', steps: [
    'Aim at a real level. Europe’s CEFR scale runs A1 to C2; the U.S. ACTFL scale, Novice to Distinguished. At B2, talk with native speakers stops being a strain.',
    'Count the hours. The U.S. Foreign Service Institute plans 24 to 30 weeks of full-time class for Spanish, French, Italian or Portuguese, and about 36 for German.',
    'Study a little every day, not a lot once a week. Thirty minutes daily, with flashcards on a spaced-repetition schedule, beats a long weekend cram.',
    'Read and listen far more than feels necessary — shows, podcasts, easy books, the news — at a level where you follow most of it. Understanding comes first.',
    'Speak from the first week, with a tutor, an exchange partner or a language table. The mistakes someone corrects in real talk are the ones you stop making.',
    'Immerse when you can: study abroad, a homestay, work or volunteering in the language. At home, switch your phone, your shows and your music over to it.',
    'Prove it with an official exam: DELE (Spanish), DELF and DALF (French), CILS (Italian), Celpe-Bras (Brazilian Portuguese), Goethe-Zertifikat (German).',
    'In the U.S., the ACTFL OPI interview rates your speaking for employers and teaching licenses. Then keep the language in your week for life: unused, it fades.',
  ] },
];
