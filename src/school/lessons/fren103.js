// FREN 103 — Getting Things Done. Professor Gaspard Beauchêne, the Café Room, the
// French House (Manytongues, the Language Campus). The room speaks fr-FR.
// The third French class: the bakery (quantities, prices, numbers past a hundred,
// paying), places and directions (au / à la, near and far, tournez à gauche), the
// near future with aller and dates and invitations, and vouloir, pouvoir and
// devoir. The stations: the demonstration table (0), the café table with Bastien
// the waiter (1), the bakery counter with Madame Odile (2).
//
// Pronunciation lines ("say") follow FREN 101: lower case, hyphens between
// syllables, a capital N after a vowel for a nasal (ahN, ohN, aN, uhN), "ew" for
// the French u, "uh" for eu and the weak e, "zh" for j. Numbers and prices are
// the ones of FREN 101 grown up. The shape of all of it is in ./index.js.

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'fren103-1',
    title: 'À la boulangerie: combien? and big numbers',
    minutes: 13,
    goals: [
      'Order by number and by weight, and ask how much it is',
      'Say prices in euros and centimes and hear them said',
      'Count past 100 and pay at the counter',
    ],
    steps: [
      {
        say: 'Bonjour! Today we run errands. First stop: the bakery. You will order, ask the price, understand the answer and pay.',
        board: {
          title: 'FREN 103 · Lesson 1: À la boulangerie',
          lines: [
            'Ordering: how many, and how much of it',
            'C’est combien ? Ça fait combien ?',
            'Prices in euros and centimes',
            'Numbers past 100',
            'Paying',
          ],
        },
      },
      { say: 'Remember the first rule of any French shop: say bonjour as you walk in. Madame Odile will notice if you forget.' },
      { say: 'You met prices in FREN 101. Today you use them in a real shop, where the baker says them fast and you must answer.' },
      { phrase: { text: 'Bonjour, madame. Une baguette, s’il vous plaît.', say: 'bohN-zhoor, mah-dahm. ewn bah-geht, seel voo pleh', means: 'Hello, ma’am. One baguette, please.' } },
      {
        say: 'To order several, put the number before the thing. The plural adds an s that you write but do not say.',
        board: {
          title: 'Ordering several',
          lines: [
            'une baguette → deux baguettes',
            'un croissant → trois croissants',
            'un pain au chocolat → deux pains au chocolat',
            'Je voudrais + number + thing',
            'The plural s is written, never said.',
          ],
        },
      },
      { phrase: { text: 'Je voudrais deux croissants, s’il vous plaît.', say: 'zhuh voo-dreh duh krwah-sahN, seel voo pleh', means: 'I would like two croissants, please.' } },
      { speak: { text: 'Je voudrais trois pains au chocolat.', say: 'zhuh voo-dreh trwah paN oh shoh-koh-lah', means: 'I would like three pains au chocolat.' } },
      {
        say: 'You can also order by weight or amount. Use a quantity word and then de, never du or des. That is the rule: quantity + de.',
        board: {
          title: 'Quantities',
          lines: [
            'un kilo de pommes — a kilo of apples',
            'une tranche de jambon — a slice of ham',
            'une bouteille d’eau — a bottle of water',
            'deux cents grammes de fromage — 200 g of cheese',
            'After a quantity: de (d’ before a vowel). Never du.',
          ],
        },
      },
      { phrase: { text: 'Une tranche de jambon, s’il vous plaît.', say: 'ewn trahNsh duh zhahN-bohN, seel voo pleh', means: 'A slice of ham, please.' } },
      {
        check: {
          ask: 'You want a kilo of apples. Which one is right?',
          replies: ['un kilo des pommes', 'un kilo du pommes', 'un kilo de pommes'],
          right: 2,
          why: 'After a quantity word you use plain de: un kilo de pommes. Du, de la and des are for “some” without a quantity.',
        },
      },
      {
        say: 'Now the question you will ask every day: c’est combien ? When someone adds up your whole order, ask ça fait combien ?',
        board: {
          title: 'How much?',
          lines: [
            'C’est combien ? — How much is it?',
            'Ça fait combien ? — How much is that in all?',
            'Ça fait un euro vingt. — That’s €1.20.',
            'In writing: 1,20 € — a comma, not a point.',
          ],
        },
      },
      { phrase: { text: 'Ça fait combien, s’il vous plaît ?', say: 'sah feh kohN-byaN, seel voo pleh', means: 'How much is that, please?' } },
      {
        say: 'To say a price, say the euros, then the centimes. No need for the word centimes. The comma on the page is spoken as the word euro.',
        board: {
          title: 'Saying prices',
          lines: [
            '1,20 € = un euro vingt',
            '3,50 € = trois euros cinquante',
            '12,90 € = douze euros quatre-vingt-dix',
            '0,60 € = soixante centimes',
            'From 2 up, euros takes an s: deux euros.',
          ],
        },
      },
      { phrase: { text: 'Ça fait un euro vingt.', say: 'sah feh uhN nuh-roh vaN', means: 'That’s one euro twenty.' } },
      { speak: { text: 'Trois euros cinquante', say: 'trwah zuh-roh saN-kahNt', means: 'Three euros fifty' } },
      {
        listen: {
          text: 'Quatre euros vingt',
          ask: 'How much did she say?',
          replies: ['€4.20', '€14.20', '€4.12'],
          right: 0,
          why: 'Quatre euros vingt is 4,20 €. Quatorze, fourteen, sounds longer: ka-torz. Here you heard quatre and then vingt.',
        },
      },
      {
        say: 'Past 100 you only need a few words. Cent is a hundred, mille is a thousand. Cent has a small trick with s.',
        board: {
          title: 'Big numbers',
          lines: [
            '100 cent · 101 cent un · 150 cent cinquante',
            '200 deux cents · 250 deux cent cinquante',
            '1 000 mille · 2 000 deux mille',
            '1 500 mille cinq cents',
            '1 000 000 un million',
          ],
        },
      },
      { say: 'Read a long number in chunks, left to right. 1 250 is mille deux cent cinquante: a thousand, two hundred, fifty. No need to translate it first.' },
      { say: 'The trick: cents takes an s when it is multiplied and no other number follows it. If another number follows, the s goes. Mille never has an s.' },
      { speak: { text: 'Deux cents grammes de fromage, s’il vous plaît.', say: 'duh sahN grahm duh froh-mahzh, seel voo pleh', means: 'Two hundred grams of cheese, please.' } },
      {
        check: {
          ask: 'Which one says 250 grams correctly?',
          replies: ['deux cent cinquante grammes', 'deux cents cinquante grammes', 'deux cents grammes cinquante'],
          right: 0,
          why: 'Another number follows cent, so there is no s: deux cent cinquante. With no number after it, it would be deux cents grammes (200 g).',
        },
      },
      {
        lab: {
          title: 'At the bakery counter',
          at: 2,
          intro: 'Come over to the bakery counter. Madame Odile has a price list chalked up. Listen, work out the prices, and order.',
          steps: [
            { do: 'Say bonjour and ask for a baguette', see: 'Madame Odile smiles: “Bonjour ! Une baguette, ça fait un euro vingt.” You said bonjour first, and she is delighted.' },
            {
              do: 'Read the price of a pain au chocolat',
              ask: 'The board says 1,50 €. How does she say it?',
              replies: ['un euro cinquante', 'cinq euros un', 'un euro quinze'],
              right: 0,
              why: 'The comma separates euros from centimes: 1 euro, 50. So un euro cinquante. Not quinze, which is fifteen.',
            },
            {
              do: 'Order two pains au chocolat and a baguette',
              ask: 'Two at 1,50 € and a baguette at 1,20 €. What does she say?',
              replies: ['trois euros soixante-dix', 'cinq euros vingt', 'quatre euros vingt'],
              right: 2,
              why: 'Two at 1,50 € is 3,00 €. Add 1,20 € and you have 4,20 €: quatre euros vingt.',
            },
            { do: 'Pay with a five-euro note', see: 'You say “Voilà.” She counts back: “Et quatre-vingts centimes.” Eighty centimes in change. Quatre-vingts keeps its s because no other number follows it.' },
            { do: 'Say thank you and goodbye', see: 'You: “Merci, madame. Au revoir !” She: “Merci, bonne journée !” Walking out with a goodbye matters as much as walking in with a hello.' },
          ],
          record: 'Write your own bakery order for four items in French, with the total you expect to hear.',
          after: 'That is a real bakery visit, start to finish. Say it out loud a few times and it will feel natural.',
        },
      },
      { say: 'Last piece: closing the deal. The baker may ask if that is everything, and then how you will pay. Here is what you will hear and say.' },
      { say: 'Ce sera tout ? is will that be all. Answer oui, c’est tout. To pay: vous prenez la carte ? (do you take cards?), then je paie par carte or en espèces.' },
      { say: 'Say the lines aloud. The bakery runs on a few sentences, and the first time you say them smoothly is a good day.' },
      { phrase: { text: 'Ce sera tout ?', say: 'suh suh-rah too', means: 'Will that be all?' } },
      { speak: { text: 'Oui, c’est tout, merci.', say: 'wee, seh too, mehr-see', means: 'Yes, that’s all, thank you.' } },
      { translate: { ask: 'Write in French: Two croissants, please.', accept: ['Deux croissants, s’il vous plaît.', 'deux croissants s’il vous plaît', 'deux croissants', 'je voudrais deux croissants', 'je voudrais deux croissants, s’il vous plaît'], hint: 'Deux …, s’il vous plaît. Add the plural s.' } },
      { translate: { ask: 'Write in French, in words: 3,50 €', accept: ['trois euros cinquante', 'trois euros cinquante centimes', 'trois euros et cinquante centimes'], hint: 'trois … cinquante' } },
      { note: { prompt: 'In your own words: say 2,40 € and 350 g in French, and explain when cent takes an s.', example: 'Deux euros quarante. Trois cent cinquante grammes: no s, because cinquante follows.' } },
      { pause: 'Des questions ? Any questions about prices or the big numbers? Ask me — hold V to talk, or type it.' },
    ],
    recap: [
      'Order with a number or a quantity: deux croissants; un kilo de pommes. After a quantity, de (never du).',
      'Ask c’est combien ? or ça fait combien ? A price is euros then centimes: 3,50 € is trois euros cinquante.',
      'Cent takes an s only when it is multiplied and nothing follows: deux cents, but deux cent cinquante. Mille never does.',
      'Say bonjour first and au revoir last. Ce sera tout ? is the baker’s question; je paie par carte is yours.',
    ],
    words: [
      { term: 'combien', means: 'how much; how many', say: 'kohN-byaN' },
      { term: 'ça fait', means: 'that comes to', say: 'sah feh' },
      { term: 'un euro', means: 'one euro', say: 'uhN nuh-roh' },
      { term: 'un kilo de', means: 'a kilo of', say: 'uhN kee-loh duh' },
      { term: 'une tranche de', means: 'a slice of', say: 'ewn trahNsh duh' },
      { term: 'une bouteille de', means: 'a bottle of', say: 'ewn boo-tehy duh' },
      { term: 'cent', means: 'a hundred', say: 'sahN' },
      { term: 'mille', means: 'a thousand', say: 'meel' },
      { term: 'un million', means: 'a million', say: 'uhN mee-lyohN' },
      { term: 'ce sera tout ?', means: 'will that be all?', say: 'suh suh-rah too' },
      { term: 'la carte', means: 'the card', say: 'lah kahrt' },
      { term: 'en espèces', means: 'in cash', say: 'ahN nehs-pehs' },
      { term: 'la monnaie', means: 'the change', say: 'lah moh-neh' },
      { term: 'voilà', means: 'here you are; there it is', say: 'vwah-lah' },
    ],
    homework: {
      deed: 'Say ten real prices out loud in French',
      how: 'Take a grocery receipt or a store flyer. Pick ten prices between 1 € and 1 000 € (or imagine euros for the dollar amounts). For each, write it as French words, then say it aloud, mind the s on cents and vingts. Then write a three-line bakery order using je voudrais, a quantity with de, and ça fait combien. Read it aloud twice.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'fren103-2',
    title: 'Où est…? Places, prepositions and directions',
    minutes: 13,
    goals: [
      'Name the places on a street and say where one is in relation to another',
      'Ask the way politely',
      'Follow directions: tout droit, à gauche, à droite',
    ],
    steps: [
      {
        say: 'Bonjour! You have bread. Now you have to find the pharmacy. Today you ask the way and understand the answer.',
        board: {
          title: 'FREN 103 · Lesson 2: Où est…?',
          lines: [
            'Places in town, with le or la',
            'Near, far, across from, next to',
            'à + le = au · de + le = du',
            'Asking the way and following directions',
          ],
        },
      },
      {
        say: 'Start with the places. Each is masculine or feminine, so learn it with its le or la. Before a vowel, both become l’.',
        board: {
          title: 'Places',
          lines: [
            'la gare · la poste · la banque · la pharmacie',
            'le supermarché · le parc · le musée · le café',
            'l’église (f.) · l’hôpital (m.) · la mairie (town hall)',
            'la rue · la place (square) · le pont (bridge)',
          ],
        },
      },
      { say: 'Notice that où, where, has an accent. Ou without it means or. Où est le café ou la banque ? Where is the café or the bank?' },
      { phrase: { text: 'Où est la gare ?', say: 'oo eh lah gahr', means: 'Where is the station?' } },
      { say: 'For more than one thing, use où sont. Où sont les toilettes ? Where are the restrooms? Toilettes is always plural in French.' },
      {
        say: 'Going to a place uses à. But à plus le melts into au, and à plus les into aux. With la and l’ nothing melts.',
        board: {
          title: 'à + the place',
          lines: [
            'à + le = au        Je vais au parc.',
            'à + la = à la      Je vais à la banque.',
            'à + l’ = à l’      Je vais à l’église.',
            'à + les = aux      Je vais aux toilettes.',
          ],
        },
      },
      { say: 'Say it with the melt. Au is one sound, oh. Je vais au marché: zhuh vay oh mahr-shay, usually with no sound between vais and au.' },
      { speak: { text: 'Je vais au marché.', say: 'zhuh vay oh mahr-shay', means: 'I’m going to the market.' } },
      {
        say: 'To place one thing near another, use these little words. The ones ending in de melt too: de plus le is du.',
        board: {
          title: 'Where is it?',
          lines: [
            'devant · derrière — in front of · behind',
            'à côté de · en face de — next to · across from',
            'près de · loin de — near · far from',
            'entre … et … — between … and …',
            'près du parc · à côté de la poste · en face de l’église',
          ],
        },
      },
      { say: 'With a feminine place, say elle est: elle est près de la banque. With a masculine one, il est: il est près du parc. C’est works for both.' },
      { phrase: { text: 'C’est à côté de la pharmacie.', say: 'seh tah koh-tay duh lah fahr-mah-see', means: 'It’s next to the pharmacy.' } },
      {
        check: {
          ask: 'The park is “près du parc”. Why du?',
          replies: ['Du is the plural of de.', 'De + le melts into du.', 'Parc is a feminine word.'],
          right: 1,
          why: 'Près de + le parc becomes près du parc. For a feminine word you keep both: près de la banque.',
        },
      },
      {
        check: {
          ask: 'You are going to the church (l’église). Which is right?',
          replies: ['Je vais au église.', 'Je vais à l’église.', 'Je vais à le église.'],
          right: 1,
          why: 'L’ is the article before a vowel, and à l’ never melts. Au église and à le église both break the rule.',
        },
      },
      { say: 'Now asking. Always begin with excusez-moi. Then ask where it is, with s’il vous plaît. Strangers in France respond well to politeness.' },
      { phrase: { text: 'Excusez-moi, où est la poste, s’il vous plaît ?', say: 'ehk-skew-zay mwah, oo eh lah pohst, seel voo pleh', means: 'Excuse me, where is the post office, please?' } },
      {
        say: 'Then comes the answer. You will hear commands in the vous form, so recognize these. Yes, you will hear them fast.',
        board: {
          title: 'Directions you will hear',
          lines: [
            'Allez tout droit. — Go straight ahead.',
            'Tournez à gauche / à droite. — Turn left / right.',
            'Prenez la deuxième rue à droite. — Second street, right.',
            'Traversez la place. — Cross the square.',
            'Continuez jusqu’au feu. — Keep going to the light.',
          ],
        },
      },
      { phrase: { text: 'Allez tout droit, puis tournez à gauche.', say: 'ah-lay too drwah, pwee toor-nay ah gohsh', means: 'Go straight, then turn left.' } },
      { speak: { text: 'Prenez la deuxième rue à droite.', say: 'pruh-nay lah duh-zyehm rew ah drwah', means: 'Take the second street on the right.' } },
      { say: 'Ordinals: premier, then add ième to the number. Deuxième, troisième, quatrième. Use them for the second street, the third door.' },
      { say: 'Listen for the landmark more than the words. A pharmacy’s green cross, a church, a red light. People give directions with things you can see.' },
      {
        listen: {
          text: 'Tournez à droite au feu.',
          ask: 'What did she tell you to do?',
          replies: ['Turn left at the light', 'Turn right at the light', 'Go straight to the light'],
          right: 1,
          why: 'Tournez à droite au feu: turn right at the light. Droite is right, gauche is left. Au feu is at the traffic light.',
        },
      },
      {
        lab: {
          title: 'Reading a street map',
          at: 0,
          intro: 'Come to the demonstration table. I have laid out a street map of a small town. A brass pin marks the station, where you are standing.',
          steps: [
            { do: 'Find the pin on the map', see: 'The pin is at la gare, at the bottom. The main street, la rue Pasteur, runs straight up from it to the square.' },
            {
              do: 'Listen: “Prenez la deuxième rue à droite”',
              ask: 'Which street do you take?',
              replies: ['The first street on the left', 'The second street on the left', 'The second street on the right'],
              right: 2,
              why: 'Deuxième is second and droite is right: the second street on the right. Count the streets as you pass them.',
            },
            { do: 'Hear: “La banque est en face de la poste.”', see: 'You find the post office on the square’s west side. The bank is the building across the square from it, the one with a stone front.' },
            {
              do: 'Ask the way to the pharmacy',
              ask: 'Which is the most polite way to ask?',
              replies: ['Pharmacie ?', 'Excusez-moi, où est la pharmacie, s’il vous plaît ?', 'Je vais la pharmacie.'],
              right: 1,
              why: 'Excusez-moi plus où est… plus s’il vous plaît. Pharmacie alone sounds abrupt, and je vais la pharmacie is not a question.',
            },
            { do: 'Follow: “C’est à côté de la boulangerie.”', see: 'You find the pharmacy, with its green cross, right next to the bakery. Madame Odile waves from her counter: yes, she is the pharmacist’s neighbor.' },
          ],
          record: 'Write directions in French from your front door to the nearest shop, using tout droit, tournez, and one place word.',
          after: 'Good. That is the same skill as giving directions in any language: a start, a turn, a landmark.',
        },
      },
      { speak: { text: 'Excusez-moi, où est la gare ?', say: 'ehk-skew-zay mwah, oo eh lah gahr', means: 'Excuse me, where is the station?' } },
      { phrase: { text: 'C’est loin ?', say: 'seh lwaN', means: 'Is it far?' } },
      { phrase: { text: 'C’est à cinq minutes à pied.', say: 'seh tah saN mee-newt ah pyay', means: 'It’s five minutes on foot.' } },
      {
        check: {
          ask: 'She says “C’est en face de l’église.” Where do you look?',
          replies: ['Next to the church', 'Behind the church', 'Across from the church'],
          right: 2,
          why: 'En face de means across from, facing. Next to is à côté de and behind is derrière.',
        },
      },
      { translate: { ask: 'Write in French: Turn left.', accept: ['Tournez à gauche.', 'tournez a gauche', 'tourne à gauche'], hint: 'Tournez … gauche.' } },
      { translate: { ask: 'Write in French: Where is the bank?', accept: ['Où est la banque ?', 'ou est la banque', 'où est la banque, s’il vous plaît', 'excusez-moi, où est la banque'], hint: 'Où … la banque ?' } },
      { explain: { ask: 'Explain how au and du are made, and give one example of each.', look: ['à', 'le', 'de'], model: 'À plus le becomes au: je vais au parc. De plus le becomes du: près du parc. With la or l’ nothing changes: à la banque, près de la banque.' } },
      { pause: 'Des questions ? Any questions about places or directions? Ask me — hold V to talk, or type it.' },
    ],
    recap: [
      'Learn each place with its le or la: la gare, le parc, l’église, la mairie.',
      'à + le = au; à + les = aux; de + le = du. With la or l’ nothing melts: à la poste, près de la banque.',
      'Where: devant, derrière, à côté de, en face de, près de, loin de, entre … et …',
      'Ask excusez-moi, où est…, s’il vous plaît ? and follow tout droit, tournez à gauche or à droite, prenez la deuxième rue.',
    ],
    words: [
      { term: 'la gare', means: 'the station', say: 'lah gahr' },
      { term: 'la poste', means: 'the post office', say: 'lah pohst' },
      { term: 'la pharmacie', means: 'the pharmacy', say: 'lah fahr-mah-see' },
      { term: 'la rue', means: 'the street', say: 'lah rew' },
      { term: 'à gauche', means: 'to the left', say: 'ah gohsh' },
      { term: 'à droite', means: 'to the right', say: 'ah drwah' },
      { term: 'tout droit', means: 'straight ahead', say: 'too drwah' },
      { term: 'à côté de', means: 'next to', say: 'ah koh-tay duh' },
      { term: 'en face de', means: 'across from', say: 'ahN fahs duh' },
      { term: 'près de', means: 'near', say: 'preh duh' },
      { term: 'loin de', means: 'far from', say: 'lwaN duh' },
      { term: 'tournez', means: 'turn', say: 'toor-nay' },
      { term: 'excusez-moi', means: 'excuse me', say: 'ehk-skew-zay mwah' },
    ],
    homework: {
      deed: 'Give directions in French from your door to a nearby place',
      how: 'Open a map of your neighborhood. Choose a place you can walk to in about ten minutes. Write directions from your front door in French: at least four sentences using tout droit, tournez à gauche or à droite, prenez la deuxième rue, and one landmark with à côté de, en face de or près de. Read them aloud, then ask someone to follow them on the map if you can.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'fren103-3',
    title: 'Je vais…: the near future, dates and invitations',
    minutes: 13,
    goals: [
      'Say what you are going to do with aller and an infinitive',
      'Give and read dates, with the months',
      'Invite someone, accept, and refuse politely',
    ],
    steps: [
      {
        say: 'Bonjour! Errands are done. Now you make plans. In French the near future is easy: you already know aller.',
        board: {
          title: 'FREN 103 · Lesson 3: Je vais…',
          lines: [
            'aller + infinitive: what is going to happen',
            'Dates: le 14 juillet',
            'Inviting, accepting and refusing',
          ],
        },
      },
      {
        say: 'Remember aller from FREN 102. It means to go, and it is irregular. You need all six forms.',
        board: {
          title: 'aller — to go',
          lines: [
            'je vais          nous allons',
            'tu vas           vous allez',
            'il / elle va     ils / elles vont',
          ],
        },
      },
      { say: 'You have seen it in ça va ? and je vais à l’université. Now it gets a second job, which is to talk about tomorrow.' },
      { say: 'Here is the trick. Put aller in front of an infinitive and you get the near future: I am going to do it. Aller changes, the second verb does not.' },
      { say: 'English does the same thing: I’m going to eat. French just says it with the same verb, aller, and nothing else to add.' },
      { phrase: { text: 'Je vais manger.', say: 'zhuh vay mahN-zhay', means: 'I’m going to eat.' } },
      {
        say: 'Add a time word and you have a plan. The negative goes around aller, as always. Ne … pas, with the infinitive after.',
        board: {
          title: 'The near future',
          lines: [
            'Je vais visiter le musée. — I’m going to visit the museum.',
            'Nous allons manger à huit heures.',
            'Je ne vais pas travailler demain.',
            'Qu’est-ce que tu vas faire ? — What are you going to do?',
          ],
        },
      },
      { speak: { text: 'Qu’est-ce que tu vas faire ce week-end ?', say: 'kehs-kuh tew vah fehr suh wee-kehnd', means: 'What are you going to do this weekend?' } },
      {
        say: 'These time words tell when the plan is. Learn them as a group. Dans plus a time means in: dans deux jours is in two days.',
        board: {
          title: 'When?',
          lines: [
            'ce soir · demain · après-demain',
            'ce week-end · la semaine prochaine',
            'lundi prochain · dans deux jours',
            'à huit heures · le matin · l’après-midi',
          ],
        },
      },
      {
        check: {
          ask: 'Which sentence says “Tomorrow I’m going to work”?',
          replies: ['Demain, je vais travailler.', 'Demain, je travailler.', 'Demain, je vais travaille.'],
          right: 0,
          why: 'Aller changes (je vais) and the second verb stays in the infinitive: travailler. Je vais travaille and je travailler both break that rule.',
        },
      },
      {
        check: {
          ask: 'Which sentence says “We’re not going to eat tonight”?',
          replies: ['Nous n’allons pas manger ce soir.', 'Nous allons ne pas manger ce soir.', 'Nous ne mangeons pas allons ce soir.'],
          right: 0,
          why: 'Ne … pas goes around aller: nous n’allons pas, then the infinitive manger. Ne becomes n’ before the vowel in allons.',
        },
      },
      { phrase: { text: 'Je vais visiter le musée demain.', say: 'zhuh vay vee-zee-tay luh mew-zay duh-maN', means: 'I’m going to visit the museum tomorrow.' } },
      {
        say: 'Now dates. French says le, then the number, then the month. Months have no capital. Only the first of the month is ordinal: le premier.',
        board: {
          title: 'Dates',
          lines: [
            'janvier · février · mars · avril · mai · juin',
            'juillet · août · septembre · octobre · novembre · décembre',
            'le 14 juillet — le quatorze juillet',
            'le 1er mai — le premier mai',
            'Quelle est la date ? — Aujourd’hui, c’est le 22 avril.',
          ],
        },
      },
      { say: 'To ask the date: quelle est la date ? or, casually, on est le combien ? (on is an everyday we). Answer: c’est le vingt-deux avril.' },
      { phrase: { text: 'Aujourd’hui, c’est le vingt-deux avril.', say: 'oh-zhoor-dwee, seh luh vaN-duh ah-vreel', means: 'Today is April 22.' } },
      { speak: { text: 'C’est le premier mai.', say: 'seh luh pruh-myay meh', means: 'It’s May 1.' } },
      {
        listen: {
          text: 'C’est le trois mars.',
          ask: 'What date did she say?',
          replies: ['March 13', 'March 3', 'May 3'],
          right: 1,
          why: 'Le trois mars is March 3. Treize would be thirteen, and mai is May. Hear the number first, then the month.',
        },
      },
      {
        say: 'Now the part people like most: inviting someone. Here are the phrases to learn, along with a warm yes and a polite no.',
        board: {
          title: 'Invite · accept · refuse',
          lines: [
            'Tu es libre samedi ? — Are you free Saturday?',
            'Ça te dit d’aller au cinéma ? — Do you feel like a movie?',
            'Avec plaisir ! · Bonne idée ! — Gladly! · Good idea!',
            'Désolé(e), je ne suis pas libre. — Sorry, I’m not free.',
            'Rendez-vous à huit heures devant le café.',
          ],
        },
      },
      { say: 'To refuse, add a reason if you can. Désolé, je ne suis pas libre, or désolée if you are a woman. Both are said the same way.' },
      { say: 'Tu es libre ? is informal, for a friend. To a stranger or an elder you would say vous êtes libre ? Same plan, more distance.' },
      { phrase: { text: 'Tu es libre samedi soir ?', say: 'tew eh leebr sahm-dee swahr', means: 'Are you free Saturday night?' } },
      { speak: { text: 'Avec plaisir ! À quelle heure ?', say: 'ah-vehk pleh-zeer. ah kehl uhr', means: 'Gladly! What time?' } },
      {
        lab: {
          title: 'Making plans with Bastien',
          at: 1,
          intro: 'Come and sit at the café table. Bastien has a paper calendar on the wall and an idea for the weekend.',
          steps: [
            { do: 'Read the calendar', see: 'Bastien taps the page: “Aujourd’hui, c’est le douze juin.” June 12. The number comes first, then the month, with no capital letter.' },
            {
              do: 'Listen: “Le concert, c’est le premier juillet.”',
              ask: 'When is the concert?',
              replies: ['June 1', 'July 11', 'July 1'],
              right: 2,
              why: 'Le premier is the first. Only the first of the month is ordinal, so le premier juillet is July 1.',
            },
            { do: 'Hear the invitation', see: 'Bastien: “Tu es libre samedi soir ? Ça te dit d’aller au cinéma ?” He waits, smiling, with a dish towel on his shoulder.' },
            {
              do: 'Reply to the invitation',
              ask: 'Which reply accepts warmly?',
              replies: ['Désolé, je ne suis pas libre.', 'Avec plaisir ! À quelle heure ?', 'Je vais samedi soir libre.'],
              right: 1,
              why: 'Avec plaisir plus a question about time shows you are in. The first reply is a polite refusal, and the third is not French.',
            },
            {
              do: 'Plan tomorrow',
              ask: 'Which sentence says “Tomorrow I’m going to visit the museum”?',
              replies: ['Demain, je visiter le musée.', 'Demain, je vais visité le musée.', 'Demain, je vais visiter le musée.'],
              right: 2,
              why: 'Je vais plus the infinitive visiter. Visité is a past form, and je visiter has no aller at all.',
            },
          ],
          record: 'Write two invitations in French for this week, each with a day and a time, and one polite refusal.',
          after: 'That is how plans start: a question, a date, a time and a place. You can do all four now.',
        },
      },
      { translate: { ask: 'Write in French: I’m going to eat tonight.', accept: ['Je vais manger ce soir.', 'ce soir, je vais manger', 'ce soir je vais manger'], hint: 'Je … manger ce soir.' } },
      { translate: { ask: 'Write in French: It’s July 14.', accept: ['C’est le quatorze juillet.', 'c’est le 14 juillet', 'nous sommes le quatorze juillet', 'nous sommes le 14 juillet', 'on est le quatorze juillet', 'on est le 14 juillet', 'le quatorze juillet', 'le 14 juillet'], hint: 'C’est le … juillet.' } },
      { note: { prompt: 'In your own words: how do you build the near future, and how do you write today’s date in French?', example: 'Aller + infinitive: je vais manger. Date: c’est le + number + month, no capital.' } },
      { pause: 'Des questions ? Any questions about plans, dates or invitations? Ask me — hold V to talk, or type it.' },
    ],
    recap: [
      'Near future: a form of aller + an infinitive. Je vais manger; nous allons visiter; je ne vais pas travailler.',
      'Time words place the plan: ce soir, demain, ce week-end, la semaine prochaine, dans deux jours.',
      'Dates: le + number + month, no capital, and le premier for the first: le quatorze juillet, le premier mai.',
      'Invite with tu es libre … ? Accept with avec plaisir, bonne idée. Refuse with désolé(e), je ne suis pas libre.',
    ],
    words: [
      { term: 'je vais', means: 'I’m going (to)', say: 'zhuh vay' },
      { term: 'nous allons', means: 'we’re going (to)', say: 'noo zah-lohN' },
      { term: 'ce soir', means: 'tonight', say: 'suh swahr' },
      { term: 'demain', means: 'tomorrow', say: 'duh-maN' },
      { term: 'après-demain', means: 'the day after tomorrow', say: 'ah-preh duh-maN' },
      { term: 'la semaine prochaine', means: 'next week', say: 'lah suh-mehn proh-shehn' },
      { term: 'le premier mai', means: 'May 1', say: 'luh pruh-myay meh' },
      { term: 'juillet', means: 'July', say: 'zhwee-yeh' },
      { term: 'août', means: 'August', say: 'oot' },
      { term: 'décembre', means: 'December', say: 'day-sahN-bruh' },
      { term: 'libre', means: 'free', say: 'leebr' },
      { term: 'avec plaisir', means: 'gladly; with pleasure', say: 'ah-vehk pleh-zeer' },
      { term: 'bonne idée', means: 'good idea', say: 'bohn ee-day' },
      { term: 'rendez-vous', means: 'meeting; a set time and place', say: 'rahN-day-voo' },
    ],
    homework: {
      deed: 'Write and say a week of plans in French',
      how: 'Open your calendar for the coming week. Write seven sentences in French, one for each day: Lundi, je vais … . Use aller and an infinitive each time, with a time or a place. Add the date of one event as le + number + month. Then invite a friend (or an imaginary one) to something with Tu es libre … ? and write both the yes and the polite no. Read it all aloud.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'fren103-4',
    title: 'Vouloir, pouvoir, devoir: want, can, must',
    minutes: 13,
    goals: [
      'Conjugate vouloir, pouvoir and devoir in the present',
      'Ask for things and permission politely and say what you must do',
      'Combine them with an infinitive and refuse with ne … pas',
    ],
    steps: [
      {
        say: 'Bonjour! Last lesson of errands. Three small verbs that you will use all day: to want, to be able to, to have to.',
        board: {
          title: 'FREN 103 · Lesson 4: Vouloir, pouvoir, devoir',
          lines: [
            'vouloir — to want',
            'pouvoir — to be able to, can, may',
            'devoir — to have to, must (and to owe)',
          ],
        },
      },
      { say: 'All three are irregular, and all three follow the same pattern. Learn one and the others are easy. Start with vouloir.' },
      {
        say: 'Here is vouloir. Notice that the three singular forms sound alike: veux, veux, veut. The plural forms sound different from them.',
        board: {
          title: 'vouloir — to want',
          lines: [
            'je veux          nous voulons',
            'tu veux          vous voulez',
            'il / elle veut   ils / elles veulent',
          ],
        },
      },
      { say: 'Say them aloud, singular first. Veux, veux, veut: all three are vuh. The ending is something you write, not say.' },
      { phrase: { text: 'Nous voulons un café.', say: 'noo voo-lohN zuhN kah-fay', means: 'We want a coffee.' } },
      { say: 'Careful with tone. Je veux sounds blunt, like a demand. In a shop, use je voudrais, which you know. It is the polite form of vouloir.' },
      {
        say: 'Next, pouvoir. It means can, may and be able to. It follows the same pattern: peux, peux, peut, all said puh.',
        board: {
          title: 'pouvoir — can, may',
          lines: [
            'je peux          nous pouvons',
            'tu peux          vous pouvez',
            'il / elle peut   ils / elles peuvent',
          ],
        },
      },
      { phrase: { text: 'Je peux payer par carte ?', say: 'zhuh puh pay-yay pahr kahrt', means: 'Can I pay by card?' } },
      { speak: { text: 'Pouvez-vous répéter, s’il vous plaît ?', say: 'poo-vay-voo ray-pay-tay, seel voo pleh', means: 'Can you repeat that, please?' } },
      {
        say: 'And devoir: must, have to. Same pattern again: dois, dois, doit in the singular, all said dwah.',
        board: {
          title: 'devoir — must, have to',
          lines: [
            'je dois          nous devons',
            'tu dois          vous devez',
            'il / elle doit   ils / elles doivent',
          ],
        },
      },
      { speak: { text: 'Nous devons prendre le train.', say: 'noo duh-vohN prahNdr luh traN', means: 'We have to take the train.' } },
      { speak: { text: 'Je dois partir.', say: 'zhuh dwah pahr-teer', means: 'I have to leave.' } },
      {
        check: {
          ask: 'Which means “We have to take the train”?',
          replies: ['Nous voulons prendre le train.', 'Nous devons prendre le train.', 'Nous pouvons prendre le train.'],
          right: 1,
          why: 'Devoir is must or have to: nous devons. Voulons is we want, and pouvons is we can. Each changes the meaning.',
        },
      },
      {
        check: {
          ask: 'You are in a shop and want to ask if you may pay by card. Which verb?',
          replies: ['voulons', 'veux', 'peux'],
          right: 2,
          why: 'Asking whether something is possible or allowed is pouvoir: je peux payer par carte ? Veux would be I want, a demand.',
        },
      },
      {
        say: 'The grammar is easy. The conjugated verb comes first, then the infinitive. And ne … pas wraps around the first verb only.',
        board: {
          title: 'The pattern',
          lines: [
            'Je veux partir. — I want to leave.',
            'Je peux entrer ? — May I come in?',
            'Je dois travailler. — I have to work.',
            'Je ne peux pas venir. — I can’t come.',
            'Je ne veux pas partir. — I don’t want to leave.',
          ],
        },
      },
      { say: 'One trap. Je ne dois pas does not mean I don’t have to. It means I must not. Je n’ai pas besoin de is the way to say you don’t have to.' },
      { say: 'And devoir has one more job. With a noun it means to owe. So Je vous dois combien ? is how you ask what you owe. Remember the bakery.' },
      { say: 'A polite request often uses pouvez-vous. Pouvez-vous m’aider, s’il vous plaît ? Can you help me? You will use that one a lot.' },
      { phrase: { text: 'Je vous dois combien ?', say: 'zhuh voo dwah kohN-byaN', means: 'How much do I owe you?' } },
      {
        say: 'Another small word: je veux bien. Despite the veux, it is not a demand. It means gladly, or sure. A friendly yes to an offer.',
      },
      { phrase: { text: 'Je veux bien, merci.', say: 'zhuh vuh byaN, mehr-see', means: 'Yes, gladly, thank you.' } },
      {
        lab: {
          title: 'A bakery visit with can and want',
          at: 2,
          intro: 'Back to the bakery counter. Madame Odile will make you use all three verbs. Take your time.',
          steps: [
            { do: 'Ask politely for a baguette', see: 'You: “Je voudrais une baguette, s’il vous plaît.” She hands it over: “Voilà !” Je voudrais is the polite choice, not je veux.' },
            {
              do: 'She asks: “Vous voulez autre chose ?”',
              ask: 'You would like a croissant too. What do you say?',
              replies: ['Oui, je veux bien. Un croissant, s’il vous plaît.', 'Oui, nous voulons un croissant.', 'Oui, je peux un croissant.'],
              right: 0,
              why: 'Je veux bien is a friendly yes, and then you name the croissant. Nous voulons is we, and je peux needs an infinitive.',
            },
            {
              do: 'Ask whether you can pay by card',
              ask: 'Which question is right?',
              replies: ['Je dois payer par carte ?', 'Je veux payer par carte ?', 'Je peux payer par carte ?'],
              right: 2,
              why: 'You are asking permission, so pouvoir: Je peux payer par carte ? Je dois would be I have to, and je veux sounds like a demand.',
            },
            {
              do: 'Ask what you owe her',
              ask: 'How do you ask what you owe?',
              replies: ['Je vous veux combien ?', 'Je vous dois combien ?', 'Je vous peux combien ?'],
              right: 1,
              why: 'Devoir with a noun or amount means to owe: Je vous dois combien ? The other two are not French.',
            },
            {
              do: 'A friend texts: “Tu peux venir maintenant ?”',
              ask: 'You have to work. What do you answer?',
              replies: ['Non, je dois pas venir.', 'Oui, je ne peux pas.', 'Non, je ne peux pas : je dois travailler.'],
              right: 2,
              why: 'Je ne peux pas, I can’t, plus je dois travailler, I have to work. The ne goes before the first verb and the pas after it.',
            },
          ],
          record: 'Write three sentences in French about today: one thing you want, one you can, one you must do.',
          after: 'Three verbs, one pattern. With these you can ask, offer, accept and refuse, which is most of what a day needs.',
        },
      },
      { translate: { ask: 'Write in French: I can’t come tomorrow.', accept: ['Je ne peux pas venir demain.', 'demain, je ne peux pas venir', 'demain je ne peux pas venir', 'je peux pas venir demain'], hint: 'Je ne … pas venir demain.' } },
      { translate: { ask: 'Write in French: We have to leave.', accept: ['Nous devons partir.', 'on doit partir'], hint: 'Nous … partir.' } },
      {
        listen: {
          text: 'Vous pouvez parler plus lentement ?',
          ask: 'What did she ask?',
          replies: ['Do you want to talk more slowly?', 'Can you speak more slowly?', 'Do you have to speak slowly?'],
          right: 1,
          why: 'Pouvez is can: Can you speak more slowly? Lentement is slowly. It is a useful sentence to keep ready.',
        },
      },
      { note: { prompt: 'In your own words: when would you use je voudrais, je veux bien and je peux? Give one example of each.', example: 'Je voudrais un café (ordering). Je veux bien (accepting an offer). Je peux payer par carte ? (asking permission).' } },
      { pause: 'Des questions ? Any questions about vouloir, pouvoir or devoir? Ask me — hold V to talk, or type it.' },
    ],
    recap: [
      'vouloir (veux, veut, voulons, voulez, veulent), pouvoir (peux, peut, pouvons, pouvez, peuvent), devoir (dois, doit, devons, devez, doivent).',
      'The first verb is conjugated, the second is an infinitive: Je dois partir. Ne … pas goes around the first.',
      'In shops, je voudrais is polite; je veux is blunt. Je veux bien means gladly. Je peux … ? asks permission.',
      'Devoir also means to owe: Je vous dois combien ? And je ne dois pas means I must not.',
    ],
    words: [
      { term: 'vouloir', means: 'to want', say: 'voo-lwahr' },
      { term: 'pouvoir', means: 'to be able to; can; may', say: 'poo-vwahr' },
      { term: 'devoir', means: 'to have to; to owe', say: 'duh-vwahr' },
      { term: 'je veux', means: 'I want', say: 'zhuh vuh' },
      { term: 'je veux bien', means: 'gladly; sure', say: 'zhuh vuh byaN' },
      { term: 'je peux', means: 'I can; may I', say: 'zhuh puh' },
      { term: 'vous pouvez', means: 'you can', say: 'voo poo-vay' },
      { term: 'je dois', means: 'I have to; I must', say: 'zhuh dwah' },
      { term: 'nous devons', means: 'we have to', say: 'noo duh-vohN' },
      { term: 'je vous dois combien ?', means: 'how much do I owe you?', say: 'zhuh voo dwah kohN-byaN' },
      { term: 'partir', means: 'to leave', say: 'pahr-teer' },
      { term: 'venir', means: 'to come', say: 'vuh-neer' },
      { term: 'maintenant', means: 'now', say: 'maNt-nahN' },
      { term: 'plus lentement', means: 'more slowly', say: 'plew lahNt-mahN' },
    ],
    homework: {
      deed: 'Run a pretend day of errands in French, out loud',
      how: 'Plan five errands (bakery, post office, pharmacy and so on). For each, write one line in French using a different verb: je voudrais, je peux, je dois, je veux bien, je ne peux pas. Add a price, a place and a time wherever you can. Then act the day out loud from start to finish, as if every stop were real. Record yourself if you can and listen back.',
    },
  },
];

export const EXAM = [
  {
    ask: 'At a bakery, you want a kilo of cheese. Which is correct?',
    replies: ['un kilo du fromage', 'un kilo de fromage', 'un kilo des fromage', 'un kilo le fromage'],
    right: 1,
    why: 'After a quantity word the partitive is just de: un kilo de fromage. Du would be used without a quantity: du fromage.',
  },
  {
    ask: 'The baker says “Ça fait trois euros cinquante.” What does she want?',
    replies: ['€3.15', '€13.50', '€3.50', '€5.30'],
    right: 2,
    why: 'Trois euros cinquante is 3,50 €: three euros, then fifty centimes. Quinze would be fifteen.',
  },
  {
    ask: 'Which is the right way to say 250 grams?',
    replies: ['deux cents cinquante grammes', 'deux cent cinquante grammes', 'deux cents grammes cinquante', 'deux-cent cinquante grammes'],
    right: 1,
    why: 'Another number follows cent, so it takes no s: deux cent cinquante. Cents with an s is only for round hundreds like deux cents.',
  },
  {
    ask: 'You are asking a stranger where the post office is. What do you say?',
    replies: ['Poste ?', 'Je veux la poste.', 'Où va la poste ?', 'Excusez-moi, où est la poste, s’il vous plaît ?'],
    right: 3,
    why: 'Start with excusez-moi, ask où est, and add s’il vous plaît. The other replies are abrupt or not a question about where it is.',
  },
  {
    ask: 'Which sentence is right? “I’m going to the park.”',
    replies: ['Je vais à le parc.', 'Je vais au parc.', 'Je vais du parc.', 'Je vais à la parc.'],
    right: 1,
    why: 'À plus le becomes au: je vais au parc. À le is never written, and parc is masculine, so à la is wrong too.',
  },
  {
    ask: 'At the bakery you want to ask how much you owe. Which sentence is right?',
    replies: ['Je vous veux combien ?', 'Je vous peux combien ?', 'Je vous dois combien ?', 'Je vous voudrais combien ?'],
    right: 2,
    why: 'Devoir with an amount means to owe: Je vous dois combien ? Vouloir and pouvoir cannot take combien this way, and je voudrais needs a thing to ask for.',
  },
  {
    ask: 'Which sentence means “Tonight I’m going to work”?',
    replies: ['Ce soir, je vais travailler.', 'Ce soir, je travaille vais.', 'Ce soir, je vais travaillé.', 'Ce soir, je travailler.'],
    right: 0,
    why: 'Je vais plus the infinitive travailler. Travaillé is a past form, and the other versions break the rule: aller changes, the second verb stays infinitive.',
  },
  {
    ask: 'How do you say “May 1” in French?',
    replies: ['c’est le un mai', 'c’est le mai un', 'c’est le premier mai', 'c’est le premier de mai'],
    right: 2,
    why: 'Only the first of the month uses the ordinal: le premier mai. Months have no capital letter, and de is not used.',
  },
  {
    ask: 'A friend says “Tu es libre samedi ?” You want to say yes. Which reply fits?',
    replies: ['Désolé, je ne suis pas libre.', 'Je vais samedi libre.', 'Je dois samedi.', 'Avec plaisir ! À quelle heure ?'],
    right: 3,
    why: 'Avec plaisir accepts warmly, and asking the time moves the plan along. The first reply is a refusal.',
  },
  {
    ask: 'You cannot come tomorrow because you must work. Which sentence says it best?',
    replies: ['Je ne peux pas venir : je dois travailler.', 'Je peux pas venir : je veux travailler.', 'Je ne dois pas venir : je peux travailler.', 'Je ne veux pas venir : je dois pas travailler.'],
    right: 0,
    why: 'Je ne peux pas is can’t, and je dois travailler is have to work. The other versions swap the meanings of vouloir, pouvoir and devoir.',
  },
];
