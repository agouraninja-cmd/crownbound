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
  {
    "id": "germ201-5",
    "title": "Mein Wochenende: a whole weekend in the Perfekt",
    "minutes": 14,
    "goals": [
      "Tell six true things about a weekend with the right helper each time",
      "Share one helper between two verbs, or give each its own",
      "Check your own sentences with a three-point test"
    ],
    "steps": [
      {
        "say": "Guten Tag! Unit 2 starts today, and it is all practice. You know the pieces from unit 1. Now you use them on a whole weekend until they feel easy.",
        "board": {
          "title": "GERM 201 · Lesson 5: Mein Wochenende",
          "lines": [
            "Practice: a whole weekend, six sentences",
            "Haben or sein, without stopping to think",
            "One helper for two verbs, or two helpers",
            "A three-point check of your own work"
          ]
        }
      },
      {
        "say": "First, one worked case. Here is Lena’s Saturday in five sentences. Read them slowly and watch the helper in each one.",
        "board": {
          "title": "Lenas Wochenende",
          "lines": [
            "Am Samstag bin ich früh aufgestanden.",
            "Ich habe Brötchen gekauft und Kaffee gekocht.",
            "Dann bin ich mit dem Rad zum See gefahren.",
            "Wir haben dort Fußball gespielt.",
            "Am Abend habe ich einen Film gesehen."
          ]
        }
      },
      {
        "phrase": {
          "text": "Am Samstag bin ich früh aufgestanden.",
          "say": "ahm ZAHMS-tahk bin ihh FREW OWF-guh-shtahn-den",
          "means": "On Saturday I got up early."
        }
      },
      {
        "say": "Notice what Lena never does. She never leaves the participle in the middle. The time and the place sit between the helper and the participle."
      },
      {
        "say": "Count the helpers. Aufstehen and fahren are movement or change, so they take sein. Kaufen, kochen, spielen and sehen take haben."
      },
      {
        "phrase": {
          "text": "Ich habe Brötchen gekauft und Kaffee gekocht.",
          "say": "ihh HAH-buh BRUHT-hhen guh-KOWFT oont KAH-fay guh-KOKHT",
          "means": "I bought rolls and made coffee."
        }
      },
      {
        "say": "Look at that sentence again. Two verbs, but haben appears once. When both verbs take the same helper, you say it once and end with two participles.",
        "board": {
          "title": "One helper or two?",
          "lines": [
            "Same helper: say it once.",
            "Ich habe gekocht und gegessen.",
            "Different helpers: say both.",
            "Ich bin nach Hause gegangen und habe geschlafen."
          ]
        }
      },
      {
        "check": {
          "ask": "Which sentence is right? (I went home and slept.)",
          "replies": [
            "Ich bin nach Hause gegangen und habe geschlafen.",
            "Ich habe nach Hause gegangen und geschlafen.",
            "Ich bin nach Hause gegangen und geschlafen."
          ],
          "right": 0,
          "why": "Gehen needs sein and schlafen needs haben, so each verb gets its own helper. One helper for both would be wrong for one of them."
        }
      },
      {
        "speak": {
          "text": "Ich bin nach Hause gegangen und habe geschlafen.",
          "say": "ihh bin nahkh HOW-zuh guh-GAHNG-en oont HAH-buh guh-SHLAH-fen",
          "means": "I went home and slept."
        }
      },
      {
        "say": "Hear the rhythm: bin gegangen, habe geschlafen. Two helpers, two participles. Say it a few times until it sits in your ear."
      },
      {
        "say": "Your helper test has two questions. Does something travel from A to B? Does something change from one state to another? If yes, sein. Otherwise haben."
      },
      {
        "say": "In the lab, trust the two questions, not your feeling. A feeling for what sounds right takes months to grow. The questions work today."
      },
      {
        "lab": {
          "title": "Haben or sein? Sorting the cards",
          "at": 0,
          "intro": "Come to the demonstration table. I have cards with verbs from a weekend. Each one needs its helper, and you decide.",
          "steps": [
            {
              "do": "Sort the card “aufwachen”",
              "ask": "Which sentence is right?",
              "replies": [
                "Ich bin um acht aufgewacht.",
                "Ich habe um acht aufgewacht.",
                "Ich bin um acht aufwachen."
              ],
              "right": 0,
              "why": "Waking up is a change of state, from asleep to awake, so it takes sein: ich bin aufgewacht."
            },
            {
              "do": "Sort the card “tanzen”",
              "ask": "Which sentence is right?",
              "replies": [
                "Wir haben bis elf getanzt.",
                "Wir sind bis elf getanzt.",
                "Wir haben bis elf getanzen."
              ],
              "right": 0,
              "why": "Dancing in one place is an activity with no change of place or state, so haben. Tanzen is regular: getanzt."
            },
            {
              "do": "Sort the card “fallen”",
              "ask": "Which sentence is right? (The glass fell.)",
              "replies": [
                "Das Glas ist gefallen.",
                "Das Glas hat gefallen.",
                "Das Glas ist gefallt."
              ],
              "right": 0,
              "why": "Falling is movement from up to down, so sein. Fallen is strong: gefallen."
            },
            {
              "do": "Sort the card “bleiben”",
              "ask": "Which sentence is right?",
              "replies": [
                "Ich bin zu Hause geblieben.",
                "Ich habe zu Hause geblieben.",
                "Ich bin zu Hause gebleibt."
              ],
              "right": 0,
              "why": "Bleiben is one of the odd ones: you do not move, but it takes sein, like sein and werden. Learn it as a fact."
            }
          ],
          "record": "Write the helper and participle for five verbs from your own week, such as ich bin … or ich habe …",
          "after": "Two questions, one decision. You sorted a whole weekend in a minute."
        }
      },
      {
        "say": "Look at the cards you sorted. Waking, falling, staying, going: sein. Doing something to an object, or an activity in one place: haben."
      },
      {
        "say": "Time words can open a sentence. When they do, the helper stays in second place and the subject steps behind it.",
        "board": {
          "title": "Time words first",
          "lines": [
            "Am Samstag bin ich früh aufgestanden.",
            "Danach habe ich gefrühstückt.",
            "Später sind wir ins Kino gegangen.",
            "Verb second, subject third."
          ]
        }
      },
      {
        "speak": {
          "text": "Später sind wir ins Kino gegangen.",
          "say": "SHPAY-ter zint veer ins KEE-noh guh-GAHNG-en",
          "means": "Later we went to the cinema."
        }
      },
      {
        "say": "Now the skill that matters most in practice: checking your own work. Use this three-point test on every sentence you write.",
        "board": {
          "title": "The three-point check",
          "lines": [
            "1. Helper in second place, matching the person?",
            "2. Participle in last place?",
            "3. Right helper? Travel or change means sein."
          ]
        }
      },
      {
        "say": "Run the check in your head as you write. After a week of practice it takes about two seconds a sentence."
      },
      {
        "check": {
          "ask": "Check this one: “Gestern habe ich nach Hause gegangen.” What is wrong?",
          "replies": [
            "The helper: it should be bin, because gehen is movement",
            "The participle should stand in second place",
            "Nothing, the sentence is correct"
          ],
          "right": 0,
          "why": "Point 3 fails: gehen to a place takes sein. The correct sentence is: Gestern bin ich nach Hause gegangen."
        }
      },
      {
        "translate": {
          "ask": "Write in German: On Sunday I stayed at home and cooked.",
          "accept": [
            "Am Sonntag bin ich zu Hause geblieben und habe gekocht.",
            "Ich bin am Sonntag zu Hause geblieben und habe gekocht."
          ],
          "hint": "bin … geblieben"
        }
      },
      {
        "translate": {
          "ask": "Write in German: Then we drove to the lake.",
          "accept": [
            "Dann sind wir zum See gefahren.",
            "Danach sind wir zum See gefahren."
          ],
          "hint": "sind wir … gefahren"
        }
      },
      {
        "phrase": {
          "text": "Wir haben bis elf getanzt.",
          "say": "veer HAH-ben bis ELF guh-TAHNTST",
          "means": "We danced until eleven."
        }
      },
      {
        "phrase": {
          "text": "Wir sind mit dem Rad zum See gefahren.",
          "say": "veer zint mit daym RAHT tsoom ZAY guh-FAH-ren",
          "means": "We rode our bikes to the lake."
        }
      },
      {
        "speak": {
          "text": "Ich habe lange gefrühstückt.",
          "say": "ihh HAH-buh LAHNG-uh guh-FREW-shtewkt",
          "means": "I had a long breakfast."
        }
      },
      {
        "listen": {
          "text": "Ich bin spät aufgewacht und habe lange gefrühstückt.",
          "ask": "What happened?",
          "replies": [
            "He woke up late, then had a long breakfast",
            "He had a long breakfast, then fell asleep",
            "He got up early and went out"
          ],
          "right": 0,
          "why": "Aufgewacht with bin is waking up, spät is late, and gefrühstückt with habe is had breakfast, lange for a long time."
        }
      },
      {
        "explain": {
          "ask": "In your own words: how do you choose between haben and sein, and what happens when two verbs share a helper?",
          "look": [
            "sein",
            "haben",
            "change",
            "once"
          ],
          "model": "Sein if the verb moves you from A to B or changes a state, otherwise haben. If both verbs take the same helper, say it once and end with two participles; if not, give each its own."
        }
      },
      {
        "pause": "Fragen? Any questions about haben, sein or sharing a helper? Ask me. Hold V to talk, or type it."
      },
      {
        "say": "For homework you tell your own weekend. Six sentences, then say them aloud. Practice makes the helpers automatic."
      }
    ],
    "recap": [
      "A weekend in the Perfekt is a string of short frames: helper second, participle last.",
      "Sein for travel and change, haben for the rest; bleiben is an odd one that takes sein.",
      "Two verbs with the same helper share it once; different helpers each get their own.",
      "The three-point check: helper in place, participle last, right helper."
    ],
    "words": [
      {
        "term": "am Samstag",
        "means": "on Saturday",
        "say": "ahm ZAHMS-tahk"
      },
      {
        "term": "danach",
        "means": "afterwards",
        "say": "dah-NAHKH"
      },
      {
        "term": "später",
        "means": "later",
        "say": "SHPAY-ter"
      },
      {
        "term": "aufgewacht",
        "means": "woken up",
        "say": "OWF-guh-vahkht"
      },
      {
        "term": "gefrühstückt",
        "means": "had breakfast",
        "say": "guh-FREW-shtewkt"
      },
      {
        "term": "getanzt",
        "means": "danced",
        "say": "guh-TAHNTST"
      },
      {
        "term": "gefallen",
        "means": "fallen",
        "say": "guh-FAH-len"
      },
      {
        "term": "der See",
        "means": "the lake",
        "say": "dair ZAY"
      },
      {
        "term": "das Rad",
        "means": "the bike",
        "say": "dahs RAHT"
      },
      {
        "term": "das Brötchen",
        "means": "the bread roll",
        "say": "dahs BRUHT-hhen"
      },
      {
        "term": "das Kino",
        "means": "the cinema",
        "say": "dahs KEE-noh"
      },
      {
        "term": "lange",
        "means": "for a long time",
        "say": "LAHNG-uh"
      }
    ],
    "homework": {
      "deed": "Write six sentences about last weekend in the Perfekt and say them",
      "how": "1. List six things you really did last weekend, in order. 2. Write each as a Perfekt sentence, and start two with a time word like Am Samstag or Danach. 3. Circle the helper and underline the participle in each, then run the three-point check. 4. Look up any participle you are unsure of. 5. Read the six sentences aloud, recording yourself on your phone. Keep the page and the recording.",
      "link": "https://www.verbformen.de"
    }
  },
  {
    "id": "germ201-6",
    "title": "Fehlerjagd: catching Perfekt mistakes",
    "minutes": 14,
    "goals": [
      "Spot and fix the five most common Perfekt mistakes",
      "Use the mixed verbs that take a stem change and a -t",
      "Proofread your own German in a fixed order"
    ],
    "steps": [
      {
        "say": "Guten Tag! Today you are an editor. Good editors do not read everything at once. They hunt for the same few mistakes in the same order.",
        "board": {
          "title": "GERM 201 · Lesson 6: Fehlerjagd",
          "lines": [
            "Five mistakes that cause most errors",
            "Mixed verbs: gebracht, gedacht",
            "A proofreading order you can reuse"
          ]
        }
      },
      {
        "say": "These five mistakes cause most learner errors in the Perfekt. Once you know them, you will see them everywhere, in your writing and in other people’s.",
        "board": {
          "title": "The five usual mistakes",
          "lines": [
            "1 Wrong helper: Ich habe nach Berlin gefahren",
            "2 Participle not last: Ich habe gelesen ein Buch",
            "3 A ge- that does not belong: gebesucht",
            "4 Wrong ending: gegessent, gesehent",
            "5 Helper does not match the person: Ich hat"
          ]
        }
      },
      {
        "say": "Number two is a habit from English. The participle is the last word, even after a long time phrase: Ich habe gestern Abend lange ein Buch gelesen."
      },
      {
        "say": "Number one is the most common. Fahren to a place needs sein: Ich bin nach Berlin gefahren. If you can ask “to where?”, think sein."
      },
      {
        "say": "Number three catches people who learned ge- too well. Verbs in be-, ver-, er-, ent- and -ieren take no ge-: besucht, bezahlt, verstanden."
      },
      {
        "say": "Number four happens when a strong verb is treated as regular: gesehent, gegessent. Ask whether the verb is strong. If so, it ends in -en."
      },
      {
        "check": {
          "ask": "Which sentence has no mistake? (I visited my aunt.)",
          "replies": [
            "Ich habe meine Tante besucht.",
            "Ich habe meine Tante gebesucht.",
            "Ich bin meine Tante besucht."
          ],
          "right": 0,
          "why": "Besuchen starts with be-, so it takes no ge-: besucht. It also takes haben, since you visit someone and do not travel into them."
        }
      },
      {
        "phrase": {
          "text": "Wir haben das Kind Anna genannt.",
          "say": "veer HAH-ben dahs KINT AH-nah guh-NAHNT",
          "means": "We named the child Anna."
        }
      },
      {
        "phrase": {
          "text": "Ich habe die Hausaufgaben vergessen.",
          "say": "ihh HAH-buh dee HOWS-owf-gah-ben fair-GESS-en",
          "means": "I forgot the homework."
        }
      },
      {
        "say": "Now a small group that mixes the two systems. Mixed verbs take the -t of a regular verb and change the stem like a strong one.",
        "board": {
          "title": "Mixed verbs: stem change + t",
          "lines": [
            "bringen → gebracht",
            "denken → gedacht",
            "kennen → gekannt · nennen → genannt",
            "Ich habe an dich gedacht.",
            "Er hat mir ein Geschenk gebracht."
          ]
        }
      },
      {
        "phrase": {
          "text": "Ich habe an dich gedacht.",
          "say": "ihh HAH-buh ahn dihh guh-DAHKHT",
          "means": "I thought of you."
        }
      },
      {
        "say": "Wissen is a mixed verb too, gewusst. But speakers say wusste, like war and hatte: Ich wusste das nicht. Gewusst is correct, just less common."
      },
      {
        "speak": {
          "text": "Ich habe einen Fehler gemacht.",
          "say": "ihh HAH-buh INE-en FAY-ler guh-MAKHT",
          "means": "I made a mistake."
        }
      },
      {
        "lab": {
          "title": "Frau Seidel’s red pencil",
          "at": 1,
          "intro": "Come to the newspaper rack. Frau Seidel has marked up a learner’s diary with her red pencil. Find the mistake in each line.",
          "steps": [
            {
              "do": "Read: “Ich habe gestern nach München gefahren.”",
              "ask": "What is wrong?",
              "replies": [
                "The helper: it must be bin",
                "The participle is in the wrong place",
                "Nothing, it is correct"
              ],
              "right": 0,
              "why": "Travel to a place takes sein: Ich bin gestern nach München gefahren."
            },
            {
              "do": "Read: “Ich habe meinen Opa gebesucht.”",
              "ask": "What is wrong?",
              "replies": [
                "There is a ge- that does not belong",
                "The helper should be bin",
                "The verb should be besuchten"
              ],
              "right": 0,
              "why": "Be- verbs take no ge-: Ich habe meinen Opa besucht."
            },
            {
              "do": "Read: “Wir haben gestern gegessen Pizza.”",
              "ask": "What is wrong?",
              "replies": [
                "The participle must stand last",
                "Gegessen should be gegessent",
                "The helper should be sind"
              ],
              "right": 0,
              "why": "In the Perfekt the participle closes the sentence: Wir haben gestern Pizza gegessen."
            },
            {
              "do": "Read: “Er hat mir ein Geschenk gebringt.”",
              "ask": "What is wrong?",
              "replies": [
                "Bringen is a mixed verb: gebracht",
                "Hat should be ist",
                "Mir should come after the participle"
              ],
              "right": 0,
              "why": "Bringen changes its stem and takes -t: gebracht. Gebringt is not a word."
            }
          ],
          "record": "Write one corrected sentence for each of the four mistakes you found.",
          "after": "That is how an editor works: one question at a time, never everything at once."
        }
      },
      {
        "say": "Here is the proofreading order. Run it on every draft. The order matters, because each step makes the next one easier.",
        "board": {
          "title": "Proofreading order",
          "lines": [
            "1. Find the helper: second place, right person?",
            "2. Find the participle: at the end?",
            "3. Is the helper right? Travel or change?",
            "4. Look at the participle’s shape: ge-? -t or -en?"
          ]
        }
      },
      {
        "phrase": {
          "text": "Was hast du mitgebracht?",
          "say": "vahs hahst doo MIT-guh-brahkht",
          "means": "What did you bring with you?"
        }
      },
      {
        "check": {
          "ask": "What is the participle of “bringen” in “Ich habe Brot ___”?",
          "replies": [
            "gebringt",
            "gebracht",
            "gebrungen"
          ],
          "right": 1,
          "why": "Bringen is a mixed verb: stem change to brach- and a -t ending. Gebringt and gebrungen are the forms learners guess."
        }
      },
      {
        "say": "Number five is sneaky because it is simple: ich habe, du hast, er hat. Say all three aloud once and the helper will match the person."
      },
      {
        "say": "When you are unsure, do not guess. A dictionary like the Duden or a verb table like Verbformen shows the helper and the participle in one line."
      },
      {
        "say": "One habit worth building: keep a list of your own mistakes. Most learners repeat the same two or three. Know yours and you can catch them."
      },
      {
        "translate": {
          "ask": "Write in German: I forgot my homework.",
          "accept": [
            "Ich habe meine Hausaufgaben vergessen.",
            "Ich habe die Hausaufgaben vergessen."
          ],
          "hint": "habe … vergessen"
        }
      },
      {
        "translate": {
          "ask": "Write in German: What did you bring?",
          "accept": [
            "Was hast du mitgebracht?",
            "Was hast du gebracht?",
            "Was habt ihr mitgebracht?"
          ],
          "hint": "Was hast du …"
        }
      },
      {
        "speak": {
          "text": "Er hat meinen Namen vergessen.",
          "say": "air haht MINE-en NAH-men fair-GESS-en",
          "means": "He forgot my name."
        }
      },
      {
        "speak": {
          "text": "Ich habe es nicht gewusst.",
          "say": "ihh HAH-buh ess nihht guh-VOOST",
          "means": "I did not know it."
        }
      },
      {
        "listen": {
          "text": "Ich habe an dich gedacht, aber nicht angerufen.",
          "ask": "What did the speaker not do?",
          "replies": [
            "Think of you",
            "Call",
            "Buy a gift"
          ],
          "right": 1,
          "why": "Gedacht is thought of, but nicht angerufen means did not call. Anrufen is separable: an + ge + rufen."
        }
      },
      {
        "explain": {
          "ask": "In your own words: name two of the five usual mistakes and say how to catch each one.",
          "look": [
            "helper",
            "ge-",
            "last",
            "sein"
          ],
          "model": "Wrong helper: ask whether the verb travels or changes, then sein. A stray ge-: be-, ver-, er-, ent- and -ieren verbs take none. Participle not last: move it to the end."
        }
      },
      {
        "pause": "Fragen? Which mistake do you make most? Ask me, or type it. Hold V to talk."
      },
      {
        "say": "For homework you hunt mistakes in your own German. Real mistakes are the best teacher, so do not hide them."
      }
    ],
    "recap": [
      "Five mistakes cause most Perfekt errors: wrong helper, participle not last, a stray ge-, a wrong ending, a helper that does not fit the person.",
      "Mixed verbs change the stem and take -t: gebracht, gedacht, gekannt, genannt. Speakers prefer wusste to gewusst.",
      "Proofread in order: helper, participle, which helper, shape of the participle.",
      "Look a participle up instead of guessing, and keep a list of your own mistakes."
    ],
    "words": [
      {
        "term": "das Geschenk",
        "means": "the gift",
        "say": "dahs guh-SHENK"
      },
      {
        "term": "gebracht",
        "means": "brought",
        "say": "guh-BRAHKHT"
      },
      {
        "term": "mitgebracht",
        "means": "brought along",
        "say": "MIT-guh-brahkht"
      },
      {
        "term": "gedacht",
        "means": "thought",
        "say": "guh-DAHKHT"
      },
      {
        "term": "gekannt",
        "means": "known (a person)",
        "say": "guh-KAHNT"
      },
      {
        "term": "genannt",
        "means": "named, called",
        "say": "guh-NAHNT"
      },
      {
        "term": "gewusst",
        "means": "known (a fact)",
        "say": "guh-VOOST"
      },
      {
        "term": "vergessen",
        "means": "forgotten",
        "say": "fair-GESS-en"
      },
      {
        "term": "der Fehler",
        "means": "the mistake",
        "say": "dair FAY-ler"
      },
      {
        "term": "die Hausaufgaben",
        "means": "the homework",
        "say": "dee HOWS-owf-gah-ben"
      },
      {
        "term": "korrigieren",
        "means": "to correct",
        "say": "ko-ri-GEE-ren"
      }
    ],
    "homework": {
      "deed": "Hunt the mistakes in ten of your own Perfekt sentences",
      "how": "1. Take the six sentences from your weekend homework, or write ten new Perfekt sentences about this week. 2. Run the proofreading order on each one, writing the helper, the participle and the helper test beside it. 3. Look up every participle you are unsure of in a verb table. 4. Fix every mistake and write down the mistake and the rule on a list titled “My mistakes”. 5. Keep the page and the list.",
      "link": "https://www.verbformen.de"
    }
  },
  {
    "id": "germ201-7",
    "title": "Zuerst, dann, danach: telling things in order",
    "minutes": 14,
    "goals": [
      "Order events with time words and keep the verb in second place",
      "Join clauses with und, aber, denn and oder without changing the order",
      "Tell an eight-sentence story that does not repeat “und dann”"
    ],
    "steps": [
      {
        "say": "Guten Tag! A story is more than a list of sentences. Today you learn the little words that put events in order, and the one rule that goes with them.",
        "board": {
          "title": "GERM 201 · Lesson 7: Zuerst, dann, danach",
          "lines": [
            "Time words open a sentence",
            "The verb stays second",
            "und, aber, denn, oder: no change in order",
            "A story that flows"
          ]
        }
      },
      {
        "say": "Time words show where you are in the story. Zuerst is first, dann is then, danach is afterwards, später is later, schließlich is finally.",
        "board": {
          "title": "The story ladder",
          "lines": [
            "zuerst · dann · danach",
            "später · inzwischen",
            "plötzlich · schließlich",
            "am Ende"
          ]
        }
      },
      {
        "say": "Try the ladder on a real morning. Zuerst, dann, danach: with only those three you could narrate a whole morning and be understood."
      },
      {
        "phrase": {
          "text": "Zuerst bin ich zum Bäcker gegangen.",
          "say": "tsoo-AIRST bin ihh tsoom BEK-er guh-GAHNG-en",
          "means": "First I went to the baker."
        }
      },
      {
        "say": "Notice that zuerst sits in first place and the verb sits right behind it. If you remember one thing today, remember that."
      },
      {
        "say": "Each of these time words fills first place. So the helper takes second place and the subject moves behind it. You know this from lesson 1.",
        "board": {
          "title": "Time word first: verb second",
          "lines": [
            "Zuerst bin ich zum Bäcker gegangen.",
            "Danach habe ich Kaffee getrunken.",
            "Plötzlich hat es geregnet.",
            "Schließlich sind wir nach Hause gegangen."
          ]
        }
      },
      {
        "phrase": {
          "text": "Danach habe ich Kaffee getrunken.",
          "say": "dah-NAHKH HAH-buh ihh KAH-fay guh-TROONK-en",
          "means": "After that I drank coffee."
        }
      },
      {
        "check": {
          "ask": "Which word order is right? (Then we ate.)",
          "replies": [
            "Dann haben wir gegessen.",
            "Dann wir haben gegessen.",
            "Dann gegessen haben wir."
          ],
          "right": 0,
          "why": "Dann fills first place, so haben follows it at once and wir comes third. The participle stays last."
        }
      },
      {
        "say": "Now four small words behave differently. Und, aber, denn and oder join clauses but take no place in the sentence. Normal order carries on.",
        "board": {
          "title": "und · aber · denn · oder",
          "lines": [
            "Wir wollten bleiben, aber wir hatten keine Zeit.",
            "Ich bin müde, denn ich habe schlecht geschlafen.",
            "Ich habe gekocht, und er hat gegessen.",
            "The subject comes straight after the joining word."
          ]
        }
      },
      {
        "phrase": {
          "text": "Wir wollten bleiben, aber wir hatten keine Zeit.",
          "say": "veer VOL-ten BLY-ben AH-ber veer HAH-ten KINE-uh TSITE",
          "means": "We wanted to stay, but we had no time."
        }
      },
      {
        "say": "Compare the English: but we had no time. The order is the same in German, which is why und, aber and denn are easy."
      },
      {
        "say": "A warning. Weil also means because, but it sends the verb to the end of the clause. That is a topic for GERM 202. With denn, nothing moves."
      },
      {
        "check": {
          "ask": "Which word, put in first place, makes the verb come right behind it?",
          "replies": [
            "dann",
            "aber",
            "denn"
          ],
          "right": 0,
          "why": "Dann is a time word and fills first place, so the verb follows. Aber and denn only join clauses and take no place in the order."
        }
      },
      {
        "lab": {
          "title": "Uwe’s story, in order",
          "at": 2,
          "intro": "Come to the stammtisch table. Uwe is telling his Salzburg trip, and his story cards got mixed up. Put them in order with the right words.",
          "steps": [
            {
              "do": "Read Uwe’s first card",
              "see": "Zuerst sind wir nach Salzburg gefahren. Zuerst is in first place, sind is second and wir third."
            },
            {
              "do": "Add “Dann” to the second card",
              "ask": "Which sentence is right?",
              "replies": [
                "Dann haben wir Kaffee getrunken.",
                "Dann wir haben Kaffee getrunken.",
                "Dann wir Kaffee haben getrunken."
              ],
              "right": 0,
              "why": "Dann takes first place, so the helper comes second and the subject third."
            },
            {
              "do": "Join two thoughts with “aber”",
              "ask": "We wanted to stay, but we had no time.",
              "replies": [
                "Wir wollten bleiben, aber wir hatten keine Zeit.",
                "Wir wollten bleiben, aber hatten wir keine Zeit.",
                "Wir wollten bleiben, aber wir keine Zeit hatten."
              ],
              "right": 0,
              "why": "Aber stands outside the clause, so the second clause keeps its normal order: wir hatten."
            },
            {
              "do": "Close the story",
              "ask": "Which ending is right? (Finally we went home tired.)",
              "replies": [
                "Schließlich sind wir müde nach Hause gegangen.",
                "Schließlich wir sind müde nach Hause gegangen.",
                "Schließlich müde sind wir nach Hause gegangen."
              ],
              "right": 0,
              "why": "Only one thing may stand before the verb. Schließlich is that thing, so sind comes next."
            }
          ],
          "record": "Write a four-sentence story of your own with zuerst, dann, danach and schließlich.",
          "after": "Uwe is nodding. A story with the right words in the right places sounds like a person talking."
        }
      },
      {
        "say": "Plötzlich is the story’s alarm bell. It tells the listener that something changes. Use it once or twice, never in every sentence."
      },
      {
        "say": "Variety matters. If every sentence begins with “und dann”, a story sounds like a list. Use the whole ladder and also mix in plötzlich and später."
      },
      {
        "phrase": {
          "text": "Plötzlich hat es geregnet.",
          "say": "PLUHTS-lihh haht ess guh-RAYG-net",
          "means": "Suddenly it rained."
        }
      },
      {
        "speak": {
          "text": "Später sind wir ins Café gegangen.",
          "say": "SHPAY-ter zint veer ins kah-FAY guh-GAHNG-en",
          "means": "Later we went to the café."
        }
      },
      {
        "speak": {
          "text": "Schließlich sind wir nach Hause gegangen.",
          "say": "SHLEES-lihh zint veer nahkh HOW-zuh guh-GAHNG-en",
          "means": "Finally we went home."
        }
      },
      {
        "speak": {
          "text": "Ich bin müde, denn ich habe schlecht geschlafen.",
          "say": "ihh bin MEW-duh den ihh HAH-buh SHLEHHT guh-SHLAH-fen",
          "means": "I am tired, because I slept badly."
        }
      },
      {
        "say": "Uwe says a story needs a beginning, a turn and an end. The ladder gives you all three: zuerst, plötzlich, schließlich."
      },
      {
        "translate": {
          "ask": "Write in German: First I called my mother, then I cooked.",
          "accept": [
            "Zuerst habe ich meine Mutter angerufen, dann habe ich gekocht.",
            "Zuerst habe ich meine Mutter angerufen und dann gekocht.",
            "Zuerst habe ich meine Mutter angerufen, danach habe ich gekocht."
          ],
          "hint": "Zuerst habe ich …"
        }
      },
      {
        "translate": {
          "ask": "Write in German: Suddenly it rained, but we stayed outside.",
          "accept": [
            "Plötzlich hat es geregnet, aber wir sind draußen geblieben.",
            "Es hat plötzlich geregnet, aber wir sind draußen geblieben."
          ],
          "hint": "Plötzlich hat …"
        }
      },
      {
        "listen": {
          "text": "Zuerst haben wir gegessen, danach sind wir spazieren gegangen.",
          "ask": "What did they do first?",
          "replies": [
            "They took a walk",
            "They took the train",
            "They ate"
          ],
          "right": 2,
          "why": "Zuerst marks the first event: haben wir gegessen. Danach marks the walk: sind wir spazieren gegangen."
        }
      },
      {
        "explain": {
          "ask": "In your own words: which small words keep the verb second, and which ones leave the order alone?",
          "look": [
            "dann",
            "denn",
            "aber",
            "second"
          ],
          "model": "Time words like zuerst, dann, danach and schließlich fill first place, so the verb comes second. Und, aber, denn and oder join clauses and change nothing."
        }
      },
      {
        "pause": "Fragen? Any questions about the ladder words or about aber and denn? Ask me. Hold V to talk, or type it."
      },
      {
        "say": "For homework you tell one real event in eight sentences, using at least five different time words. No “und dann” twice."
      }
    ],
    "recap": [
      "Time words (zuerst, dann, danach, später, schließlich) fill first place, so the verb comes second and the subject third.",
      "Und, aber, denn and oder join clauses without changing the order: denn ich habe, aber wir hatten.",
      "Weil sends the verb to the end: that is for GERM 202. Denn does not.",
      "Vary your time words so that a story flows and does not read like a list."
    ],
    "words": [
      {
        "term": "zuerst",
        "means": "first",
        "say": "tsoo-AIRST"
      },
      {
        "term": "dann",
        "means": "then",
        "say": "DAHN"
      },
      {
        "term": "später",
        "means": "later",
        "say": "SHPAY-ter"
      },
      {
        "term": "plötzlich",
        "means": "suddenly",
        "say": "PLUHTS-lihh"
      },
      {
        "term": "schließlich",
        "means": "finally",
        "say": "SHLEES-lihh"
      },
      {
        "term": "am Ende",
        "means": "in the end",
        "say": "ahm EN-duh"
      },
      {
        "term": "inzwischen",
        "means": "meanwhile",
        "say": "in-TSVISH-en"
      },
      {
        "term": "aber",
        "means": "but",
        "say": "AH-ber"
      },
      {
        "term": "denn",
        "means": "because (joining word)",
        "say": "DEN"
      },
      {
        "term": "oder",
        "means": "or",
        "say": "OH-der"
      },
      {
        "term": "draußen",
        "means": "outside",
        "say": "DROW-sen"
      },
      {
        "term": "spazieren gehen",
        "means": "to go for a walk",
        "say": "shpah-TSEE-ren GAY-en"
      }
    ],
    "homework": {
      "deed": "Tell one real event in eight sentences with five different time words",
      "how": "1. Pick one real event from this week: a trip, a meal, a day at work or school. 2. Write eight Perfekt sentences in order. Use at least five different time words from the ladder, plus one aber or denn. 3. Underline every time word and check that the verb is second after it. 4. Read the story aloud once. 5. Keep the page.",
      "link": "https://www.dwds.de"
    }
  },
  {
    "id": "germ201-8",
    "title": "Vom Buch zum Gespräch: switching between past tenses",
    "minutes": 14,
    "goals": [
      "Turn a Präteritum sentence into the Perfekt and back",
      "Use ten more strong and mixed verbs in both tenses",
      "Tell one story in the written style and the spoken style"
    ],
    "steps": [
      {
        "say": "Guten Tag! In life you meet both past tenses, often in one day. Today you practice moving a story from the page to the table and back.",
        "board": {
          "title": "GERM 201 · Lesson 8: Vom Buch zum Gespräch",
          "lines": [
            "Ten verbs in three forms",
            "Präteritum to Perfekt, and back",
            "Page style and table style",
            "Which helper moves with which verb"
          ]
        }
      },
      {
        "say": "First the verbs. A learner’s dictionary lists a strong verb in three forms: infinitive, Präteritum, participle. Learn all three together.",
        "board": {
          "title": "Three forms to know",
          "lines": [
            "bleiben – blieb – geblieben",
            "laufen – lief – gelaufen",
            "schreiben – schrieb – geschrieben",
            "sprechen – sprach – gesprochen",
            "rufen – rief – gerufen"
          ]
        }
      },
      {
        "say": "A tip: chant the three forms like a rhyme. Bleiben, blieb, geblieben. Your ear remembers what your eye forgets."
      },
      {
        "phrase": {
          "text": "Er blieb zu Hause und las ein Buch.",
          "say": "air BLEEP tsoo HOW-zuh oont LAHSS ine BOOKH",
          "means": "He stayed at home and read a book."
        }
      },
      {
        "say": "Two mixed verbs for the list. Brennen and bringen change their stem and keep a -t: brannte, gebrannt and brachte, gebracht.",
        "board": {
          "title": "Mixed verbs in the Präteritum",
          "lines": [
            "brennen – brannte – gebrannt",
            "bringen – brachte – gebracht",
            "denken – dachte – gedacht",
            "wissen – wusste – gewusst"
          ]
        }
      },
      {
        "check": {
          "ask": "What is the Präteritum of “schreiben”? “Der Autor ___ ein Buch.”",
          "replies": [
            "schreibte",
            "schreibt",
            "schrieb"
          ],
          "right": 2,
          "why": "Schreiben is strong: schreiben, schrieb, geschrieben. Schreibte is a regular form that this verb does not use."
        }
      },
      {
        "say": "Now the switch. From page to table, helper and participle replace the Präteritum. Mind the helper: bleiben and laufen take sein.",
        "board": {
          "title": "Page → table",
          "lines": [
            "Er ging nach Hause und aß Suppe.",
            "Er ist nach Hause gegangen und hat Suppe gegessen.",
            "Das Mädchen lief durch den Wald.",
            "Das Mädchen ist durch den Wald gelaufen."
          ]
        }
      },
      {
        "phrase": {
          "text": "Das Mädchen lief durch den Wald.",
          "say": "dahs MAYT-hhen LEEF doorkh dane VAHLT",
          "means": "The girl ran through the forest."
        }
      },
      {
        "speak": {
          "text": "Das Mädchen ist durch den Wald gelaufen.",
          "say": "dahs MAYT-hhen ist doorkh dane VAHLT guh-LOW-fen",
          "means": "The girl ran through the forest."
        }
      },
      {
        "say": "Who uses which? A newsreader says brannte. A neighbor says: es hat gebrannt. Same fire, two settings."
      },
      {
        "say": "The meaning is the same. Only the setting changes: the first sounds like a book, the second like a person telling a friend."
      },
      {
        "lab": {
          "title": "A news brief for the table",
          "at": 1,
          "intro": "Come to the newspaper rack. Frau Seidel has a short news brief in the Präteritum. Tell it to the table in the Perfekt.",
          "steps": [
            {
              "do": "Read: “Gestern brannte in der Altstadt ein Haus.”",
              "ask": "What is the Perfekt of brannte?",
              "replies": [
                "hat gebrannt",
                "ist gebrannt",
                "hat gebrennt"
              ],
              "right": 0,
              "why": "Brennen is a mixed verb with haben: das Haus hat gebrannt. It has no movement and no change in this sense."
            },
            {
              "do": "Read: “Die Feuerwehr kam schnell.”",
              "ask": "What is the Perfekt?",
              "replies": [
                "Die Feuerwehr ist schnell gekommen.",
                "Die Feuerwehr hat schnell gekommen.",
                "Die Feuerwehr ist schnell kam."
              ],
              "right": 0,
              "why": "Kommen is movement, so sein: ist gekommen."
            },
            {
              "do": "Read: “Ein Mann rief die Polizei.”",
              "ask": "What is the Perfekt?",
              "replies": [
                "Ein Mann hat die Polizei gerufen.",
                "Ein Mann ist die Polizei gerufen.",
                "Ein Mann hat die Polizei gerief."
              ],
              "right": 0,
              "why": "Rufen is strong, rief, gerufen, and takes haben because it has an object."
            },
            {
              "do": "Read: “Er blieb im Garten.”",
              "ask": "What is the Perfekt?",
              "replies": [
                "Er ist im Garten geblieben.",
                "Er hat im Garten geblieben.",
                "Er ist im Garten gebleibt."
              ],
              "right": 0,
              "why": "Bleiben takes sein, and its participle is geblieben."
            }
          ],
          "record": "Tell the news brief to a friend or to the wall in the Perfekt, and write down three sentences.",
          "after": "Page to table in four steps. You can move any story from one tense to the other now."
        }
      },
      {
        "say": "From table to page, the participle becomes a Präteritum form: ich habe geschrieben becomes ich schrieb, and ich bin gelaufen becomes ich lief."
      },
      {
        "phrase": {
          "text": "Sie sprach mit dem König.",
          "say": "zee SHPRAHKH mit daym KUH-nihh",
          "means": "She spoke with the king."
        }
      },
      {
        "check": {
          "ask": "Which sentence is the Perfekt of “Sie sprach laut”?",
          "replies": [
            "Sie ist laut gesprochen.",
            "Sie hat laut gesprochen.",
            "Sie hat laut gesprach."
          ],
          "right": 1,
          "why": "Sprechen takes haben and its participle is gesprochen. Sein is only for movement and change."
        }
      },
      {
        "say": "Speech inside a story stays in the present or the Perfekt, because the characters talk like people. Only the narrator uses the Präteritum."
      },
      {
        "say": "Remember war, hatte and the modals. They stay the same in both versions. Er war müde is correct on the page and at the table."
      },
      {
        "phrase": {
          "text": "Der Autor schrieb jeden Tag.",
          "say": "dair OW-tor SHREEP YAY-den TAHK",
          "means": "The author wrote every day."
        }
      },
      {
        "speak": {
          "text": "Er hat ein Haus gefunden.",
          "say": "air haht ine HOWS guh-FUN-den",
          "means": "He found a house."
        }
      },
      {
        "speak": {
          "text": "Sie ist früh gegangen.",
          "say": "zee ist FREW guh-GAHNG-en",
          "means": "She left early."
        }
      },
      {
        "say": "When you read a printed story, retell each sentence at the table in your head. It is the fastest way to learn strong verbs."
      },
      {
        "translate": {
          "ask": "Write in German, spoken style: He stayed home and wrote a letter.",
          "accept": [
            "Er ist zu Hause geblieben und hat einen Brief geschrieben."
          ],
          "hint": "ist … geblieben"
        }
      },
      {
        "translate": {
          "ask": "Write in German, written style: She ran into the forest and found a house.",
          "accept": [
            "Sie lief in den Wald und fand ein Haus."
          ],
          "hint": "lief … fand"
        }
      },
      {
        "listen": {
          "text": "Er ist früh gegangen und hat nichts gesagt.",
          "ask": "What did he do?",
          "replies": [
            "He left early and said nothing",
            "He stayed late and talked a lot",
            "He came early and said hello"
          ],
          "right": 0,
          "why": "Ist früh gegangen is left early, and hat nichts gesagt is said nothing."
        }
      },
      {
        "explain": {
          "ask": "In your own words: when do you use the Präteritum and when the Perfekt, and which words stay the same in both?",
          "look": [
            "book",
            "table",
            "war",
            "hatte"
          ],
          "model": "The Präteritum is the style of books and news, the Perfekt the style of talk. War, hatte and the modals are used in both."
        }
      },
      {
        "pause": "Fragen? Any questions about switching between the tenses? Ask me. Hold V to talk, or type it."
      },
      {
        "say": "For homework you take a few lines from the page and tell them at the table. It is a skill, and you will use it every time you read."
      }
    ],
    "recap": [
      "A strong verb is learned in three forms: bleiben – blieb – geblieben.",
      "Mixed verbs change the stem and keep a -t: brannte, brachte, dachte.",
      "Page to table: swap the Präteritum for helper and participle. Table to page: the reverse.",
      "War, hatte and the modals are the same in both styles."
    ],
    "words": [
      {
        "term": "blieb",
        "means": "stayed",
        "say": "BLEEP"
      },
      {
        "term": "lief",
        "means": "ran, walked",
        "say": "LEEF"
      },
      {
        "term": "schrieb",
        "means": "wrote",
        "say": "SHREEP"
      },
      {
        "term": "sprach",
        "means": "spoke",
        "say": "SHPRAHKH"
      },
      {
        "term": "las",
        "means": "read",
        "say": "LAHSS"
      },
      {
        "term": "rief",
        "means": "called",
        "say": "REEF"
      },
      {
        "term": "brannte",
        "means": "burned",
        "say": "BRAHN-tuh"
      },
      {
        "term": "der Autor",
        "means": "the author",
        "say": "dair OW-tor"
      },
      {
        "term": "die Feuerwehr",
        "means": "the fire brigade",
        "say": "dee FOY-er-vair"
      },
      {
        "term": "die Polizei",
        "means": "the police",
        "say": "dee po-lee-TSY"
      }
    ],
    "homework": {
      "deed": "Retell a short written story at the table: Präteritum to Perfekt",
      "how": "1. Find five to eight sentences of a German story, such as the start of a Grimm fairy tale, or use the Wikisource page linked here. 2. Copy out the Präteritum verbs and write the Perfekt form next to each one, with the helper. 3. Retell the story aloud in the Perfekt, recording yourself. 4. Check that every sein verb has sein. Keep the page and recording.",
      "link": "https://de.wikisource.org/wiki/Kinder-_und_Hausm%C3%A4rchen"
    }
  },
  {
    "id": "germ201-9",
    "title": "Die Übergabe: handing over a shift at work",
    "minutes": 14,
    "goals": [
      "Tell a colleague what happened in a shift, in the Perfekt",
      "Say what is still open in the present tense",
      "Write a short handover note that leaves out private details"
    ],
    "steps": [
      {
        "say": "Guten Tag! Unit 3 is about the job. Each lesson is one real case, and today it is a handover, the Übergabe, which every shift job needs.",
        "board": {
          "title": "GERM 201 · Lesson 9: Die Übergabe",
          "lines": [
            "The case: the front desk of a small hotel",
            "What happened: the Perfekt",
            "What is still open: the present",
            "Du with colleagues, Sie with guests"
          ]
        }
      },
      {
        "say": "The case: you work the morning shift at the front desk of a small hotel in Salzburg. At two o’clock Jonas takes over, so you tell him what happened."
      },
      {
        "say": "A good handover has three parts. What happened. What is still open. What Jonas has to do. The first part is your Perfekt.",
        "board": {
          "title": "Eine Übergabe: drei Teile",
          "lines": [
            "1. Was ist passiert? (Perfekt)",
            "2. Was ist noch offen? (Präsens)",
            "3. Was muss Jonas tun? (muss, kann)",
            "Kurz, klar, ohne Meinung."
          ]
        }
      },
      {
        "say": "Hotels use simple tools for this: a handover book, the Übergabebuch, a shift plan, the Schichtplan, and a room list. Often it is all on a screen now."
      },
      {
        "phrase": {
          "text": "Heute Morgen sind zwei Gäste abgereist.",
          "say": "HOY-tuh MOR-gen zint tsvy GEST-uh AHP-guh-ryst",
          "means": "Two guests left this morning."
        }
      },
      {
        "say": "Abreisen means to leave on a trip. That is movement away, so it takes sein. Anreisen, to arrive on a trip, is the same: Die Gäste sind angereist."
      },
      {
        "say": "Here is a whole handover, as a person would say it. Five sentences are enough, and each one tells one fact.",
        "board": {
          "title": "Die Übergabe an Jonas",
          "lines": [
            "Heute Morgen sind zwei Gäste abgereist.",
            "Ich habe Zimmer vier und sieben kontrolliert.",
            "Die Heizung in Zimmer zwölf war kaputt.",
            "Ich habe den Hausmeister angerufen.",
            "Er ist noch nicht gekommen."
          ]
        }
      },
      {
        "phrase": {
          "text": "Ich habe den Hausmeister angerufen.",
          "say": "ihh HAH-buh dane HOWS-my-ster AHN-guh-roo-fen",
          "means": "I called the caretaker."
        }
      },
      {
        "say": "Check the handover against the clock. Anything you did this morning goes to Jonas as a short sentence, and he should be able to act on every line."
      },
      {
        "say": "Now the second part. If something is still the case when you hand over, use the present. The heating was broken, but it is still broken.",
        "board": {
          "title": "Past or present?",
          "lines": [
            "Was passiert ist: Perfekt",
            "Ich habe den Hausmeister angerufen.",
            "Was noch gilt: Präsens",
            "Die Heizung ist noch kaputt."
          ]
        }
      },
      {
        "check": {
          "ask": "Which sentence tells Jonas what is STILL a problem?",
          "replies": [
            "Ich habe den Hausmeister angerufen.",
            "Die Heizung ist noch kaputt.",
            "Zwei Gäste sind abgereist."
          ],
          "right": 1,
          "why": "What is still true goes in the present. The other two tell what happened, so they use the Perfekt."
        }
      },
      {
        "phrase": {
          "text": "Die Heizung in Zimmer zwölf ist noch kaputt.",
          "say": "dee HY-tsoong in TSIM-er TSVUHLF ist nokh kah-POOT",
          "means": "The heating in room twelve is still broken."
        }
      },
      {
        "say": "The third part uses what you know about modal verbs. Jonas muss den Hausmeister noch einmal anrufen. Der Gast kann später bezahlen."
      },
      {
        "say": "Who do you say du to, and who Sie? With colleagues, many workplaces use du. With guests and customers it is almost always Sie.",
        "board": {
          "title": "du oder Sie?",
          "lines": [
            "Kollege Jonas: Hast du schon bezahlt?",
            "Gast: Haben Sie schon bezahlt?",
            "Hat der Gast schon bezahlt? (about him)",
            "Follow what your team does."
          ]
        }
      },
      {
        "check": {
          "ask": "Which question do you ask a hotel guest?",
          "replies": [
            "Hast du schon bezahlt?",
            "Hat er schon bezahlt?",
            "Haben Sie schon bezahlt?"
          ],
          "right": 2,
          "why": "A guest is addressed with Sie. Hast du is for friends and many colleagues, and hat er is about a third person."
        }
      },
      {
        "lab": {
          "title": "Writing the handover book",
          "at": 0,
          "intro": "Come to the demonstration table. The handover book is open. Let’s write the entry for Jonas, line by line.",
          "steps": [
            {
              "do": "Tell what you did about the heating",
              "ask": "Which line says what you did?",
              "replies": [
                "Ich habe den Hausmeister angerufen.",
                "Ich rufe den Hausmeister an.",
                "Ich bin den Hausmeister angerufen."
              ],
              "right": 0,
              "why": "What you did earlier today is the Perfekt with haben: Ich habe angerufen. Anrufen is separable, so ge- sits in the middle."
            },
            {
              "do": "Add what is still open",
              "ask": "The caretaker has not come yet. Which line is right?",
              "replies": [
                "Er ist noch nicht gekommen.",
                "Er hat noch nicht gekommen.",
                "Er kommt noch nicht gewesen."
              ],
              "right": 0,
              "why": "Kommen is movement, so sein: er ist gekommen. Noch nicht means not yet."
            },
            {
              "do": "Address a guest at the desk",
              "ask": "Which line do you say to the guest in room 4?",
              "replies": [
                "Haben Sie gut geschlafen?",
                "Hast du gut geschlafen?",
                "Hat sie gut geschlafen?"
              ],
              "right": 0,
              "why": "A guest is Sie, and the Perfekt of schlafen takes haben: Haben Sie gut geschlafen?"
            },
            {
              "do": "Keep the note private",
              "ask": "Others read this book. What should NOT go in it?",
              "replies": [
                "The guest’s card number",
                "The room number",
                "The time of the call"
              ],
              "right": 0,
              "why": "Private data such as card numbers does not belong in a shared book. In the EU, the GDPR (in German, DSGVO) protects personal data. Use the booking system."
            }
          ],
          "record": "Write your own five-line handover in German, as if you had just finished a shift at a job or a day at home.",
          "after": "Jonas can take over now. A good handover is short, true, and has no blame in it."
        }
      },
      {
        "say": "Two rules of the trade. Say what happened, not what you think of someone. “Der Gast hat laut gesprochen” is a fact; “Der Gast war unmöglich” is not."
      },
      {
        "speak": {
          "text": "Der Hausmeister ist noch nicht gekommen.",
          "say": "dair HOWS-my-ster ist nokh nihht guh-KOM-en",
          "means": "The caretaker has not come yet."
        }
      },
      {
        "speak": {
          "text": "Ich habe Zimmer vier kontrolliert.",
          "say": "ihh HAH-buh TSIM-er FEER kon-troh-LEERT",
          "means": "I checked room four."
        }
      },
      {
        "speak": {
          "text": "Der Gast muss noch bezahlen.",
          "say": "dair GAST moos nokh buh-TSAH-len",
          "means": "The guest still has to pay."
        }
      },
      {
        "translate": {
          "ask": "Write in German: Two guests left this morning.",
          "accept": [
            "Heute Morgen sind zwei Gäste abgereist.",
            "Zwei Gäste sind heute Morgen abgereist.",
            "Zwei Gäste sind heute abgereist."
          ],
          "hint": "sind … abgereist"
        }
      },
      {
        "translate": {
          "ask": "Write in German: I called the caretaker, but he has not come yet.",
          "accept": [
            "Ich habe den Hausmeister angerufen, aber er ist noch nicht gekommen."
          ],
          "hint": "angerufen, aber er …"
        }
      },
      {
        "phrase": {
          "text": "Haben Sie schon bezahlt?",
          "say": "HAH-ben zee shohn buh-TSAHLT",
          "means": "Have you already paid?"
        }
      },
      {
        "listen": {
          "text": "Die Heizung war kaputt, aber jetzt geht sie wieder.",
          "ask": "What is the situation now?",
          "replies": [
            "The heating is still broken",
            "The heating was never broken",
            "The heating works again"
          ],
          "right": 2,
          "why": "War kaputt tells the past, and aber jetzt geht sie wieder says that it works again now."
        }
      },
      {
        "explain": {
          "ask": "In your own words: which tense goes with what happened in a handover, which with what is still open, and why?",
          "look": [
            "Perfekt",
            "present",
            "still",
            "happened"
          ],
          "model": "What happened goes in the Perfekt. What is still true when you hand over goes in the present, because it is a fact about now, not about earlier."
        }
      },
      {
        "pause": "Fragen? Any questions about the handover, du and Sie, or the Perfekt at work? Ask me. Hold V to talk, or type it."
      },
      {
        "say": "For homework you write a real handover, about your own day. Short, clear, three parts. Someone could take over from it."
      }
    ],
    "recap": [
      "A handover has three parts: what happened (Perfekt), what is still open (present), what the next person must do (modal verbs).",
      "Abreisen and kommen take sein; anrufen and kontrollieren take haben, and anrufen puts ge- in the middle.",
      "Guests are Sie; colleagues are often du. Follow what your team does.",
      "Say what happened, not what you think of a person, and leave private details out of a shared note."
    ],
    "words": [
      {
        "term": "die Übergabe",
        "means": "the handover",
        "say": "dee EW-ber-gah-buh"
      },
      {
        "term": "die Rezeption",
        "means": "the front desk",
        "say": "dee ray-tsep-TSYOHN"
      },
      {
        "term": "der Gast",
        "means": "the guest",
        "say": "dair GAST"
      },
      {
        "term": "die Heizung",
        "means": "the heating",
        "say": "dee HY-tsoong"
      },
      {
        "term": "kaputt",
        "means": "broken",
        "say": "kah-POOT"
      },
      {
        "term": "der Hausmeister",
        "means": "the caretaker",
        "say": "dair HOWS-my-ster"
      },
      {
        "term": "abgereist",
        "means": "left (on a trip)",
        "say": "AHP-guh-ryst"
      },
      {
        "term": "kontrolliert",
        "means": "checked",
        "say": "kon-troh-LEERT"
      },
      {
        "term": "noch nicht",
        "means": "not yet",
        "say": "nokh nihht"
      },
      {
        "term": "offen",
        "means": "still open",
        "say": "OFF-en"
      },
      {
        "term": "erledigt",
        "means": "done, taken care of",
        "say": "air-LAY-dihht"
      },
      {
        "term": "der Schichtplan",
        "means": "the shift plan",
        "say": "dair SHIHHT-plahn"
      }
    ],
    "homework": {
      "deed": "Write a five-line handover in German about a real day or task",
      "how": "1. Pick a real day or task you could hand to someone: a shift at work, a study group, chores at home, a project. 2. Write five lines in German: three on what happened (Perfekt), one on what is still open (present), one on what the next person must do (a modal verb). 3. Say du or Sie on purpose and check it. 4. Leave out anything private. 5. Read it aloud in under a minute. Keep the page.",
      "link": "https://www.dict.cc"
    }
  },
  {
    "id": "germ201-10",
    "title": "Krank gemeldet: telling your boss what happened",
    "minutes": 14,
    "goals": [
      "Call in sick by phone and by email in correct, polite German",
      "Say what happened with war, hatte, konnte, musste and the Perfekt",
      "Know what a German employer needs to hear, and what stays private"
    ],
    "steps": [
      {
        "say": "Guten Tag! Today’s case happens to everyone sooner or later. You wake up ill, and you have to tell your boss in German.",
        "board": {
          "title": "GERM 201 · Lesson 10: Krank gemeldet",
          "lines": [
            "The case: a sick morning, 6:45",
            "What your employer needs to hear",
            "Phone call and email",
            "war, hatte, konnte, musste"
          ]
        }
      },
      {
        "say": "It is Monday morning and you have a fever. In Germany you tell your employer right away, before work starts, and say how long you expect to be out.",
        "board": {
          "title": "Wer? Wann? Was?",
          "lines": [
            "Wer: dein Chef, deine Chefin",
            "Wann: sofort, vor Arbeitsbeginn",
            "Was: dass du krank bist, und wie lange",
            "Attest: meist ab dem vierten Tag"
          ]
        }
      },
      {
        "say": "In Germany a doctor’s note (Attest) is needed from day four, often sent electronically (eAU). Check your contract; Austria and Switzerland differ."
      },
      {
        "say": "You do not have to say what illness you have. Saying that you are ill is enough. Your diagnosis is private, and a polite employer will not ask."
      },
      {
        "say": "On the phone you keep it short. Say who you are, that you are ill, and that you cannot come today. Then say when you will be in touch.",
        "board": {
          "title": "Am Telefon",
          "lines": [
            "Guten Morgen, hier ist Anna Meier.",
            "Ich bin leider krank und kann heute nicht kommen.",
            "Ich war gestern beim Arzt.",
            "Ich melde mich morgen wieder."
          ]
        }
      },
      {
        "phrase": {
          "text": "Ich bin leider krank und kann heute nicht kommen.",
          "say": "ihh bin LY-der KRAHNK oont kahn HOY-tuh nihht KOM-en",
          "means": "I am sorry, I am ill and cannot come today."
        }
      },
      {
        "say": "Notice how the tense works. Right now you cannot come, so the present. What happened earlier, the doctor and the fever, goes in the past."
      },
      {
        "say": "The small past verbs from lesson 3 are made for this. Konnte, musste, hatte and war are what a speaker really says.",
        "board": {
          "title": "Was ist passiert?",
          "lines": [
            "Ich konnte gestern nicht kommen.",
            "Ich musste zum Arzt.",
            "Ich hatte Fieber.",
            "Ich habe Sie nicht erreicht."
          ]
        }
      },
      {
        "phrase": {
          "text": "Ich konnte gestern leider nicht kommen.",
          "say": "ihh KON-tuh GESS-tern LY-der nihht KOM-en",
          "means": "I am sorry, I could not come yesterday."
        }
      },
      {
        "check": {
          "ask": "Which participle fits? “Ich habe Sie leider nicht ___.”",
          "replies": [
            "erreicht",
            "geerreicht",
            "ererreicht"
          ],
          "right": 0,
          "why": "Erreichen starts with er-, so it takes no ge-: erreicht. It is regular, like many verbs with an inseparable prefix."
        }
      },
      {
        "check": {
          "ask": "You have been ill since yesterday and are still ill. Which sentence is right?",
          "replies": [
            "Ich bin seit gestern krank.",
            "Ich war seit gestern krank.",
            "Ich habe seit gestern krank."
          ],
          "right": 0,
          "why": "Seit with something that still goes on takes the present: Ich bin seit gestern krank. The past tense would say it is over."
        }
      },
      {
        "say": "Seit gestern is a small trap. For something that began earlier and still goes on, German uses the present: Ich bin seit gestern krank."
      },
      {
        "say": "Now the email. It has a subject line, the Betreff, a greeting, two or three sentences, and a closing. Use Sehr geehrte Frau … for a formal one.",
        "board": {
          "title": "Die E-Mail",
          "lines": [
            "Betreff: Krankmeldung – Anna Meier",
            "Sehr geehrte Frau Weber,",
            "ich bin seit gestern krank und kann nicht arbeiten.",
            "Ich war gestern beim Arzt und melde mich morgen wieder.",
            "Mit freundlichen Grüßen, Anna Meier"
          ]
        }
      },
      {
        "speak": {
          "text": "Mit freundlichen Grüßen",
          "say": "mit FROYNT-lihh-en GREW-sen",
          "means": "Kind regards (formal closing)"
        }
      },
      {
        "say": "Follow your boss. If your boss writes to you with du and a first name, do the same. If you are unsure, start formal. It is never wrong."
      },
      {
        "lab": {
          "title": "The sick-note email, step by step",
          "at": 0,
          "intro": "Come to the demonstration table. I have laid out the pieces of the email on cards. Let’s choose each one.",
          "steps": [
            {
              "do": "Choose the subject line",
              "ask": "Which Betreff is clearest?",
              "replies": [
                "Krankmeldung – Anna Meier",
                "Hallo!",
                "Wichtig!!!"
              ],
              "right": 0,
              "why": "A good subject line says what the email is and who it is from, so your boss sees it at once."
            },
            {
              "do": "Choose the greeting for your boss",
              "ask": "Which greeting is right and formal?",
              "replies": [
                "Sehr geehrte Frau Weber,",
                "Liebe Weber,",
                "Sehr geehrter Frau Weber,"
              ],
              "right": 0,
              "why": "Sehr geehrte goes with Frau, sehr geehrter with Herr. Liebe plus a surname alone is not used."
            },
            {
              "do": "Say you could not come yesterday",
              "ask": "Which line says it as people do?",
              "replies": [
                "Ich konnte gestern leider nicht kommen.",
                "Ich habe gestern nicht gekonnt kommen.",
                "Ich könnte gestern nicht kommen."
              ],
              "right": 0,
              "why": "Konnte is the simple past of können. Könnte means could, as a wish, and the other order is wrong."
            },
            {
              "do": "Say you went to the doctor",
              "ask": "Which line is natural?",
              "replies": [
                "Ich war gestern beim Arzt.",
                "Ich habe gestern beim Arzt.",
                "Ich bin gestern beim Arzt gewart."
              ],
              "right": 0,
              "why": "War is the simple past of sein, and beim Arzt means at the doctor’s. Ich habe beim Arzt is missing its verb."
            }
          ],
          "record": "Write the whole email in German with your own name and a date, as a template for next time.",
          "after": "Four cards, one clear email. Keep it as a template and you will never panic about this again."
        }
      },
      {
        "phrase": {
          "text": "Ich war gestern beim Arzt.",
          "say": "ihh VAHR GESS-tern bime AHRTST",
          "means": "I was at the doctor’s yesterday."
        }
      },
      {
        "phrase": {
          "text": "Ich habe Sie leider nicht erreicht.",
          "say": "ihh HAH-buh zee LY-der nihht air-RYHHT",
          "means": "Unfortunately I did not reach you."
        }
      },
      {
        "phrase": {
          "text": "Ich habe Fieber und Kopfschmerzen.",
          "say": "ihh HAH-buh FEE-ber oont KOPF-shmer-tsen",
          "means": "I have a fever and a headache."
        }
      },
      {
        "speak": {
          "text": "Ich melde mich morgen wieder.",
          "say": "ihh MEL-duh mihh MOR-gen VEE-der",
          "means": "I will be in touch again tomorrow."
        }
      },
      {
        "speak": {
          "text": "Ich musste gestern zum Arzt gehen.",
          "say": "ihh MOOS-tuh GESS-tern tsoom AHRTST GAY-en",
          "means": "I had to go to the doctor yesterday."
        }
      },
      {
        "translate": {
          "ask": "Write in German: I called you, but I did not reach you.",
          "accept": [
            "Ich habe Sie angerufen, aber leider nicht erreicht.",
            "Ich habe Sie angerufen, aber ich habe Sie nicht erreicht."
          ],
          "hint": "angerufen … erreicht"
        }
      },
      {
        "translate": {
          "ask": "Write in German: Yesterday I had a fever and had to go to the doctor.",
          "accept": [
            "Gestern hatte ich Fieber und musste zum Arzt.",
            "Gestern hatte ich Fieber und musste zum Arzt gehen.",
            "Gestern hatte ich Fieber, und ich musste zum Arzt gehen."
          ],
          "hint": "hatte … musste"
        }
      },
      {
        "listen": {
          "text": "Frau Weber, ich bin heute leider krank. Ich melde mich morgen wieder.",
          "ask": "What does the speaker promise?",
          "replies": [
            "To come in at noon",
            "To get in touch again tomorrow",
            "To bring a doctor’s note today"
          ],
          "right": 1,
          "why": "Ich melde mich morgen wieder: I will be in touch again tomorrow. Nobody mentions noon or a note."
        }
      },
      {
        "say": "When you come back, your colleagues will say Gute Besserung, get well soon, or Wieder gesund? Answer simply: Ja, danke!"
      },
      {
        "explain": {
          "ask": "In your own words: what three things does a message to your boss need to say when you are ill?",
          "look": [
            "krank",
            "boss",
            "how long",
            "polite"
          ],
          "model": "Who you are, that you are ill and cannot work, and when you will be in touch or back, in a polite greeting and closing. You do not need to say what illness it is."
        }
      },
      {
        "pause": "Fragen? Any questions about the phone call, the email or the rules? Ask me. Hold V to talk, or type it."
      },
      {
        "say": "For homework you write your own sick-message template, the one you hope you never need. Keep it somewhere you can find it."
      }
    ],
    "recap": [
      "Tell your employer right away that you are ill and for how long. In Germany a doctor’s note is usually needed from day four. Check your contract.",
      "You need not name the illness. Phone and email both stay short, polite and clear.",
      "Right now uses the present; earlier uses konnte, musste, hatte, war or the Perfekt. Seit gestern goes with the present.",
      "Erreichen takes no ge-: erreicht. Sehr geehrte Frau … and Mit freundlichen Grüßen make a formal email."
    ],
    "words": [
      {
        "term": "krank",
        "means": "ill",
        "say": "KRAHNK"
      },
      {
        "term": "leider",
        "means": "unfortunately",
        "say": "LY-der"
      },
      {
        "term": "der Arzt",
        "means": "the doctor",
        "say": "dair AHRTST"
      },
      {
        "term": "das Fieber",
        "means": "the fever",
        "say": "dahs FEE-ber"
      },
      {
        "term": "die Chefin",
        "means": "the boss (woman)",
        "say": "dee SHEF-in"
      },
      {
        "term": "das Attest",
        "means": "the doctor’s note",
        "say": "dahs ah-TEST"
      },
      {
        "term": "der Betreff",
        "means": "the subject line",
        "say": "dair buh-TREF"
      },
      {
        "term": "erreicht",
        "means": "reached",
        "say": "air-RYHHT"
      },
      {
        "term": "sich melden",
        "means": "to get in touch",
        "say": "zihh MEL-den"
      },
      {
        "term": "Gute Besserung",
        "means": "get well soon",
        "say": "GOO-tuh BESS-er-oong"
      }
    ],
    "homework": {
      "deed": "Write a sick-message template in German for your phone and email",
      "how": "1. Write the email in German: Betreff, greeting, two or three sentences, closing, name. 2. Write a three-line phone script with the same facts. 3. Use at least one konnte or musste and one Perfekt sentence. 4. Check the participles in a verb table. 5. Save both in your notes as a template. Do not send it to anyone unless you are really ill. Say the phone script aloud once."
    }
  },
  {
    "id": "germ201-11",
    "title": "Lebenslauf und Gespräch: your past in a job interview",
    "minutes": 14,
    "goals": [
      "Write a short German CV entry in the table style",
      "Answer interview questions about your past in full Perfekt sentences",
      "Address an interviewer politely with Sie"
    ],
    "steps": [
      {
        "say": "Guten Tag! Today the Perfekt gets a job interview. Employers ask about your past, so this is where everything from unit 1 matters.",
        "board": {
          "title": "GERM 201 · Lesson 11: Lebenslauf und Gespräch",
          "lines": [
            "The case: a summer job at a café",
            "The Lebenslauf: a table, not sentences",
            "The interview: full sentences, Sie",
            "A three-part answer"
          ]
        }
      },
      {
        "say": "The case: you apply for a summer job at a café in Köln. First they want your Lebenslauf. Then they invite you to a Vorstellungsgespräch, an interview."
      },
      {
        "say": "A German CV is a table. Newest first. Dates on the left, then what you did, then where. There are no full sentences and no “ich”.",
        "board": {
          "title": "Der Lebenslauf",
          "lines": [
            "Berufserfahrung",
            "07/2023 – 08/2023  Aushilfe, Café Sonnenschein, Köln",
            "Ausbildung",
            "2019 – 2023  Gesamtschule, Köln",
            "Sprachen: Deutsch (A2), Englisch (C1)"
          ]
        }
      },
      {
        "say": "Points of style: a photo is optional today. Religion and family status do not belong in it. One or two pages is normal, and every entry must be true."
      },
      {
        "say": "For a small job the application can be an email with the CV attached and a short letter, the Anschreiben. The Europass site has a free CV builder."
      },
      {
        "say": "Read the CV like an employer: in thirty seconds. Is the newest entry first? Are the dates clear? Is anything missing a place or a role?"
      },
      {
        "say": "Then the interview. The interviewer says Sie, and so do you. All the questions are about your past, so they use the Perfekt.",
        "board": {
          "title": "Fragen mit Sie",
          "lines": [
            "Wo haben Sie bisher gearbeitet?",
            "Was haben Sie dort gemacht?",
            "Wie lange waren Sie dort?",
            "Warum haben Sie sich beworben?"
          ]
        }
      },
      {
        "phrase": {
          "text": "Wo haben Sie bisher gearbeitet?",
          "say": "voh HAH-ben zee bis-HAIR guh-AR-bite-et",
          "means": "Where have you worked so far?"
        }
      },
      {
        "check": {
          "ask": "Which question is right? (Where did you learn German?)",
          "replies": [
            "Wo haben Sie Deutsch gelernt?",
            "Wo hast Sie Deutsch gelernt?",
            "Wo sind Sie Deutsch gelernt?"
          ],
          "right": 0,
          "why": "Sie goes with haben (not hast), and lernen takes haben. The participle gelernt closes the sentence."
        }
      },
      {
        "say": "Now your answer. In the interview you speak in full Perfekt sentences, with haben for most work verbs and war for how long you were there."
      },
      {
        "phrase": {
          "text": "Ich habe im Sommer in einem Café gearbeitet.",
          "say": "ihh HAH-buh im ZOM-er in INE-em kah-FAY guh-AR-bite-et",
          "means": "I worked in a café in the summer."
        }
      },
      {
        "say": "A good answer has three parts. Where and when. What you did. What you learned. Practice them as a set, and each question gets easier.",
        "board": {
          "title": "Eine gute Antwort",
          "lines": [
            "1. Wo und wann? Ich war im Sommer im Café.",
            "2. Was? Ich habe Gäste bedient.",
            "3. Was gelernt? Ich habe viel gelernt.",
            "Drei kurze Sätze genügen."
          ]
        }
      },
      {
        "phrase": {
          "text": "Ich habe Kaffee gekocht und Gäste bedient.",
          "say": "ihh HAH-buh KAH-fay guh-KOKHT oont GEST-uh buh-DEENT",
          "means": "I made coffee and served guests."
        }
      },
      {
        "say": "One useful verb: sich bewerben, to apply. It is strong with a stem change: Ich habe mich bei Ihnen beworben. The participle beworben has no extra ge-."
      },
      {
        "check": {
          "ask": "Which line is the CV style for a summer job?",
          "replies": [
            "Ich habe im Juli und August im Café gearbeitet.",
            "Im Juli ich war Aushilfe im Café.",
            "07/2023 – 08/2023 Aushilfe, Café Sonnenschein, Köln"
          ],
          "right": 2,
          "why": "A CV entry is a short list item: dates, the role and the place. The full sentences belong in the interview."
        }
      },
      {
        "lab": {
          "title": "Uwe plays the interviewer",
          "at": 2,
          "intro": "Come to the stammtisch table. Uwe has put on his interviewer’s face. He asks, you answer in full sentences.",
          "steps": [
            {
              "do": "Uwe: “Wo haben Sie bisher gearbeitet?”",
              "ask": "How do you answer?",
              "replies": [
                "Ich habe im Sommer in einem Café gearbeitet.",
                "Ich bin im Sommer in einem Café gearbeitet.",
                "Ich arbeiten im Sommer in einem Café."
              ],
              "right": 0,
              "why": "Arbeiten takes haben, and the participle gearbeitet goes last."
            },
            {
              "do": "Uwe: “Was haben Sie dort gemacht?”",
              "ask": "How do you answer?",
              "replies": [
                "Ich habe Kaffee gekocht und Gäste bedient.",
                "Ich habe Kaffee kochen und Gäste bedienen.",
                "Ich bin Kaffee gekocht und Gäste bedient."
              ],
              "right": 0,
              "why": "Two participles share one haben: gekocht and bedient. Bedienen begins with be-, so no ge-."
            },
            {
              "do": "Uwe: “Wie lange waren Sie dort?”",
              "ask": "How do you answer?",
              "replies": [
                "Ich war drei Monate dort.",
                "Ich habe drei Monate dort gewesen.",
                "Ich hatte drei Monate dort."
              ],
              "right": 0,
              "why": "War is what a speaker says for how long you were somewhere. Gewesen with haben is wrong; it takes sein."
            },
            {
              "do": "Uwe asks you to describe yourself",
              "ask": "Which line is honest and correct?",
              "replies": [
                "Ich habe zwei Jahre Deutsch gelernt.",
                "Ich spreche perfekt Deutsch.",
                "Ich bin zwei Jahre Deutsch gelernt."
              ],
              "right": 0,
              "why": "Say what is true and can be checked. Two years of study is a fact; perfect would be a boast, and the other line has the wrong helper."
            }
          ],
          "record": "Write a three-line CV entry for something you have really done, in the table style.",
          "after": "Uwe is smiling. You answered in full Perfekt sentences, and you kept it honest."
        }
      },
      {
        "speak": {
          "text": "Ich habe zwei Jahre Deutsch gelernt.",
          "say": "ihh HAH-buh tsvy YAH-ruh DOYTCH guh-LERNT",
          "means": "I have studied German for two years."
        }
      },
      {
        "speak": {
          "text": "Ich bin nach Berlin gezogen.",
          "say": "ihh bin nahkh bair-LEEN guh-TSOH-gen",
          "means": "I moved to Berlin."
        }
      },
      {
        "speak": {
          "text": "Ich habe mich bei Ihnen beworben.",
          "say": "ihh HAH-buh mihh by EE-nen buh-VOR-ben",
          "means": "I applied to you."
        }
      },
      {
        "phrase": {
          "text": "Ich war drei Monate dort.",
          "say": "ihh VAHR dry MOH-nah-tuh DORT",
          "means": "I was there for three months."
        }
      },
      {
        "say": "Be honest about your German. If you missed a question, ask: Können Sie das bitte wiederholen? An interviewer prefers that to a wrong answer."
      },
      {
        "translate": {
          "ask": "Write in German, formal: Where did you work before?",
          "accept": [
            "Wo haben Sie früher gearbeitet?",
            "Wo haben Sie bisher gearbeitet?"
          ],
          "hint": "Wo haben Sie …"
        }
      },
      {
        "translate": {
          "ask": "Write in German: I worked in a café for three months.",
          "accept": [
            "Ich habe drei Monate in einem Café gearbeitet.",
            "Ich habe drei Monate lang in einem Café gearbeitet.",
            "Ich habe in einem Café drei Monate gearbeitet."
          ],
          "hint": "Ich habe drei …"
        }
      },
      {
        "listen": {
          "text": "Ich habe im Sommer in einer Bäckerei gearbeitet.",
          "ask": "Where did the speaker work?",
          "replies": [
            "In a bakery",
            "In a café",
            "In a hotel"
          ],
          "right": 0,
          "why": "Eine Bäckerei is a bakery. Ich habe gearbeitet tells us it was a job, and im Sommer says when."
        }
      },
      {
        "explain": {
          "ask": "In your own words: how does the same job look in a German CV and in an interview?",
          "look": [
            "list",
            "sentences",
            "dates",
            "Perfekt"
          ],
          "model": "In the CV it is a table line with dates, role and place, no sentences. In the interview you tell it in full Perfekt sentences, using Sie with the interviewer."
        }
      },
      {
        "pause": "Fragen? Any questions about the CV, the interview or the Sie questions? Ask me. Hold V to talk, or type it."
      },
      {
        "say": "For homework you write a one-page CV in German. Keep it honest and short, and put in only what you would be happy to show an employer."
      }
    ],
    "recap": [
      "A German CV is a table, newest first, with dates, roles and places and no full sentences. A photo is optional.",
      "In the interview you speak in full Perfekt sentences and say Sie: Wo haben Sie gearbeitet? Ich habe … gearbeitet.",
      "A good answer says where and when, what you did, and what you learned. War tells for how long.",
      "Ich habe mich beworben, ich bin gezogen: check the helper and the participle. Be honest about your level."
    ],
    "words": [
      {
        "term": "der Lebenslauf",
        "means": "the CV",
        "say": "dair LAY-bens-lowf"
      },
      {
        "term": "die Berufserfahrung",
        "means": "work experience",
        "say": "dee buh-ROOFS-air-fah-roong"
      },
      {
        "term": "die Ausbildung",
        "means": "training",
        "say": "dee OWS-bil-doong"
      },
      {
        "term": "die Aushilfe",
        "means": "temporary helper",
        "say": "dee OWS-hil-fuh"
      },
      {
        "term": "das Vorstellungsgespräch",
        "means": "the interview",
        "say": "dahs FOR-shtel-oongs-guh-shprayhh"
      },
      {
        "term": "die Bewerbung",
        "means": "the application",
        "say": "dee buh-VER-boong"
      },
      {
        "term": "beworben",
        "means": "applied",
        "say": "buh-VOR-ben"
      },
      {
        "term": "bisher",
        "means": "so far",
        "say": "bis-HAIR"
      },
      {
        "term": "das Praktikum",
        "means": "the internship",
        "say": "dahs PRAK-tee-koom"
      },
      {
        "term": "gezogen",
        "means": "moved",
        "say": "guh-TSOH-gen"
      },
      {
        "term": "die Bäckerei",
        "means": "the bakery",
        "say": "dee bek-uh-RY"
      },
      {
        "term": "wiederholen",
        "means": "to repeat",
        "say": "vee-der-HOH-len"
      }
    ],
    "homework": {
      "deed": "Write a one-page CV in German and answer three interview questions",
      "how": "1. Write a one-page CV in German in table style, newest first: work or volunteering, school or training, languages. Only true things. 2. Leave off your ID numbers, and show your full address only to someone you trust. 3. Write three Sie-questions from the lesson and your own answers in full Perfekt sentences. 4. Say the three answers aloud twice. 5. Keep the CV and the answers.",
      "link": "https://europass.europa.eu"
    }
  },
  {
    "id": "germ201-12",
    "title": "Die Meldung: reading and writing a short news item",
    "minutes": 14,
    "goals": [
      "Find who, what, where and when in a short German news item",
      "Write a short report in the Präteritum, with facts only",
      "Tell a news item aloud in the Perfekt for a colleague"
    ],
    "steps": [
      {
        "say": "Guten Tag! Today you do what a local reporter does. You read a short news item, pull out the facts, and write one of your own.",
        "board": {
          "title": "GERM 201 · Lesson 12: Die Meldung",
          "lines": [
            "The case: a report for a club newsletter",
            "The W-Fragen: who, what, where, when",
            "Facts first, in the Präteritum",
            "Telling it at the table"
          ]
        }
      },
      {
        "say": "The case: your sports club wants a short report on its summer party for the newsletter. A Meldung is a short news item, four or five sentences long."
      },
      {
        "say": "A reporter asks the W-Fragen. Wer? Was? Wo? Wann? Warum? The first four must be in the first two sentences, and the rest follow.",
        "board": {
          "title": "Die W-Fragen",
          "lines": [
            "Wer? Der Sportverein",
            "Was? Das Sommerfest",
            "Wo? Im Stadtpark",
            "Wann? Am Samstag"
          ]
        }
      },
      {
        "say": "Here is a Meldung as a club newsletter might print it. The facts are in the Präteritum, because this is writing and not talk.",
        "board": {
          "title": "Die Meldung",
          "lines": [
            "Am Samstag fand im Stadtpark das Sommerfest statt.",
            "Viele Gäste kamen.",
            "Die Kinder spielten, und die Eltern grillten.",
            "Am Abend regnete es.",
            "Die Band spielte trotzdem weiter."
          ]
        }
      },
      {
        "phrase": {
          "text": "Am Samstag fand das Sommerfest statt.",
          "say": "ahm ZAHMS-tahk FAHNT dahs ZOM-er-fest shtaht",
          "means": "The summer party took place on Saturday."
        }
      },
      {
        "say": "Stattfinden is separable: fand statt. The prefix goes to the end, as in lesson 4: Das Fest fand am Samstag statt. It means to take place."
      },
      {
        "check": {
          "ask": "Which question does “im Stadtpark” answer?",
          "replies": [
            "Wo?",
            "Wann?",
            "Wer?"
          ],
          "right": 0,
          "why": "Im Stadtpark names a place, so it answers Wo. Am Samstag would answer Wann, and Der Sportverein would answer Wer."
        }
      },
      {
        "say": "Look at the shape. The first sentence carries the most important facts, and each next sentence adds one more detail. A reader can stop anywhere."
      },
      {
        "say": "Facts and opinions. A Meldung states what can be checked: a place, a day, what people did. “Das Fest war das schönste des Jahres” is an opinion."
      },
      {
        "say": "Give your source and name no private person without asking. A report can say the club organized it, and it should not quote a child by name."
      },
      {
        "phrase": {
          "text": "Viele Gäste kamen in den Park.",
          "say": "FEE-luh GEST-uh KAH-men in dane PARK",
          "means": "Many guests came to the park."
        }
      },
      {
        "say": "Look at the verbs: fand, kamen, spielten, grillten, regnete. Three are regular, and kamen and fand are the strong ones.",
        "board": {
          "title": "Verbs in the Meldung",
          "lines": [
            "stattfinden – fand … statt",
            "kommen – kam – gekommen",
            "spielen – spielte · grillen – grillte",
            "regnen – regnete"
          ]
        }
      },
      {
        "phrase": {
          "text": "Die Kinder spielten und die Eltern grillten.",
          "say": "dee KIN-der SHPEEL-ten oont dee EL-tern GRIL-ten",
          "means": "The children played and the parents grilled."
        }
      },
      {
        "lab": {
          "title": "Frau Seidel’s newspaper",
          "at": 1,
          "intro": "Come to the newspaper rack. Frau Seidel hands you a clipping about a party. Let’s take it apart like a reporter.",
          "steps": [
            {
              "do": "Read: “Am Samstag fand das Sommerfest statt.”",
              "ask": "Which question does “Am Samstag” answer?",
              "replies": [
                "Wann?",
                "Wo?",
                "Wer?"
              ],
              "right": 0,
              "why": "Am Samstag is a time, so Wann. Reporters look for the time in the first sentence."
            },
            {
              "do": "Change “Die Kinder spielen” to the news tense",
              "ask": "Which form is right?",
              "replies": [
                "Die Kinder spielten.",
                "Die Kinder haben spielten.",
                "Die Kinder spielte."
              ],
              "right": 0,
              "why": "Regular verbs take stem + te + ending, and with sie, plural, the ending is -n: spielten."
            },
            {
              "do": "Finish: “Die Band ___ weiter.”",
              "ask": "Which form fits?",
              "replies": [
                "spielte",
                "spielt",
                "gespielt"
              ],
              "right": 0,
              "why": "The Präteritum of weiterspielen is spielte … weiter, with the prefix at the end. Gespielt is the participle."
            },
            {
              "do": "Pick the fact",
              "ask": "Which sentence is a fact a Meldung can state?",
              "replies": [
                "Das Fest fand am Samstag statt.",
                "Das Fest war das schönste des Jahres.",
                "Alle waren begeistert."
              ],
              "right": 0,
              "why": "A fact can be checked. Das schönste and alle waren begeistert are opinions and guesses, and a Meldung leaves them out."
            }
          ],
          "record": "Write your own five-sentence Meldung about a real small event, with the four W-Fragen in the first two sentences.",
          "after": "Frau Seidel nods. Facts first, no opinions, the Präteritum for the writing."
        }
      },
      {
        "phrase": {
          "text": "Am Abend regnete es, aber die Band spielte weiter.",
          "say": "ahm AH-bent RAYG-nuh-tuh ess AH-ber dee BENT SHPEEL-tuh VY-ter",
          "means": "In the evening it rained, but the band played on."
        }
      },
      {
        "speak": {
          "text": "Das Fest fand im Stadtpark statt.",
          "say": "dahs FEST FAHNT im SHTAHT-park shtaht",
          "means": "The party took place in the city park."
        }
      },
      {
        "speak": {
          "text": "Am Abend regnete es.",
          "say": "ahm AH-bent RAYG-nuh-tuh ess",
          "means": "In the evening it rained."
        }
      },
      {
        "speak": {
          "text": "Die Zeitung berichtete darüber.",
          "say": "dee TSY-toong buh-RIHH-tuh-tuh dah-REW-ber",
          "means": "The newspaper reported on it."
        }
      },
      {
        "say": "A short word on headlines. They are often in the present and have their own style. They are the topic of GERM 301, so leave them for now."
      },
      {
        "check": {
          "ask": "Which sentence belongs in a Meldung about the party?",
          "replies": [
            "Das Fest fand am Samstag im Stadtpark statt.",
            "Das war das beste Fest aller Zeiten.",
            "Ich fand das Fest ein bisschen langweilig."
          ],
          "right": 0,
          "why": "A Meldung states facts that can be checked. The other two are opinions, and the second is also in the first person."
        }
      },
      {
        "say": "If you tell the news at the table, switch to the Perfekt: Am Samstag hat im Park ein Fest stattgefunden. Both are correct; the setting decides."
      },
      {
        "translate": {
          "ask": "Write in German, news style: The party took place on Saturday.",
          "accept": [
            "Das Fest fand am Samstag statt.",
            "Am Samstag fand das Fest statt."
          ],
          "hint": "fand … statt"
        }
      },
      {
        "translate": {
          "ask": "Write in German, news style: The children played, and in the evening it rained.",
          "accept": [
            "Die Kinder spielten und am Abend regnete es.",
            "Die Kinder spielten, und am Abend regnete es."
          ],
          "hint": "spielten … regnete"
        }
      },
      {
        "listen": {
          "text": "Es regnete, aber die Band spielte weiter.",
          "ask": "What happened?",
          "replies": [
            "The band kept playing in the rain",
            "The band stopped because of the rain",
            "The rain began after the band left"
          ],
          "right": 0,
          "why": "Es regnete is it rained, aber is but, and die Band spielte weiter means the band played on."
        }
      },
      {
        "explain": {
          "ask": "In your own words: what is the difference between a fact and an opinion in a news item, and which tense do you write in?",
          "look": [
            "fact",
            "opinion",
            "Präteritum",
            "checked"
          ],
          "model": "A fact can be checked, like a time, a place or what people did, and belongs in the Meldung. An opinion does not. The report is written in the Präteritum."
        }
      },
      {
        "pause": "Fragen? Any questions about the W-Fragen, stattfinden or facts and opinions? Ask me. Hold V to talk, or type it."
      },
      {
        "say": "For homework you read one real news item in German and write one of your own. The reading teaches the writing."
      }
    ],
    "recap": [
      "A Meldung is a short item that answers Wer, Was, Wo and Wann in its first sentences.",
      "It is written in the Präteritum: fand statt, kamen, spielten, regnete. At the table you retell it in the Perfekt.",
      "State facts that can be checked. Leave opinions out, give your source, and name no private person without asking.",
      "Stattfinden is separable: fand … statt."
    ],
    "words": [
      {
        "term": "die Meldung",
        "means": "the news item",
        "say": "dee MEL-doong"
      },
      {
        "term": "die Nachrichten",
        "means": "the news",
        "say": "dee NAHKH-rihh-ten"
      },
      {
        "term": "die Zeitung",
        "means": "the newspaper",
        "say": "dee TSY-toong"
      },
      {
        "term": "der Bericht",
        "means": "the report",
        "say": "dair buh-RIHHT"
      },
      {
        "term": "stattfinden",
        "means": "to take place",
        "say": "SHTAHT-fin-den"
      },
      {
        "term": "fand statt",
        "means": "took place",
        "say": "FAHNT shtaht"
      },
      {
        "term": "berichtete",
        "means": "reported",
        "say": "buh-RIHH-tuh-tuh"
      },
      {
        "term": "der Verein",
        "means": "the club",
        "say": "dair fair-INE"
      },
      {
        "term": "die Quelle",
        "means": "the source",
        "say": "dee KVEL-uh"
      },
      {
        "term": "die Überschrift",
        "means": "the headline",
        "say": "dee EW-ber-shrift"
      },
      {
        "term": "grillte",
        "means": "grilled",
        "say": "GRIL-tuh"
      }
    ],
    "homework": {
      "deed": "Read a short German news item and write your own five-line Meldung",
      "how": "1. Read one short news item in German, for example on tagesschau.de, or a short item with slow, simple language on learngerman.dw.com. 2. Write the four W-answers beside it and underline every Präteritum verb with its infinitive. 3. Write your own Meldung of five sentences about a real small event: a class, a dinner, a game. 4. Check every verb form and read it aloud. 5. Keep both pages.",
      "link": "https://www.tagesschau.de"
    }
  },
  {
    "id": "germ201-13",
    "title": "Meine Geschichte: plan your German story",
    "minutes": 14,
    "goals": [
      "Choose a real memory of the right size for a ten-sentence story",
      "Lay its events out in order on a timeline",
      "Build a verb table with helper, participle and Präteritum"
    ],
    "steps": [
      {
        "say": "Guten Tag! Unit 4 is one project, carried through four lessons. Today is step one: you plan it. Everything you learned so far goes into this.",
        "board": {
          "title": "GERM 201 · Lesson 13: Meine Geschichte",
          "lines": [
            "Unit 4: one project in four lessons",
            "Today: choose, order, prepare the verbs",
            "Your story, told twice",
            "Yours to keep and to show"
          ]
        }
      },
      {
        "say": "The project: you tell one true story from your life in German, twice. Once as you would tell it at the table, once as you would write it for a page.",
        "board": {
          "title": "Das Projekt",
          "lines": [
            "13 Planen: Erinnerung, Zeitleiste, Verben",
            "14 Schreiben: Entwurf im Perfekt, Aufnahme",
            "15 Prüfen: Fehler suchen, Präteritum",
            "16 Zeigen: Blatt, Lebenslauf, Gespräch"
          ]
        }
      },
      {
        "say": "At the end you have a 120 to 150 word story in the Perfekt, a recording of you telling it, and the same story in the Präteritum. It is yours to keep."
      },
      {
        "say": "Now choose the memory. The right size is small: one day, one place, one trip. A whole childhood is too big. One afternoon you got lost is just right.",
        "board": {
          "title": "Die richtige Größe",
          "lines": [
            "Ein Tag, ein Ort, eine Reise",
            "Acht bis zehn Ereignisse",
            "Etwas, das du gern zeigst",
            "Keine Geheimnisse anderer Leute"
          ]
        }
      },
      {
        "say": "Choose something you are happy to show. Leave out private details about other people, and use first names only, or none. It is your story, not theirs."
      },
      {
        "phrase": {
          "text": "Letzten Sommer bin ich nach Wien gefahren.",
          "say": "LETS-ten ZOM-er bin ihh nahkh VEEN guh-FAH-ren",
          "means": "Last summer I traveled to Vienna."
        }
      },
      {
        "say": "Our running example is a day lost in Vienna. Yours will be your own: a trip, a first day at a job, a mistake that turned out well, a surprise."
      },
      {
        "say": "Step one is a timeline. Write each event in a line, in the order it happened, in English or German. Eight to ten lines is enough.",
        "board": {
          "title": "Die Zeitleiste",
          "lines": [
            "1 Ankunft: Stadtplan gekauft",
            "2 Altstadt: zu Fuß gelaufen",
            "3 Plötzlich: verlaufen, allein",
            "4 Ein Mann: Weg gezeigt",
            "5 Hotel gefunden, Schnitzel gegessen"
          ]
        }
      },
      {
        "phrase": {
          "text": "Ich habe mich dort verlaufen.",
          "say": "ihh HAH-buh mihh dort fair-LOW-fen",
          "means": "I got lost there."
        }
      },
      {
        "say": "Step two is the verb table: for each event the infinitive, the helper with the participle, and the Präteritum. It costs ten minutes and saves an hour.",
        "board": {
          "title": "Die Verbtabelle",
          "lines": [
            "fahren · ist gefahren · fuhr",
            "kaufen · hat gekauft · kaufte",
            "laufen · ist gelaufen · lief",
            "finden · hat gefunden · fand",
            "zeigen · hat gezeigt · zeigte"
          ]
        }
      },
      {
        "check": {
          "ask": "Why make the verb table before you write the story?",
          "replies": [
            "You know every helper and participle before you start",
            "German does not let you write without a table",
            "The table makes the story longer"
          ],
          "right": 0,
          "why": "The table settles the hard choices in advance, helper, participle and Präteritum, so writing flows. Nothing forces it; it simply saves time."
        }
      },
      {
        "say": "Look up each verb in a verb table such as Verbformen, or in the Duden. They show the helper, the participle and the Präteritum in one place."
      },
      {
        "phrase": {
          "text": "Ein Mann hat mir den Weg gezeigt.",
          "say": "ine MAHN haht meer dane VAYK guh-TSYKT",
          "means": "A man showed me the way."
        }
      },
      {
        "phrase": {
          "text": "Am Ende habe ich das Hotel gefunden.",
          "say": "ahm EN-duh HAH-buh ihh dahs hoh-TEL guh-FUN-den",
          "means": "In the end I found the hotel."
        }
      },
      {
        "lab": {
          "title": "Timeline and verb table",
          "at": 0,
          "intro": "Come to the demonstration table. I have a blank timeline and a blank verb table. Let’s fill in the first rows together.",
          "steps": [
            {
              "do": "Pick the event",
              "ask": "Which memory is the right size?",
              "replies": [
                "The day I got lost in Hamburg",
                "My whole childhood",
                "Everything I know about Germany"
              ],
              "right": 0,
              "why": "One day in one place has a beginning, a turn and an end, and fits in ten sentences. The other two are far too big."
            },
            {
              "do": "Write the first line",
              "ask": "Which opening is a correct Perfekt?",
              "replies": [
                "Letzten Sommer bin ich nach Wien gefahren.",
                "Letzten Sommer ich bin nach Wien gefahren.",
                "Letzten Sommer habe ich nach Wien gefahren."
              ],
              "right": 0,
              "why": "Fahren to a city takes sein, and with the time phrase first the helper stays second: bin ich."
            },
            {
              "do": "Fill the row for “finden”",
              "ask": "Which row is right?",
              "replies": [
                "hat gefunden · fand",
                "hat gefindet · findete",
                "ist gefunden · fund"
              ],
              "right": 0,
              "why": "Finden is strong: finden, fand, gefunden, and it takes haben."
            },
            {
              "do": "Fill the row for “fahren”",
              "ask": "Which row is right?",
              "replies": [
                "ist gefahren · fuhr",
                "hat gefahrt · fahrte",
                "ist gefahren · fahrte"
              ],
              "right": 0,
              "why": "Fahren is strong: fahren, fuhr, gefahren, and takes sein when you travel."
            }
          ],
          "record": "Write the first three events of your story and their verb rows.",
          "after": "You have a plan. The hard decisions are made, and the writing will go faster."
        }
      },
      {
        "say": "Decide who it is for. A teacher, a language partner, a friend, or only you. It changes how many details you give and how careful you are."
      },
      {
        "say": "A plan is allowed to change. If a better event comes to mind while you write, add it to the timeline. The plan serves the story."
      },
      {
        "speak": {
          "text": "Das war ein Abenteuer.",
          "say": "dahs VAHR ine AH-ben-toy-er",
          "means": "That was an adventure."
        }
      },
      {
        "speak": {
          "text": "Ich habe viel gelernt.",
          "say": "ihh HAH-buh FEEL guh-LERNT",
          "means": "I learned a lot."
        }
      },
      {
        "speak": {
          "text": "Ich erzähle dir meine Geschichte.",
          "say": "ihh air-TSAY-luh deer MINE-uh guh-SHIHH-tuh",
          "means": "I will tell you my story."
        }
      },
      {
        "translate": {
          "ask": "Write in German: Last summer I went to Vienna.",
          "accept": [
            "Letzten Sommer bin ich nach Wien gefahren.",
            "Ich bin letzten Sommer nach Wien gefahren.",
            "Letzten Sommer bin ich nach Wien gereist."
          ],
          "hint": "Letzten Sommer bin …"
        }
      },
      {
        "translate": {
          "ask": "Write in German: A man showed me the way.",
          "accept": [
            "Ein Mann hat mir den Weg gezeigt.",
            "Ein Mann zeigte mir den Weg."
          ],
          "hint": "hat mir … gezeigt"
        }
      },
      {
        "listen": {
          "text": "Ich habe mich verlaufen, aber ein Mann hat mir geholfen.",
          "ask": "What happened?",
          "replies": [
            "He found the way alone",
            "He got lost, and a man helped him",
            "A man got lost and he helped"
          ],
          "right": 1,
          "why": "Habe mich verlaufen is got lost, and ein Mann hat mir geholfen is a man helped me."
        }
      },
      {
        "check": {
          "ask": "Which timeline line is the right size for one event?",
          "replies": [
            "Mein ganzes Leben in Wien",
            "Alle Reisen meiner Familie",
            "Plötzlich: verlaufen, allein"
          ],
          "right": 2,
          "why": "One moment in one place is an event. The other two are whole stretches of life, which would break the story into pieces."
        }
      },
      {
        "explain": {
          "ask": "In your own words: what makes a memory the right size for this project, and what goes in the verb table?",
          "look": [
            "small",
            "one",
            "helper",
            "participle"
          ],
          "model": "A small memory: one day, one place, eight to ten events. The verb table has the infinitive, the helper with the participle, and the Präteritum for every verb."
        }
      },
      {
        "pause": "Fragen? Any questions about your memory, the timeline or the verb table? Ask me. Hold V to talk, or type it."
      },
      {
        "say": "For homework you do step one of your project in real life: choose, order, and prepare the verbs. Keep the page. It is your plan."
      }
    ],
    "recap": [
      "The project: one true story, told twice, in the Perfekt for the table and in the Präteritum for the page.",
      "Choose a small memory: one day, one place, eight to ten events, something you are glad to show.",
      "Write a timeline first, then a verb table with the helper, participle and Präteritum of each verb.",
      "A plan may change. Keep private details out, and decide who your story is for."
    ],
    "words": [
      {
        "term": "die Geschichte",
        "means": "the story",
        "say": "dee guh-SHIHH-tuh"
      },
      {
        "term": "das Erlebnis",
        "means": "the experience",
        "say": "dahs air-LAYP-nis"
      },
      {
        "term": "die Erinnerung",
        "means": "the memory",
        "say": "dee air-IN-er-oong"
      },
      {
        "term": "der Anfang",
        "means": "the beginning",
        "say": "dair AHN-fahng"
      },
      {
        "term": "das Ende",
        "means": "the end",
        "say": "dahs EN-duh"
      },
      {
        "term": "sich verlaufen",
        "means": "to get lost (on foot)",
        "say": "zihh fair-LOW-fen"
      },
      {
        "term": "der Weg",
        "means": "the way, the path",
        "say": "dair VAYK"
      },
      {
        "term": "gezeigt",
        "means": "shown",
        "say": "guh-TSYKT"
      },
      {
        "term": "geholfen",
        "means": "helped",
        "say": "guh-HOL-fen"
      },
      {
        "term": "das Abenteuer",
        "means": "the adventure",
        "say": "dahs AH-ben-toy-er"
      },
      {
        "term": "letzten Sommer",
        "means": "last summer",
        "say": "LETS-ten ZOM-er"
      }
    ],
    "homework": {
      "deed": "Project step 1: choose a memory, a timeline and a verb table",
      "how": "1. Choose one real memory, small enough for ten sentences, that you are glad to show. 2. Write eight to ten events in order on a timeline, in English or German. 3. Make a verb table of at least eight verbs from it: infinitive, helper and participle, Präteritum. Look each one up in a verb table. 4. Write down who the story is for. 5. Keep the page: it is your project plan.",
      "link": "https://www.verbformen.de"
    }
  },
  {
    "id": "germ201-14",
    "title": "Der erste Entwurf: writing the story in the Perfekt",
    "minutes": 14,
    "goals": [
      "Write about 120 to 150 words telling your memory in the Perfekt",
      "Use time words and links to make it read as one story",
      "Record yourself telling it aloud"
    ],
    "steps": [
      {
        "say": "Guten Tag! Today is step two: you write. You have a plan and a verb table, so all that is left is to put them into sentences, one event at a time.",
        "board": {
          "title": "GERM 201 · Lesson 14: Der erste Entwurf",
          "lines": [
            "Do it: the first draft, in the Perfekt",
            "A frame: beginning, middle, turn, end",
            "Time words and links from lesson 7",
            "Keep going, then record it"
          ]
        }
      },
      {
        "say": "A draft is allowed to be messy. Its only job is to exist. You will fix it in lesson 15, so today you do not stop to polish."
      },
      {
        "say": "Use a simple frame. A beginning with when and where. A middle of what happened. A turning point, where something changes. An ending.",
        "board": {
          "title": "Der Rahmen",
          "lines": [
            "1 Anfang: wann und wo",
            "2 Mitte: was passiert ist",
            "3 Wendepunkt: plötzlich …",
            "4 Ende: wie es ausging"
          ]
        }
      },
      {
        "say": "Aim for 120 to 150 words, ten to fourteen sentences. This example is only a start: add your own details. Part one:",
        "board": {
          "title": "Entwurf, Teil 1",
          "lines": [
            "Letzten Sommer bin ich nach Wien gefahren.",
            "Am Bahnhof habe ich einen Stadtplan gekauft.",
            "Zuerst bin ich durch die Altstadt gelaufen.",
            "Plötzlich war ich allein und wusste nicht, wohin.",
            "Ich war müde und hatte Hunger."
          ]
        }
      },
      {
        "phrase": {
          "text": "Plötzlich war ich allein und wusste nicht, wohin.",
          "say": "PLUHTS-lihh VAHR ihh ah-LINE oont VOOS-tuh nihht voh-HIN",
          "means": "Suddenly I was alone and did not know where to go."
        }
      },
      {
        "say": "Notice that war, hatte and wusste stay simple. In a story told in the Perfekt, you still say ich war müde and ich hatte Hunger."
      },
      {
        "say": "And the second half. The turn leads to an ending. Notice how the last sentence uses aber to join two feelings.",
        "board": {
          "title": "Entwurf, Teil 2",
          "lines": [
            "Ein Mann hat mir den Weg gezeigt.",
            "Wir sind zusammen zum Hotel gegangen.",
            "Am Abend habe ich Schnitzel gegessen.",
            "Das war ein langer Tag, aber ich war glücklich."
          ]
        }
      },
      {
        "phrase": {
          "text": "Wir sind zusammen zum Hotel gegangen.",
          "say": "veer zint tsoo-ZAH-men tsoom hoh-TEL guh-GAHNG-en",
          "means": "We walked to the hotel together."
        }
      },
      {
        "check": {
          "ask": "Which sentence marks the turning point of a story?",
          "replies": [
            "Plötzlich war ich allein.",
            "Ich habe einen Stadtplan gekauft.",
            "Am Abend habe ich Schnitzel gegessen."
          ],
          "right": 0,
          "why": "Plötzlich says that something changes. The other two are ordinary events along the way."
        }
      },
      {
        "say": "Use the ladder from lesson 7. Zuerst, dann, danach, plötzlich, schließlich. And use aber or denn once or twice. Do not start every sentence with ich."
      },
      {
        "say": "Do not stop to look things up. If you cannot remember a participle, write a question mark and keep going. You will fix it in lesson 15."
      },
      {
        "say": "If you do not know a word, go around it. A simple sentence you can control beats a fancy one you cannot. Say it with the words you have."
      },
      {
        "lab": {
          "title": "Tell it to Uwe",
          "at": 2,
          "intro": "Come to the stammtisch table. Uwe is ready to listen. Try parts of your draft on him, and see what works.",
          "steps": [
            {
              "do": "Add the turning point",
              "ask": "Which sentence marks the moment things change?",
              "replies": [
                "Plötzlich war ich allein.",
                "Ich habe gegessen Schnitzel.",
                "Und dann und dann und dann."
              ],
              "right": 0,
              "why": "Plötzlich is the signal. The second has the participle in the wrong place, and the third is just a loop."
            },
            {
              "do": "Say how you felt",
              "ask": "Which sentence is right? (I was tired and hungry.)",
              "replies": [
                "Ich war müde und hatte Hunger.",
                "Ich hatte müde und war Hunger.",
                "Ich war müde und war Hunger."
              ],
              "right": 0,
              "why": "War goes with müde (sein), and hatte goes with Hunger (haben): you have hunger in German."
            },
            {
              "do": "Mind the helper",
              "ask": "Which line is right? (I walked through the old town.)",
              "replies": [
                "Ich bin durch die Altstadt gelaufen.",
                "Ich habe durch die Altstadt gelaufen.",
                "Ich bin durch die Altstadt gelauft."
              ],
              "right": 0,
              "why": "Laufen is movement, so sein, and the participle is gelaufen."
            },
            {
              "do": "Keep going",
              "ask": "You forget a word mid-story. What does Uwe tell you to do?",
              "replies": [
                "Keep going, say it simply and fix it later",
                "Stop and start again from the top",
                "Stay silent until you are perfect"
              ],
              "right": 0,
              "why": "Uwe says: Fehler? Egal! Hauptsache, du redest mit. A story told with small mistakes is better than silence."
            }
          ],
          "record": "Write the first four sentences of your own draft from your plan.",
          "after": "Uwe lifts his glass. Mistakes are fine; a story that gets told is the point."
        }
      },
      {
        "speak": {
          "text": "Am Abend habe ich Schnitzel gegessen.",
          "say": "ahm AH-bent HAH-buh ihh SHNIT-sel guh-GESS-en",
          "means": "In the evening I ate schnitzel."
        }
      },
      {
        "speak": {
          "text": "Zuerst bin ich durch die Altstadt gelaufen.",
          "say": "tsoo-AIRST bin ihh doorkh dee AHLT-shtaht guh-LOW-fen",
          "means": "First I walked through the old town."
        }
      },
      {
        "speak": {
          "text": "Ich habe viele Fotos gemacht.",
          "say": "ihh HAH-buh FEE-luh FOH-tohs guh-MAKHT",
          "means": "I took many photos."
        }
      },
      {
        "phrase": {
          "text": "Ich war müde und hatte Hunger.",
          "say": "ihh VAHR MEW-duh oont HAH-tuh HOONG-er",
          "means": "I was tired and hungry."
        }
      },
      {
        "phrase": {
          "text": "Das war ein langer Tag, aber ich war glücklich.",
          "say": "dahs VAHR ine LAHNG-er TAHK AH-ber ihh VAHR GLEWK-lihh",
          "means": "It was a long day, but I was happy."
        }
      },
      {
        "say": "Read each sentence as you finish it. If it sounds like something you would say at the table, it is good enough for a draft."
      },
      {
        "say": "When the draft is done, read it aloud and record it on your phone. The first take is fine. You hear things in your voice that your eyes miss."
      },
      {
        "translate": {
          "ask": "Write in German: I was tired and hungry.",
          "accept": [
            "Ich war müde und hatte Hunger."
          ],
          "hint": "Ich war … hatte"
        }
      },
      {
        "translate": {
          "ask": "Write in German: We went to the hotel together.",
          "accept": [
            "Wir sind zusammen zum Hotel gegangen.",
            "Zusammen sind wir zum Hotel gegangen."
          ],
          "hint": "Wir sind zusammen …"
        }
      },
      {
        "listen": {
          "text": "Ich habe viele Fotos gemacht und Schnitzel gegessen.",
          "ask": "What did the speaker do?",
          "replies": [
            "Bought a map and got lost",
            "Took photos and ate schnitzel",
            "Slept all day"
          ],
          "right": 1,
          "why": "Fotos gemacht means took photos, and Schnitzel gegessen means ate schnitzel."
        }
      },
      {
        "check": {
          "ask": "Which Perfekt sentence is right?",
          "replies": [
            "Ich habe viele Fotos gemacht.",
            "Ich bin viele Fotos gemacht.",
            "Ich habe viele Fotos gemachen."
          ],
          "right": 0,
          "why": "Machen is regular and takes haben: gemacht. Sein is only for movement and change."
        }
      },
      {
        "explain": {
          "ask": "In your own words: how do you keep drafting when you do not know a word or a participle?",
          "look": [
            "mark",
            "continue",
            "later",
            "simple"
          ],
          "model": "Do not stop. Mark the gap with a question mark, go on, or say it with simpler words you know, and fix it in the proofreading pass."
        }
      },
      {
        "pause": "Fragen? Any questions about the frame, the draft or the recording? Ask me. Hold V to talk, or type it."
      },
      {
        "say": "For homework you write the whole draft and record it. Do not look anything up while you write. That is what lesson 15 is for."
      }
    ],
    "recap": [
      "A story has a frame: beginning (when and where), middle, turning point (plötzlich), end.",
      "Write ten to fourteen Perfekt sentences (120 to 150 words), with war, hatte and wusste kept simple, and links such as zuerst, dann, aber.",
      "Do not stop to look things up: mark a gap and keep going, or use simpler words.",
      "Record yourself telling the draft aloud. The first take is enough."
    ],
    "words": [
      {
        "term": "der Entwurf",
        "means": "the draft",
        "say": "dair ent-VOORF"
      },
      {
        "term": "der Satz",
        "means": "the sentence",
        "say": "dair ZAHTS"
      },
      {
        "term": "allein",
        "means": "alone",
        "say": "ah-LINE"
      },
      {
        "term": "zusammen",
        "means": "together",
        "say": "tsoo-ZAH-men"
      },
      {
        "term": "der Stadtplan",
        "means": "the city map",
        "say": "dair SHTAHT-plahn"
      },
      {
        "term": "die Altstadt",
        "means": "the old town",
        "say": "dee AHLT-shtaht"
      },
      {
        "term": "das Foto",
        "means": "the photo",
        "say": "dahs FOH-toh"
      },
      {
        "term": "glücklich",
        "means": "happy",
        "say": "GLEWK-lihh"
      },
      {
        "term": "müde",
        "means": "tired",
        "say": "MEW-duh"
      },
      {
        "term": "das Schnitzel",
        "means": "the schnitzel",
        "say": "dahs SHNIT-sel"
      }
    ],
    "homework": {
      "deed": "Project step 2: write the draft in the Perfekt and record it",
      "how": "1. Using your timeline and verb table, write your story in the Perfekt: ten to fourteen sentences, 120 to 150 words. 2. Use the frame: beginning, middle, turning point, end, and at least four time words or links. 3. Do not look anything up while you write. Put a question mark by anything unsure. 4. Read it aloud and record it on your phone, keeping it private or sharing it only with someone you trust. 5. Keep the text and the recording."
    }
  },
  {
    "id": "germ201-15",
    "title": "Prüfen und verbessern: check, fix and rewrite",
    "minutes": 14,
    "goals": [
      "Proofread your draft with the five-mistake list and a verb table",
      "Use a dictionary, a checker and a real person well",
      "Rewrite the story’s narration in the Präteritum"
    ],
    "steps": [
      {
        "say": "Guten Tag! Today is step three. A draft is not a story yet. You check it, fix it, and then write it again in the style of the page.",
        "board": {
          "title": "GERM 201 · Lesson 15: Prüfen und verbessern",
          "lines": [
            "Three passes: list, tools, a person",
            "Fix the mistakes you find",
            "Rewrite in the Präteritum",
            "What stays the same"
          ]
        }
      },
      {
        "say": "Check in three passes. First your own list. Second tools: a verb table and a dictionary. Third a person. Each pass finds different mistakes.",
        "board": {
          "title": "Drei Durchgänge",
          "lines": [
            "1 Fehlerliste: helper, participle, ge-",
            "2 Werkzeug: Verbtabelle, Wörterbuch",
            "3 Mensch: jemand liest es",
            "Ein Durchgang nach dem anderen"
          ]
        }
      },
      {
        "say": "Pass one is yours. Use the five usual mistakes and the proofreading order from lesson 6. Mark each mistake first, then fix it."
      },
      {
        "say": "Mark first, fix second. If you fix while you hunt, you lose your place and miss the next mistake. Hunt with a pencil, then correct."
      },
      {
        "say": "Pass two uses tools. A verb table such as Verbformen shows every helper and participle. The Duden and DWDS give meanings and forms for each word."
      },
      {
        "say": "A grammar checker such as LanguageTool catches spelling and some mistakes. It is a helper, not a teacher: it misses errors and flags correct things."
      },
      {
        "say": "Be careful what you paste into an online tool. It may store the text. Take out names, addresses and anything private before you check."
      },
      {
        "check": {
          "ask": "Which is the best first check for a participle you are unsure of?",
          "replies": [
            "Look it up in a verb table",
            "Ask a machine to write the whole story",
            "Leave it and hope it is right"
          ],
          "right": 0,
          "why": "A verb table shows the helper and participle in one line, and you learn the verb by looking. A machine that writes the story takes the learning away."
        }
      },
      {
        "say": "Pass three is a person: a teacher, a language partner or a German-speaking friend. Ask one clear question, such as: Ist das richtig?"
      },
      {
        "say": "Now the rewrite. For the page, the narration changes from the Perfekt to the Präteritum. Helper and participle become a single verb form.",
        "board": {
          "title": "Fürs Papier: Präteritum",
          "lines": [
            "Ich bin durch die Altstadt gelaufen.",
            "Ich lief durch die Altstadt.",
            "Ein Mann hat mir den Weg gezeigt.",
            "Ein Mann zeigte mir den Weg."
          ]
        }
      },
      {
        "phrase": {
          "text": "Ich lief durch die Altstadt.",
          "say": "ihh LEEF doorkh dee AHLT-shtaht",
          "means": "I walked through the old town."
        }
      },
      {
        "say": "What stays the same? War, hatte and the modals, as you know. And sentences in direct speech stay as people would say them.",
        "board": {
          "title": "Was bleibt?",
          "lines": [
            "Ich war müde und hatte Hunger. (bleibt)",
            "Wir gingen zusammen zum Hotel.",
            "Am Abend aß ich Schnitzel.",
            "Er sagte: „Kommen Sie mit!“"
          ]
        }
      },
      {
        "check": {
          "ask": "Which sentence stays exactly the same in the page version?",
          "replies": [
            "Ich war müde.",
            "Ich habe Schnitzel gegessen.",
            "Ich bin gegangen."
          ],
          "right": 0,
          "why": "War is already the simple past, so it stays. The other two change: ich aß Schnitzel, ich ging."
        }
      },
      {
        "lab": {
          "title": "Frau Seidel’s red pencil on your draft",
          "at": 0,
          "intro": "Come to the demonstration table. Your draft lies under Frau Seidel’s red pencil. Let’s go through it pass by pass.",
          "steps": [
            {
              "do": "Find the mistake",
              "ask": "Which line has a mistake?",
              "replies": [
                "Ich bin Schnitzel gegessen.",
                "Ich habe viele Fotos gemacht.",
                "Wir sind nach Hause gegangen."
              ],
              "right": 0,
              "why": "Essen takes haben, so it must be: Ich habe Schnitzel gegessen. The other two lines are correct."
            },
            {
              "do": "Rewrite for the page",
              "ask": "Ich habe Schnitzel gegessen. In the Präteritum?",
              "replies": [
                "Ich aß Schnitzel.",
                "Ich esste Schnitzel.",
                "Ich bin Schnitzel aß."
              ],
              "right": 0,
              "why": "Essen is strong: essen, aß, gegessen. Esste is not a word, and the third mixes two tenses."
            },
            {
              "do": "Rewrite a sein sentence",
              "ask": "Wir sind zum Hotel gegangen. In the Präteritum?",
              "replies": [
                "Wir gingen zum Hotel.",
                "Wir gehten zum Hotel.",
                "Wir sind zum Hotel ging."
              ],
              "right": 0,
              "why": "Gehen is strong: gehen, ging, gegangen. The Präteritum has no helper at all."
            },
            {
              "do": "Leave one alone",
              "ask": "Which sentence is the same in both versions?",
              "replies": [
                "Ich hatte Hunger.",
                "Ich habe gegessen.",
                "Er hat gesagt."
              ],
              "right": 0,
              "why": "Hatte is already a simple past form, so it stays in both. The other two change in the page version."
            }
          ],
          "record": "Mark one mistake in your own draft and rewrite two of its sentences in the Präteritum.",
          "after": "Good: that is how a draft becomes a text. Keep the red pencil near."
        }
      },
      {
        "phrase": {
          "text": "Ein Mann zeigte mir den Weg.",
          "say": "ine MAHN TSY-gtuh meer dane VAYK",
          "means": "A man showed me the way."
        }
      },
      {
        "phrase": {
          "text": "Wir gingen zusammen zum Hotel.",
          "say": "veer GING-en tsoo-ZAH-men tsoom hoh-TEL",
          "means": "We walked to the hotel together."
        }
      },
      {
        "phrase": {
          "text": "Am Abend aß ich Schnitzel.",
          "say": "ahm AH-bent AHSS ihh SHNIT-sel",
          "means": "In the evening I ate schnitzel."
        }
      },
      {
        "speak": {
          "text": "Ist das richtig?",
          "say": "ist dahs RIHH-tihh",
          "means": "Is that right?"
        }
      },
      {
        "speak": {
          "text": "Wie sagt man das auf Deutsch?",
          "say": "vee ZAHKT mahn dahs owf DOYTCH",
          "means": "How do you say that in German?"
        }
      },
      {
        "speak": {
          "text": "Können Sie das bitte korrigieren?",
          "say": "KUHN-en zee dahs BIT-uh ko-ri-GEE-ren",
          "means": "Could you please correct that?"
        }
      },
      {
        "say": "Keep both versions. The Perfekt one is for speaking, the Präteritum one for the page. Together they show you can tell a story both ways."
      },
      {
        "translate": {
          "ask": "Write in German: I found a mistake.",
          "accept": [
            "Ich habe einen Fehler gefunden."
          ],
          "hint": "habe … gefunden"
        }
      },
      {
        "translate": {
          "ask": "Write in German, page style: We went to the hotel together.",
          "accept": [
            "Wir gingen zusammen zum Hotel.",
            "Zusammen gingen wir zum Hotel."
          ],
          "hint": "gingen …"
        }
      },
      {
        "listen": {
          "text": "Können Sie meine Geschichte lesen?",
          "ask": "What does the speaker want?",
          "replies": [
            "A newspaper",
            "A hotel room",
            "Someone to read their story"
          ],
          "right": 2,
          "why": "Geschichte is story and lesen is to read. Können Sie … is a polite request."
        }
      },
      {
        "check": {
          "ask": "Why leave private details out when you paste text into an online checker?",
          "replies": [
            "It would make the German worse",
            "The tool may store what you paste",
            "Checkers only accept short texts"
          ],
          "right": 1,
          "why": "Online tools may keep what you give them, so keep names, addresses and anything private out."
        }
      },
      {
        "explain": {
          "ask": "In your own words: what changes when you rewrite a Perfekt story in the Präteritum, and what stays?",
          "look": [
            "helper",
            "participle",
            "war",
            "hatte"
          ],
          "model": "The helper and participle become one verb form, such as aß or ging. War, hatte, the modals and spoken sentences stay as they are."
        }
      },
      {
        "pause": "Fragen? Any questions about the three passes or the rewrite? Ask me. Hold V to talk, or type it."
      },
      {
        "say": "For homework you do the three passes and the rewrite in real life. The result is your best version yet."
      }
    ],
    "recap": [
      "Check in three passes: your own list of mistakes, tools (verb table, dictionary, checker), and a real person.",
      "Keep private details out of anything you paste into an online tool.",
      "For the page, helper and participle become one Präteritum form: gelaufen becomes lief, gegessen becomes aß.",
      "War, hatte and the modals do not change, and neither do spoken sentences."
    ],
    "words": [
      {
        "term": "korrigieren",
        "means": "to correct",
        "say": "ko-ri-GEE-ren"
      },
      {
        "term": "der Fehler",
        "means": "the mistake",
        "say": "dair FAY-ler"
      },
      {
        "term": "richtig",
        "means": "right, correct",
        "say": "RIHH-tihh"
      },
      {
        "term": "falsch",
        "means": "wrong",
        "say": "FAHLSH"
      },
      {
        "term": "verbessern",
        "means": "to improve",
        "say": "fair-BESS-ern"
      },
      {
        "term": "die Fassung",
        "means": "the version",
        "say": "dee FAHS-oong"
      },
      {
        "term": "das Wörterbuch",
        "means": "the dictionary",
        "say": "dahs VUR-ter-bookh"
      },
      {
        "term": "überarbeiten",
        "means": "to revise",
        "say": "ew-ber-AR-bite-en"
      },
      {
        "term": "aß",
        "means": "ate",
        "say": "AHSS"
      },
      {
        "term": "ging",
        "means": "went",
        "say": "GING"
      }
    ],
    "homework": {
      "deed": "Project step 3: proofread your draft and rewrite it in the Präteritum",
      "how": "1. Read your draft and mark mistakes with the five-mistake list. 2. Look up at least five verbs in a verb table and fix what is wrong. 3. If you like, run it through a grammar checker with names and private details removed. 4. Rewrite the narration in the Präteritum for the page, keeping war, hatte and the modals. 5. If you can, ask a teacher or partner to read it. Keep both versions.",
      "link": "https://languagetool.org"
    }
  },
  {
    "id": "germ201-16",
    "title": "Zeig deine Geschichte: finish it and show it",
    "minutes": 14,
    "goals": [
      "Record a clean reading and show your story to one real person",
      "Describe the project in one honest line for a résumé and in an interview",
      "Choose your next step in German"
    ],
    "steps": [
      {
        "say": "Guten Tag! Today is the last step. You finish your story, show it to a real person, and learn how to name it on a résumé.",
        "board": {
          "title": "GERM 201 · Lesson 16: Zeig deine Geschichte",
          "lines": [
            "Finish: text, recording, caption",
            "Show it to one real person",
            "Résumé line and interview answer",
            "What to learn next"
          ]
        }
      },
      {
        "say": "Finishing means three things. The Präteritum text. The recording. And one line that says what it is.",
        "board": {
          "title": "Fertig: drei Dinge",
          "lines": [
            "1 Text: 120–150 Wörter, Präteritum",
            "2 Aufnahme: eine bis zwei Minuten",
            "3 Eine Zeile: Was ich gemacht habe",
            "Alles in einem Ordner"
          ]
        }
      },
      {
        "say": "Read the story aloud three times. Slow is fine. Record the best one. Listen once to hear where you stumble and fix one thing."
      },
      {
        "say": "Show it to one real person: a teacher, a language partner, a friend. A language-exchange partner is ideal. Never post private things in public."
      },
      {
        "phrase": {
          "text": "Ich möchte euch eine Geschichte erzählen.",
          "say": "ihh MUH-hhtuh oyhh INE-uh guh-SHIHH-tuh air-TSAY-len",
          "means": "I would like to tell you a story."
        }
      },
      {
        "say": "Put it on one page. Title, the text, a note of where the recording is, a one-line caption and the level of your German. A single page is easy to show.",
        "board": {
          "title": "Dein Portfolio-Blatt",
          "lines": [
            "Titel: Ein Tag in Wien",
            "Text: die Geschichte (Präteritum)",
            "Aufnahme: Datei oder Link",
            "Zeile: Was ich gemacht habe",
            "Niveau: A2 (Selbsteinschätzung)"
          ]
        }
      },
      {
        "say": "Levels run from A1 to C2, and Europass has a free self-assessment grid. Be honest: A2 is a real level, and employers prefer a true A2."
      },
      {
        "say": "Now the résumé. One line is enough: your language and its level, and below it one line about the project.",
        "board": {
          "title": "Im Lebenslauf",
          "lines": [
            "Sprachen: Deutsch A2 (Selbsteinschätzung)",
            "Projekt: eine Geschichte auf Deutsch",
            "geschrieben und aufgenommen",
            "Kurz, wahr, überprüfbar"
          ]
        }
      },
      {
        "phrase": {
          "text": "Ich habe eine Geschichte geschrieben und aufgenommen.",
          "say": "ihh HAH-buh INE-uh guh-SHIHH-tuh guh-SHREE-ben oont OWF-guh-nom-en",
          "means": "I wrote and recorded a story."
        }
      },
      {
        "say": "In an interview you say it in the Perfekt. Then add what you learned, for example: Ich habe viel über die Vergangenheit gelernt."
      },
      {
        "check": {
          "ask": "Which belongs on a one-page portfolio sheet?",
          "replies": [
            "The story, the recording and a one-line caption",
            "Only a promise to write one soon",
            "A list of every German word you know"
          ],
          "right": 0,
          "why": "A portfolio sheet shows the work itself, with a caption that says what it is. A promise or a vocabulary list is not the work."
        }
      },
      {
        "lab": {
          "title": "Tell it at the Stammtisch",
          "at": 2,
          "intro": "Come to the stammtisch table. Uwe and his friends are ready to listen. Let’s try the introduction and the questions.",
          "steps": [
            {
              "do": "Introduce your story",
              "ask": "Which opening is polite and correct?",
              "replies": [
                "Ich möchte euch eine Geschichte erzählen.",
                "Ich möchte erzählen euch eine Geschichte.",
                "Ich erzählen eine Geschichte."
              ],
              "right": 0,
              "why": "Möchte takes the infinitive at the end: erzählen. Everything else sits between möchte and the infinitive."
            },
            {
              "do": "Answer Uwe’s question: “Wann war das?”",
              "ask": "Which answer fits?",
              "replies": [
                "Das war letzten Sommer.",
                "Das ist gestern gewesen sein.",
                "Ich war letzten Sommer ist."
              ],
              "right": 0,
              "why": "Das war is the natural answer about a past time, and letzten Sommer says when."
            },
            {
              "do": "Say what you did, for an interview",
              "ask": "Which sentence says it correctly?",
              "replies": [
                "Ich habe eine Geschichte auf Deutsch geschrieben und aufgenommen.",
                "Ich bin eine Geschichte geschrieben.",
                "Ich habe geschrieben eine Geschichte auf Deutsch."
              ],
              "right": 0,
              "why": "Haben with two participles at the end. Aufnehmen is separable: auf + ge + nommen."
            },
            {
              "do": "Describe your level",
              "ask": "How should you write your German on a résumé?",
              "replies": [
                "Honestly, with a level, such as A2 (self-assessed)",
                "As fluent, to make an impression",
                "Leave it out"
              ],
              "right": 0,
              "why": "An honest level can be checked, and an employer may test it in German on the spot."
            }
          ],
          "record": "Write your two-line résumé entry and your one-sentence interview answer in German.",
          "after": "Uwe raises his glass: Prost! You told a story in German and you can say what you did."
        }
      },
      {
        "phrase": {
          "text": "Das war letzten Sommer in Wien.",
          "say": "dahs VAHR LETS-ten ZOM-er in VEEN",
          "means": "That was last summer in Vienna."
        }
      },
      {
        "phrase": {
          "text": "Wie hat Ihnen die Geschichte gefallen?",
          "say": "vee haht EE-nen dee guh-SHIHH-tuh guh-FAH-len",
          "means": "How did you like the story?"
        }
      },
      {
        "speak": {
          "text": "Danke fürs Zuhören!",
          "say": "DAHN-kuh fewrs TSOO-huh-ren",
          "means": "Thank you for listening!"
        }
      },
      {
        "speak": {
          "text": "Ich habe viel gelernt und viel gelacht.",
          "say": "ihh HAH-buh FEEL guh-LERNT oont FEEL guh-LAHKHT",
          "means": "I learned a lot and laughed a lot."
        }
      },
      {
        "speak": {
          "text": "Das war meine Geschichte.",
          "say": "dahs VAHR MINE-uh guh-SHIHH-tuh",
          "means": "That was my story."
        }
      },
      {
        "say": "A caption stays short and true: Ich habe eine kurze Geschichte auf Deutsch geschrieben. No big words are needed. The work speaks for itself."
      },
      {
        "say": "Where next? GERM 202 gives you opinions, plans and polite requests. GERM 301 reads real things, GERM 302 is conversation. Keep telling a story a week."
      },
      {
        "check": {
          "ask": "Where do you go next to say what you think, what you plan and how you feel?",
          "replies": [
            "GERM 101, First Words",
            "GERM 202, Opinions, Plans & Feelings",
            "GERM 301, Reading Real Things"
          ],
          "right": 1,
          "why": "GERM 202 teaches weil, the future and polite and wishful German. GERM 101 is the beginning, and GERM 301 is for reading."
        }
      },
      {
        "say": "Hauptsache, du redest: the main thing is that you speak. Keep the folder with your story. You can add the next one to it."
      },
      {
        "translate": {
          "ask": "Write in German: I wrote a story and recorded it.",
          "accept": [
            "Ich habe eine Geschichte geschrieben und aufgenommen."
          ],
          "hint": "habe … geschrieben"
        }
      },
      {
        "translate": {
          "ask": "Write in German: How did you like the story?",
          "accept": [
            "Wie hat Ihnen die Geschichte gefallen?",
            "Wie hat dir die Geschichte gefallen?"
          ],
          "hint": "Wie hat … gefallen"
        }
      },
      {
        "listen": {
          "text": "Das war eine tolle Geschichte. Ich habe viel gelacht.",
          "ask": "What did the listener think?",
          "replies": [
            "It was boring",
            "It was confusing",
            "It was great and made them laugh"
          ],
          "right": 2,
          "why": "Eine tolle Geschichte is a great story, and ich habe viel gelacht means I laughed a lot."
        }
      },
      {
        "explain": {
          "ask": "In your own words: how will you describe this project on a résumé, and what will you say in an interview?",
          "look": [
            "story",
            "German",
            "level",
            "honest"
          ],
          "model": "One true line: wrote and recorded a short story in German, with an honest level such as A2. In the interview, a Perfekt sentence: Ich habe eine Geschichte geschrieben und aufgenommen."
        }
      },
      {
        "pause": "Fragen? Any questions about the portfolio, the résumé line or what to learn next? Ask me. Hold V to talk, or type it."
      },
      {
        "say": "For homework you finish and show it, in real life. A person other than you must see or hear it. That is the point of a project."
      }
    ],
    "recap": [
      "Finished means a Präteritum text, a recording and one line that says what it is, in one folder.",
      "Show it to one real person, and do not post private things in public.",
      "On a résumé say it in one true line with an honest level; in an interview say it in the Perfekt: Ich habe eine Geschichte geschrieben und aufgenommen.",
      "Next: GERM 202 for opinions, plans and polite German, then GERM 301 and GERM 302. Keep telling a story a week."
    ],
    "words": [
      {
        "term": "das Portfolio",
        "means": "the portfolio",
        "say": "dahs port-FOH-lee-oh"
      },
      {
        "term": "das Niveau",
        "means": "the level",
        "say": "dahs nee-VOH"
      },
      {
        "term": "die Aufnahme",
        "means": "the recording",
        "say": "dee OWF-nah-muh"
      },
      {
        "term": "aufgenommen",
        "means": "recorded",
        "say": "OWF-guh-nom-en"
      },
      {
        "term": "das Ergebnis",
        "means": "the result",
        "say": "dahs air-GAYP-nis"
      },
      {
        "term": "zuhören",
        "means": "to listen",
        "say": "TSOO-huh-ren"
      },
      {
        "term": "gefallen",
        "means": "liked, pleased",
        "say": "guh-FAH-len"
      },
      {
        "term": "stolz",
        "means": "proud",
        "say": "SHTOLTS"
      },
      {
        "term": "Gut gemacht!",
        "means": "Well done!",
        "say": "GOOT guh-MAKHT"
      },
      {
        "term": "Prost!",
        "means": "Cheers!",
        "say": "PROHST"
      }
    ],
    "homework": {
      "deed": "Project step 4: finish your story, show it to a person, write your résumé line",
      "how": "1. Read your Präteritum story aloud three times and record the best take. 2. Put the text, the recording and a one-line caption on one page, in one folder. 3. Show or send it to one real person you trust: a teacher, a language partner or a friend. Do not post private details in public. 4. Write your résumé lines in German with an honest level, and one interview sentence in the Perfekt. 5. Write down what you will learn next.",
      "link": "https://www.goethe.de"
    }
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
  {
    "ask": "Which sentence is correct? (I got up and made coffee.)",
    "replies": [
      "Ich habe aufgestanden und Kaffee gekocht.",
      "Ich bin aufgestanden und habe Kaffee gekocht.",
      "Ich bin aufgestanden und Kaffee gekocht.",
      "Ich habe aufgestanden und habe Kaffee gekocht."
    ],
    "right": 1,
    "why": "Aufstehen is change of state, so sein; kochen needs haben. Two different helpers each need to be said."
  },
  {
    "ask": "What is the participle of “denken”, as in “Ich habe an dich ___”?",
    "replies": [
      "gedacht",
      "gedenkt",
      "gedachtet",
      "gedunken"
    ],
    "right": 0,
    "why": "Denken is a mixed verb: it changes its stem and takes -t. Gedenkt is the present, and the other two are not words."
  },
  {
    "ask": "Which of these sentences has no mistake?",
    "replies": [
      "Wir haben gestern gegessen Pizza.",
      "Ich habe meine Tante gebesucht.",
      "Er hat nach Berlin gefahren.",
      "Sie hat die Hausaufgaben vergessen."
    ],
    "right": 3,
    "why": "Vergessen is strong and takes no extra ge-. The others have the participle in the wrong place, a stray ge-, and the wrong helper."
  },
  {
    "ask": "Which sentence is correct? (I am tired because I slept badly.)",
    "replies": [
      "Ich bin müde, denn habe ich schlecht geschlafen.",
      "Ich bin müde, denn ich schlecht habe geschlafen.",
      "Ich bin müde, denn ich habe schlecht geschlafen.",
      "Ich bin müde, denn schlecht ich habe geschlafen."
    ],
    "right": 2,
    "why": "Denn joins clauses but takes no place in the order, so the second clause stays normal: ich habe schlecht geschlafen."
  },
  {
    "ask": "Which sentence is the Perfekt of “Sie lief durch den Park”?",
    "replies": [
      "Sie ist durch den Park gelaufen.",
      "Sie hat durch den Park gelaufen.",
      "Sie hat durch den Park gelief.",
      "Sie ist durch den Park lief."
    ],
    "right": 0,
    "why": "Laufen is movement, so sein, and the participle is gelaufen. Lief is the Präteritum and cannot be the participle."
  },
  {
    "ask": "Which sentence would a news item use to report that a concert took place?",
    "replies": [
      "Das Konzert war einfach wunderbar.",
      "Ich habe das Konzert am Freitag gehört.",
      "Das Konzert fand am Freitag statt.",
      "Hast du das Konzert gehört?"
    ],
    "right": 2,
    "why": "A Meldung states a fact in the Präteritum: fand statt. The others are an opinion, a personal account and a question."
  },
  {
    "ask": "You hand a shift over. Which line tells the next person what is still a problem?",
    "replies": [
      "Ich habe den Techniker angerufen.",
      "Der Drucker ist noch kaputt.",
      "Zwei Kunden sind früher gegangen.",
      "Ich habe die Kasse kontrolliert."
    ],
    "right": 1,
    "why": "What is still true goes in the present: ist noch kaputt. The other three tell what happened, so they use the Perfekt."
  },
  {
    "ask": "Which greeting and closing fit a formal email to a boss you do not know well?",
    "replies": [
      "Hi Frau Weber, … Tschüss",
      "Liebe Weber, … Bis dann",
      "Hallo Chefin, … Ciao",
      "Sehr geehrte Frau Weber, … Mit freundlichen Grüßen"
    ],
    "right": 3,
    "why": "Sehr geehrte Frau … and Mit freundlichen Grüßen are the formal pair. The others are too casual or not correct German."
  },
  {
    "ask": "Which line is written in the style of a German CV?",
    "replies": [
      "03/2022 – 09/2022 Praktikum, Buchhandlung Roth, Leipzig",
      "Ich habe von März bis September ein Praktikum gemacht.",
      "Im März ich war in einer Buchhandlung.",
      "Praktikum gemacht habe ich in Leipzig."
    ],
    "right": 0,
    "why": "A CV is a table: dates, role and place, with no full sentences. The sentences belong in the interview."
  },
  {
    "ask": "Which line describes your German story project honestly on a résumé?",
    "replies": [
      "Fluent in German after writing one story",
      "Wrote and recorded a short story in German (level A2, self-assessed)",
      "Translated a whole novel into German",
      "Had a machine write a German story for me"
    ],
    "right": 1,
    "why": "An honest line says what you did and gives a level that can be checked. The others claim more than you did."
  },
];
