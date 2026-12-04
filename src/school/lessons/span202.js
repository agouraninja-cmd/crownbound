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
];
