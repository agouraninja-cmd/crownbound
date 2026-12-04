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
];
