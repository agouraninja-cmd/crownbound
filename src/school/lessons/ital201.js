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
];
