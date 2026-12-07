// FREN 301 — Reading Real Things. Professor Aïssatou Kouyaté, the Salon, the French
// House (Manytongues, the Language Campus). The room speaks fr-FR.
// The seventh French class: reading what French speakers really read. Signs, notices
// and a menu (défense de, interdit, poussez / tirez, opening hours, entrée = starter),
// the news (headlines in the present tense, cognates, faux amis, the five questions of
// an article), texts, small ads and a formal letter (slt, stp, tkt, À louer, T2, Madame
// Monsieur, salutations distinguées) and a page of a story with the passé simple.
// The stations: the demonstration table (0), the bookstall with Monsieur Lucien (1),
// the dinner table with Maëlle (2).
//
// Pronunciation lines ("say") follow FREN 101: lower case, hyphens between syllables,
// a capital N after a vowel for a nasal, "ew" for the French u, "uh" for eu and the
// weak e, "zh" for j. Earlier classes come back on purpose: the conditional (je
// souhaiterais, serait-il possible), the passé composé and the imparfait (FREN 201).
// Spoken French (the dropped ne, on for nous) and tu or vous are FREN 302's, and are
// left to it. The shape of all of it is in ./index.js.

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'fren301-1',
    title: 'Signs, notices and menus: défense de…',
    minutes: 13,
    goals: [
      'Read the common orders on signs: défense de, interdit, poussez, tirez',
      'Read opening hours and the notices on shops and doors',
      'Read a French menu, starting with entrée, plat and formule',
    ],
    steps: [
      {
        say: 'Bonjour. Until now, people have spoken to you. Today the language is written down: signs, notices and menus, all around you in France.',
        board: {
          title: 'FREN 301 · Lesson 1: Signs and menus',
          lines: [
            'Orders on signs: défense de, interdit',
            'Doors, hours and shop notices',
            'The menu: entrée, plat, formule',
            'Reading a dish: au, aux, à la',
          ],
        },
      },
      { say: 'French signs are rarely full sentences. A sign has four words and no time to explain. It follows a few patterns, and a pattern beats a dictionary.' },
      {
        say: 'Start with orders. These are the patterns you will meet most. Learn the shape, and a new sign will read itself.',
        board: {
          title: 'Orders on signs',
          lines: [
            'Défense de fumer · Interdit de fumer',
            'Interdit aux chiens · Défense d’entrer',
            'Ne pas déranger · Ne pas toucher',
            'Prière de fermer la porte',
            'Poussez · Tirez',
          ],
        },
      },
      { say: 'Look at the verbs. After défense de and interdit de comes the infinitive: fumer, entrer. Ne pas plus an infinitive is an order too. Prière de: please.' },
      { phrase: { text: 'Défense de fumer.', say: 'day-fahNs duh few-may', means: 'No smoking.' } },
      { phrase: { text: 'Interdit aux chiens.', say: 'aN-tehr-dee oh shyaN', means: 'No dogs allowed.' } },
      { speak: { text: 'Défense de fumer.', say: 'day-fahNs duh few-may', means: 'No smoking.' } },
      { say: 'Doors have the tiniest signs of all. Poussez means push. Tirez means pull. Both are vous commands, because the sign speaks politely to everyone.' },
      { phrase: { text: 'Prière de fermer la porte.', say: 'pree-ehr duh fehr-may lah pohrt', means: 'Please close the door.' } },
      { speak: { text: 'Poussez. Tirez.', say: 'poo-say. tee-ray', means: 'Push. Pull.' } },
      {
        check: {
          ask: 'You walk up to a shop door. A small sign on the glass says “Tirez.” What do you do?',
          replies: ['Push it open with your shoulder', 'Pull it toward you', 'Knock and wait', 'Walk around to another door'],
          right: 1,
          why: 'Tirez is the vous command of tirer, to pull. Poussez is push. English speakers sometimes push anyway, because tirez does not look like “pull.” Learn the pair.',
        },
      },
      {
        say: 'Now shops. Opening hours are written in a compact way: the days, then the hours with a small h. Learn this block, and you can plan any day.',
        board: {
          title: 'Hours and shop notices',
          lines: [
            'Ouvert du lundi au samedi, de 9 h à 19 h',
            'Fermé le dimanche et les jours fériés',
            'Fermeture annuelle du 5 au 25 août',
            'À louer · À vendre · Soldes',
            'Entrée libre · Complet',
          ],
        },
      },
      { say: 'Jours fériés are public holidays. Les soldes are the big sales. Complet means full: no room, no table. À louer is for rent, à vendre for sale.' },
      { say: 'Entrée libre means you may walk in, with no ticket or reservation. It is often free, but the word for free is gratuit. Read the whole sign.' },
      { phrase: { text: 'Sortie de secours.', say: 'sohr-tee duh suh-koor', means: 'Emergency exit.' } },
      { phrase: { text: 'Ouvert du lundi au samedi.', say: 'oo-vehr dew luhN-dee oh sahm-dee', means: 'Open Monday to Saturday.' } },
      {
        listen: {
          text: 'Fermé le dimanche et les jours fériés.',
          ask: 'When is this shop shut?',
          replies: ['On Sundays and public holidays', 'Only on Sundays', 'Only on public holidays'],
          right: 0,
          why: 'Le dimanche et les jours fériés: both. Fermé means closed, and the et joins the two. A jour férié is a public holiday.',
        },
      },
      {
        check: {
          ask: 'A bakery window says “Fermeture annuelle du 5 au 25 août.” You arrive on August 12. What is true?',
          replies: ['It is open late that day', 'It sells only bread that day', 'It is closed for its yearly holiday', 'It is for rent'],
          right: 2,
          why: 'La fermeture annuelle is the shop’s yearly closing, usually a summer holiday. Du 5 au 25 août means from August 5 to 25, so August 12 is inside it.',
        },
      },
      {
        say: 'Now the menu. Careful: several words look English and are not. The list of dishes is la carte, and le menu is a fixed meal at a fixed price.',
        board: {
          title: 'The menu: how it works',
          lines: [
            'l’entrée = the starter · le plat = the main course',
            'le dessert · la formule / le menu = a set price',
            'le plat du jour = the dish of the day',
            'la carte = the list of dishes · les boissons = drinks',
            'service compris = the tip is already in the price',
          ],
        },
      },
      { say: 'The big trap: in the U.S., an entrée is the main course. In France, l’entrée is the starter, the dish at the front. The main course is le plat.' },
      {
        check: {
          ask: 'A menu says “Formule : entrée + plat ou plat + dessert, 18 €.” You want a main course and a dessert only. Is that possible?',
          replies: ['No, you must take all three', 'Yes: plat + dessert is one of the choices', 'Yes, but only at lunch', 'No, a formule is only drinks'],
          right: 1,
          why: 'Ou means or. The formule gives you two courses from three: entrée and plat, or plat and dessert. A set menu names the pairs you may take.',
        },
      },
      { say: 'A few more menu words: sur place ou à emporter is eat here or take away, and la carte des vins is the wine list. You ask for l’addition, the check.' },
      { say: 'On a menu, à and de explain the dish. Poulet aux champignons is chicken with mushrooms. Sauce au poivre is pepper sauce. Tarte aux pommes: apple tart.' },
      {
        say: 'Meat comes with a cooking word. Learn these three, and keep one more in mind: fait maison, made in the house, so not from a packet.',
        board: {
          title: 'Reading a dish',
          lines: [
            'au / aux / à la = with, or in the style of',
            'poulet rôti · steak-frites · crème brûlée',
            'saignant = rare · à point = about medium',
            'bien cuit = well done',
            'fait maison = made in the house',
          ],
        },
      },
      { phrase: { text: 'Le steak, à point, s’il vous plaît.', say: 'luh stehk, ah pwaN, seel voo pleh', means: 'The steak, medium, please.' } },
      {
        lab: {
          title: 'The slate outside the café',
          at: 0,
          intro: 'Come to the demonstration table. I have copied a real café’s window onto a slate: the hours, and today’s menu. Read it as you would on a street.',
          steps: [
            { do: 'Read the door', see: 'The notice on the glass: « Fermé le lundi. Ouvert de 12 h à 14 h et de 19 h à 22 h. » The slate behind it lists today’s dishes in white chalk.' },
            {
              do: 'Plan your visit',
              ask: 'It is Tuesday, 3 p.m. Can you eat at this café right now?',
              replies: ['Yes, it is open all day Tuesday', 'No, it is closed between 2 and 7 p.m.', 'No, it is closed on Tuesdays'],
              right: 1,
              why: 'It closes only on Monday. On other days it opens 12 to 2 and 7 to 10, so at 3 p.m. it is between services and shut.',
            },
            { do: 'Read the slate', see: '« Plat du jour : poulet rôti, haricots verts, 14 €. Formule : entrée + plat ou plat + dessert, 18 €. Steak-frites, 16 €. Dessert maison : crème brûlée ou tarte aux pommes. »' },
            {
              do: 'Choose the plat du jour',
              ask: 'What is the dish of the day, and what comes with it?',
              replies: ['Roast chicken with green beans', 'Steak with fries', 'Apple tart with cream'],
              right: 0,
              why: 'Poulet rôti is roast chicken, and haricots verts are green beans. Steak-frites is a separate line, and the tart is a dessert.',
            },
            {
              do: 'Order the steak',
              ask: 'The waiter asks “Quelle cuisson ?” You want it about medium. What do you say?',
              replies: ['Saignant, s’il vous plaît', 'À point, s’il vous plaît', 'Bien cuit, s’il vous plaît'],
              right: 1,
              why: 'Cuisson is how it is cooked. À point is about medium. Saignant is rare, and bien cuit is well done.',
            },
          ],
          record: 'Write in French what you would order from this slate: your dish, your dessert, and how you want the steak or why you skip it.',
          after: 'You just read a real window the way a Parisian does: hours first, then the slate. That is all a street menu asks.',
        },
      },
      { speak: { text: 'Je voudrais la formule à dix-huit euros.', say: 'zhuh voo-dreh lah fohr-mewl ah deez-weet uh-roh', means: 'I would like the 18-euro set menu.' } },
      { speak: { text: 'Plat du jour, service compris.', say: 'plah dew zhoor, sehr-vees kohN-pree', means: 'Dish of the day, service included.' } },
      { translate: { ask: 'Write in French, as a sign: No smoking.', accept: ['Défense de fumer', 'défense de fumer', 'interdit de fumer', 'il est interdit de fumer', 'ne pas fumer', 'interdiction de fumer', 'il est défendu de fumer', 'défense de fumer ici', 'interdit de fumer ici'], hint: 'Défense de …' } },
      { translate: { ask: 'Write in French, as a sign: Closed on Sunday.', accept: ['Fermé le dimanche', 'fermé le dimanche', 'fermé dimanche', 'fermé les dimanches', 'fermé tous les dimanches', 'fermeture le dimanche'], hint: 'Fermé le …' } },
      {
        explain: {
          ask: 'Explain how to read a sign or a menu in French when you meet words you do not know.',
          look: ['infinitif', 'défense', 'entrée'],
          model: 'Look for the pattern: défense de or interdit de plus an infinitive is a ban, and poussez or tirez is a door. On a menu, entrée is the starter, plat the main course, and à or aux names what is in the dish.',
        },
      },
      { pause: 'Des questions ? Ask about a sign you have seen, or a dish you would like to understand. Hold V to talk, or type it.' },
      { say: 'Next time you travel, read the signs before you reach for your phone. Next lesson is the news, where half the words are old friends.' },
    ],
    recap: [
      'Orders on signs: défense de, interdit de or ne pas plus an infinitive. Poussez is push, tirez is pull.',
      'Hours: ouvert du lundi au samedi, de 9 h à 19 h; fermé le dimanche; jours fériés are public holidays; complet is full.',
      'Menu: l’entrée is the STARTER, le plat the main course, la formule a set price. Saignant is rare, à point about medium.',
      'On a dish, à and de explain it: poulet aux champignons is chicken with mushrooms; fait maison is made in the house.',
    ],
    words: [
      { term: 'défense de', means: 'it is forbidden to', say: 'day-fahNs duh' },
      { term: 'interdit', means: 'forbidden', say: 'aN-tehr-dee' },
      { term: 'poussez', means: 'push', say: 'poo-say' },
      { term: 'tirez', means: 'pull', say: 'tee-ray' },
      { term: 'ouvert', means: 'open', say: 'oo-vehr' },
      { term: 'fermé', means: 'closed', say: 'fehr-may' },
      { term: 'la sortie', means: 'the exit', say: 'lah sohr-tee' },
      { term: 'complet', means: 'full; no room left', say: 'kohN-pleh' },
      { term: 'l’entrée', means: 'the starter', say: 'lahN-tray' },
      { term: 'le plat du jour', means: 'the dish of the day', say: 'luh plah dew zhoor' },
      { term: 'la formule', means: 'the set-price meal', say: 'lah fohr-mewl' },
      { term: 'à point', means: 'medium (of meat)', say: 'ah pwaN' },
    ],
    homework: {
      deed: 'Read one real French menu and one notice, and list what you understood',
      how: 'Search for the online menu of a French restaurant (type “carte restaurant Lyon” or any French city) and read it for ten minutes. Write down five dishes with what you think is in them, and the formule or plat du jour. Then find a photo of a French shop door and write out its opening hours in English.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'fren301-2',
    title: 'The news: headlines, cognates and faux amis',
    minutes: 13,
    goals: [
      'Read a headline, which is written in the present tense with few articles',
      'Guess cognates by their endings, and avoid the common faux amis',
      'Pull the five key facts and the source out of a short article',
    ],
    steps: [
      {
        say: 'Bonjour. Today is the news. Newspaper French looks hard, but it rests on two gifts: headlines are short, and thousands of words are almost English.',
        board: {
          title: 'FREN 301 · Lesson 2: The news',
          lines: [
            'How a headline is written',
            'Cognates: words you already know',
            'Faux amis: words that look the same and lie',
            'The questions an article answers',
          ],
        },
      },
      {
        say: 'First, headlines. They are written in a clipped style, and three habits explain most of it.',
        board: {
          title: 'How a headline is written',
          lines: [
            'The present tense, even for what happened:',
            '   Le maire démissionne. (resigns, or has resigned)',
            'Often no article to start: Hausse des prix · Grève des trains',
            'A colon adds the detail: Grève : trois lignes touchées',
          ],
        },
      },
      { say: 'The present can even point to tomorrow: Grève des trains demain. And the body of the article then uses the passé composé, as you learned in FREN 201.' },
      { phrase: { text: 'Le maire démissionne.', say: 'luh mehr day-mee-syohn', means: 'The mayor resigns. (or: has resigned)' } },
      { phrase: { text: 'Hausse des prix de l’énergie.', say: 'ohs day pree duh lay-nehr-zhee', means: 'Energy prices rise.' } },
      { speak: { text: 'Le maire démissionne.', say: 'luh mehr day-mee-syohn', means: 'The mayor resigns.' } },
      { say: 'Verbs in headlines are short and active: annonce, ouvre, perd, gagne, quitte. Learn a few, and a headline becomes a sentence you can almost hear.' },
      { phrase: { text: 'Grève des trains demain.', say: 'grehv day traN duh-maN', means: 'Train strike tomorrow.' } },
      {
        say: 'Now cognates. French and English share a huge stock of words, and the endings follow rules. Learn five, and you can read thousands of new words.',
        board: {
          title: 'Cognates: the endings',
          lines: [
            '-tion = -tion: information, élection, situation',
            '-té = -ty: université, société, sécurité',
            '-ique = -ic: économique, politique',
            '-ment = -ly: rapidement, finalement',
            'ê, ô = a lost s: forêt, hôpital, fête',
          ],
        },
      },
      { say: 'The circumflex is a clue. It often stands where an s once was. Forêt is forest, hôpital is hospital, and fête is feast, so a party. Look for the s.' },
      {
        check: {
          ask: 'A headline reads: « Un incendie détruit une forêt près de Marseille. » What was destroyed?',
          replies: ['A factory', 'A forest', 'A fortress', 'A farm'],
          right: 1,
          why: 'Forêt is a cognate with the circumflex standing for an s: forêt, forest. A fire destroyed a forest. Incendie is a fire, and détruit is destroys.',
        },
      },
      {
        say: 'Now the danger. Faux amis look like English words and mean something else. These are the ones you will meet in the news every week.',
        board: {
          title: 'Faux amis: they lie',
          lines: [
            'actuellement = currently (NOT actually)',
            'assister à = to attend (NOT to assist)',
            'la librairie = bookstore · la bibliothèque = library',
            'le journal = newspaper · la lecture = reading (not a lecture)',
            'éventuellement = possibly (NOT eventually)',
          ],
        },
      },
      { say: 'Two more. Sensible means sensitive; a sensible person is raisonnable. Une déception is a disappointment. When a word looks too easy, doubt it.' },
      { phrase: { text: 'Actuellement, la circulation est normale.', say: 'ahk-tew-ehl-mahN, lah seer-kew-lah-syohN eh nohr-mahl', means: 'Right now, traffic is normal.' } },
      { speak: { text: 'Actuellement, je lis le journal.', say: 'ahk-tew-ehl-mahN, zhuh lee luh zhoor-nahl', means: 'Right now I am reading the newspaper.' } },
      {
        check: {
          ask: 'You read: « Le ministre a assisté à l’inauguration. » What did he do?',
          replies: ['He helped build it', 'He opened a store', 'He attended it', 'He assisted the mayor'],
          right: 2,
          why: 'Assister à means to attend, to be present. To help someone is aider, or assister quelqu’un. The minister was at the opening.',
        },
      },
      {
        say: 'Now an article. The facts sit in the first lines: who, what, where, when, how much. Here is a short one, invented for practice.',
        board: {
          title: 'Nantes : la bibliothèque rouvre',
          lines: [
            'La bibliothèque du centre-ville a rouvert hier après',
            'six mois de travaux. Selon la mairie, elle propose',
            'une grande salle pour les enfants. L’entrée est gratuite.',
            'Elle est ouverte du mardi au samedi, de 10 h à 18 h.',
          ],
        },
      },
      { say: 'Selon means according to, and it names the source. Selon la mairie: according to city hall. A reader asks two things: what happened, and who says so.' },
      {
        check: {
          ask: 'In the article, “Selon la mairie, elle propose une grande salle pour les enfants.” Who is the source of that claim?',
          replies: ['The children', 'The city hall', 'The library’s readers', 'A newspaper in Nantes'],
          right: 1,
          why: 'Selon la mairie, according to city hall. La mairie is the town hall, the local government, and it is the one saying it.',
        },
      },
      {
        lab: {
          title: 'A page from the bookseller’s pile',
          at: 1,
          intro: 'Come to the bookstall. Monsieur Lucien keeps a pile of old newspapers under the books. Take the top page and read it the way a reporter wrote it.',
          steps: [
            { do: 'Take the top page', see: 'The page is yellow at the edges. At the top, in big black letters: « Grève des trains : trois lignes perturbées demain ». Monsieur Lucien taps it: « Lisez le titre d’abord. »' },
            {
              do: 'Read the headline',
              ask: 'When will the trains on those three lines be disrupted?',
              replies: ['Yesterday', 'Tomorrow', 'Next year'],
              right: 1,
              why: 'A headline uses the present tense even for what is coming: demain means tomorrow. Perturbées means disrupted, and la grève is the strike.',
            },
            {
              do: 'Read the first quote',
              ask: 'The article says: « Actuellement, la circulation est normale. » What does actuellement mean here?',
              replies: ['Actually', 'Currently', 'Eventually'],
              right: 1,
              why: 'Actuellement means at present. For “actually,” French says en fait. A reader who thinks it means actually will miss that things are normal right now.',
            },
            {
              do: 'Read the advice',
              ask: 'The article advises: « Prévoyez éventuellement un autre moyen de transport. » What does éventuellement mean?',
              replies: ['Possibly', 'In the end', 'Never'],
              right: 0,
              why: 'Éventuellement is possibly, in case it is needed. For “eventually,” French uses finalement or à la fin. The advice is: think of a backup, just in case.',
            },
          ],
          record: 'In your own words: how would you tell a friend what this page says, in two sentences?',
          after: 'Titre, source, faux amis: you read a real news page. Reporters write the same way every day, so it gets easier fast.',
        },
      },
      { translate: { ask: 'Write in French: I am currently reading the newspaper.', accept: ['Actuellement, je lis le journal.', 'je lis actuellement le journal', 'actuellement je lis le journal', 'en ce moment, je lis le journal', 'en ce moment je lis le journal', 'je suis en train de lire le journal', 'je lis le journal en ce moment', 'je lis le journal actuellement'], hint: 'Actuellement, je … le journal' } },
      { translate: { ask: 'Write in French: the library (a place to borrow books).', accept: ['la bibliothèque', 'une bibliothèque', 'bibliothèque'], hint: 'la biblio…' } },
      {
        listen: {
          text: 'Selon la mairie, la bibliothèque est gratuite.',
          ask: 'Who is the source of the information?',
          replies: ['The library', 'The city hall', 'A reader'],
          right: 1,
          why: 'Selon la mairie names the source: according to city hall. A news reader always wants to know who says so.',
        },
      },
      { say: 'Blessé means hurt, from blesser. A news report often says how many are blessés. Learn that word, and you can follow most accident reports.' },
      { phrase: { text: 'Le journal est à la librairie.', say: 'luh zhoor-nahl eh tah lah lee-bray-ree', means: 'The newspaper is at the bookstore.' } },
      { speak: { text: 'Selon la police, personne n’est blessé.', say: 'suh-lohN lah poh-lees, pehr-sohn neh bleh-say', means: 'According to the police, no one is hurt.' } },
      {
        note: {
          prompt: 'Write three faux amis you will remember, each with the English word it fools you into and the true meaning.',
          example: 'actuellement looks like “actually” but means “right now.”',
        },
      },
      { pause: 'Des questions ? Ask about a headline you have seen, or a word that looked easy and was not. Hold V to talk, or type it.' },
      { say: 'Next lesson: the language of texts, ads and the formal letter. A text and a letter are in the same language, but they are miles apart.' },
    ],
    recap: [
      'Headlines: the present tense, often no opening article, a colon for detail. Le maire démissionne. The article itself uses the passé composé.',
      'Cognates follow endings: -tion, -té = -ty, -ique = -ic, -ment = -ly, and ê or ô often stands for a lost s: forêt, forest.',
      'Faux amis: actuellement is currently, assister à is to attend, une librairie is a bookstore, éventuellement is possibly.',
      'An article answers who, what, where, when and how much, and selon names the source.',
    ],
    words: [
      { term: 'la hausse', means: 'the rise, the increase', say: 'lah ohs' },
      { term: 'la baisse', means: 'the drop, the decrease', say: 'lah behs' },
      { term: 'la grève', means: 'the strike (of workers)', say: 'lah grehv' },
      { term: 'démissionner', means: 'to resign', say: 'day-mee-syoh-nay' },
      { term: 'selon', means: 'according to', say: 'suh-lohN' },
      { term: 'actuellement', means: 'currently, at present', say: 'ahk-tew-ehl-mahN' },
      { term: 'assister à', means: 'to attend', say: 'ah-sees-tay ah' },
      { term: 'la librairie', means: 'the bookstore', say: 'lah lee-bray-ree' },
      { term: 'le journal', means: 'the newspaper', say: 'luh zhoor-nahl' },
      { term: 'éventuellement', means: 'possibly, if need be', say: 'ay-vahN-tew-ehl-mahN' },
      { term: 'la mairie', means: 'the town hall', say: 'lah meh-ree' },
      { term: 'gratuit', means: 'free of charge', say: 'grah-twee' },
    ],
    homework: {
      deed: 'Read three French headlines and one short article, and note the faux amis',
      how: 'Open a French news site and read ten headlines. Pick three and write what each means in English. Then read one short article all the way through, and write down who, what, where, when and the source (the word selon). Mark any word that looked like English and fooled you.',
      link: 'https://www.francetvinfo.fr',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'fren301-3',
    title: 'Texts, ads and a formal letter',
    minutes: 14,
    goals: [
      'Read texts and their abbreviations, and a small ad for an apartment or a job',
      'Recognize the parts of a formal letter and its fixed opening and closing',
      'Write a short, polite reply in the right register',
    ],
    steps: [
      {
        say: 'Bonjour. Today you read three kinds of writing that look nothing alike: a text from a friend, an ad from a stranger, and a letter from an office.',
        board: {
          title: 'FREN 301 · Lesson 3: Texts, ads, letters',
          lines: [
            'Texts: abbreviations and the friendly tone',
            'Small ads: À louer, T2, charges comprises',
            'The formal letter: Madame, Monsieur…',
            'Choosing the right register',
          ],
        },
      },
      {
        say: 'Texts first. French texts shorten words the way English ones do. They are mostly spoken French written down, so learn the common few as a block.',
        board: {
          title: 'Reading a text',
          lines: [
            'slt, bjr, bsr = salut, bonjour, bonsoir',
            'stp, svp = s’il te plaît, s’il vous plaît',
            'bcp = beaucoup · dsl = désolé(e)',
            'tkt = t’inquiète (don’t worry) · mdr = LOL (mort de rire)',
            'dispo = disponible · a+ = à plus tard · bisous = kisses',
          ],
        },
      },
      { say: 'Bisous is a warm sign-off for friends and family, a little like “xo.” Do not use it for a boss or a stranger. Tone follows the reader.' },
      { phrase: { text: 'Salut ! T’es dispo ce soir ?', say: 'sah-lew! teh dees-poh suh swahr', means: 'Hi! Are you free tonight?' } },
      { phrase: { text: 'Dsl, je ne peux pas ce soir.', say: 'day-zoh-lay, zhuh nuh puh pah suh swahr', means: 'Sorry, I can’t tonight.' } },
      { speak: { text: 'Salut ! T’es dispo ce soir ?', say: 'sah-lew! teh dees-poh suh swahr', means: 'Hi! Are you free tonight?' } },
      {
        check: {
          ask: 'A friend texts: « Tkt, dsl pour hier, a+ ! » What does the message mean?',
          replies: ['Thanks for yesterday, see you tomorrow', 'Don’t worry, sorry about yesterday, see you later', 'I am tired, talk to you later', 'Call me, it is urgent'],
          right: 1,
          why: 'Tkt is t’inquiète, don’t worry. Dsl is désolé, sorry. Pour hier is about yesterday, and a+ is à plus, see you later.',
        },
      },
      {
        say: 'Now small ads. Notices for rooms and jobs use the same code on every board and site. Read this one like an apartment hunter.',
        board: {
          title: 'Une petite annonce',
          lines: [
            'À louer : T2, 45 m², 3e étage sans ascenseur,',
            'cuisine équipée, 720 € par mois charges comprises.',
            'Libre le 1er juin. Visites : samedi matin.',
          ],
        },
      },
      { say: 'A T2 has two main rooms: a living room and a bedroom. A studio or T1 has one. Charges comprises (cc): the building’s costs are in the rent.' },
      { say: 'Sans ascenseur means no elevator, so climb the stairs. Libre is available from that date. In job ads, CDD is a fixed-term job, CDI a permanent one.' },
      {
        check: {
          ask: 'An ad says « 720 € par mois charges comprises. » What do you pay each month?',
          replies: ['720 € plus building costs on top', '720 €, building costs included', '720 € for the whole year', '720 € only for the first month'],
          right: 1,
          why: 'Charges comprises means the costs of the building are already inside the 720 €. Without the words, the charges would be added.',
        },
      },
      {
        say: 'Now the letter. A formal French letter has a fixed frame, and writers copy it exactly. That is good for you: the hard sentences are already written.',
        board: {
          title: 'The formal letter',
          lines: [
            'Lyon, le 12 mars          (place and date)',
            'Objet : Votre annonce du studio',
            'Madame, Monsieur,',
            'Je vous prie d’agréer, Madame, Monsieur,',
            'l’expression de mes salutations distinguées.',
          ],
        },
      },
      { say: 'Objet is the subject line. If you do not know the name, write Madame, Monsieur, with a comma. There is no “Dear.” Write in vous throughout.' },
      { say: 'A letter also has a body. It states why you write, asks your question, and thanks the reader in advance. Keep the sentences short and polite.' },
      { phrase: { text: 'Madame, Monsieur,', say: 'mah-dahm, muh-syuh', means: 'Dear Sir or Madam,' } },
      { phrase: { text: 'Je vous prie d’agréer, Madame, Monsieur,', say: 'zhuh voo pree dah-gray-ay, mah-dahm, muh-syuh', means: 'I ask you to accept, Sir or Madam,' } },
      { phrase: { text: 'l’expression de mes salutations distinguées.', say: 'lehk-spreh-syohN duh may sah-lew-tah-syohN dees-taN-gay', means: 'the expression of my distinguished regards.' } },
      { say: 'It means roughly “Yours faithfully.” Nobody translates it word for word. Inside the letter, the polite tools from FREN 202 come back: the conditional.' },
      { speak: { text: 'Je souhaiterais visiter le studio.', say: 'zhuh sweh-tuh-reh vee-zee-tay luh stew-dyoh', means: 'I would like to visit the studio.' } },
      { speak: { text: 'Je vous remercie par avance.', say: 'zhuh voo ruh-mehr-see pahr ah-vahNs', means: 'I thank you in advance.' } },
      {
        lab: {
          title: 'A message on Maëlle’s phone',
          at: 2,
          intro: 'Come to the dinner table. Maëlle has a text on her phone and cannot decide what to answer. Help her read it, and choose the right tone for the reply.',
          steps: [
            { do: 'Read the screen', see: 'On the phone: « Slt ! T’es dispo samedi ? On mange chez moi à 20 h, tkt je cuisine. Dis-moi stp ! Bisous, Léa. »' },
            {
              do: 'Decode the message',
              ask: 'What is Léa asking Maëlle?',
              replies: ['To come to dinner at her place on Saturday at 8 p.m.', 'To cook dinner for her on Saturday', 'To meet at a restaurant at 8 a.m.'],
              right: 0,
              why: 'T’es dispo samedi asks: are you free Saturday? On mange chez moi is we eat at my place. Tkt je cuisine is don’t worry, I’ll cook.',
            },
            {
              do: 'Choose the reply',
              ask: 'Maëlle wants to say yes warmly. Which reply fits a friend’s text?',
              replies: ['Avec plaisir ! À 20 h chez toi. Merci, bisous !', 'Je vous prie d’agréer mes salutations distinguées.', 'Madame, Monsieur, je souhaite accepter votre invitation.'],
              right: 0,
              why: 'Avec plaisir, À 20 h, chez toi and bisous are friendly and in tu. The other two are formal-letter language, and they would sound like a joke between friends.',
            },
            {
              do: 'Read a second message',
              ask: 'An office sends: « Madame, Monsieur, nous vous prions d’agréer… ». Which register is it?',
              replies: ['Friendly, between friends', 'A formal letter', 'A text between teenagers'],
              right: 1,
              why: 'Madame, Monsieur and nous vous prions d’agréer belong to the formal frame, written in vous. A friend would not write it.',
            },
          ],
          record: 'Write a short text in French inviting a friend to do something this weekend, in tu, with one abbreviation from today.',
          after: 'You moved from a text to a letter and kept the tone right. The same eye reads both.',
        },
      },
      { translate: { ask: 'Write in French: I would like to visit the studio.', accept: ['Je souhaiterais visiter le studio.', 'je voudrais visiter le studio', 'j’aimerais visiter le studio', 'je souhaite visiter le studio', 'je voudrais bien visiter le studio'], hint: 'Je souhaiterais … le studio' } },
      { translate: { ask: 'Write in French the opening of a formal letter to someone whose name you do not know.', accept: ['Madame, Monsieur,', 'madame, monsieur', 'madame monsieur'], hint: 'Madame, …' } },
      {
        listen: {
          text: 'Ne t’inquiète pas, j’arrive dans dix minutes.',
          ask: 'What did she say?',
          replies: ['Don’t worry, I’ll be there in ten minutes', 'I am sorry, I will be an hour late', 'Call me in ten minutes'],
          right: 0,
          why: 'Ne t’inquiète pas is don’t worry, the long form of tkt. J’arrive dans dix minutes is I’ll be there in ten minutes.',
        },
      },
      {
        explain: {
          ask: 'Explain how a text to a friend and a formal letter differ in French: pronouns, greeting and closing.',
          look: ['tu', 'vous', 'Madame'],
          model: 'A text uses tu, abbreviations like stp and bcp, and a warm ending like bisous. A formal letter uses vous, starts with Madame, Monsieur, and ends with a fixed formula like Je vous prie d’agréer…',
        },
      },
      { pause: 'Des questions ? Ask about an ad you have seen, or about writing to a French office. Hold V to talk, or type it.' },
      { say: 'The rule that holds it all together: write to the reader. A friend gets tu and bisous. An office gets vous and the formula.' },
      { say: 'Next lesson: a page of a real story, and the past tense that lives only in books.' },
    ],
    recap: [
      'Texts shorten words: slt, stp, bcp, dsl, tkt (don’t worry), mdr, a+. They are friendly, in tu, and end with bisous.',
      'Small ads use a code: À louer, T2 (two main rooms), m², charges comprises (costs included), libre le 1er juin, CDD and CDI.',
      'A formal letter has a fixed frame: Objet, Madame, Monsieur, the body in vous, and Je vous prie d’agréer… salutations distinguées.',
      'Pick the register from the reader: tu and bisous for a friend, vous and the formula for an office.',
    ],
    words: [
      { term: 'stp', means: 's’il te plaît, please', say: 'seel tuh pleh' },
      { term: 'dispo', means: 'free, available (disponible)', say: 'dees-poh' },
      { term: 'bcp', means: 'beaucoup, a lot', say: 'boh-koo' },
      { term: 'dsl', means: 'désolé, sorry', say: 'day-zoh-lay' },
      { term: 'mdr', means: 'LOL (mort de rire)', say: 'mohr duh reer' },
      { term: 'à louer', means: 'for rent', say: 'ah loo-ay' },
      { term: 'à vendre', means: 'for sale', say: 'ah vahNdr' },
      { term: 'charges comprises', means: 'building costs included', say: 'shahrzh kohN-preez' },
      { term: 'libre', means: 'available; free', say: 'leebr' },
      { term: 'l’objet', means: 'the subject (of a letter)', say: 'lohb-zheh' },
      { term: 'la candidature', means: 'the application', say: 'lah kahN-dee-dah-tewr' },
      { term: 'cordialement', means: 'sincerely (email sign-off)', say: 'kohr-dyahl-mahN' },
      { term: 'par avance', means: 'in advance', say: 'pahr ah-vahNs' },
    ],
    homework: {
      deed: 'Read two French small ads and write a short formal reply to one',
      how: 'On a French classifieds site, read one apartment ad and one job ad. Write out what each says in English, including the code words. Then write a three-sentence formal reply to the apartment ad: Madame, Monsieur, a question (Est-il encore disponible ?), a request to visit (Serait-il possible de…), and the closing formula.',
      link: 'https://www.leboncoin.fr',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'fren301-4',
    title: 'A page of a story: meeting the passé simple',
    minutes: 14,
    goals: [
      'Say what the passé simple is, and where it is used',
      'Recognize the passé simple of regular and common irregular verbs',
      'Read a short page of a story, using the imparfait for the scene and the passé simple for the plot',
    ],
    steps: [
      {
        say: 'Bonjour. Today is a different kind of reading: a story. Open a French novel, and the verbs look strange. The tense is one you will almost never hear.',
        board: {
          title: 'FREN 301 · Lesson 4: The passé simple',
          lines: [
            'The tense of books, not of talk',
            'How to recognize it',
            'The imparfait paints, the passé simple moves',
            'Reading a page of a story',
          ],
        },
      },
      { say: 'It is the passé simple. It tells a finished event in a story, as the passé composé does in speech. Il parla is he spoke: same meaning, other register.' },
      {
        say: 'Compare them. In conversation you use the passé composé. A narrator writes the same event in the passé simple. Do not say it aloud at dinner.',
        board: {
          title: 'Speech and story',
          lines: [
            'Speech: il a parlé · Book: il parla',
            'Speech: ils ont fini · Book: ils finirent',
            'The imparfait is the same in both:',
            '   il parlait, ils finissaient',
          ],
        },
      },
      { say: 'Not every book uses it. Camus opens L’Étranger with “Aujourd’hui, maman est morte” and tells most of it in the passé composé. Others use it.' },
      { phrase: { text: 'Il parla. Ils finirent.', say: 'eel pahr-lah. eel fee-neer', means: 'He spoke. They finished.' } },
      { speak: { text: 'Il a parlé. Il parla.', say: 'eel ah pahr-lay. eel pahr-lah', means: 'He spoke. (speech) He spoke. (book)' } },
      {
        say: 'You do not have to write it. You have to recognize it. In books it is mostly the third person: il, elle, ils, elles. Learn the endings.',
        board: {
          title: 'Recognizing the passé simple',
          lines: [
            '-er: il parla · ils parlèrent',
            '-ir, -re: il finit · il vendit · ils finirent',
            'Irregular: il fut, eut, fit, dit, vit, prit',
            'il vint · ils vinrent · il put · il voulut',
            'Endings: -a  -èrent  -it  -irent  -ut  -urent  -int  -inrent',
          ],
        },
      },
      { say: 'Fut is être, eut is avoir, fit is faire, dit is dire, vit is voir, prit is prendre, vint is venir. Learn them by sight. First person: je parlai.' },
      {
        check: {
          ask: 'Which of these is the passé simple of parler?',
          replies: ['il parla', 'il parlait', 'il a parlé', 'il parlerait'],
          right: 0,
          why: 'Il parla ends in -a: passé simple. Il parlait is the imparfait, il a parlé the passé composé, and il parlerait the conditional.',
        },
      },
      { say: 'One trap: il vit can be he saw (voir) or he lives (vivre). Context decides: il vit un chat is he saw a cat; il vit à Lyon is he lives in Lyon.' },
      { say: 'Same trap with -ir verbs: il finit can be he finished or he finishes. Context, and the verbs around it, decide.' },
      { say: 'You will see these forms a lot in the third person. Say them aloud once, to hear them, even though you will not use them in speech.' },
      { phrase: { text: 'Il prit sa lampe.', say: 'eel pree sah lahNp', means: 'He took his lamp.' } },
      { phrase: { text: 'Elle sourit et dit bonjour.', say: 'ehl soo-ree ay dee bohN-zhoor', means: 'She smiled and said hello.' } },
      { phrase: { text: 'Soudain, une lumière apparut.', say: 'soo-daN, ewn lew-myehr ah-pah-rew', means: 'Suddenly, a light appeared.' } },
      {
        say: 'Now a page. The passé simple moves the plot; the imparfait paints the scene. Read this paragraph, invented for practice, and watch both at work.',
        board: {
          title: 'Une page de roman',
          lines: [
            'La nuit tombait sur le port. Marc, le vieux pêcheur,',
            'attendait sur le quai. Soudain, une lumière apparut.',
            'Il prit sa lampe et descendit vers l’eau. Une jeune',
            'fille l’attendait dans une barque. Elle sourit et dit :',
            '« Vous êtes en retard. » Ils partirent dans la nuit.',
          ],
        },
      },
      { say: 'Tombait, attendait: the imparfait, the scene. Apparut, prit, descendit, sourit, dit, partirent are events in a row. They carry the plot.' },
      {
        check: {
          ask: 'In “La nuit tombait. Marc attendait. Une lumière apparut.”, which verb moves the story forward?',
          replies: ['tombait', 'attendait', 'apparut', 'None of them'],
          right: 2,
          why: 'Apparut is the passé simple: a single event that happens. Tombait and attendait are the imparfait and set the scene, so the plot does not move on them.',
        },
      },
      { say: 'A pattern for reading fast: find the passé simple, then ask who did it, and what happened next. Skip the scenery the first time through.' },
      { speak: { text: 'Il prit sa lampe et descendit vers l’eau.', say: 'eel pree sah lahNp ay day-sahN-dee vehr loh', means: 'He took his lamp and went down to the water.' } },
      { speak: { text: 'Ils partirent dans la nuit.', say: 'eel pahr-teer dahN lah nwee', means: 'They left into the night.' } },
      {
        lab: {
          title: 'The first page, at the bookstall',
          at: 1,
          intro: 'Come to the bookstall. Monsieur Lucien has an old storybook open on his box. Take a look at the first page and spot the passé simple.',
          steps: [
            { do: 'Open the book', see: 'The old pages smell of dust. Monsieur Lucien reads a line: « Il était une fois un roi qui avait trois fils. Un jour, le roi eut une idée. Les fils firent un long voyage. » He taps the page: « Cherchez les verbes. »' },
            {
              do: 'Find the passé simple',
              ask: '« Il était une fois un roi qui avait trois fils. Un jour, le roi eut une idée. » Which verb is the passé simple?',
              replies: ['était', 'eut', 'avait'],
              right: 1,
              why: 'Eut is the passé simple of avoir: he had an idea, a single moment. Était and avait are the imparfait: the scene-setting of « Il était une fois », the usual way to start a tale.',
            },
            {
              do: 'Name the infinitive',
              ask: '« Les fils firent un long voyage. » What is the infinitive of firent?',
              replies: ['fire', 'faire', 'finir'],
              right: 1,
              why: 'Fit and firent belong to faire: they made, or did, a long journey. Finirent would be finir, which you would see ending in -irent too, so check the stem.',
            },
            { do: 'Hear the speech', see: 'Monsieur Lucien smiles: « À table, on ne dit pas il parla. On dit il a parlé. Mais dans un livre, c’est le passé simple. » Read it, then say it at dinner.' },
          ],
          record: 'Write the story’s next sentence in French, in the passé simple, using one of the verbs you know (prit, dit, fut, partit).',
          after: 'Voilà. You read the opening of a real tale. The passé simple is no longer a wall: it is a door.',
        },
      },
      {
        check: {
          ask: 'In a novel you read « Elle ouvrit la fenêtre. » How would you say that at a dinner?',
          replies: ['Elle ouvrait la fenêtre.', 'Elle a ouvert la fenêtre.', 'Elle ouvre la fenêtre.', 'Elle ouvrira la fenêtre.'],
          right: 1,
          why: 'In speech the passé simple turns into the passé composé: elle a ouvert. Ouvrait is the imparfait, ouvre the present and ouvrira the future.',
        },
      },
      {
        listen: {
          text: 'Marc ouvrit la porte et vit un chat.',
          ask: 'What did Marc see?',
          replies: ['A cat', 'A door', 'A fisherman'],
          right: 0,
          why: 'Ouvrit is ouvrir, opened, and vit is voir, saw. Marc opened the door and saw a cat.',
        },
      },
      { translate: { ask: 'Say it as people do in conversation. Write « Il prit la lampe. » in the passé composé.', accept: ['Il a pris la lampe.'], hint: 'Il a … la lampe' } },
      { translate: { ask: 'Write the infinitive of the verb in « ils finirent » (a single word).', accept: ['finir'], hint: 'It ends in -ir' } },
      {
        explain: {
          ask: 'Explain what the passé simple is, where you find it, and how it works with the imparfait.',
          look: ['livre', 'imparfait', 'action'],
          model: 'The passé simple is a literary past tense, used in books and not in speech. It narrates finished events one after another, while the imparfait describes the scene. In speech you replace it with the passé composé.',
        },
      },
      { pause: 'Des questions ? Ask about a form you have seen in a book, or have me read you a line. Hold V to talk, or type it.' },
      { say: 'You can now read signs, news, texts, a letter and a story. In FREN 302 you will talk, with tu and vous, the sounds of real speech and a whole dinner.' },
    ],
    recap: [
      'The passé simple is the past tense of books: il parla, ils finirent. In speech it becomes the passé composé: il a parlé.',
      'Recognize it by the endings: -a, -èrent, -it, -irent, -ut, -urent, -int, -inrent. Learn by sight fut, eut, fit, dit, vit, prit, vint.',
      'In a story the imparfait paints the scene and the passé simple moves the plot with one event after another.',
      'Some forms look like the present: il vit is “he saw” or “he lives,” il finit “he finished” or “he finishes.” Context decides.',
    ],
    words: [
      { term: 'le passé simple', means: 'the literary past tense', say: 'luh pah-say saN-pluh' },
      { term: 'il parla', means: 'he spoke', say: 'eel pahr-lah' },
      { term: 'ils finirent', means: 'they finished', say: 'eel fee-neer' },
      { term: 'il fut', means: 'he was', say: 'eel few' },
      { term: 'il eut', means: 'he had', say: 'eel ew' },
      { term: 'il fit', means: 'he did, he made', say: 'eel fee' },
      { term: 'il dit', means: 'he said', say: 'eel dee' },
      { term: 'il vit', means: 'he saw', say: 'eel vee' },
      { term: 'il prit', means: 'he took', say: 'eel pree' },
      { term: 'il vint', means: 'he came', say: 'eel vaN' },
      { term: 'soudain', means: 'suddenly', say: 'soo-daN' },
      { term: 'le récit', means: 'the story, the narrative', say: 'luh ray-see' },
    ],
    homework: {
      deed: 'Read one page of a French story and mark every passé simple',
      how: 'Find the first page of a short French tale or a children’s novel online, or the first chapter of a book you can read for free. Read one page. Underline every verb ending in -a, -it, -ut, -int, -èrent, -irent or -urent, and write its infinitive and its passé composé next to it. Mark the imparfait verbs in another color.',
      link: 'https://fr.wikisource.org',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'fren301-5',
    title: 'A full menu, line by line',
    minutes: 13,
    goals: [
      'Read the cooking words on a full carte: mijoté, poêlé, gratiné, farci',
      'Read the small print: supplément, boisson non comprise, TTC, allergens',
      'Order, and ask about an allergy or a diet, in a full sentence',
    ],
    steps: [
      {
        say: 'Bonjour. In lesson 1 you read the shape of a menu. Today you read a whole carte, line by line, and order from it without anyone’s help.',
        board: {
          title: 'FREN 301 · Lesson 5: A full menu',
          lines: [
            'Cooking words: mijoté, poêlé, gratiné',
            'The small print: supplément, TTC',
            'Allergies and special diets',
            'Ordering from the carte',
          ],
        },
      },
      {
        say: 'Start with how the food is cooked. These words sit right after the dish. Learn the block, and half of any carte opens up.',
        board: {
          title: 'Cooking words',
          lines: [
            'mijoté = slowly simmered · poêlé = pan-fried',
            'grillé = grilled · rôti = roasted',
            'gratiné = topped with cheese and browned',
            'farci = stuffed · fumé = smoked',
            'cru = raw · à la vapeur = steamed',
          ],
        },
      },
      { say: 'Most are past participles used as adjectives, so they agree, as in FREN 104: une soupe gratinée, un poulet rôti, des légumes farcis.' },
      { phrase: { text: 'Une soupe à l’oignon gratinée.', say: 'ewn soop ah loh-nyohN grah-tee-nay', means: 'An onion soup topped with browned cheese.' } },
      { say: 'Many dishes are named for a place or a style. Bourguignon is from Burgundy, niçoise from Nice. À la provençale means with tomato, garlic and herbs.' },
      {
        say: 'Now a whole carte, invented for practice. Read it from the top, and do not stop at a word you do not know. Guess it from the dish around it.',
        board: {
          title: 'A bistro carte',
          lines: [
            'Entrées : soupe à l’oignon 8 € · salade de chèvre chaud 9 €',
            'Plats : magret de canard, sauce au miel 19 €',
            'bœuf bourguignon, purée maison 17 €',
            'Desserts : mousse au chocolat · île flottante 7 €',
            'Formule midi : plat + café 15 € · boisson non comprise',
          ],
        },
      },
      { say: 'Le magret de canard is duck breast. Une île flottante is a dessert: a cloud of meringue floating on vanilla custard. The name tells you the picture.' },
      { say: 'Boisson non comprise means drinks are extra: wine, soda, beer. Water is easy: ask for une carafe d’eau, a jug of tap water, usually free.' },
      { say: 'On a carte the price is what you pay, in euros, written with the sign after the number. The tip is nearly always already inside it.' },
      {
        check: {
          ask: 'You order the formule midi, plat + café, 15 €, and a glass of wine. The sign says “boisson non comprise.” What do you pay?',
          replies: ['15 € for everything', '15 € plus the wine, with the coffee already included', '15 € plus the coffee and the wine', 'Only the wine'],
          right: 1,
          why: 'The formule is the plat plus the café for 15 €. Boisson non comprise says other drinks are extra, so the wine is added on top.',
        },
      },
      {
        say: 'Now the small print. This is where a bill can surprise you. Read it before you order, not when the check comes.',
        board: {
          title: 'Extras and small print',
          lines: [
            'supplément fromage 3 € = cheese costs 3 € extra',
            'prix TTC = all taxes included',
            'service compris = the tip is in the price',
            'sur place ou à emporter = eat in or take away',
            'Contient : gluten, lait, œufs = the allergens',
          ],
        },
      },
      { say: 'In France and the rest of the EU, a restaurant must be able to tell you about the main allergens in a dish. Many list them. You can always ask.' },
      { phrase: { text: 'Je suis allergique aux cacahuètes.', say: 'zhuh swee zah-lehr-zheek oh kah-kah-weht', means: 'I am allergic to peanuts.' } },
      { phrase: { text: 'Est-ce que ce plat contient du gluten ?', say: 'ehs kuh suh plah kohN-tyaN dew glew-tehn', means: 'Does this dish contain gluten?' } },
      {
        check: {
          ask: 'The soup is listed “gratinée.” How will it arrive at your table?',
          replies: ['Cold, with ice', 'With cheese melted and browned on top', 'Raw, in pieces', 'With a tip added to the price'],
          right: 1,
          why: 'Gratiné comes from gratin: a top browned under the grill, usually with melted cheese. A gratinée onion soup has a golden crust of cheese.',
        },
      },
      {
        say: 'Ordering is a short sentence. Use the polite tools you already have, and ask the waiter for advice. It is a normal thing to do.',
        board: {
          title: 'Ordering',
          lines: [
            'Je vais prendre… · Je prendrai…',
            'Qu’est-ce que vous me conseillez ?',
            'Sans oignons · avec une sauce à part',
            'Est-ce que ce plat est végétarien ?',
            'L’addition, s’il vous plaît.',
          ],
        },
      },
      { phrase: { text: 'Qu’est-ce que vous me conseillez ?', say: 'kehs kuh voo muh kohN-say-yay', means: 'What do you recommend?' } },
      { phrase: { text: 'Je vais prendre le bœuf bourguignon.', say: 'zhuh veh prahN-druh luh buhf boor-gee-nyohN', means: 'I will have the beef bourguignon.' } },
      {
        lab: {
          title: 'The carte at the dinner table',
          at: 2,
          intro: 'Come to the dinner table. Maëlle has handed me the carte, and her friend arrives soon. He eats no meat. Help me choose and work out the bill.',
          steps: [
            { do: 'Open the carte', see: 'The card is stiff and cream-colored. « Plats : magret de canard 19 € · bœuf bourguignon 17 € · gratin de légumes, végétarien 14 €. Formule : entrée + plat 20 €. Supplément fromage 3 €. »' },
            {
              do: 'Pick for her friend',
              ask: 'Her friend eats no meat and no fish. Which main fits?',
              replies: ['Magret de canard', 'Bœuf bourguignon', 'Gratin de légumes'],
              right: 2,
              why: 'The gratin is marked végétarien. The magret is duck and the bourguignon is beef stew. Végétarien is the word to look for on any carte.',
            },
            {
              do: 'Work out the bill',
              ask: 'Maëlle takes the formule entrée + plat, 20 €, and a cheese supplément. What does she pay?',
              replies: ['20 €', '23 €', '17 €'],
              right: 1,
              why: 'The formule is 20 € and the supplément fromage adds 3 €, so 23 €. A supplément is always paid on top of the set price.',
            },
            {
              do: 'Ask about gluten',
              ask: 'Her friend must avoid gluten. Which question do you ask the waiter?',
              replies: ['Est-ce que ce plat contient du gluten ?', 'Est-ce que ce plat est gratuit ?', 'Est-ce que ce plat est complet ?'],
              right: 0,
              why: 'Contenir is to contain, and du gluten is gluten. Gratuit means free, and complet means full: both are real words, but not the question.',
            },
          ],
          record: 'Write in French the whole order for you and Maëlle, with one question to the waiter.',
          after: 'Parfait. You read the carte, did the sum and asked a real question. A waiter in Lyon would understand you.',
        },
      },
      { speak: { text: 'Je vais prendre le plat du jour.', say: 'zhuh veh prahN-druh luh plah dew zhoor', means: 'I will have the dish of the day.' } },
      { speak: { text: 'Sans oignons, s’il vous plaît.', say: 'sahN zoh-nyohN, seel voo pleh', means: 'Without onions, please.' } },
      { speak: { text: 'Est-ce que ce plat contient du gluten ?', say: 'ehs kuh suh plah kohN-tyaN dew glew-tehn', means: 'Does this dish contain gluten?' } },
      {
        listen: {
          text: 'Le gratin est végétarien, sans viande ni poisson.',
          ask: 'Who can eat the gratin?',
          replies: ['A vegetarian', 'Only someone who eats fish', 'Nobody: it contains meat'],
          right: 0,
          why: 'Végétarien, sans viande ni poisson: without meat or fish. The gratin is for a vegetarian.',
        },
      },
      { translate: { ask: 'Write in French: I am allergic to peanuts.', accept: ['Je suis allergique aux cacahuètes.', 'Je suis allergique aux cacahuètes', 'Je suis allergique aux arachides'], hint: 'Je suis allergique …' } },
      { translate: { ask: 'Write in French: Without onions, please.', accept: ['Sans oignons, s’il vous plaît.', 'Sans oignon, s’il vous plaît', 'Sans les oignons, s’il vous plaît', 'Sans oignons, s’il te plaît'], hint: 'Sans …' } },
      { note: { prompt: 'In your own words: how do you tell a waiter about an allergy, and what do you ask before ordering?', example: 'I say Je suis allergique à… and ask Est-ce que ce plat contient…?' } },
      { pause: 'Des questions ? Ask about a dish on the carte, or any cooking word you still doubt. Hold V to talk, or type it.' },
      { say: 'For homework you read a real carte from a real restaurant, and plan a meal with its price. That is the same job a traveler does at the door.' },
    ],
    recap: [
      'Cooking words come after the dish: mijoté (simmered), poêlé (pan-fried), gratiné (browned with cheese), farci (stuffed). They agree like adjectives.',
      'Read the small print: supplément is extra, prix TTC includes taxes, boisson non comprise means drinks are on top.',
      'Ask about allergies in a full sentence: Je suis allergique à…; Est-ce que ce plat contient du gluten ? Végétarien marks a dish without meat or fish.',
      'Order with Je vais prendre… and ask Qu’est-ce que vous me conseillez ? Sans… means without.',
    ],
    words: [
      { term: 'mijoté', means: 'slowly simmered', say: 'mee-zhoh-tay' },
      { term: 'poêlé', means: 'pan-fried', say: 'pwah-lay' },
      { term: 'gratiné', means: 'topped with browned cheese', say: 'grah-tee-nay' },
      { term: 'farci', means: 'stuffed', say: 'fahr-see' },
      { term: 'le supplément', means: 'the extra charge', say: 'luh sew-play-mahN' },
      { term: 'végétarien', means: 'vegetarian', say: 'vay-zhay-tah-ryaN' },
      { term: 'allergique', means: 'allergic', say: 'ah-lehr-zheek' },
      { term: 'contenir', means: 'to contain', say: 'kohN-tuh-neer' },
      { term: 'sans', means: 'without', say: 'sahN' },
      { term: 'TTC', means: 'all taxes included', say: 'tay-tay-say' },
    ],
    homework: {
      deed: 'Plan a three-course French meal from a real carte and add up the price',
      how: '1. Search the web for a French restaurant’s online carte (type “carte restaurant Bordeaux” or any French city). 2. Read it twice. Circle every cooking word and look up the ones you do not know. 3. Choose an entrée, a plat and a dessert. Check for a formule or a supplément. 4. Write the order in French (“Je vais prendre…”) and add up the price in euros. 5. Keep the page as your proof.',
      link: 'https://www.larousse.fr/dictionnaires/francais',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'fren301-6',
    title: 'A news article: sources, numbers and doubt',
    minutes: 13,
    goals: [
      'Tell what is said from who said it: selon, a déclaré que',
      'Read numbers and amounts: près de, plus de, a decimal comma',
      'Spot the conditional that means “reportedly” in a news story',
    ],
    steps: [
      {
        say: 'Bonjour. In lesson 2 you read a headline and a few lines. Today you read a whole article, and you ask what a good reader asks: who says so?',
        board: {
          title: 'FREN 301 · Lesson 6: A whole article',
          lines: [
            'Who says it: selon, a déclaré que',
            'Numbers: près de, plus de, 3,5 %',
            'The conditional of doubt: serait',
            'Reading for the facts',
          ],
        },
      },
      {
        say: 'A news story is a chain of sources. First learn how a French reporter says who is speaking. These are all in every paper, every day.',
        board: {
          title: 'Who says it?',
          lines: [
            'selon la mairie = according to city hall',
            'le maire a déclaré / annoncé que… = said / announced that',
            'il précise / indique / affirme que… = adds / states / claims',
            'd’après le journal = according to the paper',
            'un porte-parole = a spokesperson',
          ],
        },
      },
      { say: 'Watch the verb. Annoncer is a plain announcement, but affirmer is firmer, like “claims” in English. The verb shows how sure the speaker is.' },
      { phrase: { text: 'Selon la mairie, 8 000 visiteurs sont attendus.', say: 'suh-lohN lah meh-ree, weet meel vee-zee-tuhr sohN tah-tahN-dew', means: 'According to city hall, 8,000 visitors are expected.' } },
      {
        say: 'Now numbers. A reporter rarely gives an exact figure. Learn the words that make a number approximate, and how French writes decimals and thousands.',
        board: {
          title: 'Numbers and amounts',
          lines: [
            'environ 500 · près de 500 = about, nearly 500',
            'plus de 500 · moins de 500 = over, under 500',
            'un sur trois · la moitié · deux tiers',
            'une hausse de 3 % · une baisse de 3 %',
            'Decimal comma, spaced thousands: 3,5 % · 12 000',
          ],
        },
      },
      { say: 'Watch the punctuation. French has a comma for decimals and a space for thousands. So 3,5 % is three and a half percent, and 12 000 is twelve thousand.' },
      {
        check: {
          ask: 'A headline says « Plus de 12 000 visiteurs au marché ». What do you know?',
          replies: ['Exactly 12,000 came', 'Fewer than 12,000 came', 'More than 12,000 came', 'Twelve visitors came'],
          right: 2,
          why: 'Plus de means more than, and 12 000 is twelve thousand. A French thousand is written with a space, not a comma, so 12 000 is not twelve.',
        },
      },
      {
        say: 'Here is a short article, invented for practice. First read it only for what, where, when and how many. Then read it again, and underline every source.',
        board: {
          title: 'Rennes : le marché de printemps',
          lines: [
            'Le marché de printemps ouvre samedi, place de la Mairie.',
            'Selon la mairie, près de 8 000 visiteurs sont attendus.',
            'Le maire a déclaré que l’entrée resterait gratuite.',
            'Un chanteur célèbre serait invité à l’ouverture,',
            'mais la mairie ne confirme pas. Ouvert de 9 h à 18 h.',
          ],
        },
      },
      { say: 'Facts first: a spring market, Saturday, at the town hall square, about 8,000 expected, free, open nine to six. The source is la mairie, city hall.' },
      {
        say: 'The last two lines hide something. Compare est and serait. A careful reporter uses the conditional when the news is not confirmed.',
        board: {
          title: 'Serait: the reporter’s doubt',
          lines: [
            'Il est malade = he is ill (stated as fact)',
            'Il serait malade = he is said to be ill',
            'Un chanteur serait invité = reportedly invited',
            'The paper does not vouch for it',
            'Look for: selon certaines sources, d’après une rumeur',
          ],
        },
      },
      { say: 'This is the conditional from FREN 202, with a new job. It is not politeness. It is a warning: the paper reports the news but does not promise it.' },
      {
        check: {
          ask: 'A paper writes « Le train serait en retard. » What does it tell you?',
          replies: ['The train is certainly late', 'The train is reportedly late, not confirmed', 'The train would be late if it rained', 'The train was late yesterday'],
          right: 1,
          why: 'Serait, the conditional, is the reporter’s doubt: it is said, but not confirmed. A confirmed delay would be le train est en retard.',
        },
      },
      { say: 'The conditional has a second job. After a past verb of saying, it means would: le maire a déclaré que l’entrée resterait gratuite.' },
      { phrase: { text: 'Le maire a déclaré que l’entrée resterait gratuite.', say: 'luh mehr ah day-klah-ray kuh lahN-tray reh-stuh-reh grah-tweet', means: 'The mayor said that entry would stay free.' } },
      { phrase: { text: 'Un chanteur serait invité à l’ouverture.', say: 'uhN shahN-tuhr suh-reh taN-vee-tay ah loo-vehr-tewr', means: 'A singer is reportedly invited to the opening.' } },
      { say: 'Not every verb in a story is doubtful. Ouvre samedi is a plain present: the town hall itself gives the date, so no conditional is needed.' },
      { phrase: { text: 'Les prix ont augmenté de 3,5 %.', say: 'lay pree ohN tohg-mahN-tay duh trwah veer-gool seeNk poor-sahN', means: 'Prices rose by 3.5 percent.' } },
      {
        check: {
          ask: 'In the market article, who says that 8,000 visitors are expected?',
          replies: ['The singer', 'La mairie', 'The visitors themselves', 'Nobody: it is the reporter’s guess'],
          right: 1,
          why: 'Selon la mairie names the source. A good reader always asks who says so, because the same number from a rumor would weigh less.',
        },
      },
      {
        lab: {
          title: 'The cutting from the pile',
          at: 1,
          intro: 'Come to the bookstall. Monsieur Lucien has cut an article from his pile and handed you a pencil. Underline the sources and the doubt.',
          steps: [
            { do: 'Read the cutting', see: '« Théâtre : le festival ouvre jeudi. Selon l’organisateur, plus de 3 000 places sont déjà vendues. Une actrice célèbre serait présente, mais l’équipe ne confirme pas. Une place coûte 12 €. »' },
            {
              do: 'Find the source',
              ask: 'Who says that more than 3,000 tickets are sold?',
              replies: ['The famous actress', 'L’organisateur', 'The reporter alone'],
              right: 1,
              why: 'Selon l’organisateur: according to the organizer. The ticket figure comes from the organizer, so it is a claim from the people selling them.',
            },
            {
              do: 'Judge the actress',
              ask: 'What does the paper tell you about the famous actress?',
              replies: ['She will certainly be there', 'She is reportedly coming, not confirmed', 'She has canceled'],
              right: 1,
              why: 'Serait présente is the conditional of doubt, and mais l’équipe ne confirme pas says it outright. Do not count on her.',
            },
            { do: 'Underline the facts', see: 'Monsieur Lucien nods: « Trois choses sûres : jeudi, plus de 3 000 places, 12 €. Le reste, c’est du doute. » Three sure facts: Thursday, over 3,000 tickets, 12 €. The rest is doubt.' },
          ],
          record: 'Write in your own words what a reader knows for sure and what is only reported.',
          after: 'That is how a careful reader works. Facts on one side, the claims and the doubt on the other.',
        },
      },
      { speak: { text: 'Selon la mairie, 8 000 visiteurs sont attendus.', say: 'suh-lohN lah meh-ree, weet meel vee-zee-tuhr sohN tah-tahN-dew', means: 'According to city hall, 8,000 visitors are expected.' } },
      { speak: { text: 'Un chanteur serait invité à l’ouverture.', say: 'uhN shahN-tuhr suh-reh taN-vee-tay ah loo-vehr-tewr', means: 'A singer is reportedly invited.' } },
      { speak: { text: 'Les prix ont augmenté de 3,5 %.', say: 'lay pree ohN tohg-mahN-tay duh trwah veer-gool seeNk poor-sahN', means: 'Prices rose by 3.5 percent.' } },
      {
        listen: {
          text: 'Selon la mairie, près de huit mille personnes sont attendues.',
          ask: 'How many people are expected, and who says so?',
          replies: ['Exactly 8,000, says the mayor', 'Nearly 8,000, says city hall', 'More than 8,000, says the organizer'],
          right: 1,
          why: 'Près de means nearly, and huit mille is 8,000. Selon la mairie names city hall as the source.',
        },
      },
      { translate: { ask: 'Write in French: According to the mayor, the market opens Saturday.', accept: ['Selon le maire, le marché ouvre samedi.', 'Selon le maire, le marché ouvre samedi', 'D’après le maire, le marché ouvre samedi', 'Selon le maire, le marché ouvrira samedi'], hint: 'Selon le …' } },
      { translate: { ask: 'Write in French: The mayor said that entry would stay free.', accept: ['Le maire a déclaré que l’entrée resterait gratuite.', 'Le maire a dit que l’entrée resterait gratuite', 'Le maire a annoncé que l’entrée resterait gratuite', 'Le maire a déclaré que l’entrée serait gratuite'], hint: 'Le maire a déclaré que …' } },
      {
        explain: {
          ask: 'Explain the difference between “il est” and “il serait” in a news story.',
          look: ['serait', 'confirmed', 'doubt'],
          model: 'Il est states a fact. Il serait is the conditional of doubt: the reporter passes on the news but does not vouch for it, so it is reported and not confirmed.',
        },
      },
      { pause: 'Des questions ? Ask about a source word, a number, or a sentence from the article. Hold V to talk, or type it.' },
      { say: 'For homework, read a real article with a pencil. Mark who says what, every number, and every serait. A reader who does that is never fooled easily.' },
    ],
    recap: [
      'Sources: selon…, d’après…, a déclaré que…, affirme que… A reader asks who says so. Affirmer is firmer than annoncer.',
      'Numbers: près de (nearly), plus de (over), environ (about). French uses a decimal comma and spaced thousands: 3,5 % and 12 000.',
      'The conditional serait means “reportedly”: the paper passes on news it cannot confirm. After a past verb of saying, resterait means “would stay”.',
    ],
    words: [
      { term: 'selon', means: 'according to', say: 'suh-lohN' },
      { term: 'déclarer', means: 'to state, to declare', say: 'day-klah-ray' },
      { term: 'annoncer', means: 'to announce', say: 'ah-nohN-say' },
      { term: 'affirmer', means: 'to claim, to state firmly', say: 'ah-feer-may' },
      { term: 'près de', means: 'nearly', say: 'preh duh' },
      { term: 'plus de', means: 'more than', say: 'plew duh' },
      { term: 'environ', means: 'about', say: 'ahN-vee-rohN' },
      { term: 'une hausse', means: 'a rise', say: 'ewn ohs' },
      { term: 'une baisse', means: 'a fall', say: 'ewn behs' },
      { term: 'un porte-parole', means: 'a spokesperson', say: 'uhN pohrt-pah-rohl' },
    ],
    homework: {
      deed: 'Read one French news article and mark every source, number and doubt',
      how: '1. Open a French news site and pick a short article. 2. Print it or copy it into a document. 3. Underline every source (selon, a déclaré…) in one color. 4. Circle every number and write what it means in English. 5. Mark any conditional (serait, aurait) and write whether the news is confirmed. 6. Write three lines in English: what happened, who says so, what is still doubtful.',
      link: 'https://www.francetvinfo.fr',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'fren301-7',
    title: 'Messages, ads and the tone behind them',
    minutes: 13,
    goals: [
      'Read a group chat and tell what was decided, using the shortcuts',
      'Read a for-sale ad and a job ad and see what each one asks of you',
      'Hear the tone of a message and choose a reply to match it',
    ],
    steps: [
      {
        say: 'Bonjour. In lesson 3 you met texts, small ads and a letter. Today you read longer ones, and you learn to read the tone as well as the words.',
        board: {
          title: 'FREN 301 · Lesson 7: Messages and ads',
          lines: [
            'A group chat: what was decided?',
            'For-sale ads: vends, à débattre',
            'Job ads: H/F, CDD, CV',
            'Tone: friend, stranger, employer',
          ],
        },
      },
      {
        say: 'A few more shortcuts first. One of them is a trap you already know from lesson 3, and it appears in both a text and an ad.',
        board: {
          title: 'More shortcuts',
          lines: [
            'rdv = rendez-vous · pb = problème · qd = quand',
            'pk = pourquoi · ok = d’accord · ça marche = sounds good',
            'pas de souci = no problem · à tt = à tout à l’heure',
            'cc in a TEXT = coucou (hi)',
            'cc in an AD = charges comprises (costs included)',
          ],
        },
      },
      { say: 'The same two letters mean hi in a text and building costs in an ad. Context, and who is writing, decide. Never read an abbreviation without its page.' },
      {
        say: 'Here is a group chat, invented for practice. Four friends plan a Saturday. Read it for one thing: what is decided, and who is bringing what?',
        board: {
          title: 'Un groupe de messages',
          lines: [
            'Léa : Cc ! Rdv samedi à 14 h devant la gare ?',
            'Tom : Ça marche. J’apporte les sandwichs.',
            'Inès : Pas de souci, mais je suis en retard. Pk pas 15 h ?',
            'Léa : Ok pour 15 h. Tkt, on t’attend !',
            'Tom : Parfait. À samedi !',
          ],
        },
      },
      { say: 'Decided: Saturday, 3 p.m., in front of the station. Tom brings sandwiches. Inès asked for the later hour, and Léa agreed. Who changed the plan?' },
      { phrase: { text: 'Rendez-vous samedi à quinze heures.', say: 'rahN-day-voo sahm-dee ah kaNz uhr', means: 'Meeting Saturday at 3 p.m.' } },
      { phrase: { text: 'Ça marche, pas de souci.', say: 'sah mahrsh, pah duh soo-see', means: 'Sounds good, no problem.' } },
      {
        check: {
          ask: 'In the chat, who changed the time, and to when?',
          replies: ['Tom, to 14 h', 'Inès, to 15 h', 'Léa, to 13 h', 'Nobody changed it'],
          right: 1,
          why: 'Inès wrote « Pk pas 15 h ? » — why not 3 p.m.? — and Léa answered « Ok pour 15 h ». The time went from 14 h to 15 h.',
        },
      },
      {
        say: 'Next, ads from strangers. A for-sale ad is packed with shorthand. It is written to sell fast, and every word has a job.',
        board: {
          title: 'Une annonce : à vendre',
          lines: [
            'Vends vélo de ville, bon état, 80 €, à débattre.',
            'Remise en main propre, à Nantes. Pas d’envoi.',
            'Urgent, déménagement. Pas sérieux s’abstenir.',
          ],
        },
      },
      { say: 'À débattre means open to bargaining. Remise en main propre is handover in person. Pas d’envoi: no shipping. Bon état: good condition.' },
      { say: 'Pas sérieux s’abstenir tells time-wasters to stay away. A careful buyer meets in a public place, and never pays in advance for something unseen.' },
      {
        say: 'Last, a job ad. Employers write these in a fixed style, and every line is a requirement or an invitation.',
        board: {
          title: 'Une offre d’emploi',
          lines: [
            'Café du Port recherche serveur / serveuse (H/F).',
            'CDD, 20 h par semaine. Débutant accepté.',
            'Envoyer CV et lettre à : contact@cafeduport.example',
          ],
        },
      },
      { say: 'H/F means homme ou femme: the job is open to anyone. CDD is a fixed-term contract, un débutant a beginner, une lettre de motivation a cover letter.' },
      {
        check: {
          ask: 'You want to apply for the café job. What do you send?',
          replies: ['A photo and your passport', 'A CV and a cover letter', 'A deposit of 80 €', 'Nothing: you just come in'],
          right: 1,
          why: 'The ad says Envoyer CV et lettre de motivation. A CV is a résumé, and the cover letter says why you want the job. Never send money.',
        },
      },
      { say: 'Notice the voice. A friend’s text says tu, but an ad speaks to everyone in vous or in no person at all. A stranger’s words ask for a polite answer.' },
      { phrase: { text: 'Vends vélo, bon état, 80 €, à débattre.', say: 'vahN veh-loh, bohN ay-tah, kah-truh-vaN zay-roh, ah day-bah-truh', means: 'Bike for sale, good condition, 80 €, negotiable.' } },
      { phrase: { text: 'Serveur ou serveuse, débutant accepté.', say: 'sehr-vuhr oo sehr-vuhz, day-bew-tahN ahk-sehp-tay', means: 'Waiter or waitress, beginner accepted.' } },
      {
        lab: {
          title: 'The notice board at the bookstall',
          at: 1,
          intro: 'Come to the bookstall. Monsieur Lucien keeps a cork board of notices by the green boxes. Read three of them, and tell me what each one wants.',
          steps: [
            { do: 'Read the first card', see: '« Vends lampe de bureau, état neuf, 15 €. Remise en main propre à la bibliothèque. À débattre. »' },
            {
              do: 'Judge the price',
              ask: 'The ad says “15 €, à débattre.” What can you do?',
              replies: ['Pay exactly 15 € or leave', 'Offer a lower price', 'Ask them to ship it'],
              right: 1,
              why: 'À débattre means the price is open to discussion, so a polite lower offer is fine. Remise en main propre rules out shipping.',
            },
            { do: 'Read the second card', see: '« Cherche étudiant(e) pour garder deux enfants le mercredi après-midi. Ne pas répondre sans référence. Contact : 06 39 98 12 34. »' },
            {
              do: 'Check the demand',
              ask: 'What does the family want, and when?',
              replies: ['A tutor for the weekend', 'A student to look after two children on Wednesday afternoons', 'A cook for Wednesday dinner'],
              right: 1,
              why: 'Garder des enfants is to look after children, le mercredi après-midi is Wednesday afternoon, and étudiant(e) is a student. French children often have Wednesday afternoons off.',
            },
          ],
          record: 'Write in French a short reply to one of the cards, in the right tone.',
          after: 'Bien. You read the shorthand, the price talk and the demand, and you know what each one asks.',
        },
      },
      { speak: { text: 'Ça marche, rendez-vous à quinze heures.', say: 'sah mahrsh, rahN-day-voo ah kaNz uhr', means: 'Sounds good, meeting at 3 p.m.' } },
      { speak: { text: 'Le prix est à débattre ?', say: 'luh pree eh tah day-bah-truh', means: 'Is the price negotiable?' } },
      { speak: { text: 'Je recherche un travail de serveur.', say: 'zhuh ruh-shehrsh uhN trah-vy duh sehr-vuhr', means: 'I am looking for a waiter’s job.' } },
      {
        listen: {
          text: 'Pas de souci, on se voit à quinze heures.',
          ask: 'What did she say?',
          replies: ['No problem, we meet at 3 p.m.', 'Sorry, I am late', 'Please send the price'],
          right: 0,
          why: 'Pas de souci is no problem, on se voit means we will meet, and quinze heures is 3 p.m., the 24-hour clock.',
        },
      },
      { translate: { ask: 'Write in French: Is the price negotiable?', accept: ['Le prix est à débattre ?', 'Le prix est à débattre', 'Le prix est-il à débattre ?', 'Est-ce que le prix est à débattre ?', 'Le prix est négociable ?'], hint: 'Le prix est …' } },
      { translate: { ask: 'Write in French: I am looking for a job as a waiter.', accept: ['Je cherche un travail de serveur.', 'Je recherche un emploi de serveur', 'Je cherche un emploi de serveur', 'Je cherche un travail comme serveur'], hint: 'Je cherche …' } },
      { note: { prompt: 'In your own words: how does the writer’s tone change between a friend’s text, a for-sale ad and a job ad?', example: 'A friend uses cc and bisous, an ad is short and direct, a job ad is formal and says vous.' } },
      { pause: 'Des questions ? Ask about a shortcut, an ad word or a tone. Hold V to talk, or type it.' },
      { say: 'For homework you read real ads and answer one in your head. Do not contact anyone, and send no money. Reading is enough to learn.' },
    ],
    recap: [
      'Shortcuts: rdv, pb, qd, pk, ça marche, pas de souci. And watch cc: coucou in a text, charges comprises in an ad.',
      'A for-sale ad: vends, bon état, à débattre (negotiable), remise en main propre (in person). Meet in public and never pay in advance.',
      'A job ad: H/F (anyone), CDD (fixed term), débutant accepté, CV and lettre de motivation. The tone follows the reader.',
    ],
    words: [
      { term: 'le rendez-vous', means: 'a meeting, an appointment', say: 'luh rahN-day-voo' },
      { term: 'ça marche', means: 'sounds good, OK', say: 'sah mahrsh' },
      { term: 'pas de souci', means: 'no problem', say: 'pah duh soo-see' },
      { term: 'à débattre', means: 'negotiable', say: 'ah day-bah-truh' },
      { term: 'en main propre', means: 'in person, hand to hand', say: 'ahN maN prohpr' },
      { term: 'bon état', means: 'good condition', say: 'bohN ay-tah' },
      { term: 'H/F', means: 'for a man or a woman', say: 'ahsh ehf' },
      { term: 'débutant', means: 'beginner', say: 'day-bew-tahN' },
      { term: 'une lettre de motivation', means: 'a cover letter', say: 'ewn leh-truh duh moh-tee-vah-syohN' },
      { term: 'le CV', means: 'the résumé', say: 'luh say-vay' },
    ],
    homework: {
      deed: 'Read five real French ads and write what each one wants from you',
      how: '1. Open a French classified site (type “petites annonces” or “offres d’emploi” in a search engine). 2. Read two for-sale ads, two job ads and one rental ad. 3. For each, write the shorthand you found and what it means. 4. Write one line each: what the ad wants you to do next, and one thing to be careful about. 5. Do not contact anyone and do not send any money or papers.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'fren301-8',
    title: 'Harder pages: the irregular passé simple',
    minutes: 14,
    goals: [
      'Find the infinitive behind an irregular passé simple, by the participle',
      'Read the -ut, -it and -int families of the passé simple',
      'Read a page of a story and tell its events from its scenery',
    ],
    steps: [
      {
        say: 'Bonjour. In lesson 4 you met the passé simple. Now the irregular verbs, the ones that look nothing like their infinitives, and a way to find them.',
        board: {
          title: 'FREN 301 · Lesson 8: Harder pages',
          lines: [
            'A trick: from the participle to the passé simple',
            'The -ut family · the -it family · the -int family',
            'Verbs that change meaning',
            'Reading a page without stopping',
          ],
        },
      },
      {
        say: 'Here is a trick for many verbs. Start from the past participle you already know. Its ending points to the ending of the passé simple.',
        board: {
          title: 'The u family: -ut',
          lines: [
            'eu → il eut · lu → il lut · su → il sut',
            'pu → il put · voulu → il voulut · dû → il dut',
            'reçu → il reçut · connu → il connut',
            'cru → il crut · vécu → il vécut',
            'Participle in -u: the passé simple is often -ut',
          ],
        },
      },
      { say: 'Now the -it family. Participles in -is, -it or -i usually give a passé simple in -it. It is the form you saw in lesson 4: il prit, il dit, il fit.' },
      {
        say: 'Learn these as pairs, participle first, and you will find the infinitive in seconds. A few are true exceptions, so learn those by sight.',
        board: {
          title: 'The -it and -int families',
          lines: [
            'pris → il prit · mis → il mit · fait → il fit',
            'dit → il dit · parti → il partit · sorti → il sortit',
            'Exceptions: vu → il vit · écrit → il écrivit',
            'venu → il vint · tenu → il tint',
            'devenu → il devint · revenu → il revint',
          ],
        },
      },
      { say: 'Lesson 4 gave you parla, finit, prit and vint. Those were the easy ones. Now come verbs whose stems seem to change, like lire and savoir.' },
      { phrase: { text: 'Il lut la lettre, et il sut tout.', say: 'eel lew lah leh-truh, ay eel sew too', means: 'He read the letter, and he found out everything.' } },
      { say: 'Verbs of knowing change meaning in a past tense. Il sut is he found out, and il connut is he got to know or met. The imparfait would say he knew.' },
      {
        check: {
          ask: 'You read « Elle sut la vérité. » What happened?',
          replies: ['She told the truth', 'She found out the truth', 'She hid the truth', 'She always knew the truth'],
          right: 1,
          why: 'Savoir in the passé simple means to find out, a single moment. She always knew would be the imparfait: elle savait la vérité.',
        },
      },
      { phrase: { text: 'Il mit son manteau et vint à la porte.', say: 'eel mee sohN mahN-toh ay vaN ah lah pohrt', means: 'He put on his coat and came to the door.' } },
      {
        say: 'Now a page that has all of these. Read it first for the plot, skipping what you do not know. This one is invented, in the style of a modern novel.',
        board: {
          title: 'Une page de roman',
          lines: [
            'Léa lut la lettre deux fois. Elle sut alors que son père',
            'vivait encore. Dans la rue, il pleuvait. Elle mit son',
            'manteau, prit son sac et sortit sans un mot. Au bout',
            'de la rue, un homme attendait. Il tint la porte du taxi.',
            'Elle monta. Le taxi partit sous la pluie.',
          ],
        },
      },
      { phrase: { text: 'Elle sortit sans un mot.', say: 'ehl sohr-tee sahN zuhN moh', means: 'She went out without a word.' } },
      { say: 'Plot first: she reads a letter, learns her father is alive, takes her coat and bag, leaves, and gets in a taxi. A chain of events, one verb each.' },
      { say: 'Now the scenery. Vivait, pleuvait and attendait are the imparfait, a picture held in place: the father still lives, it rains, a man waits.' },
      { say: 'A page is easier read twice. The first pass takes the events. The second pass takes the picture: weather, light, who waits where.' },
      { say: 'To find who did what, look for the passé simple and ask who. Lut, sut, mit, prit, sortit, tint, monta and partit are the verbs that move the story.' },
      {
        check: {
          ask: 'In “Il tint la porte du taxi”, which infinitive is behind tint?',
          replies: ['tendre', 'tenir', 'tirer', 'tomber'],
          right: 1,
          why: 'Tenu leads to il tint, with the -int family: tenir, venir and their compounds. He held the door of the taxi.',
        },
      },
      { phrase: { text: 'Elle monta. Le taxi partit sous la pluie.', say: 'ehl mohN-tah. luh tahk-see pahr-tee soo lah plwee', means: 'She got in. The taxi left in the rain.' } },
      {
        lab: {
          title: 'Sorting the verb cards',
          at: 0,
          intro: 'Come to the demonstration table. I have laid out cards, each with a passé simple. Turn them over and find the infinitive behind each one.',
          steps: [
            { do: 'Turn over the first card', see: 'The card says « il reçut ». Under it, a blank line for the infinitive and a hint: the participle is reçu.' },
            {
              do: 'Find its infinitive',
              ask: 'Which infinitive is behind “il reçut”?',
              replies: ['recevoir', 'rester', 'réfléchir'],
              right: 0,
              why: 'Reçu is the participle of recevoir, so the passé simple is reçut. The -u participle points to the -ut ending.',
            },
            { do: 'Turn over the second card', see: 'The card says « ils vinrent ». The hint says: the same family as tint, with a plural -inrent.' },
            {
              do: 'Find its meaning',
              ask: 'What does “Ils vinrent à la fête” mean?',
              replies: ['They came to the party', 'They saw the party', 'They lived at the party'],
              right: 0,
              why: 'Vinrent is the plural of vint, venir: they came. They saw would be virent, and they lived would be vécurent.',
            },
            {
              do: 'Sort the third card',
              ask: '« Elle écrivit une lettre » — which infinitive?',
              replies: ['écrire', 'écraser', 'écouter'],
              right: 0,
              why: 'Écrit is the participle of écrire, but the passé simple is écrivit, an exception. Learn this one by sight.',
            },
          ],
          record: 'Write three sentences in the passé simple, using three of the cards’ verbs.',
          after: 'Voilà. You can read the verbs in books that frighten most learners. The method is always the participle first.',
        },
      },
      { speak: { text: 'Elle lut la lettre deux fois.', say: 'ehl lew lah leh-truh duh fwah', means: 'She read the letter twice.' } },
      { speak: { text: 'Elle mit son manteau et sortit.', say: 'ehl mee sohN mahN-toh ay sohr-tee', means: 'She put on her coat and went out.' } },
      { speak: { text: 'Il tint la porte du taxi.', say: 'eel taN lah pohrt dew tahk-see', means: 'He held the taxi door.' } },
      {
        listen: {
          text: 'Elle sut alors que son père vivait encore.',
          ask: 'What did she find out?',
          replies: ['Her father was still alive', 'Her father had died', 'Her father was late'],
          right: 0,
          why: 'Elle sut: she found out. Vivait encore: he was still living, the imparfait of vivre.',
        },
      },
      { translate: { ask: 'Write the infinitive of the verb in « elle mit » (one word).', accept: ['mettre'], hint: 'It ends in -re' } },
      { translate: { ask: 'Write the infinitive of the verb in « ils vécurent » (one word).', accept: ['vivre'], hint: 'It ends in -re' } },
      {
        explain: {
          ask: 'Explain how you find the infinitive behind an irregular passé simple.',
          look: ['participle', '-ut', '-it'],
          model: 'Start from the past participle: a participle in -u usually gives a passé simple in -ut (lu, il lut), and one in -is, -it or -i gives -it (pris, il prit). A few, like vint and écrivit, are learned by sight.',
        },
      },
      { pause: 'Des questions ? Ask about a verb, a form, or a sentence from the page. Hold V to talk, or type it.' },
      { say: 'For homework you mark up a page of a real story. Find the passé simple, name each infinitive, and see how the scenery sits around the events.' },
    ],
    recap: [
      'A participle in -u usually gives a passé simple in -ut (lu, il lut; reçu, il reçut). One in -is, -it or -i gives -it (pris, il prit).',
      'Learn the exceptions by sight: vu, il vit; écrit, il écrivit; venu, il vint; tenu, il tint.',
      'Savoir and connaître shift in a past tense: il sut is he found out, il connut he met. The imparfait paints the scene; the passé simple moves the plot.',
    ],
    words: [
      { term: 'il lut', means: 'he read (passé simple of lire)', say: 'eel lew' },
      { term: 'il sut', means: 'he found out (savoir)', say: 'eel sew' },
      { term: 'il mit', means: 'he put (mettre)', say: 'eel mee' },
      { term: 'il vint', means: 'he came (venir)', say: 'eel vaN' },
      { term: 'il tint', means: 'he held (tenir)', say: 'eel taN' },
      { term: 'il reçut', means: 'he received (recevoir)', say: 'eel ruh-sew' },
      { term: 'il vécut', means: 'he lived (vivre)', say: 'eel vay-kew' },
      { term: 'il écrivit', means: 'he wrote (écrire)', say: 'eel ay-kree-vee' },
      { term: 'un récit', means: 'a story, an account', say: 'uhN ray-see' },
      { term: 'un roman', means: 'a novel', say: 'uhN roh-mahN' },
    ],
    homework: {
      deed: 'Mark every passé simple on a page of a real French story',
      how: '1. Find a page of a French story: a fairy tale (“Le Petit Chaperon rouge”), a short story, or a free book on a public-domain site. 2. Print it or copy it into a document. 3. Highlight every passé simple in one color and every imparfait in another. 4. For each passé simple, write its infinitive in the margin. 5. Write two lines in English: the events in order, and what the imparfait described.',
      link: 'https://fr.wikisource.org',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'fren301-9',
    title: 'On the job: a form, and what it asks of you',
    minutes: 13,
    goals: [
      'Read the boxes of a registration form: nom, prénom, date et lieu de naissance',
      'Write dates the French way and list the documents a form asks for',
      'Tell someone in plain English what to fill in, bring and sign',
    ],
    steps: [
      {
        say: 'Bonjour. Today you do what front-desk staff and volunteers do all day: read a form, and tell someone what it wants. Our case is a library card.',
        board: {
          title: 'FREN 301 · Lesson 9: A form',
          lines: [
            'The boxes: nom, prénom, naissance',
            'Dates: the day comes first',
            'What to bring: justificatif de domicile',
            'Consent, signature: lu et approuvé',
          ],
        },
      },
      { say: 'Your friend Sam has just moved to Lyon. He wants a card for the médiathèque, the town library. The form is in French, and he asks you for help.' },
      {
        say: 'Start with the boxes. Nom is the family name and prénom is the given name. The line after them confuses most people, so read it twice.',
        board: {
          title: 'The boxes',
          lines: [
            'Nom (de famille) · Prénom(s)',
            'Nom de naissance · nom d’usage',
            'Date et lieu de naissance : jj/mm/aaaa',
            'Adresse · code postal · ville · pays',
            'Courriel (e-mail) · téléphone portable',
          ],
        },
      },
      { say: 'Nom de naissance is the name you were born with. Nom d’usage is the one you use today, often after a marriage. Many people write the same name twice.' },
      { say: 'Courriel is the French word for e-mail, and a portable is a mobile phone. Many forms ask for both, so that the library can reach you.' },
      { phrase: { text: 'Nom, prénom, date de naissance.', say: 'nohN, pray-nohN, daht duh neh-sahNs', means: 'Family name, given name, date of birth.' } },
      {
        say: 'Dates trip up every English speaker. A French form wants the day first, then the month, then the year. Learn the months along with it.',
        board: {
          title: 'Dates, the French way',
          lines: [
            '03/04 = 3 April, not March 4: the day comes first',
            'jj/mm/aaaa = jour / mois / année',
            'le 1er mai · le 14 juillet · le 25 décembre',
            'janvier · février · mars · avril · mai · juin',
            'juillet · août · septembre · octobre · novembre · décembre',
          ],
        },
      },
      {
        check: {
          ask: 'Sam was born on 7 November 2000. How does he write it in the box jj/mm/aaaa?',
          replies: ['11/07/2000', '07/11/2000', '2000/07/11', '7 novembre/2000'],
          right: 1,
          why: 'Jour first: 07 for the 7th, then 11 for November, then the year. A date written 11/07 would be read as 11 July.',
        },
      },
      { say: 'Say a date aloud like this: le sept novembre, or le premier mai for the first only. The first of a month is the only one that is not a plain number.' },
      {
        say: 'Now what to bring. Forms never ask for papers politely, they just list them. Read the words carefully, because the wrong paper means a second trip.',
        board: {
          title: 'What to bring',
          lines: [
            'une pièce d’identité = ID (passport, carte d’identité)',
            'un justificatif de domicile = proof of address',
            'de moins de 3 mois = less than three months old',
            'facture d’électricité ou de téléphone',
            'quittance de loyer = rent receipt',
          ],
        },
      },
      {
        check: {
          ask: 'A library asks for “un justificatif de domicile de moins de 3 mois.” What does Sam bring?',
          replies: ['His passport', 'An electricity bill from last month', 'A photo of his old apartment', 'A letter from his mother'],
          right: 1,
          why: 'It must prove where he lives and be recent, so a recent utility bill fits. A passport is identity, not address, and nothing old or personal will do.',
        },
      },
      { say: 'Ask which bill the office takes. Some accept a phone bill, some do not. A short question at the desk beats a wasted trip across town.' },
      { phrase: { text: 'Un justificatif de domicile de moins de trois mois.', say: 'uhN zhews-tee-fee-kah-teef duh doh-mee-seel duh mwaN duh trwah mwah', means: 'A proof of address less than three months old.' } },
      {
        say: 'The last part is legal. A star after a box means it is required. A tick box is une case à cocher. Read each one before you tick.',
        board: {
          title: 'Consent and signature',
          lines: [
            'Les champs marqués d’un * sont obligatoires.',
            'Cochez la case si vous acceptez.',
            'J’accepte de recevoir la lettre d’information.',
            'Fait à Lyon, le 12 mars · Signature',
            'Lu et approuvé',
          ],
        },
      },
      { say: 'A required box must be ticked to go on. An optional one, like a newsletter, may be left empty. Fait à Lyon, le 12 mars means done in Lyon on March 12.' },
      { phrase: { text: 'Cochez la case si vous acceptez.', say: 'koh-shay lah kahz see voo zahk-sehp-tay', means: 'Tick the box if you agree.' } },
      { phrase: { text: 'Fait à Lyon, le douze mars.', say: 'feh tah lee-ohN, luh dooz mahrs', means: 'Done at Lyon, on March 12.' } },
      {
        lab: {
          title: 'The registration form',
          at: 0,
          intro: 'Come to the demonstration table. I have laid out the library’s form for Sam. Read it with me, and tell me what goes where.',
          steps: [
            { do: 'Read the form', see: 'A sheet headed « Inscription à la médiathèque ». Boxes: Nom*, Prénom*, Date de naissance* (jj/mm/aaaa), Lieu de naissance, Adresse*. Under them, two tick boxes.' },
            {
              do: 'Place his birthplace',
              ask: 'Sam Cole was born on 3 June in Denver. Where does Denver go?',
              replies: ['Nom de naissance', 'Lieu de naissance', 'Nom d’usage'],
              right: 1,
              why: 'Lieu de naissance is the place of birth, the town and country. Denver is a place, not a name, and his date goes in its own box.',
            },
            { do: 'Read the tick boxes', see: '« * Je certifie l’exactitude des informations. » then « J’accepte de recevoir la lettre d’information de la médiathèque. » Only the first has a star.' },
            {
              do: 'Judge the boxes',
              ask: 'Which box must Sam tick, and which may he leave empty?',
              replies: ['Both are required', 'The starred certification is required; the newsletter is optional', 'Neither one: tick boxes are decoration'],
              right: 1,
              why: 'A star means obligatoire, required. The newsletter has no star, so Sam may leave it empty and still get his card.',
            },
          ],
          record: 'Write in English the three things to tell Sam: what to bring, how to write his birthday, which boxes to tick.',
          after: 'Parfait. You read the form, spotted the traps and know what to tell Sam. That is the work, and it saves a second trip.',
        },
      },
      { speak: { text: 'Je voudrais une carte de bibliothèque.', say: 'zhuh voo-dreh ewn kahrt duh bee-blee-oh-tehk', means: 'I would like a library card.' } },
      { speak: { text: 'Voici mon justificatif de domicile.', say: 'vwah-see mohN zhews-tee-fee-kah-teef duh doh-mee-seel', means: 'Here is my proof of address.' } },
      { speak: { text: 'Où dois-je signer ?', say: 'oo dwahzh see-nyay', means: 'Where do I sign?' } },
      {
        listen: {
          text: 'Il faut apporter une pièce d’identité et un justificatif de domicile.',
          ask: 'What must you bring?',
          replies: ['An ID and a proof of address', 'Only a passport photo', 'A rent receipt and a deposit'],
          right: 0,
          why: 'Il faut apporter means you must bring. A pièce d’identité is an ID, and a justificatif de domicile proves where you live.',
        },
      },
      { translate: { ask: 'Write in French: I would like a library card.', accept: ['Je voudrais une carte de bibliothèque.', 'Je voudrais une carte de la bibliothèque', 'Je souhaiterais une carte de bibliothèque', 'Je voudrais une carte de médiathèque', 'J’aimerais une carte de bibliothèque'], hint: 'Je voudrais …' } },
      { translate: { ask: 'Write in French: Where do I sign?', accept: ['Où dois-je signer ?', 'Où est-ce que je signe ?', 'Où je signe ?', 'Je signe où ?', 'Où puis-je signer ?', 'Où signer ?'], hint: 'Où …' } },
      { note: { prompt: 'In your own words: tell Sam what to bring, how to write his birthday and which boxes he must tick.', example: 'Bring ID and a recent bill. Write the day first. Tick the starred box only.' } },
      { pause: 'Des questions ? Ask about a box, a date or a document on the form. Hold V to talk, or type it.' },
      { say: 'For homework you fill in a real blank form with made-up details. Never type real personal data into a site you do not know.' },
    ],
    recap: [
      'Form boxes: nom, prénom, date et lieu de naissance. Nom de naissance is the birth name, nom d’usage the one you use today.',
      'Dates: day, month, year. 03/04 is 3 April. Know the months, and say the first as le premier, the rest as plain numbers.',
      'Documents: une pièce d’identité and un justificatif de domicile, de moins de 3 mois. A star means required, and lu et approuvé closes the form.',
    ],
    words: [
      { term: 'le nom de famille', means: 'the family name', say: 'luh nohN duh fah-mee' },
      { term: 'le prénom', means: 'the given name', say: 'luh pray-nohN' },
      { term: 'la date de naissance', means: 'the date of birth', say: 'lah daht duh neh-sahNs' },
      { term: 'le lieu de naissance', means: 'the place of birth', say: 'luh lyuh duh neh-sahNs' },
      { term: 'la pièce d’identité', means: 'the ID document', say: 'lah pyehs dee-dahN-tee-tay' },
      { term: 'le justificatif de domicile', means: 'the proof of address', say: 'luh zhews-tee-fee-kah-teef duh doh-mee-seel' },
      { term: 'obligatoire', means: 'required', say: 'oh-blee-gah-twahr' },
      { term: 'la case à cocher', means: 'the tick box', say: 'lah kahz ah koh-shay' },
      { term: 'signer', means: 'to sign', say: 'see-nyay' },
      { term: 'lu et approuvé', means: 'read and approved', say: 'lew ay ah-proo-vay' },
    ],
    homework: {
      deed: 'Fill in a blank French form with made-up details and list what it asks for',
      how: '1. Find a blank French form: a library or sports-club registration (search “formulaire inscription médiathèque PDF”) or a sample from the official site below. 2. Print it or open it in a PDF reader. 3. Fill in every box with invented details, writing dates as jj/mm/aaaa. 4. Underline every required box (the stars) and every tick box. 5. List the documents it asks for. 6. Write three lines in English telling a friend how to fill it in. Never enter your real data on a site you do not know.',
      link: 'https://www.service-public.fr',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'fren301-10',
    title: 'On the job: labels, dates and instructions',
    minutes: 13,
    goals: [
      'Read a food label: ingredients, the two kinds of date, storage and allergens',
      'Read the warnings on a product, and the dose line on a medicine box',
      'Tell a guest what a label says, and know when to ask a pharmacist',
    ],
    steps: [
      {
        say: 'Bonjour. Today your job is to explain a label. People ask hosts and shop helpers what is on a jar or a box, and a wrong answer can cost them.',
        board: {
          title: 'FREN 301 · Lesson 10: Labels',
          lines: [
            'Food labels: ingrédients, dates, storage',
            'Warnings: tenir hors de portée des enfants',
            'Medicine boxes: la notice, la posologie',
            'When to ask a pharmacist',
          ],
        },
      },
      { say: 'Our case: a guest at a gîte, a holiday cottage, has a jar of jam, a bottle of cleaner and a box of tablets. He cannot read the French.' },
      {
        say: 'Start with the jar. A food label is written in a fixed order, so you can find a line without reading the whole thing.',
        board: {
          title: 'A food label',
          lines: [
            'Ingrédients : fraises, sucre, jus de citron.',
            'Peut contenir des traces de fruits à coque.',
            'À consommer de préférence avant le 15/09.',
            'À conserver au frais après ouverture.',
            'Poids net : 250 g',
          ],
        },
      },
      { say: 'Peut contenir des traces de means may contain traces of. Fruits à coque are tree nuts. A guest with a nut allergy needs that line too.' },
      {
        say: 'There are two kinds of date on French food, and they do not mean the same thing. One is about safety, and the other is only about quality.',
        board: {
          title: 'Two kinds of date',
          lines: [
            'À consommer jusqu’au 12/03 = use by: do not eat after',
            'À consommer de préférence avant le… = best before',
            'DLC = date limite de consommation (safety)',
            'DDM = date de durabilité minimale (quality)',
            '12/03 = 12 March: day first, as always',
          ],
        },
      },
      {
        check: {
          ask: 'A pack of fresh chicken says “À consommer jusqu’au 12/03.” It is now 13 March. What do you do?',
          replies: ['Eat it, it is fine', 'Do not eat it', 'Freeze it for a year', 'Take it back to the pharmacist'],
          right: 1,
          why: 'Jusqu’au is the use-by date, the safety limit, and the 13th is after it. A best-before date is different: it is about quality, not safety.',
        },
      },
      { say: 'A date with de préférence avant is a guide, and food kept well is often still fine after it. Look and smell first. A jusqu’au date is not a guide.' },
      { phrase: { text: 'À consommer de préférence avant le quinze septembre.', say: 'ah kohN-soh-may duh pray-fay-rahNs ah-vahN luh kaNz sehp-tahNbr', means: 'Best before the 15th of September.' } },
      { phrase: { text: 'Peut contenir des traces de fruits à coque.', say: 'puh kohN-tuh-neer day trahs duh frwee zah kohk', means: 'May contain traces of tree nuts.' } },
      {
        say: 'Now the bottle of cleaner. Product warnings are short orders and use the infinitive, like the signs you read in lesson 1.',
        board: {
          title: 'Warnings on a product',
          lines: [
            'Tenir hors de portée des enfants.',
            'Ne pas mélanger avec d’autres produits.',
            'Conserver à l’abri de la chaleur.',
            'En cas de contact avec les yeux, rincer à l’eau.',
            'Lire la notice avant utilisation.',
          ],
        },
      },
      { say: 'La notice is the leaflet inside the box. Mode d’emploi is the how-to line. Ne pas mélanger is a real safety order: never mix cleaning products.' },
      {
        check: {
          ask: 'Which line tells you to keep the cleaner away from children?',
          replies: ['Lire la notice avant utilisation', 'Tenir hors de portée des enfants', 'Conserver à l’abri de la chaleur', 'Rincer à l’eau'],
          right: 1,
          why: 'Hors de portée means out of reach, and des enfants is of children. The other lines are real, but they say read the leaflet, keep away from heat or rinse.',
        },
      },
      {
        say: 'Last, the box of tablets. You may read it to the guest. You do not choose or change a medicine or a dose: that belongs to a doctor or a pharmacist.',
        board: {
          title: 'A medicine box (example only)',
          lines: [
            'Posologie : 1 comprimé matin et soir, pendant les repas.',
            'Ne pas dépasser la dose indiquée.',
            'Effets indésirables · contre-indications',
            'Demandez conseil à votre pharmacien.',
            'En cas de doute, consultez un médecin.',
          ],
        },
      },
      { say: 'La posologie is the dose and how often. Effets indésirables are side effects. The sample is for reading practice, never advice on what to take.' },
      { say: 'A pharmacien in France will answer questions about a medicine at the counter, without an appointment. Pointing a guest there is the helpful thing.' },
      { phrase: { text: 'Demandez conseil à votre pharmacien.', say: 'duh-mahN-day kohN-say ah voh-trah fahr-mah-syaN', means: 'Ask your pharmacist for advice.' } },
      { phrase: { text: 'Tenir hors de portée des enfants.', say: 'tuh-neer or duh pohr-tay day zahN-fahN', means: 'Keep out of reach of children.' } },
      {
        lab: {
          title: 'The shelf of boxes',
          at: 0,
          intro: 'Come to the demonstration table. Three things from the guest’s bag are on it: a jar, a bottle and a box. Find each line he needs.',
          steps: [
            { do: 'Read the jar', see: 'The jar says « À consommer de préférence avant le 15/09 » and « Peut contenir des traces de fruits à coque ». It is the 20th of September.' },
            {
              do: 'Answer the guest',
              ask: 'The guest is allergic to nuts and asks: “Is the jam safe?” What is the honest answer?',
              replies: ['Yes: no nuts are in the ingredients', 'Not sure: it may contain traces of tree nuts', 'It is only a best-before date'],
              right: 1,
              why: 'The label says it may contain traces, and for an allergy that is a real risk. The honest answer is to say so, not to guess he is fine.',
            },
            { do: 'Read the bottle', see: '« Ne pas mélanger avec d’autres produits. Tenir hors de portée des enfants. En cas de contact avec les yeux, rincer à l’eau. »' },
            {
              do: 'Read the tablet box',
              ask: 'The guest asks where the dose is written on the box. Which word do you point to?',
              replies: ['Poids net', 'Posologie', 'Conserver'],
              right: 1,
              why: 'Posologie is the dosing: how much and how often. Poids net is the weight of the contents, and conserver is about storage.',
            },
            { do: 'Ask the pharmacist', see: 'The pharmacist behind the desk smiles: « Pour un médicament, venez me voir. » For any medicine, come and see me. You point the guest her way.' },
          ],
          record: 'Write in English what you would tell the guest about the jar, the bottle and the box.',
          after: 'Bien. You read the label, passed on the warning and left the medicine to the pharmacist. That is the professional line.',
        },
      },
      { speak: { text: 'Qu’est-ce que ça veut dire ?', say: 'kehs kuh sah vuh deer', means: 'What does that mean?' } },
      { speak: { text: 'Est-ce que c’est encore bon ?', say: 'ehs kuh seh tahN-kohr bohN', means: 'Is it still good?' } },
      { speak: { text: 'Où est la date limite ?', say: 'oo eh lah daht lee-meet', means: 'Where is the date limit?' } },
      {
        listen: {
          text: 'Ne pas dépasser la dose indiquée.',
          ask: 'What is the warning?',
          replies: ['Do not take more than the dose shown', 'Take it after every meal', 'Keep it in the fridge'],
          right: 0,
          why: 'Ne pas dépasser means not to exceed, and la dose indiquée is the dose shown. It is a safety order, like all warnings in the infinitive.',
        },
      },
      { translate: { ask: 'Write in French: Keep out of reach of children.', accept: ['Tenir hors de portée des enfants.', 'Tenir hors de la portée des enfants', 'À tenir hors de portée des enfants', 'Garder hors de portée des enfants', 'Conserver hors de portée des enfants'], hint: 'Tenir hors …' } },
      { translate: { ask: 'Write in French: Best before 15 September.', accept: ['À consommer de préférence avant le 15 septembre.', 'À consommer de préférence avant le quinze septembre', 'De préférence avant le 15 septembre', 'À consommer de préférence avant le 15/09'], hint: 'À consommer …' } },
      {
        explain: {
          ask: 'Explain the difference between the two kinds of date on a French food label.',
          look: ['jusqu’au', 'de préférence', 'safety'],
          model: 'À consommer jusqu’au is a use-by date, a safety limit: do not eat after it. À consommer de préférence avant is best before, about quality, so the food may be fine after it but should be checked.',
        },
      },
      { pause: 'Des questions ? Ask about a label word, a date or a warning. Hold V to talk, or type it.' },
      { say: 'For homework you read real labels. For a medicine you only find the posologie line, and for any question you ask a pharmacist.' },
    ],
    recap: [
      'Food labels: ingrédients, traces de…, storage and a date. Jusqu’au is use by (safety); de préférence avant is best before (quality).',
      'Product warnings use the infinitive: tenir hors de portée des enfants, ne pas mélanger. Lire la notice means read the leaflet.',
      'Medicine box: posologie is the dose. You may read it to someone, but demandez conseil à votre pharmacien: a pharmacist decides, not you.',
    ],
    words: [
      { term: 'les ingrédients', means: 'the ingredients', say: 'lay zaN-gray-dyahN' },
      { term: 'les traces de', means: 'traces of', say: 'lay trahs duh' },
      { term: 'les fruits à coque', means: 'tree nuts', say: 'lay frwee zah kohk' },
      { term: 'à consommer jusqu’au', means: 'use by (a safety date)', say: 'ah kohN-soh-may zhews-koh' },
      { term: 'de préférence avant', means: 'best before', say: 'duh pray-fay-rahNs ah-vahN' },
      { term: 'la notice', means: 'the instruction leaflet', say: 'lah noh-tees' },
      { term: 'le mode d’emploi', means: 'the instructions for use', say: 'luh mohd dahN-plwah' },
      { term: 'la posologie', means: 'the dose and how often', say: 'lah poh-zoh-loh-zhee' },
      { term: 'un comprimé', means: 'a tablet', say: 'uhN kohN-pree-may' },
      { term: 'le pharmacien', means: 'the pharmacist', say: 'luh fahr-mah-syaN' },
    ],
    homework: {
      deed: 'Read three French product labels and write a short note on each',
      how: '1. Find three French product pages or photos of labels: a jam or biscuit, a cleaning spray and a tea, for example (search “fiche produit” on a French supermarket site, or use an imported product at home). 2. For each, write the ingredients you recognize and the date wording. 3. Mark any allergen line (peut contenir des traces de…). 4. Copy one warning and write what it means. 5. For a medicine page, only find the posologie line and ask a pharmacist about the rest. 6. Write three lines in English for a friend: what it is, how to keep it, any warning.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'fren301-11',
    title: 'On the job: a work email, read and answered',
    minutes: 14,
    goals: [
      'Read a work email: its subject, its request and its polite formulas',
      'Use the standard phrases: suite à, ci-joint, pourriez-vous, cordialement',
      'Write a short, clear reply in the right tone',
    ],
    steps: [
      {
        say: 'Bonjour. Today you answer an email as a desk worker does. French office email has a style of its own, and you can borrow it nearly word for word.',
        board: {
          title: 'FREN 301 · Lesson 11: A work email',
          lines: [
            'Opening and closing: bonjour, cordialement',
            'The standard phrases: suite à, ci-joint',
            'Reading a guest’s request',
            'Writing a reply',
          ],
        },
      },
      { say: 'Our case: you work the desk at a small guest house, the Maison du Lac, in Annecy. A guest wants to change her dates, and the message has just come in.' },
      {
        say: 'First the frame. An email is shorter than a letter, but it still has a greeting, a body and a closing. These are the safe ones for work.',
        board: {
          title: 'Opening and closing',
          lines: [
            'Bonjour Madame, · Bonjour Monsieur, · Bonjour,',
            'Madame, Monsieur, (name unknown)',
            'Cordialement · Bien cordialement',
            'Bonne journée · Bonne continuation',
            'Je vous prie d’agréer… (formal letters; heavy for most email)',
          ],
        },
      },
      {
        say: 'Now the phrases that carry most work emails. Learn them as blocks, and half of any email is already read for you.',
        board: {
          title: 'Phrases of a work email',
          lines: [
            'Suite à notre échange = following our conversation',
            'Je me permets de vous contacter pour… = I am writing to…',
            'Veuillez trouver ci-joint… = please find attached…',
            'Pourriez-vous me confirmer… ? = could you confirm…?',
            'dans les meilleurs délais = as soon as possible',
          ],
        },
      },
      { say: 'Pourriez-vous is the conditional you know from FREN 202: it turns a demand into a polite question. Veuillez is a polite imperative, used in writing.' },
      { say: 'Always use vous with a guest or a customer, even if he writes casually. Switching to tu is for the other person to propose, as FREN 302 will show.' },
      { phrase: { text: 'Suite à notre échange téléphonique,', say: 'sweet ah noh-truh ay-shaNzh tay-lay-foh-neek', means: 'Following our phone conversation,' } },
      { phrase: { text: 'Veuillez trouver ci-joint mon justificatif.', say: 'vuh-yay troo-vay see-zhwaN mohN zhews-tee-fee-kah-teef', means: 'Please find my supporting document attached.' } },
      {
        say: 'Here is the guest’s email, invented for practice. Read it for one thing: what exactly does she want, and what has she attached?',
        board: {
          title: 'Objet : Modification de réservation',
          lines: [
            'Bonjour,',
            'Suite à notre échange téléphonique, je souhaiterais décaler',
            'mon séjour du 12 au 15 mai. Pourriez-vous me confirmer',
            'si une chambre double est disponible ? Veuillez trouver',
            'ci-joint ma réservation. Cordialement, Mme Dubois',
          ],
        },
      },
      { say: 'She wants to move her stay to 12 to 15 May and asks for a double room. Décaler is to shift or postpone. The attachment is her booking, la réservation.' },
      {
        check: {
          ask: 'Which sentence in the email is the guest’s real question?',
          replies: ['Bonjour', 'Suite à notre échange téléphonique', 'Pourriez-vous me confirmer si une chambre double est disponible ?', 'Cordialement, Mme Dubois'],
          right: 2,
          why: 'Pourriez-vous me confirmer… is the request: is a double room available? The greeting and the closing are frame, and suite à only recalls the call.',
        },
      },
      {
        say: 'Now your reply. Say thanks, answer the question first, give the facts, then ask for what you need. Keep it short and polite.',
        board: {
          title: 'The reply',
          lines: [
            'Bonjour Madame Dubois,',
            'Merci pour votre message. Une chambre double est',
            'disponible du 12 au 15 mai, à 90 € la nuit.',
            'Pourriez-vous me confirmer votre heure d’arrivée ?',
            'Cordialement, Sam, Maison du Lac',
          ],
        },
      },
      { say: 'Notice the order: thanks, the answer, the price, one question, the closing. Nobody reads twice. Je reste à votre disposition is a fine last line.' },
      {
        check: {
          ask: 'The house is full on her dates. Which sentence declines politely?',
          replies: ['Complet, tant pis.', 'Cc, à plus !', 'Malheureusement, nous sommes complets à ces dates.', 'Pas de souci, c’est gratuit.'],
          right: 2,
          why: 'Malheureusement means unfortunately, and nous sommes complets is we are full. It states the fact and softens it. The others are curt, slangy or wrong.',
        },
      },
      { say: 'Check the numbers before you send. Dates, prices and names are where a reply goes wrong, and a guest will notice a wrong date at once.' },
      { phrase: { text: 'Pourriez-vous me confirmer la date ?', say: 'poo-ree-ay-voo muh kohN-feer-may lah daht', means: 'Could you confirm the date?' } },
      { phrase: { text: 'Je reste à votre disposition.', say: 'zhuh rehst ah voh-truh dees-poh-zee-syohN', means: 'I remain at your disposal.' } },
      {
        lab: {
          title: 'The guest’s email on the screen',
          at: 0,
          intro: 'Come to the demonstration table. The guest’s email is on the screen. Read it as you would at the desk, and pick out what to do.',
          steps: [
            { do: 'Open the email', see: '« Objet : Modification de réservation. … je souhaiterais décaler mon séjour du 12 au 15 mai. Pourriez-vous me confirmer si une chambre double est disponible ? »' },
            {
              do: 'Find the request',
              ask: 'What does the guest want?',
              replies: ['To cancel and get a refund', 'To move her stay to 12–15 May with a double room', 'To rent the house for a year'],
              right: 1,
              why: 'Décaler is to shift, and the dates and chambre double follow. She does not cancel, and she asks only about availability.',
            },
            { do: 'Spot the attachment', see: 'At the foot of the message, a paperclip icon: « Pièce jointe : reservation.pdf ». The guest has attached her booking.' },
            {
              do: 'Choose the closing',
              ask: 'Which closing fits your reply to a guest?',
              replies: ['Bisous', 'Cordialement', 'À plus'],
              right: 1,
              why: 'Cordialement is the safe, standard closing for work. Bisous and à plus are for friends, and would sound odd to a guest.',
            },
          ],
          record: 'Write in English the two things the guest wants and the one thing you must tell her.',
          after: 'Voilà. You found the request, the attachment and the right closing. The reply is now a matter of copying the shape.',
        },
      },
      {
        code: {
          title: 'Reply to the guest',
          kind: 'write',
          prompt: 'Write a short reply in French to Mme Dubois. Thank her, say a double room is available from 12 to 15 May, ask her to confirm her arrival time, and close politely.',
          starter: 'Bonjour Madame Dubois,\n\n',
          tests: [
            { name: 'Thanks her with “merci”', uses: 'merci', flags: 'i' },
            { name: 'Says the room is available (disponible)', uses: 'disponible', flags: 'i' },
            { name: 'Asks politely (pourriez-vous, je souhaiterais, je voudrais)', uses: 'pourriez-vous|je souhaiterais|je voudrais', flags: 'i' },
            { name: 'Closes with “cordialement”', uses: 'cordialement', flags: 'i' },
            { name: 'Between 25 and 90 words', words: [25, 90] },
          ],
          hints: [
            'Open with thanks: Merci pour votre message. Then give the fact: Une chambre double est disponible du 12 au 15 mai.',
            'Ask for her arrival with the conditional: Pourriez-vous me confirmer votre heure d’arrivée ? Then close: Cordialement,',
          ],
          solution: 'Bonjour Madame Dubois,\n\nMerci pour votre message. Une chambre double est disponible du 12 au 15 mai, à 90 € la nuit. Pourriez-vous me confirmer votre heure d’arrivée ?\n\nCordialement,\nSam, Maison du Lac',
          review: 'The professor looks for the order: thanks, the answer, one polite question and a closing. The tone is vous throughout.',
          after: 'That email could go out at any guest house in France. Short, clear and polite is the whole style.',
        },
      },
      { speak: { text: 'Merci pour votre message.', say: 'mehr-see poor voh-truh meh-sahzh', means: 'Thank you for your message.' } },
      { speak: { text: 'Je reste à votre disposition.', say: 'zhuh rehst ah voh-truh dees-poh-zee-syohN', means: 'I remain at your disposal.' } },
      { speak: { text: 'Nous avons bien reçu votre message.', say: 'noo zah-vohN byaN ruh-sew voh-truh meh-sahzh', means: 'We have received your message.' } },
      {
        listen: {
          text: 'Une chambre double est disponible du douze au quinze mai.',
          ask: 'What is available, and when?',
          replies: ['A double room, from 12 to 15 May', 'A single room, from 2 to 5 May', 'A double room, from 12 to 15 June'],
          right: 0,
          why: 'Chambre double is a double room, and du douze au quinze mai is from 12 to 15 May. Notice that the day comes before the month.',
        },
      },
      { translate: { ask: 'Write in French: Could you confirm the date?', accept: ['Pourriez-vous me confirmer la date ?', 'Pourriez-vous confirmer la date ?', 'Pouvez-vous me confirmer la date ?', 'Pourriez-vous me confirmer la date', 'Pourrais-tu me confirmer la date ?'], hint: 'Pourriez-vous …' } },
      { translate: { ask: 'Write in French: Please find the invoice attached.', accept: ['Veuillez trouver ci-joint la facture.', 'Veuillez trouver la facture ci-jointe', 'Veuillez trouver ci-joint la facture', 'Veuillez trouver ci-jointe la facture', 'Veuillez trouver ci-joint ma facture'], hint: 'Veuillez trouver …' } },
      { note: { prompt: 'In your own words: list the five parts of a good work reply, in order.', example: 'Greeting, thanks, the answer, one question, the closing.' } },
      { pause: 'Des questions ? Ask about a phrase, a tone or your reply. Hold V to talk, or type it.' },
      { say: 'For homework you write a real reply to an email, and read it aloud once. A message that sounds right aloud usually reads right too.' },
    ],
    recap: [
      'A work email: bonjour, the body, a closing. Cordialement is the safe closing; bisous and à plus are for friends.',
      'Phrases: suite à notre échange, veuillez trouver ci-joint, pourriez-vous me confirmer, dans les meilleurs délais, je reste à votre disposition.',
      'A good reply goes: thanks, the answer, the facts, one polite question, the closing. Use vous, and decline with malheureusement.',
    ],
    words: [
      { term: 'l’objet', means: 'the subject line', say: 'lohb-zheh' },
      { term: 'suite à', means: 'following, further to', say: 'sweet ah' },
      { term: 'ci-joint', means: 'attached, enclosed', say: 'see-zhwaN' },
      { term: 'la pièce jointe', means: 'the attachment', say: 'lah pyehs zhwaNt' },
      { term: 'pourriez-vous', means: 'could you', say: 'poo-ree-ay-voo' },
      { term: 'confirmer', means: 'to confirm', say: 'kohN-feer-may' },
      { term: 'décaler', means: 'to shift, to postpone', say: 'day-kah-lay' },
      { term: 'malheureusement', means: 'unfortunately', say: 'mah-luh-ruhz-mahN' },
      { term: 'complet', means: 'full, no vacancy', say: 'kohN-pleh' },
      { term: 'cordialement', means: 'kind regards', say: 'kohr-dyahl-mahN' },
    ],
    homework: {
      deed: 'Write a short French reply to a sample email, and read it aloud',
      how: '1. Find a short French email: take the guest’s message from this lesson, or invent one from a hotel, a shop or a club (a booking change, a question about prices, a complaint). 2. Underline its request and the polite phrases. 3. Write a reply of three to five lines: greeting, thanks, answer, one question, closing. 4. Use vous, and one of pourriez-vous or je reste à votre disposition. 5. Read it aloud once and fix anything that sounds off. 6. Save it in a document or send it to yourself.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'fren301-12',
    title: 'On the job: telling others what a page says',
    minutes: 13,
    goals: [
      'Read a practical page for its gist, then for its facts, without translating word by word',
      'Write a short brief for English speakers: when, cost, the catch and what is unsure',
      'Know when a friend’s reading is enough and when you need a professional translator',
    ],
    steps: [
      {
        say: 'Bonjour. The most useful thing a reader of French can do is tell someone else what a page says. It is the work of a guide, an intern and a friend.',
        board: {
          title: 'FREN 301 · Lesson 12: The brief',
          lines: [
            'The gist first, the facts second',
            'A practical page: hours, prices, conditions',
            'The brief: when, cost, catch, not sure',
            'When a professional must translate',
          ],
        },
      },
      { say: 'Our case: you and some friends visit Annecy, and nobody else reads French. You find the museum’s page, and you are asked what it says.' },
      {
        say: 'Do not translate every word. Read in three passes, and keep your honesty, because a confident wrong answer is worse than saying you are not sure.',
        board: {
          title: 'The three passes',
          lines: [
            'Pass 1: read for the gist, and do not stop',
            'Pass 2: pick out the facts: when, how much, what to bring',
            'Pass 3: mark the lines you are not sure of',
            'Say: “It says… / I am not sure about…”',
            'Never invent what you did not read',
          ],
        },
      },
      {
        say: 'Here is the page, invented for practice. In pass 1 you only want to know: what is it, and can we go? Then pass 2 pulls out the numbers.',
        board: {
          title: 'Musée du Port : informations pratiques',
          lines: [
            'Ouvert du mercredi au dimanche, de 10 h à 18 h.',
            'Fermé le lundi et le mardi. Dernière entrée à 17 h 30.',
            'Plein tarif : 12 € · Tarif réduit : 8 € (étudiants)',
            'Gratuit pour les moins de 18 ans.',
            'Pièce d’identité obligatoire pour le tarif réduit.',
          ],
        },
      },
      { say: 'Pass 1: a museum, open most days. Pass 2: Wednesday to Sunday, 10 to 6, last entry 5:30, twelve euros, eight for students, free under 18, bring ID.' },
      {
        check: {
          ask: 'The page says “Dernière entrée à 17 h 30.” You arrive at 17 h 45. What happens?',
          replies: ['You can enter until 18 h', 'You are too late to enter', 'You enter for free', 'You must book'],
          right: 1,
          why: 'Dernière entrée is the last entry, so after 17 h 30 nobody is let in, even if the museum stays open until 18 h.',
        },
      },
      {
        say: 'A second part of the same page says more. Read it the same way: the gist, then the facts, then what you cannot be sure of.',
        board: {
          title: 'Accessibilité et visites',
          lines: [
            'Ascenseur et accès pour fauteuil roulant.',
            'Visite guidée en anglais le samedi à 15 h, sur réservation.',
            'Audioguide : 4 €. Vestiaire gratuit.',
            'Photographies autorisées, sans flash.',
          ],
        },
      },
      { say: 'Sur réservation means by booking only. Un vestiaire is a coat check, and sans flash means without flash. Une visite guidée is a guided tour.' },
      { phrase: { text: 'Dernière entrée à dix-sept heures trente.', say: 'dehr-nyehr ahN-tray ah dee-seh tuhr trahNt', means: 'Last entry at 5:30 p.m.' } },
      { phrase: { text: 'Gratuit pour les moins de dix-huit ans.', say: 'grah-twee poor lay mwaN duh deez-weet ahN', means: 'Free for under-18s.' } },
      {
        check: {
          ask: 'Two adults pay full price, one adult is a student and a child of 10 comes along. What is the total?',
          replies: ['44 €', '32 €', '24 €', '40 €'],
          right: 1,
          why: 'Two full prices are 12 + 12 = 24, the student is 8, and the child is free: 24 + 8 + 0 = 32 €. The student rate needs ID.',
        },
      },
      {
        say: 'Now the brief. A good one is short, in plain English, and ordered so that your friends can act on it. One honest line says what you are unsure of.',
        board: {
          title: 'The brief, in four lines',
          lines: [
            'WHEN: Wed–Sun, 10–6, last entry 5:30',
            'COST: €12, €8 student with ID, free under 18',
            'CATCH: closed Mon and Tue; English tour Sat 3 p.m., book ahead',
            'NOT SURE: say so, then ask the museum',
          ],
        },
      },
      { say: 'If a line is unclear, say so and give your best reading. Then check at the desk or by email. Honesty is what makes your brief worth trusting.' },
      {
        check: {
          ask: 'You are not sure what one line of the page means. What is the right thing to tell your friends?',
          replies: ['It is free, I think, so do not worry', 'I am not sure about that line, so I will ask the museum', 'Skip the museum, it looks too hard', 'Do not mention it at all'],
          right: 1,
          why: 'An honest “I’m not sure, I’ll ask” protects everyone. A guess stated as a fact can cost money or a missed visit, and silence hides the problem.',
        },
      },
      {
        say: 'One last rule. A friend’s reading is fine for a museum, a menu or a timetable. For a contract, a medical or court paper or a visa, ask a professional.',
      },
      { say: 'In France, a traducteur assermenté is a sworn translator whose signed translation officials accept. A friend’s version is not valid for such papers.' },
      { phrase: { text: 'Tarif réduit sur présentation d’une pièce d’identité.', say: 'tah-reef ray-dwee sewr pray-zahN-tah-syohN dewn pyehs dee-dahN-tee-tay', means: 'Reduced rate on showing an ID.' } },
      { phrase: { text: 'Visite guidée en anglais, sur réservation.', say: 'vee-zeet gee-day ahN nahN-gleh, sewr ray-zehr-vah-syohN', means: 'Guided tour in English, by booking.' } },
      {
        lab: {
          title: 'The leaflet from the bookstall',
          at: 1,
          intro: 'Come to the bookstall. Monsieur Lucien hands us a museum leaflet. The dinner guests are waiting, so give them a brief.',
          steps: [
            { do: 'Read the leaflet', see: 'The leaflet repeats the page: « Ouvert du mercredi au dimanche… Fermé le lundi et le mardi… Visite guidée en anglais le samedi à 15 h, sur réservation. » Monsieur Lucien nods.' },
            {
              do: 'Find the catch',
              ask: 'It is Tuesday morning. What is the catch for your friends?',
              replies: ['Tickets cost 80 €', 'The museum is closed on Tuesdays', 'The tour is only in French'],
              right: 1,
              why: 'The page says fermé le lundi et le mardi, so the museum is shut on Tuesdays. They must come Wednesday or later.',
            },
            { do: 'Read the fine print', see: 'At the bottom: « Pièce d’identité obligatoire pour le tarif réduit. » Maëlle looks up from her glass: « Qu’est-ce que ça dit ? »' },
            {
              do: 'Tell the guests',
              ask: 'What do you tell Maëlle’s group about the line on ID?',
              replies: ['The student rate needs an ID shown', 'Everyone needs a passport photo', 'ID is not needed at all'],
              right: 0,
              why: 'Obligatoire pour le tarif réduit means required for the reduced rate. A student must show an ID to pay the 8 €.',
            },
          ],
          record: 'Write the brief in English, in four lines: WHEN, COST, CATCH, NOT SURE.',
          after: 'Parfait. You gave the gist, the facts and an honest warning. That is a brief an employer would be glad to receive.',
        },
      },
      { speak: { text: 'Fermé le lundi et le mardi.', say: 'fehr-may luh luhN-dee ay luh mahr-dee', means: 'Closed on Monday and Tuesday.' } },
      { speak: { text: 'Combien coûte le tarif réduit ?', say: 'kohN-byaN koot luh tah-reef ray-dwee', means: 'How much is the reduced rate?' } },
      { speak: { text: 'Y a-t-il une visite guidée en anglais ?', say: 'ee ah-teel ewn vee-zeet gee-day ahN nahN-gleh', means: 'Is there a guided tour in English?' } },
      {
        listen: {
          text: 'La visite guidée en anglais a lieu le samedi à quinze heures.',
          ask: 'When is the English tour?',
          replies: ['Saturday at 3 p.m.', 'Sunday at 3 p.m.', 'Saturday at 5 p.m.'],
          right: 0,
          why: 'Le samedi is Saturday, and quinze heures is 3 p.m. on the 24-hour clock. A lieu means takes place.',
        },
      },
      { translate: { ask: 'Write in French: Is there a guided tour in English?', accept: ['Y a-t-il une visite guidée en anglais ?', 'Est-ce qu’il y a une visite guidée en anglais ?', 'Il y a une visite guidée en anglais ?', 'Y a-t-il une visite en anglais ?', 'Est-ce qu’il y a une visite guidée en anglais'], hint: 'Y a-t-il …' } },
      { translate: { ask: 'Write in French: Free for children under 18.', accept: ['Gratuit pour les moins de 18 ans.', 'Gratuit pour les moins de dix-huit ans', 'Gratuit pour les enfants de moins de 18 ans', 'Gratuit pour les enfants de moins de dix-huit ans', 'Gratuit pour les mineurs'], hint: 'Gratuit pour …' } },
      {
        explain: {
          ask: 'Explain how you would tell friends what a French page says when you are not sure of one line.',
          look: ['gist', 'sure', 'ask'],
          model: 'Read for the gist first, then pull out the facts: when, how much, the catch. Say honestly which line you are not sure of and give your best reading, then ask the museum rather than guess.',
        },
      },
      { pause: 'Des questions ? Ask about the page, the brief, or when you need a professional. Hold V to talk, or type it.' },
      { say: 'For homework you write a real brief about a real page and send it to a friend. A message sent is proof that you did the work.' },
    ],
    recap: [
      'Read in three passes: the gist, then the facts (when, how much, what to bring), then mark what you are unsure of. Never translate every word.',
      'A brief has four lines: WHEN, COST, CATCH, NOT SURE. Be honest: give your best reading, then ask rather than guess.',
      'A friend’s reading suits a museum or a menu. For a contract, medical or legal paper or a visa, use a professional: un traducteur assermenté.',
    ],
    words: [
      { term: 'le tarif réduit', means: 'the reduced rate', say: 'luh tah-reef ray-dwee' },
      { term: 'le plein tarif', means: 'the full price', say: 'luh plaN tah-reef' },
      { term: 'gratuit', means: 'free of charge', say: 'grah-twee' },
      { term: 'la dernière entrée', means: 'the last entry', say: 'lah dehr-nyehr ahN-tray' },
      { term: 'la visite guidée', means: 'the guided tour', say: 'lah vee-zeet gee-day' },
      { term: 'sur réservation', means: 'by booking only', say: 'sewr ray-zehr-vah-syohN' },
      { term: 'le vestiaire', means: 'the coat check', say: 'luh vehs-tyehr' },
      { term: 'sans flash', means: 'without flash', say: 'sahN flahsh' },
      { term: 'un traducteur assermenté', means: 'a sworn translator', say: 'uhN trah-dewk-tuhr ah-sehr-mahN-tay' },
      { term: 'avoir lieu', means: 'to take place', say: 'ah-vwahr lyuh' },
    ],
    homework: {
      deed: 'Write a four-line brief about a real French page and send it to a friend',
      how: '1. Choose a real French page with practical information: a museum, a town hall’s opening hours, a train service, a bakery or a theater. 2. Read it in three passes: gist, facts, doubts. 3. Write a brief in English with four lines: WHEN, COST, CATCH, NOT SURE. 4. Copy the French line you were unsure of and say what you think it means. 5. Send the brief to a friend or to yourself as an email. If the page were a contract or medical form, a sworn translator would be needed.',
      link: 'https://www.paris.fr',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'fren301-13',
    title: 'Your project: plan a French reading file',
    minutes: 13,
    goals: [
      'Choose a topic you care about and five real French texts of five kinds',
      'Judge whether a text is within your reach before you start',
      'Set up the file where you will keep every text, gist and new word',
    ],
    steps: [
      {
        say: 'Bonjour. For four lessons you build one thing: a reading file. It holds five real French texts that you read, understand and keep, with their words.',
        board: {
          title: 'FREN 301 · Lesson 13: Plan the file',
          lines: [
            'The project: a French reading file',
            'Five texts, five kinds, one topic',
            'Choosing texts within reach',
            'How you will keep the file',
          ],
        },
      },
      { say: 'It is yours to keep, and it shows something real: you can read French that was not written for learners. You do the work at home, in four sittings.' },
      {
        say: 'Here is the whole project in five lines. Each lesson from now on is one step of it, and each homework is that step, done in real life.',
        board: {
          title: 'The reading file',
          lines: [
            'Topic: something you already care about',
            'Five real texts, five kinds',
            'For each: the gist, the facts, five words',
            'A glossary of 25 words, each in its sentence',
            'One page in French at the end',
          ],
        },
      },
      { say: 'Choose a topic you love: football, cooking, music, a game, travel, a city. You will read with more patience, and the words will stick.' },
      {
        say: 'Now the five kinds of text. They match the four lessons of unit 1 and the ones since, so each kind comes with a trap you already know.',
        board: {
          title: 'Five kinds of text',
          lines: [
            '1 A sign, menu or product page (lessons 1, 5, 10)',
            '2 A news article (lessons 2, 6)',
            '3 A message, ad or email (lessons 3, 7, 11)',
            '4 A practical page or form (lessons 9, 12)',
            '5 A page of a story (lessons 4, 8)',
          ],
        },
      },
      { say: 'The traps are dates, faux amis, serait and the passé simple. Your file makes you meet each one in a text you chose, and that is how they stay.' },
      {
        check: {
          ask: 'Your topic is cooking. Which set covers five different kinds of text?',
          replies: ['Five recipes from the same site', 'A menu, a food news item, a message, a market-hours page, a story page', 'Five menus from five towns', 'Five photos of dishes'],
          right: 1,
          why: 'The aim is five kinds, one topic. Five recipes, five menus or five photos are all one kind, and you would learn only one set of traps.',
        },
      },
      {
        say: 'Next, how to pick a text you can really read. Test it before you commit. The test takes one minute and saves you an hour.',
        board: {
          title: 'Within reach?',
          lines: [
            'Read the first paragraph, and count the words you miss',
            'About one in ten unknown: just right',
            'Many more than that: choose an easier text',
            'None at all: choose a harder one',
            'Short and real beats long and perfect',
          ],
        },
      },
      { say: 'That is a rule of thumb, not a law. If a text bores you, change it. A file of texts you finished beats a file of texts you meant to read.' },
      {
        check: {
          ask: 'In the first paragraph of 100 words you do not know 40 of them. What do you do?',
          replies: ['Look up all 40 words, then read', 'Keep going and hope', 'Choose an easier text on the same topic', 'Give up the project'],
          right: 2,
          why: 'Forty unknown words in a hundred is too many: you would be looking up, not reading. An easier text on the same topic keeps your subject and your patience.',
        },
      },
      {
        say: 'Now the file itself. One page or one row for each text. Use whatever you will really open: a notebook, a document or a spreadsheet.',
        board: {
          title: 'One entry in the file',
          lines: [
            'Date · source and link · kind of text',
            'Gist: one line in English',
            'Facts: who, what, when, how much',
            'Five new words, each with its sentence',
            'Doubts: what I am not sure of',
          ],
        },
      },
      { say: 'Write the sentence beside every word, not the word alone. A word in its sentence keeps its gender, its verb and its story, so you can say it again.' },
      { say: 'A word on safety. Use sites you know, such as a newspaper, a museum or a city. Give no personal details, and download nothing from strangers.' },
      { phrase: { text: 'Mon sujet, c’est la cuisine.', say: 'mohN sew-zheh, seh lah kwee-zeen', means: 'My subject is cooking.' } },
      { phrase: { text: 'Je cherche un texte facile.', say: 'zhuh shehrsh uhN tehkst fah-seel', means: 'I am looking for an easy text.' } },
      { phrase: { text: 'Je lis un article par jour.', say: 'zhuh lee zuhN nahr-tee-kluh pahr zhoor', means: 'I read one article a day.' } },
      { phrase: { text: 'Je ne comprends pas ce mot.', say: 'zhuh nuh kohN-prahN pah suh moh', means: 'I do not understand this word.' } },
      {
        lab: {
          title: 'Choosing texts at the bookstall',
          at: 1,
          intro: 'Come to the bookstall. Monsieur Lucien has laid out a few texts for you. Pick the right ones for your file, as a reader would.',
          steps: [
            { do: 'Look over the pile', see: 'Three pieces on top: a match report from a local paper, a chapter of a long novel, and a restaurant’s page of opening hours. Monsieur Lucien: « Un livre, ça se choisit avec les mains. »' },
            {
              do: 'Pick for a beginner',
              ask: 'You love football and want a first news text. Which piece do you take?',
              replies: ['The chapter of the long novel', 'The short match report', 'None: wait until you know more'],
              right: 1,
              why: 'A short match report fits your topic, your level and one sitting. A long novel chapter is too big a start, and waiting means you never begin.',
            },
            {
              do: 'Test its paragraph',
              ask: 'The first paragraph has 100 words and you miss about 8. What is your verdict?',
              replies: ['Too hard: pick another', 'Just right: go on', 'Too easy: a novel is next'],
              right: 1,
              why: 'Eight in a hundred is a little under the one-in-ten rule of thumb. You can guess much of the rest, and you will learn about eight new words.',
            },
            { do: 'Take the page of hours', see: 'The restaurant page is short: « Ouvert du mardi au samedi… Fermé le dimanche et le lundi. » That is your kind 4, a practical page, and a quick one too.' },
          ],
          record: 'Write in English the topic and the five kinds of text you will read.',
          after: 'Bien. A short match report, a page of hours: real texts, within reach. That is how a file starts.',
        },
      },
      { speak: { text: 'Mon sujet, c’est la musique.', say: 'mohN sew-zheh, seh lah mew-zeek', means: 'My subject is music.' } },
      { speak: { text: 'Je lis un article par jour.', say: 'zhuh lee zuhN nahr-tee-kluh pahr zhoor', means: 'I read one article a day.' } },
      { speak: { text: 'Je cherche un texte facile.', say: 'zhuh shehrsh uhN tehkst fah-seel', means: 'I am looking for an easy text.' } },
      {
        listen: {
          text: 'Je lis un texte par jour, mais je ne comprends pas tous les mots.',
          ask: 'What is the situation?',
          replies: ['He reads daily but does not understand every word', 'He cannot find any texts', 'He understands everything he reads'],
          right: 0,
          why: 'Un texte par jour is one text a day, and pas tous les mots means not every word. He reads daily and still meets unknown words, which is normal.',
        },
      },
      { translate: { ask: 'Write in French: I am looking for an easy text.', accept: ['Je cherche un texte facile.', 'Je recherche un texte facile', 'Je cherche un texte simple', 'Je cherche un article facile'], hint: 'Je cherche …' } },
      { translate: { ask: 'Write in French: I read one article a day.', accept: ['Je lis un article par jour.', 'Je lis un article chaque jour', 'Je lis un article tous les jours', 'Je lis un article par jour'], hint: 'Je lis …' } },
      { note: { prompt: 'In your own words: what is your topic, and which five kinds of text will you read?', example: 'Football: a match report, a news item, a message, a ticket page, a story.' } },
      { pause: 'Des questions ? Ask about your topic, a kind of text, or how to set up the file. Hold V to talk, or type it.' },
      { say: 'For homework you set up the file in real life: a topic, five sources and a page to keep them. Start small, and begin tonight.' },
    ],
    recap: [
      'The project is a reading file: five real French texts on one topic of your own, five different kinds, each with gist, facts and five words.',
      'Test a text first: about one unknown word in ten is right. Many more means choose an easier one. A text you finish beats one you meant to read.',
      'Keep each entry in a notebook or spreadsheet: source, one-line gist, who/what/when/how much, five words with their sentences, your doubts.',
    ],
    words: [
      { term: 'le sujet', means: 'the subject, the topic', say: 'luh sew-zheh' },
      { term: 'un texte', means: 'a text', say: 'uhN tehkst' },
      { term: 'un article', means: 'an article', say: 'uhN nahr-tee-kluh' },
      { term: 'facile', means: 'easy', say: 'fah-seel' },
      { term: 'difficile', means: 'hard', say: 'dee-fee-seel' },
      { term: 'chercher', means: 'to look for', say: 'shehr-shay' },
      { term: 'comprendre', means: 'to understand', say: 'kohN-prahN-druh' },
      { term: 'le mot', means: 'the word', say: 'luh moh' },
      { term: 'le dossier', means: 'the file, the folder', say: 'luh doh-syay' },
      { term: 'tous les jours', means: 'every day', say: 'too lay zhoor' },
    ],
    homework: {
      deed: 'Plan your French reading file: topic, five sources and a page to keep it',
      how: '1. Choose a topic you care about: sport, a game, food, music, a place. 2. Find five real French texts on it, one of each kind: a sign, menu or product page; a news article; a message, ad or email; a practical page or form; a page of a story. 3. Test each first paragraph: about one unknown word in ten is right. Swap any that are too hard. 4. In a notebook, document or spreadsheet make one entry per text with the five columns from the lesson. 5. Write the five links in the file. Keep it where you will find it tomorrow.',
      link: 'https://apprendre.tv5monde.com',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'fren301-14',
    title: 'Your project: read three texts, three passes each',
    minutes: 14,
    goals: [
      'Read a text in three passes: the gist, the facts, the new words',
      'Guess an unknown word from its context, a cognate or its word family',
      'Keep a glossary where every word comes with its sentence',
    ],
    steps: [
      {
        say: 'Bonjour. Now you read. Today you learn the method that turns a hard-looking page into a finished entry, then you use it on three of your texts.',
        board: {
          title: 'FREN 301 · Lesson 14: Read it',
          lines: [
            'Three passes: gist, facts, words',
            'Guessing a word before the dictionary',
            'The glossary entry',
            'Time-boxing: stop at 20 minutes',
          ],
        },
      },
      {
        say: 'Three passes, each with one job. Do not mix them. Most beginners try to understand everything at once, and they give up in the second paragraph.',
        board: {
          title: 'Three passes',
          lines: [
            'Pass 1 (3 min): the gist, no dictionary, do not stop',
            'Pass 2 (7 min): the facts: who, what, when, how much',
            'Pass 3 (5 min): choose five new words, each with its sentence',
            'Then one line of gist, in English',
            'Stop at 15 to 20 minutes a text',
          ],
        },
      },
      { say: 'In pass 1 you will meet words you do not know. Let them go by. You are looking for the shape: what kind of text is it, and what is it about?' },
      {
        say: 'When a word matters, try to guess it before the dictionary. You have five tools, and the dictionary is the last. Each guess is practice.',
        board: {
          title: 'Guessing a word',
          lines: [
            '1 Look around it: what is the sentence about?',
            '2 A cognate? information, université, politique',
            '3 A word family? lire, lecteur, lecture, lisible',
            '4 A prefix? il-lisible = not readable',
            '5 Only then: the dictionary',
          ],
        },
      },
      {
        check: {
          ask: 'In pass 1 you hit a word you do not know. What do you do?',
          replies: ['Stop and look it up', 'Keep reading and let it go by', 'Give up on the text', 'Ask a friend at once'],
          right: 1,
          why: 'Pass 1 is for the gist, and the gist survives a few unknown words. Stopping at each one is what makes a text feel impossible.',
        },
      },
      { phrase: { text: 'Je devine le sens du mot.', say: 'zhuh duh-veen luh sahNs dew moh', means: 'I guess the meaning of the word.' } },
      {
        say: 'Here is a real-life example, invented for practice. Say the sentence has a word you do not know, and guess it with the tools in order.',
        board: {
          title: 'An unknown word',
          lines: [
            'Chaque matin, le boulanger pétrit la pâte à pain.',
            'Around it: a baker, dough, bread: something he does',
            'Cognate? Not that I can see',
            'Dictionary: pétrir = to knead',
            'Gloss: pétrir. Le boulanger pétrit la pâte.',
          ],
        },
      },
      { say: 'Cognates are free help. Une information, une université and une situation need no dictionary at all, and French news is full of such words.' },
      { say: 'You got close before the dictionary: a baker does something to dough. The dictionary only confirmed the exact word. That is a guess well made.' },
      {
        check: {
          ask: 'The note says: « Ce texte est illisible. » You know lire and lisible (readable). What does illisible mean?',
          replies: ['Very readable', 'Unreadable', 'Read twice', 'Read aloud'],
          right: 1,
          why: 'The prefix il- or in- means not, so illisible is not readable: unreadable. A word family and a prefix gave it away without a dictionary.',
        },
      },
      { say: 'Mark how sure you are. A guess you confirmed gets a tick, and a guess you could not check gets a question mark. Both belong in the file.' },
      { phrase: { text: 'Je cherche le mot dans le dictionnaire.', say: 'zhuh shehrsh luh moh dahN luh deek-syoh-nehr', means: 'I look the word up in the dictionary.' } },
      {
        say: 'Use a good dictionary. Larousse and the Wiktionnaire, the French Wiktionary, give a word, its forms and examples. Copy the example sentence.',
      },
      {
        say: 'Then the glossary entry. Five words a text, each with its sentence, its kind of word and where you found it. That is your whole vocabulary file.',
        board: {
          title: 'A glossary entry',
          lines: [
            'Word: pétrir = to knead',
            'Sentence: Le boulanger pétrit la pâte.',
            'Kind: verb, -ir',
            'Where: text 3, line 2',
            'Tomorrow: cover the English, say it',
          ],
        },
      },
      { say: 'Choose the five words you would meet again, not the five rarest. Un prix, ouvert and un projet serve you better than a baker’s verb in most files.' },
      {
        lab: {
          title: 'A page and a pencil',
          at: 1,
          intro: 'Come to the bookstall. Monsieur Lucien gives you a worn page of a magazine and a pencil. Read it in three passes, and guess before you look up.',
          steps: [
            { do: 'Pass 1: the gist', see: 'The page: « Le festival de jazz revient à Nantes en juillet. Les organisateurs attendent plus de 20 000 spectateurs. Les billets sont déjà en vente. » You grasp: a jazz festival, July, many people, tickets.' },
            {
              do: 'Pass 2: the facts',
              ask: 'Who is expected, and in what number?',
              replies: ['20 000 spectators, according to the organizers', 'Only 2 000 spectators', 'The organizers themselves'],
              right: 0,
              why: 'Les organisateurs attendent plus de 20 000 spectateurs: more than 20,000 spectators, and the organizers are the source. Plus de means more than.',
            },
            { do: 'Pass 3: pick words', see: 'You circle three words: un festival, les billets, en vente. Monsieur Lucien: « Bien. Trois mots utiles, pas trois mots rares. » Three useful words, not three rare ones.' },
            {
              do: 'Guess a word',
              ask: 'The page says « Les billets sont déjà en vente. » You know un billet is a ticket. What does en vente mean?',
              replies: ['On sale', 'In the past', 'Sold out'],
              right: 0,
              why: 'En vente is on sale: vente comes from vendre, to sell. Déjà adds already, so the tickets are already on sale. Sold out would be complet.',
            },
          ],
          record: 'Write your gist of the page in one English line, and the three words with their sentences.',
          after: 'Voilà. Three passes, a guess before the dictionary, three useful words. Do that three times and you have the heart of your file.',
        },
      },
      { phrase: { text: 'Je relis le texte une deuxième fois.', say: 'zhuh ruh-lee luh tehkst ewn duh-zyehm fwah', means: 'I reread the text a second time.' } },
      { phrase: { text: 'Je note cinq mots avec leur phrase.', say: 'zhuh noht saNk moh ah-vehk luhr frahz', means: 'I note five words with their sentence.' } },
      { speak: { text: 'Je devine le sens du mot.', say: 'zhuh duh-veen luh sahNs dew moh', means: 'I guess the meaning of the word.' } },
      { speak: { text: 'Je relis le texte.', say: 'zhuh ruh-lee luh tehkst', means: 'I reread the text.' } },
      { speak: { text: 'Qu’est-ce que ce mot veut dire ?', say: 'kehs kuh suh moh vuh deer', means: 'What does this word mean?' } },
      {
        listen: {
          text: 'Je relis le texte une deuxième fois, puis je note cinq mots.',
          ask: 'What does she do?',
          replies: ['Rereads the text, then notes five words', 'Looks up every word in a dictionary', 'Reads once and stops'],
          right: 0,
          why: 'Je relis is I reread, une deuxième fois is a second time, and puis je note cinq mots is then I note five words. It is passes 2 and 3.',
        },
      },
      { translate: { ask: 'Write in French: I reread the text.', accept: ['Je relis le texte.', 'Je relis l’article', 'Je relis le texte une deuxième fois', 'Je lis le texte encore une fois'], hint: 'Je relis …' } },
      { translate: { ask: 'Write in French: I guess the meaning of the word.', accept: ['Je devine le sens du mot.', 'Je devine le sens de ce mot', 'Je devine le sens', 'Je devine ce que le mot veut dire'], hint: 'Je devine …' } },
      {
        explain: {
          ask: 'Explain the three passes, and why the dictionary comes last.',
          look: ['gist', 'facts', 'dictionary'],
          model: 'Pass one reads for the gist without stopping, pass two pulls out the facts, and pass three picks five words with their sentences. The dictionary comes last because guessing from context, cognates and word families is practice, and the dictionary only confirms.',
        },
      },
      { pause: 'Des questions ? Ask about a pass, a word-guessing tool or the glossary. Hold V to talk, or type it.' },
      { say: 'For homework you do it three times, on three of your texts. Keep to twenty minutes each. The file starts to feel real after the second one.' },
    ],
    recap: [
      'Three passes: the gist without stopping, the facts (who, what, when, how much), then five words each with its sentence. One line of gist at the end.',
      'Guess before the dictionary: the sentence, a cognate, a word family, a prefix like il- or in-. Then confirm in a dictionary and copy its example.',
      'A glossary entry holds the word, its meaning, its sentence, its kind and where you found it. Pick words you will meet again, and stop at 20 minutes.',
    ],
    words: [
      { term: 'deviner', means: 'to guess', say: 'duh-vee-nay' },
      { term: 'le sens', means: 'the meaning', say: 'luh sahNs' },
      { term: 'relire', means: 'to reread', say: 'ruh-leer' },
      { term: 'lisible', means: 'readable', say: 'lee-zee-bluh' },
      { term: 'illisible', means: 'unreadable', say: 'ee-lee-zee-bluh' },
      { term: 'le lecteur', means: 'the reader', say: 'luh lehk-tuhr' },
      { term: 'la lecture', means: 'the reading', say: 'lah lehk-tewr' },
      { term: 'le dictionnaire', means: 'the dictionary', say: 'luh deek-syoh-nehr' },
      { term: 'en vente', means: 'on sale', say: 'ahN vahNt' },
      { term: 'le billet', means: 'the ticket', say: 'luh bee-yeh' },
    ],
    homework: {
      deed: 'Read three of your texts in three passes and add them to your file',
      how: '1. Take three texts from your file, of three different kinds. 2. Pass 1, three minutes: read for the gist, no dictionary, and do not stop. 3. Pass 2, seven minutes: write who, what, when and how much. 4. Pass 3, five minutes: choose five words, guess each from context first, then confirm in a dictionary. 5. In your file write the gist in one line, the facts, and each word with its sentence. 6. Stop each text at twenty minutes. You should end with three entries and fifteen glossary words.',
      link: 'https://fr.wiktionary.org',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'fren301-15',
    title: 'Your project: check and improve your file',
    minutes: 13,
    goals: [
      'Check what you understood by retelling, and by reading a second source',
      'Hunt your file for the traps: dates, faux amis, serait, the passé simple',
      'Review your words on a schedule and fix the weak spots of your file',
    ],
    steps: [
      {
        say: 'Bonjour. You have read. Today you check your own work, the way a careful professional does: did you understand what you think you did?',
        board: {
          title: 'FREN 301 · Lesson 15: Check it',
          lines: [
            'Four checks: retell, compare, hunt, review',
            'Two sources for the same news',
            'Reviewing words on a schedule',
            'Fixing the weak spots',
          ],
        },
      },
      {
        say: 'There are four checks. Each one finds a different kind of mistake, and you can run all four in half an hour on a finished text.',
        board: {
          title: 'Four checks',
          lines: [
            '1 Retell: close the page, write three lines',
            '2 Compare: read the same news in a second source',
            '3 Hunt: dates, faux amis, serait, the passé simple',
            '4 Review: say each word on days 1, 3 and 7',
            'Fix what the checks show',
          ],
        },
      },
      { say: 'The retelling is the most honest check. If you can write three lines without looking, you understood. If you cannot, you only recognized the words.' },
      { phrase: { text: 'Je résume le texte en trois phrases.', say: 'zhuh ray-zewm luh tehkst ahN trwah frahz', means: 'I sum the text up in three sentences.' } },
      {
        say: 'Now the second source. The same event often appears in two papers. Read both. What they agree on is solid, and what only one says needs a source.',
        board: {
          title: 'Two sources',
          lines: [
            'A : Le musée a rouvert samedi. Selon la direction,',
            '2 000 personnes sont venues.',
            'B : Le musée a rouvert ce week-end. D’après des visiteurs,',
            'la foule était importante.',
          ],
        },
      },
      { say: 'Both say the museum reopened, so that is solid. Only A has a number, and its source is the management. B gives no number and names visitors.' },
      {
        check: {
          ask: 'In the two articles, which fact do both of them report?',
          replies: ['Exactly 2,000 people came', 'The museum reopened', 'The visitors loved it', 'The management is unhappy'],
          right: 1,
          why: 'Both begin with the museum reopening. The number is only in A, and its source is the management. Nobody says the visitors loved it.',
        },
      },
      { phrase: { text: 'Selon l’article, le musée a rouvert.', say: 'suh-lohN lahr-tee-kluh, luh mew-zay ah roo-vehr', means: 'According to the article, the museum reopened.' } },
      { phrase: { text: 'Les deux journaux sont d’accord.', say: 'lay duh zhoor-noh sohN dah-kohr', means: 'The two papers agree.' } },
      { phrase: { text: 'Je ne suis pas sûr de ce chiffre.', say: 'zhuh nuh swee pah sewr duh suh sheef-ruh', means: 'I am not sure of this figure.' } },
      {
        say: 'The third check is a hunt. Go back through your entries with a pencil and look for the traps you learned. They hide in every file.',
        board: {
          title: 'The trap hunt',
          lines: [
            'Dates: 03/04 is 3 April. Did you read it right?',
            'Faux amis: actuellement, assister, sensible',
            'Serait, aurait: reported, not confirmed',
            'Passé simple: lut, sut, mit, vint, tint',
            'Numbers: 3,5 % and 12 000',
          ],
        },
      },
      {
        check: {
          ask: 'Your file says an article “reports that a singer will certainly attend.” The French says « Un chanteur serait invité. » What do you fix?',
          replies: ['Nothing: it is right', 'Change “certainly” to “reportedly”: serait is doubt', 'Delete the entry', 'Add a date'],
          right: 1,
          why: 'Serait, the conditional, is the reporter’s doubt: the singer is reportedly invited, not certainly. The fix is in the English, not the French.',
        },
      },
      {
        say: 'The fourth check is memory. A word you wrote once is forgotten in days. Say it again on a schedule, a little later each time, and it stays.',
        board: {
          title: 'Reviewing words',
          lines: [
            'Day 1 · Day 3 · Day 7 · Day 14',
            'Cover the English, say the word and its sentence',
            'Right: wait longer. Wrong: back to day 1',
            'Paper cards, or a flashcard tool such as Anki',
            'The library’s carrels use the same idea',
          ],
        },
      },
      { say: 'Do the checks on a text a day or two after you read it. A cold read finds what a warm one misses, and it tests whether the words really stayed.' },
      { say: 'A note on tone. When the checks find an error, fix it quietly and move on. Every reader of a second language makes them, and fixing them is the skill.' },
      { say: 'Ten minutes of review beats an hour once. Do it when you have a free moment: on the bus, with your coffee, before you sleep.' },
      {
        say: 'Last, improve the file. The checks will show you its weak spots, and each one has a plain fix. Look for them now, not at the end.',
        board: {
          title: 'Fixing the weak spots',
          lines: [
            'Too many unknown words? Swap in an easier text',
            'Words forgotten? Review sooner, with the sentence',
            'A trap missed? Add a note about it to the entry',
            'Gist too long? Cut it to one line',
            'Time it: minutes per 100 words, and watch it fall',
          ],
        },
      },
      {
        check: {
          ask: 'You note your pace: 100 words in 12 minutes at first, 100 words in 8 a week later. What does that show?',
          replies: ['You are getting slower', 'You are getting faster: it is working', 'The texts got easier by chance', 'Nothing: speed does not matter'],
          right: 1,
          why: 'Fewer minutes for the same length means you read faster. Compare only with your own pace, never with other people’s, and keep the numbers in the file.',
        },
      },
      {
        lab: {
          title: 'Two newspapers at dinner',
          at: 2,
          intro: 'Come to the dinner table. Maëlle has two papers beside her plate with the same story. Check them against each other, the way a careful reader does.',
          steps: [
            { do: 'Read both papers', see: 'Paper A: « Une grève des trains est prévue jeudi. Selon la direction, quatre trains sur dix circuleront. » Paper B: « La grève de jeudi serait très suivie, d’après un syndicat. »' },
            {
              do: 'Find the agreement',
              ask: 'What do both papers agree on?',
              replies: ['There is a train strike on Thursday', 'Four trains in ten will run', 'The strike is over'],
              right: 0,
              why: 'Both speak of a strike on Thursday. The figure of four in ten comes only from paper A, and the union’s claim only from B.',
            },
            {
              do: 'Weigh the claim',
              ask: 'Paper B writes “la grève serait très suivie.” How sure should you be?',
              replies: ['Fully sure: it is a fact', 'Not sure: it is reported, from a union', 'It is false'],
              right: 1,
              why: 'Serait is the reporter’s doubt, and d’après un syndicat names a source with an interest. It is a claim, not yet a fact.',
            },
            { do: 'Say it at dinner', see: 'Maëlle smiles: « Alors, jeudi, on va à pied ? » So, Thursday, shall we walk? You answer: Oui, la grève est sûre, mais combien de trains, on ne sait pas.' },
          ],
          record: 'Write in English two lines: what is certain, and what is only claimed.',
          after: 'Bien. You compared, weighed the sources and acted on what is sure. That is real reading.',
        },
      },
      { speak: { text: 'Je résume le texte en trois phrases.', say: 'zhuh ray-zewm luh tehkst ahN trwah frahz', means: 'I sum the text up in three sentences.' } },
      { speak: { text: 'Selon l’article, le musée a rouvert.', say: 'suh-lohN lahr-tee-kluh, luh mew-zay ah roo-vehr', means: 'According to the article, the museum reopened.' } },
      { speak: { text: 'Je révise mes mots demain.', say: 'zhuh ray-veez may moh duh-maN', means: 'I review my words tomorrow.' } },
      {
        listen: {
          text: 'Le premier article parle de trois cents personnes, le deuxième de milliers.',
          ask: 'What did she find?',
          replies: ['Two articles give very different numbers', 'Both give the same number', 'Neither gives a number'],
          right: 0,
          why: 'Trois cents is 300 and milliers is thousands, so the two articles disagree. A good reader notes the gap and checks a third source.',
        },
      },
      { translate: { ask: 'Write in French: I check in a second article.', accept: ['Je vérifie dans un deuxième article.', 'Je vérifie dans un second article', 'Je vérifie dans un autre article', 'Je vérifie dans le deuxième article'], hint: 'Je vérifie …' } },
      { translate: { ask: 'Write in French: I review my words tomorrow.', accept: ['Je révise mes mots demain.', 'Je révise mon vocabulaire demain', 'Je relis mes mots demain', 'Demain, je révise mes mots'], hint: 'Je révise …' } },
      {
        explain: {
          ask: 'Explain two ways to check that you really understood a French text.',
          look: ['retell', 'second', 'source'],
          model: 'Close the page and retell it in three lines: if you cannot, you only recognized words. And read the same news in a second source: what both say is solid, and what only one says needs its own source.',
        },
      },
      { pause: 'Des questions ? Ask about a check, a trap or the review schedule. Hold V to talk, or type it.' },
      { say: 'For homework you run the four checks on your file, fix what you find, and finish the other two texts. Then you are ready to show it.' },
    ],
    recap: [
      'Four checks: retell in three lines, compare a second source, hunt the traps (dates, faux amis, serait, passé simple), review words on days 1, 3, 7.',
      'What two sources both say is solid. A claim from one source with an interest, or in the conditional, is reported and not yet fact.',
      'Fix the weak spots plainly: an easier text, sooner review, a note on each trap. Time your pace and compare only with yourself.',
    ],
    words: [
      { term: 'résumer', means: 'to sum up', say: 'ray-zew-may' },
      { term: 'vérifier', means: 'to check', say: 'vay-ree-fyay' },
      { term: 'réviser', means: 'to review, to revise', say: 'ray-vee-zay' },
      { term: 'la source', means: 'the source', say: 'lah soors' },
      { term: 'la grève', means: 'the strike', say: 'lah grehv' },
      { term: 'd’après', means: 'according to', say: 'dah-preh' },
      { term: 'le deuxième', means: 'the second', say: 'luh duh-zyehm' },
      { term: 'une phrase', means: 'a sentence', say: 'ewn frahz' },
      { term: 'sûr', means: 'sure, certain', say: 'sewr' },
      { term: 'une erreur', means: 'a mistake', say: 'ewn neh-ruhr' },
    ],
    homework: {
      deed: 'Run the four checks on your reading file and fix what they show',
      how: '1. Pick one finished entry. Close the page and write three lines about it from memory, in English. Compare with the text and fix gaps. 2. Find a second source for one news entry and note what both say and what only one says. 3. Hunt your file with a pencil for dates, faux amis, serait or aurait, and the passé simple; correct any wrong note. 4. Review your glossary: cover the English and say each word with its sentence. Mark the weak ones. 5. Finish your other two texts in three passes. 6. Note your minutes per 100 words in the file.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'fren301-16',
    title: 'Your project: finish it, show it, name it',
    minutes: 14,
    goals: [
      'Finish the file: five entries, a glossary and one page of French',
      'Show it to a real person and use what they say',
      'Name the work honestly on a résumé and in an interview, and choose what to learn next',
    ],
    steps: [
      {
        say: 'Bonjour. This is the last step. You finish the file, show it to someone, and learn to say what it proves. Then it is done, and it is yours.',
        board: {
          title: 'FREN 301 · Lesson 16: Finish it',
          lines: [
            'Finishing: five entries, a glossary, a page of French',
            'Showing it to a real person',
            'On a résumé, in an interview',
            'What to learn next',
          ],
        },
      },
      {
        say: 'Finishing means five things, and you can tick them off one by one. Do not polish for ever: a finished file shows more than a perfect plan.',
        board: {
          title: 'Finishing',
          lines: [
            'Five entries, each with gist, facts and words',
            'A glossary of 25 words, in their sentences',
            'One page in French: three to five sentences',
            'A cover line: topic, dates, sources',
            'Read the French page aloud, and fix it',
          ],
        },
      },
      { say: 'The page of French is the new part. Write three to five sentences about your best text: what it is, what it says and who says so. Use words you have.' },
      { phrase: { text: 'J’ai lu cinq textes en français.', say: 'zhay lew saNk tehkst ahN frahN-seh', means: 'I read five texts in French.' } },
      { phrase: { text: 'Voici mon dossier de lecture.', say: 'vwah-see mohN doh-syay duh lehk-tewr', means: 'Here is my reading file.' } },
      { phrase: { text: 'Le plus difficile, c’était le passé simple.', say: 'luh plew dee-fee-seel, say-teh luh pah-say saN-pluh', means: 'The hardest was the passé simple.' } },
      { phrase: { text: 'Je voudrais lire un roman.', say: 'zhuh voo-dreh leer uhN roh-mahN', means: 'I would like to read a novel.' } },
      {
        code: {
          title: 'The page of French',
          kind: 'write',
          prompt: 'Write three to five sentences in French about one text from your file. Say what kind of text it is, what it says, and who says so (selon… or d’après…).',
          starter: '',
          tests: [
            { name: 'Names the kind of text (article, texte, annonce, page, menu)', uses: 'article|texte|annonce|page|menu', flags: 'i' },
            { name: 'Gives a source (selon, d’après, a déclaré)', uses: 'selon|d’après|a déclaré|affirme', flags: 'i' },
            { name: 'Three to five sentences', sentences: [3, 5] },
            { name: 'Between 25 and 90 words', words: [25, 90] },
          ],
          hints: [
            'Start with the text: J’ai lu un article sur un marché de printemps. Then what it says: Le marché ouvre samedi.',
            'Add the source: Selon la mairie, près de huit mille visiteurs sont attendus. Close with one more fact if you wish.',
          ],
          solution: 'J’ai lu un article sur un marché de printemps. Le marché ouvre samedi, place de la Mairie. Selon la mairie, près de huit mille visiteurs sont attendus. Le maire a déclaré que l’entrée resterait gratuite.',
          review: 'The professor looks for a clear order: what the text is, what it says, and who says so. The French is simple, and correct enough to be understood.',
          after: 'That page is yours. You wrote it in French from French you read. Keep it at the front of the file.',
        },
      },
      {
        say: 'Now show it. A file nobody sees teaches only you. Show a teacher, a friend, or a language partner on a reputable exchange, and ask two questions.',
        board: {
          title: 'Showing it',
          lines: [
            'Show a teacher, a friend, or a language partner',
            'First name only: no address, school or phone',
            'Ask: is my gist right? What did I miss?',
            'Keep their reply in the file',
            'Fix, then call it finished',
          ],
        },
      },
      {
        check: {
          ask: 'A language partner you met online asks for your home address “to send a postcard.” What do you do?',
          replies: ['Send it, they seem kind', 'Keep to first names and messages, and decline', 'Send your phone number instead', 'Send a photo of your ID'],
          right: 1,
          why: 'Personal details are never part of sharing a file. A genuine partner accepts a polite no and keeps talking about the texts.',
        },
      },
      {
        say: 'Then name the work. On a résumé, be exact and honest. Say what you did, how you can show it, and the level you claim only if you can back it up.',
        board: {
          title: 'On a résumé',
          lines: [
            'Reading French: portfolio of five real, annotated texts',
            'News, ads, a practical page, a story page',
            'Level: say “self-assessed”, add a diploma if you hold one',
            'Official levels: DELF and DALF diplomas',
            'Link or attach the file where you can',
          ],
        },
      },
      { say: 'Level words like B1 come from a European scale. Without an exam, say self-assessed. A DELF diploma is official proof of a level.' },
      {
        say: 'Last, the interview. You will be asked to say it in a few sentences. Use the same four beats every time, and keep it plain.',
        board: {
          title: 'In an interview',
          lines: [
            'What: five real French texts on my topic',
            'Hard: serait, the passé simple, dates',
            'What I did: guessed from context, kept a glossary',
            'Result: I read news and ads with a dictionary',
            'Next: FREN 302, a first novel',
          ],
        },
      },
      {
        check: {
          ask: 'Which résumé line is honest and specific?',
          replies: ['Fluent in French', 'Reads French: portfolio of five annotated texts, self-assessed level', 'French expert', 'Native-level French reader'],
          right: 1,
          why: 'It says what you did and how it is measured. “Fluent”, “expert” and “native-level” claim more than a portfolio can show, and an interviewer will test them.',
        },
      },
      {
        lab: {
          title: 'The interview at the dinner table',
          at: 2,
          intro: 'Come to the dinner table. Maëlle plays the interviewer. She has your résumé line in her hand, and she asks you about the file. Answer as you would.',
          steps: [
            { do: 'Hear her question', see: 'Maëlle puts down her glass: « Alors, vous avez lu cinq textes en français ? C’était difficile ? Parlez-m’en en trois phrases. »' },
            {
              do: 'Choose your answer',
              ask: 'Which answer follows the four beats: what, hard, did, next?',
              replies: ['It was fine, I guess', 'Five real texts on football; the passé simple was hard; I kept a glossary; next, a novel', 'I read lots of French, I am nearly fluent'],
              right: 1,
              why: 'It states the work, the difficulty, the method and the next step, in a few plain sentences. Vague or inflated answers invite follow-up questions you cannot meet.',
            },
            { do: 'Read your résumé line', see: '« Reads French: portfolio of five annotated real texts (news, ads, a practical page, a story page); self-assessed level. » Maëlle nods slowly.' },
            {
              do: 'Answer her follow-up',
              ask: 'Maëlle asks: “And your level?” What is the honest reply?',
              replies: ['Native', 'Self-assessed, and I can show the file; I plan to take an exam', 'I do not have one'],
              right: 1,
              why: 'It states the limit, points to evidence, and names a plan. Honesty about a self-assessed level is worth more than an inflated one that does not hold up.',
            },
          ],
          record: 'Write your own three-sentence answer to “Tell me about your French reading file.”',
          after: 'Bravo. You said what the work was, what was hard and what you did. That is exactly what an employer wants to hear.',
        },
      },
      { say: 'Keep the file open. Add a new text each week and the file becomes a habit. A small habit, kept, will take you further than a big plan, dropped.' },
      { say: 'Put the file where you can find it in a year: a cloud folder, a notebook on a shelf. The best proof is one you can still open when you need it.' },
      { say: 'One more thing about the file. It shows your thinking too: how you guessed, what you checked. That is what a future employer or teacher reads in it.' },
      { say: 'What next? FREN 302 is conversation and culture. For reading, a first book: Le Petit Prince, whose short clear sentences are shown in this room.' },
      { speak: { text: 'J’ai lu cinq textes en français.', say: 'zhay lew saNk tehkst ahN frahN-seh', means: 'I read five texts in French.' } },
      { speak: { text: 'Je peux lire les journaux avec un dictionnaire.', say: 'zhuh puh leer lay zhoor-noh zah-vehk uhN deek-syoh-nehr', means: 'I can read the newspapers with a dictionary.' } },
      { speak: { text: 'Merci pour vos conseils.', say: 'mehr-see poor voh kohN-say', means: 'Thank you for your advice.' } },
      {
        listen: {
          text: 'J’ai lu un article, une annonce et une page de roman.',
          ask: 'What has she read?',
          replies: ['An article, an ad and a page of a novel', 'A menu, a form and a letter', 'Only a novel'],
          right: 0,
          why: 'Un article, une annonce and une page de roman are three kinds of text. Three kinds out of five is already a good reading file.',
        },
      },
      { translate: { ask: 'Write in French: I read five texts in French.', accept: ['J’ai lu cinq textes en français.', 'J’ai lu cinq textes français', 'J’ai lu cinq textes en langue française', 'J’ai lu cinq textes en français'], hint: 'J’ai lu …' } },
      { translate: { ask: 'Write in French: Here is my reading file.', accept: ['Voici mon dossier de lecture.', 'Voilà mon dossier de lecture', 'Voici mon dossier de lectures', 'Voici mon carnet de lecture'], hint: 'Voici …' } },
      { note: { prompt: 'In your own words, in three sentences: what does your reading file show, as you would say it in an interview?', example: 'I read five real French texts on cooking. The passé simple was hard. I kept a glossary and can read news with a dictionary.' } },
      { pause: 'Des questions ? Ask about finishing the file, showing it, or what to read next. Hold V to talk, or type it.' },
      { say: 'Félicitations. You can read French that was not made for learners. Keep reading a little every day: that is how the rest of French will come.' },
    ],
    recap: [
      'Finishing: five entries with gist, facts and words, a glossary of 25 words in sentences, one page of French, and a cover line. Read the French aloud.',
      'Show the file to a real person and ask if your gist is right. Share first names only, never an address, school or phone.',
      'Name the work honestly: a portfolio of five annotated texts, a self-assessed level, a DELF only if you hold one. Four beats: what, hard, did, next.',
    ],
    words: [
      { term: 'le dossier de lecture', means: 'the reading file', say: 'luh doh-syay duh lehk-tewr' },
      { term: 'finir', means: 'to finish', say: 'fee-neer' },
      { term: 'montrer', means: 'to show', say: 'mohN-tray' },
      { term: 'le conseil', means: 'the advice', say: 'luh kohN-seh-yuh' },
      { term: 'le niveau', means: 'the level', say: 'luh nee-voh' },
      { term: 'le diplôme', means: 'the diploma', say: 'luh dee-plohm' },
      { term: 'le roman', means: 'the novel', say: 'luh roh-mahN' },
      { term: 'le journal', means: 'the newspaper', say: 'luh zhoor-nahl' },
      { term: 'la phrase', means: 'the sentence', say: 'lah frahz' },
      { term: 'félicitations', means: 'congratulations', say: 'fay-lee-see-tah-syohN' },
    ],
    homework: {
      deed: 'Finish your French reading file, show it to someone, and write a résumé line',
      how: '1. Make sure you have five entries (gist, facts, five words each) and a glossary of 25 words (five a text) with their sentences. 2. Write one page of French, three to five sentences: what the best text is, what it says and who says so. Read it aloud and fix it. 3. Add a cover line: your topic, the dates and the sources. 4. Show the file to a teacher, a friend or a language partner. Share a first name only. Ask: is my gist right? What did I miss? Note their reply. 5. Write one honest résumé line and a three-sentence interview answer. 6. Choose your next step: FREN 302, a graded reader, or Le Petit Prince.',
      link: 'https://www.france-education-international.fr',
    },
  },
];

export const EXAM = [
  {
    ask: 'A restaurant door says “Ouvert de 12 h à 14 h et de 19 h à 22 h. Fermé le lundi.” When can you eat there?',
    replies: ['Monday at 8 p.m.', 'Any day from noon to 10 p.m.', 'Wednesday at 8 p.m.', 'Tuesday at 4 p.m.'],
    right: 2,
    why: 'It is closed Mondays, and between 2 and 7 p.m. Wednesday at 8 p.m. falls inside the evening opening. Tuesday at 4 p.m. is the break between services.',
  },
  {
    ask: 'On a French menu, “l’entrée” is…',
    replies: ['the starter', 'the main course', 'the dessert', 'the entrance to the restaurant'],
    right: 0,
    why: 'In France the entrée is the starter. The main course is le plat. In the U.S. entrée means the main course, so it is a faux ami.',
  },
  {
    ask: 'The headline “Le maire démissionne” is written in the present tense. What does it report?',
    replies: ['The mayor will resign in a year', 'The mayor has resigned, or resigns now', 'The mayor refuses to resign', 'The mayor wants to resign someday'],
    right: 1,
    why: 'Headlines use the present for news. Démissionne is resigns, reporting that it has just happened. The body of the article would use the passé composé.',
  },
  {
    ask: 'You read: « Le ministre a assisté à la réunion. » What did the minister do?',
    replies: ['He chaired it', 'He helped to organize it', 'He canceled it', 'He attended it'],
    right: 3,
    why: 'Assister à means to attend. It is a faux ami: it does not mean to assist.',
  },
  {
    ask: 'Which of these French words does NOT mean what it looks like in English?',
    replies: ['la situation', 'la librairie', 'la sécurité', 'la nationalité'],
    right: 1,
    why: 'La librairie is a bookstore. A library, where you borrow books, is une bibliothèque. The other three are true cognates.',
  },
  {
    ask: 'A friend texts: « Tkt, je suis dispo samedi, bisous ! » What does she say?',
    replies: ['Don’t worry, I’m free Saturday, kisses', 'I am sorry, I am busy Saturday', 'Call me on Saturday, urgent', 'I will be late on Saturday, thanks'],
    right: 0,
    why: 'Tkt is t’inquiète, don’t worry. Dispo is disponible, free. Bisous is a friendly sign-off between friends and family.',
  },
  {
    ask: 'An ad reads: « À louer : studio meublé, 600 € par mois cc, libre le 1er juin. » What does it say?',
    replies: ['A studio for sale, empty, 600 € in total', 'A studio for rent, 600 € a year, from June 1', 'A furnished studio for rent, 600 € a month with building costs, from June 1', 'A furnished house for rent, 600 € a day'],
    right: 2,
    why: 'À louer is for rent, meublé is furnished, cc is charges comprises, building costs included, and libre le 1er juin is available June 1. Par mois makes it a monthly price.',
  },
  {
    ask: 'You write to an office whose name you do not know. Which frame is right?',
    replies: ['Salut ! … Bisous', 'Cher ami, … À plus', 'Coucou, … Gros bisous', 'Madame, Monsieur, … Je vous prie d’agréer… salutations distinguées'],
    right: 3,
    why: 'A formal letter to an unknown person opens with Madame, Monsieur, and closes with the formula Je vous prie d’agréer… The others are for friends.',
  },
  {
    ask: 'In a novel you read « Les trois frères prirent leurs sacs et partirent. » Which tense are prirent and partirent?',
    replies: ['The passé simple', 'The imparfait', 'The conditional', 'The futur simple'],
    right: 0,
    why: 'Prirent (prendre) and partirent (partir) end in -irent, the passé simple’s plural ending. The imparfait would be prenaient and partaient.',
  },
  {
    ask: 'Which verb is the infinitive behind « il vint » in a story?',
    replies: ['vivre', 'voir', 'venir', 'vendre'],
    right: 2,
    why: 'Il vint is the passé simple of venir: he came. Vivre gives il vécut, voir gives il vit, and vendre gives il vendit.',
  },
  {
    ask: 'A menu lists “Bœuf bourguignon 17 €” and “Supplément fromage 3 €.” You take the dish and the cheese. What do you pay?',
    replies: ['17 €', '20 €', '14 €', '3 €'],
    right: 1,
    why: 'A supplément is paid on top of the price: 17 + 3 = 20 €. The cheese does not replace the dish, and the supplément is not a discount.',
  },
  {
    ask: 'You must tell a waiter about a peanut allergy. Which sentence do you say?',
    replies: ['Je suis végétarien aux cacahuètes.', 'Je suis complet, merci.', 'Sans oignons, s’il vous plaît.', 'Je suis allergique aux cacahuètes.'],
    right: 3,
    why: 'Je suis allergique à… says I am allergic to… and aux cacahuètes is peanuts. Végétarien and complet mean other things, and sans oignons is about onions.',
  },
  {
    ask: 'A paper writes « Le président serait à Paris. » What does the paper tell you?',
    replies: ['It is said but not confirmed that he is in Paris', 'He is certainly in Paris', 'He would be in Paris if he could', 'He was in Paris yesterday'],
    right: 0,
    why: 'Serait is the conditional of doubt: the paper reports it but does not vouch for it. A confirmed fact would be le président est à Paris.',
  },
  {
    ask: 'A headline says « Les prix ont augmenté de 3,5 %. » What does 3,5 mean?',
    replies: ['Thirty-five percent', 'Three thousand five hundred', 'Three and a half percent', 'Three or five percent'],
    right: 2,
    why: 'French writes a decimal comma, so 3,5 % is three and a half percent. The thousands are written with a space, as in 12 000.',
  },
  {
    ask: 'You are about to read a French text and want the gist first. What should you do on your first pass?',
    replies: ['Look up every unknown word', 'Read through without stopping, no dictionary', 'Translate it into English word by word', 'Read only the last line'],
    right: 1,
    why: 'Pass one is for the gist: read on without stopping. Stopping at each unknown word, or translating word by word, makes a text feel impossible.',
  },
  {
    ask: 'A form asks for your birth date as jj/mm/aaaa. You were born on 5 June 2001. What do you write?',
    replies: ['06/05/2001', '2001/06/05', '5 juin/2001', '05/06/2001'],
    right: 3,
    why: 'Jour, mois, année: 05 for the 5th, 06 for June, then the year. 06/05/2001 would be read as 6 May.',
  },
  {
    ask: 'Which label wording is a use-by date, a safety limit?',
    replies: ['À consommer jusqu’au 12/03', 'À consommer de préférence avant le 12/03', 'À conserver au frais', 'Peut contenir des traces de lait'],
    right: 0,
    why: 'Jusqu’au is the limit: do not eat after. De préférence avant is best before, about quality. The others are storage and allergen lines.',
  },
  {
    ask: 'You reply to a customer’s email. Which closing is the standard safe one for work?',
    replies: ['Bisous', 'À plus', 'Cordialement', 'Coucou'],
    right: 2,
    why: 'Cordialement is the usual closing for a work email. Bisous, à plus and coucou are for friends and would sound odd to a customer.',
  },
  {
    ask: 'In a story you read « Elle lut la lettre. » Which infinitive is behind lut?',
    replies: ['lutter', 'lier', 'lever', 'lire'],
    right: 3,
    why: 'Lu is the participle of lire, and its passé simple is lut: she read the letter. Lutter, lier and lever are other verbs that only look alike.',
  },
  {
    ask: 'A friend asks you to translate her French lease before she signs. What is the right thing to do?',
    replies: ['Tell her that a sworn translator or a lawyer should handle it', 'Translate it word by word and tell her it is fine', 'Skip the hard words', 'Tell her to sign anyway'],
    right: 0,
    why: 'A lease is a legal paper with real consequences. You can explain a menu or a timetable, but for a contract a traducteur assermenté or a lawyer must be used.',
  },
];
