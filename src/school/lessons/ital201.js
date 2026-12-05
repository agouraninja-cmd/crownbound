// ITAL 201 — Telling Stories (the past). Professor Leandro Quattrocchi, the Trattoria
// Room, the Italian House (Manytongues, the Language Campus). The room speaks it-IT.
// The first intermediate Italian class: the passato prossimo with avere (ho mangiato,
// the three regular participles and the common irregular ones), the verbs that take
// essere and agree with the subject (sono andato / andata, the reflexives), the
// imperfetto for how things used to be, and the two tenses woven into one story.
// The stations: the demonstration table (0), the newsstand with Signor Tullio (1), the
// trattoria table with Fiammetta (2).
//
// Pronunciation lines ("say") follow ITAL 101–104: the stressed syllable in capitals;
// ah eh ee oh oo; ch as in "chin", j as in "jam", sh for sc before e and i, ky, ny,
// ly; a doubled consonant is held, so it is written doubled. The shape of all of it
// is in ./index.js.

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'ital201-1',
    title: 'Ieri ho…: the passato prossimo with avere',
    minutes: 14,
    goals: [
      'Build the passato prossimo with ho, hai, ha and a past participle',
      'Form the regular participles and know the common irregular ones',
      'Say what you did yesterday, with negatives and time words',
    ],
    steps: [
      {
        say: 'Buongiorno! I am Professor Quattrocchi, and this is ITAL 201. Until now you talked about now. Today you learn to say what you did.',
        board: {
          title: 'ITAL 201 · Lesson 1: Ieri ho…',
          lines: [
            'The passato prossimo: the past you use every day',
            'ho, hai, ha + a past participle',
            'Regular and irregular participles',
            'Yesterday, last week, not yet',
          ],
        },
      },
      { say: 'Italians tell stories at the table for hours. The tense they use most for what happened is the passato prossimo, the “near past.”' },
      {
        say: 'It has two pieces. The present of avere, which you know from ITAL 102, and then a past participle. Ho mangiato: I ate, or I have eaten.',
        board: {
          title: 'The passato prossimo with avere',
          lines: [
            'avere (ho, hai, ha…) + past participle',
            'parlare → parlato     ho parlato',
            'vendere → venduto     ho venduto',
            'dormire → dormito     ho dormito',
            '-are → -ato · -ere → -uto · -ire → -ito',
          ],
        },
      },
      { phrase: { text: 'Ho parlato con Marco.', say: 'OH pahr-LAH-toh kohn MAHR-koh', means: 'I spoke with Marco. / I have spoken with Marco.' } },
      { say: 'Only avere changes. The participle stays the same: ho mangiato, hai mangiato, ha mangiato. English has two past tenses here, Italian uses one.' },
      {
        say: 'Here is the whole verb. Say it aloud, with the doubled b in abbiamo held a little.',
        board: {
          title: 'mangiare → ho mangiato',
          lines: [
            'io ho mangiato        noi abbiamo mangiato',
            'tu hai mangiato       voi avete mangiato',
            'lui, lei ha mangiato  loro hanno mangiato',
            'The participle never changes with avere',
          ],
        },
      },
      { phrase: { text: 'Ieri ho mangiato la pizza.', say: 'YEH-ree OH mahn-JAH-toh lah PEET-tsah', means: 'Yesterday I ate pizza.' } },
      { speak: { text: 'Ieri ho mangiato la pizza.', say: 'YEH-ree OH mahn-JAH-toh lah PEET-tsah', means: 'Yesterday I ate pizza.' } },
      { say: 'One tense covers a lot. Ho mangiato can mean I ate, I did eat and I have eaten. Italian does not split these three the way English does.' },
      {
        check: {
          ask: 'Complete: “Ieri noi ___ guardato un film.”',
          replies: ['ho', 'abbiamo', 'siamo', 'hanno'],
          right: 1,
          why: 'Noi takes abbiamo, the we form of avere: abbiamo guardato. Ho is I, hanno is they, and siamo is the wrong helper here.',
        },
      },
      {
        say: 'Now words that place the story in time. Put them first or last, and the Italian is the same.',
        board: {
          title: 'When did it happen?',
          lines: [
            'ieri · ieri sera · stamattina',
            'la settimana scorsa · due giorni fa',
            'già = already · non… ancora = not yet',
            'Non ho mangiato. = I did not eat.',
            'Non ho ancora mangiato. = I have not eaten yet.',
          ],
        },
      },
      { phrase: { text: 'Non ho ancora mangiato.', say: 'nohn OH ahn-KOH-rah mahn-JAH-toh', means: 'I have not eaten yet.' } },
      { phrase: { text: 'Stamattina ho preso un cappuccino.', say: 'stah-maht-TEE-nah OH PREH-zoh oon kahp-poot-CHEE-noh', means: 'This morning I had a cappuccino.' } },
      { say: 'Negatives are easy. Put non before ho, hai or ha, and the participle comes after. Non ho capito: I did not understand.' },
      { say: 'Ancora sits between the helper and the participle. So does già: Ho già mangiato means I have already eaten.' },
      {
        say: 'Now the awkward part. Some very common verbs have irregular participles. You will just have to learn them, so here are the ones you need most.',
        board: {
          title: 'Irregular participles',
          lines: [
            'fare → fatto           ho fatto',
            'prendere → preso       ho preso',
            'vedere → visto         ho visto',
            'scrivere → scritto · leggere → letto',
            'dire → detto · bere → bevuto (regular)',
          ],
        },
      },
      { speak: { text: 'Ho visto un bel film.', say: 'OH VEE-stoh oon behl feelm', means: 'I saw a good film.' } },
      {
        check: {
          ask: 'Which is the correct participle of scrivere, to write?',
          replies: ['scrivuto', 'scrito', 'scritto'],
          right: 2,
          why: 'Scrivere gives scritto, with double t: ho scritto una lettera. The regular pattern, scrivuto, does not exist.',
        },
      },
      { say: 'Said quickly, ho and the participle run together as one rhythm. Practice by telling a story out loud, not by memorizing a table.' },
      { say: 'Time to try it on a real person. Fiammetta is at the trattoria table and wants company. Go and tell her what you did.' },
      {
        lab: {
          title: 'Fiammetta asks about your day',
          at: 2,
          intro: 'Come to the trattoria table. Fiammetta is waiting for company, and she wants to hear what you did today. Raccontale la tua giornata!',
          steps: [
            { do: 'Sit down and listen', see: 'Fiammetta says: “Che cosa hai fatto ieri?” Hai fatto is the passato prossimo of fare: what did you do yesterday?' },
            {
              do: 'Say you worked',
              ask: 'How do you say “Yesterday I worked”?',
              replies: ['Ieri ho lavorato.', 'Ieri lavorato ho.', 'Ieri ho lavoro.'],
              right: 0,
              why: 'Lavorare is regular: -are becomes -ato. Ieri ho lavorato. The helper ho comes before the participle.',
            },
            {
              do: 'Say you read a book',
              ask: 'Complete: “Ho ___ un libro.” (leggere)',
              replies: ['leggiuto', 'letto', 'leggato'],
              right: 1,
              why: 'Leggere has an irregular participle, letto: ho letto un libro. Regular -uto would not fit.',
            },
            {
              do: 'Say you did not eat',
              ask: 'How do you say “I have not eaten yet”?',
              replies: ['Ho non ancora mangiato.', 'Non ho ancora mangiato.', 'Non mangiato ho ancora.'],
              right: 1,
              why: 'Non goes right before ho, and ancora sits between the helper and the participle: Non ho ancora mangiato.',
            },
            { do: 'Hear her reaction', see: 'Fiammetta laughs: “Allora mangiamo! A tavola non si invecchia.” (Then let us eat! At the table, nobody grows old.)' },
          ],
          record: 'Write three things you did yesterday in Italian, each with ho and a participle.',
          after: 'You just told your first story in the past. It is only three words, but it is how every story begins.',
        },
      },
      { translate: { ask: 'Write in Italian: Yesterday I ate pizza.', accept: ['Ieri ho mangiato la pizza.', 'ho mangiato la pizza ieri', 'ieri ho mangiato pizza', 'ho mangiato pizza ieri', 'ieri ho mangiato una pizza', 'ho mangiato una pizza ieri', 'ieri io ho mangiato la pizza', 'io ieri ho mangiato la pizza'], hint: 'ieri + ho + mangiato' } },
      { translate: { ask: 'Write in Italian: I did not see the film.', accept: ['Non ho visto il film.', 'non ho visto un film', 'io non ho visto il film'], hint: 'Non goes before ho. Vedere gives visto.' } },
      {
        listen: {
          text: 'Stamattina ho preso un cappuccino e un cornetto.',
          ask: 'What did the speaker have this morning?',
          replies: ['A cappuccino and a pastry', 'An espresso and a sandwich', 'Only a glass of water'],
          right: 0,
          why: 'Stamattina is this morning, ho preso is I had, and then you hear cappuccino and cornetto, the pastry.',
        },
      },
      { speak: { text: 'Che cosa hai fatto ieri?', say: 'keh KOH-zah AH-ee FAHT-toh YEH-ree', means: 'What did you do yesterday?' } },
      { speak: { text: 'Ieri ho studiato e ho letto.', say: 'YEH-ree OH stoo-DYAH-toh eh OH LEHT-toh', means: 'Yesterday I studied and I read.' } },
      {
        note: {
          prompt: 'Write three things you did yesterday in Italian. Use ho and a participle each time.',
          example: 'Ieri ho lavorato. Ho mangiato una pizza. Ho visto un film.',
        },
      },
      { pause: 'Domande? Any questions about avere, participles or the time words? Ask me, hold V to talk or type it.' },
      { say: 'Next time: some verbs refuse avere. They use essere, and then the participle starts to agree. A good surprise, as you will see.' },
    ],
    recap: [
      'Passato prossimo with avere: ho, hai, ha, abbiamo, avete, hanno + a past participle. It means “I ate” and “I have eaten.”',
      'Regular participles: -are → -ato, -ere → -uto, -ire → -ito. With avere the participle never changes.',
      'Learn the irregulars: fatto, preso, visto, scritto, letto, detto. Bere is regular: bevuto.',
      'Non goes before ho. Ancora goes between: non ho ancora mangiato. Place the story with ieri, stamattina, due giorni fa.',
    ],
    words: [
      { term: 'ho mangiato', means: 'I ate, I have eaten', say: 'OH mahn-JAH-toh' },
      { term: 'ho parlato', means: 'I spoke, I have spoken', say: 'OH pahr-LAH-toh' },
      { term: 'ho fatto', means: 'I did, I made', say: 'OH FAHT-toh' },
      { term: 'ho visto', means: 'I saw', say: 'OH VEE-stoh' },
      { term: 'ho letto', means: 'I read', say: 'OH LEHT-toh' },
      { term: 'ho preso', means: 'I took, I had (a drink)', say: 'OH PREH-zoh' },
      { term: 'ieri', means: 'yesterday', say: 'YEH-ree' },
      { term: 'ieri sera', means: 'last night', say: 'YEH-ree SEH-rah' },
      { term: 'stamattina', means: 'this morning', say: 'stah-maht-TEE-nah' },
      { term: 'due giorni fa', means: 'two days ago', say: 'DOO-eh JOHR-nee FAH' },
      { term: 'la settimana scorsa', means: 'last week', say: 'lah seht-tee-MAH-nah SKOHR-sah' },
      { term: 'già', means: 'already', say: 'JAH' },
      { term: 'non… ancora', means: 'not yet', say: 'nohn … ahn-KOH-rah' },
    ],
    homework: {
      deed: 'Write five sentences about yesterday in the passato prossimo',
      how: 'On paper or in a note, write five true sentences about yesterday, each with ho, hai or ha and a participle. Use at least one irregular verb and one negative. Then check every participle in the WordReference conjugator and fix any you missed.',
      link: 'https://www.wordreference.com/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'ital201-2',
    title: 'Sono andato: the verbs that take essere',
    minutes: 14,
    goals: [
      'Know which verbs take essere in the passato prossimo',
      'Make the participle agree with the subject: andato, andata, andati, andate',
      'Say what you did with the reflexives: mi sono svegliato',
    ],
    steps: [
      {
        say: 'Ciao! Last time everything took avere. Today a group of verbs refuses. They take essere, and with essere the participle behaves like an adjective.',
        board: {
          title: 'ITAL 201 · Lesson 2: Sono andato',
          lines: [
            'Verbs of going, coming and changing take essere',
            'The participle agrees with the subject',
            'Reflexive verbs take essere too',
            'Which helper? A quick test',
          ],
        },
      },
      {
        say: 'Think of verbs that move you or change you: going, coming, arriving, leaving, staying, being born. These take essere, not avere.',
        board: {
          title: 'Verbs that take essere',
          lines: [
            'andare → andato       arrivare → arrivato',
            'partire → partito      tornare → tornato',
            'uscire → uscito        entrare → entrato',
            'venire → venuto        restare → restato',
            'essere and stare → stato',
          ],
        },
      },
      { say: 'Essere is its own helper: sono stato means I was or I have been. Stare has the same participle: sono stato a Roma.' },
      {
        say: 'Here is the new part. With essere, the participle agrees with the subject, like alto, alta, alti, alte. A man says andato, a woman says andata.',
        board: {
          title: 'The participle agrees',
          lines: [
            'Marco è andato.            Giulia è andata.',
            'Marco e Luca sono andati.',
            'Giulia e Anna sono andate.',
            'Marco e Giulia sono andati. (mixed → masculine)',
            'Sono andato / Sono andata (I am a man / a woman)',
          ],
        },
      },
      { phrase: { text: 'Sono andato al mercato.', say: 'SOH-noh ahn-DAH-toh ahl mehr-KAH-toh', means: 'I went to the market. (a man speaking)' } },
      { phrase: { text: 'Sono andata al mercato.', say: 'SOH-noh ahn-DAH-tah ahl mehr-KAH-toh', means: 'I went to the market. (a woman speaking)' } },
      { say: 'Say it aloud as a pair: sono andato, sono andata. The only difference is the last letter, but it tells your listener who you are.' },
      { say: 'Why does it agree? With essere, the participle describes the subject, like an adjective: Giulia è arrivata, much like Giulia è alta.' },
      { phrase: { text: 'Giulia è arrivata ieri.', say: 'JOO-lyah EH ahr-ree-VAH-tah YEH-ree', means: 'Giulia arrived yesterday.' } },
      { speak: { text: 'Siamo partiti alle otto.', say: 'SYAH-moh pahr-TEE-tee AHL-leh OHT-toh', means: 'We left at eight. (men, or a mixed group)' } },
      { speak: { text: 'Giulia è uscita con gli amici.', say: 'JOO-lyah EH oo-SHEE-tah kohn lyee ah-MEE-chee', means: 'Giulia went out with her friends.' } },
      {
        check: {
          ask: 'Complete: “Maria è ___ a Roma.” (andare)',
          replies: ['andato', 'andata', 'andati', 'andate'],
          right: 1,
          why: 'Maria is one woman, so the participle is feminine singular: andata. Andato is masculine, andati and andate are plural.',
        },
      },
      {
        say: 'More essere participles. Several are irregular, so give them a moment of attention.',
        board: {
          title: 'More verbs, more participles',
          lines: [
            'nascere → nato        morire → morto',
            'rimanere → rimasto    scendere → sceso',
            'salire → salito       diventare → diventato',
            'Sono nata a Torino.   Siamo diventati amici.',
          ],
        },
      },
      { say: 'And a trap. Camminare, viaggiare, nuotare and ballare take avere: you do something, you do not arrive. Ho camminato per un’ora.' },
      {
        say: 'Last group: reflexive verbs always take essere. Alzarsi, svegliarsi, lavarsi. The participle agrees with the subject.',
        board: {
          title: 'Reflexives take essere',
          lines: [
            'mi sono svegliato / svegliata',
            'ti sei alzato / alzata',
            'si è lavato / lavata',
            'ci siamo divertiti / divertite',
          ],
        },
      },
      { phrase: { text: 'Mi sono svegliata alle sette.', say: 'mee SOH-noh zvehl-LYAH-tah AHL-leh SEHT-teh', means: 'I woke up at seven. (a woman speaking)' } },
      { speak: { text: 'Mi sono svegliato alle sette.', say: 'mee SOH-noh zvehl-LYAH-toh AHL-leh SEHT-teh', means: 'I woke up at seven. (a man speaking)' } },
      { say: 'Uscire has an odd present, esco, esci, but its participle is perfectly regular: uscito. Sono uscito, sono uscita, siamo usciti.' },
      { say: 'Quick test for a doubtful verb: do I move, change or reflect on myself? Essere. Do I do something to something or someone? Avere.' },
      {
        check: {
          ask: 'Which of these verbs takes avere, not essere?',
          replies: ['andare', 'uscire', 'arrivare', 'dormire'],
          right: 3,
          why: 'Dormire is something you do: ho dormito. Andare, uscire and arrivare are movement, so they take essere: sono andato, sono uscito, sono arrivato.',
        },
      },
      {
        lab: {
          title: 'The newsstand: who did what?',
          at: 1,
          intro: 'Come to the newsstand. Signor Tullio has headlines on his papers, and in each one the participle has to agree with the subject.',
          steps: [
            { do: 'Read the first headline', see: 'Tullio points: “Il presidente è arrivato a Roma.” Presidente is a man here, so the participle is arrivato.' },
            {
              do: 'Complete the second headline',
              ask: '“La squadra è ___ a Milano.” (arrivare)',
              replies: ['arrivato', 'arrivata', 'arrivati'],
              right: 1,
              why: 'La squadra, the team, is feminine singular, so the participle is arrivata: la squadra è arrivata a Milano.',
            },
            {
              do: 'Complete the third headline',
              ask: '“I turisti sono ___ ieri.” (arrivare)',
              replies: ['arrivato', 'arrivati', 'arrivate'],
              right: 1,
              why: 'I turisti is masculine plural, so the participle ends in -i: i turisti sono arrivati.',
            },
            {
              do: 'Complete the fourth headline',
              ask: '“Le ragazze sono ___ al mare.” (andare)',
              replies: ['andati', 'andata', 'andate'],
              right: 2,
              why: 'Le ragazze are girls, feminine plural. The participle ends in -e: le ragazze sono andate al mare.',
            },
            { do: 'Hear Tullio’s verdict', see: 'Tullio nods: “Bravo! Il giornale non perdona: la concordanza deve essere giusta.” (The paper does not forgive: the agreement must be right.)' },
          ],
          record: 'Write the sentence “We went home” twice, once for men and once for women, and underline the participle.',
          after: 'That is the new habit: with essere, always ask who the subject is, then match the ending.',
        },
      },
      { translate: { ask: 'Write in Italian: Maria went to Rome.', accept: ['Maria è andata a Roma.', 'maria e andata a roma'], hint: 'Andare takes essere, and Maria is a woman.' } },
      { translate: { ask: 'Write in Italian: We arrived at eight. (a mixed group)', accept: ['Siamo arrivati alle otto.', 'noi siamo arrivati alle otto'], hint: 'A mixed group takes the masculine plural.' } },
      { translate: { ask: 'Write in Italian: I woke up at seven. (you are a woman)', accept: ['Mi sono svegliata alle sette.', 'io mi sono svegliata alle sette'], hint: 'Svegliarsi is reflexive, so it takes essere.' } },
      {
        listen: {
          text: 'Giulia è tornata a casa tardi.',
          ask: 'Who came home late?',
          replies: ['Giulia’s brother', 'Giulia', 'Giulia and her friends'],
          right: 1,
          why: 'Tornata ends in -a: one woman, Giulia. A group would be tornate, and her brother would be tornato.',
        },
      },
      {
        explain: {
          ask: 'Explain how you choose between avere and essere in the passato prossimo, and what changes with essere.',
          look: ['avere', 'essere', 'agree'],
          model: 'Verbs of going, coming and changing, and reflexives, take essere. Most other verbs take avere. With essere the participle agrees with the subject; with avere it does not.',
        },
      },
      { pause: 'Domande? Any questions about which verbs take essere or how to agree the participle? Ask me, hold V to talk or type it.' },
      { say: 'Next time: not what happened, but how things used to be. A second past tense: the imperfetto. For now, tell me where you went today.' },
    ],
    recap: [
      'Verbs of motion and change take essere: andare, venire, arrivare, partire, uscire, entrare, tornare, restare, nascere, diventare. Reflexives too.',
      'With essere the participle agrees with the subject: sono andato, sono andata, siamo andati, siamo andate. A mixed group is masculine.',
      'Essere and stare share one participle, stato. Irregular ones: nato, morto, rimasto, sceso, venuto.',
      'Activities like camminare, viaggiare, nuotare, dormire take avere: ho camminato, ho dormito.',
    ],
    words: [
      { term: 'sono andato/a', means: 'I went', say: 'SOH-noh ahn-DAH-toh / ahn-DAH-tah' },
      { term: 'sono venuto/a', means: 'I came', say: 'SOH-noh veh-NOO-toh / veh-NOO-tah' },
      { term: 'sono arrivato/a', means: 'I arrived', say: 'SOH-noh ahr-ree-VAH-toh / ahr-ree-VAH-tah' },
      { term: 'sono partito/a', means: 'I left', say: 'SOH-noh pahr-TEE-toh / pahr-TEE-tah' },
      { term: 'sono uscito/a', means: 'I went out', say: 'SOH-noh oo-SHEE-toh / oo-SHEE-tah' },
      { term: 'sono tornato/a', means: 'I came back', say: 'SOH-noh tohr-NAH-toh / tohr-NAH-tah' },
      { term: 'sono stato/a', means: 'I was; I have been', say: 'SOH-noh STAH-toh / STAH-tah' },
      { term: 'sono nato/a', means: 'I was born', say: 'SOH-noh NAH-toh / NAH-tah' },
      { term: 'sono rimasto/a', means: 'I stayed', say: 'SOH-noh ree-MAH-stoh / ree-MAH-stah' },
      { term: 'mi sono svegliato/a', means: 'I woke up', say: 'mee SOH-noh zvehl-LYAH-toh / zvehl-LYAH-tah' },
      { term: 'mi sono alzato/a', means: 'I got up', say: 'mee SOH-noh ahl-TSAH-toh / ahl-TSAH-tah' },
      { term: 'ci siamo divertiti', means: 'we had fun', say: 'chee SYAH-moh dee-vehr-TEE-tee' },
    ],
    homework: {
      deed: 'Tell the story of your last weekend with six essere sentences',
      how: 'Write six sentences about your last weekend using at least four verbs that take essere (andare, uscire, tornare, restare, svegliarsi…). Write each participle so it agrees with you, then circle every helper and participle. Check a doubtful verb in the WordReference conjugator.',
      link: 'https://www.wordreference.com/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'ital201-3',
    title: 'Da bambino…: the imperfetto',
    minutes: 14,
    goals: [
      'Form the imperfetto of regular verbs and of essere, fare, bere and dire',
      'Use it for habits, descriptions and what was going on',
      'Tell what your childhood was like',
    ],
    steps: [
      {
        say: 'Buongiorno! So far you tell what happened, once. Now the other half of every story: how things were, and what used to happen. That is the imperfetto.',
        board: {
          title: 'ITAL 201 · Lesson 3: Da bambino…',
          lines: [
            'The imperfetto: how things were',
            'Forming it: easy and regular',
            'The few irregulars',
            'Habits, descriptions and the scene',
          ],
        },
      },
      {
        say: 'Good news: it is the easiest Italian past to form. Take the infinitive, drop -re, and add the same endings for all three groups.',
        board: {
          title: 'The imperfetto: drop -re, add:',
          lines: [
            '-vo  -vi  -va  -vamo  -vate  -vano',
            'parlare → parlavo, parlavi, parlava…',
            'scrivere → scrivevo, scrivevi, scriveva…',
            'dormire → dormivo, dormivi, dormiva…',
            'noi parlavamo · voi parlavate · loro parlavano',
          ],
        },
      },
      { phrase: { text: 'Da bambino giocavo a calcio ogni giorno.', say: 'dah bahm-BEE-noh joh-KAH-voh ah KAHL-choh OHN-yee JOHR-noh', means: 'As a kid I played soccer every day.' } },
      { phrase: { text: 'Da bambino abitavo a Roma.', say: 'dah bahm-BEE-noh ah-bee-TAH-voh ah ROH-mah', means: 'As a kid I lived in Rome.' } },
      { say: 'Notice the stress. In parlavo it is on the a: pahr-LAH-voh. In the noi form it moves: pahr-lah-VAH-moh. Learn the rhythm.' },
      {
        say: 'A few verbs are irregular, and they are very common. Essere changes completely. The others just use their old stem.',
        board: {
          title: 'Irregular imperfetto',
          lines: [
            'essere: ero, eri, era, eravamo, eravate, erano',
            'fare: facevo, facevi, faceva…',
            'bere: bevevo, bevevi, beveva…',
            'dire: dicevo, dicevi, diceva…',
          ],
        },
      },
      { speak: { text: 'Mia nonna cucinava sempre.', say: 'MEE-ah NOHN-nah koo-chee-NAH-vah SEHM-preh', means: 'My grandmother always cooked.' } },
      { speak: { text: 'Ero piccolo e avevo i capelli lunghi.', say: 'EH-roh PEEK-koh-loh eh ah-VEH-voh ee kah-PEHL-lee LOON-ghee', means: 'I was small and I had long hair.' } },
      {
        say: 'When do you use it? Four jobs. First, habits: what you used to do again and again. Second, descriptions of people, places and things in the past.',
        board: {
          title: 'The imperfetto does four jobs',
          lines: [
            '1. Habits: Ogni estate andavamo al mare.',
            '2. Description: La casa era grande.',
            '3. Age, time, weather: Avevo dieci anni. Pioveva.',
            '4. What was going on: Leggevo, mentre lui cucinava.',
          ],
        },
      },
      { say: 'Words that often signal it: sempre, di solito, spesso, ogni giorno, da bambino, and mentre, meaning while. They are clues, not a rule.' },
      { say: 'The imperfetto never says when something began or ended. It keeps the picture open, as if the camera were still rolling.' },
      { say: 'Avere is regular here: avevo, avevi, aveva. Italians give age with avere, even in the past: avevo dieci anni, I was ten.' },
      { phrase: { text: 'Mio nonno abitava in campagna.', say: 'MEE-oh NOHN-noh ah-bee-TAH-vah een kahm-PAHN-yah', means: 'My grandfather lived in the country.' } },
      { phrase: { text: 'Pioveva e faceva freddo.', say: 'pyoh-VEH-vah eh fah-CHEH-vah FREHD-doh', means: 'It was raining and it was cold.' } },
      { say: 'Compare. Ieri ho mangiato la pasta: once, finished. Da bambino mangiavo la pasta ogni domenica: a habit with no end in sight.' },
      { say: 'One more use: politeness. Volevo un caffè, “I wanted a coffee,” is softer than voglio un caffè. Waiters hear it all day.' },
      {
        check: {
          ask: 'Complete: “Quando ___ dieci anni, abitavo a Torino.” (avere, io)',
          replies: ['avevo', 'ho avuto', 'ebbi', 'avrò'],
          right: 0,
          why: 'Age in the past is a description, so the imperfetto: avevo dieci anni. Ho avuto would mean I turned ten, as an event.',
        },
      },
      {
        check: {
          ask: 'Complete: “Noi ___ sempre insieme.” (mangiare)',
          replies: ['mangiavo', 'mangiavate', 'mangiavamo', 'mangiavano'],
          right: 2,
          why: 'Noi takes -vamo: mangiavamo. Mangiavo is I, mangiavate is you plural and mangiavano is they.',
        },
      },
      {
        lab: {
          title: 'Fiammetta remembers her childhood',
          at: 2,
          intro: 'Come to the trattoria table. Fiammetta is telling stories about her grandmother’s kitchen, and she needs help with the verbs.',
          steps: [
            { do: 'Listen to her', see: 'Fiammetta says: “Da bambina passavo l’estate dalla nonna. Lei cucinava sempre, e la casa profumava di basilico.” Profumava is the imperfetto of profumare, to smell of.' },
            {
              do: 'Say what she did as a girl',
              ask: '“Da bambina io ___ in cortile.” (giocare)',
              replies: ['giocavo', 'ho giocato', 'giocai'],
              right: 0,
              why: 'Playing in the yard was something she did over and over, a habit, so the imperfetto: giocavo.',
            },
            {
              do: 'Say what her grandmother did',
              ask: '“La nonna ___ sempre.” (cucinare, lei)',
              replies: ['cucinavo', 'cucinava', 'cucinavano'],
              right: 1,
              why: 'Lei, she, takes -va: cucinava. Sempre, always, is the clue to a habit.',
            },
            {
              do: 'Say how they were',
              ask: '“Da bambine noi ___ felici.” (essere)',
              replies: ['eravamo', 'siamo stati', 'erano'],
              right: 0,
              why: 'Describing how things were back then is the imperfetto, and essere is irregular: noi eravamo. Erano is they.',
            },
            { do: 'Hear her sigh', see: 'Fiammetta smiles: “Che tempi! Eravamo piccoli e non avevamo problemi.” (What times! We were small and we had no problems.)' },
          ],
          record: 'Write two sentences about a habit you had as a child, with the imperfetto.',
          after: 'The imperfetto is the tense of memory. Say it softly, and it already sounds like a story.',
        },
      },
      { translate: { ask: 'Write in Italian: My grandmother always cooked.', accept: ['Mia nonna cucinava sempre.', 'la nonna cucinava sempre', 'la mia nonna cucinava sempre', 'sempre mia nonna cucinava'], hint: 'Cucinare → cucinava.' } },
      { translate: { ask: 'Write in Italian: It was raining and it was cold.', accept: ['Pioveva e faceva freddo.'], hint: 'Piovere → pioveva. Fare → faceva.' } },
      {
        listen: {
          text: 'Da bambina, passavo l’estate dai nonni.',
          ask: 'What kind of past is the speaker describing?',
          replies: ['A plan for next summer', 'A habit from her childhood', 'One thing that happened yesterday'],
          right: 1,
          why: 'Da bambina and passavo, the imperfetto, tell you it is a childhood habit: she used to spend the summer with her grandparents.',
        },
      },
      { speak: { text: 'Ogni estate andavamo al mare.', say: 'OHN-yee eh-STAH-teh ahn-dah-VAH-moh ahl MAH-reh', means: 'Every summer we went to the sea.' } },
      {
        note: {
          prompt: 'Write two or three sentences about your childhood: a habit, the house, or a person. Use the imperfetto.',
          example: 'Da bambino giocavo sempre in strada. La casa era piccola. Mia nonna cucinava ogni domenica.',
        },
      },
      { pause: 'Domande? Any questions about the endings, the irregulars or when to use the imperfetto? Ask me, hold V to talk or type it.' },
      { say: 'Leggevo can mean I read, as a habit, or I was reading. Context tells you which. Either way, the picture stays open.' },
      { say: 'Next time: both tenses in one story. The imperfetto paints the room, and the passato prossimo makes things happen in it.' },
    ],
    recap: [
      'Imperfetto of regular verbs: drop -re and add -vo, -vi, -va, -vamo, -vate, -vano: parlavo, scrivevo, dormivo.',
      'Irregular: essere (ero, eri, era, eravamo, eravate, erano), fare (facevo), bere (bevevo), dire (dicevo).',
      'It is for habits, descriptions, age, time and weather in the past, and for what was going on.',
      'Clues: sempre, di solito, spesso, ogni giorno, da bambino, mentre. They are clues, not rules.',
    ],
    words: [
      { term: 'da bambino/a', means: 'as a child', say: 'dah bahm-BEE-noh / bahm-BEE-nah' },
      { term: 'quando ero piccolo', means: 'when I was little', say: 'KWAHN-doh EH-roh PEEK-koh-loh' },
      { term: 'sempre', means: 'always', say: 'SEHM-preh' },
      { term: 'di solito', means: 'usually', say: 'dee SOH-lee-toh' },
      { term: 'spesso', means: 'often', say: 'SPEHS-soh' },
      { term: 'ogni giorno', means: 'every day', say: 'OHN-yee JOHR-noh' },
      { term: 'a volte', means: 'sometimes', say: 'ah VOHL-teh' },
      { term: 'mentre', means: 'while', say: 'MEHN-treh' },
      { term: 'ero, eri, era', means: 'I was, you were, he/she was', say: 'EH-roh, EH-ree, EH-rah' },
      { term: 'avevo', means: 'I had', say: 'ah-VEH-voh' },
      { term: 'facevo', means: 'I did, I made', say: 'fah-CHEH-voh' },
      { term: 'pioveva', means: 'it was raining', say: 'pyoh-VEH-vah' },
    ],
    homework: {
      deed: 'Write a paragraph in Italian about how you lived as a child',
      how: 'Write six or more sentences about your childhood in the imperfetto: where you lived, what a normal day was like, who was there, what you did every summer. Circle every verb. Then read it aloud once, slowly, with the stress on the a of -avo.',
      link: 'https://www.wordreference.com/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'ital201-4',
    title: 'Passato prossimo or imperfetto? A whole story',
    minutes: 14,
    goals: [
      'Choose between the passato prossimo and the imperfetto by what a verb does in the story',
      'Combine them: what was going on, and what happened',
      'Tell a short true story of your own in Italian',
    ],
    steps: [
      {
        say: 'Buongiorno! Now we put it together. A story always has a stage and an action. Today you learn which tense builds which.',
        board: {
          title: 'ITAL 201 · Lesson 4: A whole story',
          lines: [
            'The stage: the imperfetto',
            'The action: the passato prossimo',
            'Both in one sentence',
            'Words that change meaning',
          ],
        },
      },
      {
        say: 'Picture a film. The imperfetto is the set: the weather, the room, how people felt, what was going on. The passato prossimo is the plot.',
        board: {
          title: 'Two jobs, two tenses',
          lines: [
            'Imperfetto = the stage (how things were)',
            '   era, pioveva, volevo, c’era, mangiavo',
            'Passato prossimo = the events (what happened)',
            '   sono uscito, ho visto, ha telefonato',
          ],
        },
      },
      {
        say: 'Here is a tiny story. Read it with the two jobs in mind: which verbs set the scene, and which move the story forward?',
        board: {
          title: 'Un piccolo racconto',
          lines: [
            'Ieri pioveva e io ero stanco.',
            'Sono uscito perché volevo un caffè.',
            'Al bar c’era molta gente.',
            'Ho visto Marco e abbiamo parlato un’ora.',
            'Poi sono tornato a casa.',
          ],
        },
      },
      { say: 'Pioveva, ero, volevo, c’era: the stage. Sono uscito, ho visto, abbiamo parlato, sono tornato: the events, one after another. Poi means then.' },
      { phrase: { text: 'Ieri pioveva e io ero stanco.', say: 'YEH-ree pyoh-VEH-vah eh EE-oh EH-roh STAHN-koh', means: 'Yesterday it was raining and I was tired.' } },
      { phrase: { text: 'Al bar c’era molta gente.', say: 'ahl BAHR CHEH-rah MOHL-tah JEHN-teh', means: 'At the café there were a lot of people.' } },
      { phrase: { text: 'Sono uscito perché volevo un caffè.', say: 'SOH-noh oo-SHEE-toh pehr-KEH voh-LEH-voh oon kahf-FEH', means: 'I went out because I wanted a coffee.' } },
      { say: 'English hides the choice. “I went” could be andavo, a habit, or sono andato, once. Ask yourself: once, or a picture that stays open?' },
      { say: 'The test: can you picture it as one thing that happened and finished? Passato prossimo. A scene, a mood, a repeated habit? Imperfetto.' },
      {
        check: {
          ask: 'Which tense fits? “Ieri sera ___ (essere) le otto quando sono arrivato.”',
          replies: ['è stato', 'erano', 'ero', 'sono stato'],
          right: 1,
          why: 'Telling the time in the past is description, the imperfetto. Le otto is plural, so the verb is erano: erano le otto.',
        },
      },
      {
        say: 'The classic mix is an action that interrupts a background one. The long thing is the imperfetto. The short thing that cut in is the passato prossimo.',
        board: {
          title: 'The interruption',
          lines: [
            'Mentre mangiavo, ha squillato il telefono.',
            '   (I was eating, the phone rang)',
            'Camminavo in piazza quando ho visto Luca.',
            '   (I was walking when I saw Luca)',
          ],
        },
      },
      { speak: { text: 'Mentre mangiavo, ha squillato il telefono.', say: 'MEHN-treh mahn-JAH-voh ah skweel-LAH-toh eel teh-LEH-foh-noh', means: 'While I was eating, the phone rang.' } },
      { speak: { text: 'Ho visto Marco e abbiamo parlato.', say: 'OH VEE-stoh MAHR-koh eh ahb-BYAH-moh pahr-LAH-toh', means: 'I saw Marco and we talked.' } },
      { say: 'C’era and c’erano, there was and there were, are the stage-setters. Al bar c’era molta gente: no one needs to say when it started.' },
      { say: 'A useful bridge: all’improvviso, suddenly, un giorno, one day, and alla fine, in the end. They usually come right before a passato prossimo.' },
      {
        say: 'A last surprise. A few verbs change meaning with the tense. Conoscere is the best example.',
        board: {
          title: 'Same verb, two meanings',
          lines: [
            'conoscere:',
            '  Conoscevo Marco. = I knew Marco. (a state)',
            '  Ho conosciuto Marco. = I met Marco. (an event)',
            'sapere: Ho saputo la notizia. = I found out the news.',
          ],
        },
      },
      {
        check: {
          ask: 'You met your friend Anna for the first time last week. Which is right?',
          replies: ['Conoscevo Anna la settimana scorsa.', 'Ho conosciuto Anna la settimana scorsa.', 'Conosciuto ho Anna ieri sera.'],
          right: 1,
          why: 'Meeting someone is a single event, so the passato prossimo: ho conosciuto. Conoscevo would mean you already knew her.',
        },
      },
      {
        lab: {
          title: 'The newsstand: finish the story',
          at: 1,
          intro: 'Come to the newsstand. Signor Tullio is reading a story from the paper, and the verbs are missing. Tell him which tense goes where.',
          steps: [
            { do: 'Hear the beginning', see: 'Tullio reads: “Ieri in piazza c’era molta gente. Il sindaco parlava, il sole splendeva.” Both are the stage, so both are imperfetto.' },
            {
              do: 'Choose the verb',
              ask: '“Mentre il sindaco ___, è arrivato un temporale.” (parlare)',
              replies: ['ha parlato', 'parlava', 'è parlato'],
              right: 1,
              why: 'The mayor’s speech was in progress when something cut in, so the imperfetto: parlava. Then è arrivato un temporale, the sudden event.',
            },
            {
              do: 'Choose again',
              ask: '“Alle nove la piazza ___ piena.” (essere)',
              replies: ['è stata', 'era', 'fu'],
              right: 1,
              why: 'This describes how things were at a given hour, so the imperfetto: era piena. The passato prossimo would announce an event.',
            },
            {
              do: 'Finish the story',
              ask: '“All’improvviso la luce ___ via.” (andare)',
              replies: ['andava', 'è andata', 'ha andato'],
              right: 1,
              why: 'All’improvviso, suddenly, points to a single event, and andare takes essere. La luce is feminine: è andata via.',
            },
            { do: 'Hear Tullio’s applause', see: 'Tullio folds the paper: “Perfetto! Adesso sai raccontare. La cronaca è tutta qui: la scena e l’azione.” (Now you can tell a story. The news is all here: scene and action.)' },
          ],
          record: 'Write three sentences from a story of your own: two about the scene and one about an event.',
          after: 'Scene and action. Tell it that way and any Italian listener will follow you.',
        },
      },
      { say: 'If a story sounds flat, you probably used one tense only. Good storytellers swap between the stage and the action every few words.' },
      { translate: { ask: 'Write in Italian: Yesterday it was raining, so I stayed home. (a man)', accept: ['Ieri pioveva, quindi sono rimasto a casa.', 'ieri pioveva e sono rimasto a casa', 'ieri pioveva, così sono rimasto a casa', 'ieri pioveva perciò sono rimasto a casa', 'ieri pioveva allora sono rimasto a casa', 'ieri pioveva quindi sono restato a casa', 'ieri pioveva quindi sono rimasto in casa', 'ieri pioveva e così sono rimasto a casa', 'ieri pioveva per questo sono rimasto a casa', 'siccome ieri pioveva sono rimasto a casa', 'ieri siccome pioveva sono rimasto a casa'], hint: 'Rimanere takes essere: sono rimasto.' } },
      { translate: { ask: 'Write in Italian: While I was eating, Marco called. (use telefonare)', accept: ['Mentre mangiavo, Marco ha telefonato.', 'mentre mangiavo ha telefonato marco', 'mentre mangiavo marco mi ha telefonato', 'mentre mangiavo mi ha telefonato marco', 'mentre io mangiavo marco ha telefonato', 'marco ha telefonato mentre mangiavo', 'marco mi ha telefonato mentre mangiavo', 'ha telefonato marco mentre mangiavo'], hint: 'Mangiavo is the stage. Telefonare takes avere.' } },
      {
        listen: {
          text: 'Erano le sette e pioveva, quando è arrivato Luca.',
          ask: 'What did the speaker say?',
          replies: ['It started to rain when Luca left', 'Luca was always arriving in the rain', 'Luca arrived at seven while it was raining'],
          right: 2,
          why: 'Erano le sette and pioveva set the scene. È arrivato is the event: Luca arrived at seven, in the rain.',
        },
      },
      { speak: { text: 'Ieri pioveva e io ero stanco.', say: 'YEH-ree pyoh-VEH-vah eh EE-oh EH-roh STAHN-koh', means: 'Yesterday it was raining and I was tired.' } },
      { speak: { text: 'Camminavo in piazza quando ho visto Luca.', say: 'kahm-mee-NAH-voh een PYAHT-tsah KWAHN-doh OH VEE-stoh LOO-kah', means: 'I was walking in the square when I saw Luca.' } },
      {
        explain: {
          ask: 'Explain in your own words when to use the imperfetto and when to use the passato prossimo in a story.',
          look: ['imperfetto', 'passato prossimo', 'scene'],
          model: 'The imperfetto sets the scene: how things were, habits, what was going on. The passato prossimo tells the events: what happened and finished, one thing after another.',
        },
      },
      { pause: 'Domande? Any questions about telling a whole story? Ask me, hold V to talk or type it.' },
      { phrase: { text: 'Poi sono tornato a casa.', say: 'POH-ee SOH-noh tohr-NAH-toh ah KAH-zah', means: 'Then I went back home.' } },
      { say: 'You can now tell a story in the past. Next time we turn to opinions and plans, so you will say what you think and what you will do.' },
    ],
    recap: [
      'Imperfetto = the stage: weather, time, mood, description, habits, what was going on. Passato prossimo = the events: what happened and finished.',
      'The classic mix: Mentre mangiavo (long, background), ha squillato il telefono (short, interrupting).',
      'Bridges before an event: un giorno, all’improvviso, poi, alla fine.',
      'Some verbs change meaning: conoscevo = I knew; ho conosciuto = I met. Ho saputo = I found out.',
    ],
    words: [
      { term: 'un giorno', means: 'one day', say: 'oon JOHR-noh' },
      { term: 'all’improvviso', means: 'suddenly', say: 'ahl-eem-proh-VEEZ-zoh' },
      { term: 'poi', means: 'then', say: 'POH-ee' },
      { term: 'alla fine', means: 'in the end', say: 'AHL-lah FEE-neh' },
      { term: 'prima', means: 'first, before', say: 'PREE-mah' },
      { term: 'dopo', means: 'after, afterwards', say: 'DOH-poh' },
      { term: 'mentre', means: 'while', say: 'MEHN-treh' },
      { term: 'c’era', means: 'there was', say: 'CHEH-rah' },
      { term: 'ho conosciuto', means: 'I met', say: 'OH koh-noh-SHOO-toh' },
      { term: 'conoscevo', means: 'I knew', say: 'koh-noh-SHEH-voh' },
      { term: 'ho saputo', means: 'I found out', say: 'OH sah-POO-toh' },
      { term: 'un racconto', means: 'a story', say: 'oon rahk-KOHN-toh' },
    ],
    homework: {
      deed: 'Tell a true story from your life in Italian, six to eight sentences',
      how: 'Choose a real event: a trip, a meeting, a mishap. Write six to eight sentences. Start with two or three sentences of scene (imperfetto), then the events (passato prossimo), joined with poi, allora and all’improvviso. Underline the helper and participle in each event. Then read it aloud, or tell it to someone who can say whether it makes sense.',
      link: 'https://www.wordreference.com/',
    },
  },
  {
    id: 'ital201-5',
    title: 'Participle workout: the irregulars that matter',
    minutes: 12,
    goals: [
      'Sort the common irregular participles into families you can remember',
      'Spot and fix a wrong participle in a sentence',
      'Check a participle before you write it',
    ],
    steps: [
      {
        say: 'Buongiorno! Unit 1 taught you the tenses. Unit 2 makes them automatic, and we start with the participles people get wrong most.',
        board: {
          title: 'ITAL 201 · Lesson 5: Participle workout',
          lines: [
            'Irregular participles come in families',
            'Spot the slip in a sentence',
            'A habit for checking before you write',
          ],
        },
      },
      { say: 'Most irregular participles hide in the -ere verbs. Sort them by their ending and the list stops being random.' },
      {
        say: 'Family one ends in -so. Chiudere, decidere, prendere, spendere, scendere. Notice they all lose their -dere or -ndere.',
        board: {
          title: 'Family 1: -so',
          lines: [
            'chiudere → chiuso      ho chiuso la porta',
            'decidere → deciso      ho deciso',
            'prendere → preso      spendere → speso',
            'scendere → sceso (takes essere)',
          ],
        },
      },
      { phrase: { text: 'Ho chiuso la porta a chiave.', say: 'OH KYOO-zoh lah POHR-tah ah KYAH-veh', means: 'I locked the door.' } },
      { phrase: { text: 'Ho deciso di partire.', say: 'OH deh-CHEE-zoh dee pahr-TEE-reh', means: 'I decided to leave.' } },
      { say: 'Scendere is the odd one out: it is movement, so it takes essere. Sono sceso dal treno. The others in this family take avere.' },
      {
        say: 'Family two ends in -sto or -tto: risposto, chiesto, rimasto, scritto, letto, rotto, plus scelto. Say the double t slowly, and hold it.',
        board: {
          title: 'Family 2: -sto and -tto',
          lines: [
            'rispondere → risposto   chiedere → chiesto',
            'rimanere → rimasto (takes essere)',
            'scrivere → scritto   leggere → letto',
            'rompere → rotto   scegliere → scelto',
          ],
        },
      },
      {
        phrase: { text: 'Ho risposto a tutti i messaggi.', say: 'OH ree-SPOH-stoh ah TOOT-tee ee mehs-SAHJ-jee', means: 'I answered all the messages.' },
      },
      {
        say: 'Family three is the loners and the -ire verbs with -erto. Aprire, offrire and coprire all end in -erto. Vincere, mettere and perdere stand alone.',
        board: {
          title: 'Family 3: -erto and the loners',
          lines: [
            'aprire → aperto   offrire → offerto',
            'vincere → vinto   mettere → messo',
            'perdere → perso   vivere → vissuto',
            'bere → bevuto (regular!)',
          ],
        },
      },
      { phrase: { text: 'Ho offerto un caffè a Marco.', say: 'OH ohf-FEHR-toh oon kahf-FEH ah MAHR-koh', means: 'I bought Marco a coffee.' } },
      {
        say: 'Perdere has two participles. Perso is the everyday one and perduto is the formal one. Learn perso, and recognize perduto when you read it.',
      },
      {
        speak: {
          text: 'Ho perso le chiavi ma ho aperto la finestra.',
          say: 'OH PEHR-soh leh KYAH-vee mah OH ah-PEHR-toh lah fee-NEH-strah',
          means: 'I lost the keys but I opened the window.',
        },
      },
      {
        check: {
          ask: 'Which participle is correct? “Ieri ho ___ la porta.” (chiudere)',
          replies: ['chiudato', 'chiudito', 'chiuso', 'chiusto'],
          right: 2,
          why: 'Chiudere is in the -so family: chiuso. Chiudato and chiudito are regular endings glued onto an irregular verb, and they are not words.',
        },
      },
      {
        say: 'Trap one: you add a regular ending to an irregular verb. Chiudato sounds Italian, but nobody says it. So ask first: is it an -ere verb?',
      },
      { say: 'Trap two: you mix up the families. Prendere gives preso, not presto, and rispondere gives risposto. Check what the dictionary shows.' },
      {
        speak: { text: 'Il mio amico ha vinto la partita.', say: 'eel MEE-oh ah-MEE-koh ah VEEN-toh lah pahr-TEE-tah', means: 'My friend won the match.' },
      },
      {
        check: {
          ask: 'Which participle belongs to mettere, to put?',
          replies: ['messo', 'mettuto', 'metto', 'messato'],
          right: 0,
          why: 'Mettere gives messo: ho messo il libro sul tavolo. Mettuto and messato are invented regular endings.',
        },
      },
      { say: 'Practice them as pairs, out loud: chiudere, chiuso. Aprire, aperto. Your ear will catch a wrong one before your eye does.' },
      {
        say: 'A habit that works: before writing any participle you are not sure of, say the infinitive, look at its ending, and check it on WordReference.',
      },
      {
        lab: {
          title: 'The demonstration table: sort the cards',
          at: 0,
          intro: 'Come to the demonstration table. I have laid out verb cards, and you will sort each one into its family. Vediamo!',
          steps: [
            {
              do: 'Turn over the first card',
              see: 'The card says aprire. It ends in -ire, but its participle is aperto, the -erto family, the same as offrire.',
            },
            {
              do: 'Complete the second card',
              ask: '“Ho ___ un caffè al bar.” (offrire, I offered)',
              replies: ['offrito', 'offerto', 'offerito'],
              right: 1,
              why: 'Offrire is in the -erto family with aprire and coprire: ho offerto un caffè. Offrito is a regular ending that does not exist.',
            },
            {
              do: 'Complete the third card',
              ask: '“Marta ha ___ una lettera.” (scrivere)',
              replies: ['scrivuto', 'scritto', 'scriviuto'],
              right: 1,
              why: 'Scrivere gives scritto, with a double t. It is in the family with letto, fatto and detto.',
            },
            {
              do: 'Fix the fourth card',
              ask: 'Which sentence is correct?',
              replies: ['Ho perdito le chiavi ieri.', 'Ho perdato le chiavi ieri.', 'Ho perso le chiavi ieri.'],
              right: 2,
              why: 'Perso is the usual participle of perdere. Perduto also exists and is a little more formal, but perdito and perdato are regular endings that do not exist.',
            },
            {
              do: 'Read the last card',
              see: 'It shows bere. Tullio laughs: “Bevuto! Bere is irregular in the present, but its participle is regular.” Ho bevuto un’acqua.',
            },
          ],
          record: 'Write four participles you got wrong today, each with its infinitive and its family.',
          after: 'That list of mistakes is the most useful page you own. Keep it and add to it.',
        },
      },
      {
        solve: {
          title: 'Spot the slips',
          prompt: 'How many of these five sentences contain a wrong participle?\n\n1 Ho chiudato la finestra.\n2 Ho aperto la porta.\n3 Ho prendito un caffè.\n4 Ho messo il libro sul tavolo.\n5 Ho scritto un messaggio.',
          answer: 2,
          unit: 'sentences',
          hints: [
            'Check each participle against its family: chiuso, aperto, preso, messo, scritto.',
            'Sentences 2, 4 and 5 are correct. Look again at 1 and 3.',
          ],
          solution: 'Sentence 1 should be ho chiuso, and sentence 3 should be ho preso. The other three use correct participles: aperto, messo and scritto. So two sentences are wrong.',
          after: 'Two slips, both a regular ending on an irregular verb. That is the most common mistake there is.',
        },
      },
      {
        translate: {
          ask: 'Write in Italian: I answered and I opened the door.',
          accept: [
            'Ho risposto e ho aperto la porta.',
            'ho risposto e ho aperto la porta',
            'io ho risposto e ho aperto la porta',
            'ho risposto ed ho aperto la porta',
          ],
          hint: 'risposto + aperto',
        },
      },
      {
        translate: {
          ask: 'Write in Italian: He lost the game. (use perdere and la partita)',
          accept: ['Ha perso la partita.', 'lui ha perso la partita', 'ha perduto la partita', 'lui ha perduto la partita'],
          hint: 'Lui, so ha + the participle.',
        },
      },
      {
        listen: {
          text: 'Ho chiesto il conto e ho pagato.',
          ask: 'What did the speaker do?',
          replies: [
            'Asked for the bill and paid',
            'Ordered coffee and left',
            'Opened the door and sat down',
            'Lost the bill and went home',
          ],
          right: 0,
          why: 'Ho chiesto il conto: I asked for the bill. Ho pagato: I paid. Chiesto is the -sto family.',
        },
      },
      {
        speak: {
          text: 'Ho scritto una lettera e ho letto un libro.',
          say: 'OH skreet-TOH OO-nah LEHT-teh-rah eh OH LEHT-toh oon LEE-broh',
          means: 'I wrote a letter and I read a book.',
        },
      },
      {
        explain: {
          ask: 'Explain how you check an unfamiliar participle before you write it.',
          look: ['infinitive', 'irregular', 'dictionary'],
          model: 'I say the infinitive and look at its ending. If it is an -ere verb I suspect it is irregular, so I check it in a dictionary or conjugator before I write it.',
        },
      },
      { pause: 'Domande? Any questions about the families or the checking habit? Ask me, hold V to talk or type it.' },
      { say: 'Next time we tackle the other half of the choice: avere or essere, and the endings that follow essere.' },
    ],
    recap: [
      'Most irregular participles belong to -ere verbs: chiuso, deciso, preso, speso, risposto, chiesto, scritto, letto, rotto, scelto, vinto, messo, perso.',
      'Aprire, offrire and coprire are -ire verbs with an -erto participle: aperto, offerto, coperto. Bere is regular: bevuto.',
      'The usual slip is a regular ending on an irregular verb: chiudato, prendito. If you are unsure, check the dictionary.',
      'Keep a list of your own mistakes with each infinitive and its family. It beats any table.',
    ],
    words: [
      { term: 'ho chiuso', means: 'I closed, I locked', say: 'OH KYOO-zoh' },
      { term: 'ho deciso', means: 'I decided', say: 'OH deh-CHEE-zoh' },
      { term: 'ho risposto', means: 'I answered', say: 'OH ree-SPOH-stoh' },
      { term: 'ho chiesto', means: 'I asked', say: 'OH KYEH-stoh' },
      { term: 'ho scelto', means: 'I chose', say: 'OH SHEHL-toh' },
      { term: 'ho aperto', means: 'I opened', say: 'OH ah-PEHR-toh' },
      { term: 'ho offerto', means: 'I offered, I treated', say: 'OH ohf-FEHR-toh' },
      { term: 'ho perso', means: 'I lost', say: 'OH PEHR-soh' },
      { term: 'ho vinto', means: 'I won', say: 'OH VEEN-toh' },
      { term: 'ho messo', means: 'I put', say: 'OH MEHS-soh' },
      { term: 'ho rotto', means: 'I broke', say: 'OH ROHT-toh' },
    ],
    homework: {
      deed: 'Build your own personal list of 15 irregular participles',
      how: '1. Write fifteen verbs you might need to talk about your week (for example fare, dire, prendere, chiudere, aprire, scrivere, leggere, vedere, perdere, mettere).\n2. Next to each, write its participle from memory.\n3. Check each one in the WordReference conjugator and mark the wrong ones in red.\n4. Group them into the three families and add a sentence about yesterday for each red one.',
      link: 'https://www.wordreference.com/',
    },
  },
  {
    id: 'ital201-6',
    title: 'Avere or essere: the agreement drill',
    minutes: 12,
    goals: [
      'Choose avere or essere with a three-question test',
      'Make a participle agree with one person or a group',
      'Correct a wrong helper in a sentence',
    ],
    steps: [
      {
        say: 'Ciao! Today is a drill on the biggest decision in the passato prossimo: which helper, and then which ending.',
        board: {
          title: 'ITAL 201 · Lesson 6: Avere or essere',
          lines: [
            'A three-question test for the helper',
            'Matching the ending to the subject',
            'Mixed groups and reflexives',
            'Fixing a wrong helper',
          ],
        },
      },
      {
        say: 'The test has three questions. Is the verb reflexive? Is it going, coming, staying, becoming, being born or dying? If neither, it takes avere.',
        board: {
          title: 'The helper test',
          lines: [
            '1. Reflexive (mi, ti, si…)? → essere',
            '2. Going, coming, staying, changing? → essere',
            '3. Anything else → avere',
            'andare, uscire, restare · mangiare, vedere, dormire',
          ],
        },
      },
      {
        say: 'Now the ending. With essere, ask who the subject is. One man gets -o, one woman -a, several people -i, and women only get -e.',
        board: {
          title: 'Pick the ending',
          lines: [
            'one man → -o   Marco è arrivato',
            'one woman → -a   Giulia è arrivata',
            'a group with a man in it → -i',
            'women only → -e   Le ragazze sono arrivate',
          ],
        },
      },
      {
        phrase: {
          text: 'Le mie amiche sono arrivate tardi.',
          say: 'leh MEE-eh ah-MEE-keh SOH-noh ahr-ree-VAH-teh TAHR-dee',
          means: 'My friends arrived late. (all women)',
        },
      },
      {
        phrase: { text: 'Mia sorella si è alzata presto.', say: 'MEE-ah soh-REHL-lah see EH ahl-TSAH-tah PREH-stoh', means: 'My sister got up early.' },
      },
      {
        say: 'One man in a group of ten women makes the group masculine. Silly, but that is the rule: sono arrivati. The same goes for Io e Marco: siamo usciti.',
      },
      { say: 'A reflexive verb has two pieces to watch: si, mi or ti before the helper, and the ending after it. Ti sei alzata? Mi sono alzato.' },
      {
        phrase: {
          text: 'Io e Marco siamo usciti insieme.',
          say: 'EE-oh eh MAHR-koh SYAH-moh oo-SHEE-tee een-SYEH-meh',
          means: 'Marco and I went out together.',
        },
      },
      {
        speak: {
          text: 'Siamo stati a Firenze per due giorni.',
          say: 'SYAH-moh STAH-tee ah fee-REHN-tseh pehr DOO-eh JOHR-nee',
          means: 'We were in Florence for two days.',
        },
      },
      {
        speak: {
          text: 'Gli studenti non sono ancora arrivati.',
          say: 'lyee stoo-DEHN-tee nohn SOH-noh ahn-KOH-rah ahr-ree-VAH-tee',
          means: 'The students have not arrived yet.',
        },
      },
      { speak: { text: 'Ci siamo divertite molto.', say: 'chee SYAH-moh dee-vehr-TEE-teh MOHL-toh', means: 'We had a lot of fun. (women)' } },
      {
        phrase: { text: 'Maria non è venuta alla festa.', say: 'mah-REE-ah nohn EH veh-NOO-tah AHL-lah FEH-stah', means: 'Maria did not come to the party.' },
      },
      { phrase: { text: 'Abbiamo camminato per un’ora.', say: 'ahb-BYAH-moh kahm-mee-NAH-toh pehr oon OH-rah', means: 'We walked for an hour.' } },
      {
        check: {
          ask: 'Which is right for “Paolo and Chiara left at nine”?',
          replies: [
            'Paolo e Chiara sono partite alle nove.',
            'Paolo e Chiara sono partiti alle nove.',
            'Paolo e Chiara hanno partito alle nove.',
            'Paolo e Chiara sono partita alle nove.',
          ],
          right: 1,
          why: 'Partire takes essere, and a mixed group is masculine plural: sono partiti. Partite is for women only, and hanno partito uses the wrong helper.',
        },
      },
      {
        say: 'Trap one: verbs that look like movement but take avere. Camminare, viaggiare, passeggiare and nuotare are things you do, with no arrival.',
      },
      {
        say: 'Why does Italian care about the ending? Because it carries information. A listener hears andata and knows a woman, or a feminine subject, went.',
      },
      {
        say: 'Trap two: the negative. Non goes before the helper: non siamo andati. Little words like già and mai come between.',
        board: {
          title: 'Fix the helper',
          lines: [
            '✗ Sono mangiato la pizza.  ✓ Ho mangiato la pizza.',
            '✗ Ho andato a Roma.  ✓ Sono andato a Roma.',
            '✗ Mi ho alzato.  ✓ Mi sono alzato.',
            '✗ Siamo camminati.  ✓ Abbiamo camminato.',
          ],
        },
      },
      {
        check: {
          ask: 'Which sentence has a mistake?',
          replies: ['Ho dormito bene.', 'Siamo arrivati tardi.', 'Ha nuotato un’ora.', 'Ho andato al cinema.'],
          right: 3,
          why: 'Andare is movement, so it takes essere: sono andato al cinema. The other three are right: dormire and nuotare take avere, and arrivare takes essere.',
        },
      },
      { say: 'Work in two small steps: helper first, ending last. Two small checks beat one big guess, and they take only a moment.' },
      { say: 'Also remember the other direction. If a sentence has an object and no movement, you probably need avere, whatever the subject is.' },
      {
        say: 'When you are the subject, your own gender decides. A woman writes sono andata, a man sono andato. If you are unsure whom you are writing about, ask.',
      },
      {
        lab: {
          title: 'The newsstand: Tullio’s typos',
          at: 1,
          intro: 'Come to the newsstand. The printer made mistakes in Tullio’s papers, and he needs a sharp pair of eyes to correct each one.',
          steps: [
            {
              do: 'Read the first headline',
              see: 'The headline says: “Il treno ha arrivato in ritardo.” Tullio frowns. Arrivare is movement, so something is wrong with the helper.',
            },
            {
              do: 'Fix the headline',
              ask: 'What should it say?',
              replies: ['Il treno è arrivato in ritardo.', 'Il treno ha arrivato tardi.', 'Il treno è arrivata in ritardo.'],
              right: 0,
              why: 'Arrivare takes essere, and il treno is masculine singular: è arrivato. The feminine form would need a feminine subject.',
            },
            {
              do: 'Fix the second headline',
              ask: '“Le turiste sono ___ a Roma.” (andare)',
              replies: ['andati', 'andate', 'andato'],
              right: 1,
              why: 'Le turiste are women, so the participle is feminine plural: andate.',
            },
            {
              do: 'Fix the third headline',
              ask: 'Which is correct?',
              replies: ['Maria ha alzata alle sei.', 'Maria è alzata alle sei.', 'Maria si è alzata alle sei.'],
              right: 2,
              why: 'Alzarsi is reflexive, so it needs si and essere: si è alzata. Without si, alzare would mean to raise something.',
            },
            {
              do: 'Hear Tullio’s verdict',
              see: 'Tullio nods: “Bene! Un giornale senza errori è come un caffè senza zucchero.” (A paper without mistakes is like coffee without sugar.)',
            },
          ],
          record: 'Write three sentences about your week, each with a different subject (I, we, a woman, a group).',
          after: 'Good eyes. The more often you check helper and ending, the faster you will do it without thinking.',
        },
      },
      {
        solve: {
          title: 'Count the essere verbs',
          prompt: 'Which of these verbs take essere in the passato prossimo? Count them: andare, mangiare, uscire, dormire, restare, leggere, nascere.',
          answer: 4,
          unit: 'verbs',
          hints: [
            'Essere goes with going, coming, staying and changing. Which verbs here are movement or change?',
            'Andare, uscire, restare and nascere take essere. Mangiare, dormire and leggere take avere.',
          ],
          solution: 'Andare, uscire, restare and nascere take essere: sono andato, sono uscito, sono restato, sono nato. Mangiare, dormire and leggere take avere. That makes four.',
          after: 'Four of seven. Notice they are all verbs of going, staying or being born.',
        },
      },
      {
        translate: {
          ask: 'Write in Italian: My sister arrived late. (arrivare)',
          accept: [
            'Mia sorella è arrivata tardi.',
            'mia sorella è arrivata in ritardo',
            'la mia sorella è arrivata tardi',
            'è arrivata tardi mia sorella',
          ],
          hint: 'Arrivare takes essere. A woman: -a.',
        },
      },
      {
        translate: {
          ask: 'Write in Italian: My friends (all women) went out last night.',
          accept: [
            'Le mie amiche sono uscite ieri sera.',
            'ieri sera le mie amiche sono uscite',
            'le mie amiche sono uscite ieri sera',
          ],
          hint: 'Uscire takes essere. Women only: -e.',
        },
      },
      {
        listen: {
          text: 'Siamo andate a teatro ieri sera.',
          ask: 'Who is speaking?',
          replies: ['A group of women', 'A group of men', 'One woman', 'One man'],
          right: 0,
          why: 'Siamo is we, and andate ends in -e, so the subject is a group of women. Men or a mixed group would be andati.',
        },
      },
      {
        explain: {
          ask: 'Explain how you choose between avere and essere, and then how you pick the ending.',
          look: ['essere', 'avere', 'subject'],
          model: 'I ask whether the verb is reflexive or about going, coming or changing. If it is, I use essere and make the participle match the subject. Otherwise I use avere and the participle stays the same.',
        },
      },
      { pause: 'Domande? Any questions about the helper test or the endings? Ask me, hold V to talk or type it.' },
      { say: 'Next time we turn to the imperfetto, and we practice setting a scene: age, time, weather and habits.' },
    ],
    recap: [
      'The helper test: reflexive or going, coming, staying, changing → essere. Anything else → avere.',
      'With essere the participle agrees: -o one man, -a one woman, -i a group with a man in it, -e women only.',
      'Camminare, viaggiare, passeggiare and nuotare take avere. Non goes before the helper: non siamo andati.',
      'Fix a wrong helper by asking the three questions. Mi ho alzato is wrong, mi sono alzato is right.',
    ],
    words: [
      { term: 'sono andato/a', means: 'I went', say: 'SOH-noh ahn-DAH-toh / ahn-DAH-tah' },
      { term: 'siamo usciti', means: 'we went out', say: 'SYAH-moh oo-SHEE-tee' },
      { term: 'è tornata', means: 'she came back', say: 'EH tohr-NAH-tah' },
      { term: 'si è alzata', means: 'she got up', say: 'see EH ahl-TSAH-tah' },
      { term: 'ci siamo divertiti', means: 'we had fun', say: 'chee SYAH-moh dee-vehr-TEE-tee' },
      { term: 'sono stato/a', means: 'I was, I have been', say: 'SOH-noh STAH-toh / STAH-tah' },
      { term: 'camminare', means: 'to walk', say: 'kahm-mee-NAH-reh' },
      { term: 'viaggiare', means: 'to travel', say: 'vyahd-JAH-reh' },
      { term: 'nuotare', means: 'to swim', say: 'nwoh-TAH-reh' },
      { term: 'insieme', means: 'together', say: 'een-SYEH-meh' },
      { term: 'tardi', means: 'late', say: 'TAHR-dee' },
      { term: 'presto', means: 'early, soon', say: 'PREH-stoh' },
    ],
    homework: {
      deed: 'Sort 20 verbs into avere and essere, then write ten test sentences',
      how: '1. Write twenty verbs from this unit and ITAL 104 on a sheet of paper.\n2. Apply the three-question test to each and write A (avere) or E (essere) next to it.\n3. Check your list in a conjugator and fix any you got wrong.\n4. Write ten sentences about last weekend using ten of the verbs, with the right helper and ending.',
      link: 'https://www.wordreference.com/',
    },
  },
  {
    id: 'ital201-7',
    title: 'Imperfetto drills: scenes, habits and ages',
    minutes: 12,
    goals: [
      'Conjugate the imperfetto fast, including essere, fare, bere and dire',
      'Set a scene with age, time, weather and feelings',
      'Describe a habit from your own past',
    ],
    steps: [
      {
        say: 'Buongiorno! Today we practice the imperfetto until it comes out without thinking: endings first, then the stage you build with it.',
        board: {
          title: 'ITAL 201 · Lesson 7: Imperfetto drills',
          lines: ['The endings, fast', 'The four irregulars', 'Age, time, weather, feelings', 'Describing a habit'],
        },
      },
      {
        say: 'The endings are the same for every regular verb: -vo, -vi, -va, -vamo, -vate, -vano. Stress: pahr-LAH-voh, but pahr-lah-VAH-moh.',
        board: {
          title: 'The endings',
          lines: [
            'parlare → parlavo, parlavi, parlava',
            'parlavamo, parlavate, parlavano',
            'scrivere → scrivevo · dormire → dormivo',
            'Stress: parLAvo, parlaVAmo (noi, voi)',
          ],
        },
      },
      {
        speak: {
          text: 'Da piccola parlavo solo italiano a casa.',
          say: 'dah PEEK-koh-lah pahr-LAH-voh SOH-loh ee-tahl-YAH-noh ah KAH-zah',
          means: 'As a child I only spoke Italian at home.',
        },
      },
      {
        say: 'Notice that the endings never change by verb group. Only the vowel does: -a- for -are, -e- for -ere, and -i- for -ire. Dormivo, scrivevo.',
      },
      {
        say: 'Only four verbs you need are irregular, and they are not very irregular: essere, fare, bere and dire use an older stem.',
        board: {
          title: 'The four irregulars',
          lines: [
            'essere → ero, eri, era, eravamo',
            'fare → facevo, facevi, faceva',
            'bere → bevevo, bevevi, beveva',
            'dire → dicevo, dicevi, diceva',
          ],
        },
      },
      {
        phrase: {
          text: 'Mio nonno faceva il pane ogni sabato.',
          say: 'MEE-oh NOHN-noh fah-CHEH-vah eel PAH-neh OHN-yee SAH-bah-toh',
          means: 'My grandfather made bread every Saturday.',
        },
      },
      {
        phrase: {
          text: 'Quando ero piccolo, avevo un cane.',
          say: 'KWAHN-doh EH-roh PEEK-koh-loh ah-VEH-voh oon KAH-neh',
          means: 'When I was little, I had a dog.',
        },
      },
      { phrase: { text: 'Eravamo sempre insieme.', say: 'eh-rah-VAH-moh SEHM-preh een-SYEH-meh', means: 'We were always together.' } },
      { say: 'Avere has an ordinary imperfetto: avevo, avevi, aveva, avevamo, avevate, avevano. It is how you say ages and what you owned.' },
      { say: 'You already know these words from ITAL 102 and 104: weather, hours and feelings. Now they all move one step into the past.' },
      {
        say: 'Now the stage. Four kinds of detail almost always go in the imperfetto: age, time, weather and feelings.',
        board: {
          title: 'Setting the scene',
          lines: [
            'Age: Avevo dieci anni.',
            'Time: Erano le tre.',
            'Weather: Faceva caldo. Pioveva.',
            'Feeling: Ero stanco. Ero contenta.',
          ],
        },
      },
      {
        phrase: {
          text: 'Avevo dieci anni e abitavo a Torino.',
          say: 'ah-VEH-voh DYEH-chee AHN-nee eh ah-bee-TAH-voh ah too-REE-noh',
          means: 'I was ten and I lived in Turin.',
        },
      },
      {
        phrase: {
          text: 'Erano le tre e faceva molto caldo.',
          say: 'EH-rah-noh leh treh eh fah-CHEH-vah MOHL-toh KAHL-doh',
          means: 'It was three o’clock and it was very hot.',
        },
      },
      {
        speak: {
          text: 'Quando ero piccolo, andavo al mare ogni estate.',
          say: 'KWAHN-doh EH-roh PEEK-koh-loh ahn-DAH-voh ahl MAH-reh OHN-yee eh-STAH-teh',
          means: 'When I was little, I went to the sea every summer.',
        },
      },
      {
        check: {
          ask: 'Complete: “Quando avevo dieci anni, ___ a Bologna.” (abitare, io)',
          replies: ['ho abitato', 'abitavo', 'sono abitato', 'abitai'],
          right: 1,
          why: 'The sentence sets the scene of a time in your life, so the imperfetto: abitavo. Abitare takes avere, and abitai is a literary tense you do not need.',
        },
      },
      { say: 'Habits are the other big use. Words like sempre, ogni giorno, di solito and ogni estate tell you a thing happened again and again.' },
      {
        say: 'One trap: a habit with a count. Sono andato al mare tre volte is three separate trips, so the passato prossimo. Ogni estate andavo is a habit.',
      },
      {
        check: {
          ask: 'Which sentence is a habit, not a single event?',
          replies: [
            'Ieri sono andato al cinema.',
            'Tre volte ho visto quel film.',
            'Ogni sabato giocavamo a calcio.',
            'Ho giocato a calcio ieri.',
          ],
          right: 2,
          why: 'Ogni sabato giocavamo says it was your routine, so the imperfetto. The other three are one event or a counted number of events.',
        },
      },
      {
        say: 'C’è and ci sono move into the past as c’era and c’erano: c’era il sole, c’erano molti amici. They are the stage-setters of any story.',
      },
      { say: 'Describing a photograph is the best practice there is. A photo cannot move, so every verb in it is a scene verb, the imperfetto.' },
      {
        lab: {
          title: 'The trattoria table: the old photograph',
          at: 2,
          intro: 'Come to the trattoria table. Fiammetta has an old family photograph, and she wants you to describe the scene as it was.',
          steps: [
            {
              do: 'Look at the photograph',
              see: 'Fiammetta points: “Guarda! Questa è mia nonna, nel 1980.” The photo is old, yellow, full of people at a long table.',
            },
            {
              do: 'Describe the weather',
              ask: '“Nella foto ___ il sole.” (c’è, in the past)',
              replies: ['c’è', 'c’era', 'c’è stato'],
              right: 1,
              why: 'A photograph shows how things were, so the imperfetto: c’era il sole. C’è would be the present.',
            },
            {
              do: 'Say how old she was',
              ask: '“Mia nonna ___ trent’anni.” (avere, in the past)',
              replies: ['aveva', 'ha avuto', 'avevo'],
              right: 0,
              why: 'Age in the past is a description: aveva trent’anni. Avevo is the I form.',
            },
            {
              do: 'Say what the family did',
              ask: '“Ogni domenica noi ___ tutti insieme.” (mangiare)',
              replies: ['abbiamo mangiato', 'mangiavamo', 'mangiavate'],
              right: 1,
              why: 'Ogni domenica marks a habit, so the imperfetto: mangiavamo. Mangiavate would mean you all, not we.',
            },
            {
              do: 'Hear her story',
              see: 'Fiammetta smiles: “Esatto! Eravamo felici. Si mangiava, si cantava, si litigava per il calcio.” (Exactly! We were happy. We ate, we sang, we argued about soccer.)',
            },
          ],
          record: 'Describe a photograph from your past in four sentences, using the imperfetto each time.',
          after: 'That is what the imperfetto does best: it makes a picture stand still so others can see it.',
        },
      },
      {
        solve: {
          title: 'Imperfetto of bere',
          prompt: 'Write the noi form of bere in the imperfetto. (Remember: bere uses the older stem bev-.)',
          answer: 'bevevamo',
          hints: ['The stem is bev-, then the -e- of -ere verbs, then the noi ending.', 'bev + e + vamo.'],
          solution: 'The stem of bere in the imperfetto is bev-. Add -evamo for noi: bevevamo.',
          after: 'Bevevamo: we used to drink, stressed on the VA: beh-veh-VAH-moh.',
        },
      },
      {
        translate: {
          ask: 'Write in Italian: When I was ten, I lived in Rome.',
          accept: [
            'Quando avevo dieci anni, abitavo a Roma.',
            'quando avevo dieci anni abitavo a Roma',
            'a dieci anni abitavo a Roma',
            'quando avevo dieci anni vivevo a Roma',
          ],
          hint: 'Avevo dieci anni + abitavo.',
        },
      },
      {
        translate: {
          ask: 'Write in Italian: It was raining and I was tired.',
          accept: ['Pioveva e io ero stanco.', 'pioveva e ero stanco', 'pioveva e io ero stanca', 'pioveva e ero stanca'],
          hint: 'Pioveva + ero.',
        },
      },
      {
        listen: {
          text: 'Da bambino giocavo sempre in strada con i miei amici.',
          ask: 'What does the speaker describe?',
          replies: ['A childhood habit', 'A single game he played yesterday', 'What he will do next week', 'A game he lost'],
          right: 0,
          why: 'Da bambino and sempre mark a habit from childhood, in the imperfetto: giocavo.',
        },
      },
      { speak: { text: 'Faceva freddo e nevicava.', say: 'fah-CHEH-vah FREHD-doh eh neh-vee-KAH-vah', means: 'It was cold and it was snowing.' } },
      {
        note: {
          prompt: 'Write four sentences about a place you lived in as a child: age, weather, a habit and a feeling.',
          example: 'Avevo sette anni. Abitavo in una casa piccola. D’estate faceva caldo. Ero sempre contento.',
        },
      },
      { pause: 'Domande? Any questions about the endings or the irregulars? Ask me, hold V to talk or type it.' },
      { say: 'Next time we put the two tenses side by side and learn how to choose in the tricky cases.' },
    ],
    recap: [
      'Regular imperfetto: -vo, -vi, -va, -vamo, -vate, -vano, stress the vowel before the v, but not in noi and voi: parlavo, parlavamo.',
      'Four irregulars: ero, facevo, bevevo, dicevo. Say them until they feel normal.',
      'Age, time, weather and feelings in the past go in the imperfetto: avevo dieci anni, erano le tre, faceva caldo, ero stanco.',
      'A habit is the imperfetto, but a counted number of events is the passato prossimo: tre volte ho visto.',
    ],
    words: [
      { term: 'avevo dieci anni', means: 'I was ten years old', say: 'ah-VEH-voh DYEH-chee AHN-nee' },
      { term: 'erano le tre', means: 'it was three o’clock', say: 'EH-rah-noh leh treh' },
      { term: 'faceva caldo', means: 'it was hot', say: 'fah-CHEH-vah KAHL-doh' },
      { term: 'pioveva', means: 'it was raining', say: 'pyoh-VEH-vah' },
      { term: 'nevicava', means: 'it was snowing', say: 'neh-vee-KAH-vah' },
      { term: 'ero stanco/a', means: 'I was tired', say: 'EH-roh STAHN-koh / STAHN-kah' },
      { term: 'ogni estate', means: 'every summer', say: 'OHN-yee eh-STAH-teh' },
      { term: 'ogni sabato', means: 'every Saturday', say: 'OHN-yee SAH-bah-toh' },
      { term: 'abitavo', means: 'I used to live', say: 'ah-bee-TAH-voh' },
      { term: 'giocavo', means: 'I used to play', say: 'joh-KAH-voh' },
      { term: 'c’era', means: 'there was', say: 'CHEH-rah' },
    ],
    homework: {
      deed: 'Describe an old family photograph in Italian, eight sentences',
      how: '1. Choose a real photograph from your family or your own past (a printed one or one on your phone).\n2. Write eight sentences about it in the imperfetto: who is there, how old they were, the weather, what people usually did.\n3. Read it aloud once, stressing the vowel before the v (in io, lui and loro forms).\n4. Keep the photograph and your text together as one page.',
      link: 'https://www.wordreference.com/',
    },
  },
  {
    id: 'ital201-8',
    title: 'Which tense? Hard cases and self-checking',
    minutes: 13,
    goals: [
      'Choose the right past tense in the tricky cases',
      'Use a two-label test to check a whole paragraph',
      'Edit a flawed story into a correct one',
    ],
    steps: [
      {
        say: 'Buongiorno! You can use both tenses. Now we face the cases where the choice is hard, and learn how to check your own work.',
        board: {
          title: 'ITAL 201 · Lesson 8: Which tense?',
          lines: [
            'Hard cases: duration, counting, meaning',
            'A two-label test for a paragraph',
            'Editing a flawed story',
            'Your own checking routine',
          ],
        },
      },
      {
        say: 'Case one: a stretch of time that is over. Ho abitato a Roma per tre anni says it was a period with an end, so usually the passato prossimo.',
        board: {
          title: 'Hard case 1: duration',
          lines: [
            'Ho abitato a Roma per tre anni.',
            '   a period with an end → passato prossimo',
            'Abitavo a Roma. (scene, no end in view)',
            'per + time = a finished span',
          ],
        },
      },
      {
        phrase: { text: 'Ho abitato a Roma per tre anni.', say: 'OH ah-bee-TAH-toh ah ROH-mah pehr treh AHN-nee', means: 'I lived in Rome for three years.' },
      },
      { say: 'Per means for. It names how long a finished period lasted: per tre anni, per due ore, per un mese. A period with an end is an event.' },
      {
        say: 'Case two: the count. Una volta, due volte, tre volte add up events. Sono stato a Napoli due volte. Compare ogni estate andavo, a habit.',
      },
      {
        say: 'Case three: a few verbs mean different things in each tense. You know conoscere. Sapere does the same: sapevo is I knew, ho saputo is I found out.',
        board: {
          title: 'Hard case 3: the meaning shifts',
          lines: [
            'Sapevo la verità. = I knew the truth.',
            'Ho saputo la verità. = I found out the truth.',
            'Conoscevo Anna. = I knew Anna.',
            'Ho conosciuto Anna. = I met Anna.',
          ],
        },
      },
      {
        phrase: {
          text: 'Ieri ho saputo che il treno era cancellato.',
          say: 'YEH-ree OH sah-POO-toh keh eel TREH-noh EH-rah kahn-chehl-LAH-toh',
          means: 'Yesterday I found out the train was cancelled.',
        },
      },
      { phrase: { text: 'Ho visto quel film tre volte.', say: 'OH VEE-stoh kwehl feelm treh VOHL-teh', means: 'I saw that film three times.' } },
      { phrase: { text: 'Conoscevo bene Roma.', say: 'koh-noh-SHEH-voh BEH-neh ROH-mah', means: 'I knew Rome well.' } },
      {
        speak: { text: 'Sono stato a Napoli due volte.', say: 'SOH-noh STAH-toh ah NAH-poh-lee DOO-eh VOHL-teh', means: 'I have been to Naples twice.' },
      },
      {
        check: {
          ask: 'Which sentence says you found out something yesterday?',
          replies: [
            'Ieri sapevo la notizia.',
            'Ieri ho saputo la notizia.',
            'Ieri so la notizia.',
            'Ieri sono saputo la notizia.',
          ],
          right: 1,
          why: 'Ho saputo means I found out: a single moment, so the passato prossimo. Sapevo means you already knew it.',
        },
      },
      {
        say: 'Time words help but never decide. Poi, all’improvviso and ieri lean toward events. Sempre, di solito and mentre lean toward the scene.',
      },
      {
        say: 'Now a method for checking a whole paragraph. Underline every verb. Next to each write S for scene or E for event.',
        board: {
          title: 'The two-label test',
          lines: [
            'Underline every verb in the paragraph.',
            'S = scene, mood, habit, what was going on',
            'E = something that happened and finished',
            'Read only the E verbs: do they tell the plot?',
          ],
        },
      },
      {
        say: 'Read just the E verbs in order. If they tell the plot, you have the passato prossimo right. If the plot is missing, you wrote an event as a scene.',
      },
      {
        speak: {
          text: 'Pioveva, quindi sono rimasto a casa.',
          say: 'pyoh-VEH-vah KWEEN-dee SOH-noh ree-MAH-stoh ah KAH-zah',
          means: 'It was raining, so I stayed home.',
        },
      },
      {
        check: {
          ask: 'Label the verbs: “Era sera. Sono uscito e ho visto Luca.” Which are the E verbs?',
          replies: ['Era only', 'Sono uscito and ho visto', 'All three', 'Era and ho visto'],
          right: 1,
          why: 'Era describes the evening, an S. Sono uscito and ho visto are things that happened one after another: E.',
        },
      },
      { say: 'The meaning of a verb does not change by itself. Your picture does. Ask: is this the scene, or is this the story moving forward?' },
      { say: 'Do this on paper the first few times. After a month you will do it in your head, as you speak.' },
      { say: 'One more check: for every E verb, check the helper and the ending. Is it avere or essere? Does the participle match the subject?' },
      {
        lab: {
          title: 'The newsstand: edit the story',
          at: 1,
          intro: 'Come to the newsstand. Tullio wrote a little story for the paper, but the tenses are muddled. Help him correct it.',
          steps: [
            {
              do: 'Read the muddled text',
              see: 'Tullio reads: “Ieri ho piovuto e io ho essere stanco. Sono uscito per un caffè.” He shakes his head. “Qualcosa non va.”',
            },
            {
              do: 'Fix the weather',
              ask: 'Which is the right way to say it was raining?',
              replies: ['Ha piovuto.', 'Pioveva.', 'Piovevo.'],
              right: 1,
              why: 'Weather as a scene goes in the imperfetto: pioveva. It never takes io.',
            },
            {
              do: 'Fix the feeling',
              ask: 'Which is right for “I was tired”?',
              replies: ['Sono stato stanco.', 'Ero stanco.', 'Ho essere stanco.'],
              right: 1,
              why: 'A feeling that sets the scene is the imperfetto: ero stanco. Ho essere is never right, because essere is its own helper.',
            },
            {
              do: 'Check the event',
              ask: '“Sono uscito per un caffè” is the event. Is the helper right?',
              replies: ['Yes: uscire takes essere', 'No: it should be ho uscito', 'No: it should be sono uscire'],
              right: 0,
              why: 'Uscire is movement, so it takes essere: sono uscito. Tullio smiles, because the last sentence was correct all along.',
            },
            {
              do: 'Read the corrected story',
              see: 'Tullio reads: “Ieri pioveva e io ero stanco. Sono uscito per un caffè.” Scene, scene, event. “Perfetto!”',
            },
          ],
          record: 'Take a short paragraph of your own and mark each verb S or E.',
          after: 'You edited like a proofreader: scene, then event, then check the helper.',
        },
      },
      {
        solve: {
          title: 'Count the events',
          prompt: 'How many verbs in this story are events (E), not scenes? “Ieri pioveva. Sono uscito. Ho incontrato Anna. Era felice. Abbiamo parlato un’ora.”',
          answer: 3,
          unit: 'events',
          hints: [
            'Pioveva and era are the scene. Which verbs are things that happened and finished?',
            'Sono uscito, ho incontrato, abbiamo parlato.',
          ],
          solution: 'The events are sono uscito, ho incontrato and abbiamo parlato: three verbs. Pioveva and era are the scene.',
          after: 'Three events, two scene verbs. A balance like that reads well.',
        },
      },
      {
        translate: {
          ask: 'Write in Italian: I lived in Milan for two years. (use abitare)',
          accept: [
            'Ho abitato a Milano per due anni.',
            'ho abitato a milano per due anni',
            'per due anni ho abitato a Milano',
            'io ho abitato a Milano per due anni',
          ],
          hint: 'Per due anni = a period with an end.',
        },
      },
      {
        translate: {
          ask: 'Write in Italian: Yesterday I found out the news.',
          accept: [
            'Ieri ho saputo la notizia.',
            'ho saputo la notizia ieri',
            'ieri ho saputo le notizie',
            'ho saputo le notizie ieri',
          ],
          hint: 'Saputo means found out.',
        },
      },
      {
        listen: {
          text: 'Una volta sono andato a Venezia, ma ogni estate andavo al mare.',
          ask: 'What is the difference between the two verbs?',
          replies: [
            'The first is one trip, the second a habit',
            'The first is a habit, the second one trip',
            'Both are habits',
            'Both are one trip',
          ],
          right: 0,
          why: 'Sono andato is one trip. Andavo, with ogni estate, is a habit.',
        },
      },
      {
        speak: {
          text: 'Ieri ho saputo una bella notizia.',
          say: 'YEH-ree OH sah-POO-toh OO-nah BEHL-lah noh-TEE-tsyah',
          means: 'Yesterday I found out some good news.',
        },
      },
      {
        note: {
          prompt: 'Write your own checking routine for a story in Italian in three short steps.',
          example: '1. Underline every verb and label S or E. 2. Check helper and ending on each E verb. 3. Read it aloud once.',
        },
      },
      { pause: 'Domande? Any questions about the hard cases or the checking method? Ask me, hold V to talk or type it.' },
      { say: 'Unit 3 begins next. You take these tenses to work: a hotel, a pharmacy, a résumé and a lost bag.' },
    ],
    recap: [
      'A finished stretch of time (per tre anni) and a counted number (due volte) are events: the passato prossimo.',
      'Sapevo is I knew, ho saputo is I found out. Conoscevo is I knew, ho conosciuto is I met.',
      'Label every verb S (scene, habit) or E (event). The E verbs, read alone, should tell the plot.',
      'Check every E verb for its helper and its ending before you call a story finished.',
    ],
    words: [
      { term: 'per tre anni', means: 'for three years', say: 'pehr treh AHN-nee' },
      { term: 'una volta', means: 'once, one time', say: 'OO-nah VOHL-tah' },
      { term: 'due volte', means: 'twice', say: 'DOO-eh VOHL-teh' },
      { term: 'ho saputo', means: 'I found out', say: 'OH sah-POO-toh' },
      { term: 'sapevo', means: 'I knew', say: 'sah-PEH-voh' },
      { term: 'la notizia', means: 'the news (one item)', say: 'lah noh-TEE-tsyah' },
      { term: 'quindi', means: 'so, therefore', say: 'KWEEN-dee' },
      { term: 'cancellato', means: 'cancelled', say: 'kahn-chehl-LAH-toh' },
      { term: 'la verità', means: 'the truth', say: 'lah veh-ree-TAH' },
      { term: 'ho incontrato', means: 'I met, I ran into', say: 'OH een-kohn-TRAH-toh' },
    ],
    homework: {
      deed: 'Proofread a short story of yours with the S and E method',
      how: '1. Take the story you wrote in lesson 4 (or write a new one of six sentences about last week).\n2. Underline every verb and label it S or E.\n3. For each E verb, check the helper and the participle ending against a conjugator.\n4. Rewrite any sentence you corrected, and keep the before and after.',
      link: 'https://www.wordreference.com/',
    },
  },
  {
    id: 'ital201-9',
    title: 'At the hotel: reporting a problem',
    minutes: 13,
    goals: [
      'Tell what went wrong the night before, with both past tenses',
      'Ask politely for a fix, another room or a refund',
      'Write a short complaint email from a ready frame',
    ],
    steps: [
      {
        say: 'Buongiorno! Unit 3 is about work and real life: using your Italian where it counts. Today we start in a hotel.',
        board: {
          title: 'ITAL 201 · Lesson 9: At the hotel',
          lines: [
            'A real case: a cold room in Bologna',
            'Say what happened, in order',
            'Ask for exactly what you want',
            'Write a short, calm email',
          ],
        },
      },
      { say: 'Our case: you slept in a cold room in Bologna, and the heating was broken. You must tell the hotel, at the desk and then by email.' },
      { say: 'Before you speak, gather your facts: the booking confirmation, the room number and the times. Facts are what make a complaint work.' },
      {
        say: 'Start with the facts in the passato prossimo: when you booked, when you arrived, what you did about it. Keep each sentence short.',
        board: {
          title: 'The facts',
          lines: [
            'Ho prenotato una camera doppia per due notti.',
            'Siamo arrivati alle otto di sera.',
            'Ho chiamato la reception alle undici.',
            'Ma nessuno ha risposto.',
          ],
        },
      },
      {
        phrase: {
          text: 'Ho prenotato una camera per due notti.',
          say: 'OH preh-noh-TAH-toh OO-nah KAH-meh-rah pehr DOO-eh NOHT-tee',
          means: 'I booked a room for two nights.',
        },
      },
      {
        phrase: {
          text: 'Siamo arrivati alle otto di sera.',
          say: 'SYAH-moh ahr-ree-VAH-tee AHL-leh OHT-toh dee SEH-rah',
          means: 'We arrived at eight in the evening.',
        },
      },
      {
        say: 'Then the scene in the imperfetto: what the room was like. It was cold, the heating did not work, the window was broken.',
        board: {
          title: 'The scene',
          lines: [
            'Nella camera faceva molto freddo.',
            'Il riscaldamento non funzionava.',
            'La finestra era rotta.',
            'C’erano due coperte sottili.',
          ],
        },
      },
      {
        phrase: {
          text: 'Il riscaldamento non funzionava.',
          say: 'eel ree-skahl-dah-MEHN-toh nohn foon-tsyoh-NAH-vah',
          means: 'The heating was not working.',
        },
      },
      {
        phrase: {
          text: 'Nella camera faceva molto freddo.',
          say: 'NEHL-lah KAH-meh-rah fah-CHEH-vah MOHL-toh FREHD-doh',
          means: 'It was very cold in the room.',
        },
      },
      {
        speak: {
          text: 'Ho chiamato la reception alle undici.',
          say: 'OH kyah-MAH-toh lah reh-SEHP-shohn AHL-leh OON-dee-chee',
          means: 'I called reception at eleven.',
        },
      },
      {
        say: 'With hotel staff use Lei, the polite you. Start with Mi scusi, state the problem and ask for one clear thing. Calm is what gets results.',
        board: {
          title: 'Polite and clear',
          lines: [
            'Mi scusi, ho un problema con la camera.',
            'Può mandare qualcuno, per favore?',
            'Vorrei cambiare camera.',
            'Vorrei un rimborso parziale.',
          ],
        },
      },
      {
        phrase: {
          text: 'Mi scusi, ho un problema con la camera.',
          say: 'mee SKOO-zee OH oon proh-BLEH-mah kohn lah KAH-meh-rah',
          means: 'Excuse me, I have a problem with the room.',
        },
      },
      {
        speak: {
          text: 'Mi scusi, ho un problema con la camera.',
          say: 'mee SKOO-zee OH oon proh-BLEH-mah kohn lah KAH-meh-rah',
          means: 'Excuse me, I have a problem with the room.',
        },
      },
      {
        say: 'Nessuno means nobody. Before the verb it needs no non: Nessuno ha risposto. After the verb you add non: Non ha risposto nessuno. Both are correct.',
      },
      {
        check: {
          ask: 'Which sentence is an event, not the scene?',
          replies: [
            'Faceva molto freddo.',
            'La finestra era rotta.',
            'Ho chiamato la reception alle undici.',
            'Il riscaldamento non funzionava.',
          ],
          right: 2,
          why: 'Ho chiamato is something you did at one moment: an event. The other three describe how the room was: scene, imperfetto.',
        },
      },
      { say: 'Decide what you want before you ask: a fix now, another room, or money back later. One clear request is solved faster than three.' },
      {
        speak: {
          text: 'Vorrei cambiare camera, per favore.',
          say: 'vohr-REH-ee kahm-BYAH-reh KAH-meh-rah pehr fah-VOH-reh',
          means: 'I would like to change rooms, please.',
        },
      },
      {
        say: 'Now the email. We use a ready frame, since formal emails get their own class in ITAL 301. Greeting, reason, facts, scene, request, closing.',
        board: {
          title: 'A short email',
          lines: [
            'Gentile signora Rossi,',
            'Le scrivo per segnalare un problema.',
            '(the facts) (the scene)',
            'Vorrei un rimborso parziale.',
            'Cordiali saluti, Anna Bianchi',
          ],
        },
      },
      { say: 'Keep it short: dates, times, one request. Do not shout and do not insult. A calm email with exact times is hard to ignore.' },
      {
        check: {
          ask: 'Which sentence asks for a refund politely?',
          replies: [
            'Voglio i miei soldi subito.',
            'Vorrei un rimborso parziale.',
            'Rimborso parziale, grazie.',
            'Mi date i soldi!',
          ],
          right: 1,
          why: 'Vorrei is the polite form you learned in ITAL 102, and it works for any request. The others sound like orders.',
        },
      },
      { say: 'Practical tip: photograph the problem, with the time showing, and keep a copy of every message. Evidence beats memory every time.' },
      {
        lab: {
          title: 'The newsstand: the reception desk',
          at: 1,
          intro: 'Come to the newsstand. Signor Tullio is playing the hotel receptionist today, and you must report your cold night to him.',
          steps: [
            {
              do: 'Walk up to the desk',
              see: 'Tullio smiles: “Buongiorno, signore. Come posso aiutarla?” (Good morning. How can I help you?) He uses Lei, so you will too.',
            },
            {
              do: 'Start with the facts',
              ask: 'Which sentence tells him when you arrived?',
              replies: ['Arrivavo alle otto.', 'Sono arrivato alle otto.', 'Arrivo alle otto ieri.'],
              right: 1,
              why: 'Arriving at a given time is one event: sono arrivato. Arrivare takes essere, and a woman says sono arrivata.',
            },
            {
              do: 'Describe the room',
              ask: 'Which sentence describes the heating?',
              replies: [
                'Il riscaldamento ha non funzionato.',
                'Il riscaldamento non funzionava.',
                'Il riscaldamento non è funzionare.',
              ],
              right: 1,
              why: 'How the room was is the scene: non funzionava, in the imperfetto.',
            },
            {
              do: 'Ask for what you want',
              ask: 'Which is the polite request?',
              replies: ['Cambio camera.', 'Vorrei cambiare camera.', 'Voglio un’altra camera.'],
              right: 1,
              why: 'Vorrei cambiare camera is polite and clear.',
            },
            {
              do: 'Hear his reply',
              see: 'Tullio nods: “Mi dispiace molto. Le diamo subito un’altra camera.” (I am very sorry. We will give you another room at once.) A calm report works.',
            },
          ],
          record: 'Write the three sentences you would say first at the desk: two facts and one request.',
          after: 'Facts, scene, request. That order works in any language and in any complaint.',
        },
      },
      {
        translate: {
          ask: 'Write in Italian: I booked a room for two nights. (a man)',
          accept: [
            'Ho prenotato una camera per due notti.',
            'ho prenotato una camera per due notti',
            'io ho prenotato una camera per due notti',
            'ho prenotato una stanza per due notti',
          ],
          hint: 'Prenotare takes avere.',
        },
      },
      {
        translate: {
          ask: 'Write in Italian: The heating was not working.',
          accept: [
            'Il riscaldamento non funzionava.',
            'il riscaldamento non funzionava',
            'non funzionava il riscaldamento',
            'il riscaldamento era rotto',
          ],
          hint: 'Use the imperfetto: funzionava.',
        },
      },
      {
        listen: {
          text: 'Ho chiamato la reception, ma nessuno ha risposto.',
          ask: 'What happened?',
          replies: ['Nobody answered the call', 'Reception answered at once', 'The room was changed', 'The call was cancelled'],
          right: 0,
          why: 'Ho chiamato is I called, and nessuno ha risposto is nobody answered. Risposto is the participle of rispondere.',
        },
      },
      {
        explain: {
          ask: 'Explain how you would organize a complaint: what goes in the passato prossimo, what goes in the imperfetto, and what you ask for.',
          look: ['events', 'scene', 'request'],
          model: 'First I tell the events in order with the passato prossimo: I booked, I arrived, I called. Then I describe how things were with the imperfetto. At the end I make one clear, polite request with vorrei.',
        },
      },
      { pause: 'Domande? Any questions about the facts, the scene or the email frame? Ask me, hold V to talk or type it.' },
      { say: 'Next time we go to a pharmacy and learn to tell what happened to your body, and the number to dial when it is serious.' },
    ],
    recap: [
      'A complaint has an order: the facts (passato prossimo), the scene (imperfetto), then one clear request.',
      'With staff use Lei and Mi scusi. Vorrei makes any request polite: vorrei cambiare camera, vorrei un rimborso parziale.',
      'A short email: Gentile…, Le scrivo per…, the facts, the request, Cordiali saluti.',
      'Keep proof: your booking confirmation, a photo with the time showing, and a copy of every message.',
    ],
    words: [
      { term: 'la prenotazione', means: 'the booking', say: 'lah preh-noh-tah-TSYOH-neh' },
      { term: 'la camera', means: 'the room', say: 'lah KAH-meh-rah' },
      { term: 'il riscaldamento', means: 'the heating', say: 'eel ree-skahl-dah-MEHN-toh' },
      { term: 'funzionare', means: 'to work (a machine)', say: 'foon-tsyoh-NAH-reh' },
      { term: 'la reception', means: 'the front desk', say: 'lah reh-SEHP-shohn' },
      { term: 'mi scusi', means: 'excuse me (polite)', say: 'mee SKOO-zee' },
      { term: 'un rimborso', means: 'a refund', say: 'oon reem-BOHR-soh' },
      { term: 'cambiare camera', means: 'to change rooms', say: 'kahm-BYAH-reh KAH-meh-rah' },
      { term: 'gentile signora', means: 'dear madam (in a letter)', say: 'jehn-TEE-leh seen-YOH-rah' },
      { term: 'cordiali saluti', means: 'kind regards', say: 'kohr-DYAH-lee sah-LOO-tee' },
    ],
    homework: {
      deed: 'Write a complaint email in Italian about a hotel night (real or made up)',
      how: '1. Imagine a hotel stay with one problem (cold room, noise, broken lock), or use a real one.\n2. Write an email of six to eight sentences using the frame: greeting, Le scrivo per…, the facts in the passato prossimo, the scene in the imperfetto, one request with vorrei, Cordiali saluti.\n3. Check each participle and helper in a conjugator.\n4. Save the email as a file. Do not send it unless the problem really happened.',
      link: 'https://www.wordreference.com/',
    },
  },
  {
    id: 'ital201-10',
    title: 'At the pharmacy: telling what happened',
    minutes: 13,
    goals: [
      'Tell what happened to you yesterday, with both past tenses',
      'Understand the questions a pharmacist asks and answer them',
      'Know the emergency number and the words to use',
    ],
    steps: [
      {
        say: 'Buongiorno! Today you learn to describe what happened to your body, which is exactly what a pharmacist or a doctor will ask you.',
        board: {
          title: 'ITAL 201 · Lesson 10: At the pharmacy',
          lines: [
            'A real case: a sore ankle after soccer',
            'Tell what happened, in order',
            'The pharmacist’s questions',
            'The emergency number',
          ],
        },
      },
      { say: 'Our case: yesterday you hurt your ankle playing soccer. Today you walk into an Italian farmacia and have to explain what happened.' },
      {
        say: 'Look for the green cross. A pharmacist can advise on small problems and sell medicine without a prescription. For anything serious, see a doctor.',
      },
      {
        say: 'First, what happened. Mi sono fatto male is reflexive, so it takes essere. A woman says mi sono fatta male. The ankle is alla caviglia.',
        board: {
          title: 'What happened',
          lines: [
            'Ieri mi sono fatto male alla caviglia.',
            'Giocavo a calcio quando sono caduto.',
            'Ho sentito un dolore forte.',
            'Woman: mi sono fatta male',
          ],
        },
      },
      {
        phrase: {
          text: 'Ieri mi sono fatto male alla caviglia.',
          say: 'YEH-ree mee SOH-noh FAHT-toh MAH-leh AHL-lah kah-VEEL-yah',
          means: 'Yesterday I hurt my ankle.',
        },
      },
      {
        phrase: {
          text: 'Giocavo a calcio quando sono caduto.',
          say: 'joh-KAH-voh ah KAHL-choh KWAHN-doh SOH-noh kah-DOO-toh',
          means: 'I was playing soccer when I fell.',
        },
      },
      {
        speak: {
          text: 'Giocavo a calcio quando sono caduto.',
          say: 'joh-KAH-voh ah KAHL-choh KWAHN-doh SOH-noh kah-DOO-toh',
          means: 'I was playing soccer when I fell.',
        },
      },
      {
        say: 'Notice the pattern from lesson 4: giocavo is the scene, a long action, and sono caduto is the event that cut in. Cadere takes essere.',
      },
      {
        say: 'Now listen to the pharmacist. The questions come in Lei and in the passato prossimo, so you can copy their verb in your answer.',
        board: { title: 'What the pharmacist asks', lines: ['Quando è successo?', 'Che cosa ha fatto?', 'Ha preso qualcosa?', 'Ha qualche allergia?'] },
      },
      {
        say: 'Quando è successo? is When did it happen? Ha preso qualcosa? is Have you taken anything? Answer with the same verb: Ho preso, or Non ho preso niente.',
      },
      { phrase: { text: 'Ieri sera, verso le sei.', say: 'YEH-ree SEH-rah VEHR-soh leh SEH-ee', means: 'Last night, around six.' } },
      { speak: { text: 'Ho sentito un dolore forte.', say: 'OH sehn-TEE-toh oon doh-LOH-reh FOHR-teh', means: 'I felt a sharp pain.' } },
      {
        check: {
          ask: 'Which is a correct answer to “Ha preso qualcosa?”',
          replies: [
            'No, non ho preso niente.',
            'No, non sono preso niente.',
            'No, ho non preso niente.',
            'No, non preso ho niente.',
          ],
          right: 0,
          why: 'Prendere takes avere, and non goes right before the helper: non ho preso niente. The others use the wrong helper or the wrong order.',
        },
      },
      {
        say: 'Some words you will see on the shelves and at the counter. Learn the first two; they save you trouble.',
        board: {
          title: 'Words at the counter',
          lines: [
            'la ricetta = the prescription',
            'senza ricetta = without a prescription',
            'il bugiardino = the leaflet in the box',
            'la pastiglia · il cerotto = tablet · bandage',
          ],
        },
      },
      {
        say: 'Il bugiardino is a joking nickname, “the little liar.” It is the leaflet in the box. Read it, and follow what it and the pharmacist say.',
      },
      {
        say: 'Be clear about roles. You describe what happened. The pharmacist advises. A doctor decides. This class teaches you to describe, not to treat anyone.',
      },
      {
        phrase: { text: 'Ho preso una pastiglia ieri sera.', say: 'OH PREH-zoh OO-nah pah-STEEL-yah YEH-ree SEH-rah', means: 'I took a tablet last night.' },
      },
      {
        speak: {
          text: 'Vorrei qualcosa per il dolore, per favore.',
          say: 'vohr-REH-ee kwahl-KOH-zah pehr eel doh-LOH-reh pehr fah-VOH-reh',
          means: 'I would like something for the pain, please.',
        },
      },
      {
        say: 'The serious case: the emergency number is 112, across Europe. 118 (ambulance) and 113 (police) also exist. Say where you are.',
        board: {
          title: 'In an emergency',
          lines: [
            '112 = the emergency number in Italy',
            'Ho bisogno di un’ambulanza.',
            'C’è stato un incidente.',
            'Sono in via… / Mi sento male.',
          ],
        },
      },
      {
        check: {
          ask: 'Which number do you call first in an emergency in Italy?',
          replies: ['911', '999', '112', '100'],
          right: 2,
          why: '112 is the emergency number in Italy and the rest of Europe. 911 is the number in the United States, so it will not help you there.',
        },
      },
      {
        lab: {
          title: 'The demonstration table: the pharmacy counter',
          at: 0,
          intro: 'Come to the demonstration table. I have set it up as a pharmacy counter, and you will describe what happened to you. Pronto?',
          steps: [
            {
              do: 'Step up to the counter',
              see: 'The pharmacist asks: “Buongiorno, mi dica.” (Good morning, tell me.) That is the polite way of saying, What can I do for you?',
            },
            {
              do: 'Say what happened',
              ask: 'Which sentence says you hurt your ankle yesterday?',
              replies: [
                'Ieri mi faccio male alla caviglia.',
                'Ieri mi sono fatto male alla caviglia.',
                'Ieri ho fatto male la caviglia.',
              ],
              right: 1,
              why: 'Farsi male is reflexive, so essere: mi sono fatto male. A woman says mi sono fatta male.',
            },
            {
              do: 'Set the scene',
              ask: 'Which sentence says you were playing soccer when you fell?',
              replies: [
                'Giocavo a calcio quando sono caduto.',
                'Ho giocato a calcio quando cadevo.',
                'Giocavo a calcio quando cadevo.',
              ],
              right: 0,
              why: 'The long action is giocavo, and the short event that cut in is sono caduto.',
            },
            {
              do: 'Answer her question',
              ask: 'She asks: “Ha preso qualcosa?” You took nothing. You say:',
              replies: ['Non prendo niente.', 'Non ho preso niente.', 'Non sono preso niente.'],
              right: 1,
              why: 'Prendere takes avere: non ho preso niente.',
            },
            {
              do: 'Hear her advice',
              see: 'The pharmacist says: “Metta del ghiaccio e vada dal medico se il dolore continua.” (Put on ice, and see a doctor if the pain continues.) Listen to her. She knows the case, you do not.',
            },
          ],
          record: 'Write three sentences telling a pharmacist what happened and when.',
          after: 'You described it clearly, and that is all you have to do. The advice is the pharmacist’s job.',
        },
      },
      {
        translate: {
          ask: 'Write in Italian: Yesterday I hurt my ankle. (a woman)',
          accept: [
            'Ieri mi sono fatta male alla caviglia.',
            'mi sono fatta male alla caviglia ieri',
            'ieri mi sono fatta male alla caviglia',
          ],
          hint: 'Farsi male is reflexive. A woman: fatta.',
        },
      },
      {
        translate: {
          ask: 'Write in Italian: I did not take anything.',
          accept: ['Non ho preso niente.', 'non ho preso nulla', 'non ho preso niente', 'io non ho preso niente'],
          hint: 'Non goes before ho.',
        },
      },
      {
        listen: {
          text: 'Mi sono fatta male ieri pomeriggio e ho preso una pastiglia.',
          ask: 'What did the speaker do?',
          replies: [
            'She hurt herself and took a tablet',
            'She bought a tablet and then hurt herself',
            'She took a tablet and then fell',
            'She asked for a doctor',
          ],
          right: 0,
          why: 'Mi sono fatta male is she hurt herself, and ho preso una pastiglia is I took a tablet. The order is as heard.',
        },
      },
      {
        explain: {
          ask: 'Explain which tense you use for what happened to you and which for the scene when you describe an injury.',
          look: ['passato prossimo', 'imperfetto', 'scene'],
          model: 'The passato prossimo tells the events: mi sono fatto male, sono caduto. The imperfetto sets the scene, what I was doing: giocavo a calcio.',
        },
      },
      { pause: 'Domande? Any questions about the pharmacy words or the emergency number? Ask me, hold V to talk or type it.' },
      { say: 'Next time we write your CV and answer a job interview, using the past tenses to tell what you have done.' },
    ],
    recap: [
      'Say what happened with the passato prossimo and the scene with the imperfetto: giocavo a calcio quando sono caduto.',
      'Farsi male is reflexive and takes essere: mi sono fatto male, mi sono fatta male.',
      'Answer the pharmacist with her own verb: Ha preso qualcosa? Non ho preso niente. Know the words ricetta and bugiardino.',
      'The emergency number in Italy is 112. Say who you are, where you are and what happened.',
    ],
    words: [
      { term: 'la farmacia', means: 'the pharmacy', say: 'lah fahr-mah-CHEE-ah' },
      { term: 'il farmacista', means: 'the pharmacist', say: 'eel fahr-mah-CHEE-stah' },
      { term: 'la caviglia', means: 'the ankle', say: 'lah kah-VEEL-yah' },
      { term: 'il dolore', means: 'the pain', say: 'eel doh-LOH-reh' },
      { term: 'mi sono fatto male', means: 'I hurt myself', say: 'mee SOH-noh FAHT-toh MAH-leh' },
      { term: 'la ricetta', means: 'the prescription', say: 'lah ree-CHEHT-tah' },
      { term: 'senza ricetta', means: 'without a prescription', say: 'SEHN-tsah ree-CHEHT-tah' },
      { term: 'il bugiardino', means: 'the leaflet in the box', say: 'eel boo-jahr-DEE-noh' },
      { term: 'la pastiglia', means: 'the tablet', say: 'lah pah-STEEL-yah' },
      { term: 'il cerotto', means: 'the adhesive bandage', say: 'eel cheh-ROHT-toh' },
      { term: 'un’ambulanza', means: 'an ambulance', say: 'oon-ahm-boo-LAHN-tsah' },
    ],
    homework: {
      deed: 'Write an emergency and pharmacy phrase card in Italian',
      how: '1. On a card or a note on your phone, write: 112 and its meaning; Ho bisogno di un’ambulanza; C’è stato un incidente; Sono in via…; Mi sento male.\n2. Add two sentences telling a minor mishap you could describe (a headache last night, a sore knee yesterday), with the passato prossimo and the imperfetto.\n3. Read it aloud twice.\n4. Do not use it to decide real treatment. For that, ask a real pharmacist or doctor.',
      link: 'https://www.wordreference.com/',
    },
  },
  {
    id: 'ital201-11',
    title: 'The résumé and the interview: what you did',
    minutes: 13,
    goals: [
      'Turn a line of your CV into a sentence with the passato prossimo',
      'Tell one small work story with scene and action',
      'State your Italian level honestly',
    ],
    steps: [
      {
        say: 'Buongiorno! Today your past tenses meet a job application. A CV lists what you did, and an interview asks you to say it.',
        board: {
          title: 'ITAL 201 · Lesson 11: The CV and the interview',
          lines: [
            'Past tenses in a job search',
            'A line of the CV, then a sentence',
            'One small work story',
            'An honest level',
          ],
        },
      },
      {
        say: 'Our case: a hotel in Rimini wants a summer receptionist. They ask for a CV in Italian and a short interview, and both lean on the past.',
      },
      { say: 'The Italian word is il curriculum, or just CV. Europass is a common free format across Europe. The interview is il colloquio.' },
      {
        say: 'In a CV you write short noun phrases with dates, no verbs. In the interview you turn each line into a sentence. The CV is your script.',
        board: {
          title: 'CV line, then interview sentence',
          lines: [
            'CV: Cameriere, Caffè Aurora · 2023–2025',
            'Colloquio: Ho lavorato come cameriere per due anni.',
            'CV: Stage, Hotel Mare · estate 2024',
            'Colloquio: Ho fatto uno stage in un albergo.',
          ],
        },
      },
      {
        phrase: {
          text: 'Ho lavorato come cameriere per due anni.',
          say: 'OH lah-voh-RAH-toh KOH-meh kah-meh-RYEH-reh pehr DOO-eh AHN-nee',
          means: 'I worked as a waiter for two years.',
        },
      },
      {
        phrase: { text: 'Mi sono laureato in economia.', say: 'mee SOH-noh lah-oo-reh-AH-toh een eh-koh-noh-MEE-ah', means: 'I graduated in economics.' },
      },
      {
        say: 'These are the verbs of a career. Studiare, lavorare, fare, imparare, and the reflexives laurearsi and trasferirsi, which take essere.',
        board: {
          title: 'Your history in verbs',
          lines: [
            'Ho studiato… / Ho lavorato come…',
            'Ho fatto uno stage… / Ho imparato a…',
            'Mi sono laureato/a in…',
            'Mi sono trasferito/a a…',
          ],
        },
      },
      {
        say: 'Per due anni is a finished job. For a job you still have, Italians use the present: Lavoro qui da due anni. We will keep that simple for now.',
      },
      {
        speak: { text: 'Ho fatto uno stage in un albergo.', say: 'OH FAHT-toh OO-noh STAHJ een oon ahl-BEHR-goh', means: 'I did an internship in a hotel.' },
      },
      {
        speak: { text: 'Mi sono laureato in economia.', say: 'mee SOH-noh lah-oo-reh-AH-toh een eh-koh-noh-MEE-ah', means: 'I graduated in economics.' },
      },
      {
        phrase: {
          text: 'Ho imparato a lavorare in squadra.',
          say: 'OH eem-pah-RAH-toh ah lah-voh-RAH-reh een SKWAH-drah',
          means: 'I learned to work in a team.',
        },
      },
      {
        say: 'Notice that Italians often say lavorare come, to work as. Ho lavorato come cameriere says what job you did, with no word for a or the.',
      },
      {
        say: 'Interviewers love one small story. Give the scene in the imperfetto, then what you did in the passato prossimo, then the result.',
        board: {
          title: 'A short work story',
          lines: [
            'Un giorno il bar era pieno e la cassa non funzionava.',
            'Ho chiamato il titolare.',
            'Abbiamo risolto il problema.',
            'Scene (imperfetto) + action (passato prossimo)',
          ],
        },
      },
      {
        phrase: {
          text: 'Il bar era pieno e la cassa non funzionava.',
          say: 'eel BAHR EH-rah PYEH-noh eh lah KAHS-sah nohn foon-tsyoh-NAH-vah',
          means: 'The café was full and the cash register was not working.',
        },
      },
      {
        speak: {
          text: 'Ho chiamato il titolare e abbiamo risolto il problema.',
          say: 'OH kyah-MAH-toh eel tee-toh-LAH-reh eh ahb-BYAH-moh ree-SOHL-toh eel proh-BLEH-mah',
          means: 'I called the owner and we solved the problem.',
        },
      },
      {
        check: {
          ask: 'Which sentence fits an interview answer about a finished job?',
          replies: [
            'Sono lavorato come cameriere per due anni.',
            'Ho lavorare come cameriere per due anni.',
            'Ho lavorato come cameriere per due anni.',
            'Lavoro come cameriere per due anni fa.',
          ],
          right: 2,
          why: 'Lavorare takes avere, so ho lavorato. The other options use the wrong helper, an infinitive, or a present with fa.',
        },
      },
      { say: 'Answer in full sentences but keep them short. A long, careful answer in simple Italian beats a short one in English.' },
      {
        say: 'Be honest about your level. Levels run from A1 to C2. After classes like these you may be near A2, but only an exam makes it official.',
        board: {
          title: 'Honest level and data line',
          lines: [
            'Parlo un po’ di italiano, livello A2.',
            'Sto studiando per migliorare.',
            'CV line: Autorizzo il trattamento dei miei dati',
            'personali (Regolamento UE 2016/679).',
          ],
        },
      },
      {
        say: 'That line is common on Italian CVs. It lets the employer use your data for hiring, under the EU’s GDPR. It is a habit, not a rule.',
      },
      {
        check: {
          ask: 'Which is the best honest answer to “Parla italiano?”',
          replies: [
            'Lo parlo perfettamente.',
            'Parlo un po’ di italiano, livello A2.',
            'Sono madrelingua.',
            'No, non parlo per niente.',
          ],
          right: 1,
          why: 'An honest, specific level is better than claiming too much, because an interviewer can switch to Italian at any time. Say what is true.',
        },
      },
      {
        lab: {
          title: 'The trattoria table: the interview',
          at: 2,
          intro: 'Come to the trattoria table. Fiammetta is playing the hotel manager today, and she is going to interview you. In bocca al lupo!',
          steps: [
            {
              do: 'Sit down for the interview',
              see: 'Fiammetta says: “Buongiorno. Mi parli della sua esperienza.” (Tell me about your experience.) She uses Lei.',
            },
            {
              do: 'Say what you did',
              ask: 'Which sentence tells her you worked in a café for a year?',
              replies: [
                'Lavoravo in un caffè un anno.',
                'Ho lavorato in un caffè per un anno.',
                'Sono lavorato in un caffè per un anno.',
              ],
              right: 1,
              why: 'A finished period with per is the passato prossimo with avere: ho lavorato.',
            },
            {
              do: 'Tell your small story',
              ask: 'Which sentence sets the scene?',
              replies: ['Un giorno il bar è stato pieno.', 'Un giorno il bar era pieno.', 'Un giorno il bar ha riempito.'],
              right: 1,
              why: 'A state, how the café was, is the imperfetto: era pieno.',
            },
            {
              do: 'Say your level',
              ask: 'She asks: “Che livello ha?” You say:',
              replies: ['Livello A2, ma studio ogni giorno.', 'Sono perfetto.', 'Livello C2, quasi.'],
              right: 0,
              why: 'Say what is true. A2 and a plan to improve is believable.',
            },
            {
              do: 'Hear her answer',
              see: 'Fiammetta smiles: “Bene. È sincero, e questo conta molto.” (Good. You are sincere, and that counts for a lot.)',
            },
          ],
          record: 'Write three sentences you would say about your work or study history.',
          after: 'Honest, specific and in the right tense. That is a good interview answer in any language.',
        },
      },
      {
        translate: {
          ask: 'Write in Italian: I worked as a waiter for two years. (a man)',
          accept: [
            'Ho lavorato come cameriere per due anni.',
            'per due anni ho lavorato come cameriere',
            'ho lavorato per due anni come cameriere',
          ],
          hint: 'Lavorare takes avere. Per due anni.',
        },
      },
      {
        translate: {
          ask: 'Write in Italian: I graduated in economics. (a woman)',
          accept: ['Mi sono laureata in economia.', 'mi sono laureata in economia', 'io mi sono laureata in economia'],
          hint: 'Laurearsi is reflexive: essere, and the ending -a.',
        },
      },
      {
        listen: {
          text: 'Ho fatto uno stage in un albergo e ho imparato molto.',
          ask: 'What did the speaker do?',
          replies: [
            'An internship in a hotel, and learned a lot',
            'A hotel booking, and learned Italian',
            'A course at a school',
            'Worked as a cook for two years',
          ],
          right: 0,
          why: 'Ho fatto uno stage is I did an internship, in un albergo, in a hotel, and ho imparato molto is I learned a lot.',
        },
      },
      {
        explain: {
          ask: 'Explain how a line of your CV becomes a sentence in an interview, and which tense you use.',
          look: ['passato prossimo', 'CV', 'sentence'],
          model: 'A CV line is a short phrase with dates. In the interview I turn it into a sentence with ho or sono and a participle, the passato prossimo, and I add the scene in the imperfetto if I tell a story.',
        },
      },
      { pause: 'Domande? Any questions about the CV, the interview or the honest level? Ask me, hold V to talk or type it.' },
      { say: 'Next time we deal with losing something and reporting it, and then in Unit 4 you start a project of your own.' },
    ],
    recap: [
      'A CV line is a phrase with dates. In the interview it becomes a sentence: ho lavorato come…, ho fatto uno stage, mi sono laureato.',
      'Per due anni marks a finished period, so the passato prossimo. A job you still have uses the present: lavoro qui da due anni.',
      'A work story: the scene in the imperfetto, the action in the passato prossimo, then the result.',
      'Say your level honestly: parlo un po’ di italiano, livello A2. Many Italian CVs end with a data-permission line (GDPR).',
    ],
    words: [
      { term: 'il curriculum', means: 'the CV, résumé', say: 'eel koor-REE-koo-loom' },
      { term: 'il colloquio', means: 'the interview', say: 'eel kohl-LOH-kwyoh' },
      { term: 'il cameriere', means: 'the waiter', say: 'eel kah-meh-RYEH-reh' },
      { term: 'lo stage', means: 'the internship', say: 'loh STAHJ' },
      { term: 'mi sono laureato', means: 'I graduated', say: 'mee SOH-noh lah-oo-reh-AH-toh' },
      { term: 'ho imparato', means: 'I learned', say: 'OH eem-pah-RAH-toh' },
      { term: 'in squadra', means: 'in a team', say: 'een SKWAH-drah' },
      { term: 'il titolare', means: 'the owner (of a business)', say: 'eel tee-toh-LAH-reh' },
      { term: 'abbiamo risolto', means: 'we solved', say: 'ahb-BYAH-moh ree-SOHL-toh' },
      { term: 'livello A2', means: 'level A2', say: 'lee-VEHL-loh AH DOO-eh' },
    ],
    homework: {
      deed: 'Write the experience section of your CV in Italian, and four interview sentences',
      how: '1. List three real things you have done (a job, a class, volunteering, a project) with dates.\n2. Write each as a CV line (a short phrase and dates).\n3. Turn each into an interview sentence with ho or sono and a participle, and add one small work story: scene, action, result.\n4. Add your honest level: Parlo un po’ di italiano, livello A2. Keep it as a one-page file.',
      link: 'https://europa.eu/europass',
    },
  },
  {
    id: 'ital201-12',
    title: 'Lost something: describing it and reporting it',
    minutes: 13,
    goals: [
      'Tell what happened in order, event by event',
      'Describe a lost object with the imperfetto',
      'Fill in the fields of a lost-property report in Italian',
    ],
    steps: [
      {
        say: 'Buongiorno! Today you lose something and report it. It happens to every traveler, and it needs exactly the tenses you have learned.',
        board: {
          title: 'ITAL 201 · Lesson 12: Lost and found',
          lines: ['Say what happened, in order', 'Describe the lost thing', 'The form and its fields', 'Theft and the police'],
        },
      },
      {
        say: 'Our case: you fell asleep on the train from Milan to Florence, and when you woke, your backpack was not there. You report it at the station.',
      },
      {
        say: 'Lost things go to the ufficio oggetti smarriti, the lost property office. If something was stolen, you make a denuncia with the police.',
      },
      {
        say: 'A report is a timeline: one event after another. Use the passato prossimo for each step, and keep your sentences short.',
        board: {
          title: 'Say it in order',
          lines: [
            'Sono salito sul treno a Milano alle nove.',
            'Mi sono addormentato.',
            'Quando mi sono svegliato, lo zaino non c’era più.',
            'Ho cercato in tutto il treno.',
          ],
        },
      },
      {
        phrase: { text: 'Sono salito sul treno a Milano.', say: 'SOH-noh sah-LEE-toh sool TREH-noh ah mee-LAH-noh', means: 'I got on the train in Milan.' },
      },
      {
        phrase: {
          text: 'Quando mi sono svegliato, lo zaino non c’era più.',
          say: 'KWAHN-doh mee SOH-noh zvehl-LYAH-toh loh DZAH-ee-noh nohn CHEH-rah pyoo',
          means: 'When I woke up, the backpack was no longer there.',
        },
      },
      {
        say: 'Notice the one imperfetto: non c’era più. It describes the state you found, not an action you took. Salire and svegliarsi take essere.',
      },
      {
        say: 'Next, the description. Use the imperfetto: era, aveva, c’era, c’erano. The clerk will write down exactly what you say, so be exact.',
        board: {
          title: 'Describe the thing',
          lines: [
            'Era nero e abbastanza grande.',
            'Aveva una tasca rossa.',
            'Dentro c’erano un portatile e un libro.',
            'Era vecchio, ma in buono stato.',
          ],
        },
      },
      {
        phrase: {
          text: 'Era nero e aveva una tasca rossa.',
          say: 'EH-rah NEH-roh eh ah-VEH-vah OO-nah TAHS-kah ROHS-sah',
          means: 'It was black and it had a red pocket.',
        },
      },
      {
        speak: {
          text: 'Dentro c’erano un portatile e un libro.',
          say: 'DEHN-troh CHEH-rah-noh oon pohr-TAH-tee-leh eh oon LEE-broh',
          means: 'Inside there were a laptop and a book.',
        },
      },
      {
        check: {
          ask: 'Which sentence describes the backpack?',
          replies: [
            'Ho cercato in tutto il treno.',
            'Era nero e aveva una tasca rossa.',
            'Sono salito a Milano.',
            'Mi sono addormentato.',
          ],
          right: 1,
          why: 'Era nero e aveva una tasca rossa tells how the backpack was: description, imperfetto. The other three are things you did.',
        },
      },
      { say: 'Be exact: the color, the size, the contents, any mark or damage. Give the number of the train and the time if you remember them.' },
      {
        say: 'Then the form. They ask for your name, the date and time, the place, the description and a phone or email. Have these ready.',
        board: {
          title: 'The form',
          lines: [
            'Nome e cognome · Data e ora',
            'Luogo (stazione, numero del treno)',
            'Descrizione dell’oggetto',
            'Telefono e indirizzo email',
          ],
        },
      },
      {
        speak: {
          text: 'Ho perso lo zaino ieri sul treno per Firenze.',
          say: 'OH PEHR-soh loh DZAH-ee-noh YEH-ree sool TREH-noh pehr fee-REHN-tseh',
          means: 'I lost my backpack yesterday on the train to Florence.',
        },
      },
      {
        say: 'Airports work the same way. At baggage claim you say La mia valigia non è arrivata, then the desk gives you a form and a reference number. Keep both.',
      },
      {
        speak: { text: 'Mi sono addormentato in treno.', say: 'mee SOH-noh ahd-dohr-mehn-TAH-toh een TREH-noh', means: 'I fell asleep on the train.' },
      },
      { say: 'Say only what you know. If you are not sure, say so: Non lo so is I do not know. A guess written on a form can cause trouble later.' },
      {
        phrase: { text: 'La mia valigia non è arrivata.', say: 'lah MEE-ah vah-LEE-jah nohn EH ahr-ree-VAH-tah', means: 'My suitcase has not arrived.' },
      },
      {
        check: {
          ask: 'Which verb tells an event in your report, not a scene?',
          replies: ['era', 'aveva', 'c’erano', 'ho cercato'],
          right: 3,
          why: 'Ho cercato is something you did: search the train. Era, aveva and c’erano describe the backpack and what was in it.',
        },
      },
      {
        say: 'If you think something was stolen, go to the Polizia or the Carabinieri and make a denuncia. Report only what you saw and know, and do not guess who.',
      },
      {
        lab: {
          title: 'The newsstand: the lost property office',
          at: 1,
          intro: 'Come to the newsstand. Signor Tullio is playing the clerk at the lost property office today, and you must report your backpack.',
          steps: [
            {
              do: 'Walk up to the desk',
              see: 'Tullio says: “Buongiorno, mi dica.” He takes out a form and a pen. “Che cosa ha perso, signore?” (What did you lose?)',
            },
            {
              do: 'Say what happened',
              ask: 'Which sentence says you lost the backpack yesterday?',
              replies: ['Ieri ho perso lo zaino.', 'Ieri perdevo lo zaino.', 'Ieri sono perso lo zaino.'],
              right: 0,
              why: 'Perdere takes avere, and the participle is perso: ho perso. Perdevo would be a habit or a scene.',
            },
            {
              do: 'Describe it',
              ask: 'He asks: “Com’era?” (What was it like?) You say:',
              replies: ['È nero e piccolo.', 'Era nero e aveva una tasca rossa.', 'Ha stato nero.'],
              right: 1,
              why: 'Com’era? asks for a description of the past, so the answer is in the imperfetto: era nero e aveva una tasca rossa.',
            },
            {
              do: 'Give the contents',
              ask: 'Which sentence says a laptop was inside?',
              replies: ['Dentro c’era un portatile.', 'Dentro c’è stato un portatile.', 'Dentro c’ho un portatile.'],
              right: 0,
              why: 'What was inside is a description, so c’era, the imperfetto of c’è.',
            },
            {
              do: 'Hear him finish',
              see: 'Tullio writes it all down and gives you a copy: “Ci chiami domani. Se lo troviamo, la avvisiamo.” (Call us tomorrow. If we find it, we will let you know.)',
            },
          ],
          record: 'Write the report for a made-up lost object: three events and two descriptions.',
          after: 'A clear timeline and a clear description. That is what the clerk needs to find your bag.',
        },
      },
      {
        translate: {
          ask: 'Write in Italian: I lost my backpack on the train yesterday.',
          accept: [
            'Ieri ho perso lo zaino sul treno.',
            'ho perso lo zaino sul treno ieri',
            'ieri ho perso il mio zaino sul treno',
            'ho perso il mio zaino sul treno ieri',
          ],
          hint: 'Perdere gives perso. Avere.',
        },
      },
      {
        translate: {
          ask: 'Write in Italian: It was black and it had a red pocket.',
          accept: [
            'Era nero e aveva una tasca rossa.',
            'era nero e aveva una tasca rossa',
            'era nero con una tasca rossa',
          ],
          hint: 'Era + aveva.',
        },
      },
      {
        listen: {
          text: 'Ho cercato in tutto il treno, ma lo zaino non c’era più.',
          ask: 'What happened?',
          replies: [
            'He searched the whole train, but the backpack was gone',
            'He found the backpack on the train',
            'He lost the train ticket',
            'He left the train at the next stop',
          ],
          right: 0,
          why: 'Ho cercato in tutto il treno is I searched the whole train, and lo zaino non c’era più is the backpack was no longer there.',
        },
      },
      {
        note: {
          prompt: 'Write a short report of a made-up lost object in Italian: three events and two descriptions.',
          example: 'Ieri ho perso la borsa. Sono salita sul treno, mi sono addormentata. Era verde. Dentro c’era un libro.',
        },
      },
      { pause: 'Domande? Any questions about the report, the description or the police? Ask me, hold V to talk or type it.' },
      { say: 'Unit 4 is yours. Next time you choose your project: a true story told in Italian, written, checked, recorded and shared.' },
    ],
    recap: [
      'Tell what happened as a timeline, one event after another, in the passato prossimo: sono salito, mi sono addormentato, ho cercato.',
      'Describe the lost thing in the imperfetto: era nero, aveva una tasca rossa, dentro c’erano un portatile e un libro.',
      'Have the form ready: your name, date and time, place, description, phone or email. Keep the copy and the reference number.',
      'Lost goes to the ufficio oggetti smarriti. Stolen goes to the police, with a denuncia. Say only what you know.',
    ],
    words: [
      { term: 'lo zaino', means: 'the backpack', say: 'loh DZAH-ee-noh' },
      { term: 'la valigia', means: 'the suitcase', say: 'lah vah-LEE-jah' },
      { term: 'ho perso', means: 'I lost', say: 'OH PEHR-soh' },
      { term: 'ho cercato', means: 'I searched, I looked for', say: 'OH chehr-KAH-toh' },
      { term: 'mi sono addormentato', means: 'I fell asleep', say: 'mee SOH-noh ahd-dohr-mehn-TAH-toh' },
      { term: 'l’ufficio oggetti smarriti', means: 'the lost property office', say: 'loof-FEE-choh ohd-JEHT-tee zmahr-REE-tee' },
      { term: 'la denuncia', means: 'the police report', say: 'lah deh-NOON-chah' },
      { term: 'dentro', means: 'inside', say: 'DEHN-troh' },
      { term: 'la tasca', means: 'the pocket', say: 'lah TAH-skah' },
      { term: 'non c’era più', means: 'was no longer there', say: 'nohn CHEH-rah pyoo' },
    ],
    homework: {
      deed: 'Fill in a made-up lost-property report in Italian',
      how: '1. Choose an object you could lose (a jacket, a bag, a phone) and invent where and when.\n2. Write the report: your name, date and time, place, a description of the object in the imperfetto (three details), and three events in the passato prossimo.\n3. Check the helper and the participle of each event.\n4. Keep it as a one-page file. Contact a real office only if you really lost something.',
      link: 'https://www.wordreference.com/',
    },
  },
  {
    id: 'ital201-13',
    title: 'Plan it: choose your story and build its frame',
    minutes: 12,
    goals: [
      'Choose one true story that suits both past tenses',
      'List its scene facts and its events, with a verb for each',
      'Set a four-sitting plan with dates',
    ],
    steps: [
      {
        say: 'Buongiorno! Unit 4 is yours: one real project, done in four sittings, that you keep. Today you plan it.',
        board: {
          title: 'ITAL 201 · Lesson 13: Plan your story',
          lines: [
            'Your project: Il mio racconto',
            'Choose a small, true story',
            'Scene cards and event cards',
            'A plan with four sittings',
          ],
        },
      },
      { say: 'The project: a true story of about 150 words, told in Italian. You write it, check it, record it and show it to a real person.' },
      {
        say: 'Choose well. Small and true is best: a trip, a mishap, a first day, a lucky meeting. One day or one evening, not your whole life.',
        board: {
          title: 'Choose a story',
          lines: [
            'Small: one day or one evening',
            'True: you know every detail',
            'A turning point: something changes',
            'Simple enough to tell in words you know',
          ],
        },
      },
      { say: 'You will share it with a reader, so pick a story you are happy to show. Use first names only. Leave out addresses and secrets.' },
      {
        say: 'Plan with two kinds of cards. Scene cards hold the stage: where, when, weather, who, how you felt. Event cards hold what happened, in order.',
        board: {
          title: 'Two kinds of cards',
          lines: [
            'SCENA (imperfetto): dove, quando, tempo, chi',
            'Come ti sentivi? Che cosa c’era?',
            'EVENTI (passato prossimo): 1, 2, 3, 4, 5',
            'Four scene facts, five to seven events',
          ],
        },
      },
      {
        phrase: {
          text: 'Il mio racconto parla di un viaggio.',
          say: 'eel MEE-oh rahk-KOHN-toh PAHR-lah dee oon VYAHD-joh',
          means: 'My story is about a trip.',
        },
      },
      {
        phrase: {
          text: 'Era una sera d’estate e faceva caldo.',
          say: 'EH-rah OO-nah SEH-rah deh-STAH-teh eh fah-CHEH-vah KAHL-doh',
          means: 'It was a summer evening and it was hot.',
        },
      },
      { say: 'Write your cards in a column down the page. Scene cards go at the top, because the scene always comes first in the telling.' },
      {
        say: 'Then list your verbs. For each event, write the infinitive, the helper and the participle. Check the irregular ones now, not later.',
        board: {
          title: 'The verb list',
          lines: [
            'partire → sono partito/a (essere)',
            'vedere → ho visto (avere, irregular)',
            'perdere → ho perso (avere, irregular)',
            'svegliarsi → mi sono svegliato/a',
            'Write yours before you write the story.',
          ],
        },
      },
      { speak: { text: 'Ho scelto una storia vera.', say: 'OH SHEHL-toh OO-nah STOH-ryah VEH-rah', means: 'I chose a true story.' } },
      {
        check: {
          ask: 'Which belongs on a scene card?',
          replies: ['Sono partito alle nove.', 'Ho chiamato un amico.', 'Faceva freddo.', 'Poi sono tornato a casa.'],
          right: 2,
          why: 'Faceva freddo describes how things were: a scene fact, imperfetto. The other three are things that happened: events.',
        },
      },
      {
        phrase: {
          text: 'Prima ho preso il treno, poi sono sceso a Roma.',
          say: 'PREE-mah OH PREH-zoh eel TREH-noh POH-ee SOH-noh SHEH-zoh ah ROH-mah',
          means: 'First I took the train, then I got off in Rome.',
        },
      },
      { phrase: { text: 'Che cosa è successo?', say: 'keh KOH-zah EH soot-CHEHS-soh', means: 'What happened?' } },
      { say: 'Order your events with the bridges from lesson 4: prima, poi, dopo, all’improvviso, alla fine. They hold the story together.' },
      {
        speak: { text: 'Prima di tutto faccio un piano.', say: 'PREE-mah dee TOOT-toh FAHT-choh oon PYAH-noh', means: 'First of all, I make a plan.' },
      },
      {
        speak: {
          text: 'Ieri sera ho perso il portafoglio.',
          say: 'YEH-ree SEH-rah OH PEHR-soh eel pohr-tah-FOHL-yoh',
          means: 'Last night I lost my wallet.',
        },
      },
      {
        say: 'Write the plan in simple words, in Italian where you can. Two or three words per card are enough; the full sentences come in the draft.',
      },
      { say: 'Beware of two traps. A story that is too big will never get finished, and a story with no turning point is just a list.' },
      {
        check: {
          ask: 'Which story is best for this project?',
          replies: [
            'My whole life',
            'A secret I have never told anyone',
            'A funny evening when I got lost in Rome',
            'A story I only half remember',
          ],
          right: 2,
          why: 'A small, true, funny evening has a beginning, a turning point and an end, and you remember the details. The others are too big, too private or too vague.',
        },
      },
      {
        say: 'Four sittings: today, plan. Next, write the draft. Then check it with a reader. Last, record and show. Put the dates in your calendar now.',
      },
      {
        lab: {
          title: 'The trattoria table: choose the story',
          at: 2,
          intro: 'Come to the trattoria table. Fiammetta wants to hear a story, and she will help you decide which one to tell. Allora, raccontami!',
          steps: [
            {
              do: 'Sit down with her',
              see: 'Fiammetta pours water: “Hai una storia vera, breve e divertente?” (Do you have a true, short, funny story?) She wants the small kind.',
            },
            {
              do: 'Sort a card',
              ask: 'Fiammetta writes: “Pioveva.” Is it a scene card or an event card?',
              replies: ['A scene card', 'An event card', 'Neither'],
              right: 0,
              why: 'Pioveva describes the weather in the past, so it is a scene fact in the imperfetto.',
            },
            {
              do: 'Sort another',
              ask: 'She writes: “Ho perso l’ultimo treno.” Which card?',
              replies: ['A scene card', 'An event card', 'A bridge word'],
              right: 1,
              why: 'Ho perso is something that happened once: an event, passato prossimo.',
            },
            {
              do: 'Order the events',
              ask: 'Which bridge word fits: “___ ho perso il treno, e poi ho chiamato un amico.”',
              replies: ['Mentre', 'All’improvviso', 'Ogni giorno'],
              right: 1,
              why: 'All’improvviso, suddenly, comes right before an event. Mentre needs a long action, and ogni giorno is a habit.',
            },
            {
              do: 'Hear her decision',
              see: 'Fiammetta laughs: “Questa è la storia giusta! La scena è chiara e l’evento è chiaro.” (This is the right story!)',
            },
          ],
          record: 'Write your story in one line, then four scene facts and five events.',
          after: 'A plan like this makes the writing almost easy. Keep it in front of you.',
        },
      },
      {
        translate: {
          ask: 'Write in Italian: First I got on the train, then I fell asleep. (a man)',
          accept: [
            'Prima sono salito sul treno, poi mi sono addormentato.',
            'prima sono salito sul treno e poi mi sono addormentato',
            'prima sono salito sul treno poi mi sono addormentato',
            'sono salito sul treno e poi mi sono addormentato',
          ],
          hint: 'Both verbs take essere.',
        },
      },
      {
        translate: {
          ask: 'Write in Italian: It was a summer evening and it was hot.',
          accept: [
            'Era una sera d’estate e faceva caldo.',
            'era una sera d’estate e faceva caldo',
            'era una sera estiva e faceva caldo',
            'era una sera d’estate e faceva molto caldo',
          ],
          hint: 'Era + faceva.',
        },
      },
      {
        listen: {
          text: 'Prima ho preso il treno, poi ho visto il mare.',
          ask: 'What happened first?',
          replies: ['He took the train', 'He saw the sea', 'He missed the train', 'He swam in the sea'],
          right: 0,
          why: 'Prima ho preso il treno: first he took the train. Poi ho visto il mare: then he saw the sea.',
        },
      },
      {
        note: {
          prompt: 'Write your story plan: one line about it, four scene facts and five events, in Italian or in English.',
          example: 'Storia: una sera a Roma. Scena: sera, caldo, folla, ero stanco. Eventi: ho perso il treno, ho chiamato Marco…',
        },
      },
      { pause: 'Domande? Any questions about choosing the story or about the cards? Ask me, hold V to talk or type it.' },
      { say: 'Next time you write the first draft: about 150 words, in one sitting, without stopping to fix.' },
    ],
    recap: [
      'The project is Il mio racconto: a small, true story of about 150 words, written, checked, recorded and shown to a real person.',
      'Plan with scene cards (imperfetto: where, when, weather, feelings) and event cards (passato prossimo, in order).',
      'List each event verb with its helper and participle before you write. Look up the irregular ones now.',
      'Share only a story you are happy to show, with first names only. Set the four sittings in your calendar.',
    ],
    words: [
      { term: 'il racconto', means: 'the story', say: 'eel rahk-KOHN-toh' },
      { term: 'la scena', means: 'the scene, the setting', say: 'lah SHEH-nah' },
      { term: 'l’evento', means: 'the event', say: 'leh-VEHN-toh' },
      { term: 'ho scelto', means: 'I chose', say: 'OH SHEHL-toh' },
      { term: 'una storia vera', means: 'a true story', say: 'OO-nah STOH-ryah VEH-rah' },
      { term: 'il piano', means: 'the plan', say: 'eel PYAH-noh' },
      { term: 'prima', means: 'first, before', say: 'PREE-mah' },
      { term: 'poi', means: 'then', say: 'POH-ee' },
      { term: 'all’improvviso', means: 'suddenly', say: 'ahl-eem-proh-VEEZ-zoh' },
      { term: 'alla fine', means: 'in the end', say: 'AHL-lah FEE-neh' },
    ],
    homework: {
      deed: 'Plan your story: scene cards, event cards and a verb list',
      how: '1. Choose one small, true story from your life (one day or one evening) that you are happy to show.\n2. Write four scene facts (where, when, weather, a feeling) and five to seven events in order.\n3. Make a verb list: for each event, the infinitive, the helper and the participle. Look up the irregular ones.\n4. Put the other three sittings in your calendar, and keep the plan on one page.',
      link: 'https://www.wordreference.com/',
    },
  },
  {
    id: 'ital201-14',
    title: 'Do it: write the draft and say it aloud',
    minutes: 12,
    goals: [
      'Write a first draft of about 150 words that mixes scene and events',
      'Move the story along with short sentences and bridge words',
      'Read it aloud and mark the stress',
    ],
    steps: [
      {
        say: 'Buongiorno! Today you write. A first draft does not have to be good. It has to be finished.',
        board: {
          title: 'ITAL 201 · Lesson 14: Write the draft',
          lines: ['One sitting, about 150 words', 'Scene first, then events', 'Bridges that move it along', 'Read it aloud'],
        },
      },
      {
        say: 'Sit down with your plan from last time. Write the whole draft in one sitting, and do not stop to fix as you go. Checking comes in lesson 15.',
      },
      {
        say: 'The shape is simple. Two or three scene sentences, five or six events, and one last sentence to close. That is about 150 words.',
        board: {
          title: 'The shape of the story',
          lines: [
            '1. La scena: 2–3 frasi (imperfetto)',
            '2. Gli eventi: 5–6 frasi (passato prossimo)',
            '3. La fine: 1 frase',
            'In all, about 150 words',
          ],
        },
      },
      { phrase: { text: 'Era sabato e pioveva.', say: 'EH-rah SAH-bah-toh eh pyoh-VEH-vah', means: 'It was Saturday and it was raining.' } },
      { phrase: { text: 'Poi ho perso l’ultimo treno.', say: 'POH-ee OH PEHR-soh LOOL-tee-moh TREH-noh', means: 'Then I missed the last train.' } },
      { say: 'Use the words you own. A simple story told correctly beats a clever one full of mistakes. Short sentences are your friends.' },
      {
        say: 'Bridge words move the story. Put one before each event, and your listener always knows where in time they are.',
        board: {
          title: 'Bridges that move it forward',
          lines: [
            'prima · poi · dopo · alla fine',
            'un giorno · quella sera · il giorno dopo',
            'all’improvviso = suddenly',
            'mentre = while (a long action, imperfetto)',
          ],
        },
      },
      {
        phrase: {
          text: 'All’improvviso ho sentito un rumore.',
          say: 'ahl-eem-proh-VEEZ-zoh OH sehn-TEE-toh oon roo-MOH-reh',
          means: 'Suddenly I heard a noise.',
        },
      },
      {
        speak: {
          text: 'Mentre aspettavo, ho conosciuto una ragazza.',
          say: 'MEHN-treh ah-speht-TAH-voh OH koh-noh-SHOO-toh OO-nah rah-GAHT-tsah',
          means: 'While I was waiting, I met a girl.',
        },
      },
      { say: 'One idea per sentence. If a sentence runs on, cut it at e or ma and begin again. Short sentences cannot hide a wrong participle.' },
      {
        phrase: {
          text: 'Quella sera ero stanco e avevo fame.',
          say: 'KWEHL-lah SEH-rah EH-roh STAHN-koh eh ah-VEH-voh FAH-meh',
          means: 'That evening I was tired and I was hungry.',
        },
      },
      {
        say: 'A scene sentence can carry a feeling. Ero stanco, avevo fame, ero contento: these tell the reader how you felt before anything happened.',
      },
      {
        check: {
          ask: 'Which is a good first line for the scene?',
          replies: [
            'Poi sono tornato a casa.',
            'Era una sera d’estate e faceva caldo.',
            'All’improvviso ho visto Marco.',
            'Alla fine ho pagato il conto.',
          ],
          right: 1,
          why: 'A story opens by setting the stage: era and faceva, imperfetto. The other three are events with bridge words, and they come later.',
        },
      },
      {
        say: 'Do not translate word by word from English. Think of the picture, then say what you see. If a sentence will not come, put a ? and keep going.',
      },
      { say: 'Choose a place and a time you will not be interrupted. Twenty-five minutes of focus is enough for 150 words.' },
      {
        say: 'Keep a few rules for the draft. They make it easier to start and easier to finish.',
        board: {
          title: 'Draft rules',
          lines: [
            'Write all of it in one sitting',
            'Do not stop to check',
            'Mark doubtful words with a ?',
            'Count about 150 words, then save a copy',
          ],
        },
      },
      {
        check: {
          ask: 'You do not know a word in the middle of a sentence. What is the best move for a first draft?',
          replies: [
            'Stop and search for twenty minutes',
            'Write ? and keep going',
            'Delete the sentence',
            'Switch to English for the rest',
          ],
          right: 1,
          why: 'Mark it and keep going. You look all the doubtful words up in one go, afterward, which is much faster than stopping every time.',
        },
      },
      { speak: { text: 'Era sabato e pioveva.', say: 'EH-rah SAH-bah-toh eh pyoh-VEH-vah', means: 'It was Saturday and it was raining.' } },
      {
        say: 'When the draft is done, read it aloud, slowly. Mark the stressed vowel before -vo and -va. Your mouth finds mistakes that your eyes slide past.',
      },
      {
        lab: {
          title: 'The demonstration table: the opening',
          at: 0,
          intro: 'Come to the demonstration table. I have three openings of a story laid out here, and you will tell me which one works and why.',
          steps: [
            {
              do: 'Read the three cards',
              see: 'The first starts with an event, the second with the scene, the third with a summary. All are about a rainy Saturday in Rome.',
            },
            {
              do: 'Choose the opening',
              ask: 'Which card starts best?',
              replies: [
                'Sono uscito. Ho visto Marco.',
                'Era sabato, pioveva e io ero stanco.',
                'Questa è la storia di un sabato.',
              ],
              right: 1,
              why: 'The scene opens the stage in the imperfetto: era, pioveva, ero. A reader knows where they are before anything happens.',
            },
            {
              do: 'Move it along',
              ask: 'Which sentence moves the plot forward?',
              replies: ['Faceva buio.', 'All’improvviso ho sentito un rumore.', 'C’era molta gente.'],
              right: 1,
              why: 'Ho sentito is an event with a bridge word. The other two are still scenery.',
            },
            {
              do: 'Choose the bridge',
              ask: 'Which fits: “___ aspettavo il treno, ho conosciuto Anna.”',
              replies: ['Mentre', 'Poi', 'Alla fine'],
              right: 0,
              why: 'Mentre joins a long action in progress, aspettavo, to the event that cut in: ho conosciuto.',
            },
            { do: 'Hear the verdict', see: 'I tap the second card: “Ecco. La scena prima, l’azione dopo.” A good story always works that way.' },
          ],
          record: 'Write three possible first lines for your story and mark your favorite.',
          after: 'Three openings, one chosen. Good writers always have a few to pick from.',
        },
      },
      {
        translate: {
          ask: 'Write in Italian: It was Saturday and it was raining.',
          accept: ['Era sabato e pioveva.', 'era sabato e pioveva', 'era sabato e stava piovendo', 'era sabato, pioveva'],
          hint: 'Era + pioveva.',
        },
      },
      {
        translate: {
          ask: 'Write in Italian: Suddenly I heard a noise.',
          accept: [
            'All’improvviso ho sentito un rumore.',
            'all’improvviso ho sentito un rumore',
            'improvvisamente ho sentito un rumore',
            'ho sentito un rumore all’improvviso',
          ],
          hint: 'Sentire gives sentito. Avere.',
        },
      },
      {
        listen: {
          text: 'Mentre aspettavo il treno, ho conosciuto una ragazza simpatica.',
          ask: 'What was the speaker doing when it happened?',
          replies: ['Waiting for the train', 'Riding the train', 'Buying a ticket', 'Walking home'],
          right: 0,
          why: 'Mentre aspettavo is while I was waiting: the long action. Ho conosciuto is the event, meeting a girl.',
        },
      },
      { speak: { text: 'Alla fine sono tornato a casa.', say: 'AHL-lah FEE-neh SOH-noh tohr-NAH-toh ah KAH-zah', means: 'In the end I went home.' } },
      {
        explain: {
          ask: 'Explain what the first sentences of your story do, and what the rest of the story does.',
          look: ['scene', 'events', 'tense'],
          model: 'The first sentences set the scene in the imperfetto: where, when, weather and feelings. The rest tells the events in order in the passato prossimo, joined by bridge words.',
        },
      },
      { pause: 'Domande? Any questions about the draft or the bridge words? Ask me, hold V to talk or type it.' },
      { say: 'Next time you check your work. Five passes, an error log, and a real reader.' },
    ],
    recap: [
      'The shape: two or three scene sentences (imperfetto), five or six events (passato prossimo), one closing sentence. About 150 words.',
      'Write the whole draft in one sitting. Do not stop to fix: mark doubtful words with a ? and look them up afterward.',
      'Bridge words carry the story: prima, poi, all’improvviso, mentre, alla fine. Short sentences hide nothing, which is good.',
      'Read the draft aloud, slowly. Mark the stressed vowel before -vo and -va. Your ears catch what your eyes miss.',
    ],
    words: [
      { term: 'la bozza', means: 'the draft', say: 'lah BOHT-tsah' },
      { term: 'la frase', means: 'the sentence', say: 'lah FRAH-zeh' },
      { term: 'la parola', means: 'the word', say: 'lah pah-ROH-lah' },
      { term: 'ho scritto', means: 'I wrote', say: 'OH SKREET-toh' },
      { term: 'ho sentito', means: 'I heard, I felt', say: 'OH sehn-TEE-toh' },
      { term: 'un rumore', means: 'a noise', say: 'oon roo-MOH-reh' },
      { term: 'aspettavo', means: 'I was waiting', say: 'ah-speht-TAH-voh' },
      { term: 'quella sera', means: 'that evening', say: 'KWEHL-lah SEH-rah' },
      { term: 'il giorno dopo', means: 'the next day', say: 'eel JOHR-noh DOH-poh' },
      { term: 'ad alta voce', means: 'aloud, out loud', say: 'ahd AHL-tah VOH-cheh' },
    ],
    homework: {
      deed: 'Write the first draft of your story, about 150 words, in Italian',
      how: '1. Open your plan from lesson 13.\n2. Write the draft in one sitting: two or three scene sentences, five or six events with bridge words, one closing sentence. Do not stop to fix. Mark doubtful words with ?.\n3. Count the words (about 150) and save a copy.\n4. Read it aloud twice, slowly, and mark the stressed vowels.',
      link: 'https://www.wordreference.com/',
    },
  },
  {
    id: 'ital201-15',
    title: 'Check and improve: a checklist and a real reader',
    minutes: 13,
    goals: [
      'Run a five-pass checklist on your own draft',
      'Keep an error log and find the mistake you repeat most',
      'Ask a real reader for corrections, politely and safely',
    ],
    steps: [
      {
        say: 'Buongiorno! A draft becomes real work in the checking. Today you check yours, find your habits, and ask a real person to read it.',
        board: {
          title: 'ITAL 201 · Lesson 15: Check and improve',
          lines: ['A five-pass checklist', 'Your error log', 'Ask a real reader', 'Take corrections well'],
        },
      },
      {
        say: 'People who write for a living spend more time checking than writing. You will do five passes, and each pass asks one question only.',
        board: {
          title: 'The five passes',
          lines: [
            '1. Helper: avere or essere on every event?',
            '2. Participle: the right form and ending?',
            '3. Scene verbs: the imperfetto endings?',
            '4. Tense: S or E for every verb?',
            '5. Spelling, accents, double letters',
          ],
        },
      },
      {
        say: 'One pass, one question. Do not try to see everything at once. For pass one, underline every event verb and run the helper test from lesson 6.',
      },
      {
        phrase: { text: 'Ho controllato ogni participio.', say: 'OH kohn-troh-LAH-toh OHN-yee pahr-tee-CHEE-pyoh', means: 'I checked every participle.' },
      },
      { phrase: { text: 'Ho corretto due errori.', say: 'OH kohr-REHT-toh DOO-eh ehr-ROH-ree', means: 'I corrected two mistakes.' } },
      { phrase: { text: 'Ho trovato tre errori.', say: 'OH troh-VAH-toh treh ehr-ROH-ree', means: 'I found three mistakes.' } },
      {
        say: 'Use a conjugator and a dictionary to check forms. They do not write your story, they check it. If a program writes it for you, you learn nothing.',
      },
      {
        say: 'Keep an error log. Three columns: what you wrote, what is right, and why. The why is the part that teaches you.',
        board: {
          title: 'Your error log',
          lines: [
            'Sbaglio | Giusto | Perché',
            'ho andato | sono andato | movement: essere',
            'chiudato | chiuso | irregular participle',
            'Count the mistakes by type',
          ],
        },
      },
      {
        say: 'When the passes are done, count your mistakes by type. The kind that repeats is your real lesson. Everyone has one, and now you know yours.',
      },
      {
        speak: { text: 'Faccio sempre lo stesso errore.', say: 'FAHT-choh SEHM-preh loh STEHS-soh ehr-ROH-reh', means: 'I always make the same mistake.' },
      },
      {
        speak: {
          text: 'Ho controllato il testo con attenzione.',
          say: 'OH kohn-trohl-LAH-toh eel TEH-stoh kohn aht-tehn-TSYOH-neh',
          means: 'I checked the text carefully.',
        },
      },
      {
        speak: {
          text: 'Controlla soprattutto i verbi, per favore.',
          say: 'kohn-TROHL-lah sohp-raht-TOOT-toh ee VEHR-bee pehr fah-VOH-reh',
          means: 'Please check the verbs especially.',
        },
      },
      {
        check: {
          ask: 'Which pass catches “Mi ho alzato presto”?',
          replies: ['Pass 1: the helper', 'Pass 3: the scene verbs', 'Pass 5: spelling', 'None; it is correct'],
          right: 0,
          why: 'Alzarsi is reflexive, so it takes essere: mi sono alzato. That is exactly what the helper pass looks for.',
        },
      },
      { say: 'Do the passes on paper at first, with a pen. Then rest before you start. You find far more mistakes after a night’s sleep.' },
      {
        say: 'Then find a real reader: a language-exchange partner, a tutor, a teacher or an Italian-speaking friend. Ask for exactly what you want.',
        board: {
          title: 'Ask a real reader',
          lines: [
            'Ciao! Puoi correggere il mio testo, per favore?',
            'Sto imparando l’italiano.',
            'Controlla soprattutto i verbi, per favore.',
            'Grazie mille!',
          ],
        },
      },
      {
        phrase: {
          text: 'Puoi correggere il mio testo, per favore?',
          say: 'PWOH-ee kohr-REHD-jeh-reh eel MEE-oh TEH-stoh pehr fah-VOH-reh',
          means: 'Can you correct my text, please?',
        },
      },
      { say: 'Be patient: a reader may take a day or two. Meanwhile, finish the log and start the recording script, so you lose no time.' },
      { say: 'Stay safe. Share only the story. Leave off your last name, address, phone number and workplace, and use the site’s own messages.' },
      { say: 'When corrections come back, read each one. If you do not see why, ask Perché? and add it to your log. Do not argue: ask.' },
      {
        check: {
          ask: 'A reader changes one of your sentences. What is the best response?',
          replies: [
            'Ignore it, since you were sure',
            'Accept it without reading',
            'Ask why, then log it',
            'Delete the whole story',
          ],
          right: 2,
          why: 'Ask why and log it. Corrections only help you if you understand them, and understanding them is how you improve.',
        },
      },
      {
        lab: {
          title: 'The newsstand: Tullio proofreads',
          at: 1,
          intro: 'Come to the newsstand. Signor Tullio is proofreading a short draft, and he needs you to run the passes with him.',
          steps: [
            {
              do: 'Read the draft',
              see: 'Tullio reads: “Ieri ho andato a Roma. Faceva caldo. Ho perdato il biglietto.” He looks up. “Tre frasi, due errori.”',
            },
            {
              do: 'Pass one: the helper',
              ask: 'Which is the right version of the first sentence?',
              replies: ['Ieri sono andato a Roma.', 'Ieri ho andato a Roma.', 'Ieri sono andare a Roma.'],
              right: 0,
              why: 'Andare is movement, so it takes essere: sono andato a Roma. The helper pass found it.',
            },
            {
              do: 'Pass two: the participle',
              ask: 'Fix the last sentence.',
              replies: ['Ho perdito il biglietto.', 'Ho perdato il biglietto.', 'Ho perso il biglietto.'],
              right: 2,
              why: 'Perso is the everyday participle of perdere. Perduto exists too, but it is more formal. Perdato and perdito do not exist.',
            },
            {
              do: 'Pass four: the tense',
              ask: 'Is Faceva caldo right?',
              replies: ['Yes: weather is the scene, imperfetto', 'No: it should be ha fatto caldo', 'No: it should be fa caldo'],
              right: 0,
              why: 'Weather in the past is scene-setting, so faceva caldo is correct. The tense pass found nothing to fix.',
            },
            {
              do: 'Hear his remark',
              see: 'Tullio writes the two corrections in the log: “Due errori, due ragioni. Ecco come si impara.” (Two errors, two reasons. That is how you learn.)',
            },
          ],
          record: 'Write your own error log: three mistakes from your draft, each corrected with a reason.',
          after: 'Pass by pass, mistake by mistake. A log like this is worth more than a hundred drills.',
        },
      },
      {
        translate: {
          ask: 'Write in Italian: Can you correct my text, please? (to a friend)',
          accept: [
            'Puoi correggere il mio testo, per favore?',
            'puoi correggere il mio testo per favore',
            'mi puoi correggere il testo, per favore?',
            'puoi correggere il mio testo?',
          ],
          hint: 'Puoi + correggere.',
        },
      },
      {
        translate: {
          ask: 'Write in Italian: I always make the same mistake.',
          accept: [
            'Faccio sempre lo stesso errore.',
            'faccio sempre lo stesso errore',
            'io faccio sempre lo stesso errore',
            'faccio sempre lo stesso sbaglio',
          ],
          hint: 'Fare in the present: faccio.',
        },
      },
      {
        listen: {
          text: 'Ho corretto il testo e ho trovato tre errori.',
          ask: 'What did the speaker do?',
          replies: [
            'Corrected the text and found three mistakes',
            'Wrote a new text with three parts',
            'Asked a friend for three words',
            'Lost the text after three days',
          ],
          right: 0,
          why: 'Ho corretto il testo is I corrected the text, and ho trovato tre errori is I found three mistakes.',
        },
      },
      {
        note: {
          prompt: 'Write your own error log: your three most common mistakes, each corrected with a reason.',
          example: 'ho andato → sono andato (movement, essere). chiudato → chiuso. Mi ho svegliato → mi sono svegliato (reflexive).',
        },
      },
      { pause: 'Domande? Any questions about the passes, the log or asking a reader? Ask me, hold V to talk or type it.' },
      { say: 'Next time you finish: a clean copy, a recording, and a way to show it honestly.' },
    ],
    recap: [
      'Five passes, one question each: helper, participle, scene verbs, tense choice, spelling. Never try to see everything at once.',
      'Keep an error log with three columns: what you wrote, what is right, and why. The mistake that repeats is your real lesson.',
      'Ask a real reader politely: Puoi correggere il mio testo, per favore? Share only the story, with no last name, address or phone number.',
      'When a correction comes back, ask Perché? and add it to your log. A correction you understand is worth ten you only copy.',
    ],
    words: [
      { term: 'correggere', means: 'to correct', say: 'kohr-REHD-jeh-reh' },
      { term: 'ho corretto', means: 'I corrected', say: 'OH kohr-REHT-toh' },
      { term: 'l’errore', means: 'the mistake', say: 'lehr-ROH-reh' },
      { term: 'sbagliare', means: 'to make a mistake', say: 'zbahl-LYAH-reh' },
      { term: 'controllare', means: 'to check', say: 'kohn-trohl-LAH-reh' },
      { term: 'il testo', means: 'the text', say: 'eel TEH-stoh' },
      { term: 'perché', means: 'why, because', say: 'pehr-KEH' },
      { term: 'lo stesso', means: 'the same', say: 'loh STEHS-soh' },
      { term: 'grazie mille', means: 'thanks a lot', say: 'GRAH-tsyeh MEEL-leh' },
      { term: 'ho trovato', means: 'I found', say: 'OH troh-VAH-toh' },
    ],
    homework: {
      deed: 'Check your draft in five passes, make an error log, and ask one reader',
      how: '1. Do the five passes on your draft, one at a time, with a conjugator and a dictionary beside you.\n2. Make an error log (what you wrote, what is right, why) and count the mistakes by type.\n3. Rewrite the draft with the fixes.\n4. Send it to one real reader (a friend, tutor, teacher or exchange partner) with Puoi correggere il mio testo, per favore? Share only the story, with no last name, address or phone number.',
      link: 'https://www.wordreference.com/',
    },
  },
  {
    id: 'ital201-16',
    title: 'Finish and show: record it, share it, name it',
    minutes: 13,
    goals: [
      'Record your story aloud and share it with a real person',
      'Name the project honestly on a résumé, in a portfolio or in an interview',
      'Choose what to learn next',
    ],
    steps: [
      {
        say: 'Buongiorno! Today you finish. A project left in a drawer is not finished: it needs a clean copy, a recording and one person who has seen it.',
        board: {
          title: 'ITAL 201 · Lesson 16: Finish and show',
          lines: ['A clean copy and a recording', 'Share it with a real person', 'Name it honestly', 'What to learn next'],
        },
      },
      {
        say: 'First the clean copy. Apply the corrections you accepted, remove the notes and the question marks, and read it aloud twice before recording.',
      },
      {
        say: 'Then record it on your phone. Aim to be clear, not to sound Italian. Pause at every full stop, and the rhythm will follow with listening.',
        board: {
          title: 'Record it well',
          lines: [
            'A quiet room, the phone a hand from your mouth',
            'Read slowly: stress the vowel before -vo, -va',
            'Three takes, keep the best one',
            'About a minute to ninety seconds',
          ],
        },
      },
      { phrase: { text: 'Ecco il mio racconto.', say: 'EHK-koh eel MEE-oh rahk-KOHN-toh', means: 'Here is my story.' } },
      {
        phrase: {
          text: 'Ho registrato il racconto tre volte.',
          say: 'OH reh-jee-STRAH-toh eel rahk-KOHN-toh treh VOHL-teh',
          means: 'I recorded the story three times.',
        },
      },
      {
        phrase: {
          text: 'Ho mandato il racconto a un’amica.',
          say: 'OH mahn-DAH-toh eel rahk-KOHN-toh ah oon-ah-MEE-kah',
          means: 'I sent the story to a friend.',
        },
      },
      { phrase: { text: 'Mi ha detto che è chiaro.', say: 'mee AH DEHT-toh keh EH KYAH-roh', means: 'She told me it is clear.' } },
      { say: 'Save the files with your name and the date. A text, an audio file and your error log: that is the whole project.' },
      {
        say: 'Share it with at least one real person: the reader from last lesson, a friend, a tutor or a classmate. Send the text and the recording together.',
      },
      { speak: { text: 'Ho finito il mio racconto.', say: 'OH fee-NEE-toh eel MEE-oh rahk-KOHN-toh', means: 'I finished my story.' } },
      {
        speak: {
          text: 'Ho registrato il racconto tre volte.',
          say: 'OH reh-jee-STRAH-toh eel rahk-KOHN-toh treh VOHL-teh',
          means: 'I recorded the story three times.',
        },
      },
      {
        say: 'Now name it honestly. A résumé, a portfolio page and an interview each want a different line, and none wants a claim you cannot prove.',
        board: {
          title: 'Name it honestly',
          lines: [
            'Résumé: Italian, A2 (self-assessed)',
            'Portfolio: story + recording + error log',
            'Interview: Ho scritto e registrato un racconto.',
            'Do not claim a level you have not tested',
          ],
        },
      },
      {
        say: 'On a résumé, write the level you honestly judge: A2 (self-assessed). To prove it later, sit a certificate exam such as CILS, CELI or PLIDA.',
      },
      {
        check: {
          ask: 'Which is the most honest way to list your level on a résumé?',
          replies: ['Italian: fluent', 'Italian: A2 (self-assessed)', 'Italian: native', 'Italian: C1'],
          right: 1,
          why: 'An honest, specific level that says how it was measured is believable. Fluent, native and C1 are claims you have not tested.',
        },
      },
      {
        say: 'A portfolio page is simple: your story, your recording, your error log and one line on what you learned. It shows how you work, which employers like.',
      },
      {
        speak: {
          text: 'Ho scritto e registrato un racconto in italiano.',
          say: 'OH skreet-TOH eh reh-jee-STRAH-toh oon rahk-KOHN-toh een ee-tahl-YAH-noh',
          means: 'I wrote and recorded a story in Italian.',
        },
      },
      {
        say: 'If someone asks what you did, tell it in Italian, simply: Ho scritto un racconto vero e ho imparato dai miei errori.',
      },
      {
        say: 'And what next? ITAL 202 teaches opinions, plans and polite requests. ITAL 301 reads real Italian, and ITAL 302 is real conversation.',
        board: {
          title: 'What next',
          lines: [
            'ITAL 202: opinions, plans, polite requests',
            'ITAL 301: reading real Italian',
            'ITAL 302: conversation and culture',
            'Every month: one new short story, one new log',
          ],
        },
      },
      {
        check: {
          ask: 'You finished the project. What best keeps the skill alive?',
          replies: [
            'Never touch it again',
            'Only study the grammar',
            'Tell a new short story each month and log the mistakes',
            'Wait for the next class',
          ],
          right: 2,
          why: 'A little regular practice with a log beats a long gap. The log tells you exactly what to work on.',
        },
      },
      {
        say: 'Listen to five minutes of Italian a day, a song, a podcast or a news clip. Your stories will get easier because your ear gets better.',
      },
      {
        lab: {
          title: 'The trattoria table: tell it to Fiammetta',
          at: 2,
          intro: 'Come to the trattoria table. Fiammetta is going to hear your finished story, the way an Italian dinner guest would. Racconta!',
          steps: [
            {
              do: 'Begin the story',
              see: 'Fiammetta puts down her glass: “Dai, raccontami tutto!” (Come on, tell me everything!) She listens with her whole face.',
            },
            {
              do: 'Open it',
              ask: 'Which line opens the story best?',
              replies: ['Ecco il mio racconto.', 'Non so che dire.', 'Basta.'],
              right: 0,
              why: 'Ecco il mio racconto is a clear, friendly start that tells the listener what is coming.',
            },
            {
              do: 'Handle a word you forgot',
              ask: 'You forget a word mid-sentence. The best move is:',
              replies: ['Stop and say nothing', 'Describe it with words you know and go on', 'Switch to English'],
              right: 1,
              why: 'Describing it, in simple Italian, keeps the story going and uses your skill. That is what fluent speakers do too.',
            },
            {
              do: 'Close it',
              ask: 'Which sentence closes the story?',
              replies: ['Alla fine sono tornato a casa.', 'Poi non so.', 'Mentre torno a casa.'],
              right: 0,
              why: 'Alla fine is the classic closing bridge, followed by an event in the passato prossimo.',
            },
            {
              do: 'Hear her reaction',
              see: 'Fiammetta claps: “Bravo! Hai raccontato una storia vera, con la scena e con l’azione.” (You told a true story, with scene and action.)',
            },
          ],
          record: 'Write one sentence about what changed in your Italian from lesson 1 to lesson 16.',
          after: 'You started this class unable to say a single thing in the past. Now you can tell a story to a dinner table.',
        },
      },
      {
        translate: {
          ask: 'Write in Italian: I wrote a story in Italian. (a man)',
          accept: [
            'Ho scritto un racconto in italiano.',
            'ho scritto una storia in italiano',
            'ho scritto un racconto in italiano',
            'io ho scritto un racconto in italiano',
          ],
          hint: 'Scrivere gives scritto.',
        },
      },
      {
        translate: {
          ask: 'Write in Italian: I recorded my story three times.',
          accept: [
            'Ho registrato il mio racconto tre volte.',
            'ho registrato il mio racconto tre volte',
            'ho registrato la mia storia tre volte',
            'tre volte ho registrato il mio racconto',
          ],
          hint: 'Registrare takes avere.',
        },
      },
      {
        listen: {
          text: 'Ho registrato il racconto e ho mandato un messaggio a un’amica.',
          ask: 'What did the speaker do?',
          replies: [
            'Recorded the story and messaged a friend',
            'Recorded a message and wrote a story',
            'Sent a story to a teacher',
            'Listened to a friend’s recording',
          ],
          right: 0,
          why: 'Ho registrato il racconto is I recorded the story, and ho mandato un messaggio a un’amica is I sent a message to a friend.',
        },
      },
      {
        explain: {
          ask: 'Explain what you did in each of the four project lessons, and what you learned about your own mistakes.',
          look: ['plan', 'draft', 'check'],
          model: 'First I chose a story and planned scene and events. Then I wrote a draft in one sitting. Then I checked it with five passes, an error log and a reader. Finally I recorded it and shared it. I learned my own most common mistake.',
        },
      },
      { pause: 'Domande? Any questions about the recording, sharing it or what to study next? Ask me, hold V to talk or type it.' },
      { say: 'Congratulazioni! You have finished ITAL 201. You can tell a story in Italian, and you made one. A presto, in ITAL 202!' },
    ],
    recap: [
      'Finish with a clean copy, a recording of about a minute, and at least one real person who has heard or read it.',
      'Name it honestly: Italian, A2 (self-assessed) on a résumé; a portfolio page with the story, the recording and the error log.',
      'A certificate exam (CILS, CELI or PLIDA) is the way to prove a level later. Never claim one you have not tested.',
      'Keep it alive: one short new story a month with an error log, and five minutes of Italian listening every day.',
    ],
    words: [
      { term: 'ho registrato', means: 'I recorded', say: 'OH reh-jee-STRAH-toh' },
      { term: 'ho finito', means: 'I finished', say: 'OH fee-NEE-toh' },
      { term: 'ho mandato', means: 'I sent', say: 'OH mahn-DAH-toh' },
      { term: 'ecco', means: 'here is, here are', say: 'EHK-koh' },
      { term: 'la registrazione', means: 'the recording', say: 'lah reh-jee-strah-TSYOH-neh' },
      { term: 'un’amica', means: 'a (girl) friend', say: 'oon-ah-MEE-kah' },
      { term: 'il livello', means: 'the level', say: 'eel lee-VEHL-loh' },
      { term: 'ho raccontato', means: 'I told, I recounted', say: 'OH rahk-kohn-TAH-toh' },
      { term: 'a presto', means: 'see you soon', say: 'ah PREH-stoh' },
      { term: 'congratulazioni', means: 'congratulations', say: 'kohn-grah-too-lah-TSYOH-nee' },
    ],
    homework: {
      deed: 'Finish your story: clean copy, recording, one reader, one résumé line',
      how: '1. Make a clean copy of your story with the corrections you accepted.\n2. Record it on your phone, slowly, in a quiet room. Make three takes and keep the best.\n3. Send the text and the recording to one real person, and save the files with your name and the date.\n4. Write one honest résumé line (Italian: A2, self-assessed) and a portfolio page with your story, your recording, your error log and one line on what you learned.',
    },
  },
];

export const EXAM = [
  {
    ask: 'Yesterday you ate with friends. Which sentence is correct?',
    replies: ['Ieri mangio con gli amici.', 'Ieri ho mangiato con gli amici.', 'Ieri sono mangiato con gli amici.', 'Ieri ho mangio con gli amici.'],
    right: 1,
    why: 'Mangiare is an ordinary verb and takes avere: ho mangiato. Sono mangiato uses the wrong helper, and mangio is the present.',
  },
  {
    ask: 'Which participle is correct? “Ieri ho ___ una lettera.” (scrivere)',
    replies: ['scrivuto', 'scrivato', 'scrito', 'scritto'],
    right: 3,
    why: 'Scrivere has an irregular participle: scritto, with double t. The regular patterns -uto and -ato do not exist for it.',
  },
  {
    ask: 'Which is correct for a woman saying she went home?',
    replies: ['Sono andato a casa.', 'Ho andata a casa.', 'Sono andata a casa.', 'Ho andato a casa.'],
    right: 2,
    why: 'Andare takes essere, and a woman makes the participle feminine: sono andata. Ho andato and ho andata use the wrong helper.',
  },
  {
    ask: 'How do you say “Anna and Giulia arrived yesterday”?',
    replies: ['Anna e Giulia sono arrivate ieri.', 'Anna e Giulia sono arrivati ieri.', 'Anna e Giulia hanno arrivato ieri.', 'Anna e Giulia è arrivata ieri.'],
    right: 0,
    why: 'Two women are a feminine plural subject, so sono arrivate. Arrivati would be for men or a mixed group.',
  },
  {
    ask: 'Why is it “Mi sono alzato alle sei” and not “Mi ho alzato alle sei”?',
    replies: ['Alzarsi is reflexive, and reflexive verbs take essere', 'Alle sei always needs essere', 'Alzare is irregular', 'Ho cannot follow mi in any sentence'],
    right: 0,
    why: 'Every reflexive verb takes essere in the passato prossimo, and the participle agrees with the subject: mi sono alzato or alzata.',
  },
  {
    ask: 'Complete: “Quando ero piccolo, ___ sempre dai nonni.” (andare, io)',
    replies: ['sono andato', 'ho andato', 'andavo', 'andai'],
    right: 2,
    why: 'Sempre and quando ero piccolo signal a habit, so the imperfetto: andavo. Sono andato would be one trip.',
  },
  {
    ask: 'What is the imperfetto of “fare” for “noi”?',
    replies: ['faciamo', 'abbiamo fatto', 'farevamo', 'facevamo'],
    right: 3,
    why: 'Fare is irregular in the imperfetto because it uses an older stem: facevo, facevi, faceva, facevamo, facevate, facevano.',
  },
  {
    ask: 'Complete: “Erano le otto e ___ molto freddo.” Use the right verb for the weather in the past.',
    replies: ['ha fatto', 'faceva', 'è stato', 'fa'],
    right: 1,
    why: 'Time and weather in the past are descriptions of the scene, so the imperfetto: erano le otto e faceva freddo.',
  },
  {
    ask: 'Choose the best sentence. You were reading when the lights went out.',
    replies: ['Leggevo quando è andata via la luce.', 'Ho letto quando è andata via la luce.', 'Leggevo quando andava via la luce.', 'Sono letto quando ha andato via la luce.'],
    right: 0,
    why: 'Leggevo is the long action in progress. È andata via is the short event that interrupted it, and andare takes essere: la luce è andata via.',
  },
  {
    ask: 'Last night you met Marco for the first time. Which sentence tells it?',
    replies: ['Conoscevo Marco ieri sera.', 'Conoscerò Marco ieri sera.', 'Ho conosciuto Marco ieri sera.', 'Ho conoscevo Marco ieri sera.'],
    right: 2,
    why: 'Meeting someone for the first time is a single event, so ho conosciuto. Conoscevo means I already knew him.',
  },
  {
    ask: 'Which sentence is correct? “Stamattina ho ___ la finestra.” (aprire)',
    replies: ['aprito', 'aprato', 'aperto', 'apruto'],
    right: 2,
    why: 'Aprire is irregular: aperto, in the -erto family with offrire and coprire. Aprito, aprato and apruto are regular endings that do not exist for it.',
  },
  {
    ask: 'Marta and her brother Luca got home late. Which sentence is right?',
    replies: [
      'Marta e Luca sono tornati tardi.',
      'Marta e Luca sono tornate tardi.',
      'Marta e Luca hanno tornato tardi.',
      'Marta e Luca è tornato tardi.',
    ],
    right: 0,
    why: 'Tornare takes essere, and a mixed group is masculine plural: sono tornati. Tornate is for women only, and hanno tornato uses the wrong helper.',
  },
  {
    ask: 'You are describing a lost backpack to a clerk. Which sentence describes it?',
    replies: ['Ho cercato nel treno.', 'Sono salito a Milano.', 'Mi sono addormentato.', 'Era nero e aveva una tasca rossa.'],
    right: 3,
    why: 'Era nero e aveva una tasca rossa says how the backpack was: description, imperfetto. The other three are things you did, events in the passato prossimo.',
  },
  {
    ask: 'Complete: “Da piccolo, ogni giorno ___ in bicicletta.” (andare, io)',
    replies: ['sono andato', 'andavo', 'ho andato', 'andai'],
    right: 1,
    why: 'Ogni giorno marks a habit, so the imperfetto: andavo. Sono andato would be one trip, and ho andato uses the wrong helper.',
  },
  {
    ask: 'You found out yesterday that your train was cancelled. Which sentence says it?',
    replies: [
      'Ieri ho saputo che il treno era cancellato.',
      'Ieri sapevo che il treno era cancellato.',
      'Ieri so che il treno era cancellato.',
      'Ieri sono saputo che il treno era cancellato.',
    ],
    right: 0,
    why: 'Ho saputo means I found out, a single moment. Sapevo means I already knew, and sono saputo uses the wrong helper.',
  },
  {
    ask: 'In a complaint to a hotel, which sentence tells an event and not the scene?',
    replies: [
      'Faceva molto freddo.',
      'La camera era piccola.',
      'Ho chiamato la reception alle undici.',
      'Il riscaldamento era rotto.',
    ],
    right: 2,
    why: 'Ho chiamato is something you did at one moment: an event. The other three describe how things were, in the imperfetto.',
  },
  {
    ask: 'A woman tells the pharmacist she hurt her ankle yesterday. What does she say?',
    replies: [
      'Ieri ho fatto male alla caviglia.',
      'Ieri mi faccio male alla caviglia.',
      'Ieri facevo male alla caviglia.',
      'Ieri mi sono fatta male alla caviglia.',
    ],
    right: 3,
    why: 'Farsi male is reflexive, so it takes essere, and a woman makes the participle feminine: mi sono fatta male. Ho fatto male uses the wrong helper.',
  },
  {
    ask: 'In an interview you say you worked as a waiter for two years, and the job is over. Which sentence?',
    replies: [
      'Sono lavorato come cameriere per due anni.',
      'Ho lavorato come cameriere per due anni.',
      'Lavoro come cameriere per due anni fa.',
      'Ho lavorare come cameriere per due anni.',
    ],
    right: 1,
    why: 'A finished period with per is the passato prossimo, and lavorare takes avere: ho lavorato. The other options use the wrong helper, an infinitive, or a present with fa.',
  },
  {
    ask: 'Your draft says “Sono mangiato la pizza.” What is the best way to catch an error like this?',
    replies: [
      'Check the spelling only',
      'Add more bridge words',
      'Run the helper test: reflexive? movement or change? else avere',
      'Ask a stranger to guess',
    ],
    right: 2,
    why: 'Mangiare is not reflexive, movement or change, so it takes avere: ho mangiato la pizza. The helper test finds this mistake directly.',
  },
  {
    ask: 'You ask someone to correct your story. What should you share with them?',
    replies: [
      'Your address and phone number',
      'Only the story, with first names only',
      'Your workplace and last name',
      'Everything about your daily routine',
    ],
    right: 1,
    why: 'Share only the story and keep private details off it. A reader needs your words, not your address, phone number or workplace.',
  },
];
