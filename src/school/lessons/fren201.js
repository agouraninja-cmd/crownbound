// FREN 201 — Telling Stories (the past). Professor Aïssatou Kouyaté, the Salon, the
// French House (Manytongues, the Language Campus). The room speaks fr-FR.
// The fifth French class: the passé composé with avoir (the participle, the
// irregular ones, ne … pas, time words), the verbs that take être and make the
// participle agree (the sixteen, the reflexives, the few that switch to avoir),
// the imparfait (the nous stem, the endings, étais, the spelling of manger and
// commencer, what it is for) and the two tenses woven into one story.
// The stations: the demonstration table (0), the bookstall with Monsieur Lucien (1),
// the dinner table with Maëlle (2).
//
// Pronunciation lines ("say") follow FREN 101: lower case, hyphens between
// syllables, a capital N after a vowel for a nasal, "ew" for the French u, "uh"
// for eu and the weak e, "zh" for j. Words from FREN 101–104 come back on purpose:
// avoir and être in the present, -er verbs, hier, the time, the weather, the body.
// The shape of all of it is in ./index.js.

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'fren201-1',
    title: 'Hier, j’ai…: the passé composé with avoir',
    minutes: 13,
    goals: [
      'Build the passé composé with avoir and a past participle',
      'Know the participles that do not follow the pattern',
      'Say what you did and did not do, with the right time words',
    ],
    steps: [
      {
        say: 'Bonjour, and welcome to the Salon. Until now you have said what you do. Today you say what you did. Every story starts here.',
        board: {
          title: 'FREN 201 · Lesson 1: Hier, j’ai…',
          lines: [
            'The passé composé: what happened',
            'avoir + the past participle',
            'Participles that break the pattern',
            'Saying what you did not do · time words',
          ],
        },
      },
      { say: 'The passé composé is built from two pieces. The first is avoir in the present, which you already know. The second is a past participle.' },
      {
        say: 'Avoir changes with the subject. The participle stays as it is. Learn the six forms of the helper as one block.',
        board: {
          title: 'Passé composé = avoir + participle',
          lines: [
            'j’ai mangé        nous avons mangé',
            'tu as mangé       vous avez mangé',
            'il / elle / on a mangé',
            'ils / elles ont mangé',
            'English: “I ate” or “I have eaten”: one French form',
          ],
        },
      },
      { phrase: { text: 'J’ai mangé une pizza hier soir.', say: 'zhay mahN-zhay ewn peet-zah yehr swahr', means: 'I ate a pizza last night.' } },
      {
        say: 'Now the participle. For regular verbs it follows the ending of the infinitive. Three endings, three patterns.',
        board: {
          title: 'The regular participles',
          lines: [
            '-er → é      parler → parlé · manger → mangé',
            '-ir → i      finir → fini · dormir → dormi',
            '-re → u      vendre → vendu · attendre → attendu',
            'Say it: parlé = ay · fini = ee · vendu = ew',
          ],
        },
      },
      { say: 'The meaning is wider than in English. J’ai mangé can be “I ate” or “I have eaten.” French does not split them, and you will not need to.' },
      { say: 'Listen for the ending. Je parle, in the present, ends on a soft, faint sound. J’ai parlé ends on a clear ay. That one sound is how you hear the past.' },
      { speak: { text: 'J’ai parlé. J’ai fini. J’ai vendu.', say: 'zhay pahr-lay. zhay fee-nee. zhay vahN-dew', means: 'I talked. I finished. I sold.' } },
      { say: 'Try the three patterns aloud. Hear the final sound: ay, ee, ew. Then read a few full sentences.' },
      { phrase: { text: 'Nous avons regardé un film.', say: 'noo zah-vohN ruh-gahr-day uhN feelm', means: 'We watched a movie.' } },
      { phrase: { text: 'Elle a fini son travail.', say: 'ehl ah fee-nee sohN trah-vahy', means: 'She finished her work.' } },
      {
        check: {
          ask: 'How do you say “We finished the book”?',
          replies: ['Nous avons fini le livre.', 'Nous avons finissé le livre.', 'Nous sommes fini le livre.'],
          right: 0,
          why: 'Finir is an -ir verb, so the participle is fini, and the helper for nous is avons. There is no such participle as finissé.',
        },
      },
      {
        say: 'Many of the most useful verbs are irregular. Their participles must be learned, but the helper is still avoir.',
        board: {
          title: 'Irregular participles',
          lines: [
            'avoir → eu (ew) · être → été · faire → fait',
            'prendre → pris · mettre → mis · voir → vu',
            'boire → bu · lire → lu · pouvoir → pu',
            'vouloir → voulu · écrire → écrit · dire → dit',
          ],
        },
      },
      { phrase: { text: 'Tu as vu mon livre ?', say: 'tew ah vew mohN leevr', means: 'Did you see my book?' } },
      { speak: { text: 'J’ai pris un café. J’ai lu un livre.', say: 'zhay pree uhN kah-fay. zhay lew uhN leevr', means: 'I had a coffee. I read a book.' } },
      {
        say: 'To say you did not do something, wrap ne and pas around the helper, not around the participle. Je n’ai pas mangé.',
        board: {
          title: 'The negative and the time words',
          lines: [
            'je n’ai pas mangé · nous n’avons pas vu',
            'hier · hier soir · ce matin',
            'lundi dernier · la semaine dernière',
            'il y a deux jours (two days ago)',
          ],
        },
      },
      { speak: { text: 'Je n’ai pas dormi.', say: 'zhuh nay pah dohr-mee', means: 'I did not sleep.' } },
      { say: 'Questions work the same way. Tu as mangé ? Avez-vous vu Paul ? The helper moves, the participle stays behind it.' },
      { say: 'Short words like déjà (already) and encore (yet) slip between the helper and the participle. Tu as déjà mangé ? Je n’ai pas encore mangé.' },
      {
        check: {
          ask: 'Which sentence says “I have not finished yet”?',
          replies: ['Je n’ai fini pas encore.', 'Je n’ai pas encore fini.', 'Je ne finis encore pas.'],
          right: 1,
          why: 'Encore slips between the helper and the participle: je n’ai pas encore fini. Words like déjà and encore sit before the participle, not after it.',
        },
      },
      {
        lab: {
          title: 'Yesterday’s page',
          at: 0,
          intro: 'Come to the demonstration table. I have written up a page from a student’s diary. Read it with me, one verb at a time.',
          steps: [
            { do: 'Read the diary page', see: 'Hier matin, j’ai pris un café. Puis j’ai lu un livre. À midi, j’ai mangé une salade. Le soir, j’ai vu un film. Four things, each finished.' },
            {
              do: 'Look at “j’ai pris”',
              ask: 'Which infinitive does pris come from?',
              replies: ['prendre', 'pendre', 'prier'],
              right: 0,
              why: 'Prendre, to take or to have: j’ai pris un café. It is one of the irregular participles to memorize, with mis from mettre.',
            },
            {
              do: 'Cross out the coffee',
              ask: 'Which sentence says “Yesterday I did not drink coffee”?',
              replies: ['Hier, je n’ai bu pas de café.', 'Hier, je ne bois pas de café.', 'Hier, je n’ai pas bu de café.'],
              right: 2,
              why: 'Ne and pas wrap the helper: je n’ai pas bu. After a negative, du café becomes de café. The first one puts pas after the participle.',
            },
            { do: 'Say the page aloud', see: 'You read it in one breath: j’ai pris, j’ai lu, j’ai mangé, j’ai vu. Every sentence has the same shape, a helper then a participle that ends on a clear sound.' },
          ],
          record: 'Write three sentences about what you did yesterday, with avoir and a participle each.',
          after: 'That is the passé composé at work. A whole day can be told with nothing more than this.',
        },
      },
      { translate: { ask: 'Write in French: I ate an apple.', accept: ['J’ai mangé une pomme.', 'j’ai mangé la pomme', 'j’ai mangé une pomme hier'], hint: 'J’ai … une pomme.' } },
      { translate: { ask: 'Write in French: We did not see the movie.', accept: ['Nous n’avons pas vu le film.', 'nous n’avons pas vu un film'], hint: 'Nous n’… pas vu …' } },
      {
        listen: {
          text: 'Hier, nous avons visité le musée.',
          ask: 'What did she say?',
          replies: ['Yesterday we visited the museum.', 'Tomorrow we will visit the museum.', 'We never visit the museum.'],
          right: 0,
          why: 'Hier means yesterday, and avons visité is the passé composé of visiter: we visited. The ay at the end of visité is the sound of the past.',
        },
      },
      {
        explain: {
          ask: 'Explain how you build the passé composé of a regular -er verb, and where the negative goes.',
          look: ['avoir', 'participle', 'ne'],
          model: 'Use avoir in the present and add the participle: -er verbs end in é, so j’ai mangé. In the negative, ne and pas go around avoir: je n’ai pas mangé.',
        },
      },
      { pause: 'Des questions ? Ask me anything about the helper or the participles. Hold V to talk, or type it.' },
      { say: 'Next time you meet the verbs that refuse avoir. For now, tell yourself one thing you did, every evening, in French. That habit builds the past.' },
    ],
    recap: [
      'The passé composé is avoir in the present plus a past participle: j’ai mangé.',
      'Regular participles: -er → é, -ir → i, -re → u. Learn the irregular ones: eu, été, fait, pris, mis, vu, bu, lu, pu, voulu, écrit, dit.',
      'In the negative, ne … pas goes around the helper: je n’ai pas mangé.',
      'Time words: hier, hier soir, ce matin, lundi dernier, il y a deux jours.',
    ],
    words: [
      { term: 'hier', means: 'yesterday', say: 'yehr' },
      { term: 'hier soir', means: 'last night', say: 'yehr swahr' },
      { term: 'ce matin', means: 'this morning', say: 'suh mah-taN' },
      { term: 'la semaine dernière', means: 'last week', say: 'lah suh-mehn dehr-nyehr' },
      { term: 'il y a deux jours', means: 'two days ago', say: 'eel ee ah duh zhoor' },
      { term: 'j’ai mangé', means: 'I ate; I have eaten', say: 'zhay mahN-zhay' },
      { term: 'j’ai fini', means: 'I finished', say: 'zhay fee-nee' },
      { term: 'j’ai vendu', means: 'I sold', say: 'zhay vahN-dew' },
      { term: 'j’ai pris', means: 'I took; I had', say: 'zhay pree' },
      { term: 'j’ai vu', means: 'I saw', say: 'zhay vew' },
      { term: 'j’ai fait', means: 'I did; I made', say: 'zhay feh' },
      { term: 'je n’ai pas dormi', means: 'I did not sleep', say: 'zhuh nay pah dohr-mee' },
    ],
    homework: {
      deed: 'Write five sentences about yesterday in the passé composé',
      how: 'Take a piece of paper tonight. Write five things you really did yesterday, each with avoir and a participle, at least one irregular (pris, vu, fait, lu…). Add one thing you did not do, with ne … pas. Check each participle in a conjugation table, then read the five sentences aloud.',
      link: 'https://www.wordreference.com/conj/frverbs.aspx',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'fren201-2',
    title: 'Je suis allé: the verbs that take être',
    minutes: 13,
    goals: [
      'Name the verbs of going, coming and changing that take être',
      'Make the participle agree with the subject',
      'Use être for reflexive verbs, and know when these verbs take avoir',
    ],
    steps: [
      {
        say: 'Bonjour. Yesterday’s helper was avoir. Today a small family of verbs refuses it. They take être, and they change the way you write the participle.',
        board: {
          title: 'FREN 201 · Lesson 2: Je suis allé',
          lines: [
            'The sixteen verbs that take être',
            'The participle agrees with the subject',
            'Reflexive verbs: je me suis levé',
            'When they take avoir after all',
          ],
        },
      },
      { say: 'You do not say j’ai allé. You say je suis allé. Most verbs about going, coming, arriving and changing take être. Here they are.' },
      {
        say: 'There are sixteen. Most come in pairs of opposites, which makes them easier to learn. These are the first ten.',
        board: {
          title: 'Ten verbs that take être',
          lines: [
            'aller → allé · venir → venu',
            'arriver → arrivé · partir → parti',
            'entrer → entré · sortir → sorti',
            'monter → monté · descendre → descendu',
            'rester → resté · tomber → tombé',
          ],
        },
      },
      {
        say: 'And the other six. Two have irregular participles: né and mort.',
        board: {
          title: 'Six more',
          lines: [
            'naître → né · mourir → mort',
            'devenir → devenu · revenir → revenu',
            'rentrer → rentré · retourner → retourné',
            'English students know this list as DR & MRS VANDERTRAMP',
          ],
        },
      },
      { phrase: { text: 'Je suis allé au marché hier.', say: 'zhuh swee zah-lay oh mahr-shay yehr', means: 'I went to the market yesterday.' } },
      {
        say: 'With être, the participle behaves like an adjective. It agrees with the subject: add e for a woman, s for more than one.',
        board: {
          title: 'The participle agrees',
          lines: [
            'je suis allé (m) / allée (f)',
            'il est allé · elle est allée',
            'nous sommes allés / allées',
            'ils sont allés · elles sont allées',
            'vous êtes allé(e)(s): it depends on who “vous” is',
          ],
        },
      },
      { say: 'Watch the helper too. Être changes with the subject like any verb: je suis, tu es, il est, nous sommes, vous êtes, ils sont. You know these already.' },
      { say: 'Here is some comfort. For -é and -i participles, e and s are written but not heard. Allée sounds like allé. Agreement is mostly a matter of spelling.' },
      { say: 'Say the verb and its helper as one chunk: je suis allé, elle est venue. Practice them aloud now, not just in your head.' },
      { phrase: { text: 'Elle est arrivée à midi.', say: 'ehl eh tah-ree-vay ah mee-dee', means: 'She arrived at noon.' } },
      { speak: { text: 'Nous sommes partis tôt.', say: 'noo sohm pahr-tee toh', means: 'We left early.' } },
      { speak: { text: 'Je suis allé au marché hier.', say: 'zhuh swee zah-lay oh mahr-shay yehr', means: 'I went to the market yesterday.' } },
      {
        check: {
          ask: 'A woman says “Hier, je ___ à la bibliothèque.” Which is right?',
          replies: ['suis allé', 'ai allée', 'suis allée'],
          right: 2,
          why: 'Aller takes être, and the woman speaking makes the participle feminine: je suis allée. Allé would be a man speaking.',
        },
      },
      {
        say: 'Reflexive verbs, the ones with me, te, se, always take être. Je me suis levé. Elle s’est réveillée. The participle usually agrees with the subject.',
        board: {
          title: 'Reflexive verbs: always être',
          lines: [
            'je me suis levé(e) · tu t’es levé(e)',
            'elle s’est réveillée · il s’est couché',
            'nous nous sommes couchés',
            'ils se sont levés',
          ],
        },
      },
      { phrase: { text: 'Je me suis levée à sept heures.', say: 'zhuh muh swee luh-vay ah seh tuhr', means: 'I got up at seven. (a woman speaking)' } },
      { phrase: { text: 'Ils sont restés à la maison.', say: 'eel sohN rehs-tay ah lah meh-zohN', means: 'They stayed at home.' } },
      { say: 'The negative wraps the helper again. Elle n’est pas venue. Je ne suis pas sorti. Ne comes before être, pas after it.' },
      { speak: { text: 'Elle n’est pas venue.', say: 'ehl neh pah vuh-new', means: 'She did not come.' } },
      { say: 'One catch. A few of these verbs take avoir when they have a direct object. J’ai sorti le chien, I took the dog out. Elle a monté les valises.' },
      {
        check: {
          ask: 'Which sentence is correct?',
          replies: ['Elle a sorti son téléphone.', 'Elle est sorti son téléphone.', 'Elle a sortie son téléphone.'],
          right: 0,
          why: 'Here sortir has a direct object, son téléphone: she took it out. That takes avoir. Without an object, she went out is elle est sortie.',
        },
      },
      {
        lab: {
          title: 'Monsieur Lucien’s trip',
          at: 1,
          intro: 'Come over to the bookstall. Monsieur Lucien is back from a book fair, and he tells it with être verbs. Listen to the endings.',
          steps: [
            { do: 'Hear how he left', see: '“Ma femme et moi, nous sommes partis à huit heures. Nous sommes arrivés à Lyon à midi. Ma fille est restée à Paris.” Three être verbs in three lines.' },
            {
              do: 'Look at “nous sommes partis”',
              ask: 'Why does partis end in s?',
              replies: ['Nous is plural, so the participle takes s', 'Partir is irregular', 'Because the next word starts with a vowel'],
              right: 0,
              why: 'Nous is plural, so the participle agrees: partis. With a woman and a man together, the masculine plural is used.',
            },
            {
              do: 'Look at his daughter',
              ask: 'Which is right: “Ma fille ___ à Paris”?',
              replies: ['est resté', 'a resté', 'est restée'],
              right: 2,
              why: 'Rester takes être, and fille is feminine, so restée. Say it aloud: it sounds the same as resté.',
            },
            {
              do: 'Hear him unpack',
              ask: 'He says “J’ai sorti les livres de la caisse.” Why avoir?',
              replies: ['Sortir has a direct object here: the books', 'Lucien is a man', 'He made a mistake'],
              right: 0,
              why: 'He took the books out, so sortir has a direct object and takes avoir. Without an object, “I went out” is je suis sorti.',
            },
          ],
          record: 'Write three sentences about a trip you took, using three different être verbs.',
          after: 'Très bien. Before you write, always ask: is there a direct object, or am I going somewhere?',
        },
      },
      { translate: { ask: 'Write in French: She went to Paris.', accept: ['Elle est allée à Paris.', 'elle est allée à paris hier'], hint: 'Elle est all… à Paris. (feminine)' } },
      { translate: { ask: 'Write in French: I did not go out. (a man speaking)', accept: ['Je ne suis pas sorti.', 'je ne suis pas sorti hier'], hint: 'Je ne … pas sorti.' } },
      {
        listen: {
          text: 'Nous sommes rentrés très tard.',
          ask: 'What did she say?',
          replies: ['We came home very late.', 'We left very early.', 'We arrived on time.'],
          right: 0,
          why: 'Rentrer is to come home, and sommes rentrés is the passé composé with être. Très tard means very late.',
        },
      },
      {
        note: {
          prompt: 'In your own words: how do you know a verb takes être, and what changes about its participle?',
          example: 'Going, coming and changing verbs, and all reflexives, take être. The participle agrees with the subject: elle est allée, ils sont allés.',
        },
      },
      { pause: 'Des questions ? Ask about the sixteen or about the agreement. Hold V to talk, or type it.' },
      { say: 'You now have both helpers. Tomorrow we leave events behind and describe how things used to be.' },
    ],
    recap: [
      'Sixteen verbs of going, coming and changing take être: aller, venir, arriver, partir, entrer, sortir, rester, tomber, and more.',
      'With être the participle agrees with the subject: elle est allée, nous sommes partis.',
      'Reflexive verbs always take être: je me suis levé(e).',
      'If one of those verbs has a direct object, it takes avoir: j’ai sorti le chien.',
    ],
    words: [
      { term: 'je suis allé(e)', means: 'I went', say: 'zhuh swee zah-lay' },
      { term: 'il est venu', means: 'he came', say: 'eel eh vuh-new' },
      { term: 'elle est arrivée', means: 'she arrived', say: 'ehl eh tah-ree-vay' },
      { term: 'nous sommes partis', means: 'we left', say: 'noo sohm pahr-tee' },
      { term: 'ils sont restés', means: 'they stayed', say: 'eel sohN rehs-tay' },
      { term: 'je suis rentré(e)', means: 'I came home', say: 'zhuh swee rahN-tray' },
      { term: 'elle est tombée', means: 'she fell', say: 'ehl eh tohN-bay' },
      { term: 'je suis né(e)', means: 'I was born', say: 'zhuh swee nay' },
      { term: 'je me suis levé(e)', means: 'I got up', say: 'zhuh muh swee luh-vay' },
      { term: 'elle s’est réveillée', means: 'she woke up', say: 'ehl seh ray-veh-yay' },
      { term: 'il n’est pas sorti', means: 'he did not go out', say: 'eel neh pah sohr-tee' },
      { term: 'j’ai sorti le chien', means: 'I took the dog out', say: 'zhay sohr-tee luh shyaN' },
    ],
    homework: {
      deed: 'Write what you did last weekend with être and avoir verbs',
      how: 'Write eight sentences about last weekend. Use at least four être verbs (aller, arriver, rester, rentrer, sortir…) and at least three avoir verbs. If you are a woman, or you write about one, make the participles agree. Then underline each helper and check that every participle matches it.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'fren201-3',
    title: 'Quand j’étais petit: the imparfait',
    minutes: 13,
    goals: [
      'Form the imparfait from the nous form of the present',
      'Conjugate être, and spell manger and commencer correctly',
      'Use the imparfait for habits, descriptions and the background',
    ],
    steps: [
      {
        say: 'Bonjour. The passé composé counts things that happened. Today’s tense paints a picture instead: how things were, what you used to do.',
        board: {
          title: 'FREN 201 · Lesson 3: Quand j’étais petit',
          lines: [
            'The imparfait: how things used to be',
            'Formation: the nous stem + endings',
            'étais: the one exception',
            'Habits, descriptions, the background',
          ],
        },
      },
      { say: 'English has three ways to say it: “I used to play,” “I was playing,” and “I played every day.” French has one tense for all of them. Je jouais.' },
      {
        say: 'The formation is easy. Take the nous form of the present, drop the -ons, and add the endings. Learn one stem and you have six forms.',
        board: {
          title: 'The imparfait of parler',
          lines: [
            'nous parlons → stem parl-',
            'je parlais        nous parlions',
            'tu parlais        vous parliez',
            'il / elle / on parlait',
            'ils / elles parlaient',
          ],
        },
      },
      { say: 'Listen to this. Parlais, parlait and parlaient are said the same way: pahr-leh. Only nous and vous sound different: parlions, parliez.' },
      { phrase: { text: 'Je jouais au foot avec mes amis.', say: 'zhuh zhoo-eh oh foot ah-vehk may zah-mee', means: 'I used to play soccer with my friends.' } },
      { phrase: { text: 'Nous parlions tous les jours.', say: 'noo pahr-lyohN too lay zhoor', means: 'We used to talk every day.' } },
      { speak: { text: 'Je jouais au foot avec mes amis.', say: 'zhuh zhoo-eh oh foot ah-vehk may zah-mee', means: 'I used to play soccer with my friends.' } },
      {
        say: 'The nous rule works for every verb but one. Even irregular verbs use their nous stem, so the stem tells you everything.',
        board: {
          title: 'The nous stem at work',
          lines: [
            'finir: nous finissons → je finissais',
            'avoir: nous avons → j’avais',
            'faire: nous faisons → je faisais',
            'aller: nous allons → j’allais',
            'prendre: nous prenons → je prenais',
          ],
        },
      },
      { say: 'The one exception is être. Its stem is ét-. J’étais, tu étais, il était, nous étions, vous étiez, ils étaient. You will use it constantly.' },
      { speak: { text: 'J’étais petit. C’était bien.', say: 'zhay-teh puh-tee. say-teh byaN', means: 'I was little. It was good.' } },
      {
        check: {
          ask: 'Nous prenons is the nous form of prendre. What is “je ___” in the imparfait?',
          replies: ['prendais', 'prenais', 'prennais'],
          right: 1,
          why: 'Nous prenons gives the stem pren-. Add -ais: je prenais. Prendais and prennais are not French.',
        },
      },
      {
        say: 'A spelling note. Verbs in -ger and -cer need a small fix so the sound stays soft. The fix is not needed with nous and vous.',
        board: {
          title: 'Spelling: manger, commencer',
          lines: [
            'manger: je mangeais · nous mangions',
            'commencer: je commençais · nous commencions',
            'The e and the ç keep g and c soft before a, o, u',
          ],
        },
      },
      { say: 'Now the uses. The imparfait is for what has no clear start or end: repeated habits, descriptions, and the background of a story.' },
      {
        say: 'Here is a picture of the uses. Every one of them is something you could describe, not something you could count.',
        board: {
          title: 'What the imparfait is for',
          lines: [
            'Habits: Tous les étés, nous allions à la mer.',
            'Description: Il était grand. Elle avait les yeux verts.',
            'Weather: Il pleuvait. Il faisait beau.',
            'Age, feelings: J’avais six ans. J’avais peur.',
          ],
        },
      },
      { phrase: { text: 'Nous allions chez ma grand-mère tous les étés.', say: 'noo zah-lyohN shay mah grahN-mehr too lay zay-tay', means: 'We went to my grandmother’s every summer.' } },
      { say: 'Watch for clue words. Tous les jours, souvent, toujours, d’habitude, chaque été, le samedi, autrefois. They all point to the imparfait.' },
      { say: 'Now say two more, and notice how smooth they sound. Nothing is counted, so there is nothing to hurry.' },
      { phrase: { text: 'Il faisait beau et il y avait du soleil.', say: 'eel fuh-zeh boh ay eel ee ah-veh dew soh-lehy', means: 'The weather was nice and there was sunshine.' } },
      {
        check: {
          ask: 'Which sentence says “I used to play the piano every day”?',
          replies: ['J’ai joué du piano hier.', 'Je jouais du piano tous les jours.', 'Je joue du piano tous les jours.'],
          right: 1,
          why: 'Every day is a habit, and a past habit is the imparfait: je jouais. The first one is one event yesterday, and the last is the present.',
        },
      },
      {
        lab: {
          title: 'Maëlle’s childhood',
          at: 2,
          intro: 'Come to the dinner table. Maëlle is already seated, and she will tell you about when she was little. Listen only for the verbs.',
          steps: [
            { do: 'Listen to the start', see: '“Quand j’étais petite, nous habitions à Lyon. Mon père travaillait à la gare, et ma mère enseignait. Il faisait toujours beau en été.” No dates, no single events.' },
            {
              do: 'Look at “habitions”',
              ask: 'What is the infinitive of habitions?',
              replies: ['habiter', 'habitier', 'avoir'],
              right: 0,
              why: 'Habiter, to live somewhere. Nous habitons gives the stem habit-, and the ending -ions gives habitions: we used to live.',
            },
            {
              do: 'Look at “toujours”',
              ask: 'What does toujours tell you about the tense?',
              replies: ['It happened once, so passé composé', 'It happened again and again, so imparfait', 'It will happen, so future'],
              right: 1,
              why: 'Always is a repeated habit, and habits take the imparfait. Clue words like toujours, souvent and tous les jours point the same way.',
            },
            { do: 'Answer her question', see: 'Maëlle smiles: “Et toi ? Quand tu étais petit, tu jouais à quoi ?” Say one sentence with an imparfait verb: “Quand j’étais petit, je jouais…”' },
          ],
          record: 'Write five sentences about where you lived and what you used to do when you were ten.',
          after: 'Voilà. You painted a picture of your childhood without counting a single event.',
        },
      },
      { translate: { ask: 'Write in French: When I was little, I lived in a small town.', accept: ['Quand j’étais petit, j’habitais dans une petite ville.', 'quand j’étais petit j’habitais dans une petite ville', 'quand j’étais petite, j’habitais dans une petite ville', 'quand j’étais petite j’habitais dans une petite ville', 'quand j’étais petit, j’habitais dans une petite ville.', 'quand j’étais petit, j’habitais dans un petit village', 'quand j’étais petit j’habitais dans un petit village', 'quand j’étais petite, j’habitais dans un petit village', 'quand j’étais petit, je vivais dans une petite ville', 'quand j’étais petite, je vivais dans une petite ville', 'quand j’étais petit, je vivais dans un petit village', 'quand j’étais petite, je vivais dans un petit village'], hint: 'Quand j’… petit, j’habit… dans …' } },
      { translate: { ask: 'Write in French: It was raining.', accept: ['Il pleuvait.'], hint: 'Pleuvoir: il pleuv…' } },
      { speak: { text: 'Quand j’étais petit, j’habitais à la campagne.', say: 'kahN zhay-teh puh-tee, zhah-bee-teh ah lah kahN-pah-nyuh', means: 'When I was little, I lived in the country.' } },
      {
        listen: {
          text: 'Nous mangions toujours ensemble.',
          ask: 'What did she say?',
          replies: ['We always ate together.', 'We ate together yesterday.', 'We will eat together soon.'],
          right: 0,
          why: 'Mangions is the imparfait of manger, and toujours is a habit clue: we always ate together. The ending -ions sounds like yohN.',
        },
      },
      {
        explain: {
          ask: 'Explain how you form the imparfait and what kind of things it describes.',
          look: ['nous', 'ais', 'habits'],
          model: 'Take the nous form of the present, drop -ons, and add -ais, -ais, -ait, -ions, -iez, -aient. It describes habits, descriptions and the background of a story. Être is ét-.',
        },
      },
      { pause: 'Des questions ? Ask about the stems or the uses. Hold V to talk, or type it.' },
      { say: 'Tomorrow the big one: when to use this tense and when to use the passé composé. Together they make a whole story.' },
    ],
    recap: [
      'The imparfait: the nous form of the present, minus -ons, plus -ais, -ais, -ait, -ions, -iez, -aient. The exception is être: ét-.',
      'Parlais, parlait and parlaient sound the same. Only nous and vous are heard: parlions, parliez.',
      'Spelling: je mangeais, nous mangions · je commençais, nous commencions.',
      'Use it for habits, descriptions, weather, age, feelings and the background.',
    ],
    words: [
      { term: 'quand j’étais petit(e)', means: 'when I was little', say: 'kahN zhay-teh puh-tee' },
      { term: 'tous les jours', means: 'every day', say: 'too lay zhoor' },
      { term: 'souvent', means: 'often', say: 'soo-vahN' },
      { term: 'toujours', means: 'always', say: 'too-zhoor' },
      { term: 'd’habitude', means: 'usually', say: 'dah-bee-tewd' },
      { term: 'autrefois', means: 'in the past', say: 'oh-truh-fwah' },
      { term: 'j’habitais', means: 'I used to live', say: 'zhah-bee-teh' },
      { term: 'je jouais', means: 'I used to play', say: 'zhuh zhoo-eh' },
      { term: 'il faisait beau', means: 'the weather was nice', say: 'eel fuh-zeh boh' },
      { term: 'il pleuvait', means: 'it was raining', say: 'eel pluh-veh' },
      { term: 'c’était', means: 'it was', say: 'say-teh' },
      { term: 'il y avait', means: 'there was; there were', say: 'eel ee ah-veh' },
    ],
    homework: {
      deed: 'Describe your childhood home and a typical day in French',
      how: 'Write eight to ten sentences about when you were ten: where you lived, what the house looked like, what you did after school, what the weather was like in summer. Use only the imparfait. Underline each verb and check its ending against your nous stem. Then read it aloud, or tell a family member one detail in French.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'fren201-4',
    title: 'Passé composé or imparfait? Telling a whole story',
    minutes: 14,
    goals: [
      'Choose between the passé composé and the imparfait in one sentence',
      'Use clue words and the interruption pattern to decide',
      'Tell a short story that sets the scene and then moves it forward',
    ],
    steps: [
      {
        say: 'Bonjour. You now have two past tenses, and every French speaker chooses between them in every sentence. Today you learn how they choose.',
        board: {
          title: 'FREN 201 · Lesson 4: Telling a whole story',
          lines: [
            'The passé composé moves the story forward',
            'The imparfait sets the scene',
            'Clue words and interruptions',
            'A story: scene, then events',
          ],
        },
      },
      { say: 'Think of a film. The imparfait is the set, the weather, the music. The passé composé is what happens in front of the camera, one thing after another.' },
      {
        say: 'Same story, two tenses. The set is always there before the action. The action cuts through it.',
        board: {
          title: 'Two jobs, two tenses',
          lines: [
            'Imparfait: the scene, habits, descriptions, feelings',
            '   Il pleuvait. Je marchais. Il était tard.',
            'Passé composé: events, finished, in order',
            '   Soudain, j’ai vu un chat. Je me suis arrêté.',
          ],
        },
      },
      { say: 'The pattern you will use most: something was going on, and something else interrupted it. First the imparfait, then the passé composé.' },
      { phrase: { text: 'Je lisais quand le téléphone a sonné.', say: 'zhuh lee-zeh kahN luh tay-lay-fohn ah soh-nay', means: 'I was reading when the phone rang.' } },
      {
        say: 'Clue words help. They are not a law, but they are a good first guess. Look at the two columns.',
        board: {
          title: 'Clue words',
          lines: [
            'Passé composé: soudain, un jour, d’abord, puis,',
            '   ensuite, enfin, hier, à huit heures',
            'Imparfait: tous les jours, souvent, toujours,',
            '   d’habitude, chaque été, autrefois',
          ],
        },
      },
      { speak: { text: 'J’avais peur, mais j’ai ouvert la porte.', say: 'zhah-veh puhr, meh zhay oo-vehr lah pohrt', means: 'I was afraid, but I opened the door.' } },
      { speak: { text: 'Soudain, j’ai vu un chat.', say: 'soo-daN, zhay vew uhN shah', means: 'Suddenly, I saw a cat.' } },
      {
        check: {
          ask: 'Which verb fits? “Il ___ quand je suis sorti.”',
          replies: ['a plu', 'pleuvait', 'pleuvra'],
          right: 1,
          why: 'The rain is the background, going on when something else happened: il pleuvait. Je suis sorti is the event.',
        },
      },
      { say: 'Feelings follow the same rule. How you felt is the background: j’étais content. What you did next is the event: j’ai souri, I smiled.' },
      { say: 'A short list of events, one after another, is all passé composé. Je me suis levé, j’ai pris un café, je suis parti. Each one pushes the story forward.' },
      { phrase: { text: 'J’ai habité à Lyon pendant trois ans.', say: 'zhay ah-bee-tay ah lyohN pahN-dahN trwah zahN', means: 'I lived in Lyon for three years.' } },
      {
        check: {
          ask: 'Which sentence is a habit, not a single event?',
          replies: ['Hier, j’ai pris le train.', 'Tous les matins, je prenais le train.', 'Soudain, le train est parti.'],
          right: 1,
          why: 'Tous les matins repeats, so the imparfait: je prenais. Hier and soudain each point to one finished event, the passé composé.',
        },
      },
      { say: 'A mistake to avoid: length is not the test. J’ai habité à Lyon pendant trois ans. A finished, counted stretch of time is still a passé composé.' },
      {
        say: 'Some verbs change meaning with the tense, which is useful. The imparfait describes the state, the passé composé the moment it started.',
        board: {
          title: 'Verbs that change meaning',
          lines: [
            'je savais = I knew · j’ai su = I found out',
            'j’avais peur = I was afraid · j’ai eu peur = I got scared',
            'je connaissais = I knew (a person) · j’ai connu = I met',
          ],
        },
      },
      { phrase: { text: 'Hier, j’ai su la vérité.', say: 'yehr, zhay sew lah vay-ree-tay', means: 'Yesterday I found out the truth.' } },
      { say: 'The Petit Prince, on that shelf, mixes both. A narrator remembers being six. Listen for which tense is the scene and which is the event.' },
      { phrase: { text: 'Lorsque j’avais six ans, j’ai vu, une fois, une magnifique image.', say: 'lohr-skuh zhah-veh see zahN, zhay vew, ewn fwah, ewn mah-nyee-feek ee-mahzh', means: 'When I was six, I once saw a magnificent picture.' } },
      {
        say: 'The whole system in one line: j’avais six ans is the background, j’ai vu is the single event. Here is a recipe for your own stories.',
        board: {
          title: 'How to tell a story',
          lines: [
            '1. Set the scene: where, when, weather (imparfait)',
            '2. Say what happened, in order (passé composé)',
            '3. Add background as you go: how people felt (imparfait)',
            '4. Finish with the last event (passé composé)',
          ],
        },
      },
      {
        lab: {
          title: 'Maëlle’s story',
          at: 2,
          intro: 'Come back to the dinner table. Maëlle tells a short story, and you choose the tense for each sentence as she goes.',
          steps: [
            { do: 'Hear how it starts', see: '“Hier soir, il pleuvait. Je rentrais à pied. Soudain, j’ai entendu un bruit.” Two sentences of scene, and then the first event.' },
            {
              do: 'Look at “j’ai entendu”',
              ask: 'Why is j’ai entendu in the passé composé?',
              replies: ['It is a habit', 'It is about me', 'It is a sudden event that moves the story on'],
              right: 2,
              why: 'Soudain signals a single event. It interrupts the rain and the walk, which are the background.',
            },
            {
              do: 'Describe what she found',
              ask: 'It was a cat, thin and hungry. Which pair is right?',
              replies: ['Il était maigre et il avait faim.', 'Il a été maigre et il a eu faim.', 'Il est maigre et il a faim.'],
              right: 0,
              why: 'A description of how someone was takes the imparfait: il était maigre, il avait faim. The second would turn each state into a one-time event.',
            },
            {
              do: 'Finish the story',
              ask: 'Which ending moves the story forward?',
              replies: ['Alors, je le ramenais à la maison.', 'Alors, je l’ai ramené à la maison.', 'Alors, j’étais à la maison.'],
              right: 1,
              why: 'Alors, je l’ai ramené is a finished event: I took him home. Je le ramenais would be an ongoing or repeated action.',
            },
          ],
          record: 'Write a six-sentence story that starts with two imparfait sentences and then has three events.',
          after: 'Bravo. Scene, event, event, ending: that is how French stories are told.',
        },
      },
      { translate: { ask: 'Write in French: It was raining when I went out. (a man speaking)', accept: ['Il pleuvait quand je suis sorti.', 'il pleuvait lorsque je suis sorti'], hint: 'Il pleuv… quand je suis …' } },
      { translate: { ask: 'Write in French: Suddenly, the door opened.', accept: ['Soudain, la porte s’est ouverte.', 'soudain la porte s’est ouverte', 'tout à coup, la porte s’est ouverte', 'tout à coup la porte s’est ouverte', 'la porte s’est soudain ouverte', 'la porte s’est ouverte soudain'], hint: 'Soudain, la porte s’est …' } },
      { speak: { text: 'Il pleuvait. Je marchais. Soudain, j’ai vu un chat.', say: 'eel pluh-veh. zhuh mahr-sheh. soo-daN, zhay vew uhN shah', means: 'It was raining. I was walking. Suddenly, I saw a cat.' } },
      {
        listen: {
          text: 'Je dormais quand tu as téléphoné.',
          ask: 'What did she say?',
          replies: ['I was sleeping when you called.', 'I slept when you called.', 'I will sleep when you call.'],
          right: 0,
          why: 'Dormais is the imparfait, the ongoing background, and tu as téléphoné is the interrupting event: I was sleeping when you called.',
        },
      },
      {
        note: {
          prompt: 'In your own words: how do you decide between the passé composé and the imparfait?',
          example: 'Imparfait for the scene, habits and descriptions. Passé composé for finished events that move the story on. An interruption: imparfait then passé composé.',
        },
      },
      { pause: 'Des questions ? Ask about any sentence where the choice is hard. Hold V to talk, or type it.' },
      { say: 'That is the heart of French storytelling. Tell your own stories this way, again and again, and the choice becomes instinct.' },
    ],
    recap: [
      'The imparfait sets the scene (background, habits, descriptions, feelings). The passé composé tells what happened, one finished event after another.',
      'An interruption pattern: imparfait for what was going on, passé composé for what broke in: je lisais quand le téléphone a sonné.',
      'Some verbs change meaning: je savais I knew, j’ai su I found out; j’avais peur I was afraid, j’ai eu peur I got scared.',
      'A story: set the scene, say what happened, add how people felt, finish with the last event.',
    ],
    words: [
      { term: 'soudain', means: 'suddenly', say: 'soo-daN' },
      { term: 'tout à coup', means: 'all of a sudden', say: 'too tah koo' },
      { term: 'un jour', means: 'one day', say: 'uhN zhoor' },
      { term: 'd’abord', means: 'first', say: 'dah-bohr' },
      { term: 'puis', means: 'then', say: 'pwee' },
      { term: 'ensuite', means: 'next', say: 'ahN-sweet' },
      { term: 'enfin', means: 'finally', say: 'ahN-faN' },
      { term: 'pendant', means: 'during; for (a length of time)', say: 'pahN-dahN' },
      { term: 'quand', means: 'when', say: 'kahN' },
      { term: 'j’ai su', means: 'I found out', say: 'zhay sew' },
      { term: 'j’ai eu peur', means: 'I got scared', say: 'zhay ew puhr' },
      { term: 'le récit', means: 'the story; the account', say: 'luh ray-see' },
    ],
    homework: {
      deed: 'Tell a real memory in ten French sentences, then color the tenses',
      how: 'Choose a real memory: a trip, a surprise, a day that went wrong. Write ten sentences. Start with two or three scene sentences in the imparfait, then tell what happened in the passé composé. Underline the imparfait verbs in one color and the passé composé verbs in another. Then tell the story aloud to a friend or record yourself.',
    },
  },
];

export const EXAM = [
  {
    ask: 'What is the past participle of “prendre” (to take)?',
    replies: ['prendu', 'prené', 'pris', 'prisé'],
    right: 2,
    why: 'Prendre is irregular: its participle is pris, as in j’ai pris un café. Prendu and prené follow patterns this verb does not.',
  },
  {
    ask: 'Marie went to Paris yesterday. Which sentence says it?',
    replies: ['Marie est allée à Paris hier.', 'Marie a allé à Paris hier.', 'Marie est allé à Paris hier.', 'Marie a allée à Paris hier.'],
    right: 0,
    why: 'Aller takes être, and Marie is a woman, so the participle is feminine: est allée. A woman cannot be allé, and aller never takes avoir here.',
  },
  {
    ask: 'Which of these verbs takes être in the passé composé?',
    replies: ['manger', 'finir', 'prendre', 'rester'],
    right: 3,
    why: 'Rester is one of the sixteen: je suis resté. Manger, finir and prendre take avoir.',
  },
  {
    ask: 'Complete: “Elles sont ___ à huit heures.” (arriver)',
    replies: ['arrivé', 'arrivées', 'arrivée', 'arrivés'],
    right: 1,
    why: 'Arriver takes être, so the participle agrees with elles, feminine plural: arrivées. Arrivés would be masculine, and the others are singular.',
  },
  {
    ask: 'Complete: “Quand j’étais petit, nous ___ un chien.”',
    replies: ['avons', 'avait', 'avions', 'aurons'],
    right: 2,
    why: 'The imparfait of avoir comes from nous avons, stem av-, plus -ions: nous avions. Avait is il, and aurons is the future.',
  },
  {
    ask: 'Which sentence means “On Saturdays, I used to play tennis”?',
    replies: ['Le samedi, je jouais au tennis.', 'Samedi dernier, j’ai joué au tennis.', 'Le samedi, je suis joué au tennis.', 'Le samedi, je jouerai au tennis.'],
    right: 0,
    why: 'Le samedi is a habit, so the imparfait: je jouais. The second says one Saturday, the third uses the wrong helper, the last is future.',
  },
  {
    ask: 'Complete: “Il ___ quand je suis sorti.”',
    replies: ['a plu', 'pleuvra', 'plevait', 'pleuvait'],
    right: 3,
    why: 'The rain is the background while something else happened: il pleuvait. A plu would make it a finished event, and pleuvra is the future.',
  },
  {
    ask: 'How do you say “She did not go out”?',
    replies: ['Elle n’a pas sorti.', 'Elle n’est pas sortie.', 'Elle ne pas est sortie.', 'Elle n’est sortie pas.'],
    right: 1,
    why: 'Without an object, sortir takes être, and ne … pas goes around it: elle n’est pas sortie, feminine. A sorti needs an object.',
  },
  {
    ask: 'What does “Hier, j’ai su la vérité” mean?',
    replies: ['I knew the truth yesterday.', 'I used to know the truth.', 'Yesterday I found out the truth.', 'I will know the truth.'],
    right: 2,
    why: 'Savoir in the passé composé means to find out: j’ai su. The imparfait je savais would mean I knew.',
  },
  {
    ask: 'Complete: “Nous nous ___ levés à six heures.”',
    replies: ['sommes', 'avons', 'étions', 'sont'],
    right: 0,
    why: 'Reflexive verbs take être in the passé composé: nous nous sommes levés. Avons is the wrong helper, étions is the imparfait, and sont is for ils.',
  },
];
