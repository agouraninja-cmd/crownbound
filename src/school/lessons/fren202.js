// FREN 202 — Opinions, Plans & Feelings. Professor Aïssatou Kouyaté, the Salon, the
// French House (Manytongues, the Language Campus). The room speaks fr-FR.
// The sixth French class: opinions (je pense que, à mon avis, agreeing and
// disagreeing politely, parce que), the futur simple (the infinitive and the
// avoir endings, the irregular stems, quand + future), the conditional (the same
// stems with the imparfait endings, polite requests, advice, si + imparfait) and
// the present subjunctive (il faut que, je veux que, feelings, doubt).
// The stations: the demonstration table (0), the bookstall with Monsieur Lucien (1),
// the dinner table with Maëlle (2).
//
// Pronunciation lines ("say") follow FREN 101: lower case, hyphens between
// syllables, a capital N after a vowel for a nasal, "ew" for the French u, "uh"
// for eu and the weak e, "zh" for j. Words from FREN 201 come back on purpose:
// the passé composé and the imparfait, hier, the être and avoir stems. The shape of
// all of it is in ./index.js.

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'fren202-1',
    title: 'Je pense que…: opinions, agreeing and disagreeing',
    minutes: 13,
    goals: [
      'Give an opinion with je pense que, je crois que and à mon avis',
      'Agree and disagree, strongly or politely',
      'Back an opinion with a reason (parce que, car) and a contrast (pourtant)',
    ],
    steps: [
      {
        say: 'Bonjour. You can tell a story. Now tell me what you think about it. In France, an opinion is part of the conversation.',
        board: {
          title: 'FREN 202 · Lesson 1: Je pense que…',
          lines: [
            'Giving an opinion',
            'Asking for one: Qu’est-ce que tu en penses ?',
            'Agreeing and disagreeing, politely',
            'Reasons: parce que, car, pourtant',
          ],
        },
      },
      { say: 'At a French dinner, silence is stranger than disagreement. People expect a view and a reason. Both are easy to give, and you need very little grammar.' },
      {
        say: 'Here is the toolbox for giving an opinion. Pick one and put it at the start of the sentence.',
        board: {
          title: 'Giving an opinion',
          lines: [
            'Je pense que… · Je crois que…',
            'Je trouve que…',
            'À mon avis… · Selon moi…',
            'Il me semble que…  (it seems to me that)',
          ],
        },
      },
      { say: 'After je pense que, je crois que and je trouve que, use an ordinary verb, like the present. Que becomes qu’ before a vowel: je pense qu’il a raison.' },
      { phrase: { text: 'Je pense que c’est une bonne idée.', say: 'zhuh pahNs kuh seh tewn bohn ee-day', means: 'I think it’s a good idea.' } },
      { phrase: { text: 'À mon avis, ce livre est trop long.', say: 'ah mohN nah-vee, suh leevr eh troh lohN', means: 'In my opinion, this book is too long.' } },
      { speak: { text: 'Je pense que c’est une bonne idée.', say: 'zhuh pahNs kuh seh tewn bohn ee-day', means: 'I think it’s a good idea.' } },
      { phrase: { text: 'Qu’est-ce que tu en penses ?', say: 'kehs-kuh tew ahN pahNs', means: 'What do you think about it?' } },
      { say: 'That question is friendly and very common. With vous it is Qu’en pensez-vous ? Now the other half of a conversation: agreeing and disagreeing.' },
      {
        say: 'Learn these as chunks. The blunt ones are fine with friends. With strangers or teachers, use the softer ones on the next board.',
        board: {
          title: 'Agreeing and disagreeing',
          lines: [
            'Yes: Je suis d’accord · Tu as raison · Exactement',
            'Absolument · C’est vrai · Moi aussi (me too)',
            'Moi non plus (me neither: agrees with a “not”)',
            'No: Je ne suis pas d’accord · Tu as tort · Pas du tout',
            'In between: Ça dépend',
          ],
        },
      },
      { phrase: { text: 'Pas du tout, tu as tort !', say: 'pah dew too, tew ah tohr', means: 'Not at all, you’re wrong!' } },
      { speak: { text: 'Je suis d’accord avec toi.', say: 'zhuh swee dah-kohr ah-vehk twah', means: 'I agree with you.' } },
      { say: 'Be careful with tu as tort and pas du tout. They are blunt. French speakers soften a disagreement. They say yes first, then but.' },
      {
        say: 'This is the polite way to disagree. You will use it in every real conversation, even with good friends.',
        board: {
          title: 'Disagreeing politely',
          lines: [
            'Oui, mais…',
            'Je comprends, mais…',
            'Peut-être, mais je pense que…',
            'Je ne suis pas tout à fait d’accord.',
          ],
        },
      },
      { speak: { text: 'Oui, mais je ne suis pas d’accord.', say: 'wee, meh zhuh nuh swee pah dah-kohr', means: 'Yes, but I don’t agree.' } },
      {
        check: {
          ask: 'A teacher says something you disagree with. Which reply is the most polite?',
          replies: ['Tu as tort.', 'Pas du tout !', 'Je comprends, mais je ne suis pas tout à fait d’accord.'],
          right: 2,
          why: 'Je comprends, mais… acknowledges the other person first. Tu as tort and pas du tout are blunt, and tu is not for a teacher anyway.',
        },
      },
      {
        say: 'Last, the reason. An opinion without a reason feels thin. Use parce que, or car, which is a little more formal, and pourtant for contrast.',
        board: {
          title: 'Reasons',
          lines: [
            'parce que — because (the everyday word)',
            'car — for, since (written, a little formal)',
            'donc — so · mais — but · pourtant — yet',
            'd’un côté… de l’autre — on one hand… on the other',
          ],
        },
      },
      { say: 'Say your reason right away. Je pense que oui, parce que c’est utile. A good French opinion is a short sentence with a because in it.' },
      {
        check: {
          ask: 'A friend says “Je pense que ce film est trop long.” You think the same. What do you say?',
          replies: ['Moi aussi, je suis d’accord.', 'Moi non plus, je suis d’accord.', 'Pas du tout, je suis d’accord.'],
          right: 0,
          why: 'Moi aussi means me too, and it agrees with a positive statement. Moi non plus agrees with a negative one, and pas du tout would reject it.',
        },
      },
      { say: 'Short answers are useful too. Tu penses qu’il a raison ? Je pense que oui. Je crois que non. Oui and non stand for the whole idea.' },
      {
        lab: {
          title: 'The cheese question',
          at: 2,
          intro: 'Come to the dinner table. Maëlle has an opinion about dessert, and she wants yours. This is how real dinner talk starts.',
          steps: [
            { do: 'Hear her opinion', see: '“À mon avis, le fromage est meilleur que le dessert. Et toi ? Qu’est-ce que tu en penses ?” She leans back and waits for your answer.' },
            {
              do: 'Agree with her, strongly',
              ask: 'Which reply says you agree completely?',
              replies: ['Absolument, tu as raison !', 'Pas du tout, tu as raison !', 'Je ne suis pas d’accord, tu as raison.'],
              right: 0,
              why: 'Absolument and tu as raison both agree. The others contradict themselves: pas du tout and je ne suis pas d’accord disagree.',
            },
            {
              do: 'Now disagree, nicely',
              ask: 'Which reply is polite and gives a reason?',
              replies: ['Non, tu as tort.', 'Pas du tout !', 'Je comprends, mais je pense que le chocolat est meilleur, parce que c’est plus doux.'],
              right: 2,
              why: 'It acknowledges her first (je comprends, mais), gives your view (je pense que) and a reason (parce que). The others only say no.',
            },
            { do: 'Hear her answer', see: 'Maëlle laughs: “Ah ! Tu n’es pas d’accord ? Tant mieux, la conversation commence !” In France, a disagreement is how a good talk begins.' },
          ],
          record: 'Write your opinion about a movie you have seen, in French, with parce que and one reason.',
          after: 'Voilà. You gave a view, agreed, disagreed with grace and gave a reason. That is the whole game.',
        },
      },
      { translate: { ask: 'Write in French: I think it is a good idea.', accept: ['Je pense que c’est une bonne idée.', 'je crois que c’est une bonne idée', 'je trouve que c’est une bonne idée', 'à mon avis, c’est une bonne idée', 'à mon avis c’est une bonne idée', 'selon moi, c’est une bonne idée'], hint: 'Je pense que c’… une bonne …' } },
      { translate: { ask: 'Write in French: You are right.', accept: ['Tu as raison.', 'vous avez raison'], hint: 'Tu as …' } },
      {
        listen: {
          text: 'Tu as tort, je ne suis pas d’accord.',
          ask: 'What did she say?',
          replies: ['You are right, I agree.', 'You are wrong, I disagree.', 'I am not sure.'],
          right: 1,
          why: 'Tu as tort means you are wrong, and je ne suis pas d’accord means I do not agree. Tort is said tohr, with a silent final t.',
        },
      },
      {
        explain: {
          ask: 'Explain how you give an opinion in French, and how you disagree without being rude.',
          look: ['pense', 'mais', 'parce que'],
          model: 'Start with je pense que, je crois que or à mon avis. To disagree politely, say je comprends, mais or oui, mais first, and give a reason with parce que.',
        },
      },
      { pause: 'Des questions ? Ask about any phrase, or tell me what you think of something. Hold V to talk, or type it.' },
      { say: 'Watch for one trap. Je ne pense pas que… changes the verb after it. I will tell you why in lesson 4, so keep the phrase and wait.' },
    ],
    recap: [
      'Open an opinion with je pense que, je crois que, je trouve que, à mon avis or selon moi, then an ordinary verb.',
      'Ask for one: Qu’est-ce que tu en penses ? (tu) or Qu’en pensez-vous ? (vous).',
      'Agree: je suis d’accord, tu as raison. Disagree politely: oui, mais… / je comprends, mais… Pas du tout is blunt.',
      'Give a reason: parce que, car. Contrast: pourtant, mais. Short answers: je pense que oui, je crois que non.',
    ],
    words: [
      { term: 'l’avis', means: 'the opinion', say: 'lah-vee' },
      { term: 'à mon avis', means: 'in my opinion', say: 'ah mohN nah-vee' },
      { term: 'selon moi', means: 'according to me', say: 'suh-lohN mwah' },
      { term: 'je trouve que', means: 'I find that; I think that', say: 'zhuh troov kuh' },
      { term: 'je suis d’accord', means: 'I agree', say: 'zhuh swee dah-kohr' },
      { term: 'tu as raison', means: 'you are right', say: 'tew ah reh-zohN' },
      { term: 'tu as tort', means: 'you are wrong', say: 'tew ah tohr' },
      { term: 'pas du tout', means: 'not at all', say: 'pah dew too' },
      { term: 'ça dépend', means: 'it depends', say: 'sah day-pahN' },
      { term: 'parce que', means: 'because', say: 'pahrs-kuh' },
      { term: 'pourtant', means: 'yet; however', say: 'poor-tahN' },
      { term: 'peut-être', means: 'maybe', say: 'puh-tehtr' },
    ],
    homework: {
      deed: 'Write three opinions with reasons, and a polite disagreement',
      how: 'Choose three topics from your own life: a movie, a food, a sport. For each, write one sentence in French with an opinion opener and a reason with parce que. Then write a statement you disagree with, and answer it with je comprends, mais… and a reason. Read all of it aloud.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'fren202-2',
    title: 'The futur simple: plans and predictions',
    minutes: 13,
    goals: [
      'Form the futur simple of regular verbs from the infinitive',
      'Use the irregular future stems of the most common verbs',
      'Use the future after quand and dès que, and choose it over aller + infinitive',
    ],
    steps: [
      {
        say: 'Bonjour. You can say what you think. Now say what will happen. You know aller plus an infinitive for the near future. This tense goes further.',
        board: {
          title: 'FREN 202 · Lesson 2: The futur simple',
          lines: [
            'The infinitive + the endings of avoir',
            'The irregular stems',
            'Quand and dès que with the future',
            'Promises and predictions',
          ],
        },
      },
      { say: 'The good news: the futur simple is easy to build. You start from the whole infinitive, and you add six endings. No stem to find.' },
      {
        say: 'The endings are the present of avoir, except that nous and vous lose the av-. You already know them.',
        board: {
          title: 'The futur simple of parler',
          lines: [
            'je parlerai       nous parlerons',
            'tu parleras       vous parlerez',
            'il / elle / on parlera',
            'ils / elles parleront',
            'infinitive + ai, as, a, ons, ez, ont',
          ],
        },
      },
      { say: 'Verbs in -re lose their final e first. Prendre becomes je prendrai, and vendre becomes je vendrai. Verbs in -ir just add the endings: je finirai.' },
      { phrase: { text: 'Demain, je travaillerai à la maison.', say: 'duh-maN, zhuh trah-vah-yuh-ray ah lah meh-zohN', means: 'Tomorrow, I will work at home.' } },
      { say: 'Say it as people do. The middle e often disappears: pahr-luh-ray becomes pahr-lray. What matters is the clear ay at the end of je parlerai.' },
      { phrase: { text: 'Nous partirons la semaine prochaine.', say: 'noo pahr-tee-rohN lah suh-mehn proh-shehn', means: 'We will leave next week.' } },
      { speak: { text: 'Nous partirons la semaine prochaine.', say: 'noo pahr-tee-rohN lah suh-mehn proh-shehn', means: 'We will leave next week.' } },
      {
        say: 'A handful of the most useful verbs have irregular stems. The endings never change. Learn the stems and you have the verbs.',
        board: {
          title: 'Irregular stems',
          lines: [
            'être → ser- · avoir → aur- · aller → ir-',
            'faire → fer- · pouvoir → pourr- · voir → verr-',
            'venir → viendr- · vouloir → voudr-',
            'devoir → devr- · savoir → saur-',
            'il y a → il y aura · il faut → il faudra',
          ],
        },
      },
      { phrase: { text: 'Demain, il fera beau.', say: 'duh-maN, eel fuh-rah boh', means: 'Tomorrow the weather will be nice.' } },
      { speak: { text: 'Je serai là à huit heures.', say: 'zhuh suh-ray lah ah wee tuhr', means: 'I will be there at eight.' } },
      {
        check: {
          ask: 'You will go to Paris next week. Which sentence uses the futur simple?',
          replies: ['La semaine prochaine, j’allerai à Paris.', 'La semaine prochaine, j’irai à Paris.', 'La semaine prochaine, je vais à Paris.'],
          right: 1,
          why: 'Aller has the irregular stem ir-, so j’irai. J’allerai does not exist. Je vais à Paris is the present: people do say it, but it is not the futur simple.',
        },
      },
      { say: 'Check the stems before you write. Aller is j’irai, never j’allerai. Faire is je ferai, never je ferrai. Say them aloud until they feel natural.' },
      {
        check: {
          ask: 'Which sentence says “They will be happy”?',
          replies: ['Ils étaient contents.', 'Ils seront contents.', 'Ils sont été contents.'],
          right: 1,
          why: 'Être has the irregular future stem ser-, so ils seront. Ils étaient is the imparfait, and the third is not a French verb form.',
        },
      },
      {
        say: 'Time words go with the future. The big difference comes after quand and dès que: French uses the future where English says “when I arrive.”',
        board: {
          title: 'Time words and quand',
          lines: [
            'demain · après-demain · bientôt · plus tard',
            'la semaine prochaine · l’année prochaine',
            'dans deux jours (in two days)',
            'Quand je serai grand, je serai médecin.',
            'Je t’appellerai dès que j’arriverai.',
          ],
        },
      },
      { phrase: { text: 'Je t’appellerai dès que j’arriverai.', say: 'zhuh tah-pehl-ray deh kuh zhah-ree-vuh-ray', means: 'I will call you as soon as I arrive.' } },
      { say: 'In French you say: as soon as I will arrive. Both verbs take the future. The same goes for quand, lorsque and aussitôt que.' },
      { say: 'Which future? In speech, aller plus infinitive is more common: je vais travailler. The futur simple suits promises, predictions and writing.' },
      { say: 'Some -er verbs change spelling. Acheter gives j’achèterai, appeler gives j’appellerai: an open eh in the stem, ah-sheh-tray, ah-pehl-ray.' },
      {
        lab: {
          title: 'Monsieur Lucien’s almanac',
          at: 1,
          intro: 'Come over to the bookstall. Monsieur Lucien has an old almanac on the lid of his box, and he reads out its predictions.',
          steps: [
            { do: 'Hear the forecast', see: '“Demain, il fera beau. Samedi, il pleuvra. La semaine prochaine, il y aura du vent.” Three predictions, all in the futur simple.' },
            {
              do: 'Look at “fera”',
              ask: 'Which infinitive does fera come from?',
              replies: ['être', 'faire', 'fer'],
              right: 1,
              why: 'Faire has the irregular future stem fer-, so il fera. Être would be il sera.',
            },
            {
              do: 'Hear his promise',
              ask: 'He says he will bring you a book tomorrow. Which sentence is that?',
              replies: ['Je t’apportais le livre demain.', 'Je t’ai apporté le livre demain.', 'Je t’apporterai le livre demain.'],
              right: 2,
              why: 'A promise about tomorrow is the future: j’apporterai, the infinitive plus -ai. The others are the imparfait and the passé composé.',
            },
            { do: 'Make a prediction yourself', see: 'Lucien raises an eyebrow and taps the almanac: “Et vous ? Qu’est-ce qu’il y aura demain ?” Say a sentence with the futur simple: “Demain, il y aura…”' },
          ],
          record: 'Write three predictions for next week in French, with the futur simple.',
          after: 'Très bien. Predictions, promises and plans: all with the same six endings.',
        },
      },
      { translate: { ask: 'Write in French, with the futur simple: Tomorrow I will call you.', accept: ['Demain, je t’appellerai.', 'demain je t’appellerai', 'je t’appellerai demain', 'demain, je vous appellerai', 'demain je vous appellerai', 'je vous appellerai demain', 'demain, je te téléphonerai', 'demain je te téléphonerai', 'je te téléphonerai demain', 'demain, je vous téléphonerai', 'demain je vous téléphonerai', 'je vous téléphonerai demain'], hint: 'Demain, je t’appel… (futur)' } },
      { translate: { ask: 'Write in French: We will be in Paris next week.', accept: ['Nous serons à Paris la semaine prochaine.', 'la semaine prochaine, nous serons à paris', 'la semaine prochaine nous serons à paris', 'on sera à paris la semaine prochaine', 'la semaine prochaine, on sera à paris'], hint: 'Nous ser… à Paris …' } },
      { speak: { text: 'Il y aura du soleil.', say: 'eel ee oh-rah dew soh-lehy', means: 'There will be sunshine.' } },
      {
        listen: {
          text: 'Il fera chaud demain.',
          ask: 'What is the forecast?',
          replies: ['It will be hot tomorrow.', 'It was hot yesterday.', 'It is hot today.'],
          right: 0,
          why: 'Fera is the future of faire, and demain means tomorrow: it will be hot. The ending -a on fera is the mark of il in the future.',
        },
      },
      {
        explain: {
          ask: 'Explain how you build the futur simple, and when you use it after quand.',
          look: ['infinitive', 'ai', 'quand'],
          model: 'Take the infinitive and add -ai, -as, -a, -ons, -ez, -ont. A few verbs have irregular stems, such as ir-, fer- and ser-. After quand and dès que, French also uses the future.',
        },
      },
      { pause: 'Des questions ? Ask about a stem or about quand. Hold V to talk, or type it.' },
      { say: 'Next, a cousin of this tense. It uses the same stems, with the endings of the imparfait. It makes you polite.' },
    ],
    recap: [
      'The futur simple: the infinitive plus -ai, -as, -a, -ons, -ez, -ont. In -re verbs the e drops: je prendrai.',
      'Irregular stems: ser-, aur-, ir-, fer-, pourr-, verr-, viendr-, voudr-, devr-, saur-. The endings stay the same.',
      'After quand and dès que, French uses the future: je t’appellerai dès que j’arriverai.',
      'In speech, aller plus an infinitive is common. The futur simple suits promises, predictions and writing.',
    ],
    words: [
      { term: 'demain', means: 'tomorrow', say: 'duh-maN' },
      { term: 'après-demain', means: 'the day after tomorrow', say: 'ah-preh duh-maN' },
      { term: 'bientôt', means: 'soon', say: 'byaN-toh' },
      { term: 'plus tard', means: 'later', say: 'plew tahr' },
      { term: 'la semaine prochaine', means: 'next week', say: 'lah suh-mehn proh-shehn' },
      { term: 'l’année prochaine', means: 'next year', say: 'lah-nay proh-shehn' },
      { term: 'dans deux jours', means: 'in two days', say: 'dahN duh zhoor' },
      { term: 'dès que', means: 'as soon as', say: 'deh kuh' },
      { term: 'je serai', means: 'I will be', say: 'zhuh suh-ray' },
      { term: 'j’irai', means: 'I will go', say: 'zhee-ray' },
      { term: 'il fera', means: 'it will be (weather); he will do', say: 'eel fuh-rah' },
      { term: 'il y aura', means: 'there will be', say: 'eel ee oh-rah' },
    ],
    homework: {
      deed: 'Write your plans for the next ten years in French',
      how: 'Write eight sentences in the futur simple about your life in ten years: where you will live, what you will do, who you will be with. Include at least two irregular verbs (être, avoir, aller, faire) and one sentence with quand. Then tell a friend one of them, or say them all aloud.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'fren202-3',
    title: 'Je voudrais, j’aimerais: the conditional and si',
    minutes: 13,
    goals: [
      'Form the conditional from the future stem and the imparfait endings',
      'Make polite requests and give advice with the conditional',
      'Build si sentences: si + present with the future, si + imparfait with the conditional',
    ],
    steps: [
      {
        say: 'Bonjour. You have met the conditional already, in every café: je voudrais. Today you learn where it comes from and how to use it everywhere.',
        board: {
          title: 'FREN 202 · Lesson 3: Je voudrais, j’aimerais',
          lines: [
            'The conditional: stem + imparfait endings',
            'Polite requests and wishes',
            'Advice: tu devrais, à ta place',
            'Si sentences',
          ],
        },
      },
      { say: 'It has two main jobs. It softens a request, and it talks about what would happen in an imagined situation.' },
      {
        say: 'You know both pieces already. Take the stem of the future, the same one, and add the endings of the imparfait.',
        board: {
          title: 'The conditional of parler',
          lines: [
            'je parlerais      nous parlerions',
            'tu parlerais      vous parleriez',
            'il / elle / on parlerait',
            'ils / elles parleraient',
            'future stem + ais, ais, ait, ions, iez, aient',
          ],
        },
      },
      { say: 'The stems are the future’s: ser-, aur-, ir-, fer-, pourr-, voudr-. So je voudrais is voudr- plus ais, and j’irais is ir- plus ais.' },
      { say: 'In careful speech, the future ends on ay (je parlerai), the conditional on eh (je parlerais). Many people blur them, so listen to context.' },
      { phrase: { text: 'Je voudrais un café, s’il vous plaît.', say: 'zhuh voo-dreh uhN kah-fay, seel voo pleh', means: 'I would like a coffee, please.' } },
      {
        say: 'For polite requests, the conditional is the standard tool. It is softer than the present, and you will hear it all day.',
        board: {
          title: 'Polite requests and wishes',
          lines: [
            'Je voudrais… · J’aimerais…  (I would like…)',
            'Pourriez-vous m’aider ?  (vous)',
            'Pourrais-tu m’aider ?  (tu)',
            'Est-ce que je pourrais… ?  (could I…?)',
          ],
        },
      },
      { phrase: { text: 'Pourriez-vous m’aider, s’il vous plaît ?', say: 'poo-ryay-voo meh-day, seel voo pleh', means: 'Could you help me, please?' } },
      { phrase: { text: 'J’aimerais réserver une table.', say: 'zheh-muh-reh ray-zehr-vay ewn tahbl', means: 'I would like to book a table.' } },
      { speak: { text: 'Je voudrais un café, s’il vous plaît.', say: 'zhuh voo-dreh uhN kah-fay, seel voo pleh', means: 'I would like a coffee, please.' } },
      { speak: { text: 'J’aimerais réserver une table.', say: 'zheh-muh-reh ray-zehr-vay ewn tahbl', means: 'I would like to book a table.' } },
      { say: 'Advice uses it too. Tu devrais dormir means you should sleep. And the favorite: à ta place, je dirais la vérité. In your place, I would…' },
      {
        check: {
          ask: 'You are at a hotel desk and need help. Which sentence is the most polite?',
          replies: ['Aidez-moi.', 'Je veux de l’aide.', 'Pourriez-vous m’aider, s’il vous plaît ?'],
          right: 2,
          why: 'Pourriez-vous is the conditional of pouvoir, with vous. It turns a command into a question, which is exactly what politeness needs.',
        },
      },
      {
        say: 'Now si. There are two kinds of si sentence, and each has its own pair of tenses. Never mix them up.',
        board: {
          title: 'Si sentences',
          lines: [
            'Real: si + présent → futur',
            '   S’il pleut, je resterai à la maison.',
            'Imagined: si + imparfait → conditionnel',
            '   Si j’avais le temps, je voyagerais.',
          ],
        },
      },
      { say: 'The golden rule: the conditional never follows si meaning if. Si j’avais, never si j’aurais. Si takes the imparfait, the other half the conditional.' },
      {
        check: {
          ask: 'Complete: “Si nous ___ plus de temps, nous irions au musée.”',
          replies: ['aurons', 'aurions', 'avions'],
          right: 2,
          why: 'After si, an imagined situation takes the imparfait: si nous avions. Aurions is the conditional, which never follows si, and aurons is the future.',
        },
      },
      { say: 'And a small spelling rule: si before il or ils becomes s’il, s’ils. Before elle it stays: si elle veut. Si je stays si je.' },
      { phrase: { text: 'Si j’avais le temps, je voyagerais.', say: 'see zhah-veh luh tahN, zhuh vwah-yah-zhuh-reh', means: 'If I had time, I would travel.' } },
      { say: 'You will hear ce serait bien, that would be nice, and ce serait super, that would be great, all the time. They use the same stems.' },
      {
        lab: {
          title: 'If Monsieur Lucien had more room',
          at: 1,
          intro: 'Come over to the bookstall. Monsieur Lucien has a wish for his box, and you have your eye on one of his books.',
          steps: [
            { do: 'Hear his wish', see: '“Si j’avais plus de place, j’achèterais tous les livres de la rue.” He looks at the lid of the box, which is full to the hinges.' },
            {
              do: 'Look at “j’achèterais”',
              ask: 'Why is j’achèterais in the conditional?',
              replies: ['Because it is the future', 'Because the si part is in the imparfait and the wish is imagined', 'Because it is polite'],
              right: 1,
              why: 'Si plus the imparfait sets up an imagined situation, and the result takes the conditional. He does not have more room, so it is a wish.',
            },
            {
              do: 'Ask for the book',
              ask: 'Which sentence is the most polite?',
              replies: ['Je veux ce livre.', 'Je voudrais ce livre, s’il vous plaît.', 'Donnez-moi ce livre.'],
              right: 1,
              why: 'Je voudrais is the conditional, softer than je veux. The other two are blunt, and one is a command.',
            },
            {
              do: 'Hear his real plan',
              ask: 'He says: “S’il pleut demain, je ___ le stand.” Which verb fits?',
              replies: ['fermerais', 'fermerai', 'fermais'],
              right: 1,
              why: 'This is a real possibility, so si plus the present takes the future in the other half: je fermerai. Fermerais would be imagined, and fermais is the imparfait.',
            },
          ],
          record: 'Write two sentences: one real (si + present) and one imagined (si + imparfait).',
          after: 'Parfait. Real or imagined: you now know which pair of tenses to pick.',
        },
      },
      { translate: { ask: 'Write in French: I would like a glass of water, please.', accept: ['Je voudrais un verre d’eau, s’il vous plaît.', 'je voudrais un verre d’eau s’il vous plaît', 'je voudrais un verre d’eau', 'j’aimerais un verre d’eau, s’il vous plaît', 'j’aimerais un verre d’eau s’il vous plaît', 'j’aimerais un verre d’eau', 'je voudrais un verre d’eau, s’il te plaît', 'je voudrais un verre d’eau s’il te plaît', 'j’aimerais un verre d’eau, s’il te plaît', 'j’aimerais un verre d’eau s’il te plaît'], hint: 'Je voudr… un verre d’eau.' } },
      { translate: { ask: 'Write in French: If I were rich, I would buy a house.', accept: ['Si j’étais riche, j’achèterais une maison.', 'si j’étais riche j’achèterais une maison', 'si j’étais riche, j’achèterais une maison.', 'j’achèterais une maison si j’étais riche'], hint: 'Si j’ét… riche, j’achèt… une maison.' } },
      { speak: { text: 'À ta place, je dirais la vérité.', say: 'ah tah plahs, zhuh dee-reh lah vay-ree-tay', means: 'In your place, I would tell the truth.' } },
      {
        listen: {
          text: 'Si j’avais plus d’argent, j’achèterais une voiture.',
          ask: 'What did she say?',
          replies: ['If I had more money, I would buy a car.', 'When I have money, I will buy a car.', 'I bought a car with my money.'],
          right: 0,
          why: 'J’avais is the imparfait after si, and j’achèterais is the conditional: an imagined situation, if I had more money, I would buy a car.',
        },
      },
      {
        note: {
          prompt: 'In your own words: how do you build the conditional, and which tenses go with si?',
          example: 'Future stem plus -ais, -ais, -ait, -ions, -iez, -aient. Si + présent → futur; si + imparfait → conditionnel. Never a conditional right after si.',
        },
      },
      { pause: 'Des questions ? Ask about si, or ask me for something politely. Hold V to talk, or type it.' },
      { say: 'Next time: the mood that surprises everyone, the subjunctive. It follows the things people need, want and feel.' },
    ],
    recap: [
      'The conditional: the future stem plus the imparfait endings. Je voudrais is voudr- plus -ais.',
      'Use it for polite requests (je voudrais, pourriez-vous), wishes (j’aimerais) and advice (tu devrais, à ta place, je…).',
      'Si + présent → futur for real possibilities. Si + imparfait → conditionnel for imagined ones.',
      'The conditional never comes right after si. Si before il becomes s’il.',
    ],
    words: [
      { term: 'je voudrais', means: 'I would like', say: 'zhuh voo-dreh' },
      { term: 'j’aimerais', means: 'I would like; I would love', say: 'zheh-muh-reh' },
      { term: 'pourriez-vous', means: 'could you (formal)', say: 'poo-ryay-voo' },
      { term: 'pourrais-tu', means: 'could you (informal)', say: 'poo-reh-tew' },
      { term: 'tu devrais', means: 'you should', say: 'tew duh-vreh' },
      { term: 'à ta place', means: 'in your place', say: 'ah tah plahs' },
      { term: 'ce serait', means: 'it would be', say: 'suh suh-reh' },
      { term: 'je ferais', means: 'I would do; I would make', say: 'zhuh fuh-reh' },
      { term: 'j’irais', means: 'I would go', say: 'zhee-reh' },
      { term: 'si j’avais', means: 'if I had', say: 'see zhah-veh' },
      { term: 'si j’étais', means: 'if I were', say: 'see zhay-teh' },
      { term: 's’il pleut', means: 'if it rains', say: 'seel pluh' },
    ],
    homework: {
      deed: 'Order, ask and wish in French: five polite requests and three si sentences',
      how: 'Write five polite requests you could really make: in a café, a hotel, a shop, at the doctor’s, to a teacher. Use je voudrais, j’aimerais and pourriez-vous. Then write three si sentences: one real (si + present with the future) and two imagined (si + imparfait with the conditional). Say them aloud.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'fren202-4',
    title: 'Il faut que…: the subjunctive for needs and wishes',
    minutes: 14,
    goals: [
      'Form the present subjunctive of regular verbs and the common irregular ones',
      'Know the triggers: il faut que, je veux que, feelings and doubt',
      'Choose between the infinitive and que + subjunctive',
    ],
    steps: [
      {
        say: 'Bonjour. This is the mood that makes learners nervous, and it should not. You need a short list of triggers and a short list of forms.',
        board: {
          title: 'FREN 202 · Lesson 4: Il faut que…',
          lines: [
            'The subjunctive is a mood, not a time',
            'Formation: ils stem + endings',
            'Triggers: il faut que, je veux que, feelings',
            'Infinitive or que + subjunctive?',
          ],
        },
      },
      { say: 'Past, present and future are tenses. The subjunctive is a mood. It does not say when. It says what is needed, wanted, felt or doubted.' },
      {
        say: 'The recipe: take the ils form of the present, drop -ent, and add these endings. The word que comes before it, so you learn them together.',
        board: {
          title: 'The subjunctive of parler',
          lines: [
            'ils parlent → stem parl-',
            'que je parle       que nous parlions',
            'que tu parles      que vous parliez',
            'qu’il / qu’elle parle',
            'qu’ils / qu’elles parlent',
          ],
        },
      },
      { say: 'Good news for your ear. For -er verbs, the singular and ils forms sound like the present. And nous and vous match the imparfait: parlions, parliez.' },
      {
        say: 'Verbs in -ir and -re follow the same recipe. Partir gives que je parte, finir gives que je finisse, and prendre gives que je prenne.',
        board: {
          title: 'The same recipe',
          lines: [
            'partir: ils partent → que je parte',
            'finir: ils finissent → que je finisse',
            'vendre: ils vendent → que je vende',
            'prendre: que je prenne · venir: que je vienne',
          ],
        },
      },
      { say: 'One catch: prendre and venir go back to the nous stem for nous and vous. Que nous prenions and que vous veniez, not prennions or viennions.' },
      {
        say: 'And what triggers it? These expressions are your cue. After any of them, think: que, then the subjunctive.',
        board: {
          title: 'The triggers',
          lines: [
            'Need: il faut que · il vaut mieux que',
            'Wish: je veux que · je voudrais que · j’aimerais que',
            'Feeling: je suis content(e) que · j’ai peur que',
            'Doubt: je ne pense pas que · je doute que',
          ],
        },
      },
      { phrase: { text: 'Il faut que je parte.', say: 'eel foh kuh zhuh pahrt', means: 'I have to leave. (It is necessary that I leave.)' } },
      { phrase: { text: 'Il faut que tu fasses tes devoirs.', say: 'eel foh kuh tew fahs tay duh-vwahr', means: 'You have to do your homework.' } },
      { phrase: { text: 'Je veux que tu viennes.', say: 'zhuh vuh kuh tew vyehn', means: 'I want you to come.' } },
      { speak: { text: 'Il faut que je parte.', say: 'eel foh kuh zhuh pahrt', means: 'I have to leave.' } },
      { speak: { text: 'Il faut que tu fasses tes devoirs.', say: 'eel foh kuh tew fahs tay duh-vwahr', means: 'You have to do your homework.' } },
      { say: 'Say it aloud with a rhythm: il faut que, then the person, then the verb. The phrase il faut que is a doorway you walk through every time.' },
      {
        say: 'A handful of verbs are irregular, and they are the ones you use most. Learn these stems once.',
        board: {
          title: 'Irregular subjunctives',
          lines: [
            'être: sois, sois, soit, soyons, soyez, soient',
            'avoir: aie, aies, ait, ayons, ayez, aient',
            'aller: aille, ailles, aille, allions, alliez, aillent',
            'faire: fasse · pouvoir: puisse · savoir: sache',
          ],
        },
      },
      { phrase: { text: 'Je suis content que tu sois là.', say: 'zhuh swee kohN-tahN kuh tew swah lah', means: 'I’m glad you are here.' } },
      {
        check: {
          ask: 'Complete: “Il faut que nous ___ à la gare à huit heures.” (être)',
          replies: ['sommes', 'soyons', 'serons'],
          right: 1,
          why: 'Il faut que needs the subjunctive, and the subjunctive of être for nous is soyons. Sommes is the present, and serons is the future.',
        },
      },
      {
        say: 'One more rule. For wishes, the same subject takes the infinitive; a new one takes que and the subjunctive. Je veux partir, but je veux que tu partes.',
        board: {
          title: 'Infinitive or subjunctive?',
          lines: [
            'Same subject: Je veux partir.',
            'Different subject: Je veux que tu partes.',
            'In general: Il faut manger.',
            'This person: Il faut que je mange.',
          ],
        },
      },
      {
        check: {
          ask: 'Which sentence is correct?',
          replies: ['Je veux que tu viens.', 'Je veux que tu viennes.', 'Je veux venir que tu.'],
          right: 1,
          why: 'Je veux que needs the subjunctive: que tu viennes, from the ils form viennent. Tu viens is the present, and the last is not French word order.',
        },
      },
      { say: 'Remember the trap from lesson 1. Je pense qu’il a raison is the ordinary present. Je ne pense pas qu’il ait raison takes the subjunctive.' },
      { say: 'Later you will meet pour que (so that) and bien que (although). They call for the subjunctive too. The same recipe works.' },
      {
        lab: {
          title: 'Maëlle’s stew',
          at: 2,
          intro: 'Come to the dinner table. Maëlle has brought out a stew, and she has strong views about what you must do with it.',
          steps: [
            { do: 'Hear her insist', see: '“Il faut que tu goûtes ce plat ! Je veux que tu me dises ton avis.” She pushes the pot toward you. Two triggers, two subjunctives.' },
            {
              do: 'Look at “goûtes”',
              ask: 'Which infinitive does goûtes come from?',
              replies: ['goûter', 'goûtir', 'avoir'],
              right: 0,
              why: 'Goûter, to taste. It is an -er verb, so que tu goûtes looks like the present, and it is the subjunctive because of il faut que.',
            },
            {
              do: 'Reach for the bread',
              ask: 'Which sentence says “I have to take some bread”?',
              replies: ['Il faut que je prends du pain.', 'Il faut que je prenne du pain.', 'Il faut que je prendre du pain.'],
              right: 1,
              why: 'Il faut que needs the subjunctive: que je prenne. Prends is the present, and prendre is the infinitive. Neither belongs after que.',
            },
            {
              do: 'Hear her doubt',
              ask: 'Maëlle says: “Je ne pense pas que tu ___ raison.” Which verb fits?',
              replies: ['as', 'aies', 'avais'],
              right: 1,
              why: 'Je ne pense pas que expresses doubt, so the subjunctive follows: que tu aies. As is the present, and avais the imparfait.',
            },
          ],
          record: 'Write three sentences in French that start with il faut que and three with je veux que.',
          after: 'Excellent. The stew was good, and so was your French.',
        },
      },
      { translate: { ask: 'Write in French: I have to leave.', accept: ['Il faut que je parte.', 'je dois partir', 'il faut que je m’en aille', 'il faut que j’y aille', 'je dois m’en aller', 'je dois y aller'], hint: 'Il faut que je … (partir)' } },
      { translate: { ask: 'Write in French: I want you to come.', accept: ['Je veux que tu viennes.', 'je veux que vous veniez'], hint: 'Je veux que tu vienn…' } },
      { speak: { text: 'Je veux que tu viennes.', say: 'zhuh vuh kuh tew vyehn', means: 'I want you to come.' } },
      {
        listen: {
          text: 'Il faut que vous finissiez avant midi.',
          ask: 'What did she say?',
          replies: ['You have to finish before noon.', 'You finished at noon.', 'You will finish after noon.'],
          right: 0,
          why: 'Il faut que plus the subjunctive finissiez means you have to finish. Avant midi means before noon.',
        },
      },
      {
        explain: {
          ask: 'Explain how you form the present subjunctive, and name two things that trigger it.',
          look: ['ils', 'que', 'il faut'],
          model: 'Take the ils form of the present, drop -ent, and add -e, -es, -e, -ions, -iez, -ent. It follows il faut que, je veux que, feelings and doubt. Être, avoir, aller and faire are irregular.',
        },
      },
      { pause: 'Des questions ? Ask about a trigger or a form. Hold V to talk, or type it.' },
      { say: 'You can now give an opinion, make plans, ask politely and say what must be done. That is a person who can hold a conversation.' },
    ],
    recap: [
      'The present subjunctive: the ils stem plus -e, -es, -e, -ions, -iez, -ent, after que: il faut que je parte.',
      'Irregular: être (sois), avoir (aie), aller (aille), faire (fasse), pouvoir (puisse), savoir (sache); prendre gives prenne, venir vienne.',
      'Triggers: il faut que, il vaut mieux que, je veux que, je voudrais que, feelings (content, peur) and doubt (je ne pense pas que).',
      'Same subject: infinitive (je veux partir). Different subject: que + subjunctive (je veux que tu partes).',
    ],
    words: [
      { term: 'il faut que', means: 'it is necessary that; you must', say: 'eel foh kuh' },
      { term: 'il vaut mieux que', means: 'it is better that', say: 'eel voh myuh kuh' },
      { term: 'je veux que', means: 'I want (someone) to', say: 'zhuh vuh kuh' },
      { term: 'je voudrais que', means: 'I would like (someone) to', say: 'zhuh voo-dreh kuh' },
      { term: 'je suis content(e) que', means: 'I am glad that', say: 'zhuh swee kohN-tahN kuh' },
      { term: 'j’ai peur que', means: 'I am afraid that', say: 'zhay puhr kuh' },
      { term: 'je doute que', means: 'I doubt that', say: 'zhuh doot kuh' },
      { term: 'que je sois', means: 'that I be', say: 'kuh zhuh swah' },
      { term: 'que tu aies', means: 'that you have', say: 'kuh tew eh' },
      { term: 'que nous allions', means: 'that we go', say: 'kuh noo zah-lyohN' },
      { term: 'que je fasse', means: 'that I do', say: 'kuh zhuh fahs' },
      { term: 'pour que', means: 'so that', say: 'poor kuh' },
    ],
    homework: {
      deed: 'Write a list of what you need to do this week with il faut que',
      how: 'Write six sentences about your real week: what you have to do (il faut que je…), what you want someone else to do (je veux que mon ami…) and how you feel about something (je suis content(e) que…). Look up each verb’s subjunctive form in a conjugation table. Then say all six aloud.',
      link: 'https://www.wordreference.com/conj/frverbs.aspx',
    },
  },
];

export const EXAM = [
  {
    ask: 'You disagree with a friend but want to stay polite. Which reply fits best?',
    replies: ['Tu as tort.', 'Pas du tout !', 'Je comprends, mais je ne suis pas d’accord.', 'Tu as raison, mais non.'],
    right: 2,
    why: 'Je comprends, mais… acknowledges the other person before you disagree. Tu as tort and pas du tout are blunt, and the last one contradicts itself.',
  },
  {
    ask: 'Which sentence is correct?',
    replies: ['Je pense qu’il a raison.', 'Je pense qu’il ait raison.', 'Je pense qu’il avoir raison.', 'Je pense qu’il aie raison.'],
    right: 0,
    why: 'After je pense que, an ordinary affirmative opinion takes the present: il a raison. The subjunctive appears when the opinion is negated: je ne pense pas qu’il ait raison.',
  },
  {
    ask: 'Complete: “Demain, nous ___ le travail.” (finir)',
    replies: ['finissons', 'finirions', 'finirez', 'finirons'],
    right: 3,
    why: 'The futur simple is the infinitive plus -ons for nous: finirons. Finirions is the conditional, and finirez is for vous.',
  },
  {
    ask: 'Complete: “Demain, il ___ beau.” (faire)',
    replies: ['faira', 'fera', 'ferait', 'fait'],
    right: 1,
    why: 'Faire has the irregular future stem fer-, so il fera. Faira does not exist, ferait is the conditional, and fait is the present.',
  },
  {
    ask: 'Complete: “Quand je ___ grand, je serai médecin.”',
    replies: ['suis', 'étais', 'serai', 'sois'],
    right: 2,
    why: 'After quand, French uses the future when the action has not happened yet: quand je serai grand. English says “when I am grown up.”',
  },
  {
    ask: 'Which request is the most polite?',
    replies: ['Pourriez-vous m’aider ?', 'Aidez-moi.', 'Aide-moi !', 'Je veux de l’aide.'],
    right: 0,
    why: 'Pourriez-vous is the conditional of pouvoir. It makes the request a polite question. The others are direct, and je veux is a demand.',
  },
  {
    ask: 'Complete: “Si j’avais le temps, je ___.” (voyager)',
    replies: ['voyagerai', 'voyageais', 'voyage', 'voyagerais'],
    right: 3,
    why: 'Si plus the imparfait asks for the conditional in the other half: je voyagerais, an imagined situation. Voyagerai is the future.',
  },
  {
    ask: 'Complete: “S’il pleut demain, nous ___ à la maison.” (rester)',
    replies: ['resterions', 'resterons', 'restions', 'resteraient'],
    right: 1,
    why: 'S’il pleut is a real possibility: si plus the present, then the future: nous resterons. Resterions would be for an imagined situation.',
  },
  {
    ask: 'Complete: “Il faut que tu ___ ton travail.” (finir)',
    replies: ['finis', 'finiras', 'finisses', 'finir'],
    right: 2,
    why: 'Il faut que needs the subjunctive. The ils form finissent gives the stem finiss-, so que tu finisses. Finis is the present, and finiras the future.',
  },
  {
    ask: 'Complete: “Je suis content que vous ___ ici.”',
    replies: ['soyez', 'êtes', 'serez', 'étiez'],
    right: 0,
    why: 'A feeling about something calls for the subjunctive: que vous soyez. Êtes is the present, serez the future, and étiez the imparfait.',
  },
];
