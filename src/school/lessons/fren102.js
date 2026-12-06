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
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'fren102-5',
    title: 'Family talk: son, sa, ses and notre, votre, leur',
    minutes: 13,
    goals: [
      'Choose son, sa or ses by the thing owned, not by the owner',
      'Use notre, votre and leur for we, you and they',
      'Spot and fix the three usual mistakes with possessives',
    ],
    steps: [
      {
        say: 'Bonjour! In unit one you talked about your own family. Now you talk about other people’s, and about “ours.” Same words, a few new traps.',
        board: {
          title: 'FREN 102 · Lesson 5: Family talk',
          lines: [
            'Son, sa, ses: his or her · ton, ta, tes: your',
            'Notre, votre, leur: our, your, their',
            'Three traps: gender, vowel, plural',
            'Check your own work in three questions',
          ],
        },
      },
      {
        say: 'More family. Un oncle is an uncle, une tante an aunt. Un cousin is a male cousin, une cousine a female one. Un neveu, une nièce: nephew, niece.',
        board: {
          title: 'Plus de famille',
          lines: [
            'l’oncle (ohNkl) · la tante (tahNt)',
            'le cousin (koo-zaN) · la cousine (koo-zeen)',
            'le neveu (nuh-vuh) · la nièce (nyehs)',
            'Mon oncle habite à Lyon. Ma tante aussi.',
          ],
        },
      },
      { phrase: { text: 'Voici mon oncle et ma tante.', say: 'vwah-see mohN-nohNkl ay mah tahNt', means: 'Here are my uncle and my aunt.' } },
      { phrase: { text: 'Ton frère a quel âge ?', say: 'tohN frehr ah kehl ahzh', means: 'How old is your brother?' } },
      { speak: { text: 'Notre fille s’appelle Zoé.', say: 'noh-truh feey sah-pehl zoh-ay', means: 'Our daughter is called Zoé.' } },
      { speak: { text: 'Mon cousin a douze ans.', say: 'mohN koo-zaN ah dooz ahN', means: 'My cousin is twelve years old.' } },
      {
        say: 'Now the possessives. You know mon, ma, mes, and you met ton and son. Here is the whole set, with the owner on one side and the noun on the other.',
        board: {
          title: 'Son, sa, ses · notre, votre, leur',
          lines: [
            'my: mon · ma · mes        our: notre · nos',
            'your (tu): ton · ta · tes   your (vous): votre · vos',
            'his, her: son · sa · ses     their: leur · leurs',
            'Before a vowel: ma, ta, sa → mon, ton, son',
            'son amie, ton école, mon histoire',
          ],
        },
      },
      { say: 'Here is the big idea. These words agree with the thing owned, never with the owner. Son, sa and ses all mean his or her. The noun picks which one.' },
      { say: 'Julien aime sa mère, and Claire aime sa mère too. Same two words, two different mothers. Mère is feminine, so both choose sa. Context tells you whose.' },
      {
        check: {
          ask: 'Marc talks about his sister Léa. Which is right: “Marc présente ___ sœur.”?',
          replies: ['son', 'sa', 'ses'],
          right: 1,
          why: 'Sœur is feminine and singular, so sa. It does not matter that Marc is a boy: the word follows sœur, not Marc.',
        },
      },
      { say: 'Trap one is the vowel. Amie, école and histoire start with a vowel sound, so sa becomes son: son amie, never “sa amie.” Ma and ta do the same.' },
      { phrase: { text: 'Sa sœur s’appelle Léa, et son amie s’appelle Zoé.', say: 'sah suhr sah-pehl lay-ah, ay sohN-nah-mee sah-pehl zoh-ay', means: 'His sister is called Léa, and his friend is called Zoé.' } },
      { say: 'Trap two is the plural. Mes, tes, ses, nos, vos and leurs go with plural nouns: ses amis, nos parents. You hear the link: sayz-ah-mee.' },
      {
        say: 'Notre, votre and leur are easier. One form for masculine and feminine: notre père, notre mère. Add an s and change for plurals: nos, vos, leurs.',
        board: {
          title: 'We, you, they',
          lines: [
            'notre père · notre mère → nos parents',
            'votre fils · votre fille → vos enfants',
            'leur chien · leur chat → leurs chiens',
            'The s links to a vowel: nos amis (noh zah-mee)',
            'Leurs enfants (luhr zahN-fahN)',
          ],
        },
      },
      { phrase: { text: 'Nos parents habitent à Boston.', say: 'noh pah-rahN ah-beet ah bohs-tohN', means: 'Our parents live in Boston.' } },
      { speak: { text: 'Leurs enfants ont trois chiens.', say: 'luhr zahN-fahN ohN trwah shyaN', means: 'Their children have three dogs.' } },
      {
        check: {
          ask: 'You talk politely to a mother. Which is right: “___ fille a quel âge ?”',
          replies: ['Ton', 'Votre', 'Vos'],
          right: 1,
          why: 'Vous is polite, so votre, and fille is singular, so not vos. Ton would be for a friend you call tu.',
        },
      },
      {
        say: 'Trap three: do not mix tu and vous. Ton and ta go with a friend. Votre and vos go with an adult you do not know well. Pick one and stay with it.',
      },
      { say: 'There is no ’s in French. To say whose, use de: la mère de Julien, le frère de Marc. Before a vowel de becomes d’: la sœur d’Alice.' },
      {
        say: 'Before you speak, ask three questions. What is the noun? Masculine, feminine or plural? Does a vowel sound follow? Only then choose the little word.',
        board: {
          title: 'Three questions before you speak',
          lines: [
            '1 The noun: what is owned?',
            '2 Gender and number: le, la or les?',
            '3 A vowel sound next? ma → mon, sa → son',
            '4 Only now: whose is it? mon, ton, son…',
          ],
        },
      },
      {
        lab: {
          title: 'The photo wall',
          at: 0,
          intro: 'Come over to the demonstration table. A photo wall shows the Martin family. I will point, and you pick the right word.',
          steps: [
            { do: 'Read the labels', see: 'Julien and his wife Claire. Their children, Marc and Léa. Julien’s mother, Hélène. Claire’s brother, Paul, and his daughter, Zoé.' },
            {
              do: 'Léa points at Hélène',
              ask: 'Léa says “C’est ___ grand-mère.” Which word fits?',
              replies: ['sa', 'ma', 'mon'],
              right: 1,
              why: 'Hélène is Léa’s own grandmother, and grand-mère is feminine, so ma grand-mère. Sa would mean someone else’s grandmother.',
            },
            {
              do: 'Marc points at Paul',
              ask: 'Marc says “Voici ___ oncle Paul.” Which word fits?',
              replies: ['ma', 'mon', 'son'],
              right: 1,
              why: 'Paul is Marc’s uncle, and oncle is masculine and starts with a vowel: mon oncle. Ma would not fit a masculine noun.',
            },
            {
              do: 'Paul points at Zoé',
              ask: 'Paul says “Voici ___ fille, Zoé.” Which word fits?',
              replies: ['sa', 'ses', 'ma'],
              right: 2,
              why: 'Zoé is Paul’s own daughter, so he says ma fille. Sa fille would be someone else’s daughter.',
            },
            {
              do: 'Marc and Léa point at their parents',
              ask: 'Together they say “___ parents s’appellent Julien et Claire.”',
              replies: ['Nos', 'Leurs', 'Mes'],
              right: 0,
              why: 'They speak together, so it is “our”: nos, plural for parents. Leurs would be someone else’s parents.',
            },
          ],
          record: 'Write six captions for photos of your own family, or of a family you know, using son, sa, ses, notre or leur at least twice.',
          after: 'One owner, one noun, one quick check. That is how real families talk about one another.',
        },
      },
      {
        listen: {
          text: 'Elle présente ses amis à sa mère.',
          ask: 'How many friends does she introduce?',
          replies: ['One friend', 'Several friends', 'No friends'],
          right: 1,
          why: 'Ses is plural, and you hear it link to amis: sayz-ah-mee. One friend would be son ami, said sohN-nah-mee.',
        },
      },
      { translate: { ask: 'Write in French: our parents', accept: ['nos parents'], hint: 'Parents is plural, so …' } },
      { translate: { ask: 'Write in French: his sister (Marc talking about Léa)', accept: ['sa sœur'], hint: 'Sœur is feminine: s… sœur.' } },
      { translate: { ask: 'Write in French: Their son is twelve years old.', accept: ['Leur fils a douze ans.', 'leur fils a 12 ans'], hint: 'Leur fils … douze ans.' } },
      {
        note: {
          prompt: 'In your own words: write the three questions you ask before choosing a possessive, and one example of each trap.',
          example: 'Noun? Gender? Vowel? Trap: sa amie → son amie.',
        },
      },
      { pause: 'Des questions ? Any questions about son, sa, ses or notre, votre, leur? Ask me — hold V to talk, or type it.' },
      { say: 'Tonight, name five people in your life with the right possessive, and run each through the three questions. By Friday they will answer themselves.' },
    ],
    recap: [
      'Son, sa, ses mean his or her, and they agree with the thing owned. Sa mère is his mother or her mother.',
      'Before a vowel sound, ma, ta and sa become mon, ton and son: son amie, mon oncle.',
      'Notre and votre and leur have one singular form. The plurals are nos, vos and leurs, which link to a vowel.',
      'Check three things before you speak: the noun, its gender and number, and any vowel after it.',
    ],
    words: [
      { term: 'l’oncle', means: 'the uncle', say: 'lohNkl' },
      { term: 'la tante', means: 'the aunt', say: 'lah tahNt' },
      { term: 'le cousin', means: 'the male cousin', say: 'luh koo-zaN' },
      { term: 'la cousine', means: 'the female cousin', say: 'lah koo-zeen' },
      { term: 'le neveu', means: 'the nephew', say: 'luh nuh-vuh' },
      { term: 'la nièce', means: 'the niece', say: 'lah nyehs' },
      { term: 'son, sa, ses', means: 'his, her', say: 'sohN, sah, say' },
      { term: 'ton, ta, tes', means: 'your (to a friend)', say: 'tohN, tah, tay' },
      { term: 'notre, nos', means: 'our', say: 'noh-truh, noh' },
      { term: 'votre, vos', means: 'your (polite or plural)', say: 'voh-truh, voh' },
      { term: 'leur, leurs', means: 'their', say: 'luhr, luhr' },
    ],
    homework: {
      deed: 'Caption 6 family photos in French and say each caption aloud',
      how: '1. Pick six photos of family or friends on your phone, or of a family from a TV show. 2. Write a one-sentence French caption for each, using son, sa, ses, notre, votre or leur at least three times. 3. Run each possessive through the three questions and check the noun’s gender in a dictionary. 4. Say the captions aloud twice. Keep the page with the captions. Do not post anyone’s photo online without asking them.',
      link: 'https://www.wordreference.com/fren/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'fren102-6',
    title: 'Café practice: de after a quantity, and pas de',
    minutes: 13,
    goals: [
      'Use plain de after a quantity word and after pas',
      'Choose le, la or les for tastes and du or de la for orders',
      'Order, pay and check your change in French',
    ],
    steps: [
      {
        say: 'Bonjour! Back to the café, harder this time. You know un, du and de la. Today you learn when they all give way to plain de.',
        board: {
          title: 'FREN 102 · Lesson 6: Café practice',
          lines: [
            'A quantity: un verre de, une tasse de, un peu de',
            'Pas de: Je ne prends pas de sucre',
            'Aimer takes le, la, les: j’aime le café',
            'Paying, and checking your change',
          ],
        },
      },
      {
        say: 'Start with an amount. Once you name how much, the du, de la or des falls away and plain de takes its place. Un verre de lait, not “un verre du lait.”',
        board: {
          title: 'Amount + de',
          lines: [
            'un verre d’eau · un verre de lait',
            'une tasse de thé · une tasse de café',
            'une part de tarte · une tranche de pain',
            'un peu de sucre · beaucoup de lait',
            'de → d’ before a vowel: d’eau, un jus d’orange',
          ],
        },
      },
      { say: 'Un peu de means a little and beaucoup de means a lot. Neither takes an article: un peu de lait, beaucoup de sucre. Learn them as chunks.' },
      { phrase: { text: 'Un verre d’eau, s’il vous plaît.', say: 'uhN vehr doh, seel voo pleh', means: 'A glass of water, please.' } },
      { phrase: { text: 'Une tasse de thé et une part de tarte.', say: 'ewn tahs duh tay ay ewn pahr duh tahrt', means: 'A cup of tea and a slice of tart.' } },
      { speak: { text: 'Un café avec un peu de lait.', say: 'uhN kah-fay ah-vehk uhN puh duh leh', means: 'A coffee with a little milk.' } },
      { say: 'The mistake people make most is putting the article back. Say the amount, then de, then the thing: un verre, de, eau. Three pieces, no extras.' },
      {
        check: {
          ask: 'You want a cup of tea. Which is right?',
          replies: ['Une tasse du thé.', 'Une tasse de thé.', 'Une tasse de le thé.'],
          right: 1,
          why: 'After a quantity word the article drops out and plain de is left: une tasse de thé. Du would double up.',
        },
      },
      {
        say: 'The same rule holds after pas. A server asks “Du sucre ?” and you say: non, merci, je ne prends pas de sucre. After pas de, no article at all.',
        board: {
          title: 'Pas de · sans · avec',
          lines: [
            'Je prends du sucre. → Je ne prends pas de sucre.',
            'sans = without · avec = with',
            'un café sans sucre · un thé sans lait',
            'un thé avec du citron (avec keeps du)',
            'After sans there is no article: sans sucre',
          ],
        },
      },
      { say: 'In a French café a plain café is an espresso. With more water it is un café allongé, and with milk un café crème. Order the one you really want.' },
      { phrase: { text: 'Je ne prends pas de sucre.', say: 'zhuh nuh prahN pah duh sew-kruh', means: 'I don’t take sugar.' } },
      { phrase: { text: 'Un thé sans lait, s’il vous plaît.', say: 'uhN tay sahN leh, seel voo pleh', means: 'A tea without milk, please.' } },
      { speak: { text: 'Un café sans sucre, merci.', say: 'uhN kah-fay sahN sew-kruh, mehr-see', means: 'A coffee without sugar, thanks.' } },
      {
        say: 'Now the opposite trap. Ordering uses du and un, but liking uses le, la and les. Je voudrais du café, but j’aime le café: a taste is general.',
        board: {
          title: 'Ordering or liking?',
          lines: [
            'Je voudrais du café. = some coffee, right now',
            'J’aime le café. = I like coffee, in general',
            'J’adore les crêpes · Je déteste le thé',
            'Liking or hating: le, la, l’, les',
            'Ordering or having: un, une, du, de la, des',
          ],
        },
      },
      { say: 'Two more tastes. J’aime beaucoup le thé means I like tea a lot, and j’aime bien le thé means I like it fine. Here beaucoup has no de.' },
      {
        check: {
          ask: 'Which sentence says you love chocolate in general?',
          replies: ['J’adore du chocolat.', 'J’adore le chocolat.', 'J’adore de chocolat.'],
          right: 1,
          why: 'Adorer, like aimer, takes the plain article for a general taste: j’adore le chocolat. Du chocolat would be some chocolate.',
        },
      },
      {
        say: 'Paying. Bastien says “Ça fait douze euros.” You hand him a twenty, and he says “Voilà votre monnaie.” La monnaie is your change.',
        board: {
          title: 'Payer',
          lines: [
            'Ça fait douze euros. = That’s twelve euros.',
            'Voilà votre monnaie. = Here’s your change.',
            'Par carte ou en espèces ? = Card or cash?',
            'Vous prenez les cartes ? = Do you take cards?',
          ],
        },
      },
      {
        solve: {
          title: 'Your change',
          prompt: 'Bastien says “Ça fait douze euros.” You hand him a 20-euro note. How many euros does he give back?',
          answer: 8,
          unit: 'euros',
          hints: ['Change is what is left of what you gave after the price.', 'Take twelve away from twenty.'],
          solution: 'Twenty minus twelve is eight. He says: “Voilà votre monnaie, huit euros.”',
          after: 'Always count your change before you walk off, in any language.',
        },
      },
      { say: 'To check your own order, ask four things. Counted? An amount word? A pas or a sans? A taste, not an order? Then pick the word.' },
      {
        lab: {
          title: 'Bastien’s pad of mistakes',
          at: 1,
          intro: 'Come over to the café table. Bastien has written three orders on his pad, and each has a mistake. Help him fix them.',
          steps: [
            { do: 'Read Bastien’s pad', see: 'Three slips: “Un verre du lait.” “Je ne prends pas du sucre.” “J’aime du thé.” Each customer meant a plain, ordinary request.' },
            {
              do: 'Fix the first slip',
              ask: 'A customer wants a glass of milk. How should the slip read?',
              replies: ['Un verre de lait.', 'Un verre le lait.', 'Un verre des laits.'],
              right: 0,
              why: 'After a quantity word, plain de: un verre de lait. Du doubles up with the amount.',
            },
            {
              do: 'Fix the second slip',
              ask: 'A customer wants no sugar in her tea. How should it read?',
              replies: ['Je ne prends pas du sucre, pas.', 'Je ne pas prends de sucre.', 'Je ne prends pas de sucre.'],
              right: 2,
              why: 'Ne … pas goes round the verb, and du turns into de: je ne prends pas de sucre.',
            },
            {
              do: 'Fix the third slip',
              ask: 'A customer says he likes tea in general. How should it read?',
              replies: ['J’aime de thé.', 'J’aime le thé.', 'J’aime un thé.'],
              right: 1,
              why: 'A general taste takes the plain article: j’aime le thé. Un thé would be one cup of tea.',
            },
          ],
          record: 'Write your own café order with an amount word, one pas de, and one thing you like in general.',
          after: 'Three slips, three rules. De after amounts and pas, le or la for tastes. Now you can order more exactly than most visitors.',
        },
      },
      {
        listen: {
          text: 'Un verre d’eau et un peu de pain, s’il vous plaît.',
          ask: 'What was ordered?',
          replies: ['A glass of water and a little bread', 'A cup of tea and some bread', 'A glass of milk and a croissant'],
          right: 0,
          why: 'Un verre d’eau is a glass of water, and un peu de pain is a little bread. Verre and peu tell you.',
        },
      },
      { say: 'A server may ask “Vous désirez autre chose ?” That means: anything else? A calm “non, merci, ce sera tout” ends it politely.' },
      { phrase: { text: 'Ce sera tout, merci.', say: 'suh suh-rah too, mehr-see', means: 'That’ll be all, thanks.' } },
      { phrase: { text: 'Vous prenez les cartes ?', say: 'voo pruh-nay lay kahrt', means: 'Do you take cards?' } },
      { speak: { text: 'Une part de tarte et un café, s’il vous plaît.', say: 'ewn pahr duh tahrt ay uhN kah-fay, seel voo pleh', means: 'A slice of tart and a coffee, please.' } },
      { speak: { text: 'Par carte, s’il vous plaît.', say: 'pahr kahrt, seel voo pleh', means: 'By card, please.' } },
      { translate: { ask: 'Write in French: a glass of milk', accept: ['un verre de lait'], hint: 'Un verre … lait.' } },
      { translate: { ask: 'Write in French: I don’t take sugar.', accept: ['Je ne prends pas de sucre.'], hint: 'Je ne prends pas … sucre.' } },
      { translate: { ask: 'Write in French: a coffee without milk', accept: ['un café sans lait'], hint: 'Un café … lait.' } },
      {
        explain: {
          ask: 'Explain when du, de la and des turn into de, and when you use le or la instead of du.',
          look: ['quantity', 'pas', 'general'],
          model: 'After an amount word like un verre, and after ne … pas, the article becomes de. For a general taste with aimer or adorer, use le, la or les. For something you order, use du, de la, un or une.',
        },
      },
      { pause: 'Des questions ? Any questions about de, pas de or le and du? Ask me — hold V to talk, or type it.' },
      { say: 'At your next café, in any language, notice the amounts and the courtesies. Then try one real order in French, even if it is only to yourself.' },
    ],
    recap: [
      'After a quantity word or after ne … pas, the article becomes plain de: un verre de lait, pas de sucre.',
      'Sans means without and takes no article: un café sans sucre. Avec keeps du: avec du lait.',
      'Tastes take le, la, les (j’adore le chocolat). Orders take un, une, du, de la, des.',
      'To pay: Ça fait douze euros. Par carte ou en espèces ? Voilà votre monnaie. Ce sera tout, merci.',
    ],
    words: [
      { term: 'un verre de', means: 'a glass of', say: 'uhN vehr duh' },
      { term: 'une tasse de', means: 'a cup of', say: 'ewn tahs duh' },
      { term: 'une part de', means: 'a slice of', say: 'ewn pahr duh' },
      { term: 'un peu de', means: 'a little (of)', say: 'uhN puh duh' },
      { term: 'beaucoup de', means: 'a lot of', say: 'boh-koo duh' },
      { term: 'sans', means: 'without', say: 'sahN' },
      { term: 'avec', means: 'with', say: 'ah-vehk' },
      { term: 'la monnaie', means: 'the change (coins)', say: 'lah moh-neh' },
      { term: 'en espèces', means: 'in cash', say: 'ahN nehs-pehs' },
      { term: 'par carte', means: 'by card', say: 'pahr kahrt' },
      { term: 'ce sera tout', means: 'that will be all', say: 'suh suh-rah too' },
      { term: 'j’adore', means: 'I love', say: 'zhah-dohr' },
    ],
    homework: {
      deed: 'Make a French café menu card and run two orders from it aloud',
      how: '1. On paper or in a document, write a menu of 8 items in French with prices in euros: drinks, bites, and at least two with an amount word, such as une tasse de or une part de. 2. With a friend or alone, run two orders: one with pas de or sans, one with avec. 3. Record the orders as a voice memo, and listen to the nasal vowels. Keep the card and the recording.',
      link: 'https://www.wordreference.com/fren/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'fren102-7',
    title: 'Clock practice: 24 hours, opening hours, how long',
    minutes: 13,
    goals: [
      'Say any time of day, including minutes like vingt-cinq',
      'Convert between the 24-hour and the everyday clock without slips',
      'Read opening hours and say how long something lasts',
    ],
    steps: [
      {
        say: 'Bonjour! You know et quart and et demie. Today come the times in between, the lunch break on a shop sign and the timetable of a train.',
        board: {
          title: 'FREN 102 · Lesson 7: Clock practice',
          lines: [
            'Any minute: cinq, dix, vingt, moins vingt-cinq',
            'Opening hours: de 9 h à 12 h et de 14 h à 19 h',
            'The 24-hour clock, both ways',
            'How long: le cours dure…',
          ],
        },
      },
      {
        say: 'Up to half past, add minutes to the hour: trois heures vingt. After that, go to the next hour and take minutes off: quatre heures moins vingt-cinq.',
        board: {
          title: 'Every minute',
          lines: [
            '3:05 trois heures cinq · 3:10 trois heures dix',
            '3:20 trois heures vingt · 3:25 trois heures vingt-cinq',
            '3:35 quatre heures moins vingt-cinq',
            '3:40 quatre heures moins vingt',
            '3:55 quatre heures moins cinq',
          ],
        },
      },
      { phrase: { text: 'Il est trois heures vingt-cinq.', say: 'eel eh trwah zuhr vaNt-saNk', means: 'It’s 3:25.' } },
      { phrase: { text: 'Il est quatre heures moins vingt-cinq.', say: 'eel eh kah-truhr mwaN vaNt-saNk', means: 'It’s 3:35.' } },
      { say: 'Two handy words. Pile means on the dot: il est huit heures pile. Vers means around: je mange vers midi, around noon. You will hear both every day.' },
      { speak: { text: 'Il est huit heures pile.', say: 'eel eh wee-tuhr peel', means: 'It’s eight o’clock sharp.' } },
      {
        check: {
          ask: 'The clock shows 5:35. What do you say?',
          replies: ['Il est cinq heures moins vingt-cinq.', 'Il est six heures moins vingt-cinq.', 'Il est six heures moins vingt.'],
          right: 1,
          why: '5:35 is twenty-five minutes before six: six heures moins vingt-cinq. Cinq heures moins vingt-cinq would be 4:35.',
        },
      },
      {
        say: 'Opening hours. Many French shops close for lunch, so a sign gives two spans. De 9 h à 12 h et de 14 h à 19 h is nine to noon, then two to seven.',
        board: {
          title: 'Les horaires',
          lines: [
            'Ouvert du lundi au samedi · Fermé le dimanche',
            'de 9 h à 12 h et de 14 h à 19 h',
            'tous les jours = every day',
            'ouvert = open · fermé = closed',
            'Le magasin ferme à 19 h. = It closes at 7 p.m.',
          ],
        },
      },
      { phrase: { text: 'Le café est ouvert du lundi au samedi.', say: 'luh kah-fay eh too-vehr dew luhN-dee oh sahm-dee', means: 'The café is open Monday to Saturday.' } },
      { phrase: { text: 'Il est fermé le dimanche.', say: 'eel eh fehr-may luh dee-mahNsh', means: 'It’s closed on Sundays.' } },
      { speak: { text: 'À quelle heure ferme la boulangerie ?', say: 'ah kehl uhr fehrm lah boo-lahN-zhuh-ree', means: 'What time does the bakery close?' } },
      {
        check: {
          ask: 'A sign says “de 9 h à 12 h et de 14 h à 19 h.” When can you NOT buy anything?',
          replies: ['At 10 h', 'At 13 h', 'At 16 h'],
          right: 1,
          why: 'The shop is shut between 12 h and 14 h for lunch, so 13 h is the one time it is closed.',
        },
      },
      {
        say: 'Now converting. Up to noon the two clocks agree. From 13 h on, take away 12 for everyday time: 15 h is 3 p.m., 21 h is 9 p.m. And 0 h is midnight.',
        board: {
          title: 'Both clocks',
          lines: [
            '0 h = minuit · 12 h = midi',
            '15 h 40 = 3:40 p.m. = quatre heures moins vingt',
            '21 h 15 = 9:15 p.m. = neuf heures et quart',
            'A train says vingt et une heures quinze',
            'A friend says neuf heures et quart',
          ],
        },
      },
      { say: 'Timetables and announcements just add the minutes on: vingt et une heures quinze. Et quart and moins le quart are for everyday speech.' },
      {
        solve: {
          title: 'Shop hours',
          prompt: 'A sign says: de 9 h à 12 h et de 14 h à 19 h. How many hours a day is the shop open?',
          answer: 8,
          unit: 'hours',
          hints: ['Work out each span on its own first.', '9 to 12 is 3 hours, and 14 to 19 is 5.'],
          solution: '9 to 12 is 3 hours. 14 to 19 is 5 hours. 3 + 5 = 8 hours.',
          after: 'Good. Eight hours, with a long lunch in the middle.',
        },
      },
      {
        solve: {
          title: 'When does it end?',
          prompt: 'A class starts at 14 h 15 and lasts one hour and forty-five minutes. At what hour on the 24-hour clock does it end? It ends on the hour, so type just the hour.',
          answer: 16,
          unit: 'h',
          hints: ['Add the hour first, then the forty-five minutes.', '14 h 15 + 1 h = 15 h 15. Then add 45 minutes.'],
          solution: '14 h 15 + 1 h = 15 h 15. Add 45 minutes and you reach 16 h 00.',
        },
      },
      { say: 'How long? Le cours dure une heure et demie: the class lasts an hour and a half. Durer is a regular -er verb: il dure, ils durent.' },
      { speak: { text: 'Le film commence à vingt heures.', say: 'luh feelm koh-mahNs ah vaN tuhr', means: 'The film starts at eight p.m.' } },
      { say: 'A digital clock says 9:30, and people read it as it is: neuf heures trente. That is normal in speech, so use it when et demie slips your mind.' },
      { say: 'Watch the midnight trap: 12 h 30 is midi et demi, but 0 h 30 is minuit et demi. On a timetable you may see 00 h 30. Same moment, written two ways.' },
      { say: 'To check yourself, say each time on both clocks. If they do not name the same moment, you subtracted wrong. Go slowly until it is automatic.' },
      { say: 'Hours on a sign may be 9 h, 9h or 9:00. A dash reads as to: 9 h – 12 h is de neuf heures à midi. If you are late, say: je suis en retard.' },
      {
        lab: {
          title: 'The station board',
          at: 0,
          intro: 'Come over to the demonstration table. A board lists a train, a bakery and a class. Read each card and answer.',
          steps: [
            { do: 'Read the train card', see: 'Départ 18 h 07, arrivée 20 h 52. The card says “dix-huit heures sept”: on a timetable you add the minutes straight on.' },
            {
              do: 'Say the departure in everyday time',
              ask: 'What is 18 h 07 in everyday time?',
              replies: ['Six minutes past seven in the evening', 'Seven minutes past six in the evening', 'Seven minutes to six in the evening'],
              right: 1,
              why: '18 minus 12 is 6, so it is 6:07 p.m.: six heures sept du soir.',
            },
            { do: 'Read the bakery card', see: 'It says: “Boulangerie : ouvert de 7 h à 13 h 30. Fermé le lundi.”' },
            {
              do: 'Plan a visit',
              ask: 'It is Monday at 10 h. Can you buy bread there?',
              replies: ['Yes, it is open until 13 h 30', 'No, it opens at 14 h', 'No, it is closed on Mondays'],
              right: 2,
              why: 'Fermé le lundi means closed on Mondays, whatever the hour. Always read the days before the hours.',
            },
            {
              do: 'Read the class card',
              ask: 'The class runs “de 10 h 30 à 12 h.” How long is it?',
              replies: ['Two hours', 'One hour', 'One and a half hours'],
              right: 2,
              why: 'From 10:30 to 12:00 is an hour and a half: une heure et demie.',
            },
          ],
          record: 'Write the opening hours of a place you know in French, in both the 24-hour and the everyday clock.',
          after: 'A train, a shop and a class. That is how times work in daily French life.',
        },
      },
      {
        listen: {
          text: 'Le départ est à vingt et une heures dix.',
          ask: 'What time is the departure?',
          replies: ['9:10 p.m.', '8:10 p.m.', '11:10 a.m.'],
          right: 0,
          why: 'Vingt et une is 21, and 21 minus 12 is 9: 9:10 p.m. Vingt alone is 20.',
        },
      },
      { translate: { ask: 'Write in French: The bakery closes at seven.', accept: ['La boulangerie ferme à sept heures.', 'la boulangerie ferme à 19 h'], hint: 'La boulangerie … à sept heures.' } },
      { translate: { ask: 'Write in French: It is twenty past four.', accept: ['Il est quatre heures vingt.', 'il est 4 h 20'], hint: 'Il est quatre heures …' } },
      { translate: { ask: 'Write in French: The café is closed on Sundays.', accept: ['Le café est fermé le dimanche.', 'Le café est fermé les dimanches.'], hint: 'Le café est … le dimanche.' } },
      {
        note: {
          prompt: 'Write three real times from your day in French, each in both ways: everyday and 24-hour.',
          example: 'Je mange à midi, à 12 h. Je finis à dix-sept heures, à cinq heures.',
        },
      },
      { pause: 'Des questions ? Any questions about the 24-hour clock or opening hours? Ask me — hold V to talk, or type it.' },
      { say: 'This week, read the clock on your phone in French every time you look, and read any 24-hour time you meet. Two days, and it will stick.' },
    ],
    recap: [
      'Before half past, add minutes: trois heures vingt. After it, count to the next hour: quatre heures moins vingt-cinq.',
      'Pile means on the dot and vers means around. Midi is 12 h and minuit is 0 h.',
      'On a sign, read the days first and the two spans of hours next. Fermé means closed.',
      'From 13 h, subtract 12 for the everyday clock. A timetable adds minutes on: vingt et une heures quinze.',
    ],
    words: [
      { term: 'pile', means: 'on the dot, sharp', say: 'peel' },
      { term: 'vers', means: 'around, about (time)', say: 'vehr' },
      { term: 'ouvert', means: 'open', say: 'oo-vehr' },
      { term: 'fermé', means: 'closed', say: 'fehr-may' },
      { term: 'fermer', means: 'to close', say: 'fehr-may' },
      { term: 'durer', means: 'to last', say: 'dew-ray' },
      { term: 'commencer', means: 'to begin', say: 'koh-mahN-say' },
      { term: 'tous les jours', means: 'every day', say: 'too lay zhoor' },
      { term: 'du lundi au samedi', means: 'Monday to Saturday', say: 'dew luhN-dee oh sahm-dee' },
      { term: 'l’horaire', means: 'the schedule', say: 'loh-rehr' },
      { term: 'le départ', means: 'the departure', say: 'luh day-pahr' },
      { term: 'moins vingt-cinq', means: 'twenty-five to', say: 'mwaN vaNt-saNk' },
    ],
    homework: {
      deed: 'Find 3 real opening-hours sheets and write them in French, both clocks',
      how: '1. Open the websites of three places that post hours, for example a museum such as the Louvre, a French bakery, and a shop. 2. For each, write its days and hours in French, once with the 24-hour clock and once in everyday words: « du mardi au dimanche, de neuf heures à dix-huit heures ». 3. Add one line saying when it is closed. 4. Say all three aloud. Keep the page.',
      link: 'https://www.louvre.fr',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'fren102-8',
    title: 'Routines: boot verbs, est-ce que and how often',
    minutes: 14,
    goals: [
      'Spell acheter, préférer and appeler correctly in every person',
      'Say how often you do things and ask a question with est-ce que',
      'Answer oui, non and si the way French speakers do',
    ],
    steps: [
      {
        say: 'Bonjour! You know the six -er endings. Today, a few -er verbs that change their spelling, and the how-often words and questions that make a day real.',
        board: {
          title: 'FREN 102 · Lesson 8: Routines',
          lines: [
            'Boot verbs: acheter, préférer, appeler',
            'How often: toujours, souvent, parfois, jamais',
            'Questions: est-ce que, où, quand, à quelle heure',
            'Oui, non, and si',
          ],
        },
      },
      {
        say: 'A few -er verbs shift spelling in je, tu, il and ils. Acheter, to buy, takes an è: j’achète. Those four forms sit in a boot. Nous and vous stay put.',
        board: {
          title: 'acheter — to buy',
          lines: [
            'j’achète (zhah-sheht)      nous achetons',
            'tu achètes                 vous achetez',
            'il / elle achète           ils achètent',
            'Boot: è in je, tu, il, ils · e in nous, vous',
            'The accent opens the vowel: achète = ah-sheht',
          ],
        },
      },
      {
        say: 'Préférer, to prefer, does the same: je préfère. The é turns into è in the boot. Appeler, to call, doubles its l instead: j’appelle, but nous appelons.',
        board: {
          title: 'préférer and appeler',
          lines: [
            'je préfère · tu préfères · il préfère',
            'nous préférons · vous préférez · ils préfèrent',
            'j’appelle · tu appelles · il appelle',
            'nous appelons · vous appelez · ils appellent',
            'Same boot: nous and vous stay as they were',
          ],
        },
      },
      { phrase: { text: 'J’achète du pain tous les matins.', say: 'zhah-sheht dew paN too lay mah-taN', means: 'I buy bread every morning.' } },
      { phrase: { text: 'Nous préférons le thé.', say: 'noo pray-fay-rohN luh tay', means: 'We prefer tea.' } },
      { speak: { text: 'Il appelle sa mère tous les soirs.', say: 'eel ah-pehl sah mehr too lay swahr', means: 'He calls his mother every evening.' } },
      {
        check: {
          ask: 'Fill the gap: “Vous ___ du pain ?” (acheter)',
          replies: ['achètez', 'achetez', 'achetons'],
          right: 1,
          why: 'Vous is outside the boot, so the spelling does not change: vous achetez. Achètez would be wrong, and achetons goes with nous.',
        },
      },
      {
        say: 'Now how often. These words go after the verb: je mange souvent à midi. Toujours is always, souvent is often, parfois is sometimes, rarement is rarely.',
        board: {
          title: 'How often?',
          lines: [
            'toujours = always · souvent = often',
            'parfois = sometimes · rarement = rarely',
            'Je mange souvent à midi.',
            'Je ne mange jamais de fromage. = never',
            'tous les jours · tous les matins · tous les soirs',
          ],
        },
      },
      { say: 'Jamais works like pas: ne goes before the verb, jamais after it. And un, une or du turns into de, as after pas: je ne mange jamais de fromage.' },
      { speak: { text: 'Je ne mange jamais de fromage.', say: 'zhuh nuh mahNzh zhah-meh duh froh-mahzh', means: 'I never eat cheese.' } },
      {
        say: 'Questions come in three shapes. Raise your voice: tu travailles ? Or add est-ce que in front. Or start with où or quand: où est-ce que tu habites ?',
        board: {
          title: 'Asking questions',
          lines: [
            'Tu travailles le samedi ? (the voice goes up)',
            'Est-ce que tu travailles le samedi ?',
            'Où est-ce que tu habites ?',
            'Quand est-ce que vous mangez ?',
            'Est-ce qu’elle étudie ? (que → qu’ before a vowel)',
          ],
        },
      },
      { say: 'Est-ce que is the safe, neutral form for anyone, from a friend to a manager. When you are unsure how formal to be, use it.' },
      { phrase: { text: 'Est-ce que tu travailles le samedi ?', say: 'ehs kuh tew trah-vahy luh sahm-dee', means: 'Do you work on Saturdays?' } },
      { phrase: { text: 'Où est-ce que vous habitez ?', say: 'oo ehs kuh voo zah-bee-tay', means: 'Where do you live? (polite)' } },
      { speak: { text: 'À quelle heure est-ce que tu manges ?', say: 'ah kehl uhr ehs kuh tew mahNzh', means: 'What time do you eat?' } },
      { say: 'Friends often put the question word last: tu habites où ? That is casual speech. Est-ce que keeps you correct in writing and with strangers.' },
      {
        check: {
          ask: 'Which question means “Do you study in the evening?” (tu)',
          replies: ['Est-ce que tu étudies le soir ?', 'Est-ce tu étudies le soir ?', 'Tu est-ce que étudies le soir ?'],
          right: 0,
          why: 'Est-ce que goes in front of the whole sentence: est-ce que tu étudies le soir ? Without que, or in the middle, it is not French.',
        },
      },
      { say: 'Last, yes and no. If a question is negative and you disagree, you say si, not oui. Tu ne travailles pas ? Si, je travaille. Si means yes, I do.' },
      { say: 'To check your own verbs: find the person, take the stem, add the ending, then look for the boot. Accents decide it: j’achète, never “j’achete.”' },
      { say: 'Manger and commencer also change, but only in nous: mangeons, commençons. Boot verbs change in je, tu, il and ils. Learn both as rules, not oddities.' },
      {
        lab: {
          title: 'Madame Odile’s questions',
          at: 2,
          intro: 'Come over to the bakery counter. Madame Odile asks you questions between loaves. Answer each one correctly.',
          steps: [
            { do: 'Hear the first question', see: 'Madame Odile asks: « Est-ce que vous achetez du pain tous les jours ? » That means: do you buy bread every day?' },
            {
              do: 'Answer with a yes',
              ask: 'Which answer is right?',
              replies: ['Oui, j’achète du pain tous les jours.', 'Oui, j’achetez du pain tous les jours.', 'Oui, nous achète du pain.'],
              right: 0,
              why: 'Je is in the boot, so j’achète with the accent and no ending. J’achetez mixes two persons.',
            },
            {
              do: 'Answer a negative question',
              ask: 'She asks « Vous ne mangez pas de pain ? » You do eat bread. What do you say?',
              replies: ['Non, je mange du pain.', 'Si, je mange du pain.', 'Oui, je ne mange pas.'],
              right: 1,
              why: 'After a negative question, si means yes, I do: si, je mange du pain. Non would mean you do not eat it.',
            },
            {
              do: 'Say how often',
              ask: 'You never eat cheese. What do you say?',
              replies: ['Je mange jamais du fromage.', 'Je ne jamais mange de fromage.', 'Je ne mange jamais de fromage.'],
              right: 2,
              why: 'Ne goes before the verb and jamais after it, and du turns into de: je ne mange jamais de fromage.',
            },
          ],
          record: 'Write six questions you could ask a classmate about his week, using est-ce que, où or quand.',
          after: 'Verbs that shift, words for how often, and questions that really ask. That is real conversation.',
        },
      },
      {
        listen: {
          text: 'Elle préfère le thé, mais son mari préfère le café.',
          ask: 'Who prefers coffee?',
          replies: ['Her husband', 'She does', 'Both of them'],
          right: 0,
          why: 'Mais means but: she prefers tea, but son mari, her husband, prefers coffee. The two verbs sound alike, so listen for mais.',
        },
      },
      { translate: { ask: 'Write in French: I often buy bread.', accept: ['J’achète souvent du pain.', 'j’achète du pain souvent'], hint: 'J’ach… souvent du pain.' } },
      { translate: { ask: 'Write in French: Do you work on Sundays? (tu)', accept: ['Est-ce que tu travailles le dimanche ?', 'Tu travailles le dimanche ?'], hint: 'Est-ce que tu …' } },
      { translate: { ask: 'Write in French: We never work on Sundays.', accept: ['Nous ne travaillons jamais le dimanche.'], hint: 'Nous ne … jamais …' } },
      {
        note: {
          prompt: 'Write five questions about someone’s day and your own answers, with est-ce que, a how-often word and one boot verb.',
          example: 'Est-ce que tu achètes du pain tous les jours ? Oui, j’achète du pain souvent.',
        },
      },
      { pause: 'Des questions ? Any questions about boot verbs, est-ce que or si? Ask me — hold V to talk, or type it.' },
      { say: 'Next time you do something routine, say what it is and how often in French. “J’achète du pain parfois.” Small, daily, and it sticks.' },
    ],
    recap: [
      'Boot verbs change spelling in je, tu, il, ils: j’achète, je préfère, j’appelle. Nous and vous keep the plain stem.',
      'How-often words go after the verb: toujours, souvent, parfois, rarement. Ne … jamais means never, and du becomes de after it.',
      'Questions: raise your voice, put est-ce que in front, or start with où, quand or à quelle heure and then est-ce que.',
      'Answer a negative question with si for yes: Vous ne mangez pas de pain ? Si, je mange du pain.',
    ],
    words: [
      { term: 'acheter', means: 'to buy', say: 'ahsh-tay' },
      { term: 'préférer', means: 'to prefer', say: 'pray-fay-ray' },
      { term: 'appeler', means: 'to call', say: 'ah-play' },
      { term: 'toujours', means: 'always', say: 'too-zhoor' },
      { term: 'souvent', means: 'often', say: 'soo-vahN' },
      { term: 'parfois', means: 'sometimes', say: 'pahr-fwah' },
      { term: 'rarement', means: 'rarely', say: 'rahr-mahN' },
      { term: 'jamais', means: 'never', say: 'zhah-meh' },
      { term: 'est-ce que', means: 'question marker', say: 'ehs kuh' },
      { term: 'tous les soirs', means: 'every evening', say: 'too lay swahr' },
      { term: 'si', means: 'yes (to a negative question)', say: 'see' },
    ],
    homework: {
      deed: 'Write 6 est-ce que questions about a routine and answer them',
      how: '1. Write six questions in French about someone’s routine, using est-ce que, où, quand or à quelle heure, and at least one how-often word. 2. Ask them to a friend, a classmate, a language-exchange partner, or yourself in a voice memo. 3. Write the six answers as full French sentences using il or elle (« Il achète du pain tous les matins »). 4. Check each verb ending against the six-form pattern. Keep the page.',
      link: 'https://www.wordreference.com/conj/frverbs.aspx',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'fren102-9',
    title: 'On the job: serving a French-speaking customer',
    minutes: 14,
    goals: [
      'Take an order from a French-speaking customer and write the ticket',
      'Handle an allergy the safe way: repeat it, write it, check',
      'Ask for a repeat or a slower pace instead of guessing',
    ],
    steps: [
      {
        say: 'Bonjour! Unit three is the real job. Today you are the server. A French-speaking visitor walks into the café where you work, and you take the order.',
        board: {
          title: 'FREN 102 · Lesson 9: Serving a customer',
          lines: [
            'The case: a visitor orders at your counter',
            'The tool: the menu (la carte) and an order ticket',
            'The words: sur place, à emporter, allergique',
            'The result: a clean ticket for the kitchen',
          ],
        },
      },
      { say: 'Good servers keep it short and warm. Bonjour, then Vous désirez ? That is your whole opening. Smile first and French second.' },
      {
        say: 'Two questions come next. Sur place ou à emporter? asks here or to go. Then Et avec ça? asks anything else. Counters in France ask both all day.',
        board: {
          title: 'À la caisse',
          lines: [
            'Vous désirez ? = What would you like?',
            'Sur place ou à emporter ? = Here or to go?',
            'Et avec ça ? = Anything else?',
            'Ça fait six euros. = That’s six euros.',
            'Bonne journée ! = Have a good day!',
          ],
        },
      },
      { phrase: { text: 'Vous désirez ?', say: 'voo day-zee-ray', means: 'What would you like?' } },
      { phrase: { text: 'Sur place ou à emporter ?', say: 'sewr plahs oo ah ahN-pohr-tay', means: 'Here or to go?' } },
      { speak: { text: 'Et avec ça ?', say: 'ay ah-vehk sah', means: 'Anything else?' } },
      {
        say: 'Now the tool: the order ticket. It is short, in your shop’s own language, and a cook reads it at a glance. French is for talking, not the ticket.',
        board: {
          title: 'Customer says → ticket reads',
          lines: [
            '« Un café crème et un croissant. » → 1 café crème, 1 croissant',
            '« À emporter, s’il vous plaît. » → TO GO',
            '« Sans sucre. » → NO SUGAR',
            '« Je suis allergique aux noix. » → ALLERGY: nuts (ask which)',
          ],
        },
      },
      { say: 'Allergies are the one part of this job where a mistake can hurt someone. If a customer says allergique, stop, repeat it back, and write it down.' },
      { phrase: { text: 'Je suis allergique aux noix.', say: 'zhuh swee zah-lehr-zheek oh nwah', means: 'I’m allergic to nuts.' } },
      { say: 'You ask it like this: Vous êtes allergique à quelque chose ? That is: are you allergic to anything? And you repeat back: Aux noix, d’accord. Je note.' },
      {
        check: {
          ask: 'A customer says “Je suis allergique aux noix.” What is the right first move?',
          replies: ['Say “No problem” and take the order', 'Repeat it, write ALLERGY on the ticket, and tell the kitchen', 'Tell her the pastry is probably fine'],
          right: 1,
          why: 'An allergy is a safety matter. Repeat it to be sure, put it on the ticket in plain capitals, and let the kitchen or manager say what is safe. Never guess.',
        },
      },
      { say: 'Never promise a dish is safe unless the kitchen or manager has said so. Say: Je vérifie avec la cuisine. That is honest, and it protects both of you.' },
      {
        say: 'Understanding is half the job. If you lose a sentence, ask again instead of guessing. Pardon ? and Plus lentement cost you nothing.',
        board: {
          title: 'When you do not understand',
          lines: [
            'Pardon ? = Sorry?',
            'Répétez, s’il vous plaît. = Please repeat.',
            'Plus lentement, s’il vous plaît. = More slowly, please.',
            'Je ne comprends pas. = I don’t understand.',
            'Un instant, je vérifie. = One moment, I’ll check.',
          ],
        },
      },
      { phrase: { text: 'Plus lentement, s’il vous plaît.', say: 'plew lahN-tuh-mahN, seel voo pleh', means: 'More slowly, please.' } },
      { speak: { text: 'Je vérifie avec la cuisine.', say: 'zhuh vay-ree-fee ah-vehk lah kwee-zeen', means: 'I’ll check with the kitchen.' } },
      { speak: { text: 'Répétez, s’il vous plaît.', say: 'ray-pay-tay, seel voo pleh', means: 'Please repeat that.' } },
      { say: 'Courtesy is part of the job: bonjour as they come in, merci as you hand it over, bonne journée as they go. Tone outlasts the order.' },
      { say: 'A bakery counter works the same way. Madame Odile says bonjour first, names the price, and always ends with merci, au revoir. Copy her rhythm.' },
      { say: 'The result is a handoff. You give the ticket to the kitchen and say it in order: table, items, how it goes, allergy. Two seconds, and no surprises.' },
      {
        check: {
          ask: 'Where does allergy information go on a ticket?',
          replies: ['In the middle of the item list', 'On its own line, in capitals', 'Nowhere: you tell the cook later'],
          right: 1,
          why: 'An allergy is the most important line on the ticket, so it stands alone in capitals where the kitchen cannot skip it.',
        },
      },
      {
        lab: {
          title: 'Taking Bastien’s order',
          at: 1,
          intro: 'Come over to the café table. Bastien plays a visitor, and you are the server. Take his order and write the ticket.',
          steps: [
            { do: 'Greet him and listen', see: 'Bastien says: « Bonjour ! Un café crème et un croissant, s’il vous plaît. Sans sucre. » It sounds quick, but every piece is a word you know.' },
            {
              do: 'Write what he said',
              ask: 'Which ticket matches?',
              replies: ['1 café crème, 1 croissant, no sugar', '1 café, 2 croissants', '1 thé, 1 croissant'],
              right: 0,
              why: 'Un café crème, un croissant, sans sucre: one coffee with milk, one croissant, no sugar. Un means one.',
            },
            {
              do: 'Hear how it goes',
              ask: 'He says “À emporter.” What goes on the ticket?',
              replies: ['HERE', 'NO SUGAR', 'TO GO'],
              right: 2,
              why: 'À emporter means to carry out, so TO GO. Sur place is here.',
            },
            { do: 'Hear about an allergy', see: 'He adds, slowly: « Je suis allergique aux noix. » You nod, repeat it back, and write it on its own line in capitals.' },
            {
              do: 'Answer him',
              ask: 'What do you say back to him?',
              replies: ['Les noix, c’est bon !', 'Aux noix, d’accord. Je vérifie avec la cuisine.', 'Non, merci.'],
              right: 1,
              why: 'Repeat the allergy to confirm it, then say you will check with the kitchen. Never promise it is safe on your own.',
            },
          ],
          record: 'Write the finished ticket for this order, and the one sentence you say to the kitchen.',
          after: 'A short ticket, an allergy repeated back, a check with the kitchen. That is the job done right.',
        },
      },
      {
        listen: {
          text: 'Un thé, un croissant, à emporter, sans lait.',
          ask: 'What goes on the ticket?',
          replies: ['1 tea, 1 croissant, to go, no milk', '1 coffee, 1 croissant, here, no milk', '1 tea, 2 croissants, to go'],
          right: 0,
          why: 'Un thé, un croissant, à emporter, sans lait. Sans is without, and à emporter is to go.',
        },
      },
      { translate: { ask: 'Write in French: Here or to go?', accept: ['Sur place ou à emporter ?'], hint: 'Sur … ou à …' } },
      { translate: { ask: 'Write in French: I’ll check with the kitchen.', accept: ['Je vérifie avec la cuisine.'], hint: 'Je vérifie …' } },
      { translate: { ask: 'Write in French: More slowly, please.', accept: ['Plus lentement, s’il vous plaît.'], hint: 'Plus … s’il vous plaît.' } },
      {
        note: {
          prompt: 'Write the short line you would say to the kitchen for a ticket with an allergy: table, items, how, allergy.',
          example: 'Table 4: un café crème, un croissant, sur place. Allergie : noix.',
        },
      },
      { pause: 'Des questions ? Any questions about the ticket, allergies or asking for a repeat? Ask me — hold V to talk, or type it.' },
      { say: 'Do not switch to English the moment a customer struggles, but do not make anyone suffer either. The aim is to serve well, not to prove your French.' },
    ],
    recap: [
      'Open with bonjour and vous désirez ? Then sur place ou à emporter ? and et avec ça ? Close with ça fait… and bonne journée.',
      'Write the ticket in your shop’s language. Allergies go on their own line in capitals, repeated back to the customer.',
      'Never promise a dish is safe unless the kitchen or manager says so: je vérifie avec la cuisine.',
      'If you do not understand, ask: répétez, s’il vous plaît, or plus lentement. Do not guess.',
    ],
    words: [
      { term: 'sur place', means: 'here, to eat in', say: 'sewr plahs' },
      { term: 'à emporter', means: 'to go, take-out', say: 'ah ahN-pohr-tay' },
      { term: 'la carte', means: 'the menu', say: 'lah kahrt' },
      { term: 'la commande', means: 'the order', say: 'lah koh-mahNd' },
      { term: 'allergique', means: 'allergic', say: 'ah-lehr-zheek' },
      { term: 'sans gluten', means: 'gluten-free', say: 'sahN glew-tehn' },
      { term: 'noter', means: 'to note, to write down', say: 'noh-tay' },
      { term: 'vérifier', means: 'to check', say: 'vay-ree-fyay' },
      { term: 'répétez', means: 'repeat (polite)', say: 'ray-pay-tay' },
      { term: 'lentement', means: 'slowly', say: 'lahN-tuh-mahN' },
      { term: 'un instant', means: 'one moment', say: 'uhN naN-stahN' },
      { term: 'bonne journée', means: 'have a good day', say: 'bohn zhoor-nay' },
    ],
    homework: {
      deed: 'Make a French server’s cheat card and write two practice tickets',
      how: '1. On a card or in a document, write 12 lines, French on the left and English on the right: greetings, vous désirez, sur place ou à emporter, et avec ça, allergique, répétez, plus lentement, je vérifie, ça fait…, bonne journée. 2. Say each aloud using the pronunciation in your notes. 3. Write two practice tickets from these lines: « Deux thés et une tarte, à emporter. » and « Un café, sans lait. Je suis allergique aux noix. » 4. Keep the card: it is working French you could pin up at a real café job.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'fren102-10',
    title: 'Booking by email: a rendez-vous and a confirmation',
    minutes: 14,
    goals: [
      'Write a short, polite French email that asks for an appointment',
      'Confirm or change an appointment with the day, the hour and an alternative',
      'Use the openings and closings French offices expect',
    ],
    steps: [
      {
        say: 'Bonjour! Today’s case: a client writes to you in French to book an appointment, and you answer. It is the most common French email at work.',
        board: {
          title: 'FREN 102 · Lesson 10: Booking by email',
          lines: [
            'The case: a client asks for a rendez-vous',
            'The tool: email, plus a calendar',
            'The words: libre, confirmer, annuler',
            'The result: a clear confirmation email',
          ],
        },
      },
      {
        say: 'A French work email has a shape: subject line, greeting, two or three short sentences, closing, your name. Follow it nearly word for word.',
        board: {
          title: 'The parts of an email',
          lines: [
            'Objet : (the subject line)',
            'Bonjour Madame, / Bonjour Monsieur, (first email)',
            'Two or three short sentences',
            'Cordialement, · Bien cordialement, (closing)',
            'Your name, and your role if it helps',
          ],
        },
      },
      {
        say: 'Here is the client’s email. You can already read most of it. Notice how short it is, and notice the day and the hour, which are what you must answer.',
        board: {
          title: 'Objet : Rendez-vous jeudi',
          lines: [
            'Bonjour Monsieur Garcia,',
            'Je voudrais un rendez-vous jeudi prochain à 10 h.',
            'Est-ce que vous êtes libre à cette heure ?',
            'Cordialement,',
            'Claire Martin',
          ],
        },
      },
      { say: 'Objet is the subject line. Bonjour Madame or Bonjour Monsieur opens a first email. Cordialement closes it. Salut and bises are for friends only.' },
      { phrase: { text: 'Je voudrais un rendez-vous mardi.', say: 'zhuh voo-dreh uhN rahN-day-voo mahr-dee', means: 'I’d like an appointment on Tuesday.' } },
      { phrase: { text: 'Est-ce que vous êtes libre jeudi à dix heures ?', say: 'ehs kuh voo zeht lee-bruh zhuh-dee ah dee zuhr', means: 'Are you free Thursday at ten?' } },
      { speak: { text: 'Je suis libre mercredi à quatorze heures.', say: 'zhuh swee lee-bruh mehr-kruh-dee ah kah-tohr-zuhr', means: 'I’m free Wednesday at 2 p.m.' } },
      { say: 'To say which week, add prochain or the words la semaine prochaine, next week. Jeudi prochain is next Thursday. Cette semaine is this week.' },
      {
        say: 'Your reply confirms the day, the hour and the place. Repeat them exactly so the client can check. A good confirmation leaves no room for doubt.',
        board: {
          title: 'Objet : Confirmation de votre rendez-vous',
          lines: [
            'Bonjour Madame Martin,',
            'Votre rendez-vous est confirmé : jeudi, 14 h.',
            'Adresse : 12 rue Victor Hugo.',
            'Bien cordialement,',
            'Léo Garcia',
          ],
        },
      },
      { speak: { text: 'Votre rendez-vous est confirmé.', say: 'voh-truh rahN-day-voo eh kohN-feer-may', means: 'Your appointment is confirmed.' } },
      {
        check: {
          ask: 'Which closing fits a first email to a stranger at work?',
          replies: ['Bises !', 'Cordialement,', 'À plus !'],
          right: 1,
          why: 'Cordialement is the standard polite closing. Bises and à plus are for friends and would feel too casual in a first work email.',
        },
      },
      { say: 'If the time fails, offer another: Je ne suis pas libre mardi, mais je suis libre jeudi. To cancel, say: Je voudrais annuler mon rendez-vous.' },
      { phrase: { text: 'Je ne suis pas libre mardi, mais je suis libre jeudi.', say: 'zhuh nuh swee pah lee-bruh mahr-dee, meh zhuh swee lee-bruh zhuh-dee', means: 'I’m not free Tuesday, but I’m free Thursday.' } },
      { phrase: { text: 'Je voudrais annuler mon rendez-vous.', say: 'zhuh voo-dreh ah-new-lay mohN rahN-day-voo', means: 'I’d like to cancel my appointment.' } },
      { speak: { text: 'Bien cordialement.', say: 'byaN kohr-dyahl-mahN', means: 'Kind regards.' } },
      {
        check: {
          ask: 'You are not free Tuesday. What is the helpful reply?',
          replies: ['Je ne suis pas libre mardi.', 'Non.', 'Je ne suis pas libre mardi, mais je suis libre jeudi.'],
          right: 2,
          why: 'A good work reply gives a way forward: not free Tuesday, but free Thursday. A bare no leaves the client stuck.',
        },
      },
      { say: 'Privacy matters at a clinic, a bank or a lawyer. Offices often avoid private details in ordinary email, so confirm only the time and place.' },
      { say: 'Put the appointment in your calendar as you confirm it: the day, the 24-hour time, the client’s name. Google Calendar and Outlook work in French.' },
      { say: 'Reply within a working day. A short, quick answer is polite in any language, and a client who waits three days may book somewhere else.' },
      {
        solve: {
          title: 'The slot',
          prompt: 'An appointment begins at 10 h 15 and lasts 45 minutes. At what hour does it end? It ends on the hour, so type just the hour.',
          answer: 11,
          unit: 'h',
          hints: ['Add the forty-five minutes to 10 h 15.', '10 h 15 plus 45 minutes reaches the next whole hour.'],
          solution: '10 h 15 + 45 minutes = 11 h 00. So the next appointment can start at 11 h.',
        },
      },
      { say: 'Check three facts before you send: the day, the hour and the name. A wrong hour is the one mistake a client will remember.' },
      {
        lab: {
          title: 'The appointment book',
          at: 0,
          intro: 'Come over to the demonstration table. An appointment book lies open, with one email to answer. Help me write the reply.',
          steps: [
            { do: 'Read the email', see: 'Claire Martin writes: « Bonjour Monsieur Garcia, je voudrais un rendez-vous jeudi prochain à 10 h. Est-ce que vous êtes libre ? Cordialement, Claire Martin »' },
            { do: 'Check the book', see: 'Thursday at 10 h is taken, but Thursday at 14 h is free, and so is Friday at 10 h.' },
            {
              do: 'Choose the reply',
              ask: 'Which reply is best?',
              replies: ['Je ne suis pas libre.', 'Je ne suis pas libre à 10 h, mais je suis libre jeudi à 14 h.', 'Cordialement.'],
              right: 1,
              why: 'You name the problem and offer an alternative in one sentence. The first reply is a dead end, and the third says nothing.',
            },
            {
              do: 'Choose the greeting',
              ask: 'How does your reply begin?',
              replies: ['Salut Claire !', 'Hello Claire,', 'Bonjour Madame Martin,'],
              right: 2,
              why: 'She wrote Monsieur Garcia, so you answer in the same polite form: Bonjour Madame Martin.',
            },
          ],
          record: 'Write your full reply in French: a subject line, a greeting, the new time, a closing and your name.',
          after: 'You read it, checked the book and offered a real alternative. That is a complete working email.',
        },
      },
      {
        listen: {
          text: 'Votre rendez-vous est jeudi à quatorze heures.',
          ask: 'When is the appointment?',
          replies: ['Thursday at 2 p.m.', 'Tuesday at 2 p.m.', 'Thursday at 4 p.m.'],
          right: 0,
          why: 'Jeudi is Thursday, and quatorze heures is 14 h, which is 2 p.m. Quatre heures would be 4 o’clock.',
        },
      },
      { translate: { ask: 'Write in French: I would like an appointment on Thursday.', accept: ['Je voudrais un rendez-vous jeudi.'], hint: 'Je voudrais un … jeudi.' } },
      { translate: { ask: 'Write in French: Are you free on Friday? (vous)', accept: ['Est-ce que vous êtes libre vendredi ?', 'Vous êtes libre vendredi ?'], hint: 'Est-ce que vous …' } },
      { translate: { ask: 'Write in French: Your appointment is confirmed.', accept: ['Votre rendez-vous est confirmé.'], hint: 'Votre rendez-vous est …' } },
      {
        note: {
          prompt: 'Write a short French email asking a business for an appointment on a day and hour you choose. Close with Cordialement.',
          example: 'Objet : Rendez-vous. Bonjour Madame, je voudrais un rendez-vous jeudi à 10 h. Cordialement, Alex Lee',
        },
      },
      { pause: 'Des questions ? Any questions about the email’s parts or about confirming a time? Ask me — hold V to talk, or type it.' },
      { say: 'Write only what you could say aloud. If you copy a sentence from a translator, read it out loud. If you cannot say it, do not send it.' },
    ],
    recap: [
      'A work email: Objet, Bonjour Madame or Monsieur, two or three short sentences, Cordialement, your name.',
      'Ask with je voudrais un rendez-vous and est-ce que vous êtes libre ? Answer with je suis libre, or offer a way out with mais.',
      'A confirmation repeats the day, the hour and the place: votre rendez-vous est confirmé.',
      'Keep private details out of ordinary email, and put the appointment in your calendar at once.',
    ],
    words: [
      { term: 'le rendez-vous', means: 'the appointment, the meeting', say: 'luh rahN-day-voo' },
      { term: 'libre', means: 'free', say: 'lee-bruh' },
      { term: 'confirmer', means: 'to confirm', say: 'kohN-feer-may' },
      { term: 'annuler', means: 'to cancel', say: 'ah-new-lay' },
      { term: 'l’objet', means: 'the subject line', say: 'lohb-zheh' },
      { term: 'cordialement', means: 'kind regards', say: 'kohr-dyahl-mahN' },
      { term: 'bonjour Madame', means: 'hello, Madam (formal)', say: 'bohN-zhoor mah-dahm' },
      { term: 'prochain', means: 'next', say: 'proh-shaN' },
      { term: 'la semaine prochaine', means: 'next week', say: 'lah suh-mehn proh-shehn' },
      { term: 'mais', means: 'but', say: 'meh' },
      { term: 'l’adresse', means: 'the address', say: 'lah-drehs' },
    ],
    homework: {
      deed: 'Write a French booking email and its reply, and set the event in a calendar',
      how: '1. Write a short email in French asking an imaginary business (a dentist, a hair salon, a language tutor) for an appointment on a day and hour. Do not send it. 2. Write the reply: confirm, or say you are not free and offer another time with mais. 3. Put the appointment in a calendar app with a French title and the 24-hour time. 4. Keep both emails and a screenshot of the calendar.',
      link: 'https://calendar.google.com',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'fren102-11',
    title: 'Reading a work schedule: le planning',
    minutes: 14,
    goals: [
      'Read a weekly schedule in French: days, hours and days off',
      'Say and write who works when, using -er verbs and the 24-hour clock',
      'Message a coworker about a shift clearly and politely',
    ],
    steps: [
      {
        say: 'Bonjour! Today’s case: a bakery posts its weekly schedule, le planning. You must read yours and tell a coworker about a change.',
        board: {
          title: 'FREN 102 · Lesson 11: Le planning',
          lines: [
            'The case: the bakery’s weekly schedule',
            'The tool: a grid in Excel or Google Sheets',
            'The words: repos, de … à …, commencer, terminer',
            'The result: a short, clear message to a coworker',
          ],
        },
      },
      { say: 'Bakeries start early. Madame Odile’s counter opens at seven, and the bread is made long before. A planning tells everyone who is there and when.' },
      {
        say: 'Here is a real-looking planning. A name, then the days and hours. Repos means a day off, and the 24-hour clock is the norm on every grid.',
        board: {
          title: 'Le planning de la semaine',
          lines: [
            'Odile : lun, mar, jeu, ven 6 h–13 h · sam 6 h–12 h',
            'Odile : mer et dim repos',
            'Léo : mar à sam 7 h–14 h · dim et lun repos',
            'Inès : lun, mer, ven 13 h–19 h · le reste, repos',
            'repos = day off · congé = time off',
          ],
        },
      },
      {
        say: 'Days are shortened: lun, mar, mer, jeu, ven, sam, dim. And de … à … gives a span: de 7 h à 14 h is 7 a.m. to 2 p.m. Learn the seven by heart.',
        board: {
          title: 'Les jours, en abrégé',
          lines: [
            'lun · mar · mer · jeu · ven · sam · dim',
            'de 7 h à 14 h = 7 a.m. to 2 p.m.',
            'mar à sam = Tuesday to Saturday',
            'tôt = early · tard = late',
          ],
        },
      },
      { phrase: { text: 'Je travaille de six heures à treize heures.', say: 'zhuh trah-vahy duh see zuhr ah trehz uhr', means: 'I work from 6 a.m. to 1 p.m.' } },
      { phrase: { text: 'Le mercredi, c’est mon jour de repos.', say: 'luh mehr-kruh-dee, seh mohN zhoor duh ruh-poh', means: 'Wednesday is my day off.' } },
      { speak: { text: 'Qui travaille samedi ?', say: 'kee trah-vahy sahm-dee', means: 'Who works on Saturday?' } },
      { say: 'Read a grid in order: the day first, then the hours, then look for repos. A wrong day is the mistake that gets people sent home. Slow down there.' },
      { say: 'Notice the small words. Lundi alone is this coming Monday, but le lundi is every Monday. On a planning, that little le makes all the difference.' },
      { phrase: { text: 'Je ne travaille pas le jeudi.', say: 'zhuh nuh trah-vahy pah luh zhuh-dee', means: 'I don’t work on Thursdays.' } },
      { phrase: { text: 'Je termine tard le vendredi.', say: 'zhuh tehr-meen tahr luh vahN-druh-dee', means: 'I finish late on Fridays.' } },
      {
        check: {
          ask: 'Léo’s row says “mar à sam 7 h–14 h.” On which of these days does he work?',
          replies: ['Monday', 'Friday', 'Sunday'],
          right: 1,
          why: 'Mar à sam is Tuesday to Saturday, so Friday falls inside it. Monday and Sunday are his days off.',
        },
      },
      {
        solve: {
          title: 'A week’s hours',
          prompt: 'Odile works lundi, mardi, jeudi and vendredi from 6 h to 13 h, and samedi from 6 h to 12 h. Mercredi and dimanche are repos. How many hours is that in the week?',
          answer: 34,
          unit: 'hours',
          hints: ['Work out one day first: 6 h to 13 h is how many hours?', 'Four days of 7 hours, plus one day of 6 hours.'],
          solution: '6 h to 13 h is 7 hours, and there are four such days: 28 hours. Saturday, 6 h to 12 h, is 6 hours. 28 + 6 = 34.',
          after: 'Thirty-four hours. That is the total a payroll sheet would show for Odile.',
        },
      },
      { say: 'Now use verbs you know. Je commence à six heures. Je termine à treize heures. Terminer, to finish, is a regular -er verb: no new endings.' },
      { speak: { text: 'Je commence à six heures et je termine à treize heures.', say: 'zhuh koh-mahNs ah see zuhr ay zhuh tehr-meen ah trehz uhr', means: 'I start at six and I finish at one.' } },
      {
        say: 'Messaging a coworker. Be short, name the day and the hour, and ask a clear question. Coworkers at your level usually say tu, and a manager gets vous.',
        board: {
          title: 'A message to a coworker',
          lines: [
            'Salut Léo, tu travailles samedi ?',
            'Oui, je commence à 7 h.',
            'Est-ce que tu es libre dimanche ?',
            'Non, c’est mon jour de repos.',
            'Merci ! · De rien ! = You’re welcome!',
          ],
        },
      },
      {
        check: {
          ask: 'You message your manager, Madame Odile. Which opening fits?',
          replies: ['Salut Odile, ça va ?', 'Hey, tu travailles samedi ?', 'Bonjour Madame, est-ce que vous travaillez samedi ?'],
          right: 2,
          why: 'A manager gets bonjour and vous unless she asks you to say tu. Salut and hey are for friends.',
        },
      },
      { say: 'A schedule is a promise to others. If you cannot come, say so early, with the day and hour, and say sorry: désolé for a man, désolée for a woman.' },
      { speak: { text: 'Désolé, je suis en retard.', say: 'day-zoh-lay, zhuh swee zahN ruh-tahr', means: 'Sorry, I’m late.' } },
      { say: 'Rules on hours, breaks and days off differ by country and state, and a contract can add its own. The planning is a tool; ask your manager.' },
      { say: 'To get next week’s grid, ask politely: Je voudrais le planning de la semaine prochaine, s’il vous plaît. You already know every word of it.' },
      {
        lab: {
          title: 'The chalk planning',
          at: 2,
          intro: 'Come over to the bakery counter. Madame Odile has chalked the week’s planning on a board behind her. Read it with me.',
          steps: [
            { do: 'Read the board', see: 'The chalk says: « Odile : lun, mar, jeu, ven 6 h–13 h · sam 6 h–12 h. Léo : mar à sam 7 h–14 h. Inès : lun, mer, ven 13 h–19 h. »' },
            {
              do: 'Find who opens',
              ask: 'Who is at the counter at 6 h on Thursday?',
              replies: ['Léo', 'Inès', 'Odile'],
              right: 2,
              why: 'Only Odile starts at 6 h on Thursday: jeu 6 h–13 h. Léo starts at 7 h and Inès at 13 h.',
            },
            {
              do: 'Find Wednesday morning',
              ask: 'Who works at 8 h on Wednesday?',
              replies: ['Odile', 'Léo', 'Inès'],
              right: 1,
              why: 'Odile has Wednesday off and Inès starts at 13 h. Léo works Tuesday to Saturday from 7 h, so he is there.',
            },
            {
              do: 'Ask Inès a question',
              ask: 'You ask Inès, a coworker, if she works on Saturday. What do you say?',
              replies: ['Tu travailles samedi ?', 'Vous travaillons samedi ?', 'Il travaille samedi ?'],
              right: 0,
              why: 'Inès is a coworker, so tu, with the -es ending: tu travailles. Vous would need -ez, and il would be about someone else.',
            },
            { do: 'Hear her answer', see: 'Inès says: « Non, le samedi, c’est mon jour de repos. » She works Monday, Wednesday and Friday only.' },
          ],
          record: 'Write the planning for your own week in French: days, hours and days off, like a bakery’s chalk board.',
          after: 'Names, days, hours, repos. You can read any planning now, in any shop.',
        },
      },
      {
        listen: {
          text: 'Léo travaille de sept heures à quatorze heures.',
          ask: 'When does Léo finish?',
          replies: ['At 2 p.m.', 'At 4 p.m.', 'At 7 p.m.'],
          right: 0,
          why: 'Quatorze heures is 14 h, which is 2 p.m. Sept heures is when he starts.',
        },
      },
      { translate: { ask: 'Write in French: Wednesday is my day off.', accept: ['Le mercredi, c’est mon jour de repos.', 'Mercredi, c’est mon jour de repos.', 'Le mercredi est mon jour de repos.'], hint: '… c’est mon jour de repos.' } },
      { translate: { ask: 'Write in French: Do you work on Saturday? (tu)', accept: ['Tu travailles samedi ?', 'Est-ce que tu travailles samedi ?'], hint: 'Tu … samedi ?' } },
      { translate: { ask: 'Write in French: I start at seven and finish at two.', accept: ['Je commence à sept heures et je termine à quatorze heures.', 'Je commence à sept heures et je termine à deux heures.', 'Je commence à 7 h et je termine à 14 h.'], hint: 'Je commence … je termine …' } },
      {
        note: {
          prompt: 'Write a short message to a coworker, in French, asking if he works on a day and at what hour he starts.',
          example: 'Salut Léo, tu travailles samedi ? Tu commences à quelle heure ?',
        },
      },
      { pause: 'Des questions ? Any questions about reading the planning or messaging a coworker? Ask me — hold V to talk, or type it.' },
      { say: 'This week, write your own timetable the French way: the day, the hours, the repos. Keep it on your phone. It is real planning vocabulary.' },
    ],
    recap: [
      'A planning is a grid: names, days (lun … dim), hours on the 24-hour clock, and repos for a day off.',
      'De 7 h à 14 h gives the span, and mar à sam gives a range of days. Read the day first, then the hours.',
      'Je commence à… and je termine à… tell your own shift. Tu is for a coworker, vous for a manager.',
      'Tell people early if you cannot come, with the day and the hour. Désolé, or désolée if you are a woman.',
    ],
    words: [
      { term: 'le planning', means: 'the schedule', say: 'luh plah-neeng' },
      { term: 'le jour de repos', means: 'the day off', say: 'luh zhoor duh ruh-poh' },
      { term: 'le congé', means: 'time off, leave', say: 'luh kohN-zhay' },
      { term: 'terminer', means: 'to finish, to end', say: 'tehr-mee-nay' },
      { term: 'tôt', means: 'early', say: 'toh' },
      { term: 'tard', means: 'late', say: 'tahr' },
      { term: 'de rien', means: 'you’re welcome', say: 'duh ryaN' },
      { term: 'désolé', means: 'sorry (said by a man)', say: 'day-zoh-lay' },
      { term: 'désolée', means: 'sorry (said by a woman)', say: 'day-zoh-lay' },
      { term: 'qui', means: 'who', say: 'kee' },
    ],
    homework: {
      deed: 'Build a French weekly schedule for a small shop in a spreadsheet',
      how: '1. In Google Sheets, Excel or on paper, make a grid with the days (lun to dim) across and three imaginary staff down the side. 2. Fill each cell with 24-hour hours such as 7 h–14 h, or repos. 3. Add a total of hours for each person. 4. Write three short chat messages in French to a coworker about a shift (tu) and one to the manager (vous). 5. Keep the sheet and the messages.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'fren102-12',
    title: 'The phone: a message slip and a voicemail',
    minutes: 14,
    goals: [
      'Answer a call at work and take a message in French',
      'Say and write a phone number, and spell a name with French letters',
      'Leave a short, clear voicemail',
    ],
    steps: [
      {
        say: 'Bonjour! Today’s case: a client calls, and your manager is out. You take the message. Then you leave one of your own.',
        board: {
          title: 'FREN 102 · Lesson 12: Au téléphone',
          lines: [
            'The case: a call, and a manager who is out',
            'The tool: a message slip',
            'The words: à l’appareil, ne quittez pas',
            'The result: a clear message and a short voicemail',
          ],
        },
      },
      { say: 'At work you answer with bonjour, the name of the place and your name. At home, friends often say allô. Both are normal, and both are quick.' },
      {
        say: 'Here is a call, line by line. The caller wants Madame Leroy, who is out. You offer to take a message and ask for the name and the number.',
        board: {
          title: 'Au téléphone',
          lines: [
            'Bonjour, café Odile, Alex à l’appareil.',
            'Je voudrais parler à Madame Leroy.',
            'Elle n’est pas là. Je prends un message ?',
            'Votre nom, s’il vous plaît ? Votre numéro ?',
            'Ne quittez pas. = Hold the line.',
          ],
        },
      },
      { say: 'À l’appareil means on the phone. Alex à l’appareil is Alex speaking. Parler à is to speak to. Elle n’est pas là means she is not here.' },
      { phrase: { text: 'Je voudrais parler à Madame Leroy.', say: 'zhuh voo-dreh pahr-lay ah mah-dahm luh-rwah', means: 'I’d like to speak to Madame Leroy.' } },
      { phrase: { text: 'Elle n’est pas là.', say: 'ehl neh pah lah', means: 'She isn’t here.' } },
      { phrase: { text: 'Ne quittez pas.', say: 'nuh kee-tay pah', means: 'Hold the line.' } },
      { speak: { text: 'Je prends un message ?', say: 'zhuh prahN uhN meh-sahzh', means: 'Shall I take a message?' } },
      {
        say: 'French phone numbers have ten digits, said in pairs. You know every number you need. Read the board aloud, then say your own number the same way.',
        board: {
          title: 'Un numéro de téléphone',
          lines: [
            '06 12 34 56 78',
            'zéro six · douze · trente-quatre',
            'cinquante-six · soixante-dix-huit',
            'In pairs, not digit by digit',
            'Then repeat it back: Je répète : …',
          ],
        },
      },
      { phrase: { text: 'Mon numéro est le zéro six, douze, trente-quatre.', say: 'mohN new-may-roh eh luh zay-roh sees, dooz, trahNt-kah-truh', means: 'My number is 06, 12, 34…' } },
      { speak: { text: 'Je répète : zéro six, douze, trente-quatre.', say: 'zhuh ray-peht : zay-roh sees, dooz, trahNt-kah-truh', means: 'I repeat: 06, 12, 34.' } },
      {
        check: {
          ask: 'You hear “zéro six, vingt et un, quarante-cinq.” What do you write?',
          replies: ['06 21 45', '06 12 45', '60 21 45'],
          right: 0,
          why: 'Zéro six is 06, vingt et un is 21, and quarante-cinq is 45. Douze would be 12, and soixante would be 60.',
        },
      },
      { say: 'Names are harder by phone. Ask: Ça s’écrit comment ? That is: how is it written? Then spell it letter by letter with the French alphabet.' },
      {
        say: 'The French letters sound different from English. A is ah, E is uh, G is zhay, J is zhee, and W is doo-bluh-vay. Say the board once, slowly.',
        board: {
          title: 'L’alphabet',
          lines: [
            'A ah · B bay · C say · D day · E uh · F ehf · G zhay',
            'H ahsh · I ee · J zhee · K kah · L ehl · M ehm',
            'N ehn · O oh · P pay · Q kew · R ehr · S ehs',
            'T tay · U ew · V vay · W doo-bluh-vay',
            'X eeks · Y ee-grehk · Z zehd',
          ],
        },
      },
      { speak: { text: 'Ça s’écrit L, E, R, O, Y.', say: 'sah say-kree ehl, uh, ehr, oh, ee-grehk', means: 'It’s spelled L-E-R-O-Y.' } },
      { say: 'Now the message slip: who called, for whom, when, the number, what they want. Five boxes. Nobody should have to call back to ask what you meant.' },
      {
        say: 'Your slip is in your workplace’s language. Here it is in French so you can read it. Fill each box, and read the number back to the caller.',
        board: {
          title: 'Message téléphonique',
          lines: [
            'Pour : Madame Leroy',
            'De la part de : Claire Martin',
            'Date et heure : jeudi, 10 h 40',
            'Numéro : 06 21 45 18 32',
            'Message : rendez-vous mardi, 15 h 30',
          ],
        },
      },
      {
        check: {
          ask: 'What must always be on a message slip, and checked?',
          replies: ['A joke to cheer her up', 'The caller’s number, read back to him', 'Only his first name'],
          right: 1,
          why: 'A slip is only useful if she can call back, so the number must be there and correct. Reading it back catches mistakes.',
        },
      },
      { say: 'Close the call politely: Je transmets votre message, et elle vous rappelle. Merci, bonne journée. Je transmets is a phrase to learn whole.' },
      { say: 'Voicemail is the same in reverse. Say your name and why you call, give your number slowly, twice, and end with merci. Under thirty seconds.' },
      {
        lab: {
          title: 'The message pad',
          at: 0,
          intro: 'Come over to the demonstration table. There is a telephone and a message pad. I play the caller, and you take the message.',
          steps: [
            { do: 'Pick up the telephone', see: 'The caller says: « Bonjour, je voudrais parler à Madame Leroy. » Madame Leroy is out.' },
            {
              do: 'Answer the caller',
              ask: 'What do you say?',
              replies: ['Ne quittez pas.', 'Elle n’est pas là. Je prends un message ?', 'Je ne comprends pas.'],
              right: 1,
              why: 'She is not here, shall I take a message? is the natural answer when the person is out. Ne quittez pas is for when she is there.',
            },
            { do: 'Hear the number', see: 'He says: « Mon numéro est le zéro six, vingt et un, quarante-cinq, dix-huit, trente-deux. »' },
            {
              do: 'Check your slip',
              ask: 'What number do you write?',
              replies: ['06 12 45 18 32', '06 21 54 18 32', '06 21 45 18 32'],
              right: 2,
              why: 'Zéro six, vingt et un (21), quarante-cinq (45), dix-huit (18), trente-deux (32). Check each pair against the words.',
            },
            {
              do: 'Close the call',
              ask: 'How do you end the call?',
              replies: ['Je répète le numéro. Je transmets le message. Merci, bonne journée.', 'Salut !', 'Au revoir.'],
              right: 0,
              why: 'Reading the number back catches errors, and the full close tells him what happens next.',
            },
          ],
          record: 'Write the finished message slip for this call, and the sentence you say before you hang up.',
          after: 'A call taken, the number checked, the message passed on. That is real working French.',
        },
      },
      {
        listen: {
          text: 'Ne quittez pas, je vous passe Madame Leroy.',
          ask: 'What is the speaker doing?',
          replies: ['Asking you to hold while she connects you', 'Saying Madame Leroy is out', 'Giving you a phone number'],
          right: 0,
          why: 'Ne quittez pas means hold the line, and je vous passe means I’m putting you through to her.',
        },
      },
      { translate: { ask: 'Write in French: She isn’t here.', accept: ['Elle n’est pas là.', 'Elle n’est pas ici.'], hint: 'Elle n’… pas …' } },
      { translate: { ask: 'Write in French: I’d like to speak to Madame Leroy.', accept: ['Je voudrais parler à Madame Leroy.'], hint: 'Je voudrais parler …' } },
      { translate: { ask: 'Write in French: Hold the line.', accept: ['Ne quittez pas.'], hint: 'Ne … pas.' } },
      {
        note: {
          prompt: 'Write a 20-second voicemail in French: your name, why you call, your number, and a closing.',
          example: 'Bonjour, c’est Alex. Je voudrais un rendez-vous mardi. Mon numéro est… Merci !',
        },
      },
      { pause: 'Des questions ? Any questions about taking a call, the numbers or the letters? Ask me — hold V to talk, or type it.' },
      { say: 'Practice your own phone number in French pairs until you can say it without stopping. It is the one thing you will use every single time.' },
    ],
    recap: [
      'At work, answer with bonjour, the place and your name. Alex à l’appareil means Alex speaking. Ne quittez pas means hold the line.',
      'French numbers go in pairs: 06 21 45 18 32. Always repeat the number back: je répète.',
      'Ça s’écrit comment ? Then spell with French letters: A ah, E uh, G zhay, J zhee, W doo-bluh-vay.',
      'A slip has five boxes: for whom, from whom, when, the number and the message. A voicemail is short and says the number twice.',
    ],
    words: [
      { term: 'allô', means: 'hello (on the phone)', say: 'ah-loh' },
      { term: 'à l’appareil', means: 'on the phone, speaking', say: 'ah lah-pah-ray' },
      { term: 'ne quittez pas', means: 'hold the line', say: 'nuh kee-tay pah' },
      { term: 'le message', means: 'the message', say: 'luh meh-sahzh' },
      { term: 'le numéro', means: 'the number', say: 'luh new-may-roh' },
      { term: 'répéter', means: 'to repeat', say: 'ray-pay-tay' },
      { term: 'rappeler', means: 'to call back', say: 'rah-play' },
      { term: 'ça s’écrit comment ?', means: 'how is it spelled?', say: 'sah say-kree koh-mahN' },
      { term: 'elle n’est pas là', means: 'she isn’t here', say: 'ehl neh pah lah' },
    ],
    homework: {
      deed: 'Record a 20-second French voicemail and write a message slip',
      how: '1. Say your own phone number in French pairs three times, then write it out in words. 2. Record a 20-second voicemail on your phone: your name, why you call, your number twice, merci. 3. Write one message slip for an imaginary call to your manager, with all five boxes. 4. Spell your last name aloud with the French letters. Keep the recording and the slip. Do not call a real business to test it.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'fren102-13',
    title: 'Plan your project: Ma vie en français',
    minutes: 13,
    goals: [
      'Choose a project small enough to finish in four sittings',
      'Build a personal word bank of 12 words from your own life',
      'Outline four blocks with sentence frames from this class',
    ],
    steps: [
      {
        say: 'Bonjour! Unit four is your own project: Ma vie en français, a two-minute spoken portrait of your life. Plan it today, finish it in lesson sixteen.',
        board: {
          title: 'FREN 102 · Lesson 13: Plan your project',
          lines: [
            'The project: a 2-minute spoken self-portrait',
            'Four blocks: moi, ma famille, ma semaine, au café',
            'Today: a listener, an outline, a 12-word bank',
            'Four sittings: plan, do, check, finish',
          ],
        },
      },
      { say: 'Why this project? Because it is yours. You will remember your own family and week far longer than a textbook’s. And at the end you hold proof.' },
      { say: 'Start with a listener. Who is it for? A French-speaking friend, a language partner, a host family, or just you in a year. Pick one real person.' },
      {
        say: 'Then the scope. Small and finished beats big and abandoned. About 120 to 160 words, spoken slowly, is roughly two minutes: plenty for a first project.',
        board: {
          title: 'The scope',
          lines: [
            'About 120–160 words · about 2 minutes, slowly',
            'Four blocks of three or four sentences',
            'Only French you can say, and can check',
            'One recording and one script, saved together',
          ],
        },
      },
      {
        say: 'Here are the four blocks. Each uses a piece of this class, so you prove what you learned. One is you, two your family, three your week, four a café.',
        board: {
          title: 'Ma vie en français: the blocks',
          lines: [
            '1 Moi: je m’appelle, j’ai … ans, j’habite à …',
            '2 Ma famille: avoir, mon / ma / mes, son / sa / ses',
            '3 Ma semaine: days, times, -er verbs, souvent',
            '4 Au café: je voudrais, du / de la / de, merci',
          ],
        },
      },
      { phrase: { text: 'Je m’appelle Alex et j’ai vingt ans.', say: 'zhuh mah-pehl ah-lehks ay zhay vaN tahN', means: 'My name is Alex and I’m twenty.' } },
      { phrase: { text: 'J’habite à Boston avec ma famille.', say: 'zhah-beet ah bohs-tohN ah-vehk mah fah-meey', means: 'I live in Boston with my family.' } },
      { phrase: { text: 'Mon chien s’appelle Max.', say: 'mohN shyaN sah-pehl mahks', means: 'My dog is called Max.' } },
      { phrase: { text: 'Je voudrais un thé, s’il vous plaît.', say: 'zhuh voo-dreh uhN tay, seel voo pleh', means: 'I’d like a tea, please.' } },
      { speak: { text: 'Le lundi, je travaille de neuf heures à dix-sept heures.', say: 'luh luhN-dee, zhuh trah-vahy duh nuh-vuhr ah dee-seh-tuhr', means: 'On Mondays I work from nine to five.' } },
      { speak: { text: 'Ma sœur a quinze ans.', say: 'mah suhr ah kaNz ahN', means: 'My sister is fifteen.' } },
      { speak: { text: 'Je mange souvent à midi.', say: 'zhuh mahNzh soo-vahN tah mee-dee', means: 'I often eat at noon.' } },
      { say: 'Now the word bank. A textbook picks words for everyone. You pick yours: your pet, your street, your sport. Twelve words, each with le or la.' },
      {
        say: 'Look each word up in WordReference, and write it with its le or la. Then hear it on Forvo, a free site where native speakers say words aloud.',
        board: {
          title: 'A word bank card',
          lines: [
            'la sœur · my sister · lah suhr',
            'le vélo · the bike · luh vay-loh',
            'Always write le or la with the noun',
            'Twelve words, from your own life',
            'Check gender in a dictionary, not a guess',
          ],
        },
      },
      {
        check: {
          ask: 'Which is the best entry for your word bank?',
          replies: ['A word from a top-100 list you already know', 'Your own pet’s or sport’s word, with le or la', 'A long word you found impressive'],
          right: 1,
          why: 'A bank is for what you will really say about your life, and le or la is part of the word. The words you use are the words that stay.',
        },
      },
      { say: 'Now frames. A frame is a sentence with gaps: J’ai ___ frères. Mon ___ s’appelle ___. Fill the gaps from your bank, and the grammar is already right.' },
      { say: 'Keep each sentence short: subject, verb, thing. The longer you make it, the more you risk. Short sentences said clearly beat long ones said badly.' },
      {
        check: {
          ask: 'Which sentence fills the frame “Mon ___ s’appelle ___” correctly?',
          replies: ['Ma chien s’appelle Max.', 'Mon chien s’appellent Max.', 'Mon chien s’appelle Max.'],
          right: 2,
          why: 'Chien is masculine and singular, so mon, and one dog takes s’appelle. Ma mixes the gender, and s’appellent is plural.',
        },
      },
      { say: 'Plan four sittings: today the plan, then script and first recording, then checking, then the finish. Fifteen to thirty minutes each is plenty.' },
      { say: 'Keep everything in one folder called Ma vie en français, with a date in each file’s name. When something breaks, you still have the last good version.' },
      {
        lab: {
          title: 'The storyboard',
          at: 0,
          intro: 'Come over to the demonstration table. Léa has pinned up her plan for Ma vie en français. Let us read it as a reviewer would.',
          steps: [
            { do: 'Read her plan', see: 'Block 1: name, age, city. Block 2: her mother and her brother Marc. Block 3: a school week and a weekend. Block 4: ordering a tea. About 140 words in all.' },
            {
              do: 'Check the scope',
              ask: 'Is that the right size for a first project?',
              replies: ['No: it needs ten blocks', 'No: it should run twenty minutes', 'Yes: four short blocks, about two minutes'],
              right: 2,
              why: 'Four short blocks, about 140 words: small enough to finish and big enough to be hers. Bigger usually means unfinished.',
            },
            { do: 'Read her word bank', see: 'Her bank: le frère, la mère, le vélo, le tennis, la bibliothèque, le thé, la tarte… Each word is written with its le or la.' },
            {
              do: 'Spot the weak frame',
              ask: 'Which sentence in her draft would you tell her to change?',
              replies: ['J’ai un frère.', 'Ma frère s’appelle Marc.', 'Je regarde un film le samedi.'],
              right: 1,
              why: 'Frère is masculine, so mon frère. Ma frère mixes the genders, which is exactly the mistake the three questions catch.',
            },
          ],
          record: 'Draft your own four-block outline: one line a block, with the frame you will use for each.',
          after: 'A reviewer would say: small, clear and hers. Plan yours the same way.',
        },
      },
      {
        listen: {
          text: 'Voici ma famille : mon père, ma mère et mon frère.',
          ask: 'What is she introducing?',
          replies: ['Her family: father, mother and brother', 'Her friends: two sisters and a cousin', 'Her class: a teacher and two students'],
          right: 0,
          why: 'Ma famille is my family, and mon père, ma mère and mon frère are father, mother and brother.',
        },
      },
      { translate: { ask: 'Write in French: My name is Alex.', accept: ['Je m’appelle Alex.'], hint: 'Je m’… Alex.' } },
      { translate: { ask: 'Write in French: I live in Boston.', accept: ['J’habite à Boston.'], hint: 'J’… à Boston.' } },
      { translate: { ask: 'Write in French: My dog is called Max.', accept: ['Mon chien s’appelle Max.'], hint: 'Mon chien s’… Max.' } },
      {
        note: {
          prompt: 'Write your project plan: your listener, your four blocks, and three words for your word bank, each with le or la.',
          example: 'Listener: my friend Zoé. Blocks: moi, famille, semaine, café. Words: le chien, la rue, le vélo.',
        },
      },
      { pause: 'Des questions ? Any questions about the plan, the blocks or the word bank? Ask me — hold V to talk, or type it.' },
      { say: 'Your homework is the plan itself. Make it real: it is the page you will follow for the next three lessons.' },
    ],
    recap: [
      'The project is Ma vie en français: about 120–160 words, about two minutes, in four blocks: moi, ma famille, ma semaine, au café.',
      'Pick one real listener, keep the scope small, and decide your four sittings now.',
      'Build a bank of 12 words from your own life, each with its le or la, checked in a dictionary and heard on Forvo.',
      'Use frames with gaps and short sentences. Keep every file in one folder, dated.',
    ],
    words: [
      { term: 'le projet', means: 'the project', say: 'luh proh-zheh' },
      { term: 'la vie', means: 'the life', say: 'lah vee' },
      { term: 'le mot', means: 'the word', say: 'luh moh' },
      { term: 'la phrase', means: 'the sentence', say: 'lah frahz' },
      { term: 'le plan', means: 'the plan', say: 'luh plahN' },
      { term: 'le chien', means: 'the dog', say: 'luh shyaN' },
      { term: 'le vélo', means: 'the bike', say: 'luh vay-loh' },
      { term: 'la famille', means: 'the family', say: 'lah fah-meey' },
      { term: 'l’enregistrement', means: 'the recording', say: 'lahN-ruh-zhees-truh-mahN' },
      { term: 'le dossier', means: 'the folder', say: 'luh doh-syay' },
    ],
    homework: {
      deed: 'Plan Ma vie en français: listener, four blocks, 12-word bank',
      how: '1. Make a folder called Ma vie en français on your computer or phone. 2. In a document, write who will listen and the four blocks (moi, ma famille, ma semaine, au café), with a sentence frame for each. 3. Build a bank of 12 words from your own life: look each up in WordReference, write it with le or la, and hear it on Forvo. 4. Pick the dates of your next three sittings. Save the plan in the folder.',
      link: 'https://www.wordreference.com/fren/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'fren102-14',
    title: 'Do it: write the script and record a first take',
    minutes: 13,
    goals: [
      'Write a script of short sentences from your frames and word bank',
      'Record a first take and listen back with a pencil',
      'Use a dictionary or translator to check your French, never to write it',
    ],
    steps: [
      {
        say: 'Bonjour! Today you do the work: write the script and record a first take. It will not be perfect, and it does not need to be.',
        board: {
          title: 'FREN 102 · Lesson 14: Do it',
          lines: [
            'The script: short sentences from your frames',
            'The tools: a document, a voice memo, a dictionary',
            'The rule: your French, checked, not copied',
            'The result: a draft and a first recording',
          ],
        },
      },
      { say: 'Write block by block, three to five short sentences each. Use French you know, plus words from your bank. Look up a verb’s pattern too.' },
      {
        say: 'Here is Léa’s first block as an example. Read it aloud with me, and notice how simple each sentence is. Simple sentences are the whole point.',
        board: {
          title: 'Léa, bloc 1 : Moi',
          lines: [
            'Bonjour ! Je m’appelle Léa.',
            'J’ai quinze ans.',
            'J’habite à Boston avec ma famille.',
            'Je travaille le samedi et j’étudie le soir.',
          ],
        },
      },
      {
        say: 'Block two is the family. Names, who they are, one fact each. You have avoir, mon and ma, son and sa, and the -er verbs for everything you need.',
        board: {
          title: 'Léa, bloc 2 : Ma famille',
          lines: [
            'Voici ma famille.',
            'Mon père s’appelle Julien. Il travaille le matin.',
            'Ma mère s’appelle Claire. Elle aime le thé.',
            'Mon frère Marc a douze ans.',
          ],
        },
      },
      { speak: { text: 'Voici ma famille.', say: 'vwah-see mah fah-meey', means: 'Here is my family.' } },
      { speak: { text: 'Mon frère Marc a douze ans.', say: 'mohN frehr mahrk ah dooz ahN', means: 'My brother Marc is twelve.' } },
      {
        say: 'Block three is your week: a day, a time, a verb. Add souvent or jamais once. Keep to the present tense you know. The past is for FREN 201.',
        board: {
          title: 'Léa, bloc 3 : Ma semaine',
          lines: [
            'Le lundi, je travaille à neuf heures.',
            'Le mercredi, j’étudie l’après-midi.',
            'Souvent, je mange avec ma famille.',
            'Le dimanche, je ne travaille pas.',
          ],
        },
      },
      { phrase: { text: 'Le lundi, je travaille à neuf heures.', say: 'luh luhN-dee, zhuh trah-vahy ah nuh-vuhr', means: 'On Mondays I work at nine.' } },
      { phrase: { text: 'Je mange souvent avec ma famille.', say: 'zhuh mahNzh soo-vahN tah-vehk mah fah-meey', means: 'I often eat with my family.' } },
      { phrase: { text: 'Le dimanche, je ne travaille pas.', say: 'luh dee-mahNsh, zhuh nuh trah-vahy pah', means: 'On Sundays I don’t work.' } },
      { say: 'Block four is the café: Je voudrais un thé, s’il vous plaît. Je ne prends pas de sucre. Ce sera tout, merci. A polite order is a fine way to end.' },
      { phrase: { text: 'Je ne prends pas de sucre.', say: 'zhuh nuh prahN pah duh sew-kruh', means: 'I don’t take sugar.' } },
      {
        check: {
          ask: 'Which block-three sentence suits a first project?',
          replies: ['Le samedi, je regarde un film avec mon frère.', 'Hier, j’ai regardé un film.', 'Quand j’étais petit, je regardais des films.'],
          right: 0,
          why: 'The present tense with a day is exactly what you know. The other two use past tenses you will meet in FREN 201.',
        },
      },
      { say: 'Now the tools. A dictionary such as WordReference is your best friend. A translator like DeepL can check a phrase, but it can hide a wrong gender.' },
      { say: 'The rule: write first, then check. If a translator writes it, you learn nothing and cannot say it. Your recording must be your own French.' },
      {
        check: {
          ask: 'You are unsure of one verb ending in your script. What is the best move?',
          replies: ['Paste the whole script into a translator and use its version', 'Look the verb up in a conjugation table and check the ending', 'Delete the sentence and write nothing'],
          right: 1,
          why: 'A conjugation table shows you the exact form, and you keep your own sentence. That is checking, not outsourcing.',
        },
      },
      { say: 'Now record. Use a voice memo on your phone. Find a quiet room, hold the phone a hand’s width from your mouth, and read slowly. It is only a draft.' },
      { say: 'If a whole take is too much, record block by block. Short clips are easy to redo, and you can play them in order for your listener.' },
      { say: 'Then listen back with a pencil. Mark every place you stumbled or did not like a word’s sound. Do not fix yet, just mark. Lesson fifteen is for fixing.' },
      { say: 'Saying it aloud shows you what the page hides. An easy word may trip your tongue, and a forgotten liaison shows. Hearing yourself is the lesson.' },
      {
        listen: {
          text: 'Voici mon frère. Il s’appelle Marc et il a douze ans.',
          ask: 'What do you learn about Marc?',
          replies: ['He is her brother, and he is twelve', 'He is her cousin, and he is twenty', 'He is her father, and he works'],
          right: 0,
          why: 'Mon frère is my brother, and il a douze ans is he is twelve. Avoir gives the age.',
        },
      },
      { speak: { text: 'Ce sera tout, merci.', say: 'suh suh-rah too, mehr-see', means: 'That’ll be all, thanks.' } },
      { translate: { ask: 'Write in French: Here is my family.', accept: ['Voici ma famille.'], hint: 'Voici … famille.' } },
      { translate: { ask: 'Write in French: On Mondays I study in the evening.', accept: ['Le lundi, j’étudie le soir.'], hint: 'Le lundi, j’… le soir.' } },
      { translate: { ask: 'Write in French: I don’t take sugar, thank you.', accept: ['Je ne prends pas de sucre, merci.'], hint: 'Je ne prends pas … sucre, …' } },
      {
        explain: {
          ask: 'Explain why you write the script first and check it after, instead of asking a translator to write it.',
          look: ['own', 'check', 'say'],
          model: 'If you write it yourself you practice the grammar, and you can say what you wrote. A dictionary or translator is for checking a word or an ending. A script you cannot read aloud is not yours, and it will not help you in a real conversation.',
        },
      },
      { pause: 'Des questions ? Any questions about the script, the tools or the recording? Ask me — hold V to talk, or type it.' },
      { say: 'Do not wait for perfect. A rough recording today beats a perfect one next month. Record, listen, mark, and stop. See you in lesson fifteen.' },
    ],
    recap: [
      'Write the script block by block: three to five short present-tense sentences each, from your frames and your word bank.',
      'Write first, then check with a dictionary or a conjugation table. A translator can check, but it must never be your author.',
      'Record a first take on a phone, in a quiet room, slowly. Block by block is fine.',
      'Listen back with a pencil and mark the trouble spots. Save the script and the recording in your folder.',
    ],
    words: [
      { term: 'enregistrer', means: 'to record', say: 'ahN-ruh-zhees-tray' },
      { term: 'le brouillon', means: 'the draft', say: 'luh broo-yohN' },
      { term: 'le texte', means: 'the text', say: 'luh tehkst' },
      { term: 'la voix', means: 'the voice', say: 'lah vwah' },
      { term: 'le dictionnaire', means: 'the dictionary', say: 'luh deek-syoh-nehr' },
      { term: 'le traducteur', means: 'the translator (tool)', say: 'luh trah-dewk-tuhr' },
      { term: 'la prise', means: 'the take (a recording)', say: 'lah preez' },
      { term: 'écouter', means: 'to listen to', say: 'ay-koo-tay' },
    ],
    homework: {
      deed: 'Write the Ma vie en français script and record a first take',
      how: '1. Write the script: four blocks, three to five short sentences each, about 120 to 160 words, from your frames and word bank. 2. Check every noun’s gender and every verb ending in a dictionary or conjugation table. 3. Record a first take on your phone, block by block if you like. 4. Listen back and mark each place you stumbled in pencil. Save the script and the recording in your project folder.',
      link: 'https://www.wordreference.com/conj/frverbs.aspx',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'fren102-15',
    title: 'Check and improve: your checklist and a real listener',
    minutes: 14,
    goals: [
      'Check a script with a four-point list, one pass at a time',
      'Improve a hard sentence by shadowing a model',
      'Get useful feedback from a real French speaker, safely',
    ],
    steps: [
      {
        say: 'Bonjour! Today you check and improve. Not everything: the three most important problems. Fix those well and the whole piece gets better.',
        board: {
          title: 'FREN 102 · Lesson 15: Check and improve',
          lines: [
            'The list: gender, endings, articles, sound',
            'Shadowing: copy a model, then your own line',
            'A real listener: a French speaker’s ears',
            'Fix three things, then stop',
          ],
        },
      },
      {
        say: 'First the four-point list. Go through your script once for each point. One pass per point keeps your eyes on one thing at a time.',
        board: {
          title: 'The four-point check',
          lines: [
            '1 Gender: le / la, mon / ma, un / une',
            '2 Endings: -e, -es, -e, -ons, -ez, -ent · boot verbs',
            '3 Articles: du / de la / de · pas de · le for tastes',
            '4 Sound: liaisons, nasal vowels, silent endings',
          ],
        },
      },
      { say: 'Pass one, gender. Underline every noun and write its le or la above it. Then check each mon, ma, son or sa against it. It catches the most errors.' },
      { say: 'Pass two, endings. Circle each verb, find who does it, and match the six forms. Je parle and ils parlent sound alike but are spelled differently.' },
      { say: 'Pass three, articles. A quantity gets de, a pas gets de, a taste gets le or la. Pass four is sound, and you check it with your ears, not your eyes.' },
      {
        check: {
          ask: 'Your script says “Je ne prends pas du sucre.” Which pass catches it, and what is the fix?',
          replies: ['Gender: change du to de la', 'Articles: change du to de', 'Endings: change prends to prend'],
          right: 1,
          why: 'After pas the article becomes de: je ne prends pas de sucre. It is an article problem, and prends is already the right form for je.',
        },
      },
      {
        say: 'Now sound. Shadowing means you play a model, then say it right after, copying its rhythm. TV5Monde’s free pages have sentences, Forvo single words.',
        board: {
          title: 'Shadowing, step by step',
          lines: [
            'Choose one short sentence you struggled with',
            'Listen to a model three times',
            'Say it with the model, then right after it',
            'Record yourself and compare',
            'Stop when it is close. Close is fine.',
          ],
        },
      },
      { speak: { text: 'Je parle lentement.', say: 'zhuh pahrl lahN-tuh-mahN', means: 'I speak slowly.' } },
      { phrase: { text: 'Ça s’écrit comment ?', say: 'sah say-kree koh-mahN', means: 'How is that spelled?' } },
      { phrase: { text: 'Pardon, je répète.', say: 'pahr-dohN, zhuh ray-peht', means: 'Sorry, I’ll say that again.' } },
      {
        say: 'Real listeners hear what you cannot. Ask a French speaker: a friend, a teacher, or an adults-only exchange app like Tandem. Ask for two things.',
        board: {
          title: 'Asking for feedback',
          lines: [
            'Voici mon enregistrement. Je suis débutant(e).',
            'Qu’est-ce que vous pensez ?',
            'Merci pour votre aide.',
            'Share: a recording and a first name only',
          ],
        },
      },
      { phrase: { text: 'Qu’est-ce que vous pensez ?', say: 'kehs kuh voo pahN-say', means: 'What do you think?' } },
      { phrase: { text: 'Merci pour votre aide.', say: 'mehr-see poor voh-truh ehd', means: 'Thanks for your help.' } },
      { speak: { text: 'Plus lentement, s’il vous plaît.', say: 'plew lahN-tuh-mahN, seel voo pleh', means: 'More slowly, please.' } },
      { speak: { text: 'Répétez, s’il vous plaît.', say: 'ray-pay-tay, seel voo pleh', means: 'Please repeat that.' } },
      { say: 'Send a short note: here is my recording, I am a beginner, please name the two things that sound least natural. A small, clear ask gets an answer.' },
      { say: 'Stay safe with people you meet online. Share your recording, not your address, phone number, school or workplace. Say no to anything that feels pushy.' },
      {
        check: {
          ask: 'What should you share with a language partner you met online?',
          replies: ['Your home address and phone number', 'Your recording and your first name', 'Your school and your daily schedule'],
          right: 1,
          why: 'Share what you are practicing, not private details. A first name and your recording are enough for useful feedback.',
        },
      },
      { say: 'After the list and the feedback you may have twenty notes. Pick three: the ones that confuse a listener or keep repeating. Write them at the top.' },
      { say: 'Fix, then record again only the parts you changed. A second take of one block takes five minutes. Compare it with the first and hear the progress.' },
      {
        lab: {
          title: 'Bastien reads a draft',
          at: 1,
          intro: 'Come over to the café table. Bastien has a draft with three mistakes. Find and fix each one with the four-point list.',
          steps: [
            { do: 'Read the draft', see: 'It says: « Ma père s’appelle Julien. Nous habite à Boston. Je ne prends pas du thé. » Each sentence has one mistake, one for each of three passes.' },
            {
              do: 'Fix the gender',
              ask: 'How should the first sentence read?',
              replies: ['Mon père s’appelle Julien.', 'Ma père s’appelle Julien.', 'Mes père s’appelle Julien.'],
              right: 0,
              why: 'Père is masculine and singular, so mon père. Ma mixes the genders, and mes is for plurals.',
            },
            {
              do: 'Fix the ending',
              ask: 'How should the second sentence read?',
              replies: ['Nous habitez à Boston.', 'Nous habitent à Boston.', 'Nous habitons à Boston.'],
              right: 2,
              why: 'Nous takes -ons: nous habitons. Habitez goes with vous, and habitent goes with ils.',
            },
            {
              do: 'Fix the article',
              ask: 'How should the third sentence read?',
              replies: ['Je ne prends pas du thé.', 'Je ne prends pas le thé.', 'Je ne prends pas de thé.'],
              right: 2,
              why: 'After ne … pas the article becomes de: je ne prends pas de thé.',
            },
          ],
          record: 'Run the four-point check on one real block of your own script, and write down the three fixes you will make.',
          after: 'Gender, endings, articles: three passes found three mistakes. Your own script will give you the same kinds.',
        },
      },
      {
        listen: {
          text: 'Nous habitons à Boston, mais mon frère habite à Lyon.',
          ask: 'Where does her brother live?',
          replies: ['In Boston', 'In Lyon', 'In Paris'],
          right: 1,
          why: 'Mais means but, and mon frère habite à Lyon says her brother lives in Lyon. The we-form is for the rest of the family.',
        },
      },
      { translate: { ask: 'Write in French: Thank you for your help.', accept: ['Merci pour votre aide.', 'Merci de votre aide.'], hint: 'Merci … votre aide.' } },
      { translate: { ask: 'Write in French: I speak slowly.', accept: ['Je parle lentement.'], hint: 'Je … lentement.' } },
      { translate: { ask: 'Write in French: My brother is twelve and he lives in Lyon.', accept: ['Mon frère a douze ans et il habite à Lyon.', 'Mon frère a douze ans et habite à Lyon.', 'Mon frère a 12 ans et il habite à Lyon.'], hint: 'Mon frère a … et il …' } },
      {
        note: {
          prompt: 'Write the three fixes you will make in your script, each in one line: what, and which pass found it.',
          example: 'Ma père → mon père (gender). Nous habite → nous habitons (endings).',
        },
      },
      { pause: 'Des questions ? Any questions about the four passes, shadowing or asking for feedback? Ask me — hold V to talk, or type it.' },
      { say: 'When you have fixed your three things and re-recorded those parts, stop. Done and honest beats perfect and unfinished.' },
    ],
    recap: [
      'Check in four passes: gender (le, la, mon, ma), endings (the six forms, boot verbs), articles (du, de la, de, le), then sound.',
      'Shadow one hard sentence: listen to a model three times, say it with the model, record yourself and compare.',
      'Ask a real French speaker for two things that sound least natural. Share a recording and a first name, never private details.',
      'Fix three problems, re-record only those parts, and stop.',
    ],
    words: [
      { term: 'corriger', means: 'to correct', say: 'koh-ree-zhay' },
      { term: 'améliorer', means: 'to improve', say: 'ah-may-lyoh-ray' },
      { term: 'la faute', means: 'the mistake', say: 'lah foht' },
      { term: 'l’erreur', means: 'the error', say: 'leh-ruhr' },
      { term: 'l’aide', means: 'the help', say: 'lehd' },
      { term: 'débutant', means: 'beginner (man)', say: 'day-bew-tahN' },
      { term: 'débutante', means: 'beginner (woman)', say: 'day-bew-tahNt' },
      { term: 'pardon', means: 'sorry, excuse me', say: 'pahr-dohN' },
      { term: 'penser', means: 'to think', say: 'pahN-say' },
    ],
    homework: {
      deed: 'Check your script in four passes and get a real listener’s notes',
      how: '1. Run the four passes on your script: gender, endings, articles, then sound. Mark each fix in pencil. 2. Shadow one hard sentence: listen to a model three times, say it with it, then record yourself and compare. 3. Send your recording to one real French speaker or a language-exchange partner, with your first name only, asking for the two things that sound least natural. 4. Pick three fixes, correct the script and re-record only those parts. Keep the notes. If no one answers today, finish the rest and send it anyway.',
      link: 'https://forvo.com',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'fren102-16',
    title: 'Finish and show it: portfolio, résumé and interview',
    minutes: 13,
    goals: [
      'Finish the project and save it so you can show it',
      'Describe your French level honestly on a résumé and in conversation',
      'Choose a next step that keeps your French growing',
    ],
    steps: [
      {
        say: 'Bonjour! Last lesson of the unit. Today you finish the project, learn how to show it, and decide what comes next.',
        board: {
          title: 'FREN 102 · Lesson 16: Finish and show it',
          lines: [
            'Finish: the final take and the saved folder',
            'Show: a portfolio entry and one real listener',
            'Name it: a CV line and an interview answer',
            'Next: what to learn and how to keep going',
          ],
        },
      },
      { say: 'Finish means two things: the final recording is done, and everything is saved together. One audio file, one script, one plan, each dated.' },
      { say: 'Record the final take. Read your fixed script slowly, one block at a time if needed, and keep the best take of each. Under three minutes. Then stop.' },
      {
        say: 'Show it to at least one person: a friend, a relative, your language partner. Say what it is, and ask what they understood, not whether it was good.',
        board: {
          title: 'Showing it',
          lines: [
            'One listener: a friend, a relative, a partner',
            'Say what it is: my first French project',
            'Ask: what did you understand?',
            'Keep their words in your folder',
          ],
        },
      },
      { say: 'A portfolio entry is small: a title, one sentence about the project, the audio, the script, and three things you learned. One page is enough.' },
      {
        say: 'Now the CV, as the French call a résumé. Be honest. The scale runs A1 to C2. A1 is very basic everyday phrases, the honest label for a beginner.',
        board: {
          title: 'On a CV, honestly',
          lines: [
            'Languages: English (native) · French (beginner, A1)',
            'A1 = very basic, everyday phrases',
            'Add proof: recorded a 2-minute spoken project',
            'Do not claim more than you can do on the spot',
          ],
        },
      },
      { phrase: { text: 'Je parle un peu français.', say: 'zhuh pahrl uhN puh frahN-seh', means: 'I speak a little French.' } },
      { phrase: { text: 'J’étudie le français tous les jours.', say: 'zhay-tew-dee luh frahN-seh too lay zhoor', means: 'I study French every day.' } },
      { phrase: { text: 'Mon projet : ma vie en français.', say: 'mohN proh-zheh : mah vee ahN frahN-seh', means: 'My project: my life in French.' } },
      {
        check: {
          ask: 'Which CV line is honest for a student who has finished two beginner classes?',
          replies: ['French: fluent', 'French: beginner (A1), recorded a 2-minute spoken project', 'French: conversational, business level'],
          right: 1,
          why: 'It names a real level on the standard scale and shows proof. An employer may ask you to say something in French, so claim only what you can do.',
        },
      },
      { say: 'Why be modest? A recruiter may say a sentence in French right there. Claim too much and you lose trust. Claim a little and prove it, and you gain it.' },
      {
        say: 'Prepare a short interview answer. The question is Parlez-vous français ? Answer in the French you really have, then say what you are doing about it.',
        board: {
          title: 'Parlez-vous français ?',
          lines: [
            'Parlez-vous français ? = Do you speak French?',
            'Je parle un peu français.',
            'Je suis débutant (débutante), mais j’étudie.',
            'Je fais un projet : ma vie en français.',
          ],
        },
      },
      { speak: { text: 'Je fais un projet : ma vie en français.', say: 'zhuh feh uhN proh-zheh : mah vee ahN frahN-seh', means: 'I’m doing a project: my life in French.' } },
      { speak: { text: 'Je suis débutante, mais j’étudie tous les jours.', say: 'zhuh swee day-bew-tahNt, meh zhay-tew-dee too lay zhoor', means: 'I’m a beginner, but I study every day.' } },
      { speak: { text: 'Merci, bonne journée !', say: 'mehr-see, bohn zhoor-nay', means: 'Thanks, have a good day!' } },
      { phrase: { text: 'Je voudrais continuer en français.', say: 'zhuh voo-dreh kohN-tee-new-ay ahN frahN-seh', means: 'I’d like to keep going in French.' } },
      {
        check: {
          ask: 'A recruiter asks “Parlez-vous français ?” and you are a beginner. What is the best answer?',
          replies: ['Oui, je parle couramment.', 'Non, non, jamais.', 'Je parle un peu français. Je suis débutant, mais j’étudie.'],
          right: 2,
          why: 'You answer in the French you really have: a little, beginner, and studying. Couramment means fluently, which is not true yet.',
        },
      },
      { say: 'Next steps. FREN 103 gives you big numbers, places and the near future. FREN 104 gives travel, adjectives and weather. Take them in order.' },
      { say: 'Between classes, keep ten minutes a day: a flashcard app like Anki, a TV5Monde page, or your recording replayed. Small and daily beats a long weekend.' },
      { say: 'One official goal: DELF A1 is a real, official French diploma for beginners. Check a testing center’s dates and fees yourself, because they change.' },
      { say: 'Last, keep your recording. In six months, play it, then record the same portrait again. The difference is the clearest proof of progress.' },
      {
        listen: {
          text: 'Je parle un peu français, et j’étudie tous les jours.',
          ask: 'What does the speaker say about her French?',
          replies: ['She speaks a little and studies daily', 'She is fluent and teaches', 'She has never studied it'],
          right: 0,
          why: 'Un peu is a little, and tous les jours is every day. It is an honest, modest answer.',
        },
      },
      { translate: { ask: 'Write in French: I speak a little French.', accept: ['Je parle un peu français.', 'Je parle un peu le français.'], hint: 'Je parle un … français.' } },
      { translate: { ask: 'Write in French: I study every day.', accept: ['J’étudie tous les jours.'], hint: 'J’… tous les jours.' } },
      {
        note: {
          prompt: 'Write your CV line for French and a two-sentence answer to “Parlez-vous français ?” Keep both honest and short.',
          example: 'French: beginner (A1), recorded a 2-minute spoken project. Je parle un peu français.',
        },
      },
      { pause: 'Des questions ? Any questions about finishing, showing or naming your project? Ask me — hold V to talk, or type it.' },
      { say: 'Félicitations. You made something real, in a language that is not yours yet. That is how every speaker started. À bientôt!' },
    ],
    recap: [
      'Finish by recording a final take under three minutes and saving the audio, script and plan together, each with a date.',
      'Show it to one real listener and ask what they understood. A portfolio entry is a title, a sentence, the audio, the script and three things learned.',
      'On a CV, write your level honestly: French (beginner, A1), with the project as proof. Never claim more than you can do on the spot.',
      'Answer “Parlez-vous français ?” with: Je parle un peu français. Then keep going: FREN 103, ten minutes a day, and maybe DELF A1.',
    ],
    words: [
      { term: 'le CV', means: 'the résumé', say: 'luh say-vay' },
      { term: 'le niveau', means: 'the level', say: 'luh nee-voh' },
      { term: 'la langue', means: 'the language', say: 'lah lahNg' },
      { term: 'le diplôme', means: 'the diploma', say: 'luh dee-plohm' },
      { term: 'l’entretien', means: 'the interview', say: 'lahN-truh-tyaN' },
      { term: 'débutant', means: 'beginner (man)', say: 'day-bew-tahN' },
      { term: 'un peu', means: 'a little', say: 'uhN puh' },
      { term: 'couramment', means: 'fluently', say: 'koo-rah-mahN' },
      { term: 'continuer', means: 'to continue', say: 'kohN-tee-new-ay' },
    ],
    homework: {
      deed: 'Finish Ma vie en français, show it, and write your CV line',
      how: '1. Record the final take (under three minutes) and save it with the final script and the plan in your project folder, with a date in each file name. 2. Play it for one person, say it is your first French project, and ask what they understood. 3. Write one honest CV line (French, beginner A1, plus the project) and a two-sentence spoken answer to “Parlez-vous français ?” 4. Add a portfolio page: a title, one sentence, the audio, the script and three things you learned. 5. Put a date six months ahead on your calendar to record it again.',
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
  {
    ask: 'Complete the sentence about Claire: “Claire présente ___ frère, Paul.”',
    replies: ['Sa', 'Son', 'Ses', 'Mon'],
    right: 1,
    why: 'Frère is masculine and singular, so son, even though Claire is a woman. The word follows frère, not the owner. Mon would be Claire’s own voice.',
  },
  {
    ask: 'Two parents talk about their children: “___ enfants ont trois chiens.” (our)',
    replies: ['Notre', 'Leurs', 'Nos', 'Mes'],
    right: 2,
    why: 'Enfants is plural and the owners are “we,” so nos. Notre is for one thing, and leurs would mean their children.',
  },
  {
    ask: 'Which is right: “Je voudrais un verre ___ eau.”?',
    replies: ['d’', 'de l’', 'du', 'des'],
    right: 0,
    why: 'After a quantity word the article drops and plain de is left, which is d’ before a vowel: un verre d’eau.',
  },
  {
    ask: 'You do not take sugar in your tea. Which sentence is right?',
    replies: ['Je ne prends pas du sucre.', 'Je ne prends pas le sucre.', 'Je ne prends pas un sucre.', 'Je ne prends pas de sucre.'],
    right: 3,
    why: 'After ne … pas, du turns into de: je ne prends pas de sucre.',
  },
  {
    ask: 'The clock shows 4:35. What do you say?',
    replies: ['Il est quatre heures moins vingt-cinq.', 'Il est cinq heures moins vingt-cinq.', 'Il est cinq heures moins vingt.', 'Il est quatre heures vingt-cinq.'],
    right: 1,
    why: '4:35 is twenty-five minutes before five: cinq heures moins vingt-cinq. Quatre heures moins vingt-cinq would be 3:35.',
  },
  {
    ask: 'A sign says “Ouvert de 8 h à 12 h et de 15 h à 19 h. Fermé le lundi.” When can you buy something?',
    replies: ['Monday at 10 h', 'Tuesday at 13 h', 'Tuesday at 16 h', 'Saturday at 20 h'],
    right: 2,
    why: 'Tuesday is not a closed day, and 16 h falls in the second span, 15 h to 19 h. Monday is closed, 13 h is the lunch break, and 20 h is after closing.',
  },
  {
    ask: 'Fill the gap: “Nous ___ du pain tous les matins.” (acheter)',
    replies: ['achetons', 'achètons', 'achetez', 'achètent'],
    right: 0,
    why: 'Nous is outside the boot, so the spelling stays plain: nous achetons. The accent belongs to je, tu, il and ils.',
  },
  {
    ask: 'Which question means “Where do you live?” to a friend?',
    replies: ['Est-ce que où tu habites ?', 'Où tu est-ce que habites ?', 'Où est-ce tu habites ?', 'Où est-ce que tu habites ?'],
    right: 3,
    why: 'The question word comes first, then est-ce que, then the ordinary sentence: où est-ce que tu habites ?',
  },
  {
    ask: 'You work at a café. A customer says “Je suis allergique aux noix.” What do you do?',
    replies: ['Say the cake is probably fine', 'Repeat it, write ALLERGY on the ticket, and check with the kitchen', 'Skip it so the order is quick', 'Write it only if she asks twice'],
    right: 1,
    why: 'An allergy is a safety matter: repeat it, put it on its own line of the ticket, and let the kitchen say what is safe. Never guess.',
  },
  {
    ask: 'Your Ma vie en français script is written. What is the best next step?',
    replies: ['Paste it into a translator and record the translator’s version', 'Skip checking, since a rough recording is enough', 'Check it in four passes and ask a real French speaker for two notes', 'Add ten more blocks so it feels impressive'],
    right: 2,
    why: 'A short checklist plus a real listener finds the problems that matter. Letting a translator write it, skipping checks, or growing the project does not help.',
  },
];
