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
  {
    "id": "fren202-5",
    "title": "Arguing both sides: a shape for your opinion",
    "minutes": 13,
    "goals": [
      "Build a short argument: opinion, two reasons, an example, a conclusion",
      "Order and contrast ideas with d’abord, ensuite and en revanche",
      "Voice a doubt with je ne pense pas que and the subjunctive"
    ],
    "steps": [
      {
        "say": "Bonjour. Welcome to unit 2. Unit 1 gave you the tools. Now we use them on harder material until they feel automatic. Today: an argument with a shape.",
        "board": {
          "title": "FREN 202 · Lesson 5: Arguing both sides",
          "lines": [
            "Unit 2: Practice",
            "One opinion, two reasons, one example",
            "Words that order and contrast",
            "Doubt takes the subjunctive"
          ]
        }
      },
      {
        "say": "A French argument has a shape you can copy. Teachers, bosses and dinner guests all expect it: an opinion, two reasons, an example, and a conclusion.",
        "board": {
          "title": "The shape of an argument",
          "lines": [
            "À mon avis, … (the opinion)",
            "D’abord, … Ensuite, … (two reasons)",
            "Par exemple, … (one real case)",
            "Donc, … (the conclusion)"
          ]
        }
      },
      {
        "say": "Here is a topic: working from home, le télétravail. Listen to one worked answer first. Then you will build your own."
      },
      {
        "say": "Read this answer as a whole. Count the parts: opinion, two reasons, example, conclusion. Five sentences, all easy.",
        "board": {
          "title": "A worked answer",
          "lines": [
            "À mon avis, le télétravail est une bonne idée.",
            "D’abord, on gagne du temps, parce qu’on ne voyage pas.",
            "Ensuite, on est plus calme à la maison.",
            "Par exemple, je travaille mieux le matin chez moi.",
            "Donc je pense qu’il faut le garder."
          ]
        }
      },
      {
        "say": "Notice how short each sentence is. Nobody expects a long, fancy argument. A clear short one wins, and it is easy to say aloud at a dinner table."
      },
      {
        "phrase": {
          "text": "À mon avis, le télétravail est une bonne idée.",
          "say": "ah mohN nah-vee, luh tay-lay-trah-vahy eh tewn bohn ee-day",
          "means": "In my opinion, working from home is a good idea."
        }
      },
      {
        "phrase": {
          "text": "D’abord, on gagne du temps.",
          "say": "dah-bohr, ohN gahn-yuh dew tahN",
          "means": "First, we save time."
        }
      },
      {
        "speak": {
          "text": "D’abord, on gagne du temps.",
          "say": "dah-bohr, ohN gahn-yuh dew tahN",
          "means": "First, we save time."
        }
      },
      {
        "phrase": {
          "text": "Ensuite, on est plus calme à la maison.",
          "say": "ahN-sweet, ohN neh plew kahlm ah lah meh-zohN",
          "means": "Next, it is calmer at home."
        }
      },
      {
        "speak": {
          "text": "Par exemple, je travaille mieux le matin.",
          "say": "pahr ehg-zahNpl, zhuh trah-vahy myuh luh mah-taN",
          "means": "For example, I work better in the morning."
        }
      },
      {
        "say": "The example is the part people skip. Use your own life: par exemple, hier, j’ai… You know hier and the passé composé from FREN 201."
      },
      {
        "say": "Now a skill that makes you sound thoughtful: admitting a weakness in your own side. En revanche means on the other hand.",
        "board": {
          "title": "Contrast words",
          "lines": [
            "en revanche: on the other hand",
            "pourtant · cependant: yet, however",
            "d’ailleurs: besides, by the way",
            "quand même: all the same"
          ]
        }
      },
      {
        "phrase": {
          "text": "En revanche, on est parfois seul.",
          "say": "ahN ruh-vahNsh, ohN neh pahr-fwah suhl",
          "means": "On the other hand, you are sometimes alone."
        }
      },
      {
        "speak": {
          "text": "En revanche, on est parfois seul.",
          "say": "ahN ruh-vahNsh, ohN neh pahr-fwah suhl",
          "means": "On the other hand, you are sometimes alone."
        }
      },
      {
        "say": "Admitting a weakness is not losing. It makes the listener trust you. The person who says c’est vrai, mais… first is usually the one people listen to."
      },
      {
        "say": "Now doubt. After je pense que, you use the ordinary present. After je ne pense pas que or je doute que, you use the subjunctive from lesson 4.",
        "board": {
          "title": "When you doubt",
          "lines": [
            "Je pense que c’est facile. (present)",
            "Je ne pense pas que ce soit facile.",
            "Je doute que ce soit facile.",
            "Doubt flips the mood: ce soit, qu’il ait"
          ]
        }
      },
      {
        "speak": {
          "text": "Je ne pense pas que ce soit facile.",
          "say": "zhuh nuh pahNs pah kuh suh swah fah-seel",
          "means": "I don’t think it is easy."
        }
      },
      {
        "say": "Que turns into qu’ before il: je ne pense pas qu’il ait raison. Ait is the subjunctive of avoir. You will hear it often."
      },
      {
        "check": {
          "ask": "A friend says “Je pense que c’est facile.” You doubt it. Which reply is right?",
          "replies": [
            "Je ne pense pas que c’est facile.",
            "Je ne pense pas que ce soit facile.",
            "Je ne pense pas que ce sera facile."
          ],
          "right": 1,
          "why": "Negated penser que asks for the subjunctive, and the subjunctive of être is ce soit. C’est and ce sera are heard in speech, but they are not what the standard rule asks."
        }
      },
      {
        "check": {
          "ask": "Which word adds a weakness to your own side?",
          "replies": [
            "donc",
            "en revanche",
            "par exemple"
          ],
          "right": 1,
          "why": "En revanche means on the other hand, so it brings in the other side. Donc brings a conclusion, and par exemple brings a case."
        }
      },
      {
        "say": "Three mistakes to catch in your own arguments. No reason after the opinion. Tu as tort too soon. And the present after je ne pense pas que."
      },
      {
        "say": "Check it with three questions. Is there an opener? Is there a reason with d’abord, ensuite or parce que? Is the mood right after any doubt?"
      },
      {
        "lab": {
          "title": "Maëlle’s dinner debate",
          "at": 2,
          "intro": "Come to the dinner table. Tonight’s topic: should children wear school uniforms? Maëlle takes a side, and you will answer her.",
          "steps": [
            {
              "do": "Hear her argument",
              "see": "“Je pense que les enfants doivent porter un uniforme. D’abord, c’est plus égalitaire. Ensuite, c’est plus simple le matin.” She waits, fork in the air."
            },
            {
              "do": "Admit a weakness first",
              "ask": "Which reply starts well and stays polite?",
              "replies": [
                "Tu as tort, point final.",
                "C’est vrai. En revanche, ce n’est pas très libre.",
                "Je ne pense pas que c’est libre."
              ],
              "right": 1,
              "why": "It gives her credit (c’est vrai), then adds your own side with en revanche. The first is blunt, and the last uses the present after a doubt."
            },
            {
              "do": "Doubt her claim",
              "ask": "Maëlle: “C’est toujours moins cher.” You doubt it. Which reply fits?",
              "replies": [
                "Je doute que ce soit toujours moins cher.",
                "Je doute que c’est toujours moins cher.",
                "Je doute que ce sera moins cher."
              ],
              "right": 0,
              "why": "Je doute que is a doubt trigger, so the subjunctive follows: ce soit. The other two use the present and the future."
            },
            {
              "do": "Hear her answer",
              "see": "Maëlle grins: “Voilà un argument ! Tu vois, avec un peu d’ordre, on peut tout dire.” With a shape, even a disagreement is a pleasure to hear."
            }
          ],
          "record": "Write a five-sentence argument in French on a topic you care about: opinion, two reasons, an example, a conclusion.",
          "after": "You gave an opinion, admitted a weakness and doubted a claim. That is real debate."
        }
      },
      {
        "translate": {
          "ask": "Write in French: I don’t think it is easy.",
          "accept": [
            "Je ne pense pas que ce soit facile.",
            "je ne crois pas que ce soit facile",
            "je ne pense pas que ça soit facile",
            "je ne trouve pas que ce soit facile"
          ],
          "hint": "Je ne pense pas que ce … facile."
        }
      },
      {
        "translate": {
          "ask": "Write in French: First, we save time.",
          "accept": [
            "D’abord, on gagne du temps.",
            "d’abord, nous gagnons du temps",
            "premièrement, on gagne du temps",
            "d’abord, on économise du temps"
          ],
          "hint": "D’abord, on … du temps."
        }
      },
      {
        "listen": {
          "text": "Je suis d’accord, mais ce n’est pas toujours facile.",
          "ask": "What does she admit?",
          "replies": [
            "That she agrees completely.",
            "That it is not always easy.",
            "That it is always easy."
          ],
          "right": 1,
          "why": "Ce n’est pas toujours facile means it is not always easy. Mais signals the but, the weakness she admits."
        }
      },
      {
        "explain": {
          "ask": "Explain the shape of a French argument, and what en revanche does in it.",
          "look": [
            "avis",
            "d’abord",
            "en revanche"
          ],
          "model": "It runs: opinion (à mon avis), two reasons (d’abord, ensuite), an example (par exemple) and a conclusion (donc). En revanche admits a weakness of your own side, on the other hand."
        }
      },
      {
        "pause": "Des questions ? Ask about any word, or give me your opinion on something. Hold V to talk, or type it."
      },
      {
        "say": "Last point. Say your argument, do not read it. Five short sentences take about forty seconds. Time yourself when you do the homework."
      }
    ],
    "recap": [
      "An argument: opinion, two reasons (d’abord, ensuite), an example (par exemple), a conclusion (donc).",
      "En revanche, pourtant and cependant contrast. Admitting a weakness makes you sound thoughtful.",
      "Je ne pense pas que and je doute que take the subjunctive: ce soit, qu’il ait.",
      "Check your argument: an opener, a reason, the right mood after each doubt."
    ],
    "words": [
      {
        "term": "d’abord",
        "means": "first, at first",
        "say": "dah-bohr"
      },
      {
        "term": "ensuite",
        "means": "next, then",
        "say": "ahN-sweet"
      },
      {
        "term": "enfin",
        "means": "finally",
        "say": "ahN-faN"
      },
      {
        "term": "par exemple",
        "means": "for example",
        "say": "pahr ehg-zahNpl"
      },
      {
        "term": "en revanche",
        "means": "on the other hand",
        "say": "ahN ruh-vahNsh"
      },
      {
        "term": "cependant",
        "means": "however",
        "say": "suh-pahN-dahN"
      },
      {
        "term": "d’ailleurs",
        "means": "besides",
        "say": "dah-yuhr"
      },
      {
        "term": "le télétravail",
        "means": "working from home",
        "say": "luh tay-lay-trah-vahy"
      },
      {
        "term": "donc",
        "means": "so, therefore",
        "say": "dohNk"
      },
      {
        "term": "un exemple",
        "means": "an example",
        "say": "uhN nehg-zahNpl"
      }
    ],
    "homework": {
      "deed": "Write a five-sentence argument in French and read it aloud",
      "how": "1. Pick a topic you care about, such as a sport, school hours or social media.\n2. Write five sentences: an opinion, d’abord, ensuite, par exemple and donc.\n3. Add one sentence with en revanche that admits a weakness.\n4. Check each doubt: after je ne pense pas que, did you use the subjunctive?\n5. Read it aloud and record it on your phone. Keep the text and the recording.",
      "link": "https://www.wordreference.com/"
    }
  },
  {
    "id": "fren202-6",
    "title": "The futur simple in practice: forecasts and plans",
    "minutes": 12,
    "goals": [
      "Say the irregular future stems without hesitation",
      "Use quand, dès que and si with the right tense",
      "Write a forecast and a schedule in the futur simple"
    ],
    "steps": [
      {
        "say": "Bonjour. Today you practice. We drill the stems that trip people, then use them in forecasts, schedules and promises.",
        "board": {
          "title": "FREN 202 · Lesson 6: Futur simple, in practice",
          "lines": [
            "Drill: the irregular stems",
            "Quand and dès que",
            "Si + present, then the future",
            "A forecast and a schedule"
          ]
        }
      },
      {
        "say": "Cover the board in your head and say each form. The stems are the tricky part. The endings never change.",
        "board": {
          "title": "Drill: the stems",
          "lines": [
            "je serai · j’aurai · j’irai · je ferai",
            "je pourrai · je verrai · je viendrai",
            "je voudrai · je devrai · je saurai",
            "il y aura · il faudra · il pleuvra"
          ]
        }
      },
      {
        "say": "Say them in a row, three times. Slow first, then fast. The trap is spelling: ferai has one r, and j’irai has no l, so never j’allerai."
      },
      {
        "phrase": {
          "text": "Demain, il fera beau et nous irons à la plage.",
          "say": "duh-maN, eel fuh-rah boh ay noo zee-rohN ah lah plahzh",
          "means": "Tomorrow it will be nice and we will go to the beach."
        }
      },
      {
        "speak": {
          "text": "Demain, il fera beau et nous irons à la plage.",
          "say": "duh-maN, eel fuh-rah boh ay noo zee-rohN ah lah plahzh",
          "means": "Tomorrow it will be nice and we will go to the beach."
        }
      },
      {
        "say": "The future and the conditional share stems: je serai and je serais, j’irai and j’irais. Learn a stem once and you have two tenses."
      },
      {
        "say": "Time words go with the future: demain, la semaine prochaine, bientôt, plus tard. They tell the listener when."
      },
      {
        "say": "Now a big difference from English. After quand and dès que, French uses the future when the action is still ahead of you. English says the present.",
        "board": {
          "title": "Quand and dès que",
          "lines": [
            "English: when I am there, I call you.",
            "French: quand je serai là, je t’appellerai.",
            "Dès qu’il arrivera, nous mangerons.",
            "The future in both parts: it has not happened yet"
          ]
        }
      },
      {
        "phrase": {
          "text": "Quand je serai là, je t’appellerai.",
          "say": "kahN zhuh suh-ray lah, zhuh tah-pehl-uh-ray",
          "means": "When I am there, I will call you."
        }
      },
      {
        "say": "Both halves are in the future. English hides this: we say when I am there, I will call. French says both parts out loud."
      },
      {
        "speak": {
          "text": "Quand je serai là, je t’appellerai.",
          "say": "kahN zhuh suh-ray lah, zhuh tah-pehl-uh-ray",
          "means": "When I am there, I will call you."
        }
      },
      {
        "phrase": {
          "text": "Dès qu’il arrivera, nous mangerons.",
          "say": "deh keel ah-ree-vuh-rah, noo mahN-zhuh-rohN",
          "means": "As soon as he arrives, we will eat."
        }
      },
      {
        "say": "But si is different. After si, never use the future. If it rains, s’il pleut, then the future in the main part. English works the same way here.",
        "board": {
          "title": "Si sentences, the real ones",
          "lines": [
            "Si + present → future",
            "S’il pleut, nous resterons à la maison.",
            "Si tu viens, je cuisinerai.",
            "Never: si + future (si il pleuvra)"
          ]
        }
      },
      {
        "check": {
          "ask": "Complete: “S’il ___ demain, nous resterons à la maison.” (pleuvoir)",
          "replies": [
            "pleuvra",
            "pleut",
            "pleuvrait"
          ],
          "right": 1,
          "why": "After si, use the present: s’il pleut. The future comes in the main part: nous resterons."
        }
      },
      {
        "say": "Careful: si also means yes, answering a negative question. Tu n’as pas faim ? Si, j’ai faim. Context tells you which si you have."
      },
      {
        "check": {
          "ask": "Which sentence is correct?",
          "replies": [
            "Quand je suis à Paris, je visiterai le Louvre.",
            "Quand je serais à Paris, je visiterai le Louvre.",
            "Quand je serai à Paris, je visiterai le Louvre."
          ],
          "right": 2,
          "why": "The visit is still ahead, so quand takes the future: quand je serai. Je suis is the present, and je serais is the conditional."
        }
      },
      {
        "say": "Forecasters, managers and parents use this tense all day. Demain matin, il y aura du brouillard. L’après-midi, le soleil reviendra."
      },
      {
        "phrase": {
          "text": "Il y aura du brouillard demain matin.",
          "say": "eel ee oh-rah dew broo-yahr duh-maN mah-taN",
          "means": "There will be fog tomorrow morning."
        }
      },
      {
        "speak": {
          "text": "Je viendrai dès que je pourrai.",
          "say": "zhuh vyaN-dray deh kuh zhuh poo-ray",
          "means": "I will come as soon as I can."
        }
      },
      {
        "say": "Try a forecast yourself. Fog in the morning, sun at noon, rain tonight. Demain matin, il y aura du brouillard. À midi, il fera… Ce soir, il pleuvra."
      },
      {
        "say": "Mistakes people really make: j’allerai, ferrai with two r’s, and a present after quand about the future. Reread your own sentences for these three."
      },
      {
        "translate": {
          "ask": "Write in French: Tomorrow I will go to the market.",
          "accept": [
            "Demain, j’irai au marché.",
            "demain j’irai au marché",
            "demain, je vais au marché"
          ],
          "hint": "Demain, j’… au marché."
        }
      },
      {
        "translate": {
          "ask": "Write in French: When I have time, I will call you.",
          "accept": [
            "Quand j’aurai le temps, je t’appellerai.",
            "quand j’aurai le temps, je vous appellerai",
            "dès que j’aurai le temps, je t’appellerai",
          ],
          "hint": "Quand j’… le temps, …"
        }
      },
      {
        "listen": {
          "text": "Dès qu’il arrivera, nous mangerons.",
          "ask": "When will they eat?",
          "replies": [
            "They already ate.",
            "Right after he arrives.",
            "Never."
          ],
          "right": 1,
          "why": "Dès que means as soon as, and the future arrivera says it has not happened yet. So they eat right after he arrives."
        }
      },
      {
        "note": {
          "prompt": "Write three sentences about tomorrow: one with a stem you find hard, one with quand and one with si.",
          "example": "Demain, je ferai du sport. Quand je serai rentré, je lirai. S’il pleut, je resterai chez moi."
        }
      },
      {
        "pause": "Des questions ? Ask about a stem, or about quand and si. Hold V to talk, or type it."
      }
    ],
    "recap": [
      "Drill the stems: ser-, aur-, ir-, fer-, pourr-, verr-, viendr-, voudr-, devr-, saur-. Endings never change.",
      "After quand and dès que, French uses the future if the action is still ahead.",
      "After si, use the present, then the future in the main part. Never si + future.",
      "Check your own sentences for j’allerai, two r’s in ferai, and a present after quand."
    ],
    "words": [
      {
        "term": "demain",
        "means": "tomorrow",
        "say": "duh-maN"
      },
      {
        "term": "la semaine prochaine",
        "means": "next week",
        "say": "lah suh-mehn proh-shehn"
      },
      {
        "term": "dès que",
        "means": "as soon as",
        "say": "deh kuh"
      },
      {
        "term": "quand",
        "means": "when",
        "say": "kahN"
      },
      {
        "term": "il y aura",
        "means": "there will be",
        "say": "eel ee oh-rah"
      },
      {
        "term": "le brouillard",
        "means": "fog",
        "say": "luh broo-yahr"
      },
      {
        "term": "la météo",
        "means": "the weather forecast",
        "say": "lah may-tay-oh"
      },
      {
        "term": "j’irai",
        "means": "I will go",
        "say": "zhee-ray"
      },
      {
        "term": "je ferai",
        "means": "I will do",
        "say": "zhuh fuh-ray"
      },
      {
        "term": "je pourrai",
        "means": "I will be able to",
        "say": "zhuh poo-ray"
      },
      {
        "term": "je viendrai",
        "means": "I will come",
        "say": "zhuh vyaN-dray"
      },
      {
        "term": "un projet",
        "means": "a plan, a project",
        "say": "uhN proh-zheh"
      }
    ],
    "homework": {
      "deed": "Write your week ahead in French using the futur simple",
      "how": "1. Open your real calendar for the next seven days.\n2. Write eight French sentences: four plans in the futur simple, two with quand or dès que, two with si + present.\n3. Look up each verb you doubt in a conjugation table and fix the forms.\n4. Read the eight sentences aloud, then save them as a page or a note.",
      "link": "https://leconjugueur.lefigaro.fr/"
    }
  },
  {
    "id": "fren202-7",
    "title": "The conditional in practice: advice and politeness",
    "minutes": 13,
    "goals": [
      "Turn a blunt request into a polite one",
      "Give advice with devrais, pourrais and à ta place",
      "Build si + imparfait sentences without a conditional after si"
    ],
    "steps": [
      {
        "say": "Bonjour. Today the conditional gets a workout: politeness first, then advice, then si sentences. You will fix real, blunt sentences.",
        "board": {
          "title": "FREN 202 · Lesson 7: The conditional, in practice",
          "lines": [
            "A ladder of politeness",
            "Advice that sounds kind",
            "Si + imparfait → conditional",
            "Catching your own mistakes"
          ]
        }
      },
      {
        "say": "Every request is a ladder, and each rung is softer. With a stranger or at work, aim for the third or fourth. With a friend, the second is fine.",
        "board": {
          "title": "A ladder of politeness",
          "lines": [
            "Aide-moi. (too blunt)",
            "Peux-tu m’aider ? (a friend)",
            "Pourriez-vous m’aider ? (a stranger)",
            "Je voudrais savoir si vous pourriez m’aider."
          ]
        }
      },
      {
        "say": "Two quick moves help too. Begin with Excusez-moi or Pardon, and end with s’il vous plaît. With pourriez-vous, they open nearly any door in French."
      },
      {
        "phrase": {
          "text": "Pourriez-vous répéter, s’il vous plaît ?",
          "say": "poo-ryay-voo ray-pay-tay, seel voo pleh",
          "means": "Could you repeat, please?"
        }
      },
      {
        "speak": {
          "text": "Pourriez-vous répéter, s’il vous plaît ?",
          "say": "poo-ryay-voo ray-pay-tay, seel voo pleh",
          "means": "Could you repeat, please?"
        }
      },
      {
        "say": "Je voudrais and j’aimerais are your two workhorses. Je voudrais is a little more direct. J’aimerais sounds gentler, like a hope."
      },
      {
        "phrase": {
          "text": "Je voudrais savoir si vous avez une chambre libre.",
          "say": "zhuh voo-dreh sah-vwahr see voo zah-vay ewn shahNbr leebr",
          "means": "I would like to know if you have a free room."
        }
      },
      {
        "say": "Now advice. Tu dois dormir is a rule. Tu devrais dormir is a suggestion. Friends advise with the conditional, because it leaves the choice to you.",
        "board": {
          "title": "Advice that sounds kind",
          "lines": [
            "Tu devrais dormir un peu plus.",
            "Vous devriez prendre rendez-vous.",
            "Tu pourrais commencer par une petite chose.",
            "À ta place, j’en parlerais à ton prof."
          ]
        }
      },
      {
        "phrase": {
          "text": "Tu devrais dormir un peu plus.",
          "say": "tew duh-vreh dohr-meer uhN puh plew",
          "means": "You should sleep a little more."
        }
      },
      {
        "phrase": {
          "text": "À ta place, j’en parlerais à ton prof.",
          "say": "ah tah plahs, zhahN pahr-luh-reh ah tohN prohf",
          "means": "In your place, I would talk to your teacher about it."
        }
      },
      {
        "speak": {
          "text": "À ta place, j’en parlerais à ton prof.",
          "say": "ah tah plahs, zhahN pahr-luh-reh ah tohN prohf",
          "means": "In your place, I would talk to your teacher about it."
        }
      },
      {
        "say": "Soften advice with peut-être: tu pourrais peut-être lui écrire. Devoir is devr-, pouvoir is pourr-: the future stems, with imparfait endings."
      },
      {
        "say": "Now si sentences. Si plus the imparfait asks for the conditional. If I had time, I would read more.",
        "board": {
          "title": "Si + imparfait → conditional",
          "lines": [
            "Si j’avais le temps, je lirais plus.",
            "Si nous étions riches, nous voyagerions.",
            "Si + imparfait, then the conditional",
            "Never: si j’aurais, si je serais"
          ]
        }
      },
      {
        "speak": {
          "text": "Si j’avais le temps, je lirais plus.",
          "say": "see zhah-veh luh tahN, zhuh lee-reh plew",
          "means": "If I had time, I would read more."
        }
      },
      {
        "say": "You can flip the sentence: je lirais plus si j’avais le temps. The si part may come second. The rule for the verb after si does not change."
      },
      {
        "say": "Two pairs, then. Si + present goes with the future, from lesson 6. Si + imparfait goes with the conditional. With both, you can build any if sentence."
      },
      {
        "say": "A quick test for a polite sentence: read it as if you were speaking to a stranger you respect. Would it sound pushy? If so, climb a rung."
      },
      {
        "check": {
          "ask": "Complete: “Si j’___ plus de temps, je ferais du sport.” (avoir)",
          "replies": [
            "aurais",
            "avais",
            "aurai"
          ],
          "right": 1,
          "why": "After si, use the imparfait: si j’avais. The conditional, je ferais, goes in the main part."
        }
      },
      {
        "check": {
          "ask": "Which sentence is correct?",
          "replies": [
            "Si je serais riche, j’achèterais une maison.",
            "Si je suis riche, j’achèterais une maison.",
            "Si j’étais riche, j’achèterais une maison."
          ],
          "right": 2,
          "why": "Si + imparfait (j’étais) goes with the conditional (j’achèterais). Si je serais is the classic mistake, and si je suis would go with the future."
        }
      },
      {
        "say": "The classic mistake is si j’aurais or si je serais. English speakers make it because we say if I would be. In French, after si, think imparfait."
      },
      {
        "say": "Check your own work this way: underline every si. The verb right after it must be the present or the imparfait, never a future or a conditional."
      },
      {
        "lab": {
          "title": "Monsieur Lucien’s advice",
          "at": 1,
          "intro": "Come to the bookstall. A customer wants to read more but never has time. Monsieur Lucien is advising her, and you can help him.",
          "steps": [
            {
              "do": "Hear the customer",
              "see": "“J’aimerais lire plus, mais je n’ai jamais le temps.” Lucien strokes his beard and looks at the green boxes of books."
            },
            {
              "do": "Choose his advice",
              "ask": "Which advice is the kindest and the most polite?",
              "replies": [
                "Lisez dix minutes, c’est tout.",
                "Vous devriez essayer dix minutes avant de dormir.",
                "Il faut que vous lisiez plus."
              ],
              "right": 1,
              "why": "Vous devriez is a suggestion, so the customer stays free. Il faut que is a stronger need, and the first is an order."
            },
            {
              "do": "Finish his si sentence",
              "ask": "Lucien: “Si vous aviez un petit livre, vous ___ plus.” (lire)",
              "replies": [
                "lisez",
                "liriez",
                "lirez"
              ],
              "right": 1,
              "why": "Si + imparfait (aviez) goes with the conditional: vous liriez. The stem of lire in the future and conditional is lir-."
            },
            {
              "do": "Hear him close",
              "see": "Lucien smiles: “Dix minutes par jour, madame. Un livre, ça se lit en petites bouchées.” Small, steady bites: that is advice anyone can follow."
            }
          ],
          "record": "Write three pieces of advice for a friend in French, using tu devrais, tu pourrais and à ta place.",
          "after": "Gentle advice and a clean si sentence. Lucien would hire you."
        }
      },
      {
        "translate": {
          "ask": "Write in French: You should talk to her.",
          "accept": [
            "Tu devrais lui parler.",
            "vous devriez lui parler",
            "tu devrais parler avec elle",
            "tu devrais lui en parler"
          ],
          "hint": "Tu devrais lui …"
        }
      },
      {
        "translate": {
          "ask": "Write in French: If I had time, I would travel.",
          "accept": [
            "Si j’avais le temps, je voyagerais.",
            "si j’avais du temps, je voyagerais",
            "si j’avais le temps je voyagerais"
          ],
          "hint": "Si j’… le temps, je …"
        }
      },
      {
        "listen": {
          "text": "Pourriez-vous me dire où est la gare ?",
          "ask": "What does she want?",
          "replies": [
            "To buy a ticket.",
            "To know the time.",
            "To know where the station is."
          ],
          "right": 2,
          "why": "Pourriez-vous me dire où est la gare ? is a polite way to ask where the station is. La gare is the station."
        }
      },
      {
        "note": {
          "prompt": "Write a blunt request you often make, then rewrite it in the polite style. Use pourriez-vous or je voudrais.",
          "example": "Répète ! becomes Pourriez-vous répéter, s’il vous plaît ?"
        }
      },
      {
        "pause": "Des questions ? Ask about any rung of the ladder, or give me a sentence to fix. Hold V to talk, or type it."
      }
    ],
    "recap": [
      "Climb the ladder of politeness: pourriez-vous… and je voudrais savoir si… suit strangers and work.",
      "Advice: tu devrais, vous devriez, tu pourrais, à ta place, je… A suggestion, not a rule.",
      "Si + imparfait goes with the conditional: si j’avais le temps, je lirais plus.",
      "Check your own work: the verb right after si is never a future or a conditional."
    ],
    "words": [
      {
        "term": "pourriez-vous",
        "means": "could you",
        "say": "poo-ryay-voo"
      },
      {
        "term": "je voudrais savoir si",
        "means": "I would like to know if",
        "say": "zhuh voo-dreh sah-vwahr see"
      },
      {
        "term": "tu devrais",
        "means": "you should",
        "say": "tew duh-vreh"
      },
      {
        "term": "vous devriez",
        "means": "you should (polite)",
        "say": "voo duh-vryay"
      },
      {
        "term": "à ta place",
        "means": "in your place",
        "say": "ah tah plahs"
      },
      {
        "term": "tu pourrais",
        "means": "you could",
        "say": "tew poo-reh"
      },
      {
        "term": "un conseil",
        "means": "a piece of advice",
        "say": "uhN kohN-say"
      },
      {
        "term": "si j’avais",
        "means": "if I had",
        "say": "see zhah-veh"
      },
      {
        "term": "je lirais",
        "means": "I would read",
        "say": "zhuh lee-reh"
      },
      {
        "term": "je voyagerais",
        "means": "I would travel",
        "say": "zhuh vwah-yah-zhuh-reh"
      },
      {
        "term": "poli",
        "means": "polite",
        "say": "poh-lee"
      },
      {
        "term": "plus lentement",
        "means": "more slowly",
        "say": "plew lahNt-mahN"
      }
    ],
    "homework": {
      "deed": "Rewrite five blunt requests in French as polite ones",
      "how": "1. Write five things you often ask for, in French, as bluntly as you like: a seat, a repeat, a bill.\n2. Rewrite each one a rung or two higher: pourriez-vous, je voudrais savoir si.\n3. Write three pieces of advice for a friend with devrais, pourrais and à ta place.\n4. Write two si + imparfait sentences and underline the verb after si.\n5. Say everything aloud. Keep the page.",
      "link": "https://www.wordreference.com/"
    }
  },
  {
    "id": "fren202-8",
    "title": "The subjunctive in practice: picking the right mood",
    "minutes": 14,
    "goals": [
      "Choose between the infinitive, the indicative and the subjunctive",
      "Use the common irregular subjunctives in short sentences",
      "Catch the traps: espérer, je sais que, je suis sûr que"
    ],
    "steps": [
      {
        "say": "Bonjour. Today the subjunctive becomes a habit. You will not argue with rules in your head. You will ask three questions, the same ones, every time.",
        "board": {
          "title": "FREN 202 · Lesson 8: Picking the mood",
          "lines": [
            "Three questions before you write",
            "Certainty and hope: the indicative",
            "The irregular six, in sentences",
            "Checking your own forms"
          ]
        }
      },
      {
        "say": "Here are the three questions. Ask them in order, and the right form usually comes by itself.",
        "board": {
          "title": "The three questions",
          "lines": [
            "1. Same subject? Use the infinitive.",
            "2. Need, wish, feeling or doubt? Subjunctive.",
            "3. Certainty or hope? Indicative.",
            "Then build the form: ils stem + endings"
          ]
        }
      },
      {
        "say": "Certainty takes the indicative: je sais que, je suis sûr que. And espérer surprises people: j’espère que tu viendras, in the future.",
        "board": {
          "title": "Not the subjunctive",
          "lines": [
            "Je sais que tu es là.",
            "Je suis sûr qu’il viendra.",
            "J’espère que tu viendras.",
            "Je pense qu’il a raison."
          ]
        }
      },
      {
        "phrase": {
          "text": "J’espère que tu viendras demain.",
          "say": "zheh-spehr kuh tew vyaN-drah duh-maN",
          "means": "I hope you will come tomorrow."
        }
      },
      {
        "speak": {
          "text": "J’espère que tu viendras demain.",
          "say": "zheh-spehr kuh tew vyaN-drah duh-maN",
          "means": "I hope you will come tomorrow."
        }
      },
      {
        "say": "Why the difference? Hope and certainty look at what is real or likely. Need, wish, feeling and doubt look at what may not be. That is the mood’s idea."
      },
      {
        "say": "Now the subjunctive, in short sentences. Say each one aloud. Each has one trigger and one form from lesson 4.",
        "board": {
          "title": "The irregular six, in sentences",
          "lines": [
            "Il faut que je sois à l’heure.",
            "Je veux que tu aies un bon travail.",
            "Il vaut mieux que nous y allions.",
            "Je suis content que tu puisses venir.",
            "Je doute qu’il sache la réponse."
          ]
        }
      },
      {
        "phrase": {
          "text": "Il faut que je sois à l’heure.",
          "say": "eel foh kuh zhuh swah zah luhr",
          "means": "I have to be on time."
        }
      },
      {
        "phrase": {
          "text": "Je suis content que tu viennes.",
          "say": "zhuh swee kohN-tahN kuh tew vyehn",
          "means": "I am glad you are coming."
        }
      },
      {
        "phrase": {
          "text": "Je suis content que tu puisses venir.",
          "say": "zhuh swee kohN-tahN kuh tew pwee-suh vuh-neer",
          "means": "I am glad you can come."
        }
      },
      {
        "speak": {
          "text": "Je doute qu’il sache la réponse.",
          "say": "zhuh doot keel sahsh lah ray-pohNs",
          "means": "I doubt he knows the answer."
        }
      },
      {
        "speak": {
          "text": "Il faut que je sois à l’heure.",
          "say": "eel foh kuh zhuh swah zah luhr",
          "means": "I have to be on time."
        }
      },
      {
        "say": "Say the odd ones aloud: que je sois, que j’aie, que j’aille, que je fasse, que je puisse, que je sache. The rhythm is the one from lesson 4."
      },
      {
        "say": "A word on speech. With -er verbs you cannot hear the subjunctive for je, tu, il, ils. With être, avoir, aller and faire you can, so start there."
      },
      {
        "say": "Same subject, infinitive. Different subject, subjunctive. Je suis content de venir, but je suis content que tu viennes. De, then que."
      },
      {
        "say": "Use the three questions here. Who is the subject, and who is the second one? What is the trigger? Then choose: infinitive, indicative or subjunctive."
      },
      {
        "check": {
          "ask": "Complete: “Je suis sûr que tu ___ raison.” (avoir)",
          "replies": [
            "aies",
            "as",
            "aurais"
          ],
          "right": 1,
          "why": "Je suis sûr que is certainty, so the indicative follows: tu as raison. Aies would follow a doubt, like je ne suis pas sûr que."
        }
      },
      {
        "check": {
          "ask": "Which sentence is correct?",
          "replies": [
            "Je suis content de que tu viennes.",
            "Je suis content que tu viens.",
            "Je suis content que tu viennes."
          ],
          "right": 2,
          "why": "A feeling about another person takes que + subjunctive: que tu viennes. De que is never right, and the present viens is the mistake."
        }
      },
      {
        "check": {
          "ask": "Complete: “Il faut que nous ___ attention.” (faire)",
          "replies": [
            "fassions",
            "faisions",
            "faisons"
          ],
          "right": 0,
          "why": "Il faut que needs the subjunctive of faire: que nous fassions. Faisons is the present, and faisions is not a form of the subjunctive."
        }
      },
      {
        "say": "Penser que in a question can go either way: penses-tu qu’il vienne ? or qu’il viendra ? Both are heard. When unsure, use the indicative."
      },
      {
        "say": "Real mistakes: a present after il faut que, a subjunctive after je sais que, and de que together. Find the trigger first, then the form."
      },
      {
        "say": "To check a form: ils stem, drop -ent, add the endings. For être, avoir, aller, faire, pouvoir and savoir, keep a small card."
      },
      {
        "translate": {
          "ask": "Write in French: I want you to be here.",
          "accept": [
            "Je veux que tu sois là.",
            "je veux que vous soyez là",
            "je veux que tu sois ici",
            "je veux que vous soyez ici"
          ],
          "hint": "Je veux que tu … là."
        }
      },
      {
        "translate": {
          "ask": "Write in French: I hope you will come.",
          "accept": [
            "J’espère que tu viendras.",
            "j’espère que vous viendrez"
          ],
          "hint": "J’espère que tu …"
        }
      },
      {
        "listen": {
          "text": "Il faut que tu fasses attention.",
          "ask": "What is she telling you?",
          "replies": [
            "To leave now.",
            "To be careful.",
            "To call her."
          ],
          "right": 1,
          "why": "Il faut que tu fasses attention means you must be careful. Faire attention is to pay attention."
        }
      },
      {
        "note": {
          "prompt": "Write three sentences about your week: one with il faut que, one with j’espère que and one with je veux que.",
          "example": "Il faut que je finisse mon projet. J’espère que je dormirai bien. Je veux que mon frère vienne."
        }
      },
      {
        "pause": "Des questions ? Give me a sentence and I will help you ask the three questions. Hold V to talk, or type it."
      }
    ],
    "recap": [
      "Three questions: same subject (infinitive)? need, wish, feeling or doubt (subjunctive)? certainty or hope (indicative)?",
      "Je sais que, je suis sûr que and j’espère que take the indicative. J’espère que tu viendras.",
      "The irregular six: sois, aie, aille, fasse, puisse, sache. Keep a card.",
      "Check your forms: ils stem, drop -ent, add the endings, and never de que."
    ],
    "words": [
      {
        "term": "espérer que",
        "means": "to hope that",
        "say": "ehs-pay-ray kuh"
      },
      {
        "term": "je sais que",
        "means": "I know that",
        "say": "zhuh seh kuh"
      },
      {
        "term": "je suis sûr que",
        "means": "I am sure that",
        "say": "zhuh swee sewr kuh"
      },
      {
        "term": "je doute que",
        "means": "I doubt that",
        "say": "zhuh doot kuh"
      },
      {
        "term": "que j’aie",
        "means": "that I have",
        "say": "kuh zheh"
      },
      {
        "term": "que j’aille",
        "means": "that I go",
        "say": "kuh zhahy"
      },
      {
        "term": "que je fasse",
        "means": "that I do",
        "say": "kuh zhuh fahs"
      },
      {
        "term": "que je puisse",
        "means": "that I can",
        "say": "kuh zhuh pwees"
      },
      {
        "term": "que je sache",
        "means": "that I know",
        "say": "kuh zhuh sahsh"
      },
      {
        "term": "content de",
        "means": "glad to",
        "say": "kohN-tahN duh"
      },
      {
        "term": "le mode",
        "means": "the mood",
        "say": "luh mohd"
      }
    ],
    "homework": {
      "deed": "Make a card of the irregular subjunctives with a sentence each",
      "how": "1. On paper or a note, write être, avoir, aller, faire, pouvoir and savoir.\n2. Next to each, write the subjunctive for je, then a real sentence of your own with il faut que or je veux que.\n3. Add three sentences with espérer or je sais que to show the indicative.\n4. Check each form in a conjugation table.\n5. Cover the card next day and write the six forms from memory.",
      "link": "https://leconjugueur.lefigaro.fr/"
    }
  },
  {
    "id": "fren202-9",
    "title": "A formal email: writing to an owner, a host or a boss",
    "minutes": 13,
    "goals": [
      "Open and close a formal email in French",
      "Make a request with je voudrais savoir si and je souhaiterais que",
      "Reread an email for tone, mood, dates and times before sending"
    ],
    "steps": [
      {
        "say": "Bonjour. Welcome to unit 3. Here we use French the way people use it in daily life and at work. Today’s task is real: write a polite email.",
        "board": {
          "title": "FREN 202 · Lesson 9: A formal email",
          "lines": [
            "Unit 3: On the job",
            "The case: a late arrival",
            "Greeting and closing",
            "The request, politely"
          ]
        }
      },
      {
        "say": "The case: you rent an apartment in Lyon for a week. Your train is late, and you will arrive after the owner’s hours. You must write to the owner."
      },
      {
        "say": "A formal email has a frame. Learn the frame once, and every email you write in French gets easier.",
        "board": {
          "title": "The frame of a formal email",
          "lines": [
            "Objet : arrivée tardive le 12 mars",
            "Madame, Monsieur,",
            "Je vous écris au sujet de ma réservation.",
            "Dans l’attente de votre réponse,",
            "Cordialement, + your name"
          ]
        }
      },
      {
        "say": "Objet is the subject line: short and exact. Madame, Monsieur, greets someone you do not know by name. If you know it, write Madame Girard, no dear."
      },
      {
        "phrase": {
          "text": "Je vous écris au sujet de ma réservation.",
          "say": "zhuh voo zay-kree oh sew-zheh duh mah ray-zehr-vah-syohN",
          "means": "I am writing to you about my booking."
        }
      },
      {
        "speak": {
          "text": "Je vous écris au sujet de ma réservation.",
          "say": "zhuh voo zay-kree oh sew-zheh duh mah ray-zehr-vah-syohN",
          "means": "I am writing to you about my booking."
        }
      },
      {
        "say": "Get to the point in the first sentence. Owners and bosses read dozens of emails. One that says its reason at once is the one that gets answered."
      },
      {
        "say": "Now the request. This is where the conditional and the subjunctive from unit 1 do real work. Pick the rung that fits: asking, or asking firmly.",
        "board": {
          "title": "The request",
          "lines": [
            "Je voudrais savoir si je peux arriver tard.",
            "Pourriez-vous me confirmer l’heure limite ?",
            "Il faudrait que je récupère les clés sur place.",
            "Je souhaiterais que vous me répondiez avant jeudi.",
            "Je vous remercie d’avance."
          ]
        }
      },
      {
        "phrase": {
          "text": "Pourriez-vous me confirmer l’heure limite ?",
          "say": "poo-ryay-voo muh kohN-feer-may luhr lee-meet",
          "means": "Could you confirm the latest time?"
        }
      },
      {
        "phrase": {
          "text": "Je serai à Lyon à vingt-deux heures.",
          "say": "zhuh suh-ray ah lee-ohN ah vaN-duh zuhr",
          "means": "I will be in Lyon at ten p.m."
        }
      },
      {
        "phrase": {
          "text": "Je souhaiterais que vous me répondiez avant jeudi.",
          "say": "zhuh sweh-tuh-reh kuh voo muh ray-pohN-dyay ah-vahN zhuh-dee",
          "means": "I would like you to answer me before Thursday."
        }
      },
      {
        "speak": {
          "text": "Pourriez-vous me confirmer l’heure limite ?",
          "say": "poo-ryay-voo muh kohN-feer-may luhr lee-meet",
          "means": "Could you confirm the latest time?"
        }
      },
      {
        "say": "Souhaiter is a formal cousin of vouloir. Je souhaiterais que vous me répondiez uses a conditional and a subjunctive: polished, and never rude."
      },
      {
        "say": "Do not mix registers. Tu, salut and bises belong to friends. Use vous from the first line to the last, even if the owner writes warmly."
      },
      {
        "say": "Now the closing. Cordialement is the all-purpose one, and bien cordialement a bit warmer. Veuillez agréer… is for officials and sounds stiff in email.",
        "board": {
          "title": "The closing",
          "lines": [
            "Dans l’attente de votre réponse,",
            "Je vous remercie d’avance.",
            "Cordialement, (safe, always)",
            "Bien cordialement, (a little warmer)",
            "Not for this email: Bises, À plus, Salut"
          ]
        }
      },
      {
        "speak": {
          "text": "Je vous remercie d’avance.",
          "say": "zhuh voo rehr-mehr-see dah-vahNs",
          "means": "Thank you in advance."
        }
      },
      {
        "say": "Give the owner the facts: your name, the booking dates, your arrival time and a phone number. A request without facts costs a second email."
      },
      {
        "say": "Before you press send, reread three things: the tone (vous, not tu), the verbs after je voudrais and je souhaiterais que, and every date and time."
      },
      {
        "say": "French dates read day then month: le 12 mars. Times are often written in 24 hours: 22 h 30. One ambiguous time can cost a night, so write it out."
      },
      {
        "check": {
          "ask": "You email a landlord whose name you do not know. Which opening is right?",
          "replies": [
            "Salut,",
            "Madame, Monsieur,",
            "Coucou Madame,"
          ],
          "right": 1,
          "why": "Madame, Monsieur, is the standard formal greeting when you do not know a name. Salut and coucou are for friends."
        }
      },
      {
        "check": {
          "ask": "Which closing suits a first email to a landlord?",
          "replies": [
            "Bises,",
            "À plus !",
            "Cordialement,"
          ],
          "right": 2,
          "why": "Cordialement is the safe, standard closing. Bises and à plus are for friends and family."
        }
      },
      {
        "check": {
          "ask": "Complete: “Je souhaiterais que vous me ___ avant jeudi.” (répondre)",
          "replies": [
            "répondiez",
            "répondez",
            "répondrez"
          ],
          "right": 0,
          "why": "Souhaiter que takes the subjunctive: que vous répondiez. Répondez is the present, and répondrez is the future."
        }
      },
      {
        "lab": {
          "title": "The email, assembled",
          "at": 0,
          "intro": "Come to the demonstration table. The pieces of the owner’s email lie on cards. Put them in order and fix one that is wrong.",
          "steps": [
            {
              "do": "Read the cards",
              "see": "Four cards: “Objet : arrivée tardive”, “Madame Girard,”, “Je vous écris au sujet de ma réservation.” and “Cordialement,”. A fifth reads: “Dis-moi si c’est OK.”"
            },
            {
              "do": "Place a card",
              "ask": "Which card goes right after the greeting?",
              "replies": [
                "Cordialement,",
                "Je vous écris au sujet de ma réservation.",
                "Objet : arrivée tardive"
              ],
              "right": 1,
              "why": "After Madame Girard, you say why you write. The objet sits above the greeting, and cordialement closes the email."
            },
            {
              "do": "Fix the fifth card",
              "ask": "Which version suits the owner?",
              "replies": [
                "Pourriez-vous me dire si c’est possible ?",
                "Dis-moi si c’est OK.",
                "Tu peux me dire ?"
              ],
              "right": 0,
              "why": "It uses vous, the conditional and no slang. The others use tu, which is wrong for an owner you have never met."
            },
            {
              "do": "Read it through",
              "see": "Assembled, the email takes six lines. A real owner reads it in ten seconds and knows what you want. That is what a good business email does."
            }
          ],
          "record": "Write the six-line email in French, with the frame and one request.",
          "after": "Order, tone and a clear request. That is a working email."
        }
      },
      {
        "translate": {
          "ask": "Write in French: I would like to know if I can arrive late.",
          "accept": [
            "Je voudrais savoir si je peux arriver tard.",
            "j’aimerais savoir si je peux arriver tard",
            "je souhaiterais savoir si je peux arriver tard",
            "je voudrais savoir si je peux arriver en retard",
            "j’aimerais savoir si je peux arriver en retard"
          ],
          "hint": "Je voudrais savoir si je …"
        }
      },
      {
        "translate": {
          "ask": "Write in French: I hope you will answer before Thursday.",
          "accept": [
            "J’espère que vous me répondrez avant jeudi.",
            "j’espère que vous répondrez avant jeudi"
          ],
          "hint": "J’espère que vous … avant jeudi."
        }
      },
      {
        "listen": {
          "text": "Je vous écris au sujet de ma réservation.",
          "ask": "What is the email about?",
          "replies": [
            "A bill.",
            "A reservation.",
            "A lost key."
          ],
          "right": 1,
          "why": "Au sujet de means about, and ma réservation is my booking. The email is about a booking."
        }
      },
      {
        "note": {
          "prompt": "Write the subject line and the first two lines of an email in French asking an owner about a late arrival.",
          "example": "Objet : arrivée tardive. Madame, Monsieur, je vous écris au sujet de ma réservation."
        }
      },
      {
        "pause": "Des questions ? Ask about the frame, the tone or any phrase. Hold V to talk, or type it."
      }
    ],
    "recap": [
      "A formal email has a frame: objet, Madame, Monsieur, the reason, the request, thanks, cordialement.",
      "Ask politely: je voudrais savoir si, pourriez-vous, je souhaiterais que + subjunctive.",
      "Stay with vous from start to end. Tu, salut and bises are for friends.",
      "Before sending, reread the tone, the verbs after je souhaiterais que, and every date and time."
    ],
    "words": [
      {
        "term": "l’objet",
        "means": "the subject line",
        "say": "loh-bzheh"
      },
      {
        "term": "Madame, Monsieur",
        "means": "Dear Sir or Madam",
        "say": "mah-dahm, muh-syuh"
      },
      {
        "term": "au sujet de",
        "means": "about, regarding",
        "say": "oh sew-zheh duh"
      },
      {
        "term": "cordialement",
        "means": "kind regards",
        "say": "kohr-dyahl-mahN"
      },
      {
        "term": "dans l’attente de",
        "means": "awaiting",
        "say": "dahN lah-tahNt duh"
      },
      {
        "term": "merci d’avance",
        "means": "thanks in advance",
        "say": "mehr-see dah-vahNs"
      },
      {
        "term": "je souhaiterais que",
        "means": "I would like (someone) to",
        "say": "zhuh sweh-tuh-reh kuh"
      },
      {
        "term": "une réservation",
        "means": "a booking",
        "say": "ewn ray-zehr-vah-syohN"
      },
      {
        "term": "arriver tard",
        "means": "to arrive late",
        "say": "ah-ree-vay tahr"
      },
      {
        "term": "l’heure limite",
        "means": "the latest time",
        "say": "luhr lee-meet"
      },
      {
        "term": "les clés",
        "means": "the keys",
        "say": "lay klay"
      },
      {
        "term": "le propriétaire",
        "means": "the owner",
        "say": "luh proh-pree-ay-tehr"
      }
    ],
    "homework": {
      "deed": "Write a formal email in French and save it as a draft",
      "how": "1. Pick a real or imagined small request: a late arrival, a changed booking, a question to a school.\n2. Write it in French with the frame: objet, Madame, Monsieur, reason, request, thanks, cordialement.\n3. Use one je voudrais savoir si and one je souhaiterais que, with vous throughout.\n4. Reread for tone, mood, dates and times.\n5. Save it as a draft, or send it to yourself or a French-speaking friend. Keep it.",
      "link": "https://www.wordreference.com/"
    }
  },
  {
    "id": "fren202-10",
    "title": "On the phone: booking, repeating and fixing an error",
    "minutes": 13,
    "goals": [
      "Open, handle and close a French phone call",
      "Ask for repetition and spell a name with the French letters",
      "Report a mistake politely and confirm the result in the future"
    ],
    "steps": [
      {
        "say": "Bonjour. A phone call is harder than an email, because you cannot reread. So French speakers lean on set phrases, and so will you.",
        "board": {
          "title": "FREN 202 · Lesson 10: On the phone",
          "lines": [
            "The case: a table for four",
            "Opening and closing a call",
            "Asking to repeat; spelling a name",
            "Reporting a mistake"
          ]
        }
      },
      {
        "say": "The case: you phone a restaurant to book a table for four tomorrow evening. Later you find the booking is for the wrong time, and you call to fix it."
      },
      {
        "say": "Here is how a call opens. The restaurant answers first, so listen for their greeting, then say what you want, in one sentence.",
        "board": {
          "title": "Opening a call",
          "lines": [
            "Allô ? (when you answer)",
            "Bonjour, je voudrais réserver une table pour quatre.",
            "C’est pour quel jour ?",
            "À quel nom, s’il vous plaît ?",
            "À quelle heure ?"
          ]
        }
      },
      {
        "phrase": {
          "text": "Bonjour, je voudrais réserver une table pour quatre.",
          "say": "bohN-zhoor, zhuh voo-dreh ray-zehr-vay ewn tahbl poor kahtr",
          "means": "Hello, I would like to book a table for four."
        }
      },
      {
        "speak": {
          "text": "Bonjour, je voudrais réserver une table pour quatre.",
          "say": "bohN-zhoor, zhuh voo-dreh ray-zehr-vay ewn tahbl poor kahtr",
          "means": "Hello, I would like to book a table for four."
        }
      },
      {
        "say": "À quel nom means in whose name. Give your family name, and be ready to spell it. In French, the letters have their own sounds, so practice them.",
        "board": {
          "title": "Spelling: the French letters",
          "lines": [
            "A ah · B bay · C say · D day · E uh · F ehf",
            "G zhay · H ahsh · I ee · J zhee · K kah",
            "L ehl · M ehm · N ehn · O oh · P pay · Q kew",
            "R ehr · S ehs · T tay · U ew · V vay",
            "W doo-bluh-vay · X eeks · Y ee-grehk · Z zehd"
          ]
        }
      },
      {
        "say": "The troublemakers are E (uh), G (zhay), J (zhee) and U (ew). Spell your own family name once, slowly. Clerks ask for it every time."
      },
      {
        "phrase": {
          "text": "Pourriez-vous parler plus lentement, s’il vous plaît ?",
          "say": "poo-ryay-voo pahr-lay plew lahNt-mahN, seel voo pleh",
          "means": "Could you speak more slowly, please?"
        }
      },
      {
        "speak": {
          "text": "Pourriez-vous parler plus lentement, s’il vous plaît ?",
          "say": "poo-ryay-voo pahr-lay plew lahNt-mahN, seel voo pleh",
          "means": "Could you speak more slowly, please?"
        }
      },
      {
        "say": "Numbers are the usual trouble on the phone. Practice yours: quatre personnes, vingt heures, le douze mars. Say them slowly, then ask for them back."
      },
      {
        "say": "Never pretend to understand. Ask: pardon, pourriez-vous répéter ? Repeating a number back is even better: donc, vingt heures ?"
      },
      {
        "say": "Now the mistake. State the fact, say what you expect with pourriez-vous or il faudrait que, and thank them. Never accuse.",
        "board": {
          "title": "Reporting a mistake",
          "lines": [
            "Il y a une erreur dans la réservation.",
            "J’avais réservé pour vingt heures.",
            "Pourriez-vous corriger la réservation ?",
            "Il faudrait que vous changiez l’heure.",
            "Je vous remercie. Au revoir."
          ]
        }
      },
      {
        "phrase": {
          "text": "Pardon, pourriez-vous répéter le jour ?",
          "say": "pahr-dohN, poo-ryay-voo ray-pay-tay luh zhoor",
          "means": "Sorry, could you repeat the day?"
        }
      },
      {
        "phrase": {
          "text": "Il y a une erreur dans la réservation.",
          "say": "eel ee ah ewn eh-ruhr dahN lah ray-zehr-vah-syohN",
          "means": "There is a mistake in the booking."
        }
      },
      {
        "speak": {
          "text": "Il faudrait que vous changiez l’heure.",
          "say": "eel foh-dreh kuh voo shahN-zhyay luhr",
          "means": "You would need to change the time."
        }
      },
      {
        "say": "Politeness is also in your voice. Smile, slow down and finish your sentences. French listeners hear warmth, even when your grammar slips."
      },
      {
        "say": "If you must leave a voicemail, say who you are, why you call, your number slowly, and thanks. Je rappellerai demain is a good close: it is the future."
      },
      {
        "say": "Vous avez fait une erreur sounds like a fight. Il y a une erreur states a fact and blames no one. The same words, with a very different mood."
      },
      {
        "say": "End by confirming in the future: donc, ce sera quatre personnes, demain à vingt heures. Ce sera is the futur simple of être, and it prevents mistakes."
      },
      {
        "check": {
          "ask": "The clerk speaks too fast. What do you say?",
          "replies": [
            "Pardon, pourriez-vous répéter plus lentement ?",
            "Répétez !",
            "Quoi ?"
          ],
          "right": 0,
          "why": "Pardon, pourriez-vous… is polite and clear. Répétez as an order and quoi are rude to a stranger."
        }
      },
      {
        "check": {
          "ask": "The booking says 19:00 but you asked for 20:00. Which sentence is the politest?",
          "replies": [
            "Vous vous êtes trompé.",
            "Il y a une erreur : pourriez-vous mettre la réservation à vingt heures ?",
            "Changez l’heure."
          ],
          "right": 1,
          "why": "It states the fact without blaming and asks politely. Vous vous êtes trompé accuses, and changez l’heure is an order."
        }
      },
      {
        "check": {
          "ask": "Complete: “Il faudrait que vous ___ l’heure.” (changer)",
          "replies": [
            "changez",
            "changeriez",
            "changiez"
          ],
          "right": 2,
          "why": "Il faudrait que needs the subjunctive: que vous changiez. Changez is the present, and changeriez is the conditional."
        }
      },
      {
        "lab": {
          "title": "Maëlle plays the restaurant",
          "at": 2,
          "intro": "Come to the dinner table. Maëlle will play the restaurant on the phone, and you will play yourself. Keep it polite.",
          "steps": [
            {
              "do": "Hear the answer",
              "see": "“Allô, restaurant Le Platane, bonjour !” Maëlle holds an imaginary phone to her ear and waits."
            },
            {
              "do": "Open the call",
              "ask": "What do you say first?",
              "replies": [
                "Salut !",
                "Je veux une table.",
                "Bonjour, je voudrais réserver une table pour quatre."
              ],
              "right": 2,
              "why": "You greet, then ask politely with je voudrais, in one sentence. Salut is for friends, and je veux is blunt."
            },
            {
              "do": "Understand her question",
              "ask": "She says: “À quel nom, s’il vous plaît ?” What is she asking?",
              "replies": [
                "How many people.",
                "Your name for the booking.",
                "The time."
              ],
              "right": 1,
              "why": "À quel nom asks in whose name the booking is. Be ready to give and spell your family name."
            },
            {
              "do": "Hear her close",
              "see": "Maëlle writes it down, then reads it back: “Donc, quatre personnes, demain à vingt heures, au nom de… Parfait, à demain !” Reading back is how professionals avoid errors."
            }
          ],
          "record": "Write the dialogue of your own call in French: four lines for you, four for the restaurant.",
          "after": "A booking made, with a name spelled and the details read back. Good work."
        }
      },
      {
        "translate": {
          "ask": "Write in French: Could you repeat, please?",
          "accept": [
            "Pourriez-vous répéter, s’il vous plaît ?",
            "pourrais-tu répéter, s’il te plaît",
            "pouvez-vous répéter, s’il vous plaît",
            "vous pouvez répéter, s’il vous plaît"
          ],
          "hint": "Pourriez-vous …, s’il vous plaît ?"
        }
      },
      {
        "translate": {
          "ask": "Write in French: There is a mistake in the booking.",
          "accept": [
            "Il y a une erreur dans la réservation.",
            "il y a une erreur dans ma réservation",
            "il y a une erreur dans la réservation"
          ],
          "hint": "Il y a une … dans la réservation."
        }
      },
      {
        "listen": {
          "text": "À quel nom, s’il vous plaît ?",
          "ask": "What does she want?",
          "replies": [
            "Your family name for the booking.",
            "Your phone number.",
            "Your address."
          ],
          "right": 0,
          "why": "À quel nom asks in whose name. She wants a name for the booking."
        }
      },
      {
        "explain": {
          "ask": "Explain how you report a mistake on the phone without making the other person feel accused.",
          "look": [
            "erreur",
            "pourriez-vous",
            "merci"
          ],
          "model": "State the fact (il y a une erreur), say what you want politely (pourriez-vous corriger, il faudrait que vous changiez), and thank them. Do not say vous avez fait une erreur."
        }
      },
      {
        "pause": "Des questions ? Ask about the letters, the phrases or the tone. Hold V to talk, or type it."
      }
    ],
    "recap": [
      "Open a call: bonjour, then your request in one sentence. Give your name when asked: à quel nom ?",
      "Ask for repetition without fear: pourriez-vous répéter, plus lentement ? Read numbers back.",
      "Spell with the French letters: E is uh, G is zhay, J is zhee, U is ew.",
      "Report a mistake as a fact, ask politely, thank them, and confirm the result in the future."
    ],
    "words": [
      {
        "term": "allô",
        "means": "hello (on the phone)",
        "say": "ah-loh"
      },
      {
        "term": "réserver",
        "means": "to book",
        "say": "ray-zehr-vay"
      },
      {
        "term": "à quel nom",
        "means": "in whose name",
        "say": "ah kehl nohN"
      },
      {
        "term": "épeler",
        "means": "to spell",
        "say": "ay-puh-lay"
      },
      {
        "term": "répéter",
        "means": "to repeat",
        "say": "ray-pay-tay"
      },
      {
        "term": "plus lentement",
        "means": "more slowly",
        "say": "plew lahNt-mahN"
      },
      {
        "term": "une erreur",
        "means": "a mistake",
        "say": "ewn eh-ruhr"
      },
      {
        "term": "corriger",
        "means": "to correct",
        "say": "koh-ree-zhay"
      },
      {
        "term": "ne quittez pas",
        "means": "please hold",
        "say": "nuh kee-tay pah"
      },
      {
        "term": "rappeler",
        "means": "to call back",
        "say": "rah-puh-lay"
      },
      {
        "term": "laisser un message",
        "means": "to leave a message",
        "say": "leh-say uhN meh-sahzh"
      },
      {
        "term": "le numéro",
        "means": "the number",
        "say": "luh new-may-roh"
      }
    ],
    "homework": {
      "deed": "Record a French voicemail booking a table and spelling your name",
      "how": "1. Write six lines in French: greeting, your request for a table for four, the day and time, your family name, a made-up phone number, thanks.\n2. Practice spelling your family name with the French letters.\n3. Record the voicemail on your phone’s voice memo app, slowly and clearly.\n4. Listen once and note one thing to fix.\n5. Save the recording and the text."
    }
  },
  {
    "id": "fren202-11",
    "title": "In a meeting: proposing, deciding and writing the minutes",
    "minutes": 14,
    "goals": [
      "Propose, support and object in a meeting",
      "Record decisions in the futur simple and tasks with il faut que",
      "Write a short compte rendu of six lines"
    ],
    "steps": [
      {
        "say": "Bonjour. Meetings are where opinions meet plans. Everything from this class is used here: opinions, the future, the conditional and il faut que.",
        "board": {
          "title": "FREN 202 · Lesson 11: In a meeting",
          "lines": [
            "The case: a team plans Saturday",
            "Je propose que… On pourrait…",
            "For, against, depends",
            "The compte rendu"
          ]
        }
      },
      {
        "say": "The case: a small bakery team of four plans Saturday. You chair the meeting: you propose ideas, hear the others and record what was decided."
      },
      {
        "say": "To propose, you have two tools. Je propose que takes the subjunctive. On pourrait is the conditional, and lighter. Et si on… takes the imparfait.",
        "board": {
          "title": "Proposing",
          "lines": [
            "Je propose que nous ouvrions plus tôt.",
            "On pourrait ouvrir à sept heures.",
            "Et si on faisait une promotion ?",
            "Que pensez-vous de cette idée ?"
          ]
        }
      },
      {
        "phrase": {
          "text": "Je propose que nous ouvrions plus tôt.",
          "say": "zhuh proh-pohz kuh noo zoo-vree-ohN plew toh",
          "means": "I suggest that we open earlier."
        }
      },
      {
        "phrase": {
          "text": "On pourrait faire une promotion.",
          "say": "ohN poo-reh fehr ewn proh-moh-syohN",
          "means": "We could run a sale."
        }
      },
      {
        "speak": {
          "text": "Je propose que nous ouvrions plus tôt.",
          "say": "zhuh proh-pohz kuh noo zoo-vree-ohN plew toh",
          "means": "I suggest that we open earlier."
        }
      },
      {
        "say": "Now react. Say where you stand, and give a reason, as in lesson 5. Je suis pour, je suis contre, ça dépend. Short and clear.",
        "board": {
          "title": "Reacting",
          "lines": [
            "Je suis pour cette idée.",
            "Je suis contre, parce que c’est trop cher.",
            "Ça dépend du prix.",
            "Bonne idée, mais je ne suis pas sûr que ce soit possible."
          ]
        }
      },
      {
        "speak": {
          "text": "Je suis pour cette idée.",
          "say": "zhuh swee poor seht ee-day",
          "means": "I am for this idea."
        }
      },
      {
        "phrase": {
          "text": "Je ne suis pas sûr que ce soit une bonne idée.",
          "say": "zhuh nuh swee pah sewr kuh suh swah tewn bohn ee-day",
          "means": "I am not sure it is a good idea."
        }
      },
      {
        "say": "Look at the pair. Je suis sûr que takes the indicative, because it is certainty. Je ne suis pas sûr que takes the subjunctive, because it is doubt."
      },
      {
        "say": "Meetings run on short phrases. Bonne idée, d’accord, pourquoi pas, c’est noté. Pourquoi pas means why not, and it is warmer than a plain yes."
      },
      {
        "say": "As chair, summarize often: alors, si je comprends bien, vous proposez… It prevents the commonest problem: people agreeing to different things."
      },
      {
        "say": "Now deciding. Decisions are told in the futur simple, because they are about what will happen. Tasks use il faut que, with a name.",
        "board": {
          "title": "Deciding",
          "lines": [
            "Donc, c’est décidé : nous ouvrirons à sept heures.",
            "Marie fera les prix.",
            "Il faut que Paul commande de la farine.",
            "On se revoit lundi à neuf heures."
          ]
        }
      },
      {
        "phrase": {
          "text": "Donc, c’est décidé : nous ouvrirons à sept heures.",
          "say": "dohNk, seh day-see-day: noo zoo-vree-rohN ah seh tuhr",
          "means": "So it is decided: we will open at seven."
        }
      },
      {
        "speak": {
          "text": "Il faut que Paul commande de la farine.",
          "say": "eel foh kuh pohl koh-mahNd duh lah fah-reen",
          "means": "Paul has to order flour."
        }
      },
      {
        "say": "Say each decision aloud once, so that all four people hear the same words. Then write exactly what you said. Minutes that match the room are trusted."
      },
      {
        "say": "Last, the compte rendu, the minutes. It is short. Each decision names a person and a day, so that someone can act on it.",
        "board": {
          "title": "The compte rendu",
          "lines": [
            "Date, lieu, personnes présentes",
            "Décisions : nous ouvrirons… (futur simple)",
            "À faire : il faut que… (with a name)",
            "Prochaine réunion : lundi à neuf heures"
          ]
        }
      },
      {
        "say": "Employers value minutes someone can act on. Six lines are enough. Send them the same day, by email, with an objet and cordialement."
      },
      {
        "say": "To disagree with a colleague, use lesson 5: je comprends, mais je ne suis pas sûr que… A reason keeps it about the idea, not the person."
      },
      {
        "check": {
          "ask": "The team asks if you agree. You like the plan, but one thing worries you. Best reply?",
          "replies": [
            "Bonne idée, mais je ne suis pas sûr que ce soit possible ce samedi.",
            "Pas du tout.",
            "Tu as tort."
          ],
          "right": 0,
          "why": "It agrees first, then raises the worry with a doubt phrase and the subjunctive. The others only reject."
        }
      },
      {
        "check": {
          "ask": "Which sentence belongs in the “À faire” part of the minutes?",
          "replies": [
            "Hier, nous avons ouvert à sept heures.",
            "Il faut que Paul commande de la farine.",
            "Paul commandait de la farine."
          ],
          "right": 1,
          "why": "À faire lists tasks, and a task takes il faut que with a name. The others are about the past."
        }
      },
      {
        "check": {
          "ask": "Choose the right mood: “Je ne suis pas sûr qu’il ___ prêt.” (être)",
          "replies": [
            "est",
            "sera",
            "soit"
          ],
          "right": 2,
          "why": "Je ne suis pas sûr que expresses doubt, so the subjunctive follows: qu’il soit. Est is the present, and sera is the future."
        }
      },
      {
        "lab": {
          "title": "The minutes sheet",
          "at": 0,
          "intro": "Come to the demonstration table. A blank minutes sheet lies there, with four notes on a pad. Turn the notes into a compte rendu.",
          "steps": [
            {
              "do": "Read the notes",
              "see": "The pad says: “ouvrir 7 h samedi”, “Paul : farine lundi”, “Marie : prix” and “réunion lundi 9 h”. The sheet has four blank lines."
            },
            {
              "do": "Write the decision",
              "ask": "Which sentence records the decision about opening?",
              "replies": [
                "Nous ouvrons hier à sept heures.",
                "Nous ouvrirons à sept heures samedi.",
                "Nous avons ouvert à sept heures."
              ],
              "right": 1,
              "why": "A decision about the future uses the futur simple: nous ouvrirons. The other two are about the past."
            },
            {
              "do": "Write Paul’s task",
              "ask": "How do you write Paul’s task under À faire?",
              "replies": [
                "Il faut que Paul commandera de la farine.",
                "Il faut que Paul commande de la farine lundi.",
                "Il faut que Paul a commandé de la farine."
              ],
              "right": 1,
              "why": "Il faut que needs the subjunctive: que Paul commande. The future and the passé composé do not follow il faut que."
            },
            {
              "do": "Read it through",
              "see": "Four lines, four names or dates. Anyone who missed the meeting could act on this sheet. That is what makes minutes useful."
            }
          ],
          "record": "Write a six-line compte rendu in French for a real or imagined meeting.",
          "after": "Clear minutes, in the right tenses. A team would be glad to have you."
        }
      },
      {
        "translate": {
          "ask": "Write in French: I suggest that we open earlier.",
          "accept": [
            "Je propose que nous ouvrions plus tôt.",
            "je propose qu’on ouvre plus tôt",
            "je suggère que nous ouvrions plus tôt",
            "je suggère qu’on ouvre plus tôt"
          ],
          "hint": "Je propose que nous … plus tôt."
        }
      },
      {
        "translate": {
          "ask": "Write in French: I am not sure it is a good idea.",
          "accept": [
            "Je ne suis pas sûr que ce soit une bonne idée.",
            "je ne suis pas sûre que ce soit une bonne idée",
            "je ne suis pas certain que ce soit une bonne idée",
            "je ne suis pas certaine que ce soit une bonne idée"
          ],
          "hint": "Je ne suis pas sûr que ce … une bonne idée."
        }
      },
      {
        "listen": {
          "text": "Donc, c’est décidé : nous ouvrirons à sept heures.",
          "ask": "What was decided?",
          "replies": [
            "To open at seven.",
            "To close at seven.",
            "To wait until Monday."
          ],
          "right": 0,
          "why": "Nous ouvrirons à sept heures means we will open at seven. C’est décidé means it is decided."
        }
      },
      {
        "note": {
          "prompt": "Write a task and a decision from a meeting you could have this week, as a compte rendu would: one with il faut que, one in the future.",
          "example": "Il faut que Sam réserve la salle. Nous nous retrouverons vendredi à dix heures."
        }
      },
      {
        "pause": "Des questions ? Ask about proposing, doubting or the minutes. Hold V to talk, or type it."
      }
    ],
    "recap": [
      "Propose: je propose que + subjunctive, on pourrait + infinitive, et si on faisait…",
      "React: je suis pour, je suis contre, ça dépend. Je suis sûr que + indicative, je ne suis pas sûr que + subjunctive.",
      "Decisions use the futur simple. Tasks use il faut que with a name.",
      "A compte rendu: date, people, decisions, tasks with names, next meeting. Six lines, sent the same day."
    ],
    "words": [
      {
        "term": "une réunion",
        "means": "a meeting",
        "say": "ewn ray-ew-nyohN"
      },
      {
        "term": "je propose que",
        "means": "I suggest that",
        "say": "zhuh proh-pohz kuh"
      },
      {
        "term": "on pourrait",
        "means": "we could",
        "say": "ohN poo-reh"
      },
      {
        "term": "je suis pour",
        "means": "I am for it",
        "say": "zhuh swee poor"
      },
      {
        "term": "je suis contre",
        "means": "I am against it",
        "say": "zhuh swee kohNtr"
      },
      {
        "term": "un compte rendu",
        "means": "minutes, a report",
        "say": "uhN kohNt rahN-dew"
      },
      {
        "term": "une décision",
        "means": "a decision",
        "say": "ewn day-see-zyohN"
      },
      {
        "term": "c’est décidé",
        "means": "it is decided",
        "say": "seh day-see-day"
      },
      {
        "term": "à faire",
        "means": "to do (task list)",
        "say": "ah fehr"
      },
      {
        "term": "une équipe",
        "means": "a team",
        "say": "ewn ay-keep"
      },
      {
        "term": "la farine",
        "means": "flour",
        "say": "lah fah-reen"
      },
      {
        "term": "si je comprends bien",
        "means": "if I understand correctly",
        "say": "see zhuh kohN-prahN byaN"
      }
    ],
    "homework": {
      "deed": "Write a six-line compte rendu in French for a real or planned meeting",
      "how": "1. Pick a real meeting, a class group, a club or family plans, or imagine one.\n2. Write six lines: date and place, who was there, two decisions in the futur simple, two tasks with il faut que and a name, the next meeting.\n3. Add an objet line and cordialement, as for an email.\n4. Check each task’s verb in a conjugation table.\n5. Send it to someone who was there, or save it. Keep the page.",
      "link": "https://leconjugueur.lefigaro.fr/"
    }
  },
  {
    "id": "fren202-12",
    "title": "Tools of the trade: dictionary, conjugator, translator",
    "minutes": 13,
    "goals": [
      "Choose the right meaning in a dictionary entry",
      "Check a verb form in a conjugation table before you trust it",
      "Use a translator as a first draft and fix what it gets wrong"
    ],
    "steps": [
      {
        "say": "Bonjour. Everyone who works in a second language uses tools all day. The skill is knowing what each is good for, and checking what it gives you.",
        "board": {
          "title": "FREN 202 · Lesson 12: Tools of the trade",
          "lines": [
            "The case: a message to answer",
            "A dictionary gives meanings",
            "A conjugator checks the form",
            "A translator gives a first draft"
          ]
        }
      },
      {
        "say": "The case: a French-speaking customer sends you a short message. You must understand it, answer it, and not be fooled by a machine translation."
      },
      {
        "say": "Read the message closely before you open any tool. Each word you do know helps you guess the ones you do not.",
        "board": {
          "title": "Un message",
          "lines": [
            "Bonjour, je voudrais savoir si vous pourriez",
            "livrer ma commande jeudi. Il faut que je sois",
            "chez moi à midi. Merci d’avance.",
            "Cordialement, Mme Lefèvre"
          ]
        }
      },
      {
        "say": "You know most of it: je voudrais savoir si, vous pourriez, il faut que je sois. Two words are new, livrer and commande. Here a dictionary helps."
      },
      {
        "say": "A dictionary gives several meanings, and you choose by context. Livrer in a shop context is to deliver. A commande there is an order for goods.",
        "board": {
          "title": "Reading a dictionary entry",
          "lines": [
            "Part of speech: nom, verbe, adjectif",
            "Gender: m. or f. for every noun",
            "Meanings are listed with the common ones first",
            "Pick the example sentence that looks like yours",
            "Look for your phrase inside the entry"
          ]
        }
      },
      {
        "phrase": {
          "text": "Je voudrais savoir si vous pourriez livrer ma commande.",
          "say": "zhuh voo-dreh sah-vwahr see voo poo-ryay lee-vray mah koh-mahNd",
          "means": "I would like to know if you could deliver my order."
        }
      },
      {
        "phrase": {
          "text": "Merci de votre message.",
          "say": "mehr-see duh voh-truh meh-sahzh",
          "means": "Thank you for your message."
        }
      },
      {
        "phrase": {
          "text": "Pas de problème, nous livrerons jeudi à midi.",
          "say": "pah duh proh-blehm, noo lee-vruh-rohN zhuh-dee ah mee-dee",
          "means": "No problem, we will deliver on Thursday at noon."
        }
      },
      {
        "speak": {
          "text": "Pas de problème, nous livrerons jeudi à midi.",
          "say": "pah duh proh-blehm, noo lee-vruh-rohN zhuh-dee ah mee-dee",
          "means": "No problem, we will deliver on Thursday at noon."
        }
      },
      {
        "say": "Before your reply, a rule of thumb for a customer: thank them, answer the question, ask what you still need, and close politely. Four short sentences."
      },
      {
        "say": "Now your reply. You need a verb form: livrer in the future for nous. Do not guess it. Open a conjugator, find the infinitive and read the row.",
        "board": {
          "title": "Checking a verb",
          "lines": [
            "Find the infinitive first",
            "Open the right tense: futur, conditionnel…",
            "Or subjonctif présent after il faut que",
            "Compare the row with the form you wrote",
            "Copy it, then say it aloud"
          ]
        }
      },
      {
        "say": "A conjugator is a table, not a teacher. It shows que je sois, but not whether you needed the subjunctive. Spotting the trigger is still your job."
      },
      {
        "phrase": {
          "text": "Pourriez-vous confirmer l’adresse de livraison ?",
          "say": "poo-ryay-voo kohN-feer-may lah-drehs duh lee-vreh-zohN",
          "means": "Could you confirm the delivery address?"
        }
      },
      {
        "speak": {
          "text": "Pourriez-vous confirmer l’adresse de livraison ?",
          "say": "poo-ryay-voo kohN-feer-may lah-drehs duh lee-vreh-zohN",
          "means": "Could you confirm the delivery address?"
        }
      },
      {
        "speak": {
          "text": "Merci, et bonne journée.",
          "say": "mehr-see, ay buhn zhoor-nay",
          "means": "Thank you, and have a good day."
        }
      },
      {
        "say": "Pick the order to work in: read for the gist, look up only the words that block you, then write your own reply. Looking up every word wastes time."
      },
      {
        "say": "Translators like DeepL and Google Translate are fast and useful. Learn their limits, and you can use them like a professional.",
        "board": {
          "title": "Translators: use with care",
          "lines": [
            "Good for: the general meaning of a text",
            "Weak at: tu or vous, tone, idioms, jokes",
            "Weak at: a word with two meanings",
            "Never paste private or confidential text",
            "Always read the French, then fix it"
          ]
        }
      },
      {
        "say": "Use a translator as a first draft. Check key words in a dictionary and verbs in a conjugator. Keep names, addresses and health data off websites."
      },
      {
        "say": "One more habit: read a dictionary’s example sentences. If real examples use your phrase, it is probably natural. If none does, rethink it."
      },
      {
        "check": {
          "ask": "A translator turns “Could you deliver it Thursday?” into French for a client. What do you check first?",
          "replies": [
            "That it is the right length",
            "Whether vous and a polite tone fit a client",
            "Whether it has accents"
          ],
          "right": 1,
          "why": "Translators often choose the wrong register. With a client you need vous and polite forms, so check that first."
        }
      },
      {
        "check": {
          "ask": "A conjugator shows que je sois. When do you use that form?",
          "replies": [
            "After il faut que or je veux que",
            "After je sais que",
            "After j’espère que"
          ],
          "right": 0,
          "why": "Que je sois is the subjunctive, used after il faut que, je veux que, feelings and doubt. Je sais que and j’espère que take the indicative."
        }
      },
      {
        "check": {
          "ask": "Which text is safe to paste into a free online translator?",
          "replies": [
            "A friend’s medical results",
            "Your passport number and address",
            "A sentence about the weather"
          ],
          "right": 2,
          "why": "A sentence about the weather holds nothing private. Medical results, passport numbers and addresses should stay off free websites."
        }
      },
      {
        "lab": {
          "title": "Monsieur Lucien’s dictionary shelf",
          "at": 1,
          "intro": "Come to the bookstall. Monsieur Lucien keeps a shelf of dictionaries, and the customer’s message waits on his desk.",
          "steps": [
            {
              "do": "Open the dictionary",
              "see": "The entry reads: “livrer, verbe : 1. to deliver (goods) · 2. to hand over, to give up (a secret).” Lucien taps the first meaning with a pencil."
            },
            {
              "do": "Choose the meaning",
              "ask": "In the message, what does “livrer ma commande” mean?",
              "replies": [
                "To free my order",
                "To deliver my order",
                "To read my order"
              ],
              "right": 1,
              "why": "In a shop, livrer means to deliver goods. The second meaning, to hand over a secret, does not fit an order."
            },
            {
              "do": "Open the conjugator",
              "ask": "To check “que je sois”, which tense would you open?",
              "replies": [
                "Subjonctif présent",
                "Futur simple",
                "Conditionnel présent"
              ],
              "right": 0,
              "why": "Que je sois is the present subjunctive, listed as subjonctif présent in a conjugation table."
            },
            {
              "do": "Lucien’s rule",
              "see": "“Un dictionnaire, ça ne répond pas à votre place,” says Lucien. “Il vous donne les choix. C’est vous qui choisissez.” The tool gives options. You decide."
            }
          ],
          "record": "Look up three words in a French dictionary and write the meaning that fits in a sentence of your own.",
          "after": "That is how translators work: tools for the options, your judgment for the choice."
        }
      },
      {
        "translate": {
          "ask": "Write in French: Could you confirm the address, please?",
          "accept": [
            "Pourriez-vous confirmer l’adresse, s’il vous plaît ?",
            "pourriez-vous me confirmer l’adresse, s’il vous plaît",
            "pourrais-tu confirmer l’adresse, s’il te plaît"
          ],
          "hint": "Pourriez-vous … l’adresse, …"
        }
      },
      {
        "translate": {
          "ask": "Write in French: We will deliver your order on Thursday.",
          "accept": [
            "Nous livrerons votre commande jeudi.",
            "on livrera votre commande jeudi",
            "nous vous livrerons jeudi",
            "nous livrerons votre commande le jeudi"
          ],
          "hint": "Nous … votre commande jeudi."
        }
      },
      {
        "listen": {
          "text": "Il faut que je sois chez moi à midi.",
          "ask": "What does she need?",
          "replies": [
            "To be at home at noon.",
            "To leave at noon.",
            "To eat at home."
          ],
          "right": 0,
          "why": "Il faut que je sois chez moi à midi means I need to be at home at noon. Sois is the subjunctive of être."
        }
      },
      {
        "explain": {
          "ask": "Explain what you use a dictionary, a conjugator and a translator for, and one thing you never do with a translator.",
          "look": [
            "dictionary",
            "conjugator",
            "private"
          ],
          "model": "A dictionary gives meanings to choose from, a conjugator checks a verb form, and a translator gives a first draft. I never paste private text, and I never send its French without checking tone and verbs."
        }
      },
      {
        "pause": "Des questions ? Ask about any tool or about the customer’s message. Hold V to talk, or type it."
      }
    ],
    "recap": [
      "A dictionary gives several meanings: choose by part of speech, gender and the example that looks like yours.",
      "A conjugator checks the form, but you must spot the trigger. Use it for futur, conditionnel and subjonctif.",
      "A translator is a first draft: check tone (tu or vous), key words and every verb.",
      "Never paste private or confidential text into a free website."
    ],
    "words": [
      {
        "term": "un dictionnaire",
        "means": "a dictionary",
        "say": "uhN deek-syoh-nehr"
      },
      {
        "term": "la conjugaison",
        "means": "conjugation",
        "say": "lah kohN-zhew-geh-zohN"
      },
      {
        "term": "une traduction",
        "means": "a translation",
        "say": "ewn trah-dewk-syohN"
      },
      {
        "term": "livrer",
        "means": "to deliver",
        "say": "lee-vray"
      },
      {
        "term": "une commande",
        "means": "an order (goods)",
        "say": "ewn koh-mahNd"
      },
      {
        "term": "une livraison",
        "means": "a delivery",
        "say": "ewn lee-vreh-zohN"
      },
      {
        "term": "un brouillon",
        "means": "a draft",
        "say": "uhN broo-yohN"
      },
      {
        "term": "le sens",
        "means": "the meaning",
        "say": "luh sahNs"
      },
      {
        "term": "le ton",
        "means": "the tone",
        "say": "luh tohN"
      },
      {
        "term": "un client",
        "means": "a customer",
        "say": "uhN klee-ahN"
      },
      {
        "term": "une adresse",
        "means": "an address",
        "say": "ewn nah-drehs"
      },
      {
        "term": "fiable",
        "means": "reliable",
        "say": "fyahbl"
      }
    ],
    "homework": {
      "deed": "Build a glossary from a short French text and check three verbs",
      "how": "1. Find a short French text, a news item or article, on a site made for learners.\n2. Choose six words you do not know. Look each up in a dictionary and write the meaning that fits, with gender for nouns.\n3. Find three verbs in the text. Look up each in a conjugation table, and note the tense.\n4. Write the six words on one page with an example sentence each. Save it.",
      "link": "https://francaisfacile.rfi.fr/"
    }
  },
  {
    "id": "fren202-13",
    "title": "Project: plan your three-minute talk",
    "minutes": 13,
    "goals": [
      "Choose a real topic and say who the talk is for",
      "Outline four parts: opinion, plan, dream and need",
      "List twelve words and phrases you will use"
    ],
    "steps": [
      {
        "say": "Bonjour. Unit 4 is one project, carried through four lessons: a three-minute talk in French that you record, keep and can show. Today you plan it.",
        "board": {
          "title": "FREN 202 · Lesson 13: Plan your talk",
          "lines": [
            "Unit 4: Your project",
            "One recorded talk, about three minutes",
            "Four parts, four tools",
            "Today: topic, listener, outline, words"
          ]
        }
      },
      {
        "say": "The four sittings: lesson 13, plan. Lesson 14, write and record a first take. Lesson 15, check and record again. Lesson 16, finish and show.",
        "board": {
          "title": "The four sittings",
          "lines": [
            "Sitting 1: topic, outline and word list (today)",
            "Sitting 2: script and first recording",
            "Sitting 3: check it, then record again",
            "Sitting 4: finish, share, name it on a résumé"
          ]
        }
      },
      {
        "say": "Your talk has four parts of about forty-five seconds, one for each tool from this class. Each part uses a different tense or mood.",
        "board": {
          "title": "The four parts",
          "lines": [
            "Mon avis: an opinion with two reasons",
            "Mes projets: what you will do (futur simple)",
            "Mes rêves: what you would do if… (conditional)",
            "Ce qu’il faut: il faut que, je veux que"
          ]
        }
      },
      {
        "say": "Choose a topic you care about: a sport, a job you want, a trip, a change in your town. A real topic makes real sentences, and they stick."
      },
      {
        "say": "An example. Topic: learning to cook. Opinion: it matters. Plan: cook three times a week. Dream: take a class. Need: buy a good knife.",
        "board": {
          "title": "Example outline: cooking",
          "lines": [
            "Avis : je pense que cuisiner est important.",
            "Projet : je cuisinerai trois fois par semaine.",
            "Rêve : si j’avais le temps, je suivrais un cours.",
            "Besoin : il faut que j’achète un bon couteau."
          ]
        }
      },
      {
        "phrase": {
          "text": "Je pense que cuisiner est important.",
          "say": "zhuh pahNs kuh kwee-zee-nay eh taN-pohr-tahN",
          "means": "I think cooking is important."
        }
      },
      {
        "phrase": {
          "text": "Je cuisinerai trois fois par semaine.",
          "say": "zhuh kwee-zee-nuh-ray trwah fwah pahr suh-mehn",
          "means": "I will cook three times a week."
        }
      },
      {
        "phrase": {
          "text": "Si j’avais le temps, je suivrais un cours.",
          "say": "see zhah-veh luh tahN, zhuh swee-vreh uhN koor",
          "means": "If I had time, I would take a class."
        }
      },
      {
        "phrase": {
          "text": "Il faut que j’achète un bon couteau.",
          "say": "eel foh kuh zhah-sheht uhN bohN koo-toh",
          "means": "I have to buy a good knife."
        }
      },
      {
        "speak": {
          "text": "Je pense que cuisiner est important.",
          "say": "zhuh pahNs kuh kwee-zee-nay eh taN-pohr-tahN",
          "means": "I think cooking is important."
        }
      },
      {
        "speak": {
          "text": "Si j’avais le temps, je suivrais un cours.",
          "say": "see zhah-veh luh tahN, zhuh swee-vreh uhN koor",
          "means": "If I had time, I would take a class."
        }
      },
      {
        "say": "How long is three minutes? A learner speaks about eighty words a minute, so aim for 200 to 250 words in all, about sixty a part."
      },
      {
        "say": "Make a list of twelve words and phrases you will need. Take them from this class and from a dictionary. Write each with its gender or its conjugation."
      },
      {
        "say": "One rule for the whole project: use only French you can pronounce and check. A simple sentence you get right beats a grand one you get wrong."
      },
      {
        "say": "Write the goal in one line: who is it for? A friend, a teacher, or you in six months. Knowing the listener decides tu or vous."
      },
      {
        "say": "Plan how you will record. A phone’s voice memo app is enough. Pick a quiet room, hold the phone near, and speak the talk, do not read it out."
      },
      {
        "speak": {
          "text": "Il faut que j’achète un bon couteau.",
          "say": "eel foh kuh zhah-sheht uhN bohN koo-toh",
          "means": "I have to buy a good knife."
        }
      },
      {
        "say": "Keep a small notebook open as you plan. When a word or form stops you, write it down and look it up. That list will help you in lessons 14 and 15."
      },
      {
        "check": {
          "ask": "Which sentence belongs in part 3, the dream?",
          "replies": [
            "Je pense que le sport est utile.",
            "Si j’avais le temps, je ferais du judo.",
            "Il faut que je dorme plus."
          ],
          "right": 1,
          "why": "Part 3 is for what you would do, so si + imparfait with the conditional fits: si j’avais le temps, je ferais. The others are an opinion and a need."
        }
      },
      {
        "say": "Test your topic with one question: could I speak about it for a minute in English? If yes, you have enough to say. If no, choose again."
      },
      {
        "check": {
          "ask": "Which topic is best for the talk?",
          "replies": [
            "A famous topic you know nothing about",
            "Something you care about in your own life",
            "A topic with no opinion in it"
          ],
          "right": 1,
          "why": "A topic from your own life gives you real opinions, plans, dreams and needs, so the four parts fill themselves."
        }
      },
      {
        "lab": {
          "title": "The outline at the dinner table",
          "at": 2,
          "intro": "Come to the dinner table. Maëlle wants to hear your topic. Say it, and she will help you test it.",
          "steps": [
            {
              "do": "Hear her question",
              "see": "“Alors, de quoi vas-tu parler ?” Maëlle serves herself some bread and listens, her chin on her hand."
            },
            {
              "do": "Name your topic",
              "ask": "Which opener is a good way to name your topic?",
              "replies": [
                "Je voudrais parler de mon projet de voyage.",
                "Parler voyage.",
                "Mon sujet est voyager parler."
              ],
              "right": 0,
              "why": "It is a full sentence, polite, and it uses je voudrais. The others are fragments or are not French word order."
            },
            {
              "do": "Give your opinion",
              "ask": "She asks: “Quel est ton avis ?” Which is a full answer?",
              "replies": [
                "Voyager, oui.",
                "Je pense que voyager aide à comprendre les autres, parce qu’on voit d’autres vies.",
                "Voyager, c’est."
              ],
              "right": 1,
              "why": "It has an opener, a claim and a reason with parce que. The other two stop before they are an argument."
            },
            {
              "do": "Hear her verdict",
              "see": "“Bien, un sujet qui te ressemble,” says Maëlle. “On verra le reste ensuite.” A talk about something you love is half written already."
            }
          ],
          "record": "Write your topic, your listener and a four-line outline in French, one line per part.",
          "after": "A topic, a listener and a shape. That is a plan."
        }
      },
      {
        "translate": {
          "ask": "Write in French: I think cooking is important.",
          "accept": [
            "Je pense que cuisiner est important.",
            "je trouve que cuisiner est important",
            "je crois que cuisiner est important",
            "à mon avis, cuisiner est important",
            "je pense que la cuisine est importante"
          ],
          "hint": "Je pense que … est important."
        }
      },
      {
        "translate": {
          "ask": "Write in French: I will cook three times a week.",
          "accept": [
            "Je cuisinerai trois fois par semaine.",
            "je ferai la cuisine trois fois par semaine"
          ],
          "hint": "Je … trois fois par semaine."
        }
      },
      {
        "listen": {
          "text": "Quel est ton avis sur ce sujet ?",
          "ask": "What is she asking?",
          "replies": [
            "What you think.",
            "What time it is.",
            "Where you live."
          ],
          "right": 0,
          "why": "Quel est ton avis means what is your opinion. Avis is an opinion."
        }
      },
      {
        "explain": {
          "ask": "Explain in your own words the four parts of your talk and why you chose your topic.",
          "look": [
            "avis",
            "projets",
            "rêves"
          ],
          "model": "The parts are my opinion, my plans in the future, my dreams in the conditional, and what I need with il faut que. I chose a topic from my own life so each part is real."
        }
      },
      {
        "pause": "Des questions ? Ask about the plan, the topic or any phrase. Hold V to talk, or type it."
      }
    ],
    "recap": [
      "The talk: about three minutes, four parts of about forty-five seconds, 200–250 words.",
      "Mon avis, mes projets (futur simple), mes rêves (conditional), ce qu’il faut (subjunctive).",
      "Choose a real topic and name your listener: it decides tu or vous.",
      "Plan the four sittings: plan, script and take one, check and take two, finish and show."
    ],
    "words": [
      {
        "term": "un sujet",
        "means": "a topic",
        "say": "uhN sew-zheh"
      },
      {
        "term": "un plan",
        "means": "a plan",
        "say": "uhN plahN"
      },
      {
        "term": "un objectif",
        "means": "a goal",
        "say": "uhN nohb-zhehk-teef"
      },
      {
        "term": "un rêve",
        "means": "a dream",
        "say": "uhN rehv"
      },
      {
        "term": "un besoin",
        "means": "a need",
        "say": "uhN buh-zwaN"
      },
      {
        "term": "une présentation",
        "means": "a presentation",
        "say": "ewn pray-zahN-tah-syohN"
      },
      {
        "term": "un enregistrement",
        "means": "a recording",
        "say": "uhN nahN-ruh-zheestr-mahN"
      },
      {
        "term": "enregistrer",
        "means": "to record",
        "say": "ahN-ruh-zhee-stray"
      },
      {
        "term": "la durée",
        "means": "the length",
        "say": "lah dew-ray"
      },
      {
        "term": "un mot",
        "means": "a word",
        "say": "uhN moh"
      },
      {
        "term": "une phrase",
        "means": "a sentence",
        "say": "ewn frahz"
      },
      {
        "term": "cuisiner",
        "means": "to cook",
        "say": "kwee-zee-nay"
      }
    ],
    "homework": {
      "deed": "Plan your three-minute French talk: topic, listener, outline, word list",
      "how": "1. Choose a topic from your own life and write it in French in one sentence.\n2. Write who the talk is for, and whether you will use tu or vous.\n3. Write a four-line outline, one line per part: avis, projet, rêve, besoin.\n4. List twelve words or phrases you will need, with gender or verb forms checked.\n5. Save it as one page. It is the plan for the next three lessons."
    }
  },
  {
    "id": "fren202-14",
    "title": "Project: write the script and record a first take",
    "minutes": 14,
    "goals": [
      "Write the four parts of your script with the right tenses",
      "Link your sentences so the talk flows when spoken",
      "Record a first take and listen back with a pen"
    ],
    "steps": [
      {
        "say": "Bonjour. Today the plan becomes words. Write for the ear: short sentences, words you can pronounce, and linking words that carry a listener along.",
        "board": {
          "title": "FREN 202 · Lesson 14: Script and first take",
          "lines": [
            "Write it to be spoken",
            "Short sentences, linking words",
            "Record on your phone",
            "Listen back once, with a pen"
          ]
        }
      },
      {
        "say": "Start with a greeting and your topic, then four parts, then thanks. Do not memorize it. Just keep the first sentence of each part clear in your head.",
        "board": {
          "title": "Linking words for a talk",
          "lines": [
            "D’abord, ensuite, enfin",
            "Par exemple · c’est pourquoi · donc",
            "En revanche · pourtant · cependant",
            "Pour finir, je voudrais dire que…",
            "Merci de votre attention."
          ]
        }
      },
      {
        "phrase": {
          "text": "Aujourd’hui, je voudrais parler de la cuisine.",
          "say": "oh-zhoor-dwee, zhuh voo-dreh pahr-lay duh lah kwee-zeen",
          "means": "Today I would like to talk about cooking."
        }
      },
      {
        "speak": {
          "text": "Aujourd’hui, je voudrais parler de la cuisine.",
          "say": "oh-zhoor-dwee, zhuh voo-dreh pahr-lay duh lah kwee-zeen",
          "means": "Today I would like to talk about cooking."
        }
      },
      {
        "say": "Take one part: mes projets. Each sentence has the future and a time word. A plan with a date sounds real, and it is a plan you keep.",
        "board": {
          "title": "Mes projets: a model",
          "lines": [
            "Cette année, je ferai des progrès en français.",
            "Chaque semaine, j’écouterai une émission.",
            "Quand j’aurai fini ce cours, je lirai un livre.",
            "Dès que je pourrai, je voyagerai en France."
          ]
        }
      },
      {
        "phrase": {
          "text": "Dès que je pourrai, je voyagerai en France.",
          "say": "deh kuh zhuh poo-ray, zhuh vwah-yah-zhuh-ray ahN frahNs",
          "means": "As soon as I can, I will travel to France."
        }
      },
      {
        "speak": {
          "text": "Dès que je pourrai, je voyagerai en France.",
          "say": "deh kuh zhuh poo-ray, zhuh vwah-yah-zhuh-ray ahN frahNs",
          "means": "As soon as I can, I will travel to France."
        }
      },
      {
        "say": "Before you write, put each part’s tool beside it. This is the check from unit 1, and it is also your safety net as you write.",
        "board": {
          "title": "Check your tenses",
          "lines": [
            "Opinion: je pense que + present",
            "Plan: futur simple; quand + future",
            "Dream: si + imparfait, then the conditional",
            "Need: il faut que + subjunctive"
          ]
        }
      },
      {
        "say": "Write each part’s first sentence first, then fill in. A script on four clear openings is easy to speak, and easy to pick up if you lose your place."
      },
      {
        "say": "Stop writing at 200 to 250 words. Then read it aloud once, with a timer. Over four minutes, cut. Under two, add an example."
      },
      {
        "phrase": {
          "text": "Pour finir, je voudrais dire que c’est un bon projet.",
          "say": "poor fee-neer, zhuh voo-dreh deer kuh seh tuhN bohN proh-zheh",
          "means": "To finish, I would like to say it is a good project."
        }
      },
      {
        "phrase": {
          "text": "Merci de votre attention.",
          "say": "mehr-see duh voh-truh ah-tahN-syohN",
          "means": "Thank you for your attention."
        }
      },
      {
        "speak": {
          "text": "Merci de votre attention.",
          "say": "mehr-see duh voh-truh ah-tahN-syohN",
          "means": "Thank you for your attention."
        }
      },
      {
        "say": "Now record. Use your phone’s voice memo or the camera. Sit up, speak slowly, and do not stop for a mistake. Finish the whole talk, once."
      },
      {
        "say": "Posture and pace matter more than accent. Breathe between sentences. A listener forgives a mistake but not a rush."
      },
      {
        "say": "A complete, imperfect take is worth more than a perfect start. You can fix a word later. You cannot fix a talk you stopped halfway."
      },
      {
        "say": "Then listen back once, with a pen. Mark three places: a word you stumbled on, a verb you were unsure of, and a sentence that ran too long."
      },
      {
        "say": "A word on pronunciation: you can look up how a word sounds in an online dictionary with audio. Listen once, repeat it three times, and move on."
      },
      {
        "check": {
          "ask": "Which sentence belongs in the “plans” part?",
          "replies": [
            "Si j’avais plus de temps, je lirais.",
            "Dès que je pourrai, je voyagerai en France.",
            "Il faut que je lise un livre."
          ],
          "right": 1,
          "why": "Plans use the futur simple, often with a time word like dès que. The first is a dream, and the last is a need."
        }
      },
      {
        "check": {
          "ask": "Your first take has a mistake in the middle. What do you do?",
          "replies": [
            "Keep going to the end, then fix it later",
            "Stop and start again from the top",
            "Delete it and give up"
          ],
          "right": 0,
          "why": "Finish the whole take. A complete take shows you what to fix, and starting over every time keeps you in the first sentence."
        }
      },
      {
        "check": {
          "ask": "Your script runs six minutes when read aloud. What now?",
          "replies": [
            "Speak much faster",
            "Leave it as it is",
            "Cut it toward three minutes"
          ],
          "right": 2,
          "why": "The project is a three-minute talk. Cut the weakest example and extra words. Speaking faster only hides your mistakes."
        }
      },
      {
        "lab": {
          "title": "The recording desk",
          "at": 0,
          "intro": "Come to the demonstration table. A recorder, a clock and a script lie ready, as in a radio studio. Try a short take.",
          "steps": [
            {
              "do": "Read the script",
              "see": "The clock reads 4 min 50 s for a full read-through. A pen lies on the script, next to a stack of index cards."
            },
            {
              "do": "Fix the length",
              "ask": "The talk runs 4 min 50 s. What is the best change?",
              "replies": [
                "Add a new part",
                "Cut the weakest example and some words",
                "Record it again, faster"
              ],
              "right": 1,
              "why": "The target is about three minutes. Cut the weakest example and extra words. A new part makes it longer, and speed makes it harder to follow."
            },
            {
              "do": "Choose the opening",
              "ask": "Which opening is right for a talk to a teacher?",
              "replies": [
                "Salut, ça va ? Bon, alors…",
                "Bonjour Madame, aujourd’hui, je voudrais parler de la cuisine.",
                "Eh, écoutez !"
              ],
              "right": 1,
              "why": "It is polite, uses vous-register, and states the topic at once. Salut and eh are for friends."
            },
            {
              "do": "Press record",
              "see": "The red light comes on. A small voice behind you whispers: “Doucement. Une phrase à la fois.” Slowly, one sentence at a time."
            }
          ],
          "record": "Read your script aloud once with a timer, and write the time at the top.",
          "after": "A script, a clock and a take. That is how a talk is made."
        }
      },
      {
        "say": "If a sentence is hard to say, shorten it. Two short sentences are better than one that you trip over. Your listener cares about clarity."
      },
      {
        "translate": {
          "ask": "Write in French: Today I would like to talk about cooking.",
          "accept": [
            "Aujourd’hui, je voudrais parler de la cuisine.",
            "aujourd’hui, j’aimerais parler de la cuisine",
            "aujourd’hui je voudrais parler de la cuisine",
            "aujourd’hui, je voudrais parler de cuisiner"
          ],
          "hint": "Aujourd’hui, je … parler de …"
        }
      },
      {
        "translate": {
          "ask": "Write in French: Thank you for your attention.",
          "accept": [
            "Merci de votre attention.",
            "merci pour votre attention",
            "je vous remercie de votre attention",
            "je vous remercie pour votre attention"
          ],
          "hint": "Merci de votre …"
        }
      },
      {
        "listen": {
          "text": "Dès que je pourrai, je voyagerai en France.",
          "ask": "What does the speaker plan?",
          "replies": [
            "To visit France last year.",
            "To travel to France as soon as she can.",
            "To stay home."
          ],
          "right": 1,
          "why": "Dès que je pourrai means as soon as I can, and je voyagerai is the future. She plans to travel to France."
        }
      },
      {
        "note": {
          "prompt": "After listening to your first take, write your three marks: a word you stumbled on, a verb you doubt, a sentence that ran too long.",
          "example": "Word: couteau. Verb: que j’achète. Long sentence: the one about the class."
        }
      },
      {
        "pause": "Des questions ? Ask about the script, the timing or the recording. Hold V to talk, or type it."
      }
    ],
    "recap": [
      "Write for the ear: short sentences, time words and linking words, 200 to 250 words.",
      "Put each part’s tool beside it: present, futur simple, si + conditional, il faut que + subjunctive.",
      "Time it, then record the whole talk once without stopping.",
      "Listen back with a pen and mark a word, a verb and a long sentence."
    ],
    "words": [
      {
        "term": "un discours",
        "means": "a talk, a speech",
        "say": "uhN dees-koor"
      },
      {
        "term": "le texte",
        "means": "the text",
        "say": "luh tehkst"
      },
      {
        "term": "pour finir",
        "means": "to finish",
        "say": "poor fee-neer"
      },
      {
        "term": "merci de votre attention",
        "means": "thank you for your attention",
        "say": "mehr-see duh voh-truh ah-tahN-syohN"
      },
      {
        "term": "écouter",
        "means": "to listen",
        "say": "ay-koo-tay"
      },
      {
        "term": "une prise",
        "means": "a take (recording)",
        "say": "ewn preez"
      },
      {
        "term": "chaque semaine",
        "means": "every week",
        "say": "shahk suh-mehn"
      },
      {
        "term": "cette année",
        "means": "this year",
        "say": "seht ah-nay"
      },
      {
        "term": "un chronomètre",
        "means": "a stopwatch",
        "say": "uhN kroh-noh-mehtr"
      },
      {
        "term": "aujourd’hui",
        "means": "today",
        "say": "oh-zhoor-dwee"
      },
      {
        "term": "ralentir",
        "means": "to slow down",
        "say": "rah-lahN-teer"
      }
    ],
    "homework": {
      "deed": "Write your French script and record your first take",
      "how": "1. From your outline, write the script: a greeting, four parts and a thank you, 200 to 250 words.\n2. Beside each part, write its tool: present, futur simple, si + conditional, il faut que.\n3. Read it aloud once with a timer. Cut or add until it is near three minutes.\n4. Record the whole talk on your phone without stopping. Name the file take-1.\n5. Listen once and write your three marks. Keep the script, the recording and the marks."
    }
  },
  {
    "id": "fren202-15",
    "title": "Project: check it, get feedback and record again",
    "minutes": 13,
    "goals": [
      "Check a script against a list of four",
      "Get feedback from a real listener and use it",
      "Record a better second take"
    ],
    "steps": [
      {
        "say": "Bonjour. Good work is checked work. You made a first take. Now find what is wrong, fix it with real tools and record again, as professionals do.",
        "board": {
          "title": "FREN 202 · Lesson 15: Check and improve",
          "lines": [
            "Four checks, one at a time",
            "Fix with the conjugator",
            "Ask a real listener",
            "Record take two"
          ]
        }
      },
      {
        "say": "Take the four checks one at a time, with a pencil. Do not look for everything at once. Mood first, because that is what this class is about.",
        "board": {
          "title": "The four checks",
          "lines": [
            "1. Triggers: the right mood after each que",
            "2. Forms: every verb checked in a conjugator",
            "3. Gender and agreement: un or une, le or la",
            "4. Tone and length: tu or vous, under four minutes"
          ]
        }
      },
      {
        "say": "Here is a worked example. The draft says: il faut que je vais au marché. Check 1 finds the trigger, il faut que. Check 2 finds the form, que j’aille.",
        "board": {
          "title": "A worked example",
          "lines": [
            "Draft: Il faut que je vais au marché.",
            "Check 1: il faut que needs the subjunctive",
            "Check 2: aller gives que j’aille",
            "Fixed: Il faut que j’aille au marché.",
            "Another: si je serais riche → si j’étais riche"
          ]
        }
      },
      {
        "phrase": {
          "text": "Il faut que j’aille au marché.",
          "say": "eel foh kuh zhahy oh mahr-shay",
          "means": "I have to go to the market."
        }
      },
      {
        "phrase": {
          "text": "Si j’étais riche, je voyagerais.",
          "say": "see zhay-teh reesh, zhuh vwah-yah-zhuh-reh",
          "means": "If I were rich, I would travel."
        }
      },
      {
        "speak": {
          "text": "Il faut que j’aille au marché.",
          "say": "eel foh kuh zhahy oh mahr-shay",
          "means": "I have to go to the market."
        }
      },
      {
        "phrase": {
          "text": "Je ne pense pas que ce soit possible.",
          "say": "zhuh nuh pahNs pah kuh suh swah poh-seebl",
          "means": "I don’t think it is possible."
        }
      },
      {
        "speak": {
          "text": "Si j’étais riche, je voyagerais.",
          "say": "see zhay-teh reesh, zhuh vwah-yah-zhuh-reh",
          "means": "If I were rich, I would travel."
        }
      },
      {
        "phrase": {
          "text": "Dès que j’aurai le temps, je commencerai.",
          "say": "deh kuh zhoh-ray luh tahN, zhuh koh-mahN-suh-ray",
          "means": "As soon as I have time, I will begin."
        }
      },
      {
        "speak": {
          "text": "Je ne pense pas que ce soit possible.",
          "say": "zhuh nuh pahNs pah kuh suh swah poh-seebl",
          "means": "I don’t think it is possible."
        }
      },
      {
        "say": "Here are the four checks as a habit. One pass for each check, not all at once. Four short passes are faster and more reliable than one long one."
      },
      {
        "say": "Now find a real listener: a French speaker, a teacher or a partner you trust. Ask for one clear thing and two to fix. Share no private details."
      },
      {
        "say": "If you cannot find a person, listen to your own take the next day with fresh ears, or play it to a patient friend and ask: where did you lose me?"
      },
      {
        "say": "Receive feedback without arguing. Write down what you hear, say thank you, and fix one thing at a time. If two people disagree, a dictionary decides.",
        "board": {
          "title": "Questions to ask a listener",
          "lines": [
            "Quelle partie était la plus claire ?",
            "Où est-ce que vous vous êtes perdu(e) ?",
            "Y a-t-il des mots que je prononce mal ?",
            "Mon français sonne-t-il naturel ?"
          ]
        }
      },
      {
        "say": "Then record take two. Fix the marked places first, then record the whole talk again, start to finish. Take two should be steadier."
      },
      {
        "say": "If a listener corrects your pronunciation, say the word three times and move on. Do not stop the talk to fix one sound."
      },
      {
        "say": "Do not aim for perfect. Aim for better than take one, in three ways you can name: fewer mood mistakes, a steadier pace, and a clearer ending."
      },
      {
        "say": "When feedback surprises you, check it. Look up the word or form yourself, so you learn the rule and not just the fix."
      },
      {
        "check": {
          "ask": "In your script: “Je veux que tu viens.” Which check catches it?",
          "replies": [
            "Check 1: the trigger needs the subjunctive",
            "Check 3: gender",
            "Check 4: length"
          ],
          "right": 0,
          "why": "Je veux que is a trigger, so the verb should be the subjunctive: que tu viennes. Checks 3 and 4 are about gender and length."
        }
      },
      {
        "check": {
          "ask": "A listener says one part was confusing. What do you do?",
          "replies": [
            "Argue that it was clear",
            "Rewrite that part in shorter sentences",
            "Cut the whole talk"
          ],
          "right": 1,
          "why": "Shorter sentences are the usual cure for a confusing part. Arguing loses the feedback, and cutting everything is too much."
        }
      },
      {
        "check": {
          "ask": "Which is a good use of take two?",
          "replies": [
            "Record it exactly as take one",
            "Skip the fixes",
            "Fix the marked places, then record it all again"
          ],
          "right": 2,
          "why": "Take two should use what you learned: fix the marks, then record the whole talk, so you can hear the improvement."
        }
      },
      {
        "lab": {
          "title": "Monsieur Lucien proofreads",
          "at": 1,
          "intro": "Come to the bookstall. Monsieur Lucien proofreads a draft with a red pencil. See if you catch what he catches.",
          "steps": [
            {
              "do": "Read the draft",
              "see": "The draft reads: “Je pense que c’est important. Il faut que je fais du sport. Si j’aurais le temps, j’irais.” Three sentences, and Lucien’s pencil hovers over two."
            },
            {
              "do": "Find the mood mistake",
              "ask": "Which sentence has an error of mood?",
              "replies": [
                "Je pense que c’est important.",
                "Il faut que je fais du sport.",
                "Si j’aurais le temps, j’irais."
              ],
              "right": 1,
              "why": "Il faut que needs the subjunctive: que je fasse. The first sentence is correct, and the third has a tense mistake after si."
            },
            {
              "do": "Fix the si sentence",
              "ask": "Fix the third sentence.",
              "replies": [
                "Si j’aurais le temps, j’irais.",
                "Si j’avais le temps, j’irais.",
                "Si j’ai le temps, j’irais."
              ],
              "right": 1,
              "why": "After si, use the imparfait with the conditional: si j’avais le temps, j’irais. Si j’ai would go with the future."
            },
            {
              "do": "Lucien nods",
              "see": "“Voilà,” says Lucien, capping his pencil. “Un brouillon, c’est fait pour être corrigé. Deux fois, ce n’est pas une honte.” A draft is made to be corrected."
            }
          ],
          "record": "Apply the four checks to your script and write the corrections beside it.",
          "after": "You found the mood mistake and the si mistake. That is real editing."
        }
      },
      {
        "say": "Keep every version. Take one, take two, your marked script. Looking back at them is the proof that you improved, and it feels good."
      },
      {
        "translate": {
          "ask": "Write in French: I have to go to the market.",
          "accept": [
            "Il faut que j’aille au marché.",
            "je dois aller au marché"
          ],
          "hint": "Il faut que j’… au marché."
        }
      },
      {
        "translate": {
          "ask": "Write in French: If I were rich, I would travel.",
          "accept": [
            "Si j’étais riche, je voyagerais.",
            "si j’étais riche je voyagerais",
            "si j’étais riche, je ferais le tour du monde"
          ],
          "hint": "Si j’… riche, je …"
        }
      },
      {
        "listen": {
          "text": "Quelle partie était la plus claire ?",
          "ask": "What is she asking?",
          "replies": [
            "Which part was clearest.",
            "Which part was longest.",
            "Which part was last."
          ],
          "right": 0,
          "why": "Quelle partie était la plus claire means which part was the clearest. It is a good question for a listener."
        }
      },
      {
        "explain": {
          "ask": "Explain how you check a script, and what you do with a listener’s feedback.",
          "look": [
            "mood",
            "conjugator",
            "listener"
          ],
          "model": "I check the mood after each trigger, every verb in a conjugator, the gender of nouns, and the tone and length. I ask a listener what was clear, fix one thing at a time and record again."
        }
      },
      {
        "pause": "Des questions ? Ask about the checks, the feedback or the second take. Hold V to talk, or type it."
      }
    ],
    "recap": [
      "Four checks: triggers and mood, forms in a conjugator, gender and agreement, tone and length.",
      "Ask a real listener: what was clear, what was lost. Fix one thing at a time.",
      "Keep both takes. Take two should be better in ways you can name.",
      "A draft is made to be corrected. Checking twice is not shame, it is the method."
    ],
    "words": [
      {
        "term": "la vérification",
        "means": "the check",
        "say": "lah vay-ree-fee-kah-syohN"
      },
      {
        "term": "corriger",
        "means": "to correct",
        "say": "koh-ree-zhay"
      },
      {
        "term": "une erreur",
        "means": "a mistake",
        "say": "ewn eh-ruhr"
      },
      {
        "term": "la prononciation",
        "means": "pronunciation",
        "say": "lah proh-nohN-syah-syohN"
      },
      {
        "term": "un brouillon",
        "means": "a draft",
        "say": "uhN broo-yohN"
      },
      {
        "term": "naturel",
        "means": "natural",
        "say": "nah-tew-rehl"
      },
      {
        "term": "clair",
        "means": "clear",
        "say": "klehr"
      },
      {
        "term": "un conseil",
        "means": "a piece of advice",
        "say": "uhN kohN-say"
      },
      {
        "term": "se tromper",
        "means": "to make a mistake",
        "say": "suh trohN-pay"
      },
      {
        "term": "améliorer",
        "means": "to improve",
        "say": "ah-may-lyoh-ray"
      },
      {
        "term": "un commentaire",
        "means": "a comment",
        "say": "uhN koh-mahN-tehr"
      }
    ],
    "homework": {
      "deed": "Check your script, get feedback and record take two",
      "how": "1. Apply the four checks to your script with a pencil: triggers, forms, gender, tone and length.\n2. Fix every verb you doubt with a conjugator or a dictionary.\n3. Ask one real listener, such as a teacher, a French-speaking friend or an exchange partner, for one clear thing and two things to fix. Share no private details.\n4. Record take two of the whole talk.\n5. Keep both takes and write three things that got better.",
      "link": "https://leconjugueur.lefigaro.fr/"
    }
  },
  {
    "id": "fren202-16",
    "title": "Project: finish it, show it and name it on a résumé",
    "minutes": 13,
    "goals": [
      "Finish the talk and keep it in a portfolio folder",
      "Describe your French honestly on a résumé",
      "Say in French what you can do and what you will learn next"
    ],
    "steps": [
      {
        "say": "Bonjour. This is the last lesson of the class, and your project is nearly done. Today you finish it, keep it, and learn to say honestly what it shows.",
        "board": {
          "title": "FREN 202 · Lesson 16: Finish and show it",
          "lines": [
            "Final take and a short script",
            "Show it to one person",
            "Résumé and portfolio",
            "Interview: say it in French"
          ]
        }
      },
      {
        "say": "Finish well. Listen to take two, fix only the marks that matter, then record your final take. Name the file clearly, in a folder of its own.",
        "board": {
          "title": "Your French portfolio folder",
          "lines": [
            "The final recording, audio or video",
            "The final script, checked",
            "Your list of twelve words",
            "A note on what you fixed since take one"
          ]
        }
      },
      {
        "say": "A portfolio needs no website. A folder on your computer or in a free cloud drive is enough, if you can open it and show real work."
      },
      {
        "say": "Show it to one real person. Send the recording to a friend, a teacher or a French-speaking contact, with a short message in French.",
        "board": {
          "title": "The message",
          "lines": [
            "Bonjour ! Voici ma présentation de trois minutes.",
            "Je voudrais savoir ce que vous en pensez.",
            "Il faut que je progresse encore : dites-moi tout.",
            "Merci beaucoup !"
          ]
        }
      },
      {
        "phrase": {
          "text": "Voici ma présentation de trois minutes.",
          "say": "vwah-see mah pray-zahN-tah-syohN duh trwah mee-newt",
          "means": "Here is my three-minute talk."
        }
      },
      {
        "phrase": {
          "text": "Je voudrais savoir ce que vous en pensez.",
          "say": "zhuh voo-dreh sah-vwahr suh kuh voo zahN pahN-say",
          "means": "I would like to know what you think of it."
        }
      },
      {
        "speak": {
          "text": "Voici ma présentation de trois minutes.",
          "say": "vwah-see mah pray-zahN-tah-syohN duh trwah mee-newt",
          "means": "Here is my three-minute talk."
        }
      },
      {
        "speak": {
          "text": "Je voudrais savoir ce que vous en pensez.",
          "say": "zhuh voo-dreh sah-vwahr suh kuh voo zahN pahN-say",
          "means": "I would like to know what you think of it."
        }
      },
      {
        "say": "A talk nobody hears is a diary. A talk someone has heard is a skill with proof. That is why sharing matters, even when it feels scary."
      },
      {
        "say": "Check the folder one last time. Can a stranger open it and understand what each file is? Clear names are part of the work."
      },
      {
        "say": "Now the résumé. The CEFR is the European scale for language level: A1 and A2 for beginners, B1 and B2 for independent users, C1 and C2 for advanced.",
        "board": {
          "title": "French on a résumé",
          "lines": [
            "CEFR levels: A1, A2, B1, B2, C1, C2",
            "Self-assess honestly; an exam gives proof",
            "Example: French, conversational (self-assessed A2–B1)",
            "Add proof: a recorded talk, on request",
            "DELF is the official diploma, A1 to B2"
          ]
        }
      },
      {
        "say": "Never claim more than you can show. Fluent invites a conversation you cannot yet hold. Conversational, with a recorded talk, invites a good one."
      },
      {
        "say": "DELF is the official French diploma for non-native speakers, from A1 to B2. An exam gives an employer proof you cannot give yourself."
      },
      {
        "say": "In an interview, speak in short, honest sentences. Say what you can do, then what you will do next. That is the same tense structure as your talk.",
        "board": {
          "title": "In an interview, in French",
          "lines": [
            "Je parle français à un niveau intermédiaire.",
            "Je peux donner mon avis et parler de mes projets.",
            "Je voudrais continuer à progresser.",
            "L’année prochaine, je lirai un livre en français."
          ]
        }
      },
      {
        "phrase": {
          "text": "Je peux donner mon avis et parler de mes projets.",
          "say": "zhuh puh doh-nay mohN nah-vee ay pahr-lay duh may proh-zheh",
          "means": "I can give my opinion and talk about my plans."
        }
      },
      {
        "phrase": {
          "text": "Je continuerai à apprendre le français.",
          "say": "zhuh kohN-tee-new-ray ah ah-prahNdr luh frahN-seh",
          "means": "I will keep learning French."
        }
      },
      {
        "speak": {
          "text": "Je continuerai à apprendre le français.",
          "say": "zhuh kohN-tee-new-ray ah ah-prahNdr luh frahN-seh",
          "means": "I will keep learning French."
        }
      },
      {
        "say": "Your project is a real piece of French, and you made it. In a job or at school, you can point to it and say: I did this, and here is how."
      },
      {
        "say": "What next? FREN 301 teaches reading real things, FREN 302 real conversation. In between, speak weekly with a real person if you can."
      },
      {
        "check": {
          "ask": "Which line is the most honest for a résumé?",
          "replies": [
            "French: fluent",
            "French: native-level",
            "French: conversational (self-assessed), recorded talk on request"
          ],
          "right": 2,
          "why": "It states a modest level and offers proof. Fluent and native-level promise more than you can show."
        }
      },
      {
        "check": {
          "ask": "What is a portfolio, for this project?",
          "replies": [
            "A folder of real work you can show",
            "A list of grades you got",
            "A promise to study more"
          ],
          "right": 0,
          "why": "A portfolio holds real work: your recording, your script and your word list. It lets someone see what you can do."
        }
      },
      {
        "lab": {
          "title": "The dinner-table showing",
          "at": 2,
          "intro": "Come to the dinner table. Maëlle is the guest, and the whole table waits to hear what you did.",
          "steps": [
            {
              "do": "Hear her question",
              "see": "“Alors, tu as fini ton projet ? Raconte !” Maëlle sets down her glass and turns her whole chair toward you."
            },
            {
              "do": "Tell her about it",
              "ask": "How do you answer, honestly and well?",
              "replies": [
                "Oui, parfait, je suis bilingue.",
                "Oui, j’ai enregistré un discours de trois minutes sur mon avis et mes projets.",
                "Non."
              ],
              "right": 1,
              "why": "It is true, specific and uses the passé composé from FREN 201. Claiming to be bilingual is not honest, and non gives nothing."
            },
            {
              "do": "Say what comes next",
              "ask": "She asks: “Et après ?” Which is the best plan?",
              "replies": [
                "Rien, c’est fini.",
                "Je continuerai à parler français chaque semaine.",
                "Je ne sais pas."
              ],
              "right": 1,
              "why": "A plan in the futur simple shows you will keep going. The other two end the conversation."
            },
            {
              "do": "Hear her toast",
              "see": "Maëlle raises her glass: “À ton français ! Et à la prochaine conversation.” Around the table, glasses touch. You have a talk and something to show for it."
            }
          ],
          "record": "Write your résumé line for French and one sentence in French about what you will do next.",
          "after": "You told it honestly, in the right tenses. Voilà."
        }
      },
      {
        "translate": {
          "ask": "Write in French: I will keep learning French.",
          "accept": [
            "Je continuerai à apprendre le français.",
            "je continuerai d’apprendre le français"
          ],
          "hint": "Je continuerai à … le français."
        }
      },
      {
        "translate": {
          "ask": "Write in French: Here is my three-minute talk.",
          "accept": [
            "Voici ma présentation de trois minutes.",
            "voici mon discours de trois minutes",
            "voici mon exposé de trois minutes",
            "voilà ma présentation de trois minutes"
          ],
          "hint": "Voici ma … de trois minutes."
        }
      },
      {
        "listen": {
          "text": "Je peux donner mon avis et parler de mes projets.",
          "ask": "What can she do?",
          "replies": [
            "Cook and paint.",
            "Write a book.",
            "Give her opinion and talk about her plans."
          ],
          "right": 2,
          "why": "Donner son avis is to give an opinion, and parler de ses projets is to talk about plans."
        }
      },
      {
        "note": {
          "prompt": "Write your résumé line for French, and one sentence in French about what you will do next.",
          "example": "French: conversational (self-assessed). L’année prochaine, je lirai un livre en français."
        }
      },
      {
        "pause": "Des questions ? Ask about the résumé, the portfolio or what to learn next. Hold V to talk, or type it."
      }
    ],
    "recap": [
      "Finish: a final take, a checked script and your word list, kept in one folder with dates.",
      "Show it to one real person: a talk someone has heard is a skill with proof.",
      "On a résumé be honest: conversational, self-assessed, with the recorded talk on request. DELF gives official proof.",
      "Say it in French: what you can do, then what you will do next. Continue to FREN 301 and 302."
    ],
    "words": [
      {
        "term": "un dossier",
        "means": "a folder",
        "say": "uhN doh-syay"
      },
      {
        "term": "un CV",
        "means": "a résumé",
        "say": "uhN say-vay"
      },
      {
        "term": "le niveau",
        "means": "the level",
        "say": "luh nee-voh"
      },
      {
        "term": "un entretien",
        "means": "an interview",
        "say": "uhN nahN-truh-tyaN"
      },
      {
        "term": "capable",
        "means": "able, capable",
        "say": "kah-pahbl"
      },
      {
        "term": "progresser",
        "means": "to make progress",
        "say": "proh-greh-say"
      },
      {
        "term": "continuer",
        "means": "to continue",
        "say": "kohN-tee-new-ay"
      },
      {
        "term": "un échange",
        "means": "an exchange",
        "say": "uhN nay-shahNzh"
      },
      {
        "term": "voici",
        "means": "here is",
        "say": "vwah-see"
      },
      {
        "term": "honnête",
        "means": "honest",
        "say": "oh-neht"
      },
      {
        "term": "montrer",
        "means": "to show",
        "say": "mohN-tray"
      },
      {
        "term": "le projet",
        "means": "the project",
        "say": "luh proh-zheh"
      }
    ],
    "homework": {
      "deed": "Finish your French talk, share it with one person and write your résumé line",
      "how": "1. Listen to take two and fix only the marks that matter. Record your final take.\n2. Make a folder with the final recording, the checked script, your twelve words and a note of what you fixed. Date every file.\n3. Send the recording to one person, with a short French message like Voici ma présentation de trois minutes.\n4. Write a résumé line for your French with a level you can honestly defend.\n5. Write two French sentences for an interview: what you can do, and what you will do next.",
      "link": "https://www.france-education-international.fr/"
    }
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
  {
    "ask": "A friend says the exam was easy. You doubt it. Which reply is correct?",
    "replies": [
      "Je ne pense pas que c’était facile.",
      "Je pense que ce soit facile.",
      "Je ne pense pas que ce soit facile.",
      "Je pense que ce serait facile."
    ],
    "right": 2,
    "why": "Je ne pense pas que expresses doubt, so it takes the subjunctive: que ce soit. Je pense que takes an ordinary verb, and the others mix up the moods."
  },
  {
    "ask": "Complete: “Quand nous ___ à Paris, nous visiterons le musée.” (arriver)",
    "replies": [
      "arrivons",
      "arriverons",
      "arriverions",
      "arrivions"
    ],
    "right": 1,
    "why": "The arrival is still ahead, so quand takes the futur simple: nous arriverons. Arriverions is the conditional."
  },
  {
    "ask": "Complete: “Si tu ___ plus tôt, tu ne serais pas en retard.” (partir)",
    "replies": [
      "partirais",
      "partiras",
      "partirions",
      "partais"
    ],
    "right": 3,
    "why": "Si takes the imparfait when the main part is the conditional: si tu partais, tu ne serais pas en retard. The conditional never follows si."
  },
  {
    "ask": "Which sentence uses the correct mood?",
    "replies": [
      "Il faut que tu viennes demain.",
      "Je suis sûr que tu viennes.",
      "J’espère que tu viennes demain.",
      "Je sais que tu viennes."
    ],
    "right": 0,
    "why": "Il faut que needs the subjunctive. Je suis sûr que, je sais que and j’espère que take the indicative."
  },
  {
    "ask": "At a hotel desk you want a quiet room. Which request is the most polite?",
    "replies": [
      "Je veux une chambre calme.",
      "Donnez-moi une chambre calme.",
      "Je voudrais savoir si vous auriez une chambre calme.",
      "Vous avez une chambre calme ?"
    ],
    "right": 2,
    "why": "Je voudrais savoir si… with the conditional is the top rung of the ladder. Je veux and donnez-moi are blunt, and the last is plain."
  },
  {
    "ask": "You email a landlord whose name you do not know. Which opening and closing pair fits?",
    "replies": [
      "Salut, / Bises,",
      "Madame, Monsieur, / Cordialement,",
      "Coucou, / À plus,",
      "Cher ami, / Gros bisous,"
    ],
    "right": 1,
    "why": "Madame, Monsieur, and cordialement are the standard formal pair. The others are for friends and family."
  },
  {
    "ask": "On the phone you did not catch what the clerk said. Which is the best reply?",
    "replies": [
      "Quoi ?",
      "Je ne comprends rien !",
      "Parlez français !",
      "Pardon, pourriez-vous répéter plus lentement ?"
    ],
    "right": 3,
    "why": "It is polite, specific and asks for exactly what you need. The others are rude or unhelpful."
  },
  {
    "ask": "In the minutes of a meeting, which sentence records a decision?",
    "replies": [
      "Nous ouvrirons à sept heures samedi.",
      "Nous ouvrions à sept heures.",
      "Il faut que nous ouvririons à sept heures.",
      "Nous avons ouvert hier."
    ],
    "right": 0,
    "why": "A decision is about the future, so it uses the futur simple: nous ouvrirons. The other sentences use past tenses or the wrong mood."
  },
  {
    "ask": "A translator gives you a French sentence for a client. What should you check before sending it?",
    "replies": [
      "Whether it is longer than your own",
      "Whether it has an accent",
      "Nothing, it is always right",
      "Whether vous, the tone and the verb forms are right"
    ],
    "right": 3,
    "why": "Translators often choose the wrong register or verb form. Check tone and verbs, and keep private text off the website."
  },
  {
    "ask": "Which résumé entry about your French is honest and useful?",
    "replies": [
      "French: fluent",
      "French: conversational (self-assessed), recorded talk on request",
      "French: perfect",
      "French: bilingual, no proof needed"
    ],
    "right": 1,
    "why": "It states a modest level and offers proof. The others claim more than a learner can show."
  },
];
