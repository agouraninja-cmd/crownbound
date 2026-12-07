// ITAL 202 — Opinions, Plans & Feelings. Professor Leandro Quattrocchi, the Trattoria
// Room, the Italian House (Manytongues, the Language Campus). The room speaks it-IT.
// The second intermediate Italian class: giving an opinion and agreeing or disagreeing
// politely (secondo me, mi piace, hai ragione), the futuro for plans, predictions and
// guesses (parlerò, sarà), the condizionale for polite requests, wishes and advice
// (vorrei, potresti, dovrei), and the present subjunctive after penso che, spero che and
// voglio che (sia, abbia, venga). It builds on ITAL 201's past tenses and ITAL 102–104's
// present. The stations: the demonstration table (0), the newsstand with Signor Tullio
// (1), the trattoria table with Fiammetta (2).
//
// Pronunciation lines ("say") follow ITAL 101–104 and 201: the stressed syllable in
// capitals; ah eh ee oh oo; ch as in "chin", j as in "jam", sh for sc before e and i,
// ky, ny, ly; a doubled consonant is held, so it is written doubled. The shape of all
// of it is in ./index.js.

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'ital202-1',
    title: 'Secondo me…: opinions, agreeing and disagreeing',
    minutes: 14,
    goals: [
      'Give an opinion with secondo me and per me, and say what you like with mi piace',
      'Agree and disagree, politely and firmly',
      'Ask someone else what they think, with tu or with Lei',
    ],
    steps: [
      {
        say: 'Buongiorno! Welcome to ITAL 202. Now that you can tell stories, you will say what you think. Italians love an opinion, and so will you.',
        board: {
          title: 'ITAL 202 · Lesson 1: Secondo me…',
          lines: [
            'Giving an opinion: secondo me, per me',
            'What you like: mi piace, mi piacciono',
            'Agreeing and disagreeing',
            'Asking: Che ne pensi?',
          ],
        },
      },
      { say: 'Italians argue about food, soccer and politics like others talk about weather. A good argument is not a fight. It shows interest.' },
      {
        say: 'The easiest opinion starter is secondo me, “according to me.” After it, use an ordinary verb, exactly as you know it.',
        board: {
          title: 'Giving an opinion',
          lines: [
            'Secondo me… = In my opinion…',
            'Per me… = For me…',
            'Secondo me il film è bellissimo.',
            'Per me la pasta fresca è più buona.',
            'Penso di sì · Penso di no = I think so · I don’t think so',
          ],
        },
      },
      { phrase: { text: 'Secondo me il film è bellissimo.', say: 'seh-KOHN-doh MEH eel FEELM EH behl-LEES-see-moh', means: 'In my opinion the film is wonderful.' } },
      { say: 'You may have heard penso che, “I think that.” It is a big topic, and it makes the next verb change. We meet it in lesson 4. For now, use secondo me.' },
      {
        say: 'To say what you like, you need mi piace and mi piacciono. The thing you like is the subject, not you, so it decides the verb.',
        board: {
          title: 'Mi piace, mi piacciono',
          lines: [
            'Mi piace il caffè. (one thing)',
            'Mi piacciono gli spaghetti. (several)',
            'Non mi piace il pesce. · Ti piace il calcio?',
            'Mi piace molto · Mi piace abbastanza',
          ],
        },
      },
      { phrase: { text: 'Mi piacciono gli spaghetti, ma non mi piace il pesce.', say: 'mee pyaht-CHOH-noh lyee spah-GHEHT-tee mah nohn mee PYAH-cheh eel PEH-sheh', means: 'I like spaghetti, but I don’t like fish.' } },
      { speak: { text: 'Mi piacciono gli spaghetti.', say: 'mee pyaht-CHOH-noh lyee spah-GHEHT-tee', means: 'I like spaghetti.' } },
      { say: 'To give a reason, use perché. Secondo me è bello perché è divertente. Perché also means why, so one word asks the question and answers it.' },
      {
        say: 'Now, agreeing and disagreeing. Learn both lists. Notice the verb in “you are right,” hai ragione: Italians have reason, they do not “are” it.',
        board: {
          title: 'Agree · disagree',
          lines: [
            'Sono d’accordo. · Hai ragione. · Esatto!',
            'Proprio così. · Certo.',
            'Non sono d’accordo. · Non è vero.',
            'Hai torto. = You are wrong.',
            'Dipende. = It depends.',
          ],
        },
      },
      { phrase: { text: 'Sono d’accordo con te.', say: 'SOH-noh dahk-KOHR-doh kohn TEH', means: 'I agree with you.' } },
      { say: 'To disagree without a fight, soften it. Start with a yes, then add però or ma, “but.” Hai ragione, però… Capisco, ma… Forse, ma secondo me…' },
      {
        check: {
          ask: 'A friend says the film was too long. You agree. Which is the right reply?',
          replies: ['Sono ragione.', 'Hai ragione.', 'Ho d’accordo.', 'Sei torto.'],
          right: 1,
          why: 'Italian says avere ragione: you have reason. So hai ragione, “you are right.” Sono ragione and sei torto copy the English “be.”',
        },
      },
      { phrase: { text: 'Non sono d’accordo: per me è troppo caro.', say: 'nohn SOH-noh dahk-KOHR-doh pehr MEH EH TROHP-poh KAH-roh', means: 'I don’t agree: for me it is too expensive.' } },
      {
        say: 'To ask what someone thinks, use che ne pensi? with a friend, che ne pensa? with a stranger or a teacher. Ne means about it.',
        board: {
          title: 'Asking for an opinion',
          lines: [
            'Che ne pensi? (tu) · Che ne pensa? (Lei)',
            'Sei d’accordo? (tu) · È d’accordo? (Lei)',
            'Ti piace? (tu) · Le piace? (Lei)',
            'Perché? = Why?   … perché è… = … because it is…',
          ],
        },
      },
      { speak: { text: 'Che ne pensi?', say: 'keh neh PEHN-see', means: 'What do you think? (about it)' } },
      {
        check: {
          ask: 'You want to ask your professor what she thinks of an essay. Which is right?',
          replies: ['Che ne pensi?', 'Che ne pensa?', 'Sei d’accordo?', 'Ti piace?'],
          right: 1,
          why: 'A professor is Lei, so the verb takes the Lei form: pensa. Che ne pensa? Pensi, sei and ti are the tu forms.',
        },
      },
      { say: 'Molto means very, abbastanza means fairly or enough, troppo means too much. They sit before the adjective: è abbastanza buono, è troppo caro.' },
      { say: 'Time to try a real argument. Fiammetta is at the trattoria table, and she has an opinion about cappuccino. Go and disagree with her politely.' },
      {
        lab: {
          title: 'Fiammetta and the cappuccino',
          at: 2,
          intro: 'Come to the trattoria table. Fiammetta is sure about one thing: nobody orders a cappuccino after lunch. Let us see if you agree.',
          steps: [
            { do: 'Listen to her opinion', see: 'Fiammetta says: “Secondo me il cappuccino si beve solo a colazione. Dopo pranzo? Mai!” Si beve means one drinks it, and mai means never.' },
            {
              do: 'Agree with her',
              ask: 'You agree. Which reply fits?',
              replies: ['Sono d’accordo, hai ragione.', 'Non sono d’accordo.', 'Hai torto.'],
              right: 0,
              why: 'Sono d’accordo and hai ragione both say you agree. The other two disagree.',
            },
            {
              do: 'Disagree politely',
              ask: 'Now you disagree. Which is the politest?',
              replies: ['Hai torto!', 'Non è vero, sbagli.', 'Capisco, ma per me è buono anche dopo pranzo.'],
              right: 2,
              why: 'Start by showing you understand, then give your own view with per me. The first two are blunt.',
            },
            {
              do: 'Say what you like',
              ask: 'Complete: “Mi ___ gli spaghetti.” (several things)',
              replies: ['piace', 'piacciono', 'piaci'],
              right: 1,
              why: 'The spaghetti, plural, decide the verb: mi piacciono. With one thing it is mi piace.',
            },
            { do: 'Hear her answer', see: 'Fiammetta laughs and waves her hands: “Dipende! In Italia se ne discute ancora.” (It depends! In Italy people still debate it.) She pushes the carafe toward you.' },
          ],
          record: 'Write one opinion about food in Italian, then one reply that agrees and one that disagrees politely.',
          after: 'You have just had an argument in Italian. Be proud: the better it goes, the more it sounds like a friendship.',
        },
      },
      { translate: { ask: 'Write in Italian: In my opinion the film is boring.', accept: ['Secondo me il film è noioso.', 'secondo me il film e noioso', 'per me il film è noioso'], hint: 'Secondo me + il film + è + noioso.' } },
      { translate: { ask: 'Write in Italian: I don’t agree.', accept: ['Non sono d’accordo.', 'io non sono d’accordo'], hint: 'Non + sono + d’accordo.' } },
      {
        listen: {
          text: 'Secondo me hai ragione, ma è troppo caro.',
          ask: 'What does the speaker think?',
          replies: ['You are wrong, and it is cheap', 'You are right, but it is too expensive', 'It is expensive and she doesn’t care'],
          right: 1,
          why: 'Hai ragione means you are right, and then ma è troppo caro adds that it is too expensive. It is a polite yes-but.',
        },
      },
      { speak: { text: 'Capisco, però non sono d’accordo.', say: 'kah-PEE-skoh peh-ROH nohn SOH-noh dahk-KOHR-doh', means: 'I understand, but I don’t agree.' } },
      {
        note: {
          prompt: 'Write opinions on three things in Italian, each with secondo me or per me: a food, a film or song, and a place.',
          example: 'Secondo me la pizza è molto buona. Per me il film è noioso. Secondo me Roma è bellissima.',
        },
      },
      { pause: 'Domande? Any questions about opinions, piacere or agreeing? Ask me, hold V to talk or type it.' },
      { say: 'Next time we look forward. You will say what you will do and guess what other people are doing. For now, go and have an opinion about something.' },
    ],
    recap: [
      'Opinion starters: secondo me, per me. Say what you like with mi piace (one thing) and mi piacciono (several).',
      'Agree: sono d’accordo, hai ragione, esatto. Disagree: non sono d’accordo, non è vero. Hai torto is blunt, so soften it with però, ma, capisco.',
      'You “have” reason: avere ragione, avere torto. Not essere.',
      'Ask: che ne pensi? (tu) or che ne pensa? (Lei). Add perché to give a reason.',
    ],
    words: [
      { term: 'secondo me', means: 'in my opinion', say: 'seh-KOHN-doh MEH' },
      { term: 'per me', means: 'for me', say: 'pehr MEH' },
      { term: 'sono d’accordo', means: 'I agree', say: 'SOH-noh dahk-KOHR-doh' },
      { term: 'non sono d’accordo', means: 'I don’t agree', say: 'nohn SOH-noh dahk-KOHR-doh' },
      { term: 'hai ragione', means: 'you are right', say: 'AH-ee rah-JOH-neh' },
      { term: 'hai torto', means: 'you are wrong', say: 'AH-ee TOHR-toh' },
      { term: 'che ne pensi?', means: 'what do you think of it?', say: 'keh neh PEHN-see' },
      { term: 'mi piace', means: 'I like it', say: 'mee PYAH-cheh' },
      { term: 'mi piacciono', means: 'I like them', say: 'mee pyaht-CHOH-noh' },
      { term: 'esatto', means: 'exactly', say: 'eh-ZAHT-toh' },
      { term: 'dipende', means: 'it depends', say: 'dee-PEHN-deh' },
      { term: 'interessante', means: 'interesting', say: 'een-teh-rehs-SAHN-teh' },
      { term: 'noioso', means: 'boring', say: 'noh-YOH-zoh' },
      { term: 'troppo', means: 'too, too much', say: 'TROHP-poh' },
    ],
    homework: {
      deed: 'Write a six-line polite disagreement in Italian',
      how: 'Write a short dialogue of six lines between two people who disagree about a food, a film or a sport. One uses secondo me, the other answers with Capisco, ma… and gives a reason with perché. Use hai ragione at least once. Then read both parts aloud with different voices.',
      link: 'https://www.wordreference.com/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'ital202-2',
    title: 'The futuro: plans, predictions and guesses',
    minutes: 14,
    goals: [
      'Form the futuro of regular verbs and the common irregular ones',
      'Talk about plans and predictions with time words',
      'Use the futuro for guesses: Sarà a casa',
    ],
    steps: [
      {
        say: 'Ciao! In ITAL 103 you said domani vado, “tomorrow I go,” and that is still how Italians talk about next week. Today you learn the real future tense.',
        board: {
          title: 'ITAL 202 · Lesson 2: The futuro',
          lines: [
            'Forming the futuro',
            'The irregular stems',
            'Plans and predictions',
            'A surprise: guessing with the futuro',
          ],
        },
      },
      {
        say: 'The futuro is easy to build. Take the infinitive, drop the last e, and, for -are verbs, change the a to e. Then add one set of endings for every verb.',
        board: {
          title: 'The futuro',
          lines: [
            'parlare → parler-   vendere → vender-   dormire → dormir-',
            '+ -ò  -ai  -à  -emo  -ete  -anno',
            'parlerò, parlerai, parlerà, parleremo, parlerete, parleranno',
            'The stress is on the ending: parleRÒ, parleRÀ',
          ],
        },
      },
      { phrase: { text: 'Domani parlerò con il professore.', say: 'doh-MAH-nee pahr-leh-ROH kohn eel proh-fehs-SOH-reh', means: 'Tomorrow I will speak with the professor.' } },
      { say: 'Most plans use the present for tomorrow, as you know. The futuro adds weight: further away, more formal, a prediction. Both are correct.' },
      {
        say: 'A spelling rule keeps the sound. Verbs in -care and -gare add an h. Verbs in -ciare and -giare lose their i.',
        board: {
          title: 'Spelling and sound',
          lines: [
            'cercare → cercherò   pagare → pagherò',
            'mangiare → mangerò   cominciare → comincerò',
            'The sound stays put: hard stays hard, soft stays soft.',
          ],
        },
      },
      { speak: { text: 'Tra una settimana partirò per Roma.', say: 'trah OO-nah seht-tee-MAH-nah pahr-tee-ROH pehr ROH-mah', means: 'In a week I will leave for Rome.' } },
      {
        say: 'Now the irregulars. They have a shorter stem, but the endings are the same ones: -ò, -ai, -à, -emo, -ete, -anno.',
        board: {
          title: 'Irregular stems',
          lines: [
            'essere → sarò      avere → avrò',
            'andare → andrò     fare → farò',
            'venire → verrò     vedere → vedrò',
            'potere → potrò     dovere → dovrò',
            'volere → vorrò     sapere → saprò',
          ],
        },
      },
      { phrase: { text: 'Domani andrò al mare e farò un bagno.', say: 'doh-MAH-nee ahn-DROH ahl MAH-reh eh fah-ROH oon BAH-nyoh', means: 'Tomorrow I will go to the sea and take a swim.' } },
      {
        check: {
          ask: 'Complete: “Domani noi ___ al mercato.” (andare)',
          replies: ['andaremo', 'andremo', 'andavamo', 'andiamo'],
          right: 1,
          why: 'Andare has an irregular stem, andr-. With the noi ending -emo it gives andremo. Andaremo does not exist, and andavamo is the past.',
        },
      },
      { say: 'Tra means in when you count ahead: tra due giorni, in two days. Fra is the same word, and many Italians use it for the sound.' },
      { say: 'Time words help. Put them first or last. Italians also keep the futuro after quando, where English says the present: Quando arriverò, ti telefonerò.' },
      { say: 'Same after appena: Appena arriverò, ti chiamerò, as soon as I arrive, I will call you. In casual talk you may hear the present instead.' },
      {
        say: 'Here is a surprise. Italians use the futuro to guess about right now. Your voice says probably.',
        board: {
          title: 'The futuro of guessing',
          lines: [
            'Che ore sono? — Saranno le tre. (probably three)',
            'Dov’è Marco? — Sarà a casa. (he is probably home)',
            'Quanti anni ha? — Avrà trent’anni. (about thirty)',
            'Nobody answers the door: Saranno al mare.',
          ],
        },
      },
      {
        check: {
          ask: 'Nobody answers the door. Fiammetta says: “Saranno al mare.” What does she mean?',
          replies: ['They will go to the sea next week', 'They are probably at the sea', 'They were at the sea yesterday', 'They never go to the sea'],
          right: 1,
          why: 'The futuro of essere, with the idea of now, makes a guess. Saranno al mare: they are probably at the sea.',
        },
      },
      { phrase: { text: 'Forse pioverà domani.', say: 'FOHR-seh pyoh-veh-RAH doh-MAH-nee', means: 'Maybe it will rain tomorrow.' } },
      { phrase: { text: 'Sarà a casa.', say: 'sah-RAH ah KAH-zah', means: 'He is probably at home.' } },
      {
        lab: {
          title: 'The newsstand: weather and horoscopes',
          at: 1,
          intro: 'Come to the newsstand. Signor Tullio has the weather map and the horoscope page, and both are written in the futuro.',
          steps: [
            { do: 'Read the weather map', see: 'Tullio reads: “Domani pioverà al nord e ci sarà il sole al sud.” Pioverà is the futuro of piovere. Ci sarà means there will be.' },
            {
              do: 'Check the forecast',
              ask: 'Where will it rain tomorrow?',
              replies: ['In the north', 'In the south', 'Everywhere'],
              right: 0,
              why: 'Pioverà al nord: it will rain in the north. Al sud there will be sun.',
            },
            { do: 'Read the horoscope', see: 'Tullio smiles: “Questa settimana incontrerai una persona importante.” Incontrerai is the tu form: you will meet an important person.' },
            {
              do: 'Predict for your friends',
              ask: 'Complete: “I miei amici ___ domani.” (arrivare)',
              replies: ['arriveranno', 'arriverà', 'arriveremo'],
              right: 0,
              why: 'I miei amici, they, takes -anno: arriveranno. Arriverà is he or she, and arriveremo is we.',
            },
            {
              do: 'Make a guess',
              ask: 'Marco is not answering his phone. Which sentence guesses?',
              replies: ['È stato in riunione.', 'Sarà in riunione.', 'Era in riunione.'],
              right: 1,
              why: 'Sarà in riunione, the futuro of guessing: he is probably in a meeting. The other two are past tenses.',
            },
          ],
          record: 'Write tomorrow’s forecast for your town in two sentences, in the futuro.',
          after: 'Now you can read the weather map and the stars the way an Italian does, with a little doubt in your voice.',
        },
      },
      { translate: { ask: 'Write in Italian: Tomorrow I will go to Rome.', accept: ['Domani andrò a Roma.', 'andrò a roma domani', 'domani io andrò a roma'], hint: 'Andare uses the stem andr-.' } },
      { translate: { ask: 'Write in Italian: Next week we will leave.', accept: ['La settimana prossima partiremo.', 'partiremo la settimana prossima', 'la prossima settimana partiremo', 'partiremo la prossima settimana', 'noi partiremo la settimana prossima', 'la settimana prossima noi partiremo'], hint: 'Partire → partir- + -emo.' } },
      {
        listen: {
          text: 'Domani avrò un esame e non dormirò molto.',
          ask: 'What does the speaker say?',
          replies: ['She had an exam yesterday', 'She slept a lot', 'She has an exam tomorrow and won’t sleep much'],
          right: 2,
          why: 'Avrò is I will have, and dormirò is I will sleep. She has an exam tomorrow and expects to sleep little.',
        },
      },
      { speak: { text: 'Domani avrò un esame.', say: 'doh-MAH-nee ah-VROH oon eh-ZAH-meh', means: 'Tomorrow I will have an exam.' } },
      { speak: { text: 'La settimana prossima farò un viaggio.', say: 'lah seht-tee-MAH-nah PROHS-see-mah fah-ROH oon VYAHD-joh', means: 'Next week I will take a trip.' } },
      {
        explain: {
          ask: 'Explain the two jobs of the futuro, with one Italian example of each.',
          look: ['plan', 'guess', 'predict'],
          model: 'The futuro talks about plans and predictions (Domani andrò al mare) and makes guesses about now (Sarà a casa: he is probably at home).',
        },
      },
      { pause: 'Domande? Any questions about the endings, the irregular stems or guessing? Ask me, hold V to talk or type it.' },
      { say: 'Two futures you will use daily: avrò fame, I will be hungry, and sarò felice, I will be happy. Avere says hunger, thirst and age.' },
      { say: 'Before you go, check the stress. It is always on the ending of the futuro: parlerò, parlerà. On -ò and -à the accent mark is your signal.' },
      { say: 'Next time: how to ask for things politely and say what you would do. The same stems come back, with new endings.' },
    ],
    recap: [
      'Futuro: drop the final e (and turn -are into -er-), add -ò, -ai, -à, -emo, -ete, -anno: parlerò, venderò, dormirò.',
      'Spelling keeps the sound: cercherò, pagherò, mangerò, comincerò.',
      'Irregular stems: sarò, avrò, andrò, farò, verrò, vedrò, potrò, dovrò, vorrò, saprò. The endings stay the same.',
      'The futuro also guesses about now: Sarà a casa. Saranno le tre. It also stays after quando.',
    ],
    words: [
      { term: 'domani', means: 'tomorrow', say: 'doh-MAH-nee' },
      { term: 'dopodomani', means: 'the day after tomorrow', say: 'doh-poh-doh-MAH-nee' },
      { term: 'la settimana prossima', means: 'next week', say: 'lah seht-tee-MAH-nah PROHS-see-mah' },
      { term: 'l’anno prossimo', means: 'next year', say: 'LAHN-noh PROHS-see-moh' },
      { term: 'tra un mese', means: 'in a month', say: 'trah oon MEH-zeh' },
      { term: 'forse', means: 'maybe', say: 'FOHR-seh' },
      { term: 'sarà', means: 'it will be; it is probably', say: 'sah-RAH' },
      { term: 'andrò', means: 'I will go', say: 'ahn-DROH' },
      { term: 'farò', means: 'I will do, I will make', say: 'fah-ROH' },
      { term: 'avrò', means: 'I will have', say: 'ah-VROH' },
      { term: 'verrò', means: 'I will come', say: 'vehr-ROH' },
      { term: 'vedremo', means: 'we will see', say: 'veh-DREH-moh' },
      { term: 'parlerò', means: 'I will speak', say: 'pahr-leh-ROH' },
      { term: 'pioverà', means: 'it will rain', say: 'pyoh-veh-RAH' },
    ],
    homework: {
      deed: 'Write six sentences about your plans and two guesses in the futuro',
      how: 'Write four sentences about your plans for next week or next year, using the futuro with time words (domani, la settimana prossima, l’anno prossimo). Add two guesses about people you know right now, such as Mia madre sarà in cucina. Check each irregular stem against today’s list.',
      link: 'https://www.wordreference.com/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'ital202-3',
    title: 'Vorrei, potrei: the conditional and being polite',
    minutes: 14,
    goals: [
      'Form the condizionale from the futuro stem: parlerei, vorrei, potrei',
      'Make polite requests with tu and with Lei',
      'Give advice and say what you would like or would do',
    ],
    steps: [
      {
        say: 'Buongiorno! You already use one condizionale every day: vorrei, “I would like.” Today you see how it is built, and how it softens everything you say.',
        board: {
          title: 'ITAL 202 · Lesson 3: Vorrei, potrei',
          lines: [
            'How the condizionale is built',
            'Polite requests: potresti, potrebbe',
            'Advice: dovresti',
            'Wishes and what you would do',
          ],
        },
      },
      {
        say: 'You already know the stems from the futuro. Keep the stem, and change the endings. That is the whole recipe.',
        board: {
          title: 'The condizionale',
          lines: [
            'futuro stem + -ei  -esti  -ebbe  -emmo  -este  -ebbero',
            'parlerei, parleresti, parlerebbe',
            'parleremmo, parlereste, parlerebbero',
            'Irregulars share the futuro stem: sarei, avrei, andrei,',
            'farei, verrei, potrei, dovrei, vorrei',
          ],
        },
      },
      { say: 'Hold the double m in -emmo and the double b in -ebbe. Parlerebbe is pahr-leh-REHB-beh, not pahr-leh-REH-beh.' },
      {
        say: 'First job: polite requests. Potresti is the tu form, for a friend. Potrebbe is the Lei form, for a stranger or a professor.',
        board: {
          title: 'Polite requests',
          lines: [
            'Potresti aiutarmi? (tu) — Could you help me?',
            'Potrebbe aiutarmi? (Lei)',
            'Vorrei un caffè, per favore.',
            'Potrebbe ripetere, per cortesia?',
          ],
        },
      },
      { phrase: { text: 'Vorrei un caffè, per favore.', say: 'vohr-REH-ee oon kahf-FEH pehr fah-VOH-reh', means: 'I would like a coffee, please.' } },
      { phrase: { text: 'Potrebbe ripetere, per cortesia?', say: 'poh-TREHB-beh ree-peh-TEH-reh pehr kohr-teh-ZEE-ah', means: 'Could you repeat that, please? (Lei)' } },
      { say: 'The present can be polite too: Mi può aiutare? But the condizionale is softest. Compare: Può aiutarmi? and Potrebbe aiutarmi?' },
      { say: 'Voglio un caffè, “I want a coffee,” is not rude among friends. To a waiter or a stranger it sounds blunt. Vorrei is the habit to build.' },
      {
        check: {
          ask: 'You ask a stranger at the newsstand for a paper. Which is the best choice?',
          replies: ['Voglio il giornale.', 'Potresti darmi il giornale?', 'Potrebbe darmi il giornale?', 'Dammi il giornale.'],
          right: 2,
          why: 'A stranger gets Lei, and the condizionale softens the request: potrebbe darmi il giornale? Potresti is for friends, and the other two are blunt.',
        },
      },
      {
        say: 'Second job: advice. Dovresti means you should. Third job: wishes. Mi piacerebbe means I would like to, or it would please me.',
        board: {
          title: 'Advice and wishes',
          lines: [
            'Dovresti dormire di più. = You should sleep more.',
            'Mi piacerebbe visitare Venezia.',
            'Sarebbe bello. = It would be nice.',
            'Con più tempo, leggerei di più.',
          ],
        },
      },
      { speak: { text: 'Mi piacerebbe visitare Venezia.', say: 'mee pyah-cheh-REHB-beh vee-zee-TAH-reh veh-NEH-tsyah', means: 'I would like to visit Venice.' } },
      { phrase: { text: 'Dovresti dormire di più.', say: 'doh-VREH-stee dohr-MEE-reh dee PYOO', means: 'You should sleep more.' } },
      { phrase: { text: 'Che cosa faresti con un milione?', say: 'keh KOH-zah fah-REH-stee kohn oon meel-YOH-neh', means: 'What would you do with a million?' } },
      { say: 'And a handy chunk: se fossi in te, “if I were you.” Se fossi in te, andrei. Learn it whole. The grammar behind fossi comes in a later class.' },
      {
        check: {
          ask: 'Complete: “Con più soldi, io ___ un viaggio.” (fare: I would take a trip)',
          replies: ['farò', 'farei', 'farebbe', 'faccio'],
          right: 1,
          why: 'Fare has the irregular stem far-, the same as in the futuro. With io, the condizionale ending is -ei: farei. Farò is the future.',
        },
      },
      { say: 'Time to practice with a real shopkeeper. Signor Tullio runs the newsstand, and with a stranger you use Lei and the condizionale.' },
      {
        lab: {
          title: 'The newsstand: ask politely',
          at: 1,
          intro: 'Come to the newsstand. Signor Tullio is busy sorting papers. You are a stranger, so every request has to be polite.',
          steps: [
            { do: 'Get his attention', see: 'Tullio looks up: “Buongiorno! Desidera?” Desidera means what would you like, in the Lei form.' },
            {
              do: 'Ask for a paper',
              ask: 'How do you ask politely for a newspaper?',
              replies: ['Voglio un giornale.', 'Vorrei un giornale, per favore.', 'Dammi un giornale.'],
              right: 1,
              why: 'Vorrei softens the request, and per favore finishes it. Voglio and dammi are for people you know well.',
            },
            {
              do: 'Ask for advice on a magazine',
              ask: 'Which is right for asking a stranger for a recommendation?',
              replies: ['Potresti consigliarmi una rivista?', 'Potrebbe consigliarmi una rivista?', 'Consigli una rivista!'],
              right: 1,
              why: 'A stranger is Lei, so the condizionale in the third person: potrebbe consigliarmi una rivista? Potresti is the tu form.',
            },
            {
              do: 'Say what you wish',
              ask: 'Complete: “Mi ___ leggere tutti i giornali del mondo.” (I would like to)',
              replies: ['piace', 'piaceva', 'piacerebbe'],
              right: 2,
              why: 'Mi piacerebbe means I would like to. It states a wish, not a present liking.',
            },
            { do: 'Hear his answer', see: 'Tullio smiles and hands you a paper: “Certamente! Ecco a Lei. E buona lettura.” (Certainly! Here you are. And enjoy the reading.)' },
          ],
          record: 'Write three polite requests you might make this week: in a shop, to a teacher, to a friend.',
          after: 'Vorrei and potrebbe will open doors anywhere in Italy. The words are small, but the tone is everything.',
        },
      },
      { translate: { ask: 'Write in Italian: Could you help me? (to a stranger, formal)', accept: ['Potrebbe aiutarmi?', 'mi potrebbe aiutare', 'lei potrebbe aiutarmi', 'potrebbe aiutarmi per favore', 'mi potrebbe aiutare per favore', 'potrebbe aiutarmi per cortesia'], hint: 'Lei form: potrebbe + aiutarmi.' } },
      { translate: { ask: 'Write in Italian: I would like to visit Venice.', accept: ['Mi piacerebbe visitare Venezia.', 'vorrei visitare venezia'], hint: 'Mi piacerebbe or vorrei + visitare.' } },
      {
        listen: {
          text: 'Dovresti riposare di più.',
          ask: 'What is the speaker doing?',
          replies: ['Ordering a coffee', 'Making a polite request', 'Giving advice'],
          right: 2,
          why: 'Dovresti is you should, so this is advice: you should rest more. Riposare means to rest.',
        },
      },
      { speak: { text: 'Potresti aiutarmi, per favore?', say: 'poh-TREH-stee ah-yoo-TAHR-mee pehr fah-VOH-reh', means: 'Could you help me, please?' } },
      { speak: { text: 'Se fossi in te, andrei.', say: 'seh FOHS-see een TEH ahn-DREH-ee', means: 'If I were you, I would go.' } },
      {
        note: {
          prompt: 'Write two pieces of advice you would give a friend, with dovresti, and one wish with mi piacerebbe.',
          example: 'Dovresti dormire di più. Dovresti mangiare meno zucchero. Mi piacerebbe visitare Firenze.',
        },
      },
      { pause: 'Domande? Any questions about potresti and potrebbe, the stems or the wishes? Ask me, hold V to talk or type it.' },
      { say: 'So vorrei is just volere with this recipe: the stem vorr-, plus -ei. Every polite order you have made since ITAL 102 was a condizionale.' },
      { say: 'The stress matters in the condizionale. It falls on the -REH of -rei, -rebbe: vohr-REH-ee, poh-TREHB-beh. Say them slowly.' },
      { say: 'Next time: the subjunctive, the mood of what you think and hope. It sounds hard, but you will see it is mostly a handful of endings.' },
    ],
    recap: [
      'Condizionale: the futuro stem + -ei, -esti, -ebbe, -emmo, -este, -ebbero: parlerei, sarei, avrei, andrei, farei, vorrei, potrei.',
      'Polite requests: potresti (tu), potrebbe (Lei). Vorrei is softer than voglio.',
      'Advice: dovresti. Wishes: mi piacerebbe, vorrei. Hypothetical: con più tempo, leggerei di più.',
      'Se fossi in te, andrei: “if I were you.” Learn it whole for now.',
    ],
    words: [
      { term: 'vorrei', means: 'I would like', say: 'vohr-REH-ee' },
      { term: 'potrei', means: 'I could', say: 'poh-TREH-ee' },
      { term: 'potresti', means: 'could you (tu)', say: 'poh-TREH-stee' },
      { term: 'potrebbe', means: 'could you (Lei); he, she could', say: 'poh-TREHB-beh' },
      { term: 'dovrei', means: 'I should', say: 'doh-VREH-ee' },
      { term: 'dovresti', means: 'you should', say: 'doh-VREH-stee' },
      { term: 'mi piacerebbe', means: 'I would like to', say: 'mee pyah-cheh-REHB-beh' },
      { term: 'avrei', means: 'I would have', say: 'ah-VREH-ee' },
      { term: 'sarei', means: 'I would be', say: 'sah-REH-ee' },
      { term: 'andrei', means: 'I would go', say: 'ahn-DREH-ee' },
      { term: 'farei', means: 'I would do', say: 'fah-REH-ee' },
      { term: 'per cortesia', means: 'please (a polite extra)', say: 'pehr kohr-teh-ZEE-ah' },
      { term: 'se fossi in te', means: 'if I were you', say: 'seh FOHS-see een TEH' },
    ],
    homework: {
      deed: 'Write and say five polite requests and three pieces of advice',
      how: 'Write five polite requests in Italian for places you could really be: a café, a hotel, a pharmacy, a train station, a classroom. Use vorrei, potrebbe and potresti correctly. Add three pieces of advice with dovresti. Say each one aloud as if the person were in front of you.',
      link: 'https://www.wordreference.com/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'ital202-4',
    title: 'Penso che sia…: the subjunctive after che',
    minutes: 14,
    goals: [
      'Know when to use the congiuntivo: opinions, hopes, wishes and doubts after che',
      'Form the present subjunctive, with essere and avere and a few irregulars',
      'Say what you think, hope and want other people to do',
    ],
    steps: [
      {
        say: 'Buongiorno! Today is the big one, the congiuntivo, “the subjunctive.” It scares students, but it is mostly a few endings and one clear idea.',
        board: {
          title: 'ITAL 202 · Lesson 4: Penso che sia…',
          lines: [
            'The idea: facts vs. thoughts',
            'The triggers: penso che, spero che, voglio che',
            'The forms: -i and -a; sia, abbia',
            'When not to use it',
          ],
        },
      },
      {
        say: 'The idea is simple. When you state something you know, the verb is the usual one. When you think, hope, want or doubt, the verb changes.',
        board: {
          title: 'Fact or thought?',
          lines: [
            'A fact (indicative):',
            '  So che Marco è a casa.',
            'A thought (congiuntivo):',
            '  Penso che Marco sia a casa.',
          ],
        },
      },
      { say: 'So che means I know that. Penso che means I think that. Same Marco, same house. The second one is only my opinion, so the verb is a subjunctive.' },
      {
        say: 'Some phrases ask for the congiuntivo every time. Learn the triggers, and the rest follows.',
        board: {
          title: 'The triggers + che',
          lines: [
            'penso che · credo che · mi sembra che',
            'spero che · voglio che · ho paura che',
            'dubito che · non credo che',
            'è importante che · è possibile che',
          ],
        },
      },
      {
        say: 'Now the forms. For -are verbs, use -i. For -ere and -ire, use -a. Noi and voi have -iamo and -iate, and loro gets -ino or -ano.',
        board: {
          title: 'The present congiuntivo',
          lines: [
            'parlare: parli, parli, parli, parliamo, parliate, parlino',
            'scrivere: scriva, scriva, scriva, scriviamo, scriviate, scrivano',
            'dormire: dorma, dorma, dorma… · finire: finisca…',
            'Add the pronoun: che io parli, che tu parli',
          ],
        },
      },
      { say: 'Notice io, tu, lui and lei have the same form. That is why Italians say the pronoun in the congiuntivo: che tu parli, che lui parli.' },
      {
        say: 'Two verbs matter most, and both are irregular: essere and avere. A few others have a different stem. Learn essere and avere first.',
        board: {
          title: 'Essere and avere',
          lines: [
            'essere: sia, sia, sia, siamo, siate, siano',
            'avere: abbia, abbia, abbia, abbiamo, abbiate, abbiano',
            'andare: vada · fare: faccia · venire: venga',
            'potere: possa · volere: voglia · stare: stia',
          ],
        },
      },
      { phrase: { text: 'Penso che tu abbia ragione.', say: 'PEHN-soh keh too AHB-byah rah-JOH-neh', means: 'I think you are right.' } },
      { phrase: { text: 'Spero che faccia bel tempo.', say: 'SPEH-roh keh FAHT-chah behl TEHM-poh', means: 'I hope the weather is nice.' } },
      { phrase: { text: 'Spero che tu stia bene.', say: 'SPEH-roh keh too STEE-ah BEH-neh', means: 'I hope you are well.' } },
      { phrase: { text: 'Dubito che venga.', say: 'DOO-bee-toh keh VEHN-gah', means: 'I doubt that he will come.' } },
      { speak: { text: 'Credo che sia una buona idea.', say: 'KREH-doh keh SEE-ah OO-nah BWOH-nah ee-DEH-ah', means: 'I think it is a good idea.' } },
      {
        check: {
          ask: 'Which is right in careful Italian? “Penso che Marco ___ a casa.” (essere)',
          replies: ['è', 'sia', 'sarò', 'siamo'],
          right: 1,
          why: 'Penso che asks for the congiuntivo, and the congiuntivo of essere for Marco is sia. È would be for a fact, like so che Marco è a casa.',
        },
      },
      {
        say: 'One more rule. If the subject stays the same, skip che and use an infinitive: Spero di vincere. If it changes, use che: Spero che tu vinca.',
        board: {
          title: 'Same subject or different?',
          lines: [
            'Same: Spero di vincere. (I hope to win)',
            'Different: Spero che tu vinca.',
            'Same: Voglio partire. (I want to leave)',
            'Different: Voglio che tu parta.',
          ],
        },
      },
      { speak: { text: 'Voglio che tu venga a cena.', say: 'VOHL-yoh keh too VEHN-gah ah CHEH-nah', means: 'I want you to come to dinner.' } },
      {
        check: {
          ask: 'Which sentence is correct? “I know that you are tired.”',
          replies: ['So che tu sia stanco.', 'So che sei stanco.', 'Penso che sei stanco.', 'So che tu fossi stanco.'],
          right: 1,
          why: 'So che states what you know, a fact, so the plain indicative: sei. A subjunctive would follow penso che, not so che.',
        },
      },
      { say: 'Negative opinions trigger it too. Non penso che sia vero: I don’t think it is true. Doubt is not a fact, so it uses the congiuntivo.' },
      { say: 'In everyday speech many Italians use the indicative after penso che. Careful and written Italian wants the congiuntivo, so learn it that way.' },
      { say: 'Time to try. Fiammetta is at the trattoria table, and she is going to tell you what she thinks and hopes. Finish her sentences.' },
      {
        lab: {
          title: 'Fiammetta’s hopes and doubts',
          at: 2,
          intro: 'Come to the trattoria table. Fiammetta has opinions about the dinner, and each sentence needs the right verb.',
          steps: [
            { do: 'Listen to her', see: 'Fiammetta says: “Penso che il dolce sia già pronto, e spero che tu abbia fame!” Sia and abbia are both congiuntivo.' },
            {
              do: 'Finish her hope',
              ask: '“Spero che il dolce ___ buono.” (essere)',
              replies: ['è', 'sia', 'siamo'],
              right: 1,
              why: 'Spero che asks for the congiuntivo: sia. The dessert is a hope, not a fact yet.',
            },
            {
              do: 'Say what you want',
              ask: '“Voglio che tu ___ a cena.” (venire)',
              replies: ['vieni', 'venga', 'venire'],
              right: 1,
              why: 'Voglio che asks for the congiuntivo. Venire has the form venga: voglio che tu venga a cena.',
            },
            {
              do: 'Say what you think',
              ask: '“Credo che loro ___ troppo.” (parlare)',
              replies: ['parlano', 'parlino', 'parlava'],
              right: 1,
              why: 'After credo che, the congiuntivo. For -are verbs the loro form ends in -ino: parlino.',
            },
            {
              do: 'Say what you think of her',
              ask: '“Penso che tu ___ ragione.” (avere)',
              replies: ['hai', 'abbia', 'abbiamo'],
              right: 1,
              why: 'Penso che asks for the congiuntivo, and avere gives abbia: penso che tu abbia ragione.',
            },
            { do: 'Hear her verdict', see: 'Fiammetta claps: “Bravissimo! Adesso parli come noi. Mangiamo!” (Now you speak like us. Let us eat!)' },
          ],
          record: 'Write three sentences with penso che, spero che and voglio che. Underline the congiuntivo.',
          after: 'You used the subjunctive, the sound of careful Italian. Keep penso che and spero che on your lips.',
        },
      },
      { translate: { ask: 'Write in Italian: I think you are right. (to a friend)', accept: ['Penso che tu abbia ragione.', 'credo che tu abbia ragione', 'mi sembra che tu abbia ragione'], hint: 'Penso che + tu + abbia ragione.' } },
      { translate: { ask: 'Write in Italian: I hope the weather is nice.', accept: ['Spero che faccia bel tempo.', 'spero che faccia bello', 'spero che il tempo sia bello', 'spero che ci sia bel tempo'], hint: 'Fare takes the form faccia.' } },
      {
        listen: {
          text: 'Spero che tu venga alla festa.',
          ask: 'What does the speaker want?',
          replies: ['She knows you are coming to the party', 'She hopes you will come to the party', 'She thinks you stayed home'],
          right: 1,
          why: 'Spero che is I hope that, and venga is the congiuntivo of venire. She hopes you come to the party.',
        },
      },
      { speak: { text: 'Non credo che sia vero.', say: 'nohn KREH-doh keh SEE-ah VEH-roh', means: 'I don’t think it is true.' } },
      {
        explain: {
          ask: 'Explain when Italian uses the congiuntivo and when it uses the ordinary verb after che.',
          look: ['penso', 'fact', 'congiuntivo'],
          model: 'After words of thinking, hoping, wanting or doubting (penso che, spero che, voglio che) Italian uses the congiuntivo. For a fact you know (so che) it uses the ordinary verb.',
        },
      },
      { pause: 'Domande? Any questions about the congiuntivo, the triggers or when to use it? Ask me, hold V to talk or type it.' },
      { say: 'That was a lot. The congiuntivo comes slowly. Say one sentence with penso che every day, and in a month you will not think about it.' },
    ],
    recap: [
      'A fact takes the ordinary verb (So che è a casa). A thought, hope, wish or doubt after che takes the congiuntivo (Penso che sia a casa).',
      'Triggers: penso che, credo che, spero che, voglio che, dubito che, è importante che, non credo che.',
      'Present congiuntivo: -are → -i; -ere, -ire → -a (finisca); noi -iamo; loro -ino or -ano. Essere: sia. Avere: abbia.',
      'Same subject: use an infinitive (Spero di vincere). A different subject: use che (Spero che tu vinca).',
    ],
    words: [
      { term: 'il congiuntivo', means: 'the subjunctive', say: 'eel kohn-joon-TEE-voh' },
      { term: 'penso che', means: 'I think that', say: 'PEHN-soh keh' },
      { term: 'credo che', means: 'I believe that', say: 'KREH-doh keh' },
      { term: 'spero che', means: 'I hope that', say: 'SPEH-roh keh' },
      { term: 'voglio che', means: 'I want (someone) to', say: 'VOHL-yoh keh' },
      { term: 'dubito che', means: 'I doubt that', say: 'DOO-bee-toh keh' },
      { term: 'è importante che', means: 'it is important that', say: 'eh eem-pohr-TAHN-teh keh' },
      { term: 'sia', means: 'is, be (congiuntivo of essere)', say: 'SEE-ah' },
      { term: 'abbia', means: 'has, have (congiuntivo of avere)', say: 'AHB-byah' },
      { term: 'vada', means: 'goes (congiuntivo of andare)', say: 'VAH-dah' },
      { term: 'faccia', means: 'does (congiuntivo of fare)', say: 'FAHT-chah' },
      { term: 'venga', means: 'comes (congiuntivo of venire)', say: 'VEHN-gah' },
      { term: 'stia', means: 'is (congiuntivo of stare)', say: 'STEE-ah' },
    ],
    homework: {
      deed: 'Write eight sentences with the subjunctive and check each one',
      how: 'Write eight sentences with penso che, credo che, spero che, voglio che or dubito che. Use sia, abbia and at least two other congiuntivo forms. Next to each, mark whether the subject changes after che. Say each sentence aloud once, slowly.',
      link: 'https://www.wordreference.com/',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'ital202-5',
    title: 'Reasons and contrasts: defending an opinion',
    minutes: 13,
    goals: [
      'Back an opinion with a reason, using perché and siccome',
      'Contrast and add with invece, però, anzi, comunque and inoltre',
      'Check your own opinion for a reason, a contrast and a polite tone',
    ],
    steps: [
      {
        say: 'Buongiorno! In lesson 1 you gave opinions. Today you defend them. A good opinion has a reason, and a good debate has a contrast.',
        board: {
          title: 'ITAL 202 · Lesson 5: Reasons and contrasts',
          lines: [
            'A reason: perché, siccome',
            'A contrast: invece, però, anzi, comunque',
            'Adding and softening: inoltre, forse',
            'Checking your own opinion',
          ],
        },
      },
      { say: 'A bare opinion is easy to knock down. Give it a reason and it stands. Secondo me è un bel film, perché la storia è vera.' },
      {
        say: 'Siccome means since, and it likes to come first. Perché follows the opinion. Both give the reason, so pick the one that sounds natural.',
        board: {
          title: 'Reason: perché or siccome',
          lines: [
            'Resto a casa perché piove.',
            'Siccome piove, resto a casa.',
            'perché = because (after the opinion)',
            'siccome = since (at the start)',
          ],
        },
      },
      { say: 'Notice the comma. A clause that starts with siccome is followed by one, and the main idea comes after it. With perché there is usually no comma.' },
      { phrase: { text: 'Siccome piove, preferisco restare a casa.', say: 'seek-KOH-meh PYOH-veh preh-feh-REE-skoh reh-STAH-reh ah KAH-zah', means: 'Since it is raining, I prefer to stay home.' } },
      {
        say: 'Now contrasts. Invece sets two things side by side: I take coffee, he takes tea. It means whereas, or on the other hand.',
        board: {
          title: 'Contrast words',
          lines: [
            'invece = whereas, on the other hand',
            'però = but',
            'anzi = on the contrary, even more',
            'comunque = anyway, all the same',
          ],
        },
      },
      { phrase: { text: 'Io prendo il caffè, lui invece prende il tè.', say: 'EE-oh PREHN-doh eel kahf-FEH LOO-ee een-VEH-cheh PREHN-deh eel TEH', means: 'I take coffee, he takes tea.' } },
      { say: 'Ma and però both mean but: il treno è lento, ma comodo. Comunque can close an argument gracefully, as in “comunque, grazie.”' },
      { say: 'Anzi is the clever one. It corrects what came before and pushes it further. It is not expensive, on the contrary, it is cheap.' },
      { phrase: { text: 'Non è caro, anzi è molto economico.', say: 'nohn EH KAH-roh AHN-tsee EH MOHL-toh eh-koh-NOH-mee-koh', means: 'It is not expensive, on the contrary it is very cheap.' } },
      {
        check: {
          ask: 'Choose the word: “Io mangio la pizza, lui ___ mangia la pasta.”',
          replies: ['siccome', 'invece', 'anzi', 'inoltre'],
          right: 1,
          why: 'Two people, two different choices, side by side: invece, “whereas.” Anzi would correct a statement, and siccome gives a reason.',
        },
      },
      {
        say: 'To add a second reason, use inoltre, besides. To soften, use forse or più o meno. In effetti means indeed, the moment you see they are right.',
        board: {
          title: 'Adding and softening',
          lines: [
            'inoltre = besides, in addition',
            'in effetti = actually, indeed',
            'forse · probabilmente = maybe · probably',
            'più o meno = more or less',
          ],
        },
      },
      { phrase: { text: 'In effetti hai ragione, ma comunque preferisco il treno.', say: 'een ehf-FEHT-tee AH-ee rah-JOH-neh mah koh-MOON-kweh preh-feh-REE-skoh eel TREH-noh', means: 'Actually you are right, but I still prefer the train.' } },
      { say: 'Beware of a false friend. Attualmente does not mean actually. It means at the moment. For actually, use in effetti or in realtà.' },
      {
        check: {
          ask: 'A friend says “Attualmente vivo a Roma.” What does she mean?',
          replies: ['Actually, I live in Rome', 'At the moment, I live in Rome', 'I used to live in Rome', 'I will live in Rome'],
          right: 1,
          why: 'Attualmente means currently. English “actually” is in effetti or in realtà. This false friend trips up most learners once.',
        },
      },
      { say: 'In realtà also means actually, but it corrects: I thought it was cheap, in realtà it is expensive. In effetti agrees, and in realtà disagrees.' },
      { speak: { text: 'Secondo me è una buona idea, perché costa poco.', say: 'seh-KOHN-doh MEH EH OO-nah BWOH-nah ee-DEH-ah pehr-KEH KOH-stah POH-koh', means: 'In my opinion it is a good idea, because it costs little.' } },
      { speak: { text: 'Forse hai ragione, però vorrei aggiungere una cosa.', say: 'FOHR-seh AH-ee rah-JOH-neh peh-ROH vohr-REH-ee ahd-JOON-jeh-reh OO-nah KOH-zah', means: 'Maybe you are right, but I would like to add something.' } },
      { speak: { text: 'Più o meno sono d’accordo.', say: 'pyoo oh MEH-noh SOH-noh dahk-KOHR-doh', means: 'I more or less agree.' } },
      { say: 'Say these aloud, and let your voice rise on the contrast. Italian opinions have a melody, and the stress falls on the word that turns the argument.' },
      { say: 'Now try it. Signor Tullio’s paper runs a readers’ debate every day. Go to the newsstand and read both letters before you write your own.' },
      {
        lab: {
          title: 'The readers’ debate at the newsstand',
          at: 1,
          intro: 'Come to the newsstand. Signor Tullio has today’s debate: is it better to travel by train or by plane? Two readers have written in.',
          steps: [
            { do: 'Read the first letter', see: 'Letter one: “L’aereo è veloce, però costa tanto. Inoltre bisogna arrivare presto all’aeroporto.” Tullio taps the page: “Una buona lettera: ha un contrasto e un’aggiunta.”' },
            {
              do: 'Find the contrast',
              ask: 'In letter one, which word adds a contrast, “fast, but expensive”?',
              replies: ['però', 'inoltre', 'tanto'],
              right: 0,
              why: 'Però means but, and it sets the price against the speed. Inoltre adds a second reason, and tanto just means a lot.',
            },
            { do: 'Read the second letter', see: 'Letter two: “Il treno non è lento, anzi è comodo. Siccome parte dal centro, risparmio tempo.” Tullio smiles: “Questo lettore usa anzi molto bene.”' },
            {
              do: 'Test the anzi',
              ask: 'Why does the second reader say anzi?',
              replies: ['To give a reason', 'To correct “slow” and go further: it is comfortable', 'To say “anyway”'],
              right: 1,
              why: 'Anzi corrects the idea before it (“not slow”) and pushes further (“even comfortable”). Reasons are for siccome and perché.',
            },
            { do: 'Write your own letter', see: 'Tullio hands you a pencil: “Opinione, ragione, contrasto. Con tre frasi hai già una lettera da giornale.” Try it in your notebook: one opinion, one reason, one contrast.' },
          ],
          record: 'In your own words: write three sentences on train or plane, with a reason (perché) and a contrast (però or anzi).',
          after: 'Three sentences, one reason, one contrast. That is the skeleton of every good argument, in Italian or anything else.',
        },
      },
      { translate: { ask: 'Write in Italian: Since it is late, I am going home.', accept: ['Siccome è tardi, vado a casa.', 'siccome e tardi torno a casa', 'Siccome è tardi, torno a casa.'], hint: 'Siccome + è tardi + vado…' } },
      { translate: { ask: 'Write in Italian: It is not boring, on the contrary it is very interesting.', accept: ['Non è noioso, anzi è molto interessante.', 'non è noioso anzi è interessantissimo'], hint: 'Non è noioso, … è molto interessante.' } },
      {
        listen: {
          text: 'Il film non è lungo, anzi è troppo corto.',
          ask: 'What does the speaker think of the film?',
          replies: ['It is too long', 'It is too short', 'It is long but good', 'It is boring'],
          right: 1,
          why: 'Non è lungo corrects the idea of “long,” and anzi pushes further: troppo corto, too short.',
        },
      },
      {
        note: {
          prompt: 'Write an opinion about a place you know in Italian. Give a reason with perché or siccome and a contrast with però, invece or anzi.',
          example: 'Secondo me la biblioteca è bellissima, perché è silenziosa. Però è piccola. Il bar invece è grande.',
        },
      },
      { pause: 'Domande? Any questions about reasons, anzi or the false friend attualmente? Ask me, hold V to talk or type it.' },
      {
        say: 'Before you speak or write an opinion, run a quick check. Is there a reason? Is there a contrast? Does it sound polite? Three questions, ten seconds.',
        board: {
          title: 'Check your opinion',
          lines: [
            '1 · Is there a reason? (perché, siccome)',
            '2 · Is there a contrast or an addition?',
            '3 · Is the tone polite? (capisco, ma… / forse)',
            '4 · Is attualmente really “at the moment”?',
          ],
        },
      },
    ],
    recap: [
      'Give a reason with perché (after the opinion) or siccome (at the start). An opinion with a reason is hard to knock down.',
      'Invece sets two things side by side, però means but, anzi corrects and pushes further, comunque means anyway, inoltre adds a second reason.',
      'Attualmente is a false friend: it means at the moment. For actually, use in effetti or in realtà.',
      'Check an opinion for a reason, a contrast and a polite tone before you say it.',
    ],
    words: [
      { term: 'siccome', means: 'since, as (a reason)', say: 'seek-KOH-meh' },
      { term: 'invece', means: 'whereas, on the other hand', say: 'een-VEH-cheh' },
      { term: 'anzi', means: 'on the contrary, even more', say: 'AHN-tsee' },
      { term: 'comunque', means: 'anyway, all the same', say: 'koh-MOON-kweh' },
      { term: 'inoltre', means: 'besides, in addition', say: 'een-OHL-treh' },
      { term: 'in effetti', means: 'actually, indeed', say: 'een ehf-FEHT-tee' },
      { term: 'attualmente', means: 'at the moment (not “actually”)', say: 'aht-too-ahl-MEHN-teh' },
      { term: 'probabilmente', means: 'probably', say: 'proh-bah-beel-MEHN-teh' },
      { term: 'forse', means: 'maybe', say: 'FOHR-seh' },
      { term: 'più o meno', means: 'more or less', say: 'pyoo oh MEH-noh' },
    ],
    homework: {
      deed: 'Argue one opinion in Italian with a reason and a contrast, aloud',
      how: '1. Pick a topic you really have a view on: a food, a sport, a song, a way to travel. 2. Write five sentences in Italian: your opinion with secondo me, a reason with perché or siccome, a contrast with però or invece, an anzi, and a polite ending such as forse hai ragione. 3. Check them with the four questions on the board. 4. Record yourself saying them on your phone and keep the file.',
      link: 'https://www.wordreference.com/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'ital202-6',
    title: 'Plans in order: quando, appena and dopo che',
    minutes: 13,
    goals: [
      'Put plans in order with quando, appena and dopo che, using the futuro',
      'Use the futuro anteriore: appena avrò finito',
      'Make guesses about the present with the futuro, without mixing them up with plans',
    ],
    steps: [
      {
        say: 'Ciao! In lesson 2 you built the futuro. Today you use it for what real plans need: putting things in order. First this, then that.',
        board: {
          title: 'ITAL 202 · Lesson 6: Plans in order',
          lines: [
            'Quando and appena + futuro',
            'Dopo che avrò finito: the futuro anteriore',
            'Prima di + infinitive',
            'Plan or guess? Reading the futuro',
          ],
        },
      },
      { say: 'English says “when I arrive, I will call.” The first verb is present. Italian puts both in the futuro: quando arriverò, ti chiamerò.' },
      {
        say: 'Same with appena, as soon as. Two future actions, two futuros. Italians do it without thinking, and so will you after a few examples.',
        board: {
          title: 'Quando and appena',
          lines: [
            'Quando arriverò, ti chiamerò.',
            'Appena avrò tempo, ti scriverò.',
            'Quando saremo a Roma, mangeremo bene.',
            'English: present in the first half. Italian: futuro.',
          ],
        },
      },
      { phrase: { text: 'Quando arriverò a Roma, ti chiamerò.', say: 'KWAHN-doh ahr-ree-veh-ROH ah ROH-mah tee kyah-meh-ROH', means: 'When I arrive in Rome, I will call you.' } },
      { say: 'Now an action finished first: dopo che avrò finito, uscirò, after I have finished, I will go out. It is avere in the futuro plus the participle.' },
      {
        say: 'This is the futuro anteriore: the futuro of avere plus a participle you know from ITAL 201, such as finito, mangiato or scritto.',
        board: {
          title: 'The futuro anteriore',
          lines: [
            'avrò + participle: avrò finito',
            'Dopo che avrò mangiato, uscirò.',
            'Appena avrò finito, ti telefonerò.',
            'Essere verbs: sarò arrivato, saremo partiti',
          ],
        },
      },
      { phrase: { text: 'Dopo che avrò mangiato, uscirò.', say: 'DOH-poh keh ah-VROH mahn-JAH-toh oo-shee-ROH', means: 'After I have eaten, I will go out.' } },
      {
        check: {
          ask: 'Which means “As soon as I have finished, I will call you”?',
          replies: ['Appena finisco, ti chiamavo.', 'Appena avrò finito, ti chiamerò.', 'Appena ho finito, ti chiameranno.', 'Appena finirei, ti chiamo.'],
          right: 1,
          why: 'Two actions in the future, and one comes first: avrò finito, then ti chiamerò. The other replies mix past, present and condizionale.',
        },
      },
      { say: 'When the person is the same, you can shorten dopo che: dopo aver mangiato, uscirò. After having eaten, I will go out. It is quicker and very natural.' },
      { say: 'For before, use prima di with an infinitive when you are the same person: prima di partire, comprerò un biglietto.' },
      { say: 'Se, “if,” works the same way for real possibilities: se farà bel tempo, andremo al mare. In speech you will also hear the present, se fa bel tempo.' },
      { phrase: { text: 'Appena avrò finito, ti telefonerò.', say: 'ahp-PEH-nah ah-VROH fee-NEE-toh tee teh-leh-foh-neh-ROH', means: 'As soon as I have finished, I will phone you.' } },
      { phrase: { text: 'Prima di partire, comprerò il biglietto.', say: 'PREE-mah dee pahr-TEE-reh kohm-preh-ROH eel beel-YEHT-toh', means: 'Before leaving, I will buy the ticket.' } },
      { say: 'Watch the stems when you plan out loud: venire gives verrò, potere potrò, dovere dovrò. They are the stems you learned, and every plan uses them.' },
      {
        say: 'Now a trap. The futuro of essere can be a plan or a guess. “Domani sarò a casa” is a plan. “Sarà a casa” about now is a guess. Context decides.',
        board: {
          title: 'Plan or guess?',
          lines: [
            'Domani sarò a Milano. = plan (tomorrow)',
            'Dov’è Luca? Sarà a Milano. = guess (now)',
            'Avrà cinquant’anni. = he is about fifty',
            'No time word, and it is about now: probably a guess.',
          ],
        },
      },
      {
        check: {
          ask: 'You hear: “Chi bussa? — Sarà il postino.” What does it mean?',
          replies: ['It will be the postman tomorrow', 'It is probably the postman', 'It was the postman', 'It would be the postman'],
          right: 1,
          why: 'Someone is at the door right now, and there is no time word. The futuro of essere is a guess about the present: it is probably the postman.',
        },
      },
      { speak: { text: 'Quando avrò finito, ti scriverò.', say: 'KWAHN-doh ah-VROH fee-NEE-toh tee skree-veh-ROH', means: 'When I have finished, I will write to you.' } },
      { speak: { text: 'Appena potrò, verrò a trovarti.', say: 'ahp-PEH-nah poh-TROH vehr-ROH ah troh-VAHR-tee', means: 'As soon as I can, I will come to see you.' } },
      { speak: { text: 'Prima di cena farò la spesa.', say: 'PREE-mah dee CHEH-nah fah-ROH lah SPEH-zah', means: 'Before dinner I will do the shopping.' } },
      { say: 'Time to plan a day out loud. Fiammetta wants to know the order of your weekend, and she will notice if you get the order wrong.' },
      {
        lab: {
          title: 'Planning a weekend with Fiammetta',
          at: 2,
          intro: 'Come to the trattoria table. Fiammetta wants to hear your weekend in order: what you will do first, and what comes after.',
          steps: [
            { do: 'Hear her question', see: 'Fiammetta asks: “Allora, che farai sabato? E dopo?” She counts on her fingers: first one thing, then another.' },
            {
              do: 'Put the first plan in',
              ask: 'Complete: “Quando ___ a casa, farò la spesa.” (io, arrivare)',
              replies: ['arrivo', 'arriverò', 'arrivavo'],
              right: 1,
              why: 'After quando, a future action takes the futuro: quando arriverò. English’s present “arrive” is the trap.',
            },
            {
              do: 'Order the next two',
              ask: 'Complete: “Dopo che ___ la spesa, cucinerò.” (io, fare)',
              replies: ['farò', 'avrò fatto', 'facevo'],
              right: 1,
              why: 'The shopping is finished before the cooking starts, so it takes the futuro anteriore: avrò fatto.',
            },
            { do: 'Hear her reaction', see: 'Fiammetta nods: “Perfetto! E appena avrai cucinato, verrò io a mangiare.” She raises her glass. Even her joke follows the rule.' },
          ],
          record: 'In your own words: write three plans in order, using quando, appena and dopo che.',
          after: 'Three actions in order, three correct tenses. That is how real plans sound in Italian.',
        },
      },
      { translate: { ask: 'Write in Italian: When I arrive, I will call you.', accept: ['Quando arriverò, ti chiamerò.', 'quando arrivo ti chiamo'], hint: 'Quando + arriverò, then ti + chiamerò.' } },
      { translate: { ask: 'Write in Italian: As soon as I have finished, I will leave.', accept: ['Appena avrò finito, partirò.', 'appena avrò finito uscirò', 'Appena avrò finito, me ne andrò.'], hint: 'Appena + avrò finito, then partirò.' } },
      {
        listen: {
          text: 'Dopo che avremo mangiato, andremo al mare.',
          ask: 'What happens first?',
          replies: ['They go to the sea', 'They eat', 'They swim', 'They sleep'],
          right: 1,
          why: 'Dopo che avremo mangiato says the eating is done first. Only after that do they go to the sea.',
        },
      },
      {
        note: {
          prompt: 'Write your plans for this weekend in Italian, in order. Use quando or appena once, and dopo che once.',
          example: 'Appena mi sveglierò, farò colazione. Dopo che avrò studiato, uscirò con gli amici.',
        },
      },
      { pause: 'Domande? Is the futuro anteriore clear, or does the plan-or-guess trap still confuse you? Ask me.' },
      {
        say: 'To check your own plan, read it as a timeline. Does each verb sit where the action sits? If the earlier action is not in the anteriore, fix it.',
        board: {
          title: 'Check your timeline',
          lines: [
            '1 · Two future actions? Both in the futuro.',
            '2 · One finished first? avrò + participle.',
            '3 · Same person after prima di? Infinitive.',
            '4 · Stems: verrò, potrò, dovrò, farò, andrò',
          ],
        },
      },
    ],
    recap: [
      'After quando and appena, a future action takes the futuro, where English uses the present: quando arriverò, ti chiamerò.',
      'An action finished before another takes the futuro anteriore: avrò finito, avrò mangiato, sarò arrivato.',
      'Use prima di with an infinitive when you are the same person: prima di partire.',
      'The futuro of essere can be a plan (domani sarò a casa) or a guess about now (sarà a casa). Context tells you which.',
    ],
    words: [
      { term: 'appena', means: 'as soon as', say: 'ahp-PEH-nah' },
      { term: 'quando', means: 'when', say: 'KWAHN-doh' },
      { term: 'dopo che', means: 'after (a clause)', say: 'DOH-poh keh' },
      { term: 'prima di', means: 'before (+ infinitive)', say: 'PREE-mah dee' },
      { term: 'finalmente', means: 'at last', say: 'fee-nahl-MEHN-teh' },
      { term: 'poi', means: 'then, afterwards', say: 'POH-ee' },
      { term: 'la settimana prossima', means: 'next week', say: 'lah seht-tee-MAH-nah PROHS-see-mah' },
      { term: 'dopodomani', means: 'the day after tomorrow', say: 'doh-poh-doh-MAH-nee' },
      { term: 'stasera', means: 'this evening', say: 'stah-SEH-rah' },
    ],
    homework: {
      deed: 'Write and say a weekend plan in order, in Italian',
      how: '1. Open your calendar or a sheet of paper and list what you will really do this weekend, in order. 2. Write six sentences in Italian that put it in order: use quando once, appena once, dopo che avrò + participle once and prima di once. 3. Check the stems (verrò, potrò, farò, andrò) and the timeline with the board. 4. Say the plan aloud, and keep the written page.',
      link: 'https://www.wordreference.com/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'ital202-7',
    title: 'Polite and precise: the condizionale at work',
    minutes: 13,
    goals: [
      'Choose between vorrei, mi piacerebbe and avrei bisogno di for a request or a wish',
      'Give advice and softer opinions with dovrei, potrei and sarebbe meglio',
      'Decline an invitation politely and offer another time',
    ],
    steps: [
      {
        say: 'Buongiorno! In lesson 3 you met the condizionale. Today you choose among its forms and use it where it counts: asking, advising and saying no kindly.',
        board: {
          title: 'ITAL 202 · Lesson 7: Polite and precise',
          lines: [
            'Vorrei, mi piacerebbe, avrei bisogno di',
            'Lei or tu: potrebbe, potresti',
            'Advice: dovresti, sarebbe meglio',
            'Saying no kindly',
          ],
        },
      },
      { say: 'Three ways to ask for something, three shades. Vorrei is the all-purpose one: “I would like.” Voglio, “I want,” sounds blunt to a stranger.' },
      {
        say: 'Mi piacerebbe means I would love to, and it takes an infinitive: mi piacerebbe visitare Roma. Avrei bisogno di means I would need, and takes a noun.',
        board: {
          title: 'Three ways to ask',
          lines: [
            'Vorrei un caffè. (I would like a coffee)',
            'Mi piacerebbe visitare Roma. (I would love to)',
            'Avrei bisogno di un consiglio. (I would need advice)',
            'Voglio… = blunt with strangers',
          ],
        },
      },
      { phrase: { text: 'Avrei bisogno di un consiglio.', say: 'ah-VREH-ee bee-ZOH-nyoh dee oon kohn-SEE-lyoh', means: 'I would need some advice.' } },
      { phrase: { text: 'Mi piacerebbe visitare Roma con te.', say: 'mee pyah-cheh-REHB-beh vee-zee-TAH-reh ROH-mah kohn TEH', means: 'I would love to visit Rome with you.' } },
      { say: 'A rule of thumb: the more you ask of a stranger, the longer your sentence. “Mi potrebbe dire dov’è la stazione?” is warmer than “Dov’è?”' },
      {
        say: 'Now Lei and tu. Potresti is for a friend, potrebbe is for a stranger or a professor. Add per favore or per cortesia and the request is perfect.',
        board: {
          title: 'Tu or Lei',
          lines: [
            'Potresti aiutarmi? (tu)',
            'Potrebbe aiutarmi? (Lei)',
            'Mi potrebbe dire dov’è la stazione?',
            'Per favore · Per cortesia · Grazie mille',
          ],
        },
      },
      {
        check: {
          ask: 'You ask a hotel receptionist you do not know to repeat something. Which is right?',
          replies: ['Potresti ripetere?', 'Ripeti!', 'Potrebbe ripetere, per favore?', 'Voglio sentire ancora.'],
          right: 2,
          why: 'A stranger is Lei, so use potrebbe, and per favore makes it softer. Potresti is for a friend, and the other two are blunt.',
        },
      },
      { say: 'The condizionale also softens an opinion. Direi che è troppo caro: I would say it is too expensive. It disagrees, yet leaves the other person room.' },
      { say: 'Advice comes in the same family. Dovresti is you should, sarebbe meglio is it would be better. They sound kind, where devi sounds like an order.' },
      { phrase: { text: 'Dovresti dormire di più.', say: 'doh-VREHS-tee dohr-MEE-reh dee PYOO', means: 'You should sleep more.' } },
      { phrase: { text: 'Sarebbe meglio partire presto.', say: 'sah-REHB-beh MEH-lyoh pahr-TEE-reh PREHS-toh', means: 'It would be better to leave early.' } },
      {
        say: 'Now the hard moment: saying no. Do it in three steps. Thank them, say why you cannot, and offer another time. The condizionale does the thanking.',
        board: {
          title: 'Saying no kindly',
          lines: [
            'Mi piacerebbe, ma… = I would love to, but…',
            'Purtroppo non posso. = Unfortunately I can’t.',
            'Un’altra volta? = Another time?',
            'Volentieri! = Gladly! (when it is yes)',
          ],
        },
      },
      { speak: { text: 'Mi piacerebbe, ma purtroppo non posso.', say: 'mee pyah-cheh-REHB-beh mah poor-TROHP-poh nohn POHS-soh', means: 'I would love to, but unfortunately I can’t.' } },
      { say: 'Ti andrebbe di plus an infinitive is the friendly invitation. Use it with friends, and use Le andrebbe di with someone you address as Lei.' },
      { speak: { text: 'Ti andrebbe di venire a cena?', say: 'tee ahn-DREHB-beh dee veh-NEE-reh ah CHEH-nah', means: 'Would you like to come to dinner?' } },
      { speak: { text: 'Potrebbe ripetere, per favore?', say: 'poh-TREHB-beh ree-PEH-teh-reh pehr fah-VOH-reh', means: 'Could you repeat that, please?' } },
      {
        check: {
          ask: 'A friend invites you to a concert, but you have an exam. Which is the kindest no?',
          replies: ['Non voglio.', 'No, non posso.', 'Mi piacerebbe, ma ho un esame. Un’altra volta?', 'Ti andrebbe un esame?'],
          right: 2,
          why: 'Mi piacerebbe shows you want to, ma gives the reason, and un’altra volta keeps the door open. The others are blunt or make no sense.',
        },
      },
      { say: 'A cultural tip. In Italy, refusing food or an invitation flatly can feel cold. A thank you and a reason turn the same refusal into a kindness.' },
      { say: 'Fiammetta is going to test you. She will invite you to something, and you must choose between a polite yes and a kind no.' },
      {
        lab: {
          title: 'Fiammetta’s invitations',
          at: 2,
          intro: 'Come to the trattoria table. Fiammetta has three invitations, and each one needs a different answer. Choose the best one.',
          steps: [
            { do: 'Listen to the first one', see: 'Fiammetta says: “Ti andrebbe di assaggiare il mio dolce? L’ho fatto io.” She slides the plate toward you, proud and a little worried.' },
            {
              do: 'Accept warmly',
              ask: 'You want to try it. Which reply is warmest?',
              replies: ['Volentieri, grazie!', 'Voglio il dolce.', 'Forse.'],
              right: 0,
              why: 'Volentieri means gladly, and grazie finishes it. Voglio is blunt, and forse sounds like you do not want to.',
            },
            { do: 'Listen to the second one', see: 'Fiammetta says: “Ti andrebbe di venire con me a teatro domani sera?” You have to study for tomorrow’s test.' },
            {
              do: 'Decline kindly',
              ask: 'You cannot go. Which reply is best?',
              replies: ['No.', 'Mi piacerebbe, ma devo studiare. Un’altra volta?', 'Non mi interessa il teatro.'],
              right: 1,
              why: 'Show you want to, give the reason, offer another time. The others close the door.',
            },
            {
              do: 'Give her advice',
              ask: 'She says she is tired and sleeps little. Which is a kind piece of advice?',
              replies: ['Devi dormire.', 'Dovresti dormire di più.', 'Dormo io.'],
              right: 1,
              why: 'Dovresti is the gentle “you should,” and it sounds like care. Devi sounds like an order.',
            },
          ],
          record: 'In your own words: write one invitation, one kind no with an offer for another time, and one piece of advice.',
          after: 'A kind no is a skill. In Italy, the way you refuse matters almost as much as the refusal.',
        },
      },
      { translate: { ask: 'Write in Italian: I would love to come, but I can’t.', accept: ['Mi piacerebbe venire, ma non posso.', 'mi piacerebbe venire però non posso', 'Verrei volentieri, ma non posso.'], hint: 'Mi piacerebbe + venire, ma…' } },
      { translate: { ask: 'Write in Italian: Could you help me, please? (to a stranger)', accept: ['Potrebbe aiutarmi, per favore?', 'mi potrebbe aiutare per favore', 'Potrebbe aiutarmi per cortesia?'], hint: 'Potrebbe + aiutarmi, per favore.' } },
      {
        listen: {
          text: 'Mi piacerebbe, ma purtroppo domani lavoro.',
          ask: 'What does the speaker mean?',
          replies: ['She accepts happily', 'She would like to, but she works tomorrow', 'She does not like the idea', 'She works today'],
          right: 1,
          why: 'Mi piacerebbe says she would like it, and ma purtroppo gives the problem: she works tomorrow. It is a kind no.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does Italian use the condizionale for asking and for saying no?',
          look: ['polite', 'softer', 'wish', 'blunt', 'voglio', 'vorrei'],
          model: 'The condizionale makes a request or a refusal softer. Vorrei is a wish, where voglio is a demand. Mi piacerebbe shows you would like it even when you say no.',
        },
      },
      { pause: 'Domande? Tu or Lei, vorrei or mi piacerebbe, a kind no… Which part is still unclear? Ask me.' },
      {
        say: 'To check yourself, ask: who am I talking to? What do I want? Is it softer than an order? Then add a thank you. That alone raises most Italian a level.',
        board: {
          title: 'Check your politeness',
          lines: [
            '1 · Tu or Lei? Match the verb: potresti / potrebbe',
            '2 · Wish or order? vorrei, not voglio',
            '3 · Saying no? thanks + reason + another time',
            '4 · Per favore or grazie at the end',
          ],
        },
      },
    ],
    recap: [
      'Vorrei is the all-purpose polite wish, mi piacerebbe + infinitive is “I would love to,” and avrei bisogno di + noun is “I would need.”',
      'Use potresti with a friend and potrebbe with a stranger, a teacher or a client, and add per favore.',
      'Dovresti and sarebbe meglio give advice kindly, where devi sounds like an order.',
      'A kind no has three parts: mi piacerebbe, ma… (the reason), then un’altra volta?',
    ],
    words: [
      { term: 'avrei bisogno di', means: 'I would need', say: 'ah-VREH-ee bee-ZOH-nyoh dee' },
      { term: 'mi piacerebbe', means: 'I would love to', say: 'mee pyah-cheh-REHB-beh' },
      { term: 'ti andrebbe di', means: 'would you like to', say: 'tee ahn-DREHB-beh dee' },
      { term: 'dovresti', means: 'you should', say: 'doh-VREHS-tee' },
      { term: 'sarebbe meglio', means: 'it would be better', say: 'sah-REHB-beh MEH-lyoh' },
      { term: 'volentieri', means: 'gladly', say: 'voh-lehn-TYEH-ree' },
      { term: 'purtroppo', means: 'unfortunately', say: 'poor-TROHP-poh' },
      { term: 'un’altra volta', means: 'another time', say: 'oo-NAHL-trah VOHL-tah' },
      { term: 'per cortesia', means: 'please (a little more formal)', say: 'pehr kohr-teh-ZEE-ah' },
      { term: 'grazie mille', means: 'thanks a lot', say: 'GRAH-tsyeh MEEL-leh' },
    ],
    homework: {
      deed: 'Write three invitations with replies in Italian: a yes, a kind no, advice',
      how: '1. Write three short exchanges in Italian between you and a friend. 2. In the first, the friend invites you and you say yes with volentieri. 3. In the second, you decline with mi piacerebbe, ma… and un’altra volta. 4. In the third, give advice with dovresti or sarebbe meglio. 5. Say each exchange aloud, once as tu and once switched to Lei, and keep the page.',
      link: 'https://www.wordreference.com/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'ital202-8',
    title: 'Congiuntivo drills: spot it, form it, fix it',
    minutes: 14,
    goals: [
      'Spot when a sentence needs the congiuntivo and when it does not',
      'Form the present congiuntivo of regular and common irregular verbs',
      'Find and fix the usual mistakes in your own sentences',
    ],
    steps: [
      {
        say: 'Buongiorno! In lesson 4 you met the congiuntivo. Today is practice: we spot it, form it and fix mistakes, because that is how it becomes automatic.',
        board: {
          title: 'ITAL 202 · Lesson 8: Congiuntivo drills',
          lines: [
            'Spot: thought or fact?',
            'Form: -are → -i, -ere / -ire → -a',
            'The irregulars you will really use',
            'Fix: the five usual mistakes',
          ],
        },
      },
      { say: 'Step one is spotting. Ask yourself: is this something I know, or something I think, hope, want or doubt? Only the second kind needs the congiuntivo.' },
      {
        say: 'More triggers join the list from lesson 4. They are impersonal phrases, and each one is a thought about something, not a fact.',
        board: {
          title: 'More triggers',
          lines: [
            'bisogna che · è meglio che',
            'è importante che · è necessario che',
            'sembra che · mi sembra che',
            'prima che = before (a clause)',
          ],
        },
      },
      { phrase: { text: 'Bisogna che tu parta presto.', say: 'bee-ZOH-nyah keh too PAHR-tah PREHS-toh', means: 'You need to leave early.' } },
      { phrase: { text: 'È meglio che tu dorma un po’.', say: 'EH MEH-lyoh keh too DOHR-mah oon POH', means: 'It is better that you sleep a bit.' } },
      {
        say: 'Now the forms. A reminder: -are verbs take -i, and -ere and -ire verbs take -a. The -isc- verbs keep their -isc- in the singular: finisca, capisca.',
        board: {
          title: 'The forms',
          lines: [
            'parlare: parli · scrivere: scriva · dormire: dorma',
            'finire: finisca · capire: capisca (-isc- verbs)',
            'Noi: -iamo · voi: -iate · loro: -ino / -ano',
            'che io / tu / lui parli: say the pronoun',
          ],
        },
      },
      {
        check: {
          ask: 'Complete: “Penso che il treno ___ alle otto.” (partire)',
          replies: ['parte', 'parta', 'partiva', 'partirà'],
          right: 1,
          why: 'Penso che asks for the congiuntivo. Partire is an -ire verb, so lui takes -a: parta. Parte states it as a fact.',
        },
      },
      {
        say: 'Now the irregulars that matter. You already know essere and avere. Add dire, sapere, uscire, dare and bere, because they come up every day.',
        board: {
          title: 'Irregulars to know',
          lines: [
            'dire: dica · sapere: sappia · uscire: esca',
            'dare: dia · bere: beva · stare: stia',
            'andare: vada · fare: faccia · venire: venga',
            'potere: possa · volere: voglia · dovere: debba',
          ],
        },
      },
      { phrase: { text: 'Non penso che lei sappia la verità.', say: 'nohn PEHN-soh keh LEH-ee SAHP-pyah lah veh-ree-TAH', means: 'I don’t think she knows the truth.' } },
      { phrase: { text: 'Spero che tu possa venire.', say: 'SPEH-roh keh too POHS-sah veh-NEE-reh', means: 'I hope you can come.' } },
      { phrase: { text: 'Voglio che tu dica la verità.', say: 'VOHL-yoh keh too DEE-kah lah veh-ree-TAH', means: 'I want you to tell the truth.' } },
      { say: 'Io, tu, lui and lei share one form, so say the pronoun: che tu venga, che lui venga. Without it, the listener may not know who you mean.' },
      { say: 'Some phrases look like triggers and are not. So che, vedo che, è vero che and è chiaro che state facts, so they take the plain indicative.' },
      { say: 'Now the fixing. First mistake: using the usual verb after a trigger. “Penso che è tardi” should be “penso che sia tardi.” It is the most common slip.' },
      {
        say: 'Second mistake: che when the subject does not change. “Spero che vincere” is wrong. If it is you hoping and you winning, write spero di vincere.',
        board: {
          title: 'The usual mistakes',
          lines: [
            '✗ Penso che è tardi → ✓ Penso che sia tardi',
            '✗ Spero che vincere → ✓ Spero di vincere',
            '✗ Dubito che viene → ✓ Dubito che venga',
            '✗ Credo che finisce → ✓ Credo che finisca',
          ],
        },
      },
      {
        check: {
          ask: 'Which sentence has no mistake?',
          replies: ['Voglio che tu vieni.', 'Spero che io vincere.', 'Credo che lui capisca.', 'Penso che è bello.'],
          right: 2,
          why: 'Credo che asks for the congiuntivo, and capire gives capisca. The others use vieni or è after a trigger, or che with a bare infinitive.',
        },
      },
      { say: 'One more small trap. Prima che always takes the congiuntivo: telefona prima che sia tardi. But prima di with an infinitive needs no che at all.' },
      { speak: { text: 'Credo che lei capisca tutto.', say: 'KREH-doh keh LEH-ee kah-PEE-skah TOOT-toh', means: 'I think she understands everything.' } },
      { speak: { text: 'È importante che tu esca con gli amici.', say: 'EH eem-pohr-TAHN-teh keh too EH-skah kohn lyee ah-MEE-chee', means: 'It is important that you go out with friends.' } },
      { speak: { text: 'Dubito che lui beva il caffè.', say: 'DOO-bee-toh keh LOO-ee BEH-vah eel kahf-FEH', means: 'I doubt he drinks coffee.' } },
      { say: 'Time to check it hands-on. The demonstration table has a page of sentences with mistakes. You are the proofreader.' },
      {
        lab: {
          title: 'The proofreader’s table',
          at: 0,
          intro: 'Come to the demonstration table. Five sentences are waiting for a proofreader. Find the right fix for each.',
          steps: [
            { do: 'Read the first sentence', see: 'The first sentence says: “Penso che Marco è a casa.” The proofreader’s pencil hovers. Something about the verb after penso che is off.' },
            {
              do: 'Fix it',
              ask: 'Which fix is right for “Penso che Marco è a casa”?',
              replies: ['Penso che Marco sia a casa.', 'Penso che Marco sarà a casa.', 'Penso che Marco fosse a casa.'],
              right: 0,
              why: 'Penso che asks for the congiuntivo, and sia is that form of essere. Sarà is a futuro and fosse another tense altogether.',
            },
            {
              do: 'Fix the second sentence',
              ask: '“Spero che io vincere la gara.” What is the right fix?',
              replies: ['Spero che io vinco.', 'Spero di vincere la gara.', 'Spero che vincerò la gara.'],
              right: 1,
              why: 'The same person hopes and wins, so use di plus the infinitive: spero di vincere. Che is for two different subjects.',
            },
            {
              do: 'Fix the third sentence',
              ask: '“Voglio che tu dici la verità.” Which is right?',
              replies: ['Voglio che tu dica la verità.', 'Voglio che tu dire la verità.', 'Voglio che tu dirai la verità.'],
              right: 0,
              why: 'Voglio che asks for the congiuntivo, and dire is irregular: dica. Dici is the plain present.',
            },
            { do: 'Hand it back', see: 'You hand the page back. The demonstration table’s card reads: “Ottimo lavoro! Un buon correttore trova l’errore e spiega perché.” (Good job! A good proofreader finds the mistake and explains why.)' },
          ],
          record: 'In your own words: write one sentence with a mistake and then the fixed version with a one-line reason.',
          after: 'Finding the error is the real skill. When you can fix a sentence and say why, you own the rule.',
        },
      },
      { translate: { ask: 'Write in Italian: I hope you are well. (to a friend)', accept: ['Spero che tu stia bene.', 'spero che stia bene', 'Spero che tu stia bene!'], hint: 'Spero che tu + stia + bene.' } },
      { translate: { ask: 'Write in Italian: It is important that you come early.', accept: ['È importante che tu venga presto.', 'e importante che tu venga presto', 'È importante che tu arrivi presto.'], hint: 'È importante che tu + venga…' } },
      {
        listen: {
          text: 'Non credo che lei sappia la risposta.',
          ask: 'What does the speaker think?',
          replies: ['She knows the answer', 'She probably doesn’t know the answer', 'She will give the answer', 'She asked the question'],
          right: 1,
          why: 'Non credo che, plus sappia, shows doubt: the speaker does not think she knows the answer.',
        },
      },
      {
        note: {
          prompt: 'Write four sentences in Italian: one with penso che, one with spero che, one with voglio che and one with è importante che.',
          example: 'Penso che tu sia stanco. Spero che tu possa riposare. Voglio che tu dorma. È importante che tu mangi.',
        },
      },
      { pause: 'Domande? Which of the irregular forms still trips you? Ask me, hold V to talk or type it.' },
      {
        say: 'To check your own sentences, go through the five questions on the board. Do it out loud, one at a time. In a week, they will run on their own.',
        board: {
          title: 'Check your congiuntivo',
          lines: [
            '1 · Is there a trigger (penso che, spero che…)?',
            '2 · Do the two subjects differ? If not: di + infinitive',
            '3 · -are → -i · -ere / -ire → -a (-isc-)',
            '4 · Irregular? sia, abbia, vada, faccia, dica',
          ],
        },
      },
    ],
    recap: [
      'Spot it: after thoughts, hopes, wishes and doubts (penso che, spero che, voglio che, dubito che, è meglio che, bisogna che) use the congiuntivo.',
      'Form it: -are verbs take -i, -ere and -ire take -a, -isc- verbs keep -isc- (finisca). Know the irregulars: sia, abbia, vada, faccia, dica, sappia.',
      'Same subject usually means di + infinitive (spero di vincere), different subjects mean che + congiuntivo (spero che tu vinca).',
      'Check your own sentences against the usual slips: the plain present after a trigger, che with the same subject, and -isc- forgotten.',
    ],
    words: [
      { term: 'bisogna che', means: 'it is necessary that', say: 'bee-ZOH-nyah keh' },
      { term: 'è meglio che', means: 'it is better that', say: 'EH MEH-lyoh keh' },
      { term: 'è importante che', means: 'it is important that', say: 'EH eem-pohr-TAHN-teh keh' },
      { term: 'sembra che', means: 'it seems that', say: 'SEHM-brah keh' },
      { term: 'prima che', means: 'before (a clause)', say: 'PREE-mah keh' },
      { term: 'dica', means: 'he or she says (congiuntivo of dire)', say: 'DEE-kah' },
      { term: 'sappia', means: 'he or she knows (congiuntivo of sapere)', say: 'SAHP-pyah' },
      { term: 'esca', means: 'he or she goes out (congiuntivo of uscire)', say: 'EH-skah' },
      { term: 'finisca', means: 'he or she finishes (congiuntivo of finire)', say: 'fee-NEE-skah' },
      { term: 'la verità', means: 'the truth', say: 'lah veh-ree-TAH' },
    ],
    homework: {
      deed: 'Write ten congiuntivo sentences, then proofread them like a teacher',
      how: '1. Write ten sentences in Italian about people you know, each with a different trigger: penso che, credo che, spero che, voglio che, dubito che, è meglio che, bisogna che, è importante che, sembra che, non penso che. 2. Underline each trigger and circle each congiuntivo verb. 3. Check every verb: stem, ending, irregular? 4. Fix any mistake and write the rule in one line beside it. 5. Keep the page.',
      link: 'https://www.wordreference.com/',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'ital202-9',
    title: 'A work meeting: proposing, agreeing, deciding',
    minutes: 14,
    goals: [
      'Propose, agree and decline in a work call with propongo di, dovremmo and a polite no',
      'Write dates and times the Italian way, day first and on the 24-hour clock',
      'Send a short recap email that says what was decided, who does what and by when',
    ],
    steps: [
      {
        say: 'Buongiorno! From today the class goes to work. Case one: you handle orders, and Marta, from an Italian supplier, calls to say a delivery is late.',
        board: {
          title: 'ITAL 202 · Lesson 9: A work meeting',
          lines: [
            'The case: a call with an Italian supplier',
            'Proposing: propongo di, dovremmo',
            'Agreeing, declining, deciding',
            'The recap email: come concordato',
          ],
        },
      },
      { say: 'Calls today run on Teams, Zoom or Google Meet. Before you join, open your calendar and your spreadsheet of dates, so you can answer with facts.' },
      {
        say: 'Propongo di plus an infinitive is a clean way to suggest. Dovremmo, “we should,” includes everyone, so it sounds like teamwork, not an order.',
        board: {
          title: 'Proposing',
          lines: [
            'Propongo di spostare la consegna.',
            'Dovremmo controllare le date.',
            'Secondo me sarebbe meglio venerdì.',
            'Che ne pensa della proposta?',
          ],
        },
      },
      { phrase: { text: 'Propongo di spostare la consegna a venerdì.', say: 'proh-POH-nyoh dee spoh-STAH-reh lah kohn-SEH-nyah ah veh-nehr-DEE', means: 'I suggest moving the delivery to Friday.' } },
      { say: 'With a client or a supplier you do not know yet, start with Lei. In many Italian offices colleagues use tu, but wait for the other person to offer it.' },
      {
        say: 'Now answering. Be honest about what you can promise. “Ci devo pensare” is a fine answer. A promise you cannot keep is worse than a “not yet.”',
        board: {
          title: 'Yes, no, not yet',
          lines: [
            'Sono d’accordo con la proposta.',
            'Mi sembra una buona soluzione.',
            'Purtroppo non è possibile.',
            'Ci devo pensare. = I need to think about it.',
          ],
        },
      },
      { phrase: { text: 'Sono d’accordo con la proposta.', say: 'SOH-noh dahk-KOHR-doh kohn lah proh-POH-stah', means: 'I agree with the proposal.' } },
      { say: 'To raise a problem, use credo che and the congiuntivo you practiced: credo che ci sia un problema. It is careful, and it does not accuse anyone.' },
      { phrase: { text: 'Credo che ci sia un problema con le date.', say: 'KREH-doh keh chee SEE-ah oon proh-BLEH-mah kohn leh DAH-teh', means: 'I think there is a problem with the dates.' } },
      {
        check: {
          ask: 'You want a suggestion that includes the whole team. Which fits best?',
          replies: ['Devi spostare tutto.', 'Dovremmo spostare la consegna.', 'Io non voglio.', 'Sposto io, tu no.'],
          right: 1,
          why: 'Dovremmo means we should, so everyone is in it, and the condizionale keeps it polite. The others sound like orders or refusals.',
        },
      },
      {
        say: 'After the call, write the recap the same day. Four things: what you decided, who does what, by when, and a thank you. Start with “come concordato.”',
        board: {
          title: 'The recap email',
          lines: [
            'Gentile Marta, come concordato…',
            'la consegna è spostata a venerdì.',
            'Io controllo le date; Lei conferma.',
            'Grazie e cordiali saluti',
          ],
        },
      },
      { phrase: { text: 'Come concordato, la consegna è spostata a venerdì.', say: 'KOH-meh kohn-kohr-DAH-toh lah kohn-SEH-nyah EH spoh-STAH-tah ah veh-nehr-DEE', means: 'As agreed, the delivery is moved to Friday.' } },
      { say: 'Write dates the Italian way: day, then month. So 05/06 is the fifth of June. And in writing Italy uses the 24-hour clock: 15:00, not 3 PM.' },
      {
        check: {
          ask: 'A supplier writes “consegna il 05/06”. When is the delivery?',
          replies: ['May 6', 'June 5', 'The sixth of May at 5 PM', 'May 5'],
          right: 1,
          why: 'In Italian dates the day comes first, so 05/06 is the fifth of June. An American reader may think May 6, which is how deliveries go missing.',
        },
      },
      { speak: { text: 'Secondo me sarebbe meglio venerdì.', say: 'seh-KOHN-doh MEH sah-REHB-beh MEH-lyoh veh-nehr-DEE', means: 'In my opinion Friday would be better.' } },
      { speak: { text: 'Ci devo pensare. Le rispondo domani.', say: 'chee DEH-voh pehn-SAH-reh leh ree-SPOHN-doh doh-MAH-nee', means: 'I need to think. I will answer you tomorrow.' } },
      { speak: { text: 'Dovremmo controllare le date insieme.', say: 'doh-VREHM-moh kohn-trohl-LAH-reh leh DAH-teh een-SYEH-meh', means: 'We should check the dates together.' } },
      { say: 'A call has a rhythm: greet, state the point, listen, propose, sum up. Say ricapitolando before you hang up, so both sides hear the same decision.' },
      { say: 'One rule of the trade: put what was agreed in writing. If you missed something, say so: “Non ho capito, può ripetere?” is professional.' },
      { say: 'Let us run the call. At the demonstration table, Marta is on the screen and your spreadsheet shows your dates. You will answer, decide and recap.' },
      {
        lab: {
          title: 'The delivery call',
          at: 0,
          intro: 'Come to the demonstration table. Marta’s call is on the screen, and your spreadsheet of dates is beside it. Let us handle the call.',
          steps: [
            { do: 'Listen to Marta', see: 'Marta says: “Buongiorno. Purtroppo c’è un ritardo: la consegna di giovedì non è possibile. Propongo di consegnare venerdì.” On your sheet, Friday is free.' },
            {
              do: 'Answer her proposal',
              ask: 'Friday works for you. Which reply fits?',
              replies: ['Non è vero.', 'Sono d’accordo con la proposta.', 'Voglio giovedì!'],
              right: 1,
              why: 'Sono d’accordo con la proposta says yes in a professional way. Non è vero and voglio giovedì are blunt.',
            },
            {
              do: 'Add your condition',
              ask: 'You can only take it before noon. How do you say it politely?',
              replies: ['Arrivi quando vuole.', 'Mi dispiace, no.', 'Va bene, ma dovrebbe arrivare prima di mezzogiorno.'],
              right: 2,
              why: 'Va bene accepts, and ma dovrebbe adds the condition in the condizionale. It is clear and still polite.',
            },
            { do: 'Close the call', see: 'Marta: “Perfetto. Ricapitolando: venerdì, entro mezzogiorno.” You type the same words into the shared notes while she talks, so you both see the same thing.' },
            {
              do: 'Choose the recap line',
              ask: 'Which line belongs in your recap email?',
              replies: ['Come concordato, la consegna arriverà venerdì entro mezzogiorno.', 'Forse venerdì.', 'Grazie, ciao ciao.'],
              right: 0,
              why: 'Come concordato says it was agreed, and the line gives day and time. The others are vague.',
            },
          ],
          record: 'In your own words: what are the four parts of a recap email?',
          after: 'A call, a decision and a recap, all in Italian. That is a real piece of office work.',
        },
      },
      { translate: { ask: 'Write in Italian: I suggest moving the meeting to Monday.', accept: ['Propongo di spostare la riunione a lunedì.', 'propongo di spostare la riunione a lunedi'], hint: 'Propongo di + spostare…' } },
      { translate: { ask: 'Write in Italian: As agreed, I will send the document tomorrow.', accept: ['Come concordato, invierò il documento domani.', 'Come concordato, manderò il documento domani.'], hint: 'Come concordato + futuro…' } },
      {
        listen: {
          text: 'Purtroppo la consegna arriverà con due giorni di ritardo.',
          ask: 'What is the problem?',
          replies: ['The delivery will be two days late', 'The delivery came two days early', 'The order was cancelled', 'The price went up two euros'],
          right: 0,
          why: 'Con due giorni di ritardo means two days late, and arriverà is the futuro: the delivery will arrive late.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why write a recap after a meeting?',
          look: ['written', 'agreed', 'memory', 'misunderstanding', 'who'],
          model: 'A recap puts in writing what was decided, who does what and by when, so nobody has to rely on memory. It catches misunderstandings early.',
        },
      },
      { pause: 'Domande? Any questions about proposing, the dates or the recap? Ask me, hold V to talk or type it.' },
      {
        say: 'Before any call, use this checklist. Prepare facts, propose clearly, decline politely and write it down afterwards. It works in any language.',
        board: {
          title: 'Your meeting checklist',
          lines: [
            '1 · Facts ready: dates, numbers, names',
            '2 · Propose with propongo di / dovremmo',
            '3 · Lei with a new client, honest about limits',
            '4 · Recap the same day: what, who, when',
          ],
        },
      },
    ],
    recap: [
      'Propose with propongo di + infinitive or dovremmo; agree with sono d’accordo con la proposta, and say ci devo pensare when you are not sure.',
      'Start with Lei with a new client or supplier, and wait for them to offer tu.',
      'Italian dates are day then month (05/06 is June 5) and written times use the 24-hour clock.',
      'Send a recap the same day: come concordato, what was decided, who does what, by when.',
    ],
    words: [
      { term: 'la consegna', means: 'the delivery', say: 'lah kohn-SEH-nyah' },
      { term: 'spostare', means: 'to move, to postpone', say: 'spoh-STAH-reh' },
      { term: 'la proposta', means: 'the proposal', say: 'lah proh-POH-stah' },
      { term: 'come concordato', means: 'as agreed', say: 'KOH-meh kohn-kohr-DAH-toh' },
      { term: 'il ritardo', means: 'the delay', say: 'eel ree-TAHR-doh' },
      { term: 'il fornitore', means: 'the supplier', say: 'eel fohr-nee-TOH-reh' },
      { term: 'la riunione', means: 'the meeting', say: 'lah ree-oo-NYOH-neh' },
      { term: 'la scadenza', means: 'the deadline', say: 'lah skah-DEHN-tsah' },
      { term: 'ricapitolando', means: 'to sum up', say: 'ree-kah-pee-toh-LAHN-doh' },
      { term: 'cordiali saluti', means: 'kind regards', say: 'kohr-DYAH-lee sah-LOO-tee' },
    ],
    homework: {
      deed: 'Write a recap email in Italian for a real or imagined work call',
      how: '1. Think of a real recent meeting, or invent a call with a supplier about a late delivery. 2. In Italian, write six lines: Gentile…, come concordato, what was decided, who does what, by when (date written day/month, time on the 24-hour clock), and cordiali saluti. 3. Read it aloud once and fix anything you stumble on. 4. Save it as a draft in your email or a document. Do not send it to anyone you do not know.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'ital202-10',
    title: 'Booking and changing: phone, WhatsApp and calendar',
    minutes: 13,
    goals: [
      'Book a table or an appointment by phone, and understand the usual questions',
      'Change or cancel a booking politely and write a short confirmation message',
      'Say times and dates clearly: verso le otto, alle venti, sabato 14',
    ],
    steps: [
      {
        say: 'Ciao! Case two: you want a table for four on Saturday at a trattoria, then plans change. You will book, move it and confirm, by phone and by message.',
        board: {
          title: 'ITAL 202 · Lesson 10: Booking and changing',
          lines: [
            'The case: a table for four on Saturday',
            'On the phone: the usual questions',
            'Changing or cancelling politely',
            'The WhatsApp confirmation',
          ],
        },
      },
      { say: 'In Italy many small places still prefer a phone call or a WhatsApp message to a website. Knowing both makes you able to book almost anywhere.' },
      {
        say: 'On the phone, the host says “Pronto?” You say what you want. Then come three questions: for how many, for what time, and in what name.',
        board: {
          title: 'On the phone',
          lines: [
            'Pronto? · Buongiorno, vorrei prenotare un tavolo.',
            'Per quanti? · Per che ora? · A che nome?',
            'Siamo al completo. = We are full.',
            'Mi può ripetere? · Più piano, per favore.',
          ],
        },
      },
      { phrase: { text: 'Buonasera, vorrei prenotare un tavolo per quattro.', say: 'bwoh-nah-SEH-rah vohr-REH-ee preh-noh-TAH-reh oon TAH-voh-loh pehr KWAHT-troh', means: 'Good evening, I would like to book a table for four.' } },
      { say: 'Answer with the day, the time and a name you can spell. “Sabato alle venti, a nome Smith.” Italians spell with city names, like S come Savona.' },
      { phrase: { text: 'Per sabato alle venti, a nome Smith.', say: 'pehr SAH-bah-toh AHL-leh VEHN-tee ah NOH-meh smeeth', means: 'For Saturday at eight, under the name Smith.' } },
      { say: 'If you do not understand, ask: “Mi può ripetere, per favore?” is normal on the phone. A repeated question beats a wrong booking.' },
      {
        check: {
          ask: 'The host asks “A che nome?” What does she want?',
          replies: ['Which dish you want', 'The name for the booking', 'What time you will arrive', 'How many people are coming'],
          right: 1,
          why: 'A che nome? is “under what name?” It is asked for every booking. “Per quanti?” asks how many, and “per che ora?” asks the time.',
        },
      },
      {
        say: 'Plans change. To move a booking, say you are sorry, say what you need, and thank them. The condizionale and a little congiuntivo do the polite work.',
        board: {
          title: 'Changing a booking',
          lines: [
            'Potrei spostare la prenotazione a domenica?',
            'Spero che ci sia ancora posto.',
            'Dovremmo disdire, mi dispiace.',
            'Grazie per la comprensione.',
          ],
        },
      },
      { phrase: { text: 'Potrei spostare la prenotazione a domenica?', say: 'poh-TREH-ee spoh-STAH-reh lah preh-noh-tah-TSYOH-neh ah doh-MEH-nee-kah', means: 'Could I move the booking to Sunday?' } },
      { phrase: { text: 'Spero che ci sia ancora posto.', say: 'SPEH-roh keh chee SEE-ah ahn-KOH-rah POH-stoh', means: 'I hope there is still room.' } },
      { say: 'To cancel is disdire. Do it early and kindly: “Purtroppo dobbiamo disdire. Ci dispiace molto.” Small places remember who is polite.' },
      { say: 'Times: verso le otto is around eight, alle otto is eight sharp. For a table say alle venti or alle otto. Dates: sabato 14, not “14 Saturday.”' },
      {
        check: {
          ask: 'You will be a bit late. Which sentence tells the restaurant to expect you around eight?',
          replies: ['Arriveremo alle otto precise.', 'Arriveremo verso le otto.', 'Siamo arrivati alle otto.', 'Arriviamo ieri sera.'],
          right: 1,
          why: 'Verso means around, so verso le otto means roughly eight. Alle otto precise is sharp, and the others are the wrong time or the past.',
        },
      },
      {
        say: 'Then confirm by message, so there is a record. A WhatsApp to a restaurant is short and friendly: the day, the time, the number and your name.',
        board: {
          title: 'The confirmation message',
          lines: [
            'Buongiorno! Confermo il tavolo per 4,',
            'sabato 14 alle 20:00, a nome Smith.',
            'Arriveremo verso le otto. Grazie!',
            'A presto!',
          ],
        },
      },
      { speak: { text: 'Confermo il tavolo per sabato alle venti.', say: 'kohn-FEHR-moh eel TAH-voh-loh pehr SAH-bah-toh AHL-leh VEHN-tee', means: 'I confirm the table for Saturday at eight.' } },
      { speak: { text: 'Mi può ripetere, per favore?', say: 'mee PWOH ree-PEH-teh-reh pehr fah-VOH-reh', means: 'Could you repeat that, please?' } },
      { speak: { text: 'Purtroppo dobbiamo disdire. Ci dispiace.', say: 'poor-TROHP-poh dohb-BYAH-moh dee-ZDEE-reh chee dee-SPYAH-cheh', means: 'Unfortunately we have to cancel. We are sorry.' } },
      { say: 'Privacy tip. A booking needs only your name and a phone number. Never send a card number or a password in a chat message, in any language.' },
      { say: 'Time to try the whole thing. Fiammetta will play the voice at the trattoria, and you will book, change and confirm in one go.' },
      {
        lab: {
          title: 'Booking at the trattoria',
          at: 2,
          intro: 'Come to the trattoria table. Fiammetta picks up the telephone and plays the host: you will book a table, move it and confirm.',
          steps: [
            { do: 'Hear the host', see: 'Fiammetta, phone to her ear: “Pronto, Trattoria da Fiammetta! Dica pure.” (Go ahead.) She waits, pencil ready, for what you want.' },
            {
              do: 'Make the request',
              ask: 'Which is the right way to book a table for four?',
              replies: ['Voglio mangiare.', 'Vorrei prenotare un tavolo per quattro.', 'Ho un tavolo per quattro.'],
              right: 1,
              why: 'Vorrei prenotare is the polite, normal way to book. Voglio is blunt, and ho un tavolo says you have one.',
            },
            { do: 'Hear her question', see: 'Fiammetta: “Per che giorno e a che ora?” You answer: sabato, alle venti. “Va bene. A che nome?” She writes it in her book.' },
            {
              do: 'Change the plan',
              ask: 'You now need Sunday. Which sentence works?',
              replies: ['Spostate tutto a domenica!', 'Potrei spostare la prenotazione a domenica?', 'Sabato non voglio più.'],
              right: 1,
              why: 'Potrei plus a question is the polite request. The other replies give an order or make a complaint.',
            },
            {
              do: 'Confirm it',
              ask: 'Which message best confirms the new booking?',
              replies: ['Ok.', 'Confermo il tavolo per 4, domenica alle 20:00, a nome Smith. Grazie!', 'Forse domenica.'],
              right: 1,
              why: 'A good confirmation gives number, day, time and name. “Ok” and “forse” would leave the restaurant guessing.',
            },
          ],
          record: 'In your own words: write the message that confirms your booking.',
          after: 'You booked, changed and confirmed in Italian. That is what you will do any time you eat out in Italy.',
        },
      },
      { translate: { ask: 'Write in Italian: I would like to book a table for two on Friday.', accept: ['Vorrei prenotare un tavolo per due venerdì.', 'Vorrei prenotare un tavolo per due per venerdì.', 'Vorrei prenotare un tavolo per due per venerdi'], hint: 'Vorrei prenotare + un tavolo…' } },
      { translate: { ask: 'Write in Italian: We will arrive around eight.', accept: ['Arriveremo verso le otto.', 'Arriviamo verso le otto.'], hint: 'Arriveremo + verso…' } },
      {
        listen: {
          text: 'Mi dispiace, siamo al completo sabato sera.',
          ask: 'What does the host say?',
          replies: ['Saturday evening is full', 'The restaurant is closed on Sunday', 'There is a table for six', 'They have no phone'],
          right: 0,
          why: 'Siamo al completo means we are full, and sabato sera is Saturday evening. She apologises, because they cannot take you.',
        },
      },
      {
        note: {
          prompt: 'Write in Italian a WhatsApp message that confirms a table for three, for a day you choose, with time and name.',
          example: 'Buongiorno! Confermo il tavolo per 3, venerdì alle 20:30, a nome Rossi. Arriveremo verso le otto e mezza. Grazie!',
        },
      },
      { pause: 'Domande? Anything unclear about the phone questions or the message? Ask me, hold V to talk or type it.' },
      {
        say: 'Last, a checklist for any booking or change. Keep it on your phone, because you will use it in restaurants, clinics and shops.',
        board: {
          title: 'Your booking checklist',
          lines: [
            '1 · What, when, for how many, in what name',
            '2 · Polite: vorrei, potrei, per favore',
            '3 · Not heard? Mi può ripetere?',
            '4 · Confirm in writing, cancel early',
          ],
        },
      },
    ],
    recap: [
      'To book, say vorrei prenotare, then the day, the time, how many and a name. Expect “per quanti?”, “per che ora?” and “a che nome?”.',
      'To change or cancel, use potrei spostare, dovremmo disdire, and thank them for the comprensione. Do it early.',
      'Verso le otto means around eight, alle otto means exactly eight, and dates go day then month: sabato 14.',
      'Confirm in a short message with number, day, time and name. Never send a card number or password in a chat.',
    ],
    words: [
      { term: 'prenotare', means: 'to book, to reserve', say: 'preh-noh-TAH-reh' },
      { term: 'la prenotazione', means: 'the booking', say: 'lah preh-noh-tah-TSYOH-neh' },
      { term: 'a che nome?', means: 'under what name?', say: 'ah keh NOH-meh' },
      { term: 'al completo', means: 'full, no places left', say: 'ahl kohm-PLEH-toh' },
      { term: 'disdire', means: 'to cancel', say: 'dee-ZDEE-reh' },
      { term: 'confermare', means: 'to confirm', say: 'kohn-fehr-MAH-reh' },
      { term: 'verso le otto', means: 'around eight', say: 'VEHR-soh leh OHT-toh' },
      { term: 'alle venti', means: 'at 8 PM (20:00)', say: 'AHL-leh VEHN-tee' },
      { term: 'la comprensione', means: 'understanding', say: 'lah kohm-prehn-SYOH-neh' },
      { term: 'pronto', means: 'hello (on the phone)', say: 'PROHN-toh' },
    ],
    homework: {
      deed: 'Write and say a booking call and a confirmation message in Italian',
      how: '1. Choose a place you could really book: a restaurant, a haircut, a class. 2. Write the phone call as a dialogue in Italian, six to eight lines, with vorrei prenotare, a change with potrei spostare, and thanks. 3. Write the confirmation message in Italian with number, day, time and name. 4. Say the dialogue aloud, both parts, and keep the page.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'ital202-11',
    title: 'A job interview: your strengths, your plans, your level',
    minutes: 14,
    goals: [
      'Introduce yourself, your experience and your strengths in a short interview answer',
      'Say what you hope to do next with spero di, mi piacerebbe and the futuro',
      'Describe your Italian level honestly, without overclaiming',
    ],
    steps: [
      {
        say: 'Buongiorno! Case three: a small hotel needs a receptionist who can welcome Italian guests. You have an interview, il colloquio. Let us prepare.',
        board: {
          title: 'ITAL 202 · Lesson 11: A job interview',
          lines: [
            'The case: a hotel receptionist, il colloquio',
            'Your CV: il curriculum',
            'Strengths, experience and plans',
            'Your language level, honestly',
          ],
        },
      },
      { say: 'First, the paper. A curriculum, or CV, lists your experience, your studies and your languages. Europass is a free, widely used European CV format.' },
      {
        say: 'In the interview you speak Lei, and you answer in short, clear sentences. Start with who you are, then what you have done, then why you want the job.',
        board: {
          title: 'Introducing yourself',
          lines: [
            'Mi chiamo… e ho ventidue anni.',
            'Ho lavorato come cameriere per un anno.',
            'Mi piace lavorare in squadra.',
            'Penso di essere una persona precisa.',
          ],
        },
      },
      { phrase: { text: 'Ho lavorato come cameriere per un anno.', say: 'oh lah-voh-RAH-toh KOH-meh kah-meh-RYEH-reh pehr oon AHN-noh', means: 'I worked as a waiter for a year.' } },
      { say: 'Use the passato prossimo from ITAL 201 for what you did: ho lavorato, ho studiato. The present shows who you are: sono, mi piace, parlo.' },
      { phrase: { text: 'Mi piace lavorare in squadra.', say: 'mee PYAH-cheh lah-voh-RAH-reh een SKWAH-drah', means: 'I like working in a team.' } },
      {
        check: {
          ask: 'You say you worked in a shop last summer. Which verb form fits?',
          replies: ['Lavoro in un negozio.', 'Ho lavorato in un negozio.', 'Lavorerò in un negozio.', 'Lavorerei in un negozio.'],
          right: 1,
          why: 'A finished action in the past takes the passato prossimo: ho lavorato. Lavoro is present, lavorerò is future, lavorerei is conditional.',
        },
      },
      { say: 'Name a strength and prove it with one example. Not “sono bravo,” but “sono preciso: ogni giorno ho controllato gli ordini.” Facts beat adjectives.' },
      {
        say: 'Interviewers also ask about the future. Here lessons 2, 3 and 4 help: the futuro, the condizionale and a little congiuntivo in one answer.',
        board: {
          title: 'Plans and hopes',
          lines: [
            'In futuro vorrei lavorare con i clienti.',
            'Mi piacerebbe imparare molto qui.',
            'Spero di restare per molto tempo.',
            'Potrei iniziare a settembre.',
          ],
        },
      },
      { phrase: { text: 'In futuro mi piacerebbe lavorare con i clienti.', say: 'een foo-TOO-roh mee pyah-cheh-REHB-beh lah-voh-RAH-reh kohn ee klee-EHN-tee', means: 'In the future I would like to work with customers.' } },
      { phrase: { text: 'Potrei iniziare a settembre.', say: 'poh-TREH-ee ee-nee-TSYAH-reh ah seht-TEHM-breh', means: 'I could start in September.' } },
      { say: 'Be honest about your level. Europe describes language levels from A1 to C2. Say what you can really do: “posso parlare con gli ospiti.”' },
      { say: 'Do not claim fluent Italian if you cannot. They may test you, and “parlo italiano a livello intermedio” earns more respect than a boast.' },
      {
        check: {
          ask: 'Which answer about your Italian is honest and professional?',
          replies: ['Parlo perfettamente italiano.', 'Parlo italiano a livello intermedio e studio ogni giorno.', 'Non parlo italiano.', 'Forse parlo un po’.'],
          right: 1,
          why: 'It states a real level and shows effort. A boast can be found out, and a vague “forse” sounds unsure.',
        },
      },
      { speak: { text: 'Penso di essere una persona precisa.', say: 'PEHN-soh dee EHS-seh-reh OO-nah pehr-SOH-nah preh-CHEE-zah', means: 'I think I am a precise person.' } },
      { speak: { text: 'Parlo italiano a livello intermedio.', say: 'PAHR-loh ee-tah-LYAH-noh ah lee-VEHL-loh een-tehr-MEH-dyoh', means: 'I speak Italian at an intermediate level.' } },
      { speak: { text: 'Quali sono gli orari di lavoro?', say: 'KWAH-lee SOH-noh lyee oh-RAH-ree dee lah-VOH-roh', means: 'What are the working hours?' } },
      { say: 'A tip on manner: smile, speak slowly and accept a pause. If you lack a word, say “come si dice…?” and keep going. That is a skill too.' },
      { say: 'End with a question of your own. It shows interest. “Quali sono gli orari?” or “Come si svolge la giornata?” are good ones. Thank them at the end.' },
      { say: 'Let us read a real job ad. The newsstand has the notices, and Signor Tullio will help you find what the hotel asks for.' },
      {
        lab: {
          title: 'The job ad at the newsstand',
          at: 1,
          intro: 'Come to the newsstand. Signor Tullio has pinned a notice for the hotel. Read what it asks, and match your answers to it.',
          steps: [
            { do: 'Read the notice', see: 'The notice says: “Cerchiamo receptionist. Richiesta buona conoscenza dell’italiano e dell’inglese. Orario: dalle 8 alle 16. Inviare il curriculum.” Tullio says: “Ecco un annuncio chiaro.”' },
            {
              do: 'Check the hours',
              ask: 'What are the working hours in the notice?',
              replies: ['From 8 to 6', 'From 8 AM to 4 PM', 'From 4 AM to 8 PM'],
              right: 1,
              why: 'Dalle 8 alle 16 is the 24-hour clock: from eight in the morning to four in the afternoon.',
            },
            {
              do: 'Pick your strength',
              ask: 'The ad wants languages. Which answer shows your strength best?',
              replies: ['Sono bravo in tutto.', 'Parlo italiano a livello intermedio e inglese madrelingua.', 'Boh.'],
              right: 1,
              why: 'It names the two languages the ad asks for, with a real level. “Bravo in tutto” is empty, and “boh” is a shrug.',
            },
            { do: 'Prepare your question', see: 'Tullio nods: “Fai sempre una domanda alla fine.” You write: “Quali sono gli orari nel fine settimana?” A good question shows you read the notice.' },
          ],
          record: 'In your own words: write one sentence about your experience, one about a strength and one about your plans.',
          after: 'A notice, your strengths and a question: that is a prepared candidate.',
        },
      },
      { translate: { ask: 'Write in Italian: I worked in a bookshop for two years.', accept: ['Ho lavorato in una libreria per due anni.', 'Ho lavorato per due anni in una libreria.'], hint: 'Ho lavorato + in una libreria…' } },
      { translate: { ask: 'Write in Italian: I hope to learn a lot here.', accept: ['Spero di imparare molto qui.', 'Spero di imparare molto.'], hint: 'Spero di + imparare…' } },
      {
        listen: {
          text: 'Può iniziare a settembre?',
          ask: 'What is the interviewer asking?',
          replies: ['Whether you can start in September', 'Whether you like September', 'Where you were in September', 'How much you want in September'],
          right: 0,
          why: 'Può iniziare a settembre? asks whether you can start in September. The answer is potrei, or purtroppo no.',
        },
      },
      {
        note: {
          prompt: 'Write a sixty-second self-introduction in Italian for an interview: who you are, one experience, one strength and one plan.',
          example: 'Mi chiamo Anna. Ho lavorato in una libreria per due anni. Sono precisa. In futuro mi piacerebbe lavorare con i clienti.',
        },
      },
      { pause: 'Domande? Anything about the CV, the answers or the question to ask at the end? Ask me, hold V to talk or type it.' },
      {
        say: 'Here is a quick checklist for any interview. Practice it out loud the day before, and you will walk in calm.',
        board: {
          title: 'Your interview checklist',
          lines: [
            '1 · Lei, short and clear sentences',
            '2 · Past for what you did, present for who you are',
            '3 · One strength, one example, honest level',
            '4 · Your plans, and one question at the end',
          ],
        },
      },
    ],
    recap: [
      'Introduce yourself in short sentences: mi chiamo, ho lavorato come, mi piace lavorare in squadra, penso di essere. Use Lei with the interviewer.',
      'Use the passato prossimo for experience and the present for who you are. Prove a strength with one real example.',
      'Talk about plans with in futuro vorrei, mi piacerebbe, spero di and potrei iniziare a settembre.',
      'Describe your level honestly (a livello intermedio) and end with a question of your own.',
    ],
    words: [
      { term: 'il colloquio', means: 'the interview', say: 'eel kohl-LOH-kwyoh' },
      { term: 'il curriculum', means: 'the CV, résumé', say: 'eel koor-REEK-oo-loom' },
      { term: 'l’esperienza', means: 'the experience', say: 'leh-speh-RYEHN-tsah' },
      { term: 'il punto di forza', means: 'the strength', say: 'eel POON-toh dee FOHR-tsah' },
      { term: 'lavorare in squadra', means: 'to work in a team', say: 'lah-voh-RAH-reh een SKWAH-drah' },
      { term: 'il livello', means: 'the level', say: 'eel lee-VEHL-loh' },
      { term: 'disponibile', means: 'available', say: 'dee-spoh-NEE-bee-leh' },
      { term: 'l’orario', means: 'the schedule, hours', say: 'loh-RAH-ryoh' },
      { term: 'preciso', means: 'precise, careful', say: 'preh-CHEE-zoh' },
      { term: 'iniziare', means: 'to begin, to start', say: 'ee-nee-TSYAH-reh' },
    ],
    homework: {
      deed: 'Write and record a one-minute Italian self-introduction for an interview',
      how: '1. Find a real job ad in English or Italian, in any field, and note what it asks. 2. Write a self-introduction in Italian, about 80 words: who you are, one experience in the past, one strength with one example, one plan with mi piacerebbe or spero di. 3. State your Italian level honestly in one sentence. 4. Record yourself with your phone, listen once, and keep the file and the page.',
      link: 'https://europass.europa.eu/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'ital202-12',
    title: 'A complaint that gets results: tone, facts, the ask',
    minutes: 14,
    goals: [
      'Write a complaint email in Italian with facts, a clear request and a polite tone',
      'Use credo che, spero che and vorrei to say what is wrong and what you want',
      'Gather the documents that make a complaint easy to settle',
    ],
    steps: [
      {
        say: 'Buongiorno! Case four: a hotel charged your card twice for one night. You will write to customer service, clear and kind, to get your money back.',
        board: {
          title: 'ITAL 202 · Lesson 12: A complaint that works',
          lines: [
            'The case: a double charge, il reclamo',
            'The documents to gather',
            'The email: subject, facts, the ask',
            'Tone: firm, polite, true',
          ],
        },
      },
      { say: 'An angry email gets a slow answer. A clear one gets a fast answer. The staff member who reads yours has a pile of them, so make hers the easy one.' },
      {
        say: 'Before you write, gather proof. The booking confirmation number, the date, the amount, and a screenshot of the two charges. Put them in front of you.',
        board: {
          title: 'The documents',
          lines: [
            'il numero di prenotazione',
            'la ricevuta · lo screenshot degli addebiti',
            'le date e l’importo',
            'il nome sulla prenotazione',
          ],
        },
      },
      { say: 'The subject line, l’oggetto, says it all in one line: “Addebito doppio, prenotazione n. 12345.” The reader knows the problem before opening the email.' },
      { phrase: { text: 'Oggetto: addebito doppio, prenotazione numero 12345.', say: 'ohd-JEHT-toh ahd-DEH-bee-toh DOHP-pyoh preh-noh-tah-TSYOH-neh NOO-meh-roh', means: 'Subject: double charge, booking number 12345.' } },
      { say: 'To a company, say “Gentili signori” or “Gentile servizio clienti.” Then say why you are writing, in one sentence, with vi scrivo per.' },
      { phrase: { text: 'Vi scrivo per segnalare un problema con la mia prenotazione.', say: 'vee SKREE-voh pehr seh-nyah-LAH-reh oon proh-BLEH-mah kohn lah MEE-ah preh-noh-tah-TSYOH-neh', means: 'I am writing to report a problem with my booking.' } },
      {
        say: 'Then the facts, in order, without adjectives. What happened, on what date, how much. “L’importo è stato addebitato due volte.” Leave the anger out.',
        board: {
          title: 'The facts',
          lines: [
            'Ho prenotato una camera per il 10 maggio.',
            'L’importo è stato addebitato due volte.',
            'Credo che ci sia un errore.',
            'In allegato trovate la ricevuta.',
          ],
        },
      },
      { phrase: { text: 'Credo che ci sia un errore nell’importo.', say: 'KREH-doh keh chee SEE-ah oon ehr-ROH-reh nehl-leem-POHR-toh', means: 'I believe there is a mistake in the amount.' } },
      { say: 'Notice credo che ci sia. It does not say “you cheated me.” It says “I think there is a mistake,” which gives them a way to fix it without losing face.' },
      {
        check: {
          ask: 'Which sentence states a fact without accusing anyone?',
          replies: ['Siete dei truffatori!', 'L’importo è stato addebitato due volte.', 'Voi non lavorate bene.', 'Mi avete rubato i soldi.'],
          right: 1,
          why: 'It says what happened and nothing else, so the reader can act. The others accuse and insult, which gets you a slow reply.',
        },
      },
      {
        say: 'Now the ask. This is the part most complaints forget. Say exactly what you want, and by when: a refund of one charge, in a week if possible.',
        board: {
          title: 'The ask',
          lines: [
            'Vorrei il rimborso di un addebito.',
            'Spero che possiate risolvere il problema.',
            'Gradirei una risposta entro una settimana.',
            'In attesa di un vostro riscontro, cordiali saluti',
          ],
        },
      },
      { phrase: { text: 'Vorrei il rimborso di un addebito.', say: 'vohr-REH-ee eel reem-BOHR-soh dee oon ahd-DEH-bee-toh', means: 'I would like a refund of one charge.' } },
      { phrase: { text: 'Spero che possiate risolvere il problema.', say: 'SPEH-roh keh pohs-SYAH-teh ree-sohl-VEH-reh eel proh-BLEH-mah', means: 'I hope you can solve the problem.' } },
      { say: 'Possiate is the voi form of the congiuntivo of potere. Close with “in attesa di un vostro riscontro,” awaiting your reply, then “cordiali saluti.”' },
      {
        check: {
          ask: 'Which closing sentence states the ask clearly?',
          replies: ['Fate quello che volete.', 'Vorrei il rimborso di un addebito entro una settimana.', 'Non so cosa fare.', 'Ciao a tutti.'],
          right: 1,
          why: 'It says what you want and by when. The others leave the company without a clear task, or they are too casual for a formal email.',
        },
      },
      { speak: { text: 'Vi scrivo per segnalare un errore.', say: 'vee SKREE-voh pehr seh-nyah-LAH-reh oon ehr-ROH-reh', means: 'I am writing to report a mistake.' } },
      { speak: { text: 'In allegato trovate la ricevuta.', say: 'een ahl-leh-GAH-toh troh-VAH-teh lah ree-cheh-VOO-tah', means: 'Attached you will find the receipt.' } },
      { speak: { text: 'In attesa di un vostro riscontro, cordiali saluti.', say: 'een aht-TEH-zah dee oon VOH-stroh ree-SKOHN-troh kohr-DYAH-lee sah-LOO-tee', means: 'Awaiting your reply, kind regards.' } },
      { say: 'A word on honesty. State only what is true. If you are unsure of your consumer rights, check your country’s rules or ask a consumer advice office.' },
      { say: 'Let us build the email. At the demonstration table, the pieces are on cards. You will put them in the right order and tone.' },
      {
        lab: {
          title: 'Building the complaint email',
          at: 0,
          intro: 'Come to the demonstration table. The cards of a complaint email lie in a jumble. Let us choose and order them.',
          steps: [
            { do: 'Read the cards', see: 'The cards read: “Cordiali saluti.” · “Oggetto: addebito doppio.” · “Vi scrivo per segnalare un problema.” · “L’importo è stato addebitato due volte.” · “Vorrei un rimborso.”' },
            {
              do: 'Choose the first card',
              ask: 'Which card goes at the very top of the email?',
              replies: ['Cordiali saluti.', 'Vorrei un rimborso.', 'Oggetto: addebito doppio.'],
              right: 2,
              why: 'The subject line, l’oggetto, comes first and tells the reader the problem. The closing is last, and the ask comes after the facts.',
            },
            {
              do: 'Choose the middle',
              ask: 'Which card states the fact?',
              replies: ['L’importo è stato addebitato due volte.', 'Siete terribili.', 'Vorrei un rimborso.'],
              right: 0,
              why: 'It says what happened, with no insult. The ask is the next step, not a fact.',
            },
            {
              do: 'Check the tone',
              ask: 'Which version of the ask is best?',
              replies: ['Datemi i soldi subito!', 'Vorrei il rimborso di un addebito, grazie.', 'Fate qualcosa.'],
              right: 1,
              why: 'It uses vorrei and grazie and names the ask. The others are an order or too vague.',
            },
            { do: 'Hand it in', see: 'The card at the table’s edge reads: “Ottimo: oggetto, fatti, richiesta, saluti.” Four parts, in order. The customer service can answer this in two lines.' },
          ],
          record: 'In your own words: what are the four parts of a good complaint email?',
          after: 'Subject, facts, ask, closing: four parts, and almost any complaint in any language works.',
        },
      },
      { translate: { ask: 'Write in Italian: I would like a refund, please.', accept: ['Vorrei un rimborso, per favore.', 'Vorrei il rimborso, per favore.', 'Vorrei un rimborso per favore.'], hint: 'Vorrei + un rimborso…' } },
      { translate: { ask: 'Write in Italian: I believe there is a mistake.', accept: ['Credo che ci sia un errore.', 'Penso che ci sia un errore.', 'Credo che ci sia un errore.'], hint: 'Credo che ci + sia…' } },
      {
        listen: {
          text: 'Gentile cliente, il rimborso arriverà entro cinque giorni.',
          ask: 'What does the company say?',
          replies: ['The refund will arrive within five days', 'The refund is refused', 'They need five documents', 'The hotel is closed for five days'],
          right: 0,
          why: 'Il rimborso arriverà entro cinque giorni means the refund will arrive within five days. Entro means by, within.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why is “credo che ci sia un errore” better than “siete dei truffatori”?',
          look: ['polite', 'fact', 'accuse', 'fix', 'faster'],
          model: 'Credo che ci sia un errore states a possible mistake and lets them fix it. An accusation makes them defensive and slows the answer.',
        },
      },
      { pause: 'Domande? Anything on the structure, the tone or the closing phrases? Ask me, hold V to talk or type it.' },
      {
        say: 'Here is the last checklist. Use it before you press send, in Italian or in any language, and you will see better results.',
        board: {
          title: 'Your complaint checklist',
          lines: [
            '1 · Subject says the problem',
            '2 · Facts, dates, numbers, proof attached',
            '3 · One clear ask, and by when',
            '4 · Polite, true, no insults, closing',
          ],
        },
      },
    ],
    recap: [
      'A good complaint has four parts: a subject line (oggetto), the facts, one clear ask with a time, and a polite closing.',
      'Gather proof first: confirmation number, receipt, dates, amounts, a screenshot. Write in allegato and attach it.',
      'State facts without accusing: l’importo è stato addebitato due volte, credo che ci sia un errore. Ask with vorrei, and spero che possiate.',
      'Stay true and polite. Check your country’s consumer rules, and close with in attesa di un vostro riscontro, cordiali saluti.',
    ],
    words: [
      { term: 'il reclamo', means: 'the complaint', say: 'eel reh-KLAH-moh' },
      { term: 'il rimborso', means: 'the refund', say: 'eel reem-BOHR-soh' },
      { term: 'l’addebito', means: 'the charge (to your account)', say: 'lahd-DEH-bee-toh' },
      { term: 'la ricevuta', means: 'the receipt', say: 'lah ree-cheh-VOO-tah' },
      { term: 'in allegato', means: 'attached', say: 'een ahl-leh-GAH-toh' },
      { term: 'l’oggetto', means: 'the subject (of an email)', say: 'lohd-JEHT-toh' },
      { term: 'l’importo', means: 'the amount', say: 'leem-POHR-toh' },
      { term: 'il servizio clienti', means: 'customer service', say: 'eel sehr-VEE-tsyoh klee-EHN-tee' },
      { term: 'il riscontro', means: 'the reply, feedback', say: 'eel ree-SKOHN-troh' },
      { term: 'segnalare', means: 'to report, to point out', say: 'seh-nyah-LAH-reh' },
    ],
    homework: {
      deed: 'Write a complaint email in Italian for a real or imagined problem',
      how: '1. Pick a real small problem you have had with an order, a ticket or a booking, or invent one. 2. List the documents you would attach. 3. Write the email in Italian: oggetto, Gentili signori, vi scrivo per, two or three facts, credo che ci sia, vorrei, spero che possiate, in attesa di un vostro riscontro, cordiali saluti. 4. Check it against the four-part checklist, then save it as a draft. Do not send it unless the complaint is real.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'ital202-13',
    title: 'Project, step one: plan your three-minute talk',
    minutes: 13,
    goals: [
      'Choose a topic and split it into four parts: an opinion, a plan, a wish and a hope',
      'Write an outline in Italian with at least one sentence for each part',
      'Set goals you can measure and dates for the four sittings',
    ],
    steps: [
      {
        say: 'Buongiorno! For four lessons you build one thing that is yours: a three-minute talk in Italian, il mio punto di vista, to keep and to show.',
        board: {
          title: 'ITAL 202 · Lesson 13: Plan your project',
          lines: [
            'The project: a three-minute talk in Italian',
            'Four parts: opinion, plan, wish, hope',
            'A topic you care about',
            'Four sittings: plan, do, check, show',
          ],
        },
      },
      { say: 'Why a talk? Because it uses everything in this class at once: opinions, plans, polite wishes and the congiuntivo. And at the end, you own a recording.' },
      {
        say: 'Each part takes about forty-five seconds and four to six sentences. Together that is about three minutes at a slow, clear pace.',
        board: {
          title: 'The four parts',
          lines: [
            '1 · Opinion: secondo me… perché… però…',
            '2 · Plan: quando… appena… (futuro)',
            '3 · Wish: mi piacerebbe, vorrei, dovresti',
            '4 · Hope: spero che…, penso che… (congiuntivo)',
          ],
        },
      },
      { phrase: { text: 'Oggi parlo del mio sport preferito.', say: 'OHD-jee PAHR-loh dehl MEE-oh spohrt preh-feh-REE-toh', means: 'Today I am talking about my favorite sport.' } },
      { say: 'Choose a topic you could talk about for three minutes in English: your city, a sport, a job you want, a food, a trip. Interest makes words stick.' },
      { say: 'Pick a topic where you have a real opinion and a real plan. “Il mio lavoro dei sogni,” my dream job, works well because all four parts are built in.' },
      { phrase: { text: 'Secondo me la mia città è bellissima, perché è tranquilla.', say: 'seh-KOHN-doh MEH lah MEE-ah cheet-TAH EH behl-LEES-see-mah pehr-KEH EH trahn-KWEEL-lah', means: 'In my opinion my city is beautiful, because it is quiet.' } },
      { phrase: { text: 'Quando avrò finito gli studi, cercherò un lavoro.', say: 'KWAHN-doh ah-VROH fee-NEE-toh lyee STOO-dee chehr-keh-ROH oon lah-VOH-roh', means: 'When I have finished my studies, I will look for a job.' } },
      { phrase: { text: 'Mi piacerebbe vivere un anno in Italia.', say: 'mee pyah-cheh-REHB-beh VEE-veh-reh oon AHN-noh een ee-TAH-lyah', means: 'I would love to live a year in Italy.' } },
      { phrase: { text: 'Spero che i miei amici capiscano il mio progetto.', say: 'SPEH-roh keh ee MYEH-ee ah-MEE-chee kah-PEE-skah-noh eel MEE-oh proh-JEHT-toh', means: 'I hope my friends understand my project.' } },
      {
        check: {
          ask: 'In your talk, which part naturally uses the futuro?',
          replies: ['The opinion, with perché', 'The plan, with quando or appena', 'The wish, with mi piacerebbe', 'None of the four'],
          right: 1,
          why: 'A plan is about what you will do, so it takes the futuro: quando avrò finito, cercherò. The wish uses the condizionale, and the hope the congiuntivo.',
        },
      },
      { say: 'A tip: write the outline in Italian note form first, key words only. You will turn the notes into full sentences in the next sitting.' },
      {
        check: {
          ask: 'Which topic is the best choice for your talk?',
          replies: ['Something copied from the internet', 'A list of random words', 'A topic you know nothing about', 'A topic you care about, with an opinion and a plan'],
          right: 3,
          why: 'A topic you care about gives you a real opinion, a real plan and the motivation to practice. A copied text is not yours, and unknown topics need words you do not have.',
        },
      },
      { say: 'Keep it yours. Use words you already know, not the ones you looked up a minute ago. A simple sentence said well beats a fancy one said badly.' },
      {
        say: 'Plan the work like a project. Four sittings of about thirty minutes: plan today, write and record next, then check, then finish and show.',
        board: {
          title: 'Your four sittings',
          lines: [
            '13 · Plan: topic, outline, goals',
            '14 · Do it: script and first recording',
            '15 · Check: your review and a reader',
            '16 · Finish: final take, portfolio, next steps',
          ],
        },
      },
      { say: 'Put the four dates in your calendar now. A project without dates is only a wish, and you know how to say that in the condizionale.' },
      { say: 'Set goals you can measure: three minutes, four parts, a futuro with quando, a polite wish, two congiuntivo sentences. Then you know when you are done.' },
      { speak: { text: 'Oggi parlo della mia città.', say: 'OHD-jee PAHR-loh DEHL-lah MEE-ah cheet-TAH', means: 'Today I am talking about my city.' } },
      { speak: { text: 'Secondo me è un posto bellissimo.', say: 'seh-KOHN-doh MEH EH oon POH-stoh behl-LEES-see-moh', means: 'In my opinion it is a beautiful place.' } },
      { speak: { text: 'Spero che il mio progetto vi piaccia.', say: 'SPEH-roh keh eel MEE-oh proh-JEHT-toh vee PYAHT-chah', means: 'I hope you like my project.' } },
      { say: 'Fiammetta loves a plan. She will listen to your ideas at the trattoria table and help you pick a topic that has all four parts.' },
      {
        lab: {
          title: 'Choosing a topic with Fiammetta',
          at: 2,
          intro: 'Come to the trattoria table. Fiammetta wants to hear your ideas, and she will help you check that your topic has all four parts.',
          steps: [
            { do: 'Tell her your ideas', see: 'Fiammetta asks: “Allora, di che cosa vuoi parlare? Della tua città? Dello sport? Del lavoro dei sogni?” She counts the topics on her fingers and waits.' },
            {
              do: 'Test the wish',
              ask: 'You pick “il mio lavoro dei sogni.” Which sentence belongs in part 3, the wish?',
              replies: ['Secondo me il lavoro è importante.', 'Quando finirò gli studi, partirò.', 'Mi piacerebbe lavorare in Italia.'],
              right: 2,
              why: 'Mi piacerebbe is the condizionale of a wish, which is part 3. The first is an opinion and the second a plan.',
            },
            {
              do: 'Test the hope',
              ask: 'Which sentence belongs in part 4, the hope with the congiuntivo?',
              replies: ['Vorrei un lavoro.', 'Spero che i miei amici capiscano.', 'Quando avrò tempo, scriverò.'],
              right: 1,
              why: 'Spero che plus capiscano, the congiuntivo, is a hope about other people. Vorrei is a wish, and quando avrò is a plan.',
            },
            { do: 'Promise a date', see: 'Fiammetta: “Quando mi fai ascoltare il discorso?” You answer: “Sabato.” She taps the table twice, and you both laugh: now it is a promise.' },
          ],
          record: 'In your own words: write your topic and one sentence for each of the four parts.',
          after: 'A topic, four parts, a date. That is a real plan, and it took ten minutes.',
        },
      },
      { translate: { ask: 'Write in Italian: Today I am talking about my city.', accept: ['Oggi parlo della mia città.', 'Oggi parlo della mia citta'], hint: 'Oggi parlo + della mia…' } },
      { translate: { ask: 'Write in Italian: I hope my friends understand my project.', accept: ['Spero che i miei amici capiscano il mio progetto.', 'Spero che i miei amici capiscano il progetto.'], hint: 'Spero che i miei amici + capiscano…' } },
      {
        listen: {
          text: 'Prima parlo della mia città, poi dei miei progetti.',
          ask: 'What does the speaker do first?',
          replies: ['Talks about her projects', 'Talks about her city', 'Asks a question', 'Says goodbye'],
          right: 1,
          why: 'Prima means first, and della mia città is her city. Poi dei miei progetti, then her projects, comes second.',
        },
      },
      {
        note: {
          prompt: 'Write your topic in Italian, then one sentence per part: an opinion with perché, a plan with quando, a wish with mi piacerebbe, a hope with spero che.',
          example: 'Parlo della mia città. Secondo me è bella, perché è calma. Quando avrò tempo, la visiterò. Mi piacerebbe viverci. Spero che tutti la conoscano.',
        },
      },
      { pause: 'Domande? Any questions about the topic, the four parts or the plan? Ask me, hold V to talk or type it.' },
      {
        say: 'Check your plan before you leave. If you can tick all four lines, you are ready for the next sitting.',
        board: {
          title: 'Your plan checklist',
          lines: [
            '1 · A topic I really care about',
            '2 · An outline with all four parts',
            '3 · Goals: three minutes, a futuro, a wish, two congiuntivo',
            '4 · Four dates in my calendar',
          ],
        },
      },
    ],
    recap: [
      'The project is a three-minute talk in Italian with four parts: an opinion, a plan, a wish and a hope, each forty-five seconds or so.',
      'Choose a topic you care about, and use words you already know. A simple sentence said well beats a fancy one said badly.',
      'Set goals you can measure: three minutes, four parts, one futuro, one polite wish, two congiuntivo sentences.',
      'Put four dates in your calendar: plan, do it, check, show. A project without dates is only a wish.',
    ],
    words: [
      { term: 'il progetto', means: 'the project', say: 'eel proh-JEHT-toh' },
      { term: 'il punto di vista', means: 'the point of view', say: 'eel POON-toh dee VEE-stah' },
      { term: 'il discorso', means: 'the talk, the speech', say: 'eel dee-SKOHR-soh' },
      { term: 'la scaletta', means: 'the outline', say: 'lah skah-LEHT-tah' },
      { term: 'l’obiettivo', means: 'the goal', say: 'loh-byeht-TEE-voh' },
      { term: 'la scadenza', means: 'the deadline', say: 'lah skah-DEHN-tsah' },
      { term: 'prima', means: 'first, before', say: 'PREE-mah' },
      { term: 'infine', means: 'finally', say: 'een-FEE-neh' },
      { term: 'il lavoro dei sogni', means: 'the dream job', say: 'eel lah-VOH-roh deh-ee SOH-nyee' },
      { term: 'il sogno', means: 'the dream', say: 'eel SOH-nyoh' },
    ],
    homework: {
      deed: 'Plan your Italian talk: topic, four-part outline and four dates',
      how: '1. Choose a topic you could talk about for three minutes: your city, a sport, a dream job, a food, a trip. 2. In Italian, write an outline with at least two sentences per part: an opinion, a plan, a wish, a hope (eight sentences or more). 3. Write your goal checklist: three minutes, four parts, one futuro with quando, one wish, two congiuntivo sentences. 4. Put the four dates of the project in your calendar and save everything in a folder called “Il mio punto di vista”.',
      link: 'https://www.wordreference.com/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'ital202-14',
    title: 'Project, step two: write the script and record a first take',
    minutes: 14,
    goals: [
      'Turn your outline into a script written for the ear, not the eye',
      'Mark the stress and the double letters you need to say well',
      'Record a first take on your phone and save it with a version name',
    ],
    steps: [
      {
        say: 'Buongiorno! Today you turn your outline into a script and record a first take. First takes are not meant to be good. They are meant to exist.',
        board: {
          title: 'ITAL 202 · Lesson 14: Write it and record it',
          lines: [
            'Write for the ear: short, simple sentences',
            'Mark the stress and the double letters',
            'Record: a quiet room, your phone, one clear take',
            'Save it with a name and a version',
          ],
        },
      },
      { say: 'Write for the ear, not the eye. Short sentences, one idea each. If you stumble reading a sentence, you will stumble saying it, so cut it.' },
      {
        say: 'Use the connectors from lesson 5 and the order words from lesson 6. They are the glue that turns eight sentences into a talk.',
        board: {
          title: 'Writing for the ear',
          lines: [
            'Short: one idea, one sentence',
            'Connect: perché, però, inoltre, poi',
            'Order: prima… poi… quando… appena…',
            'Ban: words you cannot say yet',
          ],
        },
      },
      { phrase: { text: 'Prima parlo della mia città, poi dei miei progetti.', say: 'PREE-mah PAHR-loh DEHL-lah MEE-ah cheet-TAH POH-ee deh-ee MYEH-ee proh-JEHT-tee', means: 'First I talk about my city, then about my plans.' } },
      { say: 'Mark the trouble spots. Double consonants are held: pizza, sette, anno. Gli sounds like “lli” in million, and sc before e or i is “sh.”' },
      { phrase: { text: 'Parlo piano e respiro tra le frasi.', say: 'PAHR-loh PYAH-noh eh reh-SPEE-roh trah leh FRAH-zee', means: 'I speak slowly and breathe between sentences.' } },
      { phrase: { text: 'Spero che il mio progetto vi piaccia.', say: 'SPEH-roh keh eel MEE-oh proh-JEHT-toh vee PYAHT-chah', means: 'I hope you like my project.' } },
      { say: 'A quick test: read a sentence aloud once. Does it flow? If you must breathe in the middle of a phrase, make the sentence shorter.' },
      {
        say: 'Use the voice-memo app on your phone. Hold it about a hand’s length from your mouth, and speak slower than feels natural. Slow is clear.',
        board: {
          title: 'Recording tips',
          lines: [
            'A quiet room, the phone a hand from your mouth',
            'The voice-memo app, not video',
            'Slower than feels natural',
            'A mistake? Keep going and record it all',
          ],
        },
      },
      { phrase: { text: 'Ho registrato la prima versione.', say: 'oh reh-jee-STRAH-toh lah PREE-mah vehr-SYOH-neh', means: 'I recorded the first version.' } },
      { say: 'Do not worry about your accent. Clear and slow beats fast and native-sounding. Listeners forgive an accent, but not a rush.' },
      { say: 'If you slip, do not stop. Take a breath, say the sentence again, and keep going. You can listen and decide later what to keep.' },
      {
        check: {
          ask: 'Which version is better for the ear?',
          replies: ['Siccome ho studiato, e dato che era bello, ho deciso, anche se stanco, di partire.', 'Ho studiato molto. Il tempo era bello. Ho deciso di partire.', 'Studiato, bello, partire.', 'Ho deciso di partire perché perché perché.'],
          right: 1,
          why: 'Three short sentences, one idea each, are easy to say and easy to follow. The long one is hard to say in one breath, and the others are too thin or repeat themselves.',
        },
      },
      { say: 'How long is a three-minute talk? About a hundred words a minute is a comfortable pace for a learner, so you need roughly three hundred words.' },
      {
        check: {
          ask: 'About how many words fill three minutes at a slow, clear pace?',
          replies: ['About 60', 'About 300', 'About 1,000', 'About 30'],
          right: 1,
          why: 'A learner speaking slowly says about a hundred words a minute, so three minutes is around three hundred words. Sixty is under a minute, and a thousand is far too fast.',
        },
      },
      { say: 'Save the file with a name and a version: il-mio-punto-di-vista-v1. Version names keep the good take safe and show you how far you came.' },
      { speak: { text: 'Buongiorno, oggi parlo della mia città.', say: 'bwohn-JOHR-noh OHD-jee PAHR-loh DEHL-lah MEE-ah cheet-TAH', means: 'Good morning, today I am talking about my city.' } },
      { speak: { text: 'Quando avrò tempo, tornerò a visitarla.', say: 'KWAHN-doh ah-VROH TEHM-poh tohr-neh-ROH ah vee-zee-TAHR-lah', means: 'When I have time, I will go back to visit it.' } },
      { speak: { text: 'Mi piacerebbe tornare l’anno prossimo.', say: 'mee pyah-cheh-REHB-beh tohr-NAH-reh LAHN-noh PROHS-see-moh', means: 'I would love to go back next year.' } },
      { say: 'Practice with someone who listens well. Signor Tullio has read the news aloud for forty years, and he will hear every double letter you miss.' },
      {
        lab: {
          title: 'Reading your script at the newsstand',
          at: 1,
          intro: 'Come to the newsstand. Signor Tullio will listen to your first paragraph, and he is a strict, kind listener.',
          steps: [
            { do: 'Read your first paragraph', see: 'Tullio listens with folded arms. At the end he says: “Più piano. E respira.” (Slower. And breathe.) You notice you were rushing.' },
            {
              do: 'Hear a mistake',
              ask: 'Tullio hears “pizza” said like “piza.” What is missing?',
              replies: ['The double z is not held', 'The vowel is wrong', 'It is too slow'],
              right: 0,
              why: 'Italian doubles are held a little longer, so pizza has a longer tz sound. Missing it is the most common mistake in an English accent.',
            },
            { do: 'Mark the stress', see: 'Tullio hands you a pencil: “Sottolinea la sillaba forte.” You underline the stressed syllable of each hard word in your script, like parlerò and città, and the words suddenly feel easier.' },
            {
              do: 'Choose the stressed word',
              ask: 'Which word has its stress on the last syllable?',
              replies: ['città', 'parlare', 'piccolo'],
              right: 0,
              why: 'Città has an accent mark, which shows the stress falls on the final syllable: cit-TÀ. Parlare and piccolo are stressed earlier.',
            },
          ],
          record: 'In your own words: list three words in your script that you need to practice.',
          after: 'A stress mark and a held double: tiny things that make your Italian sound clear and natural.',
        },
      },
      { translate: { ask: 'Write in Italian: First I talk about my city, then about my plans.', accept: ['Prima parlo della mia città, poi dei miei progetti.', 'Prima parlo della mia città, poi dei miei piani.'], hint: 'Prima parlo… poi…' } },
      { translate: { ask: 'Write in Italian: I hope you like my project.', accept: ['Spero che il mio progetto vi piaccia.', 'Spero che il mio progetto ti piaccia.', 'Spero che il mio progetto Le piaccia.'], hint: 'Spero che il mio progetto + piaccia.' } },
      {
        listen: {
          text: 'Parla più piano, per favore, e respira.',
          ask: 'What advice is she giving?',
          replies: ['Speak faster', 'Speak more slowly and breathe', 'Speak louder', 'Stop speaking'],
          right: 1,
          why: 'Più piano means more slowly, and respira means breathe. It is the most useful advice for a first recording.',
        },
      },
      {
        note: {
          prompt: 'Write the first four sentences of your script in Italian, short enough to say in one breath each, with a connector in at least two.',
          example: 'Oggi parlo della mia città. Secondo me è bellissima, perché è tranquilla. Però è piccola. Inoltre ha un parco grande.',
        },
      },
      { pause: 'Domande? Questions about writing for the ear, the recording or the pronunciation? Ask me, hold V to talk or type it.' },
      {
        say: 'Before you press record, run the checklist. Five minutes of preparation saves an hour of re-recording.',
        board: {
          title: 'Your script checklist',
          lines: [
            '1 · Short sentences, connectors, no hard words',
            '2 · Double letters and stress marked',
            '3 · About 300 words, four parts in order',
            '4 · Quiet room, phone, version name saved',
          ],
        },
      },
    ],
    recap: [
      'Write for the ear: short sentences, one idea each, with connectors (perché, però, inoltre, poi) and order words (prima, poi, infine).',
      'Mark the doubles and the stress before you speak: pizza, sette, città, parlerò. Gli is “lli,” and sc before e or i is “sh.”',
      'About a hundred words a minute is a comfortable learner’s pace, so three minutes is roughly three hundred words.',
      'Record a first take with a voice-memo app in a quiet room, keep going through mistakes, and save it as il-mio-punto-di-vista-v1.',
    ],
    words: [
      { term: 'la registrazione', means: 'the recording', say: 'lah reh-jee-strah-TSYOH-neh' },
      { term: 'registrare', means: 'to record', say: 'reh-jee-STRAH-reh' },
      { term: 'la bozza', means: 'the draft', say: 'lah BOHT-tsah' },
      { term: 'ascoltare', means: 'to listen', say: 'ah-skohl-TAH-reh' },
      { term: 'più piano', means: 'more slowly', say: 'pyoo PYAH-noh' },
      { term: 'respirare', means: 'to breathe', say: 'reh-spee-RAH-reh' },
      { term: 'la sillaba', means: 'the syllable', say: 'lah SEEL-lah-bah' },
      { term: 'l’accento', means: 'the stress, the accent mark', say: 'lah-CHEHN-toh' },
      { term: 'la pronuncia', means: 'the pronunciation', say: 'lah proh-NOON-chah' },
      { term: 'la frase', means: 'the sentence', say: 'lah FRAH-zeh' },
    ],
    homework: {
      deed: 'Write your Italian script and record a first take',
      how: '1. Turn your outline into a script of 250 to 300 words in Italian, in your four parts, with short sentences and connectors. 2. Mark double consonants and stressed syllables on your copy. 3. Record the whole talk once with your phone’s voice-memo app, in a quiet room, without stopping for mistakes. 4. Save the file as il-mio-punto-di-vista-v1 in your project folder, with the script. 5. Write one thing you liked about your first take.',
      link: 'https://www.wordreference.com/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'ital202-15',
    title: 'Project, step three: check it, get a reader, improve it',
    minutes: 14,
    goals: [
      'Review your talk in three passes: grammar, sound and flow',
      'Get feedback from a real reader safely, with one clear question',
      'Record a second take that fixes what you found',
    ],
    steps: [
      {
        say: 'Buongiorno! A first take is a draft. Today you review it in three passes, get a real reader and make a second take that is better than the first.',
        board: {
          title: 'ITAL 202 · Lesson 15: Check and improve',
          lines: [
            'Pass one: grammar',
            'Pass two: sound',
            'Pass three: flow',
            'A real reader, and take two',
          ],
        },
      },
      {
        say: 'Pass one is grammar. Read your script with a pencil and check each verb against the board. Circle every future and every congiuntivo.',
        board: {
          title: 'Pass one: grammar',
          lines: [
            'Futuro stems: verrò, potrò, farò, andrò',
            'Congiuntivo after penso che, spero che',
            'Same subject: spero di, not spero che',
            'Polite: vorrei, mi piacerebbe',
          ],
        },
      },
      { phrase: { text: 'Penso che il mio progetto sia utile.', say: 'PEHN-soh keh eel MEE-oh proh-JEHT-toh SEE-ah OO-tee-leh', means: 'I think my project is useful.' } },
      { say: 'Pass two is sound. Listen to your recording with the script in front of you. Mark every place where you hesitated, mispronounced or rushed.' },
      {
        say: 'Listen for the same things you practiced with Tullio: held doubles, the right stress, and breaths between ideas. Mark each slip with a small cross.',
        board: {
          title: 'Pass two: sound',
          lines: [
            'Doubles held: anno, sette, pizza',
            'Stress right: parlerò, città',
            'Not too fast: breathe between ideas',
            'Cross every hesitation',
          ],
        },
      },
      { phrase: { text: 'Ho ascoltato la registrazione e ho trovato tre errori.', say: 'oh ah-skohl-TAH-toh lah reh-jee-strah-TSYOH-neh eh oh troh-VAH-toh treh ehr-ROH-ree', means: 'I listened to the recording and found three mistakes.' } },
      { say: 'Pass three is flow. Count your connectors: are there at least four? Does each part start with a clear signal, like prima, poi, infine?' },
      { say: 'Check words against a free dictionary. WordReference and Treccani show a word’s gender, plural and examples, so you can be sure before you say it.' },
      { say: 'Now get a reader. An Italian speaker, a tutor or an exchange partner hears what you cannot. Ask one clear question: what is hard to understand?' },
      { say: 'Stay safe online. Share only your recording and script, never your address or phone, use the platform’s own messages, and meet only online.' },
      {
        check: {
          ask: 'You find “Spero che io vincere” in your script. What is the fix?',
          replies: ['Spero che vinca io.', 'Spero di vincere.', 'Spero che vincerò.', 'Spero io vincere.'],
          right: 1,
          why: 'The same person hopes and wins, so Italian uses di plus the infinitive: spero di vincere. Che is for two different subjects.',
        },
      },
      {
        check: {
          ask: 'A reader says the ends of your words are hard to hear. Which fix is best?',
          replies: ['Speak louder and faster', 'Slow down and finish each word', 'Delete the talk', 'Add more words'],
          right: 1,
          why: 'Rushing swallows word endings, and Italian needs its endings: they carry the tense and the gender. Slowing down is the cure.',
        },
      },
      { phrase: { text: 'Spero di migliorare la seconda versione.', say: 'SPEH-roh dee mee-lyoh-RAH-reh lah seh-KOHN-dah vehr-SYOH-neh', means: 'I hope to improve the second version.' } },
      { phrase: { text: 'Mi può dare un consiglio?', say: 'mee PWOH DAH-reh oon kohn-SEE-lyoh', means: 'Could you give me some advice?' } },
      { say: 'Keep what works: write down the good parts first, so you do not lose them while you fix. Change three things at a time, not thirty.' },
      { say: 'When a reader corrects you, say thank you and write the correction down. Do not argue. Ask only for the reason if you did not understand.' },
      { speak: { text: 'Ho ascoltato la registrazione.', say: 'oh ah-skohl-TAH-toh lah reh-jee-strah-TSYOH-neh', means: 'I listened to the recording.' } },
      { speak: { text: 'Che cosa è difficile da capire?', say: 'keh KOH-zah EH deef-FEE-chee-leh dah kah-PEE-reh', means: 'What is hard to understand?' } },
      { speak: { text: 'Grazie per i tuoi consigli.', say: 'GRAH-tsyeh pehr ee TWOH-ee kohn-SEE-lyee', means: 'Thank you for your advice.' } },
      { say: 'Let us do a proofreading pass hands-on. The demonstration table has a paragraph from a student’s talk, and you are the reader.' },
      {
        lab: {
          title: 'Proofreading a student’s talk',
          at: 0,
          intro: 'Come to the demonstration table. A student left a paragraph of her talk, and she asks you to be her reader. Find what to fix.',
          steps: [
            { do: 'Read her paragraph', see: 'It says: “Penso che la mia città è bellissima. Spero che io visitare Roma. Quando arrivo a Roma, chiamerò mia madre.” Three sentences, and each hides a problem.' },
            {
              do: 'Fix the first sentence',
              ask: 'Which is the right fix for “Penso che la mia città è bellissima”?',
              replies: ['Penso che la mia città sia bellissima.', 'Penso che la mia città sarà bellissima.', 'Penso la mia città è bellissima.'],
              right: 0,
              why: 'Penso che asks for the congiuntivo, and the form of essere is sia. Sarà is a futuro, and dropping che changes the structure.',
            },
            {
              do: 'Fix the third sentence',
              ask: 'Which is the right fix for “Quando arrivo a Roma, chiamerò mia madre”?',
              replies: ['Quando arrivavo a Roma, chiamo mia madre.', 'Quando arriverò a Roma, chiamerò mia madre.', 'Quando arriverei a Roma, chiamerò mia madre.'],
              right: 1,
              why: 'Both actions are in the future, so careful Italian puts both in the futuro, as in lesson 6: quando arriverò, chiamerò. In casual speech you will hear the present too, but the futuro is the safe form.',
            },
            { do: 'Write her a note', see: 'You write her a kind note: “Il contenuto è chiaro. Controlla il congiuntivo e il futuro dopo quando.” The table card answers: “Ottimo lettore: gentile e preciso.”' },
          ],
          record: 'In your own words: write one correction for your own script and the rule behind it.',
          after: 'You found the rule behind each mistake. That is exactly how you will fix your own talk.',
        },
      },
      { translate: { ask: 'Write in Italian: I listened to the recording and found three mistakes.', accept: ['Ho ascoltato la registrazione e ho trovato tre errori.', 'Ho ascoltato la registrazione e ho trovato tre sbagli.'], hint: 'Ho ascoltato + la registrazione…' } },
      { translate: { ask: 'Write in Italian: What is hard to understand?', accept: ['Che cosa è difficile da capire?', 'Cosa è difficile da capire?', 'Che cosa è difficile capire?'], hint: 'Che cosa è + difficile…' } },
      {
        listen: {
          text: 'Il tuo italiano è chiaro, ma parla un po’ più piano.',
          ask: 'What does the reader say?',
          replies: ['Your Italian is unclear', 'Your Italian is clear, but slow down a bit', 'Speak faster', 'She did not listen'],
          right: 1,
          why: 'È chiaro means it is clear, and ma parla un po’ più piano adds one small piece of advice: slow down a little.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why record a second take instead of keeping the first?',
          look: ['better', 'mistakes', 'listen', 'fix', 'progress'],
          model: 'A second take lets you fix what you heard in the first one: wrong verb forms, rushed words, missing connectors. It also shows your progress.',
        },
      },
      { pause: 'Domande? Anything unclear about the three passes, the reader or the corrections? Ask me, hold V to talk or type it.' },
      {
        say: 'Last, the checklist for improving anything you make. Keep it for your next project, in any subject.',
        board: {
          title: 'Your improvement checklist',
          lines: [
            '1 · Grammar: verbs checked against the board',
            '2 · Sound: doubles, stress, pace, breaths',
            '3 · Flow: connectors and clear signals',
            '4 · One real reader, one clear question',
          ],
        },
      },
    ],
    recap: [
      'Review in three passes: grammar (futuro stems, congiuntivo, spero di), sound (doubles, stress, pace) and flow (connectors, clear signals).',
      'Check words in a free dictionary such as WordReference or Treccani before you say them.',
      'Get a real reader with one clear question (che cosa è difficile da capire?), share only audio and script online, and thank them.',
      'Record a second take that fixes what you found, and save it as a new version.',
    ],
    words: [
      { term: 'l’errore', means: 'the mistake', say: 'lehr-ROH-reh' },
      { term: 'correggere', means: 'to correct', say: 'kohr-REHD-jeh-reh' },
      { term: 'il consiglio', means: 'the advice', say: 'eel kohn-SEE-lyoh' },
      { term: 'chiaro', means: 'clear', say: 'KYAH-roh' },
      { term: 'difficile', means: 'difficult', say: 'deef-FEE-chee-leh' },
      { term: 'capire', means: 'to understand', say: 'kah-PEE-reh' },
      { term: 'migliorare', means: 'to improve', say: 'mee-lyoh-RAH-reh' },
      { term: 'il lettore', means: 'the reader', say: 'eel leht-TOH-reh' },
      { term: 'il vocabolario', means: 'the dictionary, the vocabulary', say: 'eel voh-kah-boh-LAH-ryoh' },
      { term: 'gentile', means: 'kind, polite', say: 'jehn-TEE-leh' },
    ],
    homework: {
      deed: 'Review your talk in three passes, get one reader, record take two',
      how: '1. Do pass one on your script: circle every future and congiuntivo and check each against the board. 2. Do pass two: listen to take one with the script and cross every slip. 3. Do pass three: count your connectors and fix the weak spots. 4. Ask one real person, a friend who knows Italian, a tutor or an exchange partner, “what is hard to understand?” and share only your audio and script. 5. Fix your script and record take two, saved as il-mio-punto-di-vista-v2.',
      link: 'https://www.treccani.it/vocabolario/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'ital202-16',
    title: 'Project, step four: finish it, show it, name it',
    minutes: 14,
    goals: [
      'Record a final take and assemble a package you can show',
      'Describe your Italian level and this project honestly on a résumé or in an interview',
      'Choose what to learn next, in the game and in the real world',
    ],
    steps: [
      {
        say: 'Buongiorno! Last lesson of the project. Today you finish the talk and show it. A project nobody sees is only half done, and showing it takes courage.',
        board: {
          title: 'ITAL 202 · Lesson 16: Finish and show',
          lines: [
            'Record the final take',
            'Assemble the package',
            'Show it, and put it on your résumé',
            'What to learn next',
          ],
        },
      },
      { say: 'Record your final take with your corrected script, a quiet room and the pace you practiced. Make two or three takes and keep the best one.' },
      {
        say: 'Keep the pieces together in one folder: the audio, the script in Italian, a two-line summary in English, and a note of what you would do better.',
        board: {
          title: 'The finished package',
          lines: [
            'Audio: il-mio-punto-di-vista-finale',
            'The script, in Italian',
            'A two-line summary, in English',
            'The date, and what you would improve',
          ],
        },
      },
      { phrase: { text: 'Questo è il mio progetto: un discorso di tre minuti.', say: 'KWEH-stoh EH eel MEE-oh proh-JEHT-toh oon dee-SKOHR-soh dee treh mee-NOO-tee', means: 'This is my project: a three-minute talk.' } },
      { say: 'Show it to a real person: a friend, a teacher, an exchange partner. Send the audio and the script, and ask one question: what did you understand?' },
      { say: 'For a résumé, honesty first: “Italian: intermediate, self-assessed on the Europass scale. Recorded talk on request.” It is true and checkable.' },
      {
        say: 'After a course like this, many learners sit near A2 to B1, but only you or a test can tell. The Europass grid helps you choose honestly.',
        board: {
          title: 'Your résumé and portfolio line',
          lines: [
            'Italian: self-assessed level (Europass A1–C2)',
            'Project: a three-minute talk, recorded and written',
            'Skills: opinions, plans, polite requests, subjunctive',
            'Evidence: audio and script on request',
          ],
        },
      },
      {
        check: {
          ask: 'Which résumé line about your Italian is honest and strong?',
          replies: ['Italian: fluent', 'Italian: native level', 'Italian: intermediate (self-assessed); recorded talk available', 'Italian: I know some words'],
          right: 2,
          why: 'It gives a real level, says it is self-assessed and offers proof. “Fluent” and “native” are claims you cannot support, and “some words” sells you short.',
        },
      },
      { phrase: { text: 'Ho registrato la versione finale.', say: 'oh reh-jee-STRAH-toh lah vehr-SYOH-neh fee-NAH-leh', means: 'I recorded the final version.' } },
      { say: 'Be proud, and be specific. Not “I am good at Italian,” but “I can give an opinion and a plan in Italian, and here is the proof.”' },
      { say: 'In an interview you can say, in Italian or in English: “Ho preparato un discorso di tre minuti in italiano.” One sentence, and it shows initiative.' },
      { phrase: { text: 'Ho preparato un discorso di tre minuti in italiano.', say: 'oh preh-pah-RAH-toh oon dee-SKOHR-soh dee treh mee-NOO-tee een ee-tah-LYAH-noh', means: 'I prepared a three-minute talk in Italian.' } },
      { phrase: { text: 'Ho imparato a dire quello che penso e quello che spero.', say: 'oh eem-pah-RAH-toh ah DEE-reh KWEHL-loh keh PEHN-soh eh KWEHL-loh keh SPEH-roh', means: 'I learned to say what I think and what I hope.' } },
      { say: 'What comes next? ITAL 301 teaches you to read real texts, and ITAL 302 teaches conversation and culture. Both build on everything you can now say.' },
      { say: 'To test yourself outside the game, look at the Italian certificates CELI, CILS and PLIDA. They test listening, reading, writing and speaking.' },
      {
        check: {
          ask: 'What is the best way to show your project to a possible employer?',
          replies: ['Say you are fluent', 'Share the recording and script and say what you learned', 'Send it to every company', 'Keep it hidden'],
          right: 1,
          why: 'Real evidence plus a clear sentence about what you learned is persuasive. Boasting cannot be checked, and a project nobody sees proves nothing.',
        },
      },
      { speak: { text: 'Questo è il mio progetto finale.', say: 'KWEH-stoh EH eel MEE-oh proh-JEHT-toh fee-NAH-leh', means: 'This is my final project.' } },
      { speak: { text: 'Ho imparato a dire quello che penso.', say: 'oh eem-pah-RAH-toh ah DEE-reh KWEHL-loh keh PEHN-soh', means: 'I learned to say what I think.' } },
      { speak: { text: 'Vorrei continuare a studiare italiano.', say: 'vohr-REH-ee kohn-tee-NWAH-reh ah stoo-DYAH-reh ee-tah-LYAH-noh', means: 'I would like to keep studying Italian.' } },
      { say: 'One last practice. Fiammetta is your first audience. Tell her about your project in thirty seconds, as you would in an interview.' },
      {
        lab: {
          title: 'Thirty seconds about your project',
          at: 2,
          intro: 'Come to the trattoria table. Fiammetta wants to hear about your project in thirty seconds, like an interviewer who has little time.',
          steps: [
            { do: 'Hear her question', see: 'Fiammetta leans in: “Allora, dimmi del tuo progetto. Hai trenta secondi.” She taps her wristwatch and smiles.' },
            {
              do: 'Choose your opening',
              ask: 'Which opening is clearest?',
              replies: ['Eh… non so…', 'Ho preparato un discorso di tre minuti in italiano.', 'Il mio progetto è un po’ difficile da spiegare.'],
              right: 1,
              why: 'It says what you did in one clear sentence, with the past tense for a finished action. The others hesitate or avoid the point.',
            },
            {
              do: 'Add a result',
              ask: 'Which sentence adds a real result?',
              replies: ['Ho imparato a dire quello che penso e quello che spero.', 'Sono molto bravo.', 'Forse è bello.'],
              right: 0,
              why: 'It names what you can now do. “Sono molto bravo” is a claim without proof, and “forse è bello” is vague.',
            },
            { do: 'Hear her reaction', see: 'Fiammetta claps once: “Bravo! Chiaro, breve, vero.” (Clear, short, true.) She pours the last of the wine and nods at the door: the next step is the real one.' },
          ],
          record: 'In your own words: write your thirty-second answer in Italian.',
          after: 'A clear opening, a real result and no boasting. That is how you show a project in any language.',
        },
      },
      { translate: { ask: 'Write in Italian: I prepared a talk in Italian.', accept: ['Ho preparato un discorso in italiano.', 'Ho preparato un discorso in italiano'], hint: 'Ho preparato + un discorso…' } },
      { translate: { ask: 'Write in Italian: I would like to keep studying Italian.', accept: ['Vorrei continuare a studiare italiano.', 'Mi piacerebbe continuare a studiare italiano.', 'Vorrei continuare a studiare l’italiano.'], hint: 'Vorrei continuare a + studiare…' } },
      {
        listen: {
          text: 'Ho ascoltato il tuo discorso: è molto chiaro.',
          ask: 'What does the listener say?',
          replies: ['She did not hear it', 'She heard it and found it very clear', 'She wants a new talk', 'It was too short'],
          right: 1,
          why: 'Ho ascoltato is I listened, and è molto chiaro means it is very clear. It is exactly the feedback you hope for.',
        },
      },
      {
        note: {
          prompt: 'Write in your notebook: what you did in this project, what you learned, and one thing you would do better next time.',
          example: 'I recorded a three-minute talk. I learned to use quando with the futuro and the congiuntivo. Next time I will speak more slowly.',
        },
      },
      { pause: 'Domande? Anything about the package, the résumé line or what to learn next? Ask me, hold V to talk or type it.' },
      {
        say: 'You started this class giving an opinion. You finish it with a recording that says what you think, plan, wish and hope. Complimenti, and avanti!',
        board: {
          title: 'Finished: your checklist',
          lines: [
            '1 · Final take recorded and saved',
            '2 · Package: audio, script, summary, note',
            '3 · Shown to one real person',
            '4 · Résumé line honest, next step chosen',
          ],
        },
      },
    ],
    recap: [
      'Finish by recording a final take and keeping a package together: the audio, the script, a short English summary and a note of what you would improve.',
      'Show it to a real person and ask what they understood. Real evidence is stronger than any claim.',
      'On a résumé say what is true: your level self-assessed on the Europass scale, the project, and that the recording is available.',
      'Next: ITAL 301 and 302 in the game, and the CELI, CILS or PLIDA certificates outside it.',
    ],
    words: [
      { term: 'finale', means: 'final', say: 'fee-NAH-leh' },
      { term: 'mostrare', means: 'to show', say: 'moh-STRAH-reh' },
      { term: 'il portfolio', means: 'the portfolio', say: 'eel pohrt-FOH-lyoh' },
      { term: 'il livello', means: 'the level', say: 'eel lee-VEHL-loh' },
      { term: 'imparare', means: 'to learn', say: 'eem-pah-RAH-reh' },
      { term: 'continuare', means: 'to continue', say: 'kohn-tee-NWAH-reh' },
      { term: 'la certificazione', means: 'the certificate, the certification', say: 'lah chehr-tee-fee-kah-TSYOH-neh' },
      { term: 'il riassunto', means: 'the summary', say: 'eel ryah-SOON-toh' },
      { term: 'complimenti', means: 'congratulations', say: 'kohm-plee-MEHN-tee' },
      { term: 'avanti', means: 'onward, go ahead', say: 'ah-VAHN-tee' },
    ],
    homework: {
      deed: 'Finish your Italian talk, build the package and show it to one person',
      how: '1. Record a final take with your corrected script and listen once; keep the best of two or three. 2. Build the package in your project folder: the audio (il-mio-punto-di-vista-finale), the script in Italian, a two-line summary in English and one line on what you would improve. 3. Use the Europass self-assessment grid to choose your level honestly and write your résumé line. 4. Send the audio and script to one real person and ask what they understood. 5. Write your thirty-second answer in Italian and say it aloud once.',
      link: 'https://europass.europa.eu/',
    },
  },
];

export const EXAM = [
  {
    ask: 'A friend says the new café is too expensive. You agree. Which reply is right?',
    replies: ['Hai torto.', 'Non sono d’accordo.', 'Sono ragione.', 'Hai ragione, è troppo caro.'],
    right: 3,
    why: 'Hai ragione means you are right, and it agrees with the friend. Hai torto and non sono d’accordo disagree, and sono ragione copies the English “be.”',
  },
  {
    ask: 'Which sentence is correct for “I like the spaghetti”?',
    replies: ['Mi piace gli spaghetti.', 'Mi piacciono gli spaghetti.', 'Piaccio gli spaghetti.', 'Io piaccio spaghetti.'],
    right: 1,
    why: 'The spaghetti, plural, are the subject of piacere, so the verb is plural: mi piacciono. With one thing it is mi piace.',
  },
  {
    ask: 'What is the futuro of “parlare” for “io”?',
    replies: ['parlerò', 'parlaro', 'parlavo', 'parlerei'],
    right: 0,
    why: 'For -are verbs, change a to e and add the ending: parlerò. Parlavo is the imperfetto and parlerei is the condizionale.',
  },
  {
    ask: 'Which is the futuro of “andare” for “noi”?',
    replies: ['andaremo', 'andavamo', 'andiamo', 'andremo'],
    right: 3,
    why: 'Andare has the irregular stem andr-, then the noi ending -emo: andremo. Andiamo is the present, and andaremo does not exist.',
  },
  {
    ask: 'Someone knocks, and nobody answers. Fiammetta says “Saranno al mare.” What does she mean?',
    replies: ['They are probably at the sea', 'They will go to the sea tomorrow', 'They were at the sea last week', 'They always go to the sea'],
    right: 0,
    why: 'The futuro of essere can make a guess about now: saranno al mare means they are probably at the sea.',
  },
  {
    ask: 'You ask a stranger at a train station for help. Which is the politest?',
    replies: ['Mi aiuti!', 'Potrebbe aiutarmi?', 'Voglio aiuto.', 'Potresti aiutarmi?'],
    right: 1,
    why: 'A stranger is Lei, and the condizionale softens the request: potrebbe aiutarmi? Potresti is for a friend.',
  },
  {
    ask: 'Which is the condizionale of “fare” for “io”?',
    replies: ['farò', 'facevo', 'farei', 'farebbe'],
    right: 2,
    why: 'Fare keeps the futuro stem far-, and io takes -ei: farei. Farò is the future, and facevo is the imperfetto.',
  },
  {
    ask: 'A friend is exhausted. You want to advise her to sleep more. What do you say?',
    replies: ['Dormirò di più.', 'Dormivi di più.', 'Dormo di più.', 'Dovresti dormire di più.'],
    right: 3,
    why: 'Dovresti means you should, and it gives advice. Dormirò is I will sleep, and dormivi is you used to sleep.',
  },
  {
    ask: 'Which is correct in careful Italian? “Penso che Marco ___ a casa.”',
    replies: ['è', 'sarebbe', 'sia', 'siano'],
    right: 2,
    why: 'Penso che asks for the congiuntivo, and for essere it is sia: penso che Marco sia a casa. È would state it as a fact.',
  },
  {
    ask: 'You want your friend to come to dinner. Which sentence is correct?',
    replies: ['Voglio che tu vieni a cena.', 'Voglio che tu venga a cena.', 'Voglio che tu venire a cena.', 'Voglio che tu verrai a cena.'],
    right: 1,
    why: 'Voglio che asks for the congiuntivo, and venire gives venga. Because the subject changes, che is needed.',
  },
  {
    ask: 'Choose the word: “Non è caro, ___ è molto economico.”',
    replies: ['siccome', 'inoltre', 'invece', 'anzi'],
    right: 3,
    why: 'Anzi corrects the idea before it (not expensive) and pushes it further (cheap). Siccome gives a reason, inoltre adds one and invece sets two things side by side.',
  },
  {
    ask: 'Which sentence is correct for “When I arrive in Rome, I will call you”?',
    replies: ['Quando arrivo a Roma, ti chiamo ieri.', 'Quando arriverò a Roma, ti chiamerò.', 'Quando arrivavo a Roma, ti chiamerei.', 'Quando arriverei a Roma, ti ho chiamato.'],
    right: 1,
    why: 'Both actions are in the future, so Italian puts both in the futuro: quando arriverò, ti chiamerò. English uses the present in the first half, while careful Italian keeps the futuro.',
  },
  {
    ask: 'A friend invites you out, but you have an exam. Which reply is the kindest no?',
    replies: ['Non voglio.', 'No, ciao.', 'Mi piacerebbe, ma ho un esame. Un’altra volta?', 'Hai torto, non vengo.'],
    right: 2,
    why: 'Mi piacerebbe shows you want to, ma gives the reason, and un’altra volta keeps the door open. The others are blunt or rude.',
  },
  {
    ask: 'Which sentence has no mistake?',
    replies: ['Credo che lui capisca tutto.', 'Spero che io vincere.', 'Penso che è tardi.', 'Voglio che tu vieni.'],
    right: 0,
    why: 'Credo che asks for the congiuntivo, and capire gives capisca. The others use the plain present after a trigger, or che with a bare infinitive.',
  },
  {
    ask: 'A supplier writes “consegna il 03/07”. When is the delivery?',
    replies: ['March 7', 'The seventh of March at 3:00', 'July 3', 'July 7'],
    right: 2,
    why: 'Italian dates are written day first, so 03/07 is the third of July. An American reader may take it for March 7, which is how deliveries go missing.',
  },
  {
    ask: 'In a job interview you want to say you worked in a shop last summer. Which fits?',
    replies: ['Lavoro in un negozio.', 'Ho lavorato in un negozio.', 'Lavorerò in un negozio.', 'Lavorerei in un negozio.'],
    right: 1,
    why: 'A finished action in the past takes the passato prossimo: ho lavorato. Lavoro is present, lavorerò is future and lavorerei is conditional.',
  },
  {
    ask: 'You write a complaint email about a double charge. Which subject line is best?',
    replies: ['Addebito doppio, prenotazione n. 12345', 'Problema', 'Aiuto!!!', 'Urgente per favore'],
    right: 0,
    why: 'A good subject line says the problem and gives the reference, so the reader can start helping at once. The others say nothing useful.',
  },
  {
    ask: 'Your three-minute Italian talk has four parts. Which list is right?',
    replies: ['Opinion, plan, wish, hope', 'Name, age, city, goodbye', 'Past, present, future, past', 'Question, answer, question, answer'],
    right: 0,
    why: 'The project is built on the class: an opinion with perché, a plan with the futuro, a wish with the condizionale and a hope with the congiuntivo.',
  },
  {
    ask: 'You have recorded take one of your talk. What is the best next step?',
    replies: ['Publish it at once', 'Delete it and give up', 'Listen with the script, mark the slips, fix them and record take two', 'Skip straight to the final'],
    right: 2,
    why: 'A first take is a draft. Listening with the script shows grammar, sound and flow problems you can fix. Take two is almost always better.',
  },
  {
    ask: 'Which résumé line about your Italian is honest and strong?',
    replies: ['Italian: fluent', 'Italian: native level', 'Italian: I know some words', 'Italian: intermediate (self-assessed); recorded talk available'],
    right: 3,
    why: 'It gives a real level, says it is self-assessed and offers proof you can hand over. Fluent and native are claims you cannot support, and “some words” sells you short.',
  },
];
