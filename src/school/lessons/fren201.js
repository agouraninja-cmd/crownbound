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
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'fren201-5',
    title: 'Avoir or être? Choosing the helper fast',
    minutes: 13,
    goals: [
      'Pick the right helper for any verb with three quick questions',
      'Spot the verbs that take être without an object and avoir with one',
      'Catch and fix your own helper mistakes',
    ],
    steps: [
      {
        say: 'Bonjour. In unit one you learned the two helpers. Now we make the choice fast, because in a real conversation you have half a second.',
        board: {
          title: 'FREN 201 · Lesson 5: Avoir or être?',
          lines: [
            'Three questions that pick the helper',
            'Verbs that switch: sortir, monter, descendre…',
            'Reflexive verbs: always être',
            'How to catch your own mistakes',
          ],
        },
      },
      { say: 'Most learners know the lists and still slip. The fix is not more memorizing. It is asking the same three questions every time, in the same order.' },
      {
        say: 'Ask them silently before you speak. The first yes decides the helper.',
        board: {
          title: 'Three questions',
          lines: [
            '1. Is there a reflexive me, te, se, nous or vous? → être',
            '2. Is it one of the sixteen verbs of going or changing,',
            '    with no object? → être',
            '3. Anything else → avoir (the great majority)',
          ],
        },
      },
      { phrase: { text: 'Je me suis réveillé à sept heures.', say: 'zhuh muh swee ray-vay-yay ah seht uhr', means: 'I woke up at seven o’clock.' } },
      { say: 'Five of the sixteen can also take an object. When they do, the helper flips to avoir. The verb is the same, the job is different.' },
      {
        say: 'Look at the pairs. On the left, no object: he went somewhere. On the right, there is a thing he moved.',
        board: {
          title: 'Same verb, two helpers',
          lines: [
            'Elle est sortie. · Elle a sorti le chien.',
            'Je suis monté. · J’ai monté les valises.',
            'Il est descendu. · Il a descendu l’escalier.',
            'Je suis rentré. · J’ai rentré la voiture.',
            'Object = a thing that receives the action',
          ],
        },
      },
      { phrase: { text: 'J’ai monté les valises au deuxième étage.', say: 'zhay mohN-tay lay vah-leez oh duh-zyehm ay-tahzh', means: 'I carried the suitcases up to the third floor.' } },
      {
        check: {
          ask: 'Complete: “Hier, j’___ les valises au deuxième étage.” (monter)',
          replies: ['suis monté', 'ai montée', 'ai monté'],
          right: 2,
          why: 'There is an object, les valises, so the helper is avoir: j’ai monté. Without an object it would be je suis monté, going up myself.',
        },
      },
      { say: 'Reflexives are the easy case. If you see me, te, se or nous before the helper, it is être, every time. Je me suis levé. Elles se sont couchées.' },
      {
        say: 'The negative wraps ne and pas around the helper, and me stays attached to it. Je ne me suis pas levé.',
        board: {
          title: 'Reflexive, with the negative',
          lines: [
            'je me suis levé(e) · je ne me suis pas levé(e)',
            'il s’est couché · elle s’est couchée',
            'nous nous sommes levé(e)s',
            'ne goes before me: je ne me suis pas…',
          ],
        },
      },
      { speak: { text: 'Je ne me suis pas couché.', say: 'zhuh nuh muh swee pah koo-shay', means: 'I did not go to bed.' } },
      {
        check: {
          ask: 'Which sentence says “We got up early”? (nous, all men)',
          replies: ['Nous avons levés tôt.', 'Nous nous sommes levés tôt.', 'Nous nous avons levé tôt.'],
          right: 1,
          why: 'Reflexive means être, so nous nous sommes, and the participle agrees with nous: levés. Avons never goes with a reflexive.',
        },
      },
      {
        say: 'Now the mistakes people really make. Three of them cover almost everything.',
        board: {
          title: 'The three usual mistakes',
          lines: [
            '1. avoir with a going verb: j’ai allé ✗ → je suis allé',
            '2. être with an ordinary verb: je suis mangé ✗',
            '3. forgetting the reflexive: j’ai levé ✗ → je me suis levé',
            'Fix: ask the three questions out loud',
          ],
        },
      },
      { say: 'When you write, point at each helper with your pen and ask: me or te? Going or changing? Object? Ten seconds, and the error is gone.' },
      { say: 'Say it aloud as one chunk, helper and participle together. A chunk like je suis rentré is easier to remember than two separate words.' },
      { say: 'Notice also that être never carries a direct object. If a thing is being moved, carried or taken, think avoir. That one idea fixes most switchers.' },
      { phrase: { text: 'Elle est sortie à huit heures.', say: 'ehl eh sohr-tee ah wee tuhr', means: 'She went out at eight o’clock.' } },
      { speak: { text: 'J’ai monté les valises. Je suis monté.', say: 'zhay mohN-tay lay vah-leez. zhuh swee mohN-tay', means: 'I carried the suitcases up. I went up.' } },
      { phrase: { text: 'Nous nous sommes couchés tard.', say: 'noo noo sohm koo-shay tahr', means: 'We went to bed late.' } },
      { speak: { text: 'Elle a sorti le chien. Elle est sortie.', say: 'ehl ah sohr-tee luh shyaN. ehl eh sohr-tee', means: 'She took the dog out. She went out.' } },
      {
        check: {
          ask: 'Which sentence is correct?',
          replies: ['Nous sommes arrivés à midi.', 'Nous avons arrivé à midi.', 'Nous sommes arriver à midi.'],
          right: 0,
          why: 'Arriver is on the list and has no object: être, and the participle agrees with nous, so arrivés. The last one has the infinitive in place of the participle.',
        },
      },
      {
        lab: {
          title: 'The sorting table',
          at: 2,
          intro: 'Come to the dinner table. Maëlle has laid out cards, one sentence each, and the helper is missing from all of them.',
          steps: [
            {
              do: 'Turn over the first card',
              ask: 'Elle ___ du train à neuf heures. (descendre)',
              replies: ['a descendu', 'est descendue', 'est descendu'],
              right: 1,
              why: 'No object, so être, and the subject is elle, so the participle takes an e: est descendue. A descendu would need something carried down.',
            },
            {
              do: 'Turn over the second card',
              ask: 'Il ___ la valise du train. (descendre)',
              replies: ['est descendu', 'a descendu', 'est descendue'],
              right: 1,
              why: 'Now there is an object, la valise, so avoir: il a descendu la valise. The same verb as the first card, with the other helper.',
            },
            {
              do: 'Turn over the third card',
              ask: 'Ils ___ très tard. (se coucher)',
              replies: ['ont couché', 'sont couchés', 'se sont couchés'],
              right: 2,
              why: 'Reflexive, so être, and se stays in front of it: ils se sont couchés. Sont couchés alone would lose the se.',
            },
            { do: 'Read your three answers aloud', see: 'Elle est descendue. Il a descendu la valise. Ils se sont couchés. Three sentences, three questions, no hesitation.' },
          ],
          record: 'Write one sentence with sortir and avoir, and one with sortir and être. Say what the object is.',
          after: 'Voilà. Same verb, two helpers, and now you know why. Trust the questions, not your ear.',
        },
      },
      { translate: { ask: 'Write in French: She came back at ten. (rentrer)', accept: ['Elle est rentrée à dix heures.', 'elle est rentrée à 10 heures', 'elle est revenue à dix heures'], hint: 'Elle est rentr… à dix heures.' } },
      { translate: { ask: 'Write in French: We got up early. (nous, all women)', accept: ['Nous nous sommes levées tôt.', 'nous nous sommes levées de bonne heure'], hint: 'Nous nous sommes lev… tôt.' } },
      {
        listen: {
          text: 'Il a sorti les chaises.',
          ask: 'What did he do?',
          replies: ['He took the chairs out.', 'He went out with the chairs.', 'He will take the chairs out.'],
          right: 0,
          why: 'Sortir with an object takes avoir: il a sorti les chaises. If he had gone out himself, you would hear il est sorti.',
        },
      },
      {
        explain: {
          ask: 'Explain the three questions you ask to choose between avoir and être.',
          look: ['réflexif', 'être', 'avoir'],
          model: 'First, is it reflexive (me, te, se)? Then être. Second, is it one of the sixteen verbs of going or changing with no object? Then être. Everything else takes avoir.',
        },
      },
      { pause: 'Des questions ? Ask me about any verb that is giving you trouble. Hold V to talk, or type it.' },
      { say: 'Tonight, check three sentences you wrote this week. If a helper is wrong, say the corrected sentence out loud once. That is how it sticks.' },
    ],
    recap: [
      'Three questions pick the helper: reflexive? going or changing, with no object? If neither, avoir.',
      'Five verbs switch to avoir with an object: sortir, monter, descendre, rentrer, retourner. Learn them in pairs.',
      'The reflexive pronoun stays in front of the helper, and ne … pas goes around both: je ne me suis pas levé.',
      'The usual mistakes: avoir with a going verb, être with an ordinary verb, and a lost reflexive.',
    ],
    words: [
      { term: 'se réveiller', means: 'to wake up', say: 'suh ray-vay-yay' },
      { term: 'se lever', means: 'to get up', say: 'suh luh-vay' },
      { term: 'se coucher', means: 'to go to bed', say: 'suh koo-shay' },
      { term: 'la valise', means: 'the suitcase', say: 'lah vah-leez' },
      { term: 'l’escalier', means: 'the stairs', say: 'lehs-kah-lyay' },
      { term: 'l’étage', means: 'the floor (of a building)', say: 'lay-tahzh' },
      { term: 'descendre', means: 'to go down; to take down', say: 'day-sahN-druh' },
      { term: 'rentrer', means: 'to go back in; to come home', say: 'rahN-tray' },
      { term: 'tôt', means: 'early', say: 'toh' },
      { term: 'tard', means: 'late', say: 'tahr' },
    ],
    homework: {
      deed: 'Sort twelve things you did this week into avoir, être and reflexive',
      how: '1. On paper or in a document, write twelve true sentences about this week in the passé composé. 2. Include at least three with être, two reflexives and one verb with an object that could also go without one (sortir, monter, descendre or rentrer). 3. Next to each, write A, E or R for the helper. 4. Look up any participle you are unsure of in a conjugation table, and correct. 5. Read the twelve aloud once. Keep the page: it is your proof.',
      link: 'https://www.wordreference.com/conj/frverbs.aspx',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'fren201-6',
    title: 'Elle est partie, je l’ai vue: agreement in the wild',
    minutes: 13,
    goals: [
      'Agree the être participle with mixed groups and with a polite vous',
      'Agree the avoir participle when the object comes before it',
      'Hear the agreements that show up in speech',
    ],
    steps: [
      {
        say: 'Bonjour. Agreement is where good students lose their points. Today you learn when the participle changes and, just as important, when it stays still.',
        board: {
          title: 'FREN 201 · Lesson 6: Agreement',
          lines: [
            'être: agrees with the subject',
            'avoir: agrees with an object that comes BEFORE',
            'Hearing it: pris and prise, écrit and écrite',
            'A habit: find the object, then look back',
          ],
        },
      },
      {
        say: 'With être you already add e and s. Mixed groups are the new part: one man among women makes the whole group masculine plural.',
        board: {
          title: 'Être: groups and the polite vous',
          lines: [
            'Paul est parti · Marie est partie',
            'Paul et Marie sont partis (mixed: masculine)',
            'Marie et Julie sont parties',
            'vous êtes arrivée (one woman, polite) · arrivés (several)',
          ],
        },
      },
      { phrase: { text: 'Paul et Marie sont partis ensemble.', say: 'pohl ay mah-ree sohN pahr-tee ahN-sahN-bluh', means: 'Paul and Marie left together.' } },
      { say: 'With avoir the participle normally never changes. Elle a mangé. Nous avons vu Marie. Elle a pris la photo. Nothing is added.' },
      { say: 'There is one exception, and it is about word order. If the direct object stands before the verb, the participle agrees with that object.' },
      {
        say: 'Compare. When the object follows, no change. When a pronoun or que puts it first, the participle matches it.',
        board: {
          title: 'The object before the verb',
          lines: [
            'Il a pris la photo. → Il l’a prise.',
            'Il a vu les amis. → Il les a vus.',
            'La lettre que j’ai écrite (que = la lettre)',
            'Les photos que nous avons prises',
            'Look BEFORE the helper: is there an object?',
          ],
        },
      },
      { phrase: { text: 'Je l’ai vue hier.', say: 'zhuh lay vew yehr', means: 'I saw her yesterday.' } },
      {
        check: {
          ask: 'Complete: “Les clés ? Je les ai ___.” (prendre)',
          replies: ['prises', 'pris', 'prise'],
          right: 0,
          why: 'Les clés is feminine plural and stands before the verb as les, so the participle agrees: prises. The pronoun is the object, and it points back to the keys.',
        },
      },
      {
        say: 'Often you cannot hear the agreement. Vu and vue sound the same. But a few verbs show it in speech, because the final consonant wakes up.',
        board: {
          title: 'Where you can hear it',
          lines: [
            'pris / prise = pree / preez',
            'mis / mise = mee / meez',
            'écrit / écrite = ay-kree / ay-kreet',
            'fait / faite = feh / feht',
            'The rest: you only see it in the spelling',
          ],
        },
      },
      { speak: { text: 'Les photos que j’ai prises.', say: 'lay foh-toh kuh zhay preez', means: 'The photos that I took.' } },
      { say: 'Watch que. It stands for a thing and comes first: la chanson que j’ai écoutée. Que is la chanson, so écoutée takes the e.' },
      {
        check: {
          ask: 'Complete: “La robe que Marie a ___ est belle.” (acheter)',
          replies: ['acheté', 'achetée', 'achetés'],
          right: 1,
          why: 'Que stands for la robe, feminine singular, and comes before the verb, so the participle agrees: achetée. Without the agreement you would hear nothing, so you must see it.',
        },
      },
      { say: 'Reflexives follow the same logic. Elle s’est lavée: se is the object, so it agrees. Elle s’est lavé les mains: the object comes after, so it does not.' },
      {
        say: 'Here is a checking habit for writing. Four short questions, in order.',
        board: {
          title: 'The agreement check',
          lines: [
            '1. Which helper? être → agree with the subject',
            '2. avoir → look before the verb for an object',
            '3. Is it l’, la, les, me, te, nous, vous, que?',
            '4. If yes, agree with what it stands for',
          ],
        },
      },
      { phrase: { text: 'Marie est partie. Paul est parti.', say: 'mah-ree eh pahr-tee. pohl eh pahr-tee', means: 'Marie left. Paul left.' } },
      { speak: { text: 'Je les ai vus. Je l’ai vue.', say: 'zhuh lay zay vew. zhuh lay vew', means: 'I saw them (m). I saw her.' } },
      {
        check: {
          ask: 'He wrote the letters. Which sentence replaces “les lettres” with a pronoun?',
          replies: ['Il les a écrit.', 'Il les a écrites.', 'Il les a écrite.'],
          right: 1,
          why: 'Les replaces les lettres, feminine plural, and stands before the helper, so écrites agrees. The t is heard, which is why it is a good one to train your ear on.',
        },
      },
      {
        lab: {
          title: 'The bookstall receipts',
          at: 1,
          intro: 'Come to the bookstall. Monsieur Lucien keeps his receipts in French, and the participles on them are missing their endings.',
          steps: [
            {
              do: 'Read the first receipt',
              ask: 'La lettre que Lucien a ___ est sur la table. (écrire)',
              replies: ['écrit', 'écrite', 'écrits'],
              right: 1,
              why: 'Que stands for la lettre, feminine, and comes before a verb with avoir, so écrite. The e is the one that shows in speech: ay-kreet.',
            },
            {
              do: 'Read the second receipt',
              ask: 'Les clients ? Lucien les a ___ ce matin. (voir)',
              replies: ['vu', 'vue', 'vus'],
              right: 2,
              why: 'Les stands for les clients, masculine plural, before the helper, so vus. You cannot hear the s: it is only in the spelling.',
            },
            {
              do: 'Read the third receipt',
              ask: 'Lucien a ___ trois livres hier. (vendre)',
              replies: ['vendus', 'vendu', 'vendue'],
              right: 1,
              why: 'Trois livres comes after the verb, so nothing agrees: a vendu. The object has to come first for the participle to change.',
            },
            { do: 'Say them aloud', see: 'La lettre qu’il a écrite. Les clients, il les a vus. Il a vendu trois livres. The first two change, the last one stays. You know why.' },
          ],
          record: 'Write two sentences: one with an object after the verb, and the same idea with the object before.',
          after: 'Parfait. Object after, nothing happens. Object before, the participle follows it.',
        },
      },
      { translate: { ask: 'Write in French: I saw her yesterday. (her = Marie)', accept: ['Je l’ai vue hier.', 'je l’ai vue', 'je l’ai vue hier'], hint: 'Je l’ai v… hier.' } },
      { translate: { ask: 'Write in French: The books that she bought are old.', accept: ['Les livres qu’elle a achetés sont vieux.', 'les livres qu’elle a achetés sont anciens', 'les livres qu’elle a achetés sont vieux'], hint: 'Les livres qu’elle a achet… sont …' } },
      {
        listen: {
          text: 'Les lettres ? Je les ai écrites.',
          ask: 'What did she say?',
          replies: ['The letters? I wrote them.', 'The letters? I read them.', 'The letters? I will write them.'],
          right: 0,
          why: 'Écrites is the participle of écrire, and the t sound tells you the e is there. Les stands for the letters, which is why it is feminine plural.',
        },
      },
      {
        note: {
          prompt: 'In your own words: when does the participle change after avoir, and when does it stay the same?',
          example: 'After avoir it stays the same unless the object comes before the verb (l’, la, les, que). Then it agrees with that object. After être it agrees with the subject.',
        },
      },
      { pause: 'Des questions ? Agreement has many corners, and this is the time to ask. Hold V to talk, or type it.' },
      { say: 'Do not fear it. Even native speakers get it wrong in writing. Run the four questions and you are right more often than most.' },
      { say: 'One more tip: when you read French, notice the endings on participles. Every one you spot and explain is practice for your own writing.' },
      { say: 'And when you are speaking, do not stop to agree something you cannot hear. Say it fluently; agreement is a writing skill first.' },
      { phrase: { text: 'Elle les a écrites.', say: 'ehl lay zah ay-kreet', means: 'She wrote them (feminine).' } },
      { speak: { text: 'La lettre qu’il a écrite.', say: 'lah leh-truh keel ah ay-kreet', means: 'The letter that he wrote.' } },
    ],
    recap: [
      'With être the participle agrees with the subject; a mixed group is masculine plural, and a polite vous follows the person.',
      'With avoir it stays the same, unless the direct object stands before the verb: Il l’a prise, la lettre que j’ai écrite.',
      'You can hear the agreement in pris/prise, mis/mise, écrit/écrite, fait/faite. Elsewhere it lives in the spelling.',
      'A reflexive agrees unless an object follows: elle s’est lavée, elle s’est lavé les mains.',
    ],
    words: [
      { term: 'ensemble', means: 'together', say: 'ahN-sahN-bluh' },
      { term: 'la photo', means: 'the photo', say: 'lah foh-toh' },
      { term: 'la clé', means: 'the key', say: 'lah klay' },
      { term: 'la robe', means: 'the dress', say: 'lah rohb' },
      { term: 'la chanson', means: 'the song', say: 'lah shahN-sohN' },
      { term: 'écrire', means: 'to write', say: 'ay-kreer' },
      { term: 'acheter', means: 'to buy', say: 'ahsh-tay' },
      { term: 'écouter', means: 'to listen to', say: 'ay-koo-tay' },
      { term: 'se laver', means: 'to wash (oneself)', say: 'suh lah-vay' },
      { term: 'les mains', means: 'the hands', say: 'lay maN' },
    ],
    homework: {
      deed: 'Find ten past-tense sentences in real French and explain each ending',
      how: '1. Open a French news page or any French text you like, such as a short article. 2. Find ten sentences in the passé composé. 3. For each, write the helper and say if the participle agrees. 4. For every agreement, write what it agrees with (the subject, or an object before the verb). 5. Keep your list as a page or a file. If a case puzzles you, bring it to class.',
      link: 'https://www.rfi.fr/fr/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'fren201-7',
    title: 'The imparfait in practice: habits, scenes, spelling',
    minutes: 13,
    goals: [
      'Form the imparfait fast from the nous stem, with être and reflexives',
      'Describe a person, a place and a routine as they used to be',
      'Say what no longer happens, with ne … plus',
    ],
    steps: [
      {
        say: 'Bonjour. In unit one you learned the recipe for the imparfait. Today you run it until your hands know it, and you use it to describe things.',
        board: {
          title: 'FREN 201 · Lesson 7: The imparfait, in practice',
          lines: [
            'The nous stem, fast and sure',
            'Spelling: mangeais, commençais',
            'Reflexives: je me levais',
            'Then and now · describing people and places',
          ],
        },
      },
      {
        say: 'Say the recipe once more, in your head: take nous in the present, drop the -ons, add the endings. Five examples to keep you honest.',
        board: {
          title: 'The recipe, five times',
          lines: [
            'nous parlons → parl- → je parlais',
            'nous finissons → finiss- → je finissais',
            'nous prenons → pren- → je prenais',
            'nous faisons → fais- → je faisais',
            'Only être is odd: ét- → j’étais',
          ],
        },
      },
      { phrase: { text: 'Je finissais mes devoirs avant le dîner.', say: 'zhuh fee-nee-seh may duh-vwahr ah-vahN luh dee-nay', means: 'I used to finish my homework before dinner.' } },
      {
        say: 'The endings are easier to hear than to write. Je, tu, il and ils all end on the same sound: eh. Only nous and vous stand out.',
        board: {
          title: 'The endings',
          lines: [
            'je -ais · tu -ais · il -ait',
            'nous -ions · vous -iez · ils -aient',
            'je, tu, il, ils all say eh',
            'Listen for nous (ee-ohN) and vous (ee-ay)',
          ],
        },
      },
      { speak: { text: 'Nous finissions. Vous mangiez. Ils faisaient.', say: 'noo fee-nee-see-ohN. voo mahN-zhee-ay. eel fuh-zeh', means: 'We used to finish. You used to eat. They used to do.' } },
      {
        say: 'Spelling keeps the sound soft. Manger and commencer need an extra letter before a, so je mangeais and je commençais. Nous and vous do not need it.',
        board: {
          title: 'Keep the sound',
          lines: [
            'manger: je mangeais, ils mangeaient',
            'but: nous mangions, vous mangiez',
            'commencer: je commençais, il commençait',
            'but: nous commencions, vous commenciez',
            'g and c stay soft before a, o, u',
          ],
        },
      },
      {
        check: {
          ask: 'Complete: “Quand j’étais petite, nous ___ au parc.” (aller)',
          replies: ['allons', 'allaient', 'allions'],
          right: 2,
          why: 'The stem is all-, from nous allons, and nous takes -ions: allions. Allons is the present, and allaient would go with ils.',
        },
      },
      { say: 'Reflexives work the same: me, te or se stays in front. Je me levais tôt. Nous nous couchions tard. Negative: je ne me levais pas.' },
      { phrase: { text: 'Je me levais à six heures.', say: 'zhuh muh luh-veh ah see zuhr', means: 'I used to get up at six.' } },
      {
        say: 'Now a job the imparfait does all day: marking a change. Avant means before, maintenant means now, and ne … plus means no longer.',
        board: {
          title: 'Then and now',
          lines: [
            'Avant, j’habitais à Lyon.',
            'Maintenant, j’habite à Paris.',
            'Je ne jouais plus au foot. (no longer)',
            'avant · autrefois · à cette époque-là',
          ],
        },
      },
      { phrase: { text: 'Avant, nous habitions près de la mer.', say: 'ah-vahN, noo zah-bee-tee-ohN preh duh lah mehr', means: 'Before, we lived near the sea.' } },
      {
        say: 'The other big job is description: how a person looked, how a place was, what the weather did. All imparfait: the picture, not the action.',
        board: {
          title: 'Describing the past',
          lines: [
            'Elle avait les cheveux blancs. Elle était petite.',
            'La maison était grande.',
            'Il y avait un jardin. (there was a garden)',
            'C’était calme. · Il faisait beau. · Il pleuvait.',
          ],
        },
      },
      {
        check: {
          ask: 'How do you say “There was a garden”?',
          replies: ['Il y a un jardin.', 'Il y est un jardin.', 'Il y avait un jardin.'],
          right: 2,
          why: 'Il y a, there is, becomes il y avait in the imparfait: there was. The helper avoir moves to the imparfait, and the rest stays.',
        },
      },
      { speak: { text: 'C’était calme. Il y avait un jardin.', say: 'say-teh kahlm. eel ee ah-veh uhN zhahr-daN', means: 'It was calm. There was a garden.' } },
      { say: 'The imparfait also gives the feelings and the state of things in the past: j’étais fatigué, il avait faim, nous étions contents.' },
      { say: 'Watch the clue words. Chaque été, le dimanche, tous les jours, souvent and d’habitude all tell you something repeated. Repeated means imparfait.' },
      {
        check: {
          ask: 'Complete: “Chaque été, nous ___ chez ma grand-mère.”',
          replies: ['sommes allés', 'irons', 'allions'],
          right: 2,
          why: 'Chaque été means every summer: a habit, so the imparfait, allions. Sommes allés would be one trip, and irons is the future.',
        },
      },
      { phrase: { text: 'Ma grand-mère avait un grand chat gris.', say: 'mah grahN-mehr ah-veh uhN grahN shah gree', means: 'My grandmother had a big gray cat.' } },
      {
        lab: {
          title: 'Grandmother’s kitchen',
          at: 0,
          intro: 'Come to the demonstration table. I have set out a card about a grandmother in the country. Read it with me, and then we mend it.',
          steps: [
            { do: 'Read the card', see: 'Ma grand-mère se levait à cinq heures. Elle faisait du pain. Il y avait toujours un chat sur la table. Each verb is a picture of a routine.' },
            {
              do: 'Change the subject to “nous”',
              ask: 'Complete: “Nous ___ du pain tous les samedis.” (faire)',
              replies: ['faisons', 'faisions', 'faissions'],
              right: 1,
              why: 'The stem is fais-, from nous faisons, plus -ions: faisions. The sound is fuh-zee-ohN, with the zee in the middle.',
            },
            {
              do: 'Fix the spelling',
              ask: 'Which is right: “Je ___ dans le jardin.” (manger)',
              replies: ['mangais', 'mangeais', 'mangeai'],
              right: 1,
              why: 'The e keeps the g soft before a: mangeais. Without it, mangais would be said with a hard g, like the English “gas.”',
            },
            { do: 'Read the card aloud', see: 'Every verb ends on eh. You hear it as a quiet, steady sound, the sound of a picture rather than an event.' },
          ],
          after: 'Bien. Habits and descriptions all end on that same sound. Listen for it and you hear the imparfait.',
        },
      },
      { translate: { ask: 'Write in French: When I was little, I got up at six. (a man speaking)', accept: ['Quand j’étais petit, je me levais à six heures.', 'quand j’étais petit je me levais à 6 heures', 'quand j’étais petit, je me levais à 6 heures'], hint: 'Quand j’étais petit, je me lev… à six heures.' } },
      { translate: { ask: 'Write in French: There was a garden and it was big.', accept: ['Il y avait un jardin et il était grand.', 'il y avait un grand jardin', 'il y avait un jardin, il était grand', 'il y avait un jardin et c’était grand'], hint: 'Il y avait … et il était …' } },
      {
        listen: {
          text: 'Avant, nous mangions toujours ensemble.',
          ask: 'What did she say?',
          replies: ['Before, we always ate together.', 'Now we always eat together.', 'Yesterday we ate together.'],
          right: 0,
          why: 'Avant and toujours point to a past habit, and mangions has the nous ending, ee-ohN. Note that mangions has no extra e: that is only for je, tu, il and ils.',
        },
      },
      {
        explain: {
          ask: 'Explain how you form the imparfait and give two things it is used for.',
          look: ['nous', 'ais', 'habitude'],
          model: 'Take the nous form, drop -ons, add -ais, -ais, -ait, -ions, -iez, -aient. It is used for habits (chaque été, tous les jours) and descriptions of how things were (il faisait beau).',
        },
      },
      { pause: 'Des questions ? Ask me about a verb whose stem you are not sure of. Hold V to talk, or type it.' },
      { say: 'Tonight, describe your childhood room in five sentences, out loud, all in the imparfait. Then you will own the tense.' },
      { say: 'Remember that the imparfait does not say how long something lasted, only that it was going on. That is why it suits scenes and habits.' },
      { say: 'A trick for long verbs: say the nous form first, hear the stem, then change the ending. Nous mangeons, mange-, je mangeais.' },
      { speak: { text: 'J’étais fatigué, mais j’avais faim.', say: 'zhay-teh fah-tee-gay, meh zhah-veh faN', means: 'I was tired, but I was hungry.' } },
    ],
    recap: [
      'The imparfait: take the nous form, drop -ons, add -ais, -ais, -ait, -ions, -iez, -aient. Only être is irregular: j’étais.',
      'Keep the sound: je mangeais and je commençais, but nous mangions and nous commencions.',
      'Reflexives keep their pronoun: je me levais, je ne me levais pas.',
      'Use it for habits and descriptions, and for change: avant, autrefois, ne … plus.',
    ],
    words: [
      { term: 'avant', means: 'before; in the past', say: 'ah-vahN' },
      { term: 'autrefois', means: 'in the past; long ago', say: 'oh-truh-fwah' },
      { term: 'à cette époque-là', means: 'at that time', say: 'ah seht ay-pohk lah' },
      { term: 'ne … plus', means: 'no longer', say: 'nuh … plew' },
      { term: 'il y avait', means: 'there was; there were', say: 'eel ee ah-veh' },
      { term: 'toujours', means: 'always', say: 'too-zhoor' },
      { term: 'tous les jours', means: 'every day', say: 'too lay zhoor' },
      { term: 'le jardin', means: 'the garden', say: 'luh zhahr-daN' },
      { term: 'les cheveux', means: 'the hair', say: 'lay shuh-vuh' },
      { term: 'le chat', means: 'the cat', say: 'luh shah' },
    ],
    homework: {
      deed: 'Describe your childhood home and routine in ten sentences',
      how: '1. Write ten true sentences about the place you lived as a child and a normal day there. 2. Use at least four verbs from the nous stem, one with manger or commencer, one reflexive, il y avait twice, and one ne … plus. 3. Underline every imparfait ending and check any stem you doubt in a conjugation table. 4. Read it aloud, listening for the eh at the end of each verb. 5. Keep it as a page or recording.',
      link: 'https://www.larousse.fr/conjugaison/francais',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'fren201-8',
    title: 'Choosing the tense: tests for the hard cases',
    minutes: 13,
    goals: [
      'Use three quick tests to choose between the two past tenses',
      'Handle quand and pendant que correctly',
      'Check a story verb by verb, and mend what is wrong',
    ],
    steps: [
      {
        say: 'Bonjour. In a real story the hard verbs are rarely the easy ones. Today you get three tests for the close calls, and a way to check any story.',
        board: {
          title: 'FREN 201 · Lesson 8: Hard cases',
          lines: [
            'Test 1: translate it back',
            'Test 2: draw a box around it',
            'Test 3: side by side, or in a row?',
            'Then check every verb in your story',
          ],
        },
      },
      { say: 'Test one is a translation trick. Put the sentence into English with “used to” or “was …ing.” If that fits, the French wants the imparfait.' },
      {
        say: 'English “I walked” can be either tense in French, which is why you must ask which one you mean.',
        board: {
          title: 'Test 1: say it another way',
          lines: [
            'I used to walk to school → je marchais',
            'I was walking when it rained → je marchais',
            'I walked to school yesterday → j’ai marché',
            'English “walked”: ask which one you mean',
          ],
        },
      },
      { phrase: { text: 'Je marchais quand il a commencé à pleuvoir.', say: 'zhuh mahr-sheh kahN eel ah koh-mahN-say ah pluh-vwahr', means: 'I was walking when it started to rain.' } },
      { say: 'Test two: can you draw a box around it? A finished event, or a time you can count, goes in a box. A box means passé composé.' },
      {
        say: 'A counted stretch of time is a box, even if it was long. A rain with no edges is not.',
        board: {
          title: 'Test 2: a box around it',
          lines: [
            'J’ai attendu deux heures. (counted: a box)',
            'Il a plu toute la nuit. (finished: a box)',
            'Il pleuvait. (no edges: no box)',
            'une fois, deux fois, trois fois: counted',
          ],
        },
      },
      {
        check: {
          ask: 'Complete: “Hier, j’___ trois heures.” (attendre)',
          replies: ['attendais', 'ai attendé', 'ai attendu'],
          right: 2,
          why: 'Three hours is a counted stretch, a box, so the passé composé. Attendre is an -re verb, and its participle is attendu, not attendé.',
        },
      },
      {
        say: 'Test three: together or in a row? Together means two imparfaits with pendant que. In a row means passé composé each.',
        board: {
          title: 'Test 3: side by side or in a row',
          lines: [
            'Pendant que je cuisinais, il lisait. (together)',
            'Je suis rentré, j’ai cuisiné, nous avons mangé. (in a row)',
            'One action interrupts another:',
            'imparfait, then passé composé',
          ],
        },
      },
      { phrase: { text: 'Pendant que je cuisinais, il lisait.', say: 'pahN-dahN kuh zhuh kwee-zee-neh, eel lee-zeh', means: 'While I was cooking, he was reading.' } },
      { speak: { text: 'Je suis rentré, j’ai mangé, je me suis couché.', say: 'zhuh swee rahN-tray, zhay mahN-zhay, zhuh muh swee koo-shay', means: 'I came home, I ate, I went to bed.' } },
      {
        say: 'Quand can go either way. Look at the second verb. The pair of tenses tells you which story you are in.',
        board: {
          title: 'Quand: look at both verbs',
          lines: [
            'Quand j’étais enfant, je jouais dehors. (habit)',
            'Quand je suis arrivé, il dormait. (moment + scene)',
            'Quand il est entré, nous avons applaudi. (in a row)',
            'Same word, three different stories',
          ],
        },
      },
      {
        check: {
          ask: 'Which sentence says “When I arrived, he was sleeping”?',
          replies: ['Quand je suis arrivé, il dormait.', 'Quand j’arrivais, il a dormi.', 'Quand je suis arrivé, il a dormi.'],
          right: 0,
          why: 'Your arrival is a single event, passé composé. His sleeping was already going on, the background, imparfait. The other two change what the sentence says.',
        },
      },
      { say: 'Now a way to check a whole story. It is mechanical on purpose: after a while, your ear does it for you.' },
      {
        say: 'Go verb by verb. Label each one as scene or event, and the tense follows.',
        board: {
          title: 'Check any story',
          lines: [
            '1. Underline every verb',
            '2. Scene (S) or event (E)? Write the letter',
            '3. S → imparfait · E → passé composé',
            '4. Then the helper and the agreement',
            '5. Read aloud: scene verbs end on eh',
          ],
        },
      },
      { phrase: { text: 'Il faisait beau, alors nous sommes sortis.', say: 'eel fuh-zeh boh, ah-lohr noo sohm sohr-tee', means: 'The weather was nice, so we went out.' } },
      {
        check: {
          ask: 'Complete: “Il ___ beau quand nous sommes sortis.”',
          replies: ['a fait', 'faisait', 'fera'],
          right: 1,
          why: 'The weather was the scene when you went out, so the imparfait: il faisait. Nous sommes sortis is the event that cuts through it.',
        },
      },
      {
        lab: {
          title: 'Maëlle’s three stories',
          at: 2,
          intro: 'Come back to the dinner table. Maëlle tells three short pieces of a story, and each has one verb for you to place.',
          steps: [
            {
              do: 'Listen to the first piece',
              ask: '“Quand j’avais dix ans, nous allions chaque dimanche chez mon oncle.” Why is allions in the imparfait?',
              replies: ['It repeated every Sunday', 'It happened once', 'It is in the future'],
              right: 0,
              why: 'Chaque dimanche means every Sunday: a habit, so the imparfait. Quand j’avais dix ans just sets the time.',
            },
            {
              do: 'Listen to the second piece',
              ask: 'Complete: “Un dimanche, nous ___ une surprise.” (avoir)',
              replies: ['avons eu', 'avions', 'étions'],
              right: 0,
              why: 'Un dimanche is one day, one event, so the passé composé: nous avons eu. Eu is the participle of avoir.',
            },
            {
              do: 'Listen to the third piece',
              ask: 'Complete: “Pendant que mon oncle ___, nous jouions dehors.” (cuisiner)',
              replies: ['a cuisiné', 'cuisine', 'cuisinait'],
              right: 2,
              why: 'Pendant que with a second imparfait, jouions, means two things at once. So his cooking is also in the imparfait: cuisinait.',
            },
            { do: 'Tell the whole story in one breath', see: 'Chaque dimanche, nous allions chez mon oncle. Un dimanche, nous avons eu une surprise. Pendant que mon oncle cuisinait, nous jouions dehors. Habit, event, two things at once.' },
          ],
          record: 'Write one habit, one event and one pair of things happening together, about your own life.',
          after: 'Voilà. Three tests, three decisions. Ask the tests and the answer is rarely a mystery.',
        },
      },
      { translate: { ask: 'Write in French: While she was cooking, I was reading. (a woman speaking)', accept: ['Pendant qu’elle cuisinait, je lisais.', 'pendant qu’elle faisait la cuisine, je lisais'], hint: 'Pendant qu’elle cuisin…, je lis…' } },
      { translate: { ask: 'Write in French: One day, it started to rain.', accept: ['Un jour, il a commencé à pleuvoir.', 'un jour il a commencé à pleuvoir', 'un jour, il s’est mis à pleuvoir'], hint: 'Un jour, il a comm… à pleuvoir.' } },
      {
        listen: {
          text: 'Il pleuvait, mais nous sommes sortis.',
          ask: 'What happened?',
          replies: ['It was raining, but we went out.', 'It rained, so we stayed in.', 'It will rain, but we will go out.'],
          right: 0,
          why: 'Il pleuvait is the scene, the background. Nous sommes sortis is the event: we went out. Mais joins them: but.',
        },
      },
      {
        explain: {
          ask: 'Explain the three tests for choosing between the imparfait and the passé composé.',
          look: ['imparfait', 'passé composé', 'ensemble'],
          model: 'Translate it with “used to” or “was …ing” for the imparfait. Draw a box around a finished or counted event for the passé composé. Things at the same time are both imparfait.',
        },
      },
      { pause: 'Des questions ? Bring me a sentence where the choice still bothers you. Hold V to talk, or type it.' },
      { say: 'Whatever you write this week, run the five-step check once. After ten stories you will not need the steps.' },
      { say: 'One warning about the tests: they are guides, not laws. If two tenses both seem right, ask what you want your listener to picture.' },
      { say: 'A scene verb can still be an event with a time word: hier, il a fait très froid is a finished day. Only the story you mean decides.' },
      { phrase: { text: 'Un jour, il a commencé à pleuvoir.', say: 'uhN zhoor, eel ah koh-mahN-say ah pluh-vwahr', means: 'One day, it started to rain.' } },
      { speak: { text: 'Il pleuvait. Je suis sorti.', say: 'eel pluh-veh. zhuh swee sohr-tee', means: 'It was raining. I went out.' } },
      { speak: { text: 'Quand il est entré, nous avons applaudi.', say: 'kahN eel eh tahN-tray, noo zah-vohN zah-ploh-dee', means: 'When he came in, we applauded.' } },
    ],
    recap: [
      'Test 1: “used to” or “was …ing” fits? Imparfait. Test 2: a box fits around it (finished, or counted)? Passé composé.',
      'Test 3: two things at the same time are both imparfait with pendant que; a chain of events is all passé composé.',
      'Quand takes its tense from the other verb: quand j’étais enfant, quand je suis arrivé.',
      'Check a story verb by verb: scene or event, then the helper and the agreement, then read it aloud.',
    ],
    words: [
      { term: 'pendant que', means: 'while', say: 'pahN-dahN kuh' },
      { term: 'quand', means: 'when', say: 'kahN' },
      { term: 'une fois', means: 'once; one time', say: 'ewn fwah' },
      { term: 'deux fois', means: 'twice', say: 'duh fwah' },
      { term: 'attendre', means: 'to wait', say: 'ah-tahN-druh' },
      { term: 'cuisiner', means: 'to cook', say: 'kwee-zee-nay' },
      { term: 'applaudir', means: 'to applaud', say: 'ah-ploh-deer' },
      { term: 'dehors', means: 'outside', say: 'duh-ohr' },
      { term: 'dormir', means: 'to sleep', say: 'dohr-meer' },
      { term: 'la surprise', means: 'the surprise', say: 'lah sewr-preez' },
    ],
    homework: {
      deed: 'Mark up a story of your own: scene or event, verb by verb',
      how: '1. Write or find a short true story of eight to ten sentences, in French, about something that happened to you. 2. Underline every verb and write S (scene) or E (event) above it. 3. Check that every S is in the imparfait and every E in the passé composé, and fix any that is not. 4. Check each helper and agreement. 5. Read it aloud and keep the marked page.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'fren201-9',
    title: 'Reporting what happened: lost property and a car bump',
    minutes: 13,
    goals: [
      'Describe a lost object and say how it was lost, in the right tenses',
      'Tell a small car accident as facts in order, politely and without guessing',
      'Know what to leave out of an official account',
    ],
    steps: [
      {
        say: 'Bonjour. Today is not a story for fun. It is a moment when you must tell someone official exactly what happened, and be understood the first time.',
        board: {
          title: 'FREN 201 · Lesson 9: Reporting what happened',
          lines: [
            'Case 1: a bag left on a train',
            'Case 2: a small car bump',
            'Scene: imparfait · events: passé composé',
            'Factual, polite, and only what you know',
          ],
        },
      },
      { say: 'Case one. You left your bag on a train. At the station you go to the lost property office, and the clerk asks two questions.' },
      {
        say: 'Two questions, two tenses. You already own both. What it looked like is a description. What happened is a chain of finished events.',
        board: {
          title: 'Two questions, two tenses',
          lines: [
            'Comment était le sac ? → imparfait (the picture)',
            'Qu’est-ce qui s’est passé ? → passé composé',
            'Picture: noir, en cuir, un porte-clés rouge',
            'Events: j’ai oublié, je suis descendu',
          ],
        },
      },
      { phrase: { text: 'Je voudrais déclarer un objet perdu.', say: 'zhuh voo-dray day-klah-ray uhN nohb-zheh pehr-dew', means: 'I would like to report a lost item.' } },
      { phrase: { text: 'Mon sac était noir et il y avait un porte-clés rouge.', say: 'mohN sahk ay-teh nwahr ay eel ee ah-veh uhN pohrt-klay roozh', means: 'My bag was black and it had a red key ring.' } },
      { say: 'Give details a clerk can search for: color, material, size, a mark, what was inside. First what it is, then what it looks like.' },
      { say: 'Keep it plain. Use je, short sentences, and no feelings: the clerk needs facts to search with, not a story of how upset you were.' },
      {
        check: {
          ask: 'Which sentence describes the lost bag?',
          replies: ['Il était en cuir et il avait deux poches.', 'Je l’ai oublié dans le train.', 'Le train est parti à midi.'],
          right: 0,
          why: 'A description, how the bag was, takes the imparfait: il était, il avait. The other two are events, finished and in order.',
        },
      },
      {
        say: 'Then the events, in order, each finished. Lesson five: no object, être; an object, avoir. Je suis descendu, but j’ai oublié mon sac.',
        board: {
          title: 'Events in order',
          lines: [
            'J’ai pris le train de 14 h 10.',
            'Je me suis endormi. Je suis descendu à Lyon.',
            'J’ai oublié mon sac sur le siège.',
            'd’abord · puis · ensuite · enfin',
          ],
        },
      },
      { phrase: { text: 'J’ai oublié mon sac dans le train.', say: 'zhay oo-blee-ay mohN sahk dahN luh traN', means: 'I forgot my bag on the train.' } },
      { speak: { text: 'Je me suis endormi. Je suis descendu à Lyon.', say: 'zhuh muh swee zahN-dohr-mee. zhuh swee day-sahN-dew ah lyohN', means: 'I fell asleep. I got off at Lyon.' } },
      { say: 'Case two: a small car bump. In France, drivers usually fill in one joint form, a constat amiable. Follow your own insurer’s rules.' },
      {
        say: 'Write facts, not blame. What the road was like is the scene. What each car did is the event. Look at the shape.',
        board: {
          title: 'The facts of a bump',
          lines: [
            'Il pleuvait. Le feu était rouge.',
            'J’ai freiné. La voiture derrière m’a heurté(e).',
            'Personne n’a été blessé. (nobody was hurt)',
            'Les dégâts : le pare-chocs arrière',
          ],
        },
      },
      { say: 'Notice m’a heurtée. Me is the object, and it comes before the verb. A woman writes heurtée. That is lesson six at work, in a real document.' },
      { phrase: { text: 'Le feu était rouge, alors j’ai freiné.', say: 'luh fuh ay-teh roozh, ah-lohr zhay fray-nay', means: 'The light was red, so I braked.' } },
      { speak: { text: 'La voiture derrière m’a heurté.', say: 'lah vwah-tewr dehr-yehr mah uhr-tay', means: 'The car behind hit me.' } },
      {
        check: {
          ask: 'A woman writes: “La voiture derrière m’a ___.” (heurter)',
          replies: ['heurté', 'heurtée', 'heurtés'],
          right: 1,
          why: 'Me stands for her and comes before the verb, so the participle agrees with a woman: heurtée. A man would write heurté.',
        },
      },
      { say: 'Now the ethics. Say only what you saw. Do not guess who is at fault. Do not sign what you disagree with: ask, or add a remark.' },
      { say: 'If anyone is hurt, the report can wait. Call 112, the emergency number across the European Union, and say where you are.' },
      { speak: { text: 'Pouvez-vous m’aider ? J’ai perdu mon sac.', say: 'poo-vay-voo may-day? zhay pehr-dew mohN sahk', means: 'Can you help me? I lost my bag.' } },
      {
        lab: {
          title: 'The lost-property form',
          at: 0,
          intro: 'Come to the demonstration table. I have laid out the clerk’s form, with four boxes. Your job is to put each sentence in the right box.',
          steps: [
            {
              do: 'Fill in the description box',
              ask: 'Which line belongs in the description box?',
              replies: ['Je suis descendu à Lyon.', 'Il était noir, en cuir, avec un porte-clés rouge.', 'Je l’ai oublié sur le siège.'],
              right: 1,
              why: 'Description is the picture of the object: imparfait. The other two are events, and belong in the box for what happened.',
            },
            {
              do: 'Fill in the “what happened” box',
              ask: 'Which line belongs in the “what happened” box?',
              replies: ['Le sac était lourd.', 'Il y avait un livre dedans.', 'J’ai oublié mon sac sur le siège, puis je suis descendu.'],
              right: 2,
              why: 'This box wants events in order, passé composé: j’ai oublié, je suis descendu. The first two describe the bag.',
            },
            {
              do: 'Check the agreement',
              ask: 'A woman writes: “Mon sac, je l’ai ___ dans le train.” (oublier)',
              replies: ['oublié', 'oubliée', 'oubliés'],
              right: 0,
              why: 'L’ stands for le sac, masculine. The participle agrees with the bag, not with the woman who forgot it: oublié.',
            },
            { do: 'Read the finished form aloud', see: 'Mon sac était noir. Il y avait un livre dedans. J’ai pris le train, je me suis endormie, je suis descendue, j’ai oublié mon sac. Clear, in order, ready for a clerk.' },
          ],
          record: 'In your own words: which tense goes in the description box, and which in the box for what happened?',
          after: 'Voilà. A clerk can act on that. Picture first, events after, nothing guessed.',
        },
      },
      { translate: { ask: 'Write in French: My bag was black and I forgot it on the train.', accept: ['Mon sac était noir et je l’ai oublié dans le train.', 'mon sac était noir, et je l’ai oublié dans le train', 'mon sac était noir et j’ai oublié mon sac dans le train'], hint: 'Mon sac … noir et je l’ai oubli… dans le train.' } },
      { translate: { ask: 'Write in French: The light was red, so I braked.', accept: ['Le feu était rouge, alors j’ai freiné.', 'le feu était rouge donc j’ai freiné', 'le feu était rouge alors j’ai freiné'], hint: 'Le feu … rouge, alors j’ai fr…' } },
      {
        listen: {
          text: 'Personne n’a été blessé.',
          ask: 'What did she say?',
          replies: ['Everyone was hurt.', 'Nobody was there.', 'Nobody was hurt.'],
          right: 2,
          why: 'Personne ne means nobody, and a été blessé means was hurt. In French, ne goes with personne: personne n’a été blessé.',
        },
      },
      {
        explain: {
          ask: 'Explain how to tell what happened in a report: which tense for the scene, which for events, and what to leave out.',
          look: ['imparfait', 'passé composé', 'faits'],
          model: 'Use the imparfait for the scene and descriptions, the passé composé for events in order. Stick to facts: say only what you saw, do not guess who is at fault, and do not sign what you disagree with.',
        },
      },
      { pause: 'Des questions ? Ask about the form, the tenses, or any word you want for your own situation. Hold V to talk, or type it.' },
      { say: 'You may never need these papers. But the way you built them, picture then events, is how you will explain anything that went wrong.' },
    ],
    recap: [
      'To report a lost object: describe it in the imparfait (il était noir), then tell what happened in the passé composé (j’ai oublié mon sac).',
      'A car bump is told the same way: the scene (le feu était rouge), then the events (j’ai freiné, elle m’a heurté).',
      'The pronoun before the verb makes the participle agree: a woman writes la voiture m’a heurtée.',
      'Report facts only, never guess who is to blame, do not sign what you disagree with, and call 112 if anyone is hurt.',
    ],
    words: [
      { term: 'les objets trouvés', means: 'lost property', say: 'lay zohb-zheh troo-vay' },
      { term: 'le constat amiable', means: 'joint accident report form', say: 'luh kohN-stah ah-myah-bluh' },
      { term: 'perdre', means: 'to lose', say: 'pehr-druh' },
      { term: 'oublier', means: 'to forget; to leave behind', say: 'oo-blee-ay' },
      { term: 'le porte-clés', means: 'the key ring', say: 'luh pohrt-klay' },
      { term: 'le siège', means: 'the seat', say: 'luh syehzh' },
      { term: 'freiner', means: 'to brake', say: 'fray-nay' },
      { term: 'heurter', means: 'to hit; to bump into', say: 'uhr-tay' },
      { term: 'le feu', means: 'the traffic light', say: 'luh fuh' },
      { term: 'blessé', means: 'hurt; injured', say: 'bleh-say' },
      { term: 'les dégâts', means: 'the damage', say: 'lay day-gah' },
    ],
    homework: {
      deed: 'Write a French lost-property statement and a short bump account',
      how: '1. Choose an object you really lost once, or invent one. 2. Write four sentences describing it in the imparfait (color, material, size, what was inside). 3. Write five sentences in the passé composé telling how you lost it, in order, using d’abord, puis, enfin. 4. Then invent a small parking-lot bump and write six factual sentences about it: two for the scene, four for the events. 5. Check helpers and agreements with the lesson-six questions. Keep the page. Do not send it anywhere: it is practice.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'fren201-10',
    title: 'Telling your story in an interview: study, jobs, projects',
    minutes: 13,
    goals: [
      'Answer “Parlez-moi de votre parcours” in the past, in order',
      'Describe a past job or project: duties in the imparfait, results in the passé composé',
      'Use vous and polite phrases, and say only what is true',
    ],
    steps: [
      {
        say: 'Bonjour. An employer, a school or a host family may ask you to tell your own story in French. Today you build a clear answer.',
        board: {
          title: 'FREN 201 · Lesson 10: Your story in an interview',
          lines: [
            'The case: an interview in French',
            'Parlez-moi de votre parcours',
            'Duties: imparfait · results: passé composé',
            'Polite, clear, and true',
          ],
        },
      },
      { say: 'The classic question is Parlez-moi de votre parcours: tell me about your path. A good answer is short, in order, in the past.' },
      {
        say: 'A short answer has five parts. You can say each in one or two sentences, which gives you about a minute.',
        board: {
          title: 'The shape of an answer',
          lines: [
            '1. Studies: j’ai fait des études de…',
            '2. What you did: j’ai travaillé, j’ai organisé…',
            '3. Context: j’étais responsable de…',
            '4. What you learned: j’ai appris à…',
            '5. Why this job or place: c’est pour ça que…',
          ],
        },
      },
      { phrase: { text: 'J’ai fait des études de commerce.', say: 'zhay feh day zay-tewd duh koh-mehrs', means: 'I studied business.' } },
      { say: 'Many CV verbs are easy ones: travailler, organiser, aider, gérer, former. Their participles: travaillé, organisé, aidé, géré, formé.' },
      { say: 'Keep verbs concrete. J’ai géré la caisse is better than j’ai fait des choses: an interviewer remembers what they can picture.' },
      { phrase: { text: 'J’ai travaillé dans un café pendant deux ans.', say: 'zhay trah-vah-yay dahN zuhN kah-fay pahN-dahN duh zahN', means: 'I worked in a café for two years.' } },
      { say: 'Here is where the two tenses earn their keep. Your regular duties and situation are the picture. What you achieved is an event.' },
      {
        say: 'Look at the pairs. One tells the interviewer what your job was. The other tells what you did with it.',
        board: {
          title: 'Duties and results',
          lines: [
            'Je travaillais le week-end. (my usual schedule)',
            'J’étais responsable de la caisse. (my role)',
            'J’ai formé deux nouveaux collègues. (I did)',
            'J’ai organisé une vente de livres. (a result)',
          ],
        },
      },
      {
        check: {
          ask: 'Which sentence gives a result you achieved?',
          replies: ['Je travaillais à la caisse.', 'J’ai formé deux nouveaux collègues.', 'J’étais responsable de la caisse.'],
          right: 1,
          why: 'Formed two new colleagues is something you did and finished: passé composé. The other two describe your daily work and your role.',
        },
      },
      { say: 'Say être verbs with your own gender: je suis arrivé (a man), je suis arrivée (a woman). Pick yours and keep it.' },
      { phrase: { text: 'Je suis arrivé en mars et j’ai commencé le lendemain.', say: 'zhuh swee zah-ree-vay ahN mahrs ay zhay koh-mahN-say luh lahN-duh-maN', means: 'I arrived in March and started the next day.' } },
      {
        say: 'Dates matter in an interview. And here is a trap: for something you still do, French uses the present with depuis, not the past.',
        board: {
          title: 'Dates and lengths',
          lines: [
            'en 2022 · de 2021 à 2023',
            'pendant deux ans (finished: for two years)',
            'il y a trois ans (three years ago)',
            'Still going: depuis + present',
            'Je travaille ici depuis deux ans.',
          ],
        },
      },
      {
        check: {
          ask: 'You still work at the café. Which sentence is right?',
          replies: ['J’ai travaillé au café depuis deux ans.', 'Je travaille au café depuis deux ans.', 'Je suis travaillé au café depuis deux ans.'],
          right: 1,
          why: 'For something still true now, French uses the present with depuis. It says you began two years ago and still do. The past tense would say it is over.',
        },
      },
      { phrase: { text: 'Je travaille ici depuis deux ans.', say: 'zhuh trah-vahy ee-see duh-pwee duh zahN', means: 'I have worked here for two years.' } },
      { say: 'Use vous with the interviewer, say Madame or Monsieur, and thank them. Be honest: never invent a job, a skill or a level of French.' },
      {
        say: 'A few polite sentences carry you a long way in any interview.',
        board: {
          title: 'Polite and true',
          lines: [
            'Je vous remercie de votre temps.',
            'Pouvez-vous répéter, s’il vous plaît ?',
            'Je ne sais pas encore, mais j’apprends vite.',
            'Say only what is true: no invented jobs or levels',
          ],
        },
      },
      { speak: { text: 'Je vous remercie de votre temps.', say: 'zhuh voo ruh-mehr-see duh voh-truh tahN', means: 'Thank you for your time.' } },
      { speak: { text: 'J’ai organisé une vente de livres.', say: 'zhay ohr-gah-nee-zay ewn vahNt duh leevr', means: 'I organized a book sale.' } },
      { speak: { text: 'Pouvez-vous répéter, s’il vous plaît ?', say: 'poo-vay-voo ray-pay-tay, seel voo pleh', means: 'Could you repeat that, please?' } },
      {
        lab: {
          title: 'Interview at the bookstall',
          at: 1,
          intro: 'Come to the bookstall. Monsieur Lucien needs a weekend helper, and he is going to interview you, in French, with vous.',
          steps: [
            { do: 'Hear his first question', see: 'Monsieur Lucien looks up from his box of books. “Parlez-moi de votre parcours.” You have about a minute.' },
            {
              do: 'Begin your answer',
              ask: 'You studied biology and worked in a café. Which opening is best?',
              replies: ['Je suis étudié la biologie.', 'J’ai étudiant la biologie.', 'J’ai étudié la biologie et j’ai travaillé dans un café.'],
              right: 2,
              why: 'Étudier takes avoir and its participle is étudié. The first uses être, and the second puts a noun where the participle goes.',
            },
            {
              do: 'Answer his follow-up',
              ask: 'He asks what you did at the café. Which answer gives a role and a result?',
              replies: ['J’ai été serveur, et je formais deux nouveaux collègues.', 'Je suis serveur et j’ai formé deux nouveaux collègues.', 'J’étais serveur, et j’ai formé deux nouveaux collègues.'],
              right: 2,
              why: 'Role in the imparfait (j’étais serveur), result in the passé composé (j’ai formé). The first swaps the tenses, and the second uses the present for a past job.',
            },
            { do: 'Thank him and close', see: 'Je vous remercie de votre temps, Monsieur. He nods: “Je vous rappelle cette semaine.” You answered clearly and honestly, and that is what he wanted.' },
          ],
          after: 'Très bien. Studies, role, result, thanks. You can reuse that shape for any job or project.',
        },
      },
      { translate: { ask: 'Write in French: I worked in a library for two years.', accept: ['J’ai travaillé dans une bibliothèque pendant deux ans.', 'j’ai travaillé à la bibliothèque pendant deux ans', 'j’ai travaillé dans une bibliothèque pendant deux ans'], hint: 'J’ai travaill… dans une bibliothèque pendant …' } },
      { translate: { ask: 'Write in French: I organized an event and I learned a lot.', accept: ['J’ai organisé un événement et j’ai beaucoup appris.', 'j’ai organisé un événement et j’ai appris beaucoup de choses', 'j’ai organisé un évènement et j’ai beaucoup appris'], hint: 'J’ai organis… un événement et j’ai beaucoup appr…' } },
      {
        listen: {
          text: 'Parlez-moi de votre parcours.',
          ask: 'What is she asking?',
          replies: ['Where do you work now?', 'Tell me about your path.', 'How old are you?'],
          right: 1,
          why: 'Parlez-moi de is tell me about, and votre parcours is your path: your studies and work. It is the usual opening question of an interview.',
        },
      },
      {
        note: {
          prompt: 'In your own words: write the five parts of a short answer to “Parlez-moi de votre parcours.”',
          example: 'Studies, what I did, my role or context, what I learned, why this job. Duties in the imparfait, results in the passé composé.',
        },
      },
      { pause: 'Des questions ? Ask me how to say your own studies, jobs or projects in French. Hold V to talk, or type it.' },
      { say: 'Tonight, say your own path out loud, once, in French. Do not memorize it word for word. Know the five parts, and the words will come.' },
    ],
    recap: [
      'Answer “Parlez-moi de votre parcours” in five parts: studies, what you did, your role, what you learned, why this job.',
      'Duties and role go in the imparfait (j’étais responsable de), results in the passé composé (j’ai formé deux collègues).',
      'For something still going, use the present with depuis: je travaille ici depuis deux ans. Finished lengths take pendant.',
      'Use vous, thank the interviewer, and say only what is true: no invented jobs or levels.',
    ],
    words: [
      { term: 'le parcours', means: 'path; background', say: 'luh pahr-koor' },
      { term: 'les études', means: 'studies', say: 'lay zay-tewd' },
      { term: 'le stage', means: 'internship', say: 'luh stahzh' },
      { term: 'responsable de', means: 'in charge of', say: 'rehs-pohN-sah-bluh duh' },
      { term: 'former', means: 'to train', say: 'fohr-may' },
      { term: 'organiser', means: 'to organize', say: 'ohr-gah-nee-zay' },
      { term: 'apprendre', means: 'to learn', say: 'ah-prahN-druh' },
      { term: 'depuis', means: 'for; since (still going)', say: 'duh-pwee' },
      { term: 'il y a trois ans', means: 'three years ago', say: 'eel ee ah trwah zahN' },
      { term: 'je vous remercie', means: 'thank you (formal)', say: 'zhuh voo ruh-mehr-see' },
    ],
    homework: {
      deed: 'Write and record a one-minute French answer about your own path',
      how: '1. Write eight true sentences answering “Parlez-moi de votre parcours”: studies, one job or project, your role, what you did, what you learned, why you want the next step. 2. Put duties in the imparfait and results in the passé composé. 3. Use depuis once for something still true. 4. Check each helper and agreement. 5. Record yourself on your phone, about a minute, without reading word for word. Keep the text and the recording.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'fren201-11',
    title: 'The follow-up email: a short report after a meeting',
    minutes: 13,
    goals: [
      'Write a short, polite French email that reports what happened',
      'Open and close an email the way French offices do',
      'Use the imparfait for what the other person wanted or was doing',
    ],
    steps: [
      {
        say: 'Bonjour. Your manager writes: “Pouvez-vous m’envoyer un petit compte rendu de la visite ?” That is a short written account.',
        board: {
          title: 'FREN 201 · Lesson 11: The follow-up email',
          lines: [
            'The case: a short report after a visit',
            'A French email: greeting, facts, next step, closing',
            'What was done: passé composé',
            'What they wanted or were doing: imparfait',
          ],
        },
      },
      { say: 'The tools are ordinary: email, a shared document, a team chat. The shape is always a greeting, the facts, the next step, a closing.' },
      { say: 'A French work email is often a little more formal than an English one. A greeting and a closing are never skipped.' },
      { phrase: { text: 'Voici le compte rendu de la visite.', say: 'vwah-see luh kohNt rahN-dew duh lah vee-zeet', means: 'Here is the report on the visit.' } },
      {
        say: 'Learn this skeleton. Almost every French work email is built on it.',
        board: {
          title: 'A French email',
          lines: [
            'Bonjour Madame Roche,',
            'Suite à notre réunion de lundi, voici un résumé.',
            'Prochaine étape : une réunion le 12 mars.',
            'Cordialement,',
            'Your name',
          ],
        },
      },
      { phrase: { text: 'Suite à notre réunion de lundi, voici un résumé.', say: 'sweet ah noh-truh ray-ew-nyohN duh luhN-dee, vwah-see uhN ray-zew-may', means: 'Following our meeting on Monday, here is a summary.' } },
      { say: 'Facts come first, in the passé composé, in the order they happened. One fact a sentence. Your manager should be able to read it in thirty seconds.' },
      {
        say: 'Look at how plain these are. No long chains, no adjectives, just who did what.',
        board: {
          title: 'Facts in order',
          lines: [
            'Nous avons discuté du calendrier.',
            'Le client a accepté le devis.',
            'Nous avons fixé la date de livraison.',
            'Marc est arrivé à dix heures.',
          ],
        },
      },
      {
        check: {
          ask: 'The client, a woman, accepted the quote. Which sentence is right?',
          replies: ['La cliente est accepté le devis.', 'La cliente a acceptée le devis.', 'La cliente a accepté le devis.'],
          right: 2,
          why: 'Accepter takes avoir, and the object, le devis, comes after the verb, so the participle does not agree: a accepté. Agreement with the subject is for être.',
        },
      },
      { say: 'Now the why. What someone wanted, or what the situation was, goes in the imparfait. It helps your manager understand the events.' },
      {
        say: 'Compare these. The first line is the situation. The last line is what happened because of it.',
        board: {
          title: 'The why: the imparfait',
          lines: [
            'Le client voulait une livraison plus rapide.',
            'Il y avait un retard sur la commande.',
            'Il était d’accord avec le prix.',
            'Alors nous avons changé la date.',
          ],
        },
      },
      { phrase: { text: 'Le client voulait une livraison plus rapide.', say: 'luh klee-ahN voo-leh ewn lee-vreh-zohN plew rah-peed', means: 'The client wanted faster delivery.' } },
      {
        check: {
          ask: 'In “Il y avait un retard, alors nous avons changé la date”, which part is the background?',
          replies: ['Il y avait un retard', 'Nous avons changé la date', 'Neither: both are events'],
          right: 0,
          why: 'There was a delay is the situation, imparfait. We changed the date is what you did about it, passé composé. Alors links the two.',
        },
      },
      { say: 'Write dates and times the French way: the day before the month, and the 24-hour clock. Le 12 mars. 14 h 30. It looks small, but it looks professional.' },
      {
        say: 'A few habits make a short email look careful.',
        board: {
          title: 'Small habits that look professional',
          lines: [
            'Date: le 12 mars (day before month)',
            'Time: 14 h 30 (24-hour clock)',
            'One fact per sentence, five to seven sentences',
            'Bonjour Madame / Monsieur: safe; use vous',
            'Re-read once, aloud, before you send',
          ],
        },
      },
      { say: 'Use vous with a manager or a client until they use tu with you. Follow their lead. And end with Cordialement: it is the safe, polite default.' },
      { speak: { text: 'Cordialement. Je reste à votre disposition.', say: 'kohr-dyahl-mahN. zhuh rehst ah voh-truh dees-poh-zee-syohN', means: 'Kind regards. I am at your disposal.' } },
      { speak: { text: 'Le client a accepté le devis.', say: 'luh klee-ahN ah ahk-sehp-tay luh duh-vee', means: 'The client accepted the quote.' } },
      { speak: { text: 'Nous avons fixé la date de livraison.', say: 'noo zah-vohN fee-ksay lah daht duh lee-vreh-zohN', means: 'We set the delivery date.' } },
      { phrase: { text: 'J’ai essayé de vous joindre ce matin.', say: 'zhay eh-sheh-yay duh voo zhwaN-druh suh mah-taN', means: 'I tried to reach you this morning.' } },
      {
        lab: {
          title: 'Mending a draft email',
          at: 0,
          intro: 'Come to the demonstration table. I have set out a draft email from a new assistant. It is good, but let us check three small things in it.',
          steps: [
            { do: 'Read the draft', see: 'Bonjour Madame Roche, Hier, nous avons visité le site. Le client était content. Il voulait commencer en mai. Nous avons fixé une réunion le 12 mars à 14 h 30. Cordialement, Sam.' },
            {
              do: 'Check the first verb',
              ask: 'Why does the draft say “nous avons visité”, with avoir?',
              replies: ['Visiter takes avoir and has an object, le site.', 'Visiter is on the list of sixteen.', 'It is a reflexive verb.'],
              right: 0,
              why: 'Visiter is an ordinary verb with an object, so avoir. The list of sixteen holds verbs of going and changing, with no object.',
            },
            {
              do: 'Check the closing',
              ask: 'Which closing fits this work email?',
              replies: ['Salut !', 'Bisous,', 'Cordialement,'],
              right: 2,
              why: 'Cordialement is the safe, polite default for a work email. Salut and bisous are for friends.',
            },
            {
              do: 'Check the agreement',
              ask: 'A woman writes: “Je suis ___ au bureau à neuf heures.” (arriver)',
              replies: ['arrivé', 'arrivée', 'arrivés'],
              right: 1,
              why: 'Arriver takes être, and the participle agrees with the subject, a woman: arrivée. Arrivé would be a man writing.',
            },
          ],
          record: 'Write three sentences of your own for a report, the way Sam’s draft does.',
          after: 'Bien. Short, in order, with the why in the imparfait. That is a report a manager can use.',
        },
      },
      { translate: { ask: 'Write in French: The client accepted the quote, and we set a date.', accept: ['Le client a accepté le devis et nous avons fixé une date.', 'le client a accepté le devis, et nous avons fixé une date', 'le client a accepté le devis et nous avons fixé la date'], hint: 'Le client a accept… le devis et nous avons fix… une date.' } },
      { translate: { ask: 'Write in French: Thank you for yesterday’s meeting.', accept: ['Merci pour la réunion d’hier.', 'je vous remercie pour la réunion d’hier', 'merci pour la réunion d’hier'], hint: 'Merci pour la réunion d’… ' } },
      {
        listen: {
          text: 'J’ai essayé de vous joindre ce matin.',
          ask: 'What did she say?',
          replies: ['I will call you this morning.', 'I reached you this morning.', 'I tried to reach you this morning.'],
          right: 2,
          why: 'J’ai essayé is I tried, and joindre is to reach by phone. The passé composé tells you she already made the attempt.',
        },
      },
      {
        note: {
          prompt: 'In your own words: write the parts of a French work email in order.',
          example: 'Greeting (Bonjour Madame), the facts in the passé composé, the why in the imparfait, the next step, Cordialement, and my name.',
        },
      },
      { pause: 'Des questions ? Bring me a message you would really have to write, and we will build it. Hold V to talk, or type it.' },
      { say: 'Write your first one this week. A short, honest message in French, sent or not, teaches more than a page of rules.' },
    ],
    recap: [
      'A French work email has a greeting, the facts, the next step and a closing such as Cordialement; use vous until they offer tu.',
      'Report the facts in the passé composé, one per sentence, in order. Give the why in the imparfait: le client voulait, il y avait un retard.',
      'Write the day before the month and the 24-hour clock: le 12 mars, 14 h 30.',
      'Keep it short, five to seven sentences, and read it aloud once before you send it.',
    ],
    words: [
      { term: 'le compte rendu', means: 'report; written account', say: 'luh kohNt rahN-dew' },
      { term: 'la réunion', means: 'the meeting', say: 'lah ray-ew-nyohN' },
      { term: 'le devis', means: 'the quote; estimate', say: 'luh duh-vee' },
      { term: 'le client', means: 'the client', say: 'luh klee-ahN' },
      { term: 'la livraison', means: 'the delivery', say: 'lah lee-vreh-zohN' },
      { term: 'le retard', means: 'the delay', say: 'luh ruh-tahr' },
      { term: 'fixer une date', means: 'to set a date', say: 'fee-ksay ewn daht' },
      { term: 'suite à', means: 'following; after', say: 'sweet ah' },
      { term: 'cordialement', means: 'kind regards', say: 'kohr-dyahl-mahN' },
      { term: 'joindre', means: 'to reach (by phone)', say: 'zhwaN-druh' },
    ],
    homework: {
      deed: 'Write a French follow-up email about something real from this week',
      how: '1. Choose something real: a class, a shift, a call, a project meeting. 2. Write a short email of six to eight sentences in French, with a greeting, the facts in the passé composé, one or two lines of background in the imparfait, a next step, and Cordialement. 3. Use French dates and times (le 12 mars, 14 h 30). 4. Check helpers and agreements. 5. Save it as a file or send it to yourself or a French-speaking friend. Keep the file. Leave out other people’s names and anything private or confidential from a real workplace.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'fren201-12',
    title: 'Asking about the past: a polite interview with vous',
    minutes: 13,
    goals: [
      'Ask open questions about the past, with vous',
      'Follow up, ask for repetition and keep the person talking',
      'Ask permission before recording, and treat their story with care',
    ],
    steps: [
      {
        say: 'Bonjour. A museum or a school project may ask you to collect a memory from an older French speaker. This time you are the one asking.',
        board: {
          title: 'FREN 201 · Lesson 12: Asking about the past',
          lines: [
            'The case: a short interview with an older neighbor',
            'Open questions about the past, with vous',
            'Follow-ups, and asking to repeat',
            'Permission first, thanks after',
          ],
        },
      },
      { say: 'Begin with permission and a purpose. Say who you are, what the project is, and ask before you press record. If they say no, you take notes instead.' },
      { say: 'If the person seems shy, begin with something light, such as the village or their garden. Trust comes before stories.' },
      {
        say: 'Their story belongs to them. These few sentences make it safe and polite for both of you.',
        board: {
          title: 'Before you start',
          lines: [
            'Bonjour Madame, je m’appelle…',
            'C’est pour un projet de classe.',
            'Est-ce que je peux vous enregistrer ?',
            'Si vous préférez, je prends des notes.',
            'No means no: stop, or write instead',
          ],
        },
      },
      { phrase: { text: 'Est-ce que je peux vous enregistrer ?', say: 'ehs-kuh zhuh puh voo zahN-ruh-zhees-tray', means: 'May I record you?' } },
      { say: 'Open questions get stories. Start with où, quand, comment or pourquoi. A yes-or-no question gets one word, and then silence.' },
      {
        say: 'Here are five that work for almost anyone. See how they sort into the two tenses.',
        board: {
          title: 'Open questions about the past',
          lines: [
            'Où habitiez-vous quand vous étiez enfant ?',
            'Comment était votre école ?',
            'Qu’est-ce que vous faisiez le dimanche ?',
            'Quand avez-vous quitté votre village ?',
            'Pourquoi avez-vous déménagé ?',
          ],
        },
      },
      { say: 'The first three ask about scenes and habits: imparfait. The last two ask about one-time events: passé composé.' },
      { phrase: { text: 'Où habitiez-vous quand vous étiez enfant ?', say: 'oo ah-bee-tyay-voo kahN voo zay-tyay ahN-fahN', means: 'Where did you live when you were a child?' } },
      { speak: { text: 'Comment était votre école ?', say: 'koh-mahN ay-teh voh-truh ay-kohl', means: 'What was your school like?' } },
      { phrase: { text: 'Qu’est-ce que vous faisiez le dimanche ?', say: 'kehs-kuh voo fuh-zyay luh dee-mahNsh', means: 'What did you do on Sundays?' } },
      {
        check: {
          ask: 'Which question asks about a habit?',
          replies: ['Qu’est-ce que vous faisiez le dimanche ?', 'Quand avez-vous quitté votre village ?', 'Pourquoi avez-vous déménagé ?'],
          right: 0,
          why: 'Le dimanche repeats every week, and faisiez is the imparfait with vous. The other two ask about single events, so they use the passé composé.',
        },
      },
      {
        check: {
          ask: 'You want the date they left their village for good. Which question?',
          replies: ['Quand quittiez-vous votre village ?', 'Quand avez-vous quitté votre village ?', 'Quand êtes-vous quitté votre village ?'],
          right: 1,
          why: 'Leaving once is a single event: avez-vous quitté. The imparfait would suggest leaving again and again, and quitter takes avoir.',
        },
      },
      { say: 'Follow-ups keep the talk going. Keep them short and warm. Do not interrupt, and let silences breathe. People often say the best part after a pause.' },
      {
        say: 'And you will not catch everything. Say so, kindly. It is a compliment to the speaker that you want to get it right.',
        board: {
          title: 'Keep them talking',
          lines: [
            'Et ensuite ?',
            'Qu’est-ce qui s’est passé ?',
            'Comment était-ce ?',
            'Pouvez-vous répéter, s’il vous plaît ?',
            'Pouvez-vous parler plus lentement ?',
          ],
        },
      },
      { phrase: { text: 'Pouvez-vous parler plus lentement, s’il vous plaît ?', say: 'poo-vay-voo pahr-lay plew lahN-tuh-mahN, seel voo pleh', means: 'Could you speak more slowly, please?' } },
      { speak: { text: 'Et ensuite, qu’est-ce qui s’est passé ?', say: 'ay ahN-sweet, kehs-kee seh pah-say', means: 'And then, what happened?' } },
      { say: 'Take notes in key words, not sentences: names, places, dates, three details. Afterward, write what you remember the same day.' },
      { say: 'Check the spelling of names with them. Never put words in their mouth. Use the recording only as you agreed, and offer to show them the result.' },
      { speak: { text: 'Merci beaucoup pour votre histoire.', say: 'mehr-see boh-koo poor voh-truh ees-twahr', means: 'Thank you very much for your story.' } },
      {
        lab: {
          title: 'Maëlle remembers',
          at: 2,
          intro: 'Come back to the dinner table. Maëlle will be an older neighbor with a story to tell. Ask her the way we just practiced.',
          steps: [
            {
              do: 'Ask permission',
              ask: 'You want to record. Which is the polite question?',
              replies: ['Je vous enregistre maintenant.', 'Enregistre-moi !', 'Est-ce que je peux vous enregistrer ?'],
              right: 2,
              why: 'The polite form asks first, with vous: est-ce que je peux. The other two tell her, and the second uses the wrong form of address.',
            },
            {
              do: 'Ask about her childhood',
              ask: 'She grew up in a village. Which question starts a story best?',
              replies: ['Vous habitiez dans un village ?', 'Comment était votre village quand vous étiez enfant ?', 'Avez-vous habité dans un village ?'],
              right: 1,
              why: 'An open question about the scene, with the imparfait: comment était. The other two can be answered with a single oui.',
            },
            { do: 'Listen to her reply', see: 'Maëlle smiles: “Nous avions un grand jardin. Un jour, mon père a vendu la maison, et nous avons quitté le village.”' },
            {
              do: 'Follow up on the event',
              ask: 'Which follow-up asks about the event she mentioned?',
              replies: ['Pourquoi a-t-il vendu la maison ?', 'Vous aimiez le jardin ?', 'Il avait un jardin ?'],
              right: 0,
              why: 'A vendu is the event, so the question uses the passé composé: pourquoi a-t-il vendu. The other two ask about the garden, the scene.',
            },
          ],
          record: 'Write three open questions you would ask an older person about their childhood.',
          after: 'Bravo. Permission, an open question, a follow-up, thanks. That is a real interview.',
        },
      },
      { translate: { ask: 'Write in French: Where did you live when you were a child? (vous)', accept: ['Où habitiez-vous quand vous étiez enfant ?', 'où habitiez-vous quand vous étiez petit', 'où habitiez-vous quand vous étiez petite'], hint: 'Où habit…-vous quand vous étiez …' } },
      { translate: { ask: 'Write in French: May I record you? (vous)', accept: ['Est-ce que je peux vous enregistrer ?', 'puis-je vous enregistrer', 'est-ce que je peux vous enregistrer'], hint: 'Est-ce que je peux vous …' } },
      {
        listen: {
          text: 'Pouvez-vous répéter, s’il vous plaît ?',
          ask: 'What is she asking?',
          replies: ['Could you wait, please?', 'Could you repeat that, please?', 'Could you come, please?'],
          right: 1,
          why: 'Répéter is to repeat, and pouvez-vous is can you, with the polite vous. It is the most useful question when you did not catch something.',
        },
      },
      {
        explain: {
          ask: 'Explain why open questions work better than yes-or-no questions, and what you do before you record.',
          look: ['open', 'permission', 'story'],
          model: 'Open questions (où, comment, pourquoi) invite a story, while yes-or-no questions get one word. Before recording you say who you are and what it is for, and you ask permission. If they say no, you take notes.',
        },
      },
      { pause: 'Des questions ? Ask about the questions, the tenses or how to be polite. Hold V to talk, or type it.' },
      { say: 'The best interviewers listen more than they talk. If you do this well once, you have done a real piece of work, in French, for a real person.' },
    ],
    recap: [
      'Ask permission and say what the project is before you record, and accept a no: take notes instead.',
      'Open questions (où, comment, pourquoi) bring stories. Habits take the imparfait (habitiez-vous), events the passé composé (avez-vous quitté).',
      'Keep the person talking with et ensuite ? and qu’est-ce qui s’est passé ?, and ask for repetition politely.',
      'Take notes in key words, check names, use the recording only as agreed, and thank them.',
    ],
    words: [
      { term: 'enregistrer', means: 'to record', say: 'ahN-ruh-zhees-tray' },
      { term: 'le projet', means: 'the project', say: 'luh proh-zheh' },
      { term: 'quitter', means: 'to leave', say: 'kee-tay' },
      { term: 'déménager', means: 'to move (house)', say: 'day-may-nah-zhay' },
      { term: 'le village', means: 'the village', say: 'luh vee-lahzh' },
      { term: 'l’école', means: 'the school', say: 'lay-kohl' },
      { term: 'et ensuite ?', means: 'and then?', say: 'ay ahN-sweet' },
      { term: 'répéter', means: 'to repeat', say: 'ray-pay-tay' },
      { term: 'plus lentement', means: 'more slowly', say: 'plew lahN-tuh-mahN' },
      { term: 'l’histoire', means: 'the story; history', say: 'lees-twahr' },
    ],
    homework: {
      deed: 'Write ten interview questions and ask three, with permission',
      how: '1. Write ten open questions in French about someone’s past, using vous: five about habits and scenes (imparfait), five about events (passé composé). 2. If you know a French speaker, such as a teacher, a friend or a language-exchange partner, ask to speak with them and ask three questions. Ask permission before recording, and take notes instead if they prefer. 3. If you do not know anyone, answer three of your own questions out loud and record yourself. 4. Write a five-sentence summary in French. Keep the question sheet and the notes.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'fren201-13',
    title: 'Plan your story: pick a memory and build its frame',
    minutes: 13,
    goals: [
      'Choose a true memory you can tell with the French you already have',
      'Sort it into scene, events and an ending',
      'Write a one-page plan that meets the project’s checklist',
    ],
    steps: [
      {
        say: 'Bonjour. For four lessons you build one thing and keep it: a true story, told in French, written and recorded. It proves what you can do.',
        board: {
          title: 'FREN 201 · Lesson 13: Plan your story',
          lines: [
            'The project: a true story in French',
            'A real memory, about two minutes',
            'A text, a recording, an error log',
            'Today: choose it and plan it',
          ],
        },
      },
      {
        say: 'Here is what you will have at the end, so you can see where we are going. Each lesson’s homework is one step of it.',
        board: {
          title: 'What you will have',
          lines: [
            '1. A written story, 150 to 200 words',
            '2. A recording, 90 to 120 seconds',
            '3. A log of your own mistakes and fixes',
            '4. One honest line for a résumé or profile',
          ],
        },
      },
      { say: 'Choose small: one afternoon, one trip, one surprise. A short, specific memory is easier to tell well. It must be true, and yours.' },
      { say: 'Choose a story that does not need words you lack. If it does, change the story, not the language. Simple and well told wins.' },
      { speak: { text: 'Je vais raconter un souvenir.', say: 'zhuh veh rah-kohN-tay uhN soo-vuh-neer', means: 'I am going to tell a memory.' } },
      {
        say: 'Five tests for your memory. If it passes them, it is a good one.',
        board: {
          title: 'Choosing your memory',
          lines: [
            'Small: one day or one event',
            'True and yours: you were there',
            'Words you can mostly say already',
            'Something happens: a before and an after',
            'Nothing private you would not share',
          ],
        },
      },
      { say: 'Now sort it. Write short notes in French, not full sentences. Three kinds of notes: the scene, the events, and the end.' },
      {
        say: 'This is the plan sheet. The scene and feelings will be imparfait, the events passé composé. You are deciding tenses before you write.',
        board: {
          title: 'The plan sheet',
          lines: [
            'Scène : quand, où, qui, quel temps (imparfait)',
            'Sentiments : comment j’étais (imparfait)',
            'Événements : 1, 2, 3, 4, 5 (passé composé)',
            'Fin : le dernier événement',
            'Mots utiles : dix verbes que je connais',
          ],
        },
      },
      { phrase: { text: 'C’était un samedi, il faisait très beau.', say: 'say-teh uhN sahm-dee, eel fuh-zeh treh boh', means: 'It was a Saturday, and the weather was very nice.' } },
      { say: 'Your story must pass a small checklist, so that it truly uses what you have learned. You will check it again in lesson fifteen.' },
      {
        say: 'Copy this onto your plan sheet. It is your own grading sheet.',
        board: {
          title: 'Your checklist',
          lines: [
            'At least 4 events in the passé composé',
            'At least 3 picture lines in the imparfait',
            'One verb with être, one reflexive',
            'One irregular participle (pris, vu, fait…)',
            'Connectors: d’abord, puis, soudain, enfin',
          ],
        },
      },
      {
        check: {
          ask: 'Which note belongs in the scene box of the plan?',
          replies: ['Il pleuvait.', 'J’ai pris le train.', 'Soudain, il est tombé.'],
          right: 0,
          why: 'The weather is part of the picture, imparfait, so it goes in the scene. The other two are events: finished things that happened.',
        },
      },
      {
        check: {
          ask: 'Which note belongs among the events?',
          replies: ['C’était un vieux village.', 'Nous sommes arrivés à midi.', 'Il faisait chaud.'],
          right: 1,
          why: 'Arriving at noon is a finished event, passé composé, with être. The other two describe the place and the weather, which are scene.',
        },
      },
      { say: 'Write a verb sheet too: ten verbs you can use, each with its participle and its imparfait. Example: prendre, pris, je prenais.' },
      { phrase: { text: 'Nous étions seuls au bord de la mer.', say: 'noo zay-tyohN suhl oh bohr duh lah mehr', means: 'We were alone by the sea.' } },
      { speak: { text: 'D’abord, nous sommes partis tôt.', say: 'dah-bohr, noo sohm pahr-tee toh', means: 'First, we left early.' } },
      { speak: { text: 'Il faisait chaud et j’étais content.', say: 'eel fuh-zeh shoh ay zhay-teh kohN-tahN', means: 'It was hot and I was happy.' } },
      { phrase: { text: 'Soudain, nous avons entendu un bruit.', say: 'soo-daN, noo zah-vohN zahN-tahN-dew uhN brwee', means: 'Suddenly, we heard a noise.' } },
      { phrase: { text: 'Enfin, nous sommes rentrés à la maison.', say: 'ahN-faN, noo sohm rahN-tray zah lah may-zohN', means: 'Finally, we went home.' } },
      { say: 'Choose a story you are happy to share. If you later show it to a reader, leave out names, addresses and anything you would not tell a stranger.' },
      {
        lab: {
          title: 'The story map',
          at: 1,
          intro: 'Come to the bookstall. Monsieur Lucien has pinned up the plan of a story, to show you how a map is read. Sort it with me.',
          steps: [
            { do: 'Read his card', see: 'Un samedi, au bord de la mer. Il faisait chaud. Nous étions seuls. Un chien est arrivé. Nous avons mangé avec lui. Il est parti à la fin de l’après-midi.' },
            {
              do: 'Find the scene',
              ask: 'Which part of the card is the scene?',
              replies: ['Un chien est arrivé.', 'Nous avons mangé avec lui.', 'Il faisait chaud et nous étions seuls.'],
              right: 2,
              why: 'The weather and how they were are the picture: imparfait. The dog arriving and the meal are events.',
            },
            {
              do: 'Check a helper',
              ask: 'Why does the card say “un chien est arrivé”, with être?',
              replies: ['Arriver is one of the sixteen verbs, with no object.', 'It is a reflexive verb.', 'All verbs about animals take être.'],
              right: 0,
              why: 'Arriver is a verb of going or coming, so être, and the participle agrees with the subject, un chien: masculine singular.',
            },
            {
              do: 'Choose the ending',
              ask: 'The last line must be an event. Which fits?',
              replies: ['Le chien était heureux.', 'Le chien est parti à la fin de l’après-midi.', 'Le chien partait.'],
              right: 1,
              why: 'The ending is the last finished event: est parti, passé composé. The other two describe a state or something unfinished.',
            },
          ],
          record: 'Write one line summing up your story: where, when, and what happened.',
          after: 'Voilà. A map before a draft saves you from wandering, and your reader from getting lost.',
        },
      },
      { translate: { ask: 'Write in French: It was a Saturday, and it was very hot.', accept: ['C’était un samedi et il faisait très chaud.', 'c’était un samedi, et il faisait très chaud', 'c’était un samedi, il faisait très chaud'], hint: 'C’… un samedi et il fais… très chaud.' } },
      { translate: { ask: 'Write in French: First, we left early. (nous, all men)', accept: ['D’abord, nous sommes partis tôt.', 'd’abord nous sommes partis tôt', 'd’abord, nous sommes partis de bonne heure'], hint: 'D’abord, nous sommes part… tôt.' } },
      {
        listen: {
          text: 'Soudain, un chien est arrivé.',
          ask: 'What did she say?',
          replies: ['Suddenly, a dog left.', 'Suddenly, the dog was hungry.', 'Suddenly, a dog arrived.'],
          right: 2,
          why: 'Soudain is suddenly, and est arrivé is arrived, with être. It is a sudden event, so it is in the passé composé.',
        },
      },
      {
        note: {
          prompt: 'In your own words: write one line that sums up your story, where and when and what happened.',
          example: 'One Saturday at the lake with my cousin, a storm began and we sheltered under a tree.',
        },
      },
      { pause: 'Des questions ? If you are unsure whether a memory will work, tell me about it now. Hold V to talk, or type it.' },
      { say: 'Your homework today is the plan sheet. Do it carefully. A good plan makes the next three lessons much easier.' },
    ],
    recap: [
      'The project: a true two-minute story, told in French, with a written text, a recording and an error log.',
      'Choose a small, true memory that you can mostly say with words you already know.',
      'Sort your notes into scene and feelings (imparfait), events (passé composé) and an ending, and list ten verbs you can use.',
      'Your checklist: four events, three picture lines, one être verb, one reflexive, one irregular participle and connectors.',
    ],
    words: [
      { term: 'le souvenir', means: 'the memory; the souvenir', say: 'luh soo-vuh-neer' },
      { term: 'la scène', means: 'the scene; the setting', say: 'lah sehn' },
      { term: 'l’événement', means: 'the event', say: 'lay-vehn-mahN' },
      { term: 'la fin', means: 'the end', say: 'lah faN' },
      { term: 'd’abord', means: 'first', say: 'dah-bohr' },
      { term: 'enfin', means: 'finally', say: 'ahN-faN' },
      { term: 'le bruit', means: 'the noise', say: 'luh brwee' },
      { term: 'samedi', means: 'Saturday', say: 'sahm-dee' },
      { term: 'seul', means: 'alone', say: 'suhl' },
      { term: 'le bord de la mer', means: 'the seaside', say: 'luh bohr duh lah mehr' },
    ],
    homework: {
      deed: 'Make your one-page story plan: scene, five events, ending, ten verbs',
      how: '1. Choose a true, small memory that passes the five tests. 2. On one page, write its title and a one-line summary in French. 3. Add short notes in French for the scene (where, when, who, weather), your feelings, five events in order, and the ending. 4. List ten verbs you can use, each with its participle and je form in the imparfait. 5. Copy the checklist at the bottom of the page. Keep this page: the next three lessons build on it.',
      link: 'https://www.wordreference.com/conj/frverbs.aspx',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'fren201-14',
    title: 'Draft it: from your plan to a first version',
    minutes: 13,
    goals: [
      'Turn plan notes into plain sentences and join them with connectors',
      'Work around words you do not know with words you do',
      'Use a dictionary and a conjugation table as checks, not as crutches',
    ],
    steps: [
      {
        say: 'Bonjour. A first draft is allowed to be rough. Its job is only to exist. Today you turn the notes on your plan sheet into sentences, one by one.',
        board: {
          title: 'FREN 201 · Lesson 14: Draft it',
          lines: [
            'Plain sentences first',
            'Connectors: d’abord, puis, soudain, enfin',
            'Go around the words you lack',
            'Dictionary and tables: check, do not write',
          ],
        },
      },
      { say: 'Work in two passes. Pass one: only the events, in order, in the passé composé. Pass two: add the scene and feelings in the imparfait.' },
      {
        say: 'Look at how little each pass has to do. The two together make a story.',
        board: {
          title: 'Two passes',
          lines: [
            'Pass 1: events only, in order',
            'Nous sommes partis tôt. Nous avons marché.',
            'Pass 2: add the picture around them',
            'Il faisait beau. Nous étions contents.',
            'Then read the whole thing once',
          ],
        },
      },
      { phrase: { text: 'D’abord, nous sommes partis tôt, puis nous avons marché.', say: 'dah-bohr, noo sohm pahr-tee toh, pwee noo zah-vohN mahr-shay', means: 'First we left early, then we walked.' } },
      { say: 'Keep sentences short: a subject, a verb, one more thing. A short correct sentence beats a long one with three mistakes. You can join them later.' },
      { say: 'Read each sentence aloud as you write it. If you stumble over it, it is too long. Cut it in two.' },
      {
        say: 'Connectors do the joining. They are your glue, and a few of them go a long way.',
        board: {
          title: 'Connectors',
          lines: [
            'd’abord · puis · ensuite · enfin (order)',
            'soudain · tout à coup (a surprise)',
            'et · mais · alors (joining)',
            'parce que · pendant que (reason · together)',
            'Not every sentence with “et puis”',
          ],
        },
      },
      {
        check: {
          ask: 'Which connector introduces a surprise?',
          replies: ['enfin', 'soudain', 'ensuite'],
          right: 1,
          why: 'Soudain means suddenly, and goes with a passé composé event that breaks in. Enfin ends a series, and ensuite is simply next.',
        },
      },
      { say: 'When you lack a word, go around it. You do not know the verb to hike? Say nous avons marché dans la montagne. Describe the thing with words you know.' },
      {
        say: 'Going around is a real skill. Interpreters and travelers use it every day, in every language.',
        board: {
          title: 'Going around a missing word',
          lines: [
            'Do not know the word? Describe it.',
            'une petite maison dans la montagne (a cabin)',
            'quelqu’un qui vend des livres (a bookseller)',
            'Choose a simpler verb: marcher for randonner',
            'Look it up later, after the draft',
          ],
        },
      },
      { say: 'Use the dictionary one word at a time, and check its gender. For verbs, write your form first, then check it in a conjugation table.' },
      { speak: { text: 'Nous avons marché ensemble.', say: 'noo zah-vohN mahr-shay ahN-sahN-bluh', means: 'We walked together.' } },
      { phrase: { text: 'Nous avons marché dans la montagne.', say: 'noo zah-vohN mahr-shay dahN lah mohN-tah-nyuh', means: 'We walked in the mountains.' } },
      { speak: { text: 'Nous étions contents, mais fatigués.', say: 'noo zay-tyohN kohN-tahN, meh fah-tee-gay', means: 'We were happy, but tired.' } },
      { speak: { text: 'Ensuite, nous avons mangé au bord du lac.', say: 'ahN-sweet, noo zah-vohN mahN-zhay oh bohr dew lahk', means: 'Next, we ate by the lake.' } },
      {
        check: {
          ask: 'You do not know the word for “cabin”. What is the best move?',
          replies: ['Write the English word in the French sentence.', 'Skip that part of the story.', 'Describe it: une petite maison dans la montagne.'],
          right: 2,
          why: 'Describing with words you know keeps the story moving and is real French. You can look up the exact word later and swap it in.',
        },
      },
      { say: 'Write it yourself. Do not paste in a machine translation: it would not show what you can do, and you could not say it aloud on your recording.' },
      { say: 'Aim for 150 to 200 words, twelve to sixteen sentences. Put a question mark by anything you doubt, to come back to in lesson fifteen.' },
      { phrase: { text: 'Nous sommes restés sous un arbre.', say: 'noo sohm rehs-tay soo zuhN nahr-bruh', means: 'We stayed under a tree.' } },
      { phrase: { text: 'Soudain, il a commencé à pleuvoir.', say: 'soo-daN, eel ah koh-mahN-say ah pluh-vwahr', means: 'Suddenly, it began to rain.' } },
      {
        lab: {
          title: 'Maëlle’s draft',
          at: 2,
          intro: 'Come to the dinner table. Maëlle has brought a first draft of her own, and she wants your help deciding what to do with it.',
          steps: [
            { do: 'Listen to the draft', see: 'D’abord, nous sommes partis tôt. Il faisait beau. Nous avons marché dans la montagne. Soudain, il a commencé à pleuvoir. Nous sommes restés sous un arbre.' },
            {
              do: 'Spot the picture',
              ask: 'Which sentence is the picture, not an event?',
              replies: ['Nous avons marché dans la montagne.', 'Soudain, il a commencé à pleuvoir.', 'Il faisait beau.'],
              right: 2,
              why: 'The weather is the background: imparfait. The other two are events that moved the story forward.',
            },
            {
              do: 'Check her helper',
              ask: 'Which rule explains “nous sommes restés”?',
              replies: ['Rester is on the list of sixteen.', 'Rester has an object.', 'It is reflexive.'],
              right: 0,
              why: 'Rester is one of the sixteen verbs, so être, and the participle agrees with nous: restés. There is no object and no reflexive pronoun.',
            },
            {
              do: 'Add a feeling',
              ask: 'Maëlle wants to say she was afraid. Which is best?',
              replies: ['J’ai été peur.', 'J’avais peur.', 'Je suis avoir peur.'],
              right: 1,
              why: 'A feeling in the background is the imparfait of avoir peur: j’avais peur. J’ai eu peur would mean she got scared at one moment.',
            },
          ],
          record: 'Write two sentences that would fit into Maëlle’s story: one picture, one event.',
          after: 'Bien. A rough draft with events and a picture is already a story. Polish comes next lesson.',
        },
      },
      { translate: { ask: 'Write in French: Suddenly, it began to rain, so we stayed under a tree. (nous, all men)', accept: ['Soudain, il a commencé à pleuvoir, alors nous sommes restés sous un arbre.', 'soudain il a commencé à pleuvoir alors nous sommes restés sous un arbre', 'tout à coup, il a commencé à pleuvoir, alors nous sommes restés sous un arbre'], hint: 'Soudain, il a commenc… à pleuvoir, alors nous sommes rest… sous un arbre.' } },
      { translate: { ask: 'Write in French: We were happy, but tired. (nous, all men)', accept: ['Nous étions contents, mais fatigués.', 'nous étions contents mais fatigués', 'nous étions heureux, mais fatigués'], hint: 'Nous étions content…, mais fatigu…' } },
      {
        listen: {
          text: 'D’abord, nous sommes partis tôt.',
          ask: 'What did she say?',
          replies: ['First, we left early.', 'First, we arrived late.', 'Then, we left early.'],
          right: 0,
          why: 'D’abord is first, and sommes partis tôt is we left early. Partir takes être, which is why you hear sommes before the participle.',
        },
      },
      {
        explain: {
          ask: 'Explain the two passes of drafting, and why you should not paste in a machine translation.',
          look: ['events', 'picture', 'yourself'],
          model: 'Pass one writes the events in order in the passé composé. Pass two adds the scene and feelings in the imparfait. You write it yourself, because a pasted translation does not show your French and you could not say it aloud.',
        },
      },
      { pause: 'Des questions ? Bring me a sentence you cannot build, and we will build it with words you know. Hold V to talk, or type it.' },
      { say: 'Write your draft in two sittings if you need to. Rest between them. Then you will see it freshly in the next lesson.' },
    ],
    recap: [
      'Draft in two passes: events first in the passé composé, then the scene and feelings in the imparfait.',
      'Keep sentences short and join them with connectors: d’abord, puis, soudain, enfin, parce que, pendant que.',
      'Go around words you lack by describing them with words you know. Use a dictionary and conjugation table to check, not to write.',
      'Write it yourself, 150 to 200 words, and mark the places you doubt with a question mark.',
    ],
    words: [
      { term: 'ensuite', means: 'next; then', say: 'ahN-sweet' },
      { term: 'tout à coup', means: 'all of a sudden', say: 'too tah koo' },
      { term: 'parce que', means: 'because', say: 'pahrs kuh' },
      { term: 'la montagne', means: 'the mountain', say: 'lah mohN-tah-nyuh' },
      { term: 'le lac', means: 'the lake', say: 'luh lahk' },
      { term: 'un arbre', means: 'a tree', say: 'uhN nahr-bruh' },
      { term: 'rester', means: 'to stay', say: 'rehs-tay' },
      { term: 'avoir peur', means: 'to be afraid', say: 'ah-vwahr puhr' },
      { term: 'fatigué', means: 'tired', say: 'fah-tee-gay' },
      { term: 'le brouillon', means: 'the rough draft', say: 'luh broo-yohN' },
    ],
    homework: {
      deed: 'Write a first draft of your story in French, 150 to 200 words',
      how: '1. Open your plan sheet. 2. Pass one: write only the events, in order, in the passé composé, one sentence each. 3. Pass two: add the scene and feelings in the imparfait around them, and join the sentences with connectors. 4. Go around any missing word by describing it, and put a question mark beside anything you are unsure of. 5. Do not use a machine translation. Count your words, date the page and keep it.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'fren201-15',
    title: 'Check and improve: your own review and a reader’s',
    minutes: 13,
    goals: [
      'Run five one-question checks on your own draft',
      'Ask a reader for feedback in a way that helps you learn',
      'Keep an error log and make the story better, not just correct',
    ],
    steps: [
      {
        say: 'Bonjour. Writers do not get it right the first time. They check, they ask, and they fix. Today you do all three.',
        board: {
          title: 'FREN 201 · Lesson 15: Check and improve',
          lines: [
            'Five passes on your own draft',
            'A reader: how to ask for feedback',
            'The error log: your personal rulebook',
            'Then make it better, not only correct',
          ],
        },
      },
      { say: 'First, let the draft rest. Come back after a few hours, or a night. Mistakes you could not see yesterday will jump out at you today.' },
      {
        say: 'Now check, but only one thing at a time. If you check everything at once, you check nothing. Read the draft five times, with one question each.',
        board: {
          title: 'Five passes, one question each',
          lines: [
            '1. Scene or event? Is each tense the right one?',
            '2. Helper: avoir, être or reflexive?',
            '3. The participle: spelling and agreement',
            '4. Imparfait endings: -ais, -ait, -ions',
            '5. Accents and small words: é è à où',
          ],
        },
      },
      { phrase: { text: 'J’étais fatigué, alors je me suis assis.', say: 'zhay-teh fah-tee-gay, ah-lohr zhuh muh swee zah-see', means: 'I was tired, so I sat down.' } },
      { say: 'Then read it aloud, slowly. Your mouth catches what your eyes miss: an -é participle ends on ay, an imparfait ending on eh.' },
      {
        check: {
          ask: 'You read aloud: “Il pleuvait, alors nous avons rentré.” (we went home) What is wrong?',
          replies: ['Rentrer with no object takes être: nous sommes rentrés.', 'Alors cannot follow pleuvait.', 'Nothing is wrong.'],
          right: 0,
          why: 'Rentrer, to go home, is on the list of sixteen, with no object: nous sommes rentrés, and the participle agrees with nous. Pass two would catch it.',
        },
      },
      { say: 'Next, a second reader: a French speaker, a teacher, a better classmate or an exchange partner. They see what you cannot. Ask politely.' },
      { phrase: { text: 'Merci beaucoup pour votre aide.', say: 'mehr-see boh-koo poor voh-truh ehd', means: 'Thank you very much for your help.' } },
      { phrase: { text: 'Voici les erreurs que j’ai corrigées.', say: 'vwah-see lay zeh-ruhr kuh zhay koh-ree-zhay', means: 'Here are the mistakes that I corrected.' } },
      { say: 'Notice corrigées: the object, les erreurs, comes before the verb through que, so the participle agrees. Lesson six turns up in your own work.' },
      {
        say: 'Look at the shape of a good request. It says what the text is, and what help you want.',
        board: {
          title: 'Asking for feedback',
          lines: [
            'Bonjour ! Pouvez-vous corriger mon texte ?',
            'C’est une histoire vraie, d’environ 180 mots.',
            'Dites-moi les trois erreurs les plus importantes.',
            'Merci beaucoup pour votre aide !',
            'Afterward, tell them what you changed',
          ],
        },
      },
      { speak: { text: 'Pouvez-vous corriger mon texte, s’il vous plaît ?', say: 'poo-vay-voo koh-ree-zhay mohN tehkst, seel voo pleh', means: 'Could you correct my text, please?' } },
      { say: 'Ask for the three most important mistakes, not every one. A page of red teaches nothing. Three clear corrections teach a lot.' },
      {
        check: {
          ask: 'Which request will help you learn the most?',
          replies: ['Pouvez-vous tout corriger ?', 'Dites-moi les trois erreurs les plus importantes.', 'Est-ce que c’est bien ?'],
          right: 1,
          why: 'Three key mistakes are a list you can understand and remember. Correcting everything buries you, and is it good? gets a yes with no learning in it.',
        },
      },
      { say: 'Now the error log: a table of the wrong sentence, the right one and the rule. After ten entries you see which rule you break most.' },
      {
        say: 'This is one entry. Notice that the rule matters more than the sentence.',
        board: {
          title: 'Your error log',
          lines: [
            'Wrong: Nous avons rentré tard.',
            'Right: Nous sommes rentrés tard.',
            'Rule: rentrer, no object → être, and agree',
            'Count how often each rule comes back',
            'Put your top mistake on a card for next week',
          ],
        },
      },
      { phrase: { text: 'Nous sommes rentrés tard.', say: 'noo sohm rahN-tray tahr', means: 'We went home late.' } },
      { say: 'Then improve, not only correct. Add one detail the reader can see or hear: a color, a sound, a number. Cut repeats.' },
      { say: 'Cut the repeated “et puis”. Replace one with a connector from lesson fourteen. Small changes like this make a text sound written, not translated.' },
      { speak: { text: 'C’est une histoire vraie.', say: 'say-tewn ees-twahr vray', means: 'It is a true story.' } },
      { speak: { text: 'J’ai corrigé mes erreurs.', say: 'zhay koh-ree-zhay may zeh-ruhr', means: 'I corrected my mistakes.' } },
      {
        lab: {
          title: 'Marking the draft',
          at: 0,
          intro: 'Come to the demonstration table. I have a student’s draft here, with two mistakes of one kind. Mark it with me, one pass at a time.',
          steps: [
            { do: 'Read the draft', see: 'Samedi, nous avons allé au lac. Il faisait beau et j’étais content. Puis nous avons rentré à six heures. (A man and a woman went together.)' },
            {
              do: 'Pass 2: the helpers',
              ask: 'Which sentence has a helper error?',
              replies: ['Il faisait beau et j’étais content.', 'Samedi, nous avons allé au lac.', 'Both of them.'],
              right: 1,
              why: 'Aller takes être, so nous avons allé is wrong. The weather and feeling sentence is fine: imparfait, and no helper at all.',
            },
            {
              do: 'Fix it',
              ask: 'Which is the corrected sentence, for a man and a woman?',
              replies: ['Samedi, nous sommes allés au lac.', 'Samedi, nous sommes allé au lac.', 'Samedi, nous sommes allées au lac.'],
              right: 0,
              why: 'Être, and the participle agrees with nous. A mixed group is masculine plural, so allés. Allées would be all women.',
            },
            {
              do: 'Fix the last sentence',
              ask: 'Which is right?',
              replies: ['Puis nous avons rentrés à six heures.', 'Puis nous sommes rentrer à six heures.', 'Puis nous sommes rentrés à six heures.'],
              right: 2,
              why: 'Rentrer with no object takes être, and the participle ends in -és for a mixed group. The other two keep the old mistake or use the infinitive.',
            },
            { do: 'Log it', see: 'One rule, two errors: movement verbs with no object take être, and the participle agrees. In the log, that is one line, with a tally of 2.' },
          ],
          after: 'Voilà. Two mistakes, one rule. That is how an error log turns mistakes into a rulebook.',
        },
      },
      { translate: { ask: 'Write in French: Can you correct my text, please? (vous)', accept: ['Pouvez-vous corriger mon texte, s’il vous plaît ?', 'pouvez-vous corriger mon texte', 'pourriez-vous corriger mon texte, s’il vous plaît'], hint: 'Pouvez-vous corr… mon texte, …' } },
      { translate: { ask: 'Write in French: We went home late. (nous, all women)', accept: ['Nous sommes rentrées tard.', 'nous sommes rentrées très tard'], hint: 'Nous sommes rentr… tard.' } },
      {
        listen: {
          text: 'Dites-moi les trois erreurs les plus importantes.',
          ask: 'What is she asking for?',
          replies: ['Three new words.', 'The three most important mistakes.', 'Every mistake on the page.'],
          right: 1,
          why: 'Les trois erreurs les plus importantes is the three most important mistakes. It is a good request to hear, because it gives you a short list to work on.',
        },
      },
      {
        note: {
          prompt: 'In your own words: write your three most likely mistakes, and the rule that fixes each.',
          example: 'Using avoir with aller, forgetting the e on a woman’s participle, mixing up pleuvait and a plu. Rules: going verbs take être, agree, scene and event.',
        },
      },
      { pause: 'Des questions ? If a correction you received does not make sense, bring it to me and we will find the rule. Hold V to talk, or type it.' },
      { say: 'Do not be discouraged by corrections. Every one is a rule you now own. A draft with ten corrections is a draft that taught you ten things.' },
    ],
    recap: [
      'Check in five passes, one question each: tense, helper, participle, imparfait endings, accents. Then read it aloud.',
      'Ask a reader politely and ask for the three most important mistakes, not every one.',
      'Keep an error log with the wrong sentence, the right one and the rule, and count which rule comes back most.',
      'Improve as well as correct: add one specific detail, cut repeats, and make the last line count.',
    ],
    words: [
      { term: 'corriger', means: 'to correct', say: 'koh-ree-zhay' },
      { term: 'l’erreur', means: 'the mistake', say: 'leh-ruhr' },
      { term: 'le texte', means: 'the text', say: 'luh tehkst' },
      { term: 'la règle', means: 'the rule', say: 'lah reh-gluh' },
      { term: 'vrai', means: 'true', say: 'vray' },
      { term: 'important', means: 'important', say: 'aN-pohr-tahN' },
      { term: 's’asseoir', means: 'to sit down', say: 'sah-swahr' },
      { term: 'améliorer', means: 'to improve', say: 'ah-may-lyoh-ray' },
      { term: 'relire', means: 'to reread', say: 'ruh-leer' },
      { term: 'l’aide', means: 'the help', say: 'lehd' },
    ],
    homework: {
      deed: 'Check your draft in five passes, get a reader, and start an error log',
      how: '1. Wait at least a few hours after your draft. 2. Read it five times with a pen, one question each pass (tense, helper, participle, imparfait endings, accents), and mark the problems. 3. Ask a French-speaking reader, such as a teacher, friend or exchange partner, for the three most important mistakes; if you have no reader, wait a day and check again. 4. Start an error log with at least five entries: the wrong sentence, the right one and the rule. 5. Write the improved version with one new specific detail. Keep the marked draft, the log and the new text.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'fren201-16',
    title: 'Tell it aloud and show it: recording, résumé, next steps',
    minutes: 13,
    goals: [
      'Record your story clearly from a cue card, not word for word',
      'Name this work honestly on a résumé, in a portfolio or in an interview',
      'Choose what to learn next',
    ],
    steps: [
      {
        say: 'Bonjour. You have a story that is true, checked and improved. Today it becomes something to show: a recording, a line, an answer.',
        board: {
          title: 'FREN 201 · Lesson 16: Tell it and show it',
          lines: [
            'Prepare a cue card, not a script',
            'Record, listen, record again',
            'Name it honestly: résumé, portfolio, interview',
            'What to learn next',
          ],
        },
      },
      { say: 'Reading aloud proves you can read. Telling a story proves you can speak. So make a cue card of key words and tell it from those.' },
      { phrase: { text: 'Voici ma fiche de notes.', say: 'vwah-see mah feesh duh noht', means: 'Here is my cue card.' } },
      {
        say: 'Here is a card for the lake story. Five to eight lines, no full sentences.',
        board: {
          title: 'The cue card',
          lines: [
            'Scène : samedi · lac · beau · contents',
            'Événement 1 : partir tôt · marcher',
            'Événement 2 : soudain · pluie · sous un arbre',
            'Fin : rentrer · fatigués · heureux',
            'Five to eight lines. No full sentences.',
          ],
        },
      },
      { say: 'Practice three times out loud with the card: slowly, at your normal pace, and once without stopping for mistakes. Mistakes are part of speaking.' },
      { phrase: { text: 'Je vais vous raconter une histoire vraie.', say: 'zhuh veh voo rah-kohN-tay ewn ees-twahr vray', means: 'I am going to tell you a true story.' } },
      { say: 'Then record. A phone is enough. Find a quiet room, hold it near your mouth, and talk for about two minutes. Listen once, and keep the best take.' },
      {
        say: 'Use this checklist for the recording. It keeps you from re-recording ten times.',
        board: {
          title: 'Recording checklist',
          lines: [
            'Quiet room, phone near your mouth',
            'Normal pace, not fast',
            'Start: Je vais vous raconter…',
            'End: Voilà, c’est mon histoire.',
            'Listen once. Keep the best take.',
          ],
        },
      },
      { speak: { text: 'Voilà, c’est mon histoire.', say: 'vwah-lah, say mohN ees-twahr', means: 'There it is, that is my story.' } },
      { speak: { text: 'Un jour, il faisait beau et nous étions contents.', say: 'uhN zhoor, eel fuh-zeh boh ay noo zay-tyohN kohN-tahN', means: 'One day the weather was nice and we were happy.' } },
      { speak: { text: 'Merci de votre attention.', say: 'mehr-see duh voh-truh ah-tahN-syohN', means: 'Thank you for your attention.' } },
      {
        check: {
          ask: 'Which is the best way to prepare your recording?',
          replies: ['Read the full text aloud word for word.', 'Learn the whole text by heart for a week.', 'Use a short cue card and tell it from the key words.'],
          right: 2,
          why: 'A cue card makes you speak, not read, and it is easy to keep. Reading shows only that you can read, and memorizing is slow and falls apart at the first slip.',
        },
      },
      { say: 'Now name it honestly. Under Languages on a résumé, write what is true: French, intermediate. Better, say what you can do.' },
      {
        say: 'Official levels run from A1 to C2. The DELF, a French state diploma, is the real test. Never claim an official level you have not tested.',
        board: {
          title: 'On a résumé',
          lines: [
            'Languages: French, intermediate',
            'Can tell and write events in the past',
            'Project: told a true story in French',
            'Official levels A1 to C2 (DELF tests A1 to B2)',
            'Claim only what you have shown or tested',
          ],
        },
      },
      {
        check: {
          ask: 'Which line for Languages is honest and clear?',
          replies: ['French: fluent', 'French, intermediate: can tell events in the past', 'French: native-level'],
          right: 1,
          why: 'It says a level and what you can do, and you have just shown it. Fluent and native-level are claims you cannot back up in a conversation.',
        },
      },
      { say: 'A portfolio can be simple: the text, the recording, the date, and a line on what you improved. Share it only with people you choose.' },
      { phrase: { text: 'J’ai enregistré mon histoire.', say: 'zhay ahN-ruh-zhees-tray mohN ees-twahr', means: 'I recorded my story.' } },
      { say: 'In an interview you may hear Quel est votre niveau en français ?, or Racontez-moi un souvenir. Answer in two or three sentences, and offer your story.' },
      {
        say: 'A few sentences to keep in your pocket for those moments. Notice the present with depuis, from lesson ten.',
        board: {
          title: 'In an interview',
          lines: [
            'Racontez-moi un souvenir.',
            'J’apprends le français depuis six mois.',
            'Je peux raconter ce qui s’est passé.',
            'Je me suis amélioré(e) : j’ai fait un journal d’erreurs.',
            'Honest, specific, short',
          ],
        },
      },
      { phrase: { text: 'J’apprends le français depuis six mois.', say: 'zhah-prahN luh frahN-seh duh-pwee see mwah', means: 'I have been learning French for six months.' } },
      { say: 'What next? FREN 202 gives you the future, the conditional and the subjunctive. FREN 301 teaches you to read real signs and news.' },
      { say: 'And keep going with a habit: one story a week, two minutes, recorded. Check your error log before each one.' },
      {
        lab: {
          title: 'Listening back',
          at: 0,
          intro: 'Come to the demonstration table. I have a student’s recording ready. We will listen the way you will listen to your own.',
          steps: [
            { do: 'Play the recording', see: 'Un jour, il faisait beau. Nous sommes partis tôt. Nous marchions dans la montagne. Soudain, il a commencé à pleuvoir. Short sentences, a calm pace.' },
            {
              do: 'Listen for the endings',
              ask: 'What is a good thing to listen for on playback?',
              replies: ['That every verb is slow and long.', 'The endings: ay on -é participles, eh on imparfait verbs.', 'Only the accents.'],
              right: 1,
              why: 'An -é participle ends on ay and an imparfait verb on eh, so your ear can help check the tense you chose, though irregular participles like pris sound different. Slow is not the goal: steady is.',
            },
            {
              do: 'Catch a slip',
              ask: 'The student says “J’ai arrivé à midi.” What is the fix?',
              replies: ['Je suis arriver à midi.', 'J’ai arrivée à midi.', 'Je suis arrivé(e) à midi.'],
              right: 2,
              why: 'Arriver takes être and the participle agrees with the speaker: arrivé for a man, arrivée for a woman. Lesson five, in a real recording.',
            },
            {
              do: 'Answer an interviewer',
              ask: 'You are asked “Racontez-moi un souvenir.” Which first sentence is best?',
              replies: ['Je ne sais pas.', 'Un jour, il faisait beau et nous sommes partis tôt.', 'C’était.'],
              right: 1,
              why: 'It opens with a scene, then an event, which is exactly the shape of your story. The other two stop before the story starts.',
            },
          ],
          record: 'In your own words: what will you listen for when you play back your own recording?',
          after: 'Parfait. Listening back is half of speaking well, and it is free.',
        },
      },
      { translate: { ask: 'Write in French: I am going to tell you a true story.', accept: ['Je vais vous raconter une histoire vraie.', 'je vais vous raconter une histoire vraie', 'je vais te raconter une histoire vraie', 'je vais vous raconter une histoire véridique'], hint: 'Je vais vous racont… une histoire …' } },
      { translate: { ask: 'Write in French: I have been learning French for six months.', accept: ['J’apprends le français depuis six mois.', 'j’apprends le français depuis six mois', 'j’étudie le français depuis six mois'], hint: 'J’appren… le français depuis …' } },
      {
        listen: {
          text: 'Racontez-moi un souvenir.',
          ask: 'What is she asking?',
          replies: ['Tell me a memory.', 'Show me a photo.', 'Give me a gift.'],
          right: 0,
          why: 'Racontez-moi is tell me, with the polite vous, and un souvenir is a memory. It is a common way for a person to ask for a story.',
        },
      },
      {
        explain: {
          ask: 'Explain how you prepare a recording, and how you describe your French honestly on a résumé.',
          look: ['cue card', 'honest', 'level'],
          model: 'Prepare a short cue card and tell the story from key words, then record and listen back. On a résumé, state a level you can back up, with what you can do, and do not claim an official level you have not tested.',
        },
      },
      { pause: 'Des questions ? Ask about your recording, your résumé line, or where to go from here. Hold V to talk, or type it.' },
      { say: 'Félicitations. You told a true story in French, from plan to recording. Keep the recording and listen again in six months.' },
    ],
    recap: [
      'Prepare a cue card of five to eight key-word lines and tell the story from it, then record, listen back and keep the best take.',
      'On a résumé, state a level you can back up and what you can do. Official levels A1 to C2 need a real test, such as the DELF.',
      'In an interview, answer Racontez-moi un souvenir with a scene, then an event. Use depuis with the present for what is still going.',
      'Keep growing: one story a week, check your error log first, and look ahead to FREN 202 and FREN 301.',
    ],
    words: [
      { term: 'raconter', means: 'to tell (a story)', say: 'rah-kohN-tay' },
      { term: 'l’histoire', means: 'the story', say: 'lees-twahr' },
      { term: 'le souvenir', means: 'the memory', say: 'luh soo-vuh-neer' },
      { term: 'l’enregistrement', means: 'the recording', say: 'lahN-ruh-zhees-truh-mahN' },
      { term: 'apprendre', means: 'to learn', say: 'ah-prahN-druh' },
      { term: 'le niveau', means: 'the level', say: 'luh nee-voh' },
      { term: 'la langue', means: 'the language', say: 'lah lahNg' },
      { term: 'depuis six mois', means: 'for six months', say: 'duh-pwee see mwah' },
      { term: 'Félicitations !', means: 'Congratulations!', say: 'fay-lee-see-tah-syohN' },
      { term: 'l’attention', means: 'the attention', say: 'lah-tahN-syohN' },
    ],
    homework: {
      deed: 'Record your final story and add one honest line to your résumé or profile',
      how: '1. Finish your text from lesson fifteen. 2. Make a cue card of five to eight key-word lines. 3. Practice three times, then record yourself on your phone for about two minutes, from the card. Listen back once and keep the best take. 4. Write one honest line about your French for a résumé, profile or language log, saying what you can do. 5. Put the text, the recording, the date and the line in one folder. Share it only with people you choose.',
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
  {
    ask: 'Hier, j’___ les chaises dans le jardin. (sortir, with an object)',
    replies: ['suis sorti', 'ai sorti', 'ai sortis', 'suis sortis'],
    right: 1,
    why: 'Sortir with an object, les chaises, takes avoir: j’ai sorti les chaises. Without an object, it would take être: je suis sorti.',
  },
  {
    ask: 'Les photos ? Marie les a ___. (prendre)',
    replies: ['pris', 'prise', 'prisés', 'prises'],
    right: 3,
    why: 'Les stands for les photos, feminine plural, before the verb with avoir, so the participle agrees: prises. You can even hear it: preez.',
  },
  {
    ask: 'Which is the best way to prepare a two-minute recording of your story?',
    replies: ['Use a short cue card and tell it from key words.', 'Read the whole text aloud word for word.', 'Learn all of it by heart.', 'Write it in English and translate it.'],
    right: 0,
    why: 'A cue card makes you speak rather than read, and it survives a slip. Reading and memorizing do not show you can speak, and a translation is not your French.',
  },
  {
    ask: 'Complete: “Nous ___ à lire à cinq ans.” (commencer, the imparfait)',
    replies: ['commençons', 'commençions', 'commencions', 'commençaient'],
    right: 2,
    why: 'Nous commencions has no cedilla: the c is already soft before i. The cedilla is only for je, tu, il and ils: je commençais.',
  },
  {
    ask: 'Which sentence says “While I was cooking, the phone rang”?',
    replies: ['Pendant que j’ai cuisiné, le téléphone sonnait.', 'Pendant que je cuisinais, le téléphone a sonné.', 'Pendant que je cuisinais, le téléphone sonnait.', 'Pendant que je cuisine, le téléphone a sonné.'],
    right: 1,
    why: 'Cooking was going on: imparfait. The ring interrupted it: passé composé. Two imparfaits would mean both were going on at once.',
  },
  {
    ask: 'You have worked at a café for two years and still do. Which sentence is right?',
    replies: ['J’ai travaillé au café depuis deux ans.', 'Je travaillais au café depuis deux ans.', 'Je suis travaillé au café pendant deux ans.', 'Je travaille au café depuis deux ans.'],
    right: 3,
    why: 'For something still going, French uses the present with depuis: je travaille depuis deux ans. The past tenses would suggest it is over.',
  },
  {
    ask: 'In a report on a visit, which sentence gives the background, not an event?',
    replies: ['Le client voulait une livraison plus rapide.', 'Nous avons fixé la date de livraison.', 'Le client a accepté le devis.', 'Marc est arrivé à dix heures.'],
    right: 0,
    why: 'What the client wanted is the situation behind the events: imparfait. The other three are finished events, passé composé.',
  },
  {
    ask: 'At the lost property office, which sentence belongs in the description of your bag?',
    replies: ['J’ai oublié mon sac sur le siège.', 'Je suis descendu à Lyon.', 'Il était noir et il avait un porte-clés rouge.', 'Le train est parti à midi.'],
    right: 2,
    why: 'A description is the picture of the object, in the imparfait: il était noir, il avait un porte-clés. The other three are events, for the box of what happened.',
  },
  {
    ask: 'Which closing suits an email to a client you have just met?',
    replies: ['Bisous,', 'Cordialement,', 'Salut !', 'À plus !'],
    right: 1,
    why: 'Cordialement is the safe, polite default for work email. The others are for friends.',
  },
  {
    ask: 'You want useful feedback on your draft from a French-speaking reader. Which request is best?',
    replies: ['Dites-moi si c’est bien.', 'Est-ce que vous aimez ?', 'Pouvez-vous tout refaire ?', 'Dites-moi les trois erreurs les plus importantes.'],
    right: 3,
    why: 'Three key mistakes are a short list you can understand and remember. The others get a vague answer, or bury you in changes you do not understand.',
  },
];
