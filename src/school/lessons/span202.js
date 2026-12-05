// SPAN 202 — Opinions, Plans & Feelings. Professor Octavio Belmonte, the
// Tertulia Room, the Spanish House (Manytongues, the Language Campus). The room
// speaks es-ES. Opinions with creo que, agreeing and disagreeing; the future
// tense; the conditional and polite requests; the present subjunctive after
// wishes, feelings and doubts. The stations: the demonstration table (0), the
// newsstand with Don Anselmo (1), the tertulia table with Rosalía (2).
//
// Pronunciation lines ("say") are plain letters an English speaker can read: the
// stressed syllable in capitals, ah eh ee oh oo for the five vowels, rr for a
// rolled r, and the s sound for c (before e, i) and z, as in Latin America and
// the U.S. The negated opinion (no creo que…) is named in lesson 1 and taught in
// lesson 4; the imperfect subjunctive (si tuviera…) is left for later and said
// so. The shape of all of it is in ./index.js.

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'span202-1',
    title: 'Creo que…: opinions, agreeing and disagreeing',
    minutes: 13,
    goals: [
      'Give an opinion with creo que, me parece que or para mí, and a reason',
      'Agree with a friend, using a mí también and a mí tampoco correctly',
      'Disagree politely without sounding rude',
    ],
    steps: [
      {
        say: '¡Bienvenido otra vez! Welcome back to the Tertulia Room. Until now you told stories. Today you tell people what you think.',
        board: {
          title: 'SPAN 202 · Lesson 1: Creo que…',
          lines: [
            'Opinion starters: creo que, me parece que, para mí',
            'Giving a reason with porque',
            'Agreeing: a mí también, a mí tampoco',
            'Disagreeing politely',
          ],
        },
      },
      {
        say: 'Spanish has many ways to start an opinion. Pick the one that fits. They are all everyday speech.',
        board: {
          title: 'Dar una opinión',
          lines: [
            'creo que … = I think that …',
            'pienso que … · opino que … = I think / my view is that …',
            'me parece que … = it seems to me that …',
            'en mi opinión, … · para mí, … = in my opinion, …',
            '¿Qué opinas? / ¿Qué piensas? = What do you think?',
          ],
        },
      },
      { say: 'After creo que, use the ordinary present: “Creo que la película es buena.” And never drop the que. English can skip “that”; Spanish cannot.' },
      { phrase: { text: 'Creo que la película es muy buena.', say: 'KREH-oh keh lah peh-LEE-koo-lah ehs mwee BWEH-nah', means: 'I think the movie is very good.' } },
      { speak: { text: 'Creo que es una buena idea.', say: 'KREH-oh keh ehs OO-nah BWEH-nah ee-DEH-ah', means: 'I think it is a good idea.' } },
      {
        say: 'You need words for the opinion itself. These adjectives agree with the noun, as always: aburrida for a film, aburrido for a book.',
        board: {
          title: 'Opiniones',
          lines: [
            'interesante · aburrido/a · divertido/a',
            'fácil · difícil · largo/a · corto/a',
            'increíble · emocionante · bonito/a · malo/a',
            'Es muy interesante. · Me parece difícil.',
          ],
        },
      },
      { say: 'To ask for a view, say ¿Qué opinas? to a friend, or ¿Qué opina usted? to someone you call usted. Both mean “What do you think?”' },
      { phrase: { text: 'Me parece que es difícil.', say: 'meh pah-REH-seh keh ehs dee-FEE-seel', means: 'It seems to me that it is hard.' } },
      { say: 'An opinion lands better with a reason. Use porque, written as one word, then the reason. “Creo que es buena porque tiene un final sorprendente.”' },
      { say: 'For a result, use por eso: “Es largo; por eso no me gusta.” It is long, so I do not like it. Porque gives the reason; por eso, the result.' },
      {
        say: 'Now agreeing. Use any of these when you share a view. A friend who hears them keeps talking.',
        board: {
          title: 'Estar de acuerdo',
          lines: [
            'Estoy de acuerdo. · De acuerdo. = I agree.',
            'Tienes razón. = You are right.',
            'Claro. · Exacto. · Por supuesto.',
            'Pienso lo mismo. = I think the same.',
            'Estoy de acuerdo contigo. = I agree with you.',
          ],
        },
      },
      { say: 'Contigo means “with you,” as one word. “Estoy de acuerdo contigo.” To someone you call usted, say “con usted.”' },
      { phrase: { text: 'Tienes razón.', say: 'TYEH-nehs rrah-SOHN', means: 'You are right.' } },
      { speak: { text: 'Estoy de acuerdo contigo.', say: 'ehs-TOY deh ah-KWEHR-doh kohn-TEE-goh', means: 'I agree with you.' } },
      {
        say: 'When someone says what they like, answer with a mí también or a mí tampoco. Choose by whether the first sentence is positive or negative.',
        board: {
          title: 'Yo también, yo tampoco',
          lines: [
            'Me gusta el cine. → A mí también. (me too) / A mí no.',
            'No me gusta el ruido. → A mí tampoco. (me neither)',
            '                      → A mí sí. (I do like it)',
            'Positive + same: también · Negative + same: tampoco',
          ],
        },
      },
      {
        check: {
          ask: 'Your friend says: “No me gusta el fútbol.” You do not like it either. What do you say?',
          replies: ['A mí también.', 'A mí tampoco.', 'A mí sí.'],
          right: 1,
          why: 'A negative statement and you agree: a mí tampoco, me neither. A mí también is for agreeing with a positive sentence, and a mí sí says you do like it.',
        },
      },
      {
        say: 'Disagreeing takes more care. In Spanish, as in English, a gentle opening makes a big difference.',
        board: {
          title: 'No estar de acuerdo',
          lines: [
            'No estoy de acuerdo. = I disagree.',
            'No lo veo así. = I don’t see it that way.',
            'Entiendo, pero … · Puede ser, pero … = I see, but …',
            'Depende. = It depends.',
            'No pienso lo mismo. = I don’t think the same.',
          ],
        },
      },
      { say: 'A warning. If you say “No creo que…” the verb after it changes shape. That is the subjunctive, and it is lesson 4. Until then say no estoy de acuerdo.' },
      {
        check: {
          ask: 'Which one is a polite way to disagree?',
          replies: ['Eso es una tontería. (That’s nonsense.)', 'Entiendo, pero no lo veo así.', 'Tienes razón.'],
          right: 1,
          why: 'Entiendo, pero opens with respect and then says your view: I understand, but I don’t see it that way. Tienes razón agrees, and the first reply is rude.',
        },
      },
      {
        lab: {
          title: 'An argument about the movies',
          at: 2,
          intro: 'Come over to the tertulia table. Rosalía and the regulars are arguing about last night’s movie. Sit down, join in, and be polite.',
          steps: [
            { do: 'Sit and listen', see: 'Rosalía: “Para mí, la película de anoche fue demasiado larga.” (For me, last night’s movie was too long.) A man across the table frowns. Another nods.' },
            {
              do: 'Say you disagree',
              ask: 'You liked the movie. How do you disagree politely?',
              replies: ['Entiendo, pero a mí me parece emocionante.', 'Eso no es verdad.', 'Tienes razón.'],
              right: 0,
              why: 'It starts with Entiendo, pero and gives your own view with me parece. Eso no es verdad is blunt, and tienes razón would agree with her.',
            },
            {
              do: 'Hear her favorite',
              ask: 'Rosalía: “Me gusta el cine francés.” You like it too. What do you say?',
              replies: ['A mí tampoco.', 'A mí también.', 'A mí no.'],
              right: 1,
              why: 'Her sentence is positive (me gusta) and you agree: a mí también. A mí tampoco is for a negative sentence.',
            },
            {
              do: 'Give your reason',
              ask: 'Which sentence gives an opinion and a reason correctly?',
              replies: ['Creo es buena porque tiene un final sorprendente.', 'Creo que es buena por que tiene un final sorprendente.', 'Creo que es buena porque tiene un final sorprendente.'],
              right: 2,
              why: 'Creo needs its que, and a reason is one word, porque. “Por que” in two words is something else.',
            },
            { do: 'Ask for her view', see: 'You say: “Y tú, Rosalía, ¿qué opinas?” She laughs and raises her cup: “Creo que hoy tenemos una buena tertulia.” The whole table agrees: “¡Estoy de acuerdo!”' },
          ],
          record: 'Write three opinions about a film or a song you know, each starting with creo que or me parece que and giving a reason with porque.',
          after: 'That is a tertulia. Nobody is trying to win. People give a view, give a reason and keep the talk going.',
        },
      },
      { translate: { ask: 'Write in Spanish: I think the book is interesting.', accept: ['Creo que el libro es interesante.', 'pienso que el libro es interesante', 'me parece que el libro es interesante', 'me parece interesante el libro', 'opino que el libro es interesante', 'yo creo que el libro es interesante'], hint: 'creo que + the present of ser' } },
      { translate: { ask: 'Write in Spanish: In my opinion, it is difficult.', accept: ['En mi opinión, es difícil.', 'en mi opinión es difícil', 'para mí es difícil', 'para mí, es difícil'], hint: 'en mi …, es …' } },
      { translate: { ask: 'Write in Spanish: I agree with you.', accept: ['Estoy de acuerdo contigo.', 'yo estoy de acuerdo contigo', 'estoy de acuerdo con usted', 'de acuerdo contigo'], hint: 'estoy de acuerdo + with you (tú form: one word)' } },
      {
        listen: {
          text: 'Para mí, esta novela es muy aburrida.',
          ask: 'What does she think of the novel?',
          replies: ['It is her favorite.', 'It is very short.', 'It is boring.'],
          right: 2,
          why: 'Para mí, for me, introduces her view, and aburrida means boring. A novel is feminine here, so the ending is -a.',
        },
      },
      { phrase: { text: 'A mí tampoco.', say: 'ah MEE tahm-POH-koh', means: 'Me neither.' } },
      { phrase: { text: 'No estoy de acuerdo.', say: 'noh ehs-TOY deh ah-KWEHR-doh', means: 'I disagree.' } },
      { speak: { text: 'No lo veo así.', say: 'noh loh BEH-oh ah-SEE', means: 'I don’t see it that way.' } },
      { speak: { text: 'A mí también.', say: 'ah MEE tahm-BYEHN', means: 'Me too.' } },
      {
        note: {
          prompt: 'Write your opinion of a film, song or food in Spanish, with a reason. Then write how a friend might disagree politely.',
          example: 'Creo que esa canción es muy bonita porque tiene una letra divertida.',
        },
      },
      { pause: '¿Preguntas? Any questions about opinions, también and tampoco, or disagreeing? Ask me — hold V to talk, or type it.' },
      { say: 'In a real tertulia nobody is in a hurry. Give a view, give a reason, listen. That is half of speaking a language well.' },
    ],
    recap: [
      'Start an opinion with creo que, pienso que, me parece que or en mi opinión. Never drop the que. Give a reason with porque.',
      'Agree with estoy de acuerdo, tienes razón, claro. Answer a like with a mí también and a dislike with a mí tampoco.',
      'Disagree gently: no estoy de acuerdo, no lo veo así, entiendo, pero… Depende is a safe way out.',
      'No creo que changes the verb after it. That is the subjunctive, in lesson 4.',
    ],
    words: [
      { term: 'creo que', means: 'I think that', say: 'KREH-oh keh' },
      { term: 'pienso que', means: 'I think that', say: 'PYEHN-soh keh' },
      { term: 'me parece que', means: 'it seems to me that', say: 'meh pah-REH-seh keh' },
      { term: 'en mi opinión', means: 'in my opinion', say: 'ehn mee oh-pee-NYOHN' },
      { term: 'para mí', means: 'for me, in my view', say: 'PAH-rah MEE' },
      { term: 'porque', means: 'because', say: 'POHR-keh' },
      { term: 'estoy de acuerdo', means: 'I agree', say: 'ehs-TOY deh ah-KWEHR-doh' },
      { term: 'no estoy de acuerdo', means: 'I disagree', say: 'noh ehs-TOY deh ah-KWEHR-doh' },
      { term: 'tienes razón', means: 'you are right', say: 'TYEH-nehs rrah-SOHN' },
      { term: 'a mí también', means: 'me too', say: 'ah MEE tahm-BYEHN' },
      { term: 'a mí tampoco', means: 'me neither', say: 'ah MEE tahm-POH-koh' },
      { term: 'depende', means: 'it depends', say: 'deh-PEHN-deh' },
      { term: 'interesante', means: 'interesting', say: 'een-teh-reh-SAHN-teh' },
      { term: 'aburrido', means: 'boring (with ser)', say: 'ah-boo-RREE-doh' },
    ],
    homework: {
      deed: 'Give five opinions in Spanish and agree or disagree with a real person',
      how: 'Pick a movie, a song or a food. Write five opinions with creo que, me parece que and para mí, two with porque. Then say them to a friend, a language partner or a voice memo, and practice answering with a mí también, a mí tampoco and no estoy de acuerdo.',
      link: 'https://www.spanishdict.com',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'span202-2',
    title: 'The future tense: plans and predictions',
    minutes: 14,
    goals: [
      'Form the future from any infinitive and the common irregular stems',
      'Make plans, promises and predictions with the future',
      'Choose between the future and ir a + infinitive',
    ],
    steps: [
      {
        say: '¡Buenas! The future is the friendliest tense in Spanish: you keep the whole infinitive and add the ending. Nothing gets dropped.',
        board: {
          title: 'SPAN 202 · Lesson 2: El futuro',
          lines: [
            'The future: infinitive + endings',
            'Irregular stems: tendr-, har-, dir-, podr-…',
            'Plans, promises and predictions',
            'A guess about now: serán las tres',
          ],
        },
      },
      {
        say: 'Here are the endings. They are the same for -ar, -er and -ir. Every form has an accent except nosotros.',
        board: {
          title: 'The future',
          lines: [
            'hablar → hablaré, hablarás, hablará, hablaremos, hablarán',
            'comer → comeré, comerás, comerá, comeremos, comerán',
            'vivir → viviré, vivirás, vivirá, viviremos, vivirán',
            '(vosotros hablaréis, comeréis, viviréis)',
          ],
        },
      },
      {
        say: 'You also need the words that point forward. They are as important as the verb.',
        board: {
          title: 'Palabras del futuro',
          lines: [
            'mañana · pasado mañana = the day after tomorrow',
            'la semana que viene · el año que viene = next week, year',
            'el próximo mes · la próxima semana',
            'dentro de dos días = in two days',
            'algún día = someday · pronto = soon',
          ],
        },
      },
      { phrase: { text: 'Mañana hablaré con mi jefe.', say: 'mah-NYAH-nah ah-blah-REH kohn mee HEH-feh', means: 'Tomorrow I will talk with my boss.' } },
      { speak: { text: 'Mañana hablaré con mi jefe.', say: 'mah-NYAH-nah ah-blah-REH kohn mee HEH-feh', means: 'Tomorrow I will talk with my boss.' } },
      { say: 'Mind the accent. Hablará, with it, is “she will speak.” Habla, without it, is “she speaks.” And in nosotros, no accent: hablaremos.' },
      {
        say: 'Some verbs change their stem and keep the same endings. The infinitive gets shorter, and sometimes a d takes the place of a vowel.',
        board: {
          title: 'Irregular stems',
          lines: [
            'tener → tendr-    poner → pondr-    salir → saldr-',
            'venir → vendr-    poder → podr-     saber → sabr-',
            'hacer → har-      decir → dir-      querer → querr-',
            'haber → habr-: hay becomes habrá (there will be)',
            'tendré, tendrás, tendrá, tendremos, tendrán',
          ],
        },
      },
      { say: 'Say a few in whole sentences. Mañana tendré un examen. Esta noche haré la tarea. Saldremos a las ocho. Vendrá mi hermana.' },
      { phrase: { text: 'Saldremos a las ocho.', say: 'sahl-DREH-mohs ah lahs OH-choh', means: 'We will leave at eight.' } },
      {
        check: {
          ask: 'Fill the gap: “Mi hermana ___ la semana que viene.” (venir)',
          replies: ['venirá', 'vendrá', 'venrá'],
          right: 1,
          why: 'Venir has an irregular stem, vendr-, plus -á for she: vendrá. Venirá is the regular pattern you may be tempted to use, and venrá is a made-up form.',
        },
      },
      {
        say: 'The future also makes predictions. Weather, news and horoscopes all use it. It is the voice of the forecast.',
        board: {
          title: 'Predicciones',
          lines: [
            'Mañana lloverá en el norte.',
            'Habrá mucho tráfico el viernes.',
            'Será un buen año.',
            'Si estudias, aprobarás. (If you study, you will pass.)',
          ],
        },
      },
      { phrase: { text: 'Habrá mucho tráfico.', say: 'ah-BRAH MOO-choh TRAH-fee-koh', means: 'There will be a lot of traffic.' } },
      { say: 'Promises use the future too. “Te llamaré mañana.” I will call you tomorrow. It sounds firmer than a casual plan.' },
      {
        say: 'You know voy a + infinitive from SPAN 103. In everyday talk it is the usual plan. The future adds weight.',
        board: {
          title: 'Voy a… or the future?',
          lines: [
            'Voy a estudiar esta noche. = everyday plan',
            'Estudiaré esta noche. = firm decision, more formal',
            'Te llamaré. = promise',
            'Lloverá. = forecast',
          ],
        },
      },
      { say: 'One last use: a guess about the present. “Serán las diez” means “It must be about ten.”' },
      { say: '“¿Dónde estará Ana?” means “Where could Ana be?” You are not asking about tomorrow. You are wondering about now.' },
      {
        check: {
          ask: 'Which sentence is a guess about right now, not about tomorrow?',
          replies: ['Ya serán las doce.', 'Mañana estaré en casa.', 'El mes que viene viajaré.'],
          right: 0,
          why: 'Ya serán las doce means “it must be twelve by now”: the future of probability, about the present. The other two look forward in time.',
        },
      },
      {
        check: {
          ask: 'You promise a friend you will call him tomorrow. Which sentence says it?',
          replies: ['Te llamé mañana.', 'Te llamaba mañana.', 'Te llamaré mañana.'],
          right: 2,
          why: 'A promise about tomorrow uses the future: te llamaré. Llamé is the preterite and llamaba is the imperfect, both past.',
        },
      },
      {
        lab: {
          title: 'The forecast and the horoscope',
          at: 1,
          intro: 'Come over to the newsstand. Don Anselmo has today’s paper open to the weather and the horoscopes. Both are written in the future.',
          steps: [
            { do: 'Open the weather page', see: 'Under a sketch of sun and cloud: “Mañana lloverá en el norte y hará calor en el sur. El viernes habrá viento.” (Tomorrow it will rain in the north and be hot in the south. Friday there will be wind.)' },
            {
              do: 'Check the south',
              ask: 'What will the weather be in the south tomorrow?',
              replies: ['Rainy', 'Windy', 'Hot'],
              right: 2,
              why: 'Hará calor is the future of hacer calor: it will be hot. The rain is in the north, and the wind comes on Friday.',
            },
            { do: 'Read the horoscope', see: '“Esta semana tendrás una buena noticia y viajarás con un amigo. Saldrás de casa temprano.” (This week you will get good news and travel with a friend. You will leave home early.)' },
            {
              do: 'Find the irregular stem',
              ask: 'Which of these verbs from the horoscope has an irregular future stem?',
              replies: ['viajarás', 'tendrás', 'conocerás'],
              right: 1,
              why: 'Tendrás comes from the stem tendr-, not tener. Viajarás is regular: viajar plus -ás. Conocerás would be regular too: conocer plus -ás.',
            },
            { do: 'Write your own forecast', see: 'Don Anselmo hands you a pencil. You write: “Mañana estudiaré, haré ejercicio y dormiré temprano.” He reads it aloud: “¡Bien! Un futuro tranquilo.”' },
          ],
          record: 'Write five predictions for next week: two about the weather or the news, and three about yourself.',
          after: 'Forecasts and horoscopes are the future tense at work. Read one in Spanish every few days and it will become second nature.',
        },
      },
      { translate: { ask: 'Write in Spanish: Tomorrow I will talk with my boss.', accept: ['Mañana hablaré con mi jefe.', 'hablaré con mi jefe mañana', 'mañana hablaré con mi jefa', 'hablaré con mi jefa mañana'], hint: 'hablar + the future ending for yo', lenient: false } },
      { translate: { ask: 'Write in Spanish: We will have an exam next week.', accept: ['Tendremos un examen la semana que viene.', 'la semana que viene tendremos un examen', 'tendremos un examen la próxima semana', 'la próxima semana tendremos un examen'], hint: 'tener has an irregular stem' } },
      { translate: { ask: 'Write in Spanish: It will rain tomorrow.', accept: ['Mañana lloverá.', 'lloverá mañana'], hint: 'llover is regular in the future' } },
      {
        listen: {
          text: 'El año que viene viajaremos a México.',
          ask: 'What are they going to do next year?',
          replies: ['Study Spanish', 'Come back from Mexico', 'Travel to Mexico'],
          right: 2,
          why: 'El año que viene is next year, and viajaremos is we will travel. A México is to Mexico.',
        },
      },
      { speak: { text: 'Mañana tendré un examen.', say: 'mah-NYAH-nah tehn-DREH oon ehk-SAH-mehn', means: 'Tomorrow I will have an exam.' } },
      { speak: { text: 'Te llamaré esta noche.', say: 'teh yah-mah-REH EHS-tah NOH-cheh', means: 'I will call you tonight.' } },
      { speak: { text: 'Algún día viajaré a España.', say: 'ahl-GOON DEE-ah byah-hah-REH ah ehs-PAH-nyah', means: 'Someday I will travel to Spain.' } },
      { phrase: { text: 'Será un buen año.', say: 'seh-RAH oon bwehn AH-nyoh', means: 'It will be a good year.' } },
      {
        explain: {
          ask: 'Explain how to form the future, and how it differs from ir a + infinitive.',
          look: ['infinitive', 'irregular', 'ir a'],
          model: 'Keep the whole infinitive and add -é, -ás, -á, -emos, -án. A few verbs have irregular stems, like tendr- and har-. Ir a is the everyday plan, and the future is firmer.',
        },
      },
      { pause: '¿Preguntas? Any questions about the endings, the irregular stems or the guess about now? Ask me — hold V to talk, or type it.' },
      { say: 'Say your plans for tomorrow aloud tonight, in the future. It takes thirty seconds, and the next day you can check whether you were right.' },
    ],
    recap: [
      'The future is the whole infinitive plus -é, -ás, -á, -emos, -án, for every kind of verb. Mind the accents.',
      'Irregular stems: tendr-, pondr-, saldr-, vendr-, podr-, sabr-, har-, dir-, querr-, habr-. The endings stay the same.',
      'Use it for plans, promises and predictions. Ir a + infinitive is the everyday plan.',
      'It can also guess about now: serán las diez, it must be about ten.',
    ],
    words: [
      { term: 'mañana', means: 'tomorrow', say: 'mah-NYAH-nah' },
      { term: 'pasado mañana', means: 'the day after tomorrow', say: 'pah-SAH-doh mah-NYAH-nah' },
      { term: 'la semana que viene', means: 'next week', say: 'lah seh-MAH-nah keh BYEH-neh' },
      { term: 'el año que viene', means: 'next year', say: 'ehl AH-nyoh keh BYEH-neh' },
      { term: 'dentro de', means: 'in (a period of time)', say: 'DEHN-troh deh' },
      { term: 'algún día', means: 'someday', say: 'ahl-GOON DEE-ah' },
      { term: 'pronto', means: 'soon', say: 'PROHN-toh' },
      { term: 'tendré', means: 'I will have', say: 'tehn-DREH' },
      { term: 'haré', means: 'I will do, make', say: 'ah-REH' },
      { term: 'saldremos', means: 'we will leave', say: 'sahl-DREH-mohs' },
      { term: 'vendrá', means: 'he / she will come', say: 'behn-DRAH' },
      { term: 'habrá', means: 'there will be', say: 'ah-BRAH' },
      { term: 'lloverá', means: 'it will rain', say: 'yoh-beh-RAH' },
      { term: 'el pronóstico', means: 'the forecast', say: 'ehl proh-NOHS-tee-koh' },
    ],
    homework: {
      deed: 'Write and say next week’s plans and predictions in Spanish',
      how: 'Open your calendar and write eight sentences in the future about next week: your plans, one promise to a person, and two predictions about the weather or the news. Use at least three irregular stems. Say them aloud, and check each against the list on your notes page.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'span202-3',
    title: 'Me gustaría…: the conditional and being polite',
    minutes: 14,
    goals: [
      'Form the conditional and say what you would do',
      'Make polite requests with podría, quisiera and me gustaría',
      'Give friendly advice with deberías and yo en tu lugar',
    ],
    steps: [
      {
        say: '¡Buenas tardes! The conditional is the “would” of Spanish. It is also the tense of good manners. Today you learn both.',
        board: {
          title: 'SPAN 202 · Lesson 3: Me gustaría…',
          lines: [
            'The conditional: infinitive + -ía',
            'The same irregular stems as the future',
            'Polite requests: podría, quisiera',
            'Advice: deberías, yo en tu lugar',
          ],
        },
      },
      {
        say: 'You already know the endings. They are the imperfect’s -er and -ir endings, put on the whole infinitive, for every verb.',
        board: {
          title: 'The conditional',
          lines: [
            'hablar → hablaría, hablarías, hablaría,',
            '        hablaríamos, hablarían',
            'comer → comería · vivir → viviría',
            'Every form has an accent on the í',
          ],
        },
      },
      {
        say: 'And the irregular stems are the very ones from the future, so there is nothing new to memorize.',
        board: {
          title: 'Future stem → conditional',
          lines: [
            'tendré → tendría · haré → haría · diré → diría',
            'podré → podría · pondré → pondría · saldré → saldría',
            'vendré → vendría · sabré → sabría · querré → querría',
            'habrá → habría (there would be)',
          ],
        },
      },
      { say: 'The first use is wishes. “Me gustaría viajar.” I would like to travel. “Me encantaría.” I would love to. Say them aloud.' },
      { phrase: { text: 'Me gustaría viajar a Chile.', say: 'meh goos-tah-REE-ah byah-HAHR ah CHEE-leh', means: 'I would like to travel to Chile.' } },
      { speak: { text: 'Me gustaría un café, por favor.', say: 'meh goos-tah-REE-ah oon kah-FEH, pohr fah-BOHR', means: 'I would like a coffee, please.' } },
      {
        check: {
          ask: 'What does “Me gustaría viajar a Chile” mean?',
          replies: ['I liked to travel to Chile.', 'I like to travel to Chile.', 'I would like to travel to Chile.'],
          right: 2,
          why: 'Gustaría is the conditional of gustar: would like. “Me gustó” is liked, and “me gusta” is like. It is the same verb in three tenses.',
        },
      },
      {
        say: 'The most useful job of the conditional is the polite request. Compare four ways to ask for a coffee, from blunt to gracious.',
        board: {
          title: 'The politeness ladder',
          lines: [
            'Quiero un café. = I want a coffee. (direct)',
            'Quisiera un café. = I would like a coffee.',
            'Me gustaría un café.',
            '¿Podría traerme un café, por favor?',
          ],
        },
      },
      { say: 'Quisiera is a set phrase. It comes from another form you will meet later. Use it for ordering, asking and booking, and it is always polite.' },
      { phrase: { text: 'Quisiera un café.', say: 'kee-SYEH-rah oon kah-FEH', means: 'I would like a coffee.' } },
      { say: 'To a stranger or an older person, use podría, usted: “¿Podría ayudarme?” To a friend, use podrías, tú.' },
      { say: 'The pronoun attaches to the end of the infinitive, in one word: ayudar plus me is ayudarme, and decir plus me is decirme.' },
      { phrase: { text: '¿Podría decirme la hora?', say: 'poh-DREE-ah deh-SEER-meh lah OH-rah', means: 'Could you tell me the time?' } },
      { speak: { text: '¿Podría ayudarme?', say: 'poh-DREE-ah ah-yoo-DAHR-meh', means: 'Could you help me?' } },
      {
        check: {
          ask: 'You are at a bank and want an older clerk to repeat what she said. Which is the most polite?',
          replies: ['Repite eso.', '¿Podría repetirlo, por favor?', '¿Puedes repetir?'],
          right: 1,
          why: 'Podría with por favor is respectful and uses usted. “Repite eso” is a command, and “puedes” is the friendly tú form.',
        },
      },
      {
        say: 'The conditional gives advice too. Deberías means “you should.” “Yo en tu lugar” means “if I were you.”',
        board: {
          title: 'Dar un consejo',
          lines: [
            'Deberías descansar. = You should rest.',
            'Yo en tu lugar, descansaría. = In your place, I would rest.',
            'Yo que tú, hablaría con él. = If I were you, I’d talk to him.',
            'Te recomendaría … = I would recommend …',
          ],
        },
      },
      { say: 'Do not mix the two. Hablaré is will speak, and hablaría is would speak. Only the ending changes: -é for the future, -ía for the conditional.' },
      { say: 'A trap from English. “Would” can be a past habit: “We would swim every summer.” That is the imperfect, nadábamos. It is not the conditional.' },
      { say: 'The “if I had… I would…” sentence needs another tense you have not met. For now you can say just the would half: “Viajaría a Chile.”' },
      {
        lab: {
          title: 'The politeness dial',
          at: 0,
          intro: 'Come over to the demonstration table. Here is a brass dial with five cards, blunt to gracious. We will turn it for each situation.',
          steps: [
            { do: 'Read the first card', see: 'It says “Quiero un café.” Clear, and fine for a friend. To a stranger it can sound like a demand.' },
            { do: 'Turn up one notch', see: 'Now “Quisiera un café,” then “Me gustaría un café.” The dial clicks higher each time. At the top: “¿Podría traerme un café, por favor?”' },
            {
              do: 'Stop a stranger',
              ask: 'You ask a stranger on the street for the time. Which card do you choose?',
              replies: ['Dime la hora.', '¿Podría decirme la hora, por favor?', 'Quiero la hora.'],
              right: 1,
              why: 'Podría with por favor is polite to a stranger. “Dime” is a command to a friend, and “quiero la hora” is a blunt demand.',
            },
            {
              do: 'Help a tired friend',
              ask: 'A friend looks worn out. Which card gives advice politely?',
              replies: ['Descansaste.', 'Deberías descansar.', 'Descansas.'],
              right: 1,
              why: 'Deberías is the conditional of deber, you should: gentle advice. Descansaste says you rested, and descansas says you rest.',
            },
            { do: 'Answer Rosalía', see: 'A bell rings and Rosalía calls out: “¿Qué harías tú con un día libre?” (What would you do with a free day?) You answer: “Yo viajaría.” She smiles: “¡Qué buena idea!”' },
          ],
          record: 'Write three polite requests you might really make this week in Spanish, and one piece of advice for a friend.',
          after: 'Manners in Spanish live in the verb. A small change like podría or quisiera makes people want to help you.',
        },
      },
      { translate: { ask: 'Write in Spanish: I would like a coffee, please.', accept: ['Me gustaría un café, por favor.', 'me gustaría un café por favor', 'quisiera un café, por favor', 'quisiera un café por favor', 'por favor, me gustaría un café', 'por favor, quisiera un café', 'me gustaría un café', 'quisiera un café'], hint: 'me gustaría or quisiera + un café' } },
      { translate: { ask: 'Write in Spanish: Could you help me?', accept: ['¿Podría ayudarme?', '¿podrías ayudarme?', '¿me podría ayudar?', '¿me podrías ayudar?'], hint: 'poder in the conditional + ayudar + me' } },
      { translate: { ask: 'Write in Spanish: You should rest.', accept: ['Deberías descansar.', 'deberías descansar un poco', 'debería descansar', 'debes descansar'], hint: 'deber in the conditional + descansar' } },
      {
        listen: {
          text: 'Disculpe, ¿podría decirme dónde está la estación?',
          ask: 'What does the person want?',
          replies: ['The time of the train', 'A ticket to the station', 'Directions to the station'],
          right: 2,
          why: 'Disculpe opens politely, and “dónde está la estación” asks where the station is. She wants directions.',
        },
      },
      { phrase: { text: 'Deberías descansar.', say: 'deh-beh-REE-ahs dehs-kahn-SAHR', means: 'You should rest.' } },
      { speak: { text: 'Yo en tu lugar descansaría.', say: 'yoh ehn too loo-GAHR dehs-kahn-sah-REE-ah', means: 'In your place, I would rest.' } },
      { speak: { text: 'Nos gustaría reservar una mesa.', say: 'nohs goos-tah-REE-ah rreh-sehr-BAHR OO-nah MEH-sah', means: 'We would like to reserve a table.' } },
      {
        explain: {
          ask: 'Explain how to form the conditional, and give one polite request with it.',
          look: ['infinitive', 'ía', 'polite'],
          model: 'Add -ía, -ías, -ía, -íamos, -ían to the whole infinitive, with the future’s irregular stems. A polite request: ¿Podría ayudarme, por favor?',
        },
      },
      { pause: '¿Preguntas? Any questions about the conditional, polite requests or advice? Ask me — hold V to talk, or type it.' },
      { say: 'Politeness opens doors in any language. Try one podría or quisiera this week with a real person, in Spanish if you can find one.' },
    ],
    recap: [
      'The conditional is the whole infinitive plus -ía, -ías, -ía, -íamos, -ían, with the future’s irregular stems: tendría, haría, podría.',
      'Wishes and polite requests: me gustaría, quisiera, ¿podría ayudarme? Use podrías with a friend.',
      'Advice: deberías descansar, yo en tu lugar descansaría.',
      '“Would” for a past habit is the imperfect (nadábamos), not the conditional.',
    ],
    words: [
      { term: 'me gustaría', means: 'I would like', say: 'meh goos-tah-REE-ah' },
      { term: 'me encantaría', means: 'I would love', say: 'meh ehn-kahn-tah-REE-ah' },
      { term: 'quisiera', means: 'I would like (polite set phrase)', say: 'kee-SYEH-rah' },
      { term: 'podría', means: 'I / he / she / you (formal) could', say: 'poh-DREE-ah' },
      { term: 'podrías', means: 'you (friendly) could', say: 'poh-DREE-ahs' },
      { term: 'deberías', means: 'you should', say: 'deh-beh-REE-ahs' },
      { term: 'tendría', means: 'I / he / she would have', say: 'tehn-DREE-ah' },
      { term: 'haría', means: 'I / he / she would do', say: 'ah-REE-ah' },
      { term: 'yo en tu lugar', means: 'if I were you, in your place', say: 'yoh ehn too loo-GAHR' },
      { term: 'ayudarme', means: 'to help me', say: 'ah-yoo-DAHR-meh' },
      { term: 'decirme', means: 'to tell me', say: 'deh-SEER-meh' },
      { term: 'por favor', means: 'please', say: 'pohr fah-BOHR' },
      { term: 'disculpe', means: 'excuse me (formal)', say: 'dees-KOOL-peh' },
      { term: 'el consejo', means: 'the advice', say: 'ehl kohn-SEH-hoh' },
    ],
    homework: {
      deed: 'Make three real polite requests, and give one piece of advice, in Spanish',
      how: 'Write three requests you could really make: ordering at a café, asking directions, asking for help. Use podría, quisiera or me gustaría. Add one piece of advice for a friend with deberías. Say each aloud, and if you can, say one to a Spanish speaker or a language-exchange partner.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'span202-4',
    title: 'Espero que…: the subjunctive for wishes and doubts',
    minutes: 14,
    goals: [
      'Form the present subjunctive of regular and common irregular verbs',
      'Choose the subjunctive after wishes, feelings and doubts',
      'Say what you hope, want and doubt with espero que, quiero que and no creo que',
    ],
    steps: [
      {
        say: '¡Buenas noches! Today is the big one: the subjunctive. It sounds scary. It is not. It is a small set of endings and a short list of triggers.',
        board: {
          title: 'SPAN 202 · Lesson 4: Espero que…',
          lines: [
            'The subjunctive: a mood for what is not a fact',
            'The forms: the “opposite” vowel',
            'The triggers: wishes, feelings, doubts',
            'No creo que, dudo que, ojalá',
          ],
        },
      },
      { say: 'Everything you have used so far, the indicative, states facts. The subjunctive is for what is wanted, hoped, felt or doubted. It is not a fact yet.' },
      {
        say: 'The trigger is a pattern: one person wants something about another person, joined by que. Two subjects, two verbs, and the second is subjunctive.',
        board: {
          title: 'Two subjects → subjunctive',
          lines: [
            'Quiero comer. = I want to eat. (one subject: infinitive)',
            'Quiero que tú comas. = I want you to eat.',
            'Espero llegar. = I hope to arrive.',
            'Espero que llegues. = I hope you arrive.',
          ],
        },
      },
      {
        say: 'Now the forms. Take the yo form of the present, drop the -o, and add the opposite vowel: e for -ar verbs, a for -er and -ir verbs.',
        board: {
          title: 'The present subjunctive',
          lines: [
            'hablar → hable, hables, hable, hablemos, hablen',
            'comer → coma, comas, coma, comamos, coman',
            'vivir → viva, vivas, viva, vivamos, vivan',
            'yo form → stem: tengo → teng-, hago → hag-',
            'tenga, haga, diga, salga, venga, ponga',
          ],
        },
      },
      { say: 'The yo form carries its irregularity into the subjunctive. Tengo becomes tenga, hago becomes haga, digo becomes diga, salgo becomes salga.' },
      { phrase: { text: 'Espero que tengas un buen día.', say: 'ehs-PEH-roh keh TEHN-gahs oon bwehn DEE-ah', means: 'I hope you have a good day.' } },
      { speak: { text: 'Espero que tengas un buen día.', say: 'ehs-PEH-roh keh TEHN-gahs oon bwehn DEE-ah', means: 'I hope you have a good day.' } },
      {
        check: {
          ask: 'Complete: “Quiero que tú ___ conmigo.” (venir)',
          replies: ['vienes', 'vengas', 'venir'],
          right: 1,
          why: 'Two subjects (yo wants, tú comes) means the subjunctive. Vengo gives the stem veng-, and -er/-ir verbs take -a: vengas.',
        },
      },
      {
        say: 'A few verbs do not follow the yo rule. You will meet these four every day, so learn them now.',
        board: {
          title: 'Four irregular verbs',
          lines: [
            'ser: sea, seas, sea, seamos, sean',
            'ir: vaya, vayas, vaya, vayamos, vayan',
            'estar: esté, estés, esté, estemos, estén',
            'saber: sepa, sepas, sepa, sepamos, sepan',
          ],
        },
      },
      { say: 'Spelling still guards the sound: buscar gives busque, llegar gives llegue, empezar gives empiece.' },
      { say: 'Stems still change: quiero gives quiera, pienso piense, puedo pueda. In nosotros, -ar and -er verbs keep the vowel: queramos, podamos.' },
      {
        say: 'Now the triggers. Wishes, feelings and doubts all send you to the subjunctive. Learn the groups, not a long list.',
        board: {
          title: 'Triggers + que',
          lines: [
            'Wishes: quiero que · espero que · prefiero que · ojalá (que)',
            'Feelings: me alegro de que · me gusta que · lamento que',
            'Doubt: dudo que · no creo que · no pienso que',
            'Doubt: es posible que',
            'Advice: es importante que · te recomiendo que',
          ],
        },
      },
      { phrase: { text: 'Me alegro de que estés aquí.', say: 'meh ah-LEH-groh deh keh ehs-TEHS ah-KEE', means: 'I am glad you are here.' } },
      { say: 'Certainty uses the ordinary indicative. “Creo que viene.” I think she is coming. “No dudo que viene.” I do not doubt it.' },
      {
        say: 'This is the pair to remember, and it ties back to lesson 1. Belief takes the indicative. Doubt and denial take the subjunctive.',
        board: {
          title: 'Creo que / No creo que',
          lines: [
            'Creo que llueve. → belief: indicative',
            'No creo que llueva. → doubt: subjunctive',
            'Es verdad que viene. → indicative',
            'Dudo que venga. → subjunctive',
          ],
        },
      },
      {
        check: {
          ask: 'Complete: “No creo que ___ mañana.” (llover)',
          replies: ['lloverá', 'llueve', 'llueva'],
          right: 2,
          why: 'No creo que is doubt, so the subjunctive: llueva. Llueve is the ordinary present and lloverá is the future. Neither follows no creo que.',
        },
      },
      {
        check: {
          ask: 'Which sentence needs the subjunctive after que?',
          replies: ['Creo que Ana es simpática.', 'Sé que Ana viene.', 'Quiero que Ana venga.'],
          right: 2,
          why: 'Quiero que is a wish about someone else: venga. Creo que and sé que state what you believe or know, so they take the ordinary present.',
        },
      },
      { say: 'And a wonderful word for wishes: ojalá. “Ojalá que sea fácil.” I hope it is easy. Say it with feeling.' },
      {
        lab: {
          title: 'Rosalía hopes and doubts',
          at: 2,
          intro: 'Come over to the tertulia table. Rosalía is full of hopes and doubts today, and every one of them takes the subjunctive.',
          steps: [
            { do: 'Hear her hope', see: 'Rosalía raises her cup: “Espero que todos vengamos mañana.” (I hope we all come tomorrow.) Notice espero que, then vengamos. Venir gives veng-, so the nosotros form is vengamos.' },
            {
              do: 'Ask why',
              ask: 'Why vengamos and not venimos?',
              replies: ['Because it is about the past.', 'After espero que the verb is subjunctive.', 'Because venimos is not a word.'],
              right: 1,
              why: 'Espero que expresses a hope, not a fact, so the verb after it is subjunctive. Venimos is a real word: we come.',
            },
            { do: 'Hear the gossip', see: 'Don Anselmo says: “Dicen que cierran el cine.” (They say the movie theater is closing.) Rosalía shakes her head: “Dudo que lo cierren.” (I doubt they will close it.)' },
            {
              do: 'Doubt it yourself',
              ask: 'Rosalía says “Creo que tienen razón.” How do you say you do NOT think so?',
              replies: ['No creo que tienen razón.', 'No creo que tengan razón.', 'No creo que tuvieron razón.'],
              right: 1,
              why: 'No creo que is doubt, so the verb is subjunctive: tengan, from tengo. Tienen is the ordinary present.',
            },
            { do: 'Make a wish', see: 'You raise your cup: “Ojalá que haga buen tiempo mañana.” The table laughs and joins you. “¡Ojalá!” Haga is the subjunctive of hacer.' },
          ],
          record: 'Write four sentences: a wish with espero que, a doubt with dudo que, a feeling with me alegro de que and a request with quiero que.',
          after: 'Hopes, doubts and feelings. Now you can say the things that make a conversation worth having.',
        },
      },
      { translate: { ask: 'Write in Spanish: I hope you have a good day.', accept: ['Espero que tengas un buen día.', 'espero que tengas un buen dia', 'espero que tenga un buen día', 'yo espero que tengas un buen día'], hint: 'espero que + tener, tú, subjunctive' } },
      { translate: { ask: 'Write in Spanish: I want you to come.', accept: ['Quiero que vengas.', 'yo quiero que vengas', 'quiero que venga', 'quiero que usted venga'], hint: 'venir gives veng-' } },
      { translate: { ask: 'Write in Spanish: I don’t think it will rain.', accept: ['No creo que llueva.', 'no pienso que llueva', 'no creo que vaya a llover', 'yo no creo que llueva'], hint: 'no creo que + subjunctive of llover' } },
      {
        listen: {
          text: 'Espero que vengas a mi fiesta.',
          ask: 'What does the speaker hope?',
          replies: ['That you skip the party', 'That you come to the party', 'That the party is over'],
          right: 1,
          why: 'Espero que means I hope that. Vengas is the subjunctive of venir, and mi fiesta is my party: I hope you come to my party.',
        },
      },
      { phrase: { text: 'Dudo que sea verdad.', say: 'DOO-doh keh SEH-ah behr-DAHD', means: 'I doubt it is true.' } },
      { phrase: { text: 'Es importante que estudies.', say: 'ehs eem-pohr-TAHN-teh keh ehs-TOO-dyehs', means: 'It is important that you study.' } },
      { speak: { text: 'Quiero que vengas conmigo.', say: 'KYEH-roh keh BEHN-gahs kohn-MEE-goh', means: 'I want you to come with me.' } },
      { speak: { text: 'No creo que llueva.', say: 'noh KREH-oh keh YWEH-bah', means: 'I don’t think it will rain.' } },
      { speak: { text: 'Ojalá que sea fácil.', say: 'oh-hah-LAH keh SEH-ah FAH-seel', means: 'I hope it is easy.' } },
      {
        explain: {
          ask: 'Explain when Spanish uses the subjunctive, and when the infinitive is enough.',
          look: ['que', 'two subjects', 'wish'],
          model: 'With a wish, feeling or doubt about another person, joined by que, the second verb is subjunctive: quiero que vengas. If the subject is the same, use the infinitive: quiero venir.',
        },
      },
      { pause: '¿Preguntas? Any questions about the forms, the triggers or no creo que? Ask me — hold V to talk, or type it.' },
      { say: 'You have the core of it. You will meet more triggers and more tenses of the subjunctive, but this is the part you will use every day.' },
    ],
    recap: [
      'Use the subjunctive after que when one person wants, hopes, feels or doubts something about another. One subject uses the infinitive.',
      'The form: yo stem, then the opposite vowel. -ar takes e: hable. -er and -ir take a: coma, viva. Tengo gives tenga.',
      'Four irregulars: sea, vaya, esté, sepa. Spelling and stem changes still apply: busque, quiera.',
      'Belief takes the indicative (creo que llueve). Doubt takes the subjunctive (no creo que llueva, dudo que, es posible que).',
    ],
    words: [
      { term: 'espero que', means: 'I hope that', say: 'ehs-PEH-roh keh' },
      { term: 'quiero que', means: 'I want (you) to', say: 'KYEH-roh keh' },
      { term: 'dudo que', means: 'I doubt that', say: 'DOO-doh keh' },
      { term: 'no creo que', means: 'I don’t think that', say: 'noh KREH-oh keh' },
      { term: 'me alegro de que', means: 'I am glad that', say: 'meh ah-LEH-groh deh keh' },
      { term: 'ojalá', means: 'I hope, if only', say: 'oh-hah-LAH' },
      { term: 'es importante que', means: 'it is important that', say: 'ehs eem-pohr-TAHN-teh keh' },
      { term: 'es posible que', means: 'it is possible that', say: 'ehs poh-SEE-bleh keh' },
      { term: 'tenga', means: 'that he / she have', say: 'TEHN-gah' },
      { term: 'haga', means: 'that he / she do, make', say: 'AH-gah' },
      { term: 'sea', means: 'that he / she be (ser)', say: 'SEH-ah' },
      { term: 'vaya', means: 'that he / she go', say: 'BAH-yah' },
      { term: 'esté', means: 'that he / she be (estar)', say: 'ehs-TEH' },
      { term: 'el subjuntivo', means: 'the subjunctive', say: 'ehl soob-hoon-TEE-boh' },
    ],
    homework: {
      deed: 'Write ten wishes, hopes and doubts in Spanish with the subjunctive',
      how: 'Write ten sentences: three with espero que, two with quiero que, two with dudo que or no creo que, two with me alegro de que or es importante que, and one with ojalá. Circle each subjunctive verb and check its form against the rules. Say two of them aloud to a real person.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'span202-5',
    title: 'Defending a view: reasons, contrasts and a polite no',
    minutes: 13,
    goals: [
      'Back up an opinion with two reasons, using porque, además and por eso',
      'Contrast two ideas with pero, sin embargo and en cambio',
      'Disagree in a way that keeps the conversation friendly',
    ],
    steps: [
      {
        say: '¡Buenas tardes! Unit one gave you creo que. Today you practice on harder ground: defending a view in front of people who disagree.',
        board: {
          title: 'SPAN 202 · Lesson 5: Defending a view',
          lines: [
            'An opinion plus two reasons',
            'Linking words: además, por eso',
            'Contrasting: pero, sin embargo, en cambio',
            'A polite no that keeps people talking',
          ],
        },
      },
      { say: 'An opinion alone ends a conversation. An opinion with a reason gives the other person something to answer. Reasons are what make a tertulia.' },
      {
        say: 'Here is the shape. A view, a reason, a second reason, and a result. Four short sentences are enough.',
        board: {
          title: 'Una opinión con razones',
          lines: [
            'Creo que … porque … = I think … because …',
            'Además, … = Besides, …',
            'Por eso … = That is why …',
            'Por un lado …, por otro lado … = On one hand …, on the other …',
          ],
        },
      },
      { phrase: { text: 'Creo que la bici es mejor porque es barata.', say: 'KREH-oh keh lah BEE-see ehs meh-HOHR POHR-keh ehs bah-RAH-tah', means: 'I think the bike is better because it is cheap.' } },
      { speak: { text: 'Además, es buena para la salud.', say: 'ah-deh-MAHS, ehs BWEH-nah PAH-rah lah sah-LOOD', means: 'Besides, it is good for your health.' } },
      { say: 'Now put them together: “Creo que la bici es mejor porque es barata. Además, es sana. Por eso voy al trabajo en bici.” That is a real answer.' },
      {
        say: 'To contrast, you need three more words. They look alike but sit in different places.',
        board: {
          title: 'Contrastar',
          lines: [
            'pero = but: Me gusta el cine, pero prefiero el teatro.',
            'sin embargo = however: Es caro; sin embargo, vale la pena.',
            'en cambio = whereas: Yo vivo aquí; en cambio, ella vive lejos.',
            'Por otro lado, … = On the other hand, …',
          ],
        },
      },
      { phrase: { text: 'Es caro; sin embargo, vale la pena.', say: 'ehs KAH-roh; seen ehm-BAHR-goh, BAH-leh lah PEH-nah', means: 'It is expensive; however, it is worth it.' } },
      { say: 'Sin embargo and en cambio usually start a new clause after a semicolon or a period, with a comma after them. Pero sits right in the middle.' },
      {
        check: {
          ask: 'Complete: “Me gusta vivir en la ciudad; ___, mi hermana prefiere el campo.”',
          replies: ['porque', 'en cambio', 'por eso'],
          right: 1,
          why: 'The two people differ, so you need a contrast: en cambio, whereas. Porque gives a reason and por eso a result, and neither fits.',
        },
      },
      {
        say: 'One mistake that nearly everyone makes at this stage is porque against por qué. They are not the same word.',
        board: {
          title: 'Por qué o porque',
          lines: [
            '¿Por qué? = Why? (two words, accent on qué)',
            'Porque = because (one word, no accent)',
            '¿Por qué te gusta? — Porque es divertido.',
            'El porqué (one word, accent) = the reason',
          ],
        },
      },
      {
        check: {
          ask: 'Choose the right one: “¿___ crees que es una buena idea?”',
          replies: ['Porque', 'Por que', 'Por qué'],
          right: 2,
          why: 'A question asking for a reason needs por qué, two words with an accent. Porque is for the answer, and “por que” alone is a different construction.',
        },
      },
      { say: 'Check your own view with three silent questions. Did I say que? Did I give a real reason? Did I open gently when I disagreed?' },
      { say: 'People also pile up reasons with no order. Keep to two. The first is your best, and the second answers the objection you expect.' },
      {
        say: 'Now the polite no. Three moves: show you heard, soften, and then give your view and a reason.',
        board: {
          title: 'Un no con respeto',
          lines: [
            '1. Entiendo tu punto, pero …',
            '2. No estoy del todo de acuerdo.',
            '3. Yo lo veo así porque …',
            'Never: “Eso es una tontería.” (That’s nonsense.)',
          ],
        },
      },
      { say: 'Say the soft opener slowly. The tone is half of the politeness, so smile when you say it, even to the mirror.' },
      { speak: { text: 'Entiendo tu punto, pero lo veo diferente.', say: 'ehn-TYEN-doh too POON-toh, PEH-roh loh BEH-oh dee-feh-REHN-teh', means: 'I understand your point, but I see it differently.' } },
      { phrase: { text: 'No estoy del todo de acuerdo.', say: 'noh ehs-TOY dehl TOH-doh deh ah-KWEHR-doh', means: 'I do not completely agree.' } },
      {
        lab: {
          title: 'The bike lane debate',
          at: 2,
          intro: 'Come to the tertulia table. Rosalía and the regulars are in the middle of an argument about bike lanes. Join in with reasons.',
          steps: [
            { do: 'Listen to Rosalía', see: 'Rosalía: “Creo que la ciudad necesita más carriles bici porque hay demasiado tráfico. Además, el aire está sucio.” (… more bike lanes because there is too much traffic. Besides, the air is dirty.)' },
            {
              do: 'Find her reasons',
              ask: 'How many reasons does Rosalía give, and what links them?',
              replies: ['One reason, with porque', 'Two reasons, linked by además', 'Two reasons, linked by sin embargo'],
              right: 1,
              why: 'Porque gives the first reason (too much traffic) and además adds the second (dirty air). Sin embargo would contrast, not add.',
            },
            { do: 'Hear the regular', see: 'A man at the end of the table shakes his head: “Pero es muy caro construirlos.” (But it is very expensive to build them.) Everyone looks at you.' },
            {
              do: 'Answer him',
              ask: 'You agree with Rosalía. Which reply is polite and gives a reason?',
              replies: ['Eso es una tontería.', 'Entiendo, pero a largo plazo es más barato porque hay menos tráfico.', 'Tienes razón, no hay que hacerlos.'],
              right: 1,
              why: 'It acknowledges him with entiendo, pero and then gives your own reason with porque. The first reply is rude, and the third agrees with the man you are arguing against.',
            },
            { do: 'Close with a contrast', see: 'You add: “Por un lado, cuesta dinero; por otro lado, ahorramos en salud.” Rosalía lifts her cup: “¡Eso es argumentar!”' },
          ],
          record: 'Write two sentences defending an opinion you really hold, with a reason each, and one polite sentence disagreeing with someone.',
          after: 'Reasons and a polite opening are the engine of conversation. Use them and people will keep talking to you.',
        },
      },
      { translate: { ask: 'Write in Spanish: I think walking is better because it is free.', accept: ['Creo que caminar es mejor porque es gratis.', 'Creo que andar es mejor porque es gratis.', 'Creo que ir a pie es mejor porque es gratis.', 'Creo que caminar es mejor porque es gratuito.'], hint: 'creo que + infinitive + es mejor + porque' } },
      { translate: { ask: 'Write in Spanish: I understand, but I don’t see it that way.', accept: ['Entiendo, pero no lo veo así.', 'Entiendo, pero yo no lo veo así.', 'Entiendo, pero no lo veo de esa manera.', 'Entiendo, pero no lo veo de esa forma.'], hint: 'entiendo, pero + no lo veo + así' } },
      {
        listen: {
          text: 'Por un lado me gusta mi trabajo; por otro lado, gano poco.',
          ask: 'What is the speaker’s complaint?',
          replies: ['The job is far away.', 'The boss is rude.', 'The pay is low.'],
          right: 2,
          why: 'Por un lado … por otro lado gives both sides: she likes the job, but gano poco means she earns little. Nothing is said about distance or her boss.',
        },
      },
      { speak: { text: 'Creo que es una buena idea, porque ahorramos tiempo.', say: 'KREH-oh keh ehs OO-nah BWEH-nah ee-DEH-ah, POHR-keh ah-oh-RRAH-mohs TYEHM-poh', means: 'I think it is a good idea, because we save time.' } },
      { phrase: { text: 'Por eso no estoy de acuerdo.', say: 'pohr EH-soh noh ehs-TOY deh ah-KWEHR-doh', means: 'That is why I do not agree.' } },
      {
        note: {
          prompt: 'Write your view on one real topic in your own words: your opinion, two reasons, and one contrast.',
          example: 'Creo que los libros son mejores que las películas porque … Además, … Sin embargo, …',
        },
      },
      { pause: '¿Preguntas? Any questions about linking words, por qué against porque, or how to disagree politely? Ask me — hold V to talk, or type it.' },
      { say: 'Reasons can be small: it is cheap, it is quick, it is fun. You do not need a speech, only a because.' },
      { say: 'Tonight, give one opinion aloud in Spanish with two reasons, to your mirror, your dog or a friend. Reasons are a habit, and habits are built out loud.' },
    ],
    recap: [
      'Back a view with reasons: creo que … porque …, además, …, por eso … Two reasons beat one.',
      'Contrast with pero, sin embargo and en cambio; por un lado … por otro lado … gives both sides.',
      '¿Por qué? (two words, accent) asks; porque (one word) answers.',
      'A polite no has three moves: entiendo tu punto, pero …; no estoy del todo de acuerdo; yo lo veo así porque …',
    ],
    words: [
      { term: 'además', means: 'besides, also', say: 'ah-deh-MAHS' },
      { term: 'por eso', means: 'that is why, so', say: 'pohr EH-soh' },
      { term: 'sin embargo', means: 'however', say: 'seen ehm-BAHR-goh' },
      { term: 'en cambio', means: 'whereas, on the other hand', say: 'ehn KAHM-byoh' },
      { term: 'por un lado', means: 'on one hand', say: 'pohr oon LAH-doh' },
      { term: 'por otro lado', means: 'on the other hand', say: 'pohr OH-troh LAH-doh' },
      { term: 'del todo', means: 'completely, at all', say: 'dehl TOH-doh' },
      { term: 'vale la pena', means: 'it is worth it', say: 'BAH-leh lah PEH-nah' },
      { term: 'a largo plazo', means: 'in the long run', say: 'ah LAHR-goh PLAH-soh' },
      { term: 'ahorrar', means: 'to save (money, time)', say: 'ah-oh-RRAHR' },
      { term: 'gratis', means: 'free (no cost)', say: 'GRAH-tees' },
      { term: 'demasiado', means: 'too much, too', say: 'deh-mah-SYAH-doh' },
    ],
    homework: {
      deed: 'Defend one real opinion in Spanish with two reasons and a contrast',
      how: '1. Pick a topic you really have a view on: a movie, a food, a rule at school or work. 2. Write four sentences in Spanish: your view with creo que, two reasons joined by porque and además, and one contrast with sin embargo or en cambio. 3. Add one polite sentence disagreeing with an imagined friend, starting entiendo, pero. 4. Say all five aloud twice and record yourself once on your phone. 5. Keep the page and the recording to show.',
      link: 'https://www.spanishdict.com',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'span202-6',
    title: 'Plans and promises: the future on a real week',
    minutes: 13,
    goals: [
      'Use the regular and irregular future to lay out a real week',
      'Say what will happen if something happens, with si + present',
      'Make a promise with a person, a thing and a time',
    ],
    steps: [
      {
        say: '¡Buenas tardes! You know how to build the future. Today we work it hard, on a real calendar, until the irregular stems come without thinking.',
        board: {
          title: 'SPAN 202 · Lesson 6: Plans and promises',
          lines: [
            'A real week in the future tense',
            'Irregular stems: stem first, ending second',
            'Si + present, future',
            'A promise: who, what, when',
          ],
        },
      },
      {
        say: 'Here is a week. Notice how many of the verbs are irregular. People use these constantly, so they stick fast.',
        board: {
          title: 'Mi semana',
          lines: [
            'El lunes tendré una reunión.',
            'El martes saldré temprano.',
            'El miércoles haré la compra.',
            'El jueves vendré a clase. · El viernes podré descansar.',
          ],
        },
      },
      { phrase: { text: 'El lunes tendré una reunión importante.', say: 'ehl LOO-nehs tehn-DREH OO-nah rreh-oo-NYOHN eem-pohr-TAHN-teh', means: 'On Monday I will have an important meeting.' } },
      {
        say: 'The trick is to say the stem first, then add the ending. Do not start with the infinitive and hope. Stem, then ending, every time.',
        board: {
          title: 'Primero la raíz',
          lines: [
            'salir → saldr- → saldré, saldrás, saldrá',
            'venir → vendr- → vendré · hacer → har- → haré',
            'poder → podr- → podré · decir → dir- → diré',
            'tener → tendr- · poner → pondr- · saber → sabr-',
          ],
        },
      },
      {
        check: {
          ask: 'Which is the correct future of salir for yo?',
          replies: ['saliré', 'saldré', 'saldría'],
          right: 1,
          why: 'Salir has the irregular stem saldr-, so yo gives saldré. Saliré is the regular pattern people wrongly expect, and saldría is the conditional.',
        },
      },
      { say: 'Next, “if.” When something is likely, Spanish puts a plain present after si, and the future in the other half. Si llueve, me quedaré en casa.' },
      {
        say: 'Careful with the little word. Si without an accent is “if.” Sí with an accent is “yes.” They are two different words.',
        board: {
          title: 'Si + presente, futuro',
          lines: [
            'Si estudio, aprobaré el examen.',
            'Si llueve, me quedaré en casa.',
            'Si tienes tiempo, ¿vendrás conmigo?',
            'si = if · sí = yes',
          ],
        },
      },
      { phrase: { text: 'Si llueve, me quedaré en casa.', say: 'see YWEH-beh, meh keh-dah-REH ehn KAH-sah', means: 'If it rains, I will stay home.' } },
      { speak: { text: 'Si estudio, aprobaré el examen.', say: 'see ehs-TOO-dyoh, ah-proh-bah-REH ehl ehk-SAH-mehn', means: 'If I study, I will pass the exam.' } },
      { say: 'English speakers sometimes say “si lloverá.” Spanish does not put the future right after si here. Present after si, future after the comma.' },
      { say: 'You can drop the promise’s heavy words too. “Mañana te llamo” is the present used for a sure plan, and you will hear it often.' },
      {
        check: {
          ask: 'Complete: “Si ___ tiempo, iré al gimnasio.” (tener)',
          replies: ['tendré', 'tengo', 'tendría'],
          right: 1,
          why: 'After si, a likely future takes the ordinary present: tengo. Tendré would put the future in the wrong half, and tendría is the conditional.',
        },
      },
      {
        say: 'Now a promise. A good promise has three parts: what you will do, for whom, and by when. “Te enviaré el informe el viernes.”',
        board: {
          title: 'Una promesa clara',
          lines: [
            'Lo haré. = I will do it.',
            'Te lo prometo. = I promise you.',
            'Te enviaré el informe el viernes.',
            'Te llamaré antes de las cinco.',
          ],
        },
      },
      { phrase: { text: 'Te enviaré el informe el viernes.', say: 'teh ehn-byah-REH ehl een-FOHR-meh ehl BYEHR-nehs', means: 'I will send you the report on Friday.' } },
      { say: 'A promise without a time is only a wish. “Lo haré” sounds nice, and then nothing happens. Add the day: “Lo haré el viernes.”' },
      { say: 'To check your own future verbs, ask three questions for each one: Is the stem right? Is the ending right for the person? Did I add the accent?' },
      {
        lab: {
          title: 'Fix the planner',
          at: 1,
          intro: 'Come over to the newsstand. A customer left a planner here with the week written in Spanish, and Don Anselmo says it has mistakes.',
          steps: [
            { do: 'Read Monday', see: 'The planner says: “El lunes tenerré una cita con el médico.” Don Anselmo taps it with his pencil. “Algo no suena bien.” (Something doesn’t sound right.)' },
            {
              do: 'Fix the verb',
              ask: 'What is the correct form of “I will have”?',
              replies: ['tendré', 'teneré', 'tendría'],
              right: 0,
              why: 'Tener has the irregular stem tendr-, so yo gives tendré. Teneré is the regular pattern people expect, and tendría means would have.',
            },
            { do: 'Read Tuesday', see: 'The planner says: “Si lloverá el martes, no saldremos.” The pencil taps again.' },
            {
              do: 'Fix the sentence',
              ask: 'What is wrong with “Si lloverá el martes, no saldremos”?',
              replies: ['It needs the future after si', 'After si it needs the present: llueve', 'It needs the conditional: llovería'],
              right: 1,
              why: 'In a likely future, si takes the present: si llueve. The future goes in the other half of the sentence, no saldremos.',
            },
            { do: 'Write a promise', see: 'Don Anselmo hands you the pencil. You write: “El viernes te llamaré antes de las cinco.” He smiles: “Una promesa clara.”' },
          ],
          record: 'Write your own week in the future tense: five days, five plans, at least three irregular stems and one si sentence.',
          after: 'A real planner is a good grammar teacher. Write yours in Spanish for a week and the stems will be yours.',
        },
      },
      { translate: { ask: 'Write in Spanish: On Friday we will leave early.', accept: ['El viernes saldremos temprano.', 'Saldremos temprano el viernes.', 'el viernes saldremos temprano'], hint: 'salir has the stem saldr-' } },
      { translate: { ask: 'Write in Spanish: If it rains, I will stay home.', accept: ['Si llueve, me quedaré en casa.', 'Si llueve, me quedaré en la casa.', 'Si llueve, me quedaré aquí.'], hint: 'si + present, then quedarse in the future' } },
      { translate: { ask: 'Write in Spanish: I will send you the report tomorrow.', accept: ['Mañana te enviaré el informe.', 'Te enviaré el informe mañana.', 'Mañana te mandaré el informe.', 'Te mandaré el informe mañana.'], hint: 'te + enviar in the future' } },
      {
        listen: {
          text: 'El sábado haremos una fiesta y vendrá toda la familia.',
          ask: 'What will happen on Saturday?',
          replies: ['An exam', 'A trip with friends', 'A party with the whole family'],
          right: 2,
          why: 'Haremos una fiesta is we will have a party, and vendrá toda la familia is the whole family will come. Both verbs are in the future.',
        },
      },
      { speak: { text: 'El jueves saldré temprano.', say: 'ehl HWEH-behs sahl-DREH tehm-PRAH-noh', means: 'On Thursday I will leave early.' } },
      { speak: { text: 'Mañana te llamaré antes de las cinco.', say: 'mah-NYAH-nah teh yah-mah-REH AHN-tehs deh lahs SEEN-koh', means: 'Tomorrow I will call you before five.' } },
      { phrase: { text: 'Te lo prometo: lo haré el viernes.', say: 'teh loh proh-MEH-toh: loh ah-REH ehl BYEHR-nehs', means: 'I promise you: I will do it on Friday.' } },
      { phrase: { text: 'Si tienes tiempo, ¿vendrás conmigo?', say: 'see TYEH-nehs TYEHM-poh, behn-DRAHS kohn-MEE-goh', means: 'If you have time, will you come with me?' } },
      {
        explain: {
          ask: 'Explain what comes after si when you talk about a likely future, and give one example.',
          look: ['present', 'future', 'si'],
          model: 'After si, use the present tense; the future goes in the other half. For example: Si llueve, me quedaré en casa. Never “si lloverá.”',
        },
      },
      { pause: '¿Preguntas? Any questions about the irregular stems, si sentences or promises? Ask me — hold V to talk, or type it.' },
      { say: 'Put a time word in every sentence: mañana, el lunes, la semana que viene, dentro de dos días. It makes the future easy to hear and to check.' },
      { say: 'Tonight, write tomorrow’s plans in the future tense, and tomorrow night check which ones you really did. That is the fastest way to own a tense.' },
    ],
    recap: [
      'Say the stem first, then the ending: saldr- → saldré, vendr- → vendré, har- → haré.',
      'Si + present, future: si llueve, me quedaré en casa. Never the future right after si.',
      'A promise needs a person, a thing and a time: te enviaré el informe el viernes.',
      'Check your own work stem by stem: right stem, right ending, accent on the last vowel.',
    ],
    words: [
      { term: 'la reunión', means: 'the meeting', say: 'lah rreh-oo-NYOHN' },
      { term: 'la cita', means: 'the appointment', say: 'lah SEE-tah' },
      { term: 'el informe', means: 'the report', say: 'ehl een-FOHR-meh' },
      { term: 'la compra', means: 'the shopping, the purchase', say: 'lah KOHM-prah' },
      { term: 'prometer', means: 'to promise', say: 'proh-meh-TEHR' },
      { term: 'enviar', means: 'to send', say: 'ehn-BYAHR' },
      { term: 'quedarse', means: 'to stay', say: 'keh-DAHR-seh' },
      { term: 'aprobar', means: 'to pass (an exam)', say: 'ah-proh-BAHR' },
      { term: 'temprano', means: 'early', say: 'tehm-PRAH-noh' },
      { term: 'antes de', means: 'before', say: 'AHN-tehs deh' },
      { term: 'el lunes', means: 'on Monday', say: 'ehl LOO-nehs' },
      { term: 'el viernes', means: 'on Friday', say: 'ehl BYEHR-nehs' },
    ],
    homework: {
      deed: 'Write next week in the future tense and make one dated promise',
      how: '1. Open next week in your calendar. 2. Write one sentence in Spanish for each of five days, in the future tense, using at least three irregular stems: tendré, saldré, haré, vendré, podré. 3. Add two si sentences: si + present, then the future. 4. Write one promise to a real person with the thing and the time, and, if you can, send it to them. 5. At the end of the week, mark which plans came true.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'span202-7',
    title: 'Asking nicely: requests, invitations and soft advice',
    minutes: 13,
    goals: [
      'Pick the right polite request for a friend, a stranger or a boss',
      'Invite someone, and decline an invitation without hurting feelings',
      'Give advice that sounds like help, not an order',
    ],
    steps: [
      {
        say: '¡Buenas noches! You know podría and quisiera. Today you choose between them for real people, and learn to say no kindly.',
        board: {
          title: 'SPAN 202 · Lesson 7: Asking nicely',
          lines: [
            'Requests: ¿podría…? ¿te importaría…?',
            'Invitations: ¿te gustaría…?',
            'Declining: me encantaría, pero…',
            'Soft advice: yo diría, sería mejor, te recomendaría',
          ],
        },
      },
      {
        say: 'First, match the request to the person. Spanish has more than one polite voice, and the choice tells people how you see them.',
        board: {
          title: 'Elige a quién hablas',
          lines: [
            'Friend (tú): ¿Podrías ayudarme?',
            'Stranger, boss, older person (usted): ¿Podría ayudarme?',
            'More than one person: ¿Podrían esperar un momento?',
            'Always add: por favor, gracias, disculpe',
          ],
        },
      },
      { say: 'A very common polite request is ¿te importaría…? or ¿le importaría…? It means “Would you mind…?” followed by an infinitive.' },
      { phrase: { text: '¿Te importaría cerrar la ventana?', say: 'teh eem-pohr-tah-REE-ah seh-RRAHR lah behn-TAH-nah', means: 'Would you mind closing the window?' } },
      { say: 'Here is the trap. If you do not mind, you answer no. “¿Le importaría esperar?” — “No, claro que no.” A yes would mean that it bothers you.' },
      {
        check: {
          ask: 'Someone asks “¿Le importaría esperar un momento?” and you are happy to wait. Which reply fits?',
          replies: ['Sí, claro que no.', 'No, claro que no.', 'Sí, me importa mucho.'],
          right: 1,
          why: 'Importar is “to matter,” so no means it does not bother you: no, claro que no. A plain sí would say it bothers you.',
        },
      },
      {
        say: 'Now invitations. “¿Te gustaría venir al cine?” is an invitation. And you need a way to refuse that keeps the friendship.',
        board: {
          title: 'Decir que no con cariño',
          lines: [
            'Gracias por invitarme.',
            'Me encantaría, pero no podré ir.',
            'Tengo que trabajar. / Ya tengo un plan.',
            '¿Qué tal otro día? · ¿Podemos quedar el sábado?',
          ],
        },
      },
      { phrase: { text: 'Me encantaría, pero no podré ir.', say: 'meh ehn-kahn-tah-REE-ah, PEH-roh noh poh-DREH eer', means: 'I would love to, but I will not be able to go.' } },
      { speak: { text: 'Gracias por invitarme.', say: 'GRAH-syahs pohr een-bee-TAHR-meh', means: 'Thank you for inviting me.' } },
      { say: 'Tone matters as much as the verb. Ask with a rising voice and a small smile, and the same words sound warmer.' },
      { say: 'A bare “no puedo” can feel cold. Good refusals have thanks, a reason, and an offer for another day. Three parts, thirty seconds, no hurt feelings.' },
      { say: 'Next, advice. Spanish speakers soften advice with the conditional. “Tienes que” sounds like an order. “Te recomendaría” sounds like help.' },
      {
        say: 'Compare the harder and softer ways of saying the same thing to a coworker.',
        board: {
          title: 'Consejos suaves',
          lines: [
            'Yo diría que sí. = I would say yes.',
            'Sería mejor esperar. = It would be better to wait.',
            'Te recomendaría hablar con ella.',
            'Le recomendaría revisar el informe. (to a boss)',
          ],
        },
      },
      {
        check: {
          ask: 'You want to suggest to your boss that she check a report again. Which is the softest?',
          replies: ['Le recomendaría revisar el informe otra vez.', 'Tiene que revisar el informe.', 'Revise el informe ya.'],
          right: 0,
          why: 'Le recomendaría is conditional and uses usted, so it sounds like help. “Tiene que” sounds like an order, and the command is the bluntest of the three.',
        },
      },
      { say: 'A last mistake: mixing registers. If you call someone usted, keep usted all the way. Do not slip into tú halfway through a sentence.' },
      {
        check: {
          ask: 'You are speaking to an older stranger. Which pair of sentences keeps one register?',
          replies: ['¿Podrías ayudarme? Muchas gracias, es usted muy amable.', '¿Podría ayudarme? Muchas gracias, eres muy amable.', 'Disculpe, ¿podría ayudarme? Muchas gracias, es usted muy amable.'],
          right: 2,
          why: 'The third pair is usted all the way: disculpe, podría, es usted. The others slip between tú and usted in the middle.',
        },
      },
      {
        lab: {
          title: 'The notice board of requests',
          at: 1,
          intro: 'Come over to the newsstand. Don Anselmo keeps a cork board of notes people have left, and three of them need the right polite words.',
          steps: [
            { do: 'Read the first note', see: 'A note for the shop’s owner, a stranger to the writer: “Quisiera pedir un favor …” It stops there. The writer needs to ask for a ladder.' },
            {
              do: 'Finish the request',
              ask: 'Which ending is right for someone you call usted?',
              replies: ['… ¿podrías prestarme la escalera?', '… ¿podría prestarme la escalera, por favor?', '… préstame la escalera.'],
              right: 1,
              why: 'Podría with por favor is the polite usted form. “Podrías” is the friendly tú form, and “préstame” is a command.',
            },
            { do: 'Read the second note', see: 'A friend writes: “Marta, ¿te gustaría venir a mi cumpleaños el sábado?” Under it, Marta has already started her answer: “Gracias por invitarme …”' },
            {
              do: 'Finish her answer',
              ask: 'Marta has to work. Which finish is kind and complete?',
              replies: ['… pero no.', '… Me encantaría, pero tengo que trabajar. ¿Qué tal el domingo?', '… no puedo, adiós.'],
              right: 1,
              why: 'It thanks, gives a reason and offers another day. The others are short and cold.',
            },
            { do: 'Pin your own note', see: 'You pin: “Disculpe, ¿le importaría hablar más despacio, por favor?” Don Anselmo nods: “Eso siempre ayuda.”' },
          ],
          record: 'Write a polite request for a stranger, an invitation for a friend, and a kind refusal, each in Spanish.',
          after: 'The same request in the wrong register can sound rude. Choose the voice before the verb and you rarely get it wrong.',
        },
      },
      { translate: { ask: 'Write in Spanish: Would you mind opening the window? (to a friend)', accept: ['¿Te importaría abrir la ventana?', '¿Te molestaría abrir la ventana?', 'te importaría abrir la ventana'], hint: 'te importaría + infinitive' } },
      { translate: { ask: 'Write in Spanish: I would love to, but I can’t.', accept: ['Me encantaría, pero no puedo.', 'Me encantaría, pero no podré.', 'Me encantaría ir, pero no puedo.', 'Me gustaría, pero no puedo.'], hint: 'me encantaría, pero + no + poder' } },
      {
        listen: {
          text: '¿Le gustaría un café o prefiere un té?',
          ask: 'What is she offering?',
          replies: ['A table by the window', 'The check', 'A coffee or a tea'],
          right: 2,
          why: '¿Le gustaría…? offers politely, and un café o … un té are the two choices. Prefiere means “do you prefer.”',
        },
      },
      { speak: { text: 'Disculpe, ¿podría hablar más despacio?', say: 'dees-KOOL-peh, poh-DREE-ah ah-BLAHR mahs dehs-PAH-syoh', means: 'Excuse me, could you speak more slowly?' } },
      { phrase: { text: 'Te recomendaría hablar con ella.', say: 'teh rreh-koh-mehn-dah-REE-ah ah-BLAHR kohn EH-yah', means: 'I would recommend talking to her.' } },
      { phrase: { text: 'Sería mejor esperar un poco.', say: 'seh-REE-ah meh-HOHR ehs-peh-RAHR oon POH-koh', means: 'It would be better to wait a little.' } },
      { speak: { text: '¿Qué tal el sábado? Podemos quedar entonces.', say: 'keh tahl ehl SAH-bah-doh? poh-DEH-mohs keh-DAHR ehn-TOHN-sehs', means: 'How about Saturday? We can meet then.' } },
      {
        explain: {
          ask: 'Explain how to turn down an invitation kindly in Spanish, in three parts.',
          look: ['gracias', 'pero', 'otro día'],
          model: 'Thank them (gracias por invitarme), say you would love to but give a reason (me encantaría, pero tengo que trabajar), and offer another time (¿qué tal el sábado?).',
        },
      },
      { pause: '¿Preguntas? Any questions about which request fits which person, or how to say no gently? Ask me — hold V to talk, or type it.' },
      { say: 'Keep a stock of three set phrases ready: disculpe, ¿podría…?; me encantaría, pero…; yo diría que… They fit almost every situation.' },
      { say: 'This week, turn down one thing kindly, in Spanish if you can find an ear, and notice how it feels when the no comes with thanks and a day.' },
    ],
    recap: [
      'Choose the voice first: tú for a friend, usted for a stranger, a boss or an elder. Keep it all the way through.',
      '¿Te importaría…? asks “Would you mind…?” and a no means it does not bother you.',
      'A kind refusal has three parts: thanks, a reason, another day.',
      'Soft advice uses the conditional: yo diría, sería mejor, te recomendaría. “Tienes que” sounds like an order.',
    ],
    words: [
      { term: 'importar', means: 'to matter, to mind', say: 'eem-pohr-TAHR' },
      { term: 'invitar', means: 'to invite', say: 'een-bee-TAHR' },
      { term: 'el cumpleaños', means: 'the birthday', say: 'ehl koom-pleh-AH-nyohs' },
      { term: 'prestar', means: 'to lend', say: 'prehs-TAHR' },
      { term: 'la escalera', means: 'the ladder, the staircase', say: 'lah ehs-kah-LEH-rah' },
      { term: 'más despacio', means: 'more slowly', say: 'mahs dehs-PAH-syoh' },
      { term: 'recomendar', means: 'to recommend', say: 'rreh-koh-mehn-DAHR' },
      { term: 'quedar', means: 'to meet up, to arrange to meet', say: 'keh-DAHR' },
      { term: 'esperar', means: 'to wait, to hope', say: 'ehs-peh-RAHR' },
      { term: 'claro que no', means: 'of course not', say: 'KLAH-roh keh noh' },
      { term: 'un favor', means: 'a favor', say: 'oon fah-BOHR' },
      { term: '¿qué tal…?', means: 'how about…?', say: 'keh tahl' },
    ],
    homework: {
      deed: 'Write and send one polite request, one invitation and one kind refusal',
      how: '1. Write a polite request in Spanish for a stranger (usted) and one for a friend (tú) on paper. 2. Write an invitation, such as ¿te gustaría venir…?, and send it to a real friend or a language partner. 3. Write a kind refusal with thanks, a reason and another day. 4. Say each one aloud. 5. Keep the page, and a screenshot or recording of the message you sent.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'span202-8',
    title: 'Sorting the triggers: subjunctive or indicative?',
    minutes: 14,
    goals: [
      'Sort a sentence into subjunctive, indicative or infinitive with three questions',
      'Handle the pairs that flip: creo que and no creo que',
      'Use cuando + subjunctive for something that has not happened yet',
    ],
    steps: [
      {
        say: '¡Buenas noches! Unit one gave you the forms and the triggers. Today you practice the real skill: sorting a sentence in a second or two.',
        board: {
          title: 'SPAN 202 · Lesson 8: Sorting the triggers',
          lines: [
            'Three questions to sort any sentence',
            'Pairs that flip: creo que / no creo que',
            'Cuando + subjunctive, for the future',
            'Common slips and how to catch them',
          ],
        },
      },
      {
        say: 'Ask three questions in order. Is there a second subject? If not, use the infinitive. Is it a wish, feeling, doubt or advice? Then subjunctive.',
        board: {
          title: 'Tres preguntas',
          lines: [
            '1. ¿Hay un segundo sujeto? No → infinitivo.',
            '   Quiero comer. / Espero llegar.',
            '2. ¿Deseo, sentimiento, duda o consejo? → subjuntivo.',
            '3. ¿Hecho o creencia? → indicativo.',
          ],
        },
      },
      { phrase: { text: 'Quiero que me llames mañana.', say: 'KYEH-roh keh meh YAH-mehs mah-NYAH-nah', means: 'I want you to call me tomorrow.' } },
      {
        check: {
          ask: 'Complete: “Espero que ella ___ pronto.” (llegar)',
          replies: ['llega', 'llegará', 'llegue'],
          right: 2,
          why: 'Espero que is a wish about another person, so the subjunctive: llegue. The spelling gue keeps the hard g sound.',
        },
      },
      {
        say: 'Now the pairs that flip. A belief takes the indicative. Deny or doubt it and the same words take the subjunctive.',
        board: {
          title: 'Parejas que cambian',
          lines: [
            'Creo que viene. → No creo que venga.',
            'Es verdad que sabe. → No es verdad que sepa.',
            'Estoy seguro de que sale. → No estoy seguro de que salga.',
            'Pienso que tiene razón. → No pienso que tenga razón.',
          ],
        },
      },
      { phrase: { text: 'No creo que venga hoy.', say: 'noh KREH-oh keh BEHN-gah oy', means: 'I don’t think he is coming today.' } },
      {
        check: {
          ask: 'Complete: “No estoy seguro de que él ___ la respuesta.” (saber)',
          replies: ['sabe', 'sabrá', 'sepa'],
          right: 2,
          why: 'Not being sure is doubt, so the subjunctive. Saber is irregular in it: sepa. Sabe and sabrá are indicative.',
        },
      },
      { say: 'One more trigger group is time. When the action is in the future and has not happened yet, cuando takes the subjunctive.' },
      {
        say: 'Compare three uses of cuando. Only the first needs the subjunctive, and it is the one about a future that has not arrived.',
        board: {
          title: 'Cuando + subjuntivo',
          lines: [
            'Cuando llegue, te llamo. (future, not yet)',
            'Cuando llego a casa, ceno. (habit: indicative)',
            'Cuando llegué, todos dormían. (past: indicative)',
            'También: en cuanto, después de que, hasta que',
          ],
        },
      },
      { phrase: { text: 'Cuando llegue, te llamo.', say: 'KWAHN-doh YEH-geh, teh YAH-moh', means: 'When I arrive, I’ll call you.' } },
      {
        check: {
          ask: 'Complete: “Te llamaré cuando ___ tiempo.” (tener)',
          replies: ['tengo', 'tendré', 'tenga'],
          right: 2,
          why: 'The time has not come yet, so cuando takes the subjunctive: tenga. Tengo would describe a habit, and tendré never follows cuando.',
        },
      },
      { say: 'Three slips to catch. One: que with one subject (“quiero que comer”). Two: the indicative after no creo que. Three: a missing spelling change.' },
      { say: 'A fourth slip is forgetting that irregular yo forms carry over: tengo gives tenga, salgo gives salga. Check the yo form first when a verb looks odd.' },
      { say: 'The most common of the three is the second. After no creo que, your ear wants the indicative, so slow down and make it subjunctive: no creo que venga.' },
      { say: 'The spelling changes: buscar gives busque, llegar gives llegue, empezar gives empiece. Say the sound aloud and you will hear why.' },
      { say: 'To check your own sentence, circle the que, name the two subjects, and say which question from the board it answered. If you cannot, slow down.' },
      {
        lab: {
          title: 'The sorting trays',
          at: 2,
          intro: 'Come to the tertulia table. Rosalía has set out two brass trays, Hecho and Deseo, and a stack of cards. Sort them.',
          steps: [
            { do: 'Turn the first card', see: 'It reads: “Es verdad que Marta trabaja aquí.” Rosalía waits with her finger over the trays.' },
            {
              do: 'Choose the tray',
              ask: 'Where does the card go?',
              replies: ['Hecho: indicative (trabaja)', 'Deseo or duda: subjunctive (trabaje)', 'It needs an infinitive'],
              right: 0,
              why: 'Es verdad que states a fact, so trabaja stays in the indicative. The subjunctive is for wishes, feelings, doubt and advice.',
            },
            { do: 'Turn the second card', see: 'It reads: “Dudo que Marta ___ aquí.” The gap is for the verb trabajar.' },
            {
              do: 'Fill the gap',
              ask: 'Which verb goes in the gap?',
              replies: ['trabaja', 'trabajará', 'trabaje'],
              right: 2,
              why: 'Dudo que is doubt, so the subjunctive: trabaje. It is -ar, so the opposite vowel is e.',
            },
            { do: 'Turn the last card', see: 'It reads: “Cuando Marta ___, empezamos.” (llegar). Rosalía raises an eyebrow. “¿Hecho o deseo?” You write llegue, and she nods.' },
          ],
          record: 'Write three sentences you would sort into Hecho and three into Deseo, and say which question from the board sorted each.',
          after: 'Sorting is the whole skill. After enough cards you will hear the right mood before you think about it.',
        },
      },
      { translate: { ask: 'Write in Spanish: I hope you have a good weekend.', accept: ['Espero que tengas un buen fin de semana.', 'Espero que tengan un buen fin de semana.', 'Espero que tenga un buen fin de semana.', 'Espero que pases un buen fin de semana.', 'Espero que pasen un buen fin de semana.'], hint: 'espero que + subjunctive of tener' } },
      { translate: { ask: 'Write in Spanish: I don’t think it is true.', accept: ['No creo que sea verdad.', 'No creo que sea cierto.', 'No pienso que sea verdad.', 'No pienso que sea cierto.'], hint: 'no creo que + subjunctive of ser' } },
      {
        listen: {
          text: 'Ojalá que mañana haga buen tiempo.',
          ask: 'What does the speaker hope for?',
          replies: ['Good weather tomorrow', 'A day off tomorrow', 'A new coat for the cold'],
          right: 0,
          why: 'Ojalá que is a wish and haga buen tiempo is the subjunctive of hacer buen tiempo: good weather. Nothing is said about work or clothes.',
        },
      },
      { speak: { text: 'Quiero que vengas conmigo.', say: 'KYEH-roh keh BEHN-gahs kohn-MEE-goh', means: 'I want you to come with me.' } },
      { speak: { text: 'Dudo que tenga razón.', say: 'DOO-doh keh TEHN-gah rrah-SOHN', means: 'I doubt that he is right.' } },
      { speak: { text: 'Es importante que descanses.', say: 'ehs eem-pohr-TAHN-teh keh dehs-KAHN-sehs', means: 'It is important that you rest.' } },
      { phrase: { text: 'Ojalá que todo salga bien.', say: 'oh-hah-LAH keh TOH-doh SAHL-gah byehn', means: 'I hope everything goes well.' } },
      {
        explain: {
          ask: 'Explain how you decide between the indicative and the subjunctive after que.',
          look: ['wish', 'doubt', 'fact'],
          model: 'Wishes, feelings, doubts and advice take the subjunctive; facts and beliefs take the indicative. With one subject use the infinitive. Negating creo que flips it to doubt.',
        },
      },
      { pause: '¿Preguntas? Any questions about the three questions, the pairs that flip, or cuando? Ask me — hold V to talk, or type it.' },
      { say: 'Remember that no one expects perfect moods in conversation. A native speaker will understand you, and a slip is only a chance to improve.' },
      { say: 'For three days, sort every Spanish sentence you meet with the three questions. By Friday you will feel the mood without asking.' },
    ],
    recap: [
      'Sort in order: one subject → infinitive; wish, feeling, doubt or advice → subjunctive; fact or belief → indicative.',
      'Negating a belief makes it a doubt: creo que viene, no creo que venga.',
      'Cuando takes the subjunctive when the action is in the future and has not happened yet: cuando llegue, te llamo.',
      'Check your work: circle the que, name the two subjects, and watch the spelling: busque, llegue, empiece.',
    ],
    words: [
      { term: 'ojalá', means: 'I hope, if only (a wish)', say: 'oh-hah-LAH' },
      { term: 'dudar', means: 'to doubt', say: 'doo-DAHR' },
      { term: 'es importante que', means: 'it is important that', say: 'ehs eem-pohr-TAHN-teh keh' },
      { term: 'es posible que', means: 'it is possible that', say: 'ehs poh-SEE-bleh keh' },
      { term: 'en cuanto', means: 'as soon as', say: 'ehn KWAHN-toh' },
      { term: 'hasta que', means: 'until', say: 'AHS-tah keh' },
      { term: 'el hecho', means: 'the fact', say: 'ehl EH-choh' },
      { term: 'el deseo', means: 'the wish', say: 'ehl deh-SEH-oh' },
      { term: 'seguro', means: 'sure, certain', say: 'seh-GOO-roh' },
      { term: 'la respuesta', means: 'the answer', say: 'lah rrehs-PWEHS-tah' },
      { term: 'el fin de semana', means: 'the weekend', say: 'ehl feen deh seh-MAH-nah' },
      { term: 'descansar', means: 'to rest', say: 'dehs-kahn-SAHR' },
    ],
    homework: {
      deed: 'Sort twelve real Spanish sentences into indicative, subjunctive or infinitive',
      how: '1. Find a Spanish text: a news page, song lyrics, a recipe or a short story. 2. Copy out twelve sentences that have que, cuando or ojalá. 3. Next to each, write I (indicative), S (subjunctive) or INF (infinitive), and which of the three questions decided it. 4. Mark any you could not sort. 5. Check the S ones in a dictionary or conjugation page, and keep the list.',
      link: 'https://www.spanishdict.com',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'span202-9',
    title: 'At the counter: serving a Spanish-speaking customer',
    minutes: 14,
    goals: [
      'Greet a customer politely with usted and offer help with the verbs you know',
      'Ask for an ID and walk someone through a form, reading back names and numbers',
      'Protect a customer’s privacy and know when to pass someone to a supervisor',
    ],
    steps: [
      {
        say: '¡Buenas tardes! Unit two was practice. This unit is work. Today you stand behind a counter, and real people come to you with real needs.',
        board: {
          title: 'SPAN 202 · Lesson 9: At the counter',
          lines: [
            'The case: a library card for a grandson',
            'The tools: a form, an ID, the catalog',
            'The standard: respect and privacy',
            'The result: a note for a coworker',
          ],
        },
      },
      { say: 'Here is the case. You work at a public library desk. Mrs. Ortega comes in with her grandson. She wants a card for him and a book in Spanish.' },
      {
        say: 'Open well. Use usted with every adult unless they invite you to use tú. It tells the customer you take them seriously.',
        board: {
          title: 'Abrir bien',
          lines: [
            'Buenas tardes, ¿en qué puedo ayudarle?',
            'Con mucho gusto. = Gladly.',
            'Un momento, por favor.',
            'Le = to you (formal): le ayudo, le explico',
          ],
        },
      },
      { phrase: { text: 'Buenas tardes, ¿en qué puedo ayudarle?', say: 'BWEH-nahs TAHR-dehs, ehn keh PWEH-doh ah-yoo-DAHR-leh', means: 'Good afternoon, how can I help you?' } },
      {
        say: 'A card needs paperwork. Learn the names of the documents. Rules differ from library to library, so check your own.',
        board: {
          title: 'Los documentos',
          lines: [
            'la solicitud = the application form',
            'una identificación con foto = a photo ID',
            'un comprobante de domicilio = proof of address',
            'la tarjeta de la biblioteca = the library card',
          ],
        },
      },
      { say: 'If you are not sure of a rule, do not promise. Say “Voy a preguntar” and ask. A true “I will find out” beats a wrong answer every time.' },
      { phrase: { text: 'Necesito ver una identificación con foto.', say: 'neh-seh-SEE-toh behr OO-nah ee-dehn-tee-fee-kah-SYOHN kohn FOH-toh', means: 'I need to see a photo ID.' } },
      {
        check: {
          ask: 'You need to see Mrs. Ortega’s ID. Which request is the most polite?',
          replies: ['Dame tu identificación.', 'Identificación, por favor, ya.', '¿Podría mostrarme una identificación con foto, por favor?'],
          right: 2,
          why: 'Podría with por favor and usted is polite to an adult stranger. “Dame” is a friendly command, and the second sounds like a demand.',
        },
      },
      {
        say: 'Now offers. You already know the pattern: querer que plus the subjunctive. It is the natural way to offer help in Spanish.',
        board: {
          title: 'Ofrecer ayuda',
          lines: [
            '¿Quiere que le ayude con el formulario?',
            '¿Quiere que le busque el libro?',
            '¿Prefiere que le explique las reglas?',
            'Le avisaremos cuando llegue su libro.',
          ],
        },
      },
      { phrase: { text: '¿Quiere que le ayude con el formulario?', say: 'KYEH-reh keh leh ah-YOO-deh kohn ehl fohr-moo-LAH-ryoh', means: 'Do you want me to help you with the form?' } },
      {
        check: {
          ask: 'Complete: “¿Quiere que le ___ el libro en español?” (buscar)',
          replies: ['busco', 'busque', 'buscaré'],
          right: 1,
          why: 'Querer que takes the subjunctive: busque. The c becomes qu so the k sound stays. Busco is the plain present.',
        },
      },
      { say: 'When a customer gives you a name or an address, read it back: “Calle Olmo, número doce, ¿correcto?” Names and numbers are where mistakes happen.' },
      { say: 'Privacy comes next. In many U.S. libraries, what a person borrows is confidential. You tell no one else, not even family, unless your rules allow it.' },
      { say: 'The same goes for what you overhear. A customer’s address, phone number or card number is not small talk, and it never leaves the counter.' },
      { phrase: { text: 'Lo siento, no puedo dar esa información.', say: 'loh SYEHN-toh, noh PWEH-doh dahr EH-sah een-fohr-mah-SYOHN', means: 'I am sorry, I cannot give that information.' } },
      {
        lab: {
          title: 'Mrs. Ortega’s library card',
          at: 1,
          intro: 'Come over to the newsstand. Don Anselmo has lent you his counter for the day, and Mrs. Ortega is waiting there with her grandson.',
          steps: [
            { do: 'Greet Mrs. Ortega', see: 'She says: “Buenas tardes. Quiero hacer un carné para mi nieto.” (I want to get a card for my grandson.) The boy, about eight, waves at you.' },
            {
              do: 'Ask for her ID',
              ask: 'Which request fits an adult customer you do not know?',
              replies: ['¿Me das tu identificación?', '¿Podría mostrarme una identificación con foto, por favor?', 'Identificación, ya.'],
              right: 1,
              why: 'Podría with por favor uses usted and sounds respectful. The other two are a friendly question and a blunt order.',
            },
            { do: 'Offer help with the form', see: 'You say: “¿Quiere que le ayude con el formulario?” She smiles: “Sí, por favor. Mi letra no es muy buena.” (My handwriting is not very good.)' },
            {
              do: 'Check the address',
              ask: 'She says “Calle Olmo, número doce, apartamento tres.” What do you do?',
              replies: ['Gracias, adiós.', 'Calle Olmo, ¿verdad?', 'Calle Olmo, número doce, apartamento tres, ¿correcto?'],
              right: 2,
              why: 'Reading the whole address back lets her catch any error before it is on a card. A partial repeat misses the number and the apartment.',
            },
            { do: 'Promise the book', see: 'You write a hold and tell her: “Le avisaremos cuando llegue su libro.” She nods: “Muchas gracias, es usted muy amable.”' },
          ],
          record: 'Write three lines in English for your supervisor: who came, what was done, and what comes next.',
          after: 'Respect, a clear ask, a read-back and a promise with a time. That is good service in any language.',
        },
      },
      {
        say: 'Last, tell the next person what happened. A handoff note is short, clear and has no guesses. This one goes to your supervisor in English.',
        board: {
          title: 'A handoff note',
          lines: [
            'Mrs. Ortega — card for grandson Leo (age 8).',
            'Done: form filled, photo ID checked.',
            'Needs: proof of address (bring it Thursday).',
            'Hold: a Spanish novel. We call when it arrives.',
          ],
        },
      },
      { translate: { ask: 'Write in Spanish: Could you show me a photo ID, please?', accept: ['¿Podría mostrarme una identificación con foto, por favor?', '¿Podría enseñarme una identificación con foto, por favor?', '¿Me podría mostrar una identificación con foto, por favor?', '¿Podría mostrarme una identificación con foto?'], hint: 'podría + mostrarme + una identificación' } },
      { translate: { ask: 'Write in Spanish: Do you want me to help you with the form?', accept: ['¿Quiere que le ayude con el formulario?', '¿Quiere que le ayude con la solicitud?', '¿Desea que le ayude con el formulario?', '¿Quiere que le ayude con el papel?'], hint: 'quiere que + subjunctive of ayudar' } },
      {
        listen: {
          text: 'Perdone, ¿puede decirme qué libros sacó mi esposo?',
          ask: 'What is she asking for?',
          replies: ['The library’s opening hours', 'The books her husband borrowed', 'Where her husband works'],
          right: 1,
          why: 'Qué libros sacó mi esposo is “which books my husband checked out.” That is private, so the right answer is a polite no and an offer to call a supervisor.',
        },
      },
      { speak: { text: 'Con mucho gusto.', say: 'kohn MOO-choh GOOS-toh', means: 'Gladly. / With pleasure.' } },
      { speak: { text: 'Un momento, por favor.', say: 'oon moh-MEHN-toh, pohr fah-BOHR', means: 'One moment, please.' } },
      { speak: { text: 'Le avisaremos cuando llegue su libro.', say: 'leh ah-bee-sah-REH-mohs KWAHN-doh YEH-geh soo LEE-broh', means: 'We will let you know when your book arrives.' } },
      { phrase: { text: 'Voy a preguntar a mi supervisora.', say: 'boy ah preh-goon-TAHR ah mee soo-pehr-bee-SOH-rah', means: 'I am going to ask my supervisor.' } },
      {
        explain: {
          ask: 'A caller asks what another person borrowed. Explain what you do and why.',
          look: ['privacy', 'supervisor', 'polite'],
          model: 'I politely say I cannot give that information, because what people borrow is private, and I offer to pass them to my supervisor. I do not share it, even with family.',
        },
      },
      { pause: '¿Preguntas? Any questions about the greeting, offering help, or what to keep private at a counter? Ask me — hold V to talk, or type it.' },
      { say: 'Respect also means patience. If a customer speaks slowly or searches for a word, wait. Do not finish their sentence or switch languages for them.' },
      { say: 'Next time you are a customer anywhere, listen to how the person helping you speaks. Borrow the good phrases, in English or in Spanish.' },
    ],
    recap: [
      'Use usted with adult customers: ¿en qué puedo ayudarle? Add por favor, con mucho gusto and un momento.',
      'Offer help with querer que + subjunctive: ¿quiere que le ayude con el formulario?',
      'Read back names, addresses and numbers: ¿correcto? Say “voy a preguntar” rather than guess a rule.',
      'Keep customer information private, and end with a short handoff note: who, what was done, what comes next.',
    ],
    words: [
      { term: 'la solicitud', means: 'the application form', say: 'lah soh-lee-see-TOOD' },
      { term: 'el formulario', means: 'the form', say: 'ehl fohr-moo-LAH-ryoh' },
      { term: 'la identificación', means: 'the ID', say: 'lah ee-dehn-tee-fee-kah-SYOHN' },
      { term: 'el comprobante de domicilio', means: 'proof of address', say: 'ehl kohm-proh-BAHN-teh deh doh-mee-SEE-lyoh' },
      { term: 'el carné', means: 'the card (membership)', say: 'ehl kahr-NEH' },
      { term: 'el nieto', means: 'the grandson', say: 'ehl NYEH-toh' },
      { term: 'avisar', means: 'to let know, to notify', say: 'ah-bee-SAHR' },
      { term: 'la supervisora', means: 'the supervisor (woman)', say: 'lah soo-pehr-bee-SOH-rah' },
      { term: 'la información', means: 'the information', say: 'lah een-fohr-mah-SYOHN' },
      { term: 'con mucho gusto', means: 'gladly, with pleasure', say: 'kohn MOO-choh GOOS-toh' },
      { term: 'un momento', means: 'one moment', say: 'oon moh-MEHN-toh' },
      { term: 'privado', means: 'private', say: 'pree-BAH-doh' },
    ],
    homework: {
      deed: 'Write a one-page Spanish counter script and find a real library’s card rules',
      how: '1. Write a script for a counter in Spanish, six lines: a greeting with usted, a request for ID, an offer with ¿quiere que le…?, a read-back, a promise with cuando llegue…, and a polite refusal to share private information. 2. Read it aloud twice and record yourself once. 3. Open the website of a real public library near you and find three things: its card requirements, whether it offers Spanish books or services, and its privacy policy. 4. Write them in a short note in English. 5. Keep the script, the recording and the note.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'span202-10',
    title: 'The formal email: asking, proposing and closing',
    minutes: 14,
    goals: [
      'Build a formal email in Spanish: subject, greeting, a clear ask, a deadline and a close',
      'Use le escribo para, le pido que and le agradecería to ask politely',
      'Use translation tools as a draft only, and keep private data out of them',
    ],
    steps: [
      {
        say: '¡Buenos días! Work Spanish is very often written Spanish. Today you write the kind of email an employer would be glad to see.',
        board: {
          title: 'SPAN 202 · Lesson 10: The formal email',
          lines: [
            'The case: asking a workshop for a price and dates',
            'The tools: email, a dictionary, a translator',
            'The standard: clear, formal, honest',
            'The result: an email ready to send',
          ],
        },
      },
      { say: 'The case. Your club wants to book a Saturday pottery workshop. Your manager asks you to write to the owner, Mrs. Ruiz, for a price and dates.' },
      {
        say: 'A formal email has five parts. Readers scan them in this order, so build them in this order too.',
        board: {
          title: 'Partes de un correo',
          lines: [
            'Asunto: Precio y horario del taller de cerámica',
            'Estimada señora Ruiz:',
            'Cuerpo: tres o cuatro frases con una petición clara',
            'Atentamente, / Un saludo cordial,',
            'Nombre y teléfono',
          ],
        },
      },
      { say: 'Keep each email to one request. Two or three questions in one message often get one answer, so send a second email for a second topic.' },
      { say: 'The subject line says what you want. “Precio y horario del taller” is better than “Hola.” People answer the emails they understand at a glance.' },
      { say: 'For the greeting: Estimado or Estimada plus the title and last name. If you do not know the reader, write Estimados señores.' },
      { phrase: { text: 'Estimada señora Ruiz:', say: 'ehs-tee-MAH-dah seh-NYOH-rah RRWEES', means: 'Dear Mrs. Ruiz:' } },
      {
        say: 'Now the key phrases. They are polite and a little formal. Each one uses something you already know.',
        board: {
          title: 'Frases clave',
          lines: [
            'Le escribo para + infinitive = I am writing to …',
            'Le pido que me envíe … = I ask that you send me …',
            'Le agradecería su respuesta antes del viernes.',
            'Espero que pueda ayudarme.',
            'Quedo a su disposición. = I remain at your disposal.',
          ],
        },
      },
      { phrase: { text: 'Le escribo para pedirle información.', say: 'leh ehs-KREE-boh PAH-rah peh-DEER-leh een-fohr-mah-SYOHN', means: 'I am writing to ask you for information.' } },
      { say: 'Notice le pido que me envíe. That is pedir que plus the subjunctive, the same engine as quiero que. The accent on envíe stays.' },
      {
        check: {
          ask: 'Complete: “Le pido que me ___ el precio y el horario.” (enviar)',
          replies: ['envía', 'enviará', 'envíe'],
          right: 2,
          why: 'Pedir que takes the subjunctive: envíe, with the accent on the í. Envía and enviará are indicative, which does not follow pedir que.',
        },
      },
      { say: 'Be honest about your level. A sentence like “Mi español es de nivel intermedio” sets fair expectations, and most readers are kind about it.' },
      { say: 'Translators help with a first draft. Read every sentence yourself, and never paste private data into a free tool: IDs, health, money.' },
      { phrase: { text: 'Quedo a su disposición.', say: 'KEH-doh ah soo dees-poh-see-SYOHN', means: 'I remain at your disposal.' } },
      {
        check: {
          ask: 'Which closing fits a formal email to a business owner you have never met?',
          replies: ['Un abrazo,', 'Atentamente,', 'Chao, besos'],
          right: 1,
          why: 'Atentamente is the standard formal close. Un abrazo is for friends, and the last is far too casual for a stranger.',
        },
      },
      {
        say: 'Check your own email before you send it, with this short list. Then read it aloud once; your ear catches what your eye skips.',
        board: {
          title: 'Antes de enviar',
          lines: [
            '¿Se entiende lo que pido?',
            '¿Hay una fecha?',
            '¿Todo en usted?',
            '¿Acentos y nombres correctos?',
          ],
        },
      },
      {
        code: {
          title: 'Write the email to Mrs. Ruiz',
          kind: 'write',
          prompt: 'Write a short formal email in Spanish to Mrs. Ruiz asking for the price and schedule of the Saturday pottery workshop. Greet her with `Estimada`, say why you are writing with `Le escribo para`, ask with `Le pido que`, give a deadline with `Le agradecería`, and close with `Atentamente`.',
          starter: '',
          tests: [
            { name: 'Greets her formally with Estimada', uses: 'estimad[oa]s?\\s+se', flags: 'i' },
            { name: 'Says why you are writing with “Le escribo para”', uses: 'le escribo para', flags: 'i' },
            { name: 'Asks with “Le pido que”', uses: 'le pido que', flags: 'i' },
            { name: 'Gives a deadline with “Le agradecería”', uses: 'le agradecer[ií]a', flags: 'i' },
            { name: 'Closes with Atentamente or a cordial greeting', uses: 'atentamente|saludo cordial|cordialmente', flags: 'i' },
            { name: 'Between 35 and 120 words', words: [35, 120] },
          ],
          hints: ['Open: Estimada señora Ruiz: and then one sentence beginning Le escribo para pedirle …', 'Ask: Le pido que me envíe el precio y el horario. Then a deadline: Le agradecería su respuesta antes del viernes.', 'Close with Espero que pueda ayudarme. and then Atentamente, and your name.'],
          solution: 'Estimada señora Ruiz:\n\nLe escribo para pedirle información sobre el taller de cerámica del sábado. Somos un club de diez personas. Le pido que me envíe el precio y el horario. Le agradecería su respuesta antes del viernes. Espero que pueda ayudarme.\n\nAtentamente,\nMarcos Díaz',
          review: 'The email should be formal (usted, Estimada, Atentamente), say clearly what is wanted, give a date, and use pedir que with the subjunctive correctly (me envíe).',
          after: 'That is a real, sendable email. Keep it as a template: change the names and the request and it works for dozens of situations.',
        },
      },
      { translate: { ask: 'Write in Spanish: I am writing to ask for information about the course.', accept: ['Le escribo para pedirle información sobre el curso.', 'Le escribo para solicitar información sobre el curso.', 'Le escribo para pedir información sobre el curso.'], hint: 'le escribo para + pedirle información' } },
      { translate: { ask: 'Write in Spanish: I would appreciate your reply before Friday.', accept: ['Le agradecería su respuesta antes del viernes.', 'Le agradecería una respuesta antes del viernes.', 'Agradecería su respuesta antes del viernes.'], hint: 'agradecer in the conditional + su respuesta' } },
      {
        listen: {
          text: 'Buenos días. Le escribo para confirmar la reunión del martes a las diez.',
          ask: 'Why is the writer sending this message?',
          replies: ['To cancel a meeting', 'To ask for a price', 'To confirm a Tuesday meeting'],
          right: 2,
          why: 'Le escribo para confirmar la reunión del martes means “I am writing to confirm Tuesday’s meeting.” Nothing mentions canceling or a price.',
        },
      },
      { speak: { text: 'Espero que pueda ayudarme.', say: 'ehs-PEH-roh keh PWEH-dah ah-yoo-DAHR-meh', means: 'I hope you can help me.' } },
      { speak: { text: 'Le agradecería su respuesta antes del viernes.', say: 'leh ah-grah-deh-seh-REE-ah soo rrehs-PWEHS-tah AHN-tehs dehl BYEHR-nehs', means: 'I would appreciate your reply before Friday.' } },
      { speak: { text: 'Le pido que me envíe el precio.', say: 'leh PEE-doh keh meh ehn-BEE-eh ehl PREH-syoh', means: 'I ask that you send me the price.' } },
      { phrase: { text: 'Adjunto le envío la lista de participantes.', say: 'ahd-HOON-toh leh ehn-BEE-oh lah LEES-tah deh pahr-tee-see-PAHN-tehs', means: 'Attached I am sending you the list of participants.' } },
      {
        note: {
          prompt: 'Write the subject line and the greeting for a real email you could send this week, in Spanish.',
          example: 'Asunto: Información sobre horarios · Estimado señor Pérez:',
        },
      },
      { pause: '¿Preguntas? Any questions about the parts of the email, le pido que, or the translators? Ask me — hold V to talk, or type it.' },
      { say: 'Keep one good email as your template. People who write clear, polite messages in a second language stand out at work.' },
    ],
    recap: [
      'A formal email has a clear subject, Estimado/a plus title and last name, a body with one clear ask and a date, and a close such as Atentamente.',
      'Key phrases: le escribo para…, le pido que me envíe…, le agradecería su respuesta…, espero que pueda ayudarme, quedo a su disposición.',
      'Use a translator for a first draft only. Read every sentence, and never paste private data into a free online tool.',
      'Before sending, check: clear ask, a date, usted all the way, accents, names spelled right.',
    ],
    words: [
      { term: 'el asunto', means: 'the subject (of an email)', say: 'ehl ah-SOON-toh' },
      { term: 'estimado', means: 'dear (formal greeting)', say: 'ehs-tee-MAH-doh' },
      { term: 'atentamente', means: 'sincerely', say: 'ah-tehn-tah-MEHN-teh' },
      { term: 'adjunto', means: 'attached', say: 'ahd-HOON-toh' },
      { term: 'la respuesta', means: 'the reply', say: 'lah rrehs-PWEHS-tah' },
      { term: 'el taller', means: 'the workshop', say: 'ehl tah-YEHR' },
      { term: 'el precio', means: 'the price', say: 'ehl PREH-syoh' },
      { term: 'el horario', means: 'the schedule', say: 'ehl oh-RAH-ryoh' },
      { term: 'agradecer', means: 'to thank, to appreciate', say: 'ah-grah-deh-SEHR' },
      { term: 'pedir', means: 'to ask for', say: 'peh-DEER' },
      { term: 'a su disposición', means: 'at your disposal', say: 'ah soo dees-poh-see-SYOHN' },
      { term: 'la lista', means: 'the list', say: 'lah LEES-tah' },
    ],
    homework: {
      deed: 'Write a real formal email in Spanish asking for information, and save it',
      how: '1. Choose a real need: hours at a Spanish-speaking business, information about a class, or a question to a language teacher. 2. Write a clear subject line. 3. Write a greeting, then three or four sentences using le escribo para, le pido que and le agradecería, with a date. 4. Close with Atentamente and your name and leave out private details. 5. Check it in a dictionary page, read it aloud once, and send it to the real person, or save it as a draft or screenshot if you have no one to send it to.',
      link: 'https://dle.rae.es',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'span202-11',
    title: 'In a meeting: proposals, doubts and next steps',
    minutes: 14,
    goals: [
      'Propose something and ask for agreement politely, using the subjunctive',
      'Turn a decision into action items with who, what and when',
      'Write short minutes a team can act on',
    ],
    steps: [
      {
        say: '¡Buenas tardes! Meetings are where decisions are made. In Spanish you will propose, doubt, agree and promise, all in one hour.',
        board: {
          title: 'SPAN 202 · Lesson 11: In a meeting',
          lines: [
            'The case: planning a Saturday workshop',
            'The tools: an agenda, a shared document, minutes',
            'The standard: honest, fair, specific',
            'The result: minutes with action items',
          ],
        },
      },
      { say: 'The case. You volunteer in a community garden. The team meets to plan a Saturday workshop, and you will propose the plan and write the minutes.' },
      {
        say: 'A good meeting starts from an agenda sent before. It keeps everyone on the same page and saves time.',
        board: {
          title: 'El orden del día',
          lines: [
            '1. Bienvenida',
            '2. Propuesta: un taller el sábado',
            '3. Tareas y fechas',
            '4. Preguntas',
          ],
        },
      },
      { phrase: { text: 'Buenos días a todos. Vamos a empezar.', say: 'BWEH-nohs DEE-ahs ah TOH-dohs. BAH-mohs ah ehm-peh-SAHR', means: 'Good morning, everyone. Let’s begin.' } },
      {
        say: 'To propose, use proponer que or sugerir que plus the subjunctive, often in nosotros: -emos for -ar verbs, -amos for -er and -ir.',
        board: {
          title: 'Proponer',
          lines: [
            'Propongo que hagamos el taller el sábado.',
            'Sugiero que empecemos a las diez.',
            'Creo que deberíamos invitar a más gente.',
            '¿Están de acuerdo? · ¿Qué les parece?',
          ],
        },
      },
      { phrase: { text: 'Propongo que hagamos el taller el sábado.', say: 'proh-POHN-goh keh ah-GAH-mohs ehl tah-YEHR ehl SAH-bah-doh', means: 'I propose that we hold the workshop on Saturday.' } },
      {
        check: {
          ask: 'Complete: “Sugiero que ___ a las diez.” (nosotros, empezar)',
          replies: ['empezamos', 'empezaremos', 'empecemos'],
          right: 2,
          why: 'Sugerir que takes the subjunctive. In nosotros, empezar changes z to c: empecemos. Empezamos is the plain present.',
        },
      },
      {
        say: 'Now the other side of the table. You will need to agree, to doubt, and to disagree without starting a fight. You already have the words.',
        board: {
          title: 'En la reunión',
          lines: [
            'Me parece bien. · Estoy de acuerdo con Marta.',
            'Tengo una duda. = I have a question.',
            'Yo lo haría de otra manera, porque …',
            'No creo que sea posible el sábado.',
          ],
        },
      },
      { speak: { text: 'Me parece bien.', say: 'meh pah-REH-seh byehn', means: 'That sounds good to me.' } },
      { say: 'Let everyone speak. If one person has not said a word, ask them: “¿Qué piensas tú?” Good meetings use all the room’s brains.' },
      { say: 'Credit people by name: “Como dijo Marta, …” It costs nothing, and it is fair. And if you do not know something, say so. Do not guess in a meeting.' },
      { phrase: { text: 'No lo sé; lo averiguaré.', say: 'noh loh seh; loh ah-beh-ree-gwah-REH', means: 'I do not know; I will find out.' } },
      {
        say: 'A decision is only a decision when someone owns it. Action items use the future: who, what, when. Notice every item has all three.',
        board: {
          title: 'Tareas',
          lines: [
            'Marta enviará la invitación el martes.',
            'Yo reservaré la sala el lunes.',
            'Pedro traerá las sillas el sábado.',
            'Quedamos en reunirnos el jueves.',
          ],
        },
      },
      { phrase: { text: 'Marta enviará la invitación el martes.', say: 'MAHR-tah ehn-byah-RAH lah een-bee-tah-SYOHN ehl MAHR-tehs', means: 'Marta will send the invitation on Tuesday.' } },
      {
        check: {
          ask: 'Which sentence is a clear action item?',
          replies: ['Alguien debería reservar la sala.', 'Yo reservaré la sala el lunes.', 'Sería bueno reservar la sala.'],
          right: 1,
          why: 'It names a person, a thing and a day in the future. The other two say it would be good, but nobody owns it and no day is given.',
        },
      },
      { say: 'Do not commit other people without asking. Say “¿Podrías encargarte tú de la sala?” and wait for a yes before you write their name down.' },
      {
        say: 'Last, the minutes. Short and sent within a day. They are the team’s memory, and a good set is just four lines.',
        board: {
          title: 'El acta (modelo)',
          lines: [
            'Fecha: 12 de marzo · Presentes: Marta, Pedro, yo',
            'Decisión: taller el sábado a las diez.',
            'Tareas: Marta — invitación (martes).',
            'Yo — sala (lunes) · Pedro — sillas (sábado).',
          ],
        },
      },
      {
        lab: {
          title: 'Planning the workshop',
          at: 2,
          intro: 'Come to the tertulia table. Rosalía is the chair today, and the regulars are the garden team. You have the floor.',
          steps: [
            { do: 'Make your proposal', see: 'You say: “Propongo que hagamos el taller el sábado a las diez.” Rosalía nods. A man frowns and says: “Es muy temprano.” (It is very early.)' },
            {
              do: 'Answer him politely',
              ask: 'He thinks ten is too early. Which reply keeps the meeting friendly?',
              replies: ['Eso es una tontería.', 'Entiendo, pero creo que es mejor porque hace menos calor.', 'No me importa lo que piensa.'],
              right: 1,
              why: 'It acknowledges him with entiendo, pero and gives a reason with porque. The other two are rude and would end the discussion.',
            },
            { do: 'Hear a question', see: 'Rosalía asks: “¿Cuántas sillas necesitamos?” You do not know the exact number.' },
            {
              do: 'Be honest',
              ask: 'What is the right thing to say?',
              replies: ['Veinte. (a guess)', 'No lo sé; lo averiguaré y les escribo mañana.', 'No es mi problema.'],
              right: 1,
              why: 'Admit you do not know and promise a time. A guess could cause a real problem later, and the last reply helps nobody.',
            },
            { do: 'Assign the tasks', see: 'You say: “Yo reservaré la sala el lunes. ¿Podrías encargarte tú de las sillas, Pedro?” Pedro answers: “Sí, las traeré el sábado.” Rosalía taps the table: “Quedamos así.”' },
          ],
          record: 'Write three action items in Spanish for something you really need to do with other people, each with who, what and when.',
          after: 'Propose, listen, be honest, assign. That is a meeting that works, in any language.',
        },
      },
      { translate: { ask: 'Write in Spanish: I propose that we start at ten.', accept: ['Propongo que empecemos a las diez.', 'Propongo que comencemos a las diez.', 'Sugiero que empecemos a las diez.', 'Sugiero que comencemos a las diez.'], hint: 'proponer que + the nosotros subjunctive of empezar' } },
      { translate: { ask: 'Write in Spanish: Marta will send the invitation on Tuesday.', accept: ['Marta enviará la invitación el martes.', 'Marta mandará la invitación el martes.', 'El martes Marta enviará la invitación.', 'El martes Marta mandará la invitación.'], hint: 'enviar in the future, third person' } },
      {
        listen: {
          text: 'Quedamos en que Pedro traerá las sillas y yo reservaré la sala.',
          ask: 'Who will book the room?',
          replies: ['Pedro', 'Marta', 'The speaker'],
          right: 2,
          why: 'Yo reservaré la sala means “I will book the room.” Pedro will bring the chairs, and Marta is not mentioned.',
        },
      },
      { speak: { text: 'Sugiero que empecemos a las diez.', say: 'soo-HYEH-roh keh ehm-peh-SEH-mohs ah lahs dyehs', means: 'I suggest we start at ten.' } },
      { speak: { text: 'Yo reservaré la sala el lunes.', say: 'yoh rreh-sehr-bah-REH lah SAH-lah ehl LOO-nehs', means: 'I will book the room on Monday.' } },
      { phrase: { text: '¿Qué les parece?', say: 'keh lehs pah-REH-seh', means: 'What do you all think?' } },
      { phrase: { text: 'Tengo una duda.', say: 'TEHN-goh OO-nah DOO-dah', means: 'I have a question.' } },
      {
        explain: {
          ask: 'Explain what makes an action item clear, and give one example in Spanish.',
          look: ['who', 'what', 'when'],
          model: 'A clear action item has who, what and when, in the future: Yo reservaré la sala el lunes. Nobody owns “someone should book the room.”',
        },
      },
      { pause: '¿Preguntas? Any questions about proposals, action items or minutes? Ask me — hold V to talk, or type it.' },
      { say: 'Send the minutes the same day if you can. People forget what they agreed to within a day or two, and a short message keeps everyone honest.' },
      { say: 'At your next real meeting, in any language, write down who does what by when. You will be the person everyone remembers as organized.' },
    ],
    recap: [
      'Propose with proponer que or sugerir que plus the subjunctive: propongo que hagamos…, sugiero que empecemos…',
      'In a meeting, agree (me parece bien), ask (tengo una duda), and disagree gently with entiendo, pero… porque…',
      'An action item has who, what and when in the future: yo reservaré la sala el lunes.',
      'Be honest when you do not know (lo averiguaré), do not commit others without asking, and send short minutes within a day.',
    ],
    words: [
      { term: 'el orden del día', means: 'the agenda', say: 'ehl OHR-dehn dehl DEE-ah' },
      { term: 'la propuesta', means: 'the proposal', say: 'lah proh-PWEHS-tah' },
      { term: 'proponer', means: 'to propose', say: 'proh-poh-NEHR' },
      { term: 'sugerir', means: 'to suggest', say: 'soo-heh-REER' },
      { term: 'el acta', means: 'the minutes (of a meeting)', say: 'ehl AHK-tah' },
      { term: 'la tarea', means: 'the task', say: 'lah tah-REH-ah' },
      { term: 'la duda', means: 'the doubt, the question', say: 'lah DOO-dah' },
      { term: 'averiguar', means: 'to find out', say: 'ah-beh-ree-GWAHR' },
      { term: 'reservar', means: 'to book, to reserve', say: 'rreh-sehr-BAHR' },
      { term: 'encargarse de', means: 'to take charge of', say: 'ehn-kahr-GAHR-seh deh' },
      { term: 'quedamos en', means: 'we agree to', say: 'keh-DAH-mohs ehn' },
      { term: 'la sala', means: 'the room, the hall', say: 'lah SAH-lah' },
    ],
    homework: {
      deed: 'Write an agenda, three action items and minutes for a real small meeting',
      how: '1. Pick a real small group: your family, a club, a study group or housemates. 2. Write a four-line agenda in Spanish. 3. Hold a ten-minute meeting, in English or Spanish, and in it propose one thing using propongo que… or sugiero que…. 4. Write minutes in Spanish: date, who came, one decision, and three action items with who, what and when in the future. 5. Send or show the minutes to the group, and keep a copy.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'span202-12',
    title: 'On the phone: appointments and knowing your limit',
    minutes: 14,
    goals: [
      'Answer the phone, take a name and a number, and confirm an appointment by reading it back',
      'Ask a caller to slow down, repeat or spell something',
      'Know when conversational Spanish is not enough and a qualified interpreter is needed',
    ],
    steps: [
      {
        say: '¡Buenas tardes! The phone is the hardest place to use a second language. You cannot see a face, so you must ask more and guess less.',
        board: {
          title: 'SPAN 202 · Lesson 12: On the phone',
          lines: [
            'The case: answering at a small clinic’s front desk',
            'The tools: a calendar, a phone, read-back',
            'The standard: privacy, and knowing your limit',
            'The result: a handoff message',
          ],
        },
      },
      { say: 'The case. You answer the phone at a small clinic’s front desk. Your job is scheduling. You are not a nurse, and you do not give medical advice.' },
      {
        say: 'Answer clearly and slowly, then help. Keep a few rescue phrases beside the phone: repeat, slow down, spell.',
        board: {
          title: 'Contestar',
          lines: [
            'Clínica Sol, buenas tardes. Le habla Ana.',
            '¿En qué puedo ayudarle?',
            '¿Podría repetirlo, por favor?',
            '¿Podría hablar más despacio, por favor?',
          ],
        },
      },
      { phrase: { text: 'Clínica Sol, buenas tardes. Le habla Ana.', say: 'KLEE-nee-kah sohl, BWEH-nahs TAHR-dehs. leh AH-blah AH-nah', means: 'Sol Clinic, good afternoon. This is Ana speaking.' } },
      { say: 'Names are the hardest part. Ask for the spelling: “¿Podría deletrear su apellido, por favor?” Then read each letter back, slowly.' },
      { phrase: { text: '¿Podría deletrear su apellido, por favor?', say: 'poh-DREE-ah deh-leh-treh-AHR soo ah-peh-YEE-doh, pohr fah-BOHR', means: 'Could you spell your last name, please?' } },
      {
        say: 'Always read back what you wrote: name, day, time and phone number. Say numbers digit by digit and end with a question.',
        board: {
          title: 'Repetir y confirmar',
          lines: [
            'Nombre: Pérez. ¿P-E-R-E-Z?',
            'El jueves, 14 de mayo, a las tres y media.',
            'Teléfono: cinco, cinco, cinco, uno, dos…',
            '¿Es correcto?',
          ],
        },
      },
      {
        check: {
          ask: 'What is the safest way to check a phone number you heard?',
          replies: ['Write it and hope it is right', 'Guess the last digit', 'Read it back digit by digit and ask “¿Es correcto?”'],
          right: 2,
          why: 'Reading it back lets the caller correct you right away. Numbers are easy to mishear on the phone, and a wrong digit means a lost patient.',
        },
      },
      { say: 'To confirm an appointment, mix the present and the future. “Le llamo para confirmar su cita.” “La esperamos el jueves.”' },
      { phrase: { text: 'Le llamo para confirmar su cita.', say: 'leh YAH-moh PAH-rah kohn-feer-MAHR soo SEE-tah', means: 'I am calling to confirm your appointment.' } },
      { speak: { text: 'La esperamos el jueves a las tres y media.', say: 'lah ehs-peh-RAH-mohs ehl HWEH-behs ah lahs trehs ee MEH-dyah', means: 'We will expect you on Thursday at three thirty.' } },
      {
        say: 'Now the limit. Your Spanish is good for scheduling, directions and simple questions. It is not good enough for medical, legal or safety talk.',
        board: {
          title: 'Cuándo pedir un intérprete',
          lines: [
            'Health, legal, money or safety details matter.',
            'You are not sure you understood.',
            'The caller asks for one.',
            'Say: Voy a conseguir un intérprete.',
          ],
        },
      },
      { say: 'Many U.S. clinics, schools and offices have a phone interpreter service or a trained staff interpreter. Ask which one yours uses before you need it.' },
      { say: 'A friendly bilingual coworker is not a trained interpreter. Interpreting takes training, and a small mistake in a medical setting can do harm.' },
      {
        check: {
          ask: 'A caller starts describing chest pain in Spanish. What should you do?',
          replies: ['Tell her what to take, in your best Spanish', 'Follow your workplace’s emergency steps and get an interpreter now', 'Ask her to call back tomorrow'],
          right: 1,
          why: 'You are not a clinician. Chest pain is urgent, so use your office’s emergency steps (in the U.S. that can mean calling 911) and bring in an interpreter. Waiting a day is unsafe.',
        },
      },
      { phrase: { text: 'Un momento, voy a conseguir un intérprete.', say: 'oon moh-MEHN-toh, boy ah kohn-seh-GEER oon een-TEHR-preh-teh', means: 'One moment, I am going to get an interpreter.' } },
      { say: 'Privacy holds on the phone too. Before giving details, confirm who is calling by your office’s rules: “Por su seguridad, necesito confirmar…”' },
      {
        lab: {
          title: 'Three calls at the front desk',
          at: 1,
          intro: 'Come over to the newsstand. Don Anselmo’s brass telephone is ringing, and he waves you over: three calls are waiting.',
          steps: [
            { do: 'Answer the first call', see: 'A woman says quickly: “Buenas tardes, quiero cambiar mi cita del jueves. Mi apellido es Villalobos.” The name is long and you only caught “Villa.”' },
            {
              do: 'Get the name right',
              ask: 'What do you say?',
              replies: ['Perdone, ¿podría deletrear su apellido, por favor?', 'Villa… ¿Wilson?', 'No entiendo, adiós.'],
              right: 0,
              why: 'Asking for the spelling is polite and fixes the problem. Guessing a name or hanging up helps nobody.',
            },
            { do: 'Take the second call', see: 'A man talks very fast about his appointment. You catch only “mañana” and “cita.”' },
            {
              do: 'Slow him down',
              ask: 'Which request is the most polite?',
              replies: ['¿Podría hablar más despacio, por favor?', 'Habla más despacio.', 'Más lento, ya.'],
              right: 0,
              why: 'Podría with por favor uses usted and sounds respectful. The others are commands, which sound rude on a first call.',
            },
            {
              do: 'Take the third call',
              ask: 'A caller starts explaining a long medical problem. What do you do?',
              replies: ['Try to translate it all yourself', 'Say you will get an interpreter, then follow your office’s steps', 'Tell him it is probably nothing'],
              right: 1,
              why: 'Medical details need a qualified interpreter, and you must never guess or reassure. Say “Un momento, voy a conseguir un intérprete” and follow your rules.',
            },
          ],
          record: 'Write a short handoff message for a coworker about one of these calls: who called, what they need and what happens next.',
          after: 'Ask, read back, and call for help when it matters. That is how a careful person works with two languages.',
        },
      },
      {
        say: 'The call ends with a message for the next person. Keep it short, specific and free of guesses. This one is in English for a coworker.',
        board: {
          title: 'A handoff message',
          lines: [
            'Mrs. Pérez called at 2:40 PM, (555) 0142.',
            'Wants to move Thursday 3:30 to next week.',
            'Prefers Spanish. Interpreter needed for clinical questions.',
            'Please call back by 5 PM.',
          ],
        },
      },
      { translate: { ask: 'Write in Spanish: Could you spell your last name, please?', accept: ['¿Podría deletrear su apellido, por favor?', '¿Podría deletrearme su apellido, por favor?', '¿Me podría deletrear su apellido, por favor?', '¿Podría deletrear su apellido?'], hint: 'podría + deletrear + su apellido' } },
      { translate: { ask: 'Write in Spanish: I am calling to confirm your appointment on Thursday.', accept: ['Le llamo para confirmar su cita del jueves.', 'Le llamo para confirmar su cita el jueves.', 'Llamo para confirmar su cita del jueves.', 'Le llamo para confirmarle su cita del jueves.'], hint: 'le llamo para + confirmar + su cita' } },
      {
        listen: {
          text: 'Su cita es el martes a las diez y cuarto. Por favor, llegue diez minutos antes.',
          ask: 'When is the appointment, and what should the person do?',
          replies: ['Tuesday at 10:15; arrive ten minutes early', 'Tuesday at 10:45; bring a form', 'Thursday at 10:15; call back'],
          right: 0,
          why: 'El martes a las diez y cuarto is Tuesday at 10:15, and llegue diez minutos antes is “arrive ten minutes early.”',
        },
      },
      { speak: { text: '¿Podría hablar más despacio, por favor?', say: 'poh-DREE-ah ah-BLAHR mahs dehs-PAH-syoh, pohr fah-BOHR', means: 'Could you speak more slowly, please?' } },
      { speak: { text: 'Por su seguridad, necesito confirmar su fecha de nacimiento.', say: 'pohr soo seh-goo-ree-DAHD, neh-seh-SEE-toh kohn-feer-MAHR soo FEH-chah deh nah-see-MYEHN-toh', means: 'For your security, I need to confirm your date of birth.' } },
      { phrase: { text: '¿Es correcto?', say: 'ehs koh-RREHK-toh', means: 'Is that correct?' } },
      {
        explain: {
          ask: 'Explain when you should bring in an interpreter instead of using your own Spanish, and why.',
          look: ['interpreter', 'medical', 'guess'],
          model: 'When health, legal, money or safety details matter, or I am not sure I understood, I get a trained interpreter. Conversational Spanish is not enough, and guessing can cause harm.',
        },
      },
      { pause: '¿Preguntas? Any questions about taking a call, reading details back, or when to bring in an interpreter? Ask me — hold V to talk, or type it.' },
      { say: 'Knowing your limit is a skill, not a weakness. Employers trust the person who says “let me get help” far more than the one who guesses.' },
    ],
    recap: [
      'Answer, ask for the spelling (¿podría deletrear su apellido?), and read back name, day, time and number: ¿es correcto?',
      'Rescue phrases: ¿podría repetirlo? ¿podría hablar más despacio, por favor?',
      'Conversational Spanish suits scheduling and simple questions. For medical, legal or safety talk, bring in a qualified interpreter.',
      'Protect privacy by your office’s rules, and end with a short handoff message: who, what, what next.',
    ],
    words: [
      { term: 'la clínica', means: 'the clinic', say: 'lah KLEE-nee-kah' },
      { term: 'la cita', means: 'the appointment', say: 'lah SEE-tah' },
      { term: 'confirmar', means: 'to confirm', say: 'kohn-feer-MAHR' },
      { term: 'deletrear', means: 'to spell', say: 'deh-leh-treh-AHR' },
      { term: 'el apellido', means: 'the last name', say: 'ehl ah-peh-YEE-doh' },
      { term: 'repetir', means: 'to repeat', say: 'rreh-peh-TEER' },
      { term: 'el intérprete', means: 'the interpreter', say: 'ehl een-TEHR-preh-teh' },
      { term: 'conseguir', means: 'to get, to obtain', say: 'kohn-seh-GEER' },
      { term: 'la fecha de nacimiento', means: 'the date of birth', say: 'lah FEH-chah deh nah-see-MYEHN-toh' },
      { term: 'la seguridad', means: 'safety, security', say: 'lah seh-goo-ree-DAHD' },
      { term: 'llegar', means: 'to arrive', say: 'yeh-GAHR' },
      { term: 'cambiar', means: 'to change, to move', say: 'kahm-BYAHR' },
    ],
    homework: {
      deed: 'Write a phone script card and find a real place’s language-help page',
      how: '1. Write a five-line phone script in Spanish: an answer, a request to spell a name, a read-back, an appointment confirmation, and a rescue phrase for slowing down. 2. Practice it aloud with a friend or a recording until it is smooth. 3. Spell your own full name in Spanish letter names aloud and record it. 4. Open the website of a real hospital, clinic or school near you and find its page on language help or interpreter services. 5. Write two lines on what it offers, and keep the script, the recording and the note.',
    },
  },
  // ──────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'span202-13',
    title: 'Plan your talk: topic, three parts and a listener',
    minutes: 13,
    goals: [
      'Choose a topic you can really talk about for three minutes in Spanish',
      'Outline the talk in three parts: what you think, what you will do, what you hope',
      'Line up a real listener and set four dates for the project',
    ],
    steps: [
      {
        say: '¡Buenas tardes! This is the last unit, and it is yours. You will make one real thing: a three-minute talk in Spanish, recorded, checked and kept.',
        board: {
          title: 'SPAN 202 · Lesson 13: Plan your talk',
          lines: [
            'The project: a three-minute Spanish talk',
            'Four sittings: plan, record, check, finish',
            'Today: topic, outline, word bank, a listener',
            'It is yours to keep, and to show',
          ],
        },
      },
      {
        say: 'Your talk has three parts, and they are the three things this class taught: an opinion, a plan and a wish. About three hundred words in all.',
        board: {
          title: 'Las tres partes',
          lines: [
            '1. Lo que pienso: creo que … porque … además …',
            '2. Lo que haré: el sábado haré …; si …, …',
            '3. Lo que espero: espero que …; me gustaría …',
            'Una frase para empezar y una para terminar',
          ],
        },
      },
      { say: 'A calm learner says roughly a hundred words a minute. So three hundred words is near three minutes. Time yourself, and aim a little under.' },
      { say: 'Choose your topic with three tests. Do you have a real view? Do you know the words for it? Could you say something true about it in three parts?' },
      {
        check: {
          ask: 'Which topic is best for a first three-minute talk in Spanish?',
          replies: ['The causes of world politics', 'Why my town needs more bike lanes', 'Everything about my life'],
          right: 1,
          why: 'It is small, you can hold a real opinion, you know the words, and it fits the three parts. The other two are too big for three minutes.',
        },
      },
      { phrase: { text: 'Hoy quiero hablar de mi ciudad.', say: 'oy KYEH-roh ah-BLAHR deh mee syoo-DAHD', means: 'Today I want to talk about my city.' } },
      {
        say: 'Now sketch the outline in notes, not sentences. Notes keep you from reading a script word for word later, which sounds stiff.',
        board: {
          title: 'El esquema',
          lines: [
            'Inicio: Hoy quiero hablar de …',
            'Opinión: creo que … / razón 1 / razón 2',
            'Plan: el sábado … / si …, …',
            'Deseo: espero que … / me gustaría …',
            'Final: Muchas gracias por escucharme.',
          ],
        },
      },
      { speak: { text: 'Primero, voy a decir lo que pienso.', say: 'pree-MEH-roh, boy ah deh-SEER loh keh PYEHN-soh', means: 'First, I am going to say what I think.' } },
      {
        say: 'Next, a word bank. List fifteen words or phrases you will need, and check each in a dictionary page. Few things hurt a talk like a guessed word.',
        board: {
          title: 'El banco de palabras',
          lines: [
            'Quince palabras o frases que necesitas.',
            'Compruébalas en un diccionario.',
            'Escribe el artículo: el tráfico, la bici.',
            'Añade dos conectores: además, por eso.',
          ],
        },
      },
      { say: 'Use the sentences you know. Do not write it all in English and translate it word by word. A simple correct sentence beats a fancy broken one.' },
      { phrase: { text: 'Por último, espero que más gente participe.', say: 'pohr OOL-tee-moh, ehs-PEH-roh keh mahs HEHN-teh pahr-tee-SEE-peh', means: 'Lastly, I hope more people take part.' } },
      { say: 'Now find a real listener: a language-exchange partner, a teacher, a Spanish-speaking friend, or a conversation group at a library or college.' },
      { say: 'Be careful with strangers online. Use first names only, keep to the platform’s rules, and never share your address, your ID or money details.' },
      {
        check: {
          ask: 'An online language partner asks for your home address “to send a book.” What do you do?',
          replies: ['Give it, since they are friendly', 'Send a photo of your ID too', 'Keep to your first name, give no private details, and say you prefer to chat only'],
          right: 2,
          why: 'A real language partner needs your voice and your time, not your address. Keep private details to yourself, and leave the chat if someone presses you.',
        },
      },
      { say: 'Finally, set four dates in your calendar for the four sittings, in Spanish and in the future: “El sábado escribiré el guion.” A date is a promise.' },
      {
        lab: {
          title: 'Choosing the topic',
          at: 2,
          intro: 'Come to the tertulia table. Rosalía has three topic cards face up, and she wants you to pick the right one for your first talk.',
          steps: [
            { do: 'Read the first card', see: '“La política mundial.” Rosalía shrugs: “Es un tema enorme. ¿Tienes tiempo para todo?” (It is an enormous topic. Do you have time for all of it?)' },
            { do: 'Read the second card', see: '“Más tiempo libre para los estudiantes.” You have a real opinion on that, and you know the words: tiempo, libre, estudiar, cansado.' },
            {
              do: 'Test the card',
              ask: 'Which test does the second card pass that the first one fails?',
              replies: ['It is longer to read', 'You have a real view and can talk about it in three minutes', 'It has more difficult verbs'],
              right: 1,
              why: 'A good first topic is small, personal and within your words. A huge topic cannot fit three minutes, and difficulty is no virtue here.',
            },
            { do: 'Sketch three notes', see: 'You write: “Opinión: creo que necesitamos más tiempo libre porque … Plan: el sábado hablaré con … Deseo: espero que la escuela …” Rosalía smiles: “Buen esquema.”' },
            {
              do: 'Ask a listener',
              ask: 'Rosalía says she will listen. Which request is polite and clear?',
              replies: ['¿Podrías escuchar mi charla y darme tu opinión?', 'Escucha mi charla.', 'Necesito que me escuches ya.'],
              right: 0,
              why: 'Podrías with a clear task is polite and friendly (tú, since Rosalía is a friend). The other two are an order and a demand.',
            },
          ],
          record: 'Write your topic in one line, then your three parts in one line each, in Spanish.',
          after: 'A small topic, three notes and a listener. That is a plan, and a plan makes the next three sittings easy.',
        },
      },
      { translate: { ask: 'Write in Spanish: Today I want to talk about my city.', accept: ['Hoy quiero hablar de mi ciudad.', 'Hoy quiero hablar sobre mi ciudad.', 'Hoy quiero hablarles de mi ciudad.'], hint: 'hoy quiero hablar + de' } },
      { translate: { ask: 'Write in Spanish: Could you listen to my talk and give me your opinion?', accept: ['¿Podrías escuchar mi charla y darme tu opinión?', '¿Podría escuchar mi charla y darme su opinión?', '¿Me podrías escuchar y darme tu opinión?', '¿Podrías escuchar mi charla y decirme tu opinión?'], hint: 'podrías + escuchar + darme tu opinión' } },
      {
        listen: {
          text: 'Primero, lo que pienso; después, lo que haré; por último, lo que espero.',
          ask: 'In what order will the speaker go?',
          replies: ['Hope, opinion, plan', 'Plan, hope, opinion', 'Opinion, plan, hope'],
          right: 2,
          why: 'Primero is what I think (opinion), después is what I will do (plan), and por último is what I hope. The order is the same as our three parts.',
        },
      },
      { phrase: { text: 'El sábado escribiré el guion.', say: 'ehl SAH-bah-doh ehs-kree-bee-REH ehl GYOHN', means: 'On Saturday I will write the script.' } },
      { say: 'If you feel nervous, that is normal, and it fades. Everyone who speaks a second language in public has felt it. Start small and start soon.' },
      { speak: { text: 'El sábado escribiré el guion.', say: 'ehl SAH-bah-doh ehs-kree-bee-REH ehl GYOHN', means: 'On Saturday I will write the script.' } },
      { speak: { text: 'Muchas gracias por escucharme.', say: 'MOO-chahs GRAH-syahs pohr ehs-koo-CHAHR-meh', means: 'Thank you very much for listening to me.' } },
      { phrase: { text: 'Mi tema es el tiempo libre.', say: 'mee TEH-mah ehs ehl TYEHM-poh LEE-breh', means: 'My topic is free time.' } },
      {
        note: {
          prompt: 'Write your topic and your three parts in one line each, in your own words. This is your project’s plan.',
          example: 'Tema: más tiempo libre · Opinión: creo que … · Plan: el sábado … · Deseo: espero que …',
        },
      },
      { pause: '¿Preguntas? Any questions about choosing a topic, the three parts, or finding a listener? Ask me — hold V to talk, or type it.' },
      { say: 'Your homework today is the plan itself, with your listener and four dates. After this, every step is easier, because you have a map.' },
    ],
    recap: [
      'The project is a three-minute Spanish talk in three parts: lo que pienso (opinion), lo que haré (plan), lo que espero (wish). About 300 words.',
      'Pick a small topic you have a real view on, whose words you know. Sketch notes, not sentences, and build a word bank of fifteen words.',
      'Find a real listener, and stay safe with strangers online: first names only, no private details.',
      'Put four dates in your calendar for the four sittings, written in the future.',
    ],
    words: [
      { term: 'la charla', means: 'the talk', say: 'lah CHAR-lah' },
      { term: 'el guion', means: 'the script', say: 'ehl GYOHN' },
      { term: 'el tema', means: 'the topic', say: 'ehl TEH-mah' },
      { term: 'el esquema', means: 'the outline', say: 'ehl ehs-KEH-mah' },
      { term: 'el inicio', means: 'the beginning', say: 'ehl ee-NEE-syoh' },
      { term: 'el final', means: 'the end', say: 'ehl fee-NAHL' },
      { term: 'primero', means: 'first', say: 'pree-MEH-roh' },
      { term: 'después', means: 'after, then', say: 'dehs-PWEHS' },
      { term: 'por último', means: 'lastly', say: 'pohr OOL-tee-moh' },
      { term: 'escuchar', means: 'to listen', say: 'ehs-koo-CHAHR' },
      { term: 'participar', means: 'to take part', say: 'pahr-tee-see-PAHR' },
      { term: 'el tiempo libre', means: 'free time', say: 'ehl TYEHM-poh LEE-breh' },
    ],
    homework: {
      deed: 'Plan your Spanish talk: topic, outline, word bank and a listener',
      how: '1. Pick a topic you really have a view on and can say in three parts. 2. Write a one-page outline in Spanish notes: a start line, your opinion with two reasons, your plan with one si sentence, your wish with espero que, and an ending. 3. Make a word bank of fifteen words and check each in a dictionary page. 4. Choose a real listener and send them a polite message with ¿podrías escuchar mi charla…? 5. Put four dates in your calendar for the four sittings. 6. Keep the outline, the word bank and the message you sent.',
      link: 'https://www.spanishdict.com',
    },
  },

  // ──────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'span202-14',
    title: 'Write and record your first take',
    minutes: 14,
    goals: [
      'Write a talk of about 250 words from sentences you really know',
      'Record a clear first take on a phone',
      'Listen back and mark your slips by kind',
    ],
    steps: [
      {
        say: '¡Buenas noches! Today you do the project. You write the script, you record it, and you do it badly on purpose. A first take is for finding the work.',
        board: {
          title: 'SPAN 202 · Lesson 14: Write and record',
          lines: [
            'Write about 250 words from your outline',
            'Use sentences you really know',
            'Record on a phone, calmly',
            'Listen back and mark the slips',
          ],
        },
      },
      {
        say: 'Here is a short model of the three parts. Yours will be longer, but the shape is the same, and every sentence uses something from this class.',
        board: {
          title: 'Un modelo corto',
          lines: [
            'Hoy quiero hablar de mi ciudad.',
            'Creo que necesitamos más carriles bici porque hay mucho tráfico.',
            'Por eso, el sábado hablaré con mi vecino.',
            'Espero que la ciudad escuche a los estudiantes.',
            'Me gustaría ver más bicicletas. Muchas gracias.',
          ],
        },
      },
      {
        check: {
          ask: 'Which is the better way to write your script?',
          replies: ['Write it all in English and translate word by word', 'Write it in Spanish from sentences you already know', 'Copy a text from a website'],
          right: 1,
          why: 'Your own simple sentences are correct and sound like you. Word-by-word translation breaks grammar, and copying a text is not your talk.',
        },
      },
      { phrase: { text: 'Mi primer punto es que es barato.', say: 'mee pree-MEHR POON-toh ehs keh ehs bah-RAH-toh', means: 'My first point is that it is cheap.' } },
      { say: 'Link your points. A few set phrases make a talk sound planned: mi primer punto es que, un ejemplo es, por eso, para terminar.' },
      { phrase: { text: 'Un ejemplo es mi hermana, que va en bici.', say: 'oon eh-HEHM-ploh ehs mee ehr-MAH-nah, keh bah ehn BEE-see', means: 'An example is my sister, who goes by bike.' } },
      { phrase: { text: 'Por eso mi plan es hablar con mi vecino.', say: 'pohr EH-soh mee plahn ehs ah-BLAHR kohn mee beh-SEE-noh', means: 'That is why my plan is to talk to my neighbor.' } },
      { phrase: { text: 'Me gustaría ver más bicicletas en la calle.', say: 'meh goos-tah-REE-ah behr mahs bee-see-KLEH-tahs ehn lah KAH-yeh', means: 'I would like to see more bicycles in the street.' } },
      { say: 'Keep each sentence short. One idea, one verb. Short sentences are easier to say, easier to check, and easier for a listener to follow.' },
      {
        say: 'Mix the tenses on purpose. The opinion is in the present, the plan in the future, and the wish in the subjunctive. Check you have all three.',
        board: {
          title: 'Revisa los tiempos',
          lines: [
            'Opinión: presente (creo que es …)',
            'Plan: futuro (hablaré, saldremos) · si + presente',
            'Deseo: subjuntivo (espero que escuche)',
            'Cortesía: condicional (me gustaría …)',
          ],
        },
      },
      { speak: { text: 'Para terminar, espero que más gente participe.', say: 'PAH-rah tehr-mee-NAHR, ehs-PEH-roh keh mahs HEHN-teh pahr-tee-SEE-peh', means: 'To finish, I hope more people take part.' } },
      {
        say: 'Now record. Use your phone’s voice memo or video app. Find a quiet room and hold the phone about a hand’s width from your mouth.',
        board: {
          title: 'Grabar bien',
          lines: [
            'Una habitación tranquila.',
            'El teléfono a un palmo de la boca.',
            'Un poco más despacio de lo normal.',
            'Pausa en cada coma. Respira.',
          ],
        },
      },
      { say: 'Do two practice reads aloud first, then record once. Keep going if you stumble. A real talk does not stop for every slip.' },
      { say: 'Keep your own voice. The five Spanish vowels are short and pure, and the stress falls where the accent mark or the ending tells you.' },
      { speak: { text: 'Un ejemplo es mi hermana, que va en bici.', say: 'oon eh-HEHM-ploh ehs mee ehr-MAH-nah, keh bah ehn BEE-see', means: 'An example is my sister, who goes by bike.' } },
      {
        check: {
          ask: 'You finished your first take and heard a few slips. What now?',
          replies: ['Delete it and start over without listening', 'Post it publicly right away', 'Listen once with the script and mark the slips'],
          right: 2,
          why: 'The first take is data. Listening with the script shows you which slips are real. Deleting it throws that away, and posting it first skips the fixing.',
        },
      },
      {
        say: 'Mark the slips with three colors or symbols: stumbles (you hesitated), word slips (a wrong word) and mood slips (a tense or subjunctive mistake).',
        board: {
          title: 'Tres tipos de error',
          lines: [
            'Tropiezo: dudaste o te paraste.',
            'Palabra: una palabra equivocada o inventada.',
            'Modo o tiempo: indicativo, futuro, subjuntivo.',
            'Cuéntalos: ¿cuántos de cada tipo?',
          ],
        },
      },
      {
        lab: {
          title: 'Building the talk',
          at: 0,
          intro: 'Come over to the demonstration table. Sentence cards lie in rows, and your job is to build one good talk from them, rejecting the weak ones.',
          steps: [
            { do: 'Choose the opening', see: 'Two cards lie side by side. One says: “Hoy quiero hablar de mi ciudad.” The other: “Yo hablar de ciudad hoy.”' },
            {
              do: 'Pick the better card',
              ask: 'Which card should open the talk?',
              replies: ['Yo hablar de ciudad hoy.', 'Hoy quiero hablar de mi ciudad.', 'Hablo ciudad hoy.'],
              right: 1,
              why: 'The second is correct, clear and natural. The others drop the verb quiero or the preposition, so they sound broken.',
            },
            { do: 'Choose the plan', see: 'Two cards for part two: “Si lloverá, hablaré con mi vecino.” and “Si llueve, hablaré con mi vecino.”' },
            {
              do: 'Pick the plan card',
              ask: 'Which one keeps the grammar of this class?',
              replies: ['Si llueve, hablaré con mi vecino.', 'Si lloverá, hablaré con mi vecino.', 'Si llueva, hablaré con mi vecino.'],
              right: 0,
              why: 'After si, a likely future takes the present: llueve. The future belongs in the other half of the sentence.',
            },
            {
              do: 'Choose the wish',
              ask: 'Which card is right for “I hope the city listens to students”?',
              replies: ['Espero que la ciudad escucha a los estudiantes.', 'Espero que la ciudad escuche a los estudiantes.', 'Espero que la ciudad escuchará a los estudiantes.'],
              right: 1,
              why: 'Espero que takes the subjunctive: escuche (-ar verb, so e). The indicative and future do not follow espero que.',
            },
          ],
          record: 'Write the opening and one sentence for each of the three parts of your own talk, checked against the tenses board.',
          after: 'Good scripts are just good sentences in a good order. Keep the ones that pass your checks and throw away the rest.',
        },
      },
      { translate: { ask: 'Write in Spanish: For example, my sister goes to work by bike.', accept: ['Por ejemplo, mi hermana va al trabajo en bici.', 'Por ejemplo, mi hermana va a trabajar en bici.', 'Un ejemplo es mi hermana, que va al trabajo en bici.', 'Por ejemplo, mi hermana va al trabajo en bicicleta.'], hint: 'por ejemplo + ir al trabajo en bici' } },
      { translate: { ask: 'Write in Spanish: To finish, I hope more people take part.', accept: ['Para terminar, espero que más gente participe.', 'Para terminar, espero que participe más gente.', 'Para concluir, espero que más gente participe.', 'Por último, espero que más gente participe.'], hint: 'espero que + the subjunctive of participar' } },
      {
        listen: {
          text: 'Mi primer punto es que ir en bici es barato. Mi segundo punto es que es sano.',
          ask: 'What is the second point?',
          replies: ['It is cheap', 'It is fast', 'It is healthy'],
          right: 2,
          why: 'Mi segundo punto es que es sano: the second point is that it is healthy. Barato (cheap) was the first point.',
        },
      },
      {
        explain: {
          ask: 'Explain how you organize a three-minute talk in Spanish, in your own words.',
          look: ['opinion', 'plan', 'wish'],
          model: 'Three parts: what I think (an opinion with reasons), what I will do (the future, with si), and what I hope (espero que). A short start and a thank-you at the end, about 300 words.',
        },
      },
      { pause: '¿Preguntas? Any questions about writing the script, recording it, or marking your slips? Ask me — hold V to talk, or type it.' },
      { say: 'If a sentence is hard to say, it is usually hard to follow. Rewrite it shorter now, while the script is still cheap to change.' },
      { say: 'Read the script once for sound only, ignoring the meaning. Your tongue learns the rhythm, and the hard words stop being hard.' },
      { speak: { text: 'Por eso mi plan es hablar con mi vecino.', say: 'pohr EH-soh mee plahn ehs ah-BLAHR kohn mee beh-SEE-noh', means: 'That is why my plan is to talk to my neighbor.' } },
      { say: 'Do not wait until it is perfect. A rough first take done today is worth more than a perfect one you never record.' },
    ],
    recap: [
      'Write about 250 words from sentences you know: short, one idea each, linked with mi primer punto es que…, por eso, para terminar.',
      'Check you have an opinion (present), a plan (future, si + present) and a wish (subjunctive), plus a polite me gustaría.',
      'Record on a phone in a quiet room, a little slower than normal, and keep going through slips.',
      'Listen back with the script and mark slips by kind: stumbles, wrong words, tense or mood.',
    ],
    words: [
      { term: 'el ejemplo', means: 'the example', say: 'ehl eh-HEHM-ploh' },
      { term: 'por ejemplo', means: 'for example', say: 'pohr eh-HEHM-ploh' },
      { term: 'el punto', means: 'the point', say: 'ehl POON-toh' },
      { term: 'grabar', means: 'to record', say: 'grah-BAHR' },
      { term: 'la grabación', means: 'the recording', say: 'lah grah-bah-SYOHN' },
      { term: 'despacio', means: 'slowly', say: 'dehs-PAH-syoh' },
      { term: 'la pausa', means: 'the pause', say: 'lah POW-sah' },
      { term: 'el error', means: 'the mistake', say: 'ehl eh-RROHR' },
      { term: 'para terminar', means: 'to finish', say: 'PAH-rah tehr-mee-NAHR' },
      { term: 'el vecino', means: 'the neighbor', say: 'ehl beh-SEE-noh' },
      { term: 'sano', means: 'healthy', say: 'SAH-noh' },
      { term: 'tranquilo', means: 'quiet, calm', say: 'trahn-KEE-loh' },
    ],
    homework: {
      deed: 'Write a 250-word Spanish script and record your first take',
      how: '1. Turn your outline into a script of about 250 words from sentences you know, with the opinion, the plan and the wish. 2. Check the tenses with the board: present, future with si, subjunctive after espero que, one me gustaría. 3. Read it aloud twice, then record it once on your phone in a quiet room, a little slower than normal. 4. Listen back with the script and mark the slips in three kinds: stumbles, wrong words, tense or mood. 5. Count each kind and keep the script, the recording and your marks.',
      link: 'https://www.spanishdict.com',
    },
  },

  // ──────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'span202-15',
    title: 'Check your talk and fix what matters most',
    minutes: 14,
    goals: [
      'Check a script against the big mistakes of this class, in order of importance',
      'Ask a real listener for feedback and take it well',
      'Fix the top three problems and record a second take',
    ],
    steps: [
      {
        say: '¡Buenas tardes! You have a script and a first take. Today you make them better, and the skill is choosing what to fix first.',
        board: {
          title: 'SPAN 202 · Lesson 15: Check and improve',
          lines: [
            'Fix the most important things first',
            'A checklist from this class',
            'Feedback from a real listener',
            'A second take, and a comparison',
          ],
        },
      },
      {
        say: 'Do not try to fix everything. Fix in order: what blocks understanding, then tense and mood slips, then accents and sound, then style.',
        board: {
          title: 'Primero lo más importante',
          lines: [
            '1. Lo que no se entiende (verbo o palabra que falta)',
            '2. Tiempo y modo (futuro, subjuntivo, si)',
            '3. Acentos y pronunciación',
            '4. Estilo: frases más cortas, más variedad',
          ],
        },
      },
      {
        check: {
          ask: 'Your draft has one sentence with no verb, which confuses a reader, and one missing accent. Which first?',
          replies: ['The missing accent', 'The sentence with no verb', 'Neither, they are the same'],
          right: 1,
          why: 'A reader who cannot understand a sentence loses the whole point, while a missing accent rarely blocks meaning. Fix understanding first.',
        },
      },
      {
        say: 'Use the class as your checklist. Each line is a mistake people really make. Run your script through all six.',
        board: {
          title: 'Lista de revisión',
          lines: [
            '¿Creo que + indicativo? ¿No creo que + subjuntivo?',
            '¿Futuro con raíz y acento? ¿Si + presente?',
            '¿Espero que, quiero que + subjuntivo?',
            '¿Un solo registro, tú o usted?',
            '¿Porque / por qué y los acentos?',
          ],
        },
      },
      {
        check: {
          ask: 'Complete: “No creo que ___ verdad.”',
          replies: ['es', 'será', 'sea'],
          right: 2,
          why: 'No creo que expresses doubt, so the subjunctive: sea. Es is the indicative and será is the future, and neither follows no creo que.',
        },
      },
      { phrase: { text: 'No creo que sea verdad.', say: 'noh KREH-oh keh SEH-ah behr-DAHD', means: 'I do not think it is true.' } },
      { say: 'Verify with two sources: a dictionary page and a conjugation page. A translation tool can help, but it can be wrong, so never trust just one.' },
      { say: 'Now get feedback from your listener. Ask for a little: two things that work and one thing to improve. Too much feedback at once buries you.' },
      { phrase: { text: '¿Qué puedo mejorar?', say: 'keh PWEH-doh meh-hoh-RAHR', means: 'What can I improve?' } },
      {
        say: 'Take feedback well. Thank the person, write down what they said, and ask for an example. Do not argue each point; you need not agree with all of it.',
        board: {
          title: 'Recibir comentarios',
          lines: [
            'Gracias por tus comentarios.',
            '¿Podrías darme un ejemplo?',
            'Tienes razón; lo corregiré.',
            'Voy a probarlo en mi segunda grabación.',
          ],
        },
      },
      { speak: { text: 'Gracias por tus comentarios.', say: 'GRAH-syahs pohr toos koh-mehn-TAH-ryohs', means: 'Thank you for your comments.' } },
      {
        check: {
          ask: 'Your listener says your plan sentences are hard to follow. How do you respond?',
          replies: ['Say thanks, write it down and ask for an example', 'Explain why each sentence is fine', 'Ignore it, since you disagree'],
          right: 0,
          why: 'Thanks, a note and an example turn a vague comment into a fix. Arguing or ignoring wastes the one thing a listener can give you.',
        },
      },
      { say: 'Then fix your top three problems only, and record again. Compare the two takes and count the stumbles and slips. A drop is real progress.' },
      { phrase: { text: 'Voy a probarlo en mi segunda grabación.', say: 'boy ah proh-BAHR-loh ehn mee seh-GOON-dah grah-bah-SYOHN', means: 'I am going to try it in my second take.' } },
      {
        lab: {
          title: 'The red pencil',
          at: 0,
          intro: 'Come over to the demonstration table. A student’s draft lies there under a red pencil, and your job is to fix its three worst sentences.',
          steps: [
            { do: 'Read the first line', see: 'The draft says: “No creo que es verdad que el tráfico es un problema.” The pencil hovers above the first verb.' },
            {
              do: 'Fix the first slip',
              ask: 'Which version is right?',
              replies: ['No creo que sea verdad que el tráfico es un problema.', 'No creo que es verdad que el tráfico sea un problema.', 'No creo que sea verdad que el tráfico sea un problema.'],
              right: 2,
              why: 'The doubt in no creo que reaches both clauses: sea verdad and then el tráfico sea un problema, both in the subjunctive. The other two fix only one of the two verbs.',
            },
            { do: 'Read the second line', see: 'The draft says: “Si lloverá el sábado, saldremos temprano.”' },
            {
              do: 'Fix the second slip',
              ask: 'Which version is right?',
              replies: ['Si llueve el sábado, saldremos temprano.', 'Si lloviera el sábado, saldremos temprano.', 'Si lloverá el sábado, saldríamos temprano.'],
              right: 0,
              why: 'After si, a likely future takes the present: llueve. The future saldremos stays in the other half of the sentence.',
            },
            { do: 'Read the third line', see: 'The draft says: “Quiero que tú comer conmigo.” You cross out comer and write the fix above it: “Quiero que tú comas conmigo.”' },
          ],
          record: 'Write the three fixes you plan for your own talk, ranked, and the rule behind each.',
          after: 'Check by rule, not by feeling. The same three or four rules catch most of what goes wrong at this level.',
        },
      },
      { translate: { ask: 'Write in Spanish: Could you give me an example?', accept: ['¿Podrías darme un ejemplo?', '¿Podría darme un ejemplo?', '¿Me podrías dar un ejemplo?', '¿Me podría dar un ejemplo?'], hint: 'podrías + darme + un ejemplo' } },
      { translate: { ask: 'Write in Spanish: Thank you for your comments; I will fix it.', accept: ['Gracias por tus comentarios; lo corregiré.', 'Gracias por tus comentarios. Lo corregiré.', 'Gracias por sus comentarios; lo corregiré.', 'Gracias por tus comentarios, lo corregiré.'], hint: 'gracias por + tus comentarios; corregir in the future' } },
      {
        listen: {
          text: 'Tu charla es clara. Revisa los verbos después de no creo que.',
          ask: 'What is the advice?',
          replies: ['Speak more slowly', 'Check the verbs after no creo que', 'Add more reasons'],
          right: 1,
          why: 'Revisar los verbos después de no creo que means “check the verbs after no creo que.” The listener praised the clarity and the ending, so slowing down is not the advice.',
        },
      },
      { say: 'Write the feedback down exactly as it is said, before you start defending or explaining. Notes taken calmly are worth far more than memories.' },
      { say: 'Praise is feedback too. Ask what worked, so you keep it. People often fix a weakness and lose a strength without noticing.' },
      { say: 'Do not trust only your own ear. You get used to your own mistakes, and a fresh listener hears them at once.' },
      { speak: { text: '¿Qué puedo mejorar?', say: 'keh PWEH-doh meh-hoh-RAHR', means: 'What can I improve?' } },
      { speak: { text: 'Tienes razón; lo corregiré.', say: 'TYEH-nehs rrah-SOHN; loh koh-rreh-heh-REH', means: 'You are right; I will fix it.' } },
      { phrase: { text: '¿Podrías darme un ejemplo?', say: 'poh-DREE-ahs DAHR-meh oon eh-HEHM-ploh', means: 'Could you give me an example?' } },
      {
        note: {
          prompt: 'Write your top three fixes in order, and the rule behind each. This is your plan for the second take.',
          example: '1. No creo que + subjuntivo · 2. Si + presente · 3. El acento de enviaré',
        },
      },
      { pause: '¿Preguntas? Any questions about what to fix first, how to ask for feedback, or the second take? Ask me — hold V to talk, or type it.' },
      { say: 'If your listener cannot meet, record your talk and send it with three written questions. Feedback by message works too, and you can reread it.' },
      { say: 'Fixing three things well beats fixing ten things badly. Your second take will sound like a different speaker, and you will hear it.' },
    ],
    recap: [
      'Fix in order of importance: what blocks understanding, then tense and mood, then accents and sound, then style.',
      'Use this class as a checklist: creo que / no creo que, the future, si + present, espero que + subjunctive, one register, porque / por qué.',
      'Ask for two things that work and one to improve. Say thanks, write it down, ask for an example, and do not argue.',
      'Fix the top three only, record again, and compare counts of slips between the two takes.',
    ],
    words: [
      { term: 'mejorar', means: 'to improve', say: 'meh-hoh-RAHR' },
      { term: 'corregir', means: 'to correct', say: 'koh-rreh-HEER' },
      { term: 'los comentarios', means: 'the comments, the feedback', say: 'lohs koh-mehn-TAH-ryohs' },
      { term: 'revisar', means: 'to check, to review', say: 'rreh-bee-SAHR' },
      { term: 'la lista de revisión', means: 'the checklist', say: 'lah LEES-tah deh rreh-bee-SYOHN' },
      { term: 'probar', means: 'to try, to test', say: 'proh-BAHR' },
      { term: 'la segunda grabación', means: 'the second take', say: 'lah seh-GOON-dah grah-bah-SYOHN' },
      { term: 'comparar', means: 'to compare', say: 'kohm-pah-RAHR' },
      { term: 'el progreso', means: 'the progress', say: 'ehl proh-GREH-soh' },
      { term: 'claro', means: 'clear', say: 'KLAH-roh' },
      { term: 'tienes razón', means: 'you are right', say: 'TYEH-nehs rrah-SOHN' },
      { term: 'lo más importante', means: 'the most important thing', say: 'loh mahs eem-pohr-TAHN-teh' },
    ],
    homework: {
      deed: 'Get real feedback on your Spanish talk and record a better take',
      how: '1. Run your script through the six-line checklist and fix every slip you find. 2. Share your recording and script with your real listener, and ask for two things that work and one to improve (¿qué puedo mejorar?). 3. Write down what they said, and ask for an example of the thing to improve. 4. Choose your top three fixes, ranked, with the rule behind each. 5. Record a second take and count the stumbles and slips in both takes. 6. Keep both recordings, the feedback and your counts.',
      link: 'https://dle.rae.es',
    },
  },

  // ──────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'span202-16',
    title: 'Finish, share and put it to work',
    minutes: 14,
    goals: [
      'Finish a clean final recording and keep the project organized',
      'Name your Spanish level honestly on a résumé and in an interview',
      'Choose what to learn and practice next',
    ],
    steps: [
      {
        say: '¡Buenas noches! This is the last sitting. You finish the talk, share it, and learn how to put it to work in a résumé, a portfolio and an interview.',
        board: {
          title: 'SPAN 202 · Lesson 16: Finish and show',
          lines: [
            'A clean final take, kept in order',
            'Sharing it, safely',
            'Your level, said honestly',
            'What to learn next',
          ],
        },
      },
      { say: 'To finish, warm up. Read the script aloud once, then record three takes and keep the best. Do not chase perfect; chase clear and calm.' },
      { say: 'Keep things in order. Name the files with the date and the topic, and keep the script, the best recording and your notes together in one folder.' },
      { say: 'Optional but useful: type a transcript of the final take. It helps anyone who cannot play audio, and checks your own words one last time.' },
      {
        say: 'Share it with the listener who helped you, and then with one more person. Think twice before posting your voice or face in public.',
        board: {
          title: 'Compartir con cuidado',
          lines: [
            'Primero, con alguien de confianza.',
            'Sin datos privados en la charla.',
            'Lee las reglas de la plataforma.',
            'Tú decides quién lo escucha.',
          ],
        },
      },
      { phrase: { text: '¿Te gustaría escuchar mi charla final?', say: 'teh goos-tah-REE-ah ehs-koo-CHAHR mee CHAR-lah fee-NAHL', means: 'Would you like to hear my final talk?' } },
      {
        say: 'Levels run from A1 to C2 on the CEFR scale. After a class like this, many students sit between A2 and B1. Only an exam or a teacher can say exactly.',
        board: {
          title: 'Mi nivel',
          lines: [
            'A1–A2: básico · B1–B2: intermedio',
            'C1–C2: avanzado',
            'Si dudas, escribe: básico-intermedio.',
            'Autoevaluado = lo dices tú, sin examen.',
          ],
        },
      },
      {
        check: {
          ask: 'Which line about your Spanish is honest on a résumé for a student at this level?',
          replies: ['Fluent in all situations', 'Native-level Spanish', 'Spanish: intermediate (conversational, self-assessed)'],
          right: 2,
          why: 'It says your level and that you rated it yourself. Fluent and native-level claim far more than this class gives, and an interviewer in Spanish will find out fast.',
        },
      },
      { say: 'For official proof there are exams. The DELE, from the Instituto Cervantes, and the SIELE are best known. They cost money; check the official sites.' },
      {
        check: {
          ask: 'Which of these gives an official certificate of your Spanish level?',
          replies: ['A friend’s opinion', 'The DELE or SIELE exam', 'A voice memo of your talk'],
          right: 1,
          why: 'The DELE and SIELE are formal exams with certificates. A friend’s opinion and your own recording show your work, but they are not official proof.',
        },
      },
      {
        say: 'On a résumé, say what you did. Two lines are enough: your level, and the project. Add the native-speaker feedback only if it is true.',
        board: {
          title: 'En el currículum',
          lines: [
            'Idiomas: español — intermedio (conversación; autoevaluado)',
            'Proyecto: guion y grabación de una charla de 3 minutos.',
            'Revisada con comentarios de un hablante nativo.',
            'Portafolio: grabación + guion + una nota.',
          ],
        },
      },
      {
        check: {
          ask: 'What belongs on a portfolio page for this project?',
          replies: ['The recording, the script and a note on what you improved', 'Only the script', 'Only a star rating of yourself'],
          right: 0,
          why: 'The recording and the script show the work, and a short note about what you improved shows that you can learn. A page of stars shows nothing.',
        },
      },
      { say: 'In an interview, an employer may ask in Spanish whether you speak it. Answer simply and truthfully. Honest and improving beats exaggerated.' },
      { phrase: { text: 'Hablo español a nivel intermedio.', say: 'AH-bloh ehs-pah-NYOHL ah nee-BEHL een-tehr-MEH-dyoh', means: 'I speak Spanish at an intermediate level.' } },
      { phrase: { text: 'Puedo mantener una conversación sencilla.', say: 'PWEH-doh mahn-teh-NEHR OO-nah kohn-behr-sah-SYOHN sehn-SEE-yah', means: 'I can keep up a simple conversation.' } },
      {
        lab: {
          title: 'The interview',
          at: 2,
          intro: 'Come to the tertulia table. Rosalía plays a hiring manager who has seen “Spanish” on your résumé, and she wants to know what it means.',
          steps: [
            { do: 'Hear the question', see: 'Rosalía smiles: “Veo que habla español. ¿Qué nivel tiene?” (I see you speak Spanish. What level do you have?)' },
            {
              do: 'Answer honestly',
              ask: 'Which answer is honest and still strong?',
              replies: ['Soy bilingüe.', 'Hablo español a nivel intermedio y estoy mejorando cada semana.', 'No hablo nada.'],
              right: 1,
              why: 'It names your level plainly and shows you are growing. “Soy bilingüe” overstates, and “no hablo nada” undersells the work you have done.',
            },
            { do: 'Hear a follow-up', see: 'She asks: “¿Podría hablar con clientes en español?” You think of the phone and the counter you practiced.' },
            {
              do: 'Be specific',
              ask: 'Which reply is clear and fair to the job?',
              replies: ['Sí, puedo hablar de temas sencillos, y para cosas importantes pediría un intérprete.', 'Sí, de todo, sin problema.', 'No sé.'],
              right: 0,
              why: 'It says what you can do and where you would get help, which employers value. Claiming “everything” is a risk to the customer and to you.',
            },
            { do: 'Show your work', see: 'You say: “Tengo una charla grabada de tres minutos.” Rosalía raises her cup: “Me gustaría escucharla.”' },
          ],
          record: 'Write two honest sentences about your Spanish for a résumé or an interview, one about your level and one about your project.',
          after: 'Honest, specific and improving: that is the best thing to say about any skill you are still building.',
        },
      },
      { say: 'Next steps: SPAN 301 teaches reading real things, and SPAN 302 conversation and culture. Add ten minutes of Spanish a day and a conversation a week.' },
      { phrase: { text: 'Estoy aprendiendo y espero mejorar cada día.', say: 'ehs-TOY ah-prehn-DYEHN-doh ee ehs-PEH-roh meh-hoh-RAHR KAH-dah DEE-ah', means: 'I am learning and I hope to improve every day.' } },
      { translate: { ask: 'Write in Spanish: I speak Spanish at an intermediate level.', accept: ['Hablo español a nivel intermedio.', 'Hablo español en un nivel intermedio.', 'Hablo español de nivel intermedio.', 'Hablo español con un nivel intermedio.'], hint: 'hablo español + a nivel intermedio' } },
      { translate: { ask: 'Write in Spanish: I would like to keep practicing.', accept: ['Me gustaría seguir practicando.', 'Me gustaría continuar practicando.', 'Quisiera seguir practicando.', 'Me gustaría seguir practicando español.'], hint: 'me gustaría + seguir + practicando' } },
      {
        listen: {
          text: 'Hablo español de nivel intermedio, y espero mejorar cada semana.',
          ask: 'How does the speaker describe her Spanish?',
          replies: ['Fluent', 'Intermediate and improving', 'A beginner who has quit'],
          right: 1,
          why: 'De nivel intermedio is intermediate, and espero mejorar cada semana is “I hope to improve each week.” It is honest and positive.',
        },
      },
      { speak: { text: 'Estoy aprendiendo y espero mejorar cada día.', say: 'ehs-TOY ah-prehn-DYEHN-doh ee ehs-PEH-roh meh-hoh-RAHR KAH-dah DEE-ah', means: 'I am learning and I hope to improve every day.' } },
      { speak: { text: 'Me gustaría seguir practicando.', say: 'meh goos-tah-REE-ah seh-GEER prahk-tee-KAHN-doh', means: 'I would like to keep practicing.' } },
      { speak: { text: 'Tengo una charla grabada de tres minutos.', say: 'TEHN-goh OO-nah CHAR-lah grah-BAH-dah deh trehs mee-NOO-tohs', means: 'I have a recorded talk of three minutes.' } },
      {
        explain: {
          ask: 'Explain how you would describe your Spanish honestly on a résumé and in an interview.',
          look: ['intermediate', 'honest', 'project'],
          model: 'I would say intermediate and conversational, self-assessed, and point to my project: a recorded three-minute talk revised with feedback. I would not claim fluent. An official exam such as the DELE can prove a level.',
        },
      },
      { pause: '¿Preguntas? Any questions about the final take, the résumé line, or what to learn next? Ask me — hold V to talk, or type it.' },
      { say: 'You began this class giving opinions. Now you have a recording of what you think, what you will do and what you hope. That is real. ¡Felicidades!' },
      { say: 'Do one more thing: put your next recording date on the calendar now. Skills fade without use, and a date is the cheapest way to keep them.' },
    ],
    recap: [
      'Finish with a calm, clear final take, keep the script, recording and notes in one folder, and share first with someone you trust.',
      'Say your level honestly: intermediate, conversational, self-assessed. An official exam such as the DELE or SIELE gives real proof.',
      'On a résumé, name the project in one line and the level in another. In a portfolio, show the recording, the script and a note on what improved.',
      'In an interview, be honest and specific: say what you can do and where you would get help. Keep practicing: SPAN 301 and 302, ten minutes a day.',
    ],
    words: [
      { term: 'el nivel', means: 'the level', say: 'ehl nee-BEHL' },
      { term: 'intermedio', means: 'intermediate', say: 'een-tehr-MEH-dyoh' },
      { term: 'el currículum', means: 'the résumé', say: 'ehl koo-RREE-koo-loom' },
      { term: 'el portafolio', means: 'the portfolio', say: 'ehl pohr-tah-FOH-lyoh' },
      { term: 'el idioma', means: 'the language', say: 'ehl ee-DYOH-mah' },
      { term: 'honesto', means: 'honest', say: 'oh-NEHS-toh' },
      { term: 'sencillo', means: 'simple', say: 'sehn-SEE-yoh' },
      { term: 'la entrevista', means: 'the interview', say: 'lah ehn-treh-BEES-tah' },
      { term: 'practicar', means: 'to practice', say: 'prahk-tee-KAHR' },
      { term: 'seguir', means: 'to keep on, to continue', say: 'seh-GEER' },
      { term: 'felicidades', means: 'congratulations', say: 'feh-lee-see-DAH-dehs' },
      { term: 'cada día', means: 'every day', say: 'KAH-dah DEE-ah' },
    ],
    homework: {
      deed: 'Finish your talk, share it, and add it to your résumé or portfolio',
      how: '1. Record your final take: warm up, record three times, keep the best, and name the file with the date and the topic. 2. Put the script, the recording and a three-line note on what you improved in one folder or one page. 3. Share it with your listener and one more person you trust, and write down what they said. 4. Add two honest lines to your résumé or notes: your Spanish level (self-assessed) and the project. 5. Write a plan for your next ten minutes a day of Spanish and set a date to record a new talk in three months.',
    },
  },
];

export const EXAM = [
  {
    ask: 'Your friend says “No me gusta el ruido.” You dislike noise too. What do you say?',
    replies: ['A mí tampoco.', 'A mí también.', 'A mí sí.', 'Yo también no.'],
    right: 0,
    why: 'After a negative sentence, agreeing is a mí tampoco, me neither. A mí también answers a positive sentence.',
  },
  {
    ask: 'Which sentence gives an opinion correctly?',
    replies: ['Pienso es una buena idea.', 'Pienso que es una buena idea.', 'Pienso por que es buena idea.', 'Pienso de buena idea.'],
    right: 1,
    why: 'After pienso, creo or me parece you need que, then an ordinary verb: pienso que es una buena idea.',
  },
  {
    ask: 'Which is the future of tener for “we will have”?',
    replies: ['teneremos', 'tendríamos', 'tendremos', 'tuvimos'],
    right: 2,
    why: 'Tener has the irregular stem tendr-, plus -emos: tendremos. Tendríamos is the conditional, and tuvimos is the preterite.',
  },
  {
    ask: 'Which sentence means “It must be ten o’clock by now,” a guess about the present?',
    replies: ['Son las diez.', 'Fueron las diez.', 'Eran las diez.', 'Serán las diez.'],
    right: 3,
    why: 'The future can guess about the present: serán las diez is “it must be ten.” Son las diez states the time as fact, and the other two are past.',
  },
  {
    ask: 'Complete: “Si estudias mucho, ___ el examen.”',
    replies: ['aprobaste', 'aprobarás', 'aprobarías', 'apruebes'],
    right: 1,
    why: 'Si plus the present points to the future: aprobarás, you will pass. Aprobaste is past, aprobarías is the conditional, and apruebes is the subjunctive.',
  },
  {
    ask: 'You ask a stranger for help. Which is the most polite?',
    replies: ['¿Podría ayudarme, por favor?', 'Ayúdame.', '¿Puedes ayudarme ya?', 'Necesito que me ayudes.'],
    right: 0,
    why: 'Podría with por favor and usted is polite. Ayúdame is a command, and the others are friendly or demanding.',
  },
  {
    ask: 'Which means “I would go”?',
    replies: ['Iré', 'Iba', 'Iría', 'Fui'],
    right: 2,
    why: 'Iría is the conditional: would go. Iré is will go, iba is used to go, and fui is went.',
  },
  {
    ask: 'Complete: “Quiero que tú ___ conmigo.” (venir)',
    replies: ['vienes', 'venir', 'vendrás', 'vengas'],
    right: 3,
    why: 'A wish about another person takes the subjunctive: vengo gives veng-, then -as: vengas.',
  },
  {
    ask: 'Which sentence needs the subjunctive after que?',
    replies: ['Creo que Marta tiene razón.', 'Estoy seguro de que viene.', 'Sé que Marta viene.', 'Dudo que Marta tenga razón.'],
    right: 3,
    why: 'Doubt takes the subjunctive: dudo que tenga. Creo que, estoy seguro de que and sé que state belief or knowledge.',
  },
  {
    ask: 'You want to eat pizza yourself. Which is right?',
    replies: ['Quiero comer pizza.', 'Quiero que como pizza.', 'Quiero que comer pizza.', 'Quiero que coma pizza.'],
    right: 0,
    why: 'With one subject you want to eat, so use the infinitive: quiero comer. Que plus the subjunctive is for two different people.',
  },
  {
    ask: 'Which pair is correct for “Why aren’t you coming? — Because I have to work”?',
    replies: ['¿Por qué no vienes? — Porque tengo que trabajar.', '¿Porque no vienes? — Por qué tengo que trabajar.', '¿Por que no vienes? — Porque tengo que trabajar.', '¿Porque no vienes? — Porque tengo que trabajar.'],
    right: 0,
    why: 'The question needs por qué (two words, accent) and the answer needs porque (one word, no accent). The other pairs mix them up.',
  },
  {
    ask: 'You promise a coworker the report on Friday. Which sentence is a clear promise?',
    replies: ['Algún día enviaré algo.', 'Quizás lo envíe.', 'Sería bueno enviarlo.', 'Te enviaré el informe el viernes.'],
    right: 3,
    why: 'A clear promise names the person, the thing and the day, in the future: te enviaré el informe el viernes. The others are vague wishes.',
  },
  {
    ask: 'Someone asks “¿Te importaría esperar un momento?” and you do not mind. Which reply is right?',
    replies: ['Sí, claro que no.', 'Sí, me importa mucho.', 'No, claro que no.', 'No, me importa mucho.'],
    right: 2,
    why: 'Importar means “to matter,” so no means it does not bother you: no, claro que no. A sí would say that it bothers you.',
  },
  {
    ask: 'Complete: “Te llamaré cuando ___ a casa.” (llegar; it has not happened yet)',
    replies: ['llego', 'llegaré', 'llegaba', 'llegue'],
    right: 3,
    why: 'Cuando takes the subjunctive for a future event that has not happened: llegue. The g becomes gu to keep the hard sound.',
  },
  {
    ask: 'In which sentence is the verb after que correctly in the indicative?',
    replies: ['Dudo que tenga tiempo.', 'Es verdad que tengo tiempo.', 'Quiero que tengas tiempo.', 'No es verdad que tenga tiempo.'],
    right: 1,
    why: 'Es verdad states a fact, so the indicative: tengo. Doubt, denial and wishes take the subjunctive: tenga, tengas.',
  },
  {
    ask: 'At a library desk, a caller asks what another person borrowed. What is the best answer?',
    replies: ['Look it up and tell them', 'Politely refuse and offer to pass them to a supervisor', 'Tell them if they say they are family', 'Ask them to call back and tell no one'],
    right: 1,
    why: 'What people borrow is private in many U.S. libraries. You refuse politely, and a supervisor can explain the rules; family members are not an exception by themselves.',
  },
  {
    ask: 'Your listener gives you feedback on your recorded talk. Which response helps you most?',
    replies: ['Say thanks, write it down and ask for an example', 'Explain why each point is wrong', 'Say nothing and record again', 'Ask for a different listener'],
    right: 0,
    why: 'Thanks, a note and an example turn feedback into a fix. Arguing wastes the feedback, and silence or a new listener avoids the point.',
  },
  {
    ask: 'Which is a clear action item for a meeting’s minutes?',
    replies: ['Alguien debería escribir al cliente.', 'Sería bueno escribir al cliente.', 'Hay que escribir al cliente.', 'Yo escribiré al cliente el martes.'],
    right: 3,
    why: 'It has who (yo), what and when (el martes), in the future. The other three say it should be done, but nobody owns it and no day is given.',
  },
  {
    ask: 'You answer a clinic phone to schedule visits. A caller starts describing a medical problem in Spanish. What do you do?',
    replies: ['Say you will get an interpreter and follow your office’s steps', 'Answer as best you can', 'Tell the caller it is probably minor', 'Hang up politely'],
    right: 0,
    why: 'You are not a clinician and your Spanish is not an interpreter’s. Get a trained interpreter and use your office’s steps, and never guess or reassure.',
  },
  {
    ask: 'Which line about your Spanish is honest on a résumé for a student at this level?',
    replies: ['Fluent in Spanish', 'Native-level Spanish', 'Spanish: intermediate (conversational, self-assessed)', 'Official DELE certificate'],
    right: 2,
    why: 'It states a level and says you rated it yourself. Fluent and native-level claim too much, and the DELE line is false unless you have taken the exam.',
  },
];
