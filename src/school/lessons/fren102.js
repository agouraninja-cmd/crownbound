// FREN 102 — Everyday Life. Professor Gaspard Beauchêne, the Café Room, the French
// House (Manytongues, the Language Campus). The room speaks fr-FR.
// The second French class: your family with avoir, le/la/les and mon/ma/mes;
// ordering at a café with je voudrais, un, une and du; the time, the days and
// the week; and the present tense of -er verbs (with aller and faire) for a
// daily routine. The stations: the demonstration table (0), the café table with
// Bastien the waiter (1), the bakery counter with Madame Odile (2).
//
// Pronunciation lines ("say") follow FREN 101: lower case with hyphens between
// syllables (French has no stress to capitalize), a capital N after a vowel for
// a nasal vowel (ahN, ohN, aN, uhN), "ew" for the French u, "uh" for the vowel
// of "deux", "zh" for the j of "bonjour". The shape of all of it is in ./index.js.

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'fren102-1',
    title: 'Ma famille: avoir, le and la, mon and ma',
    minutes: 14,
    goals: [
      'Use the six forms of avoir to say what you have, and your age',
      'Choose le, la, l’ or les, and mon, ma or mes, for the family',
      'Say you do not have something with ne … pas de',
    ],
    steps: [
      {
        say: 'Bonjour! Welcome back. Last time you said who you are. Today you talk about the people closest to you: your family.',
        board: {
          title: 'FREN 102 · Lesson 1: Ma famille',
          lines: [
            'Avoir: to have, in six forms',
            'The family: mère, père, frère, sœur…',
            'Le, la, l’, les: the, with gender',
            'Mon, ma, mes: my · Je n’ai pas de…',
          ],
        },
      },
      {
        say: 'First, the second most important verb in French. Être is to be. Avoir is to have. It is irregular, so learn the six forms by heart.',
        board: {
          title: 'avoir — to have',
          lines: [
            'j’ai (zhay)                nous avons (noo zah-vohN)',
            'tu as (tew ah)             vous avez (voo zah-vay)',
            'il / elle / on a (ah)      ils / elles ont (eel zohN)',
            'J’ai vingt ans. = I’m 20. (age uses avoir)',
            'Silent s of nous, vous, ils links to a vowel: liaison',
          ],
        },
      },
      { phrase: { text: 'j’ai, tu as, il a', say: 'zhay, tew ah, eel ah', means: 'I have, you have, he has' } },
      { speak: { text: 'nous avons, vous avez, ils ont', say: 'noo zah-vohN, voo zah-vay, eel zohN', means: 'we have, you have, they have' } },
      { say: 'In English you are twenty. In French you have twenty years: j’ai vingt ans. Ask it with tu as quel âge ? How old are you?' },
      { phrase: { text: 'J’ai vingt ans.', say: 'zhay vaN tahN', means: 'I’m twenty years old.' } },
      {
        say: 'Now the family. Every French noun is masculine or feminine, and the little word before it shows which. You learn the noun with its word.',
        board: {
          title: 'La famille',
          lines: [
            'le père (pehr) · la mère (mehr) · les parents (pah-rahN)',
            'le frère (frehr) · la sœur (suhr) · les enfants',
            'le fils (fees) · la fille (feey)',
            'le grand-père · la grand-mère',
            'le mari · la femme (fahm) · le chien · le chat',
          ],
        },
      },
      { say: 'Beware: les parents usually means your mother and father, not your relatives. For the wider family, say la famille.' },
      { phrase: { text: 'la mère, le père, les parents', say: 'lah mehr, luh pehr, lay pah-rahN', means: 'the mother, the father, the parents' } },
      { speak: { text: 'le frère, la sœur', say: 'luh frehr, lah suhr', means: 'the brother, the sister' } },
      {
        say: 'The word for the is le with a masculine noun, la with a feminine one, and les with any plural. Before a vowel, le and la shrink to l’.',
        board: {
          title: 'The, and my',
          lines: [
            'le frère · la sœur · l’enfant · les parents',
            'mon frère · ma sœur · mes parents',
            'ton / ta / tes = your (tu)    son / sa / ses = his, her',
            'mon amie, mon école: ma becomes mon before a vowel',
          ],
        },
      },
      { say: 'Mon, ma and mes agree with the thing owned, not the owner. A boy says ma sœur because sœur is feminine. And son père can be his father or her father.' },
      {
        check: {
          ask: 'Léa is talking about her mother. Which sentence is right?',
          replies: ['Mon mère est ici.', 'Ma mère est ici.', 'Mes mère est ici.'],
          right: 1,
          why: 'Mère is feminine and singular, so it takes ma. A woman talking about her mother says ma mère, and so does a man.',
        },
      },
      { say: 'To point someone out, say voici, here is, or c’est, this is: voici mon père, c’est ma sœur. The family photo is a good place to practice.' },
      { phrase: { text: 'J’ai un frère et deux sœurs.', say: 'zhay uhN frehr ay duh suhr', means: 'I have a brother and two sisters.' } },
      { say: 'Un and une mean a, and des means some. You use them for things you can count. Next lesson uses them for a coffee and a croissant.' },
      {
        say: 'To say you do not have something, wrap the verb in ne and pas. And watch the little word after: un, une and des all turn into de.',
        board: {
          title: 'Je n’ai pas de…',
          lines: [
            'J’ai une sœur. → Je n’ai pas de sœur.',
            'J’ai des enfants. → Je n’ai pas d’enfants.',
            'ne … pas goes round the verb: je n’ai pas',
            'Je suis fils unique / fille unique = I’m an only child',
          ],
        },
      },
      { say: 'Brothers and sisters together are les frères et sœurs. Ask a new friend: tu as des frères et sœurs ? Everyday French has no single word for siblings.' },
      {
        check: {
          ask: 'Complete: “Elle n’a pas ___ enfants.”',
          replies: ['des', 'd’', 'de la'],
          right: 1,
          why: 'After ne … pas, des turns into de, and before a vowel it is d’: elle n’a pas d’enfants. Des and de la would not follow the rule.',
        },
      },
      { speak: { text: 'Je n’ai pas de frère.', say: 'zhuh nay pah duh frehr', means: 'I don’t have a brother.' } },
      {
        lab: {
          title: 'The family tree on the table',
          at: 0,
          intro: 'Come over to the demonstration table. A family tree is painted on a scroll: Julien, Claire, their children Marc and Léa, and Hélène, Julien’s mother.',
          steps: [
            { do: 'Read the tree', see: 'Julien is the father, Claire the mother. Their children are Marc and Léa. Hélène is Julien’s mother, so she is Marc and Léa’s grandmother.' },
            {
              do: 'Léa points at Marc',
              ask: 'Léa says “C’est ___ frère.” Which word fits?',
              replies: ['mon', 'ma', 'mes'],
              right: 0,
              why: 'Frère is masculine and singular, so Léa says mon frère. It does not matter that Léa is a girl: the word follows frère.',
            },
            {
              do: 'Marc points at Hélène',
              ask: 'Marc says “Voilà ___ grand-mère.” Which word fits?',
              replies: ['ma', 'mon', 'son'],
              right: 0,
              why: 'Grand-mère is feminine, and Hélène is Marc’s own grandmother, so he says ma grand-mère. Son or sa would mean someone else’s.',
            },
            {
              do: 'Julien says he has no sister',
              ask: 'Which is right: “Je n’ai pas ___ sœur.”',
              replies: ['une', 'de', 'des'],
              right: 1,
              why: 'After ne … pas, une turns into de: je n’ai pas de sœur. Before a vowel it would be d’.',
            },
          ],
          record: 'Draw your own family in three or four lines. Write each person with mon or ma and le or la, in French.',
          after: 'A family in French is just a few nouns, two articles and avoir. You can describe your own now.',
        },
      },
      {
        listen: {
          text: 'J’ai deux frères et une sœur.',
          ask: 'What did you hear?',
          replies: ['I have two brothers and one sister.', 'I have one brother and two sisters.', 'I have no brothers or sisters.'],
          right: 0,
          why: 'Deux frères is two brothers, and une sœur is one sister. Mind the order of the numbers.',
        },
      },
      { translate: { ask: 'Write in French: I have a sister.', accept: ['J’ai une sœur.'], hint: 'J’ai … sœur.' } },
      { translate: { ask: 'Write in French: my father', accept: ['mon père'], hint: 'Père is masculine.' } },
      { translate: { ask: 'Write in French: We have two children.', accept: ['Nous avons deux enfants.', 'on a deux enfants'], hint: 'Nous … deux enfants.' } },
      {
        explain: {
          ask: 'Explain how you choose between mon, ma and mes, and what changes before a vowel.',
          look: ['gender', 'plural', 'vowel'],
          model: 'Mon is for a masculine singular noun, ma for a feminine singular one, and mes for any plural. Before a vowel sound, ma becomes mon: mon amie.',
        },
      },
      { pause: 'Des questions ? Any questions about avoir or about mon, ma and mes? Ask me — hold V to talk, or type it.' },
      { say: 'Say your family aloud tonight, to a mirror or a friend. The nouns come back fast when they have someone’s face on them.' },
    ],
    recap: [
      'avoir: j’ai, tu as, il/elle/on a, nous avons, vous avez, ils/elles ont. Age: j’ai vingt ans.',
      'Le, la, l’ and les mean the. Mon, ma, mes mean my and follow the thing owned. Ma becomes mon before a vowel.',
      'La famille: la mère, le père, le frère, la sœur, le fils, la fille, les parents, les enfants, la grand-mère, le grand-père.',
      'After ne … pas, un, une and des turn into de: je n’ai pas de frère.',
    ],
    words: [
      { term: 'la mère', means: 'the mother', say: 'lah mehr' },
      { term: 'le père', means: 'the father', say: 'luh pehr' },
      { term: 'les parents', means: 'the parents', say: 'lay pah-rahN' },
      { term: 'le frère', means: 'the brother', say: 'luh frehr' },
      { term: 'la sœur', means: 'the sister', say: 'lah suhr' },
      { term: 'le fils', means: 'the son', say: 'luh fees' },
      { term: 'la fille', means: 'the daughter; the girl', say: 'lah feey' },
      { term: 'les enfants', means: 'the children', say: 'lay zahN-fahN' },
      { term: 'la grand-mère', means: 'the grandmother', say: 'lah grahN-mehr' },
      { term: 'le mari', means: 'the husband', say: 'luh mah-ree' },
      { term: 'la femme', means: 'the wife; the woman', say: 'lah fahm' },
      { term: 'j’ai', means: 'I have', say: 'zhay' },
      { term: 'mon, ma, mes', means: 'my', say: 'mohN, mah, may' },
    ],
    homework: {
      deed: 'Describe your family in 8 French sentences, aloud and in writing',
      how: 'Write eight sentences about your family: how many brothers and sisters you have (or none, with pas de), your parents’ first names with mon or ma, one grandparent, one pet, and one person’s age with avoir. Check every gender against a dictionary such as WordReference. Read them aloud twice. If you can, say them to a friend or record them.',
      link: 'https://www.wordreference.com/fren/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'fren102-2',
    title: 'Au café: je voudrais, un, une and du',
    minutes: 14,
    goals: [
      'Order a drink and a bite politely with je voudrais',
      'Choose un, une, des, du, de la or de l’ for what you ask for',
      'Ask for the check and understand the answer',
    ],
    steps: [
      {
        say: 'Bonjour! Today we go to a French café. You will order, you will be polite, and you will understand what Bastien says back.',
        board: {
          title: 'FREN 102 · Lesson 2: Au café',
          lines: [
            'Je voudrais… the polite way to ask',
            'Un, une, des: a, an, some (things you count)',
            'Du, de la, de l’: some (things you do not count)',
            'L’addition, s’il vous plaît',
          ],
        },
      },
      { say: 'In a French café, “I want” is too blunt. Je veux sounds blunt, like a demand. The polite word is je voudrais: I would like. Learn it as one chunk.' },
      { phrase: { text: 'Je voudrais un café, s’il vous plaît.', say: 'zhuh voo-dreh uhN kah-fay, seel voo pleh', means: 'I’d like a coffee, please.' } },
      {
        say: 'And what is on the menu? Note that un café in France is a small strong espresso. For a big milky one, ask for a café crème.',
        board: {
          title: 'Au café',
          lines: [
            'un café · un café crème · un thé · un chocolat chaud',
            'un jus d’orange · un croissant · un sandwich',
            'une baguette · une crêpe · une tarte · une limonade',
            'du pain · du fromage · du lait · du sucre',
            'de la confiture · de l’eau',
          ],
        },
      },
      { phrase: { text: 'un thé, un croissant, une crêpe', say: 'uhN tay, uhN krwah-sahN, ewn krehp', means: 'a tea, a croissant, a crêpe' } },
      { speak: { text: 'un café crème, une baguette', say: 'uhN kah-fay krehm, ewn bah-geht', means: 'a milky coffee, a baguette' } },
      {
        say: 'You need the word for a, and it has two forms. Un goes with masculine nouns, une with feminine ones, and des means some, with plurals.',
        board: {
          title: 'a / an / some',
          lines: [
            'un café, un croissant (masculine)',
            'une baguette, une crêpe (feminine)',
            'des croissants (some, plural)',
            'You can count them: one coffee, two crêpes',
          ],
        },
      },
      { say: 'Now the tricky part: things you do not count. Bread, water, jam and cheese come as a mass, not as units. French says “some” with du, de la or de l’.' },
      {
        say: 'Du goes with a masculine mass, de la with a feminine one, and de l’ with a vowel. Think: some bread, some jam, some water.',
        board: {
          title: 'some: du / de la / de l’',
          lines: [
            'du pain (masculine)',
            'de la confiture (feminine)',
            'de l’eau (before a vowel)',
            'des croissants (plural things)',
          ],
        },
      },
      { phrase: { text: 'Je voudrais du pain et de la confiture.', say: 'zhuh voo-dreh dew paN ay duh lah kohN-fee-tewr', means: 'I’d like some bread and some jam.' } },
      { speak: { text: 'Je voudrais de l’eau, s’il vous plaît.', say: 'zhuh voo-dreh duh loh, seel voo pleh', means: 'I’d like some water, please.' } },
      {
        check: {
          ask: 'You want some cheese, which you do not count. Which sentence is right?',
          replies: ['Je voudrais un fromage.', 'Je voudrais du fromage.', 'Je voudrais de la fromage.'],
          right: 1,
          why: 'Fromage is masculine, and here it is a mass, so du fromage is the pattern. De la would need a feminine noun.',
        },
      },
      { say: 'And say merci each time Bastien sets something down. Small thanks are part of every service in France, and a waiter notices.' },
      { say: 'You will also hear je prends, I’ll have, as an order: je prends un café. It is common and perfectly polite. Je voudrais is the safe one.' },
      {
        check: {
          ask: 'You want one tart, la tarte. Which sentence is right?',
          replies: ['Je voudrais un tarte.', 'Je voudrais une tarte.', 'Je voudrais du tarte.'],
          right: 1,
          why: 'Tarte is feminine and you are counting one, so une tarte. Un is masculine, and du is for a mass.',
        },
      },
      { say: 'In a restaurant, tap water is usually free with a meal. Ask for it plainly: une carafe d’eau, s’il vous plaît. A bottle costs extra.' },
      { say: 'In France the service is included in the bill by law. A tip is optional: a few coins left on the table for good service.' },
      { say: 'Cafés let you sit as long as you like, and nobody brings the check until you ask. That is why l’addition, s’il vous plaît is so useful.' },
      {
        lab: {
          title: 'Ordering from Bastien',
          at: 1,
          intro: 'Come over to the café table. Bastien has his pad out. Order something to drink and a bite to eat, politely.',
          steps: [
            { do: 'Sit down and say bonjour', see: 'Bastien greets you: “Bonjour ! Vous désirez ?” That means: what would you like?' },
            {
              do: 'Order a coffee',
              ask: 'How do you order a coffee politely?',
              replies: ['Je veux un café !', 'Je voudrais un café, s’il vous plaît.', 'Je voudrais café.'],
              right: 1,
              why: 'Je voudrais is the polite form, un goes before café, and s’il vous plaît finishes it. Je veux is blunt, and café needs its article.',
            },
            { do: 'Wait for the question', see: 'Bastien writes it down and asks: “Et avec ça ?” That means: anything with that? It is how a waiter asks if you want more.' },
            {
              do: 'Add some bread',
              ask: 'You want bread. What do you say?',
              replies: ['Je voudrais du pain.', 'Je voudrais un pain.', 'Je voudrais de pain.'],
              right: 0,
              why: 'Bread you eat as a mass is du pain. “Un pain” means one whole loaf, and de pain with no article is not French.',
            },
            { do: 'Ask for the check', see: 'You say “L’addition, s’il vous plaît.” Bastien brings the bill: “Ça fait quatre euros cinquante.” You count out four euros and fifty cents, using your numbers.' },
          ],
          record: 'Write the whole order you made, in French, from bonjour to merci. Then write one more with different food.',
          after: 'Polite, clear and correct. That is a real café order, and the first French most visitors need.',
        },
      },
      {
        listen: {
          text: 'Je voudrais une crêpe et de l’eau.',
          ask: 'What does this person want?',
          replies: ['A coffee and a croissant', 'A crêpe and some water', 'A tea and some bread'],
          right: 1,
          why: 'Une crêpe is a crêpe, and de l’eau is some water. Listen for une and de l’.',
        },
      },
      { phrase: { text: 'L’addition, s’il vous plaît.', say: 'lah-dee-syohN, seel voo pleh', means: 'The check, please.' } },
      { speak: { text: 'C’est combien ?', say: 'seh kohN-byaN', means: 'How much is it?' } },
      { translate: { ask: 'Write in French: I would like a tea, please.', accept: ['Je voudrais un thé, s’il vous plaît.', 's’il vous plaît, je voudrais un thé'], hint: 'Je voudrais un …' } },
      { translate: { ask: 'Write in French: some bread', accept: ['du pain'], hint: 'Pain is masculine.' } },
      {
        note: {
          prompt: 'Write the order you would make at a café this morning, in French, with at least three things, using un, une or du.',
          example: 'Bonjour. Je voudrais un café et un croissant. Merci.',
        },
      },
      { pause: 'Des questions ? Any questions about un, une and du? Ask me — hold V to talk, or type it.' },
      { say: 'If you forget which article, remember the others will forgive you. A smile, a bonjour and a s’il vous plaît cover a lot of grammar.' },
    ],
    recap: [
      'Je voudrais, “I would like,” is the polite way to order. Je veux is blunt.',
      'Un and une mean a, and des means some, for things you can count: un café, une crêpe, des croissants.',
      'Du, de la and de l’ mean some, for a mass: du pain, de la confiture, de l’eau.',
      'At the end: l’addition, s’il vous plaît. A waiter says vous désirez ? and et avec ça ?',
    ],
    words: [
      { term: 'je voudrais', means: 'I would like', say: 'zhuh voo-dreh' },
      { term: 'un café', means: 'a coffee (espresso)', say: 'uhN kah-fay' },
      { term: 'un thé', means: 'a tea', say: 'uhN tay' },
      { term: 'un croissant', means: 'a croissant', say: 'uhN krwah-sahN' },
      { term: 'une baguette', means: 'a baguette', say: 'ewn bah-geht' },
      { term: 'une crêpe', means: 'a crêpe', say: 'ewn krehp' },
      { term: 'du pain', means: 'some bread', say: 'dew paN' },
      { term: 'du fromage', means: 'some cheese', say: 'dew froh-mahzh' },
      { term: 'de la confiture', means: 'some jam', say: 'duh lah kohN-fee-tewr' },
      { term: 'de l’eau', means: 'some water', say: 'duh loh' },
      { term: 'l’addition', means: 'the check', say: 'lah-dee-syohN' },
      { term: 'et avec ça ?', means: 'anything else?', say: 'ay ah-vehk sah' },
      { term: 'c’est combien ?', means: 'how much is it?', say: 'seh kohN-byaN' },
    ],
    homework: {
      deed: 'Order a French café meal aloud, with a menu and a price',
      how: 'Find a real French café menu online (search “menu café Paris”). Write the order you would make for breakfast: a drink with un or une, a bite with du or un, and the check. Say the whole conversation aloud with both roles: waiter and you. Then say it again to a friend or into a voice memo and listen for the nasal vowels.',
      link: 'https://www.wordreference.com/fren/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'fren102-3',
    title: 'Quelle heure est-il? Time, days and the week',
    minutes: 14,
    goals: [
      'Ask and tell the time, on the hour and in between',
      'Read a 24-hour time, as on a train board',
      'Name the days and say when something happens',
    ],
    steps: [
      {
        say: 'Bonjour! Today you learn to tell time. You will need it for every meeting, every train and every bakery’s opening hours.',
        board: {
          title: 'FREN 102 · Lesson 3: Quelle heure est-il ?',
          lines: [
            'Il est… heures: the hour',
            'Et quart, et demie, moins le quart',
            'The 24-hour clock: quatorze heures',
            'The days of the week',
          ],
        },
      },
      {
        say: 'To ask the time, say quelle heure est-il. To answer, say il est, then the hour, then the word heures. One word, heure, just like hour.',
        board: {
          title: 'Quelle heure est-il ?',
          lines: [
            'Quelle heure est-il ? = What time is it?',
            'Il est une heure. = It’s one o’clock. (une heure)',
            'Il est trois heures. · Il est huit heures.',
            'Il est midi (noon) · Il est minuit (midnight)',
            'The s of trois, deux, six, dix links: trwah zuhr',
          ],
        },
      },
      { phrase: { text: 'Quelle heure est-il ?', say: 'kehl uhr eh-teel', means: 'What time is it?' } },
      { phrase: { text: 'Il est trois heures.', say: 'eel eh trwah zuhr', means: 'It’s three o’clock.' } },
      { speak: { text: 'Il est midi.', say: 'eel eh mee-dee', means: 'It’s noon.' } },
      {
        say: 'After the hour, add the minutes. A quarter past is et quart. Half past is et demie. And a quarter to is moins le quart, minus the quarter.',
        board: {
          title: 'Past and to the hour',
          lines: [
            '3:15 trois heures et quart',
            '3:30 trois heures et demie',
            '3:45 quatre heures moins le quart',
            '3:10 trois heures dix · 3:50 quatre heures moins dix',
            'Midi et demi, minuit et demi: demi without the e',
          ],
        },
      },
      { say: 'After half past, French usually counts toward the next hour: four o’clock minus ten, more often than fifty past three. A new route, like 70 and 80.' },
      { phrase: { text: 'Il est huit heures et quart.', say: 'eel eh wee-tuhr ay kahr', means: 'It’s a quarter past eight.' } },
      { speak: { text: 'Il est neuf heures moins le quart.', say: 'eel eh nuh-vuhr mwaN luh kahr', means: 'It’s a quarter to nine.' } },
      {
        check: {
          ask: 'The clock shows 6:30. What do you say?',
          replies: ['Il est six heures et quart.', 'Il est six heures et demie.', 'Il est sept heures moins le quart.'],
          right: 1,
          why: 'Half past is et demie: six heures et demie. Et quart is quarter past, and moins le quart is quarter to the next hour.',
        },
      },
      { say: 'Only one o’clock is singular: il est une heure, but il est deux heures, trois heures and so on. And heure takes an s from two on.' },
      { say: 'To say at what time, use à. À huit heures is at eight o’clock. A quelle heure ? is the question: at what time?' },
      { say: 'French writes times with an h for heures: 8 h 30, or 8:30. A shop sign saying ouvert de 9 h à 19 h means open from nine to seven in the evening.' },
      {
        lab: {
          title: 'The brass clock',
          at: 0,
          intro: 'Come over to the demonstration table. I have a brass clock whose hands I can move. Tell me the time each time I set it.',
          steps: [
            { do: 'Set it to 3:00', see: 'The minute hand points straight up at the 12 and the hour hand at the 3. You say “Il est trois heures.” Easy.' },
            {
              do: 'Set it to 3:15',
              ask: 'What time is it?',
              replies: ['Il est trois heures et quart.', 'Il est quatre heures moins le quart.', 'Il est trois heures et demie.'],
              right: 0,
              why: 'The minute hand is on the 3, a quarter of the way round. Quarter past three is trois heures et quart.',
            },
            {
              do: 'Set it to 7:45',
              ask: 'What time is it?',
              replies: ['Il est sept heures et quart.', 'Il est huit heures moins le quart.', 'Il est sept heures et demie.'],
              right: 1,
              why: 'The minute hand is on the 9, a quarter to the hour. French counts to eight: huit heures moins le quart.',
            },
            { do: 'Read the train board', see: 'A card shows 17 h 45. In France, schedules use the 24-hour clock: dix-sept heures quarante-cinq. Take away twelve and you have 5:45 in the evening.' },
            {
              do: 'Read the next card: 14 h 30',
              ask: 'What time is that in an everyday way?',
              replies: ['2:30 in the afternoon', '4:30 in the afternoon', '2:30 at night'],
              right: 0,
              why: '14 minus 12 is 2, and 30 is half past. So 2:30 p.m., deux heures et demie de l’après-midi.',
            },
          ],
          record: 'Write three times from your own day, in French, in both ways: everyday and 24-hour.',
          after: 'Everyday speech uses the 12-hour clock, and trains and offices use the 24-hour one. Now you can read both.',
        },
      },
      {
        say: 'To avoid mixing morning and night, add the part of day: du matin, de l’après-midi or du soir. Trois heures de l’après-midi is 3 p.m.',
        board: {
          title: 'Parts of the day, and 24 hours',
          lines: [
            'le matin · l’après-midi · le soir · la nuit',
            '8 h du matin · 3 h de l’après-midi · 10 h du soir',
            '24-hour: 14 h 30 = quatorze heures trente',
            '20 h 10 = vingt heures dix = 8:10 p.m.',
            'Subtract 12 for the everyday clock',
          ],
        },
      },
      {
        say: 'The days of the week. They are not capitalized in French, and French calendars start the week on Monday, not on Sunday.',
        board: {
          title: 'Les jours de la semaine',
          lines: [
            'lundi (luhN-dee) · mardi (mahr-dee)',
            'mercredi (mehr-kruh-dee) · jeudi (zhuh-dee)',
            'vendredi (vahN-druh-dee)',
            'samedi (sahm-dee) · dimanche (dee-mahNsh)',
            'le week-end · la semaine (lah suh-mehn)',
          ],
        },
      },
      { phrase: { text: 'lundi, mardi, mercredi', say: 'luhN-dee, mahr-dee, mehr-kruh-dee', means: 'Monday, Tuesday, Wednesday' } },
      { speak: { text: 'jeudi, vendredi, samedi, dimanche', say: 'zhuh-dee, vahN-druh-dee, sahm-dee, dee-mahNsh', means: 'Thursday, Friday, Saturday, Sunday' } },
      {
        say: 'A small word changes everything. Lundi alone means this coming Monday. Le lundi, with le, means every Monday: it is a habit.',
        board: {
          title: 'When? Today, tomorrow, every week',
          lines: [
            'aujourd’hui = today · demain = tomorrow · hier = yesterday',
            'Aujourd’hui, c’est jeudi. = Today is Thursday.',
            'Lundi, je travaille. = On Monday (this one), I work.',
            'Le lundi, je travaille. = On Mondays, I work.',
          ],
        },
      },
      {
        check: {
          ask: 'What does “Le samedi, je regarde un film” tell you?',
          replies: ['Every Saturday I watch a film.', 'This coming Saturday I will watch a film.', 'Last Saturday I watched a film.'],
          right: 0,
          why: 'Le samedi, with le, is a habit: on Saturdays, every Saturday. For one coming Saturday you would drop le: samedi, …',
        },
      },
      {
        listen: {
          text: 'Il est deux heures et demie.',
          ask: 'What time did you hear?',
          replies: ['2:15', '2:30', '1:30'],
          right: 1,
          why: 'Deux heures et demie is half past two: 2:30. Et quart would be 2:15.',
        },
      },
      { translate: { ask: 'Write in French: It is two o’clock.', accept: ['Il est deux heures.', 'il est 2 heures'], hint: 'Il est deux …' } },
      { translate: { ask: 'Write in French: Today is Friday.', accept: ['Aujourd’hui, c’est vendredi.', 'aujourd’hui c’est vendredi', 'c’est vendredi aujourd’hui', 'aujourd’hui, nous sommes vendredi', 'aujourd’hui, on est vendredi'], hint: 'Aujourd’hui, c’est …' } },
      {
        explain: {
          ask: 'Explain the difference between “lundi” and “le lundi,” and how you say half past the hour.',
          look: ['every', 'habit', 'demie'],
          model: 'Lundi alone is one Monday, the coming one. Le lundi is every Monday, a habit. Half past the hour is et demie: trois heures et demie.',
        },
      },
      { pause: 'Des questions ? Any questions about telling the time or the days? Ask me — hold V to talk, or type it.' },
      { say: 'And to ask when something happens: à quelle heure est le cours ? À neuf heures. At what time is the class? At nine o’clock.' },
      { say: 'Try this tonight: every time you glance at a clock, say the time in French. By Friday it will be automatic.' },
    ],
    recap: [
      'Quelle heure est-il ? Il est trois heures. Une heure is singular. Midi and minuit are noon and midnight.',
      'Et quart, et demie, moins le quart, moins dix: after half past, count to the next hour.',
      '24-hour clock for trains and schedules: 14 h 30 = quatorze heures trente. Subtract 12 for everyday time.',
      'Days: lundi to dimanche, lower case, week starts Monday. Lundi = this Monday; le lundi = every Monday.',
    ],
    words: [
      { term: 'quelle heure est-il ?', means: 'what time is it?', say: 'kehl uhr eh-teel' },
      { term: 'il est trois heures', means: 'it’s three o’clock', say: 'eel eh trwah zuhr' },
      { term: 'midi', means: 'noon', say: 'mee-dee' },
      { term: 'minuit', means: 'midnight', say: 'mee-nwee' },
      { term: 'et quart', means: 'quarter past', say: 'ay kahr' },
      { term: 'et demie', means: 'half past', say: 'ay duh-mee' },
      { term: 'moins le quart', means: 'quarter to', say: 'mwaN luh kahr' },
      { term: 'lundi', means: 'Monday', say: 'luhN-dee' },
      { term: 'vendredi', means: 'Friday', say: 'vahN-druh-dee' },
      { term: 'dimanche', means: 'Sunday', say: 'dee-mahNsh' },
      { term: 'aujourd’hui', means: 'today', say: 'oh-zhoor-dwee' },
      { term: 'demain', means: 'tomorrow', say: 'duh-maN' },
      { term: 'hier', means: 'yesterday', say: 'yehr' },
      { term: 'la semaine', means: 'the week', say: 'lah suh-mehn' },
    ],
    homework: {
      deed: 'Write and say your own week’s schedule in French',
      how: 'Write seven lines, one a day from lundi to dimanche, each with one real thing you do and the time, using the everyday clock and, for one line, the 24-hour clock: “Lundi, à huit heures du matin, j’ai cours.” Use only the words you know plus one from a dictionary. Say the week aloud, then read a real French opening-hours sign from a website and say its hours too.',
      link: 'https://www.wordreference.com/fren/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'fren102-4',
    title: 'Ma journée: -er verbs in the present',
    minutes: 14,
    goals: [
      'Conjugate a regular -er verb in all six persons',
      'Describe your day with habitual verbs and times',
      'Use aller and faire, two irregular verbs you cannot avoid',
    ],
    steps: [
      {
        say: 'Bonjour! You can name things and tell time. Now you put them together and say what you do all day. That takes verbs.',
        board: {
          title: 'FREN 102 · Lesson 4: Ma journée',
          lines: [
            'The -er verbs: parler, habiter, travailler…',
            'Six endings: e, es, e, ons, ez, ent',
            'Je ne … pas: saying what you do not do',
            'Two irregulars: aller and faire',
          ],
        },
      },
      { say: 'Good news. The great majority of French verbs end in -er, and nearly all of them follow one pattern. Learn one, and you have hundreds.' },
      {
        say: 'Take parler, to speak. Drop the -er and you keep the stem: parl-. Then add one of six endings, depending on who is speaking.',
        board: {
          title: 'parler — to speak',
          lines: [
            'je parle (pahrl)          nous parlons (pahr-lohN)',
            'tu parles (pahrl)         vous parlez (pahr-lay)',
            'il / elle / on parle       ils / elles parlent (pahrl)',
            'endings: -e, -es, -e · -ons, -ez, -ent',
            'Four of the six sound the same!',
          ],
        },
      },
      { say: 'Listen to that: je parle, tu parles, il parle and ils parlent all sound exactly alike. Only nous and vous change. Writing is harder than speaking.' },
      { say: 'Remember that vous is both the polite you for one person and the plural you for a group. Vous parlez works for either: the verb is the same.' },
      { phrase: { text: 'je parle, tu parles, il parle', say: 'zhuh pahrl, tew pahrl, eel pahrl', means: 'I speak, you speak, he speaks' } },
      { speak: { text: 'nous parlons, vous parlez, ils parlent', say: 'noo pahr-lohN, voo pahr-lay, eel pahrl', means: 'we speak, you speak, they speak' } },
      {
        say: 'When the verb starts with a vowel or a silent h, je shrinks to j’. That is the same elision you met with je m’appelle.',
        board: {
          title: 'Verbs of a day',
          lines: [
            'travailler (work): je travaille · j’étudie (study)',
            'habiter (live): j’habite à Boston',
            'manger (eat): je mange · nous mangeons',
            'regarder (watch): je regarde un film · écouter (listen)',
            'commencer (start): je commence · nous commençons',
          ],
        },
      },
      { say: 'Two small spelling tricks. Manger keeps its e before -ons so the g stays soft: nous mangeons. Commencer uses ç before -ons: nous commençons.' },
      { phrase: { text: 'J’habite à Boston.', say: 'zhah-beet ah bohs-tohN', means: 'I live in Boston.' } },
      { phrase: { text: 'Je travaille le matin.', say: 'zhuh trah-vahy luh mah-taN', means: 'I work in the morning.' } },
      { speak: { text: 'J’étudie l’après-midi.', say: 'zhay-tew-dee lah-preh-mee-dee', means: 'I study in the afternoon.' } },
      {
        check: {
          ask: 'Fill the gap: “Nous ___ à midi.” (manger)',
          replies: ['mangons', 'mangeons', 'mangez'],
          right: 1,
          why: 'Nous takes -ons, but manger adds an e to keep the g soft: nous mangeons. Mangez goes with vous.',
        },
      },
      { say: 'Aimer, to like, needs the article on its noun: j’aime le café, j’aime la musique. And it goes before a verb: j’aime manger.' },
      { say: 'To say what you do not do, wrap the verb in ne and pas. Je ne travaille pas le dimanche. Before a vowel ne becomes n’: je n’étudie pas.' },
      { speak: { text: 'Je ne travaille pas le dimanche.', say: 'zhuh nuh trah-vahy pah luh dee-mahNsh', means: 'I don’t work on Sundays.' } },
      {
        say: 'Now two verbs that break the rules, and you cannot avoid either. Aller means to go and faire means to do or to make. Learn them as they are.',
        board: {
          title: 'aller and faire',
          lines: [
            'aller: je vais, tu vas, il va, nous allons, vous allez, ils vont',
            'faire: je fais, tu fais, il fait, nous faisons, vous faites…',
            'Je vais à l’université. = I go to the university.',
            'Qu’est-ce que tu fais ? = What are you doing?',
          ],
        },
      },
      { phrase: { text: 'Je vais à l’université.', say: 'zhuh vay ah lew-nee-vehr-see-tay', means: 'I go to the university.' } },
      { speak: { text: 'Qu’est-ce que vous faites ?', say: 'kehs-kuh voo feht', means: 'What are you doing? (polite)' } },
      {
        check: {
          ask: 'Fill the gap: “Qu’est-ce que vous ___ le dimanche ?” (faire)',
          replies: ['faisez', 'faites', 'faisons'],
          right: 1,
          why: 'Faire is irregular: vous faites, not “faisez.” Nous faisons is for we.',
        },
      },
      { say: 'Now you see why ça va ? means how’s it going. Va is aller: it goes. And de … à … gives from … to: de neuf heures à cinq heures.' },
      {
        lab: {
          title: 'The baker’s day',
          at: 2,
          intro: 'Come over to the bakery counter. Madame Odile is shaping loaves, and she is happy to tell you about her day. Listen, then pick the right verb.',
          steps: [
            { do: 'Ask what she does', see: 'Madame Odile says: “Je travaille de quatre heures à midi. Ensuite, je mange, et l’après-midi, je regarde un film.” Ensuite means then.' },
            {
              do: 'Ask about her husband and her',
              ask: 'She says “Mon mari et moi, nous ___ le pain.” (préparer)',
              replies: ['préparons', 'prépare', 'préparent'],
              right: 0,
              why: 'Mon mari et moi is we, so the verb takes -ons: nous préparons. Prépare is I, he or she, and préparent is they.',
            },
            {
              do: 'Ask about her children',
              ask: 'She says “Les enfants ___ à l’école.” (étudier)',
              replies: ['étudie', 'étudient', 'étudions'],
              right: 1,
              why: 'Les enfants is they, so the verb takes -ent: ils étudient. It sounds just like étudie, but it is written differently.',
            },
            {
              do: 'Ask what she does on Sunday',
              ask: 'She answers “Le dimanche, je ___ travaille pas.” Which word is missing?',
              replies: ['ne', 'n’', 'non'],
              right: 0,
              why: 'Travaille starts with t, a consonant, so ne stays ne: je ne travaille pas. Before a vowel it would be n’.',
            },
          ],
          record: 'In your own words: write four lines about your own day, each with a time and an -er verb.',
          after: 'A time, a verb and a thing. That is how to describe any day in French. Now describe your own.',
        },
      },
      {
        listen: {
          text: 'Le matin, nous travaillons. L’après-midi, nous mangeons.',
          ask: 'Who is talking, and what is the pattern?',
          replies: ['One person, who works and eats alone', 'A group saying “we” work in the morning and eat in the afternoon', 'A group saying they work in the afternoon only'],
          right: 1,
          why: 'Travaillons and mangeons both end in -ons, which means nous: we. The morning is for work, the afternoon for lunch.',
        },
      },
      { translate: { ask: 'Write in French: I work in the morning.', accept: ['Je travaille le matin.', 'le matin, je travaille', 'le matin je travaille'], hint: 'Je travaille … matin.' } },
      { translate: { ask: 'Write in French: We live in Boston.', accept: ['Nous habitons à Boston.', 'nous habitons a boston', 'nous habitons boston'], hint: 'Nous habit… à Boston.' } },
      {
        note: {
          prompt: 'Write four sentences about a normal day of yours, each with a time of day and an -er verb. Add one with ne … pas.',
          example: 'Le matin, je travaille. L’après-midi, j’étudie. Le soir, je ne regarde pas la télé.',
        },
      },
      { pause: 'Des questions ? Any questions about the -er endings, aller or faire? Ask me — hold V to talk, or type it.' },
      { say: 'Good. Every day, say what you are doing in French as you do it. “Je mange. Je travaille.” In a month it will happen without thinking.' },
    ],
    recap: [
      'Regular -er verbs: drop -er and add -e, -es, -e, -ons, -ez, -ent. Four of the six sound the same.',
      'Before a vowel je becomes j’ (j’habite) and ne becomes n’. Manger: nous mangeons. Commencer: nous commençons.',
      'ne … pas goes round the verb: je ne travaille pas le dimanche.',
      'aller: je vais, tu vas, il va, nous allons, vous allez, ils vont. faire: je fais … nous faisons, vous faites, ils font.',
    ],
    words: [
      { term: 'parler', means: 'to speak', say: 'pahr-lay' },
      { term: 'travailler', means: 'to work', say: 'trah-vah-yay' },
      { term: 'habiter', means: 'to live (in a place)', say: 'ah-bee-tay' },
      { term: 'manger', means: 'to eat', say: 'mahN-zhay' },
      { term: 'étudier', means: 'to study', say: 'ay-tew-dyay' },
      { term: 'regarder', means: 'to watch; to look at', say: 'ruh-gahr-day' },
      { term: 'écouter', means: 'to listen to', say: 'ay-koo-tay' },
      { term: 'aimer', means: 'to like; to love', say: 'eh-may' },
      { term: 'aller', means: 'to go', say: 'ah-lay' },
      { term: 'faire', means: 'to do; to make', say: 'fehr' },
      { term: 'le matin', means: 'in the morning', say: 'luh mah-taN' },
      { term: 'ensuite', means: 'then; next', say: 'ahN-sweet' },
      { term: 'ne … pas', means: 'not', say: 'nuh … pah' },
    ],
    homework: {
      deed: 'Write and say your typical day in French, in 10 sentences',
      how: 'Write ten sentences about a typical weekday of yours: wake, eat, work or study, go somewhere (aller), do something (faire), and one thing you do not do (ne … pas). Give each a time. Use only -er verbs plus aller and faire, and look up any verb you need. Check each ending against the six-form pattern. Read it aloud twice, then say it to someone or record it.',
      link: 'https://www.wordreference.com/conj/frverbs.aspx',
    },
  },
];

export const EXAM = [
  {
    ask: 'Fill the gap: “Nous ___ deux enfants.”',
    replies: ['avez', 'avons', 'ont', 'a'],
    right: 1,
    why: 'Nous, we, takes avons. Vous avez is you, ils ont is they, and il a is he has.',
  },
  {
    ask: 'You are talking about your sister. Which is right: “___ sœur s’appelle Léa.”?',
    replies: ['Mon', 'Son', 'Mes', 'Ma'],
    right: 3,
    why: 'Sœur is feminine and singular, so it takes ma. Mon is masculine, mes is plural, and son would mean his or her sister.',
  },
  {
    ask: 'Which sentence says “I don’t have a brother”?',
    replies: ['Je n’ai pas de frère.', 'Je n’ai pas un frère.', 'Je ne suis pas de frère.', 'Je n’ai pas des frère.'],
    right: 0,
    why: 'Avoir with ne … pas keeps the verb, and un turns into de: je n’ai pas de frère.',
  },
  {
    ask: 'Which is the most polite way to order a coffee at a café?',
    replies: ['Je veux un café !', 'Je voudrais café.', 'Je voudrais un café, s’il vous plaît.', 'Un café, je veux.'],
    right: 2,
    why: 'Je voudrais is polite, un goes before café, and s’il vous plaît finishes it. Je veux is blunt.',
  },
  {
    ask: 'Which word completes: “Je voudrais ___ eau, s’il vous plaît.”?',
    replies: ['du', 'une', 'de l’', 'des'],
    right: 2,
    why: 'Water you do not count, and eau starts with a vowel sound, so de l’ is the pattern: de l’eau.',
  },
  {
    ask: 'The clock shows 3:15. What do you say?',
    replies: ['Il est trois heures moins le quart.', 'Il est trois heures et quart.', 'Il est trois heures et demie.', 'Il est quatre heures et quart.'],
    right: 1,
    why: 'A quarter past is et quart: trois heures et quart. Moins le quart would be 2:45, and et demie is half past.',
  },
  {
    ask: 'A train board shows 20 h 10. What time is that in everyday terms?',
    replies: ['2:10 p.m.', '10:20 a.m.', '8:10 a.m.', '8:10 p.m.'],
    right: 3,
    why: 'On the 24-hour clock, subtract 12: 20 minus 12 is 8. So 8:10 in the evening.',
  },
  {
    ask: 'What does “Le samedi, je regarde un film” mean?',
    replies: ['Every Saturday I watch a film.', 'This coming Saturday I will watch a film.', 'Last Saturday I watched a film.', 'I never watch films on Saturday.'],
    right: 0,
    why: 'Le samedi, with the le, is a habit: on Saturdays, every Saturday. Without le it is one specific Saturday.',
  },
  {
    ask: 'Fill the gap: “Nous ___ à midi.” (manger)',
    replies: ['mangons', 'mangeons', 'mangez', 'mangent'],
    right: 1,
    why: 'Nous takes -ons, and manger keeps its e to keep the g soft: nous mangeons.',
  },
  {
    ask: 'Fill the gap: “Mes parents ___ à Chicago.” (habiter)',
    replies: ['habite', 'habites', 'habitent', 'habitons'],
    right: 2,
    why: 'Mes parents is they, so the verb takes -ent: ils habitent. It sounds like j’habite, but it is spelled differently.',
  },
];
