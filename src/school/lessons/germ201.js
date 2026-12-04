// GERM 201 — Telling Stories (the past). Professor Emre Aydemir, the Stammtisch
// Room, the German House (Manytongues, the Language Campus). The room speaks
// de-DE. The fifth German class: the Perfekt with haben (the spoken past, the
// participle at the end), the verbs that take sein, war / hatte / the modals in
// the simple past (what a speaker says instead of a Perfekt), and the Präteritum
// of regular and strong verbs — the written past of fairy tales and news. The
// stations: the demonstration table (0), the newspaper rack with Frau Seidel (1),
// the stammtisch table with Uwe (2).
//
// Pronunciation lines ("say") follow GERM 101: stressed syllable in capitals,
// ah eh ee oh oo for the vowels, "uh" for the weak final -e and -er, hh for the
// soft ch of "ich", kh for the hard ch of "Bach", EW for ü and UH for ö. The
// shape of all of it is in ./index.js.

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'germ201-1',
    title: 'Gestern habe ich…: the Perfekt with haben',
    minutes: 14,
    goals: [
      'Say what you did with haben and a participle at the end',
      'Form the participle of regular and common strong verbs',
      'Spot the verbs that drop ge- or put it in the middle',
    ],
    steps: [
      {
        say: 'Guten Tag! I am Professor Aydemir. Welcome to the Stammtisch Room. Today you learn to say what happened, which is how every story starts.',
        board: {
          title: 'GERM 201 · Lesson 1: Gestern habe ich…',
          lines: [
            'The spoken past is the Perfekt',
            'haben in second place, the participle last',
            'Regular and strong participles',
            'Verbs with no ge-, and verbs with ge- in the middle',
          ],
        },
      },
      { say: 'German has several past tenses. In conversation you use one of them nearly all the time: the Perfekt. Learn it and you can talk about any yesterday.' },
      {
        say: 'The Perfekt has two parts. A helper verb, here haben, in its normal second place. And the main verb as a participle, kicked to the very end.',
        board: {
          title: 'The Perfekt frame',
          lines: [
            'Ich habe gestern Pizza gegessen.',
            'haben: second place · participle: last place',
            'ich habe · du hast · er hat · wir haben · ihr habt · sie haben',
            'Gestern habe ich Pizza gegessen. (haben stays second)',
            'Hast du Pizza gegessen? (in a question, haben leads)',
          ],
        },
      },
      { phrase: { text: 'Ich habe gestern Pizza gegessen.', say: 'ihh HAH-buh GESS-tern PIT-sah guh-GESS-en', means: 'I ate pizza yesterday.' } },
      { say: 'Notice the sandwich. Everything else in the sentence, the time and the object, sits between haben and the participle.' },
      {
        say: 'How do you build the participle? Regular verbs are easy: ge, then the stem, then t. The stem is what is left when you drop -en.',
        board: {
          title: 'Regular verbs: ge + stem + t',
          lines: [
            'machen → gemacht · kochen → gekocht',
            'spielen → gespielt · lernen → gelernt',
            'kaufen → gekauft · wohnen → gewohnt',
            'Stem ends in t or d: add an e → arbeiten → gearbeitet',
          ],
        },
      },
      { phrase: { text: 'Ich habe Fußball gespielt.', say: 'ihh HAH-buh FOOS-bahl guh-SHPEELT', means: 'I played soccer.' } },
      { speak: { text: 'Ich habe Deutsch gelernt.', say: 'ihh HAH-buh DOYTCH guh-LERNT', means: 'I learned German.' } },
      {
        check: {
          ask: 'Fill the gap: “Gestern ___ ich Brot gekauft.”',
          replies: ['habe', 'hast', 'hat'],
          right: 0,
          why: 'Ich goes with habe. Du takes hast, and er, sie and es take hat. The participle gekauft stays at the end.',
        },
      },
      {
        say: 'Strong verbs are the irregular ones. They keep ge- and end in -en, but the stem often changes, so you learn each one together with its participle.',
        board: {
          title: 'Strong verbs: ge + (new) stem + en',
          lines: [
            'essen → gegessen · trinken → getrunken',
            'sehen → gesehen · lesen → gelesen',
            'schreiben → geschrieben · nehmen → genommen',
            'finden → gefunden · sprechen → gesprochen',
            'Learn them as a set: essen, aß, gegessen',
          ],
        },
      },
      { phrase: { text: 'Wir haben Kaffee getrunken.', say: 'veer HAH-ben KAH-fay guh-TROONK-en', means: 'We drank coffee.' } },
      { speak: { text: 'Ich habe einen Film gesehen.', say: 'ihh HAH-buh INE-en FILM guh-ZAY-en', means: 'I saw a film.' } },
      { say: 'Many strong verbs change their vowel: trinken, trank, getrunken. Say each set aloud until it sounds right, and it will stick.' },
      {
        say: 'Two groups play by other rules. Verbs ending in -ieren, and verbs starting with be-, ver-, er- or ent-, take no ge- at all.',
        board: {
          title: 'No ge- at all',
          lines: [
            'studieren → studiert · telefonieren → telefoniert',
            'besuchen → besucht · bezahlen → bezahlt',
            'verstehen → verstanden · vergessen → vergessen',
            'erzählen → erzählt · entscheiden → entschieden',
          ],
        },
      },
      {
        say: 'And separable verbs, the ones with a prefix that jumps off, put the ge- in the middle: between the prefix and the stem.',
        board: {
          title: 'Separable verbs: prefix + ge + stem',
          lines: [
            'einkaufen → eingekauft',
            'anrufen → angerufen',
            'aufräumen → aufgeräumt',
            'Ich habe meine Oma angerufen.',
          ],
        },
      },
      {
        check: {
          ask: 'What is the participle of “anrufen” (to call someone)?',
          replies: ['geanrufen', 'angerufen', 'anrufgen'],
          right: 1,
          why: 'Separable verbs put ge- between prefix and stem: an + ge + rufen. The strong verb rufen keeps its -en, so it is angerufen.',
        },
      },
      { phrase: { text: 'Ich habe meine Oma angerufen.', say: 'ihh HAH-buh MINE-uh OH-mah AHN-guh-roo-fen', means: 'I called my grandma.' } },
      { say: 'Whatever the participle looks like, the frame never moves. Haben stays in second place, and the participle waits at the end.' },
      { say: 'To say you did not do something, put nicht in front of the participle: Ich habe nicht gearbeitet. I did not work.' },
      {
        lab: {
          title: 'Building a Perfekt sentence from cards',
          at: 0,
          intro: 'Come over to the demonstration table. I have laid out cards: people, helper verbs, objects and participles. Let’s build a sentence.',
          steps: [
            { do: 'Lay out “Ich” and “habe”', see: 'Ich habe … The card for habe sits in second place. Whatever else you add goes after it, and the participle will close the sentence.' },
            {
              do: 'Pick a participle for “kochen”',
              ask: 'Which participle card goes at the end?',
              replies: ['gekocht', 'kochte', 'gekochen'],
              right: 0,
              why: 'Kochen is regular: ge + koch + t = gekocht. Kochte is another tense, and gekochen would be a strong-verb pattern kochen does not follow.',
            },
            {
              do: 'Move “gestern” to the front',
              ask: 'Now where does “habe” stand?',
              replies: ['Gestern ich habe Suppe gekocht.', 'Gestern habe ich Suppe gekocht.', 'Gestern Suppe ich habe gekocht.'],
              right: 1,
              why: 'The verb stays in second place, so with gestern in first place the subject moves behind it: Gestern habe ich Suppe gekocht.',
            },
            {
              do: 'Turn over the card “studieren”',
              ask: 'Which participle card matches?',
              replies: ['gestudiert', 'studiert', 'studieren'],
              right: 1,
              why: 'Verbs ending in -ieren never take ge-. Ich habe in Berlin studiert: I studied in Berlin.',
            },
          ],
          record: 'Write three sentences about yesterday with habe and a participle. Underline the participle in each.',
          after: 'Habe in second place, participle last. That one frame carries most of the German you will say about the past.',
        },
      },
      { translate: { ask: 'Write in German: Yesterday I drank tea.', accept: ['Gestern habe ich Tee getrunken.', 'ich habe gestern tee getrunken'], hint: 'habe … getrunken' } },
      { translate: { ask: 'Write in German: We played soccer.', accept: ['Wir haben Fußball gespielt.', 'wir haben fussball gespielt'], hint: 'wir haben … gespielt' } },
      {
        listen: {
          text: 'Ich habe gestern lange geschlafen.',
          ask: 'What did the speaker do?',
          replies: ['Slept in late yesterday', 'Worked a long day yesterday', 'Will sleep late tomorrow'],
          right: 0,
          why: 'Habe … geschlafen is the Perfekt of schlafen: slept. Lange means for a long time, and gestern places it yesterday.',
        },
      },
      { speak: { text: 'Was hast du gestern gemacht?', say: 'vahs hahst doo GESS-tern guh-MAKHT', means: 'What did you do yesterday?' } },
      { speak: { text: 'Ich habe nicht gearbeitet.', say: 'ihh HAH-buh nihht guh-AR-bite-et', means: 'I did not work.' } },
      {
        check: {
          ask: 'Which sentence is correct? (I read a book yesterday.)',
          replies: ['Ich habe gestern gelesen ein Buch.', 'Ich gestern habe ein Buch gelesen.', 'Ich habe gestern ein Buch gelesen.'],
          right: 2,
          why: 'Habe takes second place, and the participle goes last: Ich habe gestern ein Buch gelesen. The other two put a word in the wrong place.',
        },
      },
      {
        explain: {
          ask: 'In your own words: where do haben and the participle go in a Perfekt sentence, and how is a regular participle built?',
          look: ['second', 'end', 'ge', 'stem'],
          model: 'Haben (conjugated) stands in second place, and the participle goes at the very end. A regular participle is ge + stem + t, like gemacht.',
        },
      },
      { pause: 'Fragen? Any questions about the Perfekt? Ask me. Hold V to talk, or type it.' },
      { say: 'For today’s homework you will tell your own yesterday. Do not worry about mistakes. Hauptsache, du redest: the main thing is that you speak.' },
    ],
    recap: [
      'The spoken past is the Perfekt: haben in second place and the participle at the end.',
      'Regular participles: ge + stem + t (gemacht). Strong ones change: gegessen, getrunken, gesehen. Learn them in sets.',
      'No ge- after be-, ver-, er-, ent- or with -ieren (besucht, studiert). Separable verbs: angerufen, eingekauft.',
      'A time word in first place pushes the subject behind haben: Gestern habe ich …',
    ],
    words: [
      { term: 'gestern', means: 'yesterday', say: 'GESS-tern' },
      { term: 'letzte Woche', means: 'last week', say: 'LETS-tuh VOKH-uh' },
      { term: 'das Wochenende', means: 'the weekend', say: 'dahs VOKH-en-en-duh' },
      { term: 'gemacht', means: 'made, done', say: 'guh-MAKHT' },
      { term: 'gespielt', means: 'played', say: 'guh-SHPEELT' },
      { term: 'gegessen', means: 'eaten', say: 'guh-GESS-en' },
      { term: 'getrunken', means: 'drunk', say: 'guh-TROONK-en' },
      { term: 'gesehen', means: 'seen', say: 'guh-ZAY-en' },
      { term: 'gelesen', means: 'read', say: 'guh-LAY-zen' },
      { term: 'besucht', means: 'visited', say: 'buh-ZOOKHT' },
      { term: 'studiert', means: 'studied (at a university)', say: 'shtoo-DEERT' },
      { term: 'angerufen', means: 'called (on the phone)', say: 'AHN-guh-roo-fen' },
    ],
    homework: {
      deed: 'Write and say five sentences about yesterday in the Perfekt',
      how: 'Think back over yesterday and write five true sentences with habe or hast and a participle: what you ate, drank, read, watched, made. Underline each participle and check any you are unsure of in a dictionary. Then read all five aloud.',
      link: 'https://learngerman.dw.com',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'germ201-2',
    title: 'Ich bin gefahren: the verbs that take sein',
    minutes: 14,
    goals: [
      'Choose sein or haben as the helper in the Perfekt',
      'Form the participles of the common verbs of movement and change',
      'Tell a short story that mixes haben and sein',
    ],
    steps: [
      {
        say: 'Guten Tag again. Last time every Perfekt used haben. Today a second helper joins: sein. Few verbs need it, but they are the busy ones.',
        board: {
          title: 'GERM 201 · Lesson 2: Ich bin gefahren',
          lines: [
            'The helper sein: bin, bist, ist, sind, seid',
            'Which verbs take sein, and why',
            'The participles to learn by heart',
            'One trap: fahren with an object',
          ],
        },
      },
      {
        say: 'The frame has not changed. Only the helper does. Sein stands in second place, and the participle stays last.',
        board: {
          title: 'sein in the Perfekt',
          lines: [
            'ich bin · du bist · er ist',
            'wir sind · ihr seid · sie sind',
            'Ich bin nach Berlin gefahren.',
            'Wir sind gestern spät nach Hause gekommen.',
          ],
        },
      },
      { phrase: { text: 'Ich bin nach Berlin gefahren.', say: 'ihh bin nahkh bair-LEEN guh-FAH-ren', means: 'I went (traveled) to Berlin.' } },
      { say: 'Think of sein as the destination helper. If you can ask “to where?” or “from what to what?”, a sein verb is probably hiding in the sentence.' },
      { say: 'Which verbs? Haben is the default. Use sein for two jobs: movement from one place to another, and a change from one state to another.',
        board: {
          title: 'When to use sein',
          lines: [
            '1. Going somewhere: gehen, fahren, kommen, fliegen, laufen',
            '2. Changing state: aufstehen, einschlafen, aufwachen',
            '3. Three special verbs: sein, bleiben, werden',
            'Everything else: haben',
          ],
        },
      },
      { say: 'The test works almost every time. For the rest, a good dictionary marks the helper: look for (sein) after the verb.' },
      {
        say: 'Here are the participles to know cold. They are all strong, so each one is learned as a set.',
        board: {
          title: 'The participles of sein-verbs',
          lines: [
            'gehen → gegangen · fahren → gefahren',
            'kommen → gekommen · fliegen → geflogen',
            'laufen → gelaufen · bleiben → geblieben',
            'aufstehen → aufgestanden · einschlafen → eingeschlafen',
            'sein → gewesen · werden → geworden',
          ],
        },
      },
      { phrase: { text: 'Ich bin um sieben aufgestanden.', say: 'ihh bin oom ZEE-ben OWF-guh-shtahn-den', means: 'I got up at seven.' } },
      { speak: { text: 'Wir sind nach Hause gegangen.', say: 'veer zint nahkh HOW-zuh guh-GAHNG-en', means: 'We went home.' } },
      {
        check: {
          ask: 'Fill the gap: “Wir ___ nach Wien geflogen.”',
          replies: ['haben', 'sind', 'seid'],
          right: 1,
          why: 'Fliegen is movement to a place, so it takes sein. Wir goes with sind. Seid belongs to ihr: Ihr seid geflogen.',
        },
      },
      {
        say: 'Watch two near-twins. Schlafen is to sleep, a state. Einschlafen is to fall asleep, a change. So: ich habe geschlafen, but ich bin eingeschlafen.',
      },
      { phrase: { text: 'Sie ist zu Hause geblieben.', say: 'zee ist tsoo HOW-zuh guh-BLEE-ben', means: 'She stayed at home.' } },
      { phrase: { text: 'Ich bin eingeschlafen.', say: 'ihh bin INE-guh-shlah-fen', means: 'I fell asleep.' } },
      {
        check: {
          ask: 'Why do we say “Ich habe geschlafen” but “Ich bin eingeschlafen”?',
          replies: ['Einschlafen is a change: falling asleep', 'Einschlafen is a separable verb, so it needs sein', 'It is just a random exception'],
          right: 0,
          why: 'Schlafen is a state (haben). Einschlafen is the change from awake to asleep, so it takes sein. Separable verbs do not always take sein.',
        },
      },
      { say: 'So the helper belongs to the verb. When the verb changes its meaning, the helper may change with it.' },
      {
        say: 'A trap. Fahren takes sein when you travel, but haben when you drive something, with a direct object. Ich bin gefahren, but ich habe das Auto gefahren.',
        board: {
          title: 'The trap: an object changes the helper',
          lines: [
            'Ich bin nach Hause gefahren. (I traveled home)',
            'Ich habe das Auto nach Hause gefahren. (I drove the car)',
            'Dancing, working, playing: haben',
            'Ich habe zwei Stunden getanzt. (no destination)',
          ],
        },
      },
      {
        say: 'One fact for later. In the south, in Austria and Switzerland, people say ich bin gesessen. In the north it is ich habe gesessen. Both are real.',
      },
      { say: 'Now hear a real morning told the way people tell it. Pay attention to the helpers: they change inside one story.' },
      {
        lab: {
          title: 'Uwe tells his weekend',
          at: 2,
          intro: 'Come sit at the Stammtisch. Uwe has a story about his weekend. Listen for the helper in every sentence.',
          steps: [
            { do: 'Listen to Uwe’s morning', see: 'Uwe says: “Am Samstag bin ich um sieben aufgestanden und habe Kaffee getrunken.” One breath, two helpers: aufstehen takes sein, trinken takes haben.' },
            {
              do: 'Finish Uwe’s next sentence',
              ask: '“Dann ___ ich zum Markt gegangen.” Which word fits?',
              replies: ['habe', 'bin'],
              right: 1,
              why: 'Gehen is movement, so it takes sein: Dann bin ich zum Markt gegangen.',
            },
            { do: 'Follow him home', see: 'Uwe says: “Ich habe Äpfel gekauft und bin nach Hause gelaufen.” Kaufen takes haben, laufen takes sein. The helper follows the verb, not the sentence.' },
            {
              do: 'Catch his last line',
              ask: '“Abends bin ich früh eingeschlafen.” Why bin?',
              replies: ['Einschlafen is a change of state', 'Abends always takes sein', 'Früh needs sein'],
              right: 0,
              why: 'Falling asleep is a change of state. The helper depends on the verb, never on the time of day.',
            },
          ],
          record: 'Write two sentences about your own morning: one with a sein verb and one with a haben verb. Circle each helper.',
          after: 'Gut gemacht! Now you can tell a day that moves, not just one that sits still.',
        },
      },
      { translate: { ask: 'Write in German: I went to the park. (on foot)', accept: ['Ich bin in den Park gegangen.', 'ich bin zum park gegangen', 'ich bin in den park gelaufen', 'ich bin zu fuß in den park gegangen', 'ich bin zu fuss in den park gegangen'], hint: 'bin … gegangen' } },
      { translate: { ask: 'Write in German: We stayed at home.', accept: ['Wir sind zu Hause geblieben.', 'wir sind zuhause geblieben'], hint: 'sind … geblieben' } },
      {
        listen: {
          text: 'Wir sind nach Italien geflogen.',
          ask: 'What did they do?',
          replies: ['They flew to Italy', 'They drove to Italy', 'They will fly to Italy tomorrow'],
          right: 0,
          why: 'Sind … geflogen is the Perfekt of fliegen, to fly. They went to Italy by plane.',
        },
      },
      { speak: { text: 'Ich bin zur Arbeit gelaufen.', say: 'ihh bin tsoor AR-bite guh-LOW-fen', means: 'I walked to work.' } },
      { speak: { text: 'Wo bist du gewesen?', say: 'voh bist doo guh-VAY-zen', means: 'Where have you been?' } },
      {
        check: {
          ask: 'Which helper? “Er ___ das neue Auto nach Hause gefahren.” (He drove the new car home.)',
          replies: ['ist', 'sind', 'hat'],
          right: 2,
          why: 'Das neue Auto is a direct object: he drove something. With an object, fahren takes haben. Without one, Er ist nach Hause gefahren.',
        },
      },
      {
        note: {
          prompt: 'Make a two-column list in your own words: ten verbs with sein, five with haben, each with its participle.',
          example: 'gehen — gegangen (sein) · essen — gegessen (haben)',
        },
      },
      { pause: 'Fragen? Any questions about sein or haben? Ask me. Hold V to talk, or type it.' },
      { say: 'When you are unsure, ask: does something travel from A to B, or change? Then sein. Otherwise haben. That test is right nearly every time.' },
    ],
    recap: [
      'Haben is the usual helper. Sein goes with movement from A to B and with change of state.',
      'The participles to know: gegangen, gefahren, gekommen, geflogen, gelaufen, geblieben, gewesen, geworden.',
      'Schlafen is haben, einschlafen is sein. A direct object brings haben back: Ich habe das Auto gefahren.',
      'The helper depends on the verb, not on the time. Sein: ich bin, du bist, er ist, wir sind.',
    ],
    words: [
      { term: 'gegangen', means: 'gone, walked', say: 'guh-GAHNG-en' },
      { term: 'gefahren', means: 'traveled, driven', say: 'guh-FAH-ren' },
      { term: 'gekommen', means: 'come', say: 'guh-KOM-men' },
      { term: 'geflogen', means: 'flown', say: 'guh-FLOH-gen' },
      { term: 'gelaufen', means: 'run, walked', say: 'guh-LOW-fen' },
      { term: 'geblieben', means: 'stayed', say: 'guh-BLEE-ben' },
      { term: 'gewesen', means: 'been', say: 'guh-VAY-zen' },
      { term: 'geworden', means: 'become', say: 'guh-VOR-den' },
      { term: 'aufgestanden', means: 'got up', say: 'OWF-guh-shtahn-den' },
      { term: 'eingeschlafen', means: 'fallen asleep', say: 'INE-guh-shlah-fen' },
      { term: 'nach Hause', means: 'home (going)', say: 'nahkh HOW-zuh' },
      { term: 'zu Hause', means: 'at home', say: 'tsoo HOW-zuh' },
    ],
    homework: {
      deed: 'Tell a trip you took in the Perfekt, five sentences with sein',
      how: 'Pick a trip or an outing, even to the store. Write five sentences about it. At least three must use sein: where you went, how, when you came back, where you stayed. Circle every helper and check each participle in a dictionary. Read it aloud once.',
      link: 'https://learngerman.dw.com',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'germ201-3',
    title: 'War, hatte, konnte: the simple past you speak',
    minutes: 13,
    goals: [
      'Say war and hatte in all persons',
      'Say what you had to, could and wanted to do with the modals',
      'Know why speakers prefer these forms to the Perfekt',
    ],
    steps: [
      {
        say: 'Guten Tag! There is a shortcut in spoken German. A few small verbs skip the Perfekt even in conversation. You will use them every day.',
        board: {
          title: 'GERM 201 · Lesson 3: War, hatte, konnte',
          lines: [
            'sein → war',
            'haben → hatte',
            'the modals → konnte, musste, wollte…',
            'es gab: there was, there were',
          ],
        },
      },
      {
        say: 'You could say Ich bin müde gewesen, and it is correct. But hardly anyone does. We say Ich war müde. It is shorter, and it sounds like a person.',
      },
      {
        say: 'War is the simple past of sein. Learn it as a set. Notice that ich and er, sie, es are the same.',
        board: {
          title: 'sein → war',
          lines: [
            'ich war · du warst · er/sie/es war',
            'wir waren · ihr wart · sie/Sie waren',
            'Gestern war ich müde.',
            'Wo warst du am Freitag?',
          ],
        },
      },
      { phrase: { text: 'Gestern war ich müde.', say: 'GESS-tern vahr ihh MEW-duh', means: 'Yesterday I was tired.' } },
      { speak: { text: 'Wo warst du gestern?', say: 'voh vahrst doo GESS-tern', means: 'Where were you yesterday?' } },
      {
        say: 'Hatte is the simple past of haben. Same trick: the stem is hatt-, and ich and er take the same form.',
        board: {
          title: 'haben → hatte',
          lines: [
            'ich hatte · du hattest · er/sie/es hatte',
            'wir hatten · ihr hattet · sie/Sie hatten',
            'Ich hatte keine Zeit.',
            'Wir hatten Hunger.',
          ],
        },
      },
      { phrase: { text: 'Ich hatte keine Zeit.', say: 'ihh HAH-tuh KINE-uh TSITE', means: 'I had no time.' } },
      {
        check: {
          ask: 'Fill the gap: “Gestern ___ wir müde.”',
          replies: ['war', 'waren', 'wart'],
          right: 1,
          why: 'Wir takes waren. War goes with ich and er, sie, es. Wart goes with ihr: Ihr wart müde.',
        },
      },
      {
        say: 'The modal verbs do the same. Take the stem of the infinitive, drop the umlaut, add -te. So können becomes konnte, not könnte.',
        board: {
          title: 'The modals in the simple past',
          lines: [
            'können → konnte (could, was able to)',
            'müssen → musste (had to)',
            'wollen → wollte (wanted to)',
            'dürfen → durfte (was allowed to)',
            'sollen → sollte (was supposed to)',
          ],
        },
      },
      { say: 'These are the verbs you use most, and the words people use most keep their old, short forms. That is why they skip the Perfekt.' },
      { say: 'Word order is the one you know from GERM 103. The modal is second, and the main verb is an infinitive at the end.' },
      { say: 'Mögen loses its umlaut, and its g too: ich mochte. Ich mochte ihn nicht: I did not like him. Do not mix it up with möchte, would like.' },
      {
        say: 'So: Ich musste gestern arbeiten. And with a time word first: Gestern musste ich arbeiten. The modal stays second.',
        board: {
          title: 'Modal + infinitive at the end',
          lines: [
            'Ich musste gestern arbeiten.',
            'Gestern konnte ich nicht kommen.',
            'Wir wollten ins Kino gehen.',
            'Er durfte nicht mitspielen.',
          ],
        },
      },
      { phrase: { text: 'Ich konnte nicht kommen.', say: 'ihh KON-tuh nihht KOM-men', means: 'I could not come.' } },
      { speak: { text: 'Ich musste arbeiten.', say: 'ihh MOOS-tuh AR-bite-en', means: 'I had to work.' } },
      {
        check: {
          ask: 'Which sentence is correct? (I had to work yesterday.)',
          replies: ['Ich müsste gestern arbeiten.', 'Ich musste gestern arbeiten.', 'Ich mussten gestern arbeiten.'],
          right: 1,
          why: 'In the simple past the umlaut disappears: musste. With the umlaut, müsste means would have to or should, a form for later.',
        },
      },
      {
        say: 'One more small word worth knowing: es gab, from geben. It means there was or there were. Es gab keinen Zug: there was no train.',
        board: {
          title: 'Es gab: there was / there were',
          lines: [
            'Es gab keinen Zug.',
            'Es gab viele Leute.',
            'Es gibt = there is · es gab = there was',
          ],
        },
      },
      { phrase: { text: 'Es gab keinen Zug.', say: 'ess GAHP KINE-en TSOOK', means: 'There was no train.' } },
      {
        lab: {
          title: 'Why were you not here on Friday?',
          at: 2,
          intro: 'Come sit at the Stammtisch. Uwe noticed you were missing on Friday, and you owe him a story.',
          steps: [
            { do: 'Hear Uwe’s question', see: 'Uwe asks: “Wo warst du am Freitag? Wir hatten einen Tisch für dich reserviert.” Warst and hatten: both simple past, both in everyday speech.' },
            {
              do: 'Choose your reply',
              ask: 'You had to work. Which reply is right?',
              replies: ['Ich muss arbeiten gestern.', 'Ich musste arbeiten.', 'Ich arbeiten musste.'],
              right: 1,
              why: 'Musste is the simple past of müssen, with the infinitive arbeiten last: Ich musste arbeiten.',
            },
            { do: 'Add a reason with hatte', see: 'You say: “Ich hatte viel zu tun.” Literally: I had much to do. A natural way to say I was swamped.' },
            { do: 'Hear Uwe’s answer', see: 'Uwe laughs: “Kein Problem! Letzte Woche war ich auch nicht da. Ich hatte Grippe.” War, then hatte, in the same breath.' },
          ],
          record: 'Write three sentences about a day you were busy: use war, hatte and one modal in the simple past.',
          after: 'Gut. Those three verbs carry half of everything you will say about the past.',
        },
      },
      { say: 'Notice that nobody used the Perfekt in that talk. That is how it sounds at a real table: war, hatte, modals.' },
      { speak: { text: 'Ich wollte schlafen.', say: 'ihh VOL-tuh SHLAH-fen', means: 'I wanted to sleep.' } },
      { translate: { ask: 'Write in German: I had no time.', accept: ['Ich hatte keine Zeit.'], hint: 'ich hatte …' } },
      { translate: { ask: 'Write in German: We were at home.', accept: ['Wir waren zu Hause.', 'wir waren zuhause'], hint: 'wir waren …' } },
      { translate: { ask: 'Write in German: He had to work.', accept: ['Er musste arbeiten.'], hint: 'er musste …' } },
      {
        listen: {
          text: 'Ich konnte gestern nicht kommen.',
          ask: 'What does the speaker say?',
          replies: ['I did not want to come yesterday', 'I could not come yesterday', 'I must come tomorrow'],
          right: 1,
          why: 'Konnte is the simple past of können: could. Nicht kommen: not come. So I could not come yesterday.',
        },
      },
      {
        explain: {
          ask: 'In your own words: when do you use war and hatte instead of the Perfekt, and what happens to the umlaut of the modals?',
          look: ['spoken', 'Perfekt', 'umlaut', 'konnte'],
          model: 'Speakers use war, hatte and the modals in the simple past instead of the Perfekt, even in conversation. The modals lose the umlaut: konnte, musste.',
        },
      },
      { pause: 'Fragen? Any questions about war, hatte or the modals? Ask me. Hold V to talk, or type it.' },
      { say: 'For homework you will say it out loud, in the shower if you must. These small verbs belong in your mouth, not on paper.' },
    ],
    recap: [
      'War and hatte are the simple past of sein and haben. Ich and er take the same form.',
      'The modals: konnte, musste, wollte, durfte, sollte. No umlaut, with an infinitive at the end.',
      'Speakers use these instead of the Perfekt: Ich war müde, not Ich bin müde gewesen.',
      'Es gab means there was or there were.',
    ],
    words: [
      { term: 'ich war', means: 'I was', say: 'ihh VAHR' },
      { term: 'wir waren', means: 'we were', say: 'veer VAH-ren' },
      { term: 'ich hatte', means: 'I had', say: 'ihh HAH-tuh' },
      { term: 'ich konnte', means: 'I could', say: 'ihh KON-tuh' },
      { term: 'ich musste', means: 'I had to', say: 'ihh MOOS-tuh' },
      { term: 'ich wollte', means: 'I wanted to', say: 'ihh VOL-tuh' },
      { term: 'ich durfte', means: 'I was allowed to', say: 'ihh DOOR-ftuh' },
      { term: 'ich sollte', means: 'I was supposed to', say: 'ihh ZOL-tuh' },
      { term: 'es gab', means: 'there was, there were', say: 'ess GAHP' },
      { term: 'Hunger haben', means: 'to be hungry', say: 'HOONG-uh HAH-ben' },
      { term: 'keine Zeit', means: 'no time', say: 'KINE-uh TSITE' },
      { term: 'die Grippe', means: 'the flu', say: 'dee GRIP-uh' },
    ],
    homework: {
      deed: 'Explain out loud why you did not do something this week',
      how: 'Choose three things you did not do this week. Say aloud why in German, with war, hatte or a modal. Keep it simple: Ich war müde. Ich hatte keine Zeit. Ich musste arbeiten. Write them down, then check the modal forms against the lesson.',
      link: 'https://learngerman.dw.com',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'germ201-4',
    title: 'Es war einmal…: the Präteritum and a whole story',
    minutes: 14,
    goals: [
      'Form the Präteritum of regular and common strong verbs',
      'Read a short tale and tell who did what',
      'Know when German uses the Präteritum and when the Perfekt',
    ],
    steps: [
      {
        say: 'Guten Tag! Today the Präteritum. You will hear it less than the Perfekt, but you will read it everywhere: novels, news, fairy tales.',
        board: {
          title: 'GERM 201 · Lesson 4: Es war einmal…',
          lines: [
            'The Präteritum: the written past',
            'Regular verbs: stem + te',
            'Strong verbs: the stem changes',
            'Reading a whole tale',
          ],
        },
      },
      { say: 'The rule of thumb: speaking, use the Perfekt. Writing a story, a report or news, use the Präteritum. And war, hatte and the modals, in both worlds.' },
      {
        say: 'Regular verbs first. Take the stem, add -te, then the personal ending. This is the same -t you saw in the participle.',
        board: {
          title: 'Regular verbs: stem + te + ending',
          lines: [
            'ich machte · du machtest · er machte',
            'wir machten · ihr machtet · sie machten',
            'lebte · wohnte · spielte · sagte',
            'Stem in t or d: arbeitete, redete',
          ],
        },
      },
      { phrase: { text: 'Sie lebte im Wald.', say: 'zee LAYP-tuh im VAHLT', means: 'She lived in the forest.' } },
      { speak: { text: 'Sie lebte im Wald.', say: 'zee LAYP-tuh im VAHLT', means: 'She lived in the forest.' } },
      {
        check: {
          ask: 'What is the Präteritum of “spielen”? “Er ___ den ganzen Tag.”',
          replies: ['gespielt', 'spielte', 'spielt'],
          right: 1,
          why: 'Regular verb: stem spiel + te = spielte. Gespielt is the participle, for the Perfekt. Spielt is the present.',
        },
      },
      { say: 'The Perfekt and the Präteritum mean the same thing. Only the style differs: one is for talking, the other for telling.' },
      {
        say: 'Strong verbs change their stem instead, and ich and er, sie, es have no ending at all. You met these forms in lesson 1: essen, aß, gegessen.',
        board: {
          title: 'Strong verbs: the stem changes',
          lines: [
            'gehen → ging · kommen → kam · sehen → sah',
            'geben → gab · nehmen → nahm · finden → fand',
            'essen → aß · fahren → fuhr · treffen → traf',
            'stehen → stand · schreiben → schrieb',
            'ich ging · du gingst · er ging · wir gingen',
          ],
        },
      },
      { say: 'Strong verbs are the old, common verbs. The ones you use most are the ones to learn by heart first.' },
      { say: 'A dictionary lists every strong verb in three forms: gehen, ging, gegangen. Check it whenever you meet a new one in print.' },
      { phrase: { text: 'Er ging in den Wald.', say: 'air GING in dane VAHLT', means: 'He went into the forest.' } },
      { phrase: { text: 'Sie sah einen alten Mann.', say: 'zee ZAH INE-en AHL-ten MAHN', means: 'She saw an old man.' } },
      {
        check: {
          ask: 'Which form fits? “Plötzlich ___ ein Fremder an die Tür.” (came)',
          replies: ['kam', 'kommte', 'kamt', 'gekommen'],
          right: 0,
          why: 'Kommen is strong: kommen, kam, gekommen. Kommte is not a word, and kamt would go with ihr.',
        },
      },
      {
        say: 'Separable verbs split again, just as in the present: the prefix goes to the end. Er stand früh auf. Sie rief ihre Mutter an.',
        board: {
          title: 'Separable verbs in the Präteritum',
          lines: [
            'aufstehen → Er stand früh auf.',
            'anrufen → Sie rief ihre Mutter an.',
            'ankommen → Der Zug kam spät an.',
            'Prefix to the end, like the present',
          ],
        },
      },
      { say: 'In the south, even storytellers speaking aloud prefer the Perfekt. In the north the Präteritum is heard a little more. Everyone reads both.' },
      { say: 'Inside quotation marks the characters talk the way people talk, often in the present. Only the narrator uses the Präteritum.' },
      { speak: { text: 'Er fand ein kleines Haus.', say: 'air FAHNT ine KLINE-ess HOWS', means: 'He found a little house.' } },
      {
        lab: {
          title: 'Reading a tale at the newspaper rack',
          at: 1,
          intro: 'Come to the newspaper rack. Frau Seidel has a tale in the Präteritum. Read it a line at a time and catch each verb.',
          steps: [
            { do: 'Read the opening', see: '“Es war einmal eine Müllerin. Sie lebte allein an einem Fluss.” War: sein. Lebte: a regular verb, stem leb + te. The tale opens with the Präteritum at once.' },
            {
              do: 'Read the second line',
              ask: '“Eines Tages kam ein Fremder an die Tür.” What is the infinitive of kam?',
              replies: ['kämmen', 'kommen', 'kamen'],
              right: 1,
              why: 'Kam is the Präteritum of kommen. Kämmen means to comb and is a different verb entirely.',
            },
            { do: 'Read the dialogue', see: '“Er sagte: ‚Ich habe Hunger.‘ Sie gab ihm Brot.” Sagte is regular and gab is strong, from geben. The spoken words inside the quotes are in the present.' },
            {
              do: 'Read the fourth line',
              ask: '“Er aß, bedankte sich und ging.” How many Präteritum verbs are there?',
              replies: ['Two', 'Three', 'Four'],
              right: 1,
              why: 'Aß (essen), bedankte (sich bedanken) and ging (gehen). Three verbs, three actions in order: that is how a tale moves.',
            },
            { do: 'Read the ending', see: '“Am nächsten Morgen stand auf dem Tisch ein goldener Becher.” Stand is stehen. Am nächsten Morgen is first, so the verb is second: the word-order rule never sleeps.' },
          ],
          record: 'Write a tale of your own in four sentences, each with a Präteritum verb. Begin with Es war einmal…',
          after: 'That is how a German tale reads. Now you can follow a simple tale, verb by verb.',
        },
      },
      { translate: { ask: 'Write in German, the written past: She lived in a small house.', accept: ['Sie lebte in einem kleinen Haus.', 'sie wohnte in einem kleinen haus'], hint: 'sie lebte …' } },
      { translate: { ask: 'Write in German: He went into the forest.', accept: ['Er ging in den Wald.'], hint: 'er ging …' } },
      {
        listen: {
          text: 'Der König hatte drei Söhne.',
          ask: 'What do we learn?',
          replies: ['The king has three sons today', 'Three sons visited the king', 'The king had three sons'],
          right: 2,
          why: 'Hatte is the simple past of haben, so this is the past. A tale begins like this: the king had three sons.',
        },
      },
      { say: 'So the tense tells you the setting: you are reading a story or a report, or you are hearing one told formally.' },
      { speak: { text: 'Es war einmal ein König.', say: 'ess vahr INE-mahl ine KUH-nihh', means: 'Once upon a time there was a king.' } },
      { phrase: { text: 'Er nahm das Brot und aß es.', say: 'air NAHM dahs BROHT oont AHSS ess', means: 'He took the bread and ate it.' } },
      {
        check: {
          ask: 'You tell a friend about your weekend over coffee. Which sentence is most natural?',
          replies: ['Ich ging ins Kino und sah einen Film.', 'Ich bin ins Kino gegangen und habe einen Film gesehen.', 'Ich gehte ins Kino.'],
          right: 1,
          why: 'Talking about your own weekend calls for the Perfekt. The Präteritum of Ich ging is correct but sounds like a book. Gehte is not a word.',
        },
      },
      {
        note: {
          prompt: 'Write the six Präteritum forms of one strong verb and one regular verb, in your own words.',
          example: 'gehen: ich ging, du gingst, er ging, wir gingen, ihr gingt, sie gingen',
        },
      },
      { pause: 'Fragen? Any questions about the Präteritum or the tale? Ask me. Hold V to talk, or type it.' },
      { say: 'Jacob and Wilhelm Grimm collected tales like these. Read one in German this week. The old words are hard, but you know the verbs that carry the story.' },
    ],
    recap: [
      'Written German tells stories in the Präteritum; speakers use the Perfekt, except for war, hatte and the modals.',
      'Regular verbs: stem + te (lebte, machte). Strong verbs change the stem (ging, kam, sah, gab); ich and er take no ending.',
      'Separable verbs send the prefix to the end: Er stand früh auf.',
      'A tale narrates in the Präteritum; the characters’ words inside quotes sound like everyday speech.',
    ],
    words: [
      { term: 'das Märchen', means: 'the fairy tale', say: 'dahs MAIR-hhen' },
      { term: 'es war einmal', means: 'once upon a time', say: 'ess vahr INE-mahl' },
      { term: 'eines Tages', means: 'one day', say: 'INE-ess TAH-gess' },
      { term: 'plötzlich', means: 'suddenly', say: 'PLUHTS-lihh' },
      { term: 'lebte', means: 'lived', say: 'LAYP-tuh' },
      { term: 'ging', means: 'went', say: 'GING' },
      { term: 'kam', means: 'came', say: 'KAHM' },
      { term: 'sah', means: 'saw', say: 'ZAH' },
      { term: 'gab', means: 'gave', say: 'GAHP' },
      { term: 'nahm', means: 'took', say: 'NAHM' },
      { term: 'fand', means: 'found', say: 'FAHNT' },
      { term: 'sagte', means: 'said', say: 'ZAHK-tuh' },
    ],
    homework: {
      deed: 'Read the first page of a Grimm fairy tale in German',
      how: 'Open one Grimm tale in German, such as Der Froschkönig. The original is old, so many words will be new: that is fine. Read the first paragraph. Underline every Präteritum verb and write its infinitive next to it. Look up only those verbs. A children’s version of the tale is fine too. Then retell the paragraph in English in two sentences.',
      link: 'https://de.wikisource.org/wiki/Kinder-_und_Hausm%C3%A4rchen',
    },
  },
];

export const EXAM = [
  {
    ask: 'Which sentence correctly says “I saw a film yesterday” in the spoken past?',
    replies: ['Ich habe gesehen gestern einen Film.', 'Ich bin gestern einen Film gesehen.', 'Ich habe gestern einen Film gesehen.', 'Ich sehe gestern einen Film gehabt.'],
    right: 2,
    why: 'The Perfekt of sehen uses haben in second place and the participle gesehen at the end. Sein is for movement and change only.',
  },
  {
    ask: 'What is the participle of “kaufen” (to buy), as in “Ich habe Brot ___”?',
    replies: ['kaufte', 'gekaufen', 'gekauft', 'kauft'],
    right: 2,
    why: 'Kaufen is regular: ge + kauf + t = gekauft. Kaufte is the Präteritum, and kauft is the present.',
  },
  {
    ask: 'What is the participle of “telefonieren”, as in “Ich habe mit Oma ___”?',
    replies: ['getelefoniert', 'telefoniert', 'telefonieren', 'telefoniertet'],
    right: 1,
    why: 'Verbs ending in -ieren take no ge-: telefoniert. The same is true of studiert and probiert.',
  },
  {
    ask: 'Which helper fits? “Wir ___ nach Hamburg gefahren.”',
    replies: ['sind', 'haben', 'seid', 'ist'],
    right: 0,
    why: 'Fahren to a place is movement, so it takes sein, and wir goes with sind. Seid is for ihr, and ist for er, sie and es.',
  },
  {
    ask: 'Which of these verbs takes haben in the Perfekt?',
    replies: ['bleiben', 'aufstehen', 'kommen', 'schlafen'],
    right: 3,
    why: 'Schlafen is a state, so ich habe geschlafen. Bleiben, aufstehen and kommen are change or movement and take sein.',
  },
  {
    ask: 'Which form is right? “Gestern ___ ich sehr müde.” (Yesterday I was very tired.)',
    replies: ['war', 'bin', 'habe', 'wurde'],
    right: 0,
    why: 'Speakers use war for the past of sein. Ich bin gewesen exists but sounds stiff, and wurde means became.',
  },
  {
    ask: 'Which form fits? “Er ___ keine Zeit.” (He had no time.)',
    replies: ['hatten', 'hatte', 'hattest', 'haben'],
    right: 1,
    why: 'Hatte is the simple past of haben for ich and er, sie, es. Hatten goes with wir and sie, and hattest with du.',
  },
  {
    ask: 'Which form is the Präteritum of “gehen”? “Sie ___ nach Hause.”',
    replies: ['gegangen', 'gehte', 'geht', 'ging'],
    right: 3,
    why: 'Gehen is strong: gehen, ging, gegangen. Gehte is not a word, and gegangen is the participle.',
  },
  {
    ask: 'Which sentence would you most likely find in a printed fairy tale?',
    replies: ['Es war einmal ein König, der lebte in einem Schloss.', 'Ich bin gestern durch den Wald gegangen.', 'Wir haben heute Pizza gegessen.', 'Hast du schon gegessen?'],
    right: 0,
    why: 'Tales are told in the Präteritum: war, lebte. The other three are Perfekt, the tense of everyday talk.',
  },
  {
    ask: 'Which sentence says “I could not come yesterday” correctly?',
    replies: ['Ich könnte gestern nicht kommen.', 'Ich kann gestern nicht kommen.', 'Ich habe gestern nicht gekonnt kommen.', 'Ich konnte gestern nicht kommen.'],
    right: 3,
    why: 'The simple past of können is konnte, with no umlaut, and the infinitive kommen goes at the end. Könnte means would be able to.',
  },
];
