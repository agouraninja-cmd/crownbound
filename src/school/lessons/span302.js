// SPAN 302 — Conversation & Culture. Professor Octavio Belmonte, the Tertulia
// Room, the Spanish House (Manytongues, the Language Campus). The room speaks
// es-ES. Choosing tú, usted or vos (and vosotros / ustedes) and switching
// gracefully; the fillers and idioms of real talk (pues, o sea, vale, a ver, es
// que, meter la pata, proverbs); how Spanish changes from Spain to Latin America
// (sounds, the present perfect, words, "cool", coger); and a whole conversation
// at the tertulia: open, ask, react, repair, close. The stations: the
// demonstration table (0), the newsstand with Don Anselmo (1), the tertulia table
// with Rosalía (2).
//
// Pronunciation lines ("say") are plain letters an English speaker can read: the
// stressed syllable in capitals, ah eh ee oh oo for the five vowels, rr for a
// rolled r, h for Spanish j, y for ll, and the s sound for c (before e, i) and
// z, as in Latin America and the U.S. (lesson 3 says where Spain differs). Facts
// about regions are kept to what is widely true and said "much of" or "in parts
// of" where the map is mixed. The same-room neighbours: SPAN 301 read formal
// writing (le escribo, usted), SPAN 202 gave opinions, politeness and the
// subjunctive. The shape of all of it is in ./index.js.

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'span302-1',
    title: 'Tú, usted, vos: choosing the right you',
    minutes: 14,
    goals: [
      'Choose tú or usted for the person in front of you, and change forms to match',
      'Recognize and use the main vos forms: sos, tenés, querés',
      'Ask politely to switch from usted to tú, and use ustedes or vosotros for a group',
    ],
    steps: [
      {
        say: 'Welcome to SPAN 302. Grammar gets you understood. This class gets you trusted. We begin with “you.” English has one. Spanish has several.',
        board: {
          title: 'SPAN 302 · Lesson 1: Tú, usted, vos',
          lines: [
            'tú: friends, family, kids · usted: respect, distance',
            'vos: instead of tú in Argentina and elsewhere',
            'Groups: ustedes everywhere · vosotros in Spain',
            'Switching gracefully: ¿Nos tuteamos?',
          ],
        },
      },
      {
        say: 'Tú and usted take different verb forms. Usted uses the verb of él and ella. That is why it feels distant: you speak to a person as “he” or “she.”',
        board: {
          title: 'Tú y usted',
          lines: [
            'tú hablas · usted habla (the él / ella form)',
            '¿Cómo estás? (tú) · ¿Cómo está usted? (usted)',
            'tu casa (tú) · su casa (usted)',
            'te ayudo (tú) · le ayudo (usted)',
            'contigo (tú) · con usted',
          ],
        },
      },
      { say: 'Usted is a shortened vuestra merced, “your grace.” Once people addressed a lord that way. Today it simply shows respect.' },
      { phrase: { text: '¿Cómo está usted?', say: 'KOH-moh ehs-TAH oos-TEHD', means: 'How are you? (formal)' } },
      { speak: { text: '¿Cómo está usted?', say: 'KOH-moh ehs-TAH oos-TEHD', means: 'How are you? (formal)' } },
      {
        say: 'When to use which? Use tú with friends, family, children and people your age. Use usted with older strangers, doctors, officials and clients.',
        board: {
          title: 'Cuándo usar cada uno',
          lines: [
            'tú: friends, family, kids, classmates',
            'usted: older strangers, doctors, officials, clients',
            'Titles: señor, señora, don Anselmo, doña Elena',
            'Many workplaces in Spain use tú: listen first',
            'In parts of Colombia, usted is used even with family',
          ],
        },
      },
      { say: 'When you are not sure, listen. Hear how people address you and mirror it. If they say tú, say tú back. With an older stranger, begin with usted.' },
      { phrase: { text: 'Mucho gusto, señora.', say: 'MOO-choh GOOS-toh seh-NYOH-rah', means: 'Pleased to meet you, ma’am.' } },
      {
        check: {
          ask: 'You meet your friend’s grandmother for the first time. Which greeting fits?',
          replies: ['¿Qué pasa, tía?', 'Mucho gusto, señora. ¿Cómo está usted?', '¿Cómo estás, abuela?'],
          right: 1,
          why: 'A friend’s grandmother is an older person you do not know yet: usted and señora. The first is casual slang and the third is tú with someone else’s grandmother.',
        },
      },
      {
        say: 'People do switch, and there is a polite way. The older or more senior person usually offers: “Puedes tutearme.” You may also ask.',
        board: {
          title: 'Cambiar a tú',
          lines: [
            '¿Nos tuteamos? = Shall we use tú?',
            'Puedes tutearme. = You can use tú with me.',
            'Háblame de tú. = Speak to me as tú.',
            'tutear = to use tú · tratar de usted = to use usted',
          ],
        },
      },
      { phrase: { text: '¿Nos tuteamos?', say: 'nohs too-teh-AH-mohs', means: 'Shall we use tú with each other?' } },
      { speak: { text: 'Puedes tutearme.', say: 'PWEH-dehs too-teh-AHR-meh', means: 'You can use tú with me.' } },
      { say: 'Once you switch, switch everything: tú, tu, te, contigo. Mixing usted and tú in one sentence is the most common slip, and people notice it.' },
      { say: 'For a group: in Latin America you say ustedes to everyone. In Spain you say vosotros to friends, with its own verb: coméis. Ustedes is formal there.' },
      {
        say: 'Now vos. In Argentina, Uruguay, Paraguay and much of Central America, people say vos instead of tú. You hear it in music, films and on the street.',
        board: {
          title: 'Vos',
          lines: [
            'tú tienes → vos tenés · tú quieres → vos querés',
            'tú eres → vos sos · tú vives → vos vivís',
            'tú hablas → vos hablás',
            'contigo → con vos',
            'Same as tú: te, tu and the order of the sentence',
          ],
        },
      },
      { say: 'You will also hear vos forms in parts of Colombia and Chile, with other endings. As a learner, just recognize it: sos is eres.' },
      { speak: { text: 'Mucho gusto, don Anselmo.', say: 'MOO-choh GOOS-toh dohn ahn-SEHL-moh', means: 'Pleased to meet you, Don Anselmo.' } },
      { say: 'Notice the title. Don and doña go before a first name, not a surname: don Anselmo, doña Elena. It is warm and respectful at once.' },
      { phrase: { text: '¿De dónde sos?', say: 'deh DOHN-deh sohs', means: 'Where are you from? (vos)' } },
      {
        check: {
          ask: 'In Buenos Aires a friend asks: “¿Vos querés un café?” Which tú question means the same?',
          replies: ['¿Tú quieres un café?', '¿Tú querías un café?', '¿Tú querrás un café?'],
          right: 0,
          why: 'Querés is the vos form of quieres: you want. Querías is the imperfect and querrás is the future. The meaning is the same, only the “you” changes.',
        },
      },
      {
        lab: {
          title: 'Whom do you say what to?',
          at: 2,
          intro: 'Come over to the tertulia table. Rosalía introduces you to people one after another. Pick the right “you” for each.',
          steps: [
            {
              do: 'Greet Don Anselmo',
              ask: 'Don Anselmo is much older and you have just met. How do you ask how he is?',
              replies: ['¿Cómo está usted, don Anselmo?', '¿Cómo estás, Anselmo?', '¿Qué tal, tío?'],
              right: 0,
              why: 'An older person you have just met gets usted, and don with the first name shows respect. The others are tú and slang.',
            },
            {
              do: 'Meet Rosalía’s nephew',
              ask: 'Rosalía’s nine-year-old nephew arrives. How do you ask his name?',
              replies: ['¿Cómo se llama usted?', '¿Cómo te llamas?', '¿Cómo se llaman ustedes?'],
              right: 1,
              why: 'A child gets tú: ¿Cómo te llamas? Usted would sound strangely formal, and ustedes is for more than one person.',
            },
            {
              do: 'Hear a visitor from Buenos Aires',
              ask: 'A visitor asks: “¿De dónde sos?” What does he want to know?',
              replies: ['Where you are going', 'Where you are from', 'What time it is'],
              right: 1,
              why: 'Sos is the vos form of eres. ¿De dónde sos? is ¿De dónde eres? in Argentina and Uruguay.',
            },
            {
              do: 'Accept an offer to switch',
              ask: 'A woman your parents’ age says: “Puedes tutearme.” What do you do next?',
              replies: ['Keep using usted, to be safe', 'Switch to tú and mean it', 'Use vosotros'],
              right: 1,
              why: 'She has invited you to use tú. Staying with usted would feel cold, and vosotros is for a group of friends in Spain.',
            },
            {
              do: 'Spot the slip',
              ask: 'Which sentence mixes usted and tú?',
              replies: ['¿Cómo está usted? ¿Quiere su café?', '¿Cómo está usted? ¿Quieres su café?', '¿Cómo estás? ¿Quieres tu café?'],
              right: 1,
              why: 'In the second, the first half is usted (está, usted) and quieres is tú. The other two stay in one voice from start to finish.',
            },
          ],
          record: 'Write three people in your life. For each one, write tú or usted and one sentence you would say to them.',
          after: 'You just picked the right “you” five times in a row. The trick is not the rule. It is paying attention to who is in front of you.',
        },
      },
      { translate: { ask: 'Write in Spanish: How are you? (formal, to one person)', accept: ['¿Cómo está usted?', 'cómo está usted', '¿cómo está?', 'cómo está', '¿cómo está usted hoy?'], hint: 'cómo + está' } },
      { translate: { ask: 'Write in Spanish: Shall we use tú with each other?', accept: ['¿Nos tuteamos?', 'nos tuteamos', '¿podemos tutearnos?', 'podemos tutearnos', '¿nos tratamos de tú?', 'nos podemos tutear', '¿nos podemos tutear?', 'tuteémonos'], hint: 'one word: tutear, plural nos' } },
      { translate: { ask: 'Write in Spanish: Where are you from? (vos form)', accept: ['¿De dónde sos?', 'de dónde sos', '¿vos de dónde sos?', 'vos de dónde sos', 'de dónde sos vos', '¿de dónde sos vos?'], hint: 'de dónde + the vos form of ser' } },
      {
        listen: {
          text: '¿Quiere usted un café?',
          ask: 'How is the speaker addressing you?',
          replies: ['Formally, with usted', 'As a friend, with tú', 'As a group, with ustedes'],
          right: 0,
          why: 'Quiere with usted is the él / ella form: formal. Tú would be ¿Quieres un café? and a group would be ¿Quieren ustedes…?',
        },
      },
      {
        note: {
          prompt: 'Write how you would greet a new neighbor, a classmate and a doctor in Spanish. Choose tú or usted for each.',
          example: 'Vecino mayor: Buenos días, ¿cómo está usted? Compañero: ¿Qué tal, cómo estás?',
        },
      },
      { pause: '¿Preguntas? Any questions about tú, usted or vos? Ask me. Hold V to talk, or type it.' },
      { say: 'My rule after thirty years: when in doubt, begin formal. Nobody was ever offended by too much respect for five minutes.' },
    ],
    recap: [
      'Tú is for friends, family and children. Usted, with the él / ella verb, is for respect: older strangers, doctors, officials, clients.',
      'To switch, ask ¿Nos tuteamos? or accept Puedes tutearme. Then switch everything: tú, tu, te, contigo. Do not mix.',
      'Vos replaces tú in Argentina, Uruguay and much of Central America: vos sos, tenés, querés, con vos.',
      'For groups: ustedes everywhere in Latin America; vosotros, with its coméis forms, for friends in Spain.',
    ],
    words: [
      { term: 'tú', means: 'you (informal)', say: 'too' },
      { term: 'usted', means: 'you (formal)', say: 'oos-TEHD' },
      { term: 'vos', means: 'you (informal, Argentina and elsewhere)', say: 'bohs' },
      { term: 'vosotros', means: 'you all (informal, Spain)', say: 'boh-SOH-trohs' },
      { term: 'ustedes', means: 'you all', say: 'oos-TEH-dehs' },
      { term: 'tutear', means: 'to use tú with someone', say: 'too-teh-AHR' },
      { term: 'señor', means: 'sir, Mr.', say: 'seh-NYOHR' },
      { term: 'señora', means: 'ma’am, Mrs.', say: 'seh-NYOH-rah' },
      { term: 'don', means: 'a title of respect before a man’s first name', say: 'dohn' },
      { term: 'mucho gusto', means: 'pleased to meet you', say: 'MOO-choh GOOS-toh' },
      { term: '¿cómo está usted?', means: 'how are you? (formal)', say: 'KOH-moh ehs-TAH oos-TEHD' },
      { term: '¿nos tuteamos?', means: 'shall we use tú?', say: 'nohs too-teh-AH-mohs' },
    ],
    homework: {
      deed: 'Hear and write tú, usted and vos in three real sources',
      how: 'Watch or listen to ten minutes of Spanish from three places: Spain, Mexico and Argentina or Uruguay. Write down every way you hear “you” (tú, usted, vos, vosotros, ustedes) and who is talking to whom. Then pick two people from your life and write how you would greet each.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'span302-2',
    title: 'Pues, o sea, vale: fillers and idioms',
    minutes: 14,
    goals: [
      'Use fillers like pues, bueno, a ver, o sea and es que to sound natural',
      'Understand the meaning of vale, oye, mira and other small words',
      'Read and use common idioms and a proverb without translating word for word',
    ],
    steps: [
      {
        say: 'Listen to any real conversation and you hear small words between the big ones. They buy time, soften and connect. Learn them and your Spanish lives.',
        board: {
          title: 'SPAN 302 · Lesson 2: Pues, o sea, vale',
          lines: [
            'Fillers: the little words that make talk sound like talk',
            'pues · bueno · a ver · o sea · es que · vale',
            'Idioms: sayings that are not literal',
            'A proverb to take home',
          ],
        },
      },
      {
        say: 'Here are the ones you will hear a hundred times a day. None of them is slang. They are as ordinary as “well” and “you know.”',
        board: {
          title: 'Palabras de relleno',
          lines: [
            'pues = well, so: Pues, no sé.',
            'bueno = well, okay: Bueno, vamos.',
            'a ver = let’s see: A ver, déjame pensar.',
            'o sea = I mean, that is: Me gusta, o sea, un poco.',
            'es que = the thing is: Es que no tengo tiempo.',
          ],
        },
      },
      { say: 'Pues is the busiest. It starts an answer, fills a pause or connects ideas. At the end of a talk, “pues nada” means well, that is all.' },
      { phrase: { text: 'Pues, no sé.', say: 'pwehs noh seh', means: 'Well, I don’t know.' } },
      { speak: { text: 'A ver, déjame pensar.', say: 'ah behr DEH-hah-meh pehn-SAHR', means: 'Let’s see, let me think.' } },
      { say: 'O sea means “I mean.” You say something, then fix or explain it. Use it sparingly: once a minute is natural. Ten times a minute is a nervous habit.' },
      { say: 'Es que is how people explain, or excuse, themselves. “Es que no tengo tiempo.” The thing is, I don’t have time. It softens a no.' },
      { phrase: { text: 'Es que no tengo tiempo.', say: 'ehs keh noh TEHN-goh TYEHM-poh', means: 'The thing is, I don’t have time.' } },
      { say: 'Vale means okay, and it is everywhere in Spain: “Vale, quedamos a las ocho.” Elsewhere you hear dale, listo, órale or okay. Each country has its own.' },
      {
        check: {
          ask: 'A friend in Madrid says: “Quedamos a las ocho, ¿vale?” What is she asking?',
          replies: ['How much it costs', 'Whether you agree: okay?', 'What time it is'],
          right: 1,
          why: 'Here vale is a tag question: okay? She proposes eight o’clock and wants your yes. Outside this use, vale can also be the verb valer: ¿Cuánto vale? is how much does it cost.',
        },
      },
      {
        say: 'A few little attention-getters. Oye and mira mean “hey” and “look.” In Spain you will also hear hombre, even to a woman, and tío for “man” or “dude.”',
        board: {
          title: 'Para llamar la atención',
          lines: [
            'Oye, … = Hey, listen…',
            'Mira, … = Look, …',
            '¿Sabes? · ¿no? · ¿verdad? = you know? right?',
            'Por cierto = by the way',
            'Hombre (Spain) = come on, well…',
          ],
        },
      },
      { say: 'The rule is the same as in English: do not put one in every sentence. A filler at the start of an answer buys you a second to think. That is its job.' },
      {
        say: 'Now idioms. An idiom cannot be translated word for word. Meter la pata has nothing to do with legs: it means to put your foot in it, to blunder.',
        board: {
          title: 'Modismos',
          lines: [
            'meter la pata = to make a blunder',
            'tomar el pelo = to pull someone’s leg',
            'ser pan comido = to be a piece of cake',
            'costar un ojo de la cara = to cost a fortune',
            'dar en el clavo = to hit the nail on the head',
          ],
        },
      },
      {
        check: {
          ask: 'Marta says: “El examen fue pan comido.” How was the exam?',
          replies: ['Delicious', 'Very easy', 'Very long'],
          right: 1,
          why: 'Ser pan comido is an idiom for being very easy, like “a piece of cake.” Nothing to do with bread, or exams that are eaten.',
        },
      },
      { say: 'Use an idiom only when you know its meaning and tone. “Estar hecho polvo,” to be wiped out, is casual. Never translate an English idiom word for word.' },
      { say: 'My favorites are proverbs. “Más vale tarde que nunca.” Better late than never. And for a talkative class: “En boca cerrada no entran moscas.”' },
      { phrase: { text: 'Más vale tarde que nunca.', say: 'mahs BAH-leh TAHR-deh keh NOON-kah', means: 'Better late than never.' } },
      { phrase: { text: 'Ni idea.', say: 'nee ee-DEH-ah', means: 'No idea.' } },
      { speak: { text: 'Más vale tarde que nunca.', say: 'mahs BAH-leh TAHR-deh keh NOON-kah', means: 'Better late than never.' } },
      { speak: { text: 'Vale, de acuerdo.', say: 'BAH-leh deh ah-KWEHR-doh', means: 'Okay, agreed.' } },
      {
        lab: {
          title: 'The talk at the round table',
          at: 2,
          intro: 'Come over to the tertulia table. Rosalía and the regulars are in the middle of an argument. Just listen: this is how people really talk.',
          steps: [
            {
              do: 'Listen to the first reply',
              ask: 'Rosalía says: “Pues, no sé… la película estuvo bien.” What does “pues” do here?',
              replies: ['It starts her answer while she thinks', 'It means “because”', 'It asks a question'],
              right: 0,
              why: 'This pues is a filler: it opens the answer and buys a second. Pues can also mean “then” or “so,” but here it is just the beginning of her thought.',
            },
            {
              do: 'Catch the “o sea”',
              ask: 'A regular says: “Me gusta, o sea, un poco.” What does o sea do?',
              replies: ['It means “or else”', 'It restates or fixes: I mean', 'It marks the future'],
              right: 1,
              why: 'O sea is “that is,” “I mean.” He says he likes it, then corrects himself: only a little.',
            },
            {
              do: 'Hear an idiom',
              ask: 'A regular groans: “Mi hermano siempre mete la pata.” What does his brother do?',
              replies: ['Makes blunders', 'Kicks things', 'Limps'],
              right: 0,
              why: 'Meter la pata is to put your foot in it: to make a blunder. His brother always says or does the wrong thing.',
            },
            {
              do: 'Read the tag',
              ask: 'Rosalía closes: “Nos vemos el viernes, ¿vale?” What does she want from you?',
              replies: ['A price', 'Your agreement', 'The time'],
              right: 1,
              why: 'The tag ¿vale? asks: okay? She proposes Friday and wants a yes.',
            },
            { do: 'Hear the proverb', see: 'A regular smiles at the loud one and says: “En boca cerrada no entran moscas.” Everyone laughs. A closed mouth catches no flies, so sometimes keep quiet.' },
          ],
          record: 'Write one filler you will use this week and the sentence you will use it in.',
          after: 'You heard fillers, a tag and an idiom in two minutes. Spoken Spanish is made of them.',
        },
      },
      { translate: { ask: 'Write in Spanish: Okay, see you at eight. (Spain)', accept: ['Vale, nos vemos a las ocho.', 'vale nos vemos a las ocho', 'vale, quedamos a las ocho', 'vale, hasta las ocho', 'vale, nos vemos a las 8', 'vale, quedamos a las 8', 'vale, hasta las 8'], hint: 'vale + nos vemos + a las…' } },
      { translate: { ask: 'Write in Spanish: No idea.', accept: ['Ni idea.', 'no tengo ni idea', 'ni idea alguna'], hint: 'ni + idea' } },
      { translate: { ask: 'Write in Spanish: It’s no problem.', accept: ['No pasa nada.', 'no hay problema', 'no es problema', 'no hay ningún problema', 'no es ningún problema', 'ningún problema', 'no importa'], hint: 'no pasa …' } },
      {
        listen: {
          text: 'Pues nada, me voy. ¡Hasta luego!',
          ask: 'What is the speaker doing?',
          replies: ['Saying goodbye', 'Asking a question', 'Complaining'],
          right: 0,
          why: 'Pues nada closes the talk, me voy is I’m going, and hasta luego is see you later. He is leaving.',
        },
      },
      {
        note: {
          prompt: 'Write a short answer to “¿Qué opinas de la ciudad?” that uses at least two fillers, such as pues, o sea, a ver or es que.',
          example: 'Pues, no sé… a ver, es que me gusta, o sea, pero es muy grande.',
        },
      },
      { pause: '¿Preguntas? Any questions about fillers, vale or idioms? Ask me. Hold V to talk, or type it.' },
      { say: 'Here is my proverb for you: the second language is learned in the pauses. Pues, a ver, es que… those are the pauses. Use them proudly.' },
    ],
    recap: [
      'Fillers make talk natural: pues (well), a ver (let’s see), o sea (I mean), es que (the thing is). Use them to open an answer, not in every sentence.',
      'Vale is okay, mostly in Spain. As a tag, ¿vale? asks for agreement. Elsewhere you hear dale, listo, órale or okay.',
      'Idioms are not literal: meter la pata (blunder), tomar el pelo (pull a leg), ser pan comido (very easy), costar un ojo de la cara (cost a fortune).',
      'Proverbs are the best idioms: Más vale tarde que nunca. Use an idiom only when you know its meaning and its tone.',
    ],
    words: [
      { term: 'pues', means: 'well, so', say: 'pwehs' },
      { term: 'bueno', means: 'well, okay', say: 'BWEH-noh' },
      { term: 'a ver', means: 'let’s see', say: 'ah behr' },
      { term: 'o sea', means: 'I mean, that is', say: 'oh SEH-ah' },
      { term: 'es que', means: 'the thing is', say: 'ehs keh' },
      { term: 'vale', means: 'okay (Spain)', say: 'BAH-leh' },
      { term: 'oye', means: 'hey, listen', say: 'OH-yeh' },
      { term: 'ni idea', means: 'no idea', say: 'nee ee-DEH-ah' },
      { term: 'no pasa nada', means: 'it’s no problem', say: 'noh PAH-sah NAH-dah' },
      { term: 'meter la pata', means: 'to make a blunder', say: 'meh-TEHR lah PAH-tah' },
      { term: 'ser pan comido', means: 'to be a piece of cake', say: 'sehr pahn koh-MEE-doh' },
      { term: 'más vale tarde que nunca', means: 'better late than never', say: 'mahs BAH-leh TAHR-deh keh NOON-kah' },
    ],
    homework: {
      deed: 'Collect ten fillers or idioms from real Spanish and use three',
      how: 'Watch fifteen minutes of a Spanish show, podcast or interview. Write down ten small words or sayings you hear (pues, o sea, vale, idioms). Then record yourself (a voice memo is enough) saying three of them in your own sentences.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'span302-3',
    title: 'One language, twenty countries: Spain to Argentina',
    minutes: 14,
    goals: [
      'Name the main differences between Spanish in Spain and in Latin America',
      'Know common word pairs and the one verb (coger) that can embarrass you',
      'Choose which Spanish to speak and still understand the others',
    ],
    steps: [
      {
        say: 'Spanish is an official language in about twenty countries. Close to five hundred million people speak it as a first language. Mexico has the most.',
        board: {
          title: 'SPAN 302 · Lesson 3: Un idioma, veinte países',
          lines: [
            'Written Spanish is almost the same everywhere',
            'Sounds: Spain’s “th” and the Americas’ “s”',
            'Grammar habits: vosotros, the present perfect',
            'Words: coche, carro, auto · móvil, celular',
          ],
        },
      },
      { say: 'Written Spanish is nearly the same everywhere. Speech differs, as American and British English do: a few sounds, some grammar habits and many words.' },
      {
        say: 'Sounds first. In much of Spain, c before e or i, and z, sound like English “th.” In Latin America and much of the south of Spain, they sound like s.',
        board: {
          title: 'Los sonidos',
          lines: [
            'Spain (center, north): cinco = THEEN-koh',
            'Latin America, Canarias: cinco = SEEN-koh',
            'Argentina, Uruguay: ll and y sound like “sh”: calle = KAH-sheh',
            'Caribbean, parts of southern Spain: final s is soft',
          ],
        },
      },
      { say: 'Grammar differs a little. For something that just happened, Spain likes the present perfect: “Hoy he comido.” Latin America often says “Hoy comí.”' },
      { phrase: { text: '¿Habéis comido ya?', say: 'ah-BEH-ees koh-MEE-doh yah', means: 'Have you all eaten yet? (Spain)' } },
      { phrase: { text: '¿Ya comieron?', say: 'yah koh-MYEH-rohn', means: 'Have you all eaten yet? (Latin America)' } },
      {
        say: 'Words differ most. Here is a short map. Learn the pair and you can read, and understand, both sides.',
        board: {
          title: 'Dos mundos, dos palabras',
          lines: [
            'coche (Spain) · carro (Colombia, Cuba) · auto (Arg., Chile)',
            'ordenador (Spain) · computadora (Latin America)',
            'móvil (Spain) · celular (Latin America)',
            'patata (Spain) · papa (Latin America)',
            'zumo (Spain) · jugo (Latin America)',
          ],
        },
      },
      { say: 'A warning from experience: coger. In Spain it means to take or catch: coger el autobús. In Mexico, Argentina and elsewhere it is vulgar. Say tomar.' },
      {
        check: {
          ask: 'You are traveling in Mexico and want to say you will take the bus. Which verb is safe?',
          replies: ['Coger', 'Conducir', 'Tomar'],
          right: 2,
          why: 'Tomar el autobús works everywhere. Coger is fine in Spain but vulgar in Mexico and Argentina, and conducir means to drive.',
        },
      },
      {
        say: 'Even “cool” changes at the border. You will use it often, so here are four.',
        board: {
          title: 'Genial en cada país',
          lines: [
            'Spain: ¡Qué guay!',
            'Mexico: ¡Qué padre!',
            'Colombia, Venezuela: ¡Qué chévere!',
            'Argentina: ¡Qué copado!',
            'Everywhere: ¡Qué bien! · ¡Genial!',
          ],
        },
      },
      { phrase: { text: '¡Qué guay!', say: 'keh gwy', means: 'How cool! (Spain)' } },
      { phrase: { text: '¡Qué padre!', say: 'keh PAH-dreh', means: 'How cool! (Mexico)' } },
      { say: 'Each country has its own rhythm and music. You do not need to copy it. Just recognize it, and let your ear get used to the differences.' },
      { speak: { text: '¡Qué chévere!', say: 'keh CHEH-beh-reh', means: 'How cool! (Colombia, Venezuela)' } },
      { say: 'Small words differ too. Argentines and Uruguayans say che for attention. Mexicans say “¿Mande?” for “pardon?” and ahorita for “right now” or “soon.”' },
      {
        check: {
          ask: 'In Bogotá a teacher speaks to the whole class. Which sentence is she most likely to say?',
          replies: ['Vosotros podéis empezar.', 'Ustedes pueden empezar.', 'Vos podés empezar.'],
          right: 1,
          why: 'In Latin America ustedes is the plural for everyone. Vosotros belongs to Spain, and vos is a singular “you.”',
        },
      },
      { say: 'Which Spanish should you learn? The Spanish of the people you will talk to. But learn to understand all of them. Hearing a word pair once is enough.' },
      { speak: { text: '¡Qué padre!', say: 'keh PAH-dreh', means: 'How cool! (Mexico)' } },
      { speak: { text: 'Voy a tomar el autobús.', say: 'boy ah toh-MAHR ehl ow-toh-BOOS', means: 'I am going to take the bus.' } },
      { say: 'And they all share Cervantes. Don Quixote is more than four hundred years old, and readers from Madrid to Buenos Aires read the same book.' },
      {
        lab: {
          title: 'Three travelers, one language',
          at: 0,
          intro: 'Come over to the demonstration table. Three travelers have just arrived: one from Madrid, one from Mexico City, one from Buenos Aires.',
          steps: [
            {
              do: 'Listen to the Madrid traveler',
              ask: 'She says: “Voy a coger el autobús.” In Mexico, how would you say the same?',
              replies: ['Voy a tomar el autobús.', 'Voy a conducir el autobús.', 'Voy a coger el autobús.'],
              right: 0,
              why: 'In Mexico tomar is the neutral verb. Coger is vulgar there, and conducir would mean you will drive the bus.',
            },
            {
              do: 'Ask about the phone',
              ask: 'The Mexican says: “Perdí mi celular.” What did she lose?',
              replies: ['Her cell phone', 'Her computer', 'Her wallet'],
              right: 0,
              why: 'Celular is the Latin American word for cell phone. In Spain it is móvil.',
            },
            {
              do: 'Read the menu with the Madrid traveler',
              ask: 'In Mexico City you order “papas fritas.” What arrives?',
              replies: ['Fried potatoes', 'Fried papaya', 'Fried plantains'],
              right: 0,
              why: 'Papa is the Latin American word for potato; in Spain it is patata. Papas fritas are French fries.',
            },
            {
              do: 'Hear a voice from Buenos Aires',
              ask: 'The traveler from Buenos Aires says: “Vos tenés razón.” What does he say?',
              replies: ['You are right', 'We are right', 'He has a reason'],
              right: 0,
              why: 'Vos tenés is the vos form of tú tienes, and tener razón is to be right. He says you are right.',
            },
            { do: 'Meet at the table', see: 'The three share a pot of tea and a plate of bread. They laugh at the word for “car” (coche, carro, auto), shrug, and keep talking: they all understand each other.' },
          ],
          record: 'Write three word pairs from this lesson, with the country each belongs to, and one you will use first.',
          after: 'Three different Spanishes, one table, and no translator. That is the point of one language.',
        },
      },
      { translate: { ask: 'Write in Spanish: the cell phone (Latin America)', accept: ['el celular', 'celular', 'mi celular', 'el teléfono celular'], hint: 'not móvil, that is Spain' } },
      { translate: { ask: 'Write in Spanish: the potato (Latin America)', accept: ['la papa', 'papa'], hint: 'not patata' } },
      { translate: { ask: 'Write in Spanish: I take the bus. (Latin America, no coger)', accept: ['Tomo el autobús.', 'tomo el bus', 'tomo el camión', 'tomo el colectivo', 'yo tomo el autobús', 'yo tomo el bus', 'tomo la guagua'], hint: 'tomar, not coger' } },
      {
        listen: {
          text: 'Mi carro está en el estacionamiento.',
          ask: 'Which part of the world does this probably come from?',
          replies: ['Latin America', 'Spain', 'It cannot be told'],
          right: 0,
          why: 'Carro and estacionamiento are Latin American words. In Spain you would hear coche and aparcamiento.',
        },
      },
      {
        explain: {
          ask: 'A friend says “There is no single Spanish, so why bother?” Explain what actually differs and what does not.',
          look: ['written', 'words', 'sounds', 'vosotros', 'understand'],
          model: 'Written Spanish is nearly the same everywhere. What differs is speech: some sounds, a few grammar habits like vosotros, and many words like coche, carro and auto. You pick one to speak and learn to understand the others.',
        },
      },
      { pause: '¿Preguntas? Any questions about Spain, Mexico, Argentina or any of the twenty countries? Ask me. Hold V to talk, or type it.' },
      { say: 'Next class, we put it all together at the round table. Come with your best you, your best fillers and your favorite word pair.' },
    ],
    recap: [
      'Written Spanish is nearly the same everywhere. Speech differs in sounds (th or s for c and z), grammar habits (vosotros, present perfect) and words.',
      'Word pairs: coche, carro, auto; ordenador, computadora; móvil, celular; patata, papa; zumo, jugo. Learn both so you understand both.',
      'Coger is fine in Spain, but vulgar in Mexico, Argentina and elsewhere. Say tomar el autobús. Cool is guay, padre, chévere or copado by country.',
      'Choose the Spanish of the people you will talk to, and learn to understand the rest.',
    ],
    words: [
      { term: 'el coche', means: 'the car (Spain)', say: 'ehl KOH-cheh' },
      { term: 'el carro', means: 'the car (Latin America)', say: 'ehl KAH-rroh' },
      { term: 'el móvil', means: 'the cell phone (Spain)', say: 'ehl MOH-beel' },
      { term: 'el celular', means: 'the cell phone (Latin America)', say: 'ehl seh-loo-LAHR' },
      { term: 'la patata', means: 'the potato (Spain)', say: 'lah pah-TAH-tah' },
      { term: 'la papa', means: 'the potato (Latin America)', say: 'lah PAH-pah' },
      { term: 'el zumo', means: 'the juice (Spain)', say: 'ehl SOO-moh' },
      { term: 'el jugo', means: 'the juice (Latin America)', say: 'ehl HOO-goh' },
      { term: 'tomar', means: 'to take (a bus)', say: 'toh-MAHR' },
      { term: 'guay', means: 'cool (Spain)', say: 'gwy' },
      { term: 'padre', means: 'cool (Mexico)', say: 'PAH-dreh' },
      { term: 'chévere', means: 'cool (Colombia, Venezuela)', say: 'CHEH-beh-reh' },
    ],
    homework: {
      deed: 'Listen to Spanish from two countries and write the differences',
      how: 'Pick one video or podcast from Spain and one from Mexico, Colombia or Argentina, ten minutes each. Write down five things that differ: sounds, a word pair, vosotros or ustedes, vos or tú. Then say aloud the same simple sentence twice, once for each country.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'span302-4',
    title: 'A real conversation: an evening at the tertulia',
    minutes: 14,
    goals: [
      'Open a conversation, keep it going with questions and reactions, and close it politely',
      'Recover when you get stuck: ask, describe the word, keep going',
      'Put tú and usted, fillers and opinions together in one conversation',
    ],
    steps: [
      {
        say: 'This is our last lesson. A ten-minute conversation is not ten grammar points. It is a few moves, repeated: open, ask, react, repair and close.',
        board: {
          title: 'SPAN 302 · Lesson 4: Una tertulia',
          lines: [
            'Open: ¿Qué tal? ¿De dónde eres?',
            'Keep going: questions and reactions',
            'When you are stuck: ask, describe, go on',
            'Close: Me tengo que ir. Ha sido un placer.',
          ],
        },
      },
      {
        say: 'To open, greet, then ask something simple about the person. People love to talk about themselves, and you only have to listen.',
        board: {
          title: 'Para empezar',
          lines: [
            'Hola, ¿qué tal? · ¿Cómo estás? · ¿Cómo te va?',
            '¿De dónde eres? · ¿A qué te dedicas?',
            '¿Qué haces el fin de semana?',
            'Mucho gusto. · Encantado / encantada de conocerte.',
          ],
        },
      },
      { say: 'After every answer, one more question: ¿Y tú? ¿De verdad? ¿Y eso? ¿Por qué? Remember that “why” is two words in a question: por qué.' },
      {
        say: 'And react like a person. A reaction tells the speaker you are listening. It costs one short phrase and keeps the talk going.',
        board: {
          title: 'Reacciones',
          lines: [
            '¡Qué bien! = How nice! · ¡Qué pena! = What a pity!',
            '¡Qué interesante! · ¡Qué divertido!',
            '¿De verdad? · ¿En serio? = Really? Seriously?',
            '¡No me digas! = You don’t say!',
            'Claro · Ya veo · Entiendo',
          ],
        },
      },
      { say: 'A word on tone. A reaction sounds best when it is said as if you mean it. Raise your voice a little on ¡Qué bien! and drop it on ¡Qué pena!' },
      { phrase: { text: '¡No me digas!', say: 'noh meh DEE-gahs', means: 'You don’t say!' } },
      { phrase: { text: '¿De verdad?', say: 'deh behr-DAHD', means: 'Really?' } },
      { speak: { text: '¿Y tú qué opinas?', say: 'ee TOO keh oh-PEE-nahs', means: 'And what do you think?' } },
      {
        check: {
          ask: 'A friend says: “Mi abuela vivió en Chile diez años.” Which reply keeps the conversation going?',
          replies: ['Ah. Vale.', '¿De verdad? ¿Y le gustó?', 'Adiós.'],
          right: 1,
          why: 'It reacts (¿De verdad?) and asks a follow-up (¿Y le gustó?, and did she like it?). The other two end the conversation.',
        },
      },
      {
        say: 'Now the part nobody teaches: getting stuck. You will lose a word. Everyone does, even in their own language. The skill is to repair, and keep going.',
        board: {
          title: 'Si te atascas',
          lines: [
            'Perdona, ¿puedes repetir? · Más despacio, por favor.',
            '¿Cómo se dice … en español?',
            '¿Qué significa …?',
            'No sé la palabra, pero es una cosa para…',
            'Quiero decir… = I mean…',
          ],
        },
      },
      { say: 'The best repair is to describe the thing. Forgot tenedor, “fork”? Say: “una cosa pequeña para comer, con puntas.” They give you the word.' },
      { say: 'If you are talking to someone older, use usted: ¿Puede repetir, por favor? That is lesson 1 at work, in the middle of a repair.' },
      { phrase: { text: '¿Puedes repetir, por favor?', say: 'PWEH-dehs reh-peh-TEER pohr fah-BOHR', means: 'Can you repeat that, please?' } },
      { speak: { text: 'No sé la palabra, pero es una cosa para comer.', say: 'noh seh lah pah-LAH-brah PEH-roh ehs OO-nah KOH-sah PAH-rah koh-MEHR', means: 'I don’t know the word, but it is a thing for eating.' } },
      {
        check: {
          ask: 'You forget the word “paraguas” and need it. Which repair works best?',
          replies: ['Say nothing and smile', 'Es una cosa para cuando llueve.', 'Say “Adiós” and go home'],
          right: 1,
          why: 'Describing the thing gets you the word: es una cosa para cuando llueve, “it is a thing for when it rains.” Silence or leaving ends the conversation.',
        },
      },
      {
        say: 'Last move: close. Never just stop. Say that you are going, that it was good, and what comes next.',
        board: {
          title: 'Despedirse',
          lines: [
            'Bueno, pues, me tengo que ir.',
            'Ha sido un placer. · Ha sido un placer conocerte.',
            'Hasta pronto. · Nos vemos. · Un abrazo.',
            'Quedamos otro día. = Let’s do this another day.',
          ],
        },
      },
      { speak: { text: 'Bueno, pues, me tengo que ir.', say: 'BWEH-noh pwehs meh TEHN-goh keh eer', means: 'Well, I have to go.' } },
      { say: 'See how the closing opens with fillers? Bueno, pues buys time and tells the other person the end is coming. Nothing abrupt, nothing cold.' },
      { phrase: { text: 'Ha sido un placer.', say: 'ah SEE-doh oon plah-SEHR', means: 'It has been a pleasure.' } },
      { say: 'One cultural thing: the sobremesa. The best talk happens after the meal, lingering at the table. A tertulia has the same spirit. Nobody leaves fast.' },
      {
        lab: {
          title: 'An evening at the tertulia',
          at: 2,
          intro: 'Come over to the tertulia table. This is your last lesson, so tonight you join the conversation. Rosalía will start it.',
          steps: [
            {
              do: 'Open the talk',
              ask: 'Rosalía: “Buenas noches. ¿Eres nuevo aquí?” Which answer fits: yes, it is your first time, and you are glad to meet her?',
              replies: ['Sí, es mi primera vez. Mucho gusto.', 'Sí, fue mi primera vez. Hasta luego.', 'No, no hablo español. Adiós.'],
              right: 0,
              why: 'It answers her question, says it is your first time and greets her. The second says goodbye, and the third ends the conversation.',
            },
            {
              do: 'Give an opinion',
              ask: 'Rosalía: “¿Y tú qué opinas de las películas largas?” Which answer gives an opinion and a reason?',
              replies: ['Creo porque son buenas.', 'Creo que son buenas porque cuentan historias completas.', 'Creo que son buenas por que cuentan historias.'],
              right: 1,
              why: 'Creo needs its que, and a reason is one word, porque. Opinion plus reason is what a tertulia likes.',
            },
            {
              do: 'Get stuck on a word',
              ask: 'A man speaks fast: “Esa película fue un rollo, ¿no?” You do not know rollo. What do you say?',
              replies: ['No entiendo nada. Adiós.', 'Perdona, ¿qué significa «rollo»?', 'Nothing, and I nod'],
              right: 1,
              why: 'Asking what a word means keeps you in the conversation, and the group will explain. In Spain, un rollo is something boring.',
            },
            {
              do: 'Describe a word you forgot',
              ask: 'You forgot “tenedor” (fork). What can you say?',
              replies: ['Dame esa cosa.', 'Es una cosa pequeña que se usa para comer.', 'No sé.'],
              right: 1,
              why: 'A description lets someone give you the word. Dame esa cosa asks for it rudely, and “no sé” stops the conversation.',
            },
            {
              do: 'Say goodnight',
              ask: 'It is late. How do you leave politely?',
              replies: ['Me voy. Adiós.', 'Bueno, pues, me tengo que ir. Ha sido un placer.', 'Hasta nunca.'],
              right: 1,
              why: 'It opens with a filler, says you have to go and says it was a pleasure. Hasta nunca is “never again.”',
            },
          ],
          record: 'Write the conversation you would have with a new person: five lines, with an opening, one reaction, one question and a closing.',
          after: 'That is a real conversation: open, ask, react, repair, close. You will do exactly that in the real world.',
        },
      },
      { translate: { ask: 'Write in Spanish: Can you repeat that, please?', accept: ['¿Puedes repetir, por favor?', 'puedes repetir por favor', '¿puedes repetirlo, por favor?', '¿puede repetir, por favor?', '¿puedes repetir?', '¿puede repetir?', 'repite, por favor', 'por favor, ¿puedes repetir?'], hint: 'poder + repetir' } },
      { translate: { ask: 'Write in Spanish: It has been a pleasure.', accept: ['Ha sido un placer.', 'fue un placer', 'ha sido un gusto', 'ha sido un placer conocerte', 'fue un placer conocerte'], hint: 'ha sido + un …' } },
      { translate: { ask: 'Write in Spanish: I have to go.', accept: ['Me tengo que ir.', 'tengo que irme', 'tengo que ir', 'me tengo que marchar', 'tengo que marcharme', 'debo irme', 'me debo ir'], hint: 'tener que + ir' } },
      {
        listen: {
          text: 'Perdona, ¿puedes hablar más despacio?',
          ask: 'What does the speaker ask?',
          replies: ['For you to repeat the price', 'For you to speak more slowly', 'For you to be quiet'],
          right: 1,
          why: 'Más despacio is more slowly. Perdona opens a polite request, and puedes hablar is can you speak.',
        },
      },
      {
        explain: {
          ask: 'You are in a real conversation in Spanish and you lose a word. Explain what you do, step by step.',
          look: ['ask', 'describe', 'repeat', 'keep going', 'filler'],
          model: 'I do not stop. I use a filler to buy time, then describe the thing I mean or ask how to say the word. If I did not understand something, I ask the person to repeat or speak more slowly, and I keep the conversation going.',
        },
      },
      { pause: '¿Preguntas? Any questions about starting, keeping up or ending a conversation? Ask me. Hold V to talk, or type it.' },
      { say: 'My last story. A student once told me: “Profesor, I am afraid of speaking.” I said: “Good. Then you will listen well.” Go and talk to someone.' },
    ],
    recap: [
      'A conversation is a few moves, repeated: open (¿Qué tal? ¿De dónde eres?), ask (¿Y tú? ¿De verdad?), react (¡Qué bien!), repair, close.',
      'When you are stuck, repair, do not quit: ¿Puedes repetir? Más despacio, por favor. ¿Cómo se dice…? Describe the thing: es una cosa para…',
      'Close politely: Bueno, pues, me tengo que ir. Ha sido un placer. Hasta pronto. In a tertulia the best talk happens in the sobremesa.',
      'Put the class together: the right you (tú or usted), fillers and opinions with a reason, and the Spanish of the person in front of you.',
    ],
    words: [
      { term: 'la tertulia', means: 'a regular gathering to talk', say: 'lah tehr-TOO-lyah' },
      { term: 'la sobremesa', means: 'the talk after the meal', say: 'lah soh-breh-MEH-sah' },
      { term: '¿qué tal?', means: 'how is it going?', say: 'keh tahl' },
      { term: '¿de verdad?', means: 'really?', say: 'deh behr-DAHD' },
      { term: '¡no me digas!', means: 'you don’t say!', say: 'noh meh DEE-gahs' },
      { term: '¿puedes repetir?', means: 'can you repeat?', say: 'PWEH-dehs reh-peh-TEER' },
      { term: 'más despacio', means: 'more slowly', say: 'mahs dehs-PAH-syoh' },
      { term: '¿cómo se dice…?', means: 'how do you say…?', say: 'KOH-moh seh DEE-seh' },
      { term: 'quiero decir', means: 'I mean', say: 'KYEH-roh deh-SEER' },
      { term: 'me tengo que ir', means: 'I have to go', say: 'meh TEHN-goh keh eer' },
      { term: 'ha sido un placer', means: 'it has been a pleasure', say: 'ah SEE-doh oon plah-SEHR' },
      { term: 'un abrazo', means: 'a hug (a friendly goodbye)', say: 'oon ah-BRAH-soh' },
    ],
    homework: {
      deed: 'Have a ten-minute conversation in Spanish with a real person',
      how: 'Find a language partner, a Spanish-speaking friend or a conversation group, in person or online. Plan five questions and three fillers. Talk for ten minutes, using at least one repair phrase when you get stuck. Afterwards write down three words you needed and did not have.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'span302-5',
    title: 'Practice: the right you under pressure',
    minutes: 12,
    goals: [
      'Pick tú or usted in realistic cases: a boss, a landlord, a friend’s mother',
      'Keep one voice from the start of a sentence to the end, in speech and in writing',
      'Catch the three common slips: mixing, the wrong object word and the vague su',
    ],
    steps: [
      {
        say: 'Welcome to the practice unit. In lesson 1 you learned the rule. Now we use it under pressure, with real people in real situations.',
        board: {
          title: 'SPAN 302 · Lesson 5: Practice',
          lines: [
            'Today: tú or usted in real situations',
            'A quick test you can run in two seconds',
            'Writing it: messages to a landlord, a friend',
            'The three slips, and how to catch them',
          ],
        },
      },
      {
        say: 'Here is a test for any moment. Ask four things: how old is this person, what are we to each other, where are we, and how do they speak to me?',
        board: {
          title: 'Los cuatro filtros',
          lines: [
            '1. Age and rank: older or senior, start with usted',
            '2. Closeness: friend or stranger?',
            '3. The place: office, clinic, party, class',
            '4. Their lead: how do they address you?',
          ],
        },
      },
      {
        say: 'Case one. Your boss, Señora Torres, is fifty. You started yesterday. She says “Hola, ¿qué tal?” Her tú to you does not give you tú back.',
        board: {
          title: 'Caso 1: la jefa',
          lines: [
            'Ella: ¿Qué tal? ¿Cómo va todo?',
            'Yo: Muy bien, gracias. ¿Y usted?',
            'Ella may say: Tutéame. Then you switch.',
            'Después: Gracias, Marta. ¿Y tú?',
          ],
        },
      },
      { say: 'The senior person often uses tú first, and you answer with usted until you are invited. It is normal, and nobody thinks it strange.' },
      { phrase: { text: 'Muy bien, gracias. ¿Y usted?', say: 'mooy byehn GRAH-syahs ee oos-TEHD', means: 'Very well, thanks. And you? (formal)' } },
      { speak: { text: '¿Le puedo hacer una pregunta?', say: 'leh PWEH-doh ah-SEHR OO-nah preh-GOON-tah', means: 'May I ask you a question? (formal)' } },
      { say: 'Why wait for the invitation? Moving to tú too early can seem pushy, and staying with usted a little long costs nothing. Early usted shows respect.' },
      {
        check: {
          ask: 'Your new boss, Señora Torres, says: “Hola, ¿qué tal?” Which answer fits best on your second day?',
          replies: ['Muy bien, gracias. ¿Y tú?', 'Bien, ¿y vos, jefa?', 'Muy bien, gracias. ¿Y usted?'],
          right: 2,
          why: 'She is senior and has not invited tú yet, so you answer with usted. Her tú to you does not change that. Wait for “Tutéame.”',
        },
      },
      {
        say: 'Case two. Your friend’s mother says: “Llámame Carmen y háblame de tú.” That is a clear invitation. Sticking to usted after it can sound cold.',
      },
      { phrase: { text: 'Gracias, Carmen. ¿Y tú cómo estás?', say: 'GRAH-syahs KAHR-mehn ee too KOH-moh ehs-TAHS', means: 'Thanks, Carmen. And how are you?' } },
      { phrase: { text: '¿Podemos tutearnos?', say: 'poh-DEH-mohs too-teh-AHR-nohs', means: 'Can we use tú with each other?' } },
      { speak: { text: '¿Podemos tutearnos?', say: 'poh-DEH-mohs too-teh-AHR-nohs', means: 'Can we use tú with each other?' } },
      { say: 'Titles help. Señor Ruiz, doña Carmen, doctora Vega: a title usually brings usted with it. Keep both until you are invited to drop them.' },
      {
        say: 'Case three: writing. The same rule holds in a message. A text to a landlord starts formal and stays formal. To a roommate it is tú from the start.',
        board: {
          title: 'Mensajes',
          lines: [
            'Casero: Buenos días, señor Ruiz. ¿Podría revisar la calefacción?',
            'Compañera: Hola, ¿puedes comprar leche?',
            'usted: puede, podría · tú: puedes, podrías',
            'Read the verb before you send it',
          ],
        },
      },
      { phrase: { text: '¿Podría revisar la calefacción?', say: 'poh-DREE-ah reh-bee-SAHR lah kah-leh-fahk-SYOHN', means: 'Could you check the heating? (formal)' } },
      { say: 'Remember where you are. In many offices in Spain colleagues use tú at once. In parts of Colombia people use usted even in the family. Listen first.' },
      {
        check: {
          ask: 'Which message to a landlord you do not know is correct from start to finish?',
          replies: ['Hola, señor Ruiz. ¿Puedes revisar la calefacción?', 'Buenos días, señor Ruiz. ¿Podrías revisar la calefacción?', 'Buenos días, señor Ruiz. ¿Podría revisar la calefacción?'],
          right: 2,
          why: 'Podría is the usted form. The first and second pair señor with a tú verb (puedes, podrías), which is the mixing slip.',
        },
      },
      {
        say: 'Now the three slips. The first you know: mixing. The second is the little object words: usted takes le, lo and la, never te. The third is su.',
        board: {
          title: 'Tres errores comunes',
          lines: [
            'Mixing: ¿Cómo está usted? ¿Cómo te llamas? ✗',
            'Object: usted → le, lo, la · tú → te',
            '¿Cómo se llama usted? ✓ (se, not te)',
            'su = his, her, your, their, so add de usted',
            '¿Es su libro de usted? Now it is clear',
          ],
        },
      },
      { say: 'The habit that fixes all three: before you speak or send, read the verb. With usted it ends like él: está, quiere, puede. With tú it ends in s.' },
      { speak: { text: '¿Cómo se llama usted?', say: 'KOH-moh seh YAH-mah oos-TEHD', means: 'What is your name? (formal)' } },
      { say: 'Spot the slip: “¿Puede ayudarme? Gracias, eres muy amable.” Puede is usted, eres is tú. The fix is “es muy amable,” in one voice.' },
      { phrase: { text: 'Usted es muy amable.', say: 'oos-TEHD ehs mooy ah-MAH-bleh', means: 'You are very kind. (formal)' } },
      { speak: { text: 'Usted es muy amable.', say: 'oos-TEHD ehs mooy ah-MAH-bleh', means: 'You are very kind. (formal)' } },
      { say: 'Practice in this order: listen to the situation, choose the voice, then say it aloud. Even alone, your mouth learns what your eyes only recognize.' },
      {
        lab: {
          title: 'Four people, four voices',
          at: 2,
          intro: 'Come over to the tertulia table. Four people arrive, one after another. Choose the right voice for each, and watch for slips.',
          steps: [
            {
              do: 'Answer the new boss',
              ask: 'Señora Torres, your boss, says: “¿Qué tal, cómo va todo?” What do you answer?',
              replies: ['Muy bien, gracias. ¿Y usted?', 'Muy bien, gracias. ¿Y tú?', 'Todo bien, ¿y vos, tía?'],
              right: 0,
              why: 'She is your boss and has not asked you to use tú. Usted is the safe choice, and tía is far too casual.',
            },
            {
              do: 'Text the landlord',
              ask: 'Which message to Señor Ruiz, your landlord, is right?',
              replies: ['Hola, ¿puedes venir mañana?', 'Buenos días, señor Ruiz. ¿Podrías venir mañana?', 'Buenos días, señor Ruiz. ¿Podría venir mañana?'],
              right: 2,
              why: 'A formal greeting needs a formal verb all the way: podría. The others use tú forms.',
            },
            {
              do: 'Answer Carmen',
              ask: 'Your friend’s mother says: “Llámame Carmen y háblame de tú.” What next?',
              replies: ['Gracias, señora. ¿Cómo está usted?', 'Gracias, Carmen. ¿Cómo estás?', 'Gracias, doña Carmen. ¿Cómo está?'],
              right: 1,
              why: 'She asked for tú and a first name. Do both, with the same voice all the way through.',
            },
            {
              do: 'Catch the slip',
              ask: 'A classmate says to a teacher: “¿Cómo está usted? ¿Me puedes ayudar?” What is wrong?',
              replies: ['It should use vosotros', 'Nothing is wrong', 'It switches from usted to tú in the second question'],
              right: 2,
              why: 'The second question has puedes, a tú verb. To a teacher it should be “¿Me puede ayudar?”',
            },
          ],
          record: 'Write one real person in your life, whether you would say tú or usted to them, and the reason.',
          after: 'Four cases, four right voices. Keep running the four filters, and keep reading the verb before you speak.',
        },
      },
      { translate: { ask: 'Write in Spanish: Could you check the heating, please? (formal)', accept: ['¿Podría revisar la calefacción, por favor?', 'podría revisar la calefacción', '¿puede revisar la calefacción, por favor?', 'puede revisar la calefacción por favor', '¿podría revisar la calefacción?'], hint: 'podría + the infinitive' } },
      { translate: { ask: 'Write in Spanish: Call me Carmen. (to a person you now call tú)', accept: ['Llámame Carmen.', 'llámame carmen', 'dime carmen', 'puedes llamarme carmen', 'puedes decirme carmen'], hint: 'llamar + me, as a command' } },
      {
        listen: {
          text: 'Muy bien, gracias. ¿Y usted?',
          ask: 'Whom is the speaker most likely talking to?',
          replies: ['A child', 'Someone she respects or does not know well', 'A group of friends'],
          right: 1,
          why: '¿Y usted? is the formal “and you?” A child or a close friend would get ¿Y tú?, and a group would get ¿Y ustedes?',
        },
      },
      {
        explain: {
          ask: 'In your own words: how do you decide between tú and usted, and what do you do if you guess wrong?',
          look: ['age', 'invite', 'listen', 'usted', 'switch'],
          model: 'I look at the person’s age and rank, how well I know them and how they speak to me. When unsure I begin with usted, and I switch to tú only when invited. If I guess wrong, I apologize briefly and switch.',
        },
      },
      { pause: '¿Preguntas? Any questions about a case you have met in real life? Ask me. Hold V to talk, or type it.' },
    ],
    recap: [
      'Run four filters: age and rank, closeness, the place and their lead. Begin formal when unsure, and wait to be invited to tú.',
      'A senior person’s tú to you is not an invitation. “Llámame…” or “Tutéame” is. After it, switch everything.',
      'The same rule holds in messages: señor and podría together, hola and puedes together. Read the verb before you send.',
      'Three slips: mixing the voices, te with usted (it is se, le, lo, la) and a vague su, which you can clear up with de usted.',
    ],
    words: [
      { term: 'el casero', means: 'the landlord', say: 'ehl kah-SEH-roh' },
      { term: 'la jefa', means: 'the boss (woman)', say: 'lah HEH-fah' },
      { term: 'tutéame', means: 'use tú with me', say: 'too-TEH-ah-meh' },
      { term: 'llámame', means: 'call me (by my first name)', say: 'YAH-mah-meh' },
      { term: 'podría', means: 'you could (formal), he or she could', say: 'poh-DREE-ah' },
      { term: 'revisar', means: 'to check, to inspect', say: 'reh-bee-SAHR' },
      { term: 'la calefacción', means: 'the heating', say: 'lah kah-leh-fahk-SYOHN' },
      { term: 'mezclar', means: 'to mix', say: 'mehs-KLAHR' },
      { term: 'el filtro', means: 'the filter', say: 'ehl FEEL-troh' },
      { term: 'su', means: 'his, her, your (formal), their', say: 'soo' },
    ],
    homework: {
      deed: 'Write three real messages in Spanish, choosing tú or usted for each',
      how: '1. Pick three real people you could write to in Spanish, for example a language partner, a teacher or a company with a Spanish help page.\n2. For each, write a two-sentence message and note beside it why you chose tú or usted.\n3. Underline every verb and check that all of them fit that voice.\n4. Read each aloud. Keep the page: it is your proof.',
      link: 'https://www.rae.es/dpd',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'span302-6',
    title: 'Practice: fillers, reactions and idioms in use',
    minutes: 12,
    goals: [
      'Pick a filler or a reaction for a job: start, think, soften, correct or end',
      'Turn down an invitation gently with es que and a reason',
      'Use four more idioms, and avoid English phrases translated word for word',
    ],
    steps: [
      {
        say: 'In lesson 2 you met the words. Today you use them on purpose. Each little word has a job, and a good speaker picks the right one.',
        board: {
          title: 'SPAN 302 · Lesson 6: Practice',
          lines: [
            'Give every filler a job',
            'React so the other person keeps talking',
            'Say no without being rude',
            'Four new idioms, and false friends of phrasing',
          ],
        },
      },
      {
        say: 'Think of the fillers as tools. One starts an answer, one buys time, one softens a no, one corrects yourself, and one ends the talk.',
        board: {
          title: 'Cada palabra, un trabajo',
          lines: [
            'Start: bueno, pues, mira',
            'Think: a ver, déjame pensar',
            'Soften: es que…, la verdad es que…',
            'Correct: o sea, quiero decir',
            'End: pues nada, bueno, entonces',
          ],
        },
      },
      { say: 'Worked case. A friend asks: “¿Quieres venir el sábado?” You cannot. A blunt “No” is cold. Try: “Uy, qué pena. Es que ya tengo planes.”' },
      { phrase: { text: 'Uy, qué pena. Es que ya tengo planes.', say: 'ooy keh PEH-nah ehs keh yah TEHN-goh PLAH-nehs', means: 'Oh, what a shame. The thing is, I already have plans.' } },
      { say: 'See the three parts: a reaction, an es que, and a reason. Then you can add an offer: “¿Y el domingo?” A no with an offer keeps the friendship warm.' },
      { speak: { text: '¿Y el domingo?', say: 'ee ehl doh-MEEN-goh', means: 'And Sunday?' } },
      { say: 'Qué pena shares a disappointment. Lo siento is an apology. Say qué pena when a plan falls through, and lo siento when the fault is yours.' },
      {
        check: {
          ask: 'A coworker asks if you can stay late tonight. You cannot. Which answer is the gentlest?',
          replies: ['No.', 'Es que hoy no puedo, lo siento. ¿Y mañana?', 'Pues nada, adiós.'],
          right: 1,
          why: 'Es que, a reason, an apology and an offer. “No” alone is blunt, and “pues nada, adiós” ends the talk instead of answering.',
        },
      },
      {
        say: 'Reactions keep a conversation moving. Say them while the other person talks. In Spanish people do this a lot, and silence can feel like boredom.',
        board: {
          title: 'Reacciones',
          lines: [
            '¡Qué bien! · ¡Qué pena! · ¡Qué locura!',
            '¿En serio? · ¿De verdad? · ¡No me digas!',
            'Claro. · Ya, ya. · Entiendo.',
            'Anda (Spain) · Ay, no',
          ],
        },
      },
      { phrase: { text: '¿En serio? ¡Qué locura!', say: 'ehn SEH-ryoh keh loh-KOO-rah', means: 'Seriously? How crazy!' } },
      { say: 'Tone does the work. A rising “¿En serio?” is surprise. A flat one is doubt. Listen to the tune of real speech and copy it, not just the words.' },
      { speak: { text: '¿De verdad? ¡Qué bien!', say: 'deh behr-DAHD keh byehn', means: 'Really? How nice!' } },
      {
        say: 'Four more idioms. Echar una mano is to lend a hand. Ponerse las pilas, to put in the batteries, is to get going. Estar en las nubes is to daydream.',
        board: {
          title: 'Más modismos',
          lines: [
            'echar una mano = to lend a hand',
            'ponerse las pilas = to get moving',
            'estar en las nubes = to be daydreaming',
            'ir al grano = to get to the point',
          ],
        },
      },
      { phrase: { text: '¿Me echas una mano?', say: 'meh EH-chahs OO-nah MAH-noh', means: 'Can you give me a hand?' } },
      { say: 'Remember register: ¿Me echas una mano? is tú. To a stranger or a boss, say ¿Me echa una mano? or ¿Podría ayudarme?' },
      { phrase: { text: '¿Podría ayudarme, por favor?', say: 'poh-DREE-ah ah-yoo-DAHR-meh pohr fah-BOHR', means: 'Could you help me, please?' } },
      { speak: { text: 'Vamos a ir al grano.', say: 'BAH-mohs ah eer ahl GRAH-noh', means: 'Let’s get to the point.' } },
      { say: 'Use an idiom like salt: a pinch. One idiom used correctly in a conversation is worth more than five used badly.' },
      { say: 'Last tip: record yourself. If you hear the same filler five times in a minute, you have found your tic. Choose a second filler and rotate.' },
      {
        say: 'Do not translate English phrases word for word. “Hace sentido” copies “makes sense”; teachers prefer “tiene sentido.” For a job, say “solicitar.”',
        board: {
          title: 'Falsos amigos de frases',
          lines: [
            'makes sense → tiene sentido',
            'apply for a job → solicitar un trabajo',
            'call back → devolver la llamada',
            'Look for the Spanish way, not the English shape',
          ],
        },
      },
      {
        check: {
          ask: 'Your friend explains a plan. Which reply says it makes sense, the way teachers prefer?',
          replies: ['Tiene sentido.', 'Hace sentido.', 'Tiene un sentido hacer.'],
          right: 0,
          why: 'Tener sentido is the standard phrase. “Hacer sentido” copies English, and the third is not Spanish.',
        },
      },
      {
        lab: {
          title: 'Fillers with a job',
          at: 2,
          intro: 'Come over to the tertulia table. The regulars throw questions at you. Pick the filler or the reaction that does the right job.',
          steps: [
            {
              do: 'Buy a second',
              ask: 'Rosalía asks a hard question. You need a moment. What do you say first?',
              replies: ['Pues nada.', 'A ver… déjame pensar.', 'Bueno, adiós.'],
              right: 1,
              why: 'A ver, déjame pensar buys time. Pues nada ends a talk, and adiós leaves.',
            },
            {
              do: 'Soften a no',
              ask: 'A regular invites you to a late dinner. You are tired. Which is best?',
              replies: ['Es que hoy estoy cansado. ¿Otro día?', 'No quiero.', 'Ni idea.'],
              right: 0,
              why: 'Es que opens a reason and ¿Otro día? offers another time. “No quiero” is blunt, and “ni idea” means no idea.',
            },
            {
              do: 'Correct yourself',
              ask: 'You said “mañana” but meant “pasado mañana.” What fixes it?',
              replies: ['Es que, mañana.', 'Mañana, o sea, pasado mañana.', 'Mañana, hasta luego.'],
              right: 1,
              why: 'O sea restates and corrects. Es que explains, and hasta luego says goodbye.',
            },
            {
              do: 'Ask for help',
              ask: 'You cannot lift the table alone. What do you ask?',
              replies: ['¿Me echas una mano?', '¿Me tomas el pelo?', '¿Estás en las nubes?'],
              right: 0,
              why: 'Echar una mano is to lend a hand. Tomar el pelo is to pull a leg, and estar en las nubes is to daydream.',
            },
          ],
          record: 'Write three small words from this lesson that you want in your own speech, and one sentence for each.',
          after: 'Each little word had a job and you picked well. Use one at a time, and let the others rest.',
        },
      },
      { translate: { ask: 'Write in Spanish: The thing is, I already have plans.', accept: ['Es que ya tengo planes.', 'es que ya tengo planes', 'es que tengo planes', 'es que ya tengo otros planes'], hint: 'es que + ya tengo' } },
      { translate: { ask: 'Write in Spanish: Can you give me a hand?', accept: ['¿Me echas una mano?', 'me echas una mano', '¿me puedes echar una mano?', 'me puedes echar una mano', '¿me puedes ayudar?', '¿puedes echarme una mano?'], hint: 'echar + una mano' } },
      {
        listen: {
          text: 'Es que hoy no puedo. ¿Y mañana?',
          ask: 'What is the speaker doing?',
          replies: ['Accepting an invitation', 'Declining kindly and offering another day', 'Asking the time'],
          right: 1,
          why: 'Es que hoy no puedo is a soft no, and ¿Y mañana? is the offer that keeps things warm.',
        },
      },
      {
        note: {
          prompt: 'Write how you would turn down an invitation in Spanish, with a reaction, an es que, a reason and an offer.',
          example: 'Uy, qué pena. Es que tengo clase hasta tarde. ¿Y el viernes?',
        },
      },
      { pause: '¿Preguntas? Any questions about when to use a filler, or about an idiom you have heard? Ask me.' },
    ],
    recap: [
      'Give every little word a job: start, think, soften, correct or end. One at a time is natural; a filler in every sentence is not.',
      'A kind no has three parts: a reaction (qué pena), an es que with a reason, and an offer (¿y mañana?).',
      'React while the other person talks: ¿en serio? ¡qué bien! ¡no me digas! In Spanish talk, small noises show you are listening.',
      'Four idioms: echar una mano, ponerse las pilas, estar en las nubes, ir al grano. Say “tiene sentido,” not “hace sentido.”',
    ],
    words: [
      { term: 'qué pena', means: 'what a shame', say: 'keh PEH-nah' },
      { term: 'es que', means: 'the thing is', say: 'ehs keh' },
      { term: 'ya tengo planes', means: 'I already have plans', say: 'yah TEHN-goh PLAH-nehs' },
      { term: 'echar una mano', means: 'to lend a hand', say: 'eh-CHAHR OO-nah MAH-noh' },
      { term: 'ponerse las pilas', means: 'to get moving', say: 'poh-NEHR-seh lahs PEE-lahs' },
      { term: 'estar en las nubes', means: 'to be daydreaming', say: 'ehs-TAHR ehn lahs NOO-behs' },
      { term: 'ir al grano', means: 'to get to the point', say: 'eer ahl GRAH-noh' },
      { term: 'tiene sentido', means: 'it makes sense', say: 'TYEH-neh sehn-TEE-doh' },
      { term: 'solicitar', means: 'to apply for, to request', say: 'soh-lee-see-TAHR' },
      { term: '¿en serio?', means: 'seriously?', say: 'ehn SEH-ryoh' },
    ],
    homework: {
      deed: 'Record two minutes of real Spanish and log every filler and reaction',
      how: '1. Pick two minutes of a real Spanish conversation: a podcast, a vlog or an interview.\n2. Play it twice. Write down every filler (pues, bueno, a ver, o sea, es que) and every reaction you hear.\n3. Next to each, write its job: start, think, soften, correct or end.\n4. Choose three you will use this week, and write one sentence for each.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'span302-7',
    title: 'Practice: reading the map of the Spanish you hear',
    minutes: 12,
    goals: [
      'Work out an unfamiliar word from the region and the context',
      'Choose a neutral word or verb when you are not sure where you are',
      'Recognize the Spain and Latin America differences you have met so far',
    ],
    steps: [
      {
        say: 'Lesson 3 gave you the map. Today you read it. Hearing a new word, the first question is not “what does it mean?” but “where is this person from?”',
        board: {
          title: 'SPAN 302 · Lesson 7: Practice',
          lines: [
            'Hear a new word: ask where it is from',
            'Same thing, different word',
            'Safe words when you are not sure',
            'Ask the way a local would: ¿cómo lo dicen aquí?',
          ],
        },
      },
      {
        say: 'Start with everyday things. Many words change from place to place. Learn the pairs for what you meet most: your phone, your computer, a car, a juice.',
        board: {
          title: 'Mismo objeto, otra palabra',
          lines: [
            'phone: móvil (Spain) · celular (Latin America)',
            'computer: ordenador (Spain) · computadora',
            'car: coche (Spain) · carro or auto, by country',
            'juice: zumo (Spain) · jugo',
            'potato: patata (Spain) · papa',
          ],
        },
      },
      { phrase: { text: 'Mi celular no funciona.', say: 'mee seh-loo-LAHR noh foon-SYOH-nah', means: 'My cell phone does not work.' } },
      { phrase: { text: 'Mi móvil no funciona.', say: 'mee MOH-beel noh foon-SYOH-nah', means: 'My phone does not work. (Spain)' } },
      { say: 'Neither word is wrong. Móvil means movable and celular means cellular. Each region made a choice, and Spain’s is not the more correct one.' },
      { say: 'The rule for a learner is easy. When you are in a place, copy what people say there. When you are not sure, the world will understand either word.' },
      {
        check: {
          ask: 'You are in Mexico and a friend asks for your “celular.” What does she want?',
          replies: ['Your cell phone', 'Your cellar key', 'Your computer'],
          right: 0,
          why: 'Celular is the usual word for a cell phone in Latin America. In Spain it is móvil. Both are understood by most speakers.',
        },
      },
      {
        say: 'Grammar differs too. In much of Spain, people say “Hoy he comido” for something earlier today. In much of Mexico and Argentina it is “Hoy comí.”',
        board: {
          title: 'Hoy… (today)',
          lines: [
            'Spain, often: Hoy he llegado tarde.',
            'Mexico, Argentina, often: Hoy llegué tarde.',
            'Both mean: I arrived late today.',
            'You can use either and be understood',
          ],
        },
      },
      { speak: { text: 'Hoy llegué tarde.', say: 'oy yeh-GEH tahr-deh', means: 'I arrived late today.' } },
      { say: 'Listening matters more than choosing. You will hear both forms all the time, so train your ear for both and let your own mouth pick one.' },
      { say: 'A group again: Spain says “¿Queréis café?” to friends, Latin America “¿Quieren café?” In Mexico, vosotros sounds like a book or a film from Spain.' },
      { phrase: { text: '¿Queréis café?', say: 'keh-REH-ees kah-FEH', means: 'Do you all want coffee? (Spain)' } },
      { speak: { text: '¿Quieren café?', say: 'KYEH-rehn kah-FEH', means: 'Do you all want coffee? (Latin America)' } },
      {
        say: 'Now the dangerous verb. Coger, to take, is ordinary in Spain. In Mexico and Argentina it can be vulgar. Tomar is safe everywhere: tomar el autobús.',
        board: {
          title: 'Un verbo peligroso',
          lines: [
            'coger el autobús: fine in Spain',
            'In Mexico and Argentina, avoid coger',
            'Safe everywhere: tomar el autobús',
            'Other safe verbs: agarrar (Latin America), llevar',
          ],
        },
      },
      { speak: { text: 'Voy a tomar el autobús.', say: 'boy ah toh-MAHR ehl ow-toh-BOOS', means: 'I am going to take the bus.' } },
      { say: 'Sounds differ too. In much of Spain, z and c before e or i sound like th in “think.” In Latin America they sound like s. Both are normal.' },
      { say: 'In Argentina and Uruguay, ll and y often sound like sh: yo can sound like “sho.” Do not let it throw you. It is the same word.' },
      { say: 'Slang is the most local part. Guay in Spain, chido in Mexico and copado in Argentina all mean cool. Understand them first. Use them later, if ever.' },
      {
        check: {
          ask: 'You are not sure which country your guest is from. Which sentence is safe for “I take the bus”?',
          replies: ['Cojo el autobús.', 'Tomo el autobús.', 'Manejo el autobús.'],
          right: 1,
          why: 'Tomar is safe everywhere. Coger can be vulgar in parts of Latin America, and manejar means to drive.',
        },
      },
      {
        say: 'A good move is to ask. “¿Cómo se dice aquí?” or “¿Cómo lo dicen ustedes?” Nobody minds, and people love to teach you their word.',
      },
      { phrase: { text: '¿Cómo lo dicen aquí?', say: 'KOH-moh loh DEE-sehn ah-KEE', means: 'How do you say it here?' } },
      {
        lab: {
          title: 'Papers from three countries',
          at: 1,
          intro: 'Come over to the newsstand. Don Anselmo has papers from several countries. Work out each word using where it is from.',
          steps: [
            {
              do: 'Read a Madrid ad',
              ask: 'A Madrid ad says: “Se vende ordenador portátil.” What is for sale?',
              replies: ['A laptop computer', 'A suitcase', 'A telephone'],
              right: 0,
              why: 'Ordenador is Spain’s word for computer, and portátil is portable. In Latin America you would see computadora.',
            },
            {
              do: 'Read a Mexico City sign',
              ask: 'A Mexico City sign says: “Jugo de naranja, 30 pesos.” What does it sell?',
              replies: ['Orange juice', 'Orange cake', 'Orange jam'],
              right: 0,
              why: 'Jugo is the Latin American word for juice. In Spain the same sign would say zumo.',
            },
            {
              do: 'Hear a Buenos Aires friend',
              ask: 'A friend from Buenos Aires says: “Vos tenés que tomar el colectivo.” What is she saying?',
              replies: ['You have to take the bus', 'You have a ticket', 'You can take a taxi'],
              right: 0,
              why: 'Tenés que is vos for tienes que, and colectivo is the Buenos Aires word for a city bus.',
            },
            {
              do: 'Choose a safe word',
              ask: 'You are in a country you do not know and want to say “I take the train.” Which is safest?',
              replies: ['Cojo el tren.', 'Tomo el tren.', 'Manejo el tren.'],
              right: 1,
              why: 'Tomar is safe in every country. Coger can offend, and manejar means to drive.',
            },
          ],
          record: 'Write three words from this lesson and where each is used. Add one new pair you notice this week.',
          after: 'You read the map and chose your words. That is what a traveler with good Spanish does.',
        },
      },
      { translate: { ask: 'Write in Spanish: I am going to take the bus.', accept: ['Voy a tomar el autobús.', 'voy a tomar el autobús', 'voy a tomar el bus', 'tomo el autobús', 'voy a tomar el camión', 'voy a tomar el colectivo'], hint: 'voy a + tomar' } },
      { translate: { ask: 'Write in Spanish: How do you say it here?', accept: ['¿Cómo lo dicen aquí?', 'cómo lo dicen aquí', '¿cómo se dice aquí?', 'cómo se dice aquí', '¿cómo lo dicen ustedes?', '¿cómo lo decís acá?', '¿cómo lo dicen acá?'], hint: 'cómo + decir, plural' } },
      {
        listen: {
          text: 'Mi móvil no funciona.',
          ask: 'What is the problem?',
          replies: ['The computer is broken', 'The phone does not work', 'The car will not start'],
          right: 1,
          why: 'Móvil is a phone, and no funciona means does not work. It is most often Spain’s word.',
        },
      },
      {
        explain: {
          ask: 'You hear a word you do not know. In your own words, what do you do, step by step?',
          look: ['where', 'context', 'ask', 'neutral', 'copy'],
          model: 'I think about where the person is from, use the context to guess, and if I am still not sure I ask how they say it there. Until I know, I use a word that is safe everywhere, and I copy the local word.',
        },
      },
      { pause: '¿Preguntas? Any questions about a word you have heard that differs from the one you learned? Ask me.' },
    ],
    recap: [
      'When a word is new, ask where the speaker is from first. Móvil and celular, ordenador and computadora, zumo and jugo are the same things.',
      'Spain often says “he llegado,” and much of Mexico and Argentina “llegué,” for earlier today. Either is understood.',
      'Tomar is the safe verb for transport everywhere. Coger can be vulgar in Mexico and Argentina.',
      'Ask “¿cómo lo dicen aquí?” and copy what you hear. Locals enjoy teaching their words.',
    ],
    words: [
      { term: 'el móvil', means: 'the cell phone (Spain)', say: 'ehl MOH-beel' },
      { term: 'el celular', means: 'the cell phone (Latin America)', say: 'ehl seh-loo-LAHR' },
      { term: 'el ordenador', means: 'the computer (Spain)', say: 'ehl ohr-deh-nah-DOHR' },
      { term: 'la computadora', means: 'the computer (Latin America)', say: 'lah kohm-poo-tah-DOH-rah' },
      { term: 'el zumo', means: 'juice (Spain)', say: 'ehl SOO-moh' },
      { term: 'el jugo', means: 'juice (Latin America)', say: 'ehl HOO-goh' },
      { term: 'tomar', means: 'to take, to drink', say: 'toh-MAHR' },
      { term: 'el colectivo', means: 'city bus (Buenos Aires)', say: 'ehl koh-lehk-TEE-boh' },
      { term: 'aquí', means: 'here', say: 'ah-KEE' },
      { term: '¿cómo lo dicen aquí?', means: 'how do you say it here?', say: 'KOH-moh loh DEE-sehn ah-KEE' },
    ],
    homework: {
      deed: 'Make a two-column word map: Spain and Latin America',
      how: '1. Choose ten everyday things: a phone, a bus, a juice, a computer, a potato, a swimming pool and so on.\n2. Look each one up in a Spanish dictionary and note the word used in Spain and the word used in at least one Latin American country.\n3. Mark any word that differs, and any word that is rude somewhere.\n4. Say each pair aloud, and keep the page.',
      link: 'https://dle.rae.es',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'span302-8',
    title: 'Practice: keeping a conversation going',
    minutes: 13,
    goals: [
      'Ask open questions and follow-ups that make the other person talk',
      'Give an opinion with a reason, and disagree politely',
      'Change the topic and repair a mistake without stopping',
    ],
    steps: [
      {
        say: 'Lesson 4 gave you the moves of a conversation. Today we drill the hard part: keeping it going for minutes, not seconds.',
        board: {
          title: 'SPAN 302 · Lesson 8: Practice',
          lines: [
            'Open questions, not yes or no',
            'Follow-ups: ¿y por qué? ¿cómo así?',
            'Opinion plus reason, and polite disagreement',
            'Changing the topic and repairing',
          ],
        },
      },
      {
        say: 'A yes or no question gets one word. An open question gets a story. “¿Te gusta el cine?” gets “sí.” “¿Qué película te gustó?” gets a conversation.',
        board: {
          title: 'Preguntas abiertas',
          lines: [
            '¿Te gusta el cine? → sí (a dead end)',
            '¿Qué película viste últimamente?',
            '¿Cómo fue tu fin de semana?',
            '¿Por qué elegiste estudiar español?',
          ],
        },
      },
      { phrase: { text: '¿Qué película viste últimamente?', say: 'keh peh-LEE-koo-lah BEES-teh ool-tee-mah-MEHN-teh', means: 'What movie have you seen lately?' } },
      { say: 'Then follow up. “¿Y por qué?” works everywhere. “¿Cómo así?” is common in Colombia and “¿Y eso?” in Spain. All mean tell me more.' },
      { speak: { text: '¿Y por qué te gustó?', say: 'ee pohr KEH teh goos-TOH', means: 'And why did you like it?' } },
      { say: 'Balance matters. Aim to talk about half the time. One-word answers kill a chat, and so do speeches. Ask, listen, react, then add a little of your own.' },
      {
        say: 'Keep a simple rhythm for each turn: react, add one idea, then hand it back with a question.',
        board: {
          title: 'El equilibrio',
          lines: [
            'Ask → listen → react → add one idea',
            'Hand it back: ¿Y tú?',
            'About half and half',
            'Short turns, then give the floor',
          ],
        },
      },
      {
        check: {
          ask: 'Your partner says: “Fui a Oaxaca en abril.” Which follow-up keeps her talking?',
          replies: ['¿Fuiste en avión?', '¿Qué fue lo mejor del viaje?', 'Ah, ya.'],
          right: 1,
          why: 'It is open and invites a story. A yes or no question stops quickly, and “Ah, ya” asks for nothing.',
        },
      },
      {
        say: 'Opinions come next. You know “creo que” and “porque.” To disagree, soften first. “Entiendo, pero yo lo veo distinto” beats “No, estás equivocado.”',
        board: {
          title: 'Estar de acuerdo o no',
          lines: [
            'Creo que… porque…',
            'Tienes razón. · Estoy de acuerdo.',
            'No sé, yo lo veo distinto.',
            'Entiendo, pero… · Puede ser, pero…',
          ],
        },
      },
      { phrase: { text: 'Entiendo, pero yo lo veo distinto.', say: 'ehn-TYEHN-doh PEH-roh yoh loh BEH-oh dees-TEEN-toh', means: 'I understand, but I see it differently.' } },
      { speak: { text: 'Puede ser, pero creo que no.', say: 'PWEH-deh sehr PEH-roh KREH-oh keh noh', means: 'Maybe, but I don’t think so.' } },
      { say: 'Agreeing can be done badly. A string of “sí, sí, sí” is a polite wall. Add something: “Sí, y además…” or “Sí, a mí también me pasó.”' },
      {
        check: {
          ask: 'You disagree with a friend about a film. Which sentence disagrees without a fight?',
          replies: ['Estás equivocado.', 'Eso es una tontería.', 'Puede ser, pero yo lo veo distinto.'],
          right: 2,
          why: 'It admits her view before it gives yours. The first two attack the person and end the talk.',
        },
      },
      {
        say: 'To change the topic, announce it: “Por cierto, ¿has estado en México?” or “Cambiando de tema…” An announced turn feels smooth. A sudden one feels odd.',
      },
      { phrase: { text: 'Por cierto, ¿has viajado mucho?', say: 'pohr SYEHR-toh ahs byah-HAH-doh MOO-choh', means: 'By the way, have you traveled much?' } },
      { say: 'Another good move is to hand the talk back: “Y a ti, ¿qué te parece?” People remember the person who asked about them.' },
      { speak: { text: '¿Y a ti qué te parece?', say: 'ee ah tee keh teh pah-REH-seh', means: 'And what do you think?' } },
      { say: 'When you slip, do not stop. Say “perdón, quería decir…” and go on. Most mistakes take two seconds to repair and nobody remembers them.' },
      { phrase: { text: 'Perdón, quería decir ayer.', say: 'pehr-DOHN keh-REE-ah deh-SEER ah-YEHR', means: 'Sorry, I meant to say yesterday.' } },
      { say: 'Silence is fine. A two-second pause is thinking, not failure. If it feels long, use a filler like a ver, then go on.' },
      { say: 'Carry three questions into every chat: what do you do, what do you love, and what do you want to try next? They never run out.' },
      { say: 'And close the loop. Later, return to a story you heard: “Me dijiste que fuiste a Oaxaca. ¿Cómo era?” It shows you listened.' },
      {
        lab: {
          title: 'A three-minute chat',
          at: 2,
          intro: 'Come over to the tertulia table. Rosalía wants a real chat. Keep it going: ask, follow up, give an opinion, disagree, turn, repair.',
          steps: [
            {
              do: 'Ask an open question',
              ask: 'Rosalía just sat down. Which opening question will get her talking?',
              replies: ['¿Cómo fue tu día?', '¿Tienes hambre?', '¿Estás cansada?'],
              right: 0,
              why: 'Open questions ask for a story. The other two get one word each.',
            },
            {
              do: 'Follow up',
              ask: 'Rosalía says: “Hoy vi una película muy rara.” What do you say?',
              replies: ['Ah.', '¿Cómo así? ¿Rara por qué?', '¿Qué hora es?'],
              right: 1,
              why: 'A follow-up asks for more. “Ah” gives her nothing, and the time changes the subject by accident.',
            },
            {
              do: 'Disagree politely',
              ask: 'She says: “Las películas largas son siempre aburridas.” You disagree. What do you say?',
              replies: ['Eso no es verdad.', 'No sé, yo lo veo distinto: creo que cuentan mejor la historia.', 'Qué tontería.'],
              right: 1,
              why: 'It softens first, then gives a view with a reason. The others shut the door.',
            },
            {
              do: 'Turn the talk',
              ask: 'The topic has run dry. Which line moves on smoothly?',
              replies: ['Por cierto, ¿tú viajas mucho?', '¿Viajas?', 'Cambio, adiós.'],
              right: 0,
              why: 'Por cierto announces a new topic gently. A bare word or a goodbye feels abrupt.',
            },
            {
              do: 'Repair a slip',
              ask: 'You said “ayer” but meant “mañana.” What do you say?',
              replies: ['Nada.', 'Perdón, quería decir mañana.', 'Adiós, mañana.'],
              right: 1,
              why: 'A quick repair keeps going. Silence leaves the mistake hanging, and goodbye ends the chat.',
            },
          ],
          record: 'Write the five moves of this chat in order, with one line of Spanish for each.',
          after: 'Five moves, and the chat kept going. This is the skill behind a ten-minute conversation.',
        },
      },
      { translate: { ask: 'Write in Spanish: I understand, but I see it differently.', accept: ['Entiendo, pero yo lo veo distinto.', 'entiendo pero lo veo distinto', 'entiendo, pero lo veo de otra manera', 'entiendo pero yo lo veo diferente', 'entiendo, pero lo veo diferente'], hint: 'entiendo + pero + lo veo' } },
      { translate: { ask: 'Write in Spanish: Sorry, I meant to say tomorrow.', accept: ['Perdón, quería decir mañana.', 'perdón quería decir mañana', 'perdona, quería decir mañana', 'perdón, quise decir mañana', 'perdón, quiero decir mañana'], hint: 'perdón + quería decir' } },
      {
        listen: {
          text: 'Por cierto, ¿has viajado mucho?',
          ask: 'What does the speaker do?',
          replies: ['Says goodbye', 'Changes the topic to travel', 'Asks the time'],
          right: 1,
          why: 'Por cierto is by the way. It brings in a new topic, and the question is about travel.',
        },
      },
      {
        note: {
          prompt: 'Write three open questions you could ask a new Spanish speaker about their week, their town or their work.',
          example: '¿Cómo es tu ciudad? ¿Qué haces los fines de semana? ¿Qué te gusta de tu trabajo?',
        },
      },
      { pause: '¿Preguntas? Any questions about keeping a chat going? Ask me.' },
    ],
    recap: [
      'Open questions (¿qué…? ¿cómo…? ¿por qué…?) get stories. Follow up with ¿y por qué?, ¿cómo así? or ¿qué fue lo mejor?',
      'Give opinions with a reason (creo que… porque…), and disagree gently: puede ser, pero yo lo veo distinto.',
      'Announce a change of topic with por cierto or cambiando de tema. Repair slips quickly: perdón, quería decir…',
      'A ten-minute conversation is these moves again and again. Listen about as much as you talk.',
    ],
    words: [
      { term: 'últimamente', means: 'lately', say: 'ool-tee-mah-MEHN-teh' },
      { term: '¿cómo así?', means: 'how so? tell me more', say: 'KOH-moh ah-SEE' },
      { term: '¿y eso?', means: 'and why is that?', say: 'ee EH-soh' },
      { term: 'estar de acuerdo', means: 'to agree', say: 'ehs-TAHR deh ah-KWEHR-doh' },
      { term: 'distinto', means: 'different', say: 'dees-TEEN-toh' },
      { term: 'puede ser', means: 'maybe, it could be', say: 'PWEH-deh sehr' },
      { term: 'por cierto', means: 'by the way', say: 'pohr SYEHR-toh' },
      { term: 'cambiando de tema', means: 'changing the subject', say: 'kahm-BYAHN-doh deh TEH-mah' },
      { term: 'quería decir', means: 'I meant to say', say: 'keh-REE-ah deh-SEER' },
      { term: 'equivocado', means: 'wrong, mistaken', say: 'eh-kee-boh-KAH-doh' },
    ],
    homework: {
      deed: 'Run a five-minute practice chat and log your moves',
      how: '1. Find a practice partner: a language exchange partner, a Spanish-speaking friend, or a tutor. A voice message exchange also works.\n2. Prepare three open questions and two follow-ups.\n3. Talk for five minutes. Try one polite disagreement, one change of topic and one repair.\n4. Afterwards write which moves you used, and which you forgot. With an online partner, keep to the platform and share no private details.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'span302-9',
    title: 'On the job: the front desk of a clinic',
    minutes: 13,
    goals: [
      'Greet, register and schedule a Spanish-speaking patient at a front desk, in usted',
      'Spell a name, say a date and read a form without guessing',
      'Know the limits: no medical advice, urgent signs go to staff, interpreters for care',
    ],
    steps: [
      {
        say: 'Unit three is the job. Today you work the front desk of a clinic in the U.S. Many patients speak Spanish, and your first words set their mood.',
        board: {
          title: 'SPAN 302 · Lesson 9: Front desk',
          lines: [
            'Greet and register: name, birth date, insurance',
            'Spelling names, saying dates',
            'Forms and the waiting room',
            'Your limits: privacy, urgent signs, interpreters',
          ],
        },
      },
      { say: 'A front desk greets, collects information and schedules. It does not diagnose, advise or explain treatment. Know your lane, and say it kindly.' },
      {
        say: 'Always use usted here. Speak slowly, in short sentences, and smile. Patients are often worried, and a calm voice helps more than perfect grammar.',
        board: {
          title: 'Saludar y registrar',
          lines: [
            '¿En qué puedo ayudarle?',
            '¿Cómo se llama? ¿Cómo se escribe?',
            '¿Cuál es su fecha de nacimiento?',
            '¿Tiene seguro médico?',
          ],
        },
      },
      { phrase: { text: '¿En qué puedo ayudarle?', say: 'ehn keh PWEH-doh ah-yoo-DAHR-leh', means: 'How can I help you?' } },
      { speak: { text: '¿Tiene seguro médico?', say: 'TYEH-neh seh-GOO-roh MEH-dee-koh', means: 'Do you have health insurance?' } },
      { say: 'Phone numbers and addresses: ask for the digits one by one and read them back. Speakers often say digits in pairs, so ask again if you lose track.' },
      {
        say: 'Names matter, and many are new to you. Ask for the spelling and say the letters back. Spanish letter names are your tool.',
        board: {
          title: 'El alfabeto para nombres',
          lines: [
            'b = be · v = uve (or ve) · w = doble ve',
            'g = ge · h = hache · j = jota',
            'ñ = eñe · y = i griega · z = zeta',
            'q = cu · k = ka · x = equis',
          ],
        },
      },
      { phrase: { text: '¿Cómo se escribe su apellido?', say: 'KOH-moh seh ehs-KREE-beh soo ah-peh-YEE-doh', means: 'How do you spell your last name?' } },
      { say: 'Many people have two last names: a father’s and a mother’s. Ask which one the clinic should use first, or copy it exactly as it is on their card.' },
      { say: 'Dates come day first in most of the Spanish-speaking world: 04/07 is the fourth of July. A U.S. form wants month first. Slow down and ask.' },
      { phrase: { text: '¿Cuál es su fecha de nacimiento?', say: 'kwahl ehs soo FEH-chah deh nah-see-MYEHN-toh', means: 'What is your date of birth?' } },
      {
        check: {
          ask: 'A patient’s card from Mexico says 04/07/1985. Which date is that, read the way the card is written?',
          replies: ['April 7, 1985', 'July 4, 1985', 'July 4, 1958'],
          right: 1,
          why: 'Cards in most Spanish-speaking countries write day, month, year. A U.S. form wants month first, so you would write 07/04/1985.',
        },
      },
      {
        say: 'Then the instructions: fill in, sign, sit down, wait. Short commands in usted are polite when you add por favor.',
        board: {
          title: 'Frases del mostrador',
          lines: [
            'Llene este formulario, por favor.',
            'Firme aquí, por favor.',
            'Tome asiento, por favor.',
            'La doctora la atenderá en unos minutos.',
          ],
        },
      },
      { phrase: { text: 'Firme aquí, por favor.', say: 'FEER-meh ah-KEE pohr fah-BOHR', means: 'Please sign here.' } },
      { speak: { text: 'Tome asiento, por favor.', say: 'TOH-meh ah-SYEHN-toh pohr fah-BOHR', means: 'Please have a seat.' } },
      { say: 'Waits can be long, and a kind update helps: “Disculpe la espera. La doctora la atenderá pronto.” Never promise a time you cannot keep.' },
      { say: 'If you do not catch something, say so: “Perdone, ¿puede repetir más despacio?” A question costs seconds. A wrong name or date costs far more.' },
      { speak: { text: 'Perdone, ¿puede repetir más despacio?', say: 'pehr-DOH-neh PWEH-deh reh-peh-TEER mahs dehs-PAH-syoh', means: 'Sorry, can you repeat more slowly?' } },
      { say: 'Privacy comes first. In the U.S., what you learn about a patient is private. Do not talk about anyone where others can hear, in Spanish or English.' },
      {
        say: 'If the visit needs medical talk, ask for a qualified interpreter. You are not one, and a child or a relative is not a safe choice for care.',
        board: {
          title: 'Sus límites',
          lines: [
            'No diagnostique, no aconseje',
            'Urgent signs: get a nurse at once',
            'Care talk: a qualified interpreter',
            'Private information stays private',
          ],
        },
      },
      {
        check: {
          ask: 'A patient asks you which medicine to take for a headache. What should you say?',
          replies: ['Take what worked for your sister.', 'I cannot advise on that. I will ask the nurse to speak with you.', 'Nothing. Just smile.'],
          right: 1,
          why: 'A front desk does not give medical advice. You say so kindly and bring a nurse or clinician, with an interpreter if needed.',
        },
      },
      {
        lab: {
          title: 'A morning at the front desk',
          at: 0,
          intro: 'Come over to the demonstration table. It is a front desk today, and patients are arriving. Handle each as you would on a real morning.',
          steps: [
            {
              do: 'Greet the first patient',
              ask: 'A woman in her sixties walks up. How do you greet her?',
              replies: ['¿Qué quieres?', '¿En qué puedo ayudarle?', 'Hola, tía, ¿qué tal?'],
              right: 1,
              why: 'Usted and a clear offer to help. The others are rude or too casual for a front desk.',
            },
            {
              do: 'Take down a name',
              ask: 'She spells her name aloud: “ge, o, ene, zeta, a, ele, e, zeta.” What do you write?',
              replies: ['Gonzalo', 'González', 'Gómez'],
              right: 1,
              why: 'Ge, o, ene, zeta, a, ele, e, zeta spells G-O-N-Z-A-L-E-Z. Repeating it back would catch a mistake.',
            },
            {
              do: 'Write down a date',
              ask: 'She says: “El doce de octubre de mil novecientos ochenta y cinco.” What goes on a U.S. form?',
              replies: ['12/10/1985', '10/12/1985', '10/12/1958'],
              right: 1,
              why: 'October is month 10, so a U.S. form reads 10/12/1985. The first is the day-first order and the last turns the year around.',
            },
            {
              do: 'Hear an urgent sign',
              ask: 'A patient says she has chest pain and cannot breathe. What do you do?',
              replies: ['Ask her to fill in the form first', 'Get a nurse or clinician right away, and follow the clinic’s emergency steps', 'Tell her which pill to take'],
              right: 1,
              why: 'Urgent signs go to clinical staff at once. A front desk never waits on paperwork or gives advice in an emergency.',
            },
          ],
          record: 'Write the opening three lines you would say to every patient, in Spanish, in usted.',
          after: 'Good morning’s work. You welcomed, spelled, wrote the date and passed the urgent case on. That is the job.',
        },
      },
      { translate: { ask: 'Write in Spanish: How can I help you? (formal)', accept: ['¿En qué puedo ayudarle?', 'en qué puedo ayudarle', '¿en qué puedo ayudarlo?', '¿en qué le puedo ayudar?', '¿cómo puedo ayudarle?', '¿en qué puedo servirle?'], hint: 'en qué puedo + ayudar' } },
      { translate: { ask: 'Write in Spanish: Please sign here.', accept: ['Firme aquí, por favor.', 'firme aquí por favor', 'firme aquí', 'por favor, firme aquí', 'firme acá, por favor'], hint: 'firmar, as a formal command' } },
      {
        listen: {
          text: '¿Cuál es su fecha de nacimiento?',
          ask: 'What is the speaker asking for?',
          replies: ['Your phone number', 'Your date of birth', 'Your insurance card'],
          right: 1,
          why: 'Fecha de nacimiento is date of birth. Phone number would be número de teléfono, and insurance is seguro.',
        },
      },
      {
        note: {
          prompt: 'Write the short note you would hand to the nurse about one patient: name, language, why they came, and whether an interpreter is needed.',
          example: 'Ana González. Habla español. Dice que tiene dolor de garganta desde ayer. Necesita intérprete.',
        },
      },
      { pause: '¿Preguntas? Any questions about the front desk, or about what you may and may not do? Ask me.' },
    ],
    recap: [
      'A front desk welcomes, registers and schedules. Use usted, slow short sentences, and ask for spelling and repeat it back.',
      'Dates come day first in most Spanish-speaking countries, month first on U.S. forms. Say the month by name to be sure.',
      'Never diagnose or advise. Urgent signs go to a nurse at once, and care talk needs a qualified interpreter.',
      'What you learn about a patient is private. Keep it out of the waiting room.',
    ],
    words: [
      { term: 'el mostrador', means: 'the front desk, the counter', say: 'ehl mohs-trah-DOHR' },
      { term: 'la cita', means: 'the appointment', say: 'lah SEE-tah' },
      { term: 'el seguro médico', means: 'health insurance', say: 'ehl seh-GOO-roh MEH-dee-koh' },
      { term: 'el formulario', means: 'the form', say: 'ehl fohr-moo-LAH-ryoh' },
      { term: 'firmar', means: 'to sign', say: 'feer-MAHR' },
      { term: 'el apellido', means: 'the last name', say: 'ehl ah-peh-YEE-doh' },
      { term: 'la fecha de nacimiento', means: 'the date of birth', say: 'lah FEH-chah deh nah-see-MYEHN-toh' },
      { term: 'el intérprete', means: 'the interpreter', say: 'ehl een-TEHR-preh-teh' },
      { term: 'tome asiento', means: 'have a seat', say: 'TOH-meh ah-SYEHN-toh' },
      { term: 'la enfermera', means: 'the nurse', say: 'lah ehn-fehr-MEH-rah' },
    ],
    homework: {
      deed: 'Make a one-page Spanish front-desk sheet from a real patient form',
      how: '1. Find a Spanish-language patient information or registration form that a hospital or health department publishes online, or a Spanish health page such as MedlinePlus.\n2. Copy ten words or phrases from it: name, address, birth date, insurance and so on, with their meanings.\n3. Practice spelling your own full name aloud with the Spanish letter names, and record it on your phone.\n4. Keep the page and the recording. This is practice for a desk job, not medical advice.',
      link: 'https://medlineplus.gov/spanish/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'span302-10',
    title: 'On the job: a parent-teacher conference',
    minutes: 13,
    goals: [
      'Run a short conference with a Spanish-speaking parent: praise, concern, plan',
      'Say a concern about behavior, not about the child’s character',
      'Write a short note home and keep a child’s information private',
    ],
    steps: [
      {
        say: 'Today you are a teacher, tutor or coach, and a parent who speaks Spanish has come to talk. The meeting is short. Warmth and clarity win.',
        board: {
          title: 'SPAN 302 · Lesson 10: Conference',
          lines: [
            'Greet with usted, ask how they like to be called',
            'Three parts: something good, a concern, a plan',
            'Plain words, no jargon',
            'A note home, and keeping things private',
          ],
        },
      },
      { say: 'Begin with usted and ask how they would like to be called. “¿Cómo prefiere que la llame?” Some parents like a first name, others like señora.' },
      { phrase: { text: 'Gracias por venir.', say: 'GRAH-syahs pohr beh-NEER', means: 'Thank you for coming.' } },
      { say: 'Seat the parent beside you, not across a desk. A small act of equality changes the room, and it says you are on the same side.' },
      { speak: { text: '¿Cómo prefiere que la llame?', say: 'KOH-moh preh-FYEH-reh keh lah YAH-meh', means: 'How do you prefer that I call you? (to a woman)' } },
      {
        say: 'Use three parts. First something good and true. Then one concern. Then a plan you make together. Parents listen better after honest praise.',
        board: {
          title: 'La reunión en tres partes',
          lines: [
            '1. Algo bueno: Su hija lee con atención.',
            '2. Una preocupación: Le cuesta terminar la tarea.',
            '3. Un plan: ¿Qué podemos hacer juntos?',
            'Fecha: Hablamos de nuevo en dos semanas.',
          ],
        },
      },
      { phrase: { text: 'Su hija lee con mucha atención.', say: 'soo EE-hah LEH-eh kohn MOO-chah ah-tehn-SYOHN', means: 'Your daughter reads with great attention.' } },
      { say: 'State the concern about what the child does, not what the child is. “Le cuesta terminar la tarea” helps. “Es perezoso” is a label and closes the door.' },
      { phrase: { text: 'Le cuesta terminar la tarea.', say: 'leh KWEHS-tah tehr-mee-NAHR lah tah-REH-ah', means: 'It is hard for him to finish his homework.' } },
      {
        check: {
          ask: 'Which sentence states a concern about behavior, without labeling the child?',
          replies: ['Su hijo es muy flojo.', 'A su hijo le cuesta terminar la tarea.', 'Su hijo no sirve para esto.'],
          right: 1,
          why: 'It names what happens and leaves room for a plan. Flojo means lazy, and “no sirve” says he is no good: both are labels.',
        },
      },
      {
        say: 'A few school words. The names change by country, so listen to the parent’s own word and use it back.',
        board: {
          title: 'Palabras de la escuela',
          lines: [
            'la tarea = homework',
            'las notas, las calificaciones = grades',
            'el maestro, la maestra = teacher (also profesor)',
            'la reunión de padres = parent meeting',
            'el boletín = report card',
          ],
        },
      },
      { say: 'Now the plan. Ask the parent, do not tell. “¿Qué podemos hacer en casa y en clase?” Parents know their child, and a shared plan works better.' },
      { speak: { text: '¿Qué podemos hacer juntos?', say: 'keh poh-DEH-mohs ah-SEHR HOON-tohs', means: 'What can we do together?' } },
      { phrase: { text: 'Hablamos de nuevo en dos semanas.', say: 'ah-BLAH-mohs deh NWEH-boh ehn dohs seh-MAH-nahs', means: 'We will talk again in two weeks.' } },
      { say: 'Listen more than you talk. Pauses are fine. A parent may need a moment to put a worry into words, even in their first language.' },
      { say: 'A parent may ask what you cannot answer, like a grade policy. Say “Voy a averiguarlo y le aviso,” then really do it.' },
      { speak: { text: 'Voy a averiguarlo y le aviso.', say: 'boy ah ah-beh-ree-GWAHR-loh ee leh ah-BEE-soh', means: 'I will find out and let you know.' } },
      { say: 'Check understanding without a quiz. Do not ask “¿Entiende?” It sounds like a test. Ask: “¿Hay algo que quiera que le explique otra vez?”' },
      { say: 'Do not ask a child to translate your concerns to a parent. Ask the school for an interpreter. A child’s information is private to the family.' },
      {
        check: {
          ask: 'You want to be sure a parent followed you. Which question is best?',
          replies: ['¿Entiende?', '¿Hay algo que quiera que le explique otra vez?', '¿Me oye bien?'],
          right: 1,
          why: 'It makes asking easy and puts the burden on you. “¿Entiende?” sounds like a test, and “¿Me oye bien?” asks about hearing.',
        },
      },
      {
        say: 'Finish with a short note home. Three sentences: the good, the plan, the next date. Use “Estimada familia” and sign with your name and the school.',
        board: {
          title: 'Una nota a casa',
          lines: [
            'Estimada familia Pérez:',
            'Ana lee muy bien. Estamos trabajando en la tarea.',
            'Vamos a hablar de nuevo el 14 de marzo.',
            'Atentamente, Prof. Ruiz',
          ],
        },
      },
      {
        lab: {
          title: 'A conference at the tertulia table',
          at: 2,
          intro: 'Come over to the tertulia table. Rosalía plays a mother who has just sat down. Run the conference: greet, praise, concern, plan.',
          steps: [
            {
              do: 'Greet her',
              ask: 'She sits down. What do you say first?',
              replies: ['Buenas tardes, señora Pérez. Gracias por venir.', '¿Qué pasó con su hija?', 'Hola, mamá.'],
              right: 0,
              why: 'A formal greeting and thanks set a respectful tone. The second starts with a problem, and the third is too familiar.',
            },
            {
              do: 'Start with something good',
              ask: 'Which first sentence is a good opening?',
              replies: ['Su hija tiene problemas.', 'Su hija es muy lenta.', 'Su hija participa mucho en clase.'],
              right: 2,
              why: 'True praise first makes the rest easier to hear. The others begin with a problem or a label.',
            },
            {
              do: 'Give the concern',
              ask: 'Now the concern. Which is best?',
              replies: ['Le cuesta terminar la tarea.', 'Es una niña floja.', 'Nunca hace nada.'],
              right: 0,
              why: 'It describes what happens. “Floja” is a label, and “nunca hace nada” is untrue and harsh.',
            },
            {
              do: 'Make a plan',
              ask: 'How do you move to the plan?',
              replies: ['Tiene que obligarla.', '¿Qué podemos hacer juntos en casa y en clase?', 'No hay nada que hacer.'],
              right: 1,
              why: 'Asking invites her ideas and shares the work. The others give orders or give up.',
            },
          ],
          record: 'Write one good thing, one concern and one plan for a real student, in Spanish.',
          after: 'Good, true and clear: that is how a conference earns trust. Parents remember how they felt.',
        },
      },
      { translate: { ask: 'Write in Spanish: Thank you for coming.', accept: ['Gracias por venir.', 'gracias por venir', 'gracias por haber venido', 'muchas gracias por venir', 'gracias por su visita'], hint: 'gracias por + infinitive' } },
      { translate: { ask: 'Write in Spanish: What can we do together?', accept: ['¿Qué podemos hacer juntos?', 'qué podemos hacer juntos', '¿qué podemos hacer juntas?', '¿qué podemos hacer juntos en casa?', '¿qué podemos hacer nosotros juntos?'], hint: 'qué + podemos + hacer' } },
      {
        listen: {
          text: 'Su hijo participa mucho en clase.',
          ask: 'What is the speaker telling the parent?',
          replies: ['Her son is late', 'Her son takes part a lot in class', 'Her son needs a tutor'],
          right: 1,
          why: 'Participa mucho en clase is takes part a lot in class: good news, the best way to start.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how do you run a short conference with a parent, and what do you avoid?',
          look: ['good', 'concern', 'plan', 'usted', 'label'],
          model: 'I greet the parent with usted, start with something true and good, state one concern about behavior, and make a plan together with a date. I avoid labels, jargon and asking the child to translate.',
        },
      },
      { pause: '¿Preguntas? Any questions about a hard conference you have been in or have heard of? Ask me.' },
    ],
    recap: [
      'Use three parts: something good and true, one concern about what the child does, and a plan made together with a date.',
      'Avoid labels like flojo. Say “le cuesta terminar la tarea,” which names what happens and leaves room for help.',
      'Check understanding with “¿Hay algo que quiera que le explique otra vez?” and get an interpreter instead of using the child.',
      'A short note home in three sentences: the good, the plan, the next date. A child’s information is private to the family.',
    ],
    words: [
      { term: 'gracias por venir', means: 'thank you for coming', say: 'GRAH-syahs pohr beh-NEER' },
      { term: 'la tarea', means: 'homework', say: 'lah tah-REH-ah' },
      { term: 'las notas', means: 'grades', say: 'lahs NOH-tahs' },
      { term: 'el maestro', means: 'the teacher', say: 'ehl mah-EHS-troh' },
      { term: 'la reunión', means: 'the meeting', say: 'lah reh-oo-NYOHN' },
      { term: 'le cuesta', means: 'it is hard for him or her', say: 'leh KWEHS-tah' },
      { term: 'participar', means: 'to take part', say: 'pahr-tee-see-PAHR' },
      { term: 'la preocupación', means: 'the concern', say: 'lah preh-oh-koo-pah-SYOHN' },
      { term: 'el plan', means: 'the plan', say: 'ehl plahn' },
      { term: 'estimada familia', means: 'dear family', say: 'ehs-tee-MAH-dah fah-MEE-lyah' },
    ],
    homework: {
      deed: 'Write a short note home in Spanish and a one-minute spoken version',
      how: '1. Invent a learner, or base one loosely on a student you tutor, coach or babysit. Use no real name, grade or private detail.\n2. Write a three-sentence note in Spanish: one good thing, one concern about what the learner does, and the next date.\n3. Record yourself saying the praise and the plan in 60 seconds.\n4. If you can, ask a Spanish speaker to read it and tell you if it sounds warm.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'span302-11',
    title: 'On the job: the counter, the complaint and the phone',
    minutes: 13,
    goals: [
      'Take and repeat back an order, give a price and a change, in usted',
      'Handle a complaint in four steps: listen, apologize, solve, confirm',
      'Answer a business call and send a short written confirmation',
    ],
    steps: [
      {
        say: 'Today you work a counter at a shop or café where many customers speak Spanish. The job is fast, kind and exact.',
        board: {
          title: 'SPAN 302 · Lesson 11: The counter',
          lines: [
            'Take an order, say the price, give change',
            'Repeat it back to be sure',
            'A complaint in four steps',
            'The phone, and a written confirmation',
          ],
        },
      },
      { say: 'Greet with usted and a smile. “Buenos días, ¿qué desea?” or “¿En qué puedo ayudarle?” Then listen. Most mistakes are listening mistakes.' },
      {
        say: 'Here is the counter’s own Spanish. You will say these sentences all day, so learn them cold.',
        board: {
          title: 'En el mostrador',
          lines: [
            '¿Qué desea? · ¿Algo más?',
            'Son doce con cincuenta.',
            '¿Efectivo o tarjeta?',
            'Aquí tiene su cambio. · Que tenga buen día.',
          ],
        },
      },
      { phrase: { text: 'Son doce con cincuenta.', say: 'sohn DOH-seh kohn seen-KWEHN-tah', means: 'That is twelve fifty.' } },
      { say: 'In some places people say “doce con cincuenta,” in others “doce cincuenta.” Both are understood. Say the price slowly and show it on the screen.' },
      { speak: { text: '¿Efectivo o tarjeta?', say: 'eh-fehk-TEE-boh oh tahr-HEH-tah', means: 'Cash or card?' } },
      { say: 'End a sale warmly: “Que tenga buen día.” Customers often answer “Igualmente,” which means likewise. Small words, but people remember them.' },
      { say: 'Repeat the order back before you ring it up. It prevents most errors, and customers like to feel heard.' },
      { phrase: { text: 'Entonces, dos cafés y un pan, ¿correcto?', say: 'ehn-TOHN-sehs dohs kah-FEHS ee oon pahn kohr-REHK-toh', means: 'So, two coffees and a roll, correct?' } },
      {
        check: {
          ask: 'A customer orders: “Dos cafés con leche y un pan.” What do you say next?',
          replies: ['Son doce con cincuenta. Pague aquí.', 'Entonces, dos cafés con leche y un pan, ¿correcto?', '¿Qué más quiere?'],
          right: 1,
          why: 'Repeating the order back catches errors before you charge. The others skip the check, and the third is abrupt.',
        },
      },
      {
        say: 'A complaint is a chance. Use four steps. Listen without interrupting. Say sorry. Offer a fix. Check the customer is satisfied.',
        board: {
          title: 'Una queja, cuatro pasos',
          lines: [
            '1. Escuche sin interrumpir',
            '2. Lo siento mucho.',
            '3. Lo que sí puedo hacer es…',
            '4. ¿Así queda bien?',
          ],
        },
      },
      { phrase: { text: 'Lo siento mucho. Vamos a resolverlo.', say: 'loh SYEHN-toh MOO-choh BAH-mohs ah reh-sohl-BEHR-loh', means: 'I am very sorry. We will fix it.' } },
      { speak: { text: 'Lo que sí puedo hacer es cambiarlo.', say: 'loh keh see PWEH-doh ah-SEHR ehs kahm-BYAHR-loh', means: 'What I can do is exchange it.' } },
      { say: 'Notice “lo que sí puedo hacer.” It turns a no into an offer. Avoid “no se puede” alone, and never blame the customer: not “usted pidió mal.”' },
      {
        check: {
          ask: 'A customer says the sandwich is cold. Which response follows the four steps?',
          replies: ['Eso no es mi culpa.', 'Lo siento mucho. Le cambio el sándwich ahora mismo, ¿está bien?', 'No se puede cambiar.'],
          right: 1,
          why: 'It apologizes, offers a fix and checks. The first blames someone else, and the third closes the door.',
        },
      },
      {
        say: 'On the phone use the formal line. Say who you are, then offer help. Write numbers down, repeat them, and spell names with lesson nine’s letters.',
        board: {
          title: 'Por teléfono',
          lines: [
            'Café Sol, buenos días, le habla Ana.',
            '¿En qué puedo ayudarle?',
            'Un momento, por favor.',
            '¿Me da su número de teléfono?',
          ],
        },
      },
      { phrase: { text: 'Café Sol, le habla Ana.', say: 'kah-FEH sohl leh AH-blah AH-nah', means: 'Café Sol, Ana speaking.' } },
      { say: 'Words differ by country: a straw is pajita in Spain and popote in Mexico. If a customer says a word you do not know, ask: “¿Cómo lo llama usted?”' },
      { speak: { text: 'Un momento, por favor.', say: 'oon moh-MEHN-toh pohr fah-BOHR', means: 'One moment, please.' } },
      { say: 'Never leave a customer waiting in silence. Say what you are doing: “Estoy revisando su pedido.” Words fill the wait and ease the worry.' },
      {
        say: 'End with something in writing when the case needs it: a short message that says what was agreed. Clear writing prevents the next complaint.',
        board: {
          title: 'Mensaje de confirmación',
          lines: [
            'Estimada señora Vega:',
            'Su pedido llegará el jueves.',
            'Si tiene alguna pregunta, escríbanos.',
            'Atentamente, Café Sol',
          ],
        },
      },
      {
        lab: {
          title: 'A busy hour at the counter',
          at: 1,
          intro: 'Come over to the newsstand. Don Anselmo has turned it into a shop counter. Customers are lining up. Serve them well.',
          steps: [
            {
              do: 'Greet the first customer',
              ask: 'A man steps up. Which greeting is best?',
              replies: ['Buenos días, ¿qué desea?', '¿Qué quieres?', 'Dime.'],
              right: 0,
              why: 'It is formal, warm and clear. The others are blunt.',
            },
            {
              do: 'Give the price',
              ask: 'The total is $9.75 and he has a $10 bill. What do you say?',
              replies: ['Aquí tiene su cambio.', 'Son nueve con setenta y cinco. Aquí tiene su cambio de veinticinco centavos.', 'Gracias.'],
              right: 1,
              why: 'It says the price and the change. Silence or “gracias” alone leaves the customer unsure.',
            },
            {
              do: 'Handle a complaint',
              ask: 'A woman says her order is wrong. What do you say first?',
              replies: ['Usted pidió otra cosa.', 'Lo siento mucho. ¿Qué pasó exactamente?', 'No es mi problema.'],
              right: 1,
              why: 'An apology and a question show you listen. The others blame or dismiss her.',
            },
            {
              do: 'Take a call',
              ask: 'The phone rings. How do you answer?',
              replies: ['Dígame.', 'Café Sol, buenos días, le habla Ana. ¿En qué puedo ayudarle?', 'Aló, ¿quién es?'],
              right: 1,
              why: 'It names the business and you, then offers help. The others do not name the business or you. “Dígame” or “Aló” alone is fine for a private call.',
            },
          ],
          record: 'Write your own greeting for answering the phone at a business, in Spanish.',
          after: 'Orders right, change right, a complaint calmed and a call answered. That is a good hour.',
        },
      },
      { translate: { ask: 'Write in Spanish: Cash or card?', accept: ['¿Efectivo o tarjeta?', 'efectivo o tarjeta', '¿en efectivo o con tarjeta?', '¿paga en efectivo o con tarjeta?', '¿en efectivo o tarjeta?'], hint: 'efectivo + o + tarjeta' } },
      { translate: { ask: 'Write in Spanish: I am very sorry. We will fix it.', accept: ['Lo siento mucho. Vamos a resolverlo.', 'lo siento mucho vamos a resolverlo', 'lo siento mucho, vamos a arreglarlo', 'lo siento mucho, lo vamos a resolver', 'lo siento mucho. vamos a arreglarlo'], hint: 'lo siento mucho + vamos a' } },
      {
        listen: {
          text: 'Son doce con cincuenta. ¿Efectivo o tarjeta?',
          ask: 'What does the cashier want to know?',
          replies: ['If you need a bag', 'How you will pay', 'What you would like to order'],
          right: 1,
          why: 'Son doce con cincuenta is the price and efectivo o tarjeta is how you will pay: cash or card.',
        },
      },
      {
        note: {
          prompt: 'Write three sentences you would say to a customer who is upset: an apology, an offer and a check.',
          example: 'Lo siento mucho. Lo que sí puedo hacer es cambiarlo ahora. ¿Así queda bien?',
        },
      },
      { pause: '¿Preguntas? Any questions about the counter, the phone or a hard customer? Ask me.' },
    ],
    recap: [
      'At the counter: greet in usted, listen, repeat the order back, say the price clearly, and give the change with its amount.',
      'A complaint takes four steps: listen, say lo siento mucho, offer lo que sí puedo hacer es…, and check ¿así queda bien?',
      'Answer the phone with the business, your name and an offer of help. Write down numbers and repeat them.',
      'A short written confirmation, with what was agreed, prevents the next problem.',
    ],
    words: [
      { term: '¿qué desea?', means: 'what would you like?', say: 'keh deh-SEH-ah' },
      { term: '¿algo más?', means: 'anything else?', say: 'AHL-goh mahs' },
      { term: 'el cambio', means: 'the change', say: 'ehl KAHM-byoh' },
      { term: 'efectivo', means: 'cash', say: 'eh-fehk-TEE-boh' },
      { term: 'la tarjeta', means: 'the card', say: 'lah tahr-HEH-tah' },
      { term: 'la queja', means: 'the complaint', say: 'lah KEH-hah' },
      { term: 'resolver', means: 'to solve, to fix', say: 'reh-sohl-BEHR' },
      { term: 'el pedido', means: 'the order', say: 'ehl peh-DEE-doh' },
      { term: 'le habla', means: 'this is … speaking', say: 'leh AH-blah' },
      { term: 'un momento', means: 'one moment', say: 'oon moh-MEHN-toh' },
    ],
    homework: {
      deed: 'Script and record a three-part customer service call in Spanish',
      how: '1. Read the returns or help page of a store that publishes one in Spanish, and note ten words.\n2. Write a short script for a customer call: your greeting, an apology and an offer, and a confirmation sentence.\n3. Record yourself playing both the customer and the worker, about two minutes in total.\n4. Write the three-sentence confirmation message the worker would send afterwards. Keep the script and the recording.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'span302-12',
    title: 'On the job: meetings, messages and knowing your limit',
    minutes: 13,
    goals: [
      'Set up a meeting and confirm it in writing, in a formal and friendly way',
      'Use titles, times and numbers the way colleagues expect',
      'Say what your Spanish can do, and when to bring in a professional translator',
    ],
    steps: [
      {
        say: 'Today you work beside Spanish-speaking colleagues. There is a meeting to arrange, a message to write and a limit you must be honest about.',
        board: {
          title: 'SPAN 302 · Lesson 12: Colleagues',
          lines: [
            'Proposing and confirming a meeting',
            'Titles, times and numbers',
            'A formal message that sounds warm',
            'Your level, and when to call a translator',
          ],
        },
      },
      { say: 'In many Spanish-speaking workplaces a meeting starts with people. A minute about family, the weekend or the trip is part of the work, not wasted time.' },
      {
        say: 'To set a time, offer one and ask. It is polite and quick, and it lets the other person say yes or suggest another.',
        board: {
          title: 'Proponer una reunión',
          lines: [
            '¿Le parece bien el jueves a las diez?',
            '¿Qué día le viene mejor?',
            'Quedamos el jueves a las 10:00.',
            'Le confirmo por mensaje.',
          ],
        },
      },
      { phrase: { text: '¿Le parece bien el jueves a las diez?', say: 'leh pah-REH-seh byehn ehl HWEH-behs ah lahs dyehs', means: 'Does Thursday at ten suit you?' } },
      { speak: { text: '¿Qué día le viene mejor?', say: 'keh DEE-ah leh BYEH-neh meh-HOHR', means: 'Which day suits you better?' } },
      { say: 'Time zones: Spain, Mexico and Argentina are in different zones. Give the time and the city: “a las diez, hora de Madrid.” It prevents missed calls.' },
      {
        say: 'Numbers need care. Spain writes 1.500,50: a period for thousands, a comma for decimals. Mexico and the U.S. write 1,500.50. Check any money.',
      },
      {
        check: {
          ask: 'A colleague writes: “Quedamos el jueves a las 15:00.” What is arranged?',
          replies: ['Thursday at 3 in the morning', 'Thursday at 3 in the afternoon', 'Thursday at 5 in the afternoon'],
          right: 1,
          why: 'Quedamos is we agree to meet, and 15:00 is the 24-hour clock: 3 PM. Written times often use 24 hours, and 03:00 would be the morning.',
        },
      },
      {
        say: 'Titles matter, especially in writing. In much of Latin America people use professional titles with a surname. Ask, or copy how they sign.',
        board: {
          title: 'Títulos y tratamiento',
          lines: [
            'señor, señora + surname',
            'doctor, doctora · ingeniero, ingeniera',
            'licenciado, licenciada (common in Mexico)',
            'don, doña + first name: warm and respectful',
          ],
        },
      },
      {
        say: 'A work message opens and closes in a set way. Open with a greeting and the name. Close with “Quedo atento a su respuesta” or “Saludos cordiales.”',
        board: {
          title: 'Un mensaje formal',
          lines: [
            'Buenos días, señora Vega:',
            'Le escribo para confirmar la reunión del jueves.',
            'Quedo atento a su respuesta.',
            'Saludos cordiales, Daniel Ruiz',
          ],
        },
      },
      { phrase: { text: 'Quedo atento a su respuesta.', say: 'KEH-doh ah-TEHN-toh ah soo rehs-PWEHS-tah', means: 'I look forward to your reply. (a man writing)' } },
      { speak: { text: 'Saludos cordiales.', say: 'sah-LOO-dohs kohr-DYAH-lehs', means: 'Kind regards.' } },
      { phrase: { text: 'Hablo español a nivel intermedio.', say: 'AH-bloh ehs-pah-NYOHL ah nee-BEHL een-tehr-MEH-dyoh', means: 'I speak Spanish at an intermediate level.' } },
      { say: 'Be honest about your level. People help more when they know where you are. Claiming too much ends in confusion, and claiming too little sounds shy.' },
      { say: 'A woman writing says “Quedo atenta.” The word atento or atenta agrees with the writer. Small, and people notice when it is right.' },
      { say: 'When you do not follow, ask for it in writing: “¿Podría escribírmelo?” Colleagues respect that. It beats guessing at a deadline or a price.' },
      { phrase: { text: '¿Podría escribírmelo, por favor?', say: 'poh-DREE-ah ehs-kree-BEER-meh-loh pohr fah-BOHR', means: 'Could you write it for me, please?' } },
      { speak: { text: '¿Podría escribírmelo, por favor?', say: 'poh-DREE-ah ehs-kree-BEER-meh-loh pohr fah-BOHR', means: 'Could you write it for me, please?' } },
      { say: 'Recap every meeting: “Entonces, quedamos así: yo envío el informe el lunes y usted lo revisa el miércoles.” A spoken summary prevents mix-ups.' },
      {
        say: 'Know your level and say it: “Hablo español a nivel intermedio.” For contracts, medical or legal papers, use a professional translator.',
        board: {
          title: 'Su límite',
          lines: [
            'Say your level honestly',
            'Everyday talk: fine',
            'Contracts, health, law: a professional',
            'Mistakes there can harm real people',
          ],
        },
      },
      {
        check: {
          ask: 'Your manager hands you a contract in Spanish and asks you to “just read it quickly” for a client. What is the right move?',
          replies: ['Translate it from memory and sign off', 'Say it needs a professional translator, and offer to help find one', 'Skip the hard words'],
          right: 1,
          why: 'Contracts have legal weight, and a small error can cost real money. Everyday Spanish is not the same as a professional translation.',
        },
      },
      {
        lab: {
          title: 'Setting up the meeting',
          at: 0,
          intro: 'Come over to the demonstration table. A colleague from the Madrid office needs to schedule a call. Handle the messages and the meeting.',
          steps: [
            {
              do: 'Propose a time',
              ask: 'Your colleague is senior and you have not met. Which message proposes a time?',
              replies: ['¿Te viene bien el jueves?', '¿Le parece bien el jueves a las diez?', 'Jueves, a las diez, ¿ok?'],
              right: 1,
              why: 'Usted, a clear time and a question. The first is tú for a stranger, and the third is too abrupt.',
            },
            {
              do: 'Read her answer',
              ask: 'She replies: “Mejor el viernes a las 16:00.” When is the meeting?',
              replies: ['Friday at 4 PM', 'Friday at 6 AM', 'Thursday at 4 PM'],
              right: 0,
              why: 'Viernes is Friday, and 16:00 on the 24-hour clock is 4 PM.',
            },
            {
              do: 'Close the message',
              ask: 'Which closing is right for a formal work message?',
              replies: ['Chao.', 'Quedo atento a su respuesta. Saludos cordiales.', 'Nos vemos, tío.'],
              right: 1,
              why: 'A formal closing keeps the tone professional. Chao and tío are for friends.',
            },
            {
              do: 'Know your limit',
              ask: 'She sends a legal agreement and asks if you can check the Spanish. What do you say?',
              replies: ['Sure, I will fix everything.', 'Mi español no es de nivel profesional para un contrato. Recomiendo un traductor.', 'I will use an app and send it.'],
              right: 1,
              why: 'Being honest about your level protects everyone. A contract needs a professional translator.',
            },
          ],
          record: 'Write the two-line message you would send to propose a call to someone you have not met.',
          after: 'Time set, message closed and the limit honored. That is professional Spanish.',
        },
      },
      { translate: { ask: 'Write in Spanish: Which day suits you better?', accept: ['¿Qué día le viene mejor?', 'qué día le viene mejor', '¿qué día le conviene más?', 'qué día le conviene más', '¿qué día le parece mejor?', '¿qué día le va mejor?'], hint: 'qué día + le viene' } },
      { translate: { ask: 'Write in Spanish: Could you write it for me, please?', accept: ['¿Podría escribírmelo, por favor?', 'podría escribírmelo por favor', '¿me lo podría escribir, por favor?', '¿puede escribírmelo, por favor?', '¿podría escribirlo para mí, por favor?'], hint: 'podría + escribir + me lo' } },
      {
        listen: {
          text: 'Quedamos el viernes a las cuatro de la tarde.',
          ask: 'What was agreed?',
          replies: ['Friday at 4 in the afternoon', 'Friday at 4 in the morning', 'Thursday at 4 in the afternoon'],
          right: 0,
          why: 'El viernes is Friday and las cuatro de la tarde is four in the afternoon.',
        },
      },
      {
        explain: {
          ask: 'In your own words: what makes a work message in Spanish sound professional, and when should you call a translator?',
          look: ['usted', 'greeting', 'closing', 'contract', 'translator'],
          model: 'I use usted, a greeting with the name, a clear request, and a polite closing like saludos cordiales. When the text is a contract or a medical or legal paper I say my level honestly and ask for a professional translator.',
        },
      },
      { pause: '¿Preguntas? Any questions about work messages, titles or what to take on? Ask me.' },
    ],
    recap: [
      'Propose a meeting with usted and a question: ¿le parece bien el jueves a las diez? Confirm in writing: quedamos el jueves a las 10:00.',
      'Mind the details: the 24-hour clock, a decimal comma in Spain and a point in Mexico, and titles with surnames.',
      'A formal message opens with a greeting and name, and closes with quedo atento a su respuesta and saludos cordiales.',
      'Say your level honestly. Everyday Spanish is for everyday work. Contracts, health and law need a professional translator.',
    ],
    words: [
      { term: 'la reunión', means: 'the meeting', say: 'lah reh-oo-NYOHN' },
      { term: 'quedar', means: 'to arrange to meet, to agree', say: 'keh-DAHR' },
      { term: 'le parece bien', means: 'does it suit you', say: 'leh pah-REH-seh byehn' },
      { term: 'confirmar', means: 'to confirm', say: 'kohn-feer-MAHR' },
      { term: 'quedo atento', means: 'I look forward to your reply', say: 'KEH-doh ah-TEHN-toh' },
      { term: 'saludos cordiales', means: 'kind regards', say: 'sah-LOO-dohs kohr-DYAH-lehs' },
      { term: 'el nivel', means: 'the level', say: 'ehl nee-BEHL' },
      { term: 'el traductor', means: 'the translator', say: 'ehl trah-dook-TOHR' },
      { term: 'el contrato', means: 'the contract', say: 'ehl kohn-TRAH-toh' },
      { term: 'por escrito', means: 'in writing', say: 'pohr ehs-KREE-toh' },
    ],
    homework: {
      deed: 'Send a real meeting message in Spanish and write a three-line summary',
      how: '1. Choose a real or practice partner: a language exchange partner, a Spanish teacher or a Spanish-speaking friend.\n2. Write and send a short formal message that proposes a time for a 15-minute chat, with a greeting, a question and a closing.\n3. After the chat, write a three-line summary in Spanish of what you agreed, with the date and time in the 24-hour clock.\n4. Keep the sent message and the summary.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'span302-13',
    title: 'Project: plan your recorded conversation',
    minutes: 13,
    goals: [
      'Choose a partner, a register, three topics and a date for a ten-minute conversation',
      'Ask permission to record, in Spanish, and make a help card of your tools',
      'Set goals you can measure, so you know afterward whether you reached them',
    ],
    steps: [
      {
        say: 'Four lessons, one project: a recorded ten-minute conversation in Spanish with a real person. You keep the recording and notes. Today we plan.',
        board: {
          title: 'SPAN 302 · Lesson 13: Plan',
          lines: [
            'The project: a ten-minute conversation, recorded',
            '13 Plan · 14 Do it · 15 Check it · 16 Show it',
            'Everything from units 1 to 3 goes into it',
            'Homework each time: that step, in real life',
          ],
        },
      },
      { say: 'A good project is small enough to finish and real enough to matter. Yours: ten minutes, one partner, one recording and one page of notes.' },
      {
        say: 'Four decisions make the plan. Who you will talk to, when, about what, and how you will record. Write each one down before you do anything else.',
        board: {
          title: 'Cuatro decisiones',
          lines: [
            'Quién: a real Spanish speaker, or a tutor',
            'Cuándo: a date and time on your calendar',
            'De qué: three topics you have words for',
            'Cómo: a phone recording, with permission',
          ],
        },
      },
      { say: 'Who? A tutor, a language exchange partner, a Spanish-speaking classmate, coworker or neighbor. Online, use your first name only and meet by video.' },
      { phrase: { text: 'Busco a alguien para practicar español.', say: 'BOOS-koh ah AHL-gyehn PAH-rah prahk-tee-KAHR ehs-pah-NYOHL', means: 'I am looking for someone to practice Spanish with.' } },
      { speak: { text: '¿Te gustaría conversar diez minutos?', say: 'teh goos-tah-REE-ah kohn-behr-SAHR dyehs mee-NOO-tohs', means: 'Would you like to talk for ten minutes?' } },
      { say: 'Ask for something small. Ten minutes is easy to accept, and “be my teacher” is not. People enjoy a small, clear request.' },
      { phrase: { text: '¿Qué día te viene bien?', say: 'keh DEE-ah teh BYEH-neh byehn', means: 'Which day suits you?' } },
      { speak: { text: '¿Qué día te viene bien?', say: 'keh DEE-ah teh BYEH-neh byehn', means: 'Which day suits you?' } },
      { say: 'Decide your register now. A partner your age is tú. An older person or a teacher you do not know is usted until invited. Write it on your card.' },
      {
        check: {
          ask: 'Your partner is a woman of about sixty whom you have not met. Which register do you plan to start with?',
          replies: ['Vos, like Buenos Aires', 'Tú, like a classmate', 'Usted, until she invites tú'],
          right: 2,
          why: 'An older person you do not know gets usted until she invites you to switch. Planning it now stops mixing mid-conversation.',
        },
      },
      { say: 'Ask permission to record, in Spanish: “¿Te parece bien si grabo la conversación?” Keep the file private unless your partner agrees to share it.' },
      { phrase: { text: '¿Te parece bien si grabo la conversación?', say: 'teh pah-REH-seh byehn see GRAH-boh lah kohn-behr-sah-SYOHN', means: 'Is it okay if I record the conversation?' } },
      { speak: { text: 'Es solo para practicar.', say: 'ehs SOH-loh PAH-rah prahk-tee-KAHR', means: 'It is only for practice.' } },
      { say: 'Tell your partner what to expect: no teaching and no grading, just talk. That makes it easy for them and takes the pressure off you.' },
      { phrase: { text: 'Hablamos el sábado a las cuatro.', say: 'ah-BLAH-mohs ehl SAH-bah-doh ah lahs KWAH-troh', means: 'We will talk on Saturday at four.' } },
      {
        say: 'Now your help card, one page you can glance at. It carries the tools of units one to three, so you never freeze in the middle of the talk.',
        board: {
          title: 'Tu tarjeta de ayuda',
          lines: [
            'Six open questions for your partner',
            'Five fillers and reactions you will use',
            'Three repair phrases: ¿puedes repetir? ¿cómo se dice?',
            'Two idioms, one polite disagreement',
            'A closing line',
          ],
        },
      },
      { say: 'Choose three topics from the class: your week, a place you know, a film or music, and one opinion question. Leave politics for a person you know well.' },
      {
        say: 'Set goals you can count. Not “speak well,” but “ten minutes, three repairs, five fillers or reactions, one opinion with a reason, two follow-ups.”',
        board: {
          title: 'Metas medibles',
          lines: [
            'Ten minutes of talk',
            'Three repairs used when stuck',
            'Five different fillers or reactions',
            'One opinion with a reason, two follow-ups',
          ],
        },
      },
      {
        check: {
          ask: 'Which of these is a goal you can measure afterward?',
          replies: ['Sound more natural', 'Be less nervous', 'Use at least three repair phrases', 'Speak like a native'],
          right: 2,
          why: 'You can count three repair phrases in the recording. The others cannot be checked, so you could never say whether you reached them.',
        },
      },
      { say: 'Last, schedule it. Put the date on your calendar, tell your partner the time zone, and test the recording for thirty seconds on your phone first.' },
      { translate: { ask: 'Write in Spanish: Is it okay if I record the conversation?', accept: ['¿Te parece bien si grabo la conversación?', 'te parece bien si grabo la conversación', '¿puedo grabar la conversación?', 'puedo grabar la conversación', '¿te importa si grabo la conversación?', '¿le parece bien si grabo la conversación?'], hint: 'te parece bien si + grabo' } },
      { translate: { ask: 'Write in Spanish: I am looking for someone to practice Spanish with.', accept: ['Busco a alguien para practicar español.', 'busco a alguien para practicar español', 'busco a alguien con quien practicar español', 'busco a alguien para practicar el español', 'estoy buscando a alguien para practicar español'], hint: 'busco + a alguien + para' } },
      {
        listen: {
          text: 'Busco a alguien para practicar español.',
          ask: 'What is the speaker looking for?',
          replies: ['A Spanish class', 'A person to practice Spanish with', 'A place to eat'],
          right: 1,
          why: 'Busco a alguien para practicar español: I am looking for someone to practice Spanish with.',
        },
      },
      {
        note: {
          prompt: 'Write your plan: partner, date, tú or usted, three topics and your five measurable goals.',
          example: 'Partner: Lucía, Saturday at 4. Tú. Topics: my week, my city, a film. Goals: ten minutes, three repairs…',
        },
      },
      { pause: '¿Preguntas? Any questions about your partner, your topics or your goals? Ask me.' },
    ],
    recap: [
      'The project is a ten-minute recorded conversation with a real person. Plan it: who, when, about what, and how you will record.',
      'Decide tú or usted before you start, ask permission to record in Spanish, and keep the file private unless the person agrees.',
      'Make a one-page help card: six questions, five fillers, three repair phrases, two idioms and a closing.',
      'Set measurable goals, like three repairs or ten minutes, so you can tell afterward what you reached.',
    ],
    words: [
      { term: 'el proyecto', means: 'the project', say: 'ehl proh-YEHK-toh' },
      { term: 'practicar', means: 'to practice', say: 'prahk-tee-KAHR' },
      { term: 'conversar', means: 'to have a conversation', say: 'kohn-behr-SAHR' },
      { term: 'grabar', means: 'to record', say: 'grah-BAHR' },
      { term: 'la grabación', means: 'the recording', say: 'lah grah-bah-SYOHN' },
      { term: 'el tema', means: 'the topic', say: 'ehl TEH-mah' },
      { term: 'la meta', means: 'the goal', say: 'lah MEH-tah' },
      { term: 'la tarjeta de ayuda', means: 'the help card', say: 'lah tahr-HEH-tah deh ah-YOO-dah' },
      { term: 'el compañero de práctica', means: 'the practice partner', say: 'ehl kohm-pah-NYEH-roh deh PRAHK-tee-kah' },
      { term: 'te parece bien', means: 'is it okay with you', say: 'teh pah-REH-seh byehn' },
    ],
    homework: {
      deed: 'Project step 1: find a partner, set a date and write your plan',
      how: '1. Find a real conversation partner: a tutor, a language exchange partner, a Spanish-speaking friend or classmate. Send your request in Spanish.\n2. Agree on a date and time for ten minutes of talk, and ask if you may record it, only for practice. Record only with their clear yes: many places require everyone’s agreement by law.\n3. Write your plan: tú or usted, three topics, and five goals you can count.\n4. Make the help card: six questions, five fillers, three repair phrases, two idioms and a closing line. Keep the page.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'span302-14',
    title: 'Project: have the conversation',
    minutes: 13,
    goals: [
      'Prepare for and open a recorded conversation, with consent and a warm start',
      'Keep it going for ten minutes with questions, reactions and repairs',
      'Close warmly and save the recording and a first note at once',
    ],
    steps: [
      {
        say: 'Today is the day you talk. Your plan is ready, your card is beside you. This lesson walks you through before, during and after the recording.',
        board: {
          title: 'SPAN 302 · Lesson 14: Do it',
          lines: [
            'Before: five minutes of setup',
            'Open: consent, greeting, small talk',
            'During: listen, react, ask, repair',
            'After: save it and write two lines at once',
          ],
        },
      },
      {
        say: 'Spend five minutes before you start. Read your card, say three sentences aloud to warm your mouth, and check that your phone is ready.',
        board: {
          title: 'Antes de grabar',
          lines: [
            'Phone charged, storage free',
            'Thirty-second test: play it back',
            'A quiet room, the phone between you',
            'Card in view, not to be read aloud',
          ],
        },
      },
      { say: 'Open with consent and a greeting. “Hola, gracias por venir. ¿Te parece bien si grabo?” Then start small, not with your hardest question.' },
      { phrase: { text: '¿Qué tal tu semana?', say: 'keh tahl too seh-MAH-nah', means: 'How was your week?' } },
      { speak: { text: 'Hola, gracias por venir.', say: 'OH-lah GRAH-syahs pohr beh-NEER', means: 'Hello, thanks for coming.' } },
      { say: 'Smile and slow down. Nerves speed up your speech, and a slower voice is clearer on a recording and kinder to your partner.' },
      { say: 'During the talk, listen more than you speak. React with small words. Ask a follow-up before you offer your own story. Let a two-second pause be.' },
      { phrase: { text: '¿Cómo así? Cuéntame más.', say: 'KOH-moh ah-SEE KWEHN-tah-meh mahs', means: 'How so? Tell me more.' } },
      { say: 'Use your partner’s own words in your next question. If she says “un viaje largo,” ask “¿Qué tan largo fue?” It proves you listened.' },
      { say: 'Do not stop to fix a mistake. Meaning first, accuracy second. Repair only when the other person cannot follow. You will fix errors in lesson 15.' },
      {
        check: {
          ask: 'Halfway through you say the wrong tense and notice it. What do you do?',
          replies: ['Stop and start over', 'Keep going unless the meaning is lost; note it for later', 'Apologize for five minutes'],
          right: 1,
          why: 'Fluency comes from keeping going. A slip that does not hide the meaning can wait for your review. Stopping often kills the rhythm.',
        },
      },
      {
        say: 'Keep a loop in your head: listen, react, ask, add one idea, and repair if you are lost. It keeps both of you talking.',
        board: {
          title: 'Durante la conversación',
          lines: [
            'Escuchar → reaccionar',
            'Preguntar: ¿y por qué? ¿cómo así?',
            'Añadir una idea propia',
            'Si te pierdes: repair, do not freeze',
          ],
        },
      },
      { say: 'If you are stuck, use the repair phrases out loud. “¿Puedes repetir más despacio?” “¿Cómo se dice…?” Or describe the thing: “es una cosa para…”' },
      { speak: { text: '¿Puedes repetir más despacio?', say: 'PWEH-dehs reh-peh-TEER mahs dehs-PAH-syoh', means: 'Can you repeat more slowly?' } },
      { say: 'Turn your card face down by minute five. If you are reading it, you are not listening. Glance at it only when you freeze.' },
      { phrase: { text: '¿Cómo se dice “fork” en español?', say: 'KOH-moh seh DEE-seh fork ehn ehs-pah-NYOHL', means: 'How do you say “fork” in Spanish?' } },
      { say: 'Close warmly. Thank them, say what you enjoyed, and ask about next time. Then stop the recording, so the goodbye is on it too.' },
      { phrase: { text: 'Ha sido un placer. ¿Hablamos otra vez?', say: 'ah SEE-doh oon plah-SEHR ah-BLAH-mohs OH-trah behs', means: 'It has been a pleasure. Shall we talk again?' } },
      { speak: { text: 'Muchas gracias por tu tiempo.', say: 'MOO-chahs GRAH-syahs pohr too TYEHM-poh', means: 'Thank you very much for your time.' } },
      {
        say: 'After: save the file with a clear name, the date and your partner’s first name, and back it up. Then write two lines at once, while it is fresh.',
        board: {
          title: 'Después',
          lines: [
            'File name: 2026-12-06-Lucia.m4a',
            'Back it up. Do not post it',
            'Two lines now: what felt good',
            'And where you got stuck',
          ],
        },
      },
      {
        check: {
          ask: 'Right after you stop the recording, what is the best thing to do?',
          replies: ['Delete it, because it was imperfect', 'Post it online right away', 'Save it, name it, and write two lines about what went well and where you got stuck'],
          right: 2,
          why: 'The first notes are the freshest. Never post a recording of someone without their agreement, and an imperfect one is exactly what you need.',
        },
      },
      {
        lab: {
          title: 'A dress rehearsal',
          at: 2,
          intro: 'Come over to the tertulia table. Rosalía will be your partner for a rehearsal. Practice the moves you will use in the real recording.',
          steps: [
            {
              do: 'Open the talk',
              ask: 'Rosalía sits down. Which opening asks permission and starts warmly?',
              replies: ['¿Te parece bien si grabo? Gracias por venir.', 'Empecemos. Dime tu nombre.', 'Quiero grabar. No hables rápido.'],
              right: 0,
              why: 'It asks, thanks and sets a friendly tone. The others order her around.',
            },
            {
              do: 'Follow up',
              ask: 'She says: “Este fin de semana fui a la playa.” Which follow-up is best?',
              replies: ['¿Fuiste sola?', 'Ah, ya.', '¿Cómo fue? Cuéntame más.'],
              right: 2,
              why: 'It is open and invites a story. “¿Fuiste sola?” gets one word, and “ah, ya” asks for nothing.',
            },
            {
              do: 'Repair when lost',
              ask: 'She speaks fast and you lose the thread. What do you say?',
              replies: ['¿Puedes repetir más despacio, por favor?', 'No entiendo. Adiós.', 'Nada.'],
              right: 0,
              why: 'A polite repair keeps the conversation alive. The others end it.',
            },
            {
              do: 'Close the talk',
              ask: 'Time is up. How do you finish?',
              replies: ['Ya está. Adiós.', 'Muchas gracias por tu tiempo. Ha sido un placer. ¿Hablamos otra vez?', 'Hasta nunca.'],
              right: 1,
              why: 'Thanks, a kind word and an invitation make a warm end. “Hasta nunca” means never again.',
            },
          ],
          record: 'Write the first three sentences you will say in your real recording.',
          after: 'Open, follow up, repair, close: you have the whole shape. Now go and do it in real life.',
        },
      },
      { translate: { ask: 'Write in Spanish: How was your week?', accept: ['¿Qué tal tu semana?', 'qué tal tu semana', '¿cómo fue tu semana?', 'cómo fue tu semana', '¿cómo estuvo tu semana?', '¿cómo te fue esta semana?'], hint: 'qué tal + tu semana' } },
      { translate: { ask: 'Write in Spanish: Thank you very much for your time.', accept: ['Muchas gracias por tu tiempo.', 'muchas gracias por tu tiempo', 'gracias por tu tiempo', 'muchas gracias por su tiempo', 'gracias por su tiempo'], hint: 'gracias por + tu tiempo' } },
      {
        listen: {
          text: '¿Te parece bien si grabo la conversación?',
          ask: 'What is the speaker asking?',
          replies: ['For permission to record', 'For the time', 'For your phone number'],
          right: 0,
          why: 'Grabo la conversación is I record the conversation, and ¿te parece bien…? asks if it is all right with you.',
        },
      },
      {
        explain: {
          ask: 'In your own words: what do you do before, during and after a recorded conversation?',
          look: ['consent', 'listen', 'repair', 'save', 'notes'],
          model: 'Before, I test the phone and ask permission. During, I listen, react, ask follow-ups and repair when I am lost, without stopping for every mistake. After, I save the file, back it up and write two lines at once.',
        },
      },
      { pause: '¿Preguntas? Any questions about the recording day? Ask me. Take a breath. You are ready.' },
    ],
    recap: [
      'Before: charge the phone, test thirty seconds, find a quiet room. Open with thanks and permission to record, then small talk.',
      'During: listen more than you talk, react, ask follow-ups, and repair when lost. Meaning first, accuracy second.',
      'Close warmly: gracias por tu tiempo, ha sido un placer, ¿hablamos otra vez? Then stop the recording.',
      'After: save, name and back up the file, never post it without agreement, and write two lines while it is fresh.',
    ],
    words: [
      { term: 'la semana', means: 'the week', say: 'lah seh-MAH-nah' },
      { term: 'cuéntame', means: 'tell me', say: 'KWEHN-tah-meh' },
      { term: 'repetir', means: 'to repeat', say: 'reh-peh-TEER' },
      { term: 'más despacio', means: 'more slowly', say: 'mahs dehs-PAH-syoh' },
      { term: 'cómo se dice', means: 'how do you say', say: 'KOH-moh seh DEE-seh' },
      { term: 'ha sido un placer', means: 'it has been a pleasure', say: 'ah SEE-doh oon plah-SEHR' },
      { term: 'tu tiempo', means: 'your time', say: 'too TYEHM-poh' },
      { term: 'el archivo', means: 'the file', say: 'ehl ahr-CHEE-boh' },
      { term: 'guardar', means: 'to save, to keep', say: 'gwahr-DAHR' },
      { term: 'otra vez', means: 'again, another time', say: 'OH-trah behs' },
    ],
    homework: {
      deed: 'Project step 2: record your ten-minute conversation',
      how: '1. Test your phone for thirty seconds and play it back.\n2. With your partner’s permission, record ten minutes of talk, using your help card only as a glance.\n3. Close warmly, stop the recording, and save the file with the date and your partner’s first name. Back it up.\n4. Write two lines at once: what felt good, and where you got stuck. Do not post the recording.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'span302-15',
    title: 'Project: listen back, mark it and improve it',
    minutes: 13,
    goals: [
      'Review your own recording in two passes and mark what you hear',
      'Count fillers, repairs and register slips, and choose three things to fix',
      'Ask your partner for feedback in Spanish, then redo three minutes better',
    ],
    steps: [
      {
        say: 'You have a recording. Now comes the part that makes you better: listening back. Most learners skip it, and that is the whole difference.',
        board: {
          title: 'SPAN 302 · Lesson 15: Check it',
          lines: [
            'Two passes: feel it, then mark it',
            'Write out two minutes and mark them',
            'Choose three fixes, not twenty',
            'Ask for feedback, then record again',
          ],
        },
      },
      { say: 'Your own voice will sound strange. That is normal for everyone. Listen once all the way through, without stopping, and just notice how it felt.' },
      {
        say: 'On the second pass, take a pencil. Pick two minutes from the middle, write out exactly what was said, and mark four things on the page.',
        board: {
          title: 'Tu hoja de revisión',
          lines: [
            'Register slips: tú and usted mixed?',
            'Fillers and reactions: count them',
            'Repairs: when did you use one?',
            'Words you missed or got wrong',
          ],
        },
      },
      { say: 'Count, do not judge. If you used “pues” eleven times in two minutes, that is a fact. A fact is something you can change.' },
      {
        check: {
          ask: 'A learner marks 12 uses of “pues” in two minutes. What is the best next step?',
          replies: ['Never use a filler again', 'Pick two other fillers to rotate with it', 'Decide the Spanish was bad'],
          right: 1,
          why: 'The fix is variety, not silence. Rotating bueno, a ver and o sea makes talk sound natural, and you can count the change next time.',
        },
      },
      { say: 'Check each sentence the way you checked messages in lesson 5: read the verb. With usted it ends like él. With tú it ends in s. Mark any mix.' },
      {
        check: {
          ask: 'You find this in your transcript: “Disculpe, ¿puedes ayudarme?” What is the slip?',
          replies: ['It mixes usted (disculpe) with tú (puedes)', 'It should use vosotros', 'Nothing is wrong'],
          right: 0,
          why: 'Disculpe is usted and puedes is tú. The fix is “Disculpe, ¿puede ayudarme?” in one voice all the way through.',
        },
      },
      {
        say: 'Now choose three fixes. Not twenty. Look for patterns, the things that happened more than once, and write each as a rule you can use next time.',
        board: {
          title: 'Tres arreglos',
          lines: [
            'Pick patterns, not one-off slips',
            'Write each as a rule: Read the verb',
            'One word you will learn properly',
            'Ask a speaker to check all three',
          ],
        },
      },
      { say: 'Ask your partner for feedback in Spanish. Ask for three corrections, not a full review. People are happy to help when the job is small and clear.' },
      { phrase: { text: '¿Me puedes corregir tres cosas?', say: 'meh PWEH-dehs koh-rreh-HEER trehs KOH-sahs', means: 'Can you correct three things for me?' } },
      { speak: { text: '¿Cómo lo dirías tú?', say: 'KOH-moh loh dee-REE-ahs too', means: 'How would you say it?' } },
      { say: 'Write the answers down. A correction you hear once is gone by tomorrow, and one you write in your log is still there next week.' },
      { phrase: { text: 'Me equivoqué. Quería decir…', say: 'meh eh-kee-boh-KEH keh-REE-ah deh-SEER', means: 'I made a mistake. I meant to say…' } },
      { speak: { text: '¿Qué puedo decir mejor?', say: 'keh PWEH-doh deh-SEER meh-HOHR', means: 'What can I say better?' } },
      {
        say: 'Make a small table of your counts, so that your second take can be compared with the first.',
        board: {
          title: 'Tus números',
          lines: [
            'Fillers per minute: ___',
            'Repairs used: ___',
            'Register slips: ___',
            'New words tried: ___',
          ],
        },
      },
      { say: 'Good feedback questions are small and specific: “¿Esto suena natural?” General questions get “muy bien” and no help.' },
      { phrase: { text: '¿Esto suena natural?', say: 'EHS-toh SWEH-nah nah-too-RAHL', means: 'Does this sound natural?' } },
      { speak: { text: '¿Esto suena natural?', say: 'EHS-toh SWEH-nah nah-too-RAHL', means: 'Does this sound natural?' } },
      { phrase: { text: '¿Cómo lo diría una persona de aquí?', say: 'KOH-moh loh dee-REE-ah OO-nah pehr-SOH-nah deh ah-KEE', means: 'How would a person from here say it?' } },
      { say: 'Then redo three minutes. Pick a topic you covered and record it again, using your three fixes. Compare the two takes. The change is your proof.' },
      { say: 'Do not expect perfect. Expect better: fewer slips, more variety, one repair that worked. That is real progress, and you can count it.' },
      {
        lab: {
          title: 'Marking a transcript',
          at: 2,
          intro: 'Come over to the tertulia table. Rosalía has a transcript of a learner’s two minutes. Mark it as you will mark your own.',
          steps: [
            {
              do: 'Find the register',
              ask: 'The learner says to an older woman: “¿Cómo está usted? ¿Cómo estás tú?” What is the slip?',
              replies: ['Nothing is wrong', 'It mixes usted and tú in two questions', 'It should say vos'],
              right: 1,
              why: 'The first question is usted and the second is tú. To an older woman it should stay in usted: ¿Y usted?',
            },
            {
              do: 'Count the fillers',
              ask: 'The text has “pues” five times, “o sea” once and “bueno” once in a minute. What do you notice?',
              replies: ['Pues leads, and variety is low', 'There are no fillers', 'Bueno is the commonest'],
              right: 0,
              why: 'Pues appears five times of seven, so the pattern is one dominant filler. A fix is to rotate with a ver or es que.',
            },
            {
              do: 'Check a repair',
              ask: 'The learner says: “Es una cosa pequeña para comer.” What did he do?',
              replies: ['He gave up', 'He described a word he forgot', 'He changed the topic'],
              right: 1,
              why: 'Describing the thing is a repair, and a good one: it lets the partner supply the word.',
            },
            {
              do: 'Choose the fixes',
              ask: 'The transcript has twenty-two small slips. What is the best plan?',
              replies: ['Fix all twenty-two before the next talk', 'Pick the three that repeat and make each a rule', 'Delete it'],
              right: 1,
              why: 'Patterns improve with a few rules. Twenty-two fixes at once is too much to remember, and deleting loses the evidence.',
            },
          ],
          record: 'Write your three fixes as rules, each starting with a verb: Read, Use, Ask…',
          after: 'You counted, found patterns and chose three. That is exactly how you review your own recording.',
        },
      },
      { translate: { ask: 'Write in Spanish: I made a mistake. I meant to say tomorrow.', accept: ['Me equivoqué. Quería decir mañana.', 'me equivoqué quería decir mañana', 'me equivoqué, quería decir mañana', 'me equivoqué. quise decir mañana', 'perdón, me equivoqué. quería decir mañana'], hint: 'me equivoqué + quería decir' } },
      { translate: { ask: 'Write in Spanish: How would you say it?', accept: ['¿Cómo lo dirías tú?', 'cómo lo dirías tú', '¿cómo lo dirías?', 'cómo lo dirías', '¿cómo lo dirías vos?', '¿cómo lo diría usted?', '¿cómo lo diría?'], hint: 'cómo + lo dirías' } },
      {
        listen: {
          text: '¿Me puedes corregir tres cosas?',
          ask: 'What is the speaker asking for?',
          replies: ['Three corrections', 'Three phone numbers', 'Three hours of help'],
          right: 0,
          why: 'Corregir is to correct, and tres cosas is three things: a small, clear request.',
        },
      },
      {
        note: {
          prompt: 'Write the three fixes you chose for your recording, each as a short rule.',
          example: '1. Read the verb before I speak. 2. Rotate pues with a ver and es que. 3. Learn the word for “appointment.”',
        },
      },
      { pause: '¿Preguntas? Any questions about marking your recording or choosing fixes? Ask me.' },
    ],
    recap: [
      'Listen twice: once to feel it, once with a pencil, marking two minutes of exact words for register, fillers, repairs and missed words.',
      'Count, do not judge. Patterns, not single slips, show what to fix. Choose three fixes and write each as a rule.',
      'Ask your partner for three corrections in Spanish: ¿me puedes corregir tres cosas? ¿cómo lo dirías tú?',
      'Record three minutes again with your fixes. Comparing the two takes is your proof of progress.',
    ],
    words: [
      { term: 'corregir', means: 'to correct', say: 'koh-rreh-HEER' },
      { term: 'equivocarse', means: 'to make a mistake', say: 'eh-kee-boh-KAHR-seh' },
      { term: 'el error', means: 'the mistake', say: 'ehl eh-RROHR' },
      { term: 'la transcripción', means: 'the transcript', say: 'lah trahn-skreep-SYOHN' },
      { term: 'mejorar', means: 'to improve', say: 'meh-hoh-RAHR' },
      { term: 'el patrón', means: 'the pattern', say: 'ehl pah-TROHN' },
      { term: 'la regla', means: 'the rule', say: 'lah REH-glah' },
      { term: 'contar', means: 'to count', say: 'kohn-TAHR' },
      { term: 'repetir', means: 'to repeat, to redo', say: 'reh-peh-TEER' },
      { term: 'la comparación', means: 'the comparison', say: 'lah kohm-pah-rah-SYOHN' },
    ],
    homework: {
      deed: 'Project step 3: review your recording and re-record three minutes',
      how: '1. Listen to your recording once without stopping. Then listen again with a pencil.\n2. Write out two minutes exactly and mark register slips, fillers (count them), repairs and missed words.\n3. Choose three patterns and write each as a rule. Ask your partner for three corrections, in Spanish.\n4. Record three minutes on one topic again using your three rules, with your partner’s yes again or alone. Keep the marked page and both takes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'span302-16',
    title: 'Project: finish it, show it, name it',
    minutes: 13,
    goals: [
      'Put your project into a small portfolio: recording, marked page and a one-page log',
      'Describe your Spanish honestly on a résumé and in a short spoken answer',
      'Choose your next steps, and thank your partner in Spanish',
    ],
    steps: [
      {
        say: 'Your project is nearly done. Today you finish it, package it and learn how to talk about it. What you made is real, so show it well.',
        board: {
          title: 'SPAN 302 · Lesson 16: Show it',
          lines: [
            'Package: recording, marked page, one-page log',
            'Résumé: one honest line',
            'Interview: thirty seconds in Spanish',
            'Next steps, and a thank-you',
          ],
        },
      },
      {
        say: 'Package three things. A short recording, two or three minutes of your best talk. The marked page with your three fixes. And a one-page log.',
        board: {
          title: 'Tu paquete',
          lines: [
            'Recording: your best two or three minutes',
            'The marked page and three rules',
            'One-page log: date, partner, topics, goals',
            'What you fixed, and what you do next',
          ],
        },
      },
      { say: 'The log is simple. Write the date, the topics, the register, and each goal with a tick or a cross. Add the three fixes and one goal for next time.' },
      { say: 'Privacy first. A recording holds another person’s voice. Share a clip only with their agreement. For a portfolio, a transcript or the log may do.' },
      {
        check: {
          ask: 'Your partner agreed to the recording for practice only. A job asks to hear a sample. What do you do?',
          replies: ['Send the full recording right away', 'Ask your partner first, or record a new short clip yourself', 'Post it publicly so anyone can hear'],
          right: 1,
          why: 'Consent covered practice only. Ask before sharing, or record a clip of your own that you can share freely.',
        },
      },
      {
        say: 'On a résumé, be honest and specific: the skill, the level, what you did. The European scale runs A1 to C2, and mid-level is about B1.',
        board: {
          title: 'En el currículum',
          lines: [
            'Spanish: conversational (B1, self-assessed)',
            'Held a ten-minute recorded conversation',
            'Used tú and usted, fillers, repair strategies',
            'Do not claim a level you cannot show',
          ],
        },
      },
      { say: 'Self-assessed means you set your own level. For proof, take an official exam: the Instituto Cervantes offers the DELE and, with partners, the SIELE.' },
      {
        check: {
          ask: 'Which résumé line is honest and useful?',
          replies: ['Fluent in Spanish', 'Spanish: conversational (B1, self-assessed); ten-minute recorded conversation, 2026', 'Native-level Spanish'],
          right: 1,
          why: 'It names the level, says how it was assessed and gives evidence. “Fluent” and “native-level” claim more than a recording can show.',
        },
      },
      {
        say: 'For an interview, prepare a thirty-second answer in Spanish. Name yourself, your level, how you practice and one thing you can do.',
        board: {
          title: 'Una respuesta en treinta segundos',
          lines: [
            'Me llamo Daniel. Hablo español a nivel intermedio.',
            'Practico cada semana con una compañera.',
            'Puedo mantener una conversación de diez minutos.',
            'Si no entiendo, pido que repitan más despacio.',
          ],
        },
      },
      { phrase: { text: 'Practico español cada semana.', say: 'prahk-TEE-koh ehs-pah-NYOHL KAH-dah seh-MAH-nah', means: 'I practice Spanish every week.' } },
      { speak: { text: 'Puedo mantener una conversación.', say: 'PWEH-doh mahn-teh-NEHR OO-nah kohn-behr-sah-SYOHN', means: 'I can keep up a conversation.' } },
      { say: 'Say the thirty seconds aloud twice, until it is easy, not memorized. Interviewers want to hear a person, not a recitation.' },
      { speak: { text: 'Hablo español a nivel intermedio.', say: 'AH-bloh ehs-pah-NYOHL ah nee-BEHL een-tehr-MEH-dyoh', means: 'I speak Spanish at an intermediate level.' } },
      { phrase: { text: 'Hablo español a nivel intermedio.', say: 'AH-bloh ehs-pah-NYOHL ah nee-BEHL een-tehr-MEH-dyoh', means: 'I speak Spanish at an intermediate level.' } },
      { phrase: { text: 'Puedo enviarle una grabación.', say: 'PWEH-doh ehn-BYAHR-leh OO-nah grah-bah-SYOHN', means: 'I can send you a recording.' } },
      { say: 'If an employer asks for a sample, offer a clip of your own or a transcript. You choose what leaves your hands, and your partner’s voice stays private.' },
      { phrase: { text: 'Si no entiendo, pido que repitan.', say: 'see noh ehn-TYEHN-doh PEE-doh keh reh-PEE-tahn', means: 'If I do not understand, I ask them to repeat.' } },
      { say: 'Next steps: one conversation a week, even fifteen minutes. Read a short news story daily, keep a word log, and record again in three months.' },
      { say: 'Last, thank your partner. A short message in Spanish, with something specific you learned, keeps the door open for next time.' },
      { speak: { text: 'Aprendí mucho. Muchas gracias.', say: 'ah-prehn-DEE MOO-choh MOO-chahs GRAH-syahs', means: 'I learned a lot. Thank you very much.' } },
      {
        lab: {
          title: 'A mock interview',
          at: 2,
          intro: 'Come over to the tertulia table. Rosalía plays an interviewer who asks about your Spanish. Answer as you will in real life.',
          steps: [
            {
              do: 'Open the answer',
              ask: 'She asks: “¿Habla español?” Which answer is honest and clear?',
              replies: ['Sí, perfectamente.', 'Sí, hablo español a nivel intermedio.', 'Un poco, nada más.'],
              right: 1,
              why: 'It names a level and stays true. “Perfectamente” overclaims, and “un poco, nada más” undersells you.',
            },
            {
              do: 'Give evidence',
              ask: 'She asks: “¿Cómo lo practica?” What is a good answer?',
              replies: ['No lo practico.', 'Practico cada semana con una compañera y grabé una conversación de diez minutos.', 'Veo películas a veces.'],
              right: 1,
              why: 'It gives a routine and a concrete result. The others give nothing you could back up.',
            },
            {
              do: 'Handle a hard word',
              ask: 'She uses a word you do not know. What do you say?',
              replies: ['Perdone, ¿cómo se dice eso de otra manera?', 'No entiendo nada.', 'Nada.'],
              right: 0,
              why: 'Asking for another way to say it is a professional repair. The others end the talk.',
            },
            {
              do: 'Know the limit',
              ask: 'She asks you to translate a legal contract. What do you say?',
              replies: ['Sure, I will do it now.', 'Para un contrato recomiendo un traductor profesional.', 'I will skip the hard parts.'],
              right: 1,
              why: 'An honest limit builds trust. Contracts need a professional translator.',
            },
          ],
          record: 'Write your own thirty-second answer in Spanish. Practice it aloud twice.',
          after: 'Honest, specific and calm. That is what an employer hopes to hear from a speaker of a second language.',
        },
      },
      { translate: { ask: 'Write in Spanish: I practice Spanish every week.', accept: ['Practico español cada semana.', 'practico español cada semana', 'practico el español cada semana', 'practico español todas las semanas', 'practico español todas las semanas.'], hint: 'practico + cada semana' } },
      { translate: { ask: 'Write in Spanish: I learned a lot. Thank you very much.', accept: ['Aprendí mucho. Muchas gracias.', 'aprendí mucho muchas gracias', 'aprendí mucho, muchas gracias', 'aprendí muchísimo. muchas gracias', 'he aprendido mucho. muchas gracias'], hint: 'aprendí + mucho' } },
      {
        listen: {
          text: 'Puedo mantener una conversación de diez minutos.',
          ask: 'What does the speaker say she can do?',
          replies: ['Keep up a ten-minute conversation', 'Write a ten-page paper', 'Talk for ten hours'],
          right: 0,
          why: 'Mantener una conversación is to keep a conversation going, and diez minutos is ten minutes.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how do you show your Spanish honestly to an employer, and what comes next?',
          look: ['level', 'evidence', 'honest', 'practice', 'exam'],
          model: 'I name my level and say it is self-assessed, and I show evidence: a recording or a log. I do not claim more than I can show. Then I keep practicing every week, and I can take an official exam if I need proof.',
        },
      },
      { pause: '¿Preguntas? Any questions about showing your work or what to learn next? Ask me.' },
      { say: 'My last story. A student listened back to his ten-minute talk that night. “Profesor, I sounded like a person.” Yes. That is the point. Well done.' },
    ],
    recap: [
      'Package the project: a short recording, a marked page with your three rules and a one-page log. Share a voice only with its owner’s consent.',
      'Write an honest résumé line: Spanish, conversational (B1, self-assessed), with the project as evidence. Exams like DELE or SIELE give proof.',
      'Prepare a thirty-second answer in Spanish: your name, level, how you practice, one thing you can do, and what you do when lost.',
      'Keep going: one conversation a week, daily reading, a word log, and a new recording in three months. Thank your partner by name.',
    ],
    words: [
      { term: 'el currículum', means: 'the résumé', say: 'ehl koo-RREE-koo-loom' },
      { term: 'el nivel', means: 'the level', say: 'ehl nee-BEHL' },
      { term: 'intermedio', means: 'intermediate', say: 'een-tehr-MEH-dyoh' },
      { term: 'la entrevista', means: 'the interview', say: 'lah ehn-treh-BEES-tah' },
      { term: 'la carpeta', means: 'the portfolio, the folder', say: 'lah kahr-PEH-tah' },
      { term: 'mantener', means: 'to keep up, to maintain', say: 'mahn-teh-NEHR' },
      { term: 'practicar', means: 'to practice', say: 'prahk-tee-KAHR' },
      { term: 'aprender', means: 'to learn', say: 'ah-prehn-DEHR' },
      { term: 'el examen', means: 'the exam', say: 'ehl ehk-SAH-mehn' },
      { term: 'agradecer', means: 'to thank, to be grateful', say: 'ah-grah-deh-SEHR' },
    ],
    homework: {
      deed: 'Project step 4: portfolio, résumé line and a thank-you to your partner',
      how: '1. Gather your best two or three minutes of recording, your marked page and your three rules into one folder.\n2. Write the one-page log: date, topics, tú or usted, each goal with a tick or a cross, your three fixes and one goal for next time.\n3. Write one honest résumé line about your Spanish, checking your level against a free CEFR self-assessment grid, and a thirty-second spoken answer in Spanish. Record yourself saying it.\n4. Send your partner a short thank-you message in Spanish with one thing you learned. Keep the folder.',
      link: 'https://www.cervantes.es',
    },
  },
];

export const EXAM = [
  {
    ask: 'You meet a doctor of your parents’ age at a clinic for the first time. Which greeting fits best?',
    replies: ['¿Cómo estás, doctor?', 'Buenos días, doctor. ¿Cómo está usted?', '¿Qué pasa, doctor?', 'Hola, tío, ¿qué tal?'],
    right: 1,
    why: 'An older professional you do not know gets usted. The others use tú or slang.',
  },
  {
    ask: 'Which sentence mixes usted and tú?',
    replies: ['¿Cómo está usted? ¿Quiere su café?', '¿Cómo estás? ¿Quieres tu café?', '¿Cómo está usted? ¿Quieres su café?', '¿Cómo está? ¿Quiere su té?'],
    right: 2,
    why: 'In the third, está and su are usted and quieres is tú. Stay in one voice from start to finish.',
  },
  {
    ask: 'In Argentina a friend tells you: “Vos tenés razón.” What does she mean?',
    replies: ['You are right', 'She is right', 'You have a reason to leave', 'We are right'],
    right: 0,
    why: 'Vos tenés is the vos form of tú tienes, and tener razón is to be right.',
  },
  {
    ask: 'A woman says “Puedes tutearme.” What does she offer?',
    replies: ['To use usted from now on', 'To meet you later', 'To use vosotros', 'To use tú with each other'],
    right: 3,
    why: 'Tutear is to use tú. She invites you to leave usted behind.',
  },
  {
    ask: 'In a Madrid café your friend ends with “Pues nada, me voy.” What is she doing?',
    replies: ['Ordering a coffee', 'Complaining', 'Saying she is leaving', 'Asking a question'],
    right: 2,
    why: 'Pues nada closes a talk, and me voy is I’m leaving.',
  },
  {
    ask: 'What does o sea do in “Estoy cansado, o sea, no tengo ganas”?',
    replies: ['It restates: I mean', 'It means “or else”', 'It marks a future time', 'It asks a question'],
    right: 0,
    why: 'O sea is “I mean,” a filler that explains or restates what was just said.',
  },
  {
    ask: 'Which idiom means to make a blunder?',
    replies: ['Tomar el pelo', 'Meter la pata', 'Dar en el clavo', 'Ser pan comido'],
    right: 1,
    why: 'Meter la pata is to put your foot in it. Tomar el pelo is to pull a leg, dar en el clavo is to hit the nail on the head and ser pan comido is very easy.',
  },
  {
    ask: 'Which verb is safe for “take the bus” in Mexico?',
    replies: ['Coger el autobús', 'Manejar el autobús', 'Sacar el autobús', 'Tomar el autobús'],
    right: 3,
    why: 'Tomar works everywhere. Coger is vulgar in Mexico and Argentina, and manejar means to drive.',
  },
  {
    ask: 'Which pair is right for “cell phone,” in Spain then Latin America?',
    replies: ['celular, móvil', 'móvil, celular', 'ordenador, computadora', 'patata, papa'],
    right: 1,
    why: 'Spain says móvil, Latin America celular. Ordenador and computadora are computer, and patata and papa are potato.',
  },
  {
    ask: 'In the middle of a sentence you lose a word. What is the best repair?',
    replies: ['Stop talking', 'Switch to English for the rest', 'Describe it: Es una cosa para…', 'Say “Adiós” and leave'],
    right: 2,
    why: 'Describing the thing keeps the conversation alive and often gets you the word. Silence, switching or leaving ends it.',
  },
  {
    ask: 'On your second day your boss, a woman of fifty, says “Hola, ¿qué tal?” Which answer fits best?',
    replies: ['Muy bien, ¿y tú?', 'Bien, ¿y vos, jefa?', 'Muy bien, gracias. ¿Y usted?', 'Todo bien, tía.'],
    right: 2,
    why: 'She is senior and has not invited tú. Her tú to you does not change that, so you answer with usted.',
  },
  {
    ask: 'A coworker asks you to stay late. You cannot. Which answer declines kindly?',
    replies: ['Es que hoy no puedo, lo siento. ¿Y mañana?', 'No.', 'Ni idea.', 'Pues nada, adiós.'],
    right: 0,
    why: 'It has an es que, a reason, an apology and an offer. “No” alone is blunt, and the others do not answer.',
  },
  {
    ask: 'You are in Spain and want to say “computer,” then in Latin America. Which pair is right?',
    replies: ['computadora, ordenador', 'ordenador, celular', 'jugo, zumo', 'ordenador, computadora'],
    right: 3,
    why: 'Spain says ordenador and Latin America computadora. Celular is a phone, and jugo and zumo are juice.',
  },
  {
    ask: 'You want a new friend to talk a lot. Which question is most likely to do it?',
    replies: ['¿Te gusta viajar?', '¿Qué fue lo mejor de tu último viaje?', '¿Estás cansado?', '¿Tienes hermanos?'],
    right: 1,
    why: 'An open question asks for a story. The others can be answered with one word.',
  },
  {
    ask: 'At a clinic desk a patient says her chest hurts and she cannot breathe. What do you do?',
    replies: ['Ask her to finish the form first', 'Explain which medicine to take', 'Tell her to come back tomorrow', 'Get a nurse or clinician at once and follow the clinic’s emergency steps'],
    right: 3,
    why: 'Urgent signs go to clinical staff right away. A front desk never waits on paperwork or gives advice.',
  },
  {
    ask: 'At a parent-teacher conference, which sentence states a concern without labeling the child?',
    replies: ['Su hijo es muy flojo.', 'A su hijo le cuesta terminar la tarea.', 'Su hijo no sirve para esto.', 'Su hijo es un problema.'],
    right: 1,
    why: 'It describes what happens and leaves room for a plan. The others are labels that close the door.',
  },
  {
    ask: 'A customer says her order is wrong. Which response follows listen, apologize, solve, confirm?',
    replies: ['Usted pidió otra cosa.', 'No se puede cambiar.', 'Lo siento mucho. Le cambio el pedido ahora mismo, ¿está bien?', 'Eso no es mi culpa.'],
    right: 2,
    why: 'It apologizes, offers a fix and checks. The others blame the customer or close the door.',
  },
  {
    ask: 'A manager hands you a legal contract in Spanish and asks for a quick translation. What is the right move?',
    replies: ['Say it needs a professional translator, and offer to help find one', 'Translate it quickly from memory', 'Skip the hard words', 'Use an app and send it'],
    right: 0,
    why: 'A contract has legal weight, and a small error can cost real money. Everyday Spanish is not a professional translation.',
  },
  {
    ask: 'For your recorded conversation project, what must you do first about the recording?',
    replies: ['Post it online', 'Hide the phone', 'Record without telling', 'Ask your partner’s permission to record'],
    right: 3,
    why: 'Another person’s voice is theirs to agree to share. Ask first, and keep the file private unless they say yes.',
  },
  {
    ask: 'You listen back to your recording and find twenty small slips. What is the best plan?',
    replies: ['Pick the three patterns that repeat, make each a rule, and record again', 'Fix all twenty before the next talk', 'Delete the recording', 'Never listen again'],
    right: 0,
    why: 'A few clear rules fix patterns. Twenty fixes at once is too much, and deleting loses your proof of progress.',
  },
];
