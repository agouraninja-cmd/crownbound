// SPAN 201 — Telling Stories (the past). Professor Octavio Belmonte, the
// Tertulia Room, the Spanish House (Manytongues, the Language Campus). The room
// speaks es-ES. The past tenses Spanish uses to tell any story: the preterite of
// regular verbs, the common irregular preterites, the imperfect, and the two woven
// together. The stations: the demonstration table (0), the newsstand with Don
// Anselmo (1), the tertulia table with Rosalía (2).
//
// Pronunciation lines ("say") are plain letters an English speaker can read: the
// stressed syllable in capitals, ah eh ee oh oo for the five vowels, rr for a
// rolled r, and the s sound for c (before e, i) and z, as in Latin America and
// the U.S. (most of Spain says th — SPAN 101 told it). Vosotros forms are named
// once in lesson 1 and not drilled. The shape of all of it is in ./index.js.

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'span201-1',
    title: 'Ayer…: the preterite of regular verbs',
    minutes: 13,
    goals: [
      'Say what you did yesterday with regular -ar, -er and -ir verbs',
      'Spell the endings and the accents that tell “I talk” from “she talked”',
      'Handle the spelling change in yo for verbs like buscar, llegar and empezar',
    ],
    steps: [
      {
        say: '¡Bienvenido! I’m Professor Belmonte. Until now you could talk about today and next week. In this class you learn to talk about yesterday.',
        board: {
          title: 'SPAN 201 · Lesson 1: Ayer…',
          lines: [
            'The preterite: what happened and is finished',
            'Time words: ayer, anoche, la semana pasada',
            'Endings for -ar verbs, then -er and -ir',
            'The spelling change in yo: llegué, busqué',
          ],
        },
      },
      { say: 'Spanish has two main past tenses. The preterite, el pretérito, tells what happened: a finished event with a start and an end. Today, that one.' },
      {
        say: 'Start with the clock words. They tell you the story is in the past, and they stay put while the verb changes.',
        board: {
          title: 'Palabras del pasado',
          lines: [
            'ayer = yesterday · anteayer = the day before yesterday',
            'anoche = last night',
            'la semana pasada = last week · el año pasado = last year',
            'el lunes pasado = last Monday',
            'hace dos días = two days ago',
          ],
        },
      },
      {
        say: 'Now the verbs. Cut the -ar off hablar and you have the stem, habl-. Add these endings. Say them aloud as you read.',
        board: {
          title: 'hablar → the preterite',
          lines: [
            'yo hablé            nosotros hablamos',
            'tú hablaste         (vosotros hablasteis)',
            'él / ella / usted habló',
            'ellos / ellas / ustedes hablaron',
            'Same endings for trabajar, comprar, estudiar, cenar…',
          ],
        },
      },
      { say: 'Watch the accents. Hablo with no accent is “I talk,” now. Habló with an accent on the o is “she talked,” finished. One mark changes the time.' },
      { phrase: { text: 'Ayer hablé con mi madre.', say: 'ah-YEHR ah-BLEH kohn mee MAH-dreh', means: 'Yesterday I talked with my mother.' } },
      { speak: { text: 'Ayer hablé con mi madre.', say: 'ah-YEHR ah-BLEH kohn mee MAH-dreh', means: 'Yesterday I talked with my mother.' } },
      {
        check: {
          ask: 'Marta is at the table. Which sentence says she worked last night?',
          replies: ['Anoche Marta trabajé.', 'Anoche Marta trabajó.', 'Anoche Marta trabajo.'],
          right: 1,
          why: 'Marta is “she,” so the ending is -ó with an accent: trabajó. Trabajé is “I worked,” and trabajo with no accent is “I work.”',
        },
      },
      {
        say: 'Verbs in -er and -ir share one set of endings. Comer and vivir look the same in the preterite. Only the stems differ.',
        board: {
          title: 'comer and vivir → the preterite',
          lines: [
            'yo comí, viví        nosotros comimos, vivimos',
            'tú comiste, viviste',
            'él / ella / usted comió, vivió',
            'ellos / ellas / ustedes comieron, vivieron',
            'The yo and él forms carry the accent: comí, comió',
          ],
        },
      },
      { say: 'A trap: nosotros. For -ar and -ir it is the same as the present, hablamos and vivimos. The clock word tells you. “Ayer vivimos…” can only be past.' },
      { say: 'In most of Spain you will also hear vosotros, you all: hablasteis, comisteis. Latin America says ustedes hablaron. Know both.' },
      { phrase: { text: 'Anoche comimos en un restaurante.', say: 'ah-NOH-cheh koh-MEE-mohs ehn oon rrehs-tow-RAHN-teh', means: 'Last night we ate at a restaurant.' } },
      { speak: { text: 'Escribí un mensaje.', say: 'ehs-kree-BEE oon mehn-SAH-heh', means: 'I wrote a message.' } },
      {
        check: {
          ask: 'Which sentence says “We lived in Madrid last year”?',
          replies: ['Viví en Madrid el año pasado.', 'Vivieron en Madrid el año pasado.', 'Vivimos en Madrid el año pasado.'],
          right: 2,
          why: 'We is nosotros: vivimos, and el año pasado makes it past. Viví is I lived, and vivieron is they lived.',
        },
      },
      {
        say: 'One spelling rule. In yo only, verbs ending -car, -gar and -zar change a letter to keep the sound of the infinitive.',
        board: {
          title: 'Yo changes its spelling',
          lines: [
            'buscar → busqué   (c → qu, to keep the k sound)',
            'llegar → llegué   (g → gu, to keep the g sound)',
            'empezar → empecé  (z → c, before e)',
            'Everyone else is regular: llegó, buscaron, empezamos',
          ],
        },
      },
      { say: 'Good news about stems: in the preterite, -ar and -er verbs do not change their stem. Pensar is pensé, volver is volví. Easy.' },
      { phrase: { text: 'Llegué tarde.', say: 'yeh-GEH TAHR-deh', means: 'I arrived late.' } },
      {
        check: {
          ask: 'Last Friday you paid the bill. Fill the gap: “El viernes pasado ___ la cuenta.”',
          replies: ['pagué', 'pagé', 'pagó'],
          right: 0,
          why: 'Pagar ends in -gar, so yo needs gu to keep the hard g: pagué. Pagé would sound like “pa-HEH,” and pagó means she paid.',
        },
      },
      { say: 'To ask and to say no, nothing changes. “¿Hablaste con él?” “No, no hablé.” You put no before the verb, and the past stays in the verb.' },
      {
        lab: {
          title: 'Building preterite verbs from cards',
          at: 0,
          intro: 'Come over to the demonstration table. I laid out stem cards and ending cards. We will build the past with our hands.',
          steps: [
            { do: 'Take the stem card habl-', see: 'It is hablar with the -ar cut off. Beside it lie the -ar ending cards: -é, -aste, -ó, -amos, -aron.' },
            {
              do: 'Build “I talked”',
              ask: 'Which ending card goes with yo?',
              replies: ['-ó', '-é', '-aron'],
              right: 1,
              why: 'Yo takes -é with the accent: hablé. The -ó card is for él, ella and usted.',
            },
            { do: 'Swap to the stem com-', see: 'Comer uses another row: -í, -iste, -ió, -imos, -ieron. Vivir, with the stem viv-, uses the very same cards.' },
            {
              do: 'Build “they ate”',
              ask: 'Which card goes with ellos?',
              replies: ['-aron', '-ieron', '-ió'],
              right: 1,
              why: 'Ellos with an -er verb takes -ieron: comieron. The -aron card belongs to the -ar row: hablaron.',
            },
            { do: 'Answer Rosalía', see: 'She calls from the next table: “¿Con quién hablaste ayer?” You answer with the yo card: “Ayer hablé con mi hermano.” She nods.' },
          ],
          record: 'Write the preterite of hablar and comer as two small tables of your own, and circle every accent.',
          after: 'Stem plus ending. That is the whole machine for every regular verb you will meet.',
        },
      },
      { translate: { ask: 'Write in Spanish: Yesterday I talked with my mother.', accept: ['Ayer hablé con mi madre.', 'hablé con mi madre ayer', 'ayer hablé con mi mamá', 'hablé con mi mamá ayer', 'ayer yo hablé con mi madre', 'hablé ayer con mi madre', 'hablé ayer con mi mamá'], hint: 'ayer … con mi madre — mind the accent', lenient: false } },
      { translate: { ask: 'Write in Spanish: They ate at home.', accept: ['Comieron en casa.', 'ellos comieron en casa', 'ellas comieron en casa'], hint: 'comer, ellos' } },
      { translate: { ask: 'Write in Spanish: I arrived late.', accept: ['Llegué tarde.', 'yo llegué tarde'], hint: 'llegar ends in -gar', lenient: false } },
      {
        listen: {
          text: 'Anoche ella escribió una carta.',
          ask: 'What did she do last night?',
          replies: ['She wrote a letter.', 'She reads a letter.', 'She will write a letter.'],
          right: 0,
          why: 'Anoche is last night, and escribió, with -ió and an accent, is she wrote. A letter is una carta.',
        },
      },
      { speak: { text: 'Estudié toda la noche.', say: 'ehs-too-DYEH TOH-dah lah NOH-cheh', means: 'I studied all night.' } },
      { phrase: { text: '¿Con quién hablaste ayer?', say: 'kohn KYEHN ah-BLAHS-teh ah-YEHR', means: 'Who did you talk to yesterday?' } },
      {
        explain: {
          ask: 'Explain how you turn hablar into “she talked” and comer into “they ate.”',
          look: ['stem', 'ending', 'accent'],
          model: 'Drop -ar or -er to get the stem. Add the ending for the person: habl- + -ó = habló, com- + -ieron = comieron. The accent on -ó, -é, -í and -ió matters.',
        },
      },
      { pause: '¿Preguntas? Any questions about the endings, the accents or the spelling change? Ask me — hold V to talk, or type it.' },
      { say: 'Tell yourself your day in the past each night this week. Three sentences. By Friday the endings will come without thinking.' },
    ],
    recap: [
      'The preterite tells what happened and is finished. Clock words like ayer and anoche go with it.',
      '-ar: -é, -aste, -ó, -amos, -aron. -er and -ir share: -í, -iste, -ió, -imos, -ieron.',
      'The accent decides the time: hablo is I talk, habló is she talked. Nosotros -ar and -ir look like the present.',
      'In yo, -car, -gar and -zar change spelling: busqué, llegué, empecé. Everyone else is regular.',
    ],
    words: [
      { term: 'ayer', means: 'yesterday', say: 'ah-YEHR' },
      { term: 'anoche', means: 'last night', say: 'ah-NOH-cheh' },
      { term: 'anteayer', means: 'the day before yesterday', say: 'ahn-teh-ah-YEHR' },
      { term: 'la semana pasada', means: 'last week', say: 'lah seh-MAH-nah pah-SAH-dah' },
      { term: 'el año pasado', means: 'last year', say: 'ehl AH-nyoh pah-SAH-doh' },
      { term: 'hace dos días', means: 'two days ago', say: 'AH-seh dohs DEE-ahs' },
      { term: 'hablé', means: 'I talked', say: 'ah-BLEH' },
      { term: 'habló', means: 'he / she / you (formal) talked', say: 'ah-BLOH' },
      { term: 'comieron', means: 'they ate', say: 'koh-MYEH-rohn' },
      { term: 'viví', means: 'I lived', say: 'bee-BEE' },
      { term: 'llegué', means: 'I arrived', say: 'yeh-GEH' },
      { term: 'busqué', means: 'I looked for', say: 'boos-KEH' },
      { term: 'empecé', means: 'I started', say: 'ehm-peh-SEH' },
      { term: 'el pretérito', means: 'the preterite', say: 'ehl preh-TEH-ree-toh' },
    ],
    homework: {
      deed: 'Tell your yesterday aloud in Spanish, six sentences in the preterite',
      how: 'Write six sentences about yesterday: three with -ar verbs, two with -er and one with -ir. Start some with ayer or anoche. Underline each ending, then say the six aloud. Check any verb you doubt in a conjugation table on SpanishDict, and fix your accents.',
      link: 'https://www.spanishdict.com',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'span201-2',
    title: 'Fui, hice, tuve: the irregular preterites',
    minutes: 14,
    goals: [
      'Use fui, hice, tuve and dije with all their forms',
      'Spot the pattern of irregular stems and their one shared set of endings',
      'Say what you went to, did, had and said, as a short account of a day',
    ],
    steps: [
      {
        say: '¡Buenas! Some of the most common verbs in the language break the pattern. Good news: they break it the same way. Today you learn the pattern.',
        board: {
          title: 'SPAN 201 · Lesson 2: Fui, hice, tuve',
          lines: [
            'ser and ir share one set of forms',
            'Irregular stems with one set of endings',
            'tener, hacer, decir and their families',
            'dar and ver: tiny but special',
          ],
        },
      },
      {
        say: 'First the strangest pair. Ser, to be, and ir, to go, have exactly the same preterite. Context tells you which one it is.',
        board: {
          title: 'ser / ir → the preterite',
          lines: [
            'yo fui                nosotros fuimos',
            'tú fuiste             (vosotros fuisteis)',
            'él / ella / usted fue',
            'ellos / ellas / ustedes fueron',
            'Fui a Madrid (I went) · Fue un día largo (it was)',
          ],
        },
      },
      { say: 'No accents on these. Fui and fue are one syllable. “Fui al cine” has a place after it, so it is ir. “Fue un día largo” describes, so it is ser.' },
      {
        check: {
          ask: 'What does fue mean in “La fiesta fue en mi casa”?',
          replies: ['went', 'was', 'will be'],
          right: 1,
          why: 'The party is the subject, not a person who travels. So fue is from ser: the party was at my house. A person who goes would be ir.',
        },
      },
      { phrase: { text: 'Ayer fui al mercado.', say: 'ah-YEHR FWEE ahl mehr-KAH-doh', means: 'Yesterday I went to the market.' } },
      { speak: { text: 'Ayer fui al mercado.', say: 'ah-YEHR FWEE ahl mehr-KAH-doh', means: 'Yesterday I went to the market.' } },
      {
        say: 'Now the key idea. Most irregular verbs change their stem and then use one new set of endings, with no accents at all.',
        board: {
          title: 'Irregular endings: -e -iste -o -imos -ieron',
          lines: [
            'tener (stem tuv-): tuve, tuviste, tuvo,',
            '                   tuvimos, tuvieron',
            'hacer (stem hic-): hice, hiciste, hizo,',
            '                   hicimos, hicieron',
            'No accent anywhere. Hizo: z keeps the sound of c.',
          ],
        },
      },
      {
        say: 'A short list of stems covers a long list of verbs. Learn these as families, not one at a time.',
        board: {
          title: 'The stem families',
          lines: [
            'u: tener tuv- · estar estuv- · poder pud- · poner pus-',
            'u: saber sup-',
            'i: venir vin- · querer quis- · hacer hic-',
            'j: decir dij- · traer traj-',
            'j-stems end -eron, not -ieron: dijeron, trajeron',
          ],
        },
      },
      { say: 'Practice the u family: Estuve en casa. No pude venir. Puse la mesa. I was home, I could not come, I set the table.' },
      { say: 'The i family works the same way: vine, viniste, vino. Quise, quisiste, quiso. Same endings, no accents. Say each family aloud once.' },
      { phrase: { text: 'Tuve un examen.', say: 'TOO-beh oon ehk-SAH-mehn', means: 'I had an exam.' } },
      { phrase: { text: 'Hicimos la cena juntos.', say: 'ee-SEE-mohs lah SEH-nah HOON-tohs', means: 'We made dinner together.' } },
      {
        check: {
          ask: 'Fill the gap: “Anoche nosotros ___ la tarea en la biblioteca.”',
          replies: ['hacimos', 'hicimos', 'hizimos'],
          right: 1,
          why: 'Hacer becomes hic-: hicimos. Hizimos is a common slip: the z appears only in hizo, to keep the s sound before o.',
        },
      },
      { say: 'Decir, to say or tell, is the j family: dije, dijiste, dijo, dijimos, dijeron. Dijeron, not dijieron. The j sound swallows the i.' },
      { phrase: { text: 'Le dije la verdad.', say: 'leh DEE-heh lah behr-DAHD', means: 'I told him the truth.' } },
      {
        check: {
          ask: 'Your friends told the truth. Which is right?',
          replies: ['Mis amigos dijieron la verdad.', 'Mis amigos decieron la verdad.', 'Mis amigos dijeron la verdad.'],
          right: 2,
          why: 'Decir uses the j stem, dij-, and j-stems take -eron: dijeron. Dijieron and decieron are the mistakes beginners make.',
        },
      },
      { say: 'Two small ones. Dar, to give, takes the regular -er and -ir endings, with one syllable and no accent: di, diste, dio, dimos, dieron.' },
      { say: 'Ver, to see, does the same: vi, viste, vio, vimos, vieron. Say vio as one syllable, “BYOH,” and vieron as two, “BYEH-rohn.”' },
      { say: 'And a warning. Some -ir verbs change in él and ellos only: dormir becomes durmió and durmieron. Pedir becomes pidió and pidieron.' },
      { say: 'Yo and tú are regular for those verbs: dormí, pedí. Only the third person, él and ellos, changes the vowel. Seguir does it too: siguió.' },
      { say: 'Leer and creer put a y in él and ellos: leyó, leyeron, creyó. The other forms keep an accent on the í: leí, leíste, leímos.' },
      {
        lab: {
          title: 'Don Anselmo’s day-book',
          at: 1,
          intro: 'Come over to the newsstand. Don Anselmo keeps a day-book of his mornings. Read yesterday’s page with me.',
          steps: [
            { do: 'Read the first line', see: '“Ayer fui al almacén a las cinco. Hice el reparto y tuve que subir tres pisos.” (Yesterday I went to the warehouse at five. I did the deliveries and had to climb three floors.)' },
            {
              do: 'Look at “fui al almacén”',
              ask: 'Which verb is fui here, and what does it mean?',
              replies: ['ir — I went', 'ser — I was'],
              right: 0,
              why: 'After it comes al almacén, a place he went to. That is ir. With ser you would see a description: fui estudiante.',
            },
            {
              do: 'Read the next line',
              ask: 'He wrote “Le ___ un periódico a mi hija.” He gave his daughter a paper. Which fits?',
              replies: ['dé', 'di', 'dí'],
              right: 1,
              why: 'Dar in the yo form is di: one syllable, so no accent. Dí with an accent is wrong, and dé is another form.',
            },
            { do: 'Hear his question', see: 'He laughs: “¿Y tú? ¿Qué hiciste ayer?” You answer: “Ayer fui a clase, hice la tarea y tuve un examen.” He taps the page: three irregulars in one breath.' },
          ],
          record: 'Write five sentences about yesterday using fui, hice, tuve, dije and one of vi or di.',
          after: 'That is the day-book of a real person. Fui, hice, tuve and dije carry most of any ordinary day.',
        },
      },
      { translate: { ask: 'Write in Spanish: We went to the park.', accept: ['Fuimos al parque.', 'nosotros fuimos al parque'], hint: 'ir, nosotros' } },
      { translate: { ask: 'Write in Spanish: She had to work.', accept: ['Tuvo que trabajar.', 'ella tuvo que trabajar'], hint: 'tener que + infinitive' } },
      { translate: { ask: 'Write in Spanish: I said no.', accept: ['Dije que no.', 'yo dije que no'], hint: 'decir, yo' } },
      {
        listen: {
          text: 'Ayer mis padres vinieron a cenar.',
          ask: 'Who came to dinner?',
          replies: ['Your parents', 'Your friends', 'Your sister'],
          right: 0,
          why: 'Padres are parents. Vinieron is they came: venir uses the stem vin-. Cenar is to have dinner.',
        },
      },
      { speak: { text: 'Tuve un examen.', say: 'TOO-beh oon ehk-SAH-mehn', means: 'I had an exam.' } },
      { speak: { text: 'Le dije la verdad.', say: 'leh DEE-heh lah behr-DAHD', means: 'I told him the truth.' } },
      {
        note: {
          prompt: 'Make your own table: fui, hice, tuve and dije with all five persons. Circle what stays the same in every row.',
          example: 'tuve, tuviste, tuvo, tuvimos, tuvieron — the endings are -e, -iste, -o, -imos, -ieron.',
        },
      },
      { pause: '¿Preguntas? Any questions about the irregular stems or ser and ir? Ask me — hold V to talk, or type it.' },
      { say: 'Say this day each night: “Fui a… Hice… Tuve… Dije…” Four irregulars, and you can tell most of your day.' },
    ],
    recap: [
      'Ser and ir share one preterite: fui, fuiste, fue, fuimos, fueron. Context tells which verb it is.',
      'Irregular verbs change the stem and take -e, -iste, -o, -imos, -ieron, with no accents: tuve, hice, dije.',
      'The families: u (tuv-, estuv-, pud-, pus-, sup-), i (vin-, quis-, hic-), j (dij-, traj-, ending -eron).',
      'Dar and ver: di, vi, no accent. Some -ir verbs change in él and ellos only: durmió, pidieron.',
    ],
    words: [
      { term: 'fui', means: 'I went / I was', say: 'FWEE' },
      { term: 'fuimos', means: 'we went / we were', say: 'FWEE-mohs' },
      { term: 'hice', means: 'I did / I made', say: 'EE-seh' },
      { term: 'hizo', means: 'he / she did / made', say: 'EE-soh' },
      { term: 'tuve', means: 'I had', say: 'TOO-beh' },
      { term: 'tuvieron', means: 'they had', say: 'too-BYEH-rohn' },
      { term: 'dije', means: 'I said', say: 'DEE-heh' },
      { term: 'dijeron', means: 'they said', say: 'dee-HEH-rohn' },
      { term: 'estuve', means: 'I was (in a place)', say: 'ehs-TOO-beh' },
      { term: 'vine', means: 'I came', say: 'BEE-neh' },
      { term: 'di', means: 'I gave', say: 'DEE' },
      { term: 'vi', means: 'I saw', say: 'BEE' },
    ],
    homework: {
      deed: 'Write your last weekend in Spanish with fui, hice, tuve and dije',
      how: 'Write eight to ten sentences about last weekend. Use fui at least twice, and hice, tuve, dije, vi and di once each. Read it aloud, then circle every irregular form and check the stems against the list on your notes page.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'span201-3',
    title: 'Cuando era niño: the imperfect',
    minutes: 14,
    goals: [
      'Form the imperfect of -ar, -er and -ir verbs, and the three irregulars: ser, ir and ver',
      'Describe how things used to be: habits, ages, the weather, the scene',
      'Tell a childhood memory with cuando era niño',
    ],
    steps: [
      {
        say: '¡Buenas tardes! Think of a photograph and a film. The preterite is a photograph: one moment, finished. The imperfect is the film, running.',
        board: {
          title: 'SPAN 201 · Lesson 3: Cuando era niño',
          lines: [
            'The imperfect: how things used to be',
            'Endings: -aba for -ar, -ía for -er and -ir',
            'Three irregulars: ser, ir, ver',
            'When to use it: habits, scene and description',
          ],
        },
      },
      {
        say: 'The -ar endings are simple and regular. Notice only nosotros has a written accent, on the first a.',
        board: {
          title: 'hablar → the imperfect',
          lines: [
            'yo hablaba            nosotros hablábamos',
            'tú hablabas           (vosotros hablabais)',
            'él / ella / usted hablaba',
            'ellos / ellas / ustedes hablaban',
            'Yo and él are the same: use the pronoun if it matters',
          ],
        },
      },
      {
        say: 'Verbs in -er and -ir share one set. Every form has an accent on the í, and the nosotros form keeps it too.',
        board: {
          title: 'comer / vivir → the imperfect',
          lines: [
            'yo comía, vivía       nosotros comíamos, vivíamos',
            'tú comías, vivías',
            'él / ella / usted comía, vivía',
            'ellos / ellas / ustedes comían, vivían',
            'No stem changes: puedo → podía, pienso → pensaba',
          ],
        },
      },
      { say: 'Only three verbs are irregular, and they are verbs you use every day. Learn these three and the rest of the imperfect is easy.' },
      {
        say: 'Ser, ir and ver. Say them aloud and notice the accents: éramos, íbamos and veíamos all carry one.',
        board: {
          title: 'The three irregulars',
          lines: [
            'ser:  era, eras, era, éramos, eran',
            'ir:   iba, ibas, iba, íbamos, iban',
            'ver:  veía, veías, veía, veíamos, veían',
            'hay → había (there was, there were)',
          ],
        },
      },
      { say: 'Habit and scene share one feature: neither has a clear start or end. If you cannot say when it began or ended, reach for the imperfect.' },
      { phrase: { text: 'Éramos felices.', say: 'EH-rah-mohs feh-LEE-sehs', means: 'We were happy.' } },
      {
        check: {
          ask: 'Complete: “Cuando era niño, ___ con mis primos todos los días.”',
          replies: ['jugué', 'jugaba', 'juego'],
          right: 1,
          why: 'Cuando era niño sets a long stretch of time, and todos los días is a habit. The imperfect jugaba says I used to play. Jugué is one finished event.',
        },
      },
      {
        say: 'Use the imperfect for three things: what used to happen, how things were, and what was going on. Habit, scene and description.',
        board: {
          title: 'When to use the imperfect',
          lines: [
            'Habits: De niño jugaba al fútbol todos los días.',
            'Age and time: Tenía diez años. Eran las ocho.',
            'Weather and scenery: Hacía frío. Había un río.',
            'Feelings and descriptions: Mi abuela era muy simpática.',
            'An action in progress: Yo leía mientras él cocinaba.',
          ],
        },
      },
      {
        say: 'Listen for these words. They signal a repeated or ongoing past, and each pairs naturally with the imperfect.',
        board: {
          title: 'Imperfect clue words',
          lines: [
            'siempre · todos los días · a menudo · normalmente',
            'cada verano · los domingos',
            'de niño · cuando era joven · cuando era pequeño',
            'mientras = while',
          ],
        },
      },
      { phrase: { text: 'Cuando era niño, vivía en un pueblo.', say: 'KWAHN-doh EH-rah NEE-nyoh, bee-BEE-ah ehn oon PWEH-bloh', means: 'When I was a child, I lived in a town.' } },
      { speak: { text: 'Cuando era niño, vivía en un pueblo.', say: 'KWAHN-doh EH-rah NEE-nyoh, bee-BEE-ah ehn oon PWEH-bloh', means: 'When I was a child, I lived in a town.' } },
      { phrase: { text: 'Tenía diez años.', say: 'teh-NEE-ah dyehs AH-nyohs', means: 'I was ten years old.' } },
      { phrase: { text: 'Íbamos a la playa cada verano.', say: 'EE-bah-mohs ah lah PLAH-yah KAH-dah beh-RAH-noh', means: 'We used to go to the beach every summer.' } },
      {
        check: {
          ask: 'What does “Íbamos a la playa cada verano” mean?',
          replies: ['We went to the beach one summer.', 'We used to go to the beach every summer.', 'We are going to the beach this summer.'],
          right: 1,
          why: 'Íbamos is the imperfect of ir, and cada verano is repeated. So it means we used to go every summer. One trip would be fuimos.',
        },
      },
      { say: 'Hay, there is, has an imperfect too: había. Había un río cerca. There was a river nearby. It is the same form for one river or ten.' },
      { say: 'Stems do not change in the imperfect. Puedo becomes podía, pienso becomes pensaba, duermo becomes dormía. The endings do all the work.' },
      { say: 'Two things going on at once use mientras with the imperfect: “Yo leía mientras mi madre cocinaba.” I was reading while my mother was cooking.' },
      { say: 'A word of warning about English. “Would” can mean a habit: “Every summer we would swim.” That is the imperfect: nadábamos. It is not the conditional.' },
      {
        lab: {
          title: 'Rosalía remembers',
          at: 2,
          intro: 'Come over to the tertulia table. Rosalía loves to tell how things were when she was small. Listen for the imperfect.',
          steps: [
            { do: 'Ask about her childhood', see: '“Cuando era niña, vivía en un pueblo pequeño. Mi abuelo tenía un huerto y yo lo ayudaba cada verano.” (…my grandfather had a vegetable garden and I helped him every summer.)' },
            {
              do: 'Notice the tense',
              ask: 'Why does Rosalía say vivía and not viví?',
              replies: ['She is describing how things were over time.', 'She is saying it happened once and ended.', 'Because the subject is yo.'],
              right: 0,
              why: 'Vivía paints the background of a period. Viví would suggest a finished event, such as “I lived there for a year and left.”',
            },
            {
              do: 'Ask how old she was',
              ask: 'She says: “Yo ___ ocho años.” Which fits her age then?',
              replies: ['tuve', 'tenía', 'tengo'],
              right: 1,
              why: 'Ages in the past use the imperfect: tenía ocho años, I was eight. Tengo is the present, and tuve would mean I got eight years.',
            },
            { do: 'Listen to her last line', see: '“Éramos pobres, pero éramos felices.” Éramos is ser in the imperfect, with the accent on the first e. Don Anselmo nods from across the room.' },
            { do: 'Tell her about yours', see: 'You say: “Cuando era niño, jugaba al fútbol con mis amigos.” Rosalía asks: “¿Y qué hacías los domingos?” She wants more, so you keep going.' },
          ],
          record: 'Write six sentences about your childhood: where you lived, what you did often, what you were like.',
          after: 'That is the imperfect at work: the scene, the habits, the feel of a time.',
        },
      },
      { translate: { ask: 'Write in Spanish: When I was a boy, I played soccer.', accept: ['Cuando era niño, jugaba al fútbol.', 'cuando era niño jugaba fútbol', 'cuando era pequeño, jugaba al fútbol', 'cuando era niña, jugaba al fútbol', 'jugaba al fútbol cuando era niño', 'de niño jugaba al fútbol', 'cuando yo era niño jugaba al fútbol', 'cuando era chico jugaba al fútbol', 'cuando era pequeño jugaba fútbol', 'de pequeño jugaba al fútbol'], hint: 'cuando era … + jugar in the imperfect' } },
      { translate: { ask: 'Write in Spanish: We used to go to the beach.', accept: ['Íbamos a la playa.', 'nosotros íbamos a la playa', 'solíamos ir a la playa'], hint: 'ir has its own imperfect' } },
      { translate: { ask: 'Write in Spanish: It was cold.', accept: ['Hacía frío.', 'hacia frio'], hint: 'weather uses hacer' } },
      {
        listen: {
          text: 'Mi abuela siempre cocinaba los domingos.',
          ask: 'What did Grandma use to do?',
          replies: ['Cook on Sundays', 'Cook once, last Sunday', 'Eat on Sundays'],
          right: 0,
          why: 'Siempre and los domingos show a habit, and cocinaba is the imperfect of cocinar: she used to cook.',
        },
      },
      { speak: { text: 'Íbamos a la playa cada verano.', say: 'EE-bah-mohs ah lah PLAH-yah KAH-dah beh-RAH-noh', means: 'We used to go to the beach every summer.' } },
      { speak: { text: 'Tenía diez años.', say: 'teh-NEE-ah dyehs AH-nyohs', means: 'I was ten years old.' } },
      { speak: { text: 'Mi abuela cocinaba todos los domingos.', say: 'mee ah-BWEH-lah koh-see-NAH-bah TOH-dohs lohs doh-MEEN-gohs', means: 'My grandmother cooked every Sunday.' } },
      {
        explain: {
          ask: 'Explain in your own words when Spanish uses the imperfect, and give one example of each use.',
          look: ['used to', 'description', 'ongoing'],
          model: 'The imperfect is for habits (jugaba todos los días), for ages, time, weather and descriptions (tenía diez años, hacía frío), and for what was going on in the background.',
        },
      },
      { pause: '¿Preguntas? Any questions about the endings or when to use this tense? Ask me — hold V to talk, or type it.' },
      { say: 'Your childhood is the best practice there is. You already know the facts, so you can put all your attention on the verbs.' },
    ],
    recap: [
      'The imperfect is the film, not the photo: habits, ages, time, weather, scenery and descriptions in the past.',
      '-ar: -aba, -abas, -aba, -ábamos, -aban. -er and -ir: -ía, -ías, -ía, -íamos, -ían.',
      'Only three irregulars: ser (era), ir (iba) and ver (veía). Hay becomes había.',
      'Clue words: siempre, todos los días, de niño, cuando era niño, mientras. “Would” as a habit is the imperfect.',
    ],
    words: [
      { term: 'era', means: 'I / he / she was', say: 'EH-rah' },
      { term: 'éramos', means: 'we were', say: 'EH-rah-mohs' },
      { term: 'iba', means: 'I / he / she used to go', say: 'EE-bah' },
      { term: 'íbamos', means: 'we used to go', say: 'EE-bah-mohs' },
      { term: 'veía', means: 'I / he / she used to see', say: 'beh-EE-ah' },
      { term: 'tenía', means: 'I / he / she had, used to have', say: 'teh-NEE-ah' },
      { term: 'vivía', means: 'I / he / she used to live', say: 'bee-BEE-ah' },
      { term: 'jugaba', means: 'I / he / she used to play', say: 'hoo-GAH-bah' },
      { term: 'había', means: 'there was, there were', say: 'ah-BEE-ah' },
      { term: 'siempre', means: 'always', say: 'SYEHM-preh' },
      { term: 'a menudo', means: 'often', say: 'ah meh-NOO-doh' },
      { term: 'cuando era niño', means: 'when I was a child', say: 'KWAHN-doh EH-rah NEE-nyoh' },
      { term: 'de niño', means: 'as a child', say: 'deh NEE-nyoh' },
      { term: 'mientras', means: 'while', say: 'MYEHN-trahs' },
    ],
    homework: {
      deed: 'Describe your childhood in Spanish: ten sentences, aloud to a person',
      how: 'Write ten sentences beginning Cuando era niño…: where you lived, what the weather was like, what you did on Sundays and every summer, who was there. Say them aloud to a friend or record a voice memo, and mark each verb you used in the imperfect.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'span201-4',
    title: 'Preterite or imperfect? Telling a whole story',
    minutes: 14,
    goals: [
      'Choose the preterite or the imperfect for each part of a story',
      'Tell an interrupted action with the imperfect and the preterite together',
      'Retell a short story of your own: scene, events and reaction',
    ],
    steps: [
      {
        say: '¡Muy buenas! Today the two tenses meet. A good story needs both: the film that runs, and the photographs that interrupt it.',
        board: {
          title: 'SPAN 201 · Lesson 4: A whole story',
          lines: [
            'Preterite: the events, one after another',
            'Imperfect: the scene, the habits, the background',
            'Interruptions: cenaba cuando sonó el teléfono',
            'Verbs that change meaning',
          ],
        },
      },
      {
        say: 'Here is the test you will use again and again. Ask yourself one question about each verb: did it happen and finish, or was it the setting?',
        board: {
          title: 'Which tense?',
          lines: [
            'PRETERITE = finished events, the plot',
            '   ayer, anoche, a las tres, dos veces, de repente',
            'IMPERFECT = the setting, the film',
            '   habits, age, time, weather, descriptions, in progress',
          ],
        },
      },
      {
        say: 'A story has a shape: the scene in the imperfect, then the events in the preterite, then the reaction. Read this one aloud.',
        board: {
          title: 'Una historia',
          lines: [
            'Era una noche fría y llovía.',
            'Caminaba a casa cuando vi a un perro.',
            'El perro tenía hambre.',
            'Le di pan y me siguió hasta la puerta.',
          ],
        },
      },
      { say: 'It was a cold night and it was raining. I was walking home when I saw a dog. It was hungry. I gave it bread and it followed me to the door.' },
      { say: 'Era, llovía, caminaba and tenía are scene and ongoing. Vi, di and siguió are events: single things that happened.' },
      { phrase: { text: 'Era una noche fría y llovía.', say: 'EH-rah OO-nah NOH-cheh FREE-ah ee yoh-BEE-ah', means: 'It was a cold night and it was raining.' } },
      { speak: { text: 'Era una noche fría y llovía.', say: 'EH-rah OO-nah NOH-cheh FREE-ah ee yoh-BEE-ah', means: 'It was a cold night and it was raining.' } },
      {
        check: {
          ask: 'Choose the verb: “Mientras yo ___ el periódico, sonó el teléfono.”',
          replies: ['leí', 'leía', 'leyó'],
          right: 1,
          why: 'The reading was in progress when the phone interrupted it. That is the imperfect: leía. Sonó, the interruption, is the preterite.',
        },
      },
      {
        say: 'This is the pattern of the interruption. A long action in the imperfect is cut by a short event in the preterite.',
        board: {
          title: 'The interruption',
          lines: [
            'Cenaba cuando sonó el teléfono.',
            '   (I was having dinner when the phone rang.)',
            'Dormía cuando llegaste.',
            'Two actions at once: Mientras yo estudiaba, él veía la tele.',
          ],
        },
      },
      { phrase: { text: 'Cenaba cuando sonó el teléfono.', say: 'seh-NAH-bah KWAHN-doh soh-NOH ehl teh-LEH-foh-noh', means: 'I was having dinner when the phone rang.' } },
      { say: 'A chain of finished events is all preterite, in order: “Llegué, abrí la puerta, entré.” One photograph after another.' },
      {
        say: 'Words help. These cue words almost always go with one tense. Use them as handles, but check the idea behind them.',
        board: {
          title: 'Cue words',
          lines: [
            'Preterite: ayer · anoche · de repente · entonces · luego',
            '           una vez · dos veces · el lunes · primero',
            'Imperfect: siempre · todos los días · a menudo',
            '           de niño · normalmente · mientras',
          ],
        },
      },
      {
        check: {
          ask: 'Choose: “Ayer a las tres, ella ___ a la oficina.”',
          replies: ['llegó', 'llegaba', 'llegué'],
          right: 0,
          why: 'Ayer and a las tres name a specific finished moment: llegó, she arrived. Llegaba would mean she used to arrive, or was arriving.',
        },
      },
      { say: 'Some verbs change meaning with the tense. In the preterite, conocer is to meet and saber is to find out. In the imperfect they are to know.' },
      {
        say: 'Compare these pairs. In each, the imperfect is the state and the preterite is the start of it.',
        board: {
          title: 'Same verb, new meaning',
          lines: [
            'Conocía a Ana. = I knew Ana.',
            'Conocí a Ana ayer. = I met Ana yesterday.',
            'Sabía la noticia. = I knew the news.',
            'Supe la noticia ayer. = I found out the news yesterday.',
          ],
        },
      },
      {
        check: {
          ask: 'What does “Conocí a Marta en 2020” mean?',
          replies: ['I know Marta since 2020.', 'I knew Marta in 2020.', 'I met Marta in 2020.'],
          right: 2,
          why: 'In the preterite, conocer means to meet: the first time. “Conocía” would say you already knew her.',
        },
      },
      {
        lab: {
          title: 'Don Anselmo tells his morning',
          at: 1,
          intro: 'Come over to the newsstand. Don Anselmo is telling the story of his morning. Listen for which tense does which job.',
          steps: [
            { do: 'Hear how he begins', see: '“Ayer abrí el quiosco a las siete. Hacía mucho frío y llovía. Un hombre esperaba en la puerta.” (I opened the stand at seven. It was very cold and raining. A man was waiting at the door.)' },
            {
              do: 'Look at abrí and hacía',
              ask: 'Why abrí, but hacía frío and llovía?',
              replies: ['Opening was a finished event; the cold and rain were the setting.', 'Abrí is a different verb, so it uses a different tense.', 'Weather is always imperfect, in any story.'],
              right: 0,
              why: 'Abrí is one event with an end. Hacía and llovía describe the scene around it. Weather can also be preterite when it is one finished event.',
            },
            { do: 'Listen to the interruption', see: '“Cuando el hombre entró, yo leía el periódico.” (When the man came in, I was reading the paper.) Don Anselmo points at one verb, then the other.' },
            {
              do: 'Decide who interrupted whom',
              ask: 'Which action interrupted which?',
              replies: ['The man’s entering interrupted the reading.', 'The reading interrupted the man’s entering.'],
              right: 0,
              why: 'The preterite entró is the short event. The imperfect leía is the long action in progress. The short event cuts into the long one.',
            },
            {
              do: 'Finish his sentence',
              ask: '“El hombre ___ un periódico y salió.” He bought a paper and left. Which verb fits?',
              replies: ['compraba', 'compra', 'compró'],
              right: 2,
              why: 'Two finished events in a row, bought and left: compró, salió. Both are preterite.',
            },
          ],
          record: 'Write a story of five sentences: two for the scene (imperfect), two events (preterite) and one reaction.',
          after: 'Scene, events, reaction. Every story, from a joke to a novel, is built that way.',
        },
      },
      { translate: { ask: 'Write in Spanish: It was raining when I arrived.', accept: ['Llovía cuando llegué.', 'cuando llegué, llovía', 'cuando llegué llovía', 'estaba lloviendo cuando llegué', 'llovía cuando yo llegué', 'cuando yo llegué llovía'], hint: 'llover in the imperfect; llegar, yo' } },
      { translate: { ask: 'Write in Spanish: I was reading when the phone rang.', accept: ['Leía cuando sonó el teléfono.', 'yo leía cuando sonó el teléfono', 'cuando sonó el teléfono, leía', 'cuando sonó el teléfono yo leía', 'leía cuando el teléfono sonó', 'estaba leyendo cuando sonó el teléfono'], hint: 'leer in the imperfect; sonar in the preterite' } },
      { translate: { ask: 'Write in Spanish: I met Marta last year.', accept: ['Conocí a Marta el año pasado.', 'el año pasado conocí a marta', 'yo conocí a marta el año pasado'], hint: 'conocer, preterite, plus a' } },
      {
        listen: {
          text: 'Cuando llegué, todos dormían.',
          ask: 'What was happening when you arrived?',
          replies: ['Everyone was asleep.', 'Everyone fell asleep.', 'Everyone is sleeping.'],
          right: 0,
          why: 'Llegué is the event, and dormían is the state around it: everyone was sleeping. Fell asleep would be se durmieron.',
        },
      },
      { phrase: { text: 'De repente, vi a un perro.', say: 'deh rreh-PEHN-teh, BEE ah oon PEH-rroh', means: 'Suddenly, I saw a dog.' } },
      { phrase: { text: 'Conocí a Ana ayer.', say: 'koh-noh-SEE ah AH-nah ah-YEHR', means: 'I met Ana yesterday.' } },
      { speak: { text: 'Conocí a Ana ayer.', say: 'koh-noh-SEE ah AH-nah ah-YEHR', means: 'I met Ana yesterday.' } },
      { speak: { text: 'Llegué a casa y todos dormían.', say: 'yeh-GEH ah KAH-sah ee TOH-dohs dohr-MEE-ahn', means: 'I got home and everyone was asleep.' } },
      {
        note: {
          prompt: 'Write a short story of your own in five sentences. Mark which verbs are the scene and which are events.',
          example: 'Hacía sol. Yo caminaba por el parque cuando vi a una amiga. Hablamos una hora.',
        },
      },
      { pause: '¿Preguntas? Any questions about choosing the tense, the interruption or the verbs that change meaning? Ask me — hold V to talk, or type it.' },
      { say: 'A story to finish. Una noche, mientras yo hablaba en la radio, la luz se apagó. Entonces canté y la gente me escribió cartas.' },
      { say: 'One night, while I talked on the radio, the light went out (se apagó). Then I sang, and people wrote me letters. Hablaba is the film.' },
    ],
    recap: [
      'The preterite carries the plot: finished events, in order. The imperfect carries the scene: habits, ages, weather, what was in progress.',
      'An interruption pairs them: Cenaba (imperfect) cuando sonó (preterite) el teléfono.',
      'Cue words help: ayer, de repente, entonces for the preterite; siempre, mientras, de niño for the imperfect.',
      'Conocí is I met and conocía is I knew; supe is I found out and sabía is I knew.',
    ],
    words: [
      { term: 'de repente', means: 'suddenly', say: 'deh rreh-PEHN-teh' },
      { term: 'entonces', means: 'then, so', say: 'ehn-TOHN-sehs' },
      { term: 'luego', means: 'then, later', say: 'LWEH-goh' },
      { term: 'primero', means: 'first', say: 'pree-MEH-roh' },
      { term: 'una vez', means: 'once, one time', say: 'OO-nah BEHS' },
      { term: 'mientras', means: 'while', say: 'MYEHN-trahs' },
      { term: 'sonó', means: 'it rang, it sounded', say: 'soh-NOH' },
      { term: 'conocí', means: 'I met', say: 'koh-noh-SEE' },
      { term: 'conocía', means: 'I knew (a person)', say: 'koh-noh-SEE-ah' },
      { term: 'supe', means: 'I found out', say: 'SOO-peh' },
      { term: 'sabía', means: 'I knew', say: 'sah-BEE-ah' },
      { term: 'la historia', means: 'the story', say: 'lah ees-TOH-ryah' },
      { term: 'el cuento', means: 'the tale, the short story', say: 'ehl KWEHN-toh' },
    ],
    homework: {
      deed: 'Tell a true story from your life in Spanish, aloud, with both tenses',
      how: 'Pick a real story from your life: a trip, a mishap, a day. Write six to eight sentences: two or three of scene in the imperfect, the rest events in the preterite, and one interruption with cuando. Tell it aloud to a person or a voice memo, then label every verb scene or event.',
    },
  },
];

export const EXAM = [
  {
    ask: 'Which sentence says “She worked yesterday”?',
    replies: ['Ayer trabajó.', 'Ayer trabajé.', 'Ayer trabajo.', 'Ayer trabajaba siempre.'],
    right: 0,
    why: 'She takes -ó with an accent: trabajó. Trabajé is I worked, trabajo is I work, and trabajaba siempre is a habit.',
  },
  {
    ask: 'How do you say “I arrived early” (llegar, temprano)?',
    replies: ['Llegé temprano.', 'Llegó temprano.', 'Llegué temprano.', 'Llegi temprano.'],
    right: 2,
    why: 'Llegar ends in -gar, so yo adds a u to keep the hard g: llegué. Llegó means she arrived.',
  },
  {
    ask: 'Which is the preterite of comer for “they ate”?',
    replies: ['comían', 'comaron', 'comerán', 'comieron'],
    right: 3,
    why: 'Ellos with an -er verb takes -ieron: comieron. Comían is the imperfect, and comerán is the future.',
  },
  {
    ask: 'What does fue mean in “Mi abuelo fue a Madrid en 1990”?',
    replies: ['was', 'went', 'will be', 'is going'],
    right: 1,
    why: 'Ser and ir share fue. With a destination, a Madrid, it is ir: my grandfather went to Madrid.',
  },
  {
    ask: 'Choose the correct form: “Ellos ___ la verdad.” (decir, preterite)',
    replies: ['dijieron', 'dieron', 'dijeron', 'decieron'],
    right: 2,
    why: 'Decir has the j stem dij-, and j-stems take -eron, not -ieron: dijeron.',
  },
  {
    ask: '“Cuando era niña, jugaba en la calle todos los días.” Why jugaba?',
    replies: ['It is a habit in the past.', 'It is one finished event.', 'It is a plan for the future.', 'It is a polite request.'],
    right: 0,
    why: 'Cuando era niña and todos los días signal a repeated habit: the imperfect. A single finished event would be the preterite.',
  },
  {
    ask: 'Which is the imperfect of ir for “we used to go”?',
    replies: ['fuimos', 'vamos', 'iremos', 'íbamos'],
    right: 3,
    why: 'Ir is irregular in the imperfect: iba, ibas, iba, íbamos, iban. Fuimos is the preterite, we went once.',
  },
  {
    ask: 'Complete: “Eran las ocho y ___ frío.” (it was cold)',
    replies: ['hizo', 'hacía', 'hace', 'hacen'],
    right: 1,
    why: 'Time and weather as a scene use the imperfect: Eran las ocho y hacía frío. Hizo would be one finished event.',
  },
  {
    ask: 'Choose: “Cenaba cuando ___ el teléfono.”',
    replies: ['sonó', 'sonaba', 'sonaría', 'sonar'],
    right: 0,
    why: 'The phone call is a short event that interrupts the long action, dinner. The interruption is the preterite: sonó.',
  },
  {
    ask: 'What does “Supe la noticia ayer” mean?',
    replies: ['I knew the news yesterday.', 'I will know the news yesterday.', 'I found out the news yesterday.', 'I told the news yesterday.'],
    right: 2,
    why: 'In the preterite, saber means to find out, the start of knowing. Sabía would be I knew, the state.',
  },
];
