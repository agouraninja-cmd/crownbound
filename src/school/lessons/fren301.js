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
];
