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
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'fren101-5',
    title: 'Sounds under pressure: oral or nasal, u or ou',
    minutes: 13,
    goals: [
      'Tell a nasal vowel from its oral twin: bon and bonne, un and une',
      'Keep the French u apart from ou, and link words with liaison',
      'Catch and fix your own pronunciation errors',
    ],
    steps: [
      {
        say: 'Bonjour! In unit one you learned the code. Today we test it on the word pairs that fool every beginner.',
        board: {
          title: 'FREN 101 · Lesson 5: Sounds under pressure',
          lines: [
            'Oral or nasal? bon and bonne',
            'u or ou? tu and tout',
            'Liaison: silent letters that wake up',
            'How to check your own mouth',
          ],
        },
      },
      { say: 'Under pressure, with speed and nerves and a stranger waiting, you slide back into English sounds. Practice makes the French ones automatic.' },
      {
        say: 'First, when is an n said? Here is the rule. It decides between two sounds, and it works on thousands of words.',
        board: {
          title: 'Is the n said, or does it make the vowel nasal?',
          lines: [
            'Vowel + n or m, then a consonant or the end: nasal',
            'bon = bohN · enfant = ahN-fahN · simple = saN-pluh',
            'Vowel + nn or mm, or + n/m + a vowel: oral, n is said',
            'bonne = bonn · une = ewn · ami = ah-mee · année = ah-nay',
            'comment = koh-mahN (the m is said, the o is oral)',
          ],
        },
      },
      { phrase: { text: 'bon, bonne', say: 'bohN, bonn', means: 'good (masculine), good (feminine)' } },
      { phrase: { text: 'un, une', say: 'uhN, ewn', means: 'a (masculine), a (feminine)' } },
      { say: 'That is why masculine and feminine sound different. Américain is ah-may-ree-kaN. Américaine is ah-may-ree-kehn. The vowel itself changes.' },
      { phrase: { text: 'américain, américaine', say: 'ah-may-ree-kaN, ah-may-ree-kehn', means: 'American (man), American (woman)' } },
      { speak: { text: 'cousin, cousine', say: 'koo-zaN, koo-zeen', means: 'cousin (male), cousin (female)' } },
      {
        check: {
          ask: 'Which word is said with its n sounded at the end?',
          replies: ['pain', 'bonne', 'enfant', 'vin'],
          right: 1,
          why: 'The nn in bonne keeps the n alive: bonn. Pain, enfant and vin all have a nasal vowel with no n sound.',
        },
      },
      { say: 'Try the rule on a new word. In “simple” the m is followed by p, a consonant, so the in is nasal: saN-pluh. No m is said.' },
      {
        check: {
          ask: 'Which word ends in a nasal vowel?',
          replies: ['année', 'ami', 'une', 'enfant'],
          right: 3,
          why: 'In enfant the n is followed by f, a consonant, so en is nasal. In année, ami and une the n or m is followed by a vowel, so it is said.',
        },
      },
      { say: 'Ami and année work the other way. The m and the n sit before a vowel, so you say them. Say ah-mee and ah-nay and feel the lips and tongue close.' },
      {
        say: 'Now u against ou. Both use rounded lips. The difference is the tongue: forward for u, back for ou.',
        board: {
          title: 'u or ou?',
          lines: [
            'u = ew: tu = tew · rue = rew · sur = sewr',
            'ou = oo: tout = too · roue = roo · vous = voo',
            'u: tongue forward, as for ee. ou: tongue back, as for oo',
            'Minimal pairs: rue / roue (street / wheel)',
            'tu / tout (you / all)',
          ],
        },
      },
      { speak: { text: 'rue, roue, tu, tout', say: 'rew, roo, tew, too', means: 'street, wheel, you, all' } },
      { say: 'Do not shorten ou to uh. The pair ou is always oo, in vous, tout, rouge, jour. Hold it a little longer than feels natural.' },
      { say: 'Test yourself with a mirror. For u, your lips are a small round hole and your tongue touches your lower teeth. For ou, your tongue pulls back.' },
      {
        say: 'Last, liaison. A silent final consonant wakes up when the next word starts with a vowel. It is why French sounds linked.',
        board: {
          title: 'Liaison',
          lines: [
            'vous êtes = voo-zeht · les amis = lay-zah-mee',
            'un ami = uhN-nah-mee · un enfant = uhN-nahN-fahN',
            's sounds like z, n stays n, t stays t',
            'Never before a consonant: un café = uhN kah-fay',
          ],
        },
      },
      { phrase: { text: 'un ami, une amie', say: 'uhN-nah-mee, ewn ah-mee', means: 'a friend (male), a friend (female)' } },
      { say: 'Liaison is required after small words like un, les, vous and nous before a vowel. Other cases are a matter of style, so start with these four.' },
      {
        lab: {
          title: 'Sorting the word cards',
          at: 0,
          intro: 'Come over to the demonstration table. Today the cards go in piles, nasal or oral, and one pile tests your u.',
          steps: [
            { do: 'Sort “bonne” (good, feminine)', see: 'Oral pile. The nn means the n is said: bonn. The o is open, as in English “on.”' },
            {
              do: 'Read “jardin” (garden)',
              ask: 'How is it said?',
              replies: ['zhahr-dehn', 'zhahr-daN', 'zhahr-dahN'],
              right: 1,
              why: 'In at the end of a word is nasal aN, and the final n is not said. The r is a quiet rasp in the throat.',
            },
            {
              do: 'Read “une rue” (a street)',
              ask: 'How is it said?',
              replies: ['uhN roo', 'ewn rew', 'oon roo'],
              right: 1,
              why: 'Une is ewn: the u is the French u and the n is said. Rue is rew, with the same u.',
            },
            {
              do: 'Read “tout le monde” (everyone)',
              ask: 'Which description of its sound is right?',
              replies: ['too luh mohNd: oo, nasal on, and the d is said', 'tew luh mohN: u, nasal on, silent d', 'too luh mohnd: oo, oral o, d said'],
              right: 0,
              why: 'Tout has ou, which is oo. On before d is nasal. The d is said because the silent e after it wakes it.',
            },
            {
              do: 'Place “année” (year)',
              ask: 'Which pile does it go in?',
              replies: ['Nasal: an is ahN', 'Oral: the n is before a vowel, so it is said', 'Silent: all of it'],
              right: 1,
              why: 'In année the n is followed by é, a vowel, so it is said: ah-nay. Nasal vowels need a consonant after the n or the end of the word.',
            },
          ],
          after: 'Sorted. The rule did the work, not memory. You can sort new words the same way.',
        },
      },
      { say: 'Notice what you just did. You looked up no word. You applied a rule. That is the skill that makes new vocabulary easy to read.' },
      {
        listen: {
          text: 'roue',
          ask: 'Which word did you hear?',
          replies: ['rue: street', 'roue: wheel'],
          right: 1,
          why: 'You heard roo, with the back-tongue ou. Rue would be rew, with the French u.',
        },
      },
      { speak: { text: 'tout le monde', say: 'too luh mohNd', means: 'everyone' } },
      { speak: { text: 'une amie américaine', say: 'ewn ah-mee ah-may-ree-kehn', means: 'an American friend (a woman)' } },
      { translate: { ask: 'Write the feminine of américain, the form said ah-may-ree-kehn.', accept: ['américaine', 'une américaine'], hint: 'Add ne to the end.' } },
      { translate: { ask: 'Write in French: a friend (a woman), said ewn ah-mee.', accept: ['une amie', 'amie'], hint: 'Two words: the first is une.' } },
      {
        explain: {
          ask: 'Explain how you decide whether a French n or m is said or only makes the vowel nasal.',
          look: ['vowel', 'consonant', 'nasal'],
          model: 'A vowel plus n or m followed by a consonant, or at the end of a word, is nasal and the n is not said. Before a vowel, or doubled (nn, mm), the n is said.',
        },
      },
      { pause: 'Des questions ? Any questions about the sounds? Ask me — hold V to talk, or type it.' },
      { say: 'Record yourself on your phone and play it back. Your ear catches mistakes in a recording that it misses while you speak. That habit fixes accents.' },
    ],
    recap: [
      'Vowel + n or m before a consonant or at the end: nasal, no n. Before a vowel, or nn and mm: oral, and the n is said.',
      'The feminine changes the vowel too: américain (kaN) becomes américaine (kehn), un (uhN) becomes une (ewn).',
      'u = ew, tongue forward. ou = oo, tongue back. Rue and roue are different words.',
      'Liaison links a silent final consonant to a following vowel: vous êtes = voo-zeht. Not before a consonant.',
    ],
    words: [
      { term: 'bonne', means: 'good (feminine)', say: 'bonn' },
      { term: 'une', means: 'a (feminine)', say: 'ewn' },
      { term: 'ami', means: 'friend (male)', say: 'ah-mee' },
      { term: 'amie', means: 'friend (female)', say: 'ah-mee' },
      { term: 'cousin', means: 'cousin (male)', say: 'koo-zaN' },
      { term: 'cousine', means: 'cousin (female)', say: 'koo-zeen' },
      { term: 'roue', means: 'wheel', say: 'roo' },
      { term: 'tout', means: 'all, everything', say: 'too' },
      { term: 'jardin', means: 'garden', say: 'zhahr-daN' },
      { term: 'année', means: 'year', say: 'ah-nay' },
      { term: 'comment', means: 'how', say: 'koh-mahN' },
    ],
    homework: {
      deed: 'Record 12 French words and compare three with a native recording',
      how: '1. Write these on paper: bon, bonne, un, une, ami, amie, cousin, cousine, rue, roue, tu, tout. 2. Record yourself saying them on your phone. 3. Listen back and mark the ones where you said an n you should not have, or oo for u. 4. Look up your three hardest words on Forvo, listen to a native speaker, and say them again. Keep the recording and your marked list.',
      link: 'https://forvo.com/languages/fr/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'fren101-6',
    title: 'Tu or vous: choosing in two seconds',
    minutes: 12,
    goals: [
      'Pick tu or vous for a person in two seconds',
      'Use the matching greeting, question and please',
      'Switch from vous to tu politely, and recover from a wrong choice',
    ],
    steps: [
      {
        say: 'Bonjour! In unit one you learned both tu and vous. Now you choose between them fast, the way people do in real conversation.',
        board: {
          title: 'FREN 101 · Lesson 6: Tu or vous',
          lines: [
            'A two-second test for tu or vous',
            'The whole sentence matches: greeting, verb, please',
            'On se tutoie ? Switching registers',
            'Mistakes and how to recover',
          ],
        },
      },
      { say: 'Here is a test that works for most situations. Ask yourself two questions: do I know this person well, and are we equals in age and role?' },
      { say: 'An example: a shop assistant helps you. You do not know her, and she is working. That is a no on both questions, so you use vous.' },
      {
        say: 'If both answers are yes, use tu. If either is no, use vous. And when you are unsure, vous is the safe mistake.',
        board: {
          title: 'The two-second test',
          lines: [
            'Friend, family, classmate, child: tu',
            'Stranger, customer, older person: vous',
            'Boss, teacher, official: vous, unless they invite tu',
            'A group, even of friends: vous',
            'Unsure? vous. Too polite is better than too casual.',
          ],
        },
      },
      { say: 'In many workplaces colleagues say tu to each other, and practice varies by company. Listen to what people say to you, and start with vous.' },
      {
        say: 'The choice runs through the whole sentence. Greeting, question, verb and even please all change. Mixing them sounds like a slip.',
        board: {
          title: 'The whole sentence matches',
          lines: [
            'tu: Salut ! Comment vas-tu ? Tu es d’où ? S’il te plaît.',
            'vous: Bonjour. Comment allez-vous ? Vous êtes d’où ?',
            '       S’il vous plaît. Excusez-moi.',
            'tu: Excuse-moi.   Et toi ?   |   vous: Et vous ?',
            'Not: “Bonjour, madame, tu es d’où ?”',
          ],
        },
      },
      { phrase: { text: 'Comment tu t’appelles ?', say: 'koh-mahN tew tah-pehl', means: 'What’s your name? (tu)' } },
      { phrase: { text: 'S’il te plaît. S’il vous plaît.', say: 'seel tuh pleh. seel voo pleh', means: 'Please (tu). Please (vous).' } },
      { phrase: { text: 'Excuse-moi. Excusez-moi.', say: 'ehk-skewz-mwah. ehk-skew-zay-mwah', means: 'Excuse me (tu). Excuse me (vous).' } },
      { say: 'The hardest case is a classmate you have not met. Among students tu comes fast, but vous is still safe until you hear them use tu.' },
      {
        check: {
          ask: 'Which sentence uses one register all the way through?',
          replies: ['Bonjour, madame. Tu es d’où ?', 'Salut ! Comment allez-vous ?', 'Salut ! Comment vas-tu ?', 'Bonsoir, monsieur. Comment vas-tu ?'],
          right: 2,
          why: 'Salut and comment vas-tu both belong to tu. The others mix a polite greeting with tu, or a casual greeting with vous.',
        },
      },
      {
        say: 'People often change registers mid-conversation. The older or senior person usually proposes it. The question is: on se tutoie ?',
        board: {
          title: 'Switching: on se tutoie ?',
          lines: [
            'On se tutoie ? = Shall we use tu?',
            'Oui, on se tutoie ! = Yes, let’s.',
            'tutoyer = to say tu · vouvoyer = to say vous',
            'Wait to be invited. Do not switch on your own.',
            'After the switch, tu all the way. No going back.',
          ],
        },
      },
      { phrase: { text: 'On se tutoie ?', say: 'ohN suh tew-twah', means: 'Shall we use tu with each other?' } },
      { speak: { text: 'Oui, on se tutoie !', say: 'wee, ohN suh tew-twah', means: 'Yes, let’s use tu!' } },
      { say: 'What if you slip and say tu to someone who should get vous? Do not panic. Smile and say pardon, then go on with vous. People forgive it.' },
      {
        check: {
          ask: 'Which is the tu form of “s’il vous plaît”?',
          replies: ['s’il tu plaît', 's’il te plaît', 'si vous plaît'],
          right: 1,
          why: 'Te is the object form of tu, so please becomes s’il te plaît. S’il tu plaît is a common slip, and it is wrong.',
        },
      },
      { say: 'Vous has a second job. It is the plural. Say vous êtes d’où ? to two friends, and it means where are you two from.' },
      {
        lab: {
          title: 'Five people in one café',
          at: 1,
          intro: 'Come over to the café table. Five people come in or sit down in the next ten minutes. Choose tu or vous for each.',
          steps: [
            {
              do: 'Meet Léa’s little brother, age eight',
              ask: 'Which question do you ask him?',
              replies: ['Comment allez-vous ?', 'Comment tu t’appelles ?', 'Comment vous appelez-vous ?'],
              right: 1,
              why: 'Children get tu. Comment tu t’appelles ? is the friendly question.',
            },
            {
              do: 'The owner, an older woman, asks where you are from',
              ask: 'How do you ask her back?',
              replies: ['Et toi ?', 'Et tu ?', 'Et vous ?'],
              right: 2,
              why: 'She is older and you have just met, so vous: et vous ? Et tu ? is not a French question.',
            },
            {
              do: 'A classmate you know a little says “Tu es d’où ?”',
              ask: 'What does her tu tell you?',
              replies: ['She is being formal', 'She is using tu, and you can use it too', 'She is asking about a group'],
              right: 1,
              why: 'When someone says tu to you, they are inviting tu back. You may answer with tu.',
            },
            {
              do: 'Léa’s father says “Appelle-moi Paul. On se tutoie.”',
              ask: 'What do you do now?',
              replies: ['Keep vous to be safe', 'Switch to salut for everything', 'Switch to tu: he has invited it'],
              right: 2,
              why: 'He proposed it, so tu is polite now. Staying with vous would sound stiff after an invitation.',
            },
            {
              do: 'Your new manager, Madame Roux, says vous to you',
              ask: 'What do you use with her?',
              replies: ['Tu, because she is friendly', 'Vous, until she invites tu', 'Salut, to seem warm'],
              right: 1,
              why: 'A manager outranks you. Use vous and wait for her to offer tu, if she ever does.',
            },
          ],
          after: 'Five people, five quick choices. In real life you make them without thinking. A little practice gets you there.',
        },
      },
      {
        listen: {
          text: 'Salut ! Comment vas-tu ?',
          ask: 'Which register is the speaker using?',
          replies: ['Tu: friendly', 'Vous: formal'],
          right: 0,
          why: 'Salut and comment vas-tu both belong to tu. A formal greeting would be bonjour and comment allez-vous.',
        },
      },
      { say: 'Listen for the register as well as the words. Salut means tu. Bonjour, madame means vous. The first word often tells you the rest.' },
      { speak: { text: 'Bonjour, madame. Vous êtes d’où ?', say: 'bohN-zhoor, mah-dahm. voo zeht doo', means: 'Hello, ma’am. Where are you from?' } },
      { speak: { text: 'Salut ! Tu es d’où ?', say: 'sah-lew! tew eh doo', means: 'Hi! Where are you from?' } },
      { translate: { ask: 'Write in French, to a friend: How are you?', accept: ['Comment vas-tu ?', 'Ça va ?', 'Comment ça va ?', 'Tu vas bien ?', 'Comment tu vas ?'], hint: 'Comment vas-…' } },
      { translate: { ask: 'Write in French, to a stranger: Please.', accept: ['s’il vous plaît', 's’il vous plait'], hint: 'It starts with s’il.' } },
      {
        note: {
          prompt: 'Write three real people in your life and whether you would use tu or vous with each, and why.',
          example: 'My landlord: vous, he is older and we are not close.',
        },
      },
      { pause: 'Des questions ? Any questions about tu and vous? Ask me — hold V to talk, or type it.' },
      { say: 'Watch the verb too. Tu es, vous êtes. Tu vas, vous allez. When you hear the verb change, you know which register the speaker is in.' },
      { say: 'Politeness is not stiffness in France. It is respect. Choosing well, and switching only when invited, is a skill people notice.' },
    ],
    recap: [
      'Ask: do I know this person well, and are we equals? Yes to both: tu. Otherwise vous. When unsure: vous.',
      'The register fills the whole sentence: salut, comment vas-tu, tu es, s’il te plaît; or bonjour, comment allez-vous, vous êtes, s’il vous plaît.',
      'The older or senior person proposes tu: on se tutoie ? Wait to be invited. After the switch, keep tu.',
      'If you slip, say pardon and go on in the right register.',
    ],
    words: [
      { term: 'tu', means: 'you (friendly)', say: 'tew' },
      { term: 'vous', means: 'you (polite, or plural)', say: 'voo' },
      { term: 'on se tutoie ?', means: 'shall we use tu?', say: 'ohN suh tew-twah' },
      { term: 'tutoyer', means: 'to use tu', say: 'tew-twah-yay' },
      { term: 'vouvoyer', means: 'to use vous', say: 'voo-vwah-yay' },
      { term: 's’il te plaît', means: 'please (tu)', say: 'seel tuh pleh' },
      { term: 'excuse-moi', means: 'excuse me (tu)', say: 'ehk-skewz-mwah' },
      { term: 'et toi ?', means: 'and you? (tu)', say: 'ay twah' },
      { term: 'la bise', means: 'the cheek kiss greeting', say: 'lah beez' },
      { term: 'pardon', means: 'sorry; pardon me', say: 'pahr-dohN' },
    ],
    homework: {
      deed: 'Make a one-page tu / vous cheat sheet and test it on someone',
      how: '1. List eight real people from your week (a friend, a teacher, a cashier, a neighbor, a boss, a child, a grandparent, a group). 2. Write tu or vous beside each, and one greeting for each in French. 3. Say all eight aloud, using the right verb form where you can. 4. Show the page to a friend or classmate and ask if they would choose differently. Keep the page.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'fren101-7',
    title: 'Être in action: introductions and spelling your name',
    minutes: 14,
    goals: [
      'Introduce yourself or others with être, gender and number right',
      'Spell your name aloud with the French alphabet',
      'Ask for a repeat or a spelling without panic',
    ],
    steps: [
      {
        say: 'Bonjour! You know être and je m’appelle. Today you use them in conversation, and you learn what to do when you hear a name and do not catch it.',
        board: {
          title: 'FREN 101 · Lesson 7: Être in action',
          lines: [
            'Être with a group: ils and elles',
            'The French alphabet, letter by letter',
            'Spelling your name: ça s’écrit…',
            'Repair phrases: répétez, lentement',
          ],
        },
      },
      {
        say: 'First, groups. Ils is for a group of men, or a mixed group. Elles is only for a group of women. Both take sont, and the adjective adds an s.',
        board: {
          title: 'Ils and elles',
          lines: [
            'Elles sont canadiennes. (all women)',
            'Ils sont canadiens. (men, or men and women)',
            'Nous sommes étudiants. (a mixed group)',
            'Nous sommes étudiantes. (all women)',
            'An -s on the end is silent. The e still wakes the n.',
          ],
        },
      },
      { phrase: { text: 'Elles sont canadiennes.', say: 'ehl sohN kah-nah-dyehn', means: 'They are Canadian. (all women)' } },
      {
        check: {
          ask: 'Which sentence fits three women from France?',
          replies: ['Elles sont françaises.', 'Ils sont français.', 'Elles est française.', 'Elles sont français.'],
          right: 0,
          why: 'All women: elles. The verb is sont, and the feminine plural françaises takes e and s. Ils would include at least one man.',
        },
      },
      { say: 'Notice what a mixed group does. One man among nine women makes it ils. That is the rule in French, and you will hear it with a smile.' },
      {
        say: 'Now spelling. In France you often spell your name aloud, on the phone, at a desk, to an office. The French alphabet has its own letter names.',
        board: {
          title: 'The alphabet, said aloud',
          lines: [
            'A ah · B bay · C say · D day · E uh · F eff · G zhay',
            'H ahsh · I ee · J zhee · K kah · L ell · M emm · N enn',
            'O oh · P pay · Q kew · R ehr · S ess · T tay · U ew',
            'V vay · W doo-bluh-vay · X eeks · Y ee-grehk · Z zehd',
            'Watch: E uh, G zhay, J zhee, I ee, U ew',
          ],
        },
      },
      { say: 'The confusing ones are E, G, I, J and U. You will say E and U the English way first, as ee and you, and the French listener will hear exactly that.' },
      { speak: { text: 'A, B, C, D, E', say: 'ah, bay, say, day, uh', means: 'the first five letters' } },
      { speak: { text: 'G, J, I, U', say: 'zhay, zhee, ee, ew', means: 'the letters people mix up' } },
      { say: 'Do not let U turn into the English “you.” Keep the lips round for ew, and say E as uh, never as ee.' },
      {
        check: {
          ask: 'Which letter name sounds like “zhay”?',
          replies: ['J', 'G', 'H', 'Z'],
          right: 1,
          why: 'G is zhay. J is zhee, H is ahsh, and Z is zehd.',
        },
      },
      {
        say: 'When you spell, you say each letter, and for a double letter you say deux: deux n. The cue for accents is the accent name, said after the letter.',
        board: {
          title: 'Spelling a name',
          lines: [
            'Comment ça s’écrit ? = How is that spelled?',
            'Ça s’écrit M, A, R, C. = emm, ah, ehr, say',
            'Double letter: deux l, deux t.',
            'é = e accent aigu · è = e accent grave · ê = circonflexe',
            'ç = c cédille',
          ],
        },
      },
      { phrase: { text: 'Comment ça s’écrit ?', say: 'koh-mahN sah say-kree', means: 'How is it spelled?' } },
      { phrase: { text: 'Ça s’écrit M, A, R, C.', say: 'sah say-kree emm, ah, ehr, say', means: 'It is spelled M, A, R, C.' } },
      { say: 'For a double letter, say deux and the letter: deux l for the two l of Camille. The listener writes exactly what you say.' },
      { say: 'Do not apologize for asking someone to repeat. A request for a repeat is normal, and people respect it more than a wrong guess.' },
      {
        say: 'Now repair. You will not catch everything. A good speaker does not freeze. They ask. These phrases are among the most useful you will learn.',
        board: {
          title: 'When you do not catch it',
          lines: [
            'Pardon ? = Sorry? What?',
            'Vous pouvez répéter, s’il vous plaît ?',
            'Plus lentement, s’il vous plaît.',
            'Je ne comprends pas. = I don’t understand.',
            'Je comprends. = I understand.',
          ],
        },
      },
      { phrase: { text: 'Pardon ? Vous pouvez répéter ?', say: 'pahr-dohN? voo poo-vay ray-pay-tay', means: 'Sorry? Can you repeat that?' } },
      { speak: { text: 'Plus lentement, s’il vous plaît.', say: 'plew lahN-tuh-mahN, seel voo pleh', means: 'More slowly, please.' } },
      { speak: { text: 'Je ne comprends pas.', say: 'zhuh nuh kohN-prahN pah', means: 'I don’t understand.' } },
      { say: 'Pardon, with a rising voice, means sorry, what? It is the most useful single word you have. Say it with a smile, and wait.' },
      {
        lab: {
          title: 'Names at the café table',
          at: 1,
          intro: 'Come over to the café table. Bastien takes names for a booking, with two friends from Canada beside him. Use être, the alphabet and repair phrases.',
          steps: [
            { do: 'Give your name', see: 'You say “Je m’appelle Marc.” Bastien writes on his pad and asks “Comment ça s’écrit ?” He wants the letters.' },
            {
              do: 'Spell “Marc” aloud',
              ask: 'Which letters do you say?',
              replies: ['emm, ah, ehr, kah', 'enn, ah, ehr, say', 'emm, ah, ehr, say'],
              right: 2,
              why: 'M is emm, A is ah, R is ehr and C is say. Kah would be K, and enn would be N.',
            },
            {
              do: 'Bastien introduces Léa and Chloé, from Canada',
              ask: 'Which sentence does he say?',
              replies: ['Elles sont canadien.', 'Elles sont canadiennes.', 'Ils sont canadiennes.'],
              right: 1,
              why: 'Two women: elles sont, with the feminine plural canadiennes. Ils would be for men or a mixed group.',
            },
            { do: 'Bastien answers fast and you lose it', see: 'He says something quick about the booking. You lift your hand and a sentence comes to you from this lesson.' },
            {
              do: 'Ask him to say it again, politely',
              ask: 'Which request fits? (He is a stranger.)',
              replies: ['Quoi ?', 'Vous pouvez répéter, s’il vous plaît ?', 'Répète !'],
              right: 1,
              why: 'Vous pouvez répéter, s’il vous plaît ? is polite and clear. Quoi ? is rude, and répète uses tu.',
            },
          ],
          after: 'You gave a name, spelled it, introduced two friends and asked for a repeat. That is how real conversations survive.',
        },
      },
      {
        listen: {
          text: 'Ça s’écrit M, A, R, C.',
          ask: 'Which name was spelled?',
          replies: ['Mars', 'Marc', 'Mark', 'Mara'],
          right: 1,
          why: 'You heard emm, ah, ehr, say: M-A-R-C. An S would be ess, a K would be kah.',
        },
      },
      { translate: { ask: 'Write in French: We are American. (all women)', accept: ['Nous sommes américaines.', 'Nous sommes américaines'], hint: 'Nous … américaines.' } },
      { translate: { ask: 'Write in French, to a stranger: Can you repeat that, please?', accept: ['Vous pouvez répéter, s’il vous plaît ?', 'Pouvez-vous répéter, s’il vous plaît ?', 'Vous pouvez répéter ?'], hint: 'Vous … répéter …' } },
      { translate: { ask: 'Write in French: I don’t understand.', accept: ['Je ne comprends pas.'], hint: 'Je ne … pas.' } },
      {
        note: {
          prompt: 'Write your full name and spell it the way you would say it aloud in French.',
          example: 'S-A-M: ess, ah, emm',
        },
      },
      { pause: 'Des questions ? Any questions about ils and elles, the alphabet, or repair phrases? Ask me — hold V to talk, or type it.' },
      { say: 'Spell your name aloud five times this week. In a French office, on the phone, you will spell it at once, and it should be automatic.' },
    ],
    recap: [
      'Ils is for men or a mixed group, elles only for women. Both take sont, and adjectives add e and s.',
      'The alphabet: E uh, G zhay, I ee, J zhee, U ew. Spell a double letter as deux l, deux t.',
      'Comment ça s’écrit ? asks for letters. Ça s’écrit M, A, R, C gives them.',
      'Repair: pardon ?, vous pouvez répéter, plus lentement, je ne comprends pas. Never freeze: ask.',
    ],
    words: [
      { term: 'elles sont', means: 'they are (all women)', say: 'ehl sohN' },
      { term: 'épeler', means: 'to spell', say: 'ay-puh-lay' },
      { term: 'ça s’écrit', means: 'it is spelled', say: 'sah say-kree' },
      { term: 'la lettre', means: 'the letter', say: 'lah leh-truh' },
      { term: 'le prénom', means: 'first name', say: 'luh pray-nohN' },
      { term: 'le nom', means: 'last name; name', say: 'luh nohN' },
      { term: 'répéter', means: 'to repeat', say: 'ray-pay-tay' },
      { term: 'lentement', means: 'slowly', say: 'lahN-tuh-mahN' },
      { term: 'je comprends', means: 'I understand', say: 'zhuh kohN-prahN' },
      { term: 'je ne comprends pas', means: 'I don’t understand', say: 'zhuh nuh kohN-prahN pah' },
    ],
    homework: {
      deed: 'Spell five names aloud in French and record yourself',
      how: '1. Write five names: yours, two friends’, a famous person’s, and a place. 2. Write the French letter names under each one, using the alphabet on the board, for example M, A, R, C = emm, ah, ehr, say. 3. Record yourself spelling all five. 4. Play it back and check that E, G, I, J and U sound French. Keep the page and the recording.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'fren101-8',
    title: 'Numbers you can trust: dictation and mental checks',
    minutes: 13,
    goals: [
      'Hear a number and write the right digits',
      'Avoid the classic mix-ups: 16 and 60, 17 and 70, 77 and 97',
      'Check a total or change in French in your head',
    ],
    steps: [
      {
        say: 'Bonjour! You can count to a hundred. Today you make it reliable, because a wrong number at a counter costs real money.',
        board: {
          title: 'FREN 101 · Lesson 8: Numbers you can trust',
          lines: [
            'The classic mix-ups, and how to beat them',
            'Hearing: write the digits you hear',
            'Adding in French: plus and font',
            'Money and change at the counter',
          ],
        },
      },
      {
        say: 'There are three classic traps. The first is seize and soixante. Sixteen and sixty both start with an s sound, and beginners swap them.',
        board: {
          title: 'The three traps',
          lines: [
            '16 seize (sehz) · 60 soixante (swah-sahNt)',
            '17 dix-sept · 70 soixante-dix · 77 soixante-dix-sept',
            '76 soixante-seize · 96 quatre-vingt-seize',
            '67 soixante-sept · 97 quatre-vingt-dix-sept',
            'Listen for the first word: soixante or quatre-vingt?',
          ],
        },
      },
      { say: 'The second trap is the seventies and nineties. They sound like a big number followed by a small one. Listen to the first word and decide the decade.' },
      { phrase: { text: 'seize, soixante', say: 'sehz, swah-sahNt', means: 'sixteen, sixty' } },
      { say: 'Say sixteen as a little hiss: sehz. Say sixty with a long swah and a nasal end: swah-sahNt. The final sound is what you hear.' },
      { phrase: { text: 'dix-sept, soixante-dix', say: 'dees-set, swah-sahNt-dees', means: 'seventeen, seventy' } },
      { phrase: { text: 'soixante-seize, quatre-vingt-seize', say: 'swah-sahNt-sehz, kah-truh-vaN-sehz', means: '76, 96' } },
      { phrase: { text: 'soixante-sept, quatre-vingt-dix-sept', say: 'swah-sahNt-set, kah-truh-vaN-dees-set', means: '67, 97' } },
      { say: 'A trick for the seventies and nineties: say the first word, then add. Soixante… dix-sept. Quatre-vingt… seize. Never try them in one breath.' },
      {
        check: {
          ask: 'You hear “quatre-vingt-seize”. Which number is it?',
          replies: ['86', '96', '76'],
          right: 1,
          why: 'Quatre-vingt is 80, and seize is 16. So 96. Soixante-seize would be 76.',
        },
      },
      {
        say: 'The third trap is the missing hyphen, or the missing et. Write and say 21, 31, 41, 51, 61 and 71 with et. But 81 and 91 take no et.',
        board: {
          title: 'The “et” rule',
          lines: [
            '21 vingt et un · 61 soixante et un · 71 soixante et onze',
            '81 quatre-vingt-un · 91 quatre-vingt-onze (no et)',
            'quatre-vingts keeps its s alone or before a noun',
            '80 quatre-vingts · 80 euros: quatre-vingts euros',
            '82 quatre-vingt-deux',
          ],
        },
      },
      {
        check: {
          ask: 'Which is 81?',
          replies: ['quatre-vingt-un', 'quatre-vingts et un', 'quatre-vingts-un'],
          right: 0,
          why: 'No et after quatre-vingt, and no s because a number follows. So quatre-vingt-un.',
        },
      },
      { say: 'The s stays for eighty alone or before a noun: quatre-vingts euros. At 82 it goes: quatre-vingt-deux.' },
      {
        say: 'To check your own number, add it in French. In arithmetic, plus is said plews, and font means makes. Soixante plus vingt font quatre-vingts.',
        board: {
          title: 'Adding and checking',
          lines: [
            'plus = plews · font = fohN (makes) · moins = mwaN (minus)',
            'soixante plus vingt font quatre-vingts (60 + 20 = 80)',
            'cinquante plus cinquante font cent (50 + 50 = 100)',
            'Say the sum aloud: your ear catches a wrong number',
          ],
        },
      },
      { speak: { text: 'soixante plus vingt font quatre-vingts', say: 'swah-sahNt plews vaN fohN kah-truh-vaN', means: '60 plus 20 makes 80' } },
      { speak: { text: 'cinquante plus cinquante font cent', say: 'saN-kahNt plews saN-kahNt fohN sahN', means: '50 plus 50 makes 100' } },
      { say: 'Phone numbers work the same way. Say them in pairs, and check each pair on its own: zéro six, soixante-dix-sept. Never a long string of digits.' },
      {
        check: {
          ask: 'How do you say 60 + 20 = 80 in French?',
          replies: ['soixante-vingt', 'quatre-vingt-dix', 'quatre-vingts'],
          right: 2,
          why: 'Sixty plus twenty is eighty, quatre-vingts. There is no soixante-vingt. Quatre-vingt-dix is 90.',
        },
      },
      { say: 'At the counter, money works the same way. The euros come first, then the cents, with no word for cents between them: trois euros soixante-quinze.' },
      {
        lab: {
          title: 'Change at the bakery counter',
          at: 2,
          intro: 'Come over to the bakery counter. Madame Odile hands you a tray and asks you to work out the prices and the change as she calls them.',
          steps: [
            { do: 'Hear “Une tarte : trois euros soixante-quinze.”', see: 'A tart is 3,75 €. You hear soixante, and add quinze: 60 and 15 is 75. Madame Odile nods.' },
            {
              do: 'You give a 5 € note. How much change?',
              ask: 'The tart is 3,75 €. What is your change?',
              replies: ['1,15 €', '1,25 €', '1,35 €'],
              right: 1,
              why: '5,00 minus 3,75 is 1,25: un euro vingt-cinq. Count up: 3,75 plus 25 centimes is 4,00, plus 1 euro is 5,00.',
            },
            {
              do: 'Two baguettes at 1,20 € each',
              ask: 'What is the total, in French?',
              replies: ['deux euros vingt', 'deux euros quarante', 'deux euros soixante'],
              right: 1,
              why: 'Two times 1,20 is 2,40: deux euros quarante. Say the sum aloud, un euro vingt plus un euro vingt.',
            },
            {
              do: 'Her ticket machine calls “Soixante-sept !”',
              ask: 'Your ticket says 77. Is it your turn?',
              replies: ['No: soixante-sept is 67', 'Yes: it is a similar number', 'Yes: 67 and 77 are the same'],
              right: 0,
              why: 'Soixante-sept is sixty-seven, 67. Seventy-seven is soixante-dix-sept. Listen for the dix.',
            },
          ],
          after: 'Prices, change, a ticket number. Real numbers, real risks, all in French. You are safer already.',
        },
      },
      { say: 'You just did mental arithmetic in French. Do it with every price you see this week, and the numbers stop being a puzzle.' },
      {
        listen: {
          text: 'soixante-seize',
          ask: 'Which number did you hear?',
          replies: ['76', '66', '96'],
          right: 0,
          why: 'Soixante-seize is sixty plus sixteen, which is 76. Soixante-six would be 66 and quatre-vingt-seize 96.',
        },
      },
      { speak: { text: 'Ça fait trois euros soixante-quinze.', say: 'sah feh trwah zuh-roh swah-sahNt-kaNz', means: 'That’s three euros seventy-five.' } },
      { translate: { ask: 'Write in words: 97', accept: ['quatre-vingt-dix-sept', 'quatre vingt dix sept'], hint: 'Four twenties and seventeen.' } },
      { translate: { ask: 'Write in words: 61', accept: ['soixante et un', 'soixante-et-un'], hint: 'Sixty, a small word, one.' } },
      {
        note: {
          prompt: 'Write a one-line rule for yourself about the seventies and the nineties, so you never mix them up.',
          example: 'Soixante or quatre-vingt first, then add: 77 is 60 + 17.',
        },
      },
      { pause: 'Des questions ? Any questions about the numbers? Ask me — hold V to talk, or type it.' },
      { say: 'The cure for number mistakes is the same as for sounds: say them aloud, check them, repeat them. A French number said right is a number understood.' },
    ],
    recap: [
      'Three traps: seize / soixante, the seventies and nineties (soixante-seize / quatre-vingt-seize), and the et rule. Listen to the first word.',
      'Et un for 21, 31, 41, 51, 61 and 71. No et for 81 and 91. Quatre-vingts keeps its s alone or before a noun, not before another number.',
      'Check by adding: plus (plews) and font (makes). Soixante plus vingt font quatre-vingts.',
      'Money: euros first, then cents. Always say the total back to be sure.',
    ],
    words: [
      { term: 'seize', means: 'sixteen', say: 'sehz' },
      { term: 'dix-sept', means: 'seventeen', say: 'dees-set' },
      { term: 'soixante-seize', means: 'seventy-six', say: 'swah-sahNt-sehz' },
      { term: 'quatre-vingt-seize', means: 'ninety-six', say: 'kah-truh-vaN-sehz' },
      { term: 'plus', means: 'plus', say: 'plews' },
      { term: 'moins', means: 'minus', say: 'mwaN' },
      { term: 'font', means: 'makes (in a sum)', say: 'fohN' },
      { term: 'le prix', means: 'the price', say: 'luh pree' },
      { term: 'la monnaie', means: 'change (coins)', say: 'lah moh-neh' },
      { term: 'le centime', means: 'cent', say: 'luh sahN-teem' },
    ],
    homework: {
      deed: 'Write 15 numbers by ear from your own recording',
      how: '1. Write 15 random numbers from 0 to 99 on paper, including at least five from the 70s and 90s. 2. Record yourself saying them in French, one by one, with a pause between each. 3. Wait an hour, then play the recording and write down only what you hear, without looking at your first list. 4. Compare and mark mistakes. Note which trap caused each. Keep both lists and the recording.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'fren101-9',
    title: 'The café shift: greet, serve, add up and read back',
    minutes: 14,
    goals: [
      'Greet and serve a customer with the polite set phrases',
      'Work out and say a total from a short price list',
      'Read an order back to your manager, table and total',
    ],
    steps: [
      {
        say: 'Bonjour! Welcome to your trial shift. Today you use French the way a café worker does, with real customers, real prices and a manager watching.',
        board: {
          title: 'FREN 101 · Lesson 9: The café shift',
          lines: [
            'The order of a service, from bonjour to au revoir',
            'The tools: the menu, the card reader, the order pad',
            'Totals out loud: euros, then cents',
            'Reading the order back',
          ],
        },
      },
      { say: 'Your manager is Bastien, the waiter. His rules are simple. Vous to every customer, a greeting before anything else, and every order read back.' },
      {
        say: 'A good service has a shape. Customers feel it even when they do not know why. Learn the order and the French follows.',
        board: {
          title: 'The shape of a service',
          lines: [
            '1 Bonjour, madame / monsieur.',
            '2 Vous désirez ? (What would you like?)',
            '3 You repeat the order. Voilà. (Here you are.)',
            '4 Ça fait… (the total) · Carte ou espèces ?',
            '5 Merci, bonne journée ! Au revoir !',
          ],
        },
      },
      { say: 'Your tools are the chalkboard menu, the card reader and a pad. In French, une commande is an order, and l’addition is the bill.' },
      {
        say: 'Today’s prices are on the chalkboard. You will not memorize them. You will read them and add.',
        board: {
          title: 'The chalkboard, today',
          lines: [
            'un café 2,00 € · un thé 2,80 €',
            'un croissant 1,40 €',
            'un pain au chocolat 1,70 €',
            'Say: deux euros quatre-vingts · un euro quarante',
          ],
        },
      },
      { say: 'A customer orders with the noun and please: un thé, s’il vous plaît. You answer with voilà when you bring it, and with the total.' },
      { phrase: { text: 'Vous désirez ?', say: 'voo day-zee-ray', means: 'What would you like?' } },
      { phrase: { text: 'Un thé et un croissant, s’il vous plaît.', say: 'uhN tay ay uhN krwah-sahN, seel voo pleh', means: 'A tea and a croissant, please.' } },
      {
        check: {
          ask: 'Which sentence best opens with a customer?',
          replies: ['Salut ! Tu veux quoi ?', 'Bonjour, monsieur. Vous désirez ?', 'Alors ?'],
          right: 1,
          why: 'A greeting first, with vous. Salut and tu are too casual with a customer, and alors ? is abrupt.',
        },
      },
      { say: 'For two or more, say the number first: deux thés, trois croissants. The s on the noun is silent, so the number alone tells your ear how many.' },
      {
        say: 'Now the sum. Add the prices in your head and say the total as euros and cents: thé plus croissant is 4,20 €.',
        board: {
          title: 'Add it up, then say it',
          lines: [
            'un thé 2,80 + un croissant 1,40 = 4,20 €',
            'quatre euros vingt',
            'un café 2,00 + un pain au chocolat 1,70 = 3,70 €',
            'trois euros soixante-dix',
          ],
        },
      },
      { speak: { text: 'Ça fait quatre euros vingt.', say: 'sah feh kah-truh zuh-roh vaN', means: 'That’s four euros twenty.' } },
      { say: 'After the total comes the payment. Carte ou espèces ? is card or cash. Say the total once, clearly and slowly, and then wait.' },
      { phrase: { text: 'Carte ou espèces ?', say: 'kahrt oo ehs-pehs', means: 'Card or cash?' } },
      {
        check: {
          ask: 'The bill is 5,60 €. How do you say it?',
          replies: ['cinq euros seize', 'six euros cinquante', 'cinq euros soixante'],
          right: 2,
          why: 'Five euros and sixty cents: cinq euros soixante. Seize is 16, and cinquante is 50.',
        },
      },
      { say: 'In France the menu prices already include service. A customer may leave small change as thanks, but nobody expects a percentage.' },
      {
        say: 'Then the handoff. When you pass an order to the kitchen or the till, you say the table, the items, and the total, in that order.',
        board: {
          title: 'The handoff to Bastien',
          lines: [
            'Table quatre : un café, un pain au chocolat.',
            'Trois euros soixante-dix.',
            'Table = tah-bluh · quatre = kah-truh',
            'He answers: Parfait. (Perfect.)',
          ],
        },
      },
      {
        lab: {
          title: 'Your first table',
          at: 1,
          intro: 'Come over to the café table. Bastien is behind the bar. A customer walks in, and for the next ten minutes the service is yours.',
          steps: [
            { do: 'Greet the customer at the door', see: 'You say “Bonjour, madame. Vous désirez ?” She smiles. Bastien, behind her, nods once. That was the right start.' },
            {
              do: 'She orders: un thé et un croissant',
              ask: 'The tea is 2,80 € and the croissant 1,40 €. What is the total?',
              replies: ['3,20 €', '4,20 €', '4,80 €'],
              right: 1,
              why: '2,80 plus 1,40 is 4,20. Say it: quatre euros vingt.',
            },
            { do: 'Ask how she will pay', see: 'You say “Ça fait quatre euros vingt. Carte ou espèces ?” She answers “Carte,” and you hold out the reader.' },
            {
              do: 'Next, a man: deux croissants et un café',
              ask: 'Croissants are 1,40 € each, the coffee 2,00 €. What is the total?',
              replies: ['4,80 €', '4,00 €', '5,40 €'],
              right: 0,
              why: 'Two croissants are 2,80, plus 2,00 for the coffee: 4,80, quatre euros quatre-vingts.',
            },
            {
              do: 'Pass Table quatre’s order to Bastien',
              ask: 'The order is a coffee and a pain au chocolat. What is the total?',
              replies: ['3,60 €', '4,70 €', '3,70 €'],
              right: 2,
              why: '2,00 plus 1,70 is 3,70: trois euros soixante-dix.',
            },
            { do: 'Read it back to him', see: 'You say “Table quatre : un café, un pain au chocolat, trois euros soixante-dix.” Bastien says “Parfait.” You are hired, for the day.' },
          ],
          after: 'A greeting, an order, a total, a payment and a handoff. That is a whole service, in French.',
        },
      },
      { say: 'Never rush a customer. At a café nobody hurries. A calm voice and a clear total beat a fast, muddled one.' },
      {
        check: {
          ask: 'Why do you say vous to every customer, even a teenager?',
          replies: ['It is the polite default with someone you do not know', 'Teenagers prefer it', 'It is the law'],
          right: 0,
          why: 'In a job, vous is the default for strangers. The customer may invite tu, and even then staff often keep vous.',
        },
      },
      {
        listen: {
          text: 'Un thé et deux croissants, s’il vous plaît.',
          ask: 'What was ordered?',
          replies: ['One tea and two croissants', 'Two teas and one croissant', 'One tea and one croissant'],
          right: 0,
          why: 'Un thé is one tea, and deux croissants is two croissants.',
        },
      },
      { phrase: { text: 'Un café, s’il vous plaît.', say: 'uhN kah-fay, seel voo pleh', means: 'A coffee, please.' } },
      { speak: { text: 'Voilà. Avec plaisir.', say: 'vwah-lah. ah-vehk play-zeer', means: 'Here you are. My pleasure.' } },
      { speak: { text: 'Table quatre : un café, un croissant.', say: 'tah-bluh kah-truh: uhN kah-fay, uhN krwah-sahN', means: 'Table four: a coffee, a croissant.' } },
      { speak: { text: 'Merci, bonne journée !', say: 'mehr-see, bonn zhoor-nay', means: 'Thank you, have a good day!' } },
      { translate: { ask: 'Write in French: Hello, ma’am. What would you like?', accept: ['Bonjour, madame. Vous désirez ?', 'Bonjour madame, vous désirez ?'], hint: 'Bonjour, … Vous …' } },
      { translate: { ask: 'Write in French: That’s two euros eighty.', accept: ['Ça fait deux euros quatre-vingts.', 'Ça fait deux euros quatre-vingt.', 'Deux euros quatre-vingts.', 'C’est deux euros quatre-vingts.'], hint: 'Ça … deux euros …' } },
      {
        note: {
          prompt: 'Write the five moments of a café service in order, in French as best you can, from greeting to goodbye.',
          example: 'Bonjour. Vous désirez ? Voilà. Ça fait… Merci, bonne journée.',
        },
      },
      { pause: 'Des questions ? Any questions about serving a customer? Ask me — hold V to talk, or type it.' },
    ],
    recap: [
      'A service has a shape: bonjour, vous désirez ?, voilà, ça fait… + carte ou espèces ?, merci, bonne journée.',
      'Always vous with a customer. Read the order back, then say the total as euros and cents.',
      'Add in your head, then say it: 2,80 + 1,40 = quatre euros vingt. Say it once, clearly, and wait.',
      'Hand off in the same order every time: table, items, total.',
    ],
    words: [
      { term: 'vous désirez ?', means: 'what would you like?', say: 'voo day-zee-ray' },
      { term: 'une commande', means: 'an order', say: 'ewn koh-mahNd' },
      { term: 'l’addition', means: 'the bill', say: 'lah-dee-syohN' },
      { term: 'voilà', means: 'here you are; there', say: 'vwah-lah' },
      { term: 'avec plaisir', means: 'my pleasure', say: 'ah-vehk play-zeer' },
      { term: 'carte', means: 'card', say: 'kahrt' },
      { term: 'espèces', means: 'cash', say: 'ehs-pehs' },
      { term: 'un thé', means: 'a tea', say: 'uhN tay' },
      { term: 'un croissant', means: 'a croissant', say: 'uhN krwah-sahN' },
      { term: 'la table', means: 'the table', say: 'lah tah-bluh' },
      { term: 'parfait', means: 'perfect', say: 'pahr-feh' },
    ],
    homework: {
      deed: 'Write and record four café orders with totals, as a server',
      how: '1. Find a real French café menu (the website or social page of a café in France, or a printed menu). 2. Pick five items with prices. 3. Invent four orders of two or three items and add up each total. 4. Write each order as: Table N : items, total in words. 5. Record yourself reading all four as a server, and play it back to check your numbers and your u and nasal vowels. Keep the sheet and the recording.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'fren101-10',
    title: 'The front desk: welcome a guest, take the details',
    minutes: 14,
    goals: [
      'Welcome a guest and ask for a name and phone number politely',
      'Take a spelled name and a number and check them by reading back',
      'Pass the details on to a colleague and keep them private',
    ],
    steps: [
      {
        say: 'Bonjour! Today you work the front desk of a small hotel. A guest arrives, and your job is to get her name and number exactly right.',
        board: {
          title: 'FREN 101 · Lesson 10: The front desk',
          lines: [
            'Welcome, then the name',
            'Spelling and reading back',
            'The phone number, in pairs',
            'Handing details to a colleague, privately',
          ],
        },
      },
      { say: 'Your manager wants three things. The name spelled correctly, the number checked, and a clean note. A wrong letter can mean a lost booking.' },
      { say: 'Greet by the hour: bonjour until the evening, then bonsoir. A guest who arrives at night gets a bonsoir and a smile.' },
      {
        say: 'The flow is always the same. You can use it at a hotel, a gym, a clinic office or a dentist’s desk anywhere French is spoken.',
        board: {
          title: 'The front-desk flow',
          lines: [
            '1 Bienvenue ! Bonsoir, madame.',
            '2 Votre nom, s’il vous plaît ?',
            '3 Comment ça s’écrit ?',
            '4 Votre numéro de téléphone ?',
            '5 You read it back: C’est ça ?',
          ],
        },
      },
      { say: 'Your tools are small. A registration card, la fiche. A key, la clé. A list of bookings on the screen. The card is where mistakes get written down.' },
      {
        say: 'Votre means your, the polite your that goes with vous. Learn it inside these fixed phrases for now. It is the key word of every desk.',
        board: {
          title: 'The polite questions',
          lines: [
            'Votre nom, s’il vous plaît ? (Your last name?)',
            'Votre prénom ? (Your first name?)',
            'Votre numéro de téléphone ?',
            'Merci, madame. · Merci, monsieur.',
          ],
        },
      },
      { phrase: { text: 'Bienvenue ! Votre nom, s’il vous plaît ?', say: 'byaN-vuh-new! voh-truh nohN, seel voo pleh', means: 'Welcome! Your name, please?' } },
      {
        check: {
          ask: 'Why do you ask a guest to spell her name?',
          replies: ['To catch a mistake before it goes on the record', 'To practice the alphabet', 'The law requires it'],
          right: 0,
          why: 'A name heard once is often misheard. Letters are clear. Spelling it back takes ten seconds and saves a lost booking.',
        },
      },
      { say: 'On a French card the surname goes in capitals, DUBOIS, and the first name in normal letters, Chloé. Copy her spelling exactly, accents included.' },
      { phrase: { text: 'Votre numéro de téléphone ?', say: 'voh-truh new-may-roh duh tay-lay-fohn', means: 'Your phone number?' } },
      {
        say: 'Phone numbers come in pairs, as you learned. Write each pair as you hear it, and then read them all back in pairs to the guest.',
        board: {
          title: 'Phone number, then read back',
          lines: [
            'She says: zéro six, quarante-deux, dix-sept,',
            '   quatre-vingt-trois, soixante-neuf',
            'You write: 06 42 17 83 69',
            'You say it back, slowly, in pairs. Then: C’est ça ?',
          ],
        },
      },
      { say: 'If she says non, ask for the pair again. Do not guess. It is better to ask twice than to write a wrong number and call a stranger.' },
      { phrase: { text: 'C’est ça ?', say: 'seh sah', means: 'Is that right?' } },
      { phrase: { text: 'Voici votre clé.', say: 'vwah-see voh-truh klay', means: 'Here is your key.' } },
      {
        check: {
          ask: 'Which sentence asks for a surname politely?',
          replies: ['Ton nom, s’il te plaît ?', 'Votre nom, s’il vous plaît ?', 'Nom ?'],
          right: 1,
          why: 'Votre nom, s’il vous plaît ? uses vous and please. Ton nom uses tu, and a bare nom is abrupt.',
        },
      },
      { say: 'A guest’s name and number are private. In the EU a data-protection law, the RGPD in French, says to use them only for the job.' },
      { say: 'In practice that means: keep the card face down, do not read a number aloud across a busy lobby, and never post a guest’s details anywhere.' },
      {
        check: {
          ask: 'A guest’s phone number is private. Which habit protects it?',
          replies: ['Read it aloud across the lobby', 'Leave the card on the counter', 'Write it on the card and keep the card out of sight'],
          right: 2,
          why: 'The card should be kept out of view, so the next person at the desk cannot read it. Never read a number aloud in public.',
        },
      },
      {
        say: 'Last, the handoff. When your shift ends, a note to the next person has the name, the room and the number, written clearly.',
        board: {
          title: 'The handoff note',
          lines: [
            'Madame DUBOIS Chloé',
            'Chambre douze · 06 42 17 83 69',
            'Nationalité : française',
            'À dire : Bonne soirée, madame.',
          ],
        },
      },
      {
        lab: {
          title: 'Checking in Madame Dubois',
          at: 1,
          intro: 'Come over to the café table. It is our front desk today. Madame Dubois has just walked in with a suitcase and a smile.',
          steps: [
            { do: 'Welcome her', see: 'You say “Bonsoir, madame. Bienvenue. Votre nom, s’il vous plaît ?” She answers “Dubois. Chloé Dubois.”' },
            {
              do: 'You need the letters of the surname',
              ask: 'Which question asks her to spell it?',
              replies: ['Comment ça s’écrit ?', 'Comment tu t’appelles ?', 'Vous êtes d’où ?'],
              right: 0,
              why: 'Comment ça s’écrit ? asks for the letters. The other two ask for a name you already have, or for where she comes from.',
            },
            {
              do: 'She says: day, ew, bay, oh, ee, ess',
              ask: 'Which surname do you write on the card?',
              replies: ['Debois', 'Dubuis', 'Dubois', 'Dupois'],
              right: 2,
              why: 'Day is D, ew is U, bay is B, oh is O, ee is I, ess is S: DUBOIS. Remember E uh, U ew, I ee.',
            },
            {
              do: 'She gives her number in pairs',
              ask: 'She says: zéro six, quarante-deux, dix-sept, quatre-vingt-trois, soixante-neuf. What do you write?',
              replies: ['06 42 17 83 69', '06 42 70 83 96', '06 42 17 93 69'],
              right: 0,
              why: 'Quarante-deux is 42, dix-sept 17, quatre-vingt-trois 83, soixante-neuf 69. Listen for the first word of each pair.',
            },
            {
              do: 'Make sure the number is right',
              ask: 'What is the best way to check it?',
              replies: ['Read it back in pairs and ask: C’est ça ?', 'Say merci and move on', 'Ask her to write it on her hand'],
              right: 0,
              why: 'Reading it back is quick and catches slips. If she says non, ask for that pair again.',
            },
            { do: 'Give her the key', see: 'You say “Voici votre clé. Chambre douze. Bonne soirée, madame.” She thanks you and takes the stairs. The card is face down on your desk.' },
          ],
          after: 'Welcome, name, spelling, number, read-back and a private note. That is a front desk done right.',
        },
      },
      {
        listen: {
          text: 'Zéro six, douze, trente-quatre, cinquante-six, soixante-dix-huit.',
          ask: 'Which number did you hear?',
          replies: ['06 12 34 56 78', '06 12 34 65 78', '06 12 43 56 78'],
          right: 0,
          why: 'Douze 12, trente-quatre 34, cinquante-six 56, soixante-dix-huit 78. The others swap the order of two digits.',
        },
      },
      { speak: { text: 'Votre nom de famille, s’il vous plaît ?', say: 'voh-truh nohN duh fah-mee, seel voo pleh', means: 'Your family name, please?' } },
      { speak: { text: 'Zéro six, quarante-deux, dix-sept.', say: 'zay-roh sees, kah-rahNt-duh, dee-set', means: '06, 42, 17' } },
      { speak: { text: 'Voici votre clé. Bonne soirée !', say: 'vwah-see voh-truh klay. bonn swah-ray', means: 'Here is your key. Have a good evening!' } },
      { translate: { ask: 'Write in French: What is your phone number? (polite)', accept: ['Quel est votre numéro de téléphone ?', 'Votre numéro de téléphone ?', 'Quel est votre numéro ?'], hint: 'Votre numéro …' } },
      { translate: { ask: 'Write in French: Is that right?', accept: ['C’est ça ?', 'C’est bien ça ?'], hint: 'C’… ça ?' } },
      {
        explain: {
          ask: 'Explain the steps you take to get a guest’s name and number right.',
          look: ['spell', 'read back', 'pairs'],
          model: 'Ask politely with vous, have the name spelled and write it exactly, take the number in pairs, read it back and ask c’est ça ?, and keep the card private.',
        },
      },
      { pause: 'Des questions ? Any questions about the front desk? Ask me — hold V to talk, or type it.' },
    ],
    recap: [
      'The flow: bienvenue, votre nom, comment ça s’écrit ?, votre numéro, read it back, c’est ça ?',
      'Write the surname in capitals and copy accents exactly. Take phone numbers in pairs and read them back.',
      'A guest’s details are private. In the EU the RGPD says to use them only for the job. Keep the card out of sight.',
      'The handoff note: name, room, number, nationality, in that order.',
    ],
    words: [
      { term: 'bienvenue', means: 'welcome', say: 'byaN-vuh-new' },
      { term: 'votre nom', means: 'your last name', say: 'voh-truh nohN' },
      { term: 'votre prénom', means: 'your first name', say: 'voh-truh pray-nohN' },
      { term: 'le numéro', means: 'the number', say: 'luh new-may-roh' },
      { term: 'le téléphone', means: 'the telephone', say: 'luh tay-lay-fohn' },
      { term: 'c’est ça ?', means: 'is that right?', say: 'seh sah' },
      { term: 'alors', means: 'so, well then', say: 'ah-lohr' },
      { term: 'voici', means: 'here is', say: 'vwah-see' },
      { term: 'la clé', means: 'the key', say: 'lah klay' },
      { term: 'la chambre', means: 'the room (hotel)', say: 'lah shahN-bruh' },
      { term: 'la fiche', means: 'the registration card', say: 'lah feesh' },
    ],
    homework: {
      deed: 'Role-play a French front desk with three made-up guests and record it',
      how: '1. Write six French lines of a front-desk script: welcome, name, spelling, number, read-back, goodbye. 2. Invent three guests with a made-up name, a spelling and a ten-digit number (never use a real person’s number, and never dial or text it). 3. Take each guest aloud, writing the name and number on a card as you go, then read each back with c’est ça ? 4. Record the three exchanges. Keep the cards and the recording.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'fren101-11',
    title: 'The form: reading and filling a French sign-up form',
    minutes: 14,
    goals: [
      'Read the labels on a French form and answer each one',
      'Write dates, postal codes and phone numbers the French way',
      'Say an e-mail address aloud, and know what you are signing',
    ],
    steps: [
      {
        say: 'Bonjour! Today you fill in a form. Every job and every move to a French-speaking place comes with one, and a small mistake on a form costs time.',
        board: {
          title: 'FREN 101 · Lesson 11: The form',
          lines: [
            'The labels: nom, prénom, nationalité, adresse',
            'The date trap: day first',
            'Postal codes, phone numbers, e-mail aloud',
            'Before you sign',
          ],
        },
      },
      { say: 'Your case: you are joining a public library in Lyon. You want a library card. The form is in French, and the desk will not fill it in for you.' },
      {
        say: 'Read a form like a map. The label sits above or beside each box, and you answer in the box. These are the labels you will meet.',
        board: {
          title: 'A library sign-up form',
          lines: [
            'Madame ☐  Monsieur ☐',
            'NOM · Prénom · Date de naissance (jj/mm/aaaa)',
            'Nationalité · Adresse · Code postal · Ville',
            'Téléphone · Adresse e-mail',
            'Date et signature',
          ],
        },
      },
      { say: 'The first line is two boxes: Madame or Monsieur. You tick one. Mademoiselle has been dropped from most official French forms.' },
      { say: 'Nom is your last name, and prénom your first. On a French form the last name goes in capitals and the first name in normal letters: DUBOIS Chloé.' },
      { phrase: { text: 'Nom et prénom', say: 'nohN ay pray-nohN', means: 'Last name and first name' } },
      { phrase: { text: 'Date de naissance', say: 'daht duh neh-sahNs', means: 'Date of birth' } },
      {
        say: 'Now the trap that catches foreigners. French dates go day, month, year, the opposite of the U.S. order. The label says jj/mm/aaaa.',
        board: {
          title: 'The date trap',
          lines: [
            'jj / mm / aaaa = jour / mois / année = day / month / year',
            '03/04/2001 = 3 April 2001, not March 4',
            '07/12/2003 = 7 December 2003',
            'Slash, two digits for day and month, four for the year',
          ],
        },
      },
      {
        check: {
          ask: 'You were born on 7 December 2003. How do you write it on a French form?',
          replies: ['12/07/2003', '07/12/2003', '2003/12/07'],
          right: 1,
          why: 'Day first, then month, then year: 07/12/2003. In U.S. order, 12/07 would read as 7 December, but the French read it as 12 July.',
        },
      },
      { say: 'A French postal code is five digits, followed by the city: 69001 Lyon. A French phone number has ten digits, written in pairs.' },
      { phrase: { text: 'Code postal, ville', say: 'kohd poh-stahl, veel', means: 'Postal code, city' } },
      { say: 'Addresses put the number first, then the street: 12 rue de la Paix. You know rue, and the number is in digits.' },
      {
        say: 'Forms also ask for an e-mail. You may have to say it aloud, spelling the odd parts. The at sign is arobase, and the dot is point.',
        board: {
          title: 'An e-mail, said aloud',
          lines: [
            'anna.brown@mail.com',
            'anna point brown arobase mail point com',
            '@ = arobase (ah-roh-bahz) · . = point (pwaN)',
            '- = tiret (tee-reh) · _ = tiret du bas',
            'Spell odd words with the alphabet, letter by letter',
          ],
        },
      },
      { speak: { text: 'sam point lee arobase mail point com', say: 'sahm pwaN lee ah-roh-bahz mehl pwaN kohm', means: 'sam.lee@mail.com' } },
      {
        check: {
          ask: 'Which is a valid French postal code?',
          replies: ['7500', '75001', '750001'],
          right: 1,
          why: 'French postal codes have exactly five digits: 75001 is the first district of Paris, 69001 of Lyon.',
        },
      },
      { say: 'Nationalité is your nationality, in the feminine if you are a woman: américaine. Pays is the country. Do not mix them up.' },
      {
        say: 'Before you sign, read what the form will do with your data. In the EU a form should say why it asks, and who will keep your details.',
        board: {
          title: 'Before you sign',
          lines: [
            'Read why the form asks and who keeps your details',
            'Use made-up details for practice, never for real forms',
            'Give only what the form needs',
            'Signature: a real one, only on a real form',
          ],
        },
      },
      {
        lab: {
          title: 'Filling in the form at the table',
          at: 0,
          intro: 'Come over to the demonstration table. A real library form is laid out on it, with a pen. Fill it in with made-up details, line by line.',
          steps: [
            { do: 'Read the form’s title', see: 'It says Demande de carte de médiathèque. A médiathèque is a public library. Each label sits above its box, and you know most of them already.' },
            {
              do: 'Fill in the name: Anna Brown',
              ask: 'How should the Nom and Prénom lines read?',
              replies: ['Nom : Anna · Prénom : BROWN', 'Nom : BROWN · Prénom : Anna', 'Nom : Brown Anna · Prénom : —'],
              right: 1,
              why: 'Last name in capitals under Nom, first name under Prénom: BROWN, Anna.',
            },
            {
              do: 'Anna was born on 14 March 2000',
              ask: 'What goes in the date box?',
              replies: ['03/14/2000', '14/03/2000', '2000/03/14'],
              right: 1,
              why: 'Day first: 14/03/2000. The month 14 does not exist, so 03/14 would be rejected at once.',
            },
            {
              do: 'Find the line for “American”',
              ask: 'Which label asks for nationality?',
              replies: ['Pays', 'Ville', 'Nationalité'],
              right: 2,
              why: 'Nationalité is the nationality: américaine for a woman. Pays is the country, and ville is the city.',
            },
            {
              do: 'Read the address aloud: anna.brown@mail.com',
              ask: 'Which is right?',
              replies: ['anna point brown arobase mail point com', 'anna tiret brown arobase mail com', 'anna arobase brown point mail point com'],
              right: 0,
              why: 'The dot is point, the at sign is arobase. So anna point brown arobase mail point com.',
            },
          ],
          after: 'Name, date, nationality, e-mail. The form is no longer a wall. It is a list of questions you can answer.',
        },
      },
      {
        listen: {
          text: 'sam point lee arobase mail point com',
          ask: 'Which address was spoken?',
          replies: ['sam.lee@mail.com', 'sam_lee@mail.com', 'samlee@mail.com'],
          right: 0,
          why: 'Point is a dot, and arobase is the at sign. You did not hear tiret du bas, so there is no underscore.',
        },
      },
      { phrase: { text: 'Adresse e-mail', say: 'ah-drehs ee-mehl', means: 'E-mail address' } },
      { speak: { text: 'Je suis de nationalité américaine.', say: 'zhuh swee duh nah-syoh-nah-lee-tay ah-may-ree-kehn', means: 'I am of American nationality.' } },
      { speak: { text: 'Je signe ici ?', say: 'zhuh see-nyuh ee-see', means: 'Do I sign here?' } },
      { say: 'Keep a copy. Photograph or save any form before you hand it in, so you know exactly what you wrote.' },
      { translate: { ask: 'Write in French: date of birth', accept: ['date de naissance'], hint: 'Date … naissance.' } },
      { translate: { ask: 'Write in French: first name', accept: ['prénom', 'prenom'], hint: 'It begins with pré.' } },
      {
        note: {
          prompt: 'Write the form’s labels in French, with your own answers beside them. Use made-up details for the address and phone.',
          example: 'Nom : BROWN · Prénom : Anna · Date : 14/03/2000',
        },
      },
      { pause: 'Des questions ? Any questions about forms? Ask me — hold V to talk, or type it.' },
    ],
    recap: [
      'Labels to know: nom, prénom, date de naissance, nationalité, adresse, code postal, ville, téléphone, e-mail, signature.',
      'The last name goes in capitals. Dates run day / month / year (jj/mm/aaaa): 03/04/2001 is 3 April.',
      'A French postal code has five digits. A phone number has ten, in pairs. Say an e-mail aloud with arobase and point.',
      'Read why a form asks for your data before you sign. Use made-up details for practice.',
    ],
    words: [
      { term: 'le formulaire', means: 'the form', say: 'luh fohr-mew-lehr' },
      { term: 'la date de naissance', means: 'date of birth', say: 'lah daht duh neh-sahNs' },
      { term: 'la nationalité', means: 'nationality', say: 'lah nah-syoh-nah-lee-tay' },
      { term: 'l’adresse', means: 'the address', say: 'lah-drehs' },
      { term: 'le code postal', means: 'the postal code', say: 'luh kohd poh-stahl' },
      { term: 'la ville', means: 'the city', say: 'lah veel' },
      { term: 'arobase', means: 'the at sign (@)', say: 'ah-roh-bahz' },
      { term: 'point', means: 'dot; period', say: 'pwaN' },
      { term: 'tiret', means: 'hyphen', say: 'tee-reh' },
      { term: 'la signature', means: 'the signature', say: 'lah see-nyah-tewr' },
      { term: 'la majuscule', means: 'capital letter', say: 'lah mah-zhews-kewl' },
    ],
    homework: {
      deed: 'Fill in a French sign-up form with made-up details and list new words',
      how: '1. Search the web for a French form you can download, for example a library or sports-club sign-up form (search “formulaire d’inscription médiathèque PDF”). 2. Print it or fill it in on screen with made-up details: a made-up phone number and address, and today’s date in jj/mm/aaaa. 3. Do not submit it and do not sign it. 4. Write a list of three words or labels you had to look up. Keep the filled form and the list.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'fren101-12',
    title: 'On the phone: allô, a voicemail and a short email',
    minutes: 14,
    goals: [
      'Answer a call and say who you are, in the right register',
      'Leave a clear voicemail with your number said twice, in pairs',
      'Write a short, polite first e-mail in French',
    ],
    steps: [
      {
        say: 'Bonjour! Today the person is not in front of you. You are on the phone or writing an e-mail, where small mistakes are bigger.',
        board: {
          title: 'FREN 101 · Lesson 12: Phone and e-mail',
          lines: [
            'Answering: allô, and who you are',
            'Leaving a voicemail',
            'A short e-mail, from bonjour to cordialement',
            'Reading it again before you send',
          ],
        },
      },
      { say: 'Your task: Bastien asks you to call the bakery supplier, leave a message for the owner, and confirm it by e-mail. You get the voicemail.' },
      {
        say: 'First, the phone itself. French people answer with allô, or with the name of the place. They say who is calling with c’est, not with je suis.',
        board: {
          title: 'Answering and calling',
          lines: [
            'Allô ? (answering the phone)',
            'Café Beauchêne, bonjour. (at work)',
            'Bonjour, c’est Sam. (this is Sam)',
            'Un instant, s’il vous plaît. (one moment, please)',
            'Plus lentement, s’il vous plaît.',
          ],
        },
      },
      { phrase: { text: 'Allô ? Bonjour, c’est Sam.', say: 'ah-loh? bohN-zhoor, seh sahm', means: 'Hello? Hello, this is Sam.' } },
      { phrase: { text: 'Un instant, s’il vous plaît.', say: 'uhN naN-stahN, seel voo pleh', means: 'One moment, please.' } },
      { say: 'Say c’est Sam, not je suis Sam, on the phone. Both are understood, but c’est is how a French speaker identifies themselves.' },
      {
        check: {
          ask: 'You answer the café’s phone at work. What is the best opening?',
          replies: ['Qui est-ce ?', 'Café Beauchêne, bonjour.', 'Salut !'],
          right: 1,
          why: 'Name the place, then bonjour. Qui est-ce ? is blunt, and salut is for friends.',
        },
      },
      {
        say: 'Now the voicemail. It has a fixed shape, and you can write it before you call. Greeting, name, your number twice, thanks.',
        board: {
          title: 'The voicemail',
          lines: [
            'Bonjour, c’est Sam Lee, du Café Beauchêne.',
            'Mon numéro est le zéro six, douze, trente-quatre,',
            '   cinquante-six, soixante-dix-huit.',
            'Je répète : zéro six, douze… (the whole number again)',
            'Merci beaucoup, bonne journée. Au revoir.',
          ],
        },
      },
      { say: 'The listener can replay it only a few times. So say the number slowly, in pairs, and say it twice. That is the thing everyone forgets.' },
      { speak: { text: 'Je répète : zéro six, douze, trente-quatre.', say: 'zhuh ray-peht: zay-roh sees, dooz, trahNt-kah-truh', means: 'I repeat: 06, 12, 34.' } },
      {
        check: {
          ask: 'Which order is best for a voicemail?',
          replies: ['Number, thanks, name', 'Greeting, name, number, thanks', 'Thanks, greeting, number'],
          right: 1,
          why: 'Greet first, then say who you are, then your number, then thank them. The number comes after the name so they know whose it is.',
        },
      },
      {
        say: 'Then the e-mail. French business e-mails are formal. They begin with bonjour and a title, and they end with cordialement.',
        board: {
          title: 'A short first e-mail',
          lines: [
            'Objet : Message pour Madame Roux',
            'Bonjour Madame Roux,',
            'Je m’appelle Sam Lee. Mon numéro est le 06 12 34 56 78.',
            'Cordialement,',
            'Sam Lee',
          ],
        },
      },
      { say: 'Objet is the subject line. It says in a few words what the e-mail is about. Bonjour, then the title and the name, and a comma.' },
      { phrase: { text: 'Bonjour Madame Roux,', say: 'bohN-zhoor mah-dahm roo', means: 'Hello, Ms. Roux,' } },
      { phrase: { text: 'Cordialement, Sam Lee', say: 'kohr-dyahl-mahN, sahm lee', means: 'Best regards, Sam Lee' } },
      {
        check: {
          ask: 'Which opening fits a first e-mail to Madame Roux?',
          replies: ['Salut Madame Roux,', 'Bonjour Madame Roux,', 'Coucou Madame Roux,'],
          right: 1,
          why: 'Bonjour and her title are formal and warm. Salut and coucou are too casual for a first message to someone you do not know.',
        },
      },
      { say: 'Always vous in a first e-mail. Close with cordialement, not bises. Bises is a kiss, for friends and family only.' },
      { say: 'Read it again before you send. Is every name spelled right? Is the number right? Are the accents there? Two minutes saves an awkward call.' },
      { say: 'Tone matters on the phone. Smile, slow down, and pause after each pair of digits so the listener can write them down.' },
      { say: 'If the call does not go through, a short written message is a fine backup. Say what you need in two lines and give your number.' },
      {
        lab: {
          title: 'The call, the message and the e-mail',
          at: 0,
          intro: 'Come over to the demonstration table. A phone and a laptop sit on it. Bastien asks you to take the call and then write to the supplier.',
          steps: [
            { do: 'The phone rings. Pick it up', see: 'You say “Café Beauchêne, bonjour.” A woman answers: “Bonjour. C’est Madame Roux. Un instant…” Then the line goes quiet.' },
            {
              do: 'A caller speaks too fast for you',
              ask: 'What do you say?',
              replies: ['Plus lentement, s’il vous plaît.', 'Quoi ?', 'Je suis lent.'],
              right: 0,
              why: 'Plus lentement, s’il vous plaît is the polite way to ask. Quoi ? is rude.',
            },
            { do: 'You reach her voicemail', see: 'A beep. You say “Bonjour, c’est Sam Lee, du Café Beauchêne. Mon numéro est le zéro six, douze, trente-quatre…” You say it slowly, then again.' },
            {
              do: 'Choose the e-mail’s closing',
              ask: 'Which closing fits a first e-mail to a stranger?',
              replies: ['Bises,', 'Cordialement,', 'Salut,'],
              right: 1,
              why: 'Cordialement is the standard formal closing. Bises is a kiss, and salut is too casual.',
            },
            { do: 'Read the e-mail once more, then send', see: 'The name is right, the number is right, the accents are there. You press send. Bastien says “Parfait.”' },
          ],
          after: 'A call, a voicemail and an e-mail, all in French, all polite. That is a working message.',
        },
      },
      {
        listen: {
          text: 'Bonjour, c’est Léa. Mon numéro est le zéro sept, trente et un.',
          ask: 'How does her number begin?',
          replies: ['07 31 …', '07 13 …', '06 31 …'],
          right: 0,
          why: 'Zéro sept is 07, and trente et un is 31. Her number begins 07 31.',
        },
      },
      { speak: { text: 'Bonjour, c’est Sam Lee.', say: 'bohN-zhoor, seh sahm lee', means: 'Hello, this is Sam Lee.' } },
      { speak: { text: 'Merci beaucoup, bonne journée !', say: 'mehr-see boh-koo, bonn zhoor-nay', means: 'Thank you very much, have a good day!' } },
      { translate: { ask: 'Write in French: Hello, this is Sam.', accept: ['Bonjour, c’est Sam.', 'Allô, c’est Sam.', 'Bonjour, ici Sam.'], hint: 'Bonjour, c’… Sam.' } },
      { translate: { ask: 'Write in French the closing of a formal e-mail: Best regards.', accept: ['Cordialement', 'Bien cordialement'], hint: 'One word: cord…' } },
      {
        explain: {
          ask: 'Explain what a good voicemail contains and how you say the phone number.',
          look: ['name', 'pairs', 'twice'],
          model: 'It has a greeting, your name, your number said slowly in pairs and then repeated, and a thank-you. It is short and clear.',
        },
      },
      { pause: 'Des questions ? Any questions about the phone or e-mail? Ask me — hold V to talk, or type it.' },
    ],
    recap: [
      'Answer with allô or the name of the place. Identify yourself with c’est: bonjour, c’est Sam.',
      'A voicemail: greeting, name, your number slowly in pairs, said twice, thanks.',
      'A first e-mail uses vous: objet, bonjour + title, a short message, cordialement, your name.',
      'Read it again before you send: names, numbers, accents.',
    ],
    words: [
      { term: 'allô', means: 'hello (on the phone)', say: 'ah-loh' },
      { term: 'le message', means: 'the message', say: 'luh meh-sahzh' },
      { term: 'la messagerie', means: 'the voicemail', say: 'lah meh-sah-zhuh-ree' },
      { term: 'c’est', means: 'it is; this is', say: 'seh' },
      { term: 'un instant', means: 'one moment', say: 'uhN naN-stahN' },
      { term: 'je répète', means: 'I repeat', say: 'zhuh ray-peht' },
      { term: 'objet', means: 'subject (of an e-mail)', say: 'ohb-zheh' },
      { term: 'cordialement', means: 'best regards', say: 'kohr-dyahl-mahN' },
      { term: 'mon numéro', means: 'my number', say: 'mohN new-may-roh' },
      { term: 'merci beaucoup', means: 'thank you very much', say: 'mehr-see boh-koo' },
    ],
    homework: {
      deed: 'Record a French voicemail and write a four-line e-mail to yourself',
      how: '1. Write a 20-second voicemail to a made-up person at a made-up business: greeting, your name, a made-up phone number (not yours or anyone’s) said twice in pairs, thanks. 2. Record it on your phone and listen for slow, clear pairs. 3. Write a four-line e-mail in French: objet, bonjour + title, one line, cordialement. 4. Send it to yourself, and check names and accents before you press send. Keep the recording and the e-mail.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'fren101-13',
    title: 'Plan your project: a French self-introduction card',
    minutes: 13,
    goals: [
      'Choose a real audience and the right register for your project',
      'List what your card and recording will contain',
      'Set a checklist to judge your own work by',
    ],
    steps: [
      {
        say: 'Bonjour! This is the start of your project. In four lessons you make something real: a one-page card and a recording that introduce you in French.',
        board: {
          title: 'FREN 101 · Lesson 13: Plan your project',
          lines: [
            'The project: Ma présentation',
            'Who is it for? Tu or vous?',
            'What goes in the card and the recording',
            'A checklist to judge it by',
          ],
        },
      },
      { say: 'Your project is called Ma présentation: a one-page card and a sixty-second recording, shown to one real person. All of this class goes into it.' },
      {
        say: 'Four sittings, one step each. Each is about thirty minutes of homework, and you keep everything at the end.',
        board: {
          title: 'The project in four sittings',
          lines: [
            '13 Plan it (today)',
            '14 Draft the card, record a first take',
            '15 Check it, fix the top three, record again',
            '16 Finish it, share it, name it on a résumé',
          ],
        },
      },
      { say: 'Start with the audience. Who will read the card and hear the recording? A language partner, a French-speaking friend, a teacher, a future host family.' },
      { say: 'The audience sets the register. A stranger or a teacher gets vous. A friend your age gets tu. Decide now, and keep it all the way through.' },
      {
        say: 'Now the contents. Every piece is something you already know. This is the card, in the order you will say it.',
        board: {
          title: 'What the card says',
          lines: [
            '1 Bonjour ! Je m’appelle … (and the spelling)',
            '2 Je suis de … Je suis américain(e).',
            '3 Je suis étudiant(e). (or your work)',
            '4 Mon numéro est le … (a practice number)',
            '5 Merci et à bientôt !',
          ],
        },
      },
      { say: 'That is eight to ten short sentences. Spoken slowly it runs about sixty seconds. Short sentences are easier to say and easier to check.' },
      {
        check: {
          ask: 'Which is the best first step of a project like this?',
          replies: ['Record at once, then decide who it is for', 'Choose who will read and hear it', 'Buy a textbook'],
          right: 1,
          why: 'The audience decides your register and your tone, so choose it first. Recording before you plan only gives you a first take to throw away.',
        },
      },
      { say: 'Privacy first. Use a practice phone number and an e-mail you are happy to share. Never put your home address or an ID number on anything you share.' },
      {
        say: 'Next, how you will judge your work. A checklist beats a feeling. These five points come straight from this class.',
        board: {
          title: 'The checklist, points one to five',
          lines: [
            '1 Sounds: nasals, u, silent letters, liaison',
            '2 Grammar: être, gender, d’ and m’',
            '3 Numbers: in pairs, no 67 / 77 mix-ups',
            '4 Register: tu or vous, all the way through',
            '5 Spelling: the name’s letters and accents',
          ],
        },
      },
      { say: 'The sixth point is practical: it runs about sixty seconds, and one real person has heard it. We use the whole list in lesson 15.' },
      {
        check: {
          ask: 'Why use a checklist, rather than just how the recording feels?',
          replies: ['Because teachers ask for one', 'To make the card longer', 'To judge your work against fixed points'],
          right: 2,
          why: 'A feeling changes with your mood. A checklist lets you say exactly what you fixed, and it shows progress.',
        },
      },
      { say: 'Put four dates in your calendar now, one for each lesson. A project with no dates is a wish.' },
      { say: 'And choose your listener today. Ask them whether they will hear a one-minute recording this week. A deadline with a person in it gets done.' },
      {
        lab: {
          title: 'Laying out the card',
          at: 0,
          intro: 'Come over to the demonstration table. Five cards lie on it, one for each part of Ma présentation. Put them in order, and decide how to say each one.',
          steps: [
            { do: 'Lay out the five cards', see: 'Greeting, name and spelling, origin and nationality, a number, thanks. You move them into the order you will say them. It reads like a real introduction.' },
            {
              do: 'Card goes to a language club organizer you have never met',
              ask: 'Which register do you use?',
              replies: ['Tu, to sound friendly', 'Vous, until they invite tu', 'Neither: write in English'],
              right: 1,
              why: 'A stranger, and a person who runs something, gets vous. If they write back with tu, you can follow.',
            },
            {
              do: 'The card goes to an exchange partner your age (tu)',
              ask: 'Which opening fits?',
              replies: ['Salut ! Je m’appelle Sam.', 'Bonjour, madame.', 'Cher monsieur,'],
              right: 0,
              why: 'A friendly peer gets salut and tu. Bonjour, madame and cher monsieur are formal and would sound stiff.',
            },
            {
              do: 'Decide what stays off the card',
              ask: 'Which detail should NOT go on a card you share online?',
              replies: ['Your first name', 'Your country', 'Your real home address'],
              right: 2,
              why: 'Keep your address and ID numbers private. A first name, a country and a practice number are enough for a self-introduction.',
            },
            {
              do: 'Set the length of the recording',
              ask: 'How long should the spoken version be?',
              replies: ['Ten minutes, without a script', 'One long sentence', 'About sixty seconds: eight to ten short sentences'],
              right: 2,
              why: 'Sixty seconds is easy to listen to, and short sentences are easy to say and to check.',
            },
          ],
          after: 'The plan is laid out. A card in five parts, a register, a length and a privacy rule. Now you can write it.',
        },
      },
      {
        listen: {
          text: 'Bonjour ! Je m’appelle Léa. Je suis canadienne et étudiante.',
          ask: 'What did you learn about Léa?',
          replies: ['She is Canadian and a student', 'She is American and a teacher', 'She is French and a baker'],
          right: 0,
          why: 'Canadienne and étudiante are both feminine forms. She is a Canadian student.',
        },
      },
      { phrase: { text: 'Ma présentation', say: 'mah pray-zahN-tah-syohN', means: 'My introduction' } },
      { phrase: { text: 'Je suis étudiant, je suis de Boston.', say: 'zhuh swee zay-tew-dyahN, zhuh swee duh bohs-tohN', means: 'I’m a student, I’m from Boston.' } },
      { phrase: { text: 'Enchanté, et vous ?', say: 'ahN-shahN-tay, ay voo', means: 'Nice to meet you, and you?' } },
      { phrase: { text: 'À bientôt !', say: 'ah byaN-toh', means: 'See you soon!' } },
      { speak: { text: 'Bonjour, je m’appelle Sam. Et vous ?', say: 'bohN-zhoor, zhuh mah-pehl sahm. ay voo', means: 'Hello, my name is Sam. And you?' } },
      { speak: { text: 'Je suis de Boston. Je suis américain.', say: 'zhuh swee duh bohs-tohN. zhuh swee zah-may-ree-kaN', means: 'I’m from Boston. I’m American.' } },
      { speak: { text: 'Merci et à bientôt !', say: 'mehr-see ay ah byaN-toh', means: 'Thank you, and see you soon!' } },
      { translate: { ask: 'Write in French, to a friend: Hello, my name is Sam.', accept: ['Salut, je m’appelle Sam.', 'Salut ! Je m’appelle Sam.', 'Bonjour, je m’appelle Sam.'], hint: 'Salut, je m’… Sam.' } },
      { translate: { ask: 'Write in French: I’m from Chicago and I’m a student. (a man)', accept: ['Je suis de Chicago et je suis étudiant.', 'Je suis de Chicago. Je suis étudiant.', 'Je suis de Chicago, je suis étudiant.'], hint: 'Je suis de … et je suis …' } },
      {
        note: {
          prompt: 'Write your audience, tu or vous, and the five parts your card will say, in English.',
          example: 'Audience: my exchange partner Léa. Tu. Greeting, name, origin…',
        },
      },
      { pause: 'Des questions ? Any questions about the plan? Ask me — hold V to talk, or type it.' },
    ],
    recap: [
      'The project is Ma présentation: a one-page card and a sixty-second recording, shown to one real person.',
      'Choose the audience first. It sets the register: vous for a stranger or a teacher, tu for a friend your age.',
      'The card has five parts: greeting and name, origin and nationality, who you are, a practice number, thanks.',
      'Judge your work with the checklist, keep private details off it, and put four dates in your calendar.',
    ],
    words: [
      { term: 'la présentation', means: 'the introduction', say: 'lah pray-zahN-tah-syohN' },
      { term: 'le projet', means: 'the project', say: 'luh proh-zheh' },
      { term: 'la liste', means: 'the list', say: 'lah leest' },
      { term: 'le plan', means: 'the plan', say: 'luh plahN' },
      { term: 'un ami', means: 'a friend (male)', say: 'uhN nah-mee' },
      { term: 'une amie', means: 'a friend (female)', say: 'ewn ah-mee' },
      { term: 'enregistrer', means: 'to record', say: 'ahN-ruh-zhee-stray' },
      { term: 'envoyer', means: 'to send', say: 'ahN-vwah-yay' },
      { term: 'à bientôt', means: 'see you soon', say: 'ah byaN-toh' },
    ],
    homework: {
      deed: 'Write your project plan and ask one real person to be your listener',
      how: '1. On one page write who your audience is, tu or vous, and why. 2. List the eight to ten sentences of your card, in English. 3. Choose a practice phone number and an e-mail you do not mind sharing (not your real number). 4. Write four dates, one for each remaining sitting. 5. Copy the five-point checklist and add the sixth: sixty seconds and one listener. 6. Message one real person you already know and ask if they will listen to a one-minute recording this week. Keep the plan and the message.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'fren101-14',
    title: 'Do it: draft your card and record a first take',
    minutes: 14,
    goals: [
      'Write your introduction from a model, swapping in your own details',
      'Put the whole card in words you can say aloud',
      'Record a first take, mistakes and all',
    ],
    steps: [
      {
        say: 'Bonjour! Today you do the work. You write your card from a model and record a first take. It will not be perfect, and that is fine.',
        board: {
          title: 'FREN 101 · Lesson 14: Do it',
          lines: [
            'The model script',
            'Swap in your details, do not invent',
            'Write it so you can say it',
            'Record a first take',
          ],
        },
      },
      {
        say: 'Here is a model. Read it aloud once and notice how short each sentence is. Every piece is something you already know from this class.',
        board: {
          title: 'A model script (Sam)',
          lines: [
            'Bonjour ! Je m’appelle Sam Lee. Ça s’écrit S, A, M, L, E, E.',
            'Je suis de Boston. Je suis américain. Je suis étudiant.',
            'Mon numéro est le zéro six, douze, trente-quatre,',
            'cinquante-six, soixante-dix-huit.',
            'Merci et à bientôt !',
          ],
        },
      },
      { say: 'Swap in your details one piece at a time. Change the name and the spelling. Change the city. Use étudiante if you are a woman.' },
      {
        say: 'Swap, do not invent. Each piece has a pattern you already know. Keep the pattern and change only the facts.',
        board: {
          title: 'Swap, do not invent',
          lines: [
            'Name: Je m’appelle ___. Ça s’écrit ___.',
            'Origin: Je suis de ___. (d’ before a vowel)',
            'Nationality: américain / américaine, canadien / canadienne',
            'Role: étudiant / étudiante',
            'Number: a practice number, in pairs, in words',
          ],
        },
      },
      { say: 'Use patterns, not a translator. A translator can hide errors you cannot see. Use it only to look up one word, then check it on WordReference.' },
      {
        check: {
          ask: 'The writer of this draft is a man. Which sentence has an error?',
          replies: ['Je m’appelle Marc.', 'Je suis étudiante.', 'Je suis de Lyon.', 'Merci et à bientôt !'],
          right: 1,
          why: 'A man says étudiant. Étudiante is the feminine form, and the e is the only difference on paper.',
        },
      },
      { say: 'Write your number in words, as you will say it: zéro six, douze, trente-quatre. Digits make you translate as you speak, and you will stumble.' },
      {
        check: {
          ask: 'What is the best way to write your phone number into the script?',
          replies: ['In words, in pairs, as you will say it', 'As one long string of digits', 'In English words'],
          right: 0,
          why: 'Words in pairs are exactly what you will say, so there is nothing to translate while you speak.',
        },
      },
      { say: 'Read the script aloud before you record. Mark silent letters with a slash, nasal vowels with N, and liaison with a curve. It is your cheat sheet.' },
      {
        say: 'Then record. You need a phone and a quiet room. These small habits make a first take far better.',
        board: {
          title: 'Recording tips',
          lines: [
            'Phone on a table, quiet room, no music',
            'Speak a little slower than feels natural',
            'Do not stop for mistakes: finish the take',
            'One take is enough today',
            'Name the file with the date: take 1',
          ],
        },
      },
      {
        check: {
          ask: 'A draft says “Je suis d’Boston.” What is the fix?',
          replies: ['Je suis d’à Boston.', 'Je suis du Boston.', 'Je suis de Boston.'],
          right: 2,
          why: 'De is shortened to d’ only before a vowel, as in d’Italie. Before the consonant B, it stays de.',
        },
      },
      { say: 'Do not aim for perfect today. A first take with mistakes is data. In the next lesson, those mistakes become your lesson plan.' },
      { say: 'Check your script on two things before you record: every verb is je m’appelle or a form of être, and every adjective matches who you are.' },
      { say: 'Read each number in your script twice. One wrong pair is the error a listener notices first, so give the numbers extra care.' },
      { say: 'When you finish, keep the script and the recording together in one folder. Lesson 15 should start in thirty seconds, not ten minutes.' },
      {
        code: {
          title: 'Write your introduction in French',
          kind: 'write',
          prompt: 'Write your introduction in French, at least six sentences: hello, your name, where you are from, your nationality, that you are a student, and thanks. Use the model and your own details.',
          starter: 'Hello. Je suis m’appelle Sam. I am from Boston.',
          tests: [
            { name: 'About 18 to 90 words', words: [18, 90] },
            { name: 'At least six sentences', sentences: [6, 14] },
            { name: 'Opens with a French greeting', uses: '\\b(bonjour|salut|bonsoir)\\b', flags: 'i' },
            { name: 'Gives a name with je m’appelle', uses: 'je m[’\']appelle', flags: 'i' },
            { name: 'Says where you are from with je suis de', uses: 'je suis (de|d[’\'])', flags: 'i' },
            { name: 'Says thanks or goodbye', uses: 'merci|au revoir|à bientôt|a bientot', flags: 'i' },
            { name: 'No English left', lacks: '\\b(hello|i am|my name)\\b', flags: 'i' },
            { name: 'No “je suis m’appelle”', lacks: 'suis m[’\']appelle', flags: 'i' },
          ],
          hints: [
            'Begin with Bonjour ! and keep each sentence short, one idea each.',
            'The pattern: Je m’appelle … Je suis de … Je suis … (américain or américaine, étudiant or étudiante). Finish with Merci et à bientôt !',
          ],
          solution: 'Bonjour ! Je m’appelle Sam. Je suis de Boston. Je suis américain. Je suis étudiant. Merci et à bientôt !',
          review: 'Look for a greeting, je m’appelle, je suis de, the right gender (étudiant or étudiante, américain or américaine), and thanks. Say which sentence the student seems least sure of.',
          after: 'Six sentences, all yours. This is the script for your recording.',
        },
      },
      { phrase: { text: 'Je m’appelle Sam Lee.', say: 'zhuh mah-pehl sahm lee', means: 'My name is Sam Lee.' } },
      { phrase: { text: 'Ça s’écrit S, A, M.', say: 'sah say-kree ess, ah, emm', means: 'It is spelled S, A, M.' } },
      { phrase: { text: 'Je suis de Boston. Je suis américain.', say: 'zhuh swee duh bohs-tohN. zhuh swee zah-may-ree-kaN', means: 'I’m from Boston. I’m American.' } },
      { phrase: { text: 'Merci et à bientôt !', say: 'mehr-see ay ah byaN-toh', means: 'Thank you, and see you soon!' } },
      { speak: { text: 'Bonjour ! Je m’appelle Sam Lee.', say: 'bohN-zhoor! zhuh mah-pehl sahm lee', means: 'Hello! My name is Sam Lee.' } },
      { speak: { text: 'Mon numéro est le zéro six, douze, trente-quatre.', say: 'mohN new-may-roh eh luh zay-roh sees, dooz, trahNt-kah-truh', means: 'My number is 06, 12, 34.' } },
      { speak: { text: 'Enchanté ! À bientôt !', say: 'ahN-shahN-tay! ah byaN-toh', means: 'Nice to meet you! See you soon!' } },
      {
        listen: {
          text: 'Bonjour ! Je m’appelle Marc. Ça s’écrit M, A, R, C.',
          ask: 'How is the name spelled?',
          replies: ['M-A-R-C', 'M-A-R-K', 'M-A-R-S'],
          right: 0,
          why: 'Emm, ah, ehr, say: M-A-R-C. A K would be kah, and an S would be ess.',
        },
      },
      { translate: { ask: 'Write in French: I’m from Chicago.', accept: ['Je suis de Chicago.'], hint: 'Je suis … Chicago.' } },
      { translate: { ask: 'Write in French: My number is 06 12 34 56 78. (in words)', accept: ['Mon numéro est le zéro six, douze, trente-quatre, cinquante-six, soixante-dix-huit.', 'Mon numéro est zéro six, douze, trente-quatre, cinquante-six, soixante-dix-huit.'], hint: 'Mon numéro est le …' } },
      {
        note: {
          prompt: 'Write the three rules from this class you are most likely to forget, with an example of each.',
          example: 'Feminine adds e: étudiante. The e wakes the t. De stays de before a consonant.',
        },
      },
      { pause: 'Des questions ? Any questions about your draft? Ask me — hold V to talk, or type it.' },
    ],
    recap: [
      'Start from a model: greeting, name and spelling, origin, nationality, role, number in words, thanks.',
      'Swap the facts and keep the patterns. De stays de before a consonant, and gender follows who you are.',
      'Write numbers as the words you will say, in pairs, and mark silent letters and nasal vowels on your script.',
      'Record a first take without stopping. Keep the card and the take together. A rough take is data.',
    ],
    words: [
      { term: 'le brouillon', means: 'the draft', say: 'luh broo-yohN' },
      { term: 'la phrase', means: 'the sentence', say: 'lah frahz' },
      { term: 'écrire', means: 'to write', say: 'ay-kreer' },
      { term: 'lire', means: 'to read', say: 'leer' },
      { term: 'relire', means: 'to read again', say: 'ruh-leer' },
      { term: 'la faute', means: 'the mistake', say: 'lah foht' },
      { term: 'corriger', means: 'to correct', say: 'koh-ree-zhay' },
      { term: 'à haute voix', means: 'aloud', say: 'ah oht vwah' },
    ],
    homework: {
      deed: 'Write your French card from the model and record a first take',
      how: '1. Copy the model script and swap in your own details: name and its spelling, city, nationality, role, a practice number in words, and thanks. 2. Read it aloud once and mark silent letters, nasal vowels and liaisons. 3. Record a first take on your phone, finishing it even if you slip. 4. Save the card and the take together in one folder, named with today’s date. Keep both.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'fren101-15',
    title: 'Check and improve: listen back and fix the top three',
    minutes: 14,
    goals: [
      'Review your own recording with a checklist and an error log',
      'Choose the three fixes that matter most and make them',
      'Ask a real listener for useful feedback and record take two',
    ],
    steps: [
      {
        say: 'Bonjour! Today you listen to your own recording the way a teacher would. Two listens, one log, three fixes, and a second take.',
        board: {
          title: 'FREN 101 · Lesson 15: Check and improve',
          lines: [
            'Listen twice: as a listener, then with the checklist',
            'Log the errors by type',
            'Fix the top three only',
            'Ask a real listener, record take two',
          ],
        },
      },
      { say: 'First listen: just listen, as a stranger would. Could you understand it? Where did you lose the thread? Do not stop and do not fix anything yet.' },
      { say: 'Second listen: use the checklist and a pen. For each error write the word, what you said, and what it should have been.' },
      {
        say: 'Keep an error log. It is a simple table, and it shows you where to put your next hour of practice.',
        board: {
          title: 'The error log',
          lines: [
            'word | what I said | what it should be | type',
            'américaine | …-kaN | …-kehn | sound',
            'étudiant (a woman) | — | étudiante | grammar',
            'soixante-sept | 77 | soixante-dix-sept | number',
            'Types: sound · grammar · number · register · spelling',
          ],
        },
      },
      { say: 'Count the errors by type. If five of seven are sounds, your next hour is sounds, not grammar. The log tells you where to work.' },
      {
        check: {
          ask: 'Why listen to your recording twice?',
          replies: ['Once as a listener, once with the checklist', 'To make the recording longer', 'To get used to your voice'],
          right: 0,
          why: 'The first listen tells you whether a stranger could follow you. The second finds the exact errors. Doing both at once misses most of them.',
        },
      },
      {
        say: 'You will not fix everything. Pick three errors, the ones that would trip a listener most or change the meaning, and fix those.',
        board: {
          title: 'Fix the top three',
          lines: [
            'A wrong number or name: fix first',
            'A wrong gender or verb: fix second',
            'A sound a listener could not follow: fix third',
            'The rest go on your list for next time',
          ],
        },
      },
      {
        check: {
          ask: 'You found seven errors. Which three do you fix first?',
          replies: ['The first three you noticed', 'The three easiest to fix', 'The three that would confuse a listener most'],
          right: 2,
          why: 'Fix what a listener would trip on, such as a wrong number or name. Easy fixes can wait, and they may not matter at all.',
        },
      },
      { say: 'Use Forvo for a sound you are not sure of. Hear a native speaker, say the word three times, and then say the whole sentence again.' },
      { say: 'Now ask a real listener. Do not ask is it good. Ask two things: what did you understand, and which words were hard to follow?' },
      {
        say: 'You can even do it in French. These phrases are real, and they work with a friend or with a language partner.',
        board: {
          title: 'Asking a listener',
          lines: [
            'Vous avez compris ? = Did you understand?',
            'Oui, je comprends. · Non, je ne comprends pas.',
            'Encore une fois, s’il vous plaît. = Again, please.',
            'Plus lentement, s’il vous plaît.',
          ],
        },
      },
      {
        check: {
          ask: 'Which question gets the most useful feedback from a listener?',
          replies: ['Is it good?', 'Which words were hard to follow?', 'Do you like me?'],
          right: 1,
          why: 'A specific question gets a specific answer, and it tells you which words to work on. Is it good gets a polite yes.',
        },
      },
      {
        say: 'Record take two and count again. Fewer errors means progress. If a new error appears, log it. That is normal when you speak carefully.',
        board: {
          title: 'Counting by type',
          lines: [
            'Take 1: sounds 5 · grammar 1 · numbers 1',
            'Take 2: sounds 2 · grammar 0 · numbers 0',
            'Progress is a smaller count, not a perfect take',
            'Keep both takes and the log',
          ],
        },
      },
      { say: 'Save both takes and the log. In lesson 16 you will have a record of what you improved, and that record makes the project yours.' },
      { say: 'Keep your tone kind. You are not grading yourself. You are finding the three things that make the next take better.' },
      {
        lab: {
          title: 'The listening booth',
          at: 0,
          intro: 'Come over to the demonstration table. A recorder sits on it with a sample take. Listen as a teacher would, and mark every error you hear.',
          steps: [
            { do: 'Press play on the sample take', see: 'A man says: “Bonjour, je m’appelle Marc. Je suis américaine. Je suis de Boston. Mon numéro est le zéro six, soixante-sept…” You pick up your pen.' },
            {
              do: 'He says “Je suis américaine”',
              ask: 'What kind of error is that, if the speaker is a man?',
              replies: ['Number', 'Register', 'Gender: américain for a man'],
              right: 2,
              why: 'A man says américain. Américaine is the feminine form. That is a grammar error, and a listener notices it.',
            },
            {
              do: 'He says “tou” where the card says tu',
              ask: 'What kind of error is that?',
              replies: ['Sound: ou for u', 'Grammar: wrong verb', 'Numbers'],
              right: 0,
              why: 'He said oo where the French u, ew, belongs. It is a sound error, and it can change the word.',
            },
            {
              do: 'He says soixante-sept; his card says 77',
              ask: 'Which error is it?',
              replies: ['Register: tu for vous', 'Sound: the u', 'Number: 67 for 77'],
              right: 2,
              why: 'Soixante-sept is 67. The card says 77, soixante-dix-sept. A wrong number is the first kind to fix.',
            },
            {
              do: 'Count: three of ten sentences have errors',
              ask: 'What do you do first?',
              replies: ['Fix the three, then record again', 'Delete the recording', 'Read it aloud louder'],
              right: 0,
              why: 'Fix what you found, then record again and count. Deleting the take throws away your data.',
            },
          ],
          after: 'You heard three errors by type and knew what to do. Do the same with your own take.',
        },
      },
      { phrase: { text: 'Vous avez compris ?', say: 'voo zah-vay kohN-pree', means: 'Did you understand?' } },
      { phrase: { text: 'Encore une fois, s’il vous plaît.', say: 'ahN-kohr ewn fwah, seel voo pleh', means: 'Once more, please.' } },
      { phrase: { text: 'Oui, je comprends.', say: 'wee, zhuh kohN-prahN', means: 'Yes, I understand.' } },
      { phrase: { text: 'Non, je ne comprends pas.', say: 'nohN, zhuh nuh kohN-prahN pah', means: 'No, I don’t understand.' } },
      { speak: { text: 'Encore une fois : bonjour, je m’appelle Sam.', say: 'ahN-kohr ewn fwah: bohN-zhoor, zhuh mah-pehl sahm', means: 'Once more: hello, my name is Sam.' } },
      { speak: { text: 'Je comprends. Merci beaucoup !', say: 'zhuh kohN-prahN. mehr-see boh-koo', means: 'I understand. Thank you very much!' } },
      { speak: { text: 'Pardon, plus lentement.', say: 'pahr-dohN, plew lahN-tuh-mahN', means: 'Sorry, more slowly.' } },
      {
        listen: {
          text: 'Pardon, je ne comprends pas.',
          ask: 'What is she saying?',
          replies: ['She does not understand', 'She understands', 'She says thank you'],
          right: 0,
          why: 'Je ne comprends pas is I don’t understand. Je comprends would be I understand.',
        },
      },
      { translate: { ask: 'Write in French, politely: Once more, please.', accept: ['Encore une fois, s’il vous plaît.', 'Encore une fois s’il vous plaît', 'Encore une fois'], hint: 'Encore … fois …' } },
      { translate: { ask: 'Write in French: I understand.', accept: ['Je comprends.'], hint: 'Je compr…' } },
      {
        explain: {
          ask: 'Explain your process for checking your own recording and deciding what to fix.',
          look: ['listen', 'checklist', 'three', 'again'],
          model: 'Listen once as a stranger, then again with the checklist. Log each error by type, fix the three that matter most, ask a listener a specific question, and record again.',
        },
      },
      { pause: 'Des questions ? Any questions about checking your work? Ask me — hold V to talk, or type it.' },
    ],
    recap: [
      'Listen twice: once as a stranger would, once with the checklist and a pen.',
      'Log each error: the word, what you said, what it should be, and its type (sound, grammar, number, register, spelling).',
      'Fix only the three that would confuse a listener most. Use Forvo for sounds, and record take two.',
      'Ask a real listener two questions: what did you understand, and which words were hard? Count errors again.',
    ],
    words: [
      { term: 'encore', means: 'again, more', say: 'ahN-kohr' },
      { term: 'une fois', means: 'one time', say: 'ewn fwah' },
      { term: 'comprendre', means: 'to understand', say: 'kohN-prahN-druh' },
      { term: 'écouter', means: 'to listen', say: 'ay-koo-tay' },
      { term: 'une erreur', means: 'an error', say: 'ewn eh-ruhr' },
      { term: 'la prononciation', means: 'pronunciation', say: 'lah proh-nohN-syah-syohN' },
      { term: 'mieux', means: 'better', say: 'myuh' },
      { term: 'le chiffre', means: 'the digit; the figure', say: 'luh shee-fruh' },
    ],
    homework: {
      deed: 'Log your errors, fix the top three and record take two',
      how: '1. Play your first take twice: once as a listener, once with the checklist. 2. Make an error log with at least five lines (word, what you said, what it should be, type). 3. Choose the three most important errors. Fix sounds by checking each word on Forvo, and rewrite any wrong line on your card. 4. Ask your listener two questions: what did you understand, and which words were hard? 5. Record take two and count the errors again. Keep the log, take one and take two.',
      link: 'https://forvo.com/languages/fr/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'fren101-16',
    title: 'Finish and show it: share it, name it, plan what is next',
    minutes: 14,
    goals: [
      'Finish and share your project with a real person',
      'Name it honestly on a résumé and in an interview',
      'Choose your next steps in French',
    ],
    steps: [
      {
        say: 'Bonjour! Today you finish. You polish, share with a real person, and learn to describe what you made, in writing and aloud.',
        board: {
          title: 'FREN 101 · Lesson 16: Finish and show it',
          lines: [
            'The finished project: card, recording, log',
            'Sharing it with a real person',
            'Naming it: résumé, portfolio, interview',
            'What to learn next',
          ],
        },
      },
      { say: 'The finished project has three parts: the card, your best recording, and your error log. Together they show what you can do and how you improved.' },
      { say: 'Do a last polish. Read the card, run the checklist, and record once more if take two still has errors. Then stop. Finished beats perfect.' },
      {
        say: 'Now share it. A project nobody sees is practice. A project one person has heard is a result you can stand behind.',
        board: {
          title: 'Share it',
          lines: [
            'Send the card and the recording to your listener',
            'Add a short French line: Bonjour, voici ma présentation.',
            'Merci pour votre temps. (Thank you for your time.)',
            'Use the practice number, never your real one',
          ],
        },
      },
      { say: 'Ask one question when you send it: what stood out? Write down the answer. Real feedback from a real person is the best part of the project.' },
      {
        check: {
          ask: 'What counts as the finished project?',
          replies: ['Only the card', 'Only the recording', 'The card, the recording and the log, with one person’s reaction'],
          right: 2,
          why: 'The card and the recording are the product. The log shows how you improved, and a person’s reaction shows that it works.',
        },
      },
      { say: 'Put everything in one folder: the card, your best take, take one and the log. Playing take one and the last take back to back shows your progress.' },
      {
        say: 'Now name it. On a résumé, a short, true line beats a big claim. Say the level, and say what you can do.',
        board: {
          title: 'On a résumé',
          lines: [
            'Languages: French, beginner (A1 level, in progress)',
            'Introduced myself, spelled my name, gave numbers',
            'Practiced a café order; filled in a sample French form',
            'Do not write “fluent.” Say what you can do.',
          ],
        },
      },
      { say: 'A1 is the first level of the European scale for languages. Say it honestly. Employers trust specifics, like numbers and forms, more than adjectives.' },
      {
        check: {
          ask: 'Which résumé line is honest for a student at the end of this class?',
          replies: ['French: fluent', 'French: beginner (A1): introductions, numbers, forms', 'French: bilingual'],
          right: 1,
          why: 'A1 beginner, with what you can do, is accurate and checkable. Fluent and bilingual would not survive a first question in French.',
        },
      },
      { say: 'In an interview, keep it short and true: I am learning French. I can introduce myself, say numbers and prices, and fill in a simple form. I want more.' },
      {
        say: 'And in French, too. A few real sentences let you show it in two seconds, even if the rest of the conversation is in English.',
        board: {
          title: 'In French, too',
          lines: [
            'Je parle un peu français. (I speak a little French.)',
            'J’apprends le français. (I’m learning French.)',
            'Merci pour votre temps. (Thank you for your time.)',
            'Bonne continuation ! (Keep it up!)',
          ],
        },
      },
      { say: 'What next? Start FREN 102: family, ordering with je voudrais, and telling the time. Add ten minutes a day of French radio or TV5MONDE.' },
      { say: 'An official exam, the DELF A1, tests this level. You do not need it here. For a certificate someday, check the France Éducation international site.' },
      {
        check: {
          ask: 'Which is a good next step after this class?',
          replies: ['Start FREN 102 and listen for ten minutes a day', 'Stop, since you know French now', 'Wait a year, then start again'],
          right: 0,
          why: 'Steady short practice beats a long gap. FREN 102 builds on what you made here, and daily listening keeps your ear tuned.',
        },
      },
      {
        lab: {
          title: 'Showing it at the café',
          at: 1,
          intro: 'Come over to the café table. Bastien is your first live listener. Give him your introduction, then answer him as you would in an interview.',
          steps: [
            { do: 'Say your introduction to Bastien', see: 'You say your sentences slowly: name, spelling, origin, number, thanks. Bastien nods, smiles, and asks “Vous êtes d’où ?” You answer in French.' },
            {
              do: 'He asks in English if you speak French',
              ask: 'Which answer is honest and useful?',
              replies: ['Yes, perfectly.', 'No, nothing at all.', 'A little: introductions, numbers, forms.'],
              right: 2,
              why: 'It is true, and it says what you can do. Yes, perfectly would be false, and no ignores what you have learned.',
            },
            {
              do: 'Say it in French',
              ask: 'Which sentence says “I speak a little French”?',
              replies: ['Je parle un peu français.', 'Je suis un peu français.', 'Je m’appelle un peu français.'],
              right: 0,
              why: 'Je parle is I speak, and un peu is a little. The other two say something quite different.',
            },
            {
              do: 'Thank him for listening',
              ask: 'Which phrase thanks someone for their time?',
              replies: ['Merci pour votre temps.', 'Bonne continuation !', 'À demain !'],
              right: 0,
              why: 'Merci pour votre temps is the polite thanks for a person’s time. Bonne continuation is what he says back.',
            },
            { do: 'Hear his answer', see: 'Bastien says “Bravo ! Bonne continuation !” The recording was good, the card was clear, and you finished. Keep going.' },
          ],
          after: 'You have a card, a recording and a way to describe them. That is a project finished and shown.',
        },
      },
      { say: 'Be proud of the difference. Play your first take and your final take back to back. That gap is proof that practice works.' },
      {
        listen: {
          text: 'Je parle un peu français. Et vous ?',
          ask: 'What does she say about herself?',
          replies: ['She speaks a little French', 'She speaks only French', 'She does not speak French'],
          right: 0,
          why: 'Je parle un peu français means I speak a little French. Et vous ? asks you back.',
        },
      },
      { phrase: { text: 'Je parle un peu français.', say: 'zhuh pahrl uhN puh frahN-seh', means: 'I speak a little French.' } },
      { phrase: { text: 'J’apprends le français.', say: 'zhah-prahN luh frahN-seh', means: 'I’m learning French.' } },
      { phrase: { text: 'Bonne continuation !', say: 'bonn kohN-tee-new-ah-syohN', means: 'Keep it up! Good luck!' } },
      { phrase: { text: 'Merci pour votre temps.', say: 'mehr-see poor voh-truh tahN', means: 'Thank you for your time.' } },
      { speak: { text: 'Bonjour ! Je m’appelle Sam Lee. Enchanté !', say: 'bohN-zhoor! zhuh mah-pehl sahm lee. ahN-shahN-tay', means: 'Hello! I’m Sam Lee. Nice to meet you!' } },
      { speak: { text: 'Je parle un peu français, et j’apprends.', say: 'zhuh pahrl uhN puh frahN-seh, ay zhah-prahN', means: 'I speak a little French, and I’m learning.' } },
      { speak: { text: 'Merci beaucoup. À bientôt !', say: 'mehr-see boh-koo. ah byaN-toh', means: 'Thank you very much. See you soon!' } },
      { translate: { ask: 'Write in French: I speak a little French.', accept: ['Je parle un peu français.', 'Je parle un peu le français.'], hint: 'Je … un peu …' } },
      { translate: { ask: 'Write in French: I’m learning French.', accept: ['J’apprends le français.', 'J’apprends français.'], hint: 'J’… le français.' } },
      {
        note: {
          prompt: 'Write your résumé line for your French and your one-sentence interview answer about it.',
          example: 'French: beginner (A1), can introduce myself, give numbers, fill in a form.',
        },
      },
      { pause: 'Des questions ? Any questions about finishing or about what comes next? Ask me — hold V to talk, or type it.' },
    ],
    recap: [
      'The finished project is three things: the card, your best recording, and your error log, with one person’s reaction.',
      'Share it with a real person, using a practice number. Ask what stood out.',
      'On a résumé: French, beginner (A1 level, in progress), and what you can do. Never write fluent.',
      'Je parle un peu français. J’apprends le français. Next: FREN 102 and ten minutes of French a day.',
    ],
    words: [
      { term: 'le français', means: 'French (the language)', say: 'luh frahN-seh' },
      { term: 'un peu', means: 'a little', say: 'uhN puh' },
      { term: 'je parle', means: 'I speak', say: 'zhuh pahrl' },
      { term: 'j’apprends', means: 'I’m learning', say: 'zhah-prahN' },
      { term: 'bonne continuation', means: 'keep it up; good luck', say: 'bonn kohN-tee-new-ah-syohN' },
      { term: 'le CV', means: 'the résumé', say: 'luh say-vay' },
      { term: 'un entretien', means: 'an interview', say: 'uhN nahN-truh-tyaN' },
      { term: 'le temps', means: 'the time; the weather', say: 'luh tahN' },
      { term: 'voici', means: 'here is', say: 'vwah-see' },
    ],
    homework: {
      deed: 'Finish your project, share it with a person and save it as a portfolio piece',
      how: '1. Make a last polish: run the checklist and record again if needed. 2. Send the card and your best recording to your listener with a short French line (Bonjour, voici ma présentation. Merci pour votre temps.). Use the practice number only. 3. Ask what stood out and write down the answer. 4. Put the card, the best take, take one and the error log in one folder. 5. Write your résumé line and a twenty-second interview answer. 6. Pick your next step: FREN 102 and a daily ten minutes of French. Keep the folder.',
      link: 'https://apprendre.tv5monde.com/',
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
  {
    ask: 'Which word is said with its n sounded at the end?',
    replies: ['cousin', 'cousine', 'jardin', 'enfant'],
    right: 1,
    why: 'The e after the n makes it oral and the n is said: koo-zeen. In cousin, jardin and enfant the nasal vowel swallows the n.',
  },
  {
    ask: 'A friend’s father you met today says “Appelle-moi Paul. On se tutoie.” What do you do?',
    replies: ['Keep vous, to be safe', 'Use salut with everyone', 'Wait a year before using tu', 'Switch to tu with him: he invited it'],
    right: 3,
    why: 'He proposed tu, so tu is polite now. Staying with vous after an invitation would sound stiff.',
  },
  {
    ask: 'You hear the letters “enn, ee, enn, ah” spelled aloud. Which name is it?',
    replies: ['Nina', 'Nana', 'Nino', 'Anna'],
    right: 0,
    why: 'Enn is N, ee is I, enn is N, ah is A: N-I-N-A. Nino would end with oh, and Anna would start with ah.',
  },
  {
    ask: 'Two women and a man are all from Canada. Which sentence is right?',
    replies: ['Elles sont canadiennes.', 'Elles sont canadiens.', 'Ils sont canadiens.', 'Ils sont canadiennes.'],
    right: 2,
    why: 'A mixed group takes ils and the masculine plural, canadiens. Elles is only for a group of women.',
  },
  {
    ask: 'Which number is “quatre-vingt-seize”?',
    replies: ['66', '76', '86', '96'],
    right: 3,
    why: 'Quatre-vingt is 80, and seize is 16. So 96. Soixante-seize would be 76.',
  },
  {
    ask: 'At a café, a tea is 2,80 € and a croissant 1,40 €. How do you say the total?',
    replies: ['trois euros vingt', 'quatre euros vingt', 'quatre euros quarante', 'trois euros quatre-vingts'],
    right: 1,
    why: '2,80 plus 1,40 is 4,20: quatre euros vingt.',
  },
  {
    ask: 'A French form gives the date of birth as 03/04/2001. Which date is that?',
    replies: ['March 4, 2001', 'April 30, 2001', 'April 3, 2001', 'March 3, 2004'],
    right: 2,
    why: 'French dates run day, month, year: 3 April 2001. That is the opposite of the U.S. order.',
  },
  {
    ask: 'You leave a voicemail for a business. Which is best?',
    replies: ['Your number once, fast, then goodbye', 'Greeting, name, your number slowly in pairs, twice, thanks', 'Only your name', 'Thanks first, then your number'],
    right: 1,
    why: 'Greet, say who you are, give the number slowly in pairs and repeat it, then thank them. The listener can replay it only a few times.',
  },
  {
    ask: 'Which detail should stay off an introduction card you share online?',
    replies: ['Your first name', 'Your country', 'Your nationality', 'Your real home address'],
    right: 3,
    why: 'Keep your address and ID numbers private. A first name, a country and a practice phone number are enough for a self-introduction.',
  },
  {
    ask: 'You listened to your first take and found seven errors. What do you do next?',
    replies: ['Fix the three that would confuse a listener most, then record again', 'Delete it and start over', 'Fix all seven at once without recording again', 'Ignore it and share it'],
    right: 0,
    why: 'Fix the few that matter most, then record again and count. Deleting loses your data, and sharing it unfixed wastes the project.',
  },
];
