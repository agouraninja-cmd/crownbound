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
      { say: 'Try it for real this week. A café, a shop, a stranger on the street. The polite forms feel strange for a day, and natural by the end of the week.' },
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
];
