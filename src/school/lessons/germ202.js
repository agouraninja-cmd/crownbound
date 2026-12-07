// GERM 202 — Opinions, Plans & Feelings. Professor Emre Aydemir, the Stammtisch
// Room, the German House (Manytongues, the Language Campus). The room speaks
// de-DE. The sixth German class: opinions and reasons with dass and weil (the
// verb goes last), the future (the present with a time word, werden plus an
// infinitive, ich freue mich auf…), polite German (ich hätte gern, könnten Sie,
// würden Sie, an embedded question) and what-ifs, wishes and feelings (wenn ich
// … hätte, würde ich …, ich wünschte, ob). The stations: the demonstration
// table (0, a counter of three scenes in lesson 3), the newspaper rack with Frau
// Seidel (1), the stammtisch table with Uwe (2).
//
// Pronunciation lines ("say") follow GERM 101: stressed syllable in capitals,
// ah eh ee oh oo for the vowels, "uh" for the weak final -e and -er, hh for the
// soft ch of "ich", kh for the hard ch of "Bach", EW for ü and UH for ö. The
// shape of all of it is in ./index.js.

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'germ202-1',
    title: 'Ich finde, dass…: opinions, weil and the verb last',
    minutes: 14,
    goals: [
      'Give an opinion with finde, denke or glaube, with or without dass',
      'Give a reason with weil, and send the verb to the end of its clause',
      'Agree and disagree politely at the Stammtisch',
    ],
    steps: [
      {
        say: 'Guten Tag! Welcome back to the Stammtisch Room. Today you learn to say what you think, and why. At this table, that is the whole point.',
        board: {
          title: 'GERM 202 · Lesson 1: Ich finde, dass…',
          lines: [
            'Opinions: ich finde, ich denke, ich glaube',
            'dass: the verb goes to the end',
            'weil: because, and the verb goes last again',
            'Agreeing and disagreeing',
          ],
        },
      },
      { say: 'In German you say what you think and give your reason. Two little words do most of the work: dass and weil. Both send the verb to the end.' },
      {
        say: 'First, the opinion itself. You already know the simplest way: finden, to find. Ich finde den Film gut. I think the film is good.',
        board: {
          title: 'Ways to give an opinion',
          lines: [
            'Ich finde den Film gut.',
            'Ich denke, dass … · Ich glaube, dass …',
            'Meiner Meinung nach ist der Film gut.',
            'Ich bin der Meinung, dass …',
          ],
        },
      },
      { phrase: { text: 'Ich finde den Film gut.', say: 'ihh FIN-duh dane FILM GOOT', means: 'I think the film is good.' } },
      { say: 'That pattern, finden plus object plus adjective, needs no dass. When your opinion is a whole sentence, dass joins the two parts.' },
      {
        say: 'Look at what dass does. The comma is required. And the conjugated verb leaves second place and goes to the end of its own clause.',
        board: {
          title: 'dass: the verb goes last',
          lines: [
            'Ich finde, dass der Film gut ist.',
            'Ich denke, dass er recht hat.',
            'Ich glaube, dass es morgen regnet.',
            'A comma always comes before dass.',
          ],
        },
      },
      { say: 'Why the comma matters: in German it is not optional. It marks where the small clause begins, so the reader knows the verb is coming last.' },
      { phrase: { text: 'Ich denke, dass er recht hat.', say: 'ihh DENK-uh, dahs air REHHT haht', means: 'I think he is right.' } },
      { phrase: { text: 'Das sehe ich anders.', say: 'dahs ZAY-uh ihh AHN-ders', means: 'I see that differently.' } },
      { speak: { text: 'Ich glaube, dass es morgen regnet.', say: 'ihh GLOW-buh dahs ess MOR-gen RAYG-net', means: 'I think it will rain tomorrow.' } },
      {
        check: {
          ask: 'Which sentence is correct? (I think that the food is good.)',
          replies: ['Ich denke, dass das Essen ist gut.', 'Ich denke, das Essen dass gut ist.', 'Ich denke, dass das Essen gut ist.'],
          right: 2,
          why: 'After dass the verb goes to the end of its clause: dass das Essen gut ist. The other two leave ist in the wrong place.',
        },
      },
      { say: 'After denke and glaube you may drop dass. Then the verb stays in second place: Ich denke, er hat recht. With dass, the verb goes last.' },
      {
        say: 'Now the reason. Weil means because, and it does exactly what dass does: comma before it, conjugated verb at the end.',
        board: {
          title: 'weil: because, verb last',
          lines: [
            'Ich bleibe zu Hause, weil ich müde bin.',
            'Ich lerne Deutsch, weil ich nach Wien reisen will.',
            'Perfekt: weil ich Pizza gegessen habe',
            'The helper goes after the participle.',
          ],
        },
      },
      { say: 'With a modal, the modal is the very last word, and its infinitive stands just before it: weil ich nach Wien reisen will.' },
      { speak: { text: 'Ich finde, dass das stimmt.', say: 'ihh FIN-duh dahs dahs SHTIMT', means: 'I think that is right.' } },
      { phrase: { text: 'Ich bleibe zu Hause, weil ich müde bin.', say: 'ihh BLY-buh tsoo HOW-zuh, vile ihh MEW-duh bin', means: 'I stay home because I am tired.' } },
      { speak: { text: 'Ich lerne Deutsch, weil ich nach Wien fahre.', say: 'ihh LAIR-nuh DOYTCH, vile ihh nahkh VEEN FAH-ruh', means: 'I am learning German because I am going to Vienna.' } },
      {
        check: {
          ask: 'Which is correct? (I learn German because I want to travel to Vienna.)',
          replies: ['Ich lerne Deutsch, weil ich will nach Wien reisen.', 'Ich lerne Deutsch, weil ich nach Wien reisen will.', 'Ich lerne Deutsch, weil nach Wien reisen ich will.'],
          right: 1,
          why: 'In a weil clause the conjugated verb goes last: ... weil ich nach Wien reisen will. Will is the last word, with reisen just before it.',
        },
      },
      {
        say: 'You can also begin with the reason. Then the main clause starts with its verb, because the whole weil clause counts as the first position.',
        board: {
          title: 'The reason first',
          lines: [
            'Weil ich müde bin, bleibe ich zu Hause.',
            'weil-clause = position 1',
            'bleibe = position 2, then ich',
            'Weil es regnet, nehmen wir den Bus.',
          ],
        },
      },
      {
        check: {
          ask: 'Fill the gap: “Weil es regnet, ___ zu Hause.” (we stay)',
          replies: ['wir bleiben', 'bleiben wir', 'zu Hause wir bleiben'],
          right: 1,
          why: 'The weil clause fills position one, so the verb comes next: bleiben wir zu Hause. The subject follows the verb.',
        },
      },
      { say: 'One more reason word, an easy one: denn. It also means because, but it does not move the verb. Ich bleibe zu Hause, denn ich bin müde.' },
      {
        say: 'And you will need to react to other people’s opinions. Here are the phrases for agreeing and for disagreeing without a fight.',
        board: {
          title: 'Agree and disagree',
          lines: [
            'Das stimmt. · Ich auch. · Da hast du recht.',
            'Ich bin einverstanden.',
            'Das sehe ich anders.',
            'Ich bin nicht sicher.',
          ],
        },
      },
      {
        lab: {
          title: 'An opinion at the Stammtisch',
          at: 2,
          intro: 'Come sit at the Stammtisch. Uwe has a strong opinion about coffee, and he wants to know yours.',
          steps: [
            { do: 'Hear Uwe’s opinion', see: 'Uwe says: “Ich finde, dass Kaffee besser ist als Tee. Und du?” Dass, then the verb ist at the end of its clause. Besser … als means better than.' },
            {
              do: 'Reply, if you prefer tea',
              ask: 'Which reply is polite and clear?',
              replies: ['Das stimmt nicht!', 'Das sehe ich anders. Ich trinke lieber Tee.', 'Falsch. Tee ist besser.'],
              right: 1,
              why: 'Das sehe ich anders is a calm disagreement: I see that differently. Ich trinke lieber Tee gives your own view without attacking his.',
            },
            { do: 'Hear Uwe ask why', see: 'Uwe asks: “Warum?” Warum is why, and the answer begins with weil, with the verb last.' },
            {
              do: 'Give your reason',
              ask: 'Which answer is correct?',
              replies: ['… weil ich finde Kaffee zu stark.', '… weil ich Kaffee zu stark finde.', '… weil finde ich Kaffee zu stark.'],
              right: 1,
              why: 'In a weil clause the verb goes last: weil ich Kaffee zu stark finde. Zu stark means too strong.',
            },
            { do: 'Hear Uwe’s answer', see: 'Uwe grins: “Na ja, da hast du auch recht.” Da hast du recht means you are right about that. A good table ends with both sides smiling.' },
          ],
          record: 'Write an opinion and its reason, with dass and weil. For example: Ich finde, dass … , weil …',
          after: 'You gave an opinion and a reason, and nobody got angry. That is German conversation at its best.',
        },
      },
      { translate: { ask: 'Write in German with dass: I think the food is good.', accept: ['Ich denke, dass das Essen gut ist.', 'ich finde, dass das essen gut ist', 'ich glaube, dass das essen gut ist'], hint: 'ich denke, dass … ist' } },
      { translate: { ask: 'Write in German: I stay home because I am tired.', accept: ['Ich bleibe zu Hause, weil ich müde bin.', 'ich bleibe zuhause, weil ich müde bin', 'ich bleibe zu hause, weil ich muede bin', 'ich bleibe daheim, weil ich müde bin'], hint: 'weil ich … bin' } },
      {
        listen: {
          text: 'Ich finde, dass der Film zu lang war.',
          ask: 'What is the speaker’s opinion?',
          replies: ['The film was too short', 'The film was too long', 'The film was very good'],
          right: 1,
          why: 'Zu lang war: it was too long. The verb war sits at the end of the dass clause.',
        },
      },
      {
        explain: {
          ask: 'In your own words: what do dass and weil do to the verb, and what comes right before them?',
          look: ['end', 'comma', 'verb', 'clause'],
          model: 'Both dass and weil send the conjugated verb to the end of the clause, and a comma always comes right before them.',
        },
      },
      { pause: 'Fragen? Any questions about dass or weil? Ask me. Hold V to talk, or type it.' },
      { say: 'For homework, you will share your own opinions. Nobody is grading them. Hauptsache, du hast einen Grund: the main thing is that you have a reason.' },
    ],
    recap: [
      'An opinion: Ich finde den Film gut, or Ich denke / glaube, dass … with a comma before dass.',
      'Dass and weil send the conjugated verb to the end of the clause: …, weil ich müde bin.',
      'Begin with the weil clause and the main verb follows at once: Weil es regnet, bleiben wir zu Hause.',
      'Denn means because and does not move the verb. Das sehe ich anders disagrees politely.',
    ],
    words: [
      { term: 'die Meinung', means: 'the opinion', say: 'dee MY-noong' },
      { term: 'ich finde', means: 'I think, I find', say: 'ihh FIN-duh' },
      { term: 'ich denke', means: 'I think', say: 'ihh DENK-uh' },
      { term: 'ich glaube', means: 'I believe, I think', say: 'ihh GLOW-buh' },
      { term: 'dass', means: 'that (conjunction)', say: 'DAHS' },
      { term: 'weil', means: 'because', say: 'VILE' },
      { term: 'denn', means: 'because (verb stays second)', say: 'DEN' },
      { term: 'Das stimmt.', means: 'That is right.', say: 'dahs SHTIMT' },
      { term: 'einverstanden', means: 'in agreement', say: 'INE-fair-shtahn-den' },
      { term: 'Das sehe ich anders.', means: 'I see that differently.', say: 'dahs ZAY-uh ihh AHN-ders' },
      { term: 'lieber', means: 'rather, preferably', say: 'LEE-buh' },
      { term: 'recht haben', means: 'to be right', say: 'REHHT HAH-ben' },
      { term: 'warum', means: 'why', say: 'vah-ROOM' },
      { term: 'besser', means: 'better', say: 'BESS-uh' },
    ],
    homework: {
      deed: 'Write five opinions with a reason and say them aloud',
      how: 'Pick five things around you: a film, a food, a class, a place, a song. For each, write one sentence with Ich finde, dass … or Ich denke, dass … and one with weil giving your reason. Check that the verb is last after dass and weil. Then read all ten aloud.',
      link: 'https://learngerman.dw.com',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'germ202-2',
    title: 'Werden, and ich freue mich auf…: the future',
    minutes: 14,
    goals: [
      'Talk about the future with the present and a time word',
      'Use werden plus an infinitive for predictions and firm plans',
      'Say what you look forward to with sich freuen auf',
    ],
    steps: [
      {
        say: 'Guten Tag! Last time you gave opinions. Today we look ahead: plans, predictions and things you look forward to.',
        board: {
          title: 'GERM 202 · Lesson 2: Werden',
          lines: [
            'The present with a time word is the usual future',
            'werden + infinitive at the end',
            'sich freuen auf: looking forward to',
            'Hoffentlich, vielleicht, wahrscheinlich',
          ],
        },
      },
      { say: 'A surprise: German usually has no special future. Morgen fahre ich nach Wien is present tense plus a time word, as in English: I’m leaving tomorrow.' },
      {
        say: 'So the time word is the key. Learn these, and the future is mostly done.',
        board: {
          title: 'Time words for the future',
          lines: [
            'morgen · bald · später',
            'nächste Woche · nächstes Jahr',
            'am Wochenende · im Sommer',
            'Morgen fahre ich nach Wien.',
            'Nächstes Jahr studiere ich in Berlin.',
          ],
        },
      },
      { phrase: { text: 'Morgen fahre ich nach Wien.', say: 'MOR-gen FAH-ruh ihh nahkh VEEN', means: 'Tomorrow I am going to Vienna.' } },
      { say: 'Notice the word order. Morgen takes first place, so the verb stays second and the subject ich moves behind it. You know this rule from GERM 201.' },
      { say: 'There is a real future too: werden plus an infinitive at the end. Use it for predictions, for promises and for plans with no time word.' },
      {
        say: 'Werden is irregular in the du and er forms. Learn the six forms as a set.',
        board: {
          title: 'werden: will, become',
          lines: [
            'ich werde · du wirst · er/sie/es wird',
            'wir werden · ihr werdet · sie/Sie werden',
            'Es wird morgen regnen.',
            'Ich werde dich anrufen.',
            'Er wird Arzt. (He is becoming a doctor.)',
          ],
        },
      },
      { phrase: { text: 'Nächstes Jahr studiere ich in Berlin.', say: 'NAYHH-stes YAR shtoo-DEE-ruh ihh in bair-LEEN', means: 'Next year I am studying in Berlin.' } },
      { phrase: { text: 'Es wird morgen regnen.', say: 'ess virt MOR-gen RAYG-nen', means: 'It will rain tomorrow.' } },
      { speak: { text: 'Ich werde dich anrufen.', say: 'ihh VAIR-duh dihh AHN-roo-fen', means: 'I will call you.' } },
      { say: 'Werden has a second life: to become. Es wird kalt means it is getting cold. Er wird Arzt: he is becoming a doctor. Same verb, different job.' },
      {
        check: {
          ask: 'Which sentence is the most natural German for “Tomorrow I’m visiting my aunt”?',
          replies: ['Morgen fahre ich zu meiner Tante.', 'Morgen bin ich zu meiner Tante gefahren.', 'Morgen ich fahre zu meiner Tante.'],
          right: 0,
          why: 'The present with morgen is the everyday future, with the verb in second place. The Perfekt would say it already happened.',
        },
      },
      { say: 'How do you choose? Use the present for plans you are sure of, with a time word. Use werden for predictions and when you want to sound firm.' },
      {
        check: {
          ask: 'Fill the gap: “Es ___ morgen regnen.”',
          replies: ['werden', 'wird', 'werde'],
          right: 1,
          why: 'Es goes with wird. Werden belongs to wir and sie, and werde to ich. The infinitive regnen closes the sentence.',
        },
      },
      {
        say: 'Now a feeling about the future. Sich freuen auf means to look forward to. It is reflexive, so the pronoun changes with the person.',
        board: {
          title: 'sich freuen auf + accusative',
          lines: [
            'ich freue mich · du freust dich · er freut sich',
            'wir freuen uns · ihr freut euch · sie freuen sich',
            'Ich freue mich auf das Wochenende.',
            'Ich freue mich über das Geschenk. (it is here now)',
          ],
        },
      },
      { phrase: { text: 'Ich freue mich auf das Wochenende.', say: 'ihh FROY-uh mihh owf dahs VOKH-en-en-duh', means: 'I am looking forward to the weekend.' } },
      { speak: { text: 'Vielleicht fahren wir nach Italien.', say: 'fee-LYHHT FAH-ren veer nahkh ee-TAH-lee-en', means: 'Maybe we will go to Italy.' } },
      { speak: { text: 'Ich freue mich auf den Urlaub.', say: 'ihh FROY-uh mihh owf dane OOR-lowp', means: 'I am looking forward to the vacation.' } },
      {
        check: {
          ask: 'Fill the gap: “Ich freue mich ___ die Ferien.” (They start next week.)',
          replies: ['über', 'an', 'auf'],
          right: 2,
          why: 'Auf looks ahead to something still to come. Über is for something you are happy about now, like a gift you have already received.',
        },
      },
      {
        say: 'With a verb you need a chunk: Ich freue mich darauf, dich zu sehen. I look forward to seeing you. Learn the whole phrase as one piece.',
      },
      {
        say: 'Last, the small words of hope and guess. They put the verb right behind them, in second place.',
        board: {
          title: 'Hoping and guessing',
          lines: [
            'Ich hoffe, dass es nicht regnet.',
            'Hoffentlich scheint die Sonne.',
            'Wahrscheinlich wird es kalt.',
            'Vielleicht fahren wir nach Italien.',
          ],
        },
      },
      {
        lab: {
          title: 'Reading the forecast at the newspaper rack',
          at: 1,
          intro: 'Come to the newspaper rack. Frau Seidel has the weather page. Weather forecasts are all future tense, so let’s read one.',
          steps: [
            { do: 'Read the first headline', see: '“Morgen wird es kalt.” Here wird plus an adjective is werden as become: tomorrow it will turn cold. Morgen is first, so wird is second.' },
            {
              do: 'Read the second line',
              ask: '“Am Wochenende scheint die Sonne.” What makes this a statement about the future?',
              replies: ['The verb scheint is a future form', 'The words am Wochenende point ahead', 'Die Sonne is feminine'],
              right: 1,
              why: 'Scheint is plain present. The time phrase am Wochenende, this weekend, does the work, just as in English: The sun shines this weekend.',
            },
            { do: 'Read the third line', see: '“Im Norden wird es regnen.” Wird plus the infinitive regnen at the end: it will rain in the north. This is the true werden-future.' },
            {
              do: 'Find the infinitive',
              ask: 'In “Es wird morgen schneien”, which word stands at the end?',
              replies: ['wird', 'schneien', 'morgen'],
              right: 1,
              why: 'The infinitive goes to the very end: Es wird morgen schneien, it will snow tomorrow. Wird holds second place.',
            },
            { do: 'Hear Frau Seidel', see: 'Frau Seidel sighs: “Hoffentlich scheint die Sonne am Samstag!” Hoffentlich means hopefully, and the verb scheint follows it directly.' },
          ],
          record: 'Write the forecast for your own tomorrow in German, with one werden sentence and one present sentence with a time word.',
          after: 'Now you can read a simple forecast and a simple plan. The future is mostly the present in disguise.',
        },
      },
      { translate: { ask: 'Write in German: Tomorrow I am traveling to Vienna.', accept: ['Morgen reise ich nach Wien.', 'ich reise morgen nach wien', 'morgen fahre ich nach wien', 'ich fahre morgen nach wien', 'morgen werde ich nach wien reisen', 'ich werde morgen nach wien reisen', 'morgen werde ich nach wien fahren', 'ich werde morgen nach wien fahren'], hint: 'morgen … ich … nach Wien' } },
      { translate: { ask: 'Write in German: I am looking forward to the weekend.', accept: ['Ich freue mich auf das Wochenende.'], hint: 'ich freue mich …' } },
      {
        listen: {
          text: 'Nächstes Jahr werde ich in Wien studieren.',
          ask: 'What is the plan?',
          replies: ['Studied in Vienna last year', 'Will study in Vienna next year', 'Visiting Vienna tomorrow'],
          right: 1,
          why: 'Nächstes Jahr means next year, and werde … studieren is the future: I will study. It is the plan.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how do you talk about the future in German, and what does werden also mean?',
          look: ['present', 'time', 'werden', 'become'],
          model: 'Usually the present tense with a time word, like morgen. Werden plus an infinitive at the end also works. Werden by itself can mean become.',
        },
      },
      { pause: 'Fragen? Any questions about the future or about freuen? Ask me. Hold V to talk, or type it.' },
      { say: 'Make plans, say them out loud, and you will remember them better. The future you speak about is the one you are likely to build.' },
    ],
    recap: [
      'The usual future is the present with a time word: Morgen fahre ich nach Wien.',
      'Werden + infinitive at the end: ich werde, du wirst, er wird. Werden alone can mean become.',
      'Ich freue mich auf + accusative looks ahead; über is for something here now.',
      'Hoffentlich, vielleicht and wahrscheinlich put the verb straight behind them.',
    ],
    words: [
      { term: 'morgen', means: 'tomorrow', say: 'MOR-gen' },
      { term: 'bald', means: 'soon', say: 'BAHLT' },
      { term: 'später', means: 'later', say: 'SHPAY-tuh' },
      { term: 'nächste Woche', means: 'next week', say: 'NAYHH-stuh VOKH-uh' },
      { term: 'nächstes Jahr', means: 'next year', say: 'NAYHH-stes YAR' },
      { term: 'ich werde', means: 'I will, I become', say: 'ihh VAIR-duh' },
      { term: 'es wird', means: 'it will, it gets', say: 'ess VIRT' },
      { term: 'sich freuen auf', means: 'to look forward to', say: 'zihh FROY-en owf' },
      { term: 'hoffentlich', means: 'hopefully', say: 'HOF-ent-lihh' },
      { term: 'vielleicht', means: 'maybe', say: 'fee-LYHHT' },
      { term: 'wahrscheinlich', means: 'probably', say: 'vahr-SHINE-lihh' },
      { term: 'der Urlaub', means: 'the vacation', say: 'dair OOR-lowp' },
      { term: 'das Wochenende', means: 'the weekend', say: 'dahs VOKH-en-en-duh' },
    ],
    homework: {
      deed: 'Write and say five plans for next month',
      how: 'Write five plans for the next month. Use the present with a time word for two, werden plus an infinitive for two, and Ich freue mich auf … for one. Underline every verb and check that the verb is second, or that the infinitive is last. Read them aloud.',
      link: 'https://learngerman.dw.com',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'germ202-3',
    title: 'Ich hätte gern, könnten Sie…: polite German',
    minutes: 14,
    goals: [
      'Order and ask for things with ich hätte gern and hätten Sie',
      'Make polite requests with könnten Sie and würden Sie',
      'Ask an indirect question and answer politely, yes or no',
    ],
    steps: [
      {
        say: 'Guten Tag! In English you soften a request with would you mind. In German you soften it by changing the verb. That is today’s lesson.',
        board: {
          title: 'GERM 202 · Lesson 3: Polite German',
          lines: [
            'Ich hätte gern… · Hätten Sie…?',
            'Könnten Sie…? · Würden Sie…?',
            'A polite question: Könnten Sie mir sagen, wo…?',
            'Saying yes, and saying no, politely',
          ],
        },
      },
      { say: 'The forms are hätte, wäre, könnte and würde. Grammar books say Konjunktiv II. For you they are the polite forms of haben, sein, können and werden.' },
      {
        say: 'Start with hätte, the polite haben. Ich hätte gern: I would like. It is what you say when you order, in a café, a shop or a hotel.',
        board: {
          title: 'hätte: the polite haben',
          lines: [
            'ich hätte · du hättest · er hätte',
            'wir hätten · ihr hättet · sie hätten',
            'Ich hätte gern einen Kaffee, bitte.',
            'Hätten Sie ein Zimmer frei?',
          ],
        },
      },
      { phrase: { text: 'Ich hätte gern einen Kaffee, bitte.', say: 'ihh HET-uh gairn INE-en KAH-fay BIT-uh', means: 'I would like a coffee, please.' } },
      { speak: { text: 'Hätten Sie ein Zimmer frei?', say: 'HET-en zee ine TSIM-uh FRY', means: 'Do you have a room available?' } },
      {
        check: {
          ask: 'Which word fits? “Ich ___ gern ein Glas Wasser.” (I would like a glass of water.)',
          replies: ['habe', 'hätte', 'hatte'],
          right: 1,
          why: 'Hätte makes the wish polite: I would like. Habe gern would mean I like having, and hatte is the simple past: I had.',
        },
      },
      { say: 'These forms are not only polite. They also say what would be, which you will use in the next lesson. Today we use them to ask.' },
      { say: 'Sie or du? With a stranger, a shopkeeper or an official, use Sie. With friends, du. The polite forms work with both.' },
      {
        say: 'Now requests. Könnten Sie is softer than können Sie. You add bitte, and the infinitive goes to the end. Würden Sie works the same way.',
        board: {
          title: 'könnte and würde',
          lines: [
            'ich könnte · du könntest · er könnte',
            'ich würde · du würdest · er würde',
            'Könnten Sie mir bitte helfen?',
            'Würden Sie bitte das Fenster schließen?',
            'Könntest du das Fenster öffnen? (to a friend)',
          ],
        },
      },
      { phrase: { text: 'Könnten Sie mir bitte helfen?', say: 'KUHN-ten zee meer BIT-uh HEL-fen', means: 'Could you help me, please?' } },
      { phrase: { text: 'Würden Sie bitte das Fenster schließen?', say: 'VEWR-den zee BIT-uh dahs FEN-ster SHLEE-sen', means: 'Would you please close the window?' } },
      { say: 'Bitte is flexible. You can put it after mir, or at the end. Just do not leave it out: a request without bitte sounds like an order.' },
      {
        check: {
          ask: 'You are at a hotel desk, speaking to a stranger. Which request is the most polite?',
          replies: ['Gib mir einen Schlüssel!', 'Ich will einen Schlüssel.', 'Könnten Sie mir bitte einen Schlüssel geben?'],
          right: 2,
          why: 'Könnten Sie plus bitte is polite and uses Sie. Gib mir is a command to a friend, and Ich will is blunt: I want.',
        },
      },
      { say: 'One more polite form: Wäre das möglich? Would that be possible? Wäre is the polite sein, and it softens any question about what is allowed.' },
      {
        say: 'The politest way to ask a stranger something is to wrap the question. Könnten Sie mir sagen, and then the question with the verb at the end.',
        board: {
          title: 'A question inside a request',
          lines: [
            'Könnten Sie mir sagen,',
            '… wo der Bahnhof ist?',
            '… wann der Zug fährt?',
            '… wie viel das Zimmer kostet?',
            'Question words work like weil: verb last.',
          ],
        },
      },
      { phrase: { text: 'Könnten Sie mir sagen, wo der Bahnhof ist?', say: 'KUHN-ten zee meer ZAH-gen, voh dair BAHN-hohf ist', means: 'Could you tell me where the station is?' } },
      {
        check: {
          ask: 'Where does the verb go? “Könnten Sie mir sagen, wo die Post ___?”',
          replies: ['ist', 'ist die Post', 'die ist Post'],
          right: 0,
          why: 'After wo the verb goes to the end of its clause: wo die Post ist. The question word behaves like weil or dass.',
        },
      },
      { say: 'Do not overdo it with friends. Ich hätte gern is for ordering and asking, not for every sentence. At the Stammtisch, plain du is fine.' },
      {
        say: 'And you will be asked too. Learn the polite yes, and the polite no. Leider, unfortunately, is the word that makes a no gentle.',
        board: {
          title: 'Yes and no, politely',
          lines: [
            'Natürlich, gern. · Selbstverständlich.',
            'Einen Moment, bitte.',
            'Es tut mir leid, das geht leider nicht.',
            'Leider nicht.',
          ],
        },
      },
      { speak: { text: 'Natürlich, gern.', say: 'nah-TEWR-lihh, GAIRN', means: 'Of course, gladly.' } },
      { speak: { text: 'Es tut mir leid, das geht leider nicht.', say: 'ess toot meer LITE, dahs GATE LY-duh nihht', means: 'I am sorry, unfortunately that is not possible.' } },
      {
        lab: {
          title: 'Three scenes at the counter',
          at: 0,
          intro: 'Come to the demonstration table. I have set it up like a counter, with three scene cards: a café, a hotel and a street. Turn them over.',
          steps: [
            { do: 'Turn over the café card', see: 'A waiter asks: “Was darf es sein?” You say: “Ich hätte gern einen Kaffee, bitte.” Hätte turns a demand into a wish, and the waiter smiles.' },
            {
              do: 'Turn over the hotel card',
              ask: 'You need a quieter room. Which request is right?',
              replies: ['Könnten Sie mir bitte ein ruhigeres Zimmer geben?', 'Gib mir ein ruhigeres Zimmer.', 'Ich will ein ruhigeres Zimmer.'],
              right: 0,
              why: 'Könnten Sie plus bitte, with the infinitive geben last, is the polite choice with a stranger. Ruhigeres means quieter.',
            },
            {
              do: 'Turn over the street card',
              ask: 'You ask a stranger the way. Which sentence is correct?',
              replies: ['Könnten Sie mir sagen, wo ist der Bahnhof?', 'Könnten Sie mir sagen, wo der Bahnhof?', 'Könnten Sie mir sagen, wo der Bahnhof ist?'],
              right: 2,
              why: 'After wo the verb goes last: wo der Bahnhof ist. Many people say wo ist der Bahnhof in casual talk, but the careful form puts ist at the end.',
            },
            { do: 'Hear a polite no', see: 'The stranger says: “Es tut mir leid, das weiß ich leider nicht.” Sorry, unfortunately I don’t know that. Soft, clear and still helpful.' },
          ],
          record: 'Write a polite request for each place: a café, a hotel desk and the street. Use hätte, könnten and a question inside a request.',
          after: 'Three scenes, three polite sentences. Politeness in German is not about more words. It is about the right verb.',
        },
      },
      { translate: { ask: 'Write in German: I would like a glass of water, please.', accept: ['Ich hätte gern ein Glas Wasser, bitte.', 'ich hätte gerne ein glas wasser, bitte', 'ich hätte gern ein glas wasser bitte', 'ich hätte gerne ein glas wasser bitte', 'ich hätte bitte ein glas wasser', 'ich haette gern ein glas wasser, bitte', 'ich haette gerne ein glas wasser, bitte'], hint: 'ich hätte gern …' } },
      { translate: { ask: 'Write in German, formally: Could you help me, please?', accept: ['Könnten Sie mir bitte helfen?', 'würden sie mir bitte helfen', 'könnten sie mir helfen bitte', 'bitte, könnten sie mir helfen', 'koennten sie mir bitte helfen', 'wuerden sie mir bitte helfen'], hint: 'könnten Sie mir …' } },
      {
        listen: {
          text: 'Könnten Sie das bitte wiederholen?',
          ask: 'What is the speaker asking?',
          replies: ['Could you open that, please?', 'Could you pay, please?', 'Could you repeat that, please?'],
          right: 2,
          why: 'Wiederholen means to repeat. Könnten Sie das bitte wiederholen is what you say when you did not catch something.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how do hätte, könnte and würde make German polite, and where does the verb go in a question inside a request?',
          look: ['polite', 'infinitive', 'end', 'wo'],
          model: 'Hätte, könnte and würde soften a request into something polite. The infinitive goes to the end, and in a question inside a request the verb goes last.',
        },
      },
      { pause: 'Fragen? Any questions about polite German? Ask me. Hold V to talk, or type it.' },
      { say: 'Try it in real life this week. A café, a shop, a stranger on the street. The polite forms feel strange for a day, and natural by the end of the week.' },
    ],
    recap: [
      'Ich hätte gern … and Hätten Sie …? are how you order and ask in shops, cafés and hotels.',
      'Könnten Sie … and Würden Sie … plus bitte and an infinitive at the end make a polite request.',
      'A polite question wraps the question: Könnten Sie mir sagen, wo der Bahnhof ist? The verb goes last.',
      'Leider and Es tut mir leid soften a no. Natürlich, gern is a warm yes.',
    ],
    words: [
      { term: 'ich hätte gern', means: 'I would like', say: 'ihh HET-uh gairn' },
      { term: 'könnten Sie', means: 'could you (formal)', say: 'KUHN-ten zee' },
      { term: 'würden Sie', means: 'would you (formal)', say: 'VEWR-den zee' },
      { term: 'Wäre das möglich?', means: 'would that be possible?', say: 'WAIR-uh dahs MUHG-lihh' },
      { term: 'natürlich', means: 'of course', say: 'nah-TEWR-lihh' },
      { term: 'selbstverständlich', means: 'certainly, of course', say: 'zelbst-fair-SHTEND-lihh' },
      { term: 'einen Moment, bitte', means: 'one moment, please', say: 'INE-en moh-MENT BIT-uh' },
      { term: 'es tut mir leid', means: 'I am sorry', say: 'ess toot meer LITE' },
      { term: 'leider', means: 'unfortunately', say: 'LY-duh' },
      { term: 'Entschuldigen Sie', means: 'excuse me (formal)', say: 'ent-SHOOL-dee-gen zee' },
      { term: 'wiederholen', means: 'to repeat', say: 'vee-duh-HOH-len' },
      { term: 'das Zimmer', means: 'the room', say: 'dahs TSIM-uh' },
    ],
    homework: {
      deed: 'Ask for something in German three ways, out loud',
      how: 'Pick three real things you might ask for, such as a coffee, a seat, or directions. For each, write the request in the politest form: Ich hätte gern …, Könnten Sie …, and Könnten Sie mir sagen, wo/wann …. Check that the verb is last in the question inside the request. Say each aloud, and imagine the answer.',
      link: 'https://learngerman.dw.com',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'germ202-4',
    title: 'Wenn ich Zeit hätte…: wishes, feelings and if',
    minutes: 14,
    goals: [
      'Say the difference between a real wenn and a what-if wenn',
      'Express a wish with ich wäre gern and ich wünschte',
      'Name your feelings and what they are about',
    ],
    steps: [
      {
        say: 'Guten Tag! Today the most human lesson of the course: what you wish for, what you would do, and how you feel.',
        board: {
          title: 'GERM 202 · Lesson 4: Wenn ich Zeit hätte…',
          lines: [
            'wenn: a real if, and a what-if',
            'Wenn ich … hätte, würde ich …',
            'Wishes: Ich wünschte, ich wäre …',
            'Feelings: ich bin froh, ich fühle mich …',
          ],
        },
      },
      { say: 'German, like English, has two kinds of if. Wenn ich Zeit habe is a real maybe. Wenn ich Zeit hätte is a what-if: I do not have time.' },
      {
        say: 'Look at the three sentences. Notice that wenn sends the verb to the end. And the other clause begins with its verb, as after weil.',
        board: {
          title: 'Real or imaginary?',
          lines: [
            'Wenn es regnet, bleibe ich zu Hause. (real)',
            'Wenn ich Zeit habe, rufe ich dich an. (maybe)',
            'Wenn ich Zeit hätte, würde ich reisen. (what-if)',
            'wenn: verb last · then the main verb comes first',
          ],
        },
      },
      { phrase: { text: 'Wenn ich Zeit hätte, würde ich reisen.', say: 'ven ihh TSITE HET-uh, VEWR-duh ihh RY-zen', means: 'If I had time, I would travel.' } },
      { say: 'The what-if pattern: hätte, wäre or a modal like könnte in the wenn clause. In the other clause, würde plus an infinitive at the end.' },
      {
        say: 'You met würde last lesson. Here are all six forms. Haben, sein and the modals keep their own forms (hätte, wäre, könnte) and skip würde.',
        board: {
          title: 'würde, hätte, wäre',
          lines: [
            'ich würde · du würdest · er würde',
            'wir würden · ihr würdet · sie würden',
            'Wenn ich reich wäre, würde ich reisen.',
            'Wenn ich mehr Zeit hätte, könnte ich mehr lesen.',
          ],
        },
      },
      { speak: { text: 'Wenn ich reich wäre, würde ich reisen.', say: 'ven ihh RYHH WAIR-uh, VEWR-duh ihh RY-zen', means: 'If I were rich, I would travel.' } },
      { say: 'A useful chunk from this: Ich würde gern nach Wien fahren. I would like to go to Vienna. Würde gern plus an infinitive is a wish in one line.' },
      {
        check: {
          ask: 'You do not have time now. How do you say: “If I had time, I would travel”?',
          replies: ['Wenn ich Zeit habe, reise ich.', 'Wenn ich Zeit hätte, würde ich reisen.', 'Wenn ich Zeit hatte, reiste ich.'],
          right: 1,
          why: 'A what-if uses hätte in the wenn clause and würde plus an infinitive in the other. Habe is a real maybe, and hatte is the past.',
        },
      },
      { say: 'In spoken German, würde is the habit for most verbs. In books you will meet shorter forms like ginge and käme. You can read them later.' },
      {
        say: 'Wishes work the same way. Ich wünschte plus hätte, wäre or könnte is a wish that is not true. Ich wünsche mir plus a thing asks for something real.',
        board: {
          title: 'Wishes',
          lines: [
            'Ich wünschte, ich hätte mehr Zeit.',
            'Ich wünschte, ich könnte fliegen.',
            'Ich wäre gern in Italien.',
            'Ich wünsche mir ein Fahrrad. (a real thing)',
          ],
        },
      },
      { phrase: { text: 'Ich wünschte, ich hätte mehr Zeit.', say: 'ihh VEWN-shtuh, ihh HET-uh mair TSITE', means: 'I wish I had more time.' } },
      { phrase: { text: 'Ich wäre gern in Italien.', say: 'ihh WAIR-uh gairn in ee-TAH-lee-en', means: 'I would like to be in Italy.' } },
      {
        check: {
          ask: 'What does “Ich wäre gern in Italien” express?',
          replies: ['I was in Italy', 'I will be in Italy', 'I would like to be in Italy'],
          right: 2,
          why: 'Wäre gern is a wish: I would like to be. It does not say I was or I will be. It says I am not there, and I would like to be.',
        },
      },
      {
        say: 'A different if: ob. It means whether, and it makes a yes-or-no question part of a sentence. Ich weiß nicht, ob er kommt. I don’t know if he is coming.',
        board: {
          title: 'wenn or ob?',
          lines: [
            'wenn = if, when: Wenn du Zeit hast, …',
            'ob = whether: Ich weiß nicht, ob du Zeit hast.',
            'Ob, like dass and weil: verb last.',
          ],
        },
      },
      {
        check: {
          ask: 'Fill the gap: “Ich weiß nicht, ___ er heute kommt.” (whether)',
          replies: ['wenn', 'dass', 'ob'],
          right: 2,
          why: 'Ob means whether and introduces an indirect yes or no question. Wenn means if or when, and dass means that.',
        },
      },
      {
        say: 'And feelings. You can say how you are with sein plus an adjective, or sich fühlen. Some feelings have a preposition that says what they are about.',
        board: {
          title: 'Feelings',
          lines: [
            'Ich bin froh · traurig · müde · nervös',
            'Ich fühle mich gut · schlecht · einsam.',
            'Ich bin stolz auf dich. (auf + accusative)',
            'Ich ärgere mich über den Lärm.',
            'Ich habe Angst vor Spinnen. (vor + dative)',
          ],
        },
      },
      { say: 'Watch out for temperature. Mir ist kalt means I am cold. Ich bin kalt would mean you are a cold person. The one who feels it takes the dative: mir.' },
      { phrase: { text: 'Ich fühle mich gut.', say: 'ihh FEW-luh mihh GOOT', means: 'I feel good.' } },
      { speak: { text: 'Ich bin stolz auf dich.', say: 'ihh bin SHTOLTS owf DIHH', means: 'I am proud of you.' } },
      { speak: { text: 'Ich habe Angst vor Spinnen.', say: 'ihh HAH-buh AHNGST for SHPIN-en', means: 'I am afraid of spiders.' } },
      {
        lab: {
          title: 'What would you do?',
          at: 2,
          intro: 'Come sit at the Stammtisch. Uwe loves what-if questions, and he will ask you one. Answer it in German.',
          steps: [
            { do: 'Hear Uwe’s question', see: 'Uwe asks: “Was würdest du machen, wenn du ein Jahr frei hättest?” The question word is first, würdest second, and the infinitive machen closes it.' },
            {
              do: 'Answer with wenn',
              ask: 'Which answer is correct?',
              replies: ['Wenn ich hätte ein Jahr frei, würde ich reisen.', 'Wenn ich ein Jahr frei hätte, würde ich reisen.', 'Wenn ich ein Jahr frei habe, würde ich reisen.'],
              right: 1,
              why: 'A what-if has hätte last in the wenn clause, then würde ich plus an infinitive. The mixed version with habe does not match würde.',
            },
            { do: 'Hear Uwe’s wish', see: 'Uwe sighs: “Ich wünschte, ich hätte mehr Zeit für Freunde.” A wish that is not true: he does not have the time. Hätte shows it is only a wish.' },
            {
              do: 'Cheer him on',
              ask: 'Uwe says he finished a marathon. You say “Ich bin stolz auf dich.” What did you tell him?',
              replies: ['I am proud of you.', 'I am angry at you.', 'I am afraid of you.'],
              right: 0,
              why: 'Stolz auf dich means proud of you. Auf plus accusative tells what the pride is about.',
            },
            { do: 'Hear Uwe’s thanks', see: 'Uwe smiles: “Danke! Ich freue mich, dass du da bist.” Ich freue mich, dass … means I am glad that. A feeling plus a dass clause, with the verb last.' },
          ],
          record: 'Write your own what-if: Wenn ich … hätte, würde ich … Then add a wish with Ich wünschte.',
          after: 'Wishes and feelings: this is where German stops being a textbook and starts being yours.',
        },
      },
      { translate: { ask: 'Write in German: If I had time, I would travel.', accept: ['Wenn ich Zeit hätte, würde ich reisen.', 'ich würde reisen, wenn ich zeit hätte', 'wenn ich zeit haette, wuerde ich reisen'], hint: 'wenn ich … hätte, würde ich …' } },
      { translate: { ask: 'Write in German: I wish I could fly.', accept: ['Ich wünschte, ich könnte fliegen.', 'ich wuenschte, ich koennte fliegen'], hint: 'ich wünschte, ich …' } },
      {
        listen: {
          text: 'Wenn ich reich wäre, würde ich reisen.',
          ask: 'What is the speaker saying?',
          replies: ['He is rich and will travel', 'He is not rich, but imagines traveling', 'He traveled when he was rich'],
          right: 1,
          why: 'Wäre and würde signal a what-if. The speaker is not rich now, but imagines it: If I were rich, I would travel.',
        },
      },
      {
        note: {
          prompt: 'Write three what-if sentences about your own life, each with wenn and würde, in your own words.',
          example: 'Wenn ich mehr Geld hätte, würde ich nach Wien fahren.',
        },
      },
      { pause: 'Fragen? Any questions about what-ifs, wishes or feelings? Ask me. Hold V to talk, or type it.' },
      { say: 'That is the end of the class. You can give an opinion, make a plan, ask politely and dream out loud. That is a real conversation. Gut gemacht!' },
    ],
    recap: [
      'Wenn ich Zeit habe is a real maybe. Wenn ich Zeit hätte, würde ich … is a what-if.',
      'Wishes: Ich wünschte, ich hätte / wäre / könnte …, or Ich wäre gern … for a simple wish.',
      'Ob means whether: Ich weiß nicht, ob er kommt. Wenn means if or when.',
      'Feelings: Ich fühle mich …, stolz auf + accusative, Angst vor + dative, Mir ist kalt.',
    ],
    words: [
      { term: 'wenn', means: 'if, when', say: 'VEN' },
      { term: 'ob', means: 'whether, if', say: 'OP' },
      { term: 'ich wäre', means: 'I would be', say: 'ihh WAIR-uh' },
      { term: 'ich hätte', means: 'I would have', say: 'ihh HET-uh' },
      { term: 'ich würde', means: 'I would', say: 'ihh VEWR-duh' },
      { term: 'ich wünschte', means: 'I wish', say: 'ihh VEWN-shtuh' },
      { term: 'ich fühle mich', means: 'I feel', say: 'ihh FEW-luh mihh' },
      { term: 'froh', means: 'glad, happy', say: 'FROH' },
      { term: 'traurig', means: 'sad', say: 'TROW-rihh' },
      { term: 'stolz auf', means: 'proud of', say: 'SHTOLTS owf' },
      { term: 'die Angst', means: 'fear, anxiety', say: 'dee AHNGST' },
      { term: 'ich ärgere mich', means: 'I am annoyed', say: 'ihh AIR-guh-ruh mihh' },
      { term: 'nervös', means: 'nervous', say: 'nair-VUHS' },
    ],
    homework: {
      deed: 'Write five what-ifs and three feelings in German and say them',
      how: 'Write five sentences that start with Wenn ich … hätte / wäre / könnte, würde ich …. Then add one wish with Ich wünschte, and three feelings with Ich bin … or Ich fühle mich …, each with a reason. Check the verb is last in the wenn clause, then read everything aloud.',
      link: 'https://learngerman.dw.com',
    },
  },
  {
    "id": "germ202-5",
    "title": "Zehn Meinungen: dass and weil until they are easy",
    "minutes": 14,
    "goals": [
      "Give an opinion and a reason in one pass, with the verb last",
      "Fix the three usual verb mistakes after dass and weil",
      "Check your own sentences with a three-point test"
    ],
    "steps": [
      {
        "say": "Guten Tag! Unit 2 starts today, and it is all practice. You know the pieces from unit 1. Now you use them on longer sentences until they feel easy.",
        "board": {
          "title": "GERM 202 · Lesson 5: Zehn Meinungen",
          "lines": [
            "Practice: opinions with reasons, in a row",
            "Longer clauses: a modal, the Perfekt",
            "Three mistakes and how to catch them",
            "A three-point check of your own work"
          ]
        }
      },
      {
        "say": "First, one worked case. Ben talks about his city. Read each sentence and find the verb at the end of the small clause.",
        "board": {
          "title": "Bens Meinung",
          "lines": [
            "Ich finde, dass Hamburg eine schöne Stadt ist.",
            "Ich denke, dass man dort viel machen kann.",
            "Ich bleibe, weil ich hier Freunde gefunden habe.",
            "Ich ziehe nicht um, weil ich hier arbeiten muss."
          ]
        }
      },
      {
        "phrase": {
          "text": "Ich finde, dass Hamburg eine schöne Stadt ist.",
          "say": "ihh FIN-duh dahs HAHM-boorg EYE-nuh SHUH-nuh SHTAHT ist",
          "means": "I think Hamburg is a beautiful city."
        }
      },
      {
        "say": "Look at the last word of each clause: ist, kann, habe, muss. In a dass clause or a weil clause, the conjugated verb always closes it."
      },
      {
        "say": "Two verbs at the end? The conjugated one goes last: gefunden habe, arbeiten muss. The helper or modal has the final word."
      },
      {
        "phrase": {
          "text": "Ich denke, dass man dort viel machen kann.",
          "say": "ihh DENK-uh dahs mahn dort feel MAH-khen kahn",
          "means": "I think you can do a lot there."
        }
      },
      {
        "check": {
          "ask": "Which sentence is right? (I think that Anna has found a new job.)",
          "replies": [
            "Ich denke, dass Anna hat eine neue Arbeit gefunden.",
            "Ich denke, dass Anna eine neue Arbeit hat gefunden.",
            "Ich denke, dass Anna eine neue Arbeit gefunden hat."
          ],
          "right": 2,
          "why": "In the dass clause the conjugated verb goes to the very end: gefunden hat. Hat is the last word, and the participle stands just before it."
        }
      },
      {
        "say": "Time and place fit in the middle: dass Anna gestern in Köln eine neue Arbeit gefunden hat. Everything else sits between the little word and the verb."
      },
      {
        "phrase": {
          "text": "Ich finde, dass das Essen hier zu teuer ist.",
          "say": "ihh FIN-duh dahs dahs ESS-en heer tsoo TOY-uh ist",
          "means": "I think the food here is too expensive."
        }
      },
      {
        "speak": {
          "text": "Ich bleibe, weil ich hier Freunde gefunden habe.",
          "say": "ihh BLY-buh vile ihh heer FROYN-duh guh-FOON-den HAH-buh",
          "means": "I am staying because I have found friends here."
        }
      },
      {
        "say": "Now the three mistakes people really make. Number one: keeping the verb second, as English does. Weil ich bin müde sounds wrong in German.",
        "board": {
          "title": "Three mistakes",
          "lines": [
            "1  weil ich bin müde  →  weil ich müde bin",
            "2  dass er muss gehen  →  dass er gehen muss",
            "3  Ich glaube dass  →  Ich glaube, dass",
            "Find the little word, then find the verb."
          ]
        }
      },
      {
        "say": "Number two: with a modal, English says must go. German reverses it in the small clause: gehen muss. The modal is last, the infinitive just before it."
      },
      {
        "say": "Number three: the comma. German writes it every time before dass and weil. If you read aloud, you pause there, so let your ear remind you."
      },
      {
        "check": {
          "ask": "Find the mistake: “Ich glaube, dass er muss heute arbeiten.”",
          "replies": [
            "The comma before dass is missing",
            "Muss belongs at the end: dass er heute arbeiten muss",
            "Dass should be weil here"
          ],
          "right": 1,
          "why": "In a dass clause the modal goes last: dass er heute arbeiten muss. The comma is there, and dass is the right word for an opinion."
        }
      },
      {
        "say": "Now your checking tool. Use it on paper, slowly, for a few weeks. After that it turns into a feeling, and you hear mistakes before you write them.",
        "board": {
          "title": "Three-point check",
          "lines": [
            "1  Is there a comma before dass / weil?",
            "2  Which word is the conjugated verb?",
            "3  Is it the last word of its clause?",
            "If not: move it, and read it aloud."
          ]
        }
      },
      {
        "say": "At the Stammtisch every opinion comes with a reason. Ich finde das gut is a start. Ich finde das gut, weil … is a real conversation."
      },
      {
        "lab": {
          "title": "Uwe asks for your opinions",
          "at": 2,
          "intro": "Come sit at the Stammtisch. Uwe has a few questions for you, and he expects a reason with every answer.",
          "steps": [
            {
              "do": "Hear Uwe’s first question",
              "see": "Uwe asks: “Warum lernst du Deutsch?” Warum asks for a reason, so your answer will have a weil clause with the verb at the end."
            },
            {
              "do": "Answer him with weil",
              "ask": "Which answer is correct? (… because I want to work in Berlin.)",
              "replies": [
                "Ich lerne Deutsch, weil ich in Berlin arbeiten will.",
                "Ich lerne Deutsch, weil ich will in Berlin arbeiten.",
                "Ich lerne Deutsch, weil will ich in Berlin arbeiten."
              ],
              "right": 0,
              "why": "Will is the conjugated verb, so it goes last: weil ich in Berlin arbeiten will. Arbeiten stands just before it."
            },
            {
              "do": "Hear Uwe’s second question",
              "see": "Uwe asks: “Findest du, dass Deutsch schwer ist?” His own question has dass too: the verb ist is at the end of it."
            },
            {
              "do": "Answer with a Perfekt reason",
              "ask": "Which is correct? (I think it is hard because I have been learning it only a year.)",
              "replies": [
                "Ich finde es schwer, weil ich es erst seit einem Jahr lerne.",
                "Ich finde es schwer, weil lerne ich es erst seit einem Jahr.",
                "Ich finde es schwer, weil ich lerne es erst seit einem Jahr."
              ],
              "right": 0,
              "why": "Lerne is the verb of the weil clause, so it goes last. For something still going on, German uses the present with seit: seit einem Jahr lerne."
            },
            {
              "do": "Run the three-point check",
              "see": "Comma before weil: yes. Conjugated verb: lerne. Last word of the clause: yes. Uwe nods and says: “Gut. Noch ein Bier? Ach nein, noch einen Kaffee!”"
            }
          ],
          "record": "Write three opinions with a reason from today’s lab, and run the three-point check on each.",
          "after": "You gave reasons and checked them yourself. That habit matters more than any single rule."
        }
      },
      {
        "translate": {
          "ask": "Write in German: I think that the weather is too cold today.",
          "accept": [
            "Ich finde, dass das Wetter heute zu kalt ist.",
            "ich denke, dass das wetter heute zu kalt ist",
            "ich glaube, dass das wetter heute zu kalt ist",
            "ich finde, dass es heute zu kalt ist"
          ],
          "hint": "ich finde, dass … ist"
        }
      },
      {
        "translate": {
          "ask": "Write in German: I am staying because I have to work.",
          "accept": [
            "Ich bleibe, weil ich arbeiten muss.",
            "ich bleibe hier, weil ich arbeiten muss",
            "ich bleibe zu hause, weil ich arbeiten muss",
            "ich bleibe zu Hause, weil ich arbeiten muss"
          ],
          "hint": "weil ich … muss"
        }
      },
      {
        "listen": {
          "text": "Ich ziehe nicht um, weil ich hier arbeiten muss.",
          "ask": "Why does the speaker not move?",
          "replies": [
            "The rent is too high",
            "The speaker has to work here",
            "The speaker likes the city"
          ],
          "right": 1,
          "why": "Weil ich hier arbeiten muss: because I have to work here. Muss closes the clause. Umziehen means to move house."
        }
      },
      {
        "speak": {
          "text": "Ich glaube, dass er heute arbeiten muss.",
          "say": "ihh GLOW-buh dahs air HOY-tuh AR-by-ten MOOS",
          "means": "I think he has to work today."
        }
      },
      {
        "phrase": {
          "text": "Ich ziehe nicht um, weil ich hier arbeiten muss.",
          "say": "ihh TSEE-uh nihht OOM, vile ihh heer AR-by-ten MOOS",
          "means": "I am not moving because I have to work here."
        }
      },
      {
        "speak": {
          "text": "Ich finde, dass du recht hast.",
          "say": "ihh FIN-duh dahs doo REHHT hahst",
          "means": "I think you are right."
        }
      },
      {
        "say": "You can open with the reason too: Weil ich hier arbeiten muss, ziehe ich nicht um. After the comma the main verb comes first."
      },
      {
        "note": {
          "prompt": "Write your three-point check on a card in your own words and keep it at your desk.",
          "example": "1 comma · 2 verb · 3 last"
        }
      },
      {
        "pause": "Fragen? Is there a kind of clause that still tangles you up? Ask me. Hold V to talk, or type it."
      },
      {
        "say": "For homework, write ten sentences about your own life and run the check on every one. Slow now means fast later."
      }
    ],
    "recap": [
      "The conjugated verb ends every dass and weil clause: …, weil ich hier arbeiten muss.",
      "With a modal or a helper, the modal or helper is the last word and the infinitive or participle stands just before it.",
      "The usual mistakes: the verb left second, a modal in the wrong place, a missing comma.",
      "Check in three points: comma, conjugated verb, last place."
    ],
    "words": [
      {
        "term": "die Stadt",
        "means": "the city",
        "say": "dee SHTAHT"
      },
      {
        "term": "der Freund",
        "means": "the friend",
        "say": "dair FROYNT"
      },
      {
        "term": "umziehen",
        "means": "to move house",
        "say": "OOM-tsee-en"
      },
      {
        "term": "erst",
        "means": "only, not until",
        "say": "AIRST"
      },
      {
        "term": "seit",
        "means": "since, for",
        "say": "ZITE"
      },
      {
        "term": "schwer",
        "means": "hard, heavy",
        "say": "SHVAIR"
      },
      {
        "term": "das Wetter",
        "means": "the weather",
        "say": "dahs VET-uh"
      },
      {
        "term": "heute",
        "means": "today",
        "say": "HOY-tuh"
      },
      {
        "term": "arbeiten",
        "means": "to work",
        "say": "AR-by-ten"
      }
    ],
    "homework": {
      "deed": "Write ten opinions with reasons and check each one",
      "how": "Take a pen and paper. Write ten sentences about your own life: five with Ich finde / Ich denke, dass … and five with weil. Use a modal in three of them and the Perfekt in two. Check every one: comma, conjugated verb, last place. Read all ten aloud and photograph or save the page.",
      "link": "https://learngerman.dw.com"
    }
  },
  {
    "id": "germ202-6",
    "title": "Pläne und Hoffnungen: werden and freuen, practiced",
    "minutes": 13,
    "goals": [
      "Choose between the present with a time word and werden",
      "Say a week of plans and the things you look forward to",
      "Catch the common mistakes with werden and sich freuen"
    ],
    "steps": [
      {
        "say": "Guten Tag! Today you practice the future on a whole week. The question is always the same: present with a time word, or werden?",
        "board": {
          "title": "GERM 202 · Lesson 6: Pläne und Hoffnungen",
          "lines": [
            "A week of plans, said naturally",
            "Present with a time word, or werden?",
            "Sich freuen auf, and the pronoun",
            "The usual mistakes, and a check"
          ]
        }
      },
      {
        "say": "One worked case first. Mia has a busy week. Look at which sentences use the present and which use werden, and why.",
        "board": {
          "title": "Mias Woche",
          "lines": [
            "Am Montag habe ich einen Termin beim Zahnarzt.",
            "Am Mittwoch werde ich meine Oma besuchen.",
            "Am Freitag fahren wir an den See.",
            "Hoffentlich scheint die Sonne.",
            "Ich freue mich auf das Wochenende."
          ]
        }
      },
      {
        "phrase": {
          "text": "Am Montag habe ich einen Termin beim Zahnarzt.",
          "say": "ahm MOHN-tahk HAH-buh ihh EYE-nen ter-MEEN bime TSAHN-ahrtst",
          "means": "On Monday I have a dentist appointment."
        }
      },
      {
        "say": "A fixed appointment uses the present and a time word. It is the most natural choice. Nobody says: Am Montag werde ich einen Termin haben."
      },
      {
        "phrase": {
          "text": "Am Mittwoch werde ich meine Oma besuchen.",
          "say": "ahm MIT-vokh VAIR-duh ihh MY-nuh OH-mah buh-ZOO-khen",
          "means": "On Wednesday I will visit my grandma."
        }
      },
      {
        "say": "Werden fits when you decide, promise or predict. It sounds a bit firmer. Notice that besuchen stands at the very end, after meine Oma."
      },
      {
        "check": {
          "ask": "Which sentence is correct? (I will visit my grandmother.)",
          "replies": [
            "Ich werde besuchen meine Oma.",
            "Ich werde meine Oma besuchen.",
            "Ich besuchen werde meine Oma."
          ],
          "right": 1,
          "why": "Werden takes second place, and the infinitive goes to the end: Ich werde meine Oma besuchen. This is the first mistake to catch."
        }
      },
      {
        "speak": {
          "text": "Am Freitag fahren wir an den See.",
          "say": "ahm FRY-tahk FAH-ren veer ahn dane ZAY",
          "means": "On Friday we are going to the lake."
        }
      },
      {
        "say": "Mistake two: after a time word the verb stays second. Not Morgen ich fahre, but Morgen fahre ich: time word, verb, subject.",
        "board": {
          "title": "Mistakes with the future",
          "lines": [
            "1  werde besuchen  →  werde … besuchen",
            "2  Morgen ich fahre  →  Morgen fahre ich",
            "3  Ich freue auf  →  Ich freue mich auf",
            "4  freue mich über (a future thing)  →  auf"
          ]
        }
      },
      {
        "say": "Mistake three: sich freuen is reflexive, so the pronoun is not optional. Ich freue mich, du freust dich, wir freuen uns. Say the pronoun every time."
      },
      {
        "check": {
          "ask": "Fill the gap: “Wir freuen ___ auf den Urlaub.”",
          "replies": [
            "uns",
            "mich",
            "sich"
          ],
          "right": 0,
          "why": "Wir goes with uns: wir freuen uns. Mich belongs to ich and sich to er, sie or sie plural."
        }
      },
      {
        "phrase": {
          "text": "Ich freue mich darauf, dich zu sehen.",
          "say": "ihh FROY-uh mihh DAH-rowf, dihh tsoo ZAY-en",
          "means": "I am looking forward to seeing you."
        }
      },
      {
        "say": "With a verb, use darauf plus zu and an infinitive. It is one chunk: Ich freue mich darauf, dich zu sehen. Learn it whole, like a phrase in a song."
      },
      {
        "check": {
          "ask": "Which is the most natural? (Tomorrow at nine I have a meeting.)",
          "replies": [
            "Morgen um neun werde ich haben ein Meeting.",
            "Morgen um neun habe ich ein Meeting.",
            "Morgen ich habe um neun ein Meeting."
          ],
          "right": 1,
          "why": "A fixed meeting is the present with a time word, and the verb stays second after Morgen um neun. The werden version also puts haben in the wrong place."
        }
      },
      {
        "speak": {
          "text": "Hoffentlich scheint am Samstag die Sonne.",
          "say": "HOF-ent-lihh SHINT ahm ZAHMS-tahk dee ZON-uh",
          "means": "Hopefully the sun will shine on Saturday."
        }
      },
      {
        "phrase": {
          "text": "Wahrscheinlich wird es am Wochenende regnen.",
          "say": "vahr-SHINE-lihh virt ess ahm VOKH-en-en-duh RAYG-nen",
          "means": "It will probably rain at the weekend."
        }
      },
      {
        "say": "For a prediction like the weather, werden is the natural choice, often with wahrscheinlich. The infinitive regnen is last.",
        "board": {
          "title": "Present or werden?",
          "lines": [
            "Fixed plan with a time word → present",
            "Prediction, promise, decision → werden",
            "Weather and probability → wird … regnen",
            "When unsure, the present is safe"
          ]
        }
      },
      {
        "say": "A rule of thumb: if you could write it in a calendar, use the present. If it is a guess or a promise, use werden."
      },
      {
        "say": "Hoffen works like dass: Ich hoffe, dass es nicht regnet, with the verb last. Hoffentlich is shorter: the verb follows it at once."
      },
      {
        "say": "You can mix both in one breath, and people do: Morgen fahre ich los, und ich werde dich anrufen. Plans in the present, a promise with werden."
      },
      {
        "translate": {
          "ask": "Write in German: Next week I am visiting my grandmother.",
          "accept": [
            "Nächste Woche besuche ich meine Oma.",
            "Nächste Woche werde ich meine Oma besuchen.",
            "nächste woche besuche ich meine großmutter",
            "naechste woche besuche ich meine oma"
          ],
          "hint": "Nächste Woche …"
        }
      },
      {
        "translate": {
          "ask": "Write in German: We are looking forward to the vacation.",
          "accept": [
            "Wir freuen uns auf den Urlaub.",
            "wir freuen uns auf die ferien",
            "wir freuen uns auf den urlaub"
          ],
          "hint": "wir freuen …"
        }
      },
      {
        "listen": {
          "text": "Wahrscheinlich wird es am Wochenende regnen.",
          "ask": "What does the speaker expect?",
          "replies": [
            "Sun at the weekend",
            "Rain at the weekend",
            "Snow on Monday"
          ],
          "right": 1,
          "why": "Wahrscheinlich wird es regnen: it will probably rain. Wahrscheinlich means probably, and wird … regnen is the future."
        }
      },
      {
        "speak": {
          "text": "Am Mittwoch werde ich meine Oma besuchen.",
          "say": "ahm MIT-vokh VAIR-duh ihh MY-nuh OH-mah buh-ZOO-khen",
          "means": "On Wednesday I will visit my grandma."
        }
      },
      {
        "explain": {
          "ask": "In your own words: when do you use the present for the future, and when werden?",
          "look": [
            "present",
            "time word",
            "werden",
            "prediction"
          ],
          "model": "The present with a time word is the everyday choice for fixed plans. Werden is for predictions, promises and firm decisions."
        }
      },
      {
        "pause": "Fragen? Any doubts about werden or freuen? Ask me. Hold V to talk, or type it."
      },
      {
        "say": "Your homework is a real week, written out. Real plans make the best practice, because you will remember them."
      }
    ],
    "recap": [
      "Fixed plans: the present with a time word, and the verb stays second after it.",
      "Werden plus an infinitive at the end: predictions, promises, firm decisions.",
      "Sich freuen auf looks ahead and needs its pronoun: ich freue mich, wir freuen uns.",
      "Ich freue mich darauf, dich zu sehen: one chunk for looking forward to doing something."
    ],
    "words": [
      {
        "term": "der Termin",
        "means": "the appointment",
        "say": "dair ter-MEEN"
      },
      {
        "term": "die Oma",
        "means": "grandma",
        "say": "dee OH-mah"
      },
      {
        "term": "besuchen",
        "means": "to visit",
        "say": "buh-ZOO-khen"
      },
      {
        "term": "der See",
        "means": "the lake (der)",
        "say": "dair ZAY"
      },
      {
        "term": "hoffentlich",
        "means": "hopefully",
        "say": "HOF-ent-lihh"
      },
      {
        "term": "wahrscheinlich",
        "means": "probably",
        "say": "vahr-SHINE-lihh"
      },
      {
        "term": "der Urlaub",
        "means": "the vacation",
        "say": "dair OOR-lowp"
      },
      {
        "term": "darauf",
        "means": "to it, for it",
        "say": "DAH-rowf"
      }
    ],
    "homework": {
      "deed": "Write your own week in German, with five plans",
      "how": "Open your calendar. Choose five things coming up in the next seven days. Write each as a German sentence: three in the present with a time word (Am Dienstag habe ich …) and two with werden (Ich werde …). Add two sentences with Ich freue mich auf … or darauf, … zu …. Read the week aloud and save the page.",
      "link": "https://learngerman.dw.com"
    }
  },
  {
    "id": "germ202-7",
    "title": "Höflich bleiben: hätte, könnte and würde in real requests",
    "minutes": 14,
    "goals": [
      "Turn a blunt request into a polite one without changing what you want",
      "Keep the infinitive at the end after könnten and würden",
      "Ask a polite indirect question and choose du or Sie"
    ],
    "steps": [
      {
        "say": "Guten Tag! In unit 1 you met the polite forms. Today you use them in real requests until the right form comes first, before the blunt one.",
        "board": {
          "title": "GERM 202 · Lesson 7: Höflich bleiben",
          "lines": [
            "From blunt to polite: three steps",
            "Infinitive at the end",
            "Indirect questions with ob and wo",
            "Du or Sie, and the polite answer"
          ]
        }
      },
      {
        "say": "One worked case. Here is a blunt sentence and its polite version side by side. The polite one is longer, and every extra word has a job.",
        "board": {
          "title": "Blunt → polite",
          "lines": [
            "Ich will zwei Brötchen.",
            "Ich hätte gern zwei Brötchen.",
            "Gib mir das Salz!",
            "Könnten Sie mir bitte das Salz geben?"
          ]
        }
      },
      {
        "phrase": {
          "text": "Ich hätte gern zwei Brötchen.",
          "say": "ihh HET-uh gairn tsvy BRUHT-hhen",
          "means": "I would like two rolls."
        }
      },
      {
        "say": "Step one: replace ich will with ich möchte or ich hätte gern, and add bitte. Three small changes, and the sentence sounds friendly."
      },
      {
        "phrase": {
          "text": "Könnten Sie mir bitte das Salz geben?",
          "say": "KUHN-ten zee meer BIT-uh dahs ZAHLTS GAY-ben",
          "means": "Could you please pass me the salt?"
        }
      },
      {
        "say": "Step two: turn the command into a question with könnten Sie. The main verb, geben, goes to the end as an infinitive."
      },
      {
        "say": "Politeness also lives in small words: bitte, gern, vielleicht, mal. One softener is enough. Three in a row sound nervous.",
        "board": {
          "title": "Small softeners",
          "lines": [
            "bitte · gern · vielleicht · mal",
            "Hätten Sie vielleicht einen Moment Zeit?",
            "Könnten Sie mir bitte helfen?",
            "One softener is enough"
          ]
        }
      },
      {
        "phrase": {
          "text": "Natürlich, sehr gern!",
          "say": "nah-TEWR-lihh, zair GAIRN",
          "means": "Of course, gladly!"
        }
      },
      {
        "say": "Answering is polite too. Natürlich, gern and kein Problem are the usual replies. A bare Ja can sound cold, so add one of these."
      },
      {
        "check": {
          "ask": "Which request is correct? (Could you please open the window?)",
          "replies": [
            "Könnten Sie bitte öffnen das Fenster?",
            "Könnten Sie bitte das Fenster öffnen?",
            "Könnten öffnen Sie bitte das Fenster?"
          ],
          "right": 1,
          "why": "Könnten Sie stays near the front, and the infinitive öffnen goes to the end: Könnten Sie bitte das Fenster öffnen?"
        }
      },
      {
        "say": "Sie goes with strangers, older people, and anyone at work until they offer du. If you are unsure, use Sie. Nobody minds a Sie."
      },
      {
        "speak": {
          "text": "Entschuldigung, könnten Sie mir helfen?",
          "say": "ent-SHOOL-dee-goong, KUHN-ten zee meer HEL-fen",
          "means": "Excuse me, could you help me?"
        }
      },
      {
        "speak": {
          "text": "Würden Sie bitte das Fenster öffnen?",
          "say": "VEWR-den zee BIT-uh dahs FENS-tuh UHF-nen",
          "means": "Would you please open the window?"
        }
      },
      {
        "say": "Step three: würden Sie plus an infinitive says the same thing. Könnten asks if it is possible, würden if you are willing, but both sound polite.",
        "board": {
          "title": "The usual mistakes",
          "lines": [
            "1  Könnten Sie bitte öffnen das Fenster?",
            "2  Ich will … (to a stranger)",
            "3  …, wo ist die Post? (inside a request)",
            "4  Könnten Sie (to a friend) → Könntest du"
          ]
        }
      },
      {
        "say": "Mistake three: after a polite opener, a question word sends the verb last. Not wo ist die Post, but wo die Post ist. This is the indirect question."
      },
      {
        "phrase": {
          "text": "Wissen Sie, ob der Zug pünktlich ankommt?",
          "say": "VIS-en zee, op dair TSOOG PEWNKT-lihh AHN-komt",
          "means": "Do you know whether the train arrives on time?"
        }
      },
      {
        "say": "Wissen Sie is a yes or no question, so use ob. Ankommt goes last, and a separable verb is not split in an ob clause: it stays in one piece."
      },
      {
        "check": {
          "ask": "Fill the gap: “Könnten Sie mir sagen, ___ der Bahnhof ist?”",
          "replies": [
            "dass",
            "wo",
            "weil"
          ],
          "right": 1,
          "why": "Wo, where, begins the indirect question, and ist goes to the end. Dass means that and weil means because, neither of which asks a question."
        }
      },
      {
        "lab": {
          "title": "Blunt to polite at the counter",
          "at": 0,
          "intro": "Come to the demonstration table. Three little scenes are set out. In each, someone is blunt and you make it polite.",
          "steps": [
            {
              "do": "Scene one: the bakery",
              "ask": "The customer says: “Ich will zwei Brötchen.” Which is the polite version?",
              "replies": [
                "Ich hätte gern zwei Brötchen, bitte.",
                "Zwei Brötchen, schnell!",
                "Ich habe zwei Brötchen."
              ],
              "right": 0,
              "why": "Ich hätte gern … bitte is the polite way to order. The other two are rude or mean something else."
            },
            {
              "do": "Scene two: asking a stranger",
              "ask": "A tourist wants the time. Which is polite and correct?",
              "replies": [
                "Könnten Sie mir sagen, wie spät es ist?",
                "Wie spät ist es, sagen Sie!",
                "Könnten Sie mir sagen, wie spät ist es?"
              ],
              "right": 0,
              "why": "After wie the verb goes last in an indirect question: wie spät es ist. The third reply keeps the verb in second place."
            },
            {
              "do": "Scene three: to a friend",
              "ask": "You ask a friend to help you carry a box. Which is natural?",
              "replies": [
                "Könntest du mir kurz helfen?",
                "Könnten Sie mir kurz helfen?",
                "Würden Sie mir kurz helfen, du?"
              ],
              "right": 0,
              "why": "With a friend, du is natural: könntest du. Könnten Sie is for strangers and formal talk."
            },
            {
              "do": "Say them all in order",
              "see": "You say the three requests in a row. The baker smiles, the stranger smiles and so does your friend. Polite German is not slow. It is just a few words longer."
            }
          ],
          "record": "Write one blunt sentence you might say in English and turn it into polite German.",
          "after": "Three polite requests, three smiles. That is how it goes in a real shop."
        }
      },
      {
        "translate": {
          "ask": "Write in German: Could you tell me where the station is?",
          "accept": [
            "Könnten Sie mir sagen, wo der Bahnhof ist?",
            "könnten sie mir sagen, wo der bahnhof ist",
            "können sie mir sagen, wo der bahnhof ist"
          ],
          "hint": "Könnten Sie mir sagen, wo …"
        }
      },
      {
        "translate": {
          "ask": "Write in German: Would you please open the window?",
          "accept": [
            "Würden Sie bitte das Fenster öffnen?",
            "würden sie bitte das fenster öffnen",
            "könnten sie bitte das fenster öffnen",
            "würden sie das fenster bitte öffnen"
          ],
          "hint": "Würden Sie bitte …"
        }
      },
      {
        "listen": {
          "text": "Hätten Sie vielleicht einen Moment Zeit?",
          "ask": "What does the speaker want?",
          "replies": [
            "A moment of the listener’s time",
            "A table for two",
            "The way to the station"
          ],
          "right": 0,
          "why": "Hätten Sie vielleicht einen Moment Zeit? means: would you perhaps have a moment? Vielleicht makes it even softer."
        }
      },
      {
        "speak": {
          "text": "Könntest du mir kurz helfen?",
          "say": "KUHN-test doo meer KOORTS HEL-fen",
          "means": "Could you help me for a moment?"
        }
      },
      {
        "say": "Politeness frames the request: a greeting, the request, danke, and at the end Schönen Tag noch! Learn the frame once and reuse it."
      },
      {
        "note": {
          "prompt": "Write two blunt English requests you make in a day and turn each into polite German.",
          "example": "Give me the menu → Könnten Sie mir bitte die Speisekarte bringen?"
        }
      },
      {
        "pause": "Fragen? Is it still hard to tell könnten from würden? Ask me. Hold V to talk, or type it."
      },
      {
        "say": "Your homework is a real polite request. Practice only counts if it leaves your desk, so choose a real person."
      }
    ],
    "recap": [
      "Ich hätte gern … or ich möchte … plus bitte replaces ich will in shops, cafés and offices.",
      "Könnten Sie / Würden Sie plus bitte: the infinitive goes to the very end.",
      "After wo, wie or ob inside a polite request, the verb goes last: …, wo der Bahnhof ist.",
      "With a friend use du: könntest du. With a stranger use Sie: könnten Sie."
    ],
    "words": [
      {
        "term": "hätte gern",
        "means": "would like",
        "say": "HET-uh GAIRN"
      },
      {
        "term": "könnten",
        "means": "could (polite)",
        "say": "KUHN-ten"
      },
      {
        "term": "würden",
        "means": "would (polite)",
        "say": "VEWR-den"
      },
      {
        "term": "bitte",
        "means": "please",
        "say": "BIT-uh"
      },
      {
        "term": "das Salz",
        "means": "the salt",
        "say": "dahs ZAHLTS"
      },
      {
        "term": "das Fenster",
        "means": "the window",
        "say": "dahs FENS-tuh"
      },
      {
        "term": "der Moment",
        "means": "the moment",
        "say": "dair moh-MENT"
      },
      {
        "term": "ob",
        "means": "whether",
        "say": "OP"
      },
      {
        "term": "pünktlich",
        "means": "on time",
        "say": "PEWNKT-lihh"
      }
    ],
    "homework": {
      "deed": "Write five polite requests and use two in real life",
      "how": "Write five requests in German for situations you really meet: ordering, asking directions, asking a favor, asking for repeat, asking for help. Use hätte gern twice, könnten Sie twice, würden Sie once. Check that infinitives are last. Then use two of them with a real German speaker, a teacher or a recording of yourself, and note how it went.",
      "link": "https://learngerman.dw.com"
    }
  },
  {
    "id": "germ202-8",
    "title": "Wenn ich…: wishes, advice and a mixed round",
    "minutes": 14,
    "goals": [
      "Build a what-if sentence with hätte or wäre and würde",
      "Give advice with an deiner Stelle würde ich",
      "Mix all four skills in one short paragraph"
    ],
    "steps": [
      {
        "say": "Guten Tag! Today you practice the what-if, and then you put all four skills of the class into one short piece. This is the lesson before the job unit.",
        "board": {
          "title": "GERM 202 · Lesson 8: Wenn ich…",
          "lines": [
            "What-ifs: hätte, wäre, würde",
            "Wishes and advice",
            "Wenn, ob and dass: three little words",
            "One paragraph with everything"
          ]
        }
      },
      {
        "say": "One worked case. Jana dreams a little. Look at the pattern: wenn plus hätte or wäre in the first clause, würde plus an infinitive in the second.",
        "board": {
          "title": "Janas Wünsche",
          "lines": [
            "Wenn ich mehr Zeit hätte, würde ich mehr lesen.",
            "Wenn ich reich wäre, würde ich reisen.",
            "Ich wünschte, ich hätte ein Haus am Meer.",
            "An deiner Stelle würde ich früher schlafen."
          ]
        }
      },
      {
        "phrase": {
          "text": "Wenn ich mehr Zeit hätte, würde ich mehr lesen.",
          "say": "ven ihh mair TSITE HET-uh, VEWR-duh ihh mair LAY-zen",
          "means": "If I had more time, I would read more."
        }
      },
      {
        "say": "The wenn clause fills first place, so würde comes next, then ich, and the infinitive lesen goes last. The comma sits between the clauses."
      },
      {
        "phrase": {
          "text": "Wenn ich reich wäre, würde ich reisen.",
          "say": "ven ihh RYHH VAIR-uh, VEWR-duh ihh RY-zen",
          "means": "If I were rich, I would travel."
        }
      },
      {
        "say": "Use wäre for sein and hätte for haben. Say wäre, not würde sein, because the short form is what people say and it sounds right."
      },
      {
        "say": "Würde sein and würde haben are not wrong, but you hear them rarely. Wäre and hätte are shorter, and they are what you hear in real talk."
      },
      {
        "check": {
          "ask": "Which sentence is correct? (If I had a car, I would drive to the sea.)",
          "replies": [
            "Wenn ich ein Auto habe, würde ich ans Meer fahren.",
            "Wenn ich ein Auto hätte, würde ich ans Meer fahren.",
            "Wenn ich ein Auto hätte, fahren ich ans Meer würde."
          ],
          "right": 1,
          "why": "An unreal if uses hätte in the wenn clause, and würde plus an infinitive after it. Habe would mean a real possibility, a different thing."
        }
      },
      {
        "say": "Hätte and wäre also stand alone: Das wäre schön. That would be nice. They are short, common and always polite.",
        "board": {
          "title": "Wäre and hätte alone",
          "lines": [
            "Das wäre schön.",
            "Das wäre toll!",
            "Wäre das möglich?",
            "Short, common and always polite"
          ]
        }
      },
      {
        "phrase": {
          "text": "Das wäre schön.",
          "say": "dahs VAIR-uh SHUHN",
          "means": "That would be nice."
        }
      },
      {
        "speak": {
          "text": "Wäre das möglich?",
          "say": "VAIR-uh dahs MUHG-lihh",
          "means": "Would that be possible?"
        }
      },
      {
        "speak": {
          "text": "Ich wünschte, ich hätte ein Haus am Meer.",
          "say": "ihh VEWN-shtuh, ihh HET-uh yne HOWS ahm MAIR",
          "means": "I wish I had a house by the sea."
        }
      },
      {
        "say": "Wishes use ich wünschte plus hätte or wäre. Compare: Ich wünschte, ich wäre zu Hause. I wish I were home. It is a feeling, not a plan."
      },
      {
        "say": "Advice has a pattern too: An deiner Stelle würde ich … in your place, I would. It is friendly and never bossy, and it ends with an infinitive.",
        "board": {
          "title": "The usual mistakes",
          "lines": [
            "1  Wenn ich Zeit habe, würde ich … (unreal)",
            "2  Wenn ich würde sein  →  Wenn ich wäre",
            "3  ob  vs  wenn:  ob = whether",
            "4  würde … lesen  with no infinitive last"
          ]
        }
      },
      {
        "check": {
          "ask": "Fill the gap: “Ich weiß nicht, ___ er morgen kommt.” (whether)",
          "replies": [
            "wenn",
            "ob",
            "weil"
          ],
          "right": 1,
          "why": "Ob means whether and starts an indirect yes or no question. Wenn means if or when, and it starts a condition."
        }
      },
      {
        "phrase": {
          "text": "An deiner Stelle würde ich früher schlafen.",
          "say": "ahn DY-nuh SHTEL-uh VEWR-duh ihh FREW-uh SHLAH-fen",
          "means": "In your place I would sleep earlier."
        }
      },
      {
        "lab": {
          "title": "Uwe’s what-ifs",
          "at": 2,
          "intro": "Come to the Stammtisch. Uwe is in a dreaming mood tonight and has a few what-if questions for you.",
          "steps": [
            {
              "do": "Hear Uwe’s question",
              "see": "Uwe asks: “Was würdest du tun, wenn du mehr Zeit hättest?” Würdest du is the du form of würde, and hättest is the du form of hätte."
            },
            {
              "do": "Answer him",
              "ask": "Which answer is correct? (I would learn to play the guitar.)",
              "replies": [
                "Ich würde Gitarre spielen lernen.",
                "Ich würde lernen Gitarre spielen.",
                "Ich würde Gitarre lernen spielen würde."
              ],
              "right": 0,
              "why": "Würde takes second place, and the two infinitives go at the end: Gitarre spielen lernen. Nothing comes after them."
            },
            {
              "do": "Give him some advice",
              "ask": "Uwe is always tired. Which advice is friendly and right?",
              "replies": [
                "An deiner Stelle würde ich mehr schlafen.",
                "Du schlafen mehr!",
                "An deiner Stelle ich würde mehr schlafen."
              ],
              "right": 0,
              "why": "An deiner Stelle fills the first place, so the verb würde comes next, then ich, and the infinitive goes last."
            },
            {
              "do": "Hear Uwe’s wish",
              "see": "Uwe sighs: “Ich wünschte, ich wäre jetzt in Wien.” Wäre is the what-if of sein. He wishes it, but he is not going."
            }
          ],
          "record": "Write what you would do with an extra free day, in two sentences with wenn … hätte and würde.",
          "after": "You made a what-if, and gave advice, without mixing up a single verb."
        }
      },
      {
        "say": "Now the mixed round. A good short paragraph has five jobs: an opinion, a reason, a plan, a request and a what-if. One sentence each is enough.",
        "board": {
          "title": "A paragraph of five jobs",
          "lines": [
            "Ich finde, dass Deutsch Spaß macht.",
            "Ich lerne es, weil ich reisen will.",
            "Nächstes Jahr fahre ich nach Wien.",
            "Könnten Sie mir ein Café zeigen?",
            "Wenn ich Zeit hätte, würde ich bleiben."
          ]
        }
      },
      {
        "say": "Watch the verbs as you read it: macht, will, fahre, zeigen, hätte, bleiben. Each one is where its sentence type puts it. That is the whole class."
      },
      {
        "translate": {
          "ask": "Write in German: If I had more time, I would read more.",
          "accept": [
            "Wenn ich mehr Zeit hätte, würde ich mehr lesen.",
            "wenn ich mehr zeit hätte, würde ich mehr lesen",
            "ich würde mehr lesen, wenn ich mehr zeit hätte"
          ],
          "hint": "Wenn ich … hätte, würde ich …"
        }
      },
      {
        "translate": {
          "ask": "Write in German: I wish I had a house by the sea.",
          "accept": [
            "Ich wünschte, ich hätte ein Haus am Meer.",
            "ich wünschte, ich hätte ein haus am meer",
            "ich wuenschte, ich haette ein haus am meer"
          ],
          "hint": "Ich wünschte, ich …"
        }
      },
      {
        "listen": {
          "text": "Wenn ich reich wäre, würde ich ein Haus am Meer kaufen.",
          "ask": "What would the speaker do if rich?",
          "replies": [
            "Buy a house by the sea",
            "Travel around the world",
            "Stop working at once"
          ],
          "right": 0,
          "why": "Ein Haus am Meer kaufen: buy a house by the sea. Wäre and würde together make the what-if."
        }
      },
      {
        "speak": {
          "text": "Wenn ich reich wäre, würde ich reisen.",
          "say": "ven ihh RYHH VAIR-uh, VEWR-duh ihh RY-zen",
          "means": "If I were rich, I would travel."
        }
      },
      {
        "explain": {
          "ask": "In your own words: how do you build a what-if sentence in German?",
          "look": [
            "wenn",
            "hätte",
            "wäre",
            "würde"
          ],
          "model": "A what-if uses wenn plus hätte or wäre in the first clause, then würde plus an infinitive at the end of the other clause."
        }
      },
      {
        "say": "Mind the person: ich hätte, du hättest, Sie hätten. A what-if verb must match its subject, like any verb. Short sentences are fine German."
      },
      {
        "pause": "Fragen? Is the what-if clear, or does one part still trip you? Ask me. Hold V to talk, or type it."
      },
      {
        "say": "For homework you mix all four skills in one short paragraph. Unit 3 will use every one of them in a real job situation."
      }
    ],
    "recap": [
      "What-if: wenn plus hätte or wäre, then würde plus an infinitive at the end.",
      "Use wäre and hätte, not würde sein or würde haben.",
      "Advice: An deiner Stelle würde ich … A wish: Ich wünschte, ich hätte / wäre …",
      "Ob means whether, wenn means if: ob goes with a question, wenn with a condition."
    ],
    "words": [
      {
        "term": "wenn",
        "means": "if, when",
        "say": "VEN"
      },
      {
        "term": "wäre",
        "means": "would be",
        "say": "VAIR-uh"
      },
      {
        "term": "würde",
        "means": "would",
        "say": "VEWR-duh"
      },
      {
        "term": "ich wünschte",
        "means": "I wish",
        "say": "ihh VEWN-shtuh"
      },
      {
        "term": "die Stelle",
        "means": "the place, the spot",
        "say": "dee SHTEL-uh"
      },
      {
        "term": "reich",
        "means": "rich",
        "say": "RYHH"
      },
      {
        "term": "das Meer",
        "means": "the sea",
        "say": "dahs MAIR"
      },
      {
        "term": "kaufen",
        "means": "to buy",
        "say": "KOW-fen"
      }
    ],
    "homework": {
      "deed": "Write one paragraph that uses all four skills",
      "how": "Write six to eight sentences about a topic you care about, in German. Include: one opinion with dass, one reason with weil, one plan with werden or freuen, one polite request and one what-if with wenn … hätte/wäre and würde. Underline each. Check every verb. Read it aloud once and keep the page, because it is the seed of your project.",
      "link": "https://learngerman.dw.com"
    }
  },
  {
    "id": "germ202-9",
    "title": "Im Meeting: giving your view at work",
    "minutes": 14,
    "goals": [
      "Give an opinion, a reason and a proposal in a team meeting",
      "Take the floor, ask for a repeat and disagree politely",
      "Write a one-line decision for the minutes"
    ],
    "steps": [
      {
        "say": "Guten Tag! Unit 3 is about the job. Every lesson is one real case. Today you are an intern, ein Praktikant, at a small company in Hamburg.",
        "board": {
          "title": "GERM 202 · Lesson 9: Im Meeting",
          "lines": [
            "The case: a team meeting in Hamburg",
            "Opinion, reason, proposal",
            "Taking the floor, asking to repeat",
            "The minutes: das Protokoll"
          ]
        }
      },
      {
        "say": "It is the weekly meeting. Frau Weber leads it. On the agenda, the Tagesordnung, is one point that concerns you: should the Monday meeting move?",
        "board": {
          "title": "Die Tagesordnung",
          "lines": [
            "Punkt 1: Begrüßung",
            "Punkt 2: Termin des Wochenmeetings",
            "Punkt 3: Aufgaben der Woche",
            "Punkt 4: Sonstiges"
          ]
        }
      },
      {
        "phrase": {
          "text": "Was meinen Sie dazu?",
          "say": "vahs MY-nen zee DAH-tsoo",
          "means": "What do you think about that?"
        }
      },
      {
        "say": "Frau Weber asks you that. She says Sie to you and you say Sie to her. Many young teams use du, so listen to what your colleagues do first."
      },
      {
        "say": "A good answer has three parts: your opinion, your reason and your proposal. One clause each. Short and clear is respected in a German meeting.",
        "board": {
          "title": "Ihr Beitrag in drei Teilen",
          "lines": [
            "Meinung: Ich finde, dass Montag schwierig ist.",
            "Grund: …, weil die Lieferung um neun kommt.",
            "Vorschlag: Ich schlage vor, dass wir …",
            "Short, calm, with a reason"
          ]
        }
      },
      {
        "phrase": {
          "text": "Ich finde, dass Montagmorgen schwierig ist.",
          "say": "ihh FIN-duh dahs MOHN-tahk-mor-gen SHVEE-rihh ist",
          "means": "I think Monday morning is difficult."
        }
      },
      {
        "say": "Vorschlagen is separable: ich schlage vor, with vor at the end of its clause, right before the comma. Then dass sends the next verb to the end."
      },
      {
        "phrase": {
          "text": "Ich schlage vor, dass wir das Meeting auf Dienstag verschieben.",
          "say": "ihh SHLAH-guh FOR, dahs veer dahs MEE-ting owf DEENS-tahk fer-SHEE-ben",
          "means": "I suggest that we move the meeting to Tuesday."
        }
      },
      {
        "check": {
          "ask": "Which proposal is correct? (I suggest that we move the meeting.)",
          "replies": [
            "Ich schlage vor, dass wir verschieben das Meeting.",
            "Ich schlage vor, dass wir das Meeting verschieben.",
            "Ich schlage dass wir das Meeting verschieben vor."
          ],
          "right": 1,
          "why": "Vor stays before the comma, and the dass clause ends with its verb: dass wir das Meeting verschieben. Verschieben means to postpone or move a date."
        }
      },
      {
        "say": "To take the floor politely, say Dürfte ich kurz etwas sagen? Dürfte is another polite modal, like könnte. The infinitive sagen goes last.",
        "board": {
          "title": "Das Wort ergreifen",
          "lines": [
            "Dürfte ich kurz etwas sagen?",
            "Darf ich kurz etwas ergänzen?",
            "Könnten Sie das bitte wiederholen?",
            "Das habe ich nicht verstanden."
          ]
        }
      },
      {
        "speak": {
          "text": "Dürfte ich kurz etwas sagen?",
          "say": "DEWR-fuh ihh KOORTS ET-vahs ZAH-gen",
          "means": "May I say something briefly?"
        }
      },
      {
        "say": "Tone matters as much as words. Speak calmly, look at the person, and pause after your proposal so that the others can answer."
      },
      {
        "say": "If you did not understand, say so. At work it is normal and honest. People respect a question much more than a nod you do not mean."
      },
      {
        "phrase": {
          "text": "Das habe ich nicht verstanden.",
          "say": "dahs HAH-buh ihh nihht fer-SHTAHN-den",
          "means": "I did not understand that."
        }
      },
      {
        "say": "To disagree, say Ich sehe das ein bisschen anders, and then give a reason with weil. German meetings value reasons far more than volume."
      },
      {
        "speak": {
          "text": "Ich schlage vor, dass wir das Meeting verschieben.",
          "say": "ihh SHLAH-guh FOR, dahs veer dahs MEE-ting fer-SHEE-ben",
          "means": "I suggest that we move the meeting."
        }
      },
      {
        "say": "Short form among colleagues: Wie bitte? Careful form: Entschuldigung, wie bitte? Both ask for a repeat. Use the careful one with a manager."
      },
      {
        "speak": {
          "text": "Ich sehe das ein bisschen anders.",
          "say": "ihh ZAY-uh dahs yne BIS-khen AHN-ders",
          "means": "I see that a little differently."
        }
      },
      {
        "say": "One rule of the job: company and customer details often stay in the team. Germany values data protection, der Datenschutz. If unsure, ask."
      },
      {
        "check": {
          "ask": "Which reply to a colleague disagrees politely?",
          "replies": [
            "Das ist falsch.",
            "Ich sehe das ein bisschen anders, weil der Termin am Montag früh schwierig ist.",
            "Nein, das geht nicht!"
          ],
          "right": 1,
          "why": "Ich sehe das ein bisschen anders softens the disagreement, and the weil reason keeps it about the problem, not the person."
        }
      },
      {
        "lab": {
          "title": "The team meeting",
          "at": 0,
          "intro": "Come to the demonstration table. A small meeting is set out for you: Frau Weber, two colleagues, and a line for the minutes.",
          "steps": [
            {
              "do": "Hear Frau Weber’s question",
              "see": "Frau Weber says: “Herr Keller, was meinen Sie dazu?” She names you, so it is your turn. Keep your answer to three short parts."
            },
            {
              "do": "Give your contribution",
              "ask": "Which contribution has opinion, reason and proposal in good German?",
              "replies": [
                "Ich finde Montag schlecht. Dienstag.",
                "Ich finde, dass Montag schwierig ist, weil die Lieferung kommt. Ich schlage Dienstag vor.",
                "Montag ich finde schwierig, weil kommt die Lieferung."
              ],
              "right": 1,
              "why": "The second has all three parts, and the verbs ist and kommt close their clauses. The third keeps verbs in the wrong places, and the first gives no reason."
            },
            {
              "do": "Hear a colleague disagree",
              "see": "A colleague says: “Ich sehe das anders. Dienstag ist bei mir schwierig, weil ich dann im Homeoffice bin.” Bin closes the weil clause. His reason is fair."
            },
            {
              "do": "Answer him politely",
              "ask": "Which reply keeps the peace and solves the problem?",
              "replies": [
                "Dann hast du eben Pech.",
                "Nein, Dienstag!",
                "Das verstehe ich. Könnten Sie dann per Videokonferenz teilnehmen?"
              ],
              "right": 2,
              "why": "You acknowledge his reason, then offer a way out with a polite question: könnten Sie … teilnehmen. Teilnehmen goes last as an infinitive."
            },
            {
              "do": "Write the line for the minutes",
              "ask": "Which line belongs in the Protokoll?",
              "replies": [
                "Das Wochenmeeting ab nächster Woche dienstags findet statt.",
                "Das Wochenmeeting statt findet ab nächster Woche dienstags.",
                "Das Wochenmeeting findet ab nächster Woche dienstags statt."
              ],
              "right": 2,
              "why": "Stattfinden is separable: findet … statt. The verb stays second, and statt closes the sentence. Minutes are short and plain."
            }
          ],
          "record": "Write your own contribution in three parts: an opinion, a reason and a proposal.",
          "after": "That is a real contribution. It is clear, it is short and it is polite. Frau Weber writes it in the Protokoll."
        }
      },
      {
        "translate": {
          "ask": "Write in German: I suggest that we move the meeting to Tuesday.",
          "accept": [
            "Ich schlage vor, dass wir das Meeting auf Dienstag verschieben.",
            "ich schlage vor, dass wir den termin auf dienstag verschieben",
            "ich schlage vor, dass wir das treffen auf dienstag verschieben"
          ],
          "hint": "Ich schlage vor, dass wir …"
        }
      },
      {
        "translate": {
          "ask": "Write in German: Could you please repeat that?",
          "accept": [
            "Könnten Sie das bitte wiederholen?",
            "könnten sie das bitte noch einmal sagen",
            "würden sie das bitte wiederholen",
            "könnten sie das bitte noch mal sagen"
          ],
          "hint": "Könnten Sie das bitte …"
        }
      },
      {
        "listen": {
          "text": "Ich sehe das ein bisschen anders, weil der Termin zu früh ist.",
          "ask": "What does the speaker do?",
          "replies": [
            "Agrees and gives a reason",
            "Disagrees politely and gives a reason",
            "Asks the group to repeat a point"
          ],
          "right": 1,
          "why": "Ich sehe das ein bisschen anders is a soft disagreement, and weil der Termin zu früh ist gives the reason, with ist at the end."
        }
      },
      {
        "explain": {
          "ask": "In your own words: what are the three parts of a good contribution in a meeting, and why are they useful?",
          "look": [
            "opinion",
            "reason",
            "proposal",
            "short"
          ],
          "model": "Give your opinion, your reason and your proposal, one clause each. It is easy to follow and it moves the decision forward."
        }
      },
      {
        "pause": "Fragen? About the meeting, or about du and Sie at work? Ask me. Hold V to talk, or type it."
      },
      {
        "say": "Your homework is your own contribution, spoken and saved. Choose a real decision, a small one, from your own life."
      }
    ],
    "recap": [
      "A good contribution in three parts: opinion with dass, reason with weil, proposal with ich schlage vor, dass wir …",
      "Take the floor with Dürfte ich kurz etwas sagen? and ask for a repeat with Könnten Sie das bitte wiederholen?",
      "Disagree softly: Ich sehe das ein bisschen anders, weil …",
      "Minutes are short and plain: Das Wochenmeeting findet ab nächster Woche dienstags statt."
    ],
    "words": [
      {
        "term": "das Meeting",
        "means": "the meeting",
        "say": "dahs MEE-ting"
      },
      {
        "term": "die Tagesordnung",
        "means": "the agenda",
        "say": "dee TAH-ges-ord-noong"
      },
      {
        "term": "das Protokoll",
        "means": "the minutes",
        "say": "dahs proh-toh-KOL"
      },
      {
        "term": "vorschlagen",
        "means": "to suggest",
        "say": "FOR-shlah-gen"
      },
      {
        "term": "verschieben",
        "means": "to postpone, move",
        "say": "fer-SHEE-ben"
      },
      {
        "term": "wiederholen",
        "means": "to repeat",
        "say": "vee-der-HOH-len"
      },
      {
        "term": "stattfinden",
        "means": "to take place",
        "say": "SHTAHT-fin-den"
      },
      {
        "term": "das Homeoffice",
        "means": "working from home",
        "say": "dahs HOHM-of-iss"
      },
      {
        "term": "der Datenschutz",
        "means": "data protection",
        "say": "dair DAH-ten-shoots"
      }
    ],
    "homework": {
      "deed": "Record a 30-second German contribution to a real decision",
      "how": "Choose a small real decision: a time for a study group, a place for dinner, a club meeting. 1) Write three sentences: your opinion with dass, your reason with weil, your proposal with Ich schlage vor, dass wir … 2) Run the three-point check. 3) Record yourself on your phone, calm and clear. 4) Keep the text and the recording together.",
      "link": "https://learngerman.dw.com"
    }
  },
  {
    "id": "germ202-10",
    "title": "E-Mail und Telefon: polite requests at work",
    "minutes": 14,
    "goals": [
      "Write a short formal email with subject, greeting, request and closing",
      "Open a phone call and ask to be put through, spelled out or repeated",
      "Spot the signs of a flat-rental scam"
    ],
    "steps": [
      {
        "say": "Guten Tag! Today the case is a flat. You saw an ad for a two-room flat in Hamburg. You will write an email and then make a phone call.",
        "board": {
          "title": "GERM 202 · Lesson 10: E-Mail und Telefon",
          "lines": [
            "The case: a flat viewing in Hamburg",
            "A formal email, line by line",
            "A phone call: who, why, spell, repeat",
            "Safety: spotting a scam"
          ]
        }
      },
      {
        "say": "A formal email has fixed parts. Learn them once. The Betreff is the subject line, then the Anrede, then your request, then the Gruß and your name.",
        "board": {
          "title": "Die E-Mail",
          "lines": [
            "Betreff: Anfrage zur Wohnungsbesichtigung",
            "Sehr geehrte Frau Schneider,",
            "ich interessiere mich für die Wohnung …",
            "Mit freundlichen Grüßen / Max Keller"
          ]
        }
      },
      {
        "phrase": {
          "text": "Sehr geehrte Frau Schneider,",
          "say": "zair guh-AIR-tuh frow SHNY-der",
          "means": "Dear Ms. Schneider,"
        }
      },
      {
        "say": "Notice the comma after the greeting. The next line starts with a small letter, because it continues the sentence. A man would be: Sehr geehrter Herr."
      },
      {
        "say": "Now the request. Use what you know: könnten Sie, hätte and a wissen Sie, ob … question. Keep each sentence short and put the verb where it belongs.",
        "board": {
          "title": "Die Bitte",
          "lines": [
            "Könnten Sie mir bitte einen Termin anbieten?",
            "Ich hätte am Mittwoch oder Donnerstag Zeit.",
            "Wissen Sie, ob die Wohnung noch frei ist?",
            "Vielen Dank im Voraus."
          ]
        }
      },
      {
        "phrase": {
          "text": "Könnten Sie mir bitte einen Termin anbieten?",
          "say": "KUHN-ten zee meer BIT-uh EYE-nen ter-MEEN AHN-bee-ten",
          "means": "Could you please offer me an appointment?"
        }
      },
      {
        "check": {
          "ask": "Which sentence is correct? (Do you know whether the flat is still free?)",
          "replies": [
            "Wissen Sie, ob die Wohnung noch frei ist?",
            "Wissen Sie, ob ist die Wohnung noch frei?",
            "Wissen Sie, ob die Wohnung noch ist frei?"
          ],
          "right": 0,
          "why": "After ob the verb goes last: ob die Wohnung noch frei ist. This is the indirect question you practiced in lesson 7."
        }
      },
      {
        "say": "If you do not know the name, Sehr geehrte Damen und Herren, is the safe greeting. If you know it, use the name. It shows you took the trouble."
      },
      {
        "say": "Close with Vielen Dank im Voraus, thanks in advance, and then Mit freundlichen Grüßen. Both are standard. Do not add a joke in a first email."
      },
      {
        "say": "Now the phone. At work people usually say their name first: Guten Tag, hier spricht Max Keller. Hallo, ich bin Max is casual..",
        "board": {
          "title": "Am Telefon",
          "lines": [
            "Guten Tag, hier spricht Max Keller.",
            "Ich rufe wegen der Wohnung an.",
            "Könnten Sie mich bitte verbinden?",
            "Könnten Sie das bitte buchstabieren?"
          ]
        }
      },
      {
        "phrase": {
          "text": "Guten Tag, hier spricht Max Keller.",
          "say": "GOO-ten TAHK, heer SHPRIHHT mahks KEL-uh",
          "means": "Good day, this is Max Keller speaking."
        }
      },
      {
        "speak": {
          "text": "Ich rufe wegen der Wohnung an.",
          "say": "ihh ROO-fuh VAY-gen dair VOH-noong AHN",
          "means": "I am calling about the flat."
        }
      },
      {
        "say": "Anrufen is separable: ich rufe … an, with an at the very end. And verbinden means to connect, so Könnten Sie mich verbinden? asks to be put through."
      },
      {
        "say": "On the phone you cannot see lips, so ask without shame: Könnten Sie bitte etwas langsamer sprechen? Slow is not rude. Unclear is worse."
      },
      {
        "speak": {
          "text": "Könnten Sie bitte etwas langsamer sprechen?",
          "say": "KUHN-ten zee BIT-uh ET-vahs LAHNG-zah-mer SHPREH-hhen",
          "means": "Could you please speak a little more slowly?"
        }
      },
      {
        "phrase": {
          "text": "Mein Name ist Keller: K, E, L, L, E, R.",
          "say": "myne NAH-muh ist KEL-uh: KAH, AY, EL, EL, AY, AIR",
          "means": "My name is Keller: K, E, L, L, E, R."
        }
      },
      {
        "say": "Read your email aloud once before you send it. Your ear catches a missing verb that your eye skips, and it takes only a minute."
      },
      {
        "say": "A last safety rule. Flat scams are common online. A real landlord does not ask for money before you have seen the flat and signed a contract."
      },
      {
        "check": {
          "ask": "A stranger writes: “Send the deposit first, then you get the key.” What should you do?",
          "replies": [
            "Pay quickly, before someone else does",
            "Do not pay, and ask for a viewing and a contract first",
            "Send a copy of your passport to prove you are real"
          ],
          "right": 1,
          "why": "Real landlords show the flat and give a contract before any money moves. Pressure to pay fast is the main sign of a scam, and passport copies are valuable to thieves."
        }
      },
      {
        "lab": {
          "title": "Reading the flat ad",
          "at": 1,
          "intro": "Come to the newspaper rack. Frau Seidel has marked a flat ad for you. The words in it are the words of every German rental.",
          "steps": [
            {
              "do": "Read the rent",
              "ask": "The ad says: “Kaltmiete 650 €”. What is the Kaltmiete?",
              "replies": [
                "The rent without heating and running costs",
                "The rent with everything included",
                "The deposit you pay at the start"
              ],
              "right": 0,
              "why": "Kalt means cold here: the basic rent, without the Nebenkosten for heating, water and so on. With them it is the Warmmiete."
            },
            {
              "do": "Read the viewing",
              "ask": "The ad says: “Besichtigung nach Vereinbarung”. What does it mean?",
              "replies": [
                "Viewing every day without notice",
                "Viewing by appointment",
                "No viewing is possible"
              ],
              "right": 1,
              "why": "Nach Vereinbarung means by arrangement: you must ask for a time. That is why your email is a polite request."
            },
            {
              "do": "Ask about costs",
              "ask": "Which question about the running costs is polite and correct?",
              "replies": [
                "Könnten Sie mir sagen, wie hoch die Nebenkosten sind?",
                "Könnten Sie mir sagen, wie hoch sind die Nebenkosten?",
                "Sagen Sie mir die Nebenkosten!"
              ],
              "right": 0,
              "why": "After wie hoch the verb goes last in the indirect question: wie hoch die Nebenkosten sind. The third version is a command."
            },
            {
              "do": "Read the deposit line",
              "see": "The ad says: “Kaution: drei Monatsmieten”. Die Kaution is the deposit, here three months of rent, which is the legal maximum for basic rent in Germany. You pay it only after you have signed a contract."
            }
          ],
          "record": "Write two questions you would ask before renting any flat, with könnten Sie or wissen Sie, ob.",
          "after": "You can read a German rental ad and ask about what is not in it. That is a real, useful skill."
        }
      },
      {
        "translate": {
          "ask": "Write in German: Could you please connect me with Ms. Schneider?",
          "accept": [
            "Könnten Sie mich bitte mit Frau Schneider verbinden?",
            "könnten sie mich bitte mit frau schneider verbinden",
            "würden sie mich bitte mit frau schneider verbinden"
          ],
          "hint": "Könnten Sie mich bitte mit …"
        }
      },
      {
        "translate": {
          "ask": "Write in German: I am calling about the flat.",
          "accept": [
            "Ich rufe wegen der Wohnung an.",
            "ich rufe wegen der wohnung an",
            "ich rufe an wegen der wohnung"
          ],
          "hint": "Ich rufe … an"
        }
      },
      {
        "listen": {
          "text": "Könnten Sie mir bitte einen Termin für Mittwoch anbieten?",
          "ask": "What does the caller want?",
          "replies": [
            "A viewing appointment on Wednesday",
            "A cheaper flat",
            "The landlord’s phone number"
          ],
          "right": 0,
          "why": "Einen Termin für Mittwoch anbieten: to offer an appointment for Wednesday. Anbieten is the infinitive at the end."
        }
      },
      {
        "speak": {
          "text": "Könnten Sie mich bitte verbinden?",
          "say": "KUHN-ten zee mihh BIT-uh fer-BIN-den",
          "means": "Could you please put me through?"
        }
      },
      {
        "note": {
          "prompt": "Write your own short email opening and request in German, using a greeting and one polite sentence.",
          "example": "Sehr geehrte Frau …, ich hätte gern …"
        }
      },
      {
        "pause": "Fragen? About emails, phone calls or the scam rule? Ask me. Hold V to talk, or type it."
      },
      {
        "say": "Your homework is a real email, written and kept as a draft. You do not have to send it, but write it as if you will."
      }
    ],
    "recap": [
      "A formal email has a Betreff, a greeting with a comma, a short request, thanks and Mit freundlichen Grüßen.",
      "On the phone give your name first: Guten Tag, hier spricht … Ask to be connected, to repeat or to spell.",
      "A request can use könnten Sie, hätte gern and wissen Sie, ob …, with the verb last after ob.",
      "Never pay before a viewing and a contract. Pressure to pay fast is a warning sign."
    ],
    "words": [
      {
        "term": "der Betreff",
        "means": "the subject line",
        "say": "dair buh-TREF"
      },
      {
        "term": "die Anrede",
        "means": "the greeting",
        "say": "dee AHN-ray-duh"
      },
      {
        "term": "sehr geehrte",
        "means": "dear (formal, f.)",
        "say": "zair guh-AIR-tuh"
      },
      {
        "term": "die Besichtigung",
        "means": "the viewing",
        "say": "dee buh-ZIHHT-ih-goong"
      },
      {
        "term": "die Kaltmiete",
        "means": "rent without extras",
        "say": "dee KAHLT-mee-tuh"
      },
      {
        "term": "die Nebenkosten",
        "means": "the running costs",
        "say": "dee NAY-ben-kos-ten"
      },
      {
        "term": "die Kaution",
        "means": "the deposit",
        "say": "dee kow-TSYOHN"
      },
      {
        "term": "anrufen",
        "means": "to call",
        "say": "AHN-roo-fen"
      },
      {
        "term": "verbinden",
        "means": "to connect",
        "say": "fer-BIN-den"
      }
    ],
    "homework": {
      "deed": "Write a formal email draft in German about a flat or a course",
      "how": "Choose a real or imagined request: a flat viewing, a language course, a library card. Write the email in a draft: Betreff, Anrede with a comma, two or three short sentences with Könnten Sie … or Ich hätte gern …, one wissen Sie, ob … question, thanks, closing and name. Check the verbs. Save the draft or a screenshot.",
      "link": "https://learngerman.dw.com"
    }
  },
  {
    "id": "germ202-11",
    "title": "Beim Amt: registering your address, exact and formal",
    "minutes": 14,
    "goals": [
      "Say what you need at an office and show what you brought",
      "Read the fields of a German form and fill them in correctly",
      "Ask what is still missing, politely and exactly"
    ],
    "steps": [
      {
        "say": "Guten Tag! Today you have moved into your flat, and now you need to register it. In Germany that is die Anmeldung, at the Bürgeramt.",
        "board": {
          "title": "GERM 202 · Lesson 11: Beim Amt",
          "lines": [
            "The case: registering your address",
            "What to bring, what to say",
            "The form: its words and its order",
            "Asking what is still missing"
          ]
        }
      },
      {
        "say": "In Germany you register within two weeks of moving in. Austria’s Meldezettel has a much shorter deadline. Check your city’s official site."
      },
      {
        "say": "You usually need a few documents. The big one is the Wohnungsgeberbestätigung: a form in which your landlord confirms that you live there.",
        "board": {
          "title": "Was Sie mitbringen",
          "lines": [
            "Ausweis oder Reisepass",
            "Wohnungsgeberbestätigung vom Vermieter",
            "Das ausgefüllte Anmeldeformular",
            "Den Termin, oft online gebucht"
          ]
        }
      },
      {
        "phrase": {
          "text": "Ich habe einen Termin um zehn Uhr.",
          "say": "ihh HAH-buh EYE-nen ter-MEEN oom TSAYN OOR",
          "means": "I have an appointment at ten."
        }
      },
      {
        "say": "At the office you say who you are and why. Short and exact. The officer sees many people a day, and clear words make it fast for both of you."
      },
      {
        "phrase": {
          "text": "Ich möchte mich anmelden.",
          "say": "ihh MUH-hhtuh mihh AHN-mel-den",
          "means": "I would like to register."
        }
      },
      {
        "say": "Anmelden is separable and reflexive: ich melde mich an. Here you use möchte, so the infinitive anmelden stands at the end: ich möchte mich anmelden."
      },
      {
        "phrase": {
          "text": "Ich bin vor zwei Wochen eingezogen.",
          "say": "ihh bin for tsvy VOKH-en YNE-guh-tsoh-gen",
          "means": "I moved in two weeks ago."
        }
      },
      {
        "say": "Eingezogen is the Perfekt of einziehen, to move in, and it takes sein, because it is a change of place. You used the same rule in GERM 201."
      },
      {
        "check": {
          "ask": "Which sentence is correct? (I moved in two weeks ago.)",
          "replies": [
            "Ich habe vor zwei Wochen eingezogen.",
            "Ich bin vor zwei Wochen eingezogen.",
            "Ich bin eingezogen vor zwei Wochen sein."
          ],
          "right": 1,
          "why": "Einziehen is a change of place, so sein is the helper: ich bin eingezogen. Time words stay between the helper and the participle."
        }
      },
      {
        "say": "Now the form. Every German form asks for the same facts in nearly the same words. Learn the ones on the board and every form gets easier.",
        "board": {
          "title": "Das Formular",
          "lines": [
            "Familienname · Vorname",
            "Geburtsdatum · Geburtsort",
            "Staatsangehörigkeit",
            "Anschrift · Datum · Unterschrift"
          ]
        }
      },
      {
        "say": "Dates are written day, month, year, with dots. The postcode, die Postleitzahl, comes before the town. The street comes before its number.",
        "board": {
          "title": "Daten und Adressen",
          "lines": [
            "05.03.1999 = 5 March 1999",
            "Tag · Monat · Jahr",
            "20095 Hamburg: Postleitzahl, dann Stadt",
            "Lindenstraße 12: Straße, dann Nummer"
          ]
        }
      },
      {
        "phrase": {
          "text": "Ich habe meinen Ausweis dabei.",
          "say": "ihh HAH-buh MY-nen OWS-vice dah-BY",
          "means": "I have my ID with me."
        }
      },
      {
        "speak": {
          "text": "Wo finde ich das Formular?",
          "say": "voh FIN-duh ihh dahs for-moo-LAR",
          "means": "Where do I find the form?"
        }
      },
      {
        "speak": {
          "text": "Hier ist meine Wohnungsgeberbestätigung.",
          "say": "heer ist MY-nuh VOH-noongs-gay-ber-buh-SHTAY-tih-goong",
          "means": "Here is my landlord confirmation."
        }
      },
      {
        "say": "Do not say Ich will at an office. Say Ich möchte or Ich hätte gern. Offices are formal, but they are not cold, and polite words open doors."
      },
      {
        "say": "Keep your Meldebescheinigung, the certificate of registration, after the visit. You often need it for a bank account, a phone contract or a job."
      },
      {
        "say": "One more rule. Give your real data only to the office and the people who must have it. Keep copies of what you handed over, and ask if unsure."
      },
      {
        "check": {
          "ask": "Which question is polite and correct?",
          "replies": [
            "Könnten Sie mir sagen, ob ich noch etwas mitbringen muss?",
            "Könnten Sie mir sagen, ob muss ich noch etwas mitbringen?",
            "Sagen Sie, was fehlt!"
          ],
          "right": 0,
          "why": "After ob the verb goes last: ob ich noch etwas mitbringen muss. Mitbringen comes just before the modal muss."
        }
      },
      {
        "lab": {
          "title": "Filling in the form",
          "at": 0,
          "intro": "Come to the demonstration table. A blank registration form lies there, like the one you will meet at the Bürgeramt.",
          "steps": [
            {
              "do": "Write the birth date",
              "ask": "You were born on 5 March 1999. How do you write it on the form?",
              "replies": [
                "05.03.1999",
                "03.05.1999",
                "1999.05.03"
              ],
              "right": 0,
              "why": "German dates run day, month, year: 05.03.1999. In the other order the officer would read the third of May."
            },
            {
              "do": "Write the address",
              "ask": "Which entry belongs in the box called Anschrift?",
              "replies": [
                "Lindenstraße 12, 20095 Hamburg",
                "05.03.1999",
                "Max Keller"
              ],
              "right": 0,
              "why": "Anschrift is the address: street and number, then the postcode and the town. A date or a name belongs in other boxes."
            },
            {
              "do": "Find the signature",
              "ask": "What do you do in the box called Unterschrift?",
              "replies": [
                "Write your date of birth",
                "Sign your name by hand",
                "Stick on a photograph"
              ],
              "right": 1,
              "why": "Die Unterschrift is your signature. Unterschreiben is to sign. Your question at the desk is: Wo muss ich unterschreiben?"
            },
            {
              "do": "Hand it over",
              "see": "You hand over the form, your passport and the Wohnungsgeberbestätigung. The officer checks, stamps and says: “So, Sie sind jetzt angemeldet.” You are registered."
            }
          ],
          "record": "Write the five form words from the board and what each one asks for, in your own words.",
          "after": "You filled in a real German form. Every form after this one will look familiar."
        }
      },
      {
        "translate": {
          "ask": "Write in German: I would like to register.",
          "accept": [
            "Ich möchte mich anmelden.",
            "ich möchte meinen wohnsitz anmelden",
            "ich moechte mich anmelden",
            "ich würde mich gern anmelden"
          ],
          "hint": "Ich möchte mich …"
        }
      },
      {
        "translate": {
          "ask": "Write in German: Could you tell me whether I still need to bring something?",
          "accept": [
            "Könnten Sie mir sagen, ob ich noch etwas mitbringen muss?",
            "könnten sie mir sagen, ob ich noch etwas mitbringen muss",
            "wissen sie, ob ich noch etwas mitbringen muss"
          ],
          "hint": "Könnten Sie mir sagen, ob …"
        }
      },
      {
        "listen": {
          "text": "Sie müssen sich innerhalb von zwei Wochen nach dem Einzug anmelden.",
          "ask": "What must the person do?",
          "replies": [
            "Register within two weeks of moving in",
            "Move out within two weeks",
            "Pay the rent in two weeks"
          ],
          "right": 0,
          "why": "Innerhalb von zwei Wochen nach dem Einzug: within two weeks of moving in. Müssen means must, and anmelden is the infinitive at the end."
        }
      },
      {
        "speak": {
          "text": "Wo muss ich unterschreiben?",
          "say": "voh moos ihh oon-ter-SHRY-ben",
          "means": "Where do I have to sign?"
        }
      },
      {
        "explain": {
          "ask": "In your own words: what do you bring and say when you register an address, and why is it good to be exact?",
          "look": [
            "Wohnungsgeberbestätigung",
            "passport",
            "form",
            "exact"
          ],
          "model": "You bring your ID, the landlord confirmation and the form, and say clearly that you want to register. Exact words make it fast for both sides."
        }
      },
      {
        "pause": "Fragen? About the Anmeldung or the form words? Ask me. Hold V to talk, or type it."
      },
      {
        "say": "Your homework is a checklist and a practice dialogue, in German. You will use them for real the day you need them."
      }
    ],
    "recap": [
      "Say what you need briefly and exactly: Ich habe einen Termin. Ich möchte mich anmelden.",
      "In Germany you register within two weeks of moving in, with ID, the landlord’s confirmation and the form.",
      "Forms ask the same facts in the same words: Familienname, Geburtsdatum, Anschrift, Unterschrift. Dates run day.month.year.",
      "Ask what is missing politely: Könnten Sie mir sagen, ob ich noch etwas mitbringen muss?"
    ],
    "words": [
      {
        "term": "die Anmeldung",
        "means": "the registration",
        "say": "dee AHN-mel-doong"
      },
      {
        "term": "das Bürgeramt",
        "means": "the citizens’ office",
        "say": "dahs BEWR-ger-ahmt"
      },
      {
        "term": "der Ausweis",
        "means": "the ID card",
        "say": "dair OWS-vice"
      },
      {
        "term": "der Reisepass",
        "means": "the passport",
        "say": "dair RY-zuh-pahs"
      },
      {
        "term": "das Formular",
        "means": "the form",
        "say": "dahs for-moo-LAR"
      },
      {
        "term": "die Unterschrift",
        "means": "the signature",
        "say": "dee OON-ter-shrift"
      },
      {
        "term": "die Anschrift",
        "means": "the address",
        "say": "dee AHN-shrift"
      },
      {
        "term": "die Postleitzahl",
        "means": "the postcode",
        "say": "dee POST-lite-tsahl"
      },
      {
        "term": "einziehen",
        "means": "to move in",
        "say": "YNE-tsee-en"
      }
    ],
    "homework": {
      "deed": "Make a German checklist and practice dialogue for an office visit",
      "how": "Pick a real visit you might make: registering, a library card, a bank account. 1) List five things to bring, in German or in German and English. 2) Write a six-line dialogue with Ich habe einen Termin, Ich möchte …, a polite question with ob and a thank-you. 3) Read it aloud twice, once as each person. 4) Save it.",
      "link": "https://learngerman.dw.com"
    }
  },
  {
    "id": "germ202-12",
    "title": "Vorstellungsgespräch: plans, reasons and what-ifs",
    "minutes": 14,
    "goals": [
      "Answer the usual interview questions with weil, werden and würde",
      "Be honest about your level of German and say what you are learning",
      "Write a short thank-you email after the interview"
    ],
    "steps": [
      {
        "say": "Guten Tag! Last case of the unit. You applied for an internship, ein Praktikum, at a company in Munich. Today they invite you to an interview.",
        "board": {
          "title": "GERM 202 · Lesson 12: Vorstellungsgespräch",
          "lines": [
            "The case: an internship interview in Munich",
            "The usual questions",
            "Honest about your German",
            "The thank-you email"
          ]
        }
      },
      {
        "say": "You sent a Lebenslauf, your CV in table form, and an Anschreiben, a cover letter. They may ask for your Zeugnisse, your certificates."
      },
      {
        "say": "Dress neatly, be on time, and say Sie until they offer du. A German interviewer values clear answers, a reason for each, and honesty."
      },
      {
        "say": "Question one is always the same: Erzählen Sie etwas über sich. Tell us about yourself. Answer in three or four short sentences, in the present.",
        "board": {
          "title": "Erzählen Sie etwas über sich",
          "lines": [
            "Ich heiße Max Keller und studiere Informatik.",
            "Ich lerne seit zwei Jahren Deutsch.",
            "Ich interessiere mich für Technik.",
            "Short, true, in the present"
          ]
        }
      },
      {
        "phrase": {
          "text": "Ich heiße Max Keller und studiere Informatik.",
          "say": "ihh HY-suh mahks KEL-uh oont shtoo-DEE-ruh in-for-MAH-tik",
          "means": "My name is Max Keller and I study computer science."
        }
      },
      {
        "say": "Question two: Warum möchten Sie bei uns arbeiten? This asks for a reason, so use weil, and remember the verb goes last in the weil clause."
      },
      {
        "phrase": {
          "text": "Ich möchte bei Ihnen arbeiten, weil ich viel lernen will.",
          "say": "ihh MUH-hhtuh by EE-nen AR-by-ten, vile ihh feel LAIR-nen vill",
          "means": "I want to work with you because I want to learn a lot."
        }
      },
      {
        "check": {
          "ask": "Which answer is correct? (… because I want to learn a lot.)",
          "replies": [
            "… weil ich will viel lernen.",
            "… weil ich viel lernen will.",
            "… weil will ich viel lernen."
          ],
          "right": 1,
          "why": "In a weil clause the conjugated verb goes last: weil ich viel lernen will. This is the habit from lesson 5."
        }
      },
      {
        "say": "Question three: Wo sehen Sie sich in fünf Jahren? It is about the future, so use werden or möchte: In fünf Jahren möchte ich … or werde ich …",
        "board": {
          "title": "Wo sehen Sie sich in fünf Jahren?",
          "lines": [
            "In fünf Jahren möchte ich Projekte leiten.",
            "Ich werde dann gut Deutsch sprechen.",
            "Ich freue mich darauf, viel zu lernen.",
            "Real goals, not big promises"
          ]
        }
      },
      {
        "phrase": {
          "text": "In fünf Jahren möchte ich Projekte leiten.",
          "say": "in fewnf YAR-en MUH-hhtuh ihh pro-YEK-tuh LY-ten",
          "means": "In five years I would like to lead projects."
        }
      },
      {
        "speak": {
          "text": "Ich freue mich darauf, viel zu lernen.",
          "say": "ihh FROY-uh mihh DAH-rowf, feel tsoo LAIR-nen",
          "means": "I am looking forward to learning a lot."
        }
      },
      {
        "say": "Question four tests judgment: Was würden Sie tun, wenn Sie einen Fehler gemacht hätten? Use würde plus infinitive. A real answer beats a clever one."
      },
      {
        "phrase": {
          "text": "Ich würde sofort mein Team informieren.",
          "say": "ihh VEWR-duh zoh-FORT mine TEEM in-for-MEE-ren",
          "means": "I would inform my team at once."
        }
      },
      {
        "say": "Now honesty. If your German is not fluent yet, name your level, like B1, and say how you improve it. They can hear it, and claiming more hurts you.",
        "board": {
          "title": "Ehrlich über Ihr Deutsch",
          "lines": [
            "Mein Deutsch ist auf Niveau B1.",
            "Ich lerne seit zwei Jahren Deutsch.",
            "Ich übe jeden Tag.",
            "Never claim more than you have"
          ]
        }
      },
      {
        "speak": {
          "text": "Mein Deutsch ist noch nicht perfekt, aber ich lerne jeden Tag.",
          "say": "mine DOYTCH ist nokh nihht pair-FEKT, AH-ber ihh LAIR-nuh YAY-den TAHK",
          "means": "My German is not perfect yet, but I learn every day."
        }
      },
      {
        "say": "If you do not understand a question, ask: Könnten Sie die Frage bitte wiederholen? It shows that you listen, and nobody minds."
      },
      {
        "speak": {
          "text": "Könnten Sie die Frage bitte wiederholen?",
          "say": "KUHN-ten zee dee FRAH-guh BIT-uh vee-der-HOH-len",
          "means": "Could you please repeat the question?"
        }
      },
      {
        "say": "At the end they ask: Haben Sie noch Fragen? Always have one. Ich würde gern wissen, wie ein typischer Tag aussieht is a good question."
      },
      {
        "check": {
          "ask": "The interviewer asks: “Haben Sie noch Fragen?” What is the best reply?",
          "replies": [
            "Nein, danke. Alles klar.",
            "Ja, ich würde gern wissen, wie ein typischer Tag im Team aussieht.",
            "Wie viel verdiene ich?"
          ],
          "right": 1,
          "why": "A question about the work shows interest and uses the würde plus gern pattern. Asking about pay first is better kept until they bring it up."
        }
      },
      {
        "lab": {
          "title": "A mock interview with Uwe",
          "at": 2,
          "intro": "Come to the Stammtisch. Uwe plays the interviewer, with a very serious face. He asks, and you answer in German.",
          "steps": [
            {
              "do": "Tell him about yourself",
              "ask": "Uwe says: “Erzählen Sie etwas über sich.” Which opening is good?",
              "replies": [
                "Ich heiße Anna Keller und lerne Deutsch seit einem Jahr.",
                "Ich habe Deutsch lernen gestern.",
                "Mein Name: Anna. Alter: egal."
              ],
              "right": 0,
              "why": "A simple present sentence with your name and one true fact is the right opening. Short and clear."
            },
            {
              "do": "Give your reason",
              "ask": "Uwe asks: “Warum möchten Sie bei uns arbeiten?” Which answer is correct?",
              "replies": [
                "Weil ich möchte viel lernen.",
                "Weil ich viel lernen möchte.",
                "Ich möchte, weil viel lernen."
              ],
              "right": 1,
              "why": "Möchte is the conjugated verb, so it closes the weil clause: weil ich viel lernen möchte."
            },
            {
              "do": "Talk about the future",
              "ask": "Uwe asks: “Wo sehen Sie sich in fünf Jahren?” Which answer is natural?",
              "replies": [
                "In fünf Jahren ich werde Projekte leiten.",
                "In fünf Jahren möchte ich Projekte leiten.",
                "Ich in fünf Jahren Projekte leiten möchte."
              ],
              "right": 1,
              "why": "In fünf Jahren fills first place, so the verb möchte comes second, then ich. Leiten is the infinitive at the end."
            },
            {
              "do": "Hear his verdict",
              "see": "Uwe keeps his serious face for ten seconds, then laughs: “Sehr gut! Sie sind eingestellt. Kaffee?” In a real interview you would shake hands and say danke."
            }
          ],
          "record": "Write two answers of your own: one with weil and one with möchte or werde.",
          "after": "You answered in clear German with reasons and goals. That is what an interviewer wants to hear."
        }
      },
      {
        "translate": {
          "ask": "Write in German: I want to work with you because I want to learn a lot.",
          "accept": [
            "Ich möchte bei Ihnen arbeiten, weil ich viel lernen will.",
            "ich möchte bei ihnen arbeiten, weil ich viel lernen möchte",
            "ich will bei ihnen arbeiten, weil ich viel lernen will"
          ],
          "hint": "Ich möchte bei Ihnen arbeiten, weil …"
        }
      },
      {
        "translate": {
          "ask": "Write in German: I look forward to hearing from you soon.",
          "accept": [
            "Ich freue mich darauf, bald von Ihnen zu hören.",
            "ich freue mich darauf, bald von ihnen zu hören",
            "ich freue mich auf ihre antwort"
          ],
          "hint": "Ich freue mich darauf, …"
        }
      },
      {
        "listen": {
          "text": "Vielen Dank für das nette Gespräch. Ich freue mich auf Ihre Antwort.",
          "ask": "What kind of message is this?",
          "replies": [
            "A thank-you after an interview",
            "A request for a viewing",
            "A complaint about the interview"
          ],
          "right": 0,
          "why": "Vielen Dank für das nette Gespräch thanks them, and ich freue mich auf Ihre Antwort says you look forward to their reply. It is a standard ending."
        }
      },
      {
        "say": "Practice aloud. Interviews are spoken, and an answer you only read in your head falls apart when you open your mouth."
      },
      {
        "note": {
          "prompt": "Write the three questions you would most like to answer well in an interview, in your own words.",
          "example": "Why this job? Where in five years? What would I do if …?"
        }
      },
      {
        "pause": "Fragen? About the interview, the CV or your level of German? Ask me. Hold V to talk, or type it."
      },
      {
        "say": "Your homework is your own interview practice. Say your answers aloud, and write the thank-you email you would send."
      }
    ],
    "recap": [
      "Answer the usual questions with the pattern you know: present for yourself, weil for reasons, möchte or werde for goals, würde for what-ifs.",
      "Be honest about your German and say what you are doing about it. Honesty is respected.",
      "Always have a question at the end: Ich würde gern wissen, …",
      "A thank-you email closes the loop: Vielen Dank für das nette Gespräch. Ich freue mich darauf, bald von Ihnen zu hören."
    ],
    "words": [
      {
        "term": "das Praktikum",
        "means": "the internship",
        "say": "dahs prahk-tee-KOOM"
      },
      {
        "term": "das Vorstellungsgespräch",
        "means": "the job interview",
        "say": "dahs FOR-shtel-oongs-guh-shprayhh"
      },
      {
        "term": "der Lebenslauf",
        "means": "the CV",
        "say": "dair LAY-bens-lowf"
      },
      {
        "term": "das Anschreiben",
        "means": "the cover letter",
        "say": "dahs AHN-shry-ben"
      },
      {
        "term": "das Zeugnis",
        "means": "the certificate",
        "say": "dahs TSOYG-nis"
      },
      {
        "term": "sich bewerben",
        "means": "to apply",
        "say": "zihh buh-VAIR-ben"
      },
      {
        "term": "leiten",
        "means": "to lead",
        "say": "LY-ten"
      },
      {
        "term": "der Fehler",
        "means": "the mistake",
        "say": "dair FAY-ler"
      },
      {
        "term": "ehrlich",
        "means": "honest",
        "say": "AIR-lihh"
      }
    ],
    "homework": {
      "deed": "Practice five interview answers aloud and write a thank-you email",
      "how": "Choose a real job, internship or volunteer role you might apply for. 1) Write five answers in German: about yourself, why this place (weil), your goal (möchte/werde), what you would do if (würde), one question for them. 2) Say them aloud twice and record once. 3) Write the thank-you email. 4) Save the text and the recording.",
      "link": "https://learngerman.dw.com"
    }
  },
  {
    "id": "germ202-13",
    "title": "Plan it: a topic, a listener and four parts",
    "minutes": 14,
    "goals": [
      "Choose a true topic and a real listener for a two-minute talk",
      "Plan the talk in four parts that use this class’s four skills",
      "Make a word list and a checklist you will use later"
    ],
    "steps": [
      {
        "say": "Guten Tag! Unit 4 is your project. Over four lessons you make one real thing: a two-minute talk in German, recorded, checked and sent to a person.",
        "board": {
          "title": "GERM 202 · Lesson 13: Plan it",
          "lines": [
            "The project: a two-minute talk in German",
            "Four lessons: plan, do, check, show",
            "Today: a topic, a listener, four parts",
            "A word list and a checklist"
          ]
        }
      },
      {
        "say": "It is yours to keep. Lesson 13 plans it, 14 makes it, 15 checks and improves it, 16 finishes and shows it. Each homework is that step, done yourself.",
        "board": {
          "title": "Meine Stimme auf Deutsch",
          "lines": [
            "13  Plan: Thema, Zuhörer, vier Teile",
            "14  Do: Text schreiben, erste Aufnahme",
            "15  Check: prüfen, verbessern, zweite Aufnahme",
            "16  Show: abschicken und zeigen"
          ]
        }
      },
      {
        "say": "Choose a topic that is true and that you like: a hobby, your city, a trip, a goal. You will speak about it for two minutes, so it needs opinions."
      },
      {
        "say": "Choose a listener too, a real one: a teacher, a language partner, a German-speaking friend. A real listener makes you careful, and that is the point."
      },
      {
        "say": "Your talk has four parts, one for each skill of this class. Each part is three or four short sentences. Together that is about two minutes.",
        "board": {
          "title": "Die vier Teile",
          "lines": [
            "1  Meinung: Ich finde, dass …, weil …",
            "2  Pläne: Ich werde … / Ich freue mich auf …",
            "3  Bitte: Könnten Sie … / Hätten Sie …",
            "4  Wunsch: Wenn ich …, würde ich …"
          ]
        }
      },
      {
        "say": "Here is Max’s plan for a talk about cycling. Each part has its sentence ready to be filled in. Read it and see how one topic feeds all four.",
        "board": {
          "title": "Beispiel: Radfahren",
          "lines": [
            "Meinung: Radfahren ist gesund, weil man draußen ist.",
            "Pläne: Nächstes Jahr mache ich eine Radtour.",
            "Bitte: Könnten Sie mir einen Radweg zeigen?",
            "Wunsch: Wenn ich Zeit hätte, würde ich mehr fahren."
          ]
        }
      },
      {
        "phrase": {
          "text": "Ich finde, dass Radfahren gesund ist, weil man draußen ist.",
          "say": "ihh FIN-duh dahs RAHD-fah-ren guh-ZOONT ist, vile mahn DROW-sen ist",
          "means": "I think cycling is healthy because you are outside."
        }
      },
      {
        "phrase": {
          "text": "Nächstes Jahr werde ich eine Radtour machen.",
          "say": "NAYHH-stes YAR VAIR-duh ihh EYE-nuh RAHD-toor MAH-khen",
          "means": "Next year I will go on a bike tour."
        }
      },
      {
        "phrase": {
          "text": "Ich habe eine Liste mit zehn Wörtern gemacht.",
          "say": "ihh HAH-buh EYE-nuh LIS-tuh mit TSAYN VUR-tern guh-MAHKHT",
          "means": "I made a list of ten words."
        }
      },
      {
        "phrase": {
          "text": "Mein Zuhörer ist meine Lehrerin.",
          "say": "mine TSOO-huh-rer ist MY-nuh LAIR-uh-rin",
          "means": "My listener is my teacher."
        }
      },
      {
        "speak": {
          "text": "Könnten Sie mir bitte einen guten Radweg zeigen?",
          "say": "KUHN-ten zee meer BIT-uh EYE-nen GOO-ten RAHD-vayk TSY-gen",
          "means": "Could you please show me a good cycle path?"
        }
      },
      {
        "speak": {
          "text": "Wenn ich mehr Zeit hätte, würde ich jeden Tag fahren.",
          "say": "ven ihh mair TSITE HET-uh, VEWR-duh ihh YAY-den TAHK FAH-ren",
          "means": "If I had more time, I would ride every day."
        }
      },
      {
        "speak": {
          "text": "Mein Thema ist Radfahren.",
          "say": "myne TAY-mah ist RAHD-fah-ren",
          "means": "My topic is cycling."
        }
      },
      {
        "say": "Write the first half of each sentence as a stem, now. Stems keep you from freezing at a blank page. Later you only fill in your own words."
      },
      {
        "say": "Make a word list of ten words you need and do not know yet. Look each one up and write down der, die or das. A hobby has its own vocabulary."
      },
      {
        "say": "A checklist for the whole project comes next. You will use it in lesson 15. It is the three-point check plus sound and content.",
        "board": {
          "title": "Meine Checkliste",
          "lines": [
            "Komma vor dass und weil?",
            "Verb am Ende nach dass, weil, ob?",
            "Bei könnten und würden: Infinitiv am Ende?",
            "Wahr, konkret, etwa zwei Minuten?"
          ]
        }
      },
      {
        "say": "A safety word: keep the talk about you and your interests. Leave your address, phone number and other private data out, because you will send it."
      },
      {
        "say": "Pick a length you can really manage. Twelve short sentences said slowly make about two minutes. Better short and clear than long and tangled."
      },
      {
        "check": {
          "ask": "Which topic is the best for a two-minute talk?",
          "replies": [
            "My whole life story",
            "A hobby I like and have opinions about",
            "A subject I know nothing about"
          ],
          "right": 1,
          "why": "You need things to say and reasons to give. A hobby you care about gives you opinions, plans and wishes at once."
        }
      },
      {
        "check": {
          "ask": "Which sentence belongs to part 4, the wish?",
          "replies": [
            "Ich finde, dass Radfahren gesund ist.",
            "Könnten Sie mir helfen?",
            "Wenn ich mehr Zeit hätte, würde ich jeden Tag fahren."
          ],
          "right": 2,
          "why": "Part 4 is the what-if: wenn plus hätte or wäre, then würde plus an infinitive. The first is an opinion and the second a polite request."
        }
      },
      {
        "lab": {
          "title": "Planning with Uwe",
          "at": 2,
          "intro": "Come to the Stammtisch. Uwe loves football and has agreed to be your first listener. He helps you plan with a few questions.",
          "steps": [
            {
              "do": "Tell him your topic",
              "see": "Uwe says: “Mein Thema ist Fußball. Ich habe viele Meinungen!” A good topic is one with opinions already in it. He is ready."
            },
            {
              "do": "Pick his opinion sentence",
              "ask": "Which sentence is a real opinion with a reason?",
              "replies": [
                "Fußball ist ein Sport.",
                "Ich finde, dass Fußball spannend ist, weil man nie weiß, wer gewinnt.",
                "Ich finde, dass Fußball."
              ],
              "right": 1,
              "why": "The second gives an opinion and a reason, and the verbs ist and gewinnt close their clauses. The first states a fact and the third is unfinished."
            },
            {
              "do": "Pick his plan sentence",
              "ask": "Which sentence is a plan?",
              "replies": [
                "Gestern habe ich gespielt.",
                "Nächsten Monat werde ich ein Spiel im Stadion sehen.",
                "Wenn ich Zeit hätte, würde ich spielen."
              ],
              "right": 1,
              "why": "A plan looks forward: Nächsten Monat werde ich … sehen, with the infinitive at the end. The first is the past and the third a what-if."
            },
            {
              "do": "Pick his request",
              "ask": "Which request is polite?",
              "replies": [
                "Ich will zwei Karten.",
                "Geben Sie mir zwei Karten!",
                "Hätten Sie vielleicht noch zwei Karten für Samstag?"
              ],
              "right": 2,
              "why": "Hätten Sie vielleicht … is the polite form for asking for something. The other two are blunt."
            },
            {
              "do": "Hear Uwe’s verdict",
              "see": "Uwe grins: “Vier Teile, vier Sätze. Das ist ein Plan!” You have a topic, a listener and a shape."
            }
          ],
          "record": "Write your own topic, your listener, and one stem for each of the four parts.",
          "after": "You have a plan that fits two minutes and uses everything you learned in this class."
        }
      },
      {
        "translate": {
          "ask": "Write in German: My topic is cycling.",
          "accept": [
            "Mein Thema ist Radfahren.",
            "mein thema ist das radfahren",
            "mein thema ist fahrradfahren"
          ],
          "hint": "Mein Thema …"
        }
      },
      {
        "translate": {
          "ask": "Write in German: I think that cycling is healthy.",
          "accept": [
            "Ich finde, dass Radfahren gesund ist.",
            "ich denke, dass radfahren gesund ist",
            "ich glaube, dass radfahren gesund ist"
          ],
          "hint": "Ich finde, dass …"
        }
      },
      {
        "listen": {
          "text": "Mein Thema ist mein Fahrrad. Ich habe viele Meinungen darüber.",
          "ask": "What is the speaker’s topic?",
          "replies": [
            "Their bicycle",
            "Their city",
            "Their job"
          ],
          "right": 0,
          "why": "Mein Thema ist mein Fahrrad: my topic is my bicycle. Meinungen darüber means opinions about it."
        }
      },
      {
        "note": {
          "prompt": "Write your topic, your listener, and a stem for each of the four parts, in your own words.",
          "example": "Thema: … · Zuhörer: … · 1 Ich finde, dass …"
        }
      },
      {
        "pause": "Fragen? About the topic, the four parts or the listener? Ask me. Hold V to talk, or type it."
      },
      {
        "say": "For homework you make the plan on paper. It is one page, and it is the map for the next three lessons."
      }
    ],
    "recap": [
      "The project: a two-minute German talk in four parts, plus a recording, a text and a real listener.",
      "The four parts use the class: an opinion, a plan, a polite request and a what-if.",
      "Plan with stems, a ten-word list and a checklist: it stops you from freezing at a blank page.",
      "Keep the topic about you and your interests, and keep private data out of it."
    ],
    "words": [
      {
        "term": "das Thema",
        "means": "the topic",
        "say": "dahs TAY-mah"
      },
      {
        "term": "der Zuhörer",
        "means": "the listener",
        "say": "dair TSOO-huh-rer"
      },
      {
        "term": "der Teil",
        "means": "the part",
        "say": "dair TILE"
      },
      {
        "term": "der Plan",
        "means": "the plan",
        "say": "dair PLAHN"
      },
      {
        "term": "die Aufnahme",
        "means": "the recording",
        "say": "dee OWF-nah-muh"
      },
      {
        "term": "der Vortrag",
        "means": "the talk",
        "say": "dair FOR-trahk"
      },
      {
        "term": "die Checkliste",
        "means": "the checklist",
        "say": "dee CHEK-lis-tuh"
      },
      {
        "term": "der Wunsch",
        "means": "the wish",
        "say": "dair VOONSH"
      }
    ],
    "homework": {
      "deed": "Plan your German talk on one page",
      "how": "On one page: 1) write your topic and your listener (a real person). 2) Write four headings: Meinung, Pläne, Bitte, Wunsch, and under each a sentence stem in German, like Ich finde, dass … 3) List ten words you need, with der, die or das. 4) Copy the checklist from the board. Save the page or take a photo.",
      "link": "https://learngerman.dw.com"
    }
  },
  {
    "id": "germ202-14",
    "title": "Do it: write the script and record a first take",
    "minutes": 14,
    "goals": [
      "Write twelve to sixteen sentences that follow your plan",
      "Check every sentence with the three points",
      "Record a first take and hear yourself"
    ],
    "steps": [
      {
        "say": "Guten Tag! Today you build the talk. First the text, then the first recording. The first take is not for showing. It is for hearing yourself.",
        "board": {
          "title": "GERM 202 · Lesson 14: Do it",
          "lines": [
            "Write twelve to sixteen sentences",
            "Check them with the three points",
            "Record the first take",
            "Sound: ich, ü, and the verb at the end"
          ]
        }
      },
      {
        "say": "Write the sentences in the order of the four parts. Keep them short. A learner’s best sentence has one idea, one reason and every verb in its place."
      },
      {
        "say": "Here is part one of Max’s script about cycling. Read it and find the last word of each little clause.",
        "board": {
          "title": "Teil 1: Meinung",
          "lines": [
            "Ich finde, dass Radfahren gesund ist.",
            "Ich fahre jeden Tag, weil es mir Spaß macht.",
            "Ich glaube, dass es gut für die Umwelt ist.",
            "Ich denke, dass man dabei viel sieht."
          ]
        }
      },
      {
        "phrase": {
          "text": "Ich fahre jeden Tag, weil es mir Spaß macht.",
          "say": "ihh FAH-ruh YAY-den TAHK, vile ess meer SHPAHS mahkt",
          "means": "I ride every day because I enjoy it."
        }
      },
      {
        "say": "Part two is the future. Use the present with a time word for sure plans, and werden for hopes and guesses. Add one thing you look forward to.",
        "board": {
          "title": "Teil 2: Pläne",
          "lines": [
            "Am Samstag fahre ich zum See.",
            "Nächstes Jahr werde ich eine Radtour machen.",
            "Ich freue mich darauf, neue Orte zu sehen.",
            "Hoffentlich scheint die Sonne."
          ]
        }
      },
      {
        "phrase": {
          "text": "Ich freue mich darauf, neue Orte zu sehen.",
          "say": "ihh FROY-uh mihh DAH-rowf, NOY-uh OR-tuh tsoo ZAY-en",
          "means": "I am looking forward to seeing new places."
        }
      },
      {
        "say": "Part three is the polite request. Ask your real listener for something real: a tip, advice, feedback. Könnten Sie and an infinitive at the end.",
        "board": {
          "title": "Teil 3: Bitte",
          "lines": [
            "Könnten Sie mir bitte einen Tipp geben?",
            "Würden Sie mir sagen, was Sie davon halten?",
            "Hätten Sie vielleicht einen Moment Zeit?",
            "Vielen Dank!"
          ]
        }
      },
      {
        "speak": {
          "text": "Könnten Sie mir bitte einen Tipp geben?",
          "say": "KUHN-ten zee meer BIT-uh EYE-nen TIP GAY-ben",
          "means": "Could you please give me a tip?"
        }
      },
      {
        "phrase": {
          "text": "Am Samstag fahre ich zum See.",
          "say": "ahm ZAHMS-tahk FAH-ruh ihh tsoom ZAY",
          "means": "On Saturday I am riding to the lake."
        }
      },
      {
        "phrase": {
          "text": "Das wäre schön.",
          "say": "dahs VAIR-uh SHUHN",
          "means": "That would be nice."
        }
      },
      {
        "say": "Part four is the wish. Use wenn plus hätte or wäre, and würde plus an infinitive. End with a short feeling, like Das wäre schön.",
        "board": {
          "title": "Teil 4: Wunsch",
          "lines": [
            "Wenn ich mehr Zeit hätte, würde ich mehr fahren.",
            "Wenn ich reich wäre, würde ich ein neues Rad kaufen.",
            "Ich wünschte, ich hätte ein Rad für die Berge.",
            "Das wäre schön."
          ]
        }
      },
      {
        "check": {
          "ask": "Which sentence is right for part two?",
          "replies": [
            "Nächstes Jahr werde ich eine Radtour machen.",
            "Nächstes Jahr ich mache eine Radtour.",
            "Nächstes Jahr werde ich machen eine Radtour."
          ],
          "right": 0,
          "why": "The time word is first, werden is second, and the infinitive machen goes last. This is the pattern from lesson 6."
        }
      },
      {
        "say": "Now run the three points on every sentence: comma, conjugated verb, last place. Mark each sentence you fix. You will find mistakes, and that is good."
      },
      {
        "say": "To record, use the voice memo app on your phone in a quiet room. Hold the phone a hand’s width from your mouth. Speak slowly. Clear beats fast."
      },
      {
        "say": "Watch three sounds: ich with a soft hh, not a k; ü with rounded lips; and the weak e at the end of words like finde. Do not swallow the last verb."
      },
      {
        "speak": {
          "text": "Ich finde, dass Radfahren gesund ist.",
          "say": "ihh FIN-duh dahs RAHD-fah-ren guh-ZOONT ist",
          "means": "I think cycling is healthy."
        }
      },
      {
        "say": "Read the script once through, then record. If you stumble, keep going. Mistakes in a first take are information, and you will fix them in lesson 15."
      },
      {
        "say": "One privacy note. Your voice is personal. Keep the file on your own phone, and share it only with the people you choose."
      },
      {
        "check": {
          "ask": "You stumble on a word in the middle of your first take. What do you do?",
          "replies": [
            "Stop and delete everything",
            "Keep going and note the word to fix later",
            "Skip the sentence and never practice it"
          ],
          "right": 1,
          "why": "The first take is for hearing yourself. Keep going, write down the word, and fix it in the next pass. Deleting teaches you nothing."
        }
      },
      {
        "translate": {
          "ask": "Write in German: I ride every day because I enjoy it.",
          "accept": [
            "Ich fahre jeden Tag, weil es mir Spaß macht.",
            "ich fahre jeden tag, weil es mir spass macht",
            "ich fahre jeden tag, weil es mir spaß macht"
          ],
          "hint": "Ich fahre jeden Tag, weil …"
        }
      },
      {
        "translate": {
          "ask": "Write in German: Could you please give me a tip?",
          "accept": [
            "Könnten Sie mir bitte einen Tipp geben?",
            "könnten sie mir bitte einen tipp geben",
            "würden sie mir bitte einen tipp geben"
          ],
          "hint": "Könnten Sie mir bitte …"
        }
      },
      {
        "listen": {
          "text": "Wenn ich mehr Zeit hätte, würde ich jeden Tag fahren.",
          "ask": "What does the speaker wish for?",
          "replies": [
            "More time to ride every day",
            "A new bicycle",
            "A trip to the mountains"
          ],
          "right": 0,
          "why": "Wenn ich mehr Zeit hätte: if I had more time. Würde ich jeden Tag fahren: I would ride every day."
        }
      },
      {
        "speak": {
          "text": "Wenn ich mehr Zeit hätte, würde ich mehr fahren.",
          "say": "ven ihh mair TSITE HET-uh, VEWR-duh ihh mair FAH-ren",
          "means": "If I had more time, I would ride more."
        }
      },
      {
        "explain": {
          "ask": "In your own words: what are the four parts of your talk, and which skill does each one use?",
          "look": [
            "opinion",
            "plan",
            "request",
            "wish"
          ],
          "model": "Opinion uses dass and weil, plan uses the present with a time word or werden, the request uses könnten or hätte, and the wish uses wenn, hätte or wäre, and würde."
        }
      },
      {
        "pause": "Fragen? About the script or the recording? Ask me. Hold V to talk, or type it."
      },
      {
        "say": "Your homework is the work itself: the script and the first recording. Give it thirty to forty-five minutes, and keep both."
      }
    ],
    "recap": [
      "Write twelve to sixteen short sentences in the order of the four parts.",
      "Check every sentence with the three points: comma, conjugated verb, last place.",
      "Record in a quiet room, slowly and clearly. The first take is for hearing yourself.",
      "Keep going when you stumble, and note what to fix. Keep your voice file private."
    ],
    "words": [
      {
        "term": "der Text",
        "means": "the text, script",
        "say": "dair TEKST"
      },
      {
        "term": "die Umwelt",
        "means": "the environment",
        "say": "dee OOM-velt"
      },
      {
        "term": "der Tipp",
        "means": "the tip",
        "say": "dair TIP"
      },
      {
        "term": "halten",
        "means": "to hold, to think of",
        "say": "HAHL-ten"
      },
      {
        "term": "der Spaß",
        "means": "the fun",
        "say": "dair SHPAHS"
      },
      {
        "term": "langsam",
        "means": "slow",
        "say": "LAHNG-zahm"
      },
      {
        "term": "deutlich",
        "means": "clear",
        "say": "DOYT-lihh"
      },
      {
        "term": "aufnehmen",
        "means": "to record",
        "say": "OWF-nay-men"
      }
    ],
    "homework": {
      "deed": "Write your script and record a first take",
      "how": "Write twelve to sixteen sentences in German, following your four parts. Run the three-point check on each and fix what you find. Then record yourself reading it on your phone, slowly, in a quiet room. Keep the script and the recording together in one folder. Do not delete the first take.",
      "link": "https://learngerman.dw.com"
    }
  },
  {
    "id": "germ202-15",
    "title": "Check and improve: three passes and a second take",
    "minutes": 14,
    "goals": [
      "Check your text, your sound and your content in three passes",
      "Get feedback from a real listener and use it",
      "Record a second take that is better than the first"
    ],
    "steps": [
      {
        "say": "Guten Tag! A first draft is never the end. Today you check your talk in three passes, ask a real person, and record a second take.",
        "board": {
          "title": "GERM 202 · Lesson 15: Check and improve",
          "lines": [
            "Pass 1: the text",
            "Pass 2: the sound",
            "Pass 3: the content, and a real listener",
            "A second take"
          ]
        }
      },
      {
        "say": "Pass one is the text. Use the three points on every sentence: comma, conjugated verb, last place. Mark each fix so you see your progress.",
        "board": {
          "title": "Typische Fehler",
          "lines": [
            "weil ich bin müde → weil ich müde bin",
            "dass wir verschieben das Meeting → … verschieben",
            "Könnten Sie bitte öffnen das Fenster?",
            "Wenn ich habe Zeit, würde ich → hätte"
          ]
        }
      },
      {
        "say": "Look for your own pattern. Most learners repeat one mistake. If yours is a modal at the end, check only that on one whole pass. Then check the next."
      },
      {
        "check": {
          "ask": "Find the mistake in this unreal wish: “Wenn ich mehr Zeit habe, würde ich jeden Tag fahren.”",
          "replies": [
            "Würde should be werde",
            "Habe should be hätte in an unreal what-if",
            "The comma is missing"
          ],
          "right": 1,
          "why": "An unreal what-if uses hätte in the wenn clause. Wenn ich mehr Zeit habe sounds like a real possibility, which does not fit würde."
        }
      },
      {
        "say": "Pass two is the sound. Play take one with your eyes closed. Do you hear the verb at the end? Is ich a soft hh? Mark three places to redo.",
        "board": {
          "title": "Pass 2: der Klang",
          "lines": [
            "Hörst du das Verb am Ende?",
            "Ist ich ein weiches hh?",
            "Sind die Pausen zwischen den Teilen da?",
            "Drei Stellen markieren"
          ]
        }
      },
      {
        "phrase": {
          "text": "Das klingt schon besser.",
          "say": "dahs KLINGT shohn BESS-uh",
          "means": "That already sounds better."
        }
      },
      {
        "phrase": {
          "text": "Ich habe drei Fehler gefunden.",
          "say": "ihh HAH-buh dry FAY-ler guh-FOON-den",
          "means": "I found three mistakes."
        }
      },
      {
        "phrase": {
          "text": "Ich nehme die Aufnahme noch einmal auf.",
          "say": "ihh NAY-muh dee OWF-nah-muh nokh YNE-mahl OWF",
          "means": "I will record it once more."
        }
      },
      {
        "say": "Do not fix everything at once. Choose the three changes that matter most: the biggest mistake, the hardest sound, the vaguest sentence."
      },
      {
        "say": "Pass three is the content. Is every sentence true? Is it specific? Not Ich mag Sport, but Ich fahre dreimal pro Woche Rad. Specific is better.",
        "board": {
          "title": "Konkret statt allgemein",
          "lines": [
            "Ich mag Sport. → Ich fahre dreimal pro Woche Rad.",
            "Es ist gut. → Es ist gut, weil man draußen ist.",
            "Ich habe Pläne. → Im Mai fahre ich zum See.",
            "Eine Zahl, ein Ort, ein Grund"
          ]
        }
      },
      {
        "say": "Now the real listener. Send the text or recording to the person you chose and ask: What did you understand? Then: What was hard to hear?"
      },
      {
        "phrase": {
          "text": "Könnten Sie mir bitte sagen, was Sie verstanden haben?",
          "say": "KUHN-ten zee meer BIT-uh ZAH-gen, vahs zee fer-SHTAHN-den HAH-ben",
          "means": "Could you please tell me what you understood?"
        }
      },
      {
        "say": "Ask politely, in German if you can. It uses the polite request and the indirect question from this class, and now it is the real thing."
      },
      {
        "say": "If no German speaker is near, ask a free tutor, a language partner or your own professor here. One correction you remember is worth ten you forget."
      },
      {
        "say": "Take feedback calmly. Danke für den Hinweis is a good reply. Change one to three things, not all. A second take with fixes beats a new draft."
      },
      {
        "check": {
          "ask": "Your listener says the recording is too fast. What is the best next step?",
          "replies": [
            "Speed it up so it is shorter",
            "Slow down, pause after each part and record again",
            "Delete the talk and choose another topic"
          ],
          "right": 1,
          "why": "A speed problem is easy to fix: slower speech and short pauses between the parts make you much easier to understand."
        }
      },
      {
        "say": "Keep your first take. When the second is done, play both in a row. Hearing your own progress is the best reward a learner can get."
      },
      {
        "lab": {
          "title": "Frau Seidel’s red pen",
          "at": 1,
          "intro": "Come to the newspaper rack. Frau Seidel has a red pen and a sheet of learner sentences. Your job is to find the right version of each.",
          "steps": [
            {
              "do": "Correct the first sentence",
              "ask": "Which is the right version of “Ich finde, dass Radfahren ist gesund”?",
              "replies": [
                "Ich finde dass Radfahren gesund ist.",
                "Ich finde, dass Radfahren gesund ist.",
                "Ich finde, Radfahren dass gesund ist."
              ],
              "right": 1,
              "why": "The comma goes before dass, and the verb ist goes last in its clause. The first version lacks the comma."
            },
            {
              "do": "Correct the second sentence",
              "ask": "Which is the right version of “Wenn ich habe mehr Zeit, würde ich fahren”?",
              "replies": [
                "Wenn ich habe mehr Zeit, werde ich fahren.",
                "Wenn ich mehr Zeit hätte, ich würde fahren.",
                "Wenn ich mehr Zeit hätte, würde ich fahren."
              ],
              "right": 2,
              "why": "In the wenn clause the verb goes last, and an unreal what-if uses hätte. After the wenn clause the main verb comes first: würde ich."
            },
            {
              "do": "Correct the third sentence",
              "ask": "Which is the right version of “Könnten Sie bitte zeigen mir den Weg”?",
              "replies": [
                "Könnten Sie mir bitte den Weg zeigen?",
                "Könnten Sie zeigen mir bitte den Weg?",
                "Könnten Sie bitte den Weg mir zeigen?"
              ],
              "right": 0,
              "why": "After könnten Sie, the infinitive zeigen goes to the end, and mir comes early: mir bitte den Weg zeigen."
            },
            {
              "do": "Hear Frau Seidel’s verdict",
              "see": "Frau Seidel nods: “Gut gefunden! Wer Fehler findet, lernt schnell.” Finding a mistake yourself is the best way to stop making it."
            }
          ],
          "record": "Write the mistake you make most often and the rule that fixes it.",
          "after": "You found three mistakes and fixed them. You can do the same with your own script."
        }
      },
      {
        "translate": {
          "ask": "Write in German: Could you tell me what you understood?",
          "accept": [
            "Könnten Sie mir sagen, was Sie verstanden haben?",
            "könnten sie mir sagen, was sie verstanden haben",
            "können sie mir sagen, was sie verstanden haben"
          ],
          "hint": "Könnten Sie mir sagen, was …"
        }
      },
      {
        "translate": {
          "ask": "Write in German: Thank you for the tip.",
          "accept": [
            "Danke für den Tipp.",
            "danke für den hinweis",
            "vielen dank für den tipp",
            "vielen dank für den hinweis",
            "danke fuer den tipp"
          ],
          "hint": "Danke für …"
        }
      },
      {
        "listen": {
          "text": "Das war zu schnell. Können Sie es noch einmal langsamer sagen?",
          "ask": "What does the listener ask?",
          "replies": [
            "To say it again more slowly",
            "To skip the last part",
            "To send the text"
          ],
          "right": 0,
          "why": "Noch einmal langsamer sagen: say it once more, more slowly. It is a polite request with the infinitive at the end."
        }
      },
      {
        "speak": {
          "text": "Danke für den Hinweis.",
          "say": "DAHN-kuh fewr dane HIN-vice",
          "means": "Thanks for the hint."
        }
      },
      {
        "speak": {
          "text": "Könnten Sie mir bitte sagen, was Sie verstanden haben?",
          "say": "KUHN-ten zee meer BIT-uh ZAH-gen, vahs zee fer-SHTAHN-den HAH-ben",
          "means": "Could you please tell me what you understood?"
        }
      },
      {
        "speak": {
          "text": "Ich fahre dreimal in der Woche Rad.",
          "say": "ihh FAH-ruh DRY-mahl in dair VOKH-uh RAHT",
          "means": "I ride three times a week."
        }
      },
      {
        "explain": {
          "ask": "In your own words: what do you look for in each of the three passes?",
          "look": [
            "text",
            "sound",
            "content",
            "listener"
          ],
          "model": "The text pass checks the commas and the verb places. The sound pass checks what you hear. The content pass asks whether every sentence is true and specific."
        }
      },
      {
        "pause": "Fragen? About the passes, or about asking a listener for feedback? Ask me. Hold V to talk, or type it."
      },
      {
        "say": "Your homework is the three passes, one listener and a second take. It is the heart of the project, so give it your full time."
      }
    ],
    "recap": [
      "Pass one checks the text: comma, conjugated verb, last place. Pass two the sound. Pass three whether it is true and specific.",
      "Look for your own repeated mistake and fix that first.",
      "Ask a real listener two things: what did you understand, and what was hard to hear? Then change one to three things.",
      "A second take with a few real fixes beats a brand-new draft."
    ],
    "words": [
      {
        "term": "der Hinweis",
        "means": "the hint, tip",
        "say": "dair HIN-vice"
      },
      {
        "term": "der Fehler",
        "means": "the mistake",
        "say": "dair FAY-ler"
      },
      {
        "term": "verbessern",
        "means": "to improve",
        "say": "fer-BESS-ern"
      },
      {
        "term": "konkret",
        "means": "specific",
        "say": "kon-KRAYT"
      },
      {
        "term": "verstehen",
        "means": "to understand",
        "say": "fer-SHTAY-en"
      },
      {
        "term": "schnell",
        "means": "fast",
        "say": "SHNEL"
      },
      {
        "term": "die Rückmeldung",
        "means": "the feedback",
        "say": "dee REWK-mel-doong"
      },
      {
        "term": "klingen",
        "means": "to sound",
        "say": "KLING-en"
      }
    ],
    "homework": {
      "deed": "Check your talk in three passes and record a second take",
      "how": "1) Pass one: run the three-point check on every sentence and fix what you find. 2) Pass two: listen to take one and mark three places to redo. 3) Pass three: make at least three sentences more specific. 4) Send the talk to your chosen listener and ask what they understood. 5) Fix at least three things and record a second take. Keep both takes and the feedback.",
      "link": "https://learngerman.dw.com"
    }
  },
  {
    "id": "germ202-16",
    "title": "Show it: deliver your talk, name it, plan what is next",
    "minutes": 14,
    "goals": [
      "Finish the talk and deliver it to a real listener",
      "Describe the project on a résumé and in an interview",
      "Choose what to learn next"
    ],
    "steps": [
      {
        "say": "Guten Tag! Last lesson of the class. Today you finish your talk and deliver it. A project that nobody sees is only half done.",
        "board": {
          "title": "GERM 202 · Lesson 16: Show it",
          "lines": [
            "Finish and deliver the talk",
            "Name it on a résumé",
            "Say it in an interview",
            "What to learn next"
          ]
        }
      },
      {
        "say": "Finished means three things: a final take you are glad to share, the text next to it, and a short message in German. Then you send it."
      },
      {
        "say": "Here is a short message to a teacher. It uses the polite request from this class. For a friend you would use du, and the message would be shorter.",
        "board": {
          "title": "Die Nachricht",
          "lines": [
            "Guten Tag Frau Weber,",
            "hier ist meine kurze Aufnahme auf Deutsch.",
            "Könnten Sie sich die Aufnahme bitte anhören?",
            "Ich freue mich auf Ihre Meinung.",
            "Viele Grüße, Max"
          ]
        }
      },
      {
        "phrase": {
          "text": "Könnten Sie sich die Aufnahme bitte anhören?",
          "say": "KUHN-ten zee zihh dee OWF-nah-muh BIT-uh AHN-huh-ren",
          "means": "Could you please listen to the recording?"
        }
      },
      {
        "phrase": {
          "text": "Ich bin stolz auf meinen Vortrag.",
          "say": "ihh bin SHTOLTS owf MY-nen FOR-trahk",
          "means": "I am proud of my talk."
        }
      },
      {
        "say": "Posting your talk publicly is your choice, never a duty. A private message to one person is a fine and complete finish for this project."
      },
      {
        "say": "Sending is the brave part. You chose the listener, so it is safe. Mistakes in a talk are normal, and most people are glad when you try their language."
      },
      {
        "say": "Keep your work in one folder: the text, both takes, the feedback and the message you sent. That is your portfolio, and it shows your progress."
      },
      {
        "say": "On a résumé, be exact and honest. Put it under Languages or Projects. Say what you did, and give a level only if you know it and say how you know.",
        "board": {
          "title": "On the résumé",
          "lines": [
            "Languages: German, A2–B1 (self-assessed)",
            "Project: a two-minute talk in German, recorded",
            "Feedback from a German speaker, revised",
            "Honest level, real result"
          ]
        }
      },
      {
        "say": "A2 and B1 are levels of the European framework, the CEFR. A self-assessment is honest if you say so. An official certificate is a separate, paid step."
      },
      {
        "say": "In an interview, tell it as a short story: what you made, what went wrong, what you changed. That shape works for any project, in any language.",
        "board": {
          "title": "Im Gespräch sagen",
          "lines": [
            "I made a two-minute talk in German.",
            "My first take had verb-order mistakes.",
            "I asked a listener, fixed three things, re-recorded.",
            "Problem, action, result"
          ]
        }
      },
      {
        "phrase": {
          "text": "Ich habe einen Vortrag auf Deutsch gehalten.",
          "say": "ihh HAH-buh EYE-nen FOR-trahk owf DOYTCH guh-HAHL-ten",
          "means": "I gave a talk in German."
        }
      },
      {
        "speak": {
          "text": "Ich habe viel gelernt, weil ich meine Fehler gefunden habe.",
          "say": "ihh HAH-buh feel guh-LAIRNT, vile ihh MY-nuh FAY-ler guh-FOON-den HAH-buh",
          "means": "I learned a lot because I found my mistakes."
        }
      },
      {
        "say": "What next? GERM 301 teaches you to read real things, and GERM 302 real conversation. In life: a language partner and ten minutes a day are enough.",
        "board": {
          "title": "Wie geht es weiter?",
          "lines": [
            "GERM 301: Reading Real Things",
            "GERM 302: Conversation & Culture",
            "Ten minutes of German a day",
            "A real partner, once a week"
          ]
        }
      },
      {
        "say": "Free courses help too. Deutsche Welle has a full free course, called Nicos Weg, from beginner to B1. Pick one habit and keep it for a month."
      },
      {
        "check": {
          "ask": "Which line is the most honest for a résumé?",
          "replies": [
            "German: fluent",
            "German: A2–B1 (self-assessed); gave a recorded two-minute talk",
            "German: native-level speaker"
          ],
          "right": 1,
          "why": "It gives a level, says how you know it, and names something you really did. The other two claim more than you have."
        }
      },
      {
        "check": {
          "ask": "An interviewer asks about your German project. Which answer has the best shape?",
          "replies": [
            "It was easy.",
            "I made a talk, found mistakes with a listener, and fixed three of them.",
            "I do not remember."
          ],
          "right": 1,
          "why": "A good answer tells what you made, what the problem was and what you changed. It is specific and true."
        }
      },
      {
        "translate": {
          "ask": "Write in German: Could you please listen to my recording?",
          "accept": [
            "Könnten Sie sich bitte meine Aufnahme anhören?",
            "könnten sie sich meine aufnahme bitte anhören",
            "könnten sie sich die aufnahme bitte anhören",
            "könnten sie bitte meine aufnahme anhören"
          ],
          "hint": "Könnten Sie sich …"
        }
      },
      {
        "translate": {
          "ask": "Write in German: I gave a talk in German.",
          "accept": [
            "Ich habe einen Vortrag auf Deutsch gehalten.",
            "ich habe eine rede auf deutsch gehalten",
            "ich habe auf deutsch einen vortrag gehalten"
          ],
          "hint": "Ich habe … gehalten"
        }
      },
      {
        "listen": {
          "text": "Das war ein toller Vortrag. Ihr Deutsch klingt schon sehr gut!",
          "ask": "What does the listener say?",
          "replies": [
            "The talk was great and the German sounds good",
            "The talk was too long",
            "The recording is missing"
          ],
          "right": 0,
          "why": "Ein toller Vortrag: a great talk. Klingt schon sehr gut: already sounds very good."
        }
      },
      {
        "phrase": {
          "text": "Ich habe meine Aufnahme geschickt.",
          "say": "ihh HAH-buh MY-nuh OWF-nah-muh guh-SHIKT",
          "means": "I sent my recording."
        }
      },
      {
        "speak": {
          "text": "Ich habe meine Nachricht geschickt.",
          "say": "ihh HAH-buh MY-nuh NAHKH-rihht guh-SHIKT",
          "means": "I sent my message."
        }
      },
      {
        "speak": {
          "text": "Ich freue mich auf Ihre Meinung.",
          "say": "ihh FROY-uh mihh owf EE-ruh MY-noong",
          "means": "I look forward to your opinion."
        }
      },
      {
        "explain": {
          "ask": "In your own words: how would you describe this project in an interview, in three or four sentences?",
          "look": [
            "talk",
            "listener",
            "mistakes",
            "fixed"
          ],
          "model": "I made a two-minute talk in German. A listener told me what was hard to understand, I fixed my mistakes and recorded it again."
        }
      },
      {
        "pause": "Fragen? About the project, the résumé or what to learn next? Ask me. Hold V to talk, or type it."
      },
      {
        "say": "Your last homework is to finish and send. Now you can say what you think and hope, ask politely, and dream aloud in German. Hals- und Beinbruch!"
      }
    ],
    "recap": [
      "Finish means a final take, the text, and a short polite message. Then send it to a real listener.",
      "Keep a portfolio folder: text, both takes, feedback and your message.",
      "On a résumé be exact and honest: a self-assessed level, plus what you really did.",
      "In an interview tell it as a story: what you made, the problem, the fix. Next: GERM 301 and a weekly habit."
    ],
    "words": [
      {
        "term": "die Nachricht",
        "means": "the message",
        "say": "dee NAHKH-rihht"
      },
      {
        "term": "anhören",
        "means": "to listen to",
        "say": "AHN-huh-ren"
      },
      {
        "term": "der Lebenslauf",
        "means": "the résumé, CV",
        "say": "dair LAY-bens-lowf"
      },
      {
        "term": "die Meinung",
        "means": "the opinion",
        "say": "dee MY-noong"
      },
      {
        "term": "halten",
        "means": "to hold (a talk)",
        "say": "HAHL-ten"
      },
      {
        "term": "das Niveau",
        "means": "the level",
        "say": "dahs nee-VOH"
      },
      {
        "term": "gelernt",
        "means": "learned",
        "say": "guh-LAIRNT"
      },
      {
        "term": "Hals- und Beinbruch",
        "means": "good luck",
        "say": "HAHLS oont BINE-brookh"
      }
    ],
    "homework": {
      "deed": "Send your German talk to a real listener and save your portfolio",
      "how": "1) Record your final take. 2) Write a short message in German like the one on the board, with a polite request. 3) Send the recording or text to your chosen listener. 4) Put the text, both takes, the feedback and your message into one folder. 5) Write one résumé line and three sentences you would say in an interview about this project.",
      "link": "https://learngerman.dw.com"
    }
  },
];

export const EXAM = [
  {
    ask: 'Which sentence is correct? (I think that the film is good.)',
    replies: ['Ich denke, dass der Film ist gut.', 'Ich denke, dass gut der Film ist.', 'Ich denke, dass der Film gut ist.', 'Ich denke, der Film dass gut ist.'],
    right: 2,
    why: 'After dass the conjugated verb goes to the end of its clause: dass der Film gut ist. A comma comes before dass.',
  },
  {
    ask: 'Which sentence is correct? (I am staying home because I am sick.)',
    replies: ['Ich bleibe zu Hause, weil ich bin krank.', 'Ich bleibe zu Hause, weil ich krank bin.', 'Ich bleibe zu Hause, weil krank ich bin.', 'Ich bleibe zu Hause weil, ich krank bin.'],
    right: 1,
    why: 'After weil the verb goes last: weil ich krank bin. The comma comes before weil, not after it.',
  },
  {
    ask: 'Fill the gap: “Weil ich müde war, ___ früh ins Bett.” (I went)',
    replies: ['ging ich', 'ich ging', 'ich bin gegangen', 'gegangen ich'],
    right: 0,
    why: 'The weil clause fills the first position, so the verb comes next: ging ich. The subject follows the verb.',
  },
  {
    ask: 'Which sentence says “It will snow tomorrow” with werden?',
    replies: ['Es werde morgen schneien.', 'Es wirst morgen schneien.', 'Es wird morgen schneit.', 'Es wird morgen schneien.'],
    right: 3,
    why: 'Es takes wird, and the infinitive goes last: Es wird morgen schneien. Werde is for ich and wirst is for du.',
  },
  {
    ask: 'Fill the gap: “Ich freue mich ___ nächste Woche.” (I look forward to next week.)',
    replies: ['über', 'auf', 'an', 'zu'],
    right: 1,
    why: 'Sich freuen auf looks ahead to something still to come. Sich freuen über is for something you are glad about now.',
  },
  {
    ask: 'You are talking to a stranger at a hotel. Which request is the most polite?',
    replies: ['Geben Sie mir ein Zimmer!', 'Ich will ein Zimmer.', 'Könnten Sie mir bitte ein Zimmer geben?', 'Ein Zimmer, jetzt.'],
    right: 2,
    why: 'Könnten Sie plus bitte, with the infinitive at the end, is the polite form. The other three are commands or blunt statements.',
  },
  {
    ask: 'Fill the gap: “Ich ___ gern einen Tee.” (I would like a tea.)',
    replies: ['hätte', 'hatte', 'habe', 'haben'],
    right: 0,
    why: 'Hätte is the polite form for ordering: I would like. Hatte is the simple past, and habe gern would mean something else.',
  },
  {
    ask: 'Which is the careful way to ask: “Could you tell me where the post office is?”',
    replies: ['Könnten Sie mir sagen, wo ist die Post?', 'Könnten Sie mir sagen, wo die Post?', 'Könnten Sie sagen mir, wo die Post ist?', 'Könnten Sie mir sagen, wo die Post ist?'],
    right: 3,
    why: 'After wo the verb goes last: wo die Post ist. Wo ist die Post is common in casual speech, but inside a polite request the verb goes to the end.',
  },
  {
    ask: 'Which sentence says “If I had more money, I would buy a car”?',
    replies: ['Wenn ich mehr Geld habe, kaufe ich ein Auto.', 'Wenn ich mehr Geld hatte, kaufte ich ein Auto.', 'Wenn ich mehr Geld hätte, würde ich ein Auto kaufen.', 'Wenn ich mehr Geld hätte, kaufen ich ein Auto würde.'],
    right: 2,
    why: 'A what-if uses hätte in the wenn clause and würde plus an infinitive at the end of the other. The first is a real maybe, the second is the past.',
  },
  {
    ask: 'Fill the gap: “Ich weiß nicht, ___ er morgen Zeit hat.” (whether)',
    replies: ['dass', 'ob', 'wenn', 'weil'],
    right: 1,
    why: 'Ob introduces an indirect yes or no question: whether. Dass means that, wenn means if or when, and weil means because.',
  },
  {
    "ask": "Which sentence is correct? (I am staying because I have found friends here.)",
    "replies": [
      "Ich bleibe, weil ich habe hier Freunde gefunden.",
      "Ich bleibe, weil ich hier Freunde habe gefunden.",
      "Ich bleibe, weil ich hier Freunde gefunden habe.",
      "Ich bleibe, weil gefunden ich hier Freunde habe."
    ],
    "right": 2,
    "why": "In a weil clause the conjugated verb goes last, and the participle stands just before it: gefunden habe."
  },
  {
    "ask": "Find the mistake: “Ich glaube, dass er heute muss arbeiten.”",
    "replies": [
      "Muss belongs at the end: dass er heute arbeiten muss",
      "The comma before dass is missing",
      "Dass must be replaced with weil",
      "Heute belongs at the end"
    ],
    "right": 0,
    "why": "After dass the modal goes last, with the infinitive just before it. The comma is there and dass is the right word."
  },
  {
    "ask": "Which is the most natural way to say: “Tomorrow at ten I have an appointment”?",
    "replies": [
      "Morgen um zehn werde ich haben einen Termin.",
      "Morgen ich habe um zehn einen Termin.",
      "Morgen um zehn ich werde einen Termin haben.",
      "Morgen um zehn habe ich einen Termin."
    ],
    "right": 3,
    "why": "A fixed appointment is the present with a time word, and the verb stays second after the time words: habe ich."
  },
  {
    "ask": "You recorded your first take and hear mistakes. What is the best next step?",
    "replies": [
      "Delete it and never record again",
      "Mark the places, fix the text and record a second take",
      "Send it as it is without checking",
      "Change the topic completely"
    ],
    "right": 1,
    "why": "A first take is for hearing yourself. Mark what you hear, fix it, and record again. That is the check-and-improve step."
  },
  {
    "ask": "You ask a stranger to open a window. Which request is correct and polite?",
    "replies": [
      "Könnten Sie bitte öffnen das Fenster?",
      "Öffnen Sie das Fenster!",
      "Ich will, dass Sie öffnen das Fenster.",
      "Würden Sie bitte das Fenster öffnen?"
    ],
    "right": 3,
    "why": "Würden Sie plus bitte, with the infinitive at the very end, is polite. The other versions are a command or misplace the verb."
  },
  {
    "ask": "Which question about the time of the meeting is correct?",
    "replies": [
      "Könnten Sie mir sagen, wann findet das Meeting statt?",
      "Könnten Sie mir sagen, wann das Meeting stattfindet?",
      "Könnten Sie mir sagen, wann das Meeting findet statt?",
      "Könnten Sie mir sagen, das Meeting wann stattfindet?"
    ],
    "right": 1,
    "why": "After wann the verb goes last in the indirect question, and stattfinden stays together there: wann das Meeting stattfindet."
  },
  {
    "ask": "Which résumé line is the most honest after this project?",
    "replies": [
      "German: fluent",
      "German: native level",
      "German: A2–B1, self-assessed; recorded a two-minute talk",
      "German: perfect grammar"
    ],
    "right": 2,
    "why": "It gives a level, says it is self-assessed, and names something you really did. Honest and specific is what employers trust."
  },
  {
    "ask": "On a German form, how is 5 March 1999 usually written?",
    "replies": [
      "03.05.1999",
      "1999.05.03",
      "05.03.1999",
      "5/3/99"
    ],
    "right": 2,
    "why": "German dates run day, month, year with dots: 05.03.1999. In the order 03.05 a clerk would read the third of May."
  },
  {
    "ask": "An interviewer asks why you want the job. Which answer puts the verb in the right place?",
    "replies": [
      "… weil ich möchte viel lernen.",
      "… weil ich viel lernen möchte.",
      "… weil viel lernen ich möchte.",
      "… weil ich viel möchte lernen."
    ],
    "right": 1,
    "why": "In a weil clause the conjugated verb goes last: weil ich viel lernen möchte. This is the first habit of the class."
  },
  {
    "ask": "Which sentence is correct? (If I had more time, I would call you.)",
    "replies": [
      "Wenn ich mehr Zeit hätte, würde ich dich anrufen.",
      "Wenn ich mehr Zeit habe, würde ich dich anrufen.",
      "Wenn ich mehr Zeit hätte, ich würde dich anrufen.",
      "Wenn ich mehr Zeit würde haben, rufe ich dich an."
    ],
    "right": 0,
    "why": "An unreal what-if uses hätte in the wenn clause, and the main clause begins with würde, then ich, with the infinitive anrufen at the end."
  },
];
