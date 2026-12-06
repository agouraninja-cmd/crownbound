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
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'span201-5',
    title: 'Un día completo: the regular preterite, sure and fast',
    minutes: 12,
    goals: [
      'Tell a whole day with regular preterite verbs and no slips',
      'Catch the four classic mistakes in your own sentences',
      'Check a paragraph in three passes: who, when, ending',
    ],
    steps: [
      {
        say: '¡Buenas! In unit one you learned the endings. Today you use them until your hands know them. We build one whole day, from breakfast to bed.',
        board: {
          title: 'SPAN 201 · Lesson 5: Un día completo',
          lines: [
            'A worked day, then two of your own',
            'The four classic mistakes',
            'The three-pass check',
            'Telling a day aloud without stopping',
          ],
        },
      },
      {
        say: 'Here is a worked day. Read it once for meaning, then once for endings. Every verb is regular and every one is preterite.',
        board: {
          title: 'Mi día de ayer',
          lines: [
            'Desayuné con mi tío y salí a las ocho.',
            'Tomé el autobús y llegué a las nueve.',
            'Trabajé hasta las cinco.',
            'Cené, miré la tele y escribí un mensaje.',
          ],
        },
      },
      { say: 'I had breakfast with my uncle and left at eight. I took the bus, arrived at nine and worked till five. I ate dinner, watched TV and wrote a message.' },
      { say: 'Notice the rhythm. Each verb is one short event, and time words like a las ocho and hasta las cinco mark its edges. That is the preterite.' },
      {
        say: 'Now the four classic mistakes. Almost every wrong preterite you will ever write is one of these. Learn to hunt them.',
        board: {
          title: 'Four mistakes to hunt',
          lines: [
            '1. Missing accent: hablo (I talk) vs habló (she talked)',
            '2. yo spelling: llegé ✗ → llegué ✓',
            '3. ellos ending: -aron for -ar, -ieron for -er/-ir',
            '4. Wrong subject: “Ella trabajé” ✗ → trabajó ✓',
          ],
        },
      },
      { say: 'Mistake one hides best. In writing, a missing accent changes the tense, so it is not a small thing. In speech it is your stress: ha-BLÓ, not HA-blo.' },
      { say: 'Mistake two is the yo spelling from unit one. Mistake three is the ellos ending: -aron after -ar verbs, -ieron after -er and -ir.' },
      { phrase: { text: 'Salí de casa a las ocho.', say: 'sah-LEE deh KAH-sah ah lahs OH-choh', means: 'I left the house at eight.' } },
      { speak: { text: 'Salí de casa a las ocho.', say: 'sah-LEE deh KAH-sah ah lahs OH-choh', means: 'I left the house at eight.' } },
      {
        check: {
          ask: 'Last Saturday you played the guitar. Complete: “El sábado ___ la guitarra.” (tocar, yo)',
          replies: ['tocé', 'toqué', 'tocó'],
          right: 1,
          why: 'Tocar ends in -car, so yo needs qu to keep the k sound: toqué. Tocé would be read “toh-SEH.” Tocó is she played.',
        },
      },
      {
        say: 'Next, a three-pass check you can use on any paragraph. Pass one: who is doing it? Pass two: is it finished? Pass three: does the ending match both?',
        board: {
          title: 'The three-pass check',
          lines: [
            'Pass 1 · WHO: yo, tú, él, nosotros, ellos?',
            'Pass 2 · WHEN: a finished event? (ayer, anoche, a las tres)',
            'Pass 3 · ENDING: -é -aste -ó -amos -aron / -í -iste -ió -imos',
            'Then read it aloud. Your ear catches what your eye missed.',
          ],
        },
      },
      {
        check: {
          ask: 'Which of these sentences has a spelling mistake?',
          replies: ['Ayer empecé a las ocho.', 'Ayer busqué las llaves.', 'Ayer empezé a las ocho.'],
          right: 2,
          why: 'Empezar ends in -zar, so yo changes z to c before e: empecé. “Empezé” keeps the z and breaks the rule. Busqué is correct.',
        },
      },
      { say: 'One more trap: nosotros. Hablamos can be now or then. In writing, add a clock word: “Ayer hablamos.” The word does the work the accent cannot.' },
      { say: 'Reading is not enough. Cover the endings on your own page, write the verb from the stem, then uncover and compare. That is real practice.' },
      { say: 'Now Rosalía has a day of her own to check. She writes fast, so her mistakes are the real kind. Go to the tertulia table and help her.' },
      {
        lab: {
          title: 'Rosalía’s dinner, hunted for mistakes',
          at: 2,
          intro: 'Come to the tertulia table. Rosalía wrote down her evening, and a few mistakes crept in. Help her find them.',
          steps: [
            { do: 'Read her first lines', see: '“Anoche cené con mi hermana. Ella llegó tarde y yo pagué la cuenta. Después caminamos por el parque y hablamos dos horas.”' },
            {
              do: 'Find the yo with a spelling change',
              ask: 'Which verb is yo, with the spelling change?',
              replies: ['llegó', 'pagué', 'caminamos'],
              right: 1,
              why: 'Pagué is yo, and the g becomes gu to keep the hard sound. Llegó is she, and caminamos is we.',
            },
            {
              do: 'Check “caminamos”',
              ask: 'Caminamos looks the same in present and past. What tells you it is past?',
              replies: ['The word después puts the story in the past.', 'The accent on the last a.', 'Nothing, it is always present.'],
              right: 0,
              why: 'The context does it. Nosotros -ar verbs have no accent in either tense, so a time word or the story around it makes it past.',
            },
            {
              do: 'Fix her slip',
              ask: 'She first wrote “Mi hermana llegé tarde.” What is wrong?',
              replies: ['Llegé is the yo form; for she it is llegó.', 'Llegar is irregular here.', 'Nothing is wrong.'],
              right: 0,
              why: 'Llegué is yo (with the u). A sister is ella, so the ending is -ó with an accent: llegó. Spot the subject first.',
            },
          ],
          record: 'Write six sentences about your evening yesterday. Run the three-pass check on each one.',
          after: 'Who, when, ending. Three passes, and most mistakes are caught before anyone else sees them.',
        },
      },
      { translate: { ask: 'Write in Spanish: I took the bus and arrived at nine.', accept: ['Tomé el autobús y llegué a las nueve.', 'tomé el bus y llegué a las nueve', 'yo tomé el autobús y llegué a las nueve'], hint: 'tomar and llegar, both yo' } },
      { translate: { ask: 'Write in Spanish: My brothers paid the bill.', accept: ['Mis hermanos pagaron la cuenta.', 'mis hermanos pagaron la cuenta'], hint: 'pagar, ellos: no spelling change' } },
      {
        listen: {
          text: 'Anoche escribí un mensaje y llamé a mi tía.',
          ask: 'What did the speaker do last night?',
          replies: ['Wrote a message and called an aunt', 'Read a book and called a friend', 'Sent a gift and visited an uncle'],
          right: 0,
          why: 'Escribí is I wrote, mensaje is message, llamé is I called and tía is aunt. Both verbs are yo, so both end with the accent on the last syllable.',
        },
      },
      { phrase: { text: 'Mis hermanos comieron todo el pastel.', say: 'mees ehr-MAH-nohs koh-MYEH-rohn TOH-doh ehl pahs-TEHL', means: 'My brothers ate the whole cake.' } },
      { phrase: { text: 'Mi tío desayunó con nosotros.', say: 'mee TEE-oh deh-sah-yoo-NOH kohn noh-SOH-trohs', means: 'My uncle had breakfast with us.' } },
      { phrase: { text: 'Pagué la cuenta y salimos.', say: 'pah-GEH lah KWEHN-tah ee sah-LEE-mohs', means: 'I paid the bill and we left.' } },
      { speak: { text: 'Mis hermanos comieron todo el pastel.', say: 'mees ehr-MAH-nohs koh-MYEH-rohn TOH-doh ehl pahs-TEHL', means: 'My brothers ate the whole cake.' } },
      { speak: { text: 'Ayer trabajé hasta las cinco.', say: 'ah-YEHR trah-bah-HEH AHS-tah lahs SEEN-koh', means: 'Yesterday I worked until five.' } },
      {
        note: {
          prompt: 'Write your own checklist: the four mistakes, each with one correct example from your own life.',
          example: 'Accent: hablé con mi jefe. yo: busqué mi teléfono. ellos: mis primos salieron.',
        },
      },
      { pause: '¿Preguntas? Any questions about the accents, the yo spellings or the three-pass check? Ask me — hold V to talk, or type it.' },
      { say: 'Tonight, tell your day aloud in six sentences without stopping. If you stall on a verb, mark it and look it up tomorrow. That list is your syllabus.' },
    ],
    recap: [
      'Four mistakes cause most wrong preterites: a missing accent, the yo spelling change, the ellos ending, and the wrong subject.',
      'Check a paragraph in three passes: who is doing it, is it finished, does the ending match both.',
      'Nosotros looks the same in present and past for -ar and -ir verbs, so a time word like ayer or anoche carries the tense.',
      'Say your sentences aloud. The stress on the last syllable (habló, llegué) is what separates past from present.',
    ],
    words: [
      { term: 'desayuné', means: 'I had breakfast', say: 'deh-sah-yoo-NEH' },
      { term: 'salí', means: 'I left, I went out', say: 'sah-LEE' },
      { term: 'tomé', means: 'I took, I drank', say: 'toh-MEH' },
      { term: 'toqué', means: 'I played (an instrument), I touched', say: 'toh-KEH' },
      { term: 'empecé', means: 'I began', say: 'ehm-peh-SEH' },
      { term: 'busqué', means: 'I looked for', say: 'boos-KEH' },
      { term: 'pagué', means: 'I paid', say: 'pah-GEH' },
      { term: 'la cuenta', means: 'the bill', say: 'lah KWEHN-tah' },
      { term: 'hasta', means: 'until', say: 'AHS-tah' },
      { term: 'el pastel', means: 'the cake', say: 'ehl pahs-TEHL' },
    ],
    homework: {
      deed: 'Write and check yesterday in Spanish with the three-pass check',
      how: '1. On paper or in a notes app, write eight sentences about yesterday, all regular preterite verbs. 2. Under each, mark who, when and ending (the three passes). 3. Fix every mistake you find and keep the fixed page. 4. Read it aloud once and note any verb that made you stall.',
      link: 'https://www.spanishdict.com',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'span201-6',
    title: 'Hice, pude, durmió: irregulars without hesitation',
    minutes: 13,
    goals: [
      'Pull the right irregular stem from memory, by family',
      'Handle -ir stem changers (durmió, pidió) and y-verbs (leyó, oyó)',
      'Tell what poder and querer mean in the preterite: managed, tried, refused',
    ],
    steps: [
      {
        say: '¡Muy buenas! The irregular preterites are the verbs you use most, so today is about speed. You do not translate, you reach for the stem.',
        board: {
          title: 'SPAN 201 · Lesson 6: Irregulars at speed',
          lines: [
            'Reach for the stem by family',
            'Third-person changers: durmió, pidió, leyó',
            'Meaning changes: pude, quise',
            'A day told at speed',
          ],
        },
      },
      { say: 'Warm up. Say the yo form of tener, hacer, decir, venir and poder without looking: tuve, hice, dije, vine, pude. Those five already cover a whole day.' },
      {
        say: 'Here is the family sheet from lesson two, with two more members. Cover the right side with your hand and say each stem before you look.',
        board: {
          title: 'Stems by family',
          lines: [
            'u: tuv- estuv- pud- pus- sup-',
            'i: vin- quis- hic-',
            'j: dij- traj- conduj- traduj-  (-eron!)',
            'Endings for all: -e -iste -o -imos -ieron',
            'hacer: hice, hiciste, hizo (z before o)',
          ],
        },
      },
      { say: 'Verbs that end in -ducir, like traducir to translate and conducir to drive, follow the j family: traduje, condujiste, tradujeron.' },
      { say: 'Any -ir verb that changes its stem in the present does it in él and ellos too: sentir becomes sintió, preferir becomes prefirió, morir becomes murió.' },
      {
        say: 'Now the third-person changers. In él and ellos only, a vowel shifts, or an i turns into y between vowels. Yo and tú stay regular.',
        board: {
          title: 'Only él and ellos change',
          lines: [
            'dormir: dormí, dormiste, DURMIÓ, dormimos, DURMIERON',
            'pedir: pedí, pediste, PIDIÓ, pedimos, PIDIERON',
            'leer: leí, leíste, LEYÓ, leímos, LEYERON',
            'oír: oí, oíste, OYÓ, oímos, OYERON',
          ],
        },
      },
      { say: 'Why the y? Leió would put three vowels in a row, and Spanish smooths them with a y. The same happens in creer, caer and construir.' },
      { phrase: { text: 'Mi abuela durmió diez horas.', say: 'mee ah-BWEH-lah door-MYOH dyehs OH-rahs', means: 'My grandmother slept ten hours.' } },
      { speak: { text: 'Mi abuela durmió diez horas.', say: 'mee ah-BWEH-lah door-MYOH dyehs OH-rahs', means: 'My grandmother slept ten hours.' } },
      {
        check: {
          ask: 'Complete: “Mis padres no ___ venir a la fiesta.” (poder, they could not)',
          replies: ['podieron', 'pudiaron', 'pudieron'],
          right: 2,
          why: 'Poder uses the stem pud- and the irregular ending -ieron: pudieron. Podieron keeps the old stem, and pudiaron mixes up the ending.',
        },
      },
      {
        say: 'Some verbs shift meaning in the preterite. Poder and querer are the big ones. They tell you what actually happened, not just what was possible.',
        board: {
          title: 'Meaning in the preterite',
          lines: [
            'Pude abrirla. = I managed to open it.',
            'No pude abrirla. = I tried and failed.',
            'Quise hablar. = I tried to talk.',
            'No quise hablar. = I refused to talk.',
          ],
        },
      },
      { say: 'So “No pude” is not “I did not want to.” It is “I tried and could not.” And “No quise” is stronger than it looks: I refused. Choose with care.' },
      {
        check: {
          ask: 'Marta says: “No quise ir a la reunión.” What does that mean?',
          replies: ['She was not able to go.', 'She refused to go to the meeting.', 'She did not know about the meeting.'],
          right: 1,
          why: 'In the preterite, no quise means I refused, and the choice was hers. If she tried and failed she would say no pude.',
        },
      },
      {
        check: {
          ask: 'Complete: “Ella ___ la mesa antes de cenar.” (poner)',
          replies: ['puso', 'ponió', 'pusó'],
          right: 0,
          why: 'Poner has the stem pus-, and ella takes -o with no accent: puso. Ponió is regular and wrong, and pusó adds an accent that does not belong.',
        },
      },
      { say: 'To drill alone, say the infinitive, then the yo form, then the ellos form. If either takes over a second, it joins your card pile.' },
      { say: 'One reminder: hacer gives hizo, with a z, only before o. The rest keep the c: hice, hiciste, hicimos, hicieron. One letter, one reason.' },
      {
        lab: {
          title: 'Don Anselmo’s irregular run',
          at: 1,
          intro: 'Come over to the newsstand. Don Anselmo is reading out his week, and every verb is an irregular. Keep up if you can.',
          steps: [
            { do: 'Hear the first lines', see: '“El lunes no pude abrir el quiosco. Mi hija trajo las llaves y dijo que había mucha cola.” (On Monday I could not open the stand. My daughter brought the keys and said there was a long line.)' },
            {
              do: 'Place trajo',
              ask: 'Which stem family does trajo belong to?',
              replies: ['The j family: traj-', 'The u family: tuv-', 'The i family: vin-'],
              right: 0,
              why: 'Traer is a j-stem verb: traje, trajiste, trajo, trajimos, trajeron. Dijo comes from dij-, the same family.',
            },
            {
              do: 'Hear another page',
              ask: 'He says “Mis clientes pidieron el periódico.” Which verb changed its vowel?',
              replies: ['pidieron, from pedir', 'clientes', 'periódico'],
              right: 0,
              why: 'Pedir changes e to i in él and ellos only: pidió, pidieron. Yo stays regular: pedí.',
            },
            {
              do: 'Fix his sentence',
              ask: '“Ayer yo ___ las noticias en la radio.” (oír, yo)',
              replies: ['oyó', 'oí', 'oyí'],
              right: 1,
              why: 'The y appears only in él and ellos: oyó, oyeron. Yo is oí, with the accent on the í.',
            },
          ],
          record: 'Make a sheet of the verbs that gave you trouble today, each with its stem and one sentence.',
          after: 'Family, then stem, then ending. With practice it takes you a second, not ten.',
        },
      },
      { translate: { ask: 'Write in Spanish: We could not come yesterday.', accept: ['Ayer no pudimos venir.', 'no pudimos venir ayer', 'ayer no pudimos venir'], hint: 'poder, nosotros: pud-' } },
      { translate: { ask: 'Write in Spanish: She read the whole book.', accept: ['Leyó todo el libro.', 'ella leyó todo el libro', 'leyó el libro entero'], hint: 'leer, ella: the y form' } },
      {
        listen: {
          text: 'Mis primos vinieron y trajeron pan.',
          ask: 'What did your cousins do?',
          replies: ['They came and brought bread', 'They left and took bread', 'They called and asked for bread'],
          right: 0,
          why: 'Vinieron is they came (venir, vin-) and trajeron is they brought (traer, traj-). Both end in -eron after a j.',
        },
      },
      { phrase: { text: 'No pude abrir la puerta.', say: 'noh POO-deh ah-BREER lah PWEHR-tah', means: 'I could not open the door.' } },
      { phrase: { text: 'Mis primos trajeron pan.', say: 'mees PREE-mohs trah-HEH-rohn pahn', means: 'My cousins brought bread.' } },
      { phrase: { text: 'Mi jefe pidió un informe.', say: 'mee HEH-feh pee-DYOH oon een-FOHR-meh', means: 'My boss asked for a report.' } },
      { speak: { text: 'Mi jefe pidió un informe.', say: 'mee HEH-feh pee-DYOH oon een-FOHR-meh', means: 'My boss asked for a report.' } },
      { speak: { text: 'Ayer hice, dije y tuve de todo.', say: 'ah-YEHR EE-seh DEE-heh ee TOO-beh deh TOH-doh', means: 'Yesterday I did, said and had a bit of everything.' } },
      {
        explain: {
          ask: 'Explain in your own words the difference between “no pude” and “no quise”, and when you would use each.',
          look: ['tried', 'failed', 'refused', 'choice', 'preterite'],
          model: 'No pude means I tried and could not: it was out of my hands. No quise means I refused: it was my choice. Both describe what happened once, so they use the preterite.',
        },
      },
      { pause: '¿Preguntas? Any questions about the families, the changers or what pude and quise mean? Ask me — hold V to talk, or type it.' },
      { say: 'Drill it the easy way. On a card write the infinitive on one side and the yo and ellos forms on the other. Ten cards, five minutes a day.' },
    ],
    recap: [
      'Reach for the stem by family: u (tuv-, pud-, pus-, sup-), i (vin-, quis-, hic-), j (dij-, traj-, traduj-, with -eron).',
      'Only él and ellos change in dormir, pedir, leer and oír: durmió, pidió, leyó, oyeron. Yo and tú stay regular.',
      'Pude means I managed to; no pude means I tried and failed. Quise means I tried; no quise means I refused.',
      'A card deck of infinitive on one side, yo and ellos forms on the other, drilled daily, is the fastest way to make them automatic.',
    ],
    words: [
      { term: 'pude', means: 'I managed to, I was able to', say: 'POO-deh' },
      { term: 'quise', means: 'I tried to, I wanted to', say: 'KEE-seh' },
      { term: 'puso', means: 'she put, she set', say: 'POO-soh' },
      { term: 'trajo', means: 'she brought', say: 'TRAH-hoh' },
      { term: 'durmió', means: 'she slept', say: 'door-MYOH' },
      { term: 'pidió', means: 'she asked for, ordered', say: 'pee-DYOH' },
      { term: 'leyó', means: 'she read', say: 'leh-YOH' },
      { term: 'oyeron', means: 'they heard', say: 'oh-YEH-rohn' },
      { term: 'tradujo', means: 'she translated', say: 'trah-DOO-hoh' },
      { term: 'el informe', means: 'the report', say: 'ehl een-FOHR-meh' },
    ],
    homework: {
      deed: 'Make ten irregular-verb cards and drill them for ten minutes',
      how: '1. Write ten index cards or notes-app cards: the infinitive on the front (tener, hacer, decir, venir, poder, poner, traer, dormir, pedir, leer). 2. On the back write the yo form and the ellos form. 3. Drill them aloud for ten minutes, checking the back. 4. Keep the pile of misses and do those again tomorrow.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'span201-7',
    title: 'Éramos y teníamos: describing a past scene',
    minutes: 12,
    goals: [
      'Describe a person, a place and a routine from the past in the imperfect',
      'Tell a habit from a single event, even when both mention the past',
      'Use the imperfect to be polite: quería, podía',
    ],
    steps: [
      {
        say: '¡Buenas tardes! Last time you reached for the preterite. Today you paint the scene behind it. Think of a photograph of your old street.',
        board: {
          title: 'SPAN 201 · Lesson 7: Éramos y teníamos',
          lines: [
            'Describing people, places and routines',
            'Habit or single event?',
            'Time, age and weather in a scene',
            'A polite imperfect: quería',
          ],
        },
      },
      {
        say: 'A worked scene. Notice that no verb here has a start or an end. We just see how things were.',
        board: {
          title: 'Mi barrio de niño',
          lines: [
            'Vivíamos en un barrio pequeño.',
            'Mi abuela tenía un jardín y siempre cocinaba.',
            'Los vecinos se conocían todos.',
            'Yo iba a la escuela a pie, y hacía frío.',
          ],
        },
      },
      { say: 'We lived in a small neighborhood. Grandma had a garden and always cooked. The neighbors knew each other. I walked to school, and it was cold.' },
      { say: 'Count what these verbs do: vivíamos, tenía, cocinaba, conocían, iba, hacía. Not one is a finished event. Each pans the camera across the scene.' },
      { say: 'Test a verb with “used to.” If “I used to…” fits, the imperfect is right. “Yesterday I used to go” sounds wrong in English too: ayer fui.' },
      {
        say: 'Here are the five jobs of the imperfect. If a verb does one of these, the imperfect is almost always right.',
        board: {
          title: 'Five jobs of the imperfect',
          lines: [
            'Habits: Iba al parque todos los sábados.',
            'Description: Mi casa era grande y tenía un patio.',
            'Time and age: Eran las ocho. Tenía diez años.',
            'Weather: Hacía sol. Llovía.',
            'In progress: Mi madre cocinaba mientras yo estudiaba.',
          ],
        },
      },
      { say: 'Watch “would.” “We would play every day” is a habit, so it is imperfect: jugábamos. “We would play if we could” is another idea, for later.' },
      { say: 'Descriptions are imperfect too: era grande, tenía un patio, estaba cansado. Choosing ser or estar works as it did in SPAN 103.' },
      { say: 'Listen for how real speakers open a memory: “Antes, los domingos íbamos a casa de mi abuela.” Antes and los domingos tell you a scene is starting.' },
      { phrase: { text: 'De niño iba al parque todos los sábados.', say: 'deh NEE-nyoh EE-bah ahl PAHR-keh TOH-dohs lohs SAH-bah-dohs', means: 'As a child I went to the park every Saturday.' } },
      { speak: { text: 'Mi casa era grande y tenía un patio.', say: 'mee KAH-sah EH-rah GRAHN-deh ee teh-NEE-ah oon PAH-tyoh', means: 'My house was big and had a patio.' } },
      {
        check: {
          ask: 'Choose: “Mientras yo estudiaba, mi hermano ___ música.”',
          replies: ['escuchaba', 'escuchó', 'escuché'],
          right: 0,
          why: 'Mientras sets two actions running side by side, and both are background to the scene: escuchaba. Escuchó would be one finished act, and escuché would mean I did the listening.',
        },
      },
      {
        check: {
          ask: 'Which sentence tells a habit?',
          replies: ['Ayer fui al parque.', 'El sábado pasado fuimos al parque.', 'De niño iba al parque todos los sábados.'],
          right: 2,
          why: 'Only the last one repeats: De niño and todos los sábados. The other two are single trips with a clear day, so they are preterite.',
        },
      },
      {
        say: 'One more imperfect trick, and it is useful at work. The imperfect of querer and poder softens a request. It sounds polite, not past.',
        board: {
          title: 'The polite imperfect',
          lines: [
            'Quería un café, por favor. = I’d like a coffee, please.',
            'Quería preguntar algo. = I wanted to ask something.',
            '¿Podía ayudarme? = Could you help me?',
            'Compare: Quiero un café. = I want a coffee. (blunt)',
          ],
        },
      },
      {
        check: {
          ask: 'At a café you say: “Quería un café con leche, por favor.” What do you mean?',
          replies: ['I wanted a coffee yesterday.', 'I would like a coffee with milk, please.', 'I used to order coffee every day.'],
          right: 1,
          why: 'Quería for a request is the polite “I would like.” The imperfect pushes the want back a little, which sounds softer than quiero.',
        },
      },
      { say: 'Before the lab: “Era feliz” describes a time, while “Fue feliz” sums up a finished period of life. Same verb, two tenses. Choose what you mean.' },
      {
        lab: {
          title: 'The café of Rosalía’s childhood',
          at: 2,
          intro: 'Come to the tertulia table. Rosalía is describing the café she knew as a girl. Listen for what is scene and what is event.',
          steps: [
            { do: 'Hear her description', see: '“Cuando yo era niña, el café era más pequeño. Mi abuelo servía el café, la gente leía el periódico y siempre había música.”' },
            {
              do: 'Label the verbs',
              ask: 'Servía, leía and había are all imperfect. Why?',
              replies: ['They describe how things used to be, repeated and ongoing.', 'They are irregular verbs.', 'They happened once yesterday.'],
              right: 0,
              why: 'These are the habits and the scene, with no clear start or end. Había is the imperfect of hay: there was, there were.',
            },
            {
              do: 'Hear the event',
              see: 'Rosalía smiles: “Un día, mi abuelo cerró el café y se fue al pueblo.” (One day my grandfather closed the café and went to the village.)',
            },
            {
              do: 'Compare the tenses',
              ask: 'Why are cerró and se fue preterite here?',
              replies: ['Each is one finished event: a single day.', 'They are the same family as hacía.', 'Because they sound shorter.'],
              right: 0,
              why: 'Un día points to one occasion. Scene in the imperfect, then an event in the preterite: that is the pattern you will use in every story.',
            },
          ],
          record: 'Describe a place from your childhood in five sentences in the imperfect: people, objects, weather, habits.',
          after: 'Now you can set a scene. Next time, we put scene and event together and tell the story.',
        },
      },
      { translate: { ask: 'Write in Spanish: When I was little, I lived in a small house.', accept: ['Cuando era pequeño, vivía en una casa pequeña.', 'cuando era pequeña vivía en una casa pequeña', 'de niño vivía en una casa pequeña', 'cuando era niño vivía en una casa pequeña', 'cuando era niña vivía en una casa pequeña', 'cuando yo era pequeño vivía en una casa pequeña'], hint: 'ser and vivir in the imperfect' } },
      { translate: { ask: 'Write in Spanish: It was raining and I was ten years old.', accept: ['Llovía y yo tenía diez años.', 'llovía y tenía diez años', 'yo tenía diez años y llovía', 'tenía diez años y llovía'], hint: 'llover and tener, imperfect' } },
      {
        listen: {
          text: 'Mi abuelo siempre contaba historias.',
          ask: 'What did your grandfather do?',
          replies: ['He always told stories', 'He wrote one story', 'He read the news'],
          right: 0,
          why: 'Siempre and contaba (imperfect of contar) signal a habit. He always told stories, over and over.',
        },
      },
      { phrase: { text: 'Antes, íbamos a casa de mi abuela.', say: 'AHN-tehs, ee-bah-mohs ah KAH-sah deh mee ah-BWEH-lah', means: 'We used to go to my grandmother’s house.' } },
      { phrase: { text: 'Hacía mucho frío y llovía.', say: 'ah-SEE-ah MOO-choh FREE-oh ee yoh-BEE-ah', means: 'It was very cold and raining.' } },
      { phrase: { text: 'Quería un café con leche, por favor.', say: 'keh-REE-ah oon kah-FEH kohn LEH-cheh, pohr fah-BOHR', means: 'I’d like a coffee with milk, please.' } },
      { speak: { text: 'Siempre había música en el café.', say: 'SYEHM-preh ah-BEE-ah MOO-see-kah ehn ehl kah-FEH', means: 'There was always music in the café.' } },
      { speak: { text: 'Quería preguntar algo.', say: 'keh-REE-ah preh-goon-TAHR AHL-goh', means: 'I wanted to ask something.' } },
      {
        note: {
          prompt: 'Describe the street, the school or the kitchen of your childhood in five sentences. Underline each imperfect verb.',
          example: 'Mi escuela era antigua. Tenía un patio grande. Los niños jugábamos al fútbol.',
        },
      },
      { pause: '¿Preguntas? Any questions about habits, scenes or the polite imperfect? Ask me — hold V to talk, or type it.' },
      { say: 'Tonight, pick a memory and say it as a film: who was there, what the place was like, what you used to do. No events yet. Just the scene.' },
    ],
    recap: [
      'The imperfect paints the scene: habits, descriptions, time and age, weather, and actions in progress, all with no clear start or end.',
      'A repeated past (siempre, todos los sábados, de niño) is imperfect. A single day, a single trip, is preterite.',
      'Eran las ocho, tenía diez años, hacía frío, había música: time, age, weather and hay always set the scene in the imperfect.',
      'Quería and podía soften a request. “Quería un café” is a polite “I would like a coffee,” not a story about the past.',
    ],
    words: [
      { term: 'el barrio', means: 'the neighborhood', say: 'ehl BAH-rryoh' },
      { term: 'el patio', means: 'the patio, the yard', say: 'ehl PAH-tyoh' },
      { term: 'los vecinos', means: 'the neighbors', say: 'lohs beh-SEE-nohs' },
      { term: 'a pie', means: 'on foot', say: 'ah PYEH' },
      { term: 'de niño', means: 'as a child', say: 'deh NEE-nyoh' },
      { term: 'siempre', means: 'always', say: 'SYEHM-preh' },
      { term: 'todos los sábados', means: 'every Saturday', say: 'TOH-dohs lohs SAH-bah-dohs' },
      { term: 'había', means: 'there was, there were', say: 'ah-BEE-ah' },
      { term: 'contaba', means: 'she used to tell', say: 'kohn-TAH-bah' },
      { term: 'quería', means: 'I wanted, I would like', say: 'keh-REE-ah' },
    ],
    homework: {
      deed: 'Describe a place from your childhood in Spanish and record it',
      how: '1. Pick one place: your street, a classroom, a grandparent’s kitchen. 2. Write eight to ten sentences in the imperfect: what it looked like, who was there, what you did, the weather. 3. Read it aloud and record it on your phone. 4. Keep the text and the recording.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'span201-8',
    title: 'Arreglar la historia: fixing tenses in a story',
    minutes: 13,
    goals: [
      'Find and fix tense mistakes in a short story',
      'Use estaba + -ando/-iendo for an action in progress',
      'Check your own story with a simple tense audit',
    ],
    steps: [
      {
        say: '¡Muy buenas! Today you edit. Anyone can write a story. A good writer can read one and say which tense is wrong and why. That is the skill.',
        board: {
          title: 'SPAN 201 · Lesson 8: Arreglar la historia',
          lines: [
            'The audit: scene or event?',
            'The progress form: estaba + -ando/-iendo',
            'A story with mistakes, fixed',
            'Connectors that build the plot',
          ],
        },
      },
      {
        say: 'Here is a broken story. Do not fix it yet. Read it once and notice which sentences feel wrong to you.',
        board: {
          title: 'Una historia con errores',
          lines: [
            'Ayer fui al banco.',
            'Había mucha gente y hizo calor.',
            'Esperé mucho, y mientras esperé, leí un libro.',
            'De repente, un hombre gritaba.',
          ],
        },
      },
      { say: 'Line one is fine: ayer, one trip. “Había mucha gente” is a scene and is right. “Hizo calor” should be hacía calor: weather is the background.' },
      { say: 'Next, “mientras esperé, leí”: while waiting, I read. Both happen at the same time as a scene, so both should be imperfect: mientras esperaba, leía.' },
      { say: 'Last, “de repente, un hombre gritaba.” De repente means suddenly: an event, a shout that began. So it is gritó. Now you try.' },
      {
        say: 'The audit is simple. For every verb, ask two questions. Can I count it, or give its time? If yes, preterite. Is it the background? Then imperfect.',
        board: {
          title: 'The tense audit',
          lines: [
            'Can I count it or time it? (dos veces, a las tres) → preterite',
            'Is it the background or in progress? → imperfect',
            'A sudden change? (de repente, entonces) → preterite',
            'Two things at once (mientras) → imperfect + imperfect',
          ],
        },
      },
      {
        check: {
          ask: 'Choose the pair: “Ayer, cuando yo ___ a casa, mi hermano ___.” (llegar; cocinar)',
          replies: ['llegué … cocinaba', 'llegaba … cocinó', 'llegué … cociné'],
          right: 0,
          why: 'Llegué is the event. Cocinaba is the action already in progress when I arrived. The short event interrupts the long one.',
        },
      },
      {
        say: 'There is a second way to say “in progress.” Estaba plus the -ando or -iendo form. It stresses the action as it unrolls: estaba leyendo.',
        board: {
          title: 'The progress form',
          lines: [
            'estar (imperfect) + -ando / -iendo',
            'hablar → estaba hablando',
            'comer → estaba comiendo',
            'vivir → estaba viviendo',
            'Estaba leyendo cuando sonó el teléfono.',
          ],
        },
      },
      { say: 'Notice what you just did: you gave each verb a reason. A tense is never random, and a reason you can say aloud is a reason you can check.' },
      { say: 'Both forms are right: leía and estaba leyendo. Use the plain imperfect for habits (siempre leía). Use estaba plus the verb to picture one moment.' },
      {
        check: {
          ask: 'Which sentence has a tense mistake?',
          replies: ['A los ocho años tenía un perro.', 'De niño jugué al fútbol todos los días.', 'Anoche vi una película.'],
          right: 1,
          why: 'Todos los días and de niño make it a habit, so it needs the imperfect: jugaba. “Jugué” would be one finished game.',
        },
      },
      {
        check: {
          ask: 'How do you say “I was studying when you called”?',
          replies: ['Estudié cuando llamaste.', 'Estuve estudiar cuando llamaste.', 'Estaba estudiando cuando llamaste.'],
          right: 2,
          why: 'Estaba plus -ando shows the studying already in progress. Llamaste, the call, is the finished event that interrupted.',
        },
      },
      { say: 'Last tool: connectors. Primero, luego, después, entonces, al final. They line up events like beads on a string, and each event is preterite.' },
      { say: 'In the lab, sort the cards fast, the way a card dealer would. Do not translate. Just ask: is this a film or a photograph?' },
      {
        lab: {
          title: 'The tense sorting board',
          at: 0,
          intro: 'Come to the demonstration table. I laid out verb cards from a story. Sort them: scene on the left, events on the right.',
          steps: [
            { do: 'Read the story', see: 'The cards tell: “Era de noche. Llovía. Yo caminaba a casa. Oí un ruido, miré atrás y vi un gato.” (It was night. It was raining. I was walking home. I heard a noise, looked back and saw a cat.)' },
            {
              do: 'Place era, llovía, caminaba',
              ask: 'Which pile do these three verbs go in?',
              replies: ['Scene: imperfect', 'Events: preterite'],
              right: 0,
              why: 'Time, weather and a walk in progress are all background. They set the film behind the photographs.',
            },
            {
              do: 'Place oí, miré, vi',
              ask: 'Which pile do these three go in?',
              replies: ['Scene: imperfect', 'Events: preterite'],
              right: 1,
              why: 'Each is a single finished act, one after another: heard, looked, saw. That is the plot.',
            },
            {
              do: 'Finish the story',
              ask: 'The cat ran away. Which verb finishes it? “El gato ___ corriendo.” Choose the one-event form.',
              replies: ['salió', 'salía', 'saldrá'],
              right: 0,
              why: 'The cat left in one burst, an event: salió. Salía would be a habit. Saldrá is future.',
            },
          ],
          record: 'Write a four-line story with one scene in the imperfect, two events in the preterite and one reaction.',
          after: 'Sorting is the whole skill. Do it quickly in your head and the right verb comes out.',
        },
      },
      { translate: { ask: 'Write in Spanish: While I was waiting, I read a book.', accept: ['Mientras esperaba, leía un libro.', 'mientras esperaba leía un libro', 'yo leía un libro mientras esperaba', 'leía un libro mientras esperaba', 'mientras esperaba estaba leyendo un libro'], hint: 'esperar and leer, both imperfect' } },
      { translate: { ask: 'Write in Spanish: Suddenly I heard a noise.', accept: ['De repente, oí un ruido.', 'de repente oí un ruido', 'oí un ruido de repente'], hint: 'oír, yo, preterite' } },
      {
        listen: {
          text: 'Estaba cocinando cuando llegaron mis primos.',
          ask: 'What was the speaker doing when the cousins arrived?',
          replies: ['Cooking', 'Studying', 'Sleeping'],
          right: 0,
          why: 'Estaba cocinando is was cooking, the action in progress. Llegaron is the event that interrupted it.',
        },
      },
      { phrase: { text: 'Primero llegué, luego comí y después salí.', say: 'pree-MEH-roh yeh-GEH, LWEH-goh koh-MEE ee dehs-PWEHS sah-LEE', means: 'First I arrived, then I ate and afterward I left.' } },
      { phrase: { text: 'Hacía calor y había mucha gente.', say: 'ah-SEE-ah kah-LOHR ee ah-BEE-ah MOO-chah HEHN-teh', means: 'It was hot and there were a lot of people.' } },
      { phrase: { text: 'De repente, un hombre gritó.', say: 'deh rreh-PEHN-teh, oon OHM-breh gree-TOH', means: 'Suddenly a man shouted.' } },
      { phrase: { text: 'Estaba leyendo cuando sonó el teléfono.', say: 'ehs-TAH-bah leh-YEHN-doh KWAHN-doh soh-NOH ehl teh-LEH-foh-noh', means: 'I was reading when the phone rang.' } },
      { speak: { text: 'Mientras esperaba, leía un libro.', say: 'MYEHN-trahs ehs-peh-RAH-bah, leh-EE-ah oon LEE-broh', means: 'While waiting, I read a book.' } },
      { speak: { text: 'De repente, oí un ruido.', say: 'deh rreh-PEHN-teh, oh-EE oon RRWEE-doh', means: 'Suddenly, I heard a noise.' } },
      { speak: { text: 'Al final, volví a casa.', say: 'ahl fee-NAHL, bohl-BEE ah KAH-sah', means: 'In the end, I went back home.' } },
      {
        note: {
          prompt: 'Take the broken story from the board and rewrite it correctly. Mark each verb S for scene or E for event.',
          example: 'Ayer fui al banco. Había mucha gente y hacía calor (S). Esperaba y leía (S). De repente, un hombre gritó (E).',
        },
      },
      { pause: '¿Preguntas? Any questions about the audit, the progress form or the connectors? Ask me — hold V to talk, or type it.' },
      { say: 'Tonight, take one thing you wrote this week and run the audit: scene or event, verb by verb. Fix what you find. You just edited like a pro.' },
    ],
    recap: [
      'Audit every verb: can you count it or give its time (preterite), or is it background or in progress (imperfect)?',
      'Weather and time in a scene are imperfect (hacía calor, eran las ocho); a sudden change is preterite (de repente, gritó).',
      'Estaba + -ando/-iendo pictures an action in progress: Estaba leyendo cuando sonó el teléfono.',
      'Connectors like primero, luego, después, entonces and al final line up events, and each event is preterite.',
    ],
    words: [
      { term: 'el banco', means: 'the bank', say: 'ehl BAHN-koh' },
      { term: 'la gente', means: 'the people', say: 'lah HEHN-teh' },
      { term: 'esperar', means: 'to wait, to hope', say: 'ehs-peh-RAHR' },
      { term: 'gritó', means: 'she shouted', say: 'gree-TOH' },
      { term: 'el ruido', means: 'the noise', say: 'ehl RRWEE-doh' },
      { term: 'después', means: 'afterward, then', say: 'dehs-PWEHS' },
      { term: 'al final', means: 'in the end', say: 'ahl fee-NAHL' },
      { term: 'estaba leyendo', means: 'I was reading', say: 'ehs-TAH-bah leh-YEHN-doh' },
      { term: 'el gato', means: 'the cat', say: 'ehl GAH-toh' },
    ],
    homework: {
      deed: 'Audit a short story you wrote in Spanish and fix it',
      how: '1. Take a story of six to eight sentences about something that happened to you (write one if you have none). 2. Mark every verb S for scene or E for event. 3. Fix any verb whose tense does not match its job. 4. Keep the first version and the fixed one side by side.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'span201-9',
    title: 'Cuénteme de su experiencia: the interview',
    minutes: 13,
    goals: [
      'Answer “tell me about your last job” with the right tense for duties and results',
      'Use usted forms of the past when an interviewer speaks to you',
      'Write a short thank-you email after an interview',
    ],
    steps: [
      {
        say: '¡Buenas tardes! Today you use the past at work. The case: a shop with Spanish-speaking customers is hiring, and the manager wants to talk to you.',
        board: {
          title: 'SPAN 201 · Lesson 9: La entrevista',
          lines: [
            'Questions about your past, in usted',
            'Duties = imperfect, results = preterite',
            'The currículum and what it must say',
            'The thank-you email',
          ],
        },
      },
      {
        say: 'Interviewers speak politely, with usted. That means the él and ella forms you already know, so you learn nothing new to answer.',
        board: {
          title: 'Las preguntas de la entrevista',
          lines: [
            '¿Dónde trabajó antes?',
            '¿Qué hacía allí normalmente?',
            '¿Qué aprendió o qué logró?',
            '¿Por qué dejó ese trabajo?',
          ],
        },
      },
      { say: 'Notice the tenses. “Trabajó” is a finished job. “Hacía” asks about your routine. “Aprendió” and “logró” ask for results. The question gives the tense.' },
      { say: 'Dates matter too. Say them in the preterite with the year: “Trabajé allí de 2022 a 2024.” In Spanish dates, the day comes before the month: 5 de mayo.' },
      {
        say: 'So answer with the same pairs. Use the imperfect for your usual duties and the preterite for the things you achieved or that happened once.',
        board: {
          title: 'Una respuesta modelo',
          lines: [
            'Trabajé dos años en una tienda de ropa.',
            'Atendía a los clientes y organizaba el inventario.',
            'Aprendí a usar el sistema de ventas.',
            'Dejé el trabajo porque me mudé a otra ciudad.',
          ],
        },
      },
      { say: 'I worked two years in a clothing store. I helped customers and kept the stock in order. I learned the sales system. I left because I moved.' },
      { phrase: { text: '¿Dónde trabajó antes?', say: 'DOHN-deh trah-bah-HOH AHN-tehs', means: 'Where did you work before?' } },
      { speak: { text: 'Trabajé dos años en una tienda.', say: 'trah-bah-HEH dohs AH-nyohs ehn OO-nah TYEHN-dah', means: 'I worked two years in a store.' } },
      {
        check: {
          ask: 'The manager asks: “¿Qué hacía en la tienda?” Which answer fits?',
          replies: ['Atendí a los clientes.', 'Atendía a los clientes todos los días.', 'Atenderé a los clientes.'],
          right: 1,
          why: 'Hacía asks about your usual routine, so you answer in the imperfect with the same kind of verb: atendía, every day. Atendí would be one single time.',
        },
      },
      {
        say: 'Your currículum is the paper behind the talk. In Spanish-speaking countries you will also see “CV” or “hoja de vida.” It lists jobs, newest first.',
        board: {
          title: 'El currículum',
          lines: [
            'Datos personales: name, city, phone, email',
            'Experiencia laboral: newest job first, with dates',
            'Formación: school and courses',
            'Idiomas: say your real level (nivel básico, intermedio)',
          ],
        },
      },
      { say: 'In the U.S., a short résumé in English is normal. A line like “Idiomas: español, nivel intermedio” helps. You are about A2 on the A1–C2 scale.' },
      {
        check: {
          ask: 'Which sentence is the best way to describe your Spanish on a résumé if you finished SPAN 201?',
          replies: ['Fluent in Spanish', 'Spanish: intermediate; can talk about past events', 'Native-level Spanish'],
          right: 1,
          why: 'Honest, specific levels are what employers trust, and some will test you. “Intermediate, can narrate past events” is true and shows what you can do.',
        },
      },
      {
        say: 'After the interview, send a short email within a day. It is polite, it reminds them who you are, and in some workplaces it is expected.',
        board: {
          title: 'El correo de agradecimiento',
          lines: [
            'Estimada Sra. López:',
            'Gracias por la entrevista de ayer. Fue un gusto conocerla.',
            'Me interesa mucho el puesto. Quedo atento a su respuesta.',
            'Atentamente, Pablo Reyes',
          ],
        },
      },
      { say: 'Estimada means dear, and Sra. is Mrs. or Ms. “Fue un gusto” is it was a pleasure. “Quedo atento” closes: I await your reply. A woman writes “atenta.”' },
      {
        check: {
          ask: 'In the thank-you email, which phrase thanks her for yesterday’s meeting?',
          replies: ['Gracias por la entrevista de ayer.', 'Gracias por la entrevista de mañana.', 'Gracias por la entrevista que haré.'],
          right: 0,
          why: 'Ayer places the meeting in the past, so it is already done. The other two point to the future, which does not fit a thank-you.',
        },
      },
      { say: 'One more rule for an interview in Spanish: if you do not understand a question, ask. “¿Puede repetir, por favor?” is polite and always acceptable.' },
      {
        lab: {
          title: 'A mock interview at the tertulia',
          at: 2,
          intro: 'Come to the tertulia table. Rosalía will play the manager. Answer her the way you would at a real interview.',
          steps: [
            { do: 'Hear her first question', see: 'Rosalía folds her hands: “Buenas tardes. Cuénteme de su experiencia. ¿Dónde trabajó antes y qué hacía allí?”' },
            {
              do: 'Choose your opening',
              ask: 'Which opening answers both parts of her question?',
              replies: ['Trabajé en un café y servía a los clientes.', 'Trabajaba en un café y serví a los clientes.', 'Trabajo en un café y sirvió a los clientes.'],
              right: 0,
              why: 'The job is over, so trabajé. Your routine there is servía, in the imperfect. The other two mix the tenses wrongly.',
            },
            { do: 'Hear her follow-up', see: 'She nods and writes. “¿Qué logró en ese puesto?” (What did you achieve in that position?)' },
            {
              do: 'Pick the result',
              ask: 'Which answer gives a one-time result?',
              replies: ['Ayudaba a los clientes siempre.', 'Aprendí a usar la caja y organicé el almacén.', 'Era muy simpático.'],
              right: 1,
              why: 'Aprendí and organicé are things you did and finished, which is what logró asks for. The others describe routine or personality.',
            },
          ],
          record: 'Write a four-sentence answer to “Cuénteme de su experiencia.” Use two imperfect verbs for duties and two preterite for results.',
          after: 'Duties in the imperfect, results in the preterite. That one pattern carries you through any interview.',
        },
      },
      { translate: { ask: 'Write in Spanish: I worked in a store and I helped customers.', accept: ['Trabajé en una tienda y ayudaba a los clientes.', 'trabajé en una tienda y atendía a los clientes', 'trabajé en una tienda y ayudaba a los clientes', 'yo trabajé en una tienda y ayudaba a los clientes'], hint: 'trabajar: preterite; ayudar: imperfect' } },
      { translate: { ask: 'Write in Spanish: Thank you for the interview yesterday.', accept: ['Gracias por la entrevista de ayer.', 'gracias por la entrevista de ayer', 'gracias por la entrevista ayer'], hint: 'gracias por + noun + de ayer' } },
      {
        listen: {
          text: 'Trabajó cinco años en un hospital y aprendió mucho.',
          ask: 'What does the speaker say about her?',
          replies: ['She worked five years at a hospital and learned a lot', 'She will work at a hospital for five years', 'She used to visit a hospital each year'],
          right: 0,
          why: 'Trabajó and aprendió are preterite, for finished things. They are usted and she forms, which is why interviewers use them when talking about you.',
        },
      },
      { phrase: { text: 'Atendía a los clientes y organizaba el inventario.', say: 'ah-tehn-DEE-ah ah lohs KLYEHN-tehs ee ohr-gah-nee-SAH-bah ehl een-behn-TAH-ryoh', means: 'I helped customers and organized the stock.' } },
      { phrase: { text: 'Aprendí a usar el sistema de ventas.', say: 'ah-prehn-DEE ah oo-SAHR ehl sees-TEH-mah deh BEHN-tahs', means: 'I learned to use the sales system.' } },
      { phrase: { text: 'Gracias por la entrevista de ayer.', say: 'GRAH-syahs pohr lah ehn-treh-BEES-tah deh ah-YEHR', means: 'Thank you for yesterday’s interview.' } },
      { speak: { text: 'Aprendí a usar el sistema de ventas.', say: 'ah-prehn-DEE ah oo-SAHR ehl sees-TEH-mah deh BEHN-tahs', means: 'I learned to use the sales system.' } },
      { speak: { text: 'Dejé el trabajo porque me mudé.', say: 'deh-HEH ehl trah-BAH-hoh POHR-keh meh moo-DEH', means: 'I left the job because I moved.' } },
      {
        note: {
          prompt: 'Write four sentences about a real job, club or volunteer role you had. Two on what you usually did, two on what you achieved.',
          example: 'Trabajé en una biblioteca. Organizaba los libros todos los días. Aprendí a usar el catálogo. Ayudé a cien personas.',
        },
      },
      { pause: '¿Preguntas? Any questions about usted, the two tenses in an interview or the thank-you email? Ask me — hold V to talk, or type it.' },
      { say: 'Practice on someone. Even a friend asking “¿Dónde trabajó antes?” in a silly voice helps. Do not let the interview be your first time aloud.' },
    ],
    recap: [
      'In an interview, usted uses the él and ella forms you already know: trabajó, aprendió, logró.',
      'Say what you usually did in the imperfect (atendía, organizaba) and what you achieved in the preterite (aprendí, organicé).',
      'Describe your Spanish honestly on a résumé: “español, nivel intermedio.” Employers trust specific levels and may test you.',
      'Send a short thank-you email within a day: Gracias por la entrevista de ayer. Fue un gusto. Quedo atento.',
    ],
    words: [
      { term: 'la entrevista', means: 'the interview', say: 'lah ehn-treh-BEES-tah' },
      { term: 'el puesto', means: 'the position, the job', say: 'ehl PWEHS-toh' },
      { term: 'la experiencia', means: 'the experience', say: 'lah ehks-peh-RYEHN-syah' },
      { term: 'el currículum', means: 'the résumé, the CV', say: 'ehl koo-RREE-koo-loom' },
      { term: 'atendía', means: 'I helped, I served (habit)', say: 'ah-tehn-DEE-ah' },
      { term: 'logró', means: 'she achieved', say: 'loh-GROH' },
      { term: 'aprendí', means: 'I learned', say: 'ah-prehn-DEE' },
      { term: 'dejé', means: 'I left, I quit', say: 'deh-HEH' },
      { term: 'me mudé', means: 'I moved (house)', say: 'meh moo-DEH' },
      { term: 'quedo atento', means: 'I await your reply', say: 'KEH-doh ah-TEHN-toh' },
    ],
    homework: {
      deed: 'Write and record your answer to “Cuénteme de su experiencia”',
      how: '1. Choose a real job, volunteer role or club you did. 2. Write six sentences: where you worked (preterite), your usual duties (imperfect, two sentences) and your results (preterite, two). 3. Record yourself saying it on your phone. 4. Write a five-line thank-you email in Spanish and save it as a draft; do not send it to anyone you do not know.',
      link: 'https://www.spanishdict.com',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'span201-10',
    title: 'Compré y no funcionó: handling a customer’s problem',
    minutes: 13,
    goals: [
      'Ask a customer what happened using the past tenses and usted',
      'Fill in the facts of a case: order number, dates, what arrived',
      'Write a short case summary for a manager',
    ],
    steps: [
      {
        say: '¡Muy buenas! Today the past helps someone upset. The case: a customer calls a shop. Her online order did not turn out right.',
        board: {
          title: 'SPAN 201 · Lesson 10: Compré y no funcionó',
          lines: [
            'Ask: ¿Qué pasó? ¿Cuándo lo compró?',
            'The facts in order: the pedido, the recibo',
            'Say what you can and cannot promise',
            'The case summary for a manager',
          ],
        },
      },
      {
        say: 'Start by listening. A calm “¿Qué pasó?” invites the whole story. Then ask for the facts one at a time, in the order they happened.',
        board: {
          title: 'Preguntas para el caso',
          lines: [
            '¿Qué pasó?',
            '¿Cuándo hizo el pedido?',
            '¿Cuándo llegó el paquete?',
            '¿Qué había dentro? ¿Tiene el número de pedido?',
          ],
        },
      },
      { say: 'Each question points at a tense. “Hizo” and “llegó” are single events. “Había” is the scene, what was inside. “Tiene” is now: the order number.' },
      {
        say: 'Here is what a customer might say. Listen for events and scene. You will write this down in a moment.',
        board: {
          title: 'La clienta cuenta',
          lines: [
            'Compré unos zapatos por internet el lunes.',
            'Llegaron el miércoles, pero eran muy pequeños.',
            'La caja tenía una etiqueta de otro tamaño.',
            'Llamé a la tienda y nadie contestó.',
          ],
        },
      },
      { say: 'I bought shoes online on Monday. They arrived Wednesday, but they were too small. The box had another size on the label. I called and nobody answered.' },
      { phrase: { text: '¿Qué pasó con su pedido?', say: 'keh pah-SOH kohn soo peh-DEE-doh', means: 'What happened with your order?' } },
      { speak: { text: '¿Cuándo hizo el pedido?', say: 'KWAHN-doh EE-soh ehl peh-DEE-doh', means: 'When did you place the order?' } },
      { phrase: { text: 'Lamento el problema.', say: 'lah-MEHN-toh ehl proh-BLEH-mah', means: 'I am sorry about the problem.' } },
      {
        check: {
          ask: 'You want to know when the package arrived. Which question is right, in usted?',
          replies: ['¿Cuándo llegó el paquete?', '¿Cuándo llegué el paquete?', '¿Cuándo llegaste el paquete?'],
          right: 0,
          why: 'The package is the subject, so the verb is llegó: él, ella or it. Llegué is I arrived. Llegaste is tú, and a package cannot arrive itself that way.',
        },
      },
      {
        say: 'Now the paperwork. A real case lives on a few documents. You will see these in any shop, call center or help desk, in English or in Spanish.',
        board: {
          title: 'Los documentos del caso',
          lines: [
            'el número de pedido: the order number',
            'el recibo or la factura: the receipt, the invoice',
            'la política de devoluciones: the return policy',
            'el formulario de devolución: the return form',
          ],
        },
      },
      { say: 'Many companies track cases in a help-desk program that gives each one a number, a ticket. Your notes there save the next person from starting over.' },
      {
        say: 'Rules of the work. Never promise what the policy does not allow. Say what you can do, and say who can do more. And protect her data.',
        board: {
          title: 'Lo que sí y lo que no',
          lines: [
            'Sí: “Voy a revisar su pedido ahora mismo.”',
            'Sí: “Mi gerente puede decidir sobre el reembolso.”',
            'No: promising a refund you cannot give',
            'No: asking for a full card number; last four digits only',
          ],
        },
      },
      {
        check: {
          ask: 'The customer demands a refund, but your policy allows exchanges only. What should you say?',
          replies: ['Sí, le devolvemos el dinero.', 'Puedo cambiar los zapatos, y mi gerente puede revisar el reembolso.', 'No hay nada que hacer.'],
          right: 1,
          why: 'It says what you can do, the exchange, and sends the larger request to the person who decides it. Promising a refund you cannot give, or shutting the door, both hurt the customer.',
        },
      },
      {
        say: 'Finally, the summary for your manager: short, in order, no opinions. Events are preterite, the scene is imperfect, and say what she wants.',
        board: {
          title: 'Resumen del caso',
          lines: [
            'La clienta compró unos zapatos el lunes (pedido 4821).',
            'El paquete llegó el miércoles; los zapatos eran de otra talla.',
            'Llamó y nadie contestó.',
            'Pide un cambio por la talla 38.',
          ],
        },
      },
      { say: 'Tone matters as much as grammar. Start with “Lamento el problema,” I am sorry about the problem. It costs nothing and shows someone is listening.' },
      { say: 'And a courtesy in speech: use usted, not tú, with a customer, unless she uses tú first. “¿Puede darme el número de pedido?” is a polite request.' },
      {
        lab: {
          title: 'Don Anselmo’s late subscription',
          at: 1,
          intro: 'Come to the newsstand. Don Anselmo is playing an unhappy customer whose paper never came. You take the case.',
          steps: [
            { do: 'Hear his complaint', see: 'Don Anselmo sighs: “Pagué la suscripción el mes pasado, pero el periódico no llegó. Llamé dos veces y nadie contestó.”' },
            {
              do: 'Pick your first question',
              ask: 'Which is the best opening, in usted?',
              replies: ['¿Cuándo pagó la suscripción?', '¿Por qué no pagaste?', '¿Cuándo llegará?'],
              right: 0,
              why: 'It asks for a fact of the case and uses the usted preterite, pagó. The second is rude and uses tú. The third asks about the future before you know the facts.',
            },
            { do: 'Hear his answer', see: '“El quince. Tengo el recibo aquí. Esperaba el periódico todas las mañanas, pero no vi ni uno.”' },
            {
              do: 'Check the summary',
              ask: 'Which line belongs in the written case summary?',
              replies: ['El cliente pagó el día 15 y no recibió el periódico.', 'El cliente es muy impaciente.', 'El cliente miente.'],
              right: 0,
              why: 'A summary states the facts you were told: paid on the 15th, nothing received. Opinions about the customer do not belong in a case file.',
            },
          ],
          record: 'Write a three-sentence summary of a problem you or someone you know had with an order, stating only the facts.',
          after: 'Facts, in order, with no opinions. A good summary lets a stranger pick up the case in a minute.',
        },
      },
      { translate: { ask: 'Write in Spanish: She bought shoes on Monday and they arrived on Wednesday.', accept: ['Compró unos zapatos el lunes y llegaron el miércoles.', 'compró zapatos el lunes y llegaron el miércoles', 'ella compró unos zapatos el lunes y llegaron el miércoles', 'compró unos zapatos el lunes y llegaron el miercoles'], hint: 'comprar and llegar: preterite, ella and ellos' } },
      { translate: { ask: 'Write in Spanish: The box had the wrong label.', accept: ['La caja tenía la etiqueta equivocada.', 'la caja tenía una etiqueta equivocada', 'la caja tenía la etiqueta incorrecta', 'la caja tenía una etiqueta incorrecta'], hint: 'tener, imperfect: a description of the scene' } },
      {
        listen: {
          text: 'Llamé dos veces, pero nadie contestó.',
          ask: 'What happened?',
          replies: ['The customer called twice and nobody answered', 'Nobody called the customer twice', 'The customer will call twice'],
          right: 0,
          why: 'Llamé is I called and contestó is he or she answered. Dos veces is two times, a counted event, so both verbs are preterite.',
        },
      },
      { phrase: { text: 'Voy a revisar su pedido ahora mismo.', say: 'boy ah rreh-bee-SAHR soo peh-DEE-doh ah-OH-rah MEES-moh', means: 'I am going to check your order right now.' } },
      { phrase: { text: 'Mi gerente puede decidir sobre el reembolso.', say: 'mee heh-REHN-teh PWEH-deh deh-see-DEER SOH-breh ehl rreh-ehm-BOHL-soh', means: 'My manager can decide about the refund.' } },
      { speak: { text: 'El paquete llegó el miércoles.', say: 'ehl pah-KEH-teh yeh-GOH ehl MYEHR-koh-lehs', means: 'The package arrived on Wednesday.' } },
      { speak: { text: 'La caja tenía otra etiqueta.', say: 'lah KAH-hah teh-NEE-ah OH-trah eh-tee-KEH-tah', means: 'The box had a different label.' } },
      { speak: { text: 'Pide un cambio por otra talla.', say: 'PEE-deh oon KAHM-byoh pohr OH-trah TAH-yah', means: 'She asks for an exchange for another size.' } },
      {
        note: {
          prompt: 'Write the case summary of the shoe order in your own words, in Spanish: three or four sentences, facts only.',
          example: 'La clienta compró unos zapatos el lunes. Llegaron el miércoles y eran de otra talla. Pide un cambio.',
        },
      },
      { pause: '¿Preguntas? Any questions about the questions, the documents or the summary? Ask me — hold V to talk, or type it.' },
      { say: 'This case is real work. Help desks, shops, clinics’ front desks and delivery companies run on it, and bilingual staff are valued for it.' },
    ],
    recap: [
      'Start with ¿Qué pasó? and then ask for the facts in order: ¿Cuándo hizo el pedido? ¿Cuándo llegó el paquete?',
      'Know the papers of a case: número de pedido, recibo or factura, política de devoluciones, formulario de devolución, and the ticket in the help desk.',
      'Promise only what the policy allows. Say what you can do and who can decide more. Take a card’s last four digits, never the whole number.',
      'A case summary states facts in order: preterite for what happened, imperfect for how things were, and what the customer asks for.',
    ],
    words: [
      { term: 'el pedido', means: 'the order', say: 'ehl peh-DEE-doh' },
      { term: 'el paquete', means: 'the package', say: 'ehl pah-KEH-teh' },
      { term: 'el recibo', means: 'the receipt', say: 'ehl rreh-SEE-boh' },
      { term: 'el reembolso', means: 'the refund', say: 'ehl rreh-ehm-BOHL-soh' },
      { term: 'la devolución', means: 'the return', say: 'lah deh-boh-loo-SYOHN' },
      { term: 'el cambio', means: 'the exchange', say: 'ehl KAHM-byoh' },
      { term: 'la talla', means: 'the size (clothes)', say: 'lah TAH-yah' },
      { term: 'la etiqueta', means: 'the label', say: 'lah eh-tee-KEH-tah' },
      { term: 'el gerente', means: 'the manager', say: 'ehl heh-REHN-teh' },
      { term: 'contestó', means: 'she answered', say: 'kohn-tehs-TOH' },
    ],
    homework: {
      deed: 'Write a Spanish case summary of a real order problem',
      how: '1. Think of a real problem with an order, a delivery or a service you or someone you know had (use a past one; it does not need to be dramatic). 2. Write five sentences in Spanish: what happened in order, what the scene was like, and what was wanted. 3. Leave out opinions and any real names, numbers or addresses. 4. Keep the page.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'span201-11',
    title: 'Se resbaló y cayó: an incident report and a handoff note',
    minutes: 13,
    goals: [
      'Write an incident report that states facts, scene first and events after',
      'Leave a shift handoff note a coworker can act on',
      'Avoid guesses and blame in a written report',
    ],
    steps: [
      {
        say: '¡Buenas tardes! Today the past tenses make a record. The case: at the end of your shift, a customer slipped on a wet floor. You report it.',
        board: {
          title: 'SPAN 201 · Lesson 11: El informe',
          lines: [
            'Help first, paper second',
            'Facts only: who, when, where, what, what you did',
            'Scene (imperfect), then events (preterite)',
            'A handoff note to the next shift',
          ],
        },
      },
      { say: 'First, safety. If someone is hurt, get help before writing anything. In the U.S. that can mean calling 911. The report comes after, never instead.' },
      {
        say: 'An incident report answers six questions, in that order. Companies call the form “informe de incidente” or “accident report.”',
        board: {
          title: 'El informe de incidente',
          lines: [
            '¿Quién? Persona afectada y testigos',
            '¿Cuándo y dónde? Fecha, hora, lugar',
            '¿Cómo estaba el lugar? (the scene)',
            '¿Qué pasó? ¿Qué hizo usted? ¿A quién avisó?',
          ],
        },
      },
      {
        say: 'Look at how the tenses split the job. The scene before it happened is the imperfect. What happened and what you did are the preterite, in order.',
        board: {
          title: 'Un ejemplo',
          lines: [
            'Eran las cuatro de la tarde. El piso estaba mojado.',
            'Había un letrero de “piso mojado” cerca de la puerta.',
            'Una clienta se resbaló y cayó.',
            'Llamé al gerente y esperé con ella.',
          ],
        },
      },
      { say: 'It was four in the afternoon. The floor was wet. A sign stood by the door. A customer slipped and fell. I called the manager and waited with her.' },
      { phrase: { text: 'El piso estaba mojado.', say: 'ehl PEE-soh ehs-TAH-bah moh-HAH-doh', means: 'The floor was wet.' } },
      { phrase: { text: 'Había un letrero cerca de la puerta.', say: 'ah-BEE-ah oon leh-TREH-roh SEHR-kah deh lah PWEHR-tah', means: 'There was a sign near the door.' } },
      { speak: { text: 'Una clienta se resbaló y cayó.', say: 'OO-nah KLYEHN-tah seh rrehs-bah-LOH ee kah-YOH', means: 'A customer slipped and fell.' } },
      {
        check: {
          ask: 'In the report, which sentence describes the scene before the fall?',
          replies: ['El piso se mojó.', 'El piso estaba mojado.', 'El piso estará mojado.'],
          right: 1,
          why: 'Estaba mojado describes how the floor was when it happened, so it is a scene: imperfect. Se mojó would be the moment it got wet, a single event.',
        },
      },
      {
        say: 'The golden rule of a report: facts, not guesses, and no blame. Write what you saw or did, not what you think it means.',
        board: {
          title: 'Hechos, no opiniones',
          lines: [
            'Sí: “La clienta cayó cerca de la puerta.”',
            'No: “La clienta no miraba por dónde caminaba.”',
            'Sí: “Vi que ella sostenía el brazo derecho.”',
            'No: “Seguro que se rompió el brazo.”',
          ],
        },
      },
      { say: 'Say “según la clienta” when something comes from her, not from you: “Según la clienta, tropezó con el tapete.” That way the report stays honest.' },
      {
        check: {
          ask: 'Which line belongs in an incident report?',
          replies: ['La clienta tuvo la culpa.', 'La clienta cayó a las 4:10 cerca de la entrada.', 'Seguro que ella estaba distraída.'],
          right: 1,
          why: 'It states time, place and event, all things you saw. The other two assign blame or guess a reason, which belongs to the people who investigate.',
        },
      },
      {
        say: 'Last, the handoff. At the end of a shift, you leave a short note so the next person knows what changed. It is written in the same simple past.',
        board: {
          title: 'Nota de cambio de turno',
          lines: [
            'Hoy llegó el camión a las dos, tarde.',
            'Una clienta se cayó a las 4:10. Avisé al gerente.',
            'Quedan tres cajas por abrir.',
            'Mañana hay que llamar al proveedor.',
          ],
        },
      },
      { say: 'Notice “hoy llegó,” “avisé” and “quedan.” It mixes what happened (preterite), what is true now (present) and what is next. Short, ordered, usable.' },
      { say: 'Keep privacy in mind. A report names people, but share it only with those who need it. Ask your manager who that is.' },
      { say: 'And sign and date it. Write the time you finished writing, too. A report with no time and no name cannot be trusted by the next reader.' },
      {
        lab: {
          title: 'Filling in the incident form',
          at: 0,
          intro: 'Come to the demonstration table. A blank incident form lies there. We will fill it in together, field by field.',
          steps: [
            { do: 'Read the case notes', see: 'The notes say: 4:10 p.m., near the front door. Floor wet from rain tracked in. A sign stood by the mat. A customer fell. The manager came.' },
            {
              do: 'Write the scene field',
              ask: 'Which line goes in “¿Cómo estaba el lugar?”',
              replies: ['El piso estaba mojado y había un letrero.', 'El piso se mojó y el letrero cayó.', 'El piso estará mojado mañana.'],
              right: 0,
              why: 'The scene is written in the imperfect: estaba and había. The other two use a single event or the future.',
            },
            {
              do: 'Write the events field',
              ask: 'Which is the correct sequence?',
              replies: ['La clienta cayó; llamé al gerente; esperé con ella.', 'La clienta cae; llamé al gerente; espero con ella.', 'La clienta caía; llamo al gerente; esperaré.'],
              right: 0,
              why: 'Three finished events in order, all preterite. The report is written after it happened, so the present and imperfect do not fit here.',
            },
            { do: 'Add the signature line', see: 'You write your name, the date and the time you finished the report. The manager initials it and files a copy.' },
          ],
          record: 'Fill in the six questions of an incident report for a made-up case: a spill at a café. Facts only.',
          after: 'Six questions, facts only, scene first. That form protects the customer, the company and you.',
        },
      },
      { translate: { ask: 'Write in Spanish: It was four o’clock and the floor was wet.', accept: ['Eran las cuatro y el piso estaba mojado.', 'eran las cuatro de la tarde y el piso estaba mojado', 'eran las cuatro y el suelo estaba mojado', 'eran las cuatro de la tarde y el suelo estaba mojado'], hint: 'ser for the time, estar for the floor: imperfect' } },
      { translate: { ask: 'Write in Spanish: I called the manager and waited with her.', accept: ['Llamé al gerente y esperé con ella.', 'llamé a la gerente y esperé con ella', 'llamé al gerente y esperé con la clienta', 'yo llamé al gerente y esperé con ella'], hint: 'llamar and esperar, yo, preterite' } },
      {
        listen: {
          text: 'Según la clienta, tropezó con el tapete.',
          ask: 'Whose version is this?',
          replies: ['The customer’s', 'The manager’s', 'The writer’s own'],
          right: 0,
          why: 'Según la clienta means according to the customer. It marks her version as hers, which keeps the report honest.',
        },
      },
      { phrase: { text: 'Llamé al gerente y esperé con ella.', say: 'yah-MEH ahl heh-REHN-teh ee ehs-peh-REH kohn EH-yah', means: 'I called the manager and waited with her.' } },
      { phrase: { text: 'Según la clienta, tropezó con el tapete.', say: 'seh-GOON lah KLYEHN-tah, troh-peh-SOH kohn ehl tah-PEH-teh', means: 'According to the customer, she tripped on the mat.' } },
      { speak: { text: 'Eran las cuatro de la tarde.', say: 'EH-rahn lahs KWAH-troh deh lah TAHR-deh', means: 'It was four in the afternoon.' } },
      { speak: { text: 'Avisé al gerente a las cuatro y diez.', say: 'ah-bee-SEH ahl heh-REHN-teh ah lahs KWAH-troh ee DYEHS', means: 'I told the manager at ten past four.' } },
      {
        explain: {
          ask: 'In your own words: why does an incident report say what was seen and done, and leave out guesses and blame?',
          look: ['facts', 'blame', 'investigate', 'honest', 'guess'],
          model: 'A report is a record other people rely on. Facts can be checked, but guesses and blame can be wrong and unfair. The people who investigate decide causes. I only say what I saw and did.',
        },
      },
      { pause: '¿Preguntas? Any questions about the form, the tenses or the handoff note? Ask me — hold V to talk, or type it.' },
      { say: 'Notice the order of values: people first, facts second, paper third. Anywhere you work, that order will make you someone others trust.' },
    ],
    recap: [
      'Help first, report second: if someone is hurt, get help before you write a word.',
      'An incident report answers who, when and where, how the place was (imperfect), what happened and what you did (preterite), and who you told.',
      'Write facts, not guesses or blame. Use según + a person when something comes from them, not from you.',
      'A handoff note is short, in order and usable: what happened today, what is left, what comes next.',
    ],
    words: [
      { term: 'el informe', means: 'the report', say: 'ehl een-FOHR-meh' },
      { term: 'el testigo', means: 'the witness', say: 'ehl tehs-TEE-goh' },
      { term: 'resbalar', means: 'to slip', say: 'rrehs-bah-LAHR' },
      { term: 'se resbaló', means: 'she slipped', say: 'seh rrehs-bah-LOH' },
      { term: 'cayó', means: 'she fell', say: 'kah-YOH' },
      { term: 'el piso', means: 'the floor', say: 'ehl PEE-soh' },
      { term: 'mojado', means: 'wet', say: 'moh-HAH-doh' },
      { term: 'el letrero', means: 'the sign', say: 'ehl leh-TREH-roh' },
      { term: 'avisé', means: 'I told, I notified', say: 'ah-bee-SEH' },
      { term: 'según', means: 'according to', say: 'seh-GOON' },
    ],
    homework: {
      deed: 'Write a made-up incident report and a handoff note in Spanish',
      how: '1. Invent a small workplace incident (a spill, a late truck, a lost key). Do not use real people. 2. Write a six-line report: who, when, where, how the place was (imperfect), what happened (preterite), who you told. 3. Write a four-line handoff note for the next shift. 4. Cross out every guess or blame and keep the clean version.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'span201-12',
    title: 'Las noticias: summarize a story for your team',
    minutes: 13,
    goals: [
      'Pull who, what, when, where and why out of a short Spanish news story',
      'Know why headlines look present and the story itself uses the past',
      'Write a short summary and say what you did not understand',
    ],
    steps: [
      {
        say: '¡Muy buenas! Today you use the past to read. The case: your manager asks you what a Spanish news story says, and needs the answer in three sentences.',
        board: {
          title: 'SPAN 201 · Lesson 12: Las noticias',
          lines: [
            'The five questions of any story',
            'Headlines versus the story itself',
            'Who said it: según, dijo que',
            'A three-sentence summary',
          ],
        },
      },
      {
        say: 'A news story answers five questions. Find them first, in any order, then write the summary. Do not translate word for word.',
        board: {
          title: 'Las cinco preguntas',
          lines: [
            '¿Quién? Who is involved',
            '¿Qué pasó? What happened',
            '¿Cuándo? When',
            '¿Dónde? Where  ·  ¿Por qué? Why',
          ],
        },
      },
      {
        say: 'Here is a made-up local story. Read the headline, then the first lines. Notice the tenses change.',
        board: {
          title: 'Una noticia (inventada)',
          lines: [
            'Un incendio destruye el viejo mercado',
            'El incendio empezó anoche a las diez.',
            'Los bomberos llegaron en cinco minutos.',
            'Nadie resultó herido, según la policía.',
          ],
        },
      },
      { say: 'Headlines use the present for past events: “destruye,” not “destruyó.” It makes the news feel immediate. The story below returns to the preterite.' },
      { say: 'The fire began last night at ten. Firefighters arrived in five minutes. No one was hurt, said the police. Events: empezó, llegaron, resultó.' },
      { phrase: { text: 'El incendio empezó anoche.', say: 'ehl een-SEHN-dyoh ehm-peh-SOH ah-NOH-cheh', means: 'The fire started last night.' } },
      { phrase: { text: 'Un incendio destruye el viejo mercado.', say: 'oon een-SEHN-dyoh dehs-TROO-yeh ehl BYEH-hoh mehr-KAH-doh', means: 'A fire destroys the old market.' } },
      { speak: { text: 'Los bomberos llegaron en cinco minutos.', say: 'lohs bohm-BEH-rohs yeh-GAH-rohn ehn SEEN-koh mee-NOO-tohs', means: 'The firefighters arrived in five minutes.' } },
      {
        check: {
          ask: 'The headline says “El alcalde cierra la escuela.” What time is the news about?',
          replies: ['Something that is happening in the future', 'Something that already happened', 'Something that always happens'],
          right: 1,
          why: 'A Spanish headline often puts a past event in the present to feel immediate. The story below will tell it in the preterite: cerró.',
        },
      },
      {
        say: 'Next, who said it. Reporters protect themselves by naming sources. You should too: it is your way of staying honest when you pass the story on.',
        board: {
          title: 'Quién lo dijo',
          lines: [
            'según la policía = according to the police',
            'El alcalde dijo que la escuela cerró.',
            'Los vecinos dijeron que había humo.',
            'dijo que + verb: tells what someone said',
          ],
        },
      },
      { say: 'After “dijo que,” the verb often moves one step back. If it said “hay humo,” you report “dijo que había humo.” You already know the imperfect.' },
      {
        check: {
          ask: 'A neighbor said: “Hay mucho humo.” How do you report it a day later?',
          replies: ['Dijo que hay mucho humo.', 'Dijo que había mucho humo.', 'Dice que habrá mucho humo.'],
          right: 1,
          why: 'Reporting a past statement shifts the scene back: había, imperfect. “Hay” would still be present, and “habrá” is the future.',
        },
      },
      {
        say: 'Tools. A good dictionary helps; the Royal Spanish Academy’s online one is the standard. Read whole sentences first, then look up what blocks you.',
        board: {
          title: 'Herramientas y límites',
          lines: [
            'Diccionario: dle.rae.es or a bilingual one',
            'Guess from context and cognates first',
            'Sources: Spanish-language news sites and agencies',
            'Legal, medical or official texts: use a certified translator',
          ],
        },
      },
      { say: 'Be honest about limits. If a paragraph lost you, say so in the summary. A confident mistake does more harm than an honest “I am not sure.”' },
      { say: 'Cognates are friends here: policía, accidente, visibilidad. Watch out for false friends such as “éxito,” which is success, not exit.' },
      { say: 'Work in this order: headline, first paragraph, names and numbers, then the rest. You can often tell the whole story from the first paragraph.' },
      {
        lab: {
          title: 'Don Anselmo’s headlines',
          at: 1,
          intro: 'Come to the newsstand. Don Anselmo has the day’s papers laid out. Pick one story and tell me what happened.',
          steps: [
            { do: 'Read the headline', see: 'The paper says: “Un autobús choca con un camión en la carretera.” (A made-up story.) Don Anselmo taps it: “¿Qué dice?”' },
            {
              do: 'Decide the time',
              ask: 'Is this headline about the present or the past?',
              replies: ['The past, in headline style', 'Right now, as it happens'],
              right: 0,
              why: 'A headline in the present usually reports something that already happened. The story will give details in the preterite.',
            },
            { do: 'Read the first paragraph', see: '“El choque ocurrió a las seis de la mañana. Llovía mucho y había poca visibilidad. Según la policía, hubo tres heridos leves.”' },
            {
              do: 'Pick the scene',
              ask: 'Which part of the paragraph is the scene?',
              replies: ['Llovía mucho y había poca visibilidad.', 'El choque ocurrió a las seis.', 'Hubo tres heridos leves.'],
              right: 0,
              why: 'Llovía and había describe the conditions around the crash: the background, in the imperfect. Ocurrió and hubo are the events.',
            },
          ],
          record: 'Write a three-sentence summary of the bus story in English, and say who the information came from.',
          after: 'Five questions, a source named, and your doubts stated. That is a summary your manager can use.',
        },
      },
      { translate: { ask: 'Write in Spanish: The fire started at ten.', accept: ['El incendio empezó a las diez.', 'el incendio comenzó a las diez', 'el fuego empezó a las diez', 'el incendio empezó a las 10'], hint: 'empezar, él: preterite' } },
      { translate: { ask: 'Write in Spanish: The mayor said that it was raining.', accept: ['El alcalde dijo que llovía.', 'el alcalde dijo que estaba lloviendo', 'la alcaldesa dijo que llovía'], hint: 'dijo que + llover in the imperfect' } },
      {
        listen: {
          text: 'Según la policía, nadie resultó herido.',
          ask: 'What did the police say?',
          replies: ['Nobody was hurt', 'Three people were hurt', 'The police were not there'],
          right: 0,
          why: 'Nadie means nobody, and resultó herido means ended up hurt. According to the police names the source.',
        },
      },
      { phrase: { text: 'Según la policía, no hubo heridos.', say: 'seh-GOON lah poh-lee-SEE-ah, noh OO-boh eh-REE-dohs', means: 'According to the police, there were no injuries.' } },
      { phrase: { text: 'El alcalde dijo que llovía mucho.', say: 'ehl ahl-KAHL-deh DEE-hoh keh yoh-BEE-ah MOO-choh', means: 'The mayor said it was raining hard.' } },
      { speak: { text: 'Según la policía, nadie resultó herido.', say: 'seh-GOON lah poh-lee-SEE-ah, NAH-dyeh rreh-sool-TOH eh-REE-doh', means: 'According to the police, nobody was hurt.' } },
      { speak: { text: 'Los vecinos dijeron que había humo.', say: 'lohs beh-SEE-nohs dee-HEH-rohn keh ah-BEE-ah OO-moh', means: 'The neighbors said there was smoke.' } },
      { speak: { text: 'No entendí el último párrafo.', say: 'noh ehn-tehn-DEE ehl OOL-tee-moh PAH-rrah-foh', means: 'I did not understand the last paragraph.' } },
      {
        note: {
          prompt: 'Write a three-sentence summary of the fire story in Spanish or English. Name the source and mark what you are unsure of.',
          example: 'Anoche hubo un incendio en el mercado. Según la policía, nadie resultó herido. No sé la causa.',
        },
      },
      { pause: '¿Preguntas? Any questions about headlines, sources or summaries? Ask me — hold V to talk, or type it.' },
      { say: 'Reading the news is the best free practice there is. Five minutes a day with one short story builds this skill faster than any drill.' },
    ],
    recap: [
      'Find the five answers first: who, what happened, when, where and why. Then write a short summary in your own words.',
      'Headlines often put a past event in the present (destruye); the story itself uses the preterite and imperfect.',
      'Name the source (según la policía) and report speech with dijo que + the imperfect for what was true when it was said.',
      'State what you did not understand. Official, legal or medical texts need a professional, certified translator.',
    ],
    words: [
      { term: 'la noticia', means: 'the news item', say: 'lah noh-TEE-syah' },
      { term: 'el incendio', means: 'the fire', say: 'ehl een-SEHN-dyoh' },
      { term: 'los bomberos', means: 'the firefighters', say: 'lohs bohm-BEH-rohs' },
      { term: 'el choque', means: 'the crash', say: 'ehl CHOH-keh' },
      { term: 'el herido', means: 'the injured person', say: 'ehl eh-REE-doh' },
      { term: 'el alcalde', means: 'the mayor', say: 'ehl ahl-KAHL-deh' },
      { term: 'los vecinos', means: 'the neighbors', say: 'lohs beh-SEE-nohs' },
      { term: 'según', means: 'according to', say: 'seh-GOON' },
      { term: 'dijo que', means: 'she said that', say: 'DEE-hoh keh' },
      { term: 'el titular', means: 'the headline', say: 'ehl tee-too-LAHR' },
    ],
    homework: {
      deed: 'Read one short Spanish news story and summarize it in three sentences',
      how: '1. Pick one short story on a Spanish-language news site for a general audience, such as BBC Mundo. 2. Find the five answers: who, what, when, where, why. 3. Write a three-sentence summary in English or Spanish, name the source, and mark anything you were not sure of. 4. Circle five verbs in the story and write whether each is event or scene.',
      link: 'https://www.bbc.com/mundo',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'span201-13',
    title: 'Mi historia, paso uno: plan your two-minute story',
    minutes: 12,
    goals: [
      'Choose a true story that fits two minutes in Spanish',
      'Outline it as scene, events and reaction',
      'Set up the project: a plan page, a word list and a deadline',
    ],
    steps: [
      {
        say: '¡Buenas! Now you build something that is yours. In four lessons you make “Mi historia”: a true two-minute story in Spanish, recorded and shared.',
        board: {
          title: 'SPAN 201 · Lesson 13: Mi historia',
          lines: [
            'The project: a 2-minute story, recorded',
            'Step 1 (today): plan it',
            'Step 2: write it and record take one',
            'Steps 3 and 4: improve it, then share it',
          ],
        },
      },
      { say: 'Why this project? Storytelling is the real use of these tenses. A story you can tell works in an interview, with a friend or on a trip.' },
      {
        say: 'Pick the story first. Choose something true, small and finished. A good story is a few minutes of your life, not the story of your life.',
        board: {
          title: 'Choosing the story',
          lines: [
            'True, small and finished',
            'You remember it well, so the words come',
            'Something you can say without private details',
            'Good: a trip, a mishap, a first day, a surprise',
          ],
        },
      },
      {
        say: 'Now outline it. Every story you tell this term has the same shape you learned in lesson four. Write one line for each part.',
        board: {
          title: 'The outline',
          lines: [
            'ESCENA: where, when, how things were (imperfect)',
            'EVENTOS: five or six things that happened (preterite)',
            'UNA INTERRUPCIÓN: cuando… (imperfect + preterite)',
            'REACCIÓN: how it ended, how you felt',
          ],
        },
      },
      { say: 'Be strict about size. Two minutes is about 150 to 200 words, twelve to fifteen sentences. Too long and you will freeze: cut a scene, not the ending.' },
      { phrase: { text: 'Voy a contar una historia.', say: 'boy ah kohn-TAHR OO-nah ees-TOH-ryah', means: 'I am going to tell a story.' } },
      { speak: { text: 'Voy a contar una historia.', say: 'boy ah kohn-TAHR OO-nah ees-TOH-ryah', means: 'I am going to tell a story.' } },
      {
        check: {
          ask: 'Which would make the best story for a two-minute recording?',
          replies: ['Everything that happened to me this year', 'The day I got lost in a new city', 'A secret my friend told me'],
          right: 1,
          why: 'A single small, finished episode fits two minutes. A whole year is too big, and someone else’s secret is not yours to tell.',
        },
      },
      {
        say: 'Next, a word list. As you outline, you will meet words you do not know. Write them down now, with their meaning, so the writing step goes quickly.',
        board: {
          title: 'La lista de palabras',
          lines: [
            '10 to 15 words you will need',
            'Check each in a dictionary (SpanishDict or the RAE)',
            'Check verbs: write the preterite and imperfect you need',
            'If a word is hard, choose a simple one',
          ],
        },
      },
      { say: 'The last rule is the most important: use words you can really say. A simple, correct sentence beats a fancy broken one every time.' },
      {
        check: {
          ask: 'You want to say “I got lost.” You do not know the exact verb. What is the best move?',
          replies: ['Look it up and write the preterite you need', 'Skip the sentence', 'Invent a Spanish-sounding word'],
          right: 0,
          why: 'Looking up the verb and its past form is exactly what the word list is for. Skipping loses the story, and invented words confuse the listener.',
        },
      },
      {
        say: 'Last piece of the plan: who will hear it, and by when? A deadline makes it real. Pick a person, a date and a way to share it.',
        board: {
          title: 'La página del plan',
          lines: [
            'Story: one sentence (what it is about)',
            'Outline: scene, events, interruption, reaction',
            'Word list: 10 to 15 words',
            'Listener and date: who, when, how',
          ],
        },
      },
      { say: 'Your listener can be a tutor, a classmate, a Spanish-speaking friend or a language-exchange partner. If it is a new person, be careful what you share.' },
      { say: 'Write the plan on paper or in a notes app. It does not have to be pretty. It has to be there when you start writing, so you never face a blank page.' },
      { say: 'A reminder from lesson four: a story has a scene, events and a reaction. If yours has only events, add a scene. If it has no ending, add a reaction.' },
      {
        lab: {
          title: 'Rosalía helps you pick',
          at: 2,
          intro: 'Come to the tertulia table. Rosalía loves a story. She will help you choose one that fits two minutes.',
          steps: [
            { do: 'Hear three ideas', see: 'You list three: “mi primer día en la universidad,” “el año de mi vida” and “el día que perdí mi teléfono.” Rosalía taps the last one.' },
            {
              do: 'Test the choice',
              ask: 'Why does she pick the lost phone?',
              replies: ['It is small, finished and has a clear beginning and end.', 'Phones are easy to spell in Spanish.', 'It uses no past tense.'],
              right: 0,
              why: 'A story with a clear start and finish fits two minutes. “El año de mi vida” is far too big, and the first day is fine but less of a story.',
            },
            { do: 'Sketch the outline', see: 'You write: Escena: era sábado, hacía calor. Eventos: salí, tomé el autobús, bajé en el centro. Interrupción: caminaba cuando me di cuenta de que no tenía el teléfono. Reacción: busqué en mis bolsillos y me sentí tonto.' },
            {
              do: 'Check the tense',
              ask: '“Caminaba cuando me di cuenta” is the interruption. Which verb is the long action?',
              replies: ['caminaba', 'me di cuenta'],
              right: 0,
              why: 'Caminaba is in progress, the imperfect, and me di cuenta is the sudden event that cut in. That pair is your interruption.',
            },
          ],
          record: 'Write one sentence about your story and an outline with four lines: escena, eventos, interrupción, reacción.',
          after: 'You now have a story and a map. Next time you turn the map into sentences.',
        },
      },
      { translate: { ask: 'Write in Spanish: I am going to tell a story about my first day.', accept: ['Voy a contar una historia sobre mi primer día.', 'voy a contar una historia de mi primer día', 'voy a contarles una historia sobre mi primer día'], hint: 'voy a + infinitive' } },
      { translate: { ask: 'Write in Spanish: It was Saturday and it was hot.', accept: ['Era sábado y hacía calor.', 'era sabado y hacia calor', 'era sábado y hacía mucho calor'], hint: 'ser and hacer, both imperfect' } },
      {
        listen: {
          text: 'Caminaba por la calle cuando me di cuenta.',
          ask: 'What was the speaker doing when she noticed?',
          replies: ['Walking down the street', 'Sitting at home', 'Talking on the phone'],
          right: 0,
          why: 'Caminaba por la calle is the action in progress. Me di cuenta is the event that interrupted it: I realized.',
        },
      },
      { phrase: { text: 'Era sábado y hacía calor.', say: 'EH-rah SAH-bah-doh ee ah-SEE-ah kah-LOHR', means: 'It was Saturday and it was hot.' } },
      { phrase: { text: 'Me di cuenta de que no tenía mi teléfono.', say: 'meh dee KWEHN-tah deh keh noh teh-NEE-ah mee teh-LEH-foh-noh', means: 'I realized I did not have my phone.' } },
      { phrase: { text: 'Me sentí muy tonto.', say: 'meh sehn-TEE mooy TOHN-toh', means: 'I felt very silly.' } },
      { speak: { text: 'Era sábado y hacía calor.', say: 'EH-rah SAH-bah-doh ee ah-SEE-ah kah-LOHR', means: 'It was Saturday and it was hot.' } },
      { speak: { text: 'Me di cuenta de que no tenía mi teléfono.', say: 'meh dee KWEHN-tah deh keh noh teh-NEE-ah mee teh-LEH-foh-noh', means: 'I realized I did not have my phone.' } },
      { speak: { text: 'Me sentí muy tonto.', say: 'meh sehn-TEE mooy TOHN-toh', means: 'I felt very silly.' } },
      {
        note: {
          prompt: 'Write your story plan: one sentence, four outline lines, and your first five words for the word list.',
          example: 'Historia: el día que perdí mi teléfono. Escena: era sábado, hacía calor. Palabras: perder, encontrar, el autobús.',
        },
      },
      { pause: '¿Preguntas? Any questions about choosing the story or the outline? Ask me — hold V to talk, or type it.' },
      { say: 'Tonight, write the plan page. Keep it to one page. If you cannot outline it in a few lines, the story is too big, so pick a smaller one.' },
    ],
    recap: [
      'Pick a true, small, finished story that fits two minutes: about 150 to 200 words, or twelve to fifteen sentences.',
      'Outline it as escena (imperfect), eventos (preterite), una interrupción (cuando…), and reacción.',
      'Make a word list of 10 to 15 words, and check every verb’s preterite and imperfect in a dictionary before writing.',
      'Set a listener and a date. Keep private details out, especially if the listener is someone new.',
    ],
    words: [
      { term: 'la historia', means: 'the story', say: 'lah ees-TOH-ryah' },
      { term: 'contar', means: 'to tell, to count', say: 'kohn-TAHR' },
      { term: 'la escena', means: 'the scene', say: 'lah eh-SEH-nah' },
      { term: 'el evento', means: 'the event', say: 'ehl eh-BEHN-toh' },
      { term: 'la interrupción', means: 'the interruption', say: 'lah een-teh-rroop-SYOHN' },
      { term: 'la reacción', means: 'the reaction', say: 'lah rreh-ahk-SYOHN' },
      { term: 'perdí', means: 'I lost', say: 'pehr-DEE' },
      { term: 'me di cuenta', means: 'I realized', say: 'meh dee KWEHN-tah' },
      { term: 'me sentí', means: 'I felt', say: 'meh sehn-TEE' },
      { term: 'el plan', means: 'the plan', say: 'ehl PLAHN' },
    ],
    homework: {
      deed: 'Mi historia, step 1: write the plan page for your two-minute story',
      how: '1. Choose a true, small, finished story with no private details about other people. 2. On one page write: the story in one sentence, the outline (escena, eventos, interrupción, reacción), 10 to 15 words with meanings, and who will hear it and by when. 3. Look up each verb you need and write its preterite or imperfect. 4. Save the page where you can find it for the next three lessons.',
      link: 'https://www.spanishdict.com',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'span201-14',
    title: 'Mi historia, paso dos: write it and record take one',
    minutes: 13,
    goals: [
      'Turn your outline into 12 to 15 clear sentences',
      'Link your events with simple connectors',
      'Record a first take and keep it',
    ],
    steps: [
      {
        say: '¡Buenas tardes! You have the plan. Today you write the story and record the first take. It will be rough, and that is the point of a first take.',
        board: {
          title: 'SPAN 201 · Lesson 14: Escríbela y grábala',
          lines: [
            'Turn outline lines into sentences',
            'Short sentences, simple connectors',
            'Read aloud, then record',
            'Mark gaps and fix them later',
          ],
        },
      },
      {
        say: 'Write short sentences. One idea each. Short sentences mean fewer places to go wrong, and they are easier to say aloud.',
        board: {
          title: 'Del plan al texto',
          lines: [
            'Escena: Era sábado. Hacía calor y yo estaba contento.',
            'Evento: Salí de casa y tomé el autobús.',
            'Interrupción: Caminaba por la calle cuando me di cuenta.',
            'Reacción: Me sentí muy tonto.',
          ],
        },
      },
      { say: 'It was Saturday. It was hot and I was happy. I left home and took the bus. I was walking down the street when I realized. I felt very silly.' },
      {
        say: 'Use connectors to move along. You know them from lesson eight. They are the glue between events, and each event after them is the preterite.',
        board: {
          title: 'Conectores',
          lines: [
            'primero · luego · después · entonces',
            'de repente · al final · por fin',
            'pero · porque · así que',
            'Entonces busqué en mis bolsillos.',
          ],
        },
      },
      { say: 'Do not translate from English in your head. Think of the simplest Spanish way to say it, and say that. “Me di cuenta” beats a literal translation.' },
      { phrase: { text: 'Primero salí de casa y luego tomé el autobús.', say: 'pree-MEH-roh sah-LEE deh KAH-sah ee LWEH-goh toh-MEH ehl ow-toh-BOOS', means: 'First I left home and then I took the bus.' } },
      { speak: { text: 'Entonces busqué en mis bolsillos.', say: 'ehn-TOHN-sehs boos-KEH ehn mees bohl-SEE-yohs', means: 'Then I looked in my pockets.' } },
      {
        check: {
          ask: 'Which connector fits: “___ llegué a casa, me di cuenta de todo.”',
          replies: ['Por fin', 'Mientras tanto', 'Siempre'],
          right: 0,
          why: 'Por fin means at last, a time marker for a late event. Siempre means always, which would make it a habit.',
        },
      },
      {
        say: 'Now the recording. Your phone has a voice memo or recorder app, and that is all you need. Find a quiet room and keep the phone a hand’s length away.',
        board: {
          title: 'Cómo grabar',
          lines: [
            'Quiet room, phone a hand from your mouth',
            'Read the script, but look up at the end of sentences',
            'Speak slowly: two minutes is long',
            'Do not stop for mistakes. Keep going.',
          ],
        },
      },
      { say: 'Do not memorize the whole thing yet. Reading it aloud with feeling is fine. The goal is to hear your own voice and know where you stumble.' },
      {
        say: 'Mark the gaps. If you do not know a word, write three question marks in the script and keep going. You will look up all the gaps in the next lesson.',
        board: {
          title: 'Marcar los huecos',
          lines: [
            'Unknown word: write ???',
            'Unsure verb: underline it',
            'Hard to say: mark the syllable',
            'Keep take one. Never delete it.',
          ],
        },
      },
      {
        check: {
          ask: 'Halfway through your recording you forget a word. What should you do?',
          replies: ['Stop and delete the whole file', 'Keep going and mark the gap to fix later', 'Switch to English for the rest'],
          right: 1,
          why: 'A first take exists to show you the gaps. Marking them and continuing gives you real data and a full recording to improve on.',
        },
      },
      { say: 'Read your script aloud before you record. Your ear will catch a clumsy sentence long before your eye does. Fix it, then press record.' },
      { say: 'Do two or three practice runs of just the hardest sentence. Say it slowly, then at normal speed. That is how athletes and speakers both practice.' },
      { say: 'Name and save your files at once: “take1” for the recording and “script1” for the text. You will compare them with take two and three later.' },
      {
        lab: {
          title: 'From outline cards to sentences',
          at: 0,
          intro: 'Come to the demonstration table. I laid out your outline as cards. We will turn each one into a sentence, out loud.',
          steps: [
            { do: 'Take the scene card', see: 'The card says: sábado, calor, contento. You say aloud: “Era sábado, hacía calor y yo estaba contento.”' },
            {
              do: 'Check the tense',
              ask: 'Why are era, hacía and estaba all imperfect?',
              replies: ['They set the scene: how things were.', 'They are all irregular.', 'They happened at exactly noon.'],
              right: 0,
              why: 'A scene has no clear start or end, so it is the imperfect. Time, weather and a feeling are the typical background.',
            },
            { do: 'Take the event cards', see: 'Cards: salir, tomar el autobús, buscar el teléfono. You say: “Salí, tomé el autobús y busqué el teléfono.”' },
            {
              do: 'Check the spelling',
              ask: 'Which verb here needs a spelling change in yo?',
              replies: ['salí', 'tomé', 'busqué'],
              right: 2,
              why: 'Buscar ends in -car, so yo changes c to qu to keep the k sound: busqué. Salí and tomé are regular.',
            },
          ],
          record: 'Turn your own four outline lines into twelve to fifteen sentences. Write them on paper, then read them aloud once.',
          after: 'Cards to sentences, sentences to sound. That is your first draft, and you can only improve a draft that exists.',
        },
      },
      { translate: { ask: 'Write in Spanish: First I left home, then I took the bus.', accept: ['Primero salí de casa, luego tomé el autobús.', 'primero salí de casa y luego tomé el autobús', 'primero salí de casa luego tomé el bus', 'primero salí de casa y después tomé el autobús'], hint: 'primero and luego link two preterites' } },
      { translate: { ask: 'Write in Spanish: Then I looked in my pockets.', accept: ['Entonces busqué en mis bolsillos.', 'entonces busqué en mis bolsillos', 'luego busqué en mis bolsillos', 'después busqué en mis bolsillos'], hint: 'buscar, yo: watch the spelling' } },
      {
        listen: {
          text: 'De repente, me di cuenta de que no tenía mi cartera.',
          ask: 'What did the speaker realize?',
          replies: ['She did not have her wallet', 'She had lost her way', 'She was late for class'],
          right: 0,
          why: 'No tenía mi cartera is I did not have my wallet. Me di cuenta de que is I realized that. Cartera is a wallet.',
        },
      },
      { phrase: { text: 'Por fin llegué a casa.', say: 'pohr FEEN yeh-GEH ah KAH-sah', means: 'At last I got home.' } },
      { phrase: { text: 'Grabé mi historia en mi teléfono.', say: 'grah-BEH mee ees-TOH-ryah ehn mee teh-LEH-foh-noh', means: 'I recorded my story on my phone.' } },
      { phrase: { text: 'Busqué en todas partes, pero no lo encontré.', say: 'boos-KEH ehn TOH-dahs PAHR-tehs, PEH-roh noh loh ehn-kohn-TREH', means: 'I looked everywhere, but I did not find it.' } },
      { speak: { text: 'Por fin llegué a casa.', say: 'pohr FEEN yeh-GEH ah KAH-sah', means: 'At last I got home.' } },
      { speak: { text: 'Busqué en todas partes, pero no lo encontré.', say: 'boos-KEH ehn TOH-dahs PAHR-tehs, PEH-roh noh loh ehn-kohn-TREH', means: 'I looked everywhere, but I did not find it.' } },
      {
        note: {
          prompt: 'Write the first sentence of each part of your story: the scene, the first event, the interruption and the reaction.',
          example: 'Era sábado. Salí de casa. Caminaba cuando me di cuenta. Me sentí tonto.',
        },
      },
      { pause: '¿Preguntas? Any questions about writing, connectors or recording? Ask me — hold V to talk, or type it.' },
      { say: 'Tonight, finish the script, read it aloud twice, then record one take. Do not judge it. You are just collecting what you will fix.' },
    ],
    recap: [
      'Turn each outline line into short, single-idea sentences: scene in the imperfect, events in the preterite.',
      'Use connectors (primero, luego, después, entonces, de repente, por fin) to move between events.',
      'Record on your phone in a quiet room, speak slowly, and keep going through mistakes.',
      'Mark gaps with ??? and underline unsure verbs. Keep take one. It is the starting point for the next lesson.',
    ],
    words: [
      { term: 'primero', means: 'first', say: 'pree-MEH-roh' },
      { term: 'entonces', means: 'then, so', say: 'ehn-TOHN-sehs' },
      { term: 'por fin', means: 'at last', say: 'pohr FEEN' },
      { term: 'pero', means: 'but', say: 'PEH-roh' },
      { term: 'porque', means: 'because', say: 'POHR-keh' },
      { term: 'el bolsillo', means: 'the pocket', say: 'ehl bohl-SEE-yoh' },
      { term: 'la cartera', means: 'the wallet', say: 'lah kahr-TEH-rah' },
      { term: 'encontré', means: 'I found', say: 'ehn-kohn-TREH' },
      { term: 'grabar', means: 'to record', say: 'grah-BAHR' },
      { term: 'el borrador', means: 'the draft', say: 'ehl boh-rrah-DOHR' },
    ],
    homework: {
      deed: 'Mi historia, step 2: write the script and record take one',
      how: '1. Using your plan page, write the story as 12 to 15 short sentences (150 to 200 words), with connectors. 2. Mark unknown words ??? and underline unsure verbs. 3. In a quiet room, record one take on your phone’s voice recorder, reading at a slow pace. 4. Save the script and the recording and name them “take1.”',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'span201-15',
    title: 'Mi historia, paso tres: check it and make it better',
    minutes: 13,
    goals: [
      'Audit your story’s tenses verb by verb and fix them',
      'Get useful feedback from a Spanish speaker, safely',
      'Record a stronger second take',
    ],
    steps: [
      {
        say: '¡Muy buenas! You have a script and a first take. Today you edit it the way writers do: check it yourself, ask someone else, then fix it.',
        board: {
          title: 'SPAN 201 · Lesson 15: Revísala',
          lines: [
            'Audit 1: tenses, verb by verb',
            'Audit 2: endings, accents and spelling',
            'Feedback from a Spanish speaker',
            'Take two',
          ],
        },
      },
      {
        say: 'Audit one is the tense audit from lesson eight. For every verb, ask: is it the scene or an event? Mark each S or E in the margin.',
        board: {
          title: 'Auditoría 1: tiempos',
          lines: [
            'S (scene) → imperfect: era, hacía, estaba, tenía',
            'E (event) → preterite: salí, tomé, busqué, vi',
            'Interruption: S + cuando + E',
            'Doubtful verbs: look them up',
          ],
        },
      },
      { say: 'Audit two checks each verb’s form. Use a conjugation table for the ones you underlined. Mistakes cluster in irregular stems and yo spellings.' },
      {
        say: 'Here is a checklist you can reuse. Put your script next to it and tick each line. Do not skip lines.',
        board: {
          title: 'Lista de revisión',
          lines: [
            'Every verb: right tense, right ending',
            'yo spellings: busqué, llegué, empecé',
            'Irregulars: fui, hice, tuve, dije, pude',
            'Accents: salí, habló, había',
            'Meaning: does a stranger understand it?',
          ],
        },
      },
      { phrase: { text: 'Corregí los verbos de mi historia.', say: 'koh-rreh-HEE lohs BEHR-bohs deh mee ees-TOH-ryah', means: 'I corrected the verbs of my story.' } },
      { speak: { text: 'Corregí los verbos de mi historia.', say: 'koh-rreh-HEE lohs BEHR-bohs deh mee ees-TOH-ryah', means: 'I corrected the verbs of my story.' } },
      {
        check: {
          ask: 'In your script you wrote “Ayer empezé a buscar.” In the audit, what do you fix?',
          replies: ['empezé → empecé, the yo spelling change', 'Ayer → hoy', 'buscar → buscé'],
          right: 0,
          why: 'Empezar changes z to c in yo before e: empecé. The other two changes would make the sentence wrong or change its meaning.',
        },
      },
      {
        say: 'Now the best step: a Spanish speaker. A tutor, a classmate, a campus Spanish club or a language-exchange partner will catch what you cannot hear.',
        board: {
          title: 'Pedir comentarios',
          lines: [
            '¿Entendiste la historia?',
            '¿Qué frase sonó rara?',
            '¿Dónde me equivoqué?',
            '¿Cómo lo dirías tú?',
          ],
        },
      },
      { say: 'Ask exact questions. “Is it good?” gets “yes.” “Which sentence sounded strange?” gets a useful answer. Write down what they say, and say thanks.' },
      {
        say: 'A safety word. Choose someone you trust, or a well-known platform with safeguards. Share only the story, never your address or phone number.',
        board: {
          title: 'Seguridad',
          lines: [
            'Trusted people or platforms with safeguards',
            'Share the story only, no address or schedule',
            'Talk online, or meet only in public with a friend',
            'You can stop at any time',
          ],
        },
      },
      {
        check: {
          ask: 'A stranger you met online asks for your address “to send you a Spanish book.” What do you do?',
          replies: ['Send it, books are harmless', 'Decline, share only the story and stay on the platform', 'Give them your phone number instead'],
          right: 1,
          why: 'Your address stays private. A genuine language partner needs only your voice and your story, so anyone who asks for more is a warning sign.',
        },
      },
      {
        say: 'Feedback is information, not a verdict. Some of it will be about taste. Fix what is clearly wrong and ask a second person about the rest.',
        board: {
          title: 'Después de los comentarios',
          lines: [
            'Fix: clear errors in tense, spelling, sense',
            'Ask again: advice that two people give',
            'Skip: matters of taste',
            'Thank them, in Spanish: Muchas gracias.',
          ],
        },
      },
      { say: 'Compare take one with your corrected script. Where did your voice trip? Those spots often hide a wrong form or a word you are unsure of.' },
      { say: 'Do not rewrite the whole story. Fix the clear errors first, then the clumsy spots. Three fixes beat a new draft you never finish.' },
      { say: 'Then read the fixed script aloud twice before recording. Your mouth needs to learn the corrected forms, not just your eyes.' },
      {
        lab: {
          title: 'Don Anselmo edits your script',
          at: 1,
          intro: 'Come to the newsstand. Don Anselmo edited papers for years. He has a red pencil and your script on the counter.',
          steps: [
            { do: 'Read his first note', see: 'He circles “Ayer yo estuvo cansado” and writes in the margin: “¿Quién estuvo cansado?”' },
            {
              do: 'Fix the verb',
              ask: 'Which form should replace “estuvo” after “yo”?',
              replies: ['estuve', 'estaba', 'estás'],
              right: 0,
              why: 'Yo goes with estuve, the preterite of estar. Estaba could be right if it were a scene, but the circled error is the person: estuvo is él or ella.',
            },
            { do: 'Read his second note', see: 'He underlines “De niño jugué al fútbol todos los días” and writes: “¿Una vez o siempre?”' },
            {
              do: 'Choose the tense',
              ask: 'Which verb does the sentence need, and why?',
              replies: ['jugaba, because it is a habit', 'jugué, because it is about the past', 'jugo, because it is simple'],
              right: 0,
              why: 'De niño and todos los días mean every day, a habit, so the imperfect fits. Jugué would mean one finished game.',
            },
          ],
          record: 'Do the full audit on your own script: mark S or E, check every form, and write each fix next to the old word.',
          after: 'Mark, check, fix. A red pencil is just a tool, and today it was your own.',
        },
      },
      { translate: { ask: 'Write in Spanish: I realized that I did not have my phone.', accept: ['Me di cuenta de que no tenía mi teléfono.', 'me di cuenta de que no tenía mi celular', 'me di cuenta que no tenía mi teléfono', 'me di cuenta de que no tenia mi telefono'], hint: 'darse cuenta de que, then tener in the imperfect' } },
      { translate: { ask: 'Write in Spanish: Thank you very much for your help.', accept: ['Muchas gracias por tu ayuda.', 'muchas gracias por su ayuda', 'muchas gracias por la ayuda', 'gracias por tu ayuda'], hint: 'muchas gracias por…' } },
      {
        listen: {
          text: '¿Qué frase te sonó rara?',
          ask: 'What is the speaker asking?',
          replies: ['Which sentence sounded strange to you?', 'Which sentence did you write?', 'Which sentence is the longest?'],
          right: 0,
          why: 'Te sonó rara is it sounded strange to you, preterite of sonar. It is the best question to ask a native speaker after your story.',
        },
      },
      { phrase: { text: '¿Qué frase te sonó rara?', say: 'keh FRAH-seh teh soh-NOH RRAH-rah', means: 'Which sentence sounded strange to you?' } },
      { phrase: { text: 'Mi historia mejoró mucho.', say: 'mee ees-TOH-ryah meh-hoh-ROH MOO-choh', means: 'My story improved a lot.' } },
      { phrase: { text: '¿Cómo lo dirías tú?', say: 'KOH-moh loh dee-REE-ahs TOO', means: 'How would you say it?' } },
      { speak: { text: '¿Qué frase te sonó rara?', say: 'keh FRAH-seh teh soh-NOH RRAH-rah', means: 'Which sentence sounded strange to you?' } },
      { speak: { text: '¿Cómo lo dirías tú?', say: 'KOH-moh loh dee-REE-ahs TOO', means: 'How would you say it?' } },
      { speak: { text: 'Muchas gracias por tu ayuda.', say: 'MOO-chahs GRAH-syahs pohr too ah-YOO-dah', means: 'Thank you very much for your help.' } },
      {
        explain: {
          ask: 'In your own words: why check your own story before asking another person to read it?',
          look: ['mistakes', 'time', 'respect', 'questions', 'learn'],
          model: 'Checking first catches the easy mistakes myself, so I learn from them. It also respects the other person’s time, and lets me ask about the harder things I could not solve alone.',
        },
      },
      { pause: '¿Preguntas? Any questions about the audit, the feedback or the safety rules? Ask me — hold V to talk, or type it.' },
      { say: 'Tonight, audit your script, get one person’s feedback, fix it and record take two. Compare it with take one. The difference is your progress.' },
    ],
    recap: [
      'Audit one: mark each verb S (scene, imperfect) or E (event, preterite). Audit two: check every ending, yo spelling, irregular stem and accent.',
      'Ask a Spanish speaker with exact questions: ¿Entendiste? ¿Qué frase sonó rara? ¿Cómo lo dirías tú?',
      'Stay safe: trusted people or platforms with safeguards, only the story shared, never your address, and public or online meetings only.',
      'Fix clear errors, ask again about the rest, thank people, and record take two. Compare it with take one.',
    ],
    words: [
      { term: 'corregir', means: 'to correct', say: 'koh-rreh-HEER' },
      { term: 'corregí', means: 'I corrected', say: 'koh-rreh-HEE' },
      { term: 'el error', means: 'the mistake', say: 'ehl eh-RROHR' },
      { term: 'equivocarse', means: 'to make a mistake', say: 'eh-kee-boh-KAHR-seh' },
      { term: 'sonar raro', means: 'to sound strange', say: 'soh-NAHR RRAH-roh' },
      { term: 'los comentarios', means: 'the feedback, comments', say: 'lohs koh-mehn-TAH-ryohs' },
      { term: 'la lista de revisión', means: 'the checklist', say: 'lah LEES-tah deh rreh-bee-SYOHN' },
      { term: 'mejorar', means: 'to improve', say: 'meh-hoh-RAHR' },
      { term: 'la ayuda', means: 'the help', say: 'lah ah-YOO-dah' },
      { term: 'tu opinión', means: 'your opinion', say: 'too oh-pee-NYOHN' },
    ],
    homework: {
      deed: 'Mi historia, step 3: audit the script, get feedback and record take two',
      how: '1. Mark every verb S or E and check each form against a conjugation table. 2. Ask one trusted Spanish speaker (a tutor, classmate, club member, or a reputable language-exchange partner) to listen and tell you which sentences sounded strange; share only the story. 3. Fix the clear errors. 4. Record take two, save it as “take2,” and write two sentences on what improved.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'span201-16',
    title: 'Mi historia, paso cuatro: show it and name your skill',
    minutes: 13,
    goals: [
      'Share your finished story and keep it as a portfolio piece',
      'Name your Spanish honestly on a résumé and in an interview',
      'Choose what to learn next',
    ],
    steps: [
      {
        say: '¡Buenas tardes! Today you finish. You will share your story, say what you can do in plain words, and choose what comes next. You earned all three.',
        board: {
          title: 'SPAN 201 · Lesson 16: Preséntala',
          lines: [
            'Share your story with your listener',
            'Keep it: a portfolio piece',
            'Name the skill: résumé and interview',
            'What to learn next',
          ],
        },
      },
      { say: 'Start with the final polish. Listen to take two once, as a stranger. Does the beginning make people want to hear more? Is the ending clear?' },
      {
        say: 'Open with a hook and close with the reaction. A short introduction in Spanish helps your listener tune in to your voice.',
        board: {
          title: 'Presentar tu historia',
          lines: [
            'Hola, soy Pablo. Voy a contar una historia.',
            '(your story, two minutes)',
            'Eso fue todo. Gracias por escuchar.',
            '¿Qué te pareció? ¿Tienes preguntas?',
          ],
        },
      },
      { say: 'Hello, I am Pablo. I am going to tell a story. That was all, thanks for listening. What did you think? Use your own name, of course.' },
      { phrase: { text: 'Hola, voy a contar una historia.', say: 'OH-lah, boy ah kohn-TAHR OO-nah ees-TOH-ryah', means: 'Hello, I am going to tell a story.' } },
      { speak: { text: 'Eso fue todo. Gracias por escuchar.', say: 'EH-soh fweh TOH-doh. GRAH-syahs pohr ehs-koo-CHAHR', means: 'That was everything. Thanks for listening.' } },
      {
        check: {
          ask: 'You finish your story and want to invite comments. Which sentence does it?',
          replies: ['¿Qué te pareció mi historia?', '¿Cuándo comeremos?', '¿Quién fue Cervantes?'],
          right: 0,
          why: '¿Qué te pareció? is what did you think, in the preterite. It invites an opinion about what they just heard.',
        },
      },
      {
        say: 'Keep it. A recording and a script are evidence of a skill. A portfolio is simply a folder or page where you keep such evidence.',
        board: {
          title: 'Tu portafolio',
          lines: [
            'The script (text) and the final recording',
            'One line on what the project shows',
            'The date and the class: SPAN 201',
            'Private? Share only with people you choose',
          ],
        },
      },
      { say: 'Do not post private things. A recording is your voice, and you decide who hears it. A private link or a folder shared with one person is enough.' },
      {
        say: 'Now name the skill for a résumé. Be honest, specific and short. Employers like specifics, and they may test you.',
        board: {
          title: 'En el currículum',
          lines: [
            'Languages: Spanish, intermediate (about A2)',
            'Can narrate past events and describe scenes',
            'Completed a recorded two-minute story project',
            'Not: fluent, bilingual, native-level',
          ],
        },
      },
      {
        check: {
          ask: 'Which résumé line is the most honest and useful after SPAN 201?',
          replies: ['Fluent in Spanish', 'Bilingual', 'Spanish: intermediate; can narrate past events', 'Spanish: advanced'],
          right: 2,
          why: 'It names the level and a concrete skill, and it matches what you can really do. Words like fluent or bilingual raise expectations you may not be able to meet in a test.',
        },
      },
      {
        say: 'In an interview you can say it in Spanish too. It is short, true and shows exactly what you can do: tell what happened.',
        board: {
          title: 'En la entrevista',
          lines: [
            'Hablo español a nivel intermedio.',
            'Puedo contar lo que pasó y describir cómo era todo.',
            'Todavía estoy aprendiendo y practico cada semana.',
            'Puedo contarle una historia si quiere.',
          ],
        },
      },
      { say: 'Notice the honesty and the ending. “Todavía estoy aprendiendo” is not a weakness. It tells an employer you keep learning.' },
      {
        say: 'What comes next? Levels run on a scale from A1 to C2. After this class you are roughly A2, on the way toward B1, with more to build.',
        board: {
          title: 'Y ahora, ¿qué?',
          lines: [
            'SPAN 202: opinions, plans and the subjunctive',
            'Practice weekly with a partner or a tutor',
            'News, podcasts and short stories in Spanish',
            'Optional exam: DELE (Instituto Cervantes)',
          ],
        },
      },
      { say: 'And if someone asks you something you cannot answer in Spanish, say so and try again: “¿Puede repetir, por favor?” That is a skill too, not a failure.' },
      {
        lab: {
          title: 'Your story at the tertulia table',
          at: 2,
          intro: 'Come to the tertulia table. Rosalía and her friends are ready. Tell your story, and then take questions.',
          steps: [
            { do: 'Tell your story', see: 'You tell it in two minutes. The regulars lean in. Rosalía nods at the interruption, and someone laughs at the end.' },
            {
              do: 'Take a question',
              ask: 'Rosalía asks “¿Qué hiciste después?” What does she want to know?',
              replies: ['What you did afterward', 'Why you did it', 'Who helped you'],
              right: 0,
              why: 'Qué hiciste después means what did you do afterward. It asks for the next event, so you answer in the preterite.',
            },
            { do: 'Answer in Spanish', see: 'You say: “Después fui a la policía y pregunté por mi teléfono.” Rosalía smiles: “Muy bien. Se entendió todo.”' },
            {
              do: 'Pick your next step',
              ask: 'Which next step builds most on what you just did?',
              replies: ['Tell another story to a different listener', 'Never speak Spanish again', 'Memorize the whole verb chart'],
              right: 0,
              why: 'Repeating the same skill with new material and new listeners is how speaking becomes automatic. Memorizing charts alone does not help you talk.',
            },
          ],
          record: 'Write three sentences: what the project taught you, what you will keep doing and your next step.',
          after: 'A story told, a skill named and a next step chosen. That is a finished project.',
        },
      },
      { translate: { ask: 'Write in Spanish: I speak Spanish at an intermediate level.', accept: ['Hablo español a nivel intermedio.', 'hablo español en un nivel intermedio', 'yo hablo español a nivel intermedio', 'hablo espanol a nivel intermedio'], hint: 'hablar, yo, plus a nivel intermedio' } },
      { translate: { ask: 'Write in Spanish: What did you think of my story?', accept: ['¿Qué te pareció mi historia?', '¿qué pensaste de mi historia?', 'qué te pareció mi historia', '¿qué le pareció mi historia?'], hint: 'parecer in the preterite, te' } },
      {
        listen: {
          text: 'Puedo contar lo que pasó y describir cómo era todo.',
          ask: 'What can the speaker do?',
          replies: ['Tell what happened and describe how things were', 'Translate any text instantly', 'Teach Spanish to others'],
          right: 0,
          why: 'Contar lo que pasó is telling what happened (preterite), and describir cómo era todo is describing how things were (imperfect): your two tenses.',
        },
      },
      { phrase: { text: 'Hablo español a nivel intermedio.', say: 'AH-bloh ehs-pah-NYOHL ah nee-BEHL een-tehr-MEH-dyoh', means: 'I speak Spanish at an intermediate level.' } },
      { phrase: { text: 'Todavía estoy aprendiendo.', say: 'toh-dah-BEE-ah ehs-TOY ah-prehn-DYEHN-doh', means: 'I am still learning.' } },
      { phrase: { text: '¿Qué te pareció mi historia?', say: 'keh teh pah-reh-SYOH mee ees-TOH-ryah', means: 'What did you think of my story?' } },
      { speak: { text: 'Puedo contar lo que pasó.', say: 'PWEH-doh kohn-TAHR loh keh pah-SOH', means: 'I can tell what happened.' } },
      { speak: { text: 'Hablo español a nivel intermedio.', say: 'AH-bloh ehs-pah-NYOHL ah nee-BEHL een-tehr-MEH-dyoh', means: 'I speak Spanish at an intermediate level.' } },
      { speak: { text: 'Todavía estoy aprendiendo.', say: 'toh-dah-BEE-ah ehs-TOY ah-prehn-DYEHN-doh', means: 'I am still learning.' } },
      {
        note: {
          prompt: 'Write the résumé line for your Spanish, and a three-sentence answer for “Tell me about your Spanish” for an interview.',
          example: 'Spanish: intermediate; can narrate past events. Hablo español a nivel intermedio. Puedo contar lo que pasó. Sigo aprendiendo.',
        },
      },
      { pause: '¿Preguntas? Any questions about sharing, the résumé line or what to learn next? Ask me — hold V to talk, or type it.' },
      { say: 'Congratulations. You came here able to talk about today. Now you can tell your yesterday, your childhood and your side of the story. ¡Felicidades!' },
    ],
    recap: [
      'Finish with a clear opening, the story, and a closing that invites feedback: ¿Qué te pareció?',
      'Keep the script and final recording as a portfolio piece, shared only with people you choose.',
      'Write your level honestly: “Spanish: intermediate; can narrate past events,” and say it in Spanish too: Hablo español a nivel intermedio.',
      'Choose a next step: SPAN 202, weekly practice with a partner or tutor, real news and stories, or the optional DELE exam from the Instituto Cervantes.',
    ],
    words: [
      { term: 'el portafolio', means: 'the portfolio', say: 'ehl pohr-tah-FOH-lyoh' },
      { term: 'el nivel', means: 'the level', say: 'ehl nee-BEHL' },
      { term: 'intermedio', means: 'intermediate', say: 'een-tehr-MEH-dyoh' },
      { term: 'todavía', means: 'still, yet', say: 'toh-dah-BEE-ah' },
      { term: 'aprendiendo', means: 'learning', say: 'ah-prehn-DYEHN-doh' },
      { term: '¿Qué te pareció?', means: 'What did you think?', say: 'keh teh pah-reh-SYOH' },
      { term: 'escuchar', means: 'to listen', say: 'ehs-koo-CHAHR' },
      { term: 'eso fue todo', means: 'that was everything', say: 'EH-soh fweh TOH-doh' },
      { term: 'felicidades', means: 'congratulations', say: 'feh-lee-see-DAH-dehs' },
      { term: 'el siguiente paso', means: 'the next step', say: 'ehl see-GYEHN-teh PAH-soh' },
    ],
    homework: {
      deed: 'Mi historia, step 4: share your final story and write your résumé line',
      how: '1. Make a final recording (take three if needed) with a short opening and closing. 2. Share it with the listener you chose in lesson 13, or privately with a friend or tutor, and ask “¿Qué te pareció?” 3. Write your honest résumé line for Spanish and a three-sentence Spanish answer for “Tell me about your Spanish.” 4. Put the script, recording and both lines in one folder and add three next steps with dates.',
      link: 'https://www.cervantes.es',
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
  {
    ask: 'Choose the right form: “Ayer ___ a trabajar a las ocho.” (empezar, yo)',
    replies: ['empezé', 'empecé', 'empezó', 'empezaba'],
    right: 1,
    why: 'Empezar ends in -zar, so yo changes z to c before e: empecé. “Empezé” breaks the spelling rule, and empezó is she began.',
  },
  {
    ask: 'Your cousins tried to come but could not. Which sentence says that?',
    replies: ['No pudieron venir.', 'No podieron venir.', 'No pusieron venir.', 'No quisieron venir.'],
    right: 0,
    why: 'Poder uses the stem pud-, and in the preterite no pudieron means they tried and failed. No quisieron would mean they refused.',
  },
  {
    ask: 'Marta says “No quise ir a la reunión.” What does that mean?',
    replies: ['She could not go.', 'She did not know about it.', 'She refused to go.', 'She will not go.'],
    right: 2,
    why: 'In the preterite, no quise means I refused: the choice was hers. If she tried and failed she would say no pude.',
  },
  {
    ask: 'Which sentence has a verb mistake?',
    replies: ['Mis padres durmieron mucho.', 'La alumna leyó el libro.', 'Mi jefe pidió un informe.', 'Ayer yo durmió ocho horas.'],
    right: 3,
    why: 'Yo needs durmí. Durmió is the él or ella form, with the vowel change. The other three are correct.',
  },
  {
    ask: 'An interviewer asks: “¿Qué hacía allí normalmente?” Which answer fits best?',
    replies: ['Organicé los libros una vez.', 'Organizaba los libros y atendía a los clientes.', 'Organizaré los libros mañana.', 'Organizó los libros.'],
    right: 1,
    why: 'Hacía asks about your usual routine, so the answer uses the imperfect: organizaba, atendía. Organicé would be a single action.',
  },
  {
    ask: 'Which sentence belongs in an incident report?',
    replies: ['La clienta tuvo la culpa.', 'Seguro que ella estaba distraída.', 'La clienta cayó a las 4:10 cerca de la entrada.', 'Fue un accidente tonto.'],
    right: 2,
    why: 'It states time, place and event, which you saw. The others blame, guess or judge, and those belong to whoever investigates.',
  },
  {
    ask: 'A customer wants a refund, but the policy allows only exchanges. What is the best reply?',
    replies: ['Sí, le devolvemos todo.', 'No hay nada que hacer.', 'Eso no es mi trabajo.', 'Puedo ofrecer un cambio y llevar su petición del reembolso a mi gerente.'],
    right: 3,
    why: 'It says what you can do, the exchange, and sends the bigger request to the person who decides. Promising or refusing outright both fail the customer.',
  },
  {
    ask: 'A neighbor said yesterday, “Hay mucho humo.” How do you report it today?',
    replies: ['Dijo que habrá mucho humo.', 'Dijo que hay mucho humo.', 'Dijo que había mucho humo.', 'Dice que hubo mucho humo.'],
    right: 2,
    why: 'Reporting a past statement shifts the scene back: había, imperfect. Hay would still be present, and habrá is the future.',
  },
  {
    ask: 'In your story plan, which line is the scene?',
    replies: ['Era de noche y llovía.', 'Abrí la puerta.', 'De repente sonó el teléfono.', 'Llamé a mi madre.'],
    right: 0,
    why: 'Era and llovía describe how things were, with no start or end: the imperfect. The other three are single events.',
  },
  {
    ask: 'After SPAN 201, which résumé line is most honest and useful?',
    replies: ['Bilingual in Spanish', 'Spanish: intermediate; can tell a story in the past', 'Fluent Spanish speaker', 'Native-level Spanish'],
    right: 1,
    why: 'It names a level and a concrete skill you can show. Fluent, bilingual and native-level promise more than a test would find.',
  },
];
