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
];
