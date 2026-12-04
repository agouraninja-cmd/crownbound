// FREN 101 — First Words. Professor Gaspard Beauchêne, the Café Room, the French
// House (Manytongues, the Language Campus). The room speaks fr-FR.
// The first French class: the sounds English lacks (nasal vowels, the French u
// and r) and the letters French does not say, greetings with salut, bonjour,
// tu and vous, introducing yourself with je m’appelle and être, and the numbers
// 0–100. The stations: the demonstration table (0), the café table with Bastien
// the waiter (1), the bakery counter with Madame Odile (2).
//
// Pronunciation lines ("say") are plain letters an English speaker can read.
// French has no stressed syllable to capitalize, so they are lower case with
// hyphens between syllables, and a capital N after a vowel (ahN, ohN, aN, uhN)
// means a nasal vowel: the vowel through the nose, no n said. "ew" is the
// French u (lips round, tongue as for ee); "uh" the vowel of "deux" and "le";
// "zh" the j of "bonjour"; "r" is the French back-of-the-throat r. The shape of
// all of it is in ./index.js.

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'fren101-1',
    title: 'The sounds of French: nasal vowels, u, r, silent letters',
    minutes: 14,
    goals: [
      'Say the nasal vowels, the French u and the French r',
      'Know which final letters French does not say',
      'Read a simple French word aloud from its spelling',
    ],
    steps: [
      {
        say: 'Bonjour! I’m Professor Beauchêne. Welcome to the Café Room and to FREN 101. Today you learn to read French aloud.',
        board: {
          title: 'FREN 101 · Lesson 1: The sounds of French',
          lines: [
            'Letters French does not say',
            'The nasal vowels: an, on, in, un',
            'The French u and the French r',
            'Letter pairs: ou, oi, eu, ch, gn',
          ],
        },
      },
      { say: 'French spelling looks wild. It is a code, and an old one. Learn the code and a word you have never seen becomes readable.' },
      {
        say: 'First, the biggest surprise for an English speaker. Most final consonants are silent. You write them, and you do not say them.',
        board: {
          title: 'Silent final letters',
          lines: [
            'petit = puh-tee        (not “petit” with a t)',
            'Paris = pah-ree        vous = voo',
            'grand = grahN          beaucoup = boh-koo',
            'Final -s, -t, -d, -x, -z: almost always silent',
            'Final -e: silent too, but it lets the letter before it speak',
          ],
        },
      },
      { phrase: { text: 'petit, Paris, vous', say: 'puh-tee, pah-ree, voo', means: 'small, Paris, you' } },
      { say: 'Four consonants are the exception: c, r, f and l. Think of the word CaReFuL. They are often said at the end of a word.' },
      { phrase: { text: 'bonjour, sac, neuf, sel', say: 'bohN-zhoor, sahk, nuhf, sehl', means: 'hello, bag, nine, salt' } },
      {
        say: 'And the final e. In petit, the t is silent. In petite, the e is silent, but now the t is free to speak: puh-teet.',
        board: {
          title: 'A final e wakes the consonant',
          lines: [
            'petit = puh-tee        petite = puh-teet',
            'grand = grahN          grande = grahNd',
            'français = frahN-seh   française = frahN-sehz',
          ],
        },
      },
      { speak: { text: 'petit, petite', say: 'puh-tee, puh-teet', means: 'small (masculine), small (feminine)' } },
      {
        check: {
          ask: 'Which word is said with its last consonant?',
          replies: ['Paris', 'beaucoup', 'bonjour', 'vous'],
          right: 2,
          why: 'Bonjour ends in r, one of the CaReFuL letters, so it is said: bohN-zhoor. Paris, beaucoup and vous all end in a silent letter.',
        },
      },
      {
        say: 'Now the nasal vowels. English has none. Say the vowel and let the air go through your nose. You do not close your mouth on an n.',
        board: {
          title: 'The four nasal vowels',
          lines: [
            'an, en = ahN      enfant = ahN-fahN',
            'on = ohN          bon = bohN',
            'in, ain, ein = aN  vin = vaN, pain = paN',
            'un = uhN          un = uhN (many say aN)',
            'Capital N here = nasal, no n sound',
          ],
        },
      },
      { say: 'Here is a test. Say “bon” and touch the tip of your tongue to your teeth. If you feel an n, start again. The tongue stays down.' },
      { speak: { text: 'bon, vin, blanc, un', say: 'bohN, vaN, blahN, uhN', means: 'good, wine, white, one' } },
      { phrase: { text: 'un enfant, un bon pain', say: 'uhN-nahN-fahN, uhN bohN paN', means: 'a child, a good loaf of bread' } },
      {
        listen: {
          text: 'pain',
          ask: 'Which word did you hear?',
          replies: ['pont — bridge', 'pain — bread'],
          right: 1,
          why: 'You heard paN: the vowel of “pain,” through the nose. Pont would be pohN, with the rounder vowel of “bon.”',
        },
      },
      {
        say: 'Two sounds English lacks. The u: say ee, then round your lips as if to whistle, and keep your tongue where it was.',
        board: {
          title: 'The French u and the French r',
          lines: [
            'u = say ee, lips rounded (written ew here)',
            'tu = tew       rue = rew       salut = sah-lew',
            'ou = oo, as in “food”: vous = voo, rouge = roozh',
            'r = a soft rasp at the back of the throat, like a gargle',
            'rouge = roozh   Paris = pah-ree   merci = mehr-see',
          ],
        },
      },
      { say: 'Do not say “oo” for u. Tu is not too. And do not roll the r with your tongue. It lives in the throat, and it can be quiet.' },
      { phrase: { text: 'tu, rue, rouge', say: 'tew, rew, roozh', means: 'you, street, red' } },
      { speak: { text: 'tu, rue, salut', say: 'tew, rew, sah-lew', means: 'you, street, hi' } },
      {
        check: {
          ask: 'Which word has the French u, with lips rounded and the tongue as for ee?',
          replies: ['vous', 'nous', 'tu', 'bon'],
          right: 2,
          why: 'Tu is tew. Vous and nous have ou, which is oo, and bon has a nasal o.',
        },
      },
      {
        say: 'A few letter pairs finish the code. Learn them as sounds, and spelling becomes reading.',
        board: {
          title: 'Letters that team up',
          lines: [
            'oi = wah       moi = mwah, voilà = vwah-lah',
            'eu = uh, lips rounded: deux = duh, peu = puh',
            'ch = sh: chat = shah   j, ge, gi = zh: je = zhuh',
            'gn = ny: montagne = mohN-tahny   h is silent',
            'ç = s: français   é = ay: café   è, ê = eh: très',
          ],
        },
      },
      {
        lab: {
          title: 'Reading the word cards',
          at: 0,
          intro: 'Come over to the demonstration table. I have word cards. Read each aloud from the spelling alone, using the code.',
          steps: [
            { do: 'Turn over “rue” (street)', see: 'You say rew. The lips round for the u, and the r is a soft rasp in the throat. It sounds nothing like English “roo.”' },
            {
              do: 'Turn over “enfant” (child)',
              ask: 'How is it said?',
              replies: ['ehn-fahnt', 'ahN-fahN', 'ohN-fohN'],
              right: 1,
              why: 'Both an and en are the nasal ahN, and the final t is silent. So enfant is ahN-fahN, with no n and no t.',
            },
            { do: 'Turn over “montagne” (mountain)', see: 'mohN-tahny. On is nasal, gn says ny as in “canyon,” and the final e is silent. I am smiling: that is the one that trips everyone.' },
            {
              do: 'Turn over “petite” (small, feminine)',
              ask: 'Which letter do you say at the end?',
              replies: ['None: the e and the t are both silent', 'The t, because the e wakes it', 'The e'],
              right: 1,
              why: 'The silent final e lets the t speak: puh-teet. Without the e, petit ends in a silent t.',
            },
            { do: 'Turn over “café”', see: 'kah-fay. The accent on é tells you the sound: ay. A café without its accent is simply misspelled, and the sound is no longer marked.' },
          ],
          record: 'In your own words: which final letters do you say, which do you skip, and what does a final e do?',
          after: 'That is the whole trick. With that code you can read a French menu aloud today, even before you understand it.',
        },
      },
      { say: 'One last thing. French has no heavy stress like English. Every syllable is even, and the last one is a little longer.' },
      { translate: { ask: 'Write in French the word you hear as mehr-see (thank you).', accept: ['merci'], hint: 'It starts with m and ends with an i sound.' } },
      { translate: { ask: 'Write in French: street (it sounds like rew)', accept: ['rue', 'la rue', 'une rue'], hint: 'Three letters, with the u.' } },
      {
        explain: {
          ask: 'Explain how you know whether to say the last letter of a French word.',
          look: ['silent', 'c r f l', 'e'],
          model: 'Most final consonants are silent. The exceptions are often c, r, f and l (CaReFuL), and a final e is silent but lets the consonant before it be said.',
        },
      },
      { pause: 'Des questions? Any questions about the sounds? Ask me — hold V to talk, or type it.' },
      { say: 'Your ear will catch up with your eyes. Read a little French aloud every day, and in a week the code will feel natural.' },
    ],
    recap: [
      'Most final consonants are silent. c, r, f and l (CaReFuL) are often said. A final e is silent but wakes the consonant before it.',
      'Nasal vowels: an/en = ahN, on = ohN, in/ain/ein = aN, un = uhN. The vowel goes through the nose, with no n.',
      'French u = lips round, tongue as for ee. ou = oo. The r is a soft rasp at the back of the throat.',
      'oi = wah, eu = uh, ch = sh, j = zh, gn = ny, h is silent, é = ay, è = eh.',
    ],
    words: [
      { term: 'bonjour', means: 'hello; good day', say: 'bohN-zhoor' },
      { term: 'merci', means: 'thank you', say: 'mehr-see' },
      { term: 'un', means: 'one; a', say: 'uhN' },
      { term: 'vin', means: 'wine', say: 'vaN' },
      { term: 'pain', means: 'bread', say: 'paN' },
      { term: 'enfant', means: 'child', say: 'ahN-fahN' },
      { term: 'bon', means: 'good', say: 'bohN' },
      { term: 'petit', means: 'small', say: 'puh-tee' },
      { term: 'rue', means: 'street', say: 'rew' },
      { term: 'tu', means: 'you (friendly)', say: 'tew' },
      { term: 'rouge', means: 'red', say: 'roozh' },
      { term: 'deux', means: 'two', say: 'duh' },
      { term: 'café', means: 'coffee; café', say: 'kah-fay' },
    ],
    homework: {
      deed: 'Read ten French words aloud from a real label, menu or song',
      how: 'Find written French around you: a product label, a bilingual package, a recipe, a song’s lyrics. Pick ten words. Before you speak, decide which final letters are silent and which vowels are nasal. Say each one, then check it on WordReference or Forvo and note how many you got right.',
      link: 'https://forvo.com/languages/fr/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'fren101-2',
    title: 'Bonjour, salut, au revoir: tu or vous?',
    minutes: 14,
    goals: [
      'Greet anyone, at any hour, with the right word',
      'Ask how someone is and answer, with tu or with vous',
      'Say goodbye and thank people politely',
    ],
    steps: [
      {
        say: 'Bonjour! Today you learn to start and end a conversation in France. It matters more than any grammar you will learn this year.',
        board: {
          title: 'FREN 101 · Lesson 2: Bonjour, salut, au revoir',
          lines: [
            'Bonjour, bonsoir, salut',
            'Ça va ? Comment allez-vous ?',
            'Tu or vous: friendly or polite',
            'Au revoir, merci, s’il vous plaît',
          ],
        },
      },
      { say: 'In France you say bonjour when you walk into a shop, a café or an office, before anything else. Skipping it is rude. It is the key to a warm welcome.' },
      {
        say: 'Here are the greetings. Bonjour works from morning until the evening. When the light fades, you switch to bonsoir.',
        board: {
          title: 'Hello and good night',
          lines: [
            'bonjour = hello, good day (until evening)',
            'bonsoir = good evening (a greeting, on arriving)',
            'bonne nuit = good night (going to bed)',
            'salut = hi, and bye, to friends',
            'Add a title: bonjour, madame · bonjour, monsieur',
          ],
        },
      },
      { phrase: { text: 'Bonjour, madame.', say: 'bohN-zhoor, mah-dahm', means: 'Hello, ma’am.' } },
      { phrase: { text: 'Bonsoir, monsieur.', say: 'bohN-swahr, muh-syuh', means: 'Good evening, sir.' } },
      { speak: { text: 'Bonjour, monsieur.', say: 'bohN-zhoor, muh-syuh', means: 'Hello, sir.' } },
      { say: 'Salut is for friends and family. It means both hi and bye. Never use it with a stranger or a boss. It is too casual.' },
      { phrase: { text: 'Salut ! Ça va ?', say: 'sah-lew! sah vah', means: 'Hi! How’s it going?' } },
      {
        say: 'After hello, ask how things are. And now the big choice: tu or vous. Both mean you. They change the verb, and the whole tone.',
        board: {
          title: 'Tu or vous?',
          lines: [
            'tu: friends, family, children, classmates your age',
            'vous: strangers, older people, staff, anyone formal',
            'vous is also the plural: “you all”, even to friends',
            'Not sure? Use vous. They will say: on se tutoie ?',
          ],
        },
      },
      { say: 'Friends and family often greet with la bise, a light kiss on each cheek. How many varies by region. With someone new, a handshake is safe.' },
      {
        say: 'There is also the casual ça va. It works with anyone: “How’s it going?” For polite, use comment allez-vous.',
        board: {
          title: 'How are you? And the answers',
          lines: [
            'Ça va ? — How’s it going? (anyone, casual)',
            'Comment vas-tu ? — How are you? (tu)',
            'Comment allez-vous ? — How are you? (vous)',
            'Très bien · Bien · Comme ci, comme ça · Pas mal · Mal',
            '… merci. Et toi ? / Et vous ?',
          ],
        },
      },
      { phrase: { text: 'Comment allez-vous ?', say: 'koh-mahN tah-lay-voo', means: 'How are you? (polite)' } },
      { phrase: { text: 'Très bien, merci. Et vous ?', say: 'treh byaN, mehr-see. ay voo', means: 'Very well, thanks. And you?' } },
      { speak: { text: 'Très bien, merci. Et vous ?', say: 'treh byaN, mehr-see. ay voo', means: 'Very well, thanks. And you?' } },
      { say: 'Comme ci, comme ça means so-so. It is an honest answer, and people use it. Always ask back: et toi or et vous. Not asking sounds cold.' },
      {
        check: {
          ask: 'You meet your friend’s grandmother for the first time. Which greeting fits best?',
          replies: ['Salut ! Comment vas-tu ?', 'Bonjour, madame. Comment allez-vous ?', 'Salut, madame ! Ça va ?'],
          right: 1,
          why: 'A person older than you whom you have just met gets bonjour and vous. Salut and tu are for friends.',
        },
      },
      {
        check: {
          ask: 'It is nine at night and you arrive at a friend’s dinner. Which greeting fits?',
          replies: ['Bonne nuit !', 'Bonsoir !', 'Au revoir !'],
          right: 1,
          why: 'Bonsoir is the evening hello. Bonne nuit is only for going to bed, and au revoir is goodbye.',
        },
      },
      { say: 'And always add madame or monsieur when you speak to someone you do not know. Bonjour alone can sound abrupt to a shopkeeper.' },
      {
        lab: {
          title: 'Walking into the café',
          at: 1,
          intro: 'Come over to the café table. Bastien, our waiter, has just looked up. Go in and greet him the way a Parisian would.',
          steps: [
            {
              do: 'Step through the door',
              ask: 'It is ten in the morning. What do you say first?',
              replies: ['Salut, mec !', 'Bonjour, monsieur.', 'Un café, s’il vous plaît.'],
              right: 1,
              why: 'A greeting always comes first. Salut, mec is for a close friend, and ordering before bonjour is the rudest start.',
            },
            { do: 'Wait for his reply', see: 'Bastien nods: “Bonjour ! Vous désirez ?” He says vous to you, a customer, and you say vous to him. It is mutual and polite.' },
            {
              do: 'Léa waves from the next table',
              ask: 'Léa is your classmate, your age. What do you say to her?',
              replies: ['Bonjour, madame, comment allez-vous ?', 'Salut, Léa ! Ça va ?', 'Bonsoir, Léa. Au revoir !'],
              right: 1,
              why: 'She is a friend your age, so salut and ça va. Bonjour, madame is for a stranger and bonsoir is for the evening.',
            },
            { do: 'Say goodbye to Bastien', see: 'You say “Merci, au revoir, monsieur !” and he answers “Bonne journée ! À demain !” He wishes you a good day and says see you tomorrow.' },
          ],
          record: 'In your own words: when would you use tu and when vous? Give one person for each.',
          after: 'A greeting, a polite how-are-you and a goodbye. That is a complete French exchange.',
        },
      },
      {
        listen: {
          text: 'Bonsoir, madame. Comment allez-vous ?',
          ask: 'What did you hear?',
          replies: ['Good morning, sir. How’s it going?', 'Good evening, ma’am. How are you? (polite)', 'Good night, friend. Thank you.'],
          right: 1,
          why: 'Bonsoir is good evening, madame is ma’am, and comment allez-vous is the polite how are you.',
        },
      },
      {
        say: 'Now the ways to leave. Pick the one that matches when you will see the person again.',
        board: {
          title: 'Goodbye and thank you',
          lines: [
            'au revoir = goodbye · salut = bye (friends)',
            'à bientôt = see you soon · à demain = see you tomorrow',
            'bonne journée / bonne soirée = have a good day / evening',
            'merci = thank you · de rien = you’re welcome',
            's’il vous plaît = please · excusez-moi = excuse me',
          ],
        },
      },
      { phrase: { text: 'Au revoir, à demain !', say: 'oh ruh-vwahr, ah duh-maN', means: 'Goodbye, see you tomorrow!' } },
      { phrase: { text: 'Merci. — De rien.', say: 'mehr-see. — duh ryaN', means: 'Thank you. — You’re welcome.' } },
      { speak: { text: 'Excusez-moi, s’il vous plaît.', say: 'ehk-skew-zay-mwah, seel voo pleh', means: 'Excuse me, please.' } },
      { speak: { text: 'Au revoir, à bientôt !', say: 'oh ruh-vwahr, ah byaN-toh', means: 'Goodbye, see you soon!' } },
      { translate: { ask: 'Write in French: Good evening', accept: ['bonsoir'], hint: 'One word. It begins like bonjour.' } },
      { translate: { ask: 'Write in French: See you tomorrow', accept: ['à demain', 'a demain'], hint: 'Two words. The first one is à.' } },
      {
        note: {
          prompt: 'Write the greeting you would use to enter a shop in France, then to say goodbye, in your own words.',
          example: 'Bonjour, madame. … Merci, au revoir, bonne journée !',
        },
      },
      { pause: 'Des questions ? Any questions about tu and vous? Ask me — hold V to talk, or type it.' },
      { say: 'Use s’il vous plaît and merci more than feels natural in English. In France, small courtesies are the glue of every exchange.' },
      { say: 'When in doubt, be polite and say vous. The French will often invite you to say tu themselves. That is a small, kind moment.' },
    ],
    recap: [
      'Bonjour until evening, bonsoir after, bonne nuit at bedtime. Salut is for friends only.',
      'Tu for friends, family, children and people your age. Vous for strangers, older people, staff and groups.',
      'Ça va ? works with anyone. Comment vas-tu ? is for tu, comment allez-vous ? for vous. Always ask back.',
      'Au revoir, à bientôt, à demain, merci, de rien, s’il vous plaît, excusez-moi.',
    ],
    words: [
      { term: 'bonsoir', means: 'good evening', say: 'bohN-swahr' },
      { term: 'salut', means: 'hi; bye (friends)', say: 'sah-lew' },
      { term: 'au revoir', means: 'goodbye', say: 'oh ruh-vwahr' },
      { term: 'à bientôt', means: 'see you soon', say: 'ah byaN-toh' },
      { term: 'à demain', means: 'see you tomorrow', say: 'ah duh-maN' },
      { term: 'ça va ?', means: 'how’s it going?', say: 'sah vah' },
      { term: 'comment allez-vous ?', means: 'how are you? (polite)', say: 'koh-mahN tah-lay-voo' },
      { term: 'très bien', means: 'very well', say: 'treh byaN' },
      { term: 'merci', means: 'thank you', say: 'mehr-see' },
      { term: 'de rien', means: 'you’re welcome', say: 'duh ryaN' },
      { term: 's’il vous plaît', means: 'please (polite)', say: 'seel voo pleh' },
      { term: 'excusez-moi', means: 'excuse me', say: 'ehk-skew-zay-mwah' },
      { term: 'madame', means: 'ma’am; Mrs.', say: 'mah-dahm' },
      { term: 'monsieur', means: 'sir; Mr.', say: 'muh-syuh' },
    ],
    homework: {
      deed: 'Greet a real person in French, or record yourself doing it',
      how: 'Write a short exchange for a bakery: bonjour, a polite how-are-you, thank you, goodbye. Say it aloud five times, once with tu and once with vous. Then say it to a friend, to a language partner, or into a voice memo, and listen to your own nasal vowels and u.',
      link: 'https://forvo.com/languages/fr/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'fren101-3',
    title: 'Je m’appelle…: introducing yourself with être',
    minutes: 14,
    goals: [
      'Say and ask someone’s name with je m’appelle',
      'Use the six forms of être to say who and what you are',
      'Say where you are from and what your nationality is',
    ],
    steps: [
      {
        say: 'Bonjour! Today you learn to say who you are. Name, where you are from, what you do. It is the first thing anyone asks.',
        board: {
          title: 'FREN 101 · Lesson 3: Je m’appelle…',
          lines: [
            'Je m’appelle… and the question',
            'Être: to be, in six forms',
            'Je suis de… and nationalities',
            'Masculine and feminine endings',
          ],
        },
      },
      {
        say: 'The French do not say “my name is.” They say “I call myself.” Same meaning, different route. That is je m’appelle.',
        board: {
          title: 'Names',
          lines: [
            'Je m’appelle Sam. = My name is Sam.',
            'Comment tu t’appelles ? = What’s your name? (tu)',
            'Comment vous appelez-vous ? = What’s your name? (vous)',
            'Enchanté(e). = Nice to meet you.',
            'Moi aussi. = Me too.',
          ],
        },
      },
      { phrase: { text: 'Je m’appelle Sam.', say: 'zhuh mah-pehl sahm', means: 'My name is Sam.' } },
      { phrase: { text: 'Comment vous appelez-vous ?', say: 'koh-mahN voo zah-puh-lay-voo', means: 'What’s your name? (polite)' } },
      { speak: { text: 'Je m’appelle Sam. Et vous ?', say: 'zhuh mah-pehl sahm. ay voo', means: 'My name is Sam. And you?' } },
      { say: 'You can also just say je suis Sam. It is shorter and also correct. Je m’appelle is the classic, and the one you will hear most.' },
      { say: 'Spell it enchantée, with a final e, if you are a woman. It sounds the same, and only the spelling changes. A man writes enchanté.' },
      { phrase: { text: 'Enchanté. — Moi aussi.', say: 'ahN-shahN-tay. — mwah oh-see', means: 'Nice to meet you. — Me too.' } },
      {
        say: 'To say more about yourself you need the most important verb in French: être, to be. It is irregular. Learn the six forms by heart.',
        board: {
          title: 'être — to be',
          lines: [
            'je suis (zhuh swee)       nous sommes (noo suhm)',
            'tu es (tew eh)            vous êtes (voo zeht)',
            'il / elle / on est (eh)   ils / elles sont (sohN)',
            'Vous êtes: the s of vous is said before a vowel:',
            'voo-zeht. This link is called liaison.',
          ],
        },
      },
      { say: 'Notice that me drops its e: m’appelle, said as one word. French does this with short words like je, me, le and de before a vowel. That is elision.' },
      { speak: { text: 'je suis, tu es, il est', say: 'zhuh swee, tew eh, eel eh', means: 'I am, you are, he is' } },
      { speak: { text: 'nous sommes, vous êtes, ils sont', say: 'noo suhm, voo zeht, eel sohN', means: 'we are, you are, they are' } },
      {
        check: {
          ask: 'Fill the gap: “Nous ___ étudiants.”',
          replies: ['suis', 'sommes', 'êtes', 'sont'],
          right: 1,
          why: 'Nous, we, takes sommes. Je suis is I am, vous êtes is you are, and ils sont is they are.',
        },
      },
      {
        say: 'French words for people have a masculine and a feminine form. The feminine usually adds an e, and that e wakes the last consonant.',
        board: {
          title: 'Who you are',
          lines: [
            'Je suis étudiant (man) / étudiante (woman)',
            'Je suis américain / américaine',
            'Je suis canadien / canadienne',
            'Je suis français / française',
            'Tu es américain ? Vous êtes étudiante ?',
          ],
        },
      },
      { say: 'And one more point. To say what you do or what you study, French uses no a or an: je suis étudiant, not “je suis un étudiant.” Just the word.' },
      { phrase: { text: 'Je suis américaine.', say: 'zhuh swee-zah-may-ree-kehn', means: 'I’m American. (a woman)' } },
      { phrase: { text: 'Je suis étudiant.', say: 'zhuh swee-zay-tew-dyahN', means: 'I’m a student. (a man)' } },
      {
        say: 'Now where you are from. D’où means “from where,” and de becomes d’ before a vowel. The same elision as before, and it is everywhere in French.',
        board: {
          title: 'Where are you from?',
          lines: [
            'Tu es d’où ? / Vous êtes d’où ? = Where are you from?',
            'Je suis de Boston. = I’m from Boston.',
            'Il est d’Italie. = He’s from Italy.',
            'de + vowel = d’: d’où, d’Italie',
          ],
        },
      },
      { say: 'Tu es d’où ? is the casual question, and vous êtes d’où ? the polite one. Answer with je suis de, then a city or a country.' },
      { phrase: { text: 'Je suis de Boston.', say: 'zhuh swee duh bohs-tohN', means: 'I’m from Boston.' } },
      {
        check: {
          ask: 'Elena is a woman from Canada. How does she say her nationality?',
          replies: ['Je suis canadien.', 'Je suis canadienne.', 'Je suis canadiens.'],
          right: 1,
          why: 'A woman uses the feminine form, which adds ne: canadienne. Canadien is the masculine form.',
        },
      },
      { say: 'Il, elle and on all take est, and ils and elles take sont. On is a casual we you will hear a lot. On est is said ohN-neh.' },
      {
        lab: {
          title: 'Meeting Bastien',
          at: 1,
          intro: 'Come over to the café table. It is a quiet hour and Bastien is happy to chat. Introduce yourself to him properly.',
          steps: [
            { do: 'Say bonjour and shake hands', see: 'Bastien smiles: “Bonjour ! Vous êtes nouveau ici ? Comment vous appelez-vous ?” He asks, with vous, if you are new here and what your name is.' },
            {
              do: 'Tell him your name',
              ask: 'You are Sam. What do you say?',
              replies: ['Je suis m’appelle Sam.', 'Je m’appelle Sam. Enchanté.', 'Je appelle Sam.'],
              right: 1,
              why: 'Je m’appelle Sam is the pattern, and enchanté follows the introduction. Je suis and m’appelle never go together.',
            },
            { do: 'Ask where he is from', see: 'You say “Vous êtes d’où ?” Bastien laughs: “Je suis de Lyon. Et vous ?” He asks you right back, which is how French conversation works.' },
            {
              do: 'Answer him',
              ask: 'You are a man from Boston, and a student. Which sentence is right?',
              replies: ['Je suis de Boston. Je suis étudiant.', 'Je suis d’Boston. Je suis étudiants.', 'Je suis à Boston. Je suis étudiante homme.'],
              right: 0,
              why: 'De stays de before a consonant, and étudiant is the masculine form. A man says étudiant, a woman étudiante.',
            },
          ],
          after: 'Name, origin, work, and a question back. That is a real introduction. Bastien will remember you.',
        },
      },
      {
        listen: {
          text: 'Je m’appelle Claire. Je suis canadienne.',
          ask: 'What did you learn about Claire?',
          replies: ['She is Canadian and her name is Claire.', 'She is American and a student.', 'She asks your name.'],
          right: 0,
          why: 'Je m’appelle Claire is her name, and canadienne is the feminine form of Canadian.',
        },
      },
      { translate: { ask: 'Write in French: My name is Marc.', accept: ['Je m’appelle Marc.', 'je suis marc'], hint: 'Je m’… and your name.' } },
      { translate: { ask: 'Write in French: We are students.', accept: ['Nous sommes étudiants.', 'nous sommes étudiantes', 'nous sommes des étudiants', 'nous sommes des étudiantes'], hint: 'Nous … étudiants.' } },
      { translate: { ask: 'Write in French: I am from Boston.', accept: ['Je suis de Boston.', 'je viens de boston'], hint: 'Je … de Boston.' } },
      {
        explain: {
          ask: 'Explain how French shows that a person is a man or a woman in words like étudiant and américain.',
          look: ['e', 'feminine', 'consonant'],
          model: 'The feminine form usually adds an e, which makes the final consonant sound: étudiant is ay-tew-dyahN, étudiante is ay-tew-dyahNt.',
        },
      },
      { pause: 'Des questions ? Any questions about être or about introductions? Ask me — hold V to talk, or type it.' },
      { say: 'In French, “I am 20” is not être. It is a different verb, avoir, which you will meet next. Right now say je suis for who you are.' },
    ],
    recap: [
      'Je m’appelle Sam. To ask: comment tu t’appelles ? (tu) or comment vous appelez-vous ? (vous).',
      'être: je suis, tu es, il/elle/on est, nous sommes, vous êtes, ils/elles sont.',
      'The feminine usually adds an e: étudiant / étudiante, américain / américaine, canadien / canadienne.',
      'Je suis de Boston. Tu es d’où ? De becomes d’ before a vowel.',
    ],
    words: [
      { term: 'je m’appelle', means: 'my name is', say: 'zhuh mah-pehl' },
      { term: 'enchanté(e)', means: 'nice to meet you', say: 'ahN-shahN-tay' },
      { term: 'moi aussi', means: 'me too', say: 'mwah oh-see' },
      { term: 'je suis', means: 'I am', say: 'zhuh swee' },
      { term: 'nous sommes', means: 'we are', say: 'noo suhm' },
      { term: 'vous êtes', means: 'you are', say: 'voo zeht' },
      { term: 'ils sont', means: 'they are', say: 'eel sohN' },
      { term: 'étudiant(e)', means: 'student', say: 'ay-tew-dyahN' },
      { term: 'américain(e)', means: 'American', say: 'ah-may-ree-kaN' },
      { term: 'canadien(ne)', means: 'Canadian', say: 'kah-nah-dyaN' },
      { term: 'français(e)', means: 'French', say: 'frahN-seh' },
      { term: 'd’où', means: 'from where', say: 'doo' },
    ],
    homework: {
      deed: 'Write and say a 6-sentence French introduction of yourself',
      how: 'Write six sentences: your name, where you are from, your nationality, what you do (étudiant or étudiante), a polite question back, and a goodbye. Check every verb against the être table. Say it aloud three times, then record it or say it to a friend and ask them to tell you your name back.',
      link: 'https://www.wordreference.com/conj/frverbs.aspx?v=être',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'fren101-4',
    title: 'Les nombres 0–100: soixante-dix and quatre-vingts',
    minutes: 14,
    goals: [
      'Count from zero to sixteen and the tens to sixty',
      'Build 70 to 99 the French way, by adding and by twenties',
      'Say prices, ages and phone numbers aloud',
    ],
    steps: [
      {
        say: 'Bonjour! Numbers are bread: you need them every day. Prices, phone numbers, ages, addresses. Today you count to a hundred.',
        board: {
          title: 'FREN 101 · Lesson 4: Les nombres 0–100',
          lines: [
            'Zero to sixteen: learn by heart',
            'The tens: vingt to soixante',
            'Seventy to ninety-nine: the twenties',
            'Prices, ages and phone numbers',
          ],
        },
      },
      {
        say: 'Zero to sixteen are all different words. There is no pattern to learn, only to repeat. After that, the numbers build themselves.',
        board: {
          title: '0 – 16',
          lines: [
            '0 zéro · 1 un · 2 deux · 3 trois · 4 quatre · 5 cinq',
            '6 six · 7 sept · 8 huit · 9 neuf · 10 dix',
            '11 onze · 12 douze · 13 treize · 14 quatorze',
            '15 quinze · 16 seize',
            'Say: zay-roh · uhN · duh · trwah · kah-truh · saNk',
          ],
        },
      },
      { phrase: { text: 'un, deux, trois, quatre, cinq', say: 'uhN, duh, trwah, kah-truh, saNk', means: 'one, two, three, four, five' } },
      { phrase: { text: 'six, sept, huit, neuf, dix', say: 'sees, set, weet, nuhf, dees', means: 'six, seven, eight, nine, ten' } },
      { speak: { text: 'onze, douze, treize, quatorze', say: 'ohNz, dooz, trehz, kah-tohrz', means: 'eleven, twelve, thirteen, fourteen' } },
      { say: 'From seventeen to nineteen you just add: dix-sept, dix-huit, dix-neuf. Ten plus seven, ten plus eight, ten plus nine.' },
      {
        say: 'The tens come next. Vingt is twenty. After twenty you add the units with a hyphen: vingt-deux, vingt-trois. And the one is special.',
        board: {
          title: 'The tens, and the one',
          lines: [
            '20 vingt · 30 trente · 40 quarante · 50 cinquante · 60 soixante',
            '21 vingt et un · 31 trente et un · 41 quarante et un',
            '22 vingt-deux · 33 trente-trois · 45 quarante-cinq',
            'et un joins only the “one”; the rest take a hyphen',
            'vaN · trahNt · kah-rahNt · saN-kahNt · swah-sahNt',
          ],
        },
      },
      { say: 'In 21 to 29 you say the t of vingt: vingt-deux is vaNt-duh, and vingt et un is vaN-tay-uhN. On its own, twenty is just vaN.' },
      { phrase: { text: 'vingt, trente, quarante', say: 'vaN, trahNt, kah-rahNt', means: 'twenty, thirty, forty' } },
      { speak: { text: 'cinquante, soixante', say: 'saN-kahNt, swah-sahNt', means: 'fifty, sixty' } },
      {
        check: {
          ask: 'How do you write 41 in French?',
          replies: ['quarante-un', 'quarante et un', 'quarante-et-un-deux'],
          right: 1,
          why: 'The numbers ending in one, 21 through 61, take “et un”: quarante et un. The others use a hyphen: quarante-deux.',
        },
      },
      {
        say: 'Now the famous part. French has no word for seventy. Instead, you count sixty and add ten: soixante-dix. Sixty, ten.',
        board: {
          title: '70 – 79: sixty plus…',
          lines: [
            '70 soixante-dix  (60 + 10)',
            '71 soixante et onze  (60 + 11)',
            '72 soixante-douze · 75 soixante-quinze',
            '77 soixante-dix-sept  (60 + 17)',
            '79 soixante-dix-neuf',
          ],
        },
      },
      { say: 'It is not as bad as it looks. Seventy-one is sixty-eleven. Seventy-five is sixty-fifteen. Each one is just sixty plus a number you already know.' },
      {
        say: 'Eighty is stranger still: four twenties. Quatre-vingts. Ninety is four twenties and ten. Learn the pattern and you have it.',
        board: {
          title: '80 – 99: four twenties plus…',
          lines: [
            '80 quatre-vingts  (4 × 20)',
            '81 quatre-vingt-un   (no “et”)',
            '90 quatre-vingt-dix  (80 + 10)',
            '91 quatre-vingt-onze · 99 quatre-vingt-dix-neuf',
            '100 cent = sahN',
          ],
        },
      },
      {
        check: {
          ask: 'You hear “soixante-dix-sept.” Which number is it?',
          replies: ['67', '77', '87'],
          right: 1,
          why: 'Soixante-dix-sept is sixty plus seventeen, which is 77. Soixante-sept would be 67, and quatre-vingt-sept 87.',
        },
      },
      { say: 'Two small rules. Quatre-vingts gets its s only when nothing follows it. And 81 has no “et”: quatre-vingt-un.' },
      { say: 'In Belgium and Switzerland people say septante for seventy and nonante for ninety. In France you will not hear them, and everyone knows both.' },
      { phrase: { text: 'soixante-dix, quatre-vingts', say: 'swah-sahNt-dees, kah-truh-vaN', means: 'seventy, eighty' } },
      { speak: { text: 'quatre-vingt-dix-neuf', say: 'kah-truh-vaN-deez-nuhf', means: 'ninety-nine' } },
      {
        lab: {
          title: 'At the bakery counter',
          at: 2,
          intro: 'Come over to the bakery counter. Madame Odile has baguettes, croissants and a list of prices. Use your numbers.',
          steps: [
            { do: 'Ask for a baguette', see: 'Madame Odile bags it: “Ça fait un euro vingt, s’il vous plaît.” That is one euro, twenty cents. French writes it 1,20 €, with a comma where English has a point.' },
            {
              do: 'Buy two croissants',
              ask: 'She says “Deux euros quatre-vingts.” How much is that?',
              replies: ['2,40 €', '2,80 €', '2,18 €'],
              right: 1,
              why: 'Deux euros is 2, and quatre-vingts is 80. So 2,80 €. Four twenties is eighty.',
            },
            { do: 'Pay and say goodbye', see: 'She slips the croissants into a paper bag and says “Merci, bonne journée !” You answer “Merci, à demain !” You are already a regular.' },
            {
              do: 'Ask for a tart',
              ask: 'She says “Trois euros soixante-quinze.” How much is that?',
              replies: ['3,65 €', '3,75 €', '3,95 €'],
              right: 1,
              why: 'Soixante-quinze is 60 plus 15, which is 75. So 3,75 €.',
            },
          ],
          after: 'Every price is a pair of numbers. That is why numbers feel like bread: you will use them in every shop.',
        },
      },
      { say: 'You write the numbers with digits, like English. But French puts a comma where English has the point, and a space for thousands: 1 000.' },
      {
        say: 'Phone numbers are read in pairs, not digit by digit. A French mobile number starts with 06 or 07, and you say it in five pairs.',
        board: {
          title: 'Phone numbers and ages',
          lines: [
            '06 12 34 56 78 =',
            'zéro six, douze, trente-quatre, cinquante-six, soixante-dix-huit',
            'J’ai vingt ans. = I’m twenty. (ans = years)',
            'Il a quatre-vingt-quinze ans. = He’s 95.',
          ],
        },
      },
      {
        listen: {
          text: 'quatre-vingt-quinze',
          ask: 'Which number did you hear?',
          replies: ['75', '95', '85'],
          right: 1,
          why: 'Quatre-vingt-quinze is four twenties plus fifteen: 80 plus 15 is 95. Soixante-quinze would be 75.',
        },
      },
      { translate: { ask: 'Write in French: seventy', accept: ['soixante-dix', 'soixante dix'], hint: 'Sixty, ten.' } },
      { translate: { ask: 'Write in French: eighty', accept: ['quatre-vingts', 'quatre vingts', 'quatre-vingt'], hint: 'Four twenties.' } },
      { translate: { ask: 'Write in French: twenty-one', accept: ['vingt et un', 'vingt-et-un'], hint: 'Vingt … un, with a small word between.' } },
      {
        note: {
          prompt: 'Write your own phone number in French, in pairs of digits, and today’s date as a number.',
          example: '06 12 34 56 78: zéro six, douze, trente-quatre…',
        },
      },
      { pause: 'Des questions ? Any questions about the numbers, especially the seventies and nineties? Ask me — hold V to talk, or type it.' },
      { say: 'If a number slips, do not stop. Count up from sixty or from four twenties until you reach it. Even the French do exactly that.' },
    ],
    recap: [
      '0–16 are separate words. 17–19 add: dix-sept, dix-huit, dix-neuf.',
      'Tens: vingt, trente, quarante, cinquante, soixante. “Et un” for 21, 31, 41, 51, 61; a hyphen for the rest.',
      '70 = soixante-dix (60 + 10), 80 = quatre-vingts (4 × 20), 90 = quatre-vingt-dix, 99 = quatre-vingt-dix-neuf. 100 = cent.',
      'Prices come as euros then cents, 1,20 € = un euro vingt. Phone numbers are read in pairs.',
    ],
    words: [
      { term: 'zéro', means: 'zero', say: 'zay-roh' },
      { term: 'cinq', means: 'five', say: 'saNk' },
      { term: 'huit', means: 'eight', say: 'weet' },
      { term: 'onze', means: 'eleven', say: 'ohNz' },
      { term: 'vingt', means: 'twenty', say: 'vaN' },
      { term: 'trente', means: 'thirty', say: 'trahNt' },
      { term: 'soixante', means: 'sixty', say: 'swah-sahNt' },
      { term: 'soixante-dix', means: 'seventy', say: 'swah-sahNt-dees' },
      { term: 'quatre-vingts', means: 'eighty', say: 'kah-truh-vaN' },
      { term: 'quatre-vingt-dix', means: 'ninety', say: 'kah-truh-vaN-dees' },
      { term: 'cent', means: 'one hundred', say: 'sahN' },
      { term: 'un euro', means: 'one euro', say: 'uhN nuh-roh' },
    ],
    homework: {
      deed: 'Say 20 French numbers aloud: prices, your phone number, the date',
      how: 'Write twenty numbers from your real day: your phone number in pairs, three prices from a receipt, your age, today’s date, a bus number. Say every one aloud in French, then check at least the 70s and 90s against a number-to-words tool or a French counting video. Aim to say all twenty without looking at the words.',
      link: 'https://www.wordreference.com/',
    },
  },
];

export const EXAM = [
  {
    ask: 'Which of these words is said with its last consonant?',
    replies: ['petit', 'vous', 'bonjour', 'Paris'],
    right: 2,
    why: 'Bonjour ends in r, one of the CaReFuL letters, so it is said. Petit, vous and Paris all end in a silent consonant.',
  },
  {
    ask: 'How do you say “vin” (wine)?',
    replies: ['Like “van,” with a clear n at the end', 'Through the nose, with no n: vaN', 'Like English “vine”', 'Like “veen”'],
    right: 1,
    why: 'In, ain and ein are the nasal vowel aN. The vowel goes through the nose and the tongue never touches for an n.',
  },
  {
    ask: 'What do your lips do for the u in “tu”?',
    replies: ['Say ee, then round your lips without moving your tongue', 'Say oo, then spread your lips wide', 'Say “you” fast', 'The same as ou in “vous”'],
    right: 0,
    why: 'French u is the ee tongue position with rounded lips: tew. Ou, as in vous, is the plain oo.',
  },
  {
    ask: 'You walk into a bakery at ten in the morning. What do you say first?',
    replies: ['Une baguette, s’il vous plaît.', 'Salut !', 'Au revoir !', 'Bonjour, madame.'],
    right: 3,
    why: 'A greeting comes before anything else in France. Salut is too casual for a stranger, and au revoir is goodbye.',
  },
  {
    ask: 'You speak to a pharmacist you have never met. Which question is best?',
    replies: ['Comment vas-tu ?', 'Salut, ça va ?', 'Comment allez-vous ?', 'Tu vas bien ?'],
    right: 2,
    why: 'A stranger and a professional get vous: comment allez-vous ? The other three use tu or the casual salut.',
  },
  {
    ask: 'Fill the gap: “Vous ___ d’où ?”',
    replies: ['êtes', 'es', 'est', 'sommes'],
    right: 0,
    why: 'Vous takes êtes. Tu es, il est and nous sommes are the other forms of être.',
  },
  {
    ask: 'A woman from Canada introduces herself. Which sentence is right?',
    replies: ['Je m’appelle canadien.', 'Je suis canadienne.', 'Je suis canadiens.', 'J’appelle canadienne.'],
    right: 1,
    why: 'Je suis states who you are, and a woman uses the feminine form, canadienne. Je m’appelle is for a name.',
  },
  {
    ask: 'Which number is “quatre-vingt-quinze”?',
    replies: ['75', '85', '65', '95'],
    right: 3,
    why: 'Quatre-vingt is 80, and quinze is 15. So 95. Soixante-quinze would be 75.',
  },
  {
    ask: 'Madame Odile says “Ça fait trois euros soixante-dix.” What do you pay?',
    replies: ['3,17 €', '3,60 €', '3,70 €', '3,80 €'],
    right: 2,
    why: 'Trois euros is 3, and soixante-dix is sixty plus ten, which is 70. So 3,70 €.',
  },
  {
    ask: 'Which sentence asks someone’s name politely?',
    replies: ['Comment tu t’appelles ?', 'Comment vous appelez-vous ?', 'Qui es-tu ?', 'Salut, je m’appelle ?'],
    right: 1,
    why: 'Comment vous appelez-vous ? uses vous, the polite form. Comment tu t’appelles is for friends and people your age.',
  },
];
